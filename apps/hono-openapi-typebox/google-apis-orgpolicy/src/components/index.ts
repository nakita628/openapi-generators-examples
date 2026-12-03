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

export const GoogleTypeExprSchema = Type.Object(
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
    ref: 'GoogleTypeExpr',
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  },
)

export type GoogleTypeExpr = Static<typeof GoogleTypeExprSchema>

export const GoogleCloudOrgpolicyV2PolicySpecPolicyRuleStringValuesSchema = Type.Object(
  {
    allowedValues: Type.Optional(
      Type.Array(Type.String(), { description: 'List of values allowed at this resource.' }),
    ),
    deniedValues: Type.Optional(
      Type.Array(Type.String(), { description: 'List of values denied at this resource.' }),
    ),
  },
  {
    ref: 'GoogleCloudOrgpolicyV2PolicySpecPolicyRuleStringValues',
    description:
      'A message that holds specific allowed and denied values. This message can define specific values and subtrees of the Resource Manager resource hierarchy (`Organizations`, `Folders`, `Projects`) that are allowed or denied. This is achieved by using the `under:` and optional `is:` prefixes. The `under:` prefix is used to denote resource subtree values. The `is:` prefix is used to denote specific values, and is required only if the value contains a ":". Values prefixed with "is:" are treated the same as values with no prefix. Ancestry subtrees must be in one of the following formats: - "projects/", e.g. "projects/tokyo-rain-123" - "folders/", e.g. "folders/1234" - "organizations/", e.g. "organizations/1234" The `supports_under` field of the associated `Constraint` defines whether ancestry prefixes can be used.',
  },
)

export type GoogleCloudOrgpolicyV2PolicySpecPolicyRuleStringValues = Static<
  typeof GoogleCloudOrgpolicyV2PolicySpecPolicyRuleStringValuesSchema
>

export const GoogleCloudOrgpolicyV2PolicySpecPolicyRuleSchema = Type.Object(
  {
    allowAll: Type.Optional(
      Type.Boolean({
        description:
          'Setting this to true means that all values are allowed. This field can be set only in policies for list constraints.',
      }),
    ),
    condition: Type.Optional(GoogleTypeExprSchema),
    denyAll: Type.Optional(
      Type.Boolean({
        description:
          'Setting this to true means that all values are denied. This field can be set only in policies for list constraints.',
      }),
    ),
    enforce: Type.Optional(
      Type.Boolean({
        description:
          'If `true`, then the policy is enforced. If `false`, then any configuration is acceptable. This field can be set only in policies for boolean constraints.',
      }),
    ),
    values: Type.Optional(GoogleCloudOrgpolicyV2PolicySpecPolicyRuleStringValuesSchema),
  },
  {
    ref: 'GoogleCloudOrgpolicyV2PolicySpecPolicyRule',
    description: 'A rule used to express this policy.',
  },
)

export type GoogleCloudOrgpolicyV2PolicySpecPolicyRule = Static<
  typeof GoogleCloudOrgpolicyV2PolicySpecPolicyRuleSchema
>

export const GoogleCloudOrgpolicyV2PolicySpecSchema = Type.Object(
  {
    etag: Type.Optional(
      Type.String({
        description:
          'An opaque tag indicating the current version of the policy, used for concurrency control. This field is ignored if used in a `CreatePolicy` request. When the policy` is returned from either a `GetPolicy` or a `ListPolicies` request, this `etag` indicates the version of the current policy to use when executing a read-modify-write loop. When the policy is returned from a `GetEffectivePolicy` request, the `etag` will be unset.',
      }),
    ),
    inheritFromParent: Type.Optional(
      Type.Boolean({
        description:
          'Determines the inheritance behavior for this policy. If `inherit_from_parent` is true, policy rules set higher up in the hierarchy (up to the closest root) are inherited and present in the effective policy. If it is false, then no rules are inherited, and this policy becomes the new root for evaluation. This field can be set only for policies which configure list constraints.',
      }),
    ),
    reset: Type.Optional(
      Type.Boolean({
        description:
          'Ignores policies set above this resource and restores the `constraint_default` enforcement behavior of the specific constraint at this resource. This field can be set in policies for either list or boolean constraints. If set, `rules` must be empty and `inherit_from_parent` must be set to false.',
      }),
    ),
    rules: Type.Optional(
      Type.Array(GoogleCloudOrgpolicyV2PolicySpecPolicyRuleSchema, {
        description:
          'In policies for boolean constraints, the following requirements apply: - There must be one and only one policy rule where condition is unset. - Boolean policy rules with conditions must set `enforced` to the opposite of the policy rule without a condition. - During policy evaluation, policy rules with conditions that are true for a target resource take precedence.',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description:
          'Output only. The time stamp this was previously updated. This represents the last time a call to `CreatePolicy` or `UpdatePolicy` was made for that policy.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudOrgpolicyV2PolicySpec',
    description:
      'Defines a Google Cloud policy specification which is used to specify constraints for configurations of Google Cloud resources.',
  },
)

export type GoogleCloudOrgpolicyV2PolicySpec = Static<typeof GoogleCloudOrgpolicyV2PolicySpecSchema>

export const GoogleCloudOrgpolicyV2AlternatePolicySpecSchema = Type.Object(
  {
    launch: Type.Optional(
      Type.String({
        description:
          'Reference to the launch that will be used while audit logging and to control the launch. Should be set only in the alternate policy.',
      }),
    ),
    spec: Type.Optional(GoogleCloudOrgpolicyV2PolicySpecSchema),
  },
  {
    ref: 'GoogleCloudOrgpolicyV2AlternatePolicySpec',
    description:
      "Similar to PolicySpec but with an extra 'launch' field for launch reference. The PolicySpec here is specific for dry-run/darklaunch.",
  },
)

export type GoogleCloudOrgpolicyV2AlternatePolicySpec = Static<
  typeof GoogleCloudOrgpolicyV2AlternatePolicySpecSchema
>

export const GoogleCloudOrgpolicyV2ConstraintBooleanConstraintSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudOrgpolicyV2ConstraintBooleanConstraint',
    description:
      'A constraint that is either enforced or not. For example, a constraint `constraints/compute.disableSerialPortAccess`. If it is enforced on a VM instance, serial port connections will not be opened to that instance.',
  },
)

export type GoogleCloudOrgpolicyV2ConstraintBooleanConstraint = Static<
  typeof GoogleCloudOrgpolicyV2ConstraintBooleanConstraintSchema
>

export const GoogleCloudOrgpolicyV2ConstraintListConstraintSchema = Type.Object(
  {
    supportsIn: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether values grouped into categories can be used in `Policy.allowed_values` and `Policy.denied_values`. For example, `"in:Python"` would match any value in the \'Python\' group.',
      }),
    ),
    supportsUnder: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether subtrees of the Resource Manager resource hierarchy can be used in `Policy.allowed_values` and `Policy.denied_values`. For example, `"under:folders/123"` would match any resource under the \'folders/123\' folder.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudOrgpolicyV2ConstraintListConstraint',
    description:
      'A constraint that allows or disallows a list of string values, which are configured by an Organization Policy administrator with a policy.',
  },
)

export type GoogleCloudOrgpolicyV2ConstraintListConstraint = Static<
  typeof GoogleCloudOrgpolicyV2ConstraintListConstraintSchema
>

export const GoogleCloudOrgpolicyV2ConstraintSchema = Type.Object(
  {
    booleanConstraint: Type.Optional(GoogleCloudOrgpolicyV2ConstraintBooleanConstraintSchema),
    constraintDefault: Type.Optional(
      Type.Union(
        [
          Type.Literal('CONSTRAINT_DEFAULT_UNSPECIFIED'),
          Type.Literal('ALLOW'),
          Type.Literal('DENY'),
        ],
        { description: 'The evaluation behavior of this constraint in the absence of a policy.' },
      ),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'Detailed description of what this constraint controls as well as how and where it is enforced. Mutable.',
      }),
    ),
    displayName: Type.Optional(Type.String({ description: 'The human readable name. Mutable.' })),
    listConstraint: Type.Optional(GoogleCloudOrgpolicyV2ConstraintListConstraintSchema),
    name: Type.Optional(
      Type.String({
        description:
          'Immutable. The resource name of the constraint. Must be in one of the following forms: * `projects/{project_number}/constraints/{constraint_name}` * `folders/{folder_id}/constraints/{constraint_name}` * `organizations/{organization_id}/constraints/{constraint_name}` For example, "/projects/123/constraints/compute.disableSerialPortAccess".',
      }),
    ),
    supportsDryRun: Type.Optional(
      Type.Boolean({ description: 'Shows if dry run is supported for this constraint or not.' }),
    ),
  },
  {
    ref: 'GoogleCloudOrgpolicyV2Constraint',
    description:
      "A constraint describes a way to restrict resource's configuration. For example, you could enforce a constraint that controls which Google Cloud services can be activated across an organization, or whether a Compute Engine instance can have serial port connections established. Constraints can be configured by the organization policy administrator to fit the needs of the organization by setting a policy that includes constraints at different locations in the organization's resource hierarchy. Policies are inherited down the resource hierarchy from higher levels, but can also be overridden. For details about the inheritance rules please read about `policies`. Constraints have a default behavior determined by the `constraint_default` field, which is the enforcement behavior that is used in the absence of a policy being defined or inherited for the resource in question.",
  },
)

export type GoogleCloudOrgpolicyV2Constraint = Static<typeof GoogleCloudOrgpolicyV2ConstraintSchema>

export const GoogleCloudOrgpolicyV2CustomConstraintSchema = Type.Object(
  {
    actionType: Type.Optional(
      Type.Union(
        [Type.Literal('ACTION_TYPE_UNSPECIFIED'), Type.Literal('ALLOW'), Type.Literal('DENY')],
        { description: 'Allow or deny type.' },
      ),
    ),
    condition: Type.Optional(
      Type.String({
        description:
          'Org policy condition/expression. For example: `resource.instanceName.matches("[production|test]_.*_(\\d)+")\'` or, `resource.management.auto_upgrade == true` The max length of the condition is 1000 characters.',
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'Detailed information about this custom policy constraint. The max length of the description is 2000 characters.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'One line display name for the UI. The max length of the display_name is 200 characters.',
      }),
    ),
    methodTypes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('METHOD_TYPE_UNSPECIFIED'),
          Type.Literal('CREATE'),
          Type.Literal('UPDATE'),
          Type.Literal('DELETE'),
        ]),
        { description: 'All the operations being applied for this constraint.' },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Immutable. Name of the constraint. This is unique within the organization. Format of the name should be * `organizations/{organization_id}/customConstraints/{custom_constraint_id}` Example: `organizations/123/customConstraints/custom.createOnlyE2TypeVms` The max length is 70 characters and the minimum length is 1. Note that the prefix `organizations/{organization_id}/customConstraints/` is not counted.',
      }),
    ),
    resourceTypes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Immutable. The resource instance type on which this policy applies. Format will be of the form : `/` Example: * `compute.googleapis.com/Instance`.',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description:
          'Output only. The last time this custom constraint was updated. This represents the last time that the `CreateCustomConstraint` or `UpdateCustomConstraint` RPC was called',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudOrgpolicyV2CustomConstraint',
    description:
      'A custom constraint defined by customers which can *only* be applied to the given resource types and organization. By creating a custom constraint, customers can apply policies of this custom constraint. *Creating a custom constraint itself does NOT apply any policy enforcement*.',
  },
)

export type GoogleCloudOrgpolicyV2CustomConstraint = Static<
  typeof GoogleCloudOrgpolicyV2CustomConstraintSchema
>

export const GoogleCloudOrgpolicyV2ListConstraintsResponseSchema = Type.Object(
  {
    constraints: Type.Optional(
      Type.Array(GoogleCloudOrgpolicyV2ConstraintSchema, {
        description: 'The collection of constraints that are available on the targeted resource.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description: 'Page token used to retrieve the next page. This is currently not used.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudOrgpolicyV2ListConstraintsResponse',
    description: 'The response returned from the ListConstraints method.',
  },
)

export type GoogleCloudOrgpolicyV2ListConstraintsResponse = Static<
  typeof GoogleCloudOrgpolicyV2ListConstraintsResponseSchema
>

export const GoogleCloudOrgpolicyV2ListCustomConstraintsResponseSchema = Type.Object(
  {
    customConstraints: Type.Optional(
      Type.Array(GoogleCloudOrgpolicyV2CustomConstraintSchema, {
        description:
          'All custom constraints that exist on the organization resource. It will be empty if no custom constraints are set.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Page token used to retrieve the next page. This is currently not used, but the server may at any point start supplying a valid token.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudOrgpolicyV2ListCustomConstraintsResponse',
    description:
      'The response returned from the ListCustomConstraints method. It will be empty if no custom constraints are set on the organization resource.',
  },
)

export type GoogleCloudOrgpolicyV2ListCustomConstraintsResponse = Static<
  typeof GoogleCloudOrgpolicyV2ListCustomConstraintsResponseSchema
>

export const GoogleCloudOrgpolicyV2PolicySchema = Type.Object(
  {
    alternate: Type.Optional(GoogleCloudOrgpolicyV2AlternatePolicySpecSchema),
    dryRunSpec: Type.Optional(GoogleCloudOrgpolicyV2PolicySpecSchema),
    name: Type.Optional(
      Type.String({
        description:
          'Immutable. The resource name of the policy. Must be one of the following forms, where constraint_name is the name of the constraint which this policy configures: * `projects/{project_number}/policies/{constraint_name}` * `folders/{folder_id}/policies/{constraint_name}` * `organizations/{organization_id}/policies/{constraint_name}` For example, "projects/123/policies/compute.disableSerialPortAccess". Note: `projects/{project_id}/policies/{constraint_name}` is also an acceptable name for API requests, but responses will return the name using the equivalent project number.',
      }),
    ),
    spec: Type.Optional(GoogleCloudOrgpolicyV2PolicySpecSchema),
  },
  {
    ref: 'GoogleCloudOrgpolicyV2Policy',
    description:
      'Defines an organization policy which is used to specify constraints for configurations of Google Cloud resources.',
  },
)

export type GoogleCloudOrgpolicyV2Policy = Static<typeof GoogleCloudOrgpolicyV2PolicySchema>

export const GoogleCloudOrgpolicyV2ListPoliciesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Page token used to retrieve the next page. This is currently not used, but the server may at any point start supplying a valid token.',
      }),
    ),
    policies: Type.Optional(
      Type.Array(GoogleCloudOrgpolicyV2PolicySchema, {
        description:
          'All policies that exist on the resource. It will be empty if no policies are set.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudOrgpolicyV2ListPoliciesResponse',
    description:
      'The response returned from the ListPolicies method. It will be empty if no policies are set on the resource.',
  },
)

export type GoogleCloudOrgpolicyV2ListPoliciesResponse = Static<
  typeof GoogleCloudOrgpolicyV2ListPoliciesResponseSchema
>

export const GoogleProtobufEmptySchema = Type.Object(
  {},
  {
    ref: 'GoogleProtobufEmpty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type GoogleProtobufEmpty = Static<typeof GoogleProtobufEmptySchema>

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
