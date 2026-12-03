import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const GoogleTypeDateSchema = type({
  'day?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
  ),
  'month?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
  ),
  'year?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
  ),
}).describe(
  'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
)

export type GoogleTypeDate = typeof GoogleTypeDateSchema.infer

export const ChromeCrosDpanelAutosettingsProtoPolicyApiLifecycleSchema = type({
  'deprecatedInFavorOf?': type('string[]').describe(
    'In the event that this policy was deprecated in favor of another policy, the fully qualified namespace(s) of the new policies as they will show in PolicyAPI.',
  ),
  'description?': type('string').describe('Description about current life cycle.'),
  'endSupport?': GoogleTypeDateSchema.describe('End supporting date for current policy.'),
  'policyApiLifecycleStage?': type(
    "'API_UNSPECIFIED' | 'API_PREVIEW' | 'API_DEVELOPMENT' | 'API_CURRENT' | 'API_DEPRECATED'",
  ).describe('Indicate current life cycle stage of the policy API.'),
})

export type ChromeCrosDpanelAutosettingsProtoPolicyApiLifecycle =
  typeof ChromeCrosDpanelAutosettingsProtoPolicyApiLifecycleSchema.infer

export const GoogleChromePolicyVersionsV1AdditionalTargetKeyNameSchema = type({
  'key?': type('string').describe('Key name.'),
  'keyDescription?': type('string').describe('Key description.'),
}).describe('Additional key names that will be used to identify the target of the policy value.')

export type GoogleChromePolicyVersionsV1AdditionalTargetKeyName =
  typeof GoogleChromePolicyVersionsV1AdditionalTargetKeyNameSchema.infer

export const GoogleChromePolicyVersionsV1PolicyTargetKeySchema = type({
  'additionalTargetKeys?': type({ '[string]': 'string' }).describe(
    'Map containing the additional target key name and value pairs used to further identify the target of the policy.',
  ),
  'targetResource?': type('string').describe(
    'The target resource on which this policy is applied. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}") * Group ("groups/{group_id}")',
  ),
}).describe('The key used to identify the target on which the policy will be applied.')

export type GoogleChromePolicyVersionsV1PolicyTargetKey =
  typeof GoogleChromePolicyVersionsV1PolicyTargetKeySchema.infer

export const GoogleChromePolicyVersionsV1DeleteGroupPolicyRequestSchema = type({
  'policySchema?': type('string').describe(
    'The fully qualified name of the policy schema that is being inherited.',
  ),
  'policyTargetKey?': GoogleChromePolicyVersionsV1PolicyTargetKeySchema.describe(
    'Required. The key of the target for which we want to modify a policy. The target resource must point to a Group.',
  ),
}).describe('Request parameters for deleting the policy value of a specific group target.')

export type GoogleChromePolicyVersionsV1DeleteGroupPolicyRequest =
  typeof GoogleChromePolicyVersionsV1DeleteGroupPolicyRequestSchema.infer

export const GoogleChromePolicyVersionsV1BatchDeleteGroupPoliciesRequestSchema = type({
  'requests?': type(GoogleChromePolicyVersionsV1DeleteGroupPolicyRequestSchema)
    .array()
    .describe(
      'List of policies that will be deleted as defined by the `requests`. All requests in the list must follow these restrictions: 1. All schemas in the list must have the same root namespace. 2. All `policyTargetKey.targetResource` values must point to a group resource. 3. All `policyTargetKey` values must have the same `app_id` key name in the `additionalTargetKeys`. 4. No two modification requests can reference the same `policySchema` + ` policyTargetKey` pair. ',
    ),
}).describe('Request message for specifying that multiple policy values will be deleted.')

export type GoogleChromePolicyVersionsV1BatchDeleteGroupPoliciesRequest =
  typeof GoogleChromePolicyVersionsV1BatchDeleteGroupPoliciesRequestSchema.infer

export const GoogleChromePolicyVersionsV1InheritOrgUnitPolicyRequestSchema = type({
  'policySchema?': type('string').describe(
    'The fully qualified name of the policy schema that is being inherited.',
  ),
  'policyTargetKey?': GoogleChromePolicyVersionsV1PolicyTargetKeySchema.describe(
    'Required. The key of the target for which we want to modify a policy. The target resource must point to an Org Unit.',
  ),
}).describe(
  'Request parameters for inheriting policy value of a specific org unit target from the policy value of its parent org unit.',
)

export type GoogleChromePolicyVersionsV1InheritOrgUnitPolicyRequest =
  typeof GoogleChromePolicyVersionsV1InheritOrgUnitPolicyRequestSchema.infer

export const GoogleChromePolicyVersionsV1BatchInheritOrgUnitPoliciesRequestSchema = type({
  'requests?': type(GoogleChromePolicyVersionsV1InheritOrgUnitPolicyRequestSchema)
    .array()
    .describe(
      'List of policies that have to inherit their values as defined by the `requests`. All requests in the list must follow these restrictions: 1. All schemas in the list must have the same root namespace. 2. All `policyTargetKey.targetResource` values must point to an org unit resource. 3. All `policyTargetKey` values must have the same key names in the ` additionalTargetKeys`. This also means if one of the targets has an empty `additionalTargetKeys` map, all of the targets must have an empty `additionalTargetKeys` map. 4. No two modification requests can reference the same `policySchema` + ` policyTargetKey` pair. ',
    ),
}).describe(
  'Request message for specifying that multiple policy values inherit their value from their parents.',
)

export type GoogleChromePolicyVersionsV1BatchInheritOrgUnitPoliciesRequest =
  typeof GoogleChromePolicyVersionsV1BatchInheritOrgUnitPoliciesRequestSchema.infer

export const GoogleChromePolicyVersionsV1PolicyValueSchema = type({
  'policySchema?': type('string').describe(
    'The fully qualified name of the policy schema associated with this policy.',
  ),
  'value?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    'The value of the policy that is compatible with the schema that it is associated with.',
  ),
}).describe('A particular value for a policy managed by the service.')

export type GoogleChromePolicyVersionsV1PolicyValue =
  typeof GoogleChromePolicyVersionsV1PolicyValueSchema.infer

export const GoogleChromePolicyVersionsV1ModifyGroupPolicyRequestSchema = type({
  'policyTargetKey?': GoogleChromePolicyVersionsV1PolicyTargetKeySchema.describe(
    'Required. The key of the target for which we want to modify a policy. The target resource must point to a Group.',
  ),
  'policyValue?': GoogleChromePolicyVersionsV1PolicyValueSchema.describe(
    'The new value for the policy.',
  ),
  'updateMask?': type('string').describe(
    "Required. Policy fields to update. Only fields in this mask will be updated; other fields in `policy_value` will be ignored (even if they have values). If a field is in this list it must have a value in 'policy_value'.",
  ),
}).describe('Request parameters for modifying a policy value for a specific group target.')

export type GoogleChromePolicyVersionsV1ModifyGroupPolicyRequest =
  typeof GoogleChromePolicyVersionsV1ModifyGroupPolicyRequestSchema.infer

export const GoogleChromePolicyVersionsV1BatchModifyGroupPoliciesRequestSchema = type({
  'requests?': type(GoogleChromePolicyVersionsV1ModifyGroupPolicyRequestSchema)
    .array()
    .describe(
      'List of policies to modify as defined by the `requests`. All requests in the list must follow these restrictions: 1. All schemas in the list must have the same root namespace. 2. All `policyTargetKey.targetResource` values must point to a group resource. 3. All `policyTargetKey` values must have the same `app_id` key name in the `additionalTargetKeys`. 4. No two modification requests can reference the same `policySchema` + ` policyTargetKey` pair. ',
    ),
}).describe(
  'Request message for modifying multiple policy values for a specific group-based target.',
)

export type GoogleChromePolicyVersionsV1BatchModifyGroupPoliciesRequest =
  typeof GoogleChromePolicyVersionsV1BatchModifyGroupPoliciesRequestSchema.infer

export const GoogleChromePolicyVersionsV1ModifyOrgUnitPolicyRequestSchema = type({
  'policyTargetKey?': GoogleChromePolicyVersionsV1PolicyTargetKeySchema.describe(
    'Required. The key of the target for which we want to modify a policy. The target resource must point to an Org Unit.',
  ),
  'policyValue?': GoogleChromePolicyVersionsV1PolicyValueSchema.describe(
    'The new value for the policy.',
  ),
  'updateMask?': type('string').describe(
    "Required. Policy fields to update. Only fields in this mask will be updated; other fields in `policy_value` will be ignored (even if they have values). If a field is in this list it must have a value in 'policy_value'.",
  ),
}).describe('Request parameters for modifying a policy value for a specific org unit target.')

export type GoogleChromePolicyVersionsV1ModifyOrgUnitPolicyRequest =
  typeof GoogleChromePolicyVersionsV1ModifyOrgUnitPolicyRequestSchema.infer

export const GoogleChromePolicyVersionsV1BatchModifyOrgUnitPoliciesRequestSchema = type({
  'requests?': type(GoogleChromePolicyVersionsV1ModifyOrgUnitPolicyRequestSchema)
    .array()
    .describe(
      'List of policies to modify as defined by the `requests`. All requests in the list must follow these restrictions: 1. All schemas in the list must have the same root namespace. 2. All `policyTargetKey.targetResource` values must point to an org unit resource. 3. All `policyTargetKey` values must have the same key names in the ` additionalTargetKeys`. This also means if one of the targets has an empty `additionalTargetKeys` map, all of the targets must have an empty `additionalTargetKeys` map. 4. No two modification requests can reference the same `policySchema` + ` policyTargetKey` pair. ',
    ),
}).describe('Request message for modifying multiple policy values for a specific target.')

export type GoogleChromePolicyVersionsV1BatchModifyOrgUnitPoliciesRequest =
  typeof GoogleChromePolicyVersionsV1BatchModifyOrgUnitPoliciesRequestSchema.infer

export const GoogleChromePolicyVersionsV1CertificateReferenceSchema = type({
  'network?': type('string').describe('Output only. The name of the referencing network.'),
  'orgUnitId?': type('string').describe(
    'Output only. The obfuscated id of the org unit the referencing network is in.',
  ),
}).describe(
  'Error information for removing of a specific certificate on a specific target. A reference to a certificate.',
)

export type GoogleChromePolicyVersionsV1CertificateReference =
  typeof GoogleChromePolicyVersionsV1CertificateReferenceSchema.infer

export const GoogleChromePolicyVersionsV1NetworkSettingSchema = type({
  'policySchema?': type('string').describe('The fully qualified name of the network setting.'),
  'value?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    'The value of the network setting.',
  ),
}).describe('A network setting contains network configurations.')

export type GoogleChromePolicyVersionsV1NetworkSetting =
  typeof GoogleChromePolicyVersionsV1NetworkSettingSchema.infer

export const GoogleChromePolicyVersionsV1DefineCertificateRequestSchema = type({
  'ceritificateName?': type('string').describe(
    'Optional. The optional name of the certificate. If not specified, the certificate issuer will be used as the name.',
  ),
  'certificate?': type('string').describe(
    'Required. The raw contents of the .PEM, .CRT, or .CER file.',
  ),
  'settings?': type(GoogleChromePolicyVersionsV1NetworkSettingSchema)
    .array()
    .describe('Optional. Certificate settings within the chrome.networks.certificates namespace.'),
  'targetResource?': type('string').describe(
    'Required. The target resource on which this certificate is applied. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
  ),
}).describe('Request object for creating a certificate.')

export type GoogleChromePolicyVersionsV1DefineCertificateRequest =
  typeof GoogleChromePolicyVersionsV1DefineCertificateRequestSchema.infer

export const GoogleChromePolicyVersionsV1DefineCertificateResponseSchema = type({
  'networkId?': type('string').describe('The guid of the certificate created by the action.'),
  'settings?': type(GoogleChromePolicyVersionsV1NetworkSettingSchema)
    .array()
    .describe('the affiliated settings of the certificate (NOT IMPLEMENTED)'),
  'targetResource?': type('string').describe('the resource at which the certificate is defined.'),
}).describe('Response object for creating a certificate.')

export type GoogleChromePolicyVersionsV1DefineCertificateResponse =
  typeof GoogleChromePolicyVersionsV1DefineCertificateResponseSchema.infer

export const GoogleChromePolicyVersionsV1DefineNetworkRequestSchema = type({
  'name?': type('string').describe('Required. Name of the new created network.'),
  'settings?': type(GoogleChromePolicyVersionsV1NetworkSettingSchema)
    .array()
    .describe('Required. Detailed network settings.'),
  'targetResource?': type('string').describe(
    'Required. The target resource on which this new network will be defined. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
  ),
}).describe('Request object for creating a new network.')

export type GoogleChromePolicyVersionsV1DefineNetworkRequest =
  typeof GoogleChromePolicyVersionsV1DefineNetworkRequestSchema.infer

export const GoogleChromePolicyVersionsV1DefineNetworkResponseSchema = type({
  'networkId?': type('string').describe('Network ID of the new created network.'),
  'settings?': type(GoogleChromePolicyVersionsV1NetworkSettingSchema)
    .array()
    .describe('Detailed network settings of the new created network'),
  'targetResource?': type('string').describe(
    'The target resource on which this new network will be defined. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
  ),
}).describe('Response object for creating a network.')

export type GoogleChromePolicyVersionsV1DefineNetworkResponse =
  typeof GoogleChromePolicyVersionsV1DefineNetworkResponseSchema.infer

export const GoogleChromePolicyVersionsV1NumericRangeConstraintSchema = type({
  'maximum?': type('string').describe('Maximum value.'),
  'minimum?': type('string').describe('Minimum value.'),
}).describe('A constraint on upper and/or lower bounds, with at least one being set.')

export type GoogleChromePolicyVersionsV1NumericRangeConstraint =
  typeof GoogleChromePolicyVersionsV1NumericRangeConstraintSchema.infer

export const GoogleChromePolicyVersionsV1FieldConstraintsSchema = type({
  'numericRangeConstraint?': GoogleChromePolicyVersionsV1NumericRangeConstraintSchema.describe(
    'The allowed range for numeric fields.',
  ),
}).describe('Information about any range constraints.')

export type GoogleChromePolicyVersionsV1FieldConstraints =
  typeof GoogleChromePolicyVersionsV1FieldConstraintsSchema.infer

export const GoogleChromePolicyVersionsV1ListGroupPriorityOrderingRequestSchema = type({
  'policyNamespace?': type('string').describe('The namespace of the policy type for the request.'),
  'policySchema?': type('string').describe('The schema name of the policy for the request.'),
  'policyTargetKey?': GoogleChromePolicyVersionsV1PolicyTargetKeySchema.describe(
    'Required. The key of the target for which we want to retrieve the group priority ordering. The target resource must point to an app.',
  ),
}).describe('Request message for listing the group priority ordering of an app.')

export type GoogleChromePolicyVersionsV1ListGroupPriorityOrderingRequest =
  typeof GoogleChromePolicyVersionsV1ListGroupPriorityOrderingRequestSchema.infer

export const GoogleChromePolicyVersionsV1ListGroupPriorityOrderingResponseSchema = type({
  'groupIds?': type('string[]').describe('Output only. The group IDs, in priority ordering.'),
  'policyNamespace?': type('string').describe(
    'Output only. The namespace of the policy type of the group IDs.',
  ),
  'policySchema?': type('string').describe(
    'Output only. The schema name of the policy for the group IDs.',
  ),
  'policyTargetKey?': GoogleChromePolicyVersionsV1PolicyTargetKeySchema.describe(
    'Output only. The target resource for which the group priority ordering has been retrieved.',
  ),
}).describe('Response message for listing the group priority ordering of an app.')

export type GoogleChromePolicyVersionsV1ListGroupPriorityOrderingResponse =
  typeof GoogleChromePolicyVersionsV1ListGroupPriorityOrderingResponseSchema.infer

export const Proto2EnumValueDescriptorProtoSchema = type({
  'name?': 'string',
  'number?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).describe('Describes a value within an enum.')

export type Proto2EnumValueDescriptorProto = typeof Proto2EnumValueDescriptorProtoSchema.infer

export const Proto2EnumDescriptorProtoSchema = type({
  'name?': 'string',
  'value?': type(Proto2EnumValueDescriptorProtoSchema).array(),
}).describe('Describes an enum type.')

export type Proto2EnumDescriptorProto = typeof Proto2EnumDescriptorProtoSchema.infer

export const Proto2FieldDescriptorProtoSchema = type({
  'defaultValue?': type('string').describe(
    'For numeric types, contains the original text representation of the value. For booleans, "true" or "false". For strings, contains the default text contents (not escaped in any way). For bytes, contains the C escaped value. All bytes >= 128 are escaped.',
  ),
  'jsonName?': type('string').describe(
    "JSON name of this field. The value is set by protocol compiler. If the user has set a \"json_name\" option on this field, that option's value will be used. Otherwise, it's deduced from the field's name by converting it to camelCase.",
  ),
  'label?': "'LABEL_OPTIONAL' | 'LABEL_REQUIRED' | 'LABEL_REPEATED'",
  'name?': 'string',
  'number?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'oneofIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "If set, gives the index of a oneof in the containing type's oneof_decl list. This field is a member of that oneof.",
  ),
  'proto3Optional?': type('boolean').describe(
    'If true, this is a proto3 "optional". When a proto3 field is optional, it tracks presence regardless of field type. When proto3_optional is true, this field must be belong to a oneof to signal to old proto3 clients that presence is tracked for this field. This oneof is known as a "synthetic" oneof, and this field must be its sole member (each proto3 optional field gets its own synthetic oneof). Synthetic oneofs exist in the descriptor only, and do not generate any API. Synthetic oneofs must be ordered after all "real" oneofs. For message fields, proto3_optional doesn\'t create any semantic change, since non-repeated message fields always track presence. However it still indicates the semantic detail of whether the user wrote "optional" or not. This can be useful for round-tripping the .proto file. For consistency we give message fields a synthetic oneof also, even though it is not required to track presence. This is especially important because the parser can\'t tell if a field is a message or an enum, so it must always create a synthetic oneof. Proto2 optional fields do not set this flag, because they already indicate optional with `LABEL_OPTIONAL`.',
  ),
  'type?': type
    .enumerated(
      'TYPE_DOUBLE',
      'TYPE_FLOAT',
      'TYPE_INT64',
      'TYPE_UINT64',
      'TYPE_INT32',
      'TYPE_FIXED64',
      'TYPE_FIXED32',
      'TYPE_BOOL',
      'TYPE_STRING',
      'TYPE_GROUP',
      'TYPE_MESSAGE',
      'TYPE_BYTES',
      'TYPE_UINT32',
      'TYPE_ENUM',
      'TYPE_SFIXED32',
      'TYPE_SFIXED64',
      'TYPE_SINT32',
      'TYPE_SINT64',
    )
    .describe(
      'If type_name is set, this need not be set. If both this and type_name are set, this must be one of TYPE_ENUM, TYPE_MESSAGE or TYPE_GROUP.',
    ),
  'typeName?': type('string').describe(
    "For message and enum types, this is the name of the type. If the name starts with a '.', it is fully-qualified. Otherwise, C++-like scoping rules are used to find the type (i.e. first the nested types within this message are searched, then within the parent, on up to the root namespace).",
  ),
}).describe('Describes a field within a message.')

export type Proto2FieldDescriptorProto = typeof Proto2FieldDescriptorProtoSchema.infer

export const Proto2OneofDescriptorProtoSchema = type({ 'name?': 'string' }).describe(
  'Describes a oneof.',
)

export type Proto2OneofDescriptorProto = typeof Proto2OneofDescriptorProtoSchema.infer

export const Proto2DescriptorProtoSchema = scope({
  Proto2EnumDescriptorProtoSchema: Proto2EnumDescriptorProtoSchema,
  Proto2FieldDescriptorProtoSchema: Proto2FieldDescriptorProtoSchema,
  Proto2OneofDescriptorProtoSchema: Proto2OneofDescriptorProtoSchema,
  Proto2DescriptorProtoSchema: [
    {
      'enumType?': 'Proto2EnumDescriptorProtoSchema[]',
      'field?': 'Proto2FieldDescriptorProtoSchema[]',
      'name?': 'string',
      'nestedType?': 'Proto2DescriptorProtoSchema[]',
      'oneofDecl?': 'Proto2OneofDescriptorProtoSchema[]',
    },
    '@',
    'Describes a message type.',
  ],
}).export().Proto2DescriptorProtoSchema

export type Proto2DescriptorProto = typeof Proto2DescriptorProtoSchema.infer

export const Proto2FileDescriptorProtoSchema = type({
  'enumType?': type(Proto2EnumDescriptorProtoSchema).array(),
  'messageType?': type(Proto2DescriptorProtoSchema)
    .array()
    .describe('All top-level definitions in this file.'),
  'name?': type('string').describe('file name, relative to root of source tree'),
  'package?': type('string').describe('e.g. "foo", "foo.bar", etc.'),
  'syntax?': type('string').describe(
    'The syntax of the proto file. The supported values are "proto2", "proto3", and "editions". If `edition` is present, this value must be "editions".',
  ),
}).describe('Describes a complete .proto file.')

export type Proto2FileDescriptorProto = typeof Proto2FileDescriptorProtoSchema.infer

export const GoogleChromePolicyVersionsV1PolicySchemaFieldDependenciesSchema = type({
  'sourceField?': type('string').describe('The source field which this field depends on.'),
  'sourceFieldValue?': type('string').describe(
    'The value which the source field must have for this field to be allowed to be set.',
  ),
}).describe('The field and the value it must have for another field to be allowed to be set.')

export type GoogleChromePolicyVersionsV1PolicySchemaFieldDependencies =
  typeof GoogleChromePolicyVersionsV1PolicySchemaFieldDependenciesSchema.infer

export const GoogleChromePolicyVersionsV1PolicySchemaFieldKnownValueDescriptionSchema = type({
  'description?': type('string').describe('Output only. Additional description for this value.'),
  'value?': type('string').describe(
    'Output only. The string represenstation of the value that can be set for the field.',
  ),
}).describe(
  'Provides detailed information about a known value that is allowed for a particular field in a PolicySchema.',
)

export type GoogleChromePolicyVersionsV1PolicySchemaFieldKnownValueDescription =
  typeof GoogleChromePolicyVersionsV1PolicySchemaFieldKnownValueDescriptionSchema.infer

export const GoogleChromePolicyVersionsV1PolicySchemaRequiredItemsSchema = type({
  'fieldConditions?': type('string[]').describe(
    'The value(s) of the field that provoke required field enforcement. An empty field_conditions implies that any value assigned to this field will provoke required field enforcement.',
  ),
  'requiredFields?': type('string[]').describe(
    'The fields that are required as a consequence of the field conditions.',
  ),
}).describe('The fields that will become required based on the value of this field.')

export type GoogleChromePolicyVersionsV1PolicySchemaRequiredItems =
  typeof GoogleChromePolicyVersionsV1PolicySchemaRequiredItemsSchema.infer

export const GoogleChromePolicyVersionsV1PolicySchemaFieldDescriptionSchema = scope({
  GoogleChromePolicyVersionsV1FieldConstraintsSchema:
    GoogleChromePolicyVersionsV1FieldConstraintsSchema,
  GoogleChromePolicyVersionsV1PolicySchemaFieldDependenciesSchema:
    GoogleChromePolicyVersionsV1PolicySchemaFieldDependenciesSchema,
  GoogleChromePolicyVersionsV1PolicySchemaFieldKnownValueDescriptionSchema:
    GoogleChromePolicyVersionsV1PolicySchemaFieldKnownValueDescriptionSchema,
  GoogleChromePolicyVersionsV1PolicySchemaRequiredItemsSchema:
    GoogleChromePolicyVersionsV1PolicySchemaRequiredItemsSchema,
  GoogleChromePolicyVersionsV1PolicySchemaFieldDescriptionSchema: [
    {
      'defaultValue?': ['unknown', '@', 'Output only. Client default if the policy is unset.'],
      'description?': [
        'string',
        '@',
        'Deprecated. Use name and field_description instead. The description for the field.',
      ],
      'field?': [
        'string',
        '@',
        'Output only. The name of the field for associated with this description.',
      ],
      'fieldConstraints?': [
        'GoogleChromePolicyVersionsV1FieldConstraintsSchema',
        '@',
        'Output only. Information on any input constraints associated on the values for the field.',
      ],
      'fieldDependencies?': [
        'GoogleChromePolicyVersionsV1PolicySchemaFieldDependenciesSchema[]',
        '@',
        'Output only. Provides a list of fields and values. At least one of the fields must have the corresponding value in order for this field to be allowed to be set.',
      ],
      'fieldDescription?': ['string', '@', 'Output only. The description of the field.'],
      'inputConstraint?': [
        'string',
        '@',
        'Output only. Any input constraints associated on the values for the field.',
      ],
      'knownValueDescriptions?': [
        'GoogleChromePolicyVersionsV1PolicySchemaFieldKnownValueDescriptionSchema[]',
        '@',
        'Output only. If the field has a set of known values, this field will provide a description for these values.',
      ],
      'name?': ['string', '@', 'Output only. The name of the field.'],
      'nestedFieldDescriptions?': [
        'GoogleChromePolicyVersionsV1PolicySchemaFieldDescriptionSchema[]',
        '@',
        'Output only. Provides the description of the fields nested in this field, if the field is a message type that defines multiple fields.',
      ],
      'requiredItems?': [
        'GoogleChromePolicyVersionsV1PolicySchemaRequiredItemsSchema[]',
        '@',
        'Output only. Provides a list of fields that are required to be set if this field has a certain value.',
      ],
    },
    '@',
    'Provides detailed information for a particular field that is part of a PolicySchema.',
  ],
}).export().GoogleChromePolicyVersionsV1PolicySchemaFieldDescriptionSchema

export type GoogleChromePolicyVersionsV1PolicySchemaFieldDescription =
  typeof GoogleChromePolicyVersionsV1PolicySchemaFieldDescriptionSchema.infer

export const GoogleChromePolicyVersionsV1PolicySchemaNoticeDescriptionSchema = type({
  'acknowledgementRequired?': type('boolean').describe(
    'Output only. Whether the user needs to acknowledge the notice message before the value can be set.',
  ),
  'field?': type('string').describe('Output only. The field name associated with the notice.'),
  'noticeMessage?': type('string').describe(
    'Output only. The notice message associate with the value of the field.',
  ),
  'noticeValue?': type('string').describe(
    'Output only. The value of the field that has a notice. When setting the field to this value, the user may be required to acknowledge the notice message in order for the value to be set.',
  ),
}).describe(
  'Provides special notice messages related to a particular value in a field that is part of a PolicySchema.',
)

export type GoogleChromePolicyVersionsV1PolicySchemaNoticeDescription =
  typeof GoogleChromePolicyVersionsV1PolicySchemaNoticeDescriptionSchema.infer

export const GoogleChromePolicyVersionsV1PolicySchemaSchema = type({
  'accessRestrictions?': type('string[]').describe(
    'Output only. Specific access restrictions related to this policy.',
  ),
  'additionalTargetKeyNames?': type(GoogleChromePolicyVersionsV1AdditionalTargetKeyNameSchema)
    .array()
    .describe(
      'Output only. Additional key names that will be used to identify the target of the policy value. When specifying a `policyTargetKey`, each of the additional keys specified here will have to be included in the `additionalTargetKeys` map.',
    ),
  'categoryTitle?': type('string').describe('Title of the category in which a setting belongs.'),
  'definition?': Proto2FileDescriptorProtoSchema.describe(
    'Schema definition using proto descriptor.',
  ),
  'fieldDescriptions?': type(GoogleChromePolicyVersionsV1PolicySchemaFieldDescriptionSchema)
    .array()
    .describe('Output only. Detailed description of each field that is part of the schema.'),
  'name?': type('string').describe(
    'Format: name=customers/{customer}/policySchemas/{schema_namespace}',
  ),
  'notices?': type(GoogleChromePolicyVersionsV1PolicySchemaNoticeDescriptionSchema)
    .array()
    .describe(
      'Output only. Special notice messages related to setting certain values in certain fields in the schema.',
    ),
  'policyApiLifecycle?': ChromeCrosDpanelAutosettingsProtoPolicyApiLifecycleSchema.describe(
    'Output only. Current lifecycle information.',
  ),
  'policyDescription?': type('string').describe(
    'Output only. Description about the policy schema for user consumption.',
  ),
  'schemaName?': type('string').describe(
    'Output only. The fully qualified name of the policy schema. This value is used to fill the field `policy_schema` in PolicyValue when calling BatchInheritOrgUnitPolicies BatchModifyOrgUnitPolicies BatchModifyGroupPolicies or BatchDeleteGroupPolicies.',
  ),
  'supportUri?': type('string').describe(
    'Output only. URI to related support article for this schema.',
  ),
  'validTargetResources?': type("'TARGET_RESOURCE_UNSPECIFIED' | 'ORG_UNIT' | 'GROUP'")
    .array()
    .describe('Output only. Information about applicable target resources for the policy.'),
}).describe('Resource representing a policy schema.')

export type GoogleChromePolicyVersionsV1PolicySchema =
  typeof GoogleChromePolicyVersionsV1PolicySchemaSchema.infer

export const GoogleChromePolicyVersionsV1ListPolicySchemasResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'The page token used to get the next page of policy schemas.',
  ),
  'policySchemas?': type(GoogleChromePolicyVersionsV1PolicySchemaSchema)
    .array()
    .describe('The list of policy schemas that match the query.'),
}).describe('Response message for listing policy schemas that match a filter.')

export type GoogleChromePolicyVersionsV1ListPolicySchemasResponse =
  typeof GoogleChromePolicyVersionsV1ListPolicySchemasResponseSchema.infer

export const GoogleChromePolicyVersionsV1PolicyModificationFieldErrorSchema = type({
  'error?': type('string').describe('Output only. The error message related to the field.'),
  'field?': type('string').describe('Output only. The name of the field with the error.'),
}).describe(
  'Error information for a modification request of a specific field on a specific policy.',
)

export type GoogleChromePolicyVersionsV1PolicyModificationFieldError =
  typeof GoogleChromePolicyVersionsV1PolicyModificationFieldErrorSchema.infer

export const GoogleChromePolicyVersionsV1PolicyModificationErrorSchema = type({
  'errors?': type('string[]').describe(
    'Output only. The non-field errors related to the modification.',
  ),
  'fieldErrors?': type(GoogleChromePolicyVersionsV1PolicyModificationFieldErrorSchema)
    .array()
    .describe('Output only. The error messages related to the modification.'),
  'policySchema?': type('string').describe(
    'Output only. The specific policy schema modification that had an error.',
  ),
  'policyTargetKey?': GoogleChromePolicyVersionsV1PolicyTargetKeySchema.describe(
    'Output only. The specific policy target modification that had error.',
  ),
}).describe(
  'Error information for a modification request of a specific policy on a specific target.',
)

export type GoogleChromePolicyVersionsV1PolicyModificationError =
  typeof GoogleChromePolicyVersionsV1PolicyModificationErrorSchema.infer

export const GoogleChromePolicyVersionsV1PolicyModificationErrorDetailsSchema = type({
  'modificationErrors?': type(GoogleChromePolicyVersionsV1PolicyModificationErrorSchema)
    .array()
    .describe(
      'Output only. List of specific policy modifications errors that may have occurred during a modifying request.',
    ),
}).describe(
  'Details of the errors encountered during a policy modification request. This message will be returned as part of the details of a google.rpc.Status returned to the user when there is an error in their request.',
)

export type GoogleChromePolicyVersionsV1PolicyModificationErrorDetails =
  typeof GoogleChromePolicyVersionsV1PolicyModificationErrorDetailsSchema.infer

export const GoogleChromePolicyVersionsV1RemoveCertificateErrorDetailsSchema = type({
  'certificateReferences?': type(GoogleChromePolicyVersionsV1CertificateReferenceSchema)
    .array()
    .describe(
      'Output only. If the certificate was not removed, a list of references to the certificate that prevented it from being removed. Only unreferenced certificates can be removed.',
    ),
}).describe(
  'Details of the errors encountered during a remove certificate request. This message will be returned as part of the details of a google.rpc.Status returned to the user when there is an error in their request.',
)

export type GoogleChromePolicyVersionsV1RemoveCertificateErrorDetails =
  typeof GoogleChromePolicyVersionsV1RemoveCertificateErrorDetailsSchema.infer

export const GoogleChromePolicyVersionsV1RemoveCertificateRequestSchema = type({
  'networkId?': type('string').describe('Required. The GUID of the certificate to remove.'),
  'targetResource?': type('string').describe(
    'Required. The target resource on which this certificate will be removed. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
  ),
}).describe('Request object for removing a certificate.')

export type GoogleChromePolicyVersionsV1RemoveCertificateRequest =
  typeof GoogleChromePolicyVersionsV1RemoveCertificateRequestSchema.infer

export const GoogleChromePolicyVersionsV1RemoveCertificateResponseSchema = type({}).describe(
  'Response object for removing a certificate.',
)

export type GoogleChromePolicyVersionsV1RemoveCertificateResponse =
  typeof GoogleChromePolicyVersionsV1RemoveCertificateResponseSchema.infer

export const GoogleChromePolicyVersionsV1RemoveNetworkRequestSchema = type({
  'networkId?': type('string').describe('Required. The GUID of the network to remove.'),
  'targetResource?': type('string').describe(
    'Required. The target resource on which this network will be removed. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
  ),
}).describe('Request object for removing a network')

export type GoogleChromePolicyVersionsV1RemoveNetworkRequest =
  typeof GoogleChromePolicyVersionsV1RemoveNetworkRequestSchema.infer

export const GoogleChromePolicyVersionsV1RemoveNetworkResponseSchema = type({}).describe(
  'Response object for removing a network.',
)

export type GoogleChromePolicyVersionsV1RemoveNetworkResponse =
  typeof GoogleChromePolicyVersionsV1RemoveNetworkResponseSchema.infer

export const GoogleChromePolicyVersionsV1ResolveRequestSchema = type({
  'pageSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of policies to return, defaults to 100 and has a maximum of 1000.',
  ),
  'pageToken?': type('string').describe(
    'The page token used to retrieve a specific page of the request.',
  ),
  'policySchemaFilter?': type('string').describe(
    'Required. The schema filter to apply to the resolve request. Specify a schema name to view a particular schema, for example: chrome.users.ShowLogoutButton Wildcards are supported, but only in the leaf portion of the schema name. Wildcards cannot be used in namespace directly. Please read https://developers.google.com/chrome/policy/guides/policy-schemas for details on schema namespaces. For example: Valid: "chrome.users.*", "chrome.users.apps.*", "chrome.printers.*" Invalid: "*", "*.users", "chrome.*", "chrome.*.apps.*"',
  ),
  'policyTargetKey?': GoogleChromePolicyVersionsV1PolicyTargetKeySchema.describe(
    'Required. The key of the target resource on which the policies should be resolved.',
  ),
}).describe('Request message for getting the resolved policy value for a specific target.')

export type GoogleChromePolicyVersionsV1ResolveRequest =
  typeof GoogleChromePolicyVersionsV1ResolveRequestSchema.infer

export const GoogleChromePolicyVersionsV1ResolvedPolicySchema = type({
  'addedSourceKey?': GoogleChromePolicyVersionsV1PolicyTargetKeySchema.describe(
    'Output only. The added source key establishes at which level an entity was explicitly added for management. This is useful for certain type of policies that are only applied if they are explicitly added for management. For example: apps and networks. An entity can only be deleted from management in an Organizational Unit that it was explicitly added to. If this is not present it means that the policy is managed without the need to explicitly add an entity, for example: standard user or device policies.',
  ),
  'sourceKey?': GoogleChromePolicyVersionsV1PolicyTargetKeySchema.describe(
    'Output only. The source resource from which this policy value is obtained. May be the same as `targetKey` if the policy is directly modified on the target, otherwise it would be another resource from which the policy gets its value (if applicable). If not present, the source is the default value for the customer.',
  ),
  'targetKey?': GoogleChromePolicyVersionsV1PolicyTargetKeySchema.describe(
    'Output only. The target resource for which the resolved policy value applies.',
  ),
  'value?': GoogleChromePolicyVersionsV1PolicyValueSchema.describe(
    'Output only. The resolved value of the policy.',
  ),
}).describe('The resolved value of a policy for a given target.')

export type GoogleChromePolicyVersionsV1ResolvedPolicy =
  typeof GoogleChromePolicyVersionsV1ResolvedPolicySchema.infer

export const GoogleChromePolicyVersionsV1ResolveResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'The page token used to get the next set of resolved policies found by the request.',
  ),
  'resolvedPolicies?': type(GoogleChromePolicyVersionsV1ResolvedPolicySchema)
    .array()
    .describe('The list of resolved policies found by the resolve request.'),
}).describe('Response message for getting the resolved policy value for a specific target.')

export type GoogleChromePolicyVersionsV1ResolveResponse =
  typeof GoogleChromePolicyVersionsV1ResolveResponseSchema.infer

export const GoogleChromePolicyVersionsV1UpdateGroupPriorityOrderingRequestSchema = type({
  'groupIds?': type('string[]').describe('Required. The group IDs, in desired priority ordering.'),
  'policyNamespace?': type('string').describe('The namespace of the policy type for the request.'),
  'policySchema?': type('string').describe('The schema name of the policy for the request.'),
  'policyTargetKey?': GoogleChromePolicyVersionsV1PolicyTargetKeySchema.describe(
    'Required. The key of the target for which we want to update the group priority ordering. The target resource must point to an app.',
  ),
}).describe('Request message for updating the group priority ordering of an app.')

export type GoogleChromePolicyVersionsV1UpdateGroupPriorityOrderingRequest =
  typeof GoogleChromePolicyVersionsV1UpdateGroupPriorityOrderingRequestSchema.infer

export const GoogleChromePolicyVersionsV1UploadPolicyFileRequestSchema = type({
  'policyField?': type('string').describe(
    'Required. The fully qualified policy schema and field name this file is uploaded for. This information will be used to validate the content type of the file.',
  ),
}).describe('Request message for uploading a file for a policy.')

export type GoogleChromePolicyVersionsV1UploadPolicyFileRequest =
  typeof GoogleChromePolicyVersionsV1UploadPolicyFileRequestSchema.infer

export const GoogleChromePolicyVersionsV1UploadPolicyFileResponseSchema = type({
  'downloadUri?': type('string').describe('The uri for end user to download the file.'),
}).describe('Response message for downloading an uploaded file.')

export type GoogleChromePolicyVersionsV1UploadPolicyFileResponse =
  typeof GoogleChromePolicyVersionsV1UploadPolicyFileResponseSchema.infer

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

export const postV1CustomerPoliciesFilesUploadPolicyFileHandler = defineHandler({
  param: { '~standard': type({ customer: 'string' })['~standard'] },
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
  response: {
    '~standard': GoogleChromePolicyVersionsV1UploadPolicyFileResponseSchema['~standard'],
  },
})

export const postV1CustomerPoliciesGroupsBatchDeleteHandler = defineHandler({
  param: { '~standard': type({ customer: 'string' })['~standard'] },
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
  json: {
    '~standard': GoogleChromePolicyVersionsV1BatchDeleteGroupPoliciesRequestSchema['~standard'],
  },
  response: { '~standard': GoogleProtobufEmptySchema['~standard'] },
})

export const postV1CustomerPoliciesGroupsBatchModifyHandler = defineHandler({
  param: { '~standard': type({ customer: 'string' })['~standard'] },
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
  json: {
    '~standard': GoogleChromePolicyVersionsV1BatchModifyGroupPoliciesRequestSchema['~standard'],
  },
  response: { '~standard': GoogleProtobufEmptySchema['~standard'] },
})

export const postV1CustomerPoliciesGroupsListGroupPriorityOrderingHandler = defineHandler({
  param: { '~standard': type({ customer: 'string' })['~standard'] },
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
  json: {
    '~standard': GoogleChromePolicyVersionsV1ListGroupPriorityOrderingRequestSchema['~standard'],
  },
  response: {
    '~standard': GoogleChromePolicyVersionsV1ListGroupPriorityOrderingResponseSchema['~standard'],
  },
})

export const postV1CustomerPoliciesGroupsUpdateGroupPriorityOrderingHandler = defineHandler({
  param: { '~standard': type({ customer: 'string' })['~standard'] },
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
  json: {
    '~standard': GoogleChromePolicyVersionsV1UpdateGroupPriorityOrderingRequestSchema['~standard'],
  },
  response: { '~standard': GoogleProtobufEmptySchema['~standard'] },
})

export const postV1CustomerPoliciesNetworksDefineCertificateHandler = defineHandler({
  param: { '~standard': type({ customer: 'string' })['~standard'] },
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
  json: { '~standard': GoogleChromePolicyVersionsV1DefineCertificateRequestSchema['~standard'] },
  response: {
    '~standard': GoogleChromePolicyVersionsV1DefineCertificateResponseSchema['~standard'],
  },
})

export const postV1CustomerPoliciesNetworksDefineNetworkHandler = defineHandler({
  param: { '~standard': type({ customer: 'string' })['~standard'] },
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
  json: { '~standard': GoogleChromePolicyVersionsV1DefineNetworkRequestSchema['~standard'] },
  response: { '~standard': GoogleChromePolicyVersionsV1DefineNetworkResponseSchema['~standard'] },
})

export const postV1CustomerPoliciesNetworksRemoveCertificateHandler = defineHandler({
  param: { '~standard': type({ customer: 'string' })['~standard'] },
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
  json: { '~standard': GoogleChromePolicyVersionsV1RemoveCertificateRequestSchema['~standard'] },
  response: {
    '~standard': GoogleChromePolicyVersionsV1RemoveCertificateResponseSchema['~standard'],
  },
})

export const postV1CustomerPoliciesNetworksRemoveNetworkHandler = defineHandler({
  param: { '~standard': type({ customer: 'string' })['~standard'] },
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
  json: { '~standard': GoogleChromePolicyVersionsV1RemoveNetworkRequestSchema['~standard'] },
  response: { '~standard': GoogleChromePolicyVersionsV1RemoveNetworkResponseSchema['~standard'] },
})

export const postV1CustomerPoliciesOrgunitsBatchInheritHandler = defineHandler({
  param: { '~standard': type({ customer: 'string' })['~standard'] },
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
  json: {
    '~standard': GoogleChromePolicyVersionsV1BatchInheritOrgUnitPoliciesRequestSchema['~standard'],
  },
  response: { '~standard': GoogleProtobufEmptySchema['~standard'] },
})

export const postV1CustomerPoliciesOrgunitsBatchModifyHandler = defineHandler({
  param: { '~standard': type({ customer: 'string' })['~standard'] },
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
  json: {
    '~standard': GoogleChromePolicyVersionsV1BatchModifyOrgUnitPoliciesRequestSchema['~standard'],
  },
  response: { '~standard': GoogleProtobufEmptySchema['~standard'] },
})

export const postV1CustomerPoliciesResolveHandler = defineHandler({
  param: { '~standard': type({ customer: 'string' })['~standard'] },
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
  json: { '~standard': GoogleChromePolicyVersionsV1ResolveRequestSchema['~standard'] },
  response: { '~standard': GoogleChromePolicyVersionsV1ResolveResponseSchema['~standard'] },
})

export const getV1NameHandler = defineHandler({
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
  response: { '~standard': GoogleChromePolicyVersionsV1PolicySchemaSchema['~standard'] },
})

export const getV1ParentPolicySchemasHandler = defineHandler({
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
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleChromePolicyVersionsV1ListPolicySchemasResponseSchema['~standard'],
  },
})
