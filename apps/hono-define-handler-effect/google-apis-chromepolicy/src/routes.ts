import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const GoogleTypeDateSchema = Schema.Struct({
  day: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
    }),
  ),
  month: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
    }),
  ),
  year: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
    }),
  ),
}).annotate({
  description:
    'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
})

export type GoogleTypeDate = Schema.Schema.Type<typeof GoogleTypeDateSchema>

export const ChromeCrosDpanelAutosettingsProtoPolicyApiLifecycleSchema = Schema.Struct({
  deprecatedInFavorOf: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'In the event that this policy was deprecated in favor of another policy, the fully qualified namespace(s) of the new policies as they will show in PolicyAPI.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description about current life cycle.' }),
  ),
  endSupport: Schema.optionalKey(
    GoogleTypeDateSchema.annotate({ description: 'End supporting date for current policy.' }),
  ),
  policyApiLifecycleStage: Schema.optionalKey(
    Schema.Literals([
      'API_UNSPECIFIED',
      'API_PREVIEW',
      'API_DEVELOPMENT',
      'API_CURRENT',
      'API_DEPRECATED',
    ]).annotate({ description: 'Indicate current life cycle stage of the policy API.' }),
  ),
})

export type ChromeCrosDpanelAutosettingsProtoPolicyApiLifecycle = Schema.Schema.Type<
  typeof ChromeCrosDpanelAutosettingsProtoPolicyApiLifecycleSchema
>

export const GoogleChromePolicyVersionsV1AdditionalTargetKeyNameSchema = Schema.Struct({
  key: Schema.optionalKey(Schema.String.annotate({ description: 'Key name.' })),
  keyDescription: Schema.optionalKey(Schema.String.annotate({ description: 'Key description.' })),
}).annotate({
  description: 'Additional key names that will be used to identify the target of the policy value.',
})

export type GoogleChromePolicyVersionsV1AdditionalTargetKeyName = Schema.Schema.Type<
  typeof GoogleChromePolicyVersionsV1AdditionalTargetKeyNameSchema
>

export const GoogleChromePolicyVersionsV1PolicyTargetKeySchema = Schema.Struct({
  additionalTargetKeys: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Map containing the additional target key name and value pairs used to further identify the target of the policy.',
    }),
  ),
  targetResource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The target resource on which this policy is applied. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}") * Group ("groups/{group_id}")',
    }),
  ),
}).annotate({
  description: 'The key used to identify the target on which the policy will be applied.',
})

export type GoogleChromePolicyVersionsV1PolicyTargetKey = Schema.Schema.Type<
  typeof GoogleChromePolicyVersionsV1PolicyTargetKeySchema
>

export const GoogleChromePolicyVersionsV1DeleteGroupPolicyRequestSchema = Schema.Struct({
  policySchema: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The fully qualified name of the policy schema that is being inherited.',
    }),
  ),
  policyTargetKey: Schema.optionalKey(
    GoogleChromePolicyVersionsV1PolicyTargetKeySchema.annotate({
      description:
        'Required. The key of the target for which we want to modify a policy. The target resource must point to a Group.',
    }),
  ),
}).annotate({
  description: 'Request parameters for deleting the policy value of a specific group target.',
})

export type GoogleChromePolicyVersionsV1DeleteGroupPolicyRequest = Schema.Schema.Type<
  typeof GoogleChromePolicyVersionsV1DeleteGroupPolicyRequestSchema
>

export const GoogleChromePolicyVersionsV1BatchDeleteGroupPoliciesRequestSchema = Schema.Struct({
  requests: Schema.optionalKey(
    Schema.Array(GoogleChromePolicyVersionsV1DeleteGroupPolicyRequestSchema).annotate({
      description:
        'List of policies that will be deleted as defined by the `requests`. All requests in the list must follow these restrictions: 1. All schemas in the list must have the same root namespace. 2. All `policyTargetKey.targetResource` values must point to a group resource. 3. All `policyTargetKey` values must have the same `app_id` key name in the `additionalTargetKeys`. 4. No two modification requests can reference the same `policySchema` + ` policyTargetKey` pair. ',
    }),
  ),
}).annotate({
  description: 'Request message for specifying that multiple policy values will be deleted.',
})

export type GoogleChromePolicyVersionsV1BatchDeleteGroupPoliciesRequest = Schema.Schema.Type<
  typeof GoogleChromePolicyVersionsV1BatchDeleteGroupPoliciesRequestSchema
>

export const GoogleChromePolicyVersionsV1InheritOrgUnitPolicyRequestSchema = Schema.Struct({
  policySchema: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The fully qualified name of the policy schema that is being inherited.',
    }),
  ),
  policyTargetKey: Schema.optionalKey(
    GoogleChromePolicyVersionsV1PolicyTargetKeySchema.annotate({
      description:
        'Required. The key of the target for which we want to modify a policy. The target resource must point to an Org Unit.',
    }),
  ),
}).annotate({
  description:
    'Request parameters for inheriting policy value of a specific org unit target from the policy value of its parent org unit.',
})

export type GoogleChromePolicyVersionsV1InheritOrgUnitPolicyRequest = Schema.Schema.Type<
  typeof GoogleChromePolicyVersionsV1InheritOrgUnitPolicyRequestSchema
>

export const GoogleChromePolicyVersionsV1BatchInheritOrgUnitPoliciesRequestSchema = Schema.Struct({
  requests: Schema.optionalKey(
    Schema.Array(GoogleChromePolicyVersionsV1InheritOrgUnitPolicyRequestSchema).annotate({
      description:
        'List of policies that have to inherit their values as defined by the `requests`. All requests in the list must follow these restrictions: 1. All schemas in the list must have the same root namespace. 2. All `policyTargetKey.targetResource` values must point to an org unit resource. 3. All `policyTargetKey` values must have the same key names in the ` additionalTargetKeys`. This also means if one of the targets has an empty `additionalTargetKeys` map, all of the targets must have an empty `additionalTargetKeys` map. 4. No two modification requests can reference the same `policySchema` + ` policyTargetKey` pair. ',
    }),
  ),
}).annotate({
  description:
    'Request message for specifying that multiple policy values inherit their value from their parents.',
})

export type GoogleChromePolicyVersionsV1BatchInheritOrgUnitPoliciesRequest = Schema.Schema.Type<
  typeof GoogleChromePolicyVersionsV1BatchInheritOrgUnitPoliciesRequestSchema
>

export const GoogleChromePolicyVersionsV1PolicyValueSchema = Schema.Struct({
  policySchema: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The fully qualified name of the policy schema associated with this policy.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        'The value of the policy that is compatible with the schema that it is associated with.',
    }),
  ),
}).annotate({ description: 'A particular value for a policy managed by the service.' })

export type GoogleChromePolicyVersionsV1PolicyValue = Schema.Schema.Type<
  typeof GoogleChromePolicyVersionsV1PolicyValueSchema
>

export const GoogleChromePolicyVersionsV1ModifyGroupPolicyRequestSchema = Schema.Struct({
  policyTargetKey: Schema.optionalKey(
    GoogleChromePolicyVersionsV1PolicyTargetKeySchema.annotate({
      description:
        'Required. The key of the target for which we want to modify a policy. The target resource must point to a Group.',
    }),
  ),
  policyValue: Schema.optionalKey(
    GoogleChromePolicyVersionsV1PolicyValueSchema.annotate({
      description: 'The new value for the policy.',
    }),
  ),
  updateMask: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. Policy fields to update. Only fields in this mask will be updated; other fields in `policy_value` will be ignored (even if they have values). If a field is in this list it must have a value in 'policy_value'.",
    }),
  ),
}).annotate({
  description: 'Request parameters for modifying a policy value for a specific group target.',
})

export type GoogleChromePolicyVersionsV1ModifyGroupPolicyRequest = Schema.Schema.Type<
  typeof GoogleChromePolicyVersionsV1ModifyGroupPolicyRequestSchema
>

export const GoogleChromePolicyVersionsV1BatchModifyGroupPoliciesRequestSchema = Schema.Struct({
  requests: Schema.optionalKey(
    Schema.Array(GoogleChromePolicyVersionsV1ModifyGroupPolicyRequestSchema).annotate({
      description:
        'List of policies to modify as defined by the `requests`. All requests in the list must follow these restrictions: 1. All schemas in the list must have the same root namespace. 2. All `policyTargetKey.targetResource` values must point to a group resource. 3. All `policyTargetKey` values must have the same `app_id` key name in the `additionalTargetKeys`. 4. No two modification requests can reference the same `policySchema` + ` policyTargetKey` pair. ',
    }),
  ),
}).annotate({
  description:
    'Request message for modifying multiple policy values for a specific group-based target.',
})

export type GoogleChromePolicyVersionsV1BatchModifyGroupPoliciesRequest = Schema.Schema.Type<
  typeof GoogleChromePolicyVersionsV1BatchModifyGroupPoliciesRequestSchema
>

export const GoogleChromePolicyVersionsV1ModifyOrgUnitPolicyRequestSchema = Schema.Struct({
  policyTargetKey: Schema.optionalKey(
    GoogleChromePolicyVersionsV1PolicyTargetKeySchema.annotate({
      description:
        'Required. The key of the target for which we want to modify a policy. The target resource must point to an Org Unit.',
    }),
  ),
  policyValue: Schema.optionalKey(
    GoogleChromePolicyVersionsV1PolicyValueSchema.annotate({
      description: 'The new value for the policy.',
    }),
  ),
  updateMask: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. Policy fields to update. Only fields in this mask will be updated; other fields in `policy_value` will be ignored (even if they have values). If a field is in this list it must have a value in 'policy_value'.",
    }),
  ),
}).annotate({
  description: 'Request parameters for modifying a policy value for a specific org unit target.',
})

export type GoogleChromePolicyVersionsV1ModifyOrgUnitPolicyRequest = Schema.Schema.Type<
  typeof GoogleChromePolicyVersionsV1ModifyOrgUnitPolicyRequestSchema
>

export const GoogleChromePolicyVersionsV1BatchModifyOrgUnitPoliciesRequestSchema = Schema.Struct({
  requests: Schema.optionalKey(
    Schema.Array(GoogleChromePolicyVersionsV1ModifyOrgUnitPolicyRequestSchema).annotate({
      description:
        'List of policies to modify as defined by the `requests`. All requests in the list must follow these restrictions: 1. All schemas in the list must have the same root namespace. 2. All `policyTargetKey.targetResource` values must point to an org unit resource. 3. All `policyTargetKey` values must have the same key names in the ` additionalTargetKeys`. This also means if one of the targets has an empty `additionalTargetKeys` map, all of the targets must have an empty `additionalTargetKeys` map. 4. No two modification requests can reference the same `policySchema` + ` policyTargetKey` pair. ',
    }),
  ),
}).annotate({
  description: 'Request message for modifying multiple policy values for a specific target.',
})

export type GoogleChromePolicyVersionsV1BatchModifyOrgUnitPoliciesRequest = Schema.Schema.Type<
  typeof GoogleChromePolicyVersionsV1BatchModifyOrgUnitPoliciesRequestSchema
>

export const GoogleChromePolicyVersionsV1CertificateReferenceSchema = Schema.Struct({
  network: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The name of the referencing network.',
      readOnly: true,
    }),
  ),
  orgUnitId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The obfuscated id of the org unit the referencing network is in.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Error information for removing of a specific certificate on a specific target. A reference to a certificate.',
})

export type GoogleChromePolicyVersionsV1CertificateReference = Schema.Schema.Type<
  typeof GoogleChromePolicyVersionsV1CertificateReferenceSchema
>

export const GoogleChromePolicyVersionsV1NetworkSettingSchema = Schema.Struct({
  policySchema: Schema.optionalKey(
    Schema.String.annotate({ description: 'The fully qualified name of the network setting.' }),
  ),
  value: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({ description: 'The value of the network setting.' }),
  ),
}).annotate({ description: 'A network setting contains network configurations.' })

export type GoogleChromePolicyVersionsV1NetworkSetting = Schema.Schema.Type<
  typeof GoogleChromePolicyVersionsV1NetworkSettingSchema
>

export const GoogleChromePolicyVersionsV1DefineCertificateRequestSchema = Schema.Struct({
  ceritificateName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The optional name of the certificate. If not specified, the certificate issuer will be used as the name.',
    }),
  ),
  certificate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The raw contents of the .PEM, .CRT, or .CER file.',
    }),
  ),
  settings: Schema.optionalKey(
    Schema.Array(GoogleChromePolicyVersionsV1NetworkSettingSchema).annotate({
      description:
        'Optional. Certificate settings within the chrome.networks.certificates namespace.',
    }),
  ),
  targetResource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The target resource on which this certificate is applied. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
    }),
  ),
}).annotate({ description: 'Request object for creating a certificate.' })

export type GoogleChromePolicyVersionsV1DefineCertificateRequest = Schema.Schema.Type<
  typeof GoogleChromePolicyVersionsV1DefineCertificateRequestSchema
>

export const GoogleChromePolicyVersionsV1DefineCertificateResponseSchema = Schema.Struct({
  networkId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The guid of the certificate created by the action.' }),
  ),
  settings: Schema.optionalKey(
    Schema.Array(GoogleChromePolicyVersionsV1NetworkSettingSchema).annotate({
      description: 'the affiliated settings of the certificate (NOT IMPLEMENTED)',
    }),
  ),
  targetResource: Schema.optionalKey(
    Schema.String.annotate({ description: 'the resource at which the certificate is defined.' }),
  ),
}).annotate({ description: 'Response object for creating a certificate.' })

export type GoogleChromePolicyVersionsV1DefineCertificateResponse = Schema.Schema.Type<
  typeof GoogleChromePolicyVersionsV1DefineCertificateResponseSchema
>

export const GoogleChromePolicyVersionsV1DefineNetworkRequestSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Name of the new created network.' }),
  ),
  settings: Schema.optionalKey(
    Schema.Array(GoogleChromePolicyVersionsV1NetworkSettingSchema).annotate({
      description: 'Required. Detailed network settings.',
    }),
  ),
  targetResource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The target resource on which this new network will be defined. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
    }),
  ),
}).annotate({ description: 'Request object for creating a new network.' })

export type GoogleChromePolicyVersionsV1DefineNetworkRequest = Schema.Schema.Type<
  typeof GoogleChromePolicyVersionsV1DefineNetworkRequestSchema
>

export const GoogleChromePolicyVersionsV1DefineNetworkResponseSchema = Schema.Struct({
  networkId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Network ID of the new created network.' }),
  ),
  settings: Schema.optionalKey(
    Schema.Array(GoogleChromePolicyVersionsV1NetworkSettingSchema).annotate({
      description: 'Detailed network settings of the new created network',
    }),
  ),
  targetResource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The target resource on which this new network will be defined. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
    }),
  ),
}).annotate({ description: 'Response object for creating a network.' })

export type GoogleChromePolicyVersionsV1DefineNetworkResponse = Schema.Schema.Type<
  typeof GoogleChromePolicyVersionsV1DefineNetworkResponseSchema
>

export const GoogleChromePolicyVersionsV1NumericRangeConstraintSchema = Schema.Struct({
  maximum: Schema.optionalKey(Schema.String.annotate({ description: 'Maximum value.' })),
  minimum: Schema.optionalKey(Schema.String.annotate({ description: 'Minimum value.' })),
}).annotate({
  description: 'A constraint on upper and/or lower bounds, with at least one being set.',
})

export type GoogleChromePolicyVersionsV1NumericRangeConstraint = Schema.Schema.Type<
  typeof GoogleChromePolicyVersionsV1NumericRangeConstraintSchema
>

export const GoogleChromePolicyVersionsV1FieldConstraintsSchema = Schema.Struct({
  numericRangeConstraint: Schema.optionalKey(
    GoogleChromePolicyVersionsV1NumericRangeConstraintSchema.annotate({
      description: 'The allowed range for numeric fields.',
    }),
  ),
}).annotate({ description: 'Information about any range constraints.' })

export type GoogleChromePolicyVersionsV1FieldConstraints = Schema.Schema.Type<
  typeof GoogleChromePolicyVersionsV1FieldConstraintsSchema
>

export const GoogleChromePolicyVersionsV1ListGroupPriorityOrderingRequestSchema = Schema.Struct({
  policyNamespace: Schema.optionalKey(
    Schema.String.annotate({ description: 'The namespace of the policy type for the request.' }),
  ),
  policySchema: Schema.optionalKey(
    Schema.String.annotate({ description: 'The schema name of the policy for the request.' }),
  ),
  policyTargetKey: Schema.optionalKey(
    GoogleChromePolicyVersionsV1PolicyTargetKeySchema.annotate({
      description:
        'Required. The key of the target for which we want to retrieve the group priority ordering. The target resource must point to an app.',
    }),
  ),
}).annotate({ description: 'Request message for listing the group priority ordering of an app.' })

export type GoogleChromePolicyVersionsV1ListGroupPriorityOrderingRequest = Schema.Schema.Type<
  typeof GoogleChromePolicyVersionsV1ListGroupPriorityOrderingRequestSchema
>

export const GoogleChromePolicyVersionsV1ListGroupPriorityOrderingResponseSchema = Schema.Struct({
  groupIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Output only. The group IDs, in priority ordering.',
      readOnly: true,
    }),
  ),
  policyNamespace: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The namespace of the policy type of the group IDs.',
      readOnly: true,
    }),
  ),
  policySchema: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The schema name of the policy for the group IDs.',
      readOnly: true,
    }),
  ),
  policyTargetKey: Schema.optionalKey(
    GoogleChromePolicyVersionsV1PolicyTargetKeySchema.annotate({
      description:
        'Output only. The target resource for which the group priority ordering has been retrieved.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Response message for listing the group priority ordering of an app.' })

export type GoogleChromePolicyVersionsV1ListGroupPriorityOrderingResponse = Schema.Schema.Type<
  typeof GoogleChromePolicyVersionsV1ListGroupPriorityOrderingResponseSchema
>

export const Proto2EnumValueDescriptorProtoSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  number: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ description: 'Describes a value within an enum.' })

export type Proto2EnumValueDescriptorProto = Schema.Schema.Type<
  typeof Proto2EnumValueDescriptorProtoSchema
>

export const Proto2EnumDescriptorProtoSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.Array(Proto2EnumValueDescriptorProtoSchema)),
}).annotate({ description: 'Describes an enum type.' })

export type Proto2EnumDescriptorProto = Schema.Schema.Type<typeof Proto2EnumDescriptorProtoSchema>

export const Proto2FieldDescriptorProtoSchema = Schema.Struct({
  defaultValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'For numeric types, contains the original text representation of the value. For booleans, "true" or "false". For strings, contains the default text contents (not escaped in any way). For bytes, contains the C escaped value. All bytes >= 128 are escaped.',
    }),
  ),
  jsonName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "JSON name of this field. The value is set by protocol compiler. If the user has set a \"json_name\" option on this field, that option's value will be used. Otherwise, it's deduced from the field's name by converting it to camelCase.",
    }),
  ),
  label: Schema.optionalKey(
    Schema.Literals(['LABEL_OPTIONAL', 'LABEL_REQUIRED', 'LABEL_REPEATED']),
  ),
  name: Schema.optionalKey(Schema.String),
  number: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  oneofIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "If set, gives the index of a oneof in the containing type's oneof_decl list. This field is a member of that oneof.",
    }),
  ),
  proto3Optional: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, this is a proto3 "optional". When a proto3 field is optional, it tracks presence regardless of field type. When proto3_optional is true, this field must be belong to a oneof to signal to old proto3 clients that presence is tracked for this field. This oneof is known as a "synthetic" oneof, and this field must be its sole member (each proto3 optional field gets its own synthetic oneof). Synthetic oneofs exist in the descriptor only, and do not generate any API. Synthetic oneofs must be ordered after all "real" oneofs. For message fields, proto3_optional doesn\'t create any semantic change, since non-repeated message fields always track presence. However it still indicates the semantic detail of whether the user wrote "optional" or not. This can be useful for round-tripping the .proto file. For consistency we give message fields a synthetic oneof also, even though it is not required to track presence. This is especially important because the parser can\'t tell if a field is a message or an enum, so it must always create a synthetic oneof. Proto2 optional fields do not set this flag, because they already indicate optional with `LABEL_OPTIONAL`.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'If type_name is set, this need not be set. If both this and type_name are set, this must be one of TYPE_ENUM, TYPE_MESSAGE or TYPE_GROUP.',
    }),
  ),
  typeName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "For message and enum types, this is the name of the type. If the name starts with a '.', it is fully-qualified. Otherwise, C++-like scoping rules are used to find the type (i.e. first the nested types within this message are searched, then within the parent, on up to the root namespace).",
    }),
  ),
}).annotate({ description: 'Describes a field within a message.' })

export type Proto2FieldDescriptorProto = Schema.Schema.Type<typeof Proto2FieldDescriptorProtoSchema>

export const Proto2OneofDescriptorProtoSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Describes a oneof.' })

export type Proto2OneofDescriptorProto = Schema.Schema.Type<typeof Proto2OneofDescriptorProtoSchema>

type Proto2DescriptorProtoType = {
  enumType?: readonly Schema.Schema.Type<typeof Proto2EnumDescriptorProtoSchema>[]
  field?: readonly Schema.Schema.Type<typeof Proto2FieldDescriptorProtoSchema>[]
  name?: string
  nestedType?: readonly Proto2DescriptorProtoType[]
  oneofDecl?: readonly Schema.Schema.Type<typeof Proto2OneofDescriptorProtoSchema>[]
}

export const Proto2DescriptorProtoSchema: Schema.Codec<Proto2DescriptorProtoType, unknown> =
  Schema.Struct({
    enumType: Schema.optionalKey(Schema.Array(Proto2EnumDescriptorProtoSchema)),
    field: Schema.optionalKey(Schema.Array(Proto2FieldDescriptorProtoSchema)),
    name: Schema.optionalKey(Schema.String),
    nestedType: Schema.optionalKey(Schema.Array(Schema.suspend(() => Proto2DescriptorProtoSchema))),
    oneofDecl: Schema.optionalKey(Schema.Array(Proto2OneofDescriptorProtoSchema)),
  }).annotate({ description: 'Describes a message type.' })

export type Proto2DescriptorProto = Schema.Schema.Type<typeof Proto2DescriptorProtoSchema>

export const Proto2FileDescriptorProtoSchema = Schema.Struct({
  enumType: Schema.optionalKey(Schema.Array(Proto2EnumDescriptorProtoSchema)),
  messageType: Schema.optionalKey(
    Schema.Array(Proto2DescriptorProtoSchema).annotate({
      description: 'All top-level definitions in this file.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'file name, relative to root of source tree' }),
  ),
  package: Schema.optionalKey(
    Schema.String.annotate({ description: 'e.g. "foo", "foo.bar", etc.' }),
  ),
  syntax: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The syntax of the proto file. The supported values are "proto2", "proto3", and "editions". If `edition` is present, this value must be "editions".',
    }),
  ),
}).annotate({ description: 'Describes a complete .proto file.' })

export type Proto2FileDescriptorProto = Schema.Schema.Type<typeof Proto2FileDescriptorProtoSchema>

export const GoogleChromePolicyVersionsV1PolicySchemaFieldDependenciesSchema = Schema.Struct({
  sourceField: Schema.optionalKey(
    Schema.String.annotate({ description: 'The source field which this field depends on.' }),
  ),
  sourceFieldValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The value which the source field must have for this field to be allowed to be set.',
    }),
  ),
}).annotate({
  description: 'The field and the value it must have for another field to be allowed to be set.',
})

export type GoogleChromePolicyVersionsV1PolicySchemaFieldDependencies = Schema.Schema.Type<
  typeof GoogleChromePolicyVersionsV1PolicySchemaFieldDependenciesSchema
>

export const GoogleChromePolicyVersionsV1PolicySchemaFieldKnownValueDescriptionSchema =
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Output only. Additional description for this value.',
        readOnly: true,
      }),
    ),
    value: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Output only. The string represenstation of the value that can be set for the field.',
        readOnly: true,
      }),
    ),
  }).annotate({
    description:
      'Provides detailed information about a known value that is allowed for a particular field in a PolicySchema.',
  })

export type GoogleChromePolicyVersionsV1PolicySchemaFieldKnownValueDescription = Schema.Schema.Type<
  typeof GoogleChromePolicyVersionsV1PolicySchemaFieldKnownValueDescriptionSchema
>

export const GoogleChromePolicyVersionsV1PolicySchemaRequiredItemsSchema = Schema.Struct({
  fieldConditions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The value(s) of the field that provoke required field enforcement. An empty field_conditions implies that any value assigned to this field will provoke required field enforcement.',
    }),
  ),
  requiredFields: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The fields that are required as a consequence of the field conditions.',
    }),
  ),
}).annotate({
  description: 'The fields that will become required based on the value of this field.',
})

export type GoogleChromePolicyVersionsV1PolicySchemaRequiredItems = Schema.Schema.Type<
  typeof GoogleChromePolicyVersionsV1PolicySchemaRequiredItemsSchema
>

type GoogleChromePolicyVersionsV1PolicySchemaFieldDescriptionType = {
  defaultValue?: { [key: string]: unknown }
  description?: string
  field?: string
  fieldConstraints?: Schema.Schema.Type<typeof GoogleChromePolicyVersionsV1FieldConstraintsSchema>
  fieldDependencies?: readonly Schema.Schema.Type<
    typeof GoogleChromePolicyVersionsV1PolicySchemaFieldDependenciesSchema
  >[]
  fieldDescription?: string
  inputConstraint?: string
  knownValueDescriptions?: readonly Schema.Schema.Type<
    typeof GoogleChromePolicyVersionsV1PolicySchemaFieldKnownValueDescriptionSchema
  >[]
  name?: string
  nestedFieldDescriptions?: readonly GoogleChromePolicyVersionsV1PolicySchemaFieldDescriptionType[]
  requiredItems?: readonly Schema.Schema.Type<
    typeof GoogleChromePolicyVersionsV1PolicySchemaRequiredItemsSchema
  >[]
}

export const GoogleChromePolicyVersionsV1PolicySchemaFieldDescriptionSchema: Schema.Codec<
  GoogleChromePolicyVersionsV1PolicySchemaFieldDescriptionType,
  unknown
> = Schema.Struct({
  defaultValue: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: 'Output only. Client default if the policy is unset.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Deprecated. Use name and field_description instead. The description for the field.',
    }),
  ),
  field: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The name of the field for associated with this description.',
      readOnly: true,
    }),
  ),
  fieldConstraints: Schema.optionalKey(
    GoogleChromePolicyVersionsV1FieldConstraintsSchema.annotate({
      description:
        'Output only. Information on any input constraints associated on the values for the field.',
      readOnly: true,
    }),
  ),
  fieldDependencies: Schema.optionalKey(
    Schema.Array(GoogleChromePolicyVersionsV1PolicySchemaFieldDependenciesSchema).annotate({
      description:
        'Output only. Provides a list of fields and values. At least one of the fields must have the corresponding value in order for this field to be allowed to be set.',
      readOnly: true,
    }),
  ),
  fieldDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The description of the field.',
      readOnly: true,
    }),
  ),
  inputConstraint: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Any input constraints associated on the values for the field.',
      readOnly: true,
    }),
  ),
  knownValueDescriptions: Schema.optionalKey(
    Schema.Array(GoogleChromePolicyVersionsV1PolicySchemaFieldKnownValueDescriptionSchema).annotate(
      {
        description:
          'Output only. If the field has a set of known values, this field will provide a description for these values.',
        readOnly: true,
      },
    ),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The name of the field.', readOnly: true }),
  ),
  nestedFieldDescriptions: Schema.optionalKey(
    Schema.Array(
      Schema.suspend(() => GoogleChromePolicyVersionsV1PolicySchemaFieldDescriptionSchema),
    ).annotate({
      description:
        'Output only. Provides the description of the fields nested in this field, if the field is a message type that defines multiple fields.',
      readOnly: true,
    }),
  ),
  requiredItems: Schema.optionalKey(
    Schema.Array(GoogleChromePolicyVersionsV1PolicySchemaRequiredItemsSchema).annotate({
      description:
        'Output only. Provides a list of fields that are required to be set if this field has a certain value.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Provides detailed information for a particular field that is part of a PolicySchema.',
})

export type GoogleChromePolicyVersionsV1PolicySchemaFieldDescription = Schema.Schema.Type<
  typeof GoogleChromePolicyVersionsV1PolicySchemaFieldDescriptionSchema
>

export const GoogleChromePolicyVersionsV1PolicySchemaNoticeDescriptionSchema = Schema.Struct({
  acknowledgementRequired: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Whether the user needs to acknowledge the notice message before the value can be set.',
      readOnly: true,
    }),
  ),
  field: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The field name associated with the notice.',
      readOnly: true,
    }),
  ),
  noticeMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The notice message associate with the value of the field.',
      readOnly: true,
    }),
  ),
  noticeValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The value of the field that has a notice. When setting the field to this value, the user may be required to acknowledge the notice message in order for the value to be set.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Provides special notice messages related to a particular value in a field that is part of a PolicySchema.',
})

export type GoogleChromePolicyVersionsV1PolicySchemaNoticeDescription = Schema.Schema.Type<
  typeof GoogleChromePolicyVersionsV1PolicySchemaNoticeDescriptionSchema
>

export const GoogleChromePolicyVersionsV1PolicySchemaSchema = Schema.Struct({
  accessRestrictions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Output only. Specific access restrictions related to this policy.',
      readOnly: true,
    }),
  ),
  additionalTargetKeyNames: Schema.optionalKey(
    Schema.Array(GoogleChromePolicyVersionsV1AdditionalTargetKeyNameSchema).annotate({
      description:
        'Output only. Additional key names that will be used to identify the target of the policy value. When specifying a `policyTargetKey`, each of the additional keys specified here will have to be included in the `additionalTargetKeys` map.',
      readOnly: true,
    }),
  ),
  categoryTitle: Schema.optionalKey(
    Schema.String.annotate({ description: 'Title of the category in which a setting belongs.' }),
  ),
  definition: Schema.optionalKey(
    Proto2FileDescriptorProtoSchema.annotate({
      description: 'Schema definition using proto descriptor.',
    }),
  ),
  fieldDescriptions: Schema.optionalKey(
    Schema.Array(GoogleChromePolicyVersionsV1PolicySchemaFieldDescriptionSchema).annotate({
      description: 'Output only. Detailed description of each field that is part of the schema.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Format: name=customers/{customer}/policySchemas/{schema_namespace}',
    }),
  ),
  notices: Schema.optionalKey(
    Schema.Array(GoogleChromePolicyVersionsV1PolicySchemaNoticeDescriptionSchema).annotate({
      description:
        'Output only. Special notice messages related to setting certain values in certain fields in the schema.',
      readOnly: true,
    }),
  ),
  policyApiLifecycle: Schema.optionalKey(
    ChromeCrosDpanelAutosettingsProtoPolicyApiLifecycleSchema.annotate({
      description: 'Output only. Current lifecycle information.',
      readOnly: true,
    }),
  ),
  policyDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Description about the policy schema for user consumption.',
      readOnly: true,
    }),
  ),
  schemaName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The fully qualified name of the policy schema. This value is used to fill the field `policy_schema` in PolicyValue when calling BatchInheritOrgUnitPolicies BatchModifyOrgUnitPolicies BatchModifyGroupPolicies or BatchDeleteGroupPolicies.',
      readOnly: true,
    }),
  ),
  supportUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. URI to related support article for this schema.',
      readOnly: true,
    }),
  ),
  validTargetResources: Schema.optionalKey(
    Schema.Array(Schema.Literals(['TARGET_RESOURCE_UNSPECIFIED', 'ORG_UNIT', 'GROUP'])).annotate({
      description: 'Output only. Information about applicable target resources for the policy.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Resource representing a policy schema.' })

export type GoogleChromePolicyVersionsV1PolicySchema = Schema.Schema.Type<
  typeof GoogleChromePolicyVersionsV1PolicySchemaSchema
>

export const GoogleChromePolicyVersionsV1ListPolicySchemasResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The page token used to get the next page of policy schemas.',
    }),
  ),
  policySchemas: Schema.optionalKey(
    Schema.Array(GoogleChromePolicyVersionsV1PolicySchemaSchema).annotate({
      description: 'The list of policy schemas that match the query.',
    }),
  ),
}).annotate({ description: 'Response message for listing policy schemas that match a filter.' })

export type GoogleChromePolicyVersionsV1ListPolicySchemasResponse = Schema.Schema.Type<
  typeof GoogleChromePolicyVersionsV1ListPolicySchemasResponseSchema
>

export const GoogleChromePolicyVersionsV1PolicyModificationFieldErrorSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The error message related to the field.',
      readOnly: true,
    }),
  ),
  field: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The name of the field with the error.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Error information for a modification request of a specific field on a specific policy.',
})

export type GoogleChromePolicyVersionsV1PolicyModificationFieldError = Schema.Schema.Type<
  typeof GoogleChromePolicyVersionsV1PolicyModificationFieldErrorSchema
>

export const GoogleChromePolicyVersionsV1PolicyModificationErrorSchema = Schema.Struct({
  errors: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Output only. The non-field errors related to the modification.',
      readOnly: true,
    }),
  ),
  fieldErrors: Schema.optionalKey(
    Schema.Array(GoogleChromePolicyVersionsV1PolicyModificationFieldErrorSchema).annotate({
      description: 'Output only. The error messages related to the modification.',
      readOnly: true,
    }),
  ),
  policySchema: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The specific policy schema modification that had an error.',
      readOnly: true,
    }),
  ),
  policyTargetKey: Schema.optionalKey(
    GoogleChromePolicyVersionsV1PolicyTargetKeySchema.annotate({
      description: 'Output only. The specific policy target modification that had error.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Error information for a modification request of a specific policy on a specific target.',
})

export type GoogleChromePolicyVersionsV1PolicyModificationError = Schema.Schema.Type<
  typeof GoogleChromePolicyVersionsV1PolicyModificationErrorSchema
>

export const GoogleChromePolicyVersionsV1PolicyModificationErrorDetailsSchema = Schema.Struct({
  modificationErrors: Schema.optionalKey(
    Schema.Array(GoogleChromePolicyVersionsV1PolicyModificationErrorSchema).annotate({
      description:
        'Output only. List of specific policy modifications errors that may have occurred during a modifying request.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Details of the errors encountered during a policy modification request. This message will be returned as part of the details of a google.rpc.Status returned to the user when there is an error in their request.',
})

export type GoogleChromePolicyVersionsV1PolicyModificationErrorDetails = Schema.Schema.Type<
  typeof GoogleChromePolicyVersionsV1PolicyModificationErrorDetailsSchema
>

export const GoogleChromePolicyVersionsV1RemoveCertificateErrorDetailsSchema = Schema.Struct({
  certificateReferences: Schema.optionalKey(
    Schema.Array(GoogleChromePolicyVersionsV1CertificateReferenceSchema).annotate({
      description:
        'Output only. If the certificate was not removed, a list of references to the certificate that prevented it from being removed. Only unreferenced certificates can be removed.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Details of the errors encountered during a remove certificate request. This message will be returned as part of the details of a google.rpc.Status returned to the user when there is an error in their request.',
})

export type GoogleChromePolicyVersionsV1RemoveCertificateErrorDetails = Schema.Schema.Type<
  typeof GoogleChromePolicyVersionsV1RemoveCertificateErrorDetailsSchema
>

export const GoogleChromePolicyVersionsV1RemoveCertificateRequestSchema = Schema.Struct({
  networkId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The GUID of the certificate to remove.' }),
  ),
  targetResource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The target resource on which this certificate will be removed. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
    }),
  ),
}).annotate({ description: 'Request object for removing a certificate.' })

export type GoogleChromePolicyVersionsV1RemoveCertificateRequest = Schema.Schema.Type<
  typeof GoogleChromePolicyVersionsV1RemoveCertificateRequestSchema
>

export const GoogleChromePolicyVersionsV1RemoveCertificateResponseSchema = Schema.Struct(
  {},
).annotate({ description: 'Response object for removing a certificate.' })

export type GoogleChromePolicyVersionsV1RemoveCertificateResponse = Schema.Schema.Type<
  typeof GoogleChromePolicyVersionsV1RemoveCertificateResponseSchema
>

export const GoogleChromePolicyVersionsV1RemoveNetworkRequestSchema = Schema.Struct({
  networkId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The GUID of the network to remove.' }),
  ),
  targetResource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The target resource on which this network will be removed. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
    }),
  ),
}).annotate({ description: 'Request object for removing a network' })

export type GoogleChromePolicyVersionsV1RemoveNetworkRequest = Schema.Schema.Type<
  typeof GoogleChromePolicyVersionsV1RemoveNetworkRequestSchema
>

export const GoogleChromePolicyVersionsV1RemoveNetworkResponseSchema = Schema.Struct({}).annotate({
  description: 'Response object for removing a network.',
})

export type GoogleChromePolicyVersionsV1RemoveNetworkResponse = Schema.Schema.Type<
  typeof GoogleChromePolicyVersionsV1RemoveNetworkResponseSchema
>

export const GoogleChromePolicyVersionsV1ResolveRequestSchema = Schema.Struct({
  pageSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum number of policies to return, defaults to 100 and has a maximum of 1000.',
    }),
  ),
  pageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The page token used to retrieve a specific page of the request.',
    }),
  ),
  policySchemaFilter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The schema filter to apply to the resolve request. Specify a schema name to view a particular schema, for example: chrome.users.ShowLogoutButton Wildcards are supported, but only in the leaf portion of the schema name. Wildcards cannot be used in namespace directly. Please read https://developers.google.com/chrome/policy/guides/policy-schemas for details on schema namespaces. For example: Valid: "chrome.users.*", "chrome.users.apps.*", "chrome.printers.*" Invalid: "*", "*.users", "chrome.*", "chrome.*.apps.*"',
    }),
  ),
  policyTargetKey: Schema.optionalKey(
    GoogleChromePolicyVersionsV1PolicyTargetKeySchema.annotate({
      description:
        'Required. The key of the target resource on which the policies should be resolved.',
    }),
  ),
}).annotate({
  description: 'Request message for getting the resolved policy value for a specific target.',
})

export type GoogleChromePolicyVersionsV1ResolveRequest = Schema.Schema.Type<
  typeof GoogleChromePolicyVersionsV1ResolveRequestSchema
>

export const GoogleChromePolicyVersionsV1ResolvedPolicySchema = Schema.Struct({
  addedSourceKey: Schema.optionalKey(
    GoogleChromePolicyVersionsV1PolicyTargetKeySchema.annotate({
      description:
        'Output only. The added source key establishes at which level an entity was explicitly added for management. This is useful for certain type of policies that are only applied if they are explicitly added for management. For example: apps and networks. An entity can only be deleted from management in an Organizational Unit that it was explicitly added to. If this is not present it means that the policy is managed without the need to explicitly add an entity, for example: standard user or device policies.',
      readOnly: true,
    }),
  ),
  sourceKey: Schema.optionalKey(
    GoogleChromePolicyVersionsV1PolicyTargetKeySchema.annotate({
      description:
        'Output only. The source resource from which this policy value is obtained. May be the same as `targetKey` if the policy is directly modified on the target, otherwise it would be another resource from which the policy gets its value (if applicable). If not present, the source is the default value for the customer.',
      readOnly: true,
    }),
  ),
  targetKey: Schema.optionalKey(
    GoogleChromePolicyVersionsV1PolicyTargetKeySchema.annotate({
      description: 'Output only. The target resource for which the resolved policy value applies.',
      readOnly: true,
    }),
  ),
  value: Schema.optionalKey(
    GoogleChromePolicyVersionsV1PolicyValueSchema.annotate({
      description: 'Output only. The resolved value of the policy.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'The resolved value of a policy for a given target.' })

export type GoogleChromePolicyVersionsV1ResolvedPolicy = Schema.Schema.Type<
  typeof GoogleChromePolicyVersionsV1ResolvedPolicySchema
>

export const GoogleChromePolicyVersionsV1ResolveResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The page token used to get the next set of resolved policies found by the request.',
    }),
  ),
  resolvedPolicies: Schema.optionalKey(
    Schema.Array(GoogleChromePolicyVersionsV1ResolvedPolicySchema).annotate({
      description: 'The list of resolved policies found by the resolve request.',
    }),
  ),
}).annotate({
  description: 'Response message for getting the resolved policy value for a specific target.',
})

export type GoogleChromePolicyVersionsV1ResolveResponse = Schema.Schema.Type<
  typeof GoogleChromePolicyVersionsV1ResolveResponseSchema
>

export const GoogleChromePolicyVersionsV1UpdateGroupPriorityOrderingRequestSchema = Schema.Struct({
  groupIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Required. The group IDs, in desired priority ordering.',
    }),
  ),
  policyNamespace: Schema.optionalKey(
    Schema.String.annotate({ description: 'The namespace of the policy type for the request.' }),
  ),
  policySchema: Schema.optionalKey(
    Schema.String.annotate({ description: 'The schema name of the policy for the request.' }),
  ),
  policyTargetKey: Schema.optionalKey(
    GoogleChromePolicyVersionsV1PolicyTargetKeySchema.annotate({
      description:
        'Required. The key of the target for which we want to update the group priority ordering. The target resource must point to an app.',
    }),
  ),
}).annotate({ description: 'Request message for updating the group priority ordering of an app.' })

export type GoogleChromePolicyVersionsV1UpdateGroupPriorityOrderingRequest = Schema.Schema.Type<
  typeof GoogleChromePolicyVersionsV1UpdateGroupPriorityOrderingRequestSchema
>

export const GoogleChromePolicyVersionsV1UploadPolicyFileRequestSchema = Schema.Struct({
  policyField: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The fully qualified policy schema and field name this file is uploaded for. This information will be used to validate the content type of the file.',
    }),
  ),
}).annotate({ description: 'Request message for uploading a file for a policy.' })

export type GoogleChromePolicyVersionsV1UploadPolicyFileRequest = Schema.Schema.Type<
  typeof GoogleChromePolicyVersionsV1UploadPolicyFileRequestSchema
>

export const GoogleChromePolicyVersionsV1UploadPolicyFileResponseSchema = Schema.Struct({
  downloadUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'The uri for end user to download the file.' }),
  ),
}).annotate({ description: 'Response message for downloading an uploaded file.' })

export type GoogleChromePolicyVersionsV1UploadPolicyFileResponse = Schema.Schema.Type<
  typeof GoogleChromePolicyVersionsV1UploadPolicyFileResponseSchema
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
  param: Schema.toStandardSchemaV1(Schema.Struct({ customer: Schema.String })),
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
  response: Schema.toStandardSchemaV1(GoogleChromePolicyVersionsV1UploadPolicyFileResponseSchema),
})

export const postV1CustomerPoliciesGroupsBatchDeleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customer: Schema.String })),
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
  json: Schema.toStandardSchemaV1(
    GoogleChromePolicyVersionsV1BatchDeleteGroupPoliciesRequestSchema,
  ),
  response: Schema.toStandardSchemaV1(GoogleProtobufEmptySchema),
})

export const postV1CustomerPoliciesGroupsBatchModifyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customer: Schema.String })),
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
  json: Schema.toStandardSchemaV1(
    GoogleChromePolicyVersionsV1BatchModifyGroupPoliciesRequestSchema,
  ),
  response: Schema.toStandardSchemaV1(GoogleProtobufEmptySchema),
})

export const postV1CustomerPoliciesGroupsListGroupPriorityOrderingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customer: Schema.String })),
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
  json: Schema.toStandardSchemaV1(
    GoogleChromePolicyVersionsV1ListGroupPriorityOrderingRequestSchema,
  ),
  response: Schema.toStandardSchemaV1(
    GoogleChromePolicyVersionsV1ListGroupPriorityOrderingResponseSchema,
  ),
})

export const postV1CustomerPoliciesGroupsUpdateGroupPriorityOrderingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customer: Schema.String })),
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
  json: Schema.toStandardSchemaV1(
    GoogleChromePolicyVersionsV1UpdateGroupPriorityOrderingRequestSchema,
  ),
  response: Schema.toStandardSchemaV1(GoogleProtobufEmptySchema),
})

export const postV1CustomerPoliciesNetworksDefineCertificateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customer: Schema.String })),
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
  json: Schema.toStandardSchemaV1(GoogleChromePolicyVersionsV1DefineCertificateRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleChromePolicyVersionsV1DefineCertificateResponseSchema),
})

export const postV1CustomerPoliciesNetworksDefineNetworkHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customer: Schema.String })),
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
  json: Schema.toStandardSchemaV1(GoogleChromePolicyVersionsV1DefineNetworkRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleChromePolicyVersionsV1DefineNetworkResponseSchema),
})

export const postV1CustomerPoliciesNetworksRemoveCertificateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customer: Schema.String })),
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
  json: Schema.toStandardSchemaV1(GoogleChromePolicyVersionsV1RemoveCertificateRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleChromePolicyVersionsV1RemoveCertificateResponseSchema),
})

export const postV1CustomerPoliciesNetworksRemoveNetworkHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customer: Schema.String })),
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
  json: Schema.toStandardSchemaV1(GoogleChromePolicyVersionsV1RemoveNetworkRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleChromePolicyVersionsV1RemoveNetworkResponseSchema),
})

export const postV1CustomerPoliciesOrgunitsBatchInheritHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customer: Schema.String })),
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
  json: Schema.toStandardSchemaV1(
    GoogleChromePolicyVersionsV1BatchInheritOrgUnitPoliciesRequestSchema,
  ),
  response: Schema.toStandardSchemaV1(GoogleProtobufEmptySchema),
})

export const postV1CustomerPoliciesOrgunitsBatchModifyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customer: Schema.String })),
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
  json: Schema.toStandardSchemaV1(
    GoogleChromePolicyVersionsV1BatchModifyOrgUnitPoliciesRequestSchema,
  ),
  response: Schema.toStandardSchemaV1(GoogleProtobufEmptySchema),
})

export const postV1CustomerPoliciesResolveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customer: Schema.String })),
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
  json: Schema.toStandardSchemaV1(GoogleChromePolicyVersionsV1ResolveRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleChromePolicyVersionsV1ResolveResponseSchema),
})

export const getV1NameHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(GoogleChromePolicyVersionsV1PolicySchemaSchema),
})

export const getV1ParentPolicySchemasHandler = defineHandler({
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
      filter: Schema.optionalKey(Schema.String),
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
  response: Schema.toStandardSchemaV1(GoogleChromePolicyVersionsV1ListPolicySchemasResponseSchema),
})
