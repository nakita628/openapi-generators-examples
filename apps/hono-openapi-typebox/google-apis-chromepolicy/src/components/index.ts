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

export const GoogleTypeDateSchema = Type.Object(
  {
    day: Type.Optional(
      Type.Integer({
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      }),
    ),
    month: Type.Optional(
      Type.Integer({
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      }),
    ),
    year: Type.Optional(
      Type.Integer({
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      }),
    ),
  },
  {
    ref: 'GoogleTypeDate',
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  },
)

export type GoogleTypeDate = Static<typeof GoogleTypeDateSchema>

export const ChromeCrosDpanelAutosettingsProtoPolicyApiLifecycleSchema = Type.Object(
  {
    deprecatedInFavorOf: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'In the event that this policy was deprecated in favor of another policy, the fully qualified namespace(s) of the new policies as they will show in PolicyAPI.',
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'Description about current life cycle.' }),
    ),
    endSupport: Type.Optional(GoogleTypeDateSchema),
    policyApiLifecycleStage: Type.Optional(
      Type.Union(
        [
          Type.Literal('API_UNSPECIFIED'),
          Type.Literal('API_PREVIEW'),
          Type.Literal('API_DEVELOPMENT'),
          Type.Literal('API_CURRENT'),
          Type.Literal('API_DEPRECATED'),
        ],
        { description: 'Indicate current life cycle stage of the policy API.' },
      ),
    ),
  },
  { ref: 'ChromeCrosDpanelAutosettingsProtoPolicyApiLifecycle' },
)

export type ChromeCrosDpanelAutosettingsProtoPolicyApiLifecycle = Static<
  typeof ChromeCrosDpanelAutosettingsProtoPolicyApiLifecycleSchema
>

export const GoogleChromePolicyVersionsV1AdditionalTargetKeyNameSchema = Type.Object(
  {
    key: Type.Optional(Type.String({ description: 'Key name.' })),
    keyDescription: Type.Optional(Type.String({ description: 'Key description.' })),
  },
  {
    ref: 'GoogleChromePolicyVersionsV1AdditionalTargetKeyName',
    description:
      'Additional key names that will be used to identify the target of the policy value.',
  },
)

export type GoogleChromePolicyVersionsV1AdditionalTargetKeyName = Static<
  typeof GoogleChromePolicyVersionsV1AdditionalTargetKeyNameSchema
>

export const GoogleChromePolicyVersionsV1PolicyTargetKeySchema = Type.Object(
  {
    additionalTargetKeys: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Map containing the additional target key name and value pairs used to further identify the target of the policy.',
      }),
    ),
    targetResource: Type.Optional(
      Type.String({
        description:
          'The target resource on which this policy is applied. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}") * Group ("groups/{group_id}")',
      }),
    ),
  },
  {
    ref: 'GoogleChromePolicyVersionsV1PolicyTargetKey',
    description: 'The key used to identify the target on which the policy will be applied.',
  },
)

export type GoogleChromePolicyVersionsV1PolicyTargetKey = Static<
  typeof GoogleChromePolicyVersionsV1PolicyTargetKeySchema
>

export const GoogleChromePolicyVersionsV1DeleteGroupPolicyRequestSchema = Type.Object(
  {
    policySchema: Type.Optional(
      Type.String({
        description: 'The fully qualified name of the policy schema that is being inherited.',
      }),
    ),
    policyTargetKey: Type.Optional(GoogleChromePolicyVersionsV1PolicyTargetKeySchema),
  },
  {
    ref: 'GoogleChromePolicyVersionsV1DeleteGroupPolicyRequest',
    description: 'Request parameters for deleting the policy value of a specific group target.',
  },
)

export type GoogleChromePolicyVersionsV1DeleteGroupPolicyRequest = Static<
  typeof GoogleChromePolicyVersionsV1DeleteGroupPolicyRequestSchema
>

export const GoogleChromePolicyVersionsV1BatchDeleteGroupPoliciesRequestSchema = Type.Object(
  {
    requests: Type.Optional(
      Type.Array(GoogleChromePolicyVersionsV1DeleteGroupPolicyRequestSchema, {
        description:
          'List of policies that will be deleted as defined by the `requests`. All requests in the list must follow these restrictions: 1. All schemas in the list must have the same root namespace. 2. All `policyTargetKey.targetResource` values must point to a group resource. 3. All `policyTargetKey` values must have the same `app_id` key name in the `additionalTargetKeys`. 4. No two modification requests can reference the same `policySchema` + ` policyTargetKey` pair. ',
      }),
    ),
  },
  {
    ref: 'GoogleChromePolicyVersionsV1BatchDeleteGroupPoliciesRequest',
    description: 'Request message for specifying that multiple policy values will be deleted.',
  },
)

export type GoogleChromePolicyVersionsV1BatchDeleteGroupPoliciesRequest = Static<
  typeof GoogleChromePolicyVersionsV1BatchDeleteGroupPoliciesRequestSchema
>

export const GoogleChromePolicyVersionsV1InheritOrgUnitPolicyRequestSchema = Type.Object(
  {
    policySchema: Type.Optional(
      Type.String({
        description: 'The fully qualified name of the policy schema that is being inherited.',
      }),
    ),
    policyTargetKey: Type.Optional(GoogleChromePolicyVersionsV1PolicyTargetKeySchema),
  },
  {
    ref: 'GoogleChromePolicyVersionsV1InheritOrgUnitPolicyRequest',
    description:
      'Request parameters for inheriting policy value of a specific org unit target from the policy value of its parent org unit.',
  },
)

export type GoogleChromePolicyVersionsV1InheritOrgUnitPolicyRequest = Static<
  typeof GoogleChromePolicyVersionsV1InheritOrgUnitPolicyRequestSchema
>

export const GoogleChromePolicyVersionsV1BatchInheritOrgUnitPoliciesRequestSchema = Type.Object(
  {
    requests: Type.Optional(
      Type.Array(GoogleChromePolicyVersionsV1InheritOrgUnitPolicyRequestSchema, {
        description:
          'List of policies that have to inherit their values as defined by the `requests`. All requests in the list must follow these restrictions: 1. All schemas in the list must have the same root namespace. 2. All `policyTargetKey.targetResource` values must point to an org unit resource. 3. All `policyTargetKey` values must have the same key names in the ` additionalTargetKeys`. This also means if one of the targets has an empty `additionalTargetKeys` map, all of the targets must have an empty `additionalTargetKeys` map. 4. No two modification requests can reference the same `policySchema` + ` policyTargetKey` pair. ',
      }),
    ),
  },
  {
    ref: 'GoogleChromePolicyVersionsV1BatchInheritOrgUnitPoliciesRequest',
    description:
      'Request message for specifying that multiple policy values inherit their value from their parents.',
  },
)

export type GoogleChromePolicyVersionsV1BatchInheritOrgUnitPoliciesRequest = Static<
  typeof GoogleChromePolicyVersionsV1BatchInheritOrgUnitPoliciesRequestSchema
>

export const GoogleChromePolicyVersionsV1PolicyValueSchema = Type.Object(
  {
    policySchema: Type.Optional(
      Type.String({
        description: 'The fully qualified name of the policy schema associated with this policy.',
      }),
    ),
    value: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'The value of the policy that is compatible with the schema that it is associated with.',
      }),
    ),
  },
  {
    ref: 'GoogleChromePolicyVersionsV1PolicyValue',
    description: 'A particular value for a policy managed by the service.',
  },
)

export type GoogleChromePolicyVersionsV1PolicyValue = Static<
  typeof GoogleChromePolicyVersionsV1PolicyValueSchema
>

export const GoogleChromePolicyVersionsV1ModifyGroupPolicyRequestSchema = Type.Object(
  {
    policyTargetKey: Type.Optional(GoogleChromePolicyVersionsV1PolicyTargetKeySchema),
    policyValue: Type.Optional(GoogleChromePolicyVersionsV1PolicyValueSchema),
    updateMask: Type.Optional(
      Type.String({
        description:
          "Required. Policy fields to update. Only fields in this mask will be updated; other fields in `policy_value` will be ignored (even if they have values). If a field is in this list it must have a value in 'policy_value'.",
      }),
    ),
  },
  {
    ref: 'GoogleChromePolicyVersionsV1ModifyGroupPolicyRequest',
    description: 'Request parameters for modifying a policy value for a specific group target.',
  },
)

export type GoogleChromePolicyVersionsV1ModifyGroupPolicyRequest = Static<
  typeof GoogleChromePolicyVersionsV1ModifyGroupPolicyRequestSchema
>

export const GoogleChromePolicyVersionsV1BatchModifyGroupPoliciesRequestSchema = Type.Object(
  {
    requests: Type.Optional(
      Type.Array(GoogleChromePolicyVersionsV1ModifyGroupPolicyRequestSchema, {
        description:
          'List of policies to modify as defined by the `requests`. All requests in the list must follow these restrictions: 1. All schemas in the list must have the same root namespace. 2. All `policyTargetKey.targetResource` values must point to a group resource. 3. All `policyTargetKey` values must have the same `app_id` key name in the `additionalTargetKeys`. 4. No two modification requests can reference the same `policySchema` + ` policyTargetKey` pair. ',
      }),
    ),
  },
  {
    ref: 'GoogleChromePolicyVersionsV1BatchModifyGroupPoliciesRequest',
    description:
      'Request message for modifying multiple policy values for a specific group-based target.',
  },
)

export type GoogleChromePolicyVersionsV1BatchModifyGroupPoliciesRequest = Static<
  typeof GoogleChromePolicyVersionsV1BatchModifyGroupPoliciesRequestSchema
>

export const GoogleChromePolicyVersionsV1ModifyOrgUnitPolicyRequestSchema = Type.Object(
  {
    policyTargetKey: Type.Optional(GoogleChromePolicyVersionsV1PolicyTargetKeySchema),
    policyValue: Type.Optional(GoogleChromePolicyVersionsV1PolicyValueSchema),
    updateMask: Type.Optional(
      Type.String({
        description:
          "Required. Policy fields to update. Only fields in this mask will be updated; other fields in `policy_value` will be ignored (even if they have values). If a field is in this list it must have a value in 'policy_value'.",
      }),
    ),
  },
  {
    ref: 'GoogleChromePolicyVersionsV1ModifyOrgUnitPolicyRequest',
    description: 'Request parameters for modifying a policy value for a specific org unit target.',
  },
)

export type GoogleChromePolicyVersionsV1ModifyOrgUnitPolicyRequest = Static<
  typeof GoogleChromePolicyVersionsV1ModifyOrgUnitPolicyRequestSchema
>

export const GoogleChromePolicyVersionsV1BatchModifyOrgUnitPoliciesRequestSchema = Type.Object(
  {
    requests: Type.Optional(
      Type.Array(GoogleChromePolicyVersionsV1ModifyOrgUnitPolicyRequestSchema, {
        description:
          'List of policies to modify as defined by the `requests`. All requests in the list must follow these restrictions: 1. All schemas in the list must have the same root namespace. 2. All `policyTargetKey.targetResource` values must point to an org unit resource. 3. All `policyTargetKey` values must have the same key names in the ` additionalTargetKeys`. This also means if one of the targets has an empty `additionalTargetKeys` map, all of the targets must have an empty `additionalTargetKeys` map. 4. No two modification requests can reference the same `policySchema` + ` policyTargetKey` pair. ',
      }),
    ),
  },
  {
    ref: 'GoogleChromePolicyVersionsV1BatchModifyOrgUnitPoliciesRequest',
    description: 'Request message for modifying multiple policy values for a specific target.',
  },
)

export type GoogleChromePolicyVersionsV1BatchModifyOrgUnitPoliciesRequest = Static<
  typeof GoogleChromePolicyVersionsV1BatchModifyOrgUnitPoliciesRequestSchema
>

export const GoogleChromePolicyVersionsV1CertificateReferenceSchema = Type.Object(
  {
    network: Type.Optional(
      Type.String({
        description: 'Output only. The name of the referencing network.',
        readOnly: true,
      }),
    ),
    orgUnitId: Type.Optional(
      Type.String({
        description:
          'Output only. The obfuscated id of the org unit the referencing network is in.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleChromePolicyVersionsV1CertificateReference',
    description:
      'Error information for removing of a specific certificate on a specific target. A reference to a certificate.',
  },
)

export type GoogleChromePolicyVersionsV1CertificateReference = Static<
  typeof GoogleChromePolicyVersionsV1CertificateReferenceSchema
>

export const GoogleChromePolicyVersionsV1NetworkSettingSchema = Type.Object(
  {
    policySchema: Type.Optional(
      Type.String({ description: 'The fully qualified name of the network setting.' }),
    ),
    value: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description: 'The value of the network setting.',
      }),
    ),
  },
  {
    ref: 'GoogleChromePolicyVersionsV1NetworkSetting',
    description: 'A network setting contains network configurations.',
  },
)

export type GoogleChromePolicyVersionsV1NetworkSetting = Static<
  typeof GoogleChromePolicyVersionsV1NetworkSettingSchema
>

export const GoogleChromePolicyVersionsV1DefineCertificateRequestSchema = Type.Object(
  {
    ceritificateName: Type.Optional(
      Type.String({
        description:
          'Optional. The optional name of the certificate. If not specified, the certificate issuer will be used as the name.',
      }),
    ),
    certificate: Type.Optional(
      Type.String({ description: 'Required. The raw contents of the .PEM, .CRT, or .CER file.' }),
    ),
    settings: Type.Optional(
      Type.Array(GoogleChromePolicyVersionsV1NetworkSettingSchema, {
        description:
          'Optional. Certificate settings within the chrome.networks.certificates namespace.',
      }),
    ),
    targetResource: Type.Optional(
      Type.String({
        description:
          'Required. The target resource on which this certificate is applied. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
      }),
    ),
  },
  {
    ref: 'GoogleChromePolicyVersionsV1DefineCertificateRequest',
    description: 'Request object for creating a certificate.',
  },
)

export type GoogleChromePolicyVersionsV1DefineCertificateRequest = Static<
  typeof GoogleChromePolicyVersionsV1DefineCertificateRequestSchema
>

export const GoogleChromePolicyVersionsV1DefineCertificateResponseSchema = Type.Object(
  {
    networkId: Type.Optional(
      Type.String({ description: 'The guid of the certificate created by the action.' }),
    ),
    settings: Type.Optional(
      Type.Array(GoogleChromePolicyVersionsV1NetworkSettingSchema, {
        description: 'the affiliated settings of the certificate (NOT IMPLEMENTED)',
      }),
    ),
    targetResource: Type.Optional(
      Type.String({ description: 'the resource at which the certificate is defined.' }),
    ),
  },
  {
    ref: 'GoogleChromePolicyVersionsV1DefineCertificateResponse',
    description: 'Response object for creating a certificate.',
  },
)

export type GoogleChromePolicyVersionsV1DefineCertificateResponse = Static<
  typeof GoogleChromePolicyVersionsV1DefineCertificateResponseSchema
>

export const GoogleChromePolicyVersionsV1DefineNetworkRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Required. Name of the new created network.' })),
    settings: Type.Optional(
      Type.Array(GoogleChromePolicyVersionsV1NetworkSettingSchema, {
        description: 'Required. Detailed network settings.',
      }),
    ),
    targetResource: Type.Optional(
      Type.String({
        description:
          'Required. The target resource on which this new network will be defined. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
      }),
    ),
  },
  {
    ref: 'GoogleChromePolicyVersionsV1DefineNetworkRequest',
    description: 'Request object for creating a new network.',
  },
)

export type GoogleChromePolicyVersionsV1DefineNetworkRequest = Static<
  typeof GoogleChromePolicyVersionsV1DefineNetworkRequestSchema
>

export const GoogleChromePolicyVersionsV1DefineNetworkResponseSchema = Type.Object(
  {
    networkId: Type.Optional(
      Type.String({ description: 'Network ID of the new created network.' }),
    ),
    settings: Type.Optional(
      Type.Array(GoogleChromePolicyVersionsV1NetworkSettingSchema, {
        description: 'Detailed network settings of the new created network',
      }),
    ),
    targetResource: Type.Optional(
      Type.String({
        description:
          'The target resource on which this new network will be defined. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
      }),
    ),
  },
  {
    ref: 'GoogleChromePolicyVersionsV1DefineNetworkResponse',
    description: 'Response object for creating a network.',
  },
)

export type GoogleChromePolicyVersionsV1DefineNetworkResponse = Static<
  typeof GoogleChromePolicyVersionsV1DefineNetworkResponseSchema
>

export const GoogleChromePolicyVersionsV1NumericRangeConstraintSchema = Type.Object(
  {
    maximum: Type.Optional(Type.String({ description: 'Maximum value.' })),
    minimum: Type.Optional(Type.String({ description: 'Minimum value.' })),
  },
  {
    ref: 'GoogleChromePolicyVersionsV1NumericRangeConstraint',
    description: 'A constraint on upper and/or lower bounds, with at least one being set.',
  },
)

export type GoogleChromePolicyVersionsV1NumericRangeConstraint = Static<
  typeof GoogleChromePolicyVersionsV1NumericRangeConstraintSchema
>

export const GoogleChromePolicyVersionsV1FieldConstraintsSchema = Type.Object(
  {
    numericRangeConstraint: Type.Optional(GoogleChromePolicyVersionsV1NumericRangeConstraintSchema),
  },
  {
    ref: 'GoogleChromePolicyVersionsV1FieldConstraints',
    description: 'Information about any range constraints.',
  },
)

export type GoogleChromePolicyVersionsV1FieldConstraints = Static<
  typeof GoogleChromePolicyVersionsV1FieldConstraintsSchema
>

export const GoogleChromePolicyVersionsV1ListGroupPriorityOrderingRequestSchema = Type.Object(
  {
    policyNamespace: Type.Optional(
      Type.String({ description: 'The namespace of the policy type for the request.' }),
    ),
    policySchema: Type.Optional(
      Type.String({ description: 'The schema name of the policy for the request.' }),
    ),
    policyTargetKey: Type.Optional(GoogleChromePolicyVersionsV1PolicyTargetKeySchema),
  },
  {
    ref: 'GoogleChromePolicyVersionsV1ListGroupPriorityOrderingRequest',
    description: 'Request message for listing the group priority ordering of an app.',
  },
)

export type GoogleChromePolicyVersionsV1ListGroupPriorityOrderingRequest = Static<
  typeof GoogleChromePolicyVersionsV1ListGroupPriorityOrderingRequestSchema
>

export const GoogleChromePolicyVersionsV1ListGroupPriorityOrderingResponseSchema = Type.Object(
  {
    groupIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Output only. The group IDs, in priority ordering.',
        readOnly: true,
      }),
    ),
    policyNamespace: Type.Optional(
      Type.String({
        description: 'Output only. The namespace of the policy type of the group IDs.',
        readOnly: true,
      }),
    ),
    policySchema: Type.Optional(
      Type.String({
        description: 'Output only. The schema name of the policy for the group IDs.',
        readOnly: true,
      }),
    ),
    policyTargetKey: Type.Optional(GoogleChromePolicyVersionsV1PolicyTargetKeySchema),
  },
  {
    ref: 'GoogleChromePolicyVersionsV1ListGroupPriorityOrderingResponse',
    description: 'Response message for listing the group priority ordering of an app.',
  },
)

export type GoogleChromePolicyVersionsV1ListGroupPriorityOrderingResponse = Static<
  typeof GoogleChromePolicyVersionsV1ListGroupPriorityOrderingResponseSchema
>

export const Proto2EnumValueDescriptorProtoSchema = Type.Object(
  { name: Type.Optional(Type.String()), number: Type.Optional(Type.Integer()) },
  { ref: 'Proto2EnumValueDescriptorProto', description: 'Describes a value within an enum.' },
)

export type Proto2EnumValueDescriptorProto = Static<typeof Proto2EnumValueDescriptorProtoSchema>

export const Proto2EnumDescriptorProtoSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    value: Type.Optional(Type.Array(Proto2EnumValueDescriptorProtoSchema)),
  },
  { ref: 'Proto2EnumDescriptorProto', description: 'Describes an enum type.' },
)

export type Proto2EnumDescriptorProto = Static<typeof Proto2EnumDescriptorProtoSchema>

export const Proto2FieldDescriptorProtoSchema = Type.Object(
  {
    defaultValue: Type.Optional(
      Type.String({
        description:
          'For numeric types, contains the original text representation of the value. For booleans, "true" or "false". For strings, contains the default text contents (not escaped in any way). For bytes, contains the C escaped value. All bytes >= 128 are escaped.',
      }),
    ),
    jsonName: Type.Optional(
      Type.String({
        description:
          "JSON name of this field. The value is set by protocol compiler. If the user has set a \"json_name\" option on this field, that option's value will be used. Otherwise, it's deduced from the field's name by converting it to camelCase.",
      }),
    ),
    label: Type.Optional(
      Type.Union([
        Type.Literal('LABEL_OPTIONAL'),
        Type.Literal('LABEL_REQUIRED'),
        Type.Literal('LABEL_REPEATED'),
      ]),
    ),
    name: Type.Optional(Type.String()),
    number: Type.Optional(Type.Integer()),
    oneofIndex: Type.Optional(
      Type.Integer({
        description:
          "If set, gives the index of a oneof in the containing type's oneof_decl list. This field is a member of that oneof.",
      }),
    ),
    proto3Optional: Type.Optional(
      Type.Boolean({
        description:
          'If true, this is a proto3 "optional". When a proto3 field is optional, it tracks presence regardless of field type. When proto3_optional is true, this field must be belong to a oneof to signal to old proto3 clients that presence is tracked for this field. This oneof is known as a "synthetic" oneof, and this field must be its sole member (each proto3 optional field gets its own synthetic oneof). Synthetic oneofs exist in the descriptor only, and do not generate any API. Synthetic oneofs must be ordered after all "real" oneofs. For message fields, proto3_optional doesn\'t create any semantic change, since non-repeated message fields always track presence. However it still indicates the semantic detail of whether the user wrote "optional" or not. This can be useful for round-tripping the .proto file. For consistency we give message fields a synthetic oneof also, even though it is not required to track presence. This is especially important because the parser can\'t tell if a field is a message or an enum, so it must always create a synthetic oneof. Proto2 optional fields do not set this flag, because they already indicate optional with `LABEL_OPTIONAL`.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_DOUBLE'),
          Type.Literal('TYPE_FLOAT'),
          Type.Literal('TYPE_INT64'),
          Type.Literal('TYPE_UINT64'),
          Type.Literal('TYPE_INT32'),
          Type.Literal('TYPE_FIXED64'),
          Type.Literal('TYPE_FIXED32'),
          Type.Literal('TYPE_BOOL'),
          Type.Literal('TYPE_STRING'),
          Type.Literal('TYPE_GROUP'),
          Type.Literal('TYPE_MESSAGE'),
          Type.Literal('TYPE_BYTES'),
          Type.Literal('TYPE_UINT32'),
          Type.Literal('TYPE_ENUM'),
          Type.Literal('TYPE_SFIXED32'),
          Type.Literal('TYPE_SFIXED64'),
          Type.Literal('TYPE_SINT32'),
          Type.Literal('TYPE_SINT64'),
        ],
        {
          description:
            'If type_name is set, this need not be set. If both this and type_name are set, this must be one of TYPE_ENUM, TYPE_MESSAGE or TYPE_GROUP.',
        },
      ),
    ),
    typeName: Type.Optional(
      Type.String({
        description:
          "For message and enum types, this is the name of the type. If the name starts with a '.', it is fully-qualified. Otherwise, C++-like scoping rules are used to find the type (i.e. first the nested types within this message are searched, then within the parent, on up to the root namespace).",
      }),
    ),
  },
  { ref: 'Proto2FieldDescriptorProto', description: 'Describes a field within a message.' },
)

export type Proto2FieldDescriptorProto = Static<typeof Proto2FieldDescriptorProtoSchema>

export const Proto2OneofDescriptorProtoSchema = Type.Object(
  { name: Type.Optional(Type.String()) },
  { ref: 'Proto2OneofDescriptorProto', description: 'Describes a oneof.' },
)

export type Proto2OneofDescriptorProto = Static<typeof Proto2OneofDescriptorProtoSchema>

export const Proto2DescriptorProtoSchema = Type.Cyclic(
  {
    Proto2DescriptorProtoSchema: Type.Object(
      {
        enumType: Type.Optional(Type.Array(Proto2EnumDescriptorProtoSchema)),
        field: Type.Optional(Type.Array(Proto2FieldDescriptorProtoSchema)),
        name: Type.Optional(Type.String()),
        nestedType: Type.Optional(Type.Array(Type.Ref('Proto2DescriptorProtoSchema'))),
        oneofDecl: Type.Optional(Type.Array(Proto2OneofDescriptorProtoSchema)),
      },
      { description: 'Describes a message type.' },
    ),
  },
  'Proto2DescriptorProtoSchema',
  { ref: 'Proto2DescriptorProto' },
)

export type Proto2DescriptorProto = Static<typeof Proto2DescriptorProtoSchema>

export const Proto2FileDescriptorProtoSchema = Type.Object(
  {
    enumType: Type.Optional(Type.Array(Proto2EnumDescriptorProtoSchema)),
    messageType: Type.Optional(
      Type.Array(Proto2DescriptorProtoSchema, {
        description: 'All top-level definitions in this file.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'file name, relative to root of source tree' })),
    package: Type.Optional(Type.String({ description: 'e.g. "foo", "foo.bar", etc.' })),
    syntax: Type.Optional(
      Type.String({
        description:
          'The syntax of the proto file. The supported values are "proto2", "proto3", and "editions". If `edition` is present, this value must be "editions".',
      }),
    ),
  },
  { ref: 'Proto2FileDescriptorProto', description: 'Describes a complete .proto file.' },
)

export type Proto2FileDescriptorProto = Static<typeof Proto2FileDescriptorProtoSchema>

export const GoogleChromePolicyVersionsV1PolicySchemaFieldDependenciesSchema = Type.Object(
  {
    sourceField: Type.Optional(
      Type.String({ description: 'The source field which this field depends on.' }),
    ),
    sourceFieldValue: Type.Optional(
      Type.String({
        description:
          'The value which the source field must have for this field to be allowed to be set.',
      }),
    ),
  },
  {
    ref: 'GoogleChromePolicyVersionsV1PolicySchemaFieldDependencies',
    description: 'The field and the value it must have for another field to be allowed to be set.',
  },
)

export type GoogleChromePolicyVersionsV1PolicySchemaFieldDependencies = Static<
  typeof GoogleChromePolicyVersionsV1PolicySchemaFieldDependenciesSchema
>

export const GoogleChromePolicyVersionsV1PolicySchemaFieldKnownValueDescriptionSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'Output only. Additional description for this value.',
        readOnly: true,
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'Output only. The string represenstation of the value that can be set for the field.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleChromePolicyVersionsV1PolicySchemaFieldKnownValueDescription',
    description:
      'Provides detailed information about a known value that is allowed for a particular field in a PolicySchema.',
  },
)

export type GoogleChromePolicyVersionsV1PolicySchemaFieldKnownValueDescription = Static<
  typeof GoogleChromePolicyVersionsV1PolicySchemaFieldKnownValueDescriptionSchema
>

export const GoogleChromePolicyVersionsV1PolicySchemaRequiredItemsSchema = Type.Object(
  {
    fieldConditions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The value(s) of the field that provoke required field enforcement. An empty field_conditions implies that any value assigned to this field will provoke required field enforcement.',
      }),
    ),
    requiredFields: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The fields that are required as a consequence of the field conditions.',
      }),
    ),
  },
  {
    ref: 'GoogleChromePolicyVersionsV1PolicySchemaRequiredItems',
    description: 'The fields that will become required based on the value of this field.',
  },
)

export type GoogleChromePolicyVersionsV1PolicySchemaRequiredItems = Static<
  typeof GoogleChromePolicyVersionsV1PolicySchemaRequiredItemsSchema
>

export const GoogleChromePolicyVersionsV1PolicySchemaFieldDescriptionSchema = Type.Cyclic(
  {
    GoogleChromePolicyVersionsV1PolicySchemaFieldDescriptionSchema: Type.Object(
      {
        defaultValue: Type.Optional(
          Type.Any({
            description: 'Output only. Client default if the policy is unset.',
            readOnly: true,
          }),
        ),
        description: Type.Optional(
          Type.String({
            description:
              'Deprecated. Use name and field_description instead. The description for the field.',
          }),
        ),
        field: Type.Optional(
          Type.String({
            description: 'Output only. The name of the field for associated with this description.',
            readOnly: true,
          }),
        ),
        fieldConstraints: Type.Optional(GoogleChromePolicyVersionsV1FieldConstraintsSchema),
        fieldDependencies: Type.Optional(
          Type.Array(GoogleChromePolicyVersionsV1PolicySchemaFieldDependenciesSchema, {
            description:
              'Output only. Provides a list of fields and values. At least one of the fields must have the corresponding value in order for this field to be allowed to be set.',
            readOnly: true,
          }),
        ),
        fieldDescription: Type.Optional(
          Type.String({
            description: 'Output only. The description of the field.',
            readOnly: true,
          }),
        ),
        inputConstraint: Type.Optional(
          Type.String({
            description:
              'Output only. Any input constraints associated on the values for the field.',
            readOnly: true,
          }),
        ),
        knownValueDescriptions: Type.Optional(
          Type.Array(GoogleChromePolicyVersionsV1PolicySchemaFieldKnownValueDescriptionSchema, {
            description:
              'Output only. If the field has a set of known values, this field will provide a description for these values.',
            readOnly: true,
          }),
        ),
        name: Type.Optional(
          Type.String({ description: 'Output only. The name of the field.', readOnly: true }),
        ),
        nestedFieldDescriptions: Type.Optional(
          Type.Array(Type.Ref('GoogleChromePolicyVersionsV1PolicySchemaFieldDescriptionSchema'), {
            description:
              'Output only. Provides the description of the fields nested in this field, if the field is a message type that defines multiple fields.',
            readOnly: true,
          }),
        ),
        requiredItems: Type.Optional(
          Type.Array(GoogleChromePolicyVersionsV1PolicySchemaRequiredItemsSchema, {
            description:
              'Output only. Provides a list of fields that are required to be set if this field has a certain value.',
            readOnly: true,
          }),
        ),
      },
      {
        description:
          'Provides detailed information for a particular field that is part of a PolicySchema.',
      },
    ),
  },
  'GoogleChromePolicyVersionsV1PolicySchemaFieldDescriptionSchema',
  { ref: 'GoogleChromePolicyVersionsV1PolicySchemaFieldDescription' },
)

export type GoogleChromePolicyVersionsV1PolicySchemaFieldDescription = Static<
  typeof GoogleChromePolicyVersionsV1PolicySchemaFieldDescriptionSchema
>

export const GoogleChromePolicyVersionsV1PolicySchemaNoticeDescriptionSchema = Type.Object(
  {
    acknowledgementRequired: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Whether the user needs to acknowledge the notice message before the value can be set.',
        readOnly: true,
      }),
    ),
    field: Type.Optional(
      Type.String({
        description: 'Output only. The field name associated with the notice.',
        readOnly: true,
      }),
    ),
    noticeMessage: Type.Optional(
      Type.String({
        description: 'Output only. The notice message associate with the value of the field.',
        readOnly: true,
      }),
    ),
    noticeValue: Type.Optional(
      Type.String({
        description:
          'Output only. The value of the field that has a notice. When setting the field to this value, the user may be required to acknowledge the notice message in order for the value to be set.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleChromePolicyVersionsV1PolicySchemaNoticeDescription',
    description:
      'Provides special notice messages related to a particular value in a field that is part of a PolicySchema.',
  },
)

export type GoogleChromePolicyVersionsV1PolicySchemaNoticeDescription = Static<
  typeof GoogleChromePolicyVersionsV1PolicySchemaNoticeDescriptionSchema
>

export const GoogleChromePolicyVersionsV1PolicySchemaSchema = Type.Object(
  {
    accessRestrictions: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Output only. Specific access restrictions related to this policy.',
        readOnly: true,
      }),
    ),
    additionalTargetKeyNames: Type.Optional(
      Type.Array(GoogleChromePolicyVersionsV1AdditionalTargetKeyNameSchema, {
        description:
          'Output only. Additional key names that will be used to identify the target of the policy value. When specifying a `policyTargetKey`, each of the additional keys specified here will have to be included in the `additionalTargetKeys` map.',
        readOnly: true,
      }),
    ),
    categoryTitle: Type.Optional(
      Type.String({ description: 'Title of the category in which a setting belongs.' }),
    ),
    definition: Type.Optional(Proto2FileDescriptorProtoSchema),
    fieldDescriptions: Type.Optional(
      Type.Array(GoogleChromePolicyVersionsV1PolicySchemaFieldDescriptionSchema, {
        description: 'Output only. Detailed description of each field that is part of the schema.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Format: name=customers/{customer}/policySchemas/{schema_namespace}',
      }),
    ),
    notices: Type.Optional(
      Type.Array(GoogleChromePolicyVersionsV1PolicySchemaNoticeDescriptionSchema, {
        description:
          'Output only. Special notice messages related to setting certain values in certain fields in the schema.',
        readOnly: true,
      }),
    ),
    policyApiLifecycle: Type.Optional(ChromeCrosDpanelAutosettingsProtoPolicyApiLifecycleSchema),
    policyDescription: Type.Optional(
      Type.String({
        description: 'Output only. Description about the policy schema for user consumption.',
        readOnly: true,
      }),
    ),
    schemaName: Type.Optional(
      Type.String({
        description:
          'Output only. The fully qualified name of the policy schema. This value is used to fill the field `policy_schema` in PolicyValue when calling BatchInheritOrgUnitPolicies BatchModifyOrgUnitPolicies BatchModifyGroupPolicies or BatchDeleteGroupPolicies.',
        readOnly: true,
      }),
    ),
    supportUri: Type.Optional(
      Type.String({
        description: 'Output only. URI to related support article for this schema.',
        readOnly: true,
      }),
    ),
    validTargetResources: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('TARGET_RESOURCE_UNSPECIFIED'),
          Type.Literal('ORG_UNIT'),
          Type.Literal('GROUP'),
        ]),
        {
          description: 'Output only. Information about applicable target resources for the policy.',
          readOnly: true,
        },
      ),
    ),
  },
  {
    ref: 'GoogleChromePolicyVersionsV1PolicySchema',
    description: 'Resource representing a policy schema.',
  },
)

export type GoogleChromePolicyVersionsV1PolicySchema = Static<
  typeof GoogleChromePolicyVersionsV1PolicySchemaSchema
>

export const GoogleChromePolicyVersionsV1ListPolicySchemasResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'The page token used to get the next page of policy schemas.' }),
    ),
    policySchemas: Type.Optional(
      Type.Array(GoogleChromePolicyVersionsV1PolicySchemaSchema, {
        description: 'The list of policy schemas that match the query.',
      }),
    ),
  },
  {
    ref: 'GoogleChromePolicyVersionsV1ListPolicySchemasResponse',
    description: 'Response message for listing policy schemas that match a filter.',
  },
)

export type GoogleChromePolicyVersionsV1ListPolicySchemasResponse = Static<
  typeof GoogleChromePolicyVersionsV1ListPolicySchemasResponseSchema
>

export const GoogleChromePolicyVersionsV1PolicyModificationFieldErrorSchema = Type.Object(
  {
    error: Type.Optional(
      Type.String({
        description: 'Output only. The error message related to the field.',
        readOnly: true,
      }),
    ),
    field: Type.Optional(
      Type.String({
        description: 'Output only. The name of the field with the error.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleChromePolicyVersionsV1PolicyModificationFieldError',
    description:
      'Error information for a modification request of a specific field on a specific policy.',
  },
)

export type GoogleChromePolicyVersionsV1PolicyModificationFieldError = Static<
  typeof GoogleChromePolicyVersionsV1PolicyModificationFieldErrorSchema
>

export const GoogleChromePolicyVersionsV1PolicyModificationErrorSchema = Type.Object(
  {
    errors: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Output only. The non-field errors related to the modification.',
        readOnly: true,
      }),
    ),
    fieldErrors: Type.Optional(
      Type.Array(GoogleChromePolicyVersionsV1PolicyModificationFieldErrorSchema, {
        description: 'Output only. The error messages related to the modification.',
        readOnly: true,
      }),
    ),
    policySchema: Type.Optional(
      Type.String({
        description: 'Output only. The specific policy schema modification that had an error.',
        readOnly: true,
      }),
    ),
    policyTargetKey: Type.Optional(GoogleChromePolicyVersionsV1PolicyTargetKeySchema),
  },
  {
    ref: 'GoogleChromePolicyVersionsV1PolicyModificationError',
    description:
      'Error information for a modification request of a specific policy on a specific target.',
  },
)

export type GoogleChromePolicyVersionsV1PolicyModificationError = Static<
  typeof GoogleChromePolicyVersionsV1PolicyModificationErrorSchema
>

export const GoogleChromePolicyVersionsV1PolicyModificationErrorDetailsSchema = Type.Object(
  {
    modificationErrors: Type.Optional(
      Type.Array(GoogleChromePolicyVersionsV1PolicyModificationErrorSchema, {
        description:
          'Output only. List of specific policy modifications errors that may have occurred during a modifying request.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleChromePolicyVersionsV1PolicyModificationErrorDetails',
    description:
      'Details of the errors encountered during a policy modification request. This message will be returned as part of the details of a google.rpc.Status returned to the user when there is an error in their request.',
  },
)

export type GoogleChromePolicyVersionsV1PolicyModificationErrorDetails = Static<
  typeof GoogleChromePolicyVersionsV1PolicyModificationErrorDetailsSchema
>

export const GoogleChromePolicyVersionsV1RemoveCertificateErrorDetailsSchema = Type.Object(
  {
    certificateReferences: Type.Optional(
      Type.Array(GoogleChromePolicyVersionsV1CertificateReferenceSchema, {
        description:
          'Output only. If the certificate was not removed, a list of references to the certificate that prevented it from being removed. Only unreferenced certificates can be removed.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleChromePolicyVersionsV1RemoveCertificateErrorDetails',
    description:
      'Details of the errors encountered during a remove certificate request. This message will be returned as part of the details of a google.rpc.Status returned to the user when there is an error in their request.',
  },
)

export type GoogleChromePolicyVersionsV1RemoveCertificateErrorDetails = Static<
  typeof GoogleChromePolicyVersionsV1RemoveCertificateErrorDetailsSchema
>

export const GoogleChromePolicyVersionsV1RemoveCertificateRequestSchema = Type.Object(
  {
    networkId: Type.Optional(
      Type.String({ description: 'Required. The GUID of the certificate to remove.' }),
    ),
    targetResource: Type.Optional(
      Type.String({
        description:
          'Required. The target resource on which this certificate will be removed. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
      }),
    ),
  },
  {
    ref: 'GoogleChromePolicyVersionsV1RemoveCertificateRequest',
    description: 'Request object for removing a certificate.',
  },
)

export type GoogleChromePolicyVersionsV1RemoveCertificateRequest = Static<
  typeof GoogleChromePolicyVersionsV1RemoveCertificateRequestSchema
>

export const GoogleChromePolicyVersionsV1RemoveCertificateResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleChromePolicyVersionsV1RemoveCertificateResponse',
    description: 'Response object for removing a certificate.',
  },
)

export type GoogleChromePolicyVersionsV1RemoveCertificateResponse = Static<
  typeof GoogleChromePolicyVersionsV1RemoveCertificateResponseSchema
>

export const GoogleChromePolicyVersionsV1RemoveNetworkRequestSchema = Type.Object(
  {
    networkId: Type.Optional(
      Type.String({ description: 'Required. The GUID of the network to remove.' }),
    ),
    targetResource: Type.Optional(
      Type.String({
        description:
          'Required. The target resource on which this network will be removed. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
      }),
    ),
  },
  {
    ref: 'GoogleChromePolicyVersionsV1RemoveNetworkRequest',
    description: 'Request object for removing a network',
  },
)

export type GoogleChromePolicyVersionsV1RemoveNetworkRequest = Static<
  typeof GoogleChromePolicyVersionsV1RemoveNetworkRequestSchema
>

export const GoogleChromePolicyVersionsV1RemoveNetworkResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleChromePolicyVersionsV1RemoveNetworkResponse',
    description: 'Response object for removing a network.',
  },
)

export type GoogleChromePolicyVersionsV1RemoveNetworkResponse = Static<
  typeof GoogleChromePolicyVersionsV1RemoveNetworkResponseSchema
>

export const GoogleChromePolicyVersionsV1ResolveRequestSchema = Type.Object(
  {
    pageSize: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of policies to return, defaults to 100 and has a maximum of 1000.',
      }),
    ),
    pageToken: Type.Optional(
      Type.String({
        description: 'The page token used to retrieve a specific page of the request.',
      }),
    ),
    policySchemaFilter: Type.Optional(
      Type.String({
        description:
          'Required. The schema filter to apply to the resolve request. Specify a schema name to view a particular schema, for example: chrome.users.ShowLogoutButton Wildcards are supported, but only in the leaf portion of the schema name. Wildcards cannot be used in namespace directly. Please read https://developers.google.com/chrome/policy/guides/policy-schemas for details on schema namespaces. For example: Valid: "chrome.users.*", "chrome.users.apps.*", "chrome.printers.*" Invalid: "*", "*.users", "chrome.*", "chrome.*.apps.*"',
      }),
    ),
    policyTargetKey: Type.Optional(GoogleChromePolicyVersionsV1PolicyTargetKeySchema),
  },
  {
    ref: 'GoogleChromePolicyVersionsV1ResolveRequest',
    description: 'Request message for getting the resolved policy value for a specific target.',
  },
)

export type GoogleChromePolicyVersionsV1ResolveRequest = Static<
  typeof GoogleChromePolicyVersionsV1ResolveRequestSchema
>

export const GoogleChromePolicyVersionsV1ResolvedPolicySchema = Type.Object(
  {
    addedSourceKey: Type.Optional(GoogleChromePolicyVersionsV1PolicyTargetKeySchema),
    sourceKey: Type.Optional(GoogleChromePolicyVersionsV1PolicyTargetKeySchema),
    targetKey: Type.Optional(GoogleChromePolicyVersionsV1PolicyTargetKeySchema),
    value: Type.Optional(GoogleChromePolicyVersionsV1PolicyValueSchema),
  },
  {
    ref: 'GoogleChromePolicyVersionsV1ResolvedPolicy',
    description: 'The resolved value of a policy for a given target.',
  },
)

export type GoogleChromePolicyVersionsV1ResolvedPolicy = Static<
  typeof GoogleChromePolicyVersionsV1ResolvedPolicySchema
>

export const GoogleChromePolicyVersionsV1ResolveResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The page token used to get the next set of resolved policies found by the request.',
      }),
    ),
    resolvedPolicies: Type.Optional(
      Type.Array(GoogleChromePolicyVersionsV1ResolvedPolicySchema, {
        description: 'The list of resolved policies found by the resolve request.',
      }),
    ),
  },
  {
    ref: 'GoogleChromePolicyVersionsV1ResolveResponse',
    description: 'Response message for getting the resolved policy value for a specific target.',
  },
)

export type GoogleChromePolicyVersionsV1ResolveResponse = Static<
  typeof GoogleChromePolicyVersionsV1ResolveResponseSchema
>

export const GoogleChromePolicyVersionsV1UpdateGroupPriorityOrderingRequestSchema = Type.Object(
  {
    groupIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Required. The group IDs, in desired priority ordering.',
      }),
    ),
    policyNamespace: Type.Optional(
      Type.String({ description: 'The namespace of the policy type for the request.' }),
    ),
    policySchema: Type.Optional(
      Type.String({ description: 'The schema name of the policy for the request.' }),
    ),
    policyTargetKey: Type.Optional(GoogleChromePolicyVersionsV1PolicyTargetKeySchema),
  },
  {
    ref: 'GoogleChromePolicyVersionsV1UpdateGroupPriorityOrderingRequest',
    description: 'Request message for updating the group priority ordering of an app.',
  },
)

export type GoogleChromePolicyVersionsV1UpdateGroupPriorityOrderingRequest = Static<
  typeof GoogleChromePolicyVersionsV1UpdateGroupPriorityOrderingRequestSchema
>

export const GoogleChromePolicyVersionsV1UploadPolicyFileRequestSchema = Type.Object(
  {
    policyField: Type.Optional(
      Type.String({
        description:
          'Required. The fully qualified policy schema and field name this file is uploaded for. This information will be used to validate the content type of the file.',
      }),
    ),
  },
  {
    ref: 'GoogleChromePolicyVersionsV1UploadPolicyFileRequest',
    description: 'Request message for uploading a file for a policy.',
  },
)

export type GoogleChromePolicyVersionsV1UploadPolicyFileRequest = Static<
  typeof GoogleChromePolicyVersionsV1UploadPolicyFileRequestSchema
>

export const GoogleChromePolicyVersionsV1UploadPolicyFileResponseSchema = Type.Object(
  {
    downloadUri: Type.Optional(
      Type.String({ description: 'The uri for end user to download the file.' }),
    ),
  },
  {
    ref: 'GoogleChromePolicyVersionsV1UploadPolicyFileResponse',
    description: 'Response message for downloading an uploaded file.',
  },
)

export type GoogleChromePolicyVersionsV1UploadPolicyFileResponse = Static<
  typeof GoogleChromePolicyVersionsV1UploadPolicyFileResponseSchema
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
        'https://www.googleapis.com/auth/chrome.management.policy':
          'See, edit, create or delete policies applied to Chrome OS and Chrome Browsers managed within your organization',
        'https://www.googleapis.com/auth/chrome.management.policy.readonly':
          'See policies applied to Chrome OS and Chrome Browsers managed within your organization',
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
        'https://www.googleapis.com/auth/chrome.management.policy':
          'See, edit, create or delete policies applied to Chrome OS and Chrome Browsers managed within your organization',
        'https://www.googleapis.com/auth/chrome.management.policy.readonly':
          'See policies applied to Chrome OS and Chrome Browsers managed within your organization',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
