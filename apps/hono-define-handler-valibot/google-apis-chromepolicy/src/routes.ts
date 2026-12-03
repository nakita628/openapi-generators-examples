import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const GoogleTypeDateSchema = v.pipe(
  v.partial(
    v.object({
      day: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
        ),
      ),
      month: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
        ),
      ),
      year: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  ),
)

export type GoogleTypeDate = v.InferOutput<typeof GoogleTypeDateSchema>

export const ChromeCrosDpanelAutosettingsProtoPolicyApiLifecycleSchema = v.partial(
  v.object({
    deprecatedInFavorOf: v.pipe(
      v.array(v.string()),
      v.description(
        'In the event that this policy was deprecated in favor of another policy, the fully qualified namespace(s) of the new policies as they will show in PolicyAPI.',
      ),
    ),
    description: v.pipe(v.string(), v.description('Description about current life cycle.')),
    endSupport: v.pipe(
      GoogleTypeDateSchema,
      v.description('End supporting date for current policy.'),
    ),
    policyApiLifecycleStage: v.pipe(
      v.picklist([
        'API_UNSPECIFIED',
        'API_PREVIEW',
        'API_DEVELOPMENT',
        'API_CURRENT',
        'API_DEPRECATED',
      ]),
      v.description('Indicate current life cycle stage of the policy API.'),
    ),
  }),
)

export type ChromeCrosDpanelAutosettingsProtoPolicyApiLifecycle = v.InferOutput<
  typeof ChromeCrosDpanelAutosettingsProtoPolicyApiLifecycleSchema
>

export const GoogleChromePolicyVersionsV1AdditionalTargetKeyNameSchema = v.pipe(
  v.partial(
    v.object({
      key: v.pipe(v.string(), v.description('Key name.')),
      keyDescription: v.pipe(v.string(), v.description('Key description.')),
    }),
  ),
  v.description(
    'Additional key names that will be used to identify the target of the policy value.',
  ),
)

export type GoogleChromePolicyVersionsV1AdditionalTargetKeyName = v.InferOutput<
  typeof GoogleChromePolicyVersionsV1AdditionalTargetKeyNameSchema
>

export const GoogleChromePolicyVersionsV1PolicyTargetKeySchema = v.pipe(
  v.partial(
    v.object({
      additionalTargetKeys: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Map containing the additional target key name and value pairs used to further identify the target of the policy.',
        ),
      ),
      targetResource: v.pipe(
        v.string(),
        v.description(
          'The target resource on which this policy is applied. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}") * Group ("groups/{group_id}")',
        ),
      ),
    }),
  ),
  v.description('The key used to identify the target on which the policy will be applied.'),
)

export type GoogleChromePolicyVersionsV1PolicyTargetKey = v.InferOutput<
  typeof GoogleChromePolicyVersionsV1PolicyTargetKeySchema
>

export const GoogleChromePolicyVersionsV1DeleteGroupPolicyRequestSchema = v.pipe(
  v.partial(
    v.object({
      policySchema: v.pipe(
        v.string(),
        v.description('The fully qualified name of the policy schema that is being inherited.'),
      ),
      policyTargetKey: v.pipe(
        GoogleChromePolicyVersionsV1PolicyTargetKeySchema,
        v.description(
          'Required. The key of the target for which we want to modify a policy. The target resource must point to a Group.',
        ),
      ),
    }),
  ),
  v.description('Request parameters for deleting the policy value of a specific group target.'),
)

export type GoogleChromePolicyVersionsV1DeleteGroupPolicyRequest = v.InferOutput<
  typeof GoogleChromePolicyVersionsV1DeleteGroupPolicyRequestSchema
>

export const GoogleChromePolicyVersionsV1BatchDeleteGroupPoliciesRequestSchema = v.pipe(
  v.partial(
    v.object({
      requests: v.pipe(
        v.array(GoogleChromePolicyVersionsV1DeleteGroupPolicyRequestSchema),
        v.description(
          'List of policies that will be deleted as defined by the `requests`. All requests in the list must follow these restrictions: 1. All schemas in the list must have the same root namespace. 2. All `policyTargetKey.targetResource` values must point to a group resource. 3. All `policyTargetKey` values must have the same `app_id` key name in the `additionalTargetKeys`. 4. No two modification requests can reference the same `policySchema` + ` policyTargetKey` pair. ',
        ),
      ),
    }),
  ),
  v.description('Request message for specifying that multiple policy values will be deleted.'),
)

export type GoogleChromePolicyVersionsV1BatchDeleteGroupPoliciesRequest = v.InferOutput<
  typeof GoogleChromePolicyVersionsV1BatchDeleteGroupPoliciesRequestSchema
>

export const GoogleChromePolicyVersionsV1InheritOrgUnitPolicyRequestSchema = v.pipe(
  v.partial(
    v.object({
      policySchema: v.pipe(
        v.string(),
        v.description('The fully qualified name of the policy schema that is being inherited.'),
      ),
      policyTargetKey: v.pipe(
        GoogleChromePolicyVersionsV1PolicyTargetKeySchema,
        v.description(
          'Required. The key of the target for which we want to modify a policy. The target resource must point to an Org Unit.',
        ),
      ),
    }),
  ),
  v.description(
    'Request parameters for inheriting policy value of a specific org unit target from the policy value of its parent org unit.',
  ),
)

export type GoogleChromePolicyVersionsV1InheritOrgUnitPolicyRequest = v.InferOutput<
  typeof GoogleChromePolicyVersionsV1InheritOrgUnitPolicyRequestSchema
>

export const GoogleChromePolicyVersionsV1BatchInheritOrgUnitPoliciesRequestSchema = v.pipe(
  v.partial(
    v.object({
      requests: v.pipe(
        v.array(GoogleChromePolicyVersionsV1InheritOrgUnitPolicyRequestSchema),
        v.description(
          'List of policies that have to inherit their values as defined by the `requests`. All requests in the list must follow these restrictions: 1. All schemas in the list must have the same root namespace. 2. All `policyTargetKey.targetResource` values must point to an org unit resource. 3. All `policyTargetKey` values must have the same key names in the ` additionalTargetKeys`. This also means if one of the targets has an empty `additionalTargetKeys` map, all of the targets must have an empty `additionalTargetKeys` map. 4. No two modification requests can reference the same `policySchema` + ` policyTargetKey` pair. ',
        ),
      ),
    }),
  ),
  v.description(
    'Request message for specifying that multiple policy values inherit their value from their parents.',
  ),
)

export type GoogleChromePolicyVersionsV1BatchInheritOrgUnitPoliciesRequest = v.InferOutput<
  typeof GoogleChromePolicyVersionsV1BatchInheritOrgUnitPoliciesRequestSchema
>

export const GoogleChromePolicyVersionsV1PolicyValueSchema = v.pipe(
  v.partial(
    v.object({
      policySchema: v.pipe(
        v.string(),
        v.description('The fully qualified name of the policy schema associated with this policy.'),
      ),
      value: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description(
          'The value of the policy that is compatible with the schema that it is associated with.',
        ),
      ),
    }),
  ),
  v.description('A particular value for a policy managed by the service.'),
)

export type GoogleChromePolicyVersionsV1PolicyValue = v.InferOutput<
  typeof GoogleChromePolicyVersionsV1PolicyValueSchema
>

export const GoogleChromePolicyVersionsV1ModifyGroupPolicyRequestSchema = v.pipe(
  v.partial(
    v.object({
      policyTargetKey: v.pipe(
        GoogleChromePolicyVersionsV1PolicyTargetKeySchema,
        v.description(
          'Required. The key of the target for which we want to modify a policy. The target resource must point to a Group.',
        ),
      ),
      policyValue: v.pipe(
        GoogleChromePolicyVersionsV1PolicyValueSchema,
        v.description('The new value for the policy.'),
      ),
      updateMask: v.pipe(
        v.string(),
        v.description(
          "Required. Policy fields to update. Only fields in this mask will be updated; other fields in `policy_value` will be ignored (even if they have values). If a field is in this list it must have a value in 'policy_value'.",
        ),
      ),
    }),
  ),
  v.description('Request parameters for modifying a policy value for a specific group target.'),
)

export type GoogleChromePolicyVersionsV1ModifyGroupPolicyRequest = v.InferOutput<
  typeof GoogleChromePolicyVersionsV1ModifyGroupPolicyRequestSchema
>

export const GoogleChromePolicyVersionsV1BatchModifyGroupPoliciesRequestSchema = v.pipe(
  v.partial(
    v.object({
      requests: v.pipe(
        v.array(GoogleChromePolicyVersionsV1ModifyGroupPolicyRequestSchema),
        v.description(
          'List of policies to modify as defined by the `requests`. All requests in the list must follow these restrictions: 1. All schemas in the list must have the same root namespace. 2. All `policyTargetKey.targetResource` values must point to a group resource. 3. All `policyTargetKey` values must have the same `app_id` key name in the `additionalTargetKeys`. 4. No two modification requests can reference the same `policySchema` + ` policyTargetKey` pair. ',
        ),
      ),
    }),
  ),
  v.description(
    'Request message for modifying multiple policy values for a specific group-based target.',
  ),
)

export type GoogleChromePolicyVersionsV1BatchModifyGroupPoliciesRequest = v.InferOutput<
  typeof GoogleChromePolicyVersionsV1BatchModifyGroupPoliciesRequestSchema
>

export const GoogleChromePolicyVersionsV1ModifyOrgUnitPolicyRequestSchema = v.pipe(
  v.partial(
    v.object({
      policyTargetKey: v.pipe(
        GoogleChromePolicyVersionsV1PolicyTargetKeySchema,
        v.description(
          'Required. The key of the target for which we want to modify a policy. The target resource must point to an Org Unit.',
        ),
      ),
      policyValue: v.pipe(
        GoogleChromePolicyVersionsV1PolicyValueSchema,
        v.description('The new value for the policy.'),
      ),
      updateMask: v.pipe(
        v.string(),
        v.description(
          "Required. Policy fields to update. Only fields in this mask will be updated; other fields in `policy_value` will be ignored (even if they have values). If a field is in this list it must have a value in 'policy_value'.",
        ),
      ),
    }),
  ),
  v.description('Request parameters for modifying a policy value for a specific org unit target.'),
)

export type GoogleChromePolicyVersionsV1ModifyOrgUnitPolicyRequest = v.InferOutput<
  typeof GoogleChromePolicyVersionsV1ModifyOrgUnitPolicyRequestSchema
>

export const GoogleChromePolicyVersionsV1BatchModifyOrgUnitPoliciesRequestSchema = v.pipe(
  v.partial(
    v.object({
      requests: v.pipe(
        v.array(GoogleChromePolicyVersionsV1ModifyOrgUnitPolicyRequestSchema),
        v.description(
          'List of policies to modify as defined by the `requests`. All requests in the list must follow these restrictions: 1. All schemas in the list must have the same root namespace. 2. All `policyTargetKey.targetResource` values must point to an org unit resource. 3. All `policyTargetKey` values must have the same key names in the ` additionalTargetKeys`. This also means if one of the targets has an empty `additionalTargetKeys` map, all of the targets must have an empty `additionalTargetKeys` map. 4. No two modification requests can reference the same `policySchema` + ` policyTargetKey` pair. ',
        ),
      ),
    }),
  ),
  v.description('Request message for modifying multiple policy values for a specific target.'),
)

export type GoogleChromePolicyVersionsV1BatchModifyOrgUnitPoliciesRequest = v.InferOutput<
  typeof GoogleChromePolicyVersionsV1BatchModifyOrgUnitPoliciesRequestSchema
>

export const GoogleChromePolicyVersionsV1CertificateReferenceSchema = v.pipe(
  v.partial(
    v.object({
      network: v.pipe(
        v.string(),
        v.description('Output only. The name of the referencing network.'),
        v.metadata({ readOnly: true }),
      ),
      orgUnitId: v.pipe(
        v.string(),
        v.description(
          'Output only. The obfuscated id of the org unit the referencing network is in.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Error information for removing of a specific certificate on a specific target. A reference to a certificate.',
  ),
)

export type GoogleChromePolicyVersionsV1CertificateReference = v.InferOutput<
  typeof GoogleChromePolicyVersionsV1CertificateReferenceSchema
>

export const GoogleChromePolicyVersionsV1NetworkSettingSchema = v.pipe(
  v.partial(
    v.object({
      policySchema: v.pipe(
        v.string(),
        v.description('The fully qualified name of the network setting.'),
      ),
      value: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description('The value of the network setting.'),
      ),
    }),
  ),
  v.description('A network setting contains network configurations.'),
)

export type GoogleChromePolicyVersionsV1NetworkSetting = v.InferOutput<
  typeof GoogleChromePolicyVersionsV1NetworkSettingSchema
>

export const GoogleChromePolicyVersionsV1DefineCertificateRequestSchema = v.pipe(
  v.partial(
    v.object({
      ceritificateName: v.pipe(
        v.string(),
        v.description(
          'Optional. The optional name of the certificate. If not specified, the certificate issuer will be used as the name.',
        ),
      ),
      certificate: v.pipe(
        v.string(),
        v.description('Required. The raw contents of the .PEM, .CRT, or .CER file.'),
      ),
      settings: v.pipe(
        v.array(GoogleChromePolicyVersionsV1NetworkSettingSchema),
        v.description(
          'Optional. Certificate settings within the chrome.networks.certificates namespace.',
        ),
      ),
      targetResource: v.pipe(
        v.string(),
        v.description(
          'Required. The target resource on which this certificate is applied. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
        ),
      ),
    }),
  ),
  v.description('Request object for creating a certificate.'),
)

export type GoogleChromePolicyVersionsV1DefineCertificateRequest = v.InferOutput<
  typeof GoogleChromePolicyVersionsV1DefineCertificateRequestSchema
>

export const GoogleChromePolicyVersionsV1DefineCertificateResponseSchema = v.pipe(
  v.partial(
    v.object({
      networkId: v.pipe(
        v.string(),
        v.description('The guid of the certificate created by the action.'),
      ),
      settings: v.pipe(
        v.array(GoogleChromePolicyVersionsV1NetworkSettingSchema),
        v.description('the affiliated settings of the certificate (NOT IMPLEMENTED)'),
      ),
      targetResource: v.pipe(
        v.string(),
        v.description('the resource at which the certificate is defined.'),
      ),
    }),
  ),
  v.description('Response object for creating a certificate.'),
)

export type GoogleChromePolicyVersionsV1DefineCertificateResponse = v.InferOutput<
  typeof GoogleChromePolicyVersionsV1DefineCertificateResponseSchema
>

export const GoogleChromePolicyVersionsV1DefineNetworkRequestSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Required. Name of the new created network.')),
      settings: v.pipe(
        v.array(GoogleChromePolicyVersionsV1NetworkSettingSchema),
        v.description('Required. Detailed network settings.'),
      ),
      targetResource: v.pipe(
        v.string(),
        v.description(
          'Required. The target resource on which this new network will be defined. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
        ),
      ),
    }),
  ),
  v.description('Request object for creating a new network.'),
)

export type GoogleChromePolicyVersionsV1DefineNetworkRequest = v.InferOutput<
  typeof GoogleChromePolicyVersionsV1DefineNetworkRequestSchema
>

export const GoogleChromePolicyVersionsV1DefineNetworkResponseSchema = v.pipe(
  v.partial(
    v.object({
      networkId: v.pipe(v.string(), v.description('Network ID of the new created network.')),
      settings: v.pipe(
        v.array(GoogleChromePolicyVersionsV1NetworkSettingSchema),
        v.description('Detailed network settings of the new created network'),
      ),
      targetResource: v.pipe(
        v.string(),
        v.description(
          'The target resource on which this new network will be defined. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
        ),
      ),
    }),
  ),
  v.description('Response object for creating a network.'),
)

export type GoogleChromePolicyVersionsV1DefineNetworkResponse = v.InferOutput<
  typeof GoogleChromePolicyVersionsV1DefineNetworkResponseSchema
>

export const GoogleChromePolicyVersionsV1NumericRangeConstraintSchema = v.pipe(
  v.partial(
    v.object({
      maximum: v.pipe(v.string(), v.description('Maximum value.')),
      minimum: v.pipe(v.string(), v.description('Minimum value.')),
    }),
  ),
  v.description('A constraint on upper and/or lower bounds, with at least one being set.'),
)

export type GoogleChromePolicyVersionsV1NumericRangeConstraint = v.InferOutput<
  typeof GoogleChromePolicyVersionsV1NumericRangeConstraintSchema
>

export const GoogleChromePolicyVersionsV1FieldConstraintsSchema = v.pipe(
  v.partial(
    v.object({
      numericRangeConstraint: v.pipe(
        GoogleChromePolicyVersionsV1NumericRangeConstraintSchema,
        v.description('The allowed range for numeric fields.'),
      ),
    }),
  ),
  v.description('Information about any range constraints.'),
)

export type GoogleChromePolicyVersionsV1FieldConstraints = v.InferOutput<
  typeof GoogleChromePolicyVersionsV1FieldConstraintsSchema
>

export const GoogleChromePolicyVersionsV1ListGroupPriorityOrderingRequestSchema = v.pipe(
  v.partial(
    v.object({
      policyNamespace: v.pipe(
        v.string(),
        v.description('The namespace of the policy type for the request.'),
      ),
      policySchema: v.pipe(
        v.string(),
        v.description('The schema name of the policy for the request.'),
      ),
      policyTargetKey: v.pipe(
        GoogleChromePolicyVersionsV1PolicyTargetKeySchema,
        v.description(
          'Required. The key of the target for which we want to retrieve the group priority ordering. The target resource must point to an app.',
        ),
      ),
    }),
  ),
  v.description('Request message for listing the group priority ordering of an app.'),
)

export type GoogleChromePolicyVersionsV1ListGroupPriorityOrderingRequest = v.InferOutput<
  typeof GoogleChromePolicyVersionsV1ListGroupPriorityOrderingRequestSchema
>

export const GoogleChromePolicyVersionsV1ListGroupPriorityOrderingResponseSchema = v.pipe(
  v.partial(
    v.object({
      groupIds: v.pipe(
        v.array(v.string()),
        v.description('Output only. The group IDs, in priority ordering.'),
        v.metadata({ readOnly: true }),
      ),
      policyNamespace: v.pipe(
        v.string(),
        v.description('Output only. The namespace of the policy type of the group IDs.'),
        v.metadata({ readOnly: true }),
      ),
      policySchema: v.pipe(
        v.string(),
        v.description('Output only. The schema name of the policy for the group IDs.'),
        v.metadata({ readOnly: true }),
      ),
      policyTargetKey: v.pipe(
        GoogleChromePolicyVersionsV1PolicyTargetKeySchema,
        v.description(
          'Output only. The target resource for which the group priority ordering has been retrieved.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Response message for listing the group priority ordering of an app.'),
)

export type GoogleChromePolicyVersionsV1ListGroupPriorityOrderingResponse = v.InferOutput<
  typeof GoogleChromePolicyVersionsV1ListGroupPriorityOrderingResponseSchema
>

export const Proto2EnumValueDescriptorProtoSchema = v.pipe(
  v.partial(
    v.object({
      name: v.string(),
      number: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.description('Describes a value within an enum.'),
)

export type Proto2EnumValueDescriptorProto = v.InferOutput<
  typeof Proto2EnumValueDescriptorProtoSchema
>

export const Proto2EnumDescriptorProtoSchema = v.pipe(
  v.partial(v.object({ name: v.string(), value: v.array(Proto2EnumValueDescriptorProtoSchema) })),
  v.description('Describes an enum type.'),
)

export type Proto2EnumDescriptorProto = v.InferOutput<typeof Proto2EnumDescriptorProtoSchema>

export const Proto2FieldDescriptorProtoSchema = v.pipe(
  v.partial(
    v.object({
      defaultValue: v.pipe(
        v.string(),
        v.description(
          'For numeric types, contains the original text representation of the value. For booleans, "true" or "false". For strings, contains the default text contents (not escaped in any way). For bytes, contains the C escaped value. All bytes >= 128 are escaped.',
        ),
      ),
      jsonName: v.pipe(
        v.string(),
        v.description(
          "JSON name of this field. The value is set by protocol compiler. If the user has set a \"json_name\" option on this field, that option's value will be used. Otherwise, it's deduced from the field's name by converting it to camelCase.",
        ),
      ),
      label: v.picklist(['LABEL_OPTIONAL', 'LABEL_REQUIRED', 'LABEL_REPEATED']),
      name: v.string(),
      number: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      oneofIndex: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "If set, gives the index of a oneof in the containing type's oneof_decl list. This field is a member of that oneof.",
        ),
      ),
      proto3Optional: v.pipe(
        v.boolean(),
        v.description(
          'If true, this is a proto3 "optional". When a proto3 field is optional, it tracks presence regardless of field type. When proto3_optional is true, this field must be belong to a oneof to signal to old proto3 clients that presence is tracked for this field. This oneof is known as a "synthetic" oneof, and this field must be its sole member (each proto3 optional field gets its own synthetic oneof). Synthetic oneofs exist in the descriptor only, and do not generate any API. Synthetic oneofs must be ordered after all "real" oneofs. For message fields, proto3_optional doesn\'t create any semantic change, since non-repeated message fields always track presence. However it still indicates the semantic detail of whether the user wrote "optional" or not. This can be useful for round-tripping the .proto file. For consistency we give message fields a synthetic oneof also, even though it is not required to track presence. This is especially important because the parser can\'t tell if a field is a message or an enum, so it must always create a synthetic oneof. Proto2 optional fields do not set this flag, because they already indicate optional with `LABEL_OPTIONAL`.',
        ),
      ),
      type: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'If type_name is set, this need not be set. If both this and type_name are set, this must be one of TYPE_ENUM, TYPE_MESSAGE or TYPE_GROUP.',
        ),
      ),
      typeName: v.pipe(
        v.string(),
        v.description(
          "For message and enum types, this is the name of the type. If the name starts with a '.', it is fully-qualified. Otherwise, C++-like scoping rules are used to find the type (i.e. first the nested types within this message are searched, then within the parent, on up to the root namespace).",
        ),
      ),
    }),
  ),
  v.description('Describes a field within a message.'),
)

export type Proto2FieldDescriptorProto = v.InferOutput<typeof Proto2FieldDescriptorProtoSchema>

export const Proto2OneofDescriptorProtoSchema = v.pipe(
  v.partial(v.object({ name: v.string() })),
  v.description('Describes a oneof.'),
)

export type Proto2OneofDescriptorProto = v.InferOutput<typeof Proto2OneofDescriptorProtoSchema>

type Proto2DescriptorProtoType = {
  enumType?: v.InferOutput<typeof Proto2EnumDescriptorProtoSchema>[] | undefined
  field?: v.InferOutput<typeof Proto2FieldDescriptorProtoSchema>[] | undefined
  name?: string | undefined
  nestedType?: Proto2DescriptorProtoType[] | undefined
  oneofDecl?: v.InferOutput<typeof Proto2OneofDescriptorProtoSchema>[] | undefined
}

export const Proto2DescriptorProtoSchema: v.GenericSchema<Proto2DescriptorProtoType> = v.pipe(
  v.partial(
    v.object({
      enumType: v.array(Proto2EnumDescriptorProtoSchema),
      field: v.array(Proto2FieldDescriptorProtoSchema),
      name: v.string(),
      nestedType: v.array(v.lazy(() => Proto2DescriptorProtoSchema)),
      oneofDecl: v.array(Proto2OneofDescriptorProtoSchema),
    }),
  ),
  v.description('Describes a message type.'),
)

export type Proto2DescriptorProto = v.InferOutput<typeof Proto2DescriptorProtoSchema>

export const Proto2FileDescriptorProtoSchema = v.pipe(
  v.partial(
    v.object({
      enumType: v.array(Proto2EnumDescriptorProtoSchema),
      messageType: v.pipe(
        v.array(Proto2DescriptorProtoSchema),
        v.description('All top-level definitions in this file.'),
      ),
      name: v.pipe(v.string(), v.description('file name, relative to root of source tree')),
      package: v.pipe(v.string(), v.description('e.g. "foo", "foo.bar", etc.')),
      syntax: v.pipe(
        v.string(),
        v.description(
          'The syntax of the proto file. The supported values are "proto2", "proto3", and "editions". If `edition` is present, this value must be "editions".',
        ),
      ),
    }),
  ),
  v.description('Describes a complete .proto file.'),
)

export type Proto2FileDescriptorProto = v.InferOutput<typeof Proto2FileDescriptorProtoSchema>

export const GoogleChromePolicyVersionsV1PolicySchemaFieldDependenciesSchema = v.pipe(
  v.partial(
    v.object({
      sourceField: v.pipe(
        v.string(),
        v.description('The source field which this field depends on.'),
      ),
      sourceFieldValue: v.pipe(
        v.string(),
        v.description(
          'The value which the source field must have for this field to be allowed to be set.',
        ),
      ),
    }),
  ),
  v.description('The field and the value it must have for another field to be allowed to be set.'),
)

export type GoogleChromePolicyVersionsV1PolicySchemaFieldDependencies = v.InferOutput<
  typeof GoogleChromePolicyVersionsV1PolicySchemaFieldDependenciesSchema
>

export const GoogleChromePolicyVersionsV1PolicySchemaFieldKnownValueDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description('Output only. Additional description for this value.'),
        v.metadata({ readOnly: true }),
      ),
      value: v.pipe(
        v.string(),
        v.description(
          'Output only. The string represenstation of the value that can be set for the field.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Provides detailed information about a known value that is allowed for a particular field in a PolicySchema.',
  ),
)

export type GoogleChromePolicyVersionsV1PolicySchemaFieldKnownValueDescription = v.InferOutput<
  typeof GoogleChromePolicyVersionsV1PolicySchemaFieldKnownValueDescriptionSchema
>

export const GoogleChromePolicyVersionsV1PolicySchemaRequiredItemsSchema = v.pipe(
  v.partial(
    v.object({
      fieldConditions: v.pipe(
        v.array(v.string()),
        v.description(
          'The value(s) of the field that provoke required field enforcement. An empty field_conditions implies that any value assigned to this field will provoke required field enforcement.',
        ),
      ),
      requiredFields: v.pipe(
        v.array(v.string()),
        v.description('The fields that are required as a consequence of the field conditions.'),
      ),
    }),
  ),
  v.description('The fields that will become required based on the value of this field.'),
)

export type GoogleChromePolicyVersionsV1PolicySchemaRequiredItems = v.InferOutput<
  typeof GoogleChromePolicyVersionsV1PolicySchemaRequiredItemsSchema
>

type GoogleChromePolicyVersionsV1PolicySchemaFieldDescriptionType = {
  defaultValue?: { [key: string]: unknown } | undefined
  description?: string | undefined
  field?: string | undefined
  fieldConstraints?:
    | v.InferOutput<typeof GoogleChromePolicyVersionsV1FieldConstraintsSchema>
    | undefined
  fieldDependencies?:
    | v.InferOutput<typeof GoogleChromePolicyVersionsV1PolicySchemaFieldDependenciesSchema>[]
    | undefined
  fieldDescription?: string | undefined
  inputConstraint?: string | undefined
  knownValueDescriptions?:
    | v.InferOutput<
        typeof GoogleChromePolicyVersionsV1PolicySchemaFieldKnownValueDescriptionSchema
      >[]
    | undefined
  name?: string | undefined
  nestedFieldDescriptions?:
    | GoogleChromePolicyVersionsV1PolicySchemaFieldDescriptionType[]
    | undefined
  requiredItems?:
    | v.InferOutput<typeof GoogleChromePolicyVersionsV1PolicySchemaRequiredItemsSchema>[]
    | undefined
}

export const GoogleChromePolicyVersionsV1PolicySchemaFieldDescriptionSchema: v.GenericSchema<GoogleChromePolicyVersionsV1PolicySchemaFieldDescriptionType> =
  v.pipe(
    v.partial(
      v.object({
        defaultValue: v.pipe(
          v.any(),
          v.description('Output only. Client default if the policy is unset.'),
          v.metadata({ readOnly: true }),
        ),
        description: v.pipe(
          v.string(),
          v.description(
            'Deprecated. Use name and field_description instead. The description for the field.',
          ),
        ),
        field: v.pipe(
          v.string(),
          v.description('Output only. The name of the field for associated with this description.'),
          v.metadata({ readOnly: true }),
        ),
        fieldConstraints: v.pipe(
          GoogleChromePolicyVersionsV1FieldConstraintsSchema,
          v.description(
            'Output only. Information on any input constraints associated on the values for the field.',
          ),
          v.metadata({ readOnly: true }),
        ),
        fieldDependencies: v.pipe(
          v.array(GoogleChromePolicyVersionsV1PolicySchemaFieldDependenciesSchema),
          v.description(
            'Output only. Provides a list of fields and values. At least one of the fields must have the corresponding value in order for this field to be allowed to be set.',
          ),
          v.metadata({ readOnly: true }),
        ),
        fieldDescription: v.pipe(
          v.string(),
          v.description('Output only. The description of the field.'),
          v.metadata({ readOnly: true }),
        ),
        inputConstraint: v.pipe(
          v.string(),
          v.description(
            'Output only. Any input constraints associated on the values for the field.',
          ),
          v.metadata({ readOnly: true }),
        ),
        knownValueDescriptions: v.pipe(
          v.array(GoogleChromePolicyVersionsV1PolicySchemaFieldKnownValueDescriptionSchema),
          v.description(
            'Output only. If the field has a set of known values, this field will provide a description for these values.',
          ),
          v.metadata({ readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Output only. The name of the field.'),
          v.metadata({ readOnly: true }),
        ),
        nestedFieldDescriptions: v.pipe(
          v.array(v.lazy(() => GoogleChromePolicyVersionsV1PolicySchemaFieldDescriptionSchema)),
          v.description(
            'Output only. Provides the description of the fields nested in this field, if the field is a message type that defines multiple fields.',
          ),
          v.metadata({ readOnly: true }),
        ),
        requiredItems: v.pipe(
          v.array(GoogleChromePolicyVersionsV1PolicySchemaRequiredItemsSchema),
          v.description(
            'Output only. Provides a list of fields that are required to be set if this field has a certain value.',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description(
      'Provides detailed information for a particular field that is part of a PolicySchema.',
    ),
  )

export type GoogleChromePolicyVersionsV1PolicySchemaFieldDescription = v.InferOutput<
  typeof GoogleChromePolicyVersionsV1PolicySchemaFieldDescriptionSchema
>

export const GoogleChromePolicyVersionsV1PolicySchemaNoticeDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      acknowledgementRequired: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Whether the user needs to acknowledge the notice message before the value can be set.',
        ),
        v.metadata({ readOnly: true }),
      ),
      field: v.pipe(
        v.string(),
        v.description('Output only. The field name associated with the notice.'),
        v.metadata({ readOnly: true }),
      ),
      noticeMessage: v.pipe(
        v.string(),
        v.description('Output only. The notice message associate with the value of the field.'),
        v.metadata({ readOnly: true }),
      ),
      noticeValue: v.pipe(
        v.string(),
        v.description(
          'Output only. The value of the field that has a notice. When setting the field to this value, the user may be required to acknowledge the notice message in order for the value to be set.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Provides special notice messages related to a particular value in a field that is part of a PolicySchema.',
  ),
)

export type GoogleChromePolicyVersionsV1PolicySchemaNoticeDescription = v.InferOutput<
  typeof GoogleChromePolicyVersionsV1PolicySchemaNoticeDescriptionSchema
>

export const GoogleChromePolicyVersionsV1PolicySchemaSchema = v.pipe(
  v.partial(
    v.object({
      accessRestrictions: v.pipe(
        v.array(v.string()),
        v.description('Output only. Specific access restrictions related to this policy.'),
        v.metadata({ readOnly: true }),
      ),
      additionalTargetKeyNames: v.pipe(
        v.array(GoogleChromePolicyVersionsV1AdditionalTargetKeyNameSchema),
        v.description(
          'Output only. Additional key names that will be used to identify the target of the policy value. When specifying a `policyTargetKey`, each of the additional keys specified here will have to be included in the `additionalTargetKeys` map.',
        ),
        v.metadata({ readOnly: true }),
      ),
      categoryTitle: v.pipe(
        v.string(),
        v.description('Title of the category in which a setting belongs.'),
      ),
      definition: v.pipe(
        Proto2FileDescriptorProtoSchema,
        v.description('Schema definition using proto descriptor.'),
      ),
      fieldDescriptions: v.pipe(
        v.array(GoogleChromePolicyVersionsV1PolicySchemaFieldDescriptionSchema),
        v.description(
          'Output only. Detailed description of each field that is part of the schema.',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Format: name=customers/{customer}/policySchemas/{schema_namespace}'),
      ),
      notices: v.pipe(
        v.array(GoogleChromePolicyVersionsV1PolicySchemaNoticeDescriptionSchema),
        v.description(
          'Output only. Special notice messages related to setting certain values in certain fields in the schema.',
        ),
        v.metadata({ readOnly: true }),
      ),
      policyApiLifecycle: v.pipe(
        ChromeCrosDpanelAutosettingsProtoPolicyApiLifecycleSchema,
        v.description('Output only. Current lifecycle information.'),
        v.metadata({ readOnly: true }),
      ),
      policyDescription: v.pipe(
        v.string(),
        v.description('Output only. Description about the policy schema for user consumption.'),
        v.metadata({ readOnly: true }),
      ),
      schemaName: v.pipe(
        v.string(),
        v.description(
          'Output only. The fully qualified name of the policy schema. This value is used to fill the field `policy_schema` in PolicyValue when calling BatchInheritOrgUnitPolicies BatchModifyOrgUnitPolicies BatchModifyGroupPolicies or BatchDeleteGroupPolicies.',
        ),
        v.metadata({ readOnly: true }),
      ),
      supportUri: v.pipe(
        v.string(),
        v.description('Output only. URI to related support article for this schema.'),
        v.metadata({ readOnly: true }),
      ),
      validTargetResources: v.pipe(
        v.array(v.picklist(['TARGET_RESOURCE_UNSPECIFIED', 'ORG_UNIT', 'GROUP'])),
        v.description('Output only. Information about applicable target resources for the policy.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Resource representing a policy schema.'),
)

export type GoogleChromePolicyVersionsV1PolicySchema = v.InferOutput<
  typeof GoogleChromePolicyVersionsV1PolicySchemaSchema
>

export const GoogleChromePolicyVersionsV1ListPolicySchemasResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description('The page token used to get the next page of policy schemas.'),
      ),
      policySchemas: v.pipe(
        v.array(GoogleChromePolicyVersionsV1PolicySchemaSchema),
        v.description('The list of policy schemas that match the query.'),
      ),
    }),
  ),
  v.description('Response message for listing policy schemas that match a filter.'),
)

export type GoogleChromePolicyVersionsV1ListPolicySchemasResponse = v.InferOutput<
  typeof GoogleChromePolicyVersionsV1ListPolicySchemasResponseSchema
>

export const GoogleChromePolicyVersionsV1PolicyModificationFieldErrorSchema = v.pipe(
  v.partial(
    v.object({
      error: v.pipe(
        v.string(),
        v.description('Output only. The error message related to the field.'),
        v.metadata({ readOnly: true }),
      ),
      field: v.pipe(
        v.string(),
        v.description('Output only. The name of the field with the error.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Error information for a modification request of a specific field on a specific policy.',
  ),
)

export type GoogleChromePolicyVersionsV1PolicyModificationFieldError = v.InferOutput<
  typeof GoogleChromePolicyVersionsV1PolicyModificationFieldErrorSchema
>

export const GoogleChromePolicyVersionsV1PolicyModificationErrorSchema = v.pipe(
  v.partial(
    v.object({
      errors: v.pipe(
        v.array(v.string()),
        v.description('Output only. The non-field errors related to the modification.'),
        v.metadata({ readOnly: true }),
      ),
      fieldErrors: v.pipe(
        v.array(GoogleChromePolicyVersionsV1PolicyModificationFieldErrorSchema),
        v.description('Output only. The error messages related to the modification.'),
        v.metadata({ readOnly: true }),
      ),
      policySchema: v.pipe(
        v.string(),
        v.description('Output only. The specific policy schema modification that had an error.'),
        v.metadata({ readOnly: true }),
      ),
      policyTargetKey: v.pipe(
        GoogleChromePolicyVersionsV1PolicyTargetKeySchema,
        v.description('Output only. The specific policy target modification that had error.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Error information for a modification request of a specific policy on a specific target.',
  ),
)

export type GoogleChromePolicyVersionsV1PolicyModificationError = v.InferOutput<
  typeof GoogleChromePolicyVersionsV1PolicyModificationErrorSchema
>

export const GoogleChromePolicyVersionsV1PolicyModificationErrorDetailsSchema = v.pipe(
  v.partial(
    v.object({
      modificationErrors: v.pipe(
        v.array(GoogleChromePolicyVersionsV1PolicyModificationErrorSchema),
        v.description(
          'Output only. List of specific policy modifications errors that may have occurred during a modifying request.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Details of the errors encountered during a policy modification request. This message will be returned as part of the details of a google.rpc.Status returned to the user when there is an error in their request.',
  ),
)

export type GoogleChromePolicyVersionsV1PolicyModificationErrorDetails = v.InferOutput<
  typeof GoogleChromePolicyVersionsV1PolicyModificationErrorDetailsSchema
>

export const GoogleChromePolicyVersionsV1RemoveCertificateErrorDetailsSchema = v.pipe(
  v.partial(
    v.object({
      certificateReferences: v.pipe(
        v.array(GoogleChromePolicyVersionsV1CertificateReferenceSchema),
        v.description(
          'Output only. If the certificate was not removed, a list of references to the certificate that prevented it from being removed. Only unreferenced certificates can be removed.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Details of the errors encountered during a remove certificate request. This message will be returned as part of the details of a google.rpc.Status returned to the user when there is an error in their request.',
  ),
)

export type GoogleChromePolicyVersionsV1RemoveCertificateErrorDetails = v.InferOutput<
  typeof GoogleChromePolicyVersionsV1RemoveCertificateErrorDetailsSchema
>

export const GoogleChromePolicyVersionsV1RemoveCertificateRequestSchema = v.pipe(
  v.partial(
    v.object({
      networkId: v.pipe(
        v.string(),
        v.description('Required. The GUID of the certificate to remove.'),
      ),
      targetResource: v.pipe(
        v.string(),
        v.description(
          'Required. The target resource on which this certificate will be removed. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
        ),
      ),
    }),
  ),
  v.description('Request object for removing a certificate.'),
)

export type GoogleChromePolicyVersionsV1RemoveCertificateRequest = v.InferOutput<
  typeof GoogleChromePolicyVersionsV1RemoveCertificateRequestSchema
>

export const GoogleChromePolicyVersionsV1RemoveCertificateResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Response object for removing a certificate.'),
)

export type GoogleChromePolicyVersionsV1RemoveCertificateResponse = v.InferOutput<
  typeof GoogleChromePolicyVersionsV1RemoveCertificateResponseSchema
>

export const GoogleChromePolicyVersionsV1RemoveNetworkRequestSchema = v.pipe(
  v.partial(
    v.object({
      networkId: v.pipe(v.string(), v.description('Required. The GUID of the network to remove.')),
      targetResource: v.pipe(
        v.string(),
        v.description(
          'Required. The target resource on which this network will be removed. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
        ),
      ),
    }),
  ),
  v.description('Request object for removing a network'),
)

export type GoogleChromePolicyVersionsV1RemoveNetworkRequest = v.InferOutput<
  typeof GoogleChromePolicyVersionsV1RemoveNetworkRequestSchema
>

export const GoogleChromePolicyVersionsV1RemoveNetworkResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Response object for removing a network.'),
)

export type GoogleChromePolicyVersionsV1RemoveNetworkResponse = v.InferOutput<
  typeof GoogleChromePolicyVersionsV1RemoveNetworkResponseSchema
>

export const GoogleChromePolicyVersionsV1ResolveRequestSchema = v.pipe(
  v.partial(
    v.object({
      pageSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The maximum number of policies to return, defaults to 100 and has a maximum of 1000.',
        ),
      ),
      pageToken: v.pipe(
        v.string(),
        v.description('The page token used to retrieve a specific page of the request.'),
      ),
      policySchemaFilter: v.pipe(
        v.string(),
        v.description(
          'Required. The schema filter to apply to the resolve request. Specify a schema name to view a particular schema, for example: chrome.users.ShowLogoutButton Wildcards are supported, but only in the leaf portion of the schema name. Wildcards cannot be used in namespace directly. Please read https://developers.google.com/chrome/policy/guides/policy-schemas for details on schema namespaces. For example: Valid: "chrome.users.*", "chrome.users.apps.*", "chrome.printers.*" Invalid: "*", "*.users", "chrome.*", "chrome.*.apps.*"',
        ),
      ),
      policyTargetKey: v.pipe(
        GoogleChromePolicyVersionsV1PolicyTargetKeySchema,
        v.description(
          'Required. The key of the target resource on which the policies should be resolved.',
        ),
      ),
    }),
  ),
  v.description('Request message for getting the resolved policy value for a specific target.'),
)

export type GoogleChromePolicyVersionsV1ResolveRequest = v.InferOutput<
  typeof GoogleChromePolicyVersionsV1ResolveRequestSchema
>

export const GoogleChromePolicyVersionsV1ResolvedPolicySchema = v.pipe(
  v.partial(
    v.object({
      addedSourceKey: v.pipe(
        GoogleChromePolicyVersionsV1PolicyTargetKeySchema,
        v.description(
          'Output only. The added source key establishes at which level an entity was explicitly added for management. This is useful for certain type of policies that are only applied if they are explicitly added for management. For example: apps and networks. An entity can only be deleted from management in an Organizational Unit that it was explicitly added to. If this is not present it means that the policy is managed without the need to explicitly add an entity, for example: standard user or device policies.',
        ),
        v.metadata({ readOnly: true }),
      ),
      sourceKey: v.pipe(
        GoogleChromePolicyVersionsV1PolicyTargetKeySchema,
        v.description(
          'Output only. The source resource from which this policy value is obtained. May be the same as `targetKey` if the policy is directly modified on the target, otherwise it would be another resource from which the policy gets its value (if applicable). If not present, the source is the default value for the customer.',
        ),
        v.metadata({ readOnly: true }),
      ),
      targetKey: v.pipe(
        GoogleChromePolicyVersionsV1PolicyTargetKeySchema,
        v.description(
          'Output only. The target resource for which the resolved policy value applies.',
        ),
        v.metadata({ readOnly: true }),
      ),
      value: v.pipe(
        GoogleChromePolicyVersionsV1PolicyValueSchema,
        v.description('Output only. The resolved value of the policy.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('The resolved value of a policy for a given target.'),
)

export type GoogleChromePolicyVersionsV1ResolvedPolicy = v.InferOutput<
  typeof GoogleChromePolicyVersionsV1ResolvedPolicySchema
>

export const GoogleChromePolicyVersionsV1ResolveResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'The page token used to get the next set of resolved policies found by the request.',
        ),
      ),
      resolvedPolicies: v.pipe(
        v.array(GoogleChromePolicyVersionsV1ResolvedPolicySchema),
        v.description('The list of resolved policies found by the resolve request.'),
      ),
    }),
  ),
  v.description('Response message for getting the resolved policy value for a specific target.'),
)

export type GoogleChromePolicyVersionsV1ResolveResponse = v.InferOutput<
  typeof GoogleChromePolicyVersionsV1ResolveResponseSchema
>

export const GoogleChromePolicyVersionsV1UpdateGroupPriorityOrderingRequestSchema = v.pipe(
  v.partial(
    v.object({
      groupIds: v.pipe(
        v.array(v.string()),
        v.description('Required. The group IDs, in desired priority ordering.'),
      ),
      policyNamespace: v.pipe(
        v.string(),
        v.description('The namespace of the policy type for the request.'),
      ),
      policySchema: v.pipe(
        v.string(),
        v.description('The schema name of the policy for the request.'),
      ),
      policyTargetKey: v.pipe(
        GoogleChromePolicyVersionsV1PolicyTargetKeySchema,
        v.description(
          'Required. The key of the target for which we want to update the group priority ordering. The target resource must point to an app.',
        ),
      ),
    }),
  ),
  v.description('Request message for updating the group priority ordering of an app.'),
)

export type GoogleChromePolicyVersionsV1UpdateGroupPriorityOrderingRequest = v.InferOutput<
  typeof GoogleChromePolicyVersionsV1UpdateGroupPriorityOrderingRequestSchema
>

export const GoogleChromePolicyVersionsV1UploadPolicyFileRequestSchema = v.pipe(
  v.partial(
    v.object({
      policyField: v.pipe(
        v.string(),
        v.description(
          'Required. The fully qualified policy schema and field name this file is uploaded for. This information will be used to validate the content type of the file.',
        ),
      ),
    }),
  ),
  v.description('Request message for uploading a file for a policy.'),
)

export type GoogleChromePolicyVersionsV1UploadPolicyFileRequest = v.InferOutput<
  typeof GoogleChromePolicyVersionsV1UploadPolicyFileRequestSchema
>

export const GoogleChromePolicyVersionsV1UploadPolicyFileResponseSchema = v.pipe(
  v.partial(
    v.object({
      downloadUri: v.pipe(v.string(), v.description('The uri for end user to download the file.')),
    }),
  ),
  v.description('Response message for downloading an uploaded file.'),
)

export type GoogleChromePolicyVersionsV1UploadPolicyFileResponse = v.InferOutput<
  typeof GoogleChromePolicyVersionsV1UploadPolicyFileResponseSchema
>

export const GoogleProtobufEmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type GoogleProtobufEmpty = v.InferOutput<typeof GoogleProtobufEmptySchema>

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
  param: v.object({ customer: v.string() }),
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
  response: GoogleChromePolicyVersionsV1UploadPolicyFileResponseSchema,
})

export const postV1CustomerPoliciesGroupsBatchDeleteHandler = defineHandler({
  param: v.object({ customer: v.string() }),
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
  json: GoogleChromePolicyVersionsV1BatchDeleteGroupPoliciesRequestSchema,
  response: GoogleProtobufEmptySchema,
})

export const postV1CustomerPoliciesGroupsBatchModifyHandler = defineHandler({
  param: v.object({ customer: v.string() }),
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
  json: GoogleChromePolicyVersionsV1BatchModifyGroupPoliciesRequestSchema,
  response: GoogleProtobufEmptySchema,
})

export const postV1CustomerPoliciesGroupsListGroupPriorityOrderingHandler = defineHandler({
  param: v.object({ customer: v.string() }),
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
  json: GoogleChromePolicyVersionsV1ListGroupPriorityOrderingRequestSchema,
  response: GoogleChromePolicyVersionsV1ListGroupPriorityOrderingResponseSchema,
})

export const postV1CustomerPoliciesGroupsUpdateGroupPriorityOrderingHandler = defineHandler({
  param: v.object({ customer: v.string() }),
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
  json: GoogleChromePolicyVersionsV1UpdateGroupPriorityOrderingRequestSchema,
  response: GoogleProtobufEmptySchema,
})

export const postV1CustomerPoliciesNetworksDefineCertificateHandler = defineHandler({
  param: v.object({ customer: v.string() }),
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
  json: GoogleChromePolicyVersionsV1DefineCertificateRequestSchema,
  response: GoogleChromePolicyVersionsV1DefineCertificateResponseSchema,
})

export const postV1CustomerPoliciesNetworksDefineNetworkHandler = defineHandler({
  param: v.object({ customer: v.string() }),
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
  json: GoogleChromePolicyVersionsV1DefineNetworkRequestSchema,
  response: GoogleChromePolicyVersionsV1DefineNetworkResponseSchema,
})

export const postV1CustomerPoliciesNetworksRemoveCertificateHandler = defineHandler({
  param: v.object({ customer: v.string() }),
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
  json: GoogleChromePolicyVersionsV1RemoveCertificateRequestSchema,
  response: GoogleChromePolicyVersionsV1RemoveCertificateResponseSchema,
})

export const postV1CustomerPoliciesNetworksRemoveNetworkHandler = defineHandler({
  param: v.object({ customer: v.string() }),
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
  json: GoogleChromePolicyVersionsV1RemoveNetworkRequestSchema,
  response: GoogleChromePolicyVersionsV1RemoveNetworkResponseSchema,
})

export const postV1CustomerPoliciesOrgunitsBatchInheritHandler = defineHandler({
  param: v.object({ customer: v.string() }),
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
  json: GoogleChromePolicyVersionsV1BatchInheritOrgUnitPoliciesRequestSchema,
  response: GoogleProtobufEmptySchema,
})

export const postV1CustomerPoliciesOrgunitsBatchModifyHandler = defineHandler({
  param: v.object({ customer: v.string() }),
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
  json: GoogleChromePolicyVersionsV1BatchModifyOrgUnitPoliciesRequestSchema,
  response: GoogleProtobufEmptySchema,
})

export const postV1CustomerPoliciesResolveHandler = defineHandler({
  param: v.object({ customer: v.string() }),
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
  json: GoogleChromePolicyVersionsV1ResolveRequestSchema,
  response: GoogleChromePolicyVersionsV1ResolveResponseSchema,
})

export const getV1NameHandler = defineHandler({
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
  response: GoogleChromePolicyVersionsV1PolicySchemaSchema,
})

export const getV1ParentPolicySchemasHandler = defineHandler({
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
      filter: v.string(),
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
  response: GoogleChromePolicyVersionsV1ListPolicySchemasResponseSchema,
})
