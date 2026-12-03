import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const GoogleTypeExprSchema = type({
  'description?': type('string').describe(
    'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
  ),
  'expression?': type('string').describe(
    'Textual representation of an expression in Common Expression Language syntax.',
  ),
  'location?': type('string').describe(
    'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
  ),
  'title?': type('string').describe(
    'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
  ),
}).describe(
  'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
)

export type GoogleTypeExpr = typeof GoogleTypeExprSchema.infer

export const GoogleCloudOrgpolicyV2PolicySpecPolicyRuleStringValuesSchema = type({
  'allowedValues?': type('string[]').describe('List of values allowed at this resource.'),
  'deniedValues?': type('string[]').describe('List of values denied at this resource.'),
}).describe(
  'A message that holds specific allowed and denied values. This message can define specific values and subtrees of the Resource Manager resource hierarchy (`Organizations`, `Folders`, `Projects`) that are allowed or denied. This is achieved by using the `under:` and optional `is:` prefixes. The `under:` prefix is used to denote resource subtree values. The `is:` prefix is used to denote specific values, and is required only if the value contains a ":". Values prefixed with "is:" are treated the same as values with no prefix. Ancestry subtrees must be in one of the following formats: - "projects/", e.g. "projects/tokyo-rain-123" - "folders/", e.g. "folders/1234" - "organizations/", e.g. "organizations/1234" The `supports_under` field of the associated `Constraint` defines whether ancestry prefixes can be used.',
)

export type GoogleCloudOrgpolicyV2PolicySpecPolicyRuleStringValues =
  typeof GoogleCloudOrgpolicyV2PolicySpecPolicyRuleStringValuesSchema.infer

export const GoogleCloudOrgpolicyV2PolicySpecPolicyRuleSchema = type({
  'allowAll?': type('boolean').describe(
    'Setting this to true means that all values are allowed. This field can be set only in policies for list constraints.',
  ),
  'condition?': GoogleTypeExprSchema.describe(
    "A condition which determines whether this rule is used in the evaluation of the policy. When set, the `expression` field in the `Expr' must include from 1 to 10 subexpressions, joined by the \"||\" or \"&&\" operators. Each subexpression must be of the form \"resource.matchTag('/tag_key_short_name, 'tag_value_short_name')\". or \"resource.matchTagId('tagKeys/key_id', 'tagValues/value_id')\". where key_name and value_name are the resource names for Label Keys and Values. These names are available from the Tag Manager Service. An example expression is: \"resource.matchTag('123456789/environment, 'prod')\". or \"resource.matchTagId('tagKeys/123', 'tagValues/456')\".",
  ),
  'denyAll?': type('boolean').describe(
    'Setting this to true means that all values are denied. This field can be set only in policies for list constraints.',
  ),
  'enforce?': type('boolean').describe(
    'If `true`, then the policy is enforced. If `false`, then any configuration is acceptable. This field can be set only in policies for boolean constraints.',
  ),
  'values?': GoogleCloudOrgpolicyV2PolicySpecPolicyRuleStringValuesSchema.describe(
    'List of values to be used for this policy rule. This field can be set only in policies for list constraints.',
  ),
}).describe('A rule used to express this policy.')

export type GoogleCloudOrgpolicyV2PolicySpecPolicyRule =
  typeof GoogleCloudOrgpolicyV2PolicySpecPolicyRuleSchema.infer

export const GoogleCloudOrgpolicyV2PolicySpecSchema = type({
  'etag?': type('string').describe(
    'An opaque tag indicating the current version of the policy, used for concurrency control. This field is ignored if used in a `CreatePolicy` request. When the policy` is returned from either a `GetPolicy` or a `ListPolicies` request, this `etag` indicates the version of the current policy to use when executing a read-modify-write loop. When the policy is returned from a `GetEffectivePolicy` request, the `etag` will be unset.',
  ),
  'inheritFromParent?': type('boolean').describe(
    'Determines the inheritance behavior for this policy. If `inherit_from_parent` is true, policy rules set higher up in the hierarchy (up to the closest root) are inherited and present in the effective policy. If it is false, then no rules are inherited, and this policy becomes the new root for evaluation. This field can be set only for policies which configure list constraints.',
  ),
  'reset?': type('boolean').describe(
    'Ignores policies set above this resource and restores the `constraint_default` enforcement behavior of the specific constraint at this resource. This field can be set in policies for either list or boolean constraints. If set, `rules` must be empty and `inherit_from_parent` must be set to false.',
  ),
  'rules?': type(GoogleCloudOrgpolicyV2PolicySpecPolicyRuleSchema)
    .array()
    .describe(
      'In policies for boolean constraints, the following requirements apply: - There must be one and only one policy rule where condition is unset. - Boolean policy rules with conditions must set `enforced` to the opposite of the policy rule without a condition. - During policy evaluation, policy rules with conditions that are true for a target resource take precedence.',
    ),
  'updateTime?': type('string').describe(
    'Output only. The time stamp this was previously updated. This represents the last time a call to `CreatePolicy` or `UpdatePolicy` was made for that policy.',
  ),
}).describe(
  'Defines a Google Cloud policy specification which is used to specify constraints for configurations of Google Cloud resources.',
)

export type GoogleCloudOrgpolicyV2PolicySpec = typeof GoogleCloudOrgpolicyV2PolicySpecSchema.infer

export const GoogleCloudOrgpolicyV2AlternatePolicySpecSchema = type({
  'launch?': type('string').describe(
    'Reference to the launch that will be used while audit logging and to control the launch. Should be set only in the alternate policy.',
  ),
  'spec?': GoogleCloudOrgpolicyV2PolicySpecSchema.describe(
    'Specify constraint for configurations of Google Cloud resources.',
  ),
}).describe(
  "Similar to PolicySpec but with an extra 'launch' field for launch reference. The PolicySpec here is specific for dry-run/darklaunch.",
)

export type GoogleCloudOrgpolicyV2AlternatePolicySpec =
  typeof GoogleCloudOrgpolicyV2AlternatePolicySpecSchema.infer

export const GoogleCloudOrgpolicyV2ConstraintBooleanConstraintSchema = type({}).describe(
  'A constraint that is either enforced or not. For example, a constraint `constraints/compute.disableSerialPortAccess`. If it is enforced on a VM instance, serial port connections will not be opened to that instance.',
)

export type GoogleCloudOrgpolicyV2ConstraintBooleanConstraint =
  typeof GoogleCloudOrgpolicyV2ConstraintBooleanConstraintSchema.infer

export const GoogleCloudOrgpolicyV2ConstraintListConstraintSchema = type({
  'supportsIn?': type('boolean').describe(
    'Indicates whether values grouped into categories can be used in `Policy.allowed_values` and `Policy.denied_values`. For example, `"in:Python"` would match any value in the \'Python\' group.',
  ),
  'supportsUnder?': type('boolean').describe(
    'Indicates whether subtrees of the Resource Manager resource hierarchy can be used in `Policy.allowed_values` and `Policy.denied_values`. For example, `"under:folders/123"` would match any resource under the \'folders/123\' folder.',
  ),
}).describe(
  'A constraint that allows or disallows a list of string values, which are configured by an Organization Policy administrator with a policy.',
)

export type GoogleCloudOrgpolicyV2ConstraintListConstraint =
  typeof GoogleCloudOrgpolicyV2ConstraintListConstraintSchema.infer

export const GoogleCloudOrgpolicyV2ConstraintSchema = type({
  'booleanConstraint?': GoogleCloudOrgpolicyV2ConstraintBooleanConstraintSchema.describe(
    'Defines this constraint as being a BooleanConstraint.',
  ),
  'constraintDefault?': type("'CONSTRAINT_DEFAULT_UNSPECIFIED' | 'ALLOW' | 'DENY'").describe(
    'The evaluation behavior of this constraint in the absence of a policy.',
  ),
  'description?': type('string').describe(
    'Detailed description of what this constraint controls as well as how and where it is enforced. Mutable.',
  ),
  'displayName?': type('string').describe('The human readable name. Mutable.'),
  'listConstraint?': GoogleCloudOrgpolicyV2ConstraintListConstraintSchema.describe(
    'Defines this constraint as being a ListConstraint.',
  ),
  'name?': type('string').describe(
    'Immutable. The resource name of the constraint. Must be in one of the following forms: * `projects/{project_number}/constraints/{constraint_name}` * `folders/{folder_id}/constraints/{constraint_name}` * `organizations/{organization_id}/constraints/{constraint_name}` For example, "/projects/123/constraints/compute.disableSerialPortAccess".',
  ),
  'supportsDryRun?': type('boolean').describe(
    'Shows if dry run is supported for this constraint or not.',
  ),
}).describe(
  "A constraint describes a way to restrict resource's configuration. For example, you could enforce a constraint that controls which Google Cloud services can be activated across an organization, or whether a Compute Engine instance can have serial port connections established. Constraints can be configured by the organization policy administrator to fit the needs of the organization by setting a policy that includes constraints at different locations in the organization's resource hierarchy. Policies are inherited down the resource hierarchy from higher levels, but can also be overridden. For details about the inheritance rules please read about `policies`. Constraints have a default behavior determined by the `constraint_default` field, which is the enforcement behavior that is used in the absence of a policy being defined or inherited for the resource in question.",
)

export type GoogleCloudOrgpolicyV2Constraint = typeof GoogleCloudOrgpolicyV2ConstraintSchema.infer

export const GoogleCloudOrgpolicyV2CustomConstraintSchema = type({
  'actionType?': type("'ACTION_TYPE_UNSPECIFIED' | 'ALLOW' | 'DENY'").describe(
    'Allow or deny type.',
  ),
  'condition?': type('string').describe(
    'Org policy condition/expression. For example: `resource.instanceName.matches("[production|test]_.*_(\\d)+")\'` or, `resource.management.auto_upgrade == true` The max length of the condition is 1000 characters.',
  ),
  'description?': type('string').describe(
    'Detailed information about this custom policy constraint. The max length of the description is 2000 characters.',
  ),
  'displayName?': type('string').describe(
    'One line display name for the UI. The max length of the display_name is 200 characters.',
  ),
  'methodTypes?': type("'METHOD_TYPE_UNSPECIFIED' | 'CREATE' | 'UPDATE' | 'DELETE'")
    .array()
    .describe('All the operations being applied for this constraint.'),
  'name?': type('string').describe(
    'Immutable. Name of the constraint. This is unique within the organization. Format of the name should be * `organizations/{organization_id}/customConstraints/{custom_constraint_id}` Example: `organizations/123/customConstraints/custom.createOnlyE2TypeVms` The max length is 70 characters and the minimum length is 1. Note that the prefix `organizations/{organization_id}/customConstraints/` is not counted.',
  ),
  'resourceTypes?': type('string[]').describe(
    'Immutable. The resource instance type on which this policy applies. Format will be of the form : `/` Example: * `compute.googleapis.com/Instance`.',
  ),
  'updateTime?': type('string').describe(
    'Output only. The last time this custom constraint was updated. This represents the last time that the `CreateCustomConstraint` or `UpdateCustomConstraint` RPC was called',
  ),
}).describe(
  'A custom constraint defined by customers which can *only* be applied to the given resource types and organization. By creating a custom constraint, customers can apply policies of this custom constraint. *Creating a custom constraint itself does NOT apply any policy enforcement*.',
)

export type GoogleCloudOrgpolicyV2CustomConstraint =
  typeof GoogleCloudOrgpolicyV2CustomConstraintSchema.infer

export const GoogleCloudOrgpolicyV2ListConstraintsResponseSchema = type({
  'constraints?': type(GoogleCloudOrgpolicyV2ConstraintSchema)
    .array()
    .describe('The collection of constraints that are available on the targeted resource.'),
  'nextPageToken?': type('string').describe(
    'Page token used to retrieve the next page. This is currently not used.',
  ),
}).describe('The response returned from the ListConstraints method.')

export type GoogleCloudOrgpolicyV2ListConstraintsResponse =
  typeof GoogleCloudOrgpolicyV2ListConstraintsResponseSchema.infer

export const GoogleCloudOrgpolicyV2ListCustomConstraintsResponseSchema = type({
  'customConstraints?': type(GoogleCloudOrgpolicyV2CustomConstraintSchema)
    .array()
    .describe(
      'All custom constraints that exist on the organization resource. It will be empty if no custom constraints are set.',
    ),
  'nextPageToken?': type('string').describe(
    'Page token used to retrieve the next page. This is currently not used, but the server may at any point start supplying a valid token.',
  ),
}).describe(
  'The response returned from the ListCustomConstraints method. It will be empty if no custom constraints are set on the organization resource.',
)

export type GoogleCloudOrgpolicyV2ListCustomConstraintsResponse =
  typeof GoogleCloudOrgpolicyV2ListCustomConstraintsResponseSchema.infer

export const GoogleCloudOrgpolicyV2PolicySchema = type({
  'alternate?': GoogleCloudOrgpolicyV2AlternatePolicySpecSchema.describe('Deprecated.'),
  'dryRunSpec?': GoogleCloudOrgpolicyV2PolicySpecSchema.describe(
    "Dry-run policy. Audit-only policy, can be used to monitor how the policy would have impacted the existing and future resources if it's enforced.",
  ),
  'name?': type('string').describe(
    'Immutable. The resource name of the policy. Must be one of the following forms, where constraint_name is the name of the constraint which this policy configures: * `projects/{project_number}/policies/{constraint_name}` * `folders/{folder_id}/policies/{constraint_name}` * `organizations/{organization_id}/policies/{constraint_name}` For example, "projects/123/policies/compute.disableSerialPortAccess". Note: `projects/{project_id}/policies/{constraint_name}` is also an acceptable name for API requests, but responses will return the name using the equivalent project number.',
  ),
  'spec?': GoogleCloudOrgpolicyV2PolicySpecSchema.describe(
    'Basic information about the Organization Policy.',
  ),
}).describe(
  'Defines an organization policy which is used to specify constraints for configurations of Google Cloud resources.',
)

export type GoogleCloudOrgpolicyV2Policy = typeof GoogleCloudOrgpolicyV2PolicySchema.infer

export const GoogleCloudOrgpolicyV2ListPoliciesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Page token used to retrieve the next page. This is currently not used, but the server may at any point start supplying a valid token.',
  ),
  'policies?': type(GoogleCloudOrgpolicyV2PolicySchema)
    .array()
    .describe('All policies that exist on the resource. It will be empty if no policies are set.'),
}).describe(
  'The response returned from the ListPolicies method. It will be empty if no policies are set on the resource.',
)

export type GoogleCloudOrgpolicyV2ListPoliciesResponse =
  typeof GoogleCloudOrgpolicyV2ListPoliciesResponseSchema.infer

export const GoogleProtobufEmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type GoogleProtobufEmpty = typeof GoogleProtobufEmptySchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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

export const getV2NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudOrgpolicyV2PolicySchema['~standard'] },
})

export const deleteV2NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleProtobufEmptySchema['~standard'] },
})

export const patchV2NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudOrgpolicyV2PolicySchema['~standard'] },
  response: { '~standard': GoogleCloudOrgpolicyV2PolicySchema['~standard'] },
})

export const getV2NameGetEffectivePolicyHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudOrgpolicyV2PolicySchema['~standard'] },
})

export const getV2ParentConstraintsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudOrgpolicyV2ListConstraintsResponseSchema['~standard'] },
})

export const getV2ParentCustomConstraintsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudOrgpolicyV2ListCustomConstraintsResponseSchema['~standard'] },
})

export const postV2ParentCustomConstraintsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudOrgpolicyV2CustomConstraintSchema['~standard'] },
  response: { '~standard': GoogleCloudOrgpolicyV2CustomConstraintSchema['~standard'] },
})

export const getV2ParentPoliciesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudOrgpolicyV2ListPoliciesResponseSchema['~standard'] },
})

export const postV2ParentPoliciesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudOrgpolicyV2PolicySchema['~standard'] },
  response: { '~standard': GoogleCloudOrgpolicyV2PolicySchema['~standard'] },
})
