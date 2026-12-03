import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AccessContextManagerOperationMetadataSchema = Type.Object(
  {},
  {
    ref: 'AccessContextManagerOperationMetadata',
    description: "Metadata of Access Context Manager's Long Running Operations.",
  },
)

export type AccessContextManagerOperationMetadata = Static<
  typeof AccessContextManagerOperationMetadataSchema
>

export const OsConstraintSchema = Type.Object(
  {
    minimumVersion: Type.Optional(
      Type.String({
        description:
          'The minimum allowed OS version. If not set, any version of this OS satisfies the constraint. Format: `"major.minor.patch"`. Examples: `"10.5.301"`, `"9.2.1"`.',
      }),
    ),
    osType: Type.Optional(
      Type.Union(
        [
          Type.Literal('OS_UNSPECIFIED'),
          Type.Literal('DESKTOP_MAC'),
          Type.Literal('DESKTOP_WINDOWS'),
          Type.Literal('DESKTOP_LINUX'),
          Type.Literal('DESKTOP_CHROME_OS'),
          Type.Literal('ANDROID'),
          Type.Literal('IOS'),
        ],
        { description: 'Required. The allowed OS type.' },
      ),
    ),
    requireVerifiedChromeOs: Type.Optional(
      Type.Boolean({
        description:
          'Only allows requests from devices with a verified Chrome OS. Verifications includes requirements that the device is enterprise-managed, conformant to domain policies, and the caller has permission to call the API targeted by the request.',
      }),
    ),
  },
  {
    ref: 'OsConstraint',
    description: 'A restriction on the OS type and version of devices making requests.',
  },
)

export type OsConstraint = Static<typeof OsConstraintSchema>

export const DevicePolicySchema = Type.Object(
  {
    allowedDeviceManagementLevels: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('MANAGEMENT_UNSPECIFIED'),
          Type.Literal('NONE'),
          Type.Literal('BASIC'),
          Type.Literal('COMPLETE'),
        ]),
        {
          description:
            'Allowed device management levels, an empty list allows all management levels.',
        },
      ),
    ),
    allowedEncryptionStatuses: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('ENCRYPTION_UNSPECIFIED'),
          Type.Literal('ENCRYPTION_UNSUPPORTED'),
          Type.Literal('UNENCRYPTED'),
          Type.Literal('ENCRYPTED'),
        ]),
        { description: 'Allowed encryptions statuses, an empty list allows all statuses.' },
      ),
    ),
    osConstraints: Type.Optional(
      Type.Array(OsConstraintSchema, {
        description: 'Allowed OS versions, an empty list allows all types and all versions.',
      }),
    ),
    requireAdminApproval: Type.Optional(
      Type.Boolean({
        description: 'Whether the device needs to be approved by the customer admin.',
      }),
    ),
    requireCorpOwned: Type.Optional(
      Type.Boolean({ description: 'Whether the device needs to be corp owned.' }),
    ),
    requireScreenlock: Type.Optional(
      Type.Boolean({
        description:
          'Whether or not screenlock is required for the DevicePolicy to be true. Defaults to `false`.',
      }),
    ),
  },
  {
    ref: 'DevicePolicy',
    description:
      '`DevicePolicy` specifies device specific restrictions necessary to acquire a given access level. A `DevicePolicy` specifies requirements for requests from devices to be granted access levels, it does not do any enforcement on the device. `DevicePolicy` acts as an AND over all specified fields, and each repeated field is an OR over its elements. Any unset fields are ignored. For example, if the proto is { os_type : DESKTOP_WINDOWS, os_type : DESKTOP_LINUX, encryption_status: ENCRYPTED}, then the DevicePolicy will be true for requests originating from encrypted Linux desktops and encrypted Windows desktops.',
  },
)

export type DevicePolicy = Static<typeof DevicePolicySchema>

export const ConditionSchema = Type.Object(
  {
    devicePolicy: Type.Optional(DevicePolicySchema),
    ipSubnetworks: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'CIDR block IP subnetwork specification. May be IPv4 or IPv6. Note that for a CIDR IP address block, the specified IP address portion must be properly truncated (i.e. all the host bits must be zero) or the input is considered malformed. For example, "192.0.2.0/24" is accepted but "192.0.2.1/24" is not. Similarly, for IPv6, "2001:db8::/32" is accepted whereas "2001:db8::1/32" is not. The originating IP of a request must be in one of the listed subnets in order for this Condition to be true. If empty, all IP addresses are allowed.',
      }),
    ),
    members: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The request must be made by one of the provided user or service accounts. Groups are not supported. Syntax: `user:{emailid}` `serviceAccount:{emailid}` If not specified, a request may come from any user.',
      }),
    ),
    negate: Type.Optional(
      Type.Boolean({
        description:
          'Whether to negate the Condition. If true, the Condition becomes a NAND over its non-empty fields, each field must be false for the Condition overall to be satisfied. Defaults to false.',
      }),
    ),
    regions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The request must originate from one of the provided countries/regions. Must be valid ISO 3166-1 alpha-2 codes.',
      }),
    ),
    requiredAccessLevels: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of other access levels defined in the same `Policy`, referenced by resource name. Referencing an `AccessLevel` which does not exist is an error. All access levels listed must be granted for the Condition to be true. Example: "`accessPolicies/MY_POLICY/accessLevels/LEVEL_NAME"`',
      }),
    ),
  },
  {
    ref: 'Condition',
    description:
      'A condition necessary for an `AccessLevel` to be granted. The Condition is an AND over its fields. So a Condition is true if: 1) the request IP is from one of the listed subnetworks AND 2) the originating device complies with the listed device policy AND 3) all listed access levels are granted AND 4) the request was sent at a time allowed by the DateTimeRestriction.',
  },
)

export type Condition = Static<typeof ConditionSchema>

export const BasicLevelSchema = Type.Object(
  {
    combiningFunction: Type.Optional(
      Type.Union([Type.Literal('AND'), Type.Literal('OR')], {
        description:
          'How the `conditions` list should be combined to determine if a request is granted this `AccessLevel`. If AND is used, each `Condition` in `conditions` must be satisfied for the `AccessLevel` to be applied. If OR is used, at least one `Condition` in `conditions` must be satisfied for the `AccessLevel` to be applied. Default behavior is AND.',
      }),
    ),
    conditions: Type.Optional(
      Type.Array(ConditionSchema, {
        description: 'Required. A list of requirements for the `AccessLevel` to be granted.',
      }),
    ),
  },
  {
    ref: 'BasicLevel',
    description: '`BasicLevel` is an `AccessLevel` using a set of recommended features.',
  },
)

export type BasicLevel = Static<typeof BasicLevelSchema>

export const ExprSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
      }),
    ),
    expression: Type.Optional(
      Type.String({
        description:
          'Textual representation of an expression in Common Expression Language syntax.',
      }),
    ),
    location: Type.Optional(
      Type.String({
        description:
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
      }),
    ),
    title: Type.Optional(
      Type.String({
        description:
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
      }),
    ),
  },
  {
    ref: 'Expr',
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  },
)

export type Expr = Static<typeof ExprSchema>

export const CustomLevelSchema = Type.Object(
  { expr: Type.Optional(ExprSchema) },
  {
    ref: 'CustomLevel',
    description:
      '`CustomLevel` is an `AccessLevel` using the Cloud Common Expression Language to represent the necessary conditions for the level to apply to a request. See CEL spec at: https://github.com/google/cel-spec',
  },
)

export type CustomLevel = Static<typeof CustomLevelSchema>

export const AccessLevelSchema = Type.Object(
  {
    basic: Type.Optional(BasicLevelSchema),
    custom: Type.Optional(CustomLevelSchema),
    description: Type.Optional(
      Type.String({
        description: 'Description of the `AccessLevel` and its use. Does not affect behavior.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Resource name for the `AccessLevel`. Format: `accessPolicies/{access_policy}/accessLevels/{access_level}`. The `access_level` component must begin with a letter, followed by alphanumeric characters or `_`. Its maximum length is 50 characters. After you create an `AccessLevel`, you cannot change its `name`.',
      }),
    ),
    title: Type.Optional(
      Type.String({ description: 'Human readable title. Must be unique within the Policy.' }),
    ),
  },
  {
    ref: 'AccessLevel',
    description:
      'An `AccessLevel` is a label that can be applied to requests to Google Cloud services, along with a list of requirements necessary for the label to be applied.',
  },
)

export type AccessLevel = Static<typeof AccessLevelSchema>

export const AccessPolicySchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Output only. Resource name of the `AccessPolicy`. Format: `accessPolicies/{policy_id}`',
      }),
    ),
    parent: Type.Optional(
      Type.String({
        description:
          'Required. The parent of this `AccessPolicy` in the Cloud Resource Hierarchy. Currently immutable once created. Format: `organizations/{organization_id}`',
      }),
    ),
    title: Type.Optional(
      Type.String({ description: 'Required. Human readable title. Does not affect behavior.' }),
    ),
  },
  {
    ref: 'AccessPolicy',
    description:
      '`AccessPolicy` is a container for `AccessLevels` (which define the necessary attributes to use Google Cloud services) and `ServicePerimeters` (which define regions of services able to freely pass data within a perimeter). An access policy is globally visible within an organization, and the restrictions it specifies apply to all projects within an organization.',
  },
)

export type AccessPolicy = Static<typeof AccessPolicySchema>

export const ListAccessLevelsResponseSchema = Type.Object(
  {
    accessLevels: Type.Optional(
      Type.Array(AccessLevelSchema, { description: 'List of the Access Level instances.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The pagination token to retrieve the next page of results. If the value is empty, no further results remain.',
      }),
    ),
  },
  { ref: 'ListAccessLevelsResponse', description: 'A response to `ListAccessLevelsRequest`.' },
)

export type ListAccessLevelsResponse = Static<typeof ListAccessLevelsResponseSchema>

export const ListAccessPoliciesResponseSchema = Type.Object(
  {
    accessPolicies: Type.Optional(
      Type.Array(AccessPolicySchema, { description: 'List of the AccessPolicy instances.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The pagination token to retrieve the next page of results. If the value is empty, no further results remain.',
      }),
    ),
  },
  { ref: 'ListAccessPoliciesResponse', description: 'A response to `ListAccessPoliciesRequest`.' },
)

export type ListAccessPoliciesResponse = Static<typeof ListAccessPoliciesResponseSchema>

export const VpcAccessibleServicesSchema = Type.Object(
  {
    allowedServices: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "The list of APIs usable within the Service Perimeter. Must be empty unless 'enable_restriction' is True. You can specify a list of individual services, as well as include the 'RESTRICTED-SERVICES' value, which automatically includes all of the services protected by the perimeter.",
      }),
    ),
    enableRestriction: Type.Optional(
      Type.Boolean({
        description:
          "Whether to restrict API calls within the Service Perimeter to the list of APIs specified in 'allowed_services'.",
      }),
    ),
  },
  {
    ref: 'VpcAccessibleServices',
    description: 'Specifies how APIs are allowed to communicate within the Service Perimeter.',
  },
)

export type VpcAccessibleServices = Static<typeof VpcAccessibleServicesSchema>

export const ServicePerimeterConfigSchema = Type.Object(
  {
    accessLevels: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of `AccessLevel` resource names that allow resources within the `ServicePerimeter` to be accessed from the internet. `AccessLevels` listed must be in the same policy as this `ServicePerimeter`. Referencing a nonexistent `AccessLevel` is a syntax error. If no `AccessLevel` names are listed, resources within the perimeter can only be accessed via Google Cloud calls with request origins within the perimeter. Example: `"accessPolicies/MY_POLICY/accessLevels/MY_LEVEL"`. For Service Perimeter Bridge, must be empty.',
      }),
    ),
    resources: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of Google Cloud resources that are inside of the service perimeter. Currently only projects are allowed. Format: `projects/{project_number}`',
      }),
    ),
    restrictedServices: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Google Cloud services that are subject to the Service Perimeter restrictions. Must contain a list of services. For example, if `storage.googleapis.com` is specified, access to the storage buckets inside the perimeter must meet the perimeter's access restrictions.",
      }),
    ),
    unrestrictedServices: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Google Cloud services that are not subject to the Service Perimeter restrictions. Deprecated. Must be set to a single wildcard "*". The wildcard means that unless explicitly specified by "restricted_services" list, any service is treated as unrestricted.',
      }),
    ),
    vpcAccessibleServices: Type.Optional(VpcAccessibleServicesSchema),
  },
  {
    ref: 'ServicePerimeterConfig',
    description:
      '`ServicePerimeterConfig` specifies a set of Google Cloud resources that describe specific Service Perimeter configuration.',
  },
)

export type ServicePerimeterConfig = Static<typeof ServicePerimeterConfigSchema>

export const ServicePerimeterSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'Description of the `ServicePerimeter` and its use. Does not affect behavior.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Resource name for the `ServicePerimeter`. Format: `accessPolicies/{access_policy}/servicePerimeters/{service_perimeter}`. The `service_perimeter` component must begin with a letter, followed by alphanumeric characters or `_`. After you create a `ServicePerimeter`, you cannot change its `name`.',
      }),
    ),
    perimeterType: Type.Optional(
      Type.Union([Type.Literal('PERIMETER_TYPE_REGULAR'), Type.Literal('PERIMETER_TYPE_BRIDGE')], {
        description:
          'Perimeter type indicator. A single project is allowed to be a member of single regular perimeter, but multiple service perimeter bridges. A project cannot be a included in a perimeter bridge without being included in regular perimeter. For perimeter bridges, restricted/unrestricted service lists as well as access lists must be empty.',
      }),
    ),
    status: Type.Optional(ServicePerimeterConfigSchema),
    title: Type.Optional(
      Type.String({ description: 'Human readable title. Must be unique within the Policy.' }),
    ),
  },
  {
    ref: 'ServicePerimeter',
    description:
      '`ServicePerimeter` describes a set of Google Cloud resources which can freely import and export data amongst themselves, but not export outside of the `ServicePerimeter`. If a request with a source within this `ServicePerimeter` has a target outside of the `ServicePerimeter`, the request will be blocked. Otherwise the request is allowed. There are two types of Service Perimeter - Regular and Bridge. Regular Service Perimeters cannot overlap, a single Google Cloud project can only belong to a single regular Service Perimeter. Service Perimeter Bridges can contain only Google Cloud projects as members, a single Google Cloud project may belong to multiple Service Perimeter Bridges.',
  },
)

export type ServicePerimeter = Static<typeof ServicePerimeterSchema>

export const ListServicePerimetersResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The pagination token to retrieve the next page of results. If the value is empty, no further results remain.',
      }),
    ),
    servicePerimeters: Type.Optional(
      Type.Array(ServicePerimeterSchema, {
        description: 'List of the Service Perimeter instances.',
      }),
    ),
  },
  {
    ref: 'ListServicePerimetersResponse',
    description: 'A response to `ListServicePerimetersRequest`.',
  },
)

export type ListServicePerimetersResponse = Static<typeof ListServicePerimetersResponseSchema>

export const StatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    ref: 'Status',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type Status = Static<typeof StatusSchema>

export const OperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: Type.Optional(StatusSchema),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        },
      ),
    ),
  },
  {
    ref: 'Operation',
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export type Operation = Static<typeof OperationSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
