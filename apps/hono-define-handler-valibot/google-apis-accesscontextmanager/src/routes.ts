import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AccessContextManagerOperationMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description("Metadata of Access Context Manager's Long Running Operations."),
)

export type AccessContextManagerOperationMetadata = v.InferOutput<
  typeof AccessContextManagerOperationMetadataSchema
>

export const OsConstraintSchema = v.pipe(
  v.partial(
    v.object({
      minimumVersion: v.pipe(
        v.string(),
        v.description(
          'The minimum allowed OS version. If not set, any version of this OS satisfies the constraint. Format: `"major.minor.patch"`. Examples: `"10.5.301"`, `"9.2.1"`.',
        ),
      ),
      osType: v.pipe(
        v.picklist([
          'OS_UNSPECIFIED',
          'DESKTOP_MAC',
          'DESKTOP_WINDOWS',
          'DESKTOP_LINUX',
          'DESKTOP_CHROME_OS',
          'ANDROID',
          'IOS',
        ]),
        v.description('Required. The allowed OS type.'),
      ),
      requireVerifiedChromeOs: v.pipe(
        v.boolean(),
        v.description(
          'Only allows requests from devices with a verified Chrome OS. Verifications includes requirements that the device is enterprise-managed, conformant to domain policies, and the caller has permission to call the API targeted by the request.',
        ),
      ),
    }),
  ),
  v.description('A restriction on the OS type and version of devices making requests.'),
)

export type OsConstraint = v.InferOutput<typeof OsConstraintSchema>

export const DevicePolicySchema = v.pipe(
  v.partial(
    v.object({
      allowedDeviceManagementLevels: v.pipe(
        v.array(v.picklist(['MANAGEMENT_UNSPECIFIED', 'NONE', 'BASIC', 'COMPLETE'])),
        v.description(
          'Allowed device management levels, an empty list allows all management levels.',
        ),
      ),
      allowedEncryptionStatuses: v.pipe(
        v.array(
          v.picklist([
            'ENCRYPTION_UNSPECIFIED',
            'ENCRYPTION_UNSUPPORTED',
            'UNENCRYPTED',
            'ENCRYPTED',
          ]),
        ),
        v.description('Allowed encryptions statuses, an empty list allows all statuses.'),
      ),
      osConstraints: v.pipe(
        v.array(OsConstraintSchema),
        v.description('Allowed OS versions, an empty list allows all types and all versions.'),
      ),
      requireAdminApproval: v.pipe(
        v.boolean(),
        v.description('Whether the device needs to be approved by the customer admin.'),
      ),
      requireCorpOwned: v.pipe(
        v.boolean(),
        v.description('Whether the device needs to be corp owned.'),
      ),
      requireScreenlock: v.pipe(
        v.boolean(),
        v.description(
          'Whether or not screenlock is required for the DevicePolicy to be true. Defaults to `false`.',
        ),
      ),
    }),
  ),
  v.description(
    '`DevicePolicy` specifies device specific restrictions necessary to acquire a given access level. A `DevicePolicy` specifies requirements for requests from devices to be granted access levels, it does not do any enforcement on the device. `DevicePolicy` acts as an AND over all specified fields, and each repeated field is an OR over its elements. Any unset fields are ignored. For example, if the proto is { os_type : DESKTOP_WINDOWS, os_type : DESKTOP_LINUX, encryption_status: ENCRYPTED}, then the DevicePolicy will be true for requests originating from encrypted Linux desktops and encrypted Windows desktops.',
  ),
)

export type DevicePolicy = v.InferOutput<typeof DevicePolicySchema>

export const ConditionSchema = v.pipe(
  v.partial(
    v.object({
      devicePolicy: v.pipe(
        DevicePolicySchema,
        v.description(
          'Device specific restrictions, all restrictions must hold for the Condition to be true. If not specified, all devices are allowed.',
        ),
      ),
      ipSubnetworks: v.pipe(
        v.array(v.string()),
        v.description(
          'CIDR block IP subnetwork specification. May be IPv4 or IPv6. Note that for a CIDR IP address block, the specified IP address portion must be properly truncated (i.e. all the host bits must be zero) or the input is considered malformed. For example, "192.0.2.0/24" is accepted but "192.0.2.1/24" is not. Similarly, for IPv6, "2001:db8::/32" is accepted whereas "2001:db8::1/32" is not. The originating IP of a request must be in one of the listed subnets in order for this Condition to be true. If empty, all IP addresses are allowed.',
        ),
      ),
      members: v.pipe(
        v.array(v.string()),
        v.description(
          'The request must be made by one of the provided user or service accounts. Groups are not supported. Syntax: `user:{emailid}` `serviceAccount:{emailid}` If not specified, a request may come from any user.',
        ),
      ),
      negate: v.pipe(
        v.boolean(),
        v.description(
          'Whether to negate the Condition. If true, the Condition becomes a NAND over its non-empty fields, each field must be false for the Condition overall to be satisfied. Defaults to false.',
        ),
      ),
      regions: v.pipe(
        v.array(v.string()),
        v.description(
          'The request must originate from one of the provided countries/regions. Must be valid ISO 3166-1 alpha-2 codes.',
        ),
      ),
      requiredAccessLevels: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of other access levels defined in the same `Policy`, referenced by resource name. Referencing an `AccessLevel` which does not exist is an error. All access levels listed must be granted for the Condition to be true. Example: "`accessPolicies/MY_POLICY/accessLevels/LEVEL_NAME"`',
        ),
      ),
    }),
  ),
  v.description(
    'A condition necessary for an `AccessLevel` to be granted. The Condition is an AND over its fields. So a Condition is true if: 1) the request IP is from one of the listed subnetworks AND 2) the originating device complies with the listed device policy AND 3) all listed access levels are granted AND 4) the request was sent at a time allowed by the DateTimeRestriction.',
  ),
)

export type Condition = v.InferOutput<typeof ConditionSchema>

export const BasicLevelSchema = v.pipe(
  v.partial(
    v.object({
      combiningFunction: v.pipe(
        v.picklist(['AND', 'OR']),
        v.description(
          'How the `conditions` list should be combined to determine if a request is granted this `AccessLevel`. If AND is used, each `Condition` in `conditions` must be satisfied for the `AccessLevel` to be applied. If OR is used, at least one `Condition` in `conditions` must be satisfied for the `AccessLevel` to be applied. Default behavior is AND.',
        ),
      ),
      conditions: v.pipe(
        v.array(ConditionSchema),
        v.description('Required. A list of requirements for the `AccessLevel` to be granted.'),
      ),
    }),
  ),
  v.description('`BasicLevel` is an `AccessLevel` using a set of recommended features.'),
)

export type BasicLevel = v.InferOutput<typeof BasicLevelSchema>

export const ExprSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description(
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
        ),
      ),
      expression: v.pipe(
        v.string(),
        v.description(
          'Textual representation of an expression in Common Expression Language syntax.',
        ),
      ),
      location: v.pipe(
        v.string(),
        v.description(
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
        ),
      ),
      title: v.pipe(
        v.string(),
        v.description(
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  ),
)

export type Expr = v.InferOutput<typeof ExprSchema>

export const CustomLevelSchema = v.pipe(
  v.partial(
    v.object({
      expr: v.pipe(
        ExprSchema,
        v.description('Required. A Cloud CEL expression evaluating to a boolean.'),
      ),
    }),
  ),
  v.description(
    '`CustomLevel` is an `AccessLevel` using the Cloud Common Expression Language to represent the necessary conditions for the level to apply to a request. See CEL spec at: https://github.com/google/cel-spec',
  ),
)

export type CustomLevel = v.InferOutput<typeof CustomLevelSchema>

export const AccessLevelSchema = v.pipe(
  v.partial(
    v.object({
      basic: v.pipe(BasicLevelSchema, v.description('A `BasicLevel` composed of `Conditions`.')),
      custom: v.pipe(
        CustomLevelSchema,
        v.description('A `CustomLevel` written in the Common Expression Language.'),
      ),
      description: v.pipe(
        v.string(),
        v.description('Description of the `AccessLevel` and its use. Does not affect behavior.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Resource name for the `AccessLevel`. Format: `accessPolicies/{access_policy}/accessLevels/{access_level}`. The `access_level` component must begin with a letter, followed by alphanumeric characters or `_`. Its maximum length is 50 characters. After you create an `AccessLevel`, you cannot change its `name`.',
        ),
      ),
      title: v.pipe(
        v.string(),
        v.description('Human readable title. Must be unique within the Policy.'),
      ),
    }),
  ),
  v.description(
    'An `AccessLevel` is a label that can be applied to requests to Google Cloud services, along with a list of requirements necessary for the label to be applied.',
  ),
)

export type AccessLevel = v.InferOutput<typeof AccessLevelSchema>

export const AccessPolicySchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. Resource name of the `AccessPolicy`. Format: `accessPolicies/{policy_id}`',
        ),
      ),
      parent: v.pipe(
        v.string(),
        v.description(
          'Required. The parent of this `AccessPolicy` in the Cloud Resource Hierarchy. Currently immutable once created. Format: `organizations/{organization_id}`',
        ),
      ),
      title: v.pipe(
        v.string(),
        v.description('Required. Human readable title. Does not affect behavior.'),
      ),
    }),
  ),
  v.description(
    '`AccessPolicy` is a container for `AccessLevels` (which define the necessary attributes to use Google Cloud services) and `ServicePerimeters` (which define regions of services able to freely pass data within a perimeter). An access policy is globally visible within an organization, and the restrictions it specifies apply to all projects within an organization.',
  ),
)

export type AccessPolicy = v.InferOutput<typeof AccessPolicySchema>

export const ListAccessLevelsResponseSchema = v.pipe(
  v.partial(
    v.object({
      accessLevels: v.pipe(
        v.array(AccessLevelSchema),
        v.description('List of the Access Level instances.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'The pagination token to retrieve the next page of results. If the value is empty, no further results remain.',
        ),
      ),
    }),
  ),
  v.description('A response to `ListAccessLevelsRequest`.'),
)

export type ListAccessLevelsResponse = v.InferOutput<typeof ListAccessLevelsResponseSchema>

export const ListAccessPoliciesResponseSchema = v.pipe(
  v.partial(
    v.object({
      accessPolicies: v.pipe(
        v.array(AccessPolicySchema),
        v.description('List of the AccessPolicy instances.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'The pagination token to retrieve the next page of results. If the value is empty, no further results remain.',
        ),
      ),
    }),
  ),
  v.description('A response to `ListAccessPoliciesRequest`.'),
)

export type ListAccessPoliciesResponse = v.InferOutput<typeof ListAccessPoliciesResponseSchema>

export const VpcAccessibleServicesSchema = v.pipe(
  v.partial(
    v.object({
      allowedServices: v.pipe(
        v.array(v.string()),
        v.description(
          "The list of APIs usable within the Service Perimeter. Must be empty unless 'enable_restriction' is True. You can specify a list of individual services, as well as include the 'RESTRICTED-SERVICES' value, which automatically includes all of the services protected by the perimeter.",
        ),
      ),
      enableRestriction: v.pipe(
        v.boolean(),
        v.description(
          "Whether to restrict API calls within the Service Perimeter to the list of APIs specified in 'allowed_services'.",
        ),
      ),
    }),
  ),
  v.description('Specifies how APIs are allowed to communicate within the Service Perimeter.'),
)

export type VpcAccessibleServices = v.InferOutput<typeof VpcAccessibleServicesSchema>

export const ServicePerimeterConfigSchema = v.pipe(
  v.partial(
    v.object({
      accessLevels: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of `AccessLevel` resource names that allow resources within the `ServicePerimeter` to be accessed from the internet. `AccessLevels` listed must be in the same policy as this `ServicePerimeter`. Referencing a nonexistent `AccessLevel` is a syntax error. If no `AccessLevel` names are listed, resources within the perimeter can only be accessed via Google Cloud calls with request origins within the perimeter. Example: `"accessPolicies/MY_POLICY/accessLevels/MY_LEVEL"`. For Service Perimeter Bridge, must be empty.',
        ),
      ),
      resources: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of Google Cloud resources that are inside of the service perimeter. Currently only projects are allowed. Format: `projects/{project_number}`',
        ),
      ),
      restrictedServices: v.pipe(
        v.array(v.string()),
        v.description(
          "Google Cloud services that are subject to the Service Perimeter restrictions. Must contain a list of services. For example, if `storage.googleapis.com` is specified, access to the storage buckets inside the perimeter must meet the perimeter's access restrictions.",
        ),
      ),
      unrestrictedServices: v.pipe(
        v.array(v.string()),
        v.description(
          'Google Cloud services that are not subject to the Service Perimeter restrictions. Deprecated. Must be set to a single wildcard "*". The wildcard means that unless explicitly specified by "restricted_services" list, any service is treated as unrestricted.',
        ),
      ),
      vpcAccessibleServices: v.pipe(
        VpcAccessibleServicesSchema,
        v.description('Beta. Configuration for APIs allowed within Perimeter.'),
      ),
    }),
  ),
  v.description(
    '`ServicePerimeterConfig` specifies a set of Google Cloud resources that describe specific Service Perimeter configuration.',
  ),
)

export type ServicePerimeterConfig = v.InferOutput<typeof ServicePerimeterConfigSchema>

export const ServicePerimeterSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description(
          'Description of the `ServicePerimeter` and its use. Does not affect behavior.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Resource name for the `ServicePerimeter`. Format: `accessPolicies/{access_policy}/servicePerimeters/{service_perimeter}`. The `service_perimeter` component must begin with a letter, followed by alphanumeric characters or `_`. After you create a `ServicePerimeter`, you cannot change its `name`.',
        ),
      ),
      perimeterType: v.pipe(
        v.picklist(['PERIMETER_TYPE_REGULAR', 'PERIMETER_TYPE_BRIDGE']),
        v.description(
          'Perimeter type indicator. A single project is allowed to be a member of single regular perimeter, but multiple service perimeter bridges. A project cannot be a included in a perimeter bridge without being included in regular perimeter. For perimeter bridges, restricted/unrestricted service lists as well as access lists must be empty.',
        ),
      ),
      status: v.pipe(
        ServicePerimeterConfigSchema,
        v.description(
          'Current ServicePerimeter configuration. Specifies sets of resources, restricted/unrestricted services and access levels that determine perimeter content and boundaries.',
        ),
      ),
      title: v.pipe(
        v.string(),
        v.description('Human readable title. Must be unique within the Policy.'),
      ),
    }),
  ),
  v.description(
    '`ServicePerimeter` describes a set of Google Cloud resources which can freely import and export data amongst themselves, but not export outside of the `ServicePerimeter`. If a request with a source within this `ServicePerimeter` has a target outside of the `ServicePerimeter`, the request will be blocked. Otherwise the request is allowed. There are two types of Service Perimeter - Regular and Bridge. Regular Service Perimeters cannot overlap, a single Google Cloud project can only belong to a single regular Service Perimeter. Service Perimeter Bridges can contain only Google Cloud projects as members, a single Google Cloud project may belong to multiple Service Perimeter Bridges.',
  ),
)

export type ServicePerimeter = v.InferOutput<typeof ServicePerimeterSchema>

export const ListServicePerimetersResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'The pagination token to retrieve the next page of results. If the value is empty, no further results remain.',
        ),
      ),
      servicePerimeters: v.pipe(
        v.array(ServicePerimeterSchema),
        v.description('List of the Service Perimeter instances.'),
      ),
    }),
  ),
  v.description('A response to `ListServicePerimetersRequest`.'),
)

export type ListServicePerimetersResponse = v.InferOutput<
  typeof ListServicePerimetersResponseSchema
>

export const StatusSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The status code, which should be an enum value of google.rpc.Code.'),
      ),
      details: v.pipe(
        v.array(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
        ),
        v.description(
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
        ),
      ),
    }),
  ),
  v.description(
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  ),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const OperationSchema = v.pipe(
  v.partial(
    v.object({
      done: v.pipe(
        v.boolean(),
        v.description(
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
        ),
      ),
      error: v.pipe(
        StatusSchema,
        v.description('The error result of the operation in case of failure or cancellation.'),
      ),
      metadata: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
        ),
      ),
      response: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        ),
      ),
    }),
  ),
  v.description(
    'This resource represents a long-running operation that is the result of a network API call.',
  ),
)

export type Operation = v.InferOutput<typeof OperationSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getV1betaAccessPoliciesHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      parent: v.string(),
    }),
  ),
  response: ListAccessPoliciesResponseSchema,
})

export const postV1betaAccessPoliciesHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AccessPolicySchema,
  response: OperationSchema,
})

export const getV1betaNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      accessLevelFormat: v.picklist(['LEVEL_FORMAT_UNSPECIFIED', 'AS_DEFINED', 'CEL']),
    }),
  ),
  response: OperationSchema,
})

export const deleteV1betaNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: OperationSchema,
})

export const patchV1betaNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      updateMask: v.string(),
    }),
  ),
  json: ServicePerimeterSchema,
  response: OperationSchema,
})

export const getV1betaParentAccessLevelsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      accessLevelFormat: v.picklist(['LEVEL_FORMAT_UNSPECIFIED', 'AS_DEFINED', 'CEL']),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListAccessLevelsResponseSchema,
})

export const postV1betaParentAccessLevelsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AccessLevelSchema,
  response: OperationSchema,
})

export const getV1betaParentServicePerimetersHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListServicePerimetersResponseSchema,
})

export const postV1betaParentServicePerimetersHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ServicePerimeterSchema,
  response: OperationSchema,
})
