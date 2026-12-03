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

export const AnalyzeIamPolicyLongrunningMetadataSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation was created.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'AnalyzeIamPolicyLongrunningMetadata',
    description:
      'Represents the metadata of the longrunning operation for the AnalyzeIamPolicyLongrunning RPC.',
  },
)

export type AnalyzeIamPolicyLongrunningMetadata = Static<
  typeof AnalyzeIamPolicyLongrunningMetadataSchema
>

export const AnalyzeIamPolicyLongrunningResponseSchema = Type.Object(
  {},
  {
    ref: 'AnalyzeIamPolicyLongrunningResponse',
    description: 'A response message for AssetService.AnalyzeIamPolicyLongrunning.',
  },
)

export type AnalyzeIamPolicyLongrunningResponse = Static<
  typeof AnalyzeIamPolicyLongrunningResponseSchema
>

export const AuditLogConfigSchema = Type.Object(
  {
    exemptedMembers: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
      }),
    ),
    logType: Type.Optional(
      Type.Union(
        [
          Type.Literal('LOG_TYPE_UNSPECIFIED'),
          Type.Literal('ADMIN_READ'),
          Type.Literal('DATA_WRITE'),
          Type.Literal('DATA_READ'),
        ],
        { description: 'The log type that this config enables.' },
      ),
    ),
  },
  {
    ref: 'AuditLogConfig',
    description:
      'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
  },
)

export type AuditLogConfig = Static<typeof AuditLogConfigSchema>

export const AuditConfigSchema = Type.Object(
  {
    auditLogConfigs: Type.Optional(
      Type.Array(AuditLogConfigSchema, {
        description: 'The configuration for logging of each type of permission.',
      }),
    ),
    service: Type.Optional(
      Type.String({
        description:
          'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
      }),
    ),
  },
  {
    ref: 'AuditConfig',
    description:
      'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
  },
)

export type AuditConfig = Static<typeof AuditConfigSchema>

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

export const BindingSchema = Type.Object(
  {
    condition: Type.Optional(ExprSchema),
    members: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
      }),
    ),
    role: Type.Optional(
      Type.String({
        description:
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
      }),
    ),
  },
  { ref: 'Binding', description: 'Associates `members`, or principals, with a `role`.' },
)

export type Binding = Static<typeof BindingSchema>

export const GoogleIdentityAccesscontextmanagerV1OsConstraintSchema = Type.Object(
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
    ref: 'GoogleIdentityAccesscontextmanagerV1OsConstraint',
    description: 'A restriction on the OS type and version of devices making requests.',
  },
)

export type GoogleIdentityAccesscontextmanagerV1OsConstraint = Static<
  typeof GoogleIdentityAccesscontextmanagerV1OsConstraintSchema
>

export const GoogleIdentityAccesscontextmanagerV1DevicePolicySchema = Type.Object(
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
      Type.Array(GoogleIdentityAccesscontextmanagerV1OsConstraintSchema, {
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
    ref: 'GoogleIdentityAccesscontextmanagerV1DevicePolicy',
    description:
      '`DevicePolicy` specifies device specific restrictions necessary to acquire a given access level. A `DevicePolicy` specifies requirements for requests from devices to be granted access levels, it does not do any enforcement on the device. `DevicePolicy` acts as an AND over all specified fields, and each repeated field is an OR over its elements. Any unset fields are ignored. For example, if the proto is { os_type : DESKTOP_WINDOWS, os_type : DESKTOP_LINUX, encryption_status: ENCRYPTED}, then the DevicePolicy will be true for requests originating from encrypted Linux desktops and encrypted Windows desktops.',
  },
)

export type GoogleIdentityAccesscontextmanagerV1DevicePolicy = Static<
  typeof GoogleIdentityAccesscontextmanagerV1DevicePolicySchema
>

export const GoogleIdentityAccesscontextmanagerV1ConditionSchema = Type.Object(
  {
    devicePolicy: Type.Optional(GoogleIdentityAccesscontextmanagerV1DevicePolicySchema),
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
    ref: 'GoogleIdentityAccesscontextmanagerV1Condition',
    description:
      'A condition necessary for an `AccessLevel` to be granted. The Condition is an AND over its fields. So a Condition is true if: 1) the request IP is from one of the listed subnetworks AND 2) the originating device complies with the listed device policy AND 3) all listed access levels are granted AND 4) the request was sent at a time allowed by the DateTimeRestriction.',
  },
)

export type GoogleIdentityAccesscontextmanagerV1Condition = Static<
  typeof GoogleIdentityAccesscontextmanagerV1ConditionSchema
>

export const GoogleIdentityAccesscontextmanagerV1BasicLevelSchema = Type.Object(
  {
    combiningFunction: Type.Optional(
      Type.Union([Type.Literal('AND'), Type.Literal('OR')], {
        description:
          'How the `conditions` list should be combined to determine if a request is granted this `AccessLevel`. If AND is used, each `Condition` in `conditions` must be satisfied for the `AccessLevel` to be applied. If OR is used, at least one `Condition` in `conditions` must be satisfied for the `AccessLevel` to be applied. Default behavior is AND.',
      }),
    ),
    conditions: Type.Optional(
      Type.Array(GoogleIdentityAccesscontextmanagerV1ConditionSchema, {
        description: 'Required. A list of requirements for the `AccessLevel` to be granted.',
      }),
    ),
  },
  {
    ref: 'GoogleIdentityAccesscontextmanagerV1BasicLevel',
    description: '`BasicLevel` is an `AccessLevel` using a set of recommended features.',
  },
)

export type GoogleIdentityAccesscontextmanagerV1BasicLevel = Static<
  typeof GoogleIdentityAccesscontextmanagerV1BasicLevelSchema
>

export const GoogleIdentityAccesscontextmanagerV1CustomLevelSchema = Type.Object(
  { expr: Type.Optional(ExprSchema) },
  {
    ref: 'GoogleIdentityAccesscontextmanagerV1CustomLevel',
    description:
      '`CustomLevel` is an `AccessLevel` using the Cloud Common Expression Language to represent the necessary conditions for the level to apply to a request. See CEL spec at: https://github.com/google/cel-spec',
  },
)

export type GoogleIdentityAccesscontextmanagerV1CustomLevel = Static<
  typeof GoogleIdentityAccesscontextmanagerV1CustomLevelSchema
>

export const GoogleIdentityAccesscontextmanagerV1AccessLevelSchema = Type.Object(
  {
    basic: Type.Optional(GoogleIdentityAccesscontextmanagerV1BasicLevelSchema),
    custom: Type.Optional(GoogleIdentityAccesscontextmanagerV1CustomLevelSchema),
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
    ref: 'GoogleIdentityAccesscontextmanagerV1AccessLevel',
    description:
      'An `AccessLevel` is a label that can be applied to requests to Google Cloud services, along with a list of requirements necessary for the label to be applied.',
  },
)

export type GoogleIdentityAccesscontextmanagerV1AccessLevel = Static<
  typeof GoogleIdentityAccesscontextmanagerV1AccessLevelSchema
>

export const GoogleIdentityAccesscontextmanagerV1AccessPolicySchema = Type.Object(
  {
    etag: Type.Optional(
      Type.String({
        description:
          'Output only. An opaque identifier for the current version of the `AccessPolicy`. This will always be a strongly validated etag, meaning that two Access Polices will be identical if and only if their etags are identical. Clients should not expect this to be in any specific format.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. Resource name of the `AccessPolicy`. Format: `accessPolicies/{access_policy}`',
      }),
    ),
    parent: Type.Optional(
      Type.String({
        description:
          'Required. The parent of this `AccessPolicy` in the Cloud Resource Hierarchy. Currently immutable once created. Format: `organizations/{organization_id}`',
      }),
    ),
    scopes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The scopes of a policy define which resources an ACM policy can restrict, and where ACM resources can be referenced. For example, a policy with scopes=["folders/123"] has the following behavior: - vpcsc perimeters can only restrict projects within folders/123 - access levels can only be referenced by resources within folders/123. If empty, there are no limitations on which resources can be restricted by an ACM policy, and there are no limitations on where ACM resources can be referenced. Only one policy can include a given scope (attempting to create a second policy which includes "folders/123" will result in an error). Currently, scopes cannot be modified after a policy is created. Currently, policies can only have a single scope. Format: list of `folders/{folder_number}` or `projects/{project_number}`',
      }),
    ),
    title: Type.Optional(
      Type.String({ description: 'Required. Human readable title. Does not affect behavior.' }),
    ),
  },
  {
    ref: 'GoogleIdentityAccesscontextmanagerV1AccessPolicy',
    description:
      '`AccessPolicy` is a container for `AccessLevels` (which define the necessary attributes to use Google Cloud services) and `ServicePerimeters` (which define regions of services able to freely pass data within a perimeter). An access policy is globally visible within an organization, and the restrictions it specifies apply to all projects within an organization.',
  },
)

export type GoogleIdentityAccesscontextmanagerV1AccessPolicy = Static<
  typeof GoogleIdentityAccesscontextmanagerV1AccessPolicySchema
>

export const PolicySchema = Type.Object(
  {
    auditConfigs: Type.Optional(
      Type.Array(AuditConfigSchema, {
        description: 'Specifies cloud audit logging configuration for this policy.',
      }),
    ),
    bindings: Type.Optional(
      Type.Array(BindingSchema, {
        description:
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
      }),
    ),
    version: Type.Optional(
      Type.Integer({
        description:
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      }),
    ),
  },
  {
    ref: 'Policy',
    description:
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  },
)

export type Policy = Static<typeof PolicySchema>

export const GoogleCloudOrgpolicyV1BooleanPolicySchema = Type.Object(
  {
    enforced: Type.Optional(
      Type.Boolean({
        description:
          'If `true`, then the `Policy` is enforced. If `false`, then any configuration is acceptable. Suppose you have a `Constraint` `constraints/compute.disableSerialPortAccess` with `constraint_default` set to `ALLOW`. A `Policy` for that `Constraint` exhibits the following behavior: - If the `Policy` at this resource has enforced set to `false`, serial port connection attempts will be allowed. - If the `Policy` at this resource has enforced set to `true`, serial port connection attempts will be refused. - If the `Policy` at this resource is `RestoreDefault`, serial port connection attempts will be allowed. - If no `Policy` is set at this resource or anywhere higher in the resource hierarchy, serial port connection attempts will be allowed. - If no `Policy` is set at this resource, but one exists higher in the resource hierarchy, the behavior is as if the`Policy` were set at this resource. The following examples demonstrate the different possible layerings: Example 1 (nearest `Constraint` wins): `organizations/foo` has a `Policy` with: {enforced: false} `projects/bar` has no `Policy` set. The constraint at `projects/bar` and `organizations/foo` will not be enforced. Example 2 (enforcement gets replaced): `organizations/foo` has a `Policy` with: {enforced: false} `projects/bar` has a `Policy` with: {enforced: true} The constraint at `organizations/foo` is not enforced. The constraint at `projects/bar` is enforced. Example 3 (RestoreDefault): `organizations/foo` has a `Policy` with: {enforced: true} `projects/bar` has a `Policy` with: {RestoreDefault: {}} The constraint at `organizations/foo` is enforced. The constraint at `projects/bar` is not enforced, because `constraint_default` for the `Constraint` is `ALLOW`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudOrgpolicyV1BooleanPolicy',
    description:
      'Used in `policy_type` to specify how `boolean_policy` will behave at this resource.',
  },
)

export type GoogleCloudOrgpolicyV1BooleanPolicy = Static<
  typeof GoogleCloudOrgpolicyV1BooleanPolicySchema
>

export const GoogleCloudOrgpolicyV1ListPolicySchema = Type.Object(
  {
    allValues: Type.Optional(
      Type.Union(
        [Type.Literal('ALL_VALUES_UNSPECIFIED'), Type.Literal('ALLOW'), Type.Literal('DENY')],
        { description: 'The policy all_values state.' },
      ),
    ),
    allowedValues: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of values allowed at this resource. Can only be set if `all_values` is set to `ALL_VALUES_UNSPECIFIED`.',
      }),
    ),
    deniedValues: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of values denied at this resource. Can only be set if `all_values` is set to `ALL_VALUES_UNSPECIFIED`.',
      }),
    ),
    inheritFromParent: Type.Optional(
      Type.Boolean({
        description:
          'Determines the inheritance behavior for this `Policy`. By default, a `ListPolicy` set at a resource supersedes any `Policy` set anywhere up the resource hierarchy. However, if `inherit_from_parent` is set to `true`, then the values from the effective `Policy` of the parent resource are inherited, meaning the values set in this `Policy` are added to the values inherited up the hierarchy. Setting `Policy` hierarchies that inherit both allowed values and denied values isn\'t recommended in most circumstances to keep the configuration simple and understandable. However, it is possible to set a `Policy` with `allowed_values` set that inherits a `Policy` with `denied_values` set. In this case, the values that are allowed must be in `allowed_values` and not present in `denied_values`. For example, suppose you have a `Constraint` `constraints/serviceuser.services`, which has a `constraint_type` of `list_constraint`, and with `constraint_default` set to `ALLOW`. Suppose that at the Organization level, a `Policy` is applied that restricts the allowed API activations to {`E1`, `E2`}. Then, if a `Policy` is applied to a project below the Organization that has `inherit_from_parent` set to `false` and field all_values set to DENY, then an attempt to activate any API will be denied. The following examples demonstrate different possible layerings for `projects/bar` parented by `organizations/foo`: Example 1 (no inherited values): `organizations/foo` has a `Policy` with values: {allowed_values: "E1" allowed_values:"E2"} `projects/bar` has `inherit_from_parent` `false` and values: {allowed_values: "E3" allowed_values: "E4"} The accepted values at `organizations/foo` are `E1`, `E2`. The accepted values at `projects/bar` are `E3`, and `E4`. Example 2 (inherited values): `organizations/foo` has a `Policy` with values: {allowed_values: "E1" allowed_values:"E2"} `projects/bar` has a `Policy` with values: {value: "E3" value: "E4" inherit_from_parent: true} The accepted values at `organizations/foo` are `E1`, `E2`. The accepted values at `projects/bar` are `E1`, `E2`, `E3`, and `E4`. Example 3 (inheriting both allowed and denied values): `organizations/foo` has a `Policy` with values: {allowed_values: "E1" allowed_values: "E2"} `projects/bar` has a `Policy` with: {denied_values: "E1"} The accepted values at `organizations/foo` are `E1`, `E2`. The value accepted at `projects/bar` is `E2`. Example 4 (RestoreDefault): `organizations/foo` has a `Policy` with values: {allowed_values: "E1" allowed_values:"E2"} `projects/bar` has a `Policy` with values: {RestoreDefault: {}} The accepted values at `organizations/foo` are `E1`, `E2`. The accepted values at `projects/bar` are either all or none depending on the value of `constraint_default` (if `ALLOW`, all; if `DENY`, none). Example 5 (no policy inherits parent policy): `organizations/foo` has no `Policy` set. `projects/bar` has no `Policy` set. The accepted values at both levels are either all or none depending on the value of `constraint_default` (if `ALLOW`, all; if `DENY`, none). Example 6 (ListConstraint allowing all): `organizations/foo` has a `Policy` with values: {allowed_values: "E1" allowed_values: "E2"} `projects/bar` has a `Policy` with: {all: ALLOW} The accepted values at `organizations/foo` are `E1`, E2`. Any value is accepted at `projects/bar`. Example 7 (ListConstraint allowing none): `organizations/foo` has a `Policy` with values: {allowed_values: "E1" allowed_values: "E2"} `projects/bar` has a `Policy` with: {all: DENY} The accepted values at `organizations/foo` are `E1`, E2`. No value is accepted at `projects/bar`. Example 10 (allowed and denied subtrees of Resource Manager hierarchy): Given the following resource hierarchy O1->{F1, F2}; F1->{P1}; F2->{P2, P3}, `organizations/foo` has a `Policy` with values: {allowed_values: "under:organizations/O1"} `projects/bar` has a `Policy` with: {allowed_values: "under:projects/P3"} {denied_values: "under:folders/F2"} The accepted values at `organizations/foo` are `organizations/O1`, `folders/F1`, `folders/F2`, `projects/P1`, `projects/P2`, `projects/P3`. The accepted values at `projects/bar` are `organizations/O1`, `folders/F1`, `projects/P1`.',
      }),
    ),
    suggestedValue: Type.Optional(
      Type.String({
        description:
          'Optional. The Google Cloud Console will try to default to a configuration that matches the value specified in this `Policy`. If `suggested_value` is not set, it will inherit the value specified higher in the hierarchy, unless `inherit_from_parent` is `false`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudOrgpolicyV1ListPolicy',
    description:
      'Used in `policy_type` to specify how `list_policy` behaves at this resource. `ListPolicy` can define specific values and subtrees of Cloud Resource Manager resource hierarchy (`Organizations`, `Folders`, `Projects`) that are allowed or denied by setting the `allowed_values` and `denied_values` fields. This is achieved by using the `under:` and optional `is:` prefixes. The `under:` prefix is used to denote resource subtree values. The `is:` prefix is used to denote specific values, and is required only if the value contains a ":". Values prefixed with "is:" are treated the same as values with no prefix. Ancestry subtrees must be in one of the following formats: - "projects/", e.g. "projects/tokyo-rain-123" - "folders/", e.g. "folders/1234" - "organizations/", e.g. "organizations/1234" The `supports_under` field of the associated `Constraint` defines whether ancestry prefixes can be used. You can set `allowed_values` and `denied_values` in the same `Policy` if `all_values` is `ALL_VALUES_UNSPECIFIED`. `ALLOW` or `DENY` are used to allow or deny all values. If `all_values` is set to either `ALLOW` or `DENY`, `allowed_values` and `denied_values` must be unset.',
  },
)

export type GoogleCloudOrgpolicyV1ListPolicy = Static<typeof GoogleCloudOrgpolicyV1ListPolicySchema>

export const GoogleCloudOrgpolicyV1RestoreDefaultSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudOrgpolicyV1RestoreDefault',
    description:
      'Ignores policies set above this resource and restores the `constraint_default` enforcement behavior of the specific `Constraint` at this resource. Suppose that `constraint_default` is set to `ALLOW` for the `Constraint` `constraints/serviceuser.services`. Suppose that organization foo.com sets a `Policy` at their Organization resource node that restricts the allowed service activations to deny all service activations. They could then set a `Policy` with the `policy_type` `restore_default` on several experimental projects, restoring the `constraint_default` enforcement of the `Constraint` for only those projects, allowing those projects to have all services activated.',
  },
)

export type GoogleCloudOrgpolicyV1RestoreDefault = Static<
  typeof GoogleCloudOrgpolicyV1RestoreDefaultSchema
>

export const GoogleCloudOrgpolicyV1PolicySchema = Type.Object(
  {
    booleanPolicy: Type.Optional(GoogleCloudOrgpolicyV1BooleanPolicySchema),
    constraint: Type.Optional(
      Type.String({
        description:
          'The name of the `Constraint` the `Policy` is configuring, for example, `constraints/serviceuser.services`. A [list of available constraints](/resource-manager/docs/organization-policy/org-policy-constraints) is available. Immutable after creation.',
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          'An opaque tag indicating the current version of the `Policy`, used for concurrency control. When the `Policy` is returned from either a `GetPolicy` or a `ListOrgPolicy` request, this `etag` indicates the version of the current `Policy` to use when executing a read-modify-write loop. When the `Policy` is returned from a `GetEffectivePolicy` request, the `etag` will be unset. When the `Policy` is used in a `SetOrgPolicy` method, use the `etag` value that was returned from a `GetOrgPolicy` request as part of a read-modify-write loop for concurrency control. Not setting the `etag`in a `SetOrgPolicy` request will result in an unconditional write of the `Policy`.',
      }),
    ),
    listPolicy: Type.Optional(GoogleCloudOrgpolicyV1ListPolicySchema),
    restoreDefault: Type.Optional(GoogleCloudOrgpolicyV1RestoreDefaultSchema),
    updateTime: Type.Optional(
      Type.String({
        description:
          'The time stamp the `Policy` was previously updated. This is set by the server, not specified by the caller, and represents the last time a call to `SetOrgPolicy` was made for that `Policy`. Any value set by the client will be ignored.',
      }),
    ),
    version: Type.Optional(
      Type.Integer({ description: 'Version of the `Policy`. Default version is 0;' }),
    ),
  },
  {
    ref: 'GoogleCloudOrgpolicyV1Policy',
    description:
      'Defines a Cloud Organization `Policy` which is used to specify `Constraints` for configurations of Cloud Platform resources.',
  },
)

export type GoogleCloudOrgpolicyV1Policy = Static<typeof GoogleCloudOrgpolicyV1PolicySchema>

export const GoogleCloudAssetV1p7beta1RelatedAssetSchema = Type.Object(
  {
    ancestors: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The ancestors of an asset in Google Cloud [resource hierarchy](https://cloud.google.com/resource-manager/docs/cloud-platform-resource-hierarchy), represented as a list of relative resource names. An ancestry path starts with the closest ancestor in the hierarchy and ends at root. Example: `["projects/123456789", "folders/5432", "organizations/1234"]`',
      }),
    ),
    asset: Type.Optional(
      Type.String({
        description:
          'The full name of the asset. Example: `//compute.googleapis.com/projects/my_project_123/zones/zone1/instances/instance1` See [Resource names](https://cloud.google.com/apis/design/resource_names#full_resource_name) for more information.',
      }),
    ),
    assetType: Type.Optional(
      Type.String({
        description:
          'The type of the asset. Example: `compute.googleapis.com/Disk` See [Supported asset types](https://cloud.google.com/asset-inventory/docs/supported-asset-types) for more information.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudAssetV1p7beta1RelatedAsset',
    description:
      'An asset identify in Google Cloud which contains its name, type and ancestors. An asset can be any resource in the Google Cloud [resource hierarchy](https://cloud.google.com/resource-manager/docs/cloud-platform-resource-hierarchy), a resource outside the Google Cloud resource hierarchy (such as Google Kubernetes Engine clusters and objects), or a policy (e.g. IAM policy). See [Supported asset types](https://cloud.google.com/asset-inventory/docs/supported-asset-types) for more information.',
  },
)

export type GoogleCloudAssetV1p7beta1RelatedAsset = Static<
  typeof GoogleCloudAssetV1p7beta1RelatedAssetSchema
>

export const GoogleCloudAssetV1p7beta1RelationshipAttributesSchema = Type.Object(
  {
    action: Type.Optional(
      Type.String({ description: 'The detail of the relationship, e.g. `contains`, `attaches`' }),
    ),
    sourceResourceType: Type.Optional(
      Type.String({
        description: 'The source asset type. Example: `compute.googleapis.com/Instance`',
      }),
    ),
    targetResourceType: Type.Optional(
      Type.String({ description: 'The target asset type. Example: `compute.googleapis.com/Disk`' }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the relationship type. Example: `INSTANCE_TO_INSTANCEGROUP`',
      }),
    ),
  },
  {
    ref: 'GoogleCloudAssetV1p7beta1RelationshipAttributes',
    description:
      'The relationship attributes which include `type`, `source_resource_type`, `target_resource_type` and `action`.',
  },
)

export type GoogleCloudAssetV1p7beta1RelationshipAttributes = Static<
  typeof GoogleCloudAssetV1p7beta1RelationshipAttributesSchema
>

export const GoogleCloudAssetV1p7beta1RelatedAssetsSchema = Type.Object(
  {
    assets: Type.Optional(
      Type.Array(GoogleCloudAssetV1p7beta1RelatedAssetSchema, {
        description: 'The peer resources of the relationship.',
      }),
    ),
    relationshipAttributes: Type.Optional(GoogleCloudAssetV1p7beta1RelationshipAttributesSchema),
  },
  {
    ref: 'GoogleCloudAssetV1p7beta1RelatedAssets',
    description: 'The detailed related assets with the `relationship_type`.',
  },
)

export type GoogleCloudAssetV1p7beta1RelatedAssets = Static<
  typeof GoogleCloudAssetV1p7beta1RelatedAssetsSchema
>

export const GoogleCloudAssetV1p7beta1ResourceSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'The content of the resource, in which some sensitive fields are removed and may not be present.',
      }),
    ),
    discoveryDocumentUri: Type.Optional(
      Type.String({
        description:
          "The URL of the discovery document containing the resource's JSON schema. Example: `https://www.googleapis.com/discovery/v1/apis/compute/v1/rest` This value is unspecified for resources that do not have an API based on a discovery document, such as Cloud Bigtable.",
      }),
    ),
    discoveryName: Type.Optional(
      Type.String({
        description:
          'The JSON schema name listed in the discovery document. Example: `Project` This value is unspecified for resources that do not have an API based on a discovery document, such as Cloud Bigtable.',
      }),
    ),
    location: Type.Optional(
      Type.String({
        description:
          'The location of the resource in Google Cloud, such as its zone and region. For more information, see https://cloud.google.com/about/locations/.',
      }),
    ),
    parent: Type.Optional(
      Type.String({
        description:
          'The full name of the immediate parent of this resource. See [Resource Names](https://cloud.google.com/apis/design/resource_names#full_resource_name) for more information. For Google Cloud assets, this value is the parent resource defined in the [IAM policy hierarchy](https://cloud.google.com/iam/docs/overview#policy_hierarchy). Example: `//cloudresourcemanager.googleapis.com/projects/my_project_123` For third-party assets, this field may be set differently.',
      }),
    ),
    resourceUrl: Type.Optional(
      Type.String({
        description:
          'The REST URL for accessing the resource. An HTTP `GET` request using this URL returns the resource itself. Example: `https://cloudresourcemanager.googleapis.com/v1/projects/my-project-123` This value is unspecified for resources without a REST API.',
      }),
    ),
    version: Type.Optional(Type.String({ description: 'The API version. Example: `v1`' })),
  },
  {
    ref: 'GoogleCloudAssetV1p7beta1Resource',
    description: 'A representation of a Google Cloud resource.',
  },
)

export type GoogleCloudAssetV1p7beta1Resource = Static<
  typeof GoogleCloudAssetV1p7beta1ResourceSchema
>

export const GoogleIdentityAccesscontextmanagerV1EgressFromSchema = Type.Object(
  {
    identities: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of identities that are allowed access through this [EgressPolicy]. Should be in the format of email address. The email address should represent individual user or service account only.',
      }),
    ),
    identityType: Type.Optional(
      Type.Union(
        [
          Type.Literal('IDENTITY_TYPE_UNSPECIFIED'),
          Type.Literal('ANY_IDENTITY'),
          Type.Literal('ANY_USER_ACCOUNT'),
          Type.Literal('ANY_SERVICE_ACCOUNT'),
        ],
        {
          description:
            'Specifies the type of identities that are allowed access to outside the perimeter. If left unspecified, then members of `identities` field will be allowed access.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleIdentityAccesscontextmanagerV1EgressFrom',
    description:
      'Defines the conditions under which an EgressPolicy matches a request. Conditions based on information about the source of the request. Note that if the destination of the request is also protected by a ServicePerimeter, then that ServicePerimeter must have an IngressPolicy which allows access in order for this request to succeed.',
  },
)

export type GoogleIdentityAccesscontextmanagerV1EgressFrom = Static<
  typeof GoogleIdentityAccesscontextmanagerV1EgressFromSchema
>

export const GoogleIdentityAccesscontextmanagerV1MethodSelectorSchema = Type.Object(
  {
    method: Type.Optional(
      Type.String({
        description:
          'Value for `method` should be a valid method name for the corresponding `service_name` in ApiOperation. If `*` used as value for `method`, then ALL methods and permissions are allowed.',
      }),
    ),
    permission: Type.Optional(
      Type.String({
        description:
          'Value for `permission` should be a valid Cloud IAM permission for the corresponding `service_name` in ApiOperation.',
      }),
    ),
  },
  {
    ref: 'GoogleIdentityAccesscontextmanagerV1MethodSelector',
    description: 'An allowed method or permission of a service specified in ApiOperation.',
  },
)

export type GoogleIdentityAccesscontextmanagerV1MethodSelector = Static<
  typeof GoogleIdentityAccesscontextmanagerV1MethodSelectorSchema
>

export const GoogleIdentityAccesscontextmanagerV1ApiOperationSchema = Type.Object(
  {
    methodSelectors: Type.Optional(
      Type.Array(GoogleIdentityAccesscontextmanagerV1MethodSelectorSchema, {
        description:
          'API methods or permissions to allow. Method or permission must belong to the service specified by `service_name` field. A single MethodSelector entry with `*` specified for the `method` field will allow all methods AND permissions for the service specified in `service_name`.',
      }),
    ),
    serviceName: Type.Optional(
      Type.String({
        description:
          'The name of the API whose methods or permissions the IngressPolicy or EgressPolicy want to allow. A single ApiOperation with `service_name` field set to `*` will allow all methods AND permissions for all services.',
      }),
    ),
  },
  {
    ref: 'GoogleIdentityAccesscontextmanagerV1ApiOperation',
    description: 'Identification for an API Operation.',
  },
)

export type GoogleIdentityAccesscontextmanagerV1ApiOperation = Static<
  typeof GoogleIdentityAccesscontextmanagerV1ApiOperationSchema
>

export const GoogleIdentityAccesscontextmanagerV1EgressToSchema = Type.Object(
  {
    externalResources: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "A list of external resources that are allowed to be accessed. Only AWS and Azure resources are supported. For Amazon S3, the supported format is s3://BUCKET_NAME. For Azure Storage, the supported format is azure://myaccount.blob.core.windows.net/CONTAINER_NAME. A request matches if it contains an external resource in this list (Example: s3://bucket/path). Currently '*' is not allowed.",
      }),
    ),
    operations: Type.Optional(
      Type.Array(GoogleIdentityAccesscontextmanagerV1ApiOperationSchema, {
        description:
          'A list of ApiOperations allowed to be performed by the sources specified in the corresponding EgressFrom. A request matches if it uses an operation/service in this list.',
      }),
    ),
    resources: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of resources, currently only projects in the form `projects/`, that are allowed to be accessed by sources defined in the corresponding EgressFrom. A request matches if it contains a resource in this list. If `*` is specified for `resources`, then this EgressTo rule will authorize access to all resources outside the perimeter.',
      }),
    ),
  },
  {
    ref: 'GoogleIdentityAccesscontextmanagerV1EgressTo',
    description:
      'Defines the conditions under which an EgressPolicy matches a request. Conditions are based on information about the ApiOperation intended to be performed on the `resources` specified. Note that if the destination of the request is also protected by a ServicePerimeter, then that ServicePerimeter must have an IngressPolicy which allows access in order for this request to succeed. The request must match `operations` AND `resources` fields in order to be allowed egress out of the perimeter.',
  },
)

export type GoogleIdentityAccesscontextmanagerV1EgressTo = Static<
  typeof GoogleIdentityAccesscontextmanagerV1EgressToSchema
>

export const GoogleIdentityAccesscontextmanagerV1EgressPolicySchema = Type.Object(
  {
    egressFrom: Type.Optional(GoogleIdentityAccesscontextmanagerV1EgressFromSchema),
    egressTo: Type.Optional(GoogleIdentityAccesscontextmanagerV1EgressToSchema),
  },
  {
    ref: 'GoogleIdentityAccesscontextmanagerV1EgressPolicy',
    description:
      'Policy for egress from perimeter. EgressPolicies match requests based on `egress_from` and `egress_to` stanzas. For an EgressPolicy to match, both `egress_from` and `egress_to` stanzas must be matched. If an EgressPolicy matches a request, the request is allowed to span the ServicePerimeter boundary. For example, an EgressPolicy can be used to allow VMs on networks within the ServicePerimeter to access a defined set of projects outside the perimeter in certain contexts (e.g. to read data from a Cloud Storage bucket or query against a BigQuery dataset). EgressPolicies are concerned with the *resources* that a request relates as well as the API services and API actions being used. They do not related to the direction of data movement. More detailed documentation for this concept can be found in the descriptions of EgressFrom and EgressTo.',
  },
)

export type GoogleIdentityAccesscontextmanagerV1EgressPolicy = Static<
  typeof GoogleIdentityAccesscontextmanagerV1EgressPolicySchema
>

export const GoogleIdentityAccesscontextmanagerV1IngressSourceSchema = Type.Object(
  {
    accessLevel: Type.Optional(
      Type.String({
        description:
          'An AccessLevel resource name that allow resources within the ServicePerimeters to be accessed from the internet. AccessLevels listed must be in the same policy as this ServicePerimeter. Referencing a nonexistent AccessLevel will cause an error. If no AccessLevel names are listed, resources within the perimeter can only be accessed via Google Cloud calls with request origins within the perimeter. Example: `accessPolicies/MY_POLICY/accessLevels/MY_LEVEL`. If a single `*` is specified for `access_level`, then all IngressSources will be allowed.',
      }),
    ),
    resource: Type.Optional(
      Type.String({
        description:
          'A Google Cloud resource that is allowed to ingress the perimeter. Requests from these resources will be allowed to access perimeter data. Currently only projects and VPCs are allowed. Project format: `projects/{project_number}` VPC network format: `//compute.googleapis.com/projects/{PROJECT_ID}/global/networks/{NAME}`. The project may be in any Google Cloud organization, not just the organization that the perimeter is defined in. `*` is not allowed, the case of allowing all Google Cloud resources only is not supported.',
      }),
    ),
  },
  {
    ref: 'GoogleIdentityAccesscontextmanagerV1IngressSource',
    description: 'The source that IngressPolicy authorizes access from.',
  },
)

export type GoogleIdentityAccesscontextmanagerV1IngressSource = Static<
  typeof GoogleIdentityAccesscontextmanagerV1IngressSourceSchema
>

export const GoogleIdentityAccesscontextmanagerV1IngressFromSchema = Type.Object(
  {
    identities: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of identities that are allowed access through this ingress policy. Should be in the format of email address. The email address should represent individual user or service account only.',
      }),
    ),
    identityType: Type.Optional(
      Type.Union(
        [
          Type.Literal('IDENTITY_TYPE_UNSPECIFIED'),
          Type.Literal('ANY_IDENTITY'),
          Type.Literal('ANY_USER_ACCOUNT'),
          Type.Literal('ANY_SERVICE_ACCOUNT'),
        ],
        {
          description:
            'Specifies the type of identities that are allowed access from outside the perimeter. If left unspecified, then members of `identities` field will be allowed access.',
        },
      ),
    ),
    sources: Type.Optional(
      Type.Array(GoogleIdentityAccesscontextmanagerV1IngressSourceSchema, {
        description: 'Sources that this IngressPolicy authorizes access from.',
      }),
    ),
  },
  {
    ref: 'GoogleIdentityAccesscontextmanagerV1IngressFrom',
    description:
      'Defines the conditions under which an IngressPolicy matches a request. Conditions are based on information about the source of the request. The request must satisfy what is defined in `sources` AND identity related fields in order to match.',
  },
)

export type GoogleIdentityAccesscontextmanagerV1IngressFrom = Static<
  typeof GoogleIdentityAccesscontextmanagerV1IngressFromSchema
>

export const GoogleIdentityAccesscontextmanagerV1IngressToSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Array(GoogleIdentityAccesscontextmanagerV1ApiOperationSchema, {
        description:
          'A list of ApiOperations allowed to be performed by the sources specified in corresponding IngressFrom in this ServicePerimeter.',
      }),
    ),
    resources: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of resources, currently only projects in the form `projects/`, protected by this ServicePerimeter that are allowed to be accessed by sources defined in the corresponding IngressFrom. If a single `*` is specified, then access to all resources inside the perimeter are allowed.',
      }),
    ),
  },
  {
    ref: 'GoogleIdentityAccesscontextmanagerV1IngressTo',
    description:
      'Defines the conditions under which an IngressPolicy matches a request. Conditions are based on information about the ApiOperation intended to be performed on the target resource of the request. The request must satisfy what is defined in `operations` AND `resources` in order to match.',
  },
)

export type GoogleIdentityAccesscontextmanagerV1IngressTo = Static<
  typeof GoogleIdentityAccesscontextmanagerV1IngressToSchema
>

export const GoogleIdentityAccesscontextmanagerV1IngressPolicySchema = Type.Object(
  {
    ingressFrom: Type.Optional(GoogleIdentityAccesscontextmanagerV1IngressFromSchema),
    ingressTo: Type.Optional(GoogleIdentityAccesscontextmanagerV1IngressToSchema),
  },
  {
    ref: 'GoogleIdentityAccesscontextmanagerV1IngressPolicy',
    description:
      'Policy for ingress into ServicePerimeter. IngressPolicies match requests based on `ingress_from` and `ingress_to` stanzas. For an ingress policy to match, both the `ingress_from` and `ingress_to` stanzas must be matched. If an IngressPolicy matches a request, the request is allowed through the perimeter boundary from outside the perimeter. For example, access from the internet can be allowed either based on an AccessLevel or, for traffic hosted on Google Cloud, the project of the source network. For access from private networks, using the project of the hosting network is required. Individual ingress policies can be limited by restricting which services and/or actions they match using the `ingress_to` field.',
  },
)

export type GoogleIdentityAccesscontextmanagerV1IngressPolicy = Static<
  typeof GoogleIdentityAccesscontextmanagerV1IngressPolicySchema
>

export const GoogleIdentityAccesscontextmanagerV1VpcAccessibleServicesSchema = Type.Object(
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
    ref: 'GoogleIdentityAccesscontextmanagerV1VpcAccessibleServices',
    description: 'Specifies how APIs are allowed to communicate within the Service Perimeter.',
  },
)

export type GoogleIdentityAccesscontextmanagerV1VpcAccessibleServices = Static<
  typeof GoogleIdentityAccesscontextmanagerV1VpcAccessibleServicesSchema
>

export const GoogleIdentityAccesscontextmanagerV1ServicePerimeterConfigSchema = Type.Object(
  {
    accessLevels: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of `AccessLevel` resource names that allow resources within the `ServicePerimeter` to be accessed from the internet. `AccessLevels` listed must be in the same policy as this `ServicePerimeter`. Referencing a nonexistent `AccessLevel` is a syntax error. If no `AccessLevel` names are listed, resources within the perimeter can only be accessed via Google Cloud calls with request origins within the perimeter. Example: `"accessPolicies/MY_POLICY/accessLevels/MY_LEVEL"`. For Service Perimeter Bridge, must be empty.',
      }),
    ),
    egressPolicies: Type.Optional(
      Type.Array(GoogleIdentityAccesscontextmanagerV1EgressPolicySchema, {
        description:
          'List of EgressPolicies to apply to the perimeter. A perimeter may have multiple EgressPolicies, each of which is evaluated separately. Access is granted if any EgressPolicy grants it. Must be empty for a perimeter bridge.',
      }),
    ),
    ingressPolicies: Type.Optional(
      Type.Array(GoogleIdentityAccesscontextmanagerV1IngressPolicySchema, {
        description:
          'List of IngressPolicies to apply to the perimeter. A perimeter may have multiple IngressPolicies, each of which is evaluated separately. Access is granted if any Ingress Policy grants it. Must be empty for a perimeter bridge.',
      }),
    ),
    resources: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of Google Cloud resources that are inside of the service perimeter. Currently only projects and VPCs are allowed. Project format: `projects/{project_number}` VPC network format: `//compute.googleapis.com/projects/{PROJECT_ID}/global/networks/{NAME}`.',
      }),
    ),
    restrictedServices: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Google Cloud services that are subject to the Service Perimeter restrictions. For example, if `storage.googleapis.com` is specified, access to the storage buckets inside the perimeter must meet the perimeter's access restrictions.",
      }),
    ),
    vpcAccessibleServices: Type.Optional(
      GoogleIdentityAccesscontextmanagerV1VpcAccessibleServicesSchema,
    ),
  },
  {
    ref: 'GoogleIdentityAccesscontextmanagerV1ServicePerimeterConfig',
    description:
      '`ServicePerimeterConfig` specifies a set of Google Cloud resources that describe specific Service Perimeter configuration.',
  },
)

export type GoogleIdentityAccesscontextmanagerV1ServicePerimeterConfig = Static<
  typeof GoogleIdentityAccesscontextmanagerV1ServicePerimeterConfigSchema
>

export const GoogleIdentityAccesscontextmanagerV1ServicePerimeterSchema = Type.Object(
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
          'Perimeter type indicator. A single project or VPC network is allowed to be a member of single regular perimeter, but multiple service perimeter bridges. A project cannot be a included in a perimeter bridge without being included in regular perimeter. For perimeter bridges, the restricted service list as well as access level lists must be empty.',
      }),
    ),
    spec: Type.Optional(GoogleIdentityAccesscontextmanagerV1ServicePerimeterConfigSchema),
    status: Type.Optional(GoogleIdentityAccesscontextmanagerV1ServicePerimeterConfigSchema),
    title: Type.Optional(
      Type.String({ description: 'Human readable title. Must be unique within the Policy.' }),
    ),
    useExplicitDryRunSpec: Type.Optional(
      Type.Boolean({
        description:
          'Use explicit dry run spec flag. Ordinarily, a dry-run spec implicitly exists for all Service Perimeters, and that spec is identical to the status for those Service Perimeters. When this flag is set, it inhibits the generation of the implicit spec, thereby allowing the user to explicitly provide a configuration ("spec") to use in a dry-run version of the Service Perimeter. This allows the user to test changes to the enforced config ("status") without actually enforcing them. This testing is done through analyzing the differences between currently enforced and suggested restrictions. use_explicit_dry_run_spec must bet set to True if any of the fields in the spec are set to non-default values.',
      }),
    ),
  },
  {
    ref: 'GoogleIdentityAccesscontextmanagerV1ServicePerimeter',
    description:
      '`ServicePerimeter` describes a set of Google Cloud resources which can freely import and export data amongst themselves, but not export outside of the `ServicePerimeter`. If a request with a source within this `ServicePerimeter` has a target outside of the `ServicePerimeter`, the request will be blocked. Otherwise the request is allowed. There are two types of Service Perimeter - Regular and Bridge. Regular Service Perimeters cannot overlap, a single Google Cloud project or VPC network can only belong to a single regular Service Perimeter. Service Perimeter Bridges can contain only Google Cloud projects as members, a single Google Cloud project may belong to multiple Service Perimeter Bridges.',
  },
)

export type GoogleIdentityAccesscontextmanagerV1ServicePerimeter = Static<
  typeof GoogleIdentityAccesscontextmanagerV1ServicePerimeterSchema
>

export const GoogleCloudAssetV1p7beta1AssetSchema = Type.Object(
  {
    accessLevel: Type.Optional(GoogleIdentityAccesscontextmanagerV1AccessLevelSchema),
    accessPolicy: Type.Optional(GoogleIdentityAccesscontextmanagerV1AccessPolicySchema),
    ancestors: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The ancestry path of an asset in Google Cloud [resource hierarchy](https://cloud.google.com/resource-manager/docs/cloud-platform-resource-hierarchy), represented as a list of relative resource names. An ancestry path starts with the closest ancestor in the hierarchy and ends at root. If the asset is a project, folder, or organization, the ancestry path starts from the asset itself. Example: `["projects/123456789", "folders/5432", "organizations/1234"]`',
      }),
    ),
    assetType: Type.Optional(
      Type.String({
        description:
          'The type of the asset. Example: `compute.googleapis.com/Disk` See [Supported asset types](https://cloud.google.com/asset-inventory/docs/supported-asset-types) for more information.',
      }),
    ),
    iamPolicy: Type.Optional(PolicySchema),
    name: Type.Optional(
      Type.String({
        description:
          'The full name of the asset. Example: `//compute.googleapis.com/projects/my_project_123/zones/zone1/instances/instance1` See [Resource names](https://cloud.google.com/apis/design/resource_names#full_resource_name) for more information.',
      }),
    ),
    orgPolicy: Type.Optional(
      Type.Array(GoogleCloudOrgpolicyV1PolicySchema, {
        description:
          'A representation of an [organization policy](https://cloud.google.com/resource-manager/docs/organization-policy/overview#organization_policy). There can be more than one organization policy with different constraints set on a given resource.',
      }),
    ),
    relatedAssets: Type.Optional(GoogleCloudAssetV1p7beta1RelatedAssetsSchema),
    resource: Type.Optional(GoogleCloudAssetV1p7beta1ResourceSchema),
    servicePerimeter: Type.Optional(GoogleIdentityAccesscontextmanagerV1ServicePerimeterSchema),
    updateTime: Type.Optional(
      Type.String({
        description:
          'The last update timestamp of an asset. update_time is updated when create/update/delete operation is performed.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudAssetV1p7beta1Asset',
    description:
      'An asset in Google Cloud. An asset can be any resource in the Google Cloud [resource hierarchy](https://cloud.google.com/resource-manager/docs/cloud-platform-resource-hierarchy), a resource outside the Google Cloud resource hierarchy (such as Google Kubernetes Engine clusters and objects), or a policy (e.g. IAM policy). See [Supported asset types](https://cloud.google.com/asset-inventory/docs/supported-asset-types) for more information.',
  },
)

export type GoogleCloudAssetV1p7beta1Asset = Static<typeof GoogleCloudAssetV1p7beta1AssetSchema>

export const GoogleCloudAssetV1p7beta1PartitionSpecSchema = Type.Object(
  {
    partitionKey: Type.Optional(
      Type.Union(
        [
          Type.Literal('PARTITION_KEY_UNSPECIFIED'),
          Type.Literal('READ_TIME'),
          Type.Literal('REQUEST_TIME'),
        ],
        { description: 'The partition key for BigQuery partitioned table.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudAssetV1p7beta1PartitionSpec',
    description: 'Specifications of BigQuery partitioned table as export destination.',
  },
)

export type GoogleCloudAssetV1p7beta1PartitionSpec = Static<
  typeof GoogleCloudAssetV1p7beta1PartitionSpecSchema
>

export const GoogleCloudAssetV1p7beta1BigQueryDestinationSchema = Type.Object(
  {
    dataset: Type.Optional(
      Type.String({
        description:
          'Required. The BigQuery dataset in format "projects/projectId/datasets/datasetId", to which the snapshot result should be exported. If this dataset does not exist, the export call returns an INVALID_ARGUMENT error.',
      }),
    ),
    force: Type.Optional(
      Type.Boolean({
        description:
          'If the destination table already exists and this flag is `TRUE`, the table will be overwritten by the contents of assets snapshot. If the flag is `FALSE` or unset and the destination table already exists, the export call returns an INVALID_ARGUMEMT error.',
      }),
    ),
    partitionSpec: Type.Optional(GoogleCloudAssetV1p7beta1PartitionSpecSchema),
    separateTablesPerAssetType: Type.Optional(
      Type.Boolean({
        description:
          'If this flag is `TRUE`, the snapshot results will be written to one or multiple tables, each of which contains results of one asset type. The [force] and [partition_spec] fields will apply to each of them. Field [table] will be concatenated with "_" and the asset type names (see https://cloud.google.com/asset-inventory/docs/supported-asset-types for supported asset types) to construct per-asset-type table names, in which all non-alphanumeric characters like "." and "/" will be substituted by "_". Example: if field [table] is "mytable" and snapshot results contain "storage.googleapis.com/Bucket" assets, the corresponding table name will be "mytable_storage_googleapis_com_Bucket". If any of these tables does not exist, a new table with the concatenated name will be created. When [content_type] in the ExportAssetsRequest is `RESOURCE`, the schema of each table will include RECORD-type columns mapped to the nested fields in the Asset.resource.data field of that asset type (up to the 15 nested level BigQuery supports (https://cloud.google.com/bigquery/docs/nested-repeated#limitations)). The fields in >15 nested levels will be stored in JSON format string as a child column of its parent RECORD column. If error occurs when exporting to any table, the whole export call will return an error but the export results that already succeed will persist. Example: if exporting to table_type_A succeeds when exporting to table_type_B fails during one export call, the results in table_type_A will persist and there will not be partial results persisting in a table.',
      }),
    ),
    table: Type.Optional(
      Type.String({
        description:
          'Required. The BigQuery table to which the snapshot result should be written. If this table does not exist, a new table with the given name will be created.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudAssetV1p7beta1BigQueryDestination',
    description: 'A BigQuery destination for exporting assets to.',
  },
)

export type GoogleCloudAssetV1p7beta1BigQueryDestination = Static<
  typeof GoogleCloudAssetV1p7beta1BigQueryDestinationSchema
>

export const GoogleCloudAssetV1p7beta1GcsDestinationSchema = Type.Object(
  {
    uri: Type.Optional(
      Type.String({
        description:
          'The URI of the Cloud Storage object. It\'s the same URI that is used by gsutil. Example: "gs://bucket_name/object_name". See [Viewing and Editing Object Metadata](https://cloud.google.com/storage/docs/viewing-editing-metadata) for more information.',
      }),
    ),
    uriPrefix: Type.Optional(
      Type.String({
        description:
          'The URI prefix of all generated Cloud Storage objects. Example: "gs://bucket_name/object_name_prefix". Each object URI is in format: "gs://bucket_name/object_name_prefix/{ASSET_TYPE}/{SHARD_NUMBER} and only contains assets for that type. starts from 0. Example: "gs://bucket_name/object_name_prefix/compute.googleapis.com/Disk/0" is the first shard of output objects containing all compute.googleapis.com/Disk assets. An INVALID_ARGUMENT error will be returned if file with the same name "gs://bucket_name/object_name_prefix" already exists.',
      }),
    ),
  },
  { ref: 'GoogleCloudAssetV1p7beta1GcsDestination', description: 'A Cloud Storage location.' },
)

export type GoogleCloudAssetV1p7beta1GcsDestination = Static<
  typeof GoogleCloudAssetV1p7beta1GcsDestinationSchema
>

export const GoogleCloudAssetV1p7beta1OutputConfigSchema = Type.Object(
  {
    bigqueryDestination: Type.Optional(GoogleCloudAssetV1p7beta1BigQueryDestinationSchema),
    gcsDestination: Type.Optional(GoogleCloudAssetV1p7beta1GcsDestinationSchema),
  },
  {
    ref: 'GoogleCloudAssetV1p7beta1OutputConfig',
    description: 'Output configuration for export assets destination.',
  },
)

export type GoogleCloudAssetV1p7beta1OutputConfig = Static<
  typeof GoogleCloudAssetV1p7beta1OutputConfigSchema
>

export const GoogleCloudAssetV1p7beta1ExportAssetsRequestSchema = Type.Object(
  {
    assetTypes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of asset types to take a snapshot for. For example: "compute.googleapis.com/Disk". Regular expressions are also supported. For example: * "compute.googleapis.com.*" snapshots resources whose asset type starts with "compute.googleapis.com". * ".*Instance" snapshots resources whose asset type ends with "Instance". * ".*Instance.*" snapshots resources whose asset type contains "Instance". See [RE2](https://github.com/google/re2/wiki/Syntax) for all supported regular expression syntax. If the regular expression does not match any supported asset type, an INVALID_ARGUMENT error will be returned. If specified, only matching assets will be returned, otherwise, it will snapshot all asset types. See [Introduction to Cloud Asset Inventory](https://cloud.google.com/asset-inventory/docs/overview) for all supported asset types.',
      }),
    ),
    contentType: Type.Optional(
      Type.Union(
        [
          Type.Literal('CONTENT_TYPE_UNSPECIFIED'),
          Type.Literal('RESOURCE'),
          Type.Literal('IAM_POLICY'),
          Type.Literal('ORG_POLICY'),
          Type.Literal('ACCESS_POLICY'),
          Type.Literal('RELATIONSHIP'),
        ],
        {
          description:
            'Asset content type. If not specified, no content but the asset name will be returned.',
        },
      ),
    ),
    outputConfig: Type.Optional(GoogleCloudAssetV1p7beta1OutputConfigSchema),
    readTime: Type.Optional(
      Type.String({
        description:
          'Timestamp to take an asset snapshot. This can only be set to a timestamp between the current time and the current time minus 35 days (inclusive). If not specified, the current time will be used. Due to delays in resource data collection and indexing, there is a volatile window during which running the same query may get different results.',
      }),
    ),
    relationshipTypes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "A list of relationship types to export, for example: `INSTANCE_TO_INSTANCEGROUP`. This field should only be specified if content_type=RELATIONSHIP. If specified, it will snapshot [asset_types]' specified relationships, or give errors if any relationship_types' supported types are not in [asset_types]. If not specified, it will snapshot all [asset_types]' supported relationships. An unspecified [asset_types] field means all supported asset_types. See [Introduction to Cloud Asset Inventory](https://cloud.google.com/asset-inventory/docs/overview) for all supported asset types and relationship types.",
      }),
    ),
  },
  { ref: 'GoogleCloudAssetV1p7beta1ExportAssetsRequest', description: 'Export asset request.' },
)

export type GoogleCloudAssetV1p7beta1ExportAssetsRequest = Static<
  typeof GoogleCloudAssetV1p7beta1ExportAssetsRequestSchema
>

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
