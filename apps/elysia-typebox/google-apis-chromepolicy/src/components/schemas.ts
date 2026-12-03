import { t } from 'elysia'

export const GoogleTypeDateSchema = t.Object(
  {
    day: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      }),
    ),
    month: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      }),
    ),
    year: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      }),
    ),
  },
  {
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  },
)

export const ChromeCrosDpanelAutosettingsProtoPolicyApiLifecycleSchema = t.Object({
  deprecatedInFavorOf: t.Optional(
    t.Array(t.String(), {
      description:
        'In the event that this policy was deprecated in favor of another policy, the fully qualified namespace(s) of the new policies as they will show in PolicyAPI.',
    }),
  ),
  description: t.Optional(t.String({ description: 'Description about current life cycle.' })),
  endSupport: t.Optional(GoogleTypeDateSchema),
  policyApiLifecycleStage: t.Optional(
    t.UnionEnum(
      ['API_UNSPECIFIED', 'API_PREVIEW', 'API_DEVELOPMENT', 'API_CURRENT', 'API_DEPRECATED'],
      { description: 'Indicate current life cycle stage of the policy API.', default: undefined },
    ),
  ),
})

export const GoogleChromePolicyVersionsV1AdditionalTargetKeyNameSchema = t.Object(
  {
    key: t.Optional(t.String({ description: 'Key name.' })),
    keyDescription: t.Optional(t.String({ description: 'Key description.' })),
  },
  {
    description:
      'Additional key names that will be used to identify the target of the policy value.',
  },
)

export const GoogleChromePolicyVersionsV1PolicyTargetKeySchema = t.Object(
  {
    additionalTargetKeys: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Map containing the additional target key name and value pairs used to further identify the target of the policy.',
      }),
    ),
    targetResource: t.Optional(
      t.String({
        description:
          'The target resource on which this policy is applied. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}") * Group ("groups/{group_id}")',
      }),
    ),
  },
  { description: 'The key used to identify the target on which the policy will be applied.' },
)

export const GoogleChromePolicyVersionsV1DeleteGroupPolicyRequestSchema = t.Object(
  {
    policySchema: t.Optional(
      t.String({
        description: 'The fully qualified name of the policy schema that is being inherited.',
      }),
    ),
    policyTargetKey: t.Optional(GoogleChromePolicyVersionsV1PolicyTargetKeySchema),
  },
  { description: 'Request parameters for deleting the policy value of a specific group target.' },
)

export const GoogleChromePolicyVersionsV1BatchDeleteGroupPoliciesRequestSchema = t.Object(
  {
    requests: t.Optional(
      t.Array(GoogleChromePolicyVersionsV1DeleteGroupPolicyRequestSchema, {
        description:
          'List of policies that will be deleted as defined by the `requests`. All requests in the list must follow these restrictions: 1. All schemas in the list must have the same root namespace. 2. All `policyTargetKey.targetResource` values must point to a group resource. 3. All `policyTargetKey` values must have the same `app_id` key name in the `additionalTargetKeys`. 4. No two modification requests can reference the same `policySchema` + ` policyTargetKey` pair. ',
      }),
    ),
  },
  { description: 'Request message for specifying that multiple policy values will be deleted.' },
)

export const GoogleChromePolicyVersionsV1InheritOrgUnitPolicyRequestSchema = t.Object(
  {
    policySchema: t.Optional(
      t.String({
        description: 'The fully qualified name of the policy schema that is being inherited.',
      }),
    ),
    policyTargetKey: t.Optional(GoogleChromePolicyVersionsV1PolicyTargetKeySchema),
  },
  {
    description:
      'Request parameters for inheriting policy value of a specific org unit target from the policy value of its parent org unit.',
  },
)

export const GoogleChromePolicyVersionsV1BatchInheritOrgUnitPoliciesRequestSchema = t.Object(
  {
    requests: t.Optional(
      t.Array(GoogleChromePolicyVersionsV1InheritOrgUnitPolicyRequestSchema, {
        description:
          'List of policies that have to inherit their values as defined by the `requests`. All requests in the list must follow these restrictions: 1. All schemas in the list must have the same root namespace. 2. All `policyTargetKey.targetResource` values must point to an org unit resource. 3. All `policyTargetKey` values must have the same key names in the ` additionalTargetKeys`. This also means if one of the targets has an empty `additionalTargetKeys` map, all of the targets must have an empty `additionalTargetKeys` map. 4. No two modification requests can reference the same `policySchema` + ` policyTargetKey` pair. ',
      }),
    ),
  },
  {
    description:
      'Request message for specifying that multiple policy values inherit their value from their parents.',
  },
)

export const GoogleChromePolicyVersionsV1PolicyValueSchema = t.Object(
  {
    policySchema: t.Optional(
      t.String({
        description: 'The fully qualified name of the policy schema associated with this policy.',
      }),
    ),
    value: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'The value of the policy that is compatible with the schema that it is associated with.',
      }),
    ),
  },
  { description: 'A particular value for a policy managed by the service.' },
)

export const GoogleChromePolicyVersionsV1ModifyGroupPolicyRequestSchema = t.Object(
  {
    policyTargetKey: t.Optional(GoogleChromePolicyVersionsV1PolicyTargetKeySchema),
    policyValue: t.Optional(GoogleChromePolicyVersionsV1PolicyValueSchema),
    updateMask: t.Optional(
      t.String({
        description:
          "Required. Policy fields to update. Only fields in this mask will be updated; other fields in `policy_value` will be ignored (even if they have values). If a field is in this list it must have a value in 'policy_value'.",
      }),
    ),
  },
  { description: 'Request parameters for modifying a policy value for a specific group target.' },
)

export const GoogleChromePolicyVersionsV1BatchModifyGroupPoliciesRequestSchema = t.Object(
  {
    requests: t.Optional(
      t.Array(GoogleChromePolicyVersionsV1ModifyGroupPolicyRequestSchema, {
        description:
          'List of policies to modify as defined by the `requests`. All requests in the list must follow these restrictions: 1. All schemas in the list must have the same root namespace. 2. All `policyTargetKey.targetResource` values must point to a group resource. 3. All `policyTargetKey` values must have the same `app_id` key name in the `additionalTargetKeys`. 4. No two modification requests can reference the same `policySchema` + ` policyTargetKey` pair. ',
      }),
    ),
  },
  {
    description:
      'Request message for modifying multiple policy values for a specific group-based target.',
  },
)

export const GoogleChromePolicyVersionsV1ModifyOrgUnitPolicyRequestSchema = t.Object(
  {
    policyTargetKey: t.Optional(GoogleChromePolicyVersionsV1PolicyTargetKeySchema),
    policyValue: t.Optional(GoogleChromePolicyVersionsV1PolicyValueSchema),
    updateMask: t.Optional(
      t.String({
        description:
          "Required. Policy fields to update. Only fields in this mask will be updated; other fields in `policy_value` will be ignored (even if they have values). If a field is in this list it must have a value in 'policy_value'.",
      }),
    ),
  },
  {
    description: 'Request parameters for modifying a policy value for a specific org unit target.',
  },
)

export const GoogleChromePolicyVersionsV1BatchModifyOrgUnitPoliciesRequestSchema = t.Object(
  {
    requests: t.Optional(
      t.Array(GoogleChromePolicyVersionsV1ModifyOrgUnitPolicyRequestSchema, {
        description:
          'List of policies to modify as defined by the `requests`. All requests in the list must follow these restrictions: 1. All schemas in the list must have the same root namespace. 2. All `policyTargetKey.targetResource` values must point to an org unit resource. 3. All `policyTargetKey` values must have the same key names in the ` additionalTargetKeys`. This also means if one of the targets has an empty `additionalTargetKeys` map, all of the targets must have an empty `additionalTargetKeys` map. 4. No two modification requests can reference the same `policySchema` + ` policyTargetKey` pair. ',
      }),
    ),
  },
  { description: 'Request message for modifying multiple policy values for a specific target.' },
)

export const GoogleChromePolicyVersionsV1CertificateReferenceSchema = t.Object(
  {
    network: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The name of the referencing network.',
        readOnly: true,
      }),
    ),
    orgUnitId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The obfuscated id of the org unit the referencing network is in.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'Error information for removing of a specific certificate on a specific target. A reference to a certificate.',
  },
)

export const GoogleChromePolicyVersionsV1NetworkSettingSchema = t.Object(
  {
    policySchema: t.Optional(
      t.String({ description: 'The fully qualified name of the network setting.' }),
    ),
    value: t.Optional(
      t.Record(t.String(), t.Unknown(), { description: 'The value of the network setting.' }),
    ),
  },
  { description: 'A network setting contains network configurations.' },
)

export const GoogleChromePolicyVersionsV1DefineCertificateRequestSchema = t.Object(
  {
    ceritificateName: t.Optional(
      t.String({
        description:
          'Optional. The optional name of the certificate. If not specified, the certificate issuer will be used as the name.',
      }),
    ),
    certificate: t.Optional(
      t.String({ description: 'Required. The raw contents of the .PEM, .CRT, or .CER file.' }),
    ),
    settings: t.Optional(
      t.Array(GoogleChromePolicyVersionsV1NetworkSettingSchema, {
        description:
          'Optional. Certificate settings within the chrome.networks.certificates namespace.',
      }),
    ),
    targetResource: t.Optional(
      t.String({
        description:
          'Required. The target resource on which this certificate is applied. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
      }),
    ),
  },
  { description: 'Request object for creating a certificate.' },
)

export const GoogleChromePolicyVersionsV1DefineCertificateResponseSchema = t.Object(
  {
    networkId: t.Optional(
      t.String({ description: 'The guid of the certificate created by the action.' }),
    ),
    settings: t.Optional(
      t.Array(GoogleChromePolicyVersionsV1NetworkSettingSchema, {
        description: 'the affiliated settings of the certificate (NOT IMPLEMENTED)',
      }),
    ),
    targetResource: t.Optional(
      t.String({ description: 'the resource at which the certificate is defined.' }),
    ),
  },
  { description: 'Response object for creating a certificate.' },
)

export const GoogleChromePolicyVersionsV1DefineNetworkRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Required. Name of the new created network.' })),
    settings: t.Optional(
      t.Array(GoogleChromePolicyVersionsV1NetworkSettingSchema, {
        description: 'Required. Detailed network settings.',
      }),
    ),
    targetResource: t.Optional(
      t.String({
        description:
          'Required. The target resource on which this new network will be defined. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
      }),
    ),
  },
  { description: 'Request object for creating a new network.' },
)

export const GoogleChromePolicyVersionsV1DefineNetworkResponseSchema = t.Object(
  {
    networkId: t.Optional(t.String({ description: 'Network ID of the new created network.' })),
    settings: t.Optional(
      t.Array(GoogleChromePolicyVersionsV1NetworkSettingSchema, {
        description: 'Detailed network settings of the new created network',
      }),
    ),
    targetResource: t.Optional(
      t.String({
        description:
          'The target resource on which this new network will be defined. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
      }),
    ),
  },
  { description: 'Response object for creating a network.' },
)

export const GoogleChromePolicyVersionsV1NumericRangeConstraintSchema = t.Object(
  {
    maximum: t.Optional(t.String({ description: 'Maximum value.' })),
    minimum: t.Optional(t.String({ description: 'Minimum value.' })),
  },
  { description: 'A constraint on upper and/or lower bounds, with at least one being set.' },
)

export const GoogleChromePolicyVersionsV1FieldConstraintsSchema = t.Object(
  { numericRangeConstraint: t.Optional(GoogleChromePolicyVersionsV1NumericRangeConstraintSchema) },
  { description: 'Information about any range constraints.' },
)

export const GoogleChromePolicyVersionsV1ListGroupPriorityOrderingRequestSchema = t.Object(
  {
    policyNamespace: t.Optional(
      t.String({ description: 'The namespace of the policy type for the request.' }),
    ),
    policySchema: t.Optional(
      t.String({ description: 'The schema name of the policy for the request.' }),
    ),
    policyTargetKey: t.Optional(GoogleChromePolicyVersionsV1PolicyTargetKeySchema),
  },
  { description: 'Request message for listing the group priority ordering of an app.' },
)

export const GoogleChromePolicyVersionsV1ListGroupPriorityOrderingResponseSchema = t.Object(
  {
    groupIds: t.ReadonlyOptional(
      t.Array(t.String(), {
        description: 'Output only. The group IDs, in priority ordering.',
        readOnly: true,
      }),
    ),
    policyNamespace: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The namespace of the policy type of the group IDs.',
        readOnly: true,
      }),
    ),
    policySchema: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The schema name of the policy for the group IDs.',
        readOnly: true,
      }),
    ),
    policyTargetKey: t.ReadonlyOptional(GoogleChromePolicyVersionsV1PolicyTargetKeySchema),
  },
  { description: 'Response message for listing the group priority ordering of an app.' },
)

export const Proto2EnumValueDescriptorProtoSchema = t.Object(
  {
    name: t.Optional(t.String()),
    number: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { description: 'Describes a value within an enum.' },
)

export const Proto2EnumDescriptorProtoSchema = t.Object(
  {
    name: t.Optional(t.String()),
    value: t.Optional(t.Array(Proto2EnumValueDescriptorProtoSchema)),
  },
  { description: 'Describes an enum type.' },
)

export const Proto2FieldDescriptorProtoSchema = t.Object(
  {
    defaultValue: t.Optional(
      t.String({
        description:
          'For numeric types, contains the original text representation of the value. For booleans, "true" or "false". For strings, contains the default text contents (not escaped in any way). For bytes, contains the C escaped value. All bytes >= 128 are escaped.',
      }),
    ),
    jsonName: t.Optional(
      t.String({
        description:
          "JSON name of this field. The value is set by protocol compiler. If the user has set a \"json_name\" option on this field, that option's value will be used. Otherwise, it's deduced from the field's name by converting it to camelCase.",
      }),
    ),
    label: t.Optional(
      t.UnionEnum(['LABEL_OPTIONAL', 'LABEL_REQUIRED', 'LABEL_REPEATED'], { default: undefined }),
    ),
    name: t.Optional(t.String()),
    number: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    oneofIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "If set, gives the index of a oneof in the containing type's oneof_decl list. This field is a member of that oneof.",
      }),
    ),
    proto3Optional: t.Optional(
      t.Boolean({
        description:
          'If true, this is a proto3 "optional". When a proto3 field is optional, it tracks presence regardless of field type. When proto3_optional is true, this field must be belong to a oneof to signal to old proto3 clients that presence is tracked for this field. This oneof is known as a "synthetic" oneof, and this field must be its sole member (each proto3 optional field gets its own synthetic oneof). Synthetic oneofs exist in the descriptor only, and do not generate any API. Synthetic oneofs must be ordered after all "real" oneofs. For message fields, proto3_optional doesn\'t create any semantic change, since non-repeated message fields always track presence. However it still indicates the semantic detail of whether the user wrote "optional" or not. This can be useful for round-tripping the .proto file. For consistency we give message fields a synthetic oneof also, even though it is not required to track presence. This is especially important because the parser can\'t tell if a field is a message or an enum, so it must always create a synthetic oneof. Proto2 optional fields do not set this flag, because they already indicate optional with `LABEL_OPTIONAL`.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'If type_name is set, this need not be set. If both this and type_name are set, this must be one of TYPE_ENUM, TYPE_MESSAGE or TYPE_GROUP.',
          default: undefined,
        },
      ),
    ),
    typeName: t.Optional(
      t.String({
        description:
          "For message and enum types, this is the name of the type. If the name starts with a '.', it is fully-qualified. Otherwise, C++-like scoping rules are used to find the type (i.e. first the nested types within this message are searched, then within the parent, on up to the root namespace).",
      }),
    ),
  },
  { description: 'Describes a field within a message.' },
)

export const Proto2OneofDescriptorProtoSchema = t.Object(
  { name: t.Optional(t.String()) },
  { description: 'Describes a oneof.' },
)

export const Proto2DescriptorProtoSchema = t.Recursive((Self) =>
  t.Object(
    {
      enumType: t.Optional(t.Array(Proto2EnumDescriptorProtoSchema)),
      field: t.Optional(t.Array(Proto2FieldDescriptorProtoSchema)),
      name: t.Optional(t.String()),
      nestedType: t.Optional(t.Array(Self)),
      oneofDecl: t.Optional(t.Array(Proto2OneofDescriptorProtoSchema)),
    },
    { description: 'Describes a message type.' },
  ),
)

export const Proto2FileDescriptorProtoSchema = t.Object(
  {
    enumType: t.Optional(t.Array(Proto2EnumDescriptorProtoSchema)),
    messageType: t.Optional(
      t.Array(Proto2DescriptorProtoSchema, {
        description: 'All top-level definitions in this file.',
      }),
    ),
    name: t.Optional(t.String({ description: 'file name, relative to root of source tree' })),
    package: t.Optional(t.String({ description: 'e.g. "foo", "foo.bar", etc.' })),
    syntax: t.Optional(
      t.String({
        description:
          'The syntax of the proto file. The supported values are "proto2", "proto3", and "editions". If `edition` is present, this value must be "editions".',
      }),
    ),
  },
  { description: 'Describes a complete .proto file.' },
)

export const GoogleChromePolicyVersionsV1PolicySchemaFieldDependenciesSchema = t.Object(
  {
    sourceField: t.Optional(
      t.String({ description: 'The source field which this field depends on.' }),
    ),
    sourceFieldValue: t.Optional(
      t.String({
        description:
          'The value which the source field must have for this field to be allowed to be set.',
      }),
    ),
  },
  {
    description: 'The field and the value it must have for another field to be allowed to be set.',
  },
)

export const GoogleChromePolicyVersionsV1PolicySchemaFieldKnownValueDescriptionSchema = t.Object(
  {
    description: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Additional description for this value.',
        readOnly: true,
      }),
    ),
    value: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The string represenstation of the value that can be set for the field.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'Provides detailed information about a known value that is allowed for a particular field in a PolicySchema.',
  },
)

export const GoogleChromePolicyVersionsV1PolicySchemaRequiredItemsSchema = t.Object(
  {
    fieldConditions: t.Optional(
      t.Array(t.String(), {
        description:
          'The value(s) of the field that provoke required field enforcement. An empty field_conditions implies that any value assigned to this field will provoke required field enforcement.',
      }),
    ),
    requiredFields: t.Optional(
      t.Array(t.String(), {
        description: 'The fields that are required as a consequence of the field conditions.',
      }),
    ),
  },
  { description: 'The fields that will become required based on the value of this field.' },
)

export const GoogleChromePolicyVersionsV1PolicySchemaFieldDescriptionSchema = t.Recursive((Self) =>
  t.Object(
    {
      defaultValue: t.ReadonlyOptional(t.Unknown()),
      description: t.Optional(
        t.String({
          description:
            'Deprecated. Use name and field_description instead. The description for the field.',
        }),
      ),
      field: t.ReadonlyOptional(
        t.String({
          description: 'Output only. The name of the field for associated with this description.',
          readOnly: true,
        }),
      ),
      fieldConstraints: t.ReadonlyOptional(GoogleChromePolicyVersionsV1FieldConstraintsSchema),
      fieldDependencies: t.ReadonlyOptional(
        t.Array(GoogleChromePolicyVersionsV1PolicySchemaFieldDependenciesSchema, {
          description:
            'Output only. Provides a list of fields and values. At least one of the fields must have the corresponding value in order for this field to be allowed to be set.',
          readOnly: true,
        }),
      ),
      fieldDescription: t.ReadonlyOptional(
        t.String({ description: 'Output only. The description of the field.', readOnly: true }),
      ),
      inputConstraint: t.ReadonlyOptional(
        t.String({
          description: 'Output only. Any input constraints associated on the values for the field.',
          readOnly: true,
        }),
      ),
      knownValueDescriptions: t.ReadonlyOptional(
        t.Array(GoogleChromePolicyVersionsV1PolicySchemaFieldKnownValueDescriptionSchema, {
          description:
            'Output only. If the field has a set of known values, this field will provide a description for these values.',
          readOnly: true,
        }),
      ),
      name: t.ReadonlyOptional(
        t.String({ description: 'Output only. The name of the field.', readOnly: true }),
      ),
      nestedFieldDescriptions: t.ReadonlyOptional(
        t.Array(Self, {
          description:
            'Output only. Provides the description of the fields nested in this field, if the field is a message type that defines multiple fields.',
          readOnly: true,
        }),
      ),
      requiredItems: t.ReadonlyOptional(
        t.Array(GoogleChromePolicyVersionsV1PolicySchemaRequiredItemsSchema, {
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
)

export const GoogleChromePolicyVersionsV1PolicySchemaNoticeDescriptionSchema = t.Object(
  {
    acknowledgementRequired: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Whether the user needs to acknowledge the notice message before the value can be set.',
        readOnly: true,
      }),
    ),
    field: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The field name associated with the notice.',
        readOnly: true,
      }),
    ),
    noticeMessage: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The notice message associate with the value of the field.',
        readOnly: true,
      }),
    ),
    noticeValue: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The value of the field that has a notice. When setting the field to this value, the user may be required to acknowledge the notice message in order for the value to be set.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'Provides special notice messages related to a particular value in a field that is part of a PolicySchema.',
  },
)

export const GoogleChromePolicyVersionsV1PolicySchemaSchema = t.Object(
  {
    accessRestrictions: t.ReadonlyOptional(
      t.Array(t.String(), {
        description: 'Output only. Specific access restrictions related to this policy.',
        readOnly: true,
      }),
    ),
    additionalTargetKeyNames: t.ReadonlyOptional(
      t.Array(GoogleChromePolicyVersionsV1AdditionalTargetKeyNameSchema, {
        description:
          'Output only. Additional key names that will be used to identify the target of the policy value. When specifying a `policyTargetKey`, each of the additional keys specified here will have to be included in the `additionalTargetKeys` map.',
        readOnly: true,
      }),
    ),
    categoryTitle: t.Optional(
      t.String({ description: 'Title of the category in which a setting belongs.' }),
    ),
    definition: t.Optional(Proto2FileDescriptorProtoSchema),
    fieldDescriptions: t.ReadonlyOptional(
      t.Array(GoogleChromePolicyVersionsV1PolicySchemaFieldDescriptionSchema, {
        description: 'Output only. Detailed description of each field that is part of the schema.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description: 'Format: name=customers/{customer}/policySchemas/{schema_namespace}',
      }),
    ),
    notices: t.ReadonlyOptional(
      t.Array(GoogleChromePolicyVersionsV1PolicySchemaNoticeDescriptionSchema, {
        description:
          'Output only. Special notice messages related to setting certain values in certain fields in the schema.',
        readOnly: true,
      }),
    ),
    policyApiLifecycle: t.ReadonlyOptional(
      ChromeCrosDpanelAutosettingsProtoPolicyApiLifecycleSchema,
    ),
    policyDescription: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Description about the policy schema for user consumption.',
        readOnly: true,
      }),
    ),
    schemaName: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The fully qualified name of the policy schema. This value is used to fill the field `policy_schema` in PolicyValue when calling BatchInheritOrgUnitPolicies BatchModifyOrgUnitPolicies BatchModifyGroupPolicies or BatchDeleteGroupPolicies.',
        readOnly: true,
      }),
    ),
    supportUri: t.ReadonlyOptional(
      t.String({
        description: 'Output only. URI to related support article for this schema.',
        readOnly: true,
      }),
    ),
    validTargetResources: t.ReadonlyOptional(
      t.Array(
        t.UnionEnum(['TARGET_RESOURCE_UNSPECIFIED', 'ORG_UNIT', 'GROUP'], { default: undefined }),
        {
          description: 'Output only. Information about applicable target resources for the policy.',
          readOnly: true,
        },
      ),
    ),
  },
  { description: 'Resource representing a policy schema.' },
)

export const GoogleChromePolicyVersionsV1ListPolicySchemasResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({ description: 'The page token used to get the next page of policy schemas.' }),
    ),
    policySchemas: t.Optional(
      t.Array(GoogleChromePolicyVersionsV1PolicySchemaSchema, {
        description: 'The list of policy schemas that match the query.',
      }),
    ),
  },
  { description: 'Response message for listing policy schemas that match a filter.' },
)

export const GoogleChromePolicyVersionsV1PolicyModificationFieldErrorSchema = t.Object(
  {
    error: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The error message related to the field.',
        readOnly: true,
      }),
    ),
    field: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The name of the field with the error.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'Error information for a modification request of a specific field on a specific policy.',
  },
)

export const GoogleChromePolicyVersionsV1PolicyModificationErrorSchema = t.Object(
  {
    errors: t.ReadonlyOptional(
      t.Array(t.String(), {
        description: 'Output only. The non-field errors related to the modification.',
        readOnly: true,
      }),
    ),
    fieldErrors: t.ReadonlyOptional(
      t.Array(GoogleChromePolicyVersionsV1PolicyModificationFieldErrorSchema, {
        description: 'Output only. The error messages related to the modification.',
        readOnly: true,
      }),
    ),
    policySchema: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The specific policy schema modification that had an error.',
        readOnly: true,
      }),
    ),
    policyTargetKey: t.ReadonlyOptional(GoogleChromePolicyVersionsV1PolicyTargetKeySchema),
  },
  {
    description:
      'Error information for a modification request of a specific policy on a specific target.',
  },
)

export const GoogleChromePolicyVersionsV1PolicyModificationErrorDetailsSchema = t.Object(
  {
    modificationErrors: t.ReadonlyOptional(
      t.Array(GoogleChromePolicyVersionsV1PolicyModificationErrorSchema, {
        description:
          'Output only. List of specific policy modifications errors that may have occurred during a modifying request.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'Details of the errors encountered during a policy modification request. This message will be returned as part of the details of a google.rpc.Status returned to the user when there is an error in their request.',
  },
)

export const GoogleChromePolicyVersionsV1RemoveCertificateErrorDetailsSchema = t.Object(
  {
    certificateReferences: t.ReadonlyOptional(
      t.Array(GoogleChromePolicyVersionsV1CertificateReferenceSchema, {
        description:
          'Output only. If the certificate was not removed, a list of references to the certificate that prevented it from being removed. Only unreferenced certificates can be removed.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'Details of the errors encountered during a remove certificate request. This message will be returned as part of the details of a google.rpc.Status returned to the user when there is an error in their request.',
  },
)

export const GoogleChromePolicyVersionsV1RemoveCertificateRequestSchema = t.Object(
  {
    networkId: t.Optional(
      t.String({ description: 'Required. The GUID of the certificate to remove.' }),
    ),
    targetResource: t.Optional(
      t.String({
        description:
          'Required. The target resource on which this certificate will be removed. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
      }),
    ),
  },
  { description: 'Request object for removing a certificate.' },
)

export const GoogleChromePolicyVersionsV1RemoveCertificateResponseSchema = t.Object(
  {},
  { description: 'Response object for removing a certificate.' },
)

export const GoogleChromePolicyVersionsV1RemoveNetworkRequestSchema = t.Object(
  {
    networkId: t.Optional(
      t.String({ description: 'Required. The GUID of the network to remove.' }),
    ),
    targetResource: t.Optional(
      t.String({
        description:
          'Required. The target resource on which this network will be removed. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
      }),
    ),
  },
  { description: 'Request object for removing a network' },
)

export const GoogleChromePolicyVersionsV1RemoveNetworkResponseSchema = t.Object(
  {},
  { description: 'Response object for removing a network.' },
)

export const GoogleChromePolicyVersionsV1ResolveRequestSchema = t.Object(
  {
    pageSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum number of policies to return, defaults to 100 and has a maximum of 1000.',
      }),
    ),
    pageToken: t.Optional(
      t.String({ description: 'The page token used to retrieve a specific page of the request.' }),
    ),
    policySchemaFilter: t.Optional(
      t.String({
        description:
          'Required. The schema filter to apply to the resolve request. Specify a schema name to view a particular schema, for example: chrome.users.ShowLogoutButton Wildcards are supported, but only in the leaf portion of the schema name. Wildcards cannot be used in namespace directly. Please read https://developers.google.com/chrome/policy/guides/policy-schemas for details on schema namespaces. For example: Valid: "chrome.users.*", "chrome.users.apps.*", "chrome.printers.*" Invalid: "*", "*.users", "chrome.*", "chrome.*.apps.*"',
      }),
    ),
    policyTargetKey: t.Optional(GoogleChromePolicyVersionsV1PolicyTargetKeySchema),
  },
  { description: 'Request message for getting the resolved policy value for a specific target.' },
)

export const GoogleChromePolicyVersionsV1ResolvedPolicySchema = t.Object(
  {
    addedSourceKey: t.ReadonlyOptional(GoogleChromePolicyVersionsV1PolicyTargetKeySchema),
    sourceKey: t.ReadonlyOptional(GoogleChromePolicyVersionsV1PolicyTargetKeySchema),
    targetKey: t.ReadonlyOptional(GoogleChromePolicyVersionsV1PolicyTargetKeySchema),
    value: t.ReadonlyOptional(GoogleChromePolicyVersionsV1PolicyValueSchema),
  },
  { description: 'The resolved value of a policy for a given target.' },
)

export const GoogleChromePolicyVersionsV1ResolveResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'The page token used to get the next set of resolved policies found by the request.',
      }),
    ),
    resolvedPolicies: t.Optional(
      t.Array(GoogleChromePolicyVersionsV1ResolvedPolicySchema, {
        description: 'The list of resolved policies found by the resolve request.',
      }),
    ),
  },
  { description: 'Response message for getting the resolved policy value for a specific target.' },
)

export const GoogleChromePolicyVersionsV1UpdateGroupPriorityOrderingRequestSchema = t.Object(
  {
    groupIds: t.Optional(
      t.Array(t.String(), {
        description: 'Required. The group IDs, in desired priority ordering.',
      }),
    ),
    policyNamespace: t.Optional(
      t.String({ description: 'The namespace of the policy type for the request.' }),
    ),
    policySchema: t.Optional(
      t.String({ description: 'The schema name of the policy for the request.' }),
    ),
    policyTargetKey: t.Optional(GoogleChromePolicyVersionsV1PolicyTargetKeySchema),
  },
  { description: 'Request message for updating the group priority ordering of an app.' },
)

export const GoogleChromePolicyVersionsV1UploadPolicyFileRequestSchema = t.Object(
  {
    policyField: t.Optional(
      t.String({
        description:
          'Required. The fully qualified policy schema and field name this file is uploaded for. This information will be used to validate the content type of the file.',
      }),
    ),
  },
  { description: 'Request message for uploading a file for a policy.' },
)

export const GoogleChromePolicyVersionsV1UploadPolicyFileResponseSchema = t.Object(
  {
    downloadUri: t.Optional(
      t.String({ description: 'The uri for end user to download the file.' }),
    ),
  },
  { description: 'Response message for downloading an uploaded file.' },
)

export const GoogleProtobufEmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)
