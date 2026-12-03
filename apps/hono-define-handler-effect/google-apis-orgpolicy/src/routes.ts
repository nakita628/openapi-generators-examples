import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const GoogleTypeExprSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
    }),
  ),
  expression: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Textual representation of an expression in Common Expression Language syntax.',
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
    }),
  ),
}).annotate({
  description:
    'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
})

export type GoogleTypeExpr = Schema.Schema.Type<typeof GoogleTypeExprSchema>

export const GoogleCloudOrgpolicyV2PolicySpecPolicyRuleStringValuesSchema = Schema.Struct({
  allowedValues: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of values allowed at this resource.',
    }),
  ),
  deniedValues: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of values denied at this resource.',
    }),
  ),
}).annotate({
  description:
    'A message that holds specific allowed and denied values. This message can define specific values and subtrees of the Resource Manager resource hierarchy (`Organizations`, `Folders`, `Projects`) that are allowed or denied. This is achieved by using the `under:` and optional `is:` prefixes. The `under:` prefix is used to denote resource subtree values. The `is:` prefix is used to denote specific values, and is required only if the value contains a ":". Values prefixed with "is:" are treated the same as values with no prefix. Ancestry subtrees must be in one of the following formats: - "projects/", e.g. "projects/tokyo-rain-123" - "folders/", e.g. "folders/1234" - "organizations/", e.g. "organizations/1234" The `supports_under` field of the associated `Constraint` defines whether ancestry prefixes can be used.',
})

export type GoogleCloudOrgpolicyV2PolicySpecPolicyRuleStringValues = Schema.Schema.Type<
  typeof GoogleCloudOrgpolicyV2PolicySpecPolicyRuleStringValuesSchema
>

export const GoogleCloudOrgpolicyV2PolicySpecPolicyRuleSchema = Schema.Struct({
  allowAll: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Setting this to true means that all values are allowed. This field can be set only in policies for list constraints.',
    }),
  ),
  condition: Schema.optionalKey(
    GoogleTypeExprSchema.annotate({
      description:
        "A condition which determines whether this rule is used in the evaluation of the policy. When set, the `expression` field in the `Expr' must include from 1 to 10 subexpressions, joined by the \"||\" or \"&&\" operators. Each subexpression must be of the form \"resource.matchTag('/tag_key_short_name, 'tag_value_short_name')\". or \"resource.matchTagId('tagKeys/key_id', 'tagValues/value_id')\". where key_name and value_name are the resource names for Label Keys and Values. These names are available from the Tag Manager Service. An example expression is: \"resource.matchTag('123456789/environment, 'prod')\". or \"resource.matchTagId('tagKeys/123', 'tagValues/456')\".",
    }),
  ),
  denyAll: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Setting this to true means that all values are denied. This field can be set only in policies for list constraints.',
    }),
  ),
  enforce: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If `true`, then the policy is enforced. If `false`, then any configuration is acceptable. This field can be set only in policies for boolean constraints.',
    }),
  ),
  values: Schema.optionalKey(
    GoogleCloudOrgpolicyV2PolicySpecPolicyRuleStringValuesSchema.annotate({
      description:
        'List of values to be used for this policy rule. This field can be set only in policies for list constraints.',
    }),
  ),
}).annotate({ description: 'A rule used to express this policy.' })

export type GoogleCloudOrgpolicyV2PolicySpecPolicyRule = Schema.Schema.Type<
  typeof GoogleCloudOrgpolicyV2PolicySpecPolicyRuleSchema
>

export const GoogleCloudOrgpolicyV2PolicySpecSchema = Schema.Struct({
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An opaque tag indicating the current version of the policy, used for concurrency control. This field is ignored if used in a `CreatePolicy` request. When the policy` is returned from either a `GetPolicy` or a `ListPolicies` request, this `etag` indicates the version of the current policy to use when executing a read-modify-write loop. When the policy is returned from a `GetEffectivePolicy` request, the `etag` will be unset.',
    }),
  ),
  inheritFromParent: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Determines the inheritance behavior for this policy. If `inherit_from_parent` is true, policy rules set higher up in the hierarchy (up to the closest root) are inherited and present in the effective policy. If it is false, then no rules are inherited, and this policy becomes the new root for evaluation. This field can be set only for policies which configure list constraints.',
    }),
  ),
  reset: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Ignores policies set above this resource and restores the `constraint_default` enforcement behavior of the specific constraint at this resource. This field can be set in policies for either list or boolean constraints. If set, `rules` must be empty and `inherit_from_parent` must be set to false.',
    }),
  ),
  rules: Schema.optionalKey(
    Schema.Array(GoogleCloudOrgpolicyV2PolicySpecPolicyRuleSchema).annotate({
      description:
        'In policies for boolean constraints, the following requirements apply: - There must be one and only one policy rule where condition is unset. - Boolean policy rules with conditions must set `enforced` to the opposite of the policy rule without a condition. - During policy evaluation, policy rules with conditions that are true for a target resource take precedence.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The time stamp this was previously updated. This represents the last time a call to `CreatePolicy` or `UpdatePolicy` was made for that policy.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Defines a Google Cloud policy specification which is used to specify constraints for configurations of Google Cloud resources.',
})

export type GoogleCloudOrgpolicyV2PolicySpec = Schema.Schema.Type<
  typeof GoogleCloudOrgpolicyV2PolicySpecSchema
>

export const GoogleCloudOrgpolicyV2AlternatePolicySpecSchema = Schema.Struct({
  launch: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Reference to the launch that will be used while audit logging and to control the launch. Should be set only in the alternate policy.',
    }),
  ),
  spec: Schema.optionalKey(
    GoogleCloudOrgpolicyV2PolicySpecSchema.annotate({
      description: 'Specify constraint for configurations of Google Cloud resources.',
    }),
  ),
}).annotate({
  description:
    "Similar to PolicySpec but with an extra 'launch' field for launch reference. The PolicySpec here is specific for dry-run/darklaunch.",
})

export type GoogleCloudOrgpolicyV2AlternatePolicySpec = Schema.Schema.Type<
  typeof GoogleCloudOrgpolicyV2AlternatePolicySpecSchema
>

export const GoogleCloudOrgpolicyV2ConstraintBooleanConstraintSchema = Schema.Struct({}).annotate({
  description:
    'A constraint that is either enforced or not. For example, a constraint `constraints/compute.disableSerialPortAccess`. If it is enforced on a VM instance, serial port connections will not be opened to that instance.',
})

export type GoogleCloudOrgpolicyV2ConstraintBooleanConstraint = Schema.Schema.Type<
  typeof GoogleCloudOrgpolicyV2ConstraintBooleanConstraintSchema
>

export const GoogleCloudOrgpolicyV2ConstraintListConstraintSchema = Schema.Struct({
  supportsIn: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether values grouped into categories can be used in `Policy.allowed_values` and `Policy.denied_values`. For example, `"in:Python"` would match any value in the \'Python\' group.',
    }),
  ),
  supportsUnder: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether subtrees of the Resource Manager resource hierarchy can be used in `Policy.allowed_values` and `Policy.denied_values`. For example, `"under:folders/123"` would match any resource under the \'folders/123\' folder.',
    }),
  ),
}).annotate({
  description:
    'A constraint that allows or disallows a list of string values, which are configured by an Organization Policy administrator with a policy.',
})

export type GoogleCloudOrgpolicyV2ConstraintListConstraint = Schema.Schema.Type<
  typeof GoogleCloudOrgpolicyV2ConstraintListConstraintSchema
>

export const GoogleCloudOrgpolicyV2ConstraintSchema = Schema.Struct({
  booleanConstraint: Schema.optionalKey(
    GoogleCloudOrgpolicyV2ConstraintBooleanConstraintSchema.annotate({
      description: 'Defines this constraint as being a BooleanConstraint.',
    }),
  ),
  constraintDefault: Schema.optionalKey(
    Schema.Literals(['CONSTRAINT_DEFAULT_UNSPECIFIED', 'ALLOW', 'DENY']).annotate({
      description: 'The evaluation behavior of this constraint in the absence of a policy.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Detailed description of what this constraint controls as well as how and where it is enforced. Mutable.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The human readable name. Mutable.' }),
  ),
  listConstraint: Schema.optionalKey(
    GoogleCloudOrgpolicyV2ConstraintListConstraintSchema.annotate({
      description: 'Defines this constraint as being a ListConstraint.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The resource name of the constraint. Must be in one of the following forms: * `projects/{project_number}/constraints/{constraint_name}` * `folders/{folder_id}/constraints/{constraint_name}` * `organizations/{organization_id}/constraints/{constraint_name}` For example, "/projects/123/constraints/compute.disableSerialPortAccess".',
    }),
  ),
  supportsDryRun: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Shows if dry run is supported for this constraint or not.',
    }),
  ),
}).annotate({
  description:
    "A constraint describes a way to restrict resource's configuration. For example, you could enforce a constraint that controls which Google Cloud services can be activated across an organization, or whether a Compute Engine instance can have serial port connections established. Constraints can be configured by the organization policy administrator to fit the needs of the organization by setting a policy that includes constraints at different locations in the organization's resource hierarchy. Policies are inherited down the resource hierarchy from higher levels, but can also be overridden. For details about the inheritance rules please read about `policies`. Constraints have a default behavior determined by the `constraint_default` field, which is the enforcement behavior that is used in the absence of a policy being defined or inherited for the resource in question.",
})

export type GoogleCloudOrgpolicyV2Constraint = Schema.Schema.Type<
  typeof GoogleCloudOrgpolicyV2ConstraintSchema
>

export const GoogleCloudOrgpolicyV2CustomConstraintSchema = Schema.Struct({
  actionType: Schema.optionalKey(
    Schema.Literals(['ACTION_TYPE_UNSPECIFIED', 'ALLOW', 'DENY']).annotate({
      description: 'Allow or deny type.',
    }),
  ),
  condition: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Org policy condition/expression. For example: `resource.instanceName.matches("[production|test]_.*_(\\d)+")\'` or, `resource.management.auto_upgrade == true` The max length of the condition is 1000 characters.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Detailed information about this custom policy constraint. The max length of the description is 2000 characters.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'One line display name for the UI. The max length of the display_name is 200 characters.',
    }),
  ),
  methodTypes: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['METHOD_TYPE_UNSPECIFIED', 'CREATE', 'UPDATE', 'DELETE']),
    ).annotate({ description: 'All the operations being applied for this constraint.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. Name of the constraint. This is unique within the organization. Format of the name should be * `organizations/{organization_id}/customConstraints/{custom_constraint_id}` Example: `organizations/123/customConstraints/custom.createOnlyE2TypeVms` The max length is 70 characters and the minimum length is 1. Note that the prefix `organizations/{organization_id}/customConstraints/` is not counted.',
    }),
  ),
  resourceTypes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Immutable. The resource instance type on which this policy applies. Format will be of the form : `/` Example: * `compute.googleapis.com/Instance`.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The last time this custom constraint was updated. This represents the last time that the `CreateCustomConstraint` or `UpdateCustomConstraint` RPC was called',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'A custom constraint defined by customers which can *only* be applied to the given resource types and organization. By creating a custom constraint, customers can apply policies of this custom constraint. *Creating a custom constraint itself does NOT apply any policy enforcement*.',
})

export type GoogleCloudOrgpolicyV2CustomConstraint = Schema.Schema.Type<
  typeof GoogleCloudOrgpolicyV2CustomConstraintSchema
>

export const GoogleCloudOrgpolicyV2ListConstraintsResponseSchema = Schema.Struct({
  constraints: Schema.optionalKey(
    Schema.Array(GoogleCloudOrgpolicyV2ConstraintSchema).annotate({
      description: 'The collection of constraints that are available on the targeted resource.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Page token used to retrieve the next page. This is currently not used.',
    }),
  ),
}).annotate({ description: 'The response returned from the ListConstraints method.' })

export type GoogleCloudOrgpolicyV2ListConstraintsResponse = Schema.Schema.Type<
  typeof GoogleCloudOrgpolicyV2ListConstraintsResponseSchema
>

export const GoogleCloudOrgpolicyV2ListCustomConstraintsResponseSchema = Schema.Struct({
  customConstraints: Schema.optionalKey(
    Schema.Array(GoogleCloudOrgpolicyV2CustomConstraintSchema).annotate({
      description:
        'All custom constraints that exist on the organization resource. It will be empty if no custom constraints are set.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Page token used to retrieve the next page. This is currently not used, but the server may at any point start supplying a valid token.',
    }),
  ),
}).annotate({
  description:
    'The response returned from the ListCustomConstraints method. It will be empty if no custom constraints are set on the organization resource.',
})

export type GoogleCloudOrgpolicyV2ListCustomConstraintsResponse = Schema.Schema.Type<
  typeof GoogleCloudOrgpolicyV2ListCustomConstraintsResponseSchema
>

export const GoogleCloudOrgpolicyV2PolicySchema = Schema.Struct({
  alternate: Schema.optionalKey(
    GoogleCloudOrgpolicyV2AlternatePolicySpecSchema.annotate({ description: 'Deprecated.' }),
  ),
  dryRunSpec: Schema.optionalKey(
    GoogleCloudOrgpolicyV2PolicySpecSchema.annotate({
      description:
        "Dry-run policy. Audit-only policy, can be used to monitor how the policy would have impacted the existing and future resources if it's enforced.",
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The resource name of the policy. Must be one of the following forms, where constraint_name is the name of the constraint which this policy configures: * `projects/{project_number}/policies/{constraint_name}` * `folders/{folder_id}/policies/{constraint_name}` * `organizations/{organization_id}/policies/{constraint_name}` For example, "projects/123/policies/compute.disableSerialPortAccess". Note: `projects/{project_id}/policies/{constraint_name}` is also an acceptable name for API requests, but responses will return the name using the equivalent project number.',
    }),
  ),
  spec: Schema.optionalKey(
    GoogleCloudOrgpolicyV2PolicySpecSchema.annotate({
      description: 'Basic information about the Organization Policy.',
    }),
  ),
}).annotate({
  description:
    'Defines an organization policy which is used to specify constraints for configurations of Google Cloud resources.',
})

export type GoogleCloudOrgpolicyV2Policy = Schema.Schema.Type<
  typeof GoogleCloudOrgpolicyV2PolicySchema
>

export const GoogleCloudOrgpolicyV2ListPoliciesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Page token used to retrieve the next page. This is currently not used, but the server may at any point start supplying a valid token.',
    }),
  ),
  policies: Schema.optionalKey(
    Schema.Array(GoogleCloudOrgpolicyV2PolicySchema).annotate({
      description:
        'All policies that exist on the resource. It will be empty if no policies are set.',
    }),
  ),
}).annotate({
  description:
    'The response returned from the ListPolicies method. It will be empty if no policies are set on the resource.',
})

export type GoogleCloudOrgpolicyV2ListPoliciesResponse = Schema.Schema.Type<
  typeof GoogleCloudOrgpolicyV2ListPoliciesResponseSchema
>

export const GoogleProtobufEmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type GoogleProtobufEmpty = Schema.Schema.Type<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudOrgpolicyV2PolicySchema),
})

export const deleteV2NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleProtobufEmptySchema),
})

export const patchV2NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudOrgpolicyV2PolicySchema),
  response: Schema.toStandardSchemaV1(GoogleCloudOrgpolicyV2PolicySchema),
})

export const getV2NameGetEffectivePolicyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudOrgpolicyV2PolicySchema),
})

export const getV2ParentConstraintsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudOrgpolicyV2ListConstraintsResponseSchema),
})

export const getV2ParentCustomConstraintsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudOrgpolicyV2ListCustomConstraintsResponseSchema),
})

export const postV2ParentCustomConstraintsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudOrgpolicyV2CustomConstraintSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudOrgpolicyV2CustomConstraintSchema),
})

export const getV2ParentPoliciesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudOrgpolicyV2ListPoliciesResponseSchema),
})

export const postV2ParentPoliciesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudOrgpolicyV2PolicySchema),
  response: Schema.toStandardSchemaV1(GoogleCloudOrgpolicyV2PolicySchema),
})
