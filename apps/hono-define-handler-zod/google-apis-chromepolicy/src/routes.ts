import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const GoogleTypeDateSchema = z
  .object({
    day: z
      .int32()
      .meta({
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      })
      .exactOptional(),
    month: z
      .int32()
      .meta({
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      })
      .exactOptional(),
    year: z
      .int32()
      .meta({
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  })

export type GoogleTypeDate = z.infer<typeof GoogleTypeDateSchema>

export const ChromeCrosDpanelAutosettingsProtoPolicyApiLifecycleSchema = z.object({
  deprecatedInFavorOf: z
    .array(z.string())
    .meta({
      description:
        'In the event that this policy was deprecated in favor of another policy, the fully qualified namespace(s) of the new policies as they will show in PolicyAPI.',
    })
    .exactOptional(),
  description: z
    .string()
    .meta({ description: 'Description about current life cycle.' })
    .exactOptional(),
  endSupport: GoogleTypeDateSchema.meta({
    description: 'End supporting date for current policy.',
  }).exactOptional(),
  policyApiLifecycleStage: z
    .enum(['API_UNSPECIFIED', 'API_PREVIEW', 'API_DEVELOPMENT', 'API_CURRENT', 'API_DEPRECATED'])
    .meta({ description: 'Indicate current life cycle stage of the policy API.' })
    .exactOptional(),
})

export type ChromeCrosDpanelAutosettingsProtoPolicyApiLifecycle = z.infer<
  typeof ChromeCrosDpanelAutosettingsProtoPolicyApiLifecycleSchema
>

export const GoogleChromePolicyVersionsV1AdditionalTargetKeyNameSchema = z
  .object({
    key: z.string().meta({ description: 'Key name.' }).exactOptional(),
    keyDescription: z.string().meta({ description: 'Key description.' }).exactOptional(),
  })
  .meta({
    description:
      'Additional key names that will be used to identify the target of the policy value.',
  })

export type GoogleChromePolicyVersionsV1AdditionalTargetKeyName = z.infer<
  typeof GoogleChromePolicyVersionsV1AdditionalTargetKeyNameSchema
>

export const GoogleChromePolicyVersionsV1PolicyTargetKeySchema = z
  .object({
    additionalTargetKeys: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Map containing the additional target key name and value pairs used to further identify the target of the policy.',
      })
      .exactOptional(),
    targetResource: z
      .string()
      .meta({
        description:
          'The target resource on which this policy is applied. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}") * Group ("groups/{group_id}")',
      })
      .exactOptional(),
  })
  .meta({ description: 'The key used to identify the target on which the policy will be applied.' })

export type GoogleChromePolicyVersionsV1PolicyTargetKey = z.infer<
  typeof GoogleChromePolicyVersionsV1PolicyTargetKeySchema
>

export const GoogleChromePolicyVersionsV1DeleteGroupPolicyRequestSchema = z
  .object({
    policySchema: z
      .string()
      .meta({
        description: 'The fully qualified name of the policy schema that is being inherited.',
      })
      .exactOptional(),
    policyTargetKey: GoogleChromePolicyVersionsV1PolicyTargetKeySchema.meta({
      description:
        'Required. The key of the target for which we want to modify a policy. The target resource must point to a Group.',
    }).exactOptional(),
  })
  .meta({
    description: 'Request parameters for deleting the policy value of a specific group target.',
  })

export type GoogleChromePolicyVersionsV1DeleteGroupPolicyRequest = z.infer<
  typeof GoogleChromePolicyVersionsV1DeleteGroupPolicyRequestSchema
>

export const GoogleChromePolicyVersionsV1BatchDeleteGroupPoliciesRequestSchema = z
  .object({
    requests: z
      .array(GoogleChromePolicyVersionsV1DeleteGroupPolicyRequestSchema)
      .meta({
        description:
          'List of policies that will be deleted as defined by the `requests`. All requests in the list must follow these restrictions: 1. All schemas in the list must have the same root namespace. 2. All `policyTargetKey.targetResource` values must point to a group resource. 3. All `policyTargetKey` values must have the same `app_id` key name in the `additionalTargetKeys`. 4. No two modification requests can reference the same `policySchema` + ` policyTargetKey` pair. ',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Request message for specifying that multiple policy values will be deleted.',
  })

export type GoogleChromePolicyVersionsV1BatchDeleteGroupPoliciesRequest = z.infer<
  typeof GoogleChromePolicyVersionsV1BatchDeleteGroupPoliciesRequestSchema
>

export const GoogleChromePolicyVersionsV1InheritOrgUnitPolicyRequestSchema = z
  .object({
    policySchema: z
      .string()
      .meta({
        description: 'The fully qualified name of the policy schema that is being inherited.',
      })
      .exactOptional(),
    policyTargetKey: GoogleChromePolicyVersionsV1PolicyTargetKeySchema.meta({
      description:
        'Required. The key of the target for which we want to modify a policy. The target resource must point to an Org Unit.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Request parameters for inheriting policy value of a specific org unit target from the policy value of its parent org unit.',
  })

export type GoogleChromePolicyVersionsV1InheritOrgUnitPolicyRequest = z.infer<
  typeof GoogleChromePolicyVersionsV1InheritOrgUnitPolicyRequestSchema
>

export const GoogleChromePolicyVersionsV1BatchInheritOrgUnitPoliciesRequestSchema = z
  .object({
    requests: z
      .array(GoogleChromePolicyVersionsV1InheritOrgUnitPolicyRequestSchema)
      .meta({
        description:
          'List of policies that have to inherit their values as defined by the `requests`. All requests in the list must follow these restrictions: 1. All schemas in the list must have the same root namespace. 2. All `policyTargetKey.targetResource` values must point to an org unit resource. 3. All `policyTargetKey` values must have the same key names in the ` additionalTargetKeys`. This also means if one of the targets has an empty `additionalTargetKeys` map, all of the targets must have an empty `additionalTargetKeys` map. 4. No two modification requests can reference the same `policySchema` + ` policyTargetKey` pair. ',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Request message for specifying that multiple policy values inherit their value from their parents.',
  })

export type GoogleChromePolicyVersionsV1BatchInheritOrgUnitPoliciesRequest = z.infer<
  typeof GoogleChromePolicyVersionsV1BatchInheritOrgUnitPoliciesRequestSchema
>

export const GoogleChromePolicyVersionsV1PolicyValueSchema = z
  .object({
    policySchema: z
      .string()
      .meta({
        description: 'The fully qualified name of the policy schema associated with this policy.',
      })
      .exactOptional(),
    value: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'The value of the policy that is compatible with the schema that it is associated with.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A particular value for a policy managed by the service.' })

export type GoogleChromePolicyVersionsV1PolicyValue = z.infer<
  typeof GoogleChromePolicyVersionsV1PolicyValueSchema
>

export const GoogleChromePolicyVersionsV1ModifyGroupPolicyRequestSchema = z
  .object({
    policyTargetKey: GoogleChromePolicyVersionsV1PolicyTargetKeySchema.meta({
      description:
        'Required. The key of the target for which we want to modify a policy. The target resource must point to a Group.',
    }).exactOptional(),
    policyValue: GoogleChromePolicyVersionsV1PolicyValueSchema.meta({
      description: 'The new value for the policy.',
    }).exactOptional(),
    updateMask: z
      .string()
      .meta({
        description:
          "Required. Policy fields to update. Only fields in this mask will be updated; other fields in `policy_value` will be ignored (even if they have values). If a field is in this list it must have a value in 'policy_value'.",
      })
      .exactOptional(),
  })
  .meta({
    description: 'Request parameters for modifying a policy value for a specific group target.',
  })

export type GoogleChromePolicyVersionsV1ModifyGroupPolicyRequest = z.infer<
  typeof GoogleChromePolicyVersionsV1ModifyGroupPolicyRequestSchema
>

export const GoogleChromePolicyVersionsV1BatchModifyGroupPoliciesRequestSchema = z
  .object({
    requests: z
      .array(GoogleChromePolicyVersionsV1ModifyGroupPolicyRequestSchema)
      .meta({
        description:
          'List of policies to modify as defined by the `requests`. All requests in the list must follow these restrictions: 1. All schemas in the list must have the same root namespace. 2. All `policyTargetKey.targetResource` values must point to a group resource. 3. All `policyTargetKey` values must have the same `app_id` key name in the `additionalTargetKeys`. 4. No two modification requests can reference the same `policySchema` + ` policyTargetKey` pair. ',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Request message for modifying multiple policy values for a specific group-based target.',
  })

export type GoogleChromePolicyVersionsV1BatchModifyGroupPoliciesRequest = z.infer<
  typeof GoogleChromePolicyVersionsV1BatchModifyGroupPoliciesRequestSchema
>

export const GoogleChromePolicyVersionsV1ModifyOrgUnitPolicyRequestSchema = z
  .object({
    policyTargetKey: GoogleChromePolicyVersionsV1PolicyTargetKeySchema.meta({
      description:
        'Required. The key of the target for which we want to modify a policy. The target resource must point to an Org Unit.',
    }).exactOptional(),
    policyValue: GoogleChromePolicyVersionsV1PolicyValueSchema.meta({
      description: 'The new value for the policy.',
    }).exactOptional(),
    updateMask: z
      .string()
      .meta({
        description:
          "Required. Policy fields to update. Only fields in this mask will be updated; other fields in `policy_value` will be ignored (even if they have values). If a field is in this list it must have a value in 'policy_value'.",
      })
      .exactOptional(),
  })
  .meta({
    description: 'Request parameters for modifying a policy value for a specific org unit target.',
  })

export type GoogleChromePolicyVersionsV1ModifyOrgUnitPolicyRequest = z.infer<
  typeof GoogleChromePolicyVersionsV1ModifyOrgUnitPolicyRequestSchema
>

export const GoogleChromePolicyVersionsV1BatchModifyOrgUnitPoliciesRequestSchema = z
  .object({
    requests: z
      .array(GoogleChromePolicyVersionsV1ModifyOrgUnitPolicyRequestSchema)
      .meta({
        description:
          'List of policies to modify as defined by the `requests`. All requests in the list must follow these restrictions: 1. All schemas in the list must have the same root namespace. 2. All `policyTargetKey.targetResource` values must point to an org unit resource. 3. All `policyTargetKey` values must have the same key names in the ` additionalTargetKeys`. This also means if one of the targets has an empty `additionalTargetKeys` map, all of the targets must have an empty `additionalTargetKeys` map. 4. No two modification requests can reference the same `policySchema` + ` policyTargetKey` pair. ',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Request message for modifying multiple policy values for a specific target.',
  })

export type GoogleChromePolicyVersionsV1BatchModifyOrgUnitPoliciesRequest = z.infer<
  typeof GoogleChromePolicyVersionsV1BatchModifyOrgUnitPoliciesRequestSchema
>

export const GoogleChromePolicyVersionsV1CertificateReferenceSchema = z
  .object({
    network: z
      .string()
      .meta({ description: 'Output only. The name of the referencing network.', readOnly: true })
      .exactOptional(),
    orgUnitId: z
      .string()
      .meta({
        description:
          'Output only. The obfuscated id of the org unit the referencing network is in.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Error information for removing of a specific certificate on a specific target. A reference to a certificate.',
  })

export type GoogleChromePolicyVersionsV1CertificateReference = z.infer<
  typeof GoogleChromePolicyVersionsV1CertificateReferenceSchema
>

export const GoogleChromePolicyVersionsV1NetworkSettingSchema = z
  .object({
    policySchema: z
      .string()
      .meta({ description: 'The fully qualified name of the network setting.' })
      .exactOptional(),
    value: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({ description: 'The value of the network setting.' })
      .exactOptional(),
  })
  .meta({ description: 'A network setting contains network configurations.' })

export type GoogleChromePolicyVersionsV1NetworkSetting = z.infer<
  typeof GoogleChromePolicyVersionsV1NetworkSettingSchema
>

export const GoogleChromePolicyVersionsV1DefineCertificateRequestSchema = z
  .object({
    ceritificateName: z
      .string()
      .meta({
        description:
          'Optional. The optional name of the certificate. If not specified, the certificate issuer will be used as the name.',
      })
      .exactOptional(),
    certificate: z
      .string()
      .meta({ description: 'Required. The raw contents of the .PEM, .CRT, or .CER file.' })
      .exactOptional(),
    settings: z
      .array(GoogleChromePolicyVersionsV1NetworkSettingSchema)
      .meta({
        description:
          'Optional. Certificate settings within the chrome.networks.certificates namespace.',
      })
      .exactOptional(),
    targetResource: z
      .string()
      .meta({
        description:
          'Required. The target resource on which this certificate is applied. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request object for creating a certificate.' })

export type GoogleChromePolicyVersionsV1DefineCertificateRequest = z.infer<
  typeof GoogleChromePolicyVersionsV1DefineCertificateRequestSchema
>

export const GoogleChromePolicyVersionsV1DefineCertificateResponseSchema = z
  .object({
    networkId: z
      .string()
      .meta({ description: 'The guid of the certificate created by the action.' })
      .exactOptional(),
    settings: z
      .array(GoogleChromePolicyVersionsV1NetworkSettingSchema)
      .meta({ description: 'the affiliated settings of the certificate (NOT IMPLEMENTED)' })
      .exactOptional(),
    targetResource: z
      .string()
      .meta({ description: 'the resource at which the certificate is defined.' })
      .exactOptional(),
  })
  .meta({ description: 'Response object for creating a certificate.' })

export type GoogleChromePolicyVersionsV1DefineCertificateResponse = z.infer<
  typeof GoogleChromePolicyVersionsV1DefineCertificateResponseSchema
>

export const GoogleChromePolicyVersionsV1DefineNetworkRequestSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Required. Name of the new created network.' })
      .exactOptional(),
    settings: z
      .array(GoogleChromePolicyVersionsV1NetworkSettingSchema)
      .meta({ description: 'Required. Detailed network settings.' })
      .exactOptional(),
    targetResource: z
      .string()
      .meta({
        description:
          'Required. The target resource on which this new network will be defined. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request object for creating a new network.' })

export type GoogleChromePolicyVersionsV1DefineNetworkRequest = z.infer<
  typeof GoogleChromePolicyVersionsV1DefineNetworkRequestSchema
>

export const GoogleChromePolicyVersionsV1DefineNetworkResponseSchema = z
  .object({
    networkId: z
      .string()
      .meta({ description: 'Network ID of the new created network.' })
      .exactOptional(),
    settings: z
      .array(GoogleChromePolicyVersionsV1NetworkSettingSchema)
      .meta({ description: 'Detailed network settings of the new created network' })
      .exactOptional(),
    targetResource: z
      .string()
      .meta({
        description:
          'The target resource on which this new network will be defined. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response object for creating a network.' })

export type GoogleChromePolicyVersionsV1DefineNetworkResponse = z.infer<
  typeof GoogleChromePolicyVersionsV1DefineNetworkResponseSchema
>

export const GoogleChromePolicyVersionsV1NumericRangeConstraintSchema = z
  .object({
    maximum: z.string().meta({ description: 'Maximum value.' }).exactOptional(),
    minimum: z.string().meta({ description: 'Minimum value.' }).exactOptional(),
  })
  .meta({ description: 'A constraint on upper and/or lower bounds, with at least one being set.' })

export type GoogleChromePolicyVersionsV1NumericRangeConstraint = z.infer<
  typeof GoogleChromePolicyVersionsV1NumericRangeConstraintSchema
>

export const GoogleChromePolicyVersionsV1FieldConstraintsSchema = z
  .object({
    numericRangeConstraint: GoogleChromePolicyVersionsV1NumericRangeConstraintSchema.meta({
      description: 'The allowed range for numeric fields.',
    }).exactOptional(),
  })
  .meta({ description: 'Information about any range constraints.' })

export type GoogleChromePolicyVersionsV1FieldConstraints = z.infer<
  typeof GoogleChromePolicyVersionsV1FieldConstraintsSchema
>

export const GoogleChromePolicyVersionsV1ListGroupPriorityOrderingRequestSchema = z
  .object({
    policyNamespace: z
      .string()
      .meta({ description: 'The namespace of the policy type for the request.' })
      .exactOptional(),
    policySchema: z
      .string()
      .meta({ description: 'The schema name of the policy for the request.' })
      .exactOptional(),
    policyTargetKey: GoogleChromePolicyVersionsV1PolicyTargetKeySchema.meta({
      description:
        'Required. The key of the target for which we want to retrieve the group priority ordering. The target resource must point to an app.',
    }).exactOptional(),
  })
  .meta({ description: 'Request message for listing the group priority ordering of an app.' })

export type GoogleChromePolicyVersionsV1ListGroupPriorityOrderingRequest = z.infer<
  typeof GoogleChromePolicyVersionsV1ListGroupPriorityOrderingRequestSchema
>

export const GoogleChromePolicyVersionsV1ListGroupPriorityOrderingResponseSchema = z
  .object({
    groupIds: z
      .array(z.string())
      .meta({ description: 'Output only. The group IDs, in priority ordering.', readOnly: true })
      .exactOptional(),
    policyNamespace: z
      .string()
      .meta({
        description: 'Output only. The namespace of the policy type of the group IDs.',
        readOnly: true,
      })
      .exactOptional(),
    policySchema: z
      .string()
      .meta({
        description: 'Output only. The schema name of the policy for the group IDs.',
        readOnly: true,
      })
      .exactOptional(),
    policyTargetKey: GoogleChromePolicyVersionsV1PolicyTargetKeySchema.meta({
      description:
        'Output only. The target resource for which the group priority ordering has been retrieved.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'Response message for listing the group priority ordering of an app.' })

export type GoogleChromePolicyVersionsV1ListGroupPriorityOrderingResponse = z.infer<
  typeof GoogleChromePolicyVersionsV1ListGroupPriorityOrderingResponseSchema
>

export const Proto2EnumValueDescriptorProtoSchema = z
  .object({ name: z.string().exactOptional(), number: z.int32().exactOptional() })
  .meta({ description: 'Describes a value within an enum.' })

export type Proto2EnumValueDescriptorProto = z.infer<typeof Proto2EnumValueDescriptorProtoSchema>

export const Proto2EnumDescriptorProtoSchema = z
  .object({
    name: z.string().exactOptional(),
    value: z.array(Proto2EnumValueDescriptorProtoSchema).exactOptional(),
  })
  .meta({ description: 'Describes an enum type.' })

export type Proto2EnumDescriptorProto = z.infer<typeof Proto2EnumDescriptorProtoSchema>

export const Proto2FieldDescriptorProtoSchema = z
  .object({
    defaultValue: z
      .string()
      .meta({
        description:
          'For numeric types, contains the original text representation of the value. For booleans, "true" or "false". For strings, contains the default text contents (not escaped in any way). For bytes, contains the C escaped value. All bytes >= 128 are escaped.',
      })
      .exactOptional(),
    jsonName: z
      .string()
      .meta({
        description:
          "JSON name of this field. The value is set by protocol compiler. If the user has set a \"json_name\" option on this field, that option's value will be used. Otherwise, it's deduced from the field's name by converting it to camelCase.",
      })
      .exactOptional(),
    label: z.enum(['LABEL_OPTIONAL', 'LABEL_REQUIRED', 'LABEL_REPEATED']).exactOptional(),
    name: z.string().exactOptional(),
    number: z.int32().exactOptional(),
    oneofIndex: z
      .int32()
      .meta({
        description:
          "If set, gives the index of a oneof in the containing type's oneof_decl list. This field is a member of that oneof.",
      })
      .exactOptional(),
    proto3Optional: z
      .boolean()
      .meta({
        description:
          'If true, this is a proto3 "optional". When a proto3 field is optional, it tracks presence regardless of field type. When proto3_optional is true, this field must be belong to a oneof to signal to old proto3 clients that presence is tracked for this field. This oneof is known as a "synthetic" oneof, and this field must be its sole member (each proto3 optional field gets its own synthetic oneof). Synthetic oneofs exist in the descriptor only, and do not generate any API. Synthetic oneofs must be ordered after all "real" oneofs. For message fields, proto3_optional doesn\'t create any semantic change, since non-repeated message fields always track presence. However it still indicates the semantic detail of whether the user wrote "optional" or not. This can be useful for round-tripping the .proto file. For consistency we give message fields a synthetic oneof also, even though it is not required to track presence. This is especially important because the parser can\'t tell if a field is a message or an enum, so it must always create a synthetic oneof. Proto2 optional fields do not set this flag, because they already indicate optional with `LABEL_OPTIONAL`.',
      })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({
        description:
          'If type_name is set, this need not be set. If both this and type_name are set, this must be one of TYPE_ENUM, TYPE_MESSAGE or TYPE_GROUP.',
      })
      .exactOptional(),
    typeName: z
      .string()
      .meta({
        description:
          "For message and enum types, this is the name of the type. If the name starts with a '.', it is fully-qualified. Otherwise, C++-like scoping rules are used to find the type (i.e. first the nested types within this message are searched, then within the parent, on up to the root namespace).",
      })
      .exactOptional(),
  })
  .meta({ description: 'Describes a field within a message.' })

export type Proto2FieldDescriptorProto = z.infer<typeof Proto2FieldDescriptorProtoSchema>

export const Proto2OneofDescriptorProtoSchema = z
  .object({ name: z.string().exactOptional() })
  .meta({ description: 'Describes a oneof.' })

export type Proto2OneofDescriptorProto = z.infer<typeof Proto2OneofDescriptorProtoSchema>

type Proto2DescriptorProtoType = {
  enumType?: z.infer<typeof Proto2EnumDescriptorProtoSchema>[]
  field?: z.infer<typeof Proto2FieldDescriptorProtoSchema>[]
  name?: string
  nestedType?: Proto2DescriptorProtoType[]
  oneofDecl?: z.infer<typeof Proto2OneofDescriptorProtoSchema>[]
}

export const Proto2DescriptorProtoSchema: z.ZodType<Proto2DescriptorProtoType> = z
  .object({
    enumType: z.array(Proto2EnumDescriptorProtoSchema).exactOptional(),
    field: z.array(Proto2FieldDescriptorProtoSchema).exactOptional(),
    name: z.string().exactOptional(),
    nestedType: z.array(z.lazy(() => Proto2DescriptorProtoSchema)).exactOptional(),
    oneofDecl: z.array(Proto2OneofDescriptorProtoSchema).exactOptional(),
  })
  .meta({ description: 'Describes a message type.' })

export type Proto2DescriptorProto = z.infer<typeof Proto2DescriptorProtoSchema>

export const Proto2FileDescriptorProtoSchema = z
  .object({
    enumType: z.array(Proto2EnumDescriptorProtoSchema).exactOptional(),
    messageType: z
      .array(Proto2DescriptorProtoSchema)
      .meta({ description: 'All top-level definitions in this file.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'file name, relative to root of source tree' })
      .exactOptional(),
    package: z.string().meta({ description: 'e.g. "foo", "foo.bar", etc.' }).exactOptional(),
    syntax: z
      .string()
      .meta({
        description:
          'The syntax of the proto file. The supported values are "proto2", "proto3", and "editions". If `edition` is present, this value must be "editions".',
      })
      .exactOptional(),
  })
  .meta({ description: 'Describes a complete .proto file.' })

export type Proto2FileDescriptorProto = z.infer<typeof Proto2FileDescriptorProtoSchema>

export const GoogleChromePolicyVersionsV1PolicySchemaFieldDependenciesSchema = z
  .object({
    sourceField: z
      .string()
      .meta({ description: 'The source field which this field depends on.' })
      .exactOptional(),
    sourceFieldValue: z
      .string()
      .meta({
        description:
          'The value which the source field must have for this field to be allowed to be set.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'The field and the value it must have for another field to be allowed to be set.',
  })

export type GoogleChromePolicyVersionsV1PolicySchemaFieldDependencies = z.infer<
  typeof GoogleChromePolicyVersionsV1PolicySchemaFieldDependenciesSchema
>

export const GoogleChromePolicyVersionsV1PolicySchemaFieldKnownValueDescriptionSchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'Output only. Additional description for this value.', readOnly: true })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'Output only. The string represenstation of the value that can be set for the field.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Provides detailed information about a known value that is allowed for a particular field in a PolicySchema.',
  })

export type GoogleChromePolicyVersionsV1PolicySchemaFieldKnownValueDescription = z.infer<
  typeof GoogleChromePolicyVersionsV1PolicySchemaFieldKnownValueDescriptionSchema
>

export const GoogleChromePolicyVersionsV1PolicySchemaRequiredItemsSchema = z
  .object({
    fieldConditions: z
      .array(z.string())
      .meta({
        description:
          'The value(s) of the field that provoke required field enforcement. An empty field_conditions implies that any value assigned to this field will provoke required field enforcement.',
      })
      .exactOptional(),
    requiredFields: z
      .array(z.string())
      .meta({
        description: 'The fields that are required as a consequence of the field conditions.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The fields that will become required based on the value of this field.' })

export type GoogleChromePolicyVersionsV1PolicySchemaRequiredItems = z.infer<
  typeof GoogleChromePolicyVersionsV1PolicySchemaRequiredItemsSchema
>

type GoogleChromePolicyVersionsV1PolicySchemaFieldDescriptionType = {
  defaultValue?: { [key: string]: unknown }
  description?: string
  field?: string
  fieldConstraints?: z.infer<typeof GoogleChromePolicyVersionsV1FieldConstraintsSchema>
  fieldDependencies?: z.infer<
    typeof GoogleChromePolicyVersionsV1PolicySchemaFieldDependenciesSchema
  >[]
  fieldDescription?: string
  inputConstraint?: string
  knownValueDescriptions?: z.infer<
    typeof GoogleChromePolicyVersionsV1PolicySchemaFieldKnownValueDescriptionSchema
  >[]
  name?: string
  nestedFieldDescriptions?: GoogleChromePolicyVersionsV1PolicySchemaFieldDescriptionType[]
  requiredItems?: z.infer<typeof GoogleChromePolicyVersionsV1PolicySchemaRequiredItemsSchema>[]
}

export const GoogleChromePolicyVersionsV1PolicySchemaFieldDescriptionSchema: z.ZodType<GoogleChromePolicyVersionsV1PolicySchemaFieldDescriptionType> =
  z
    .object({
      defaultValue: z
        .any()
        .meta({
          description: 'Output only. Client default if the policy is unset.',
          readOnly: true,
        })
        .exactOptional(),
      description: z
        .string()
        .meta({
          description:
            'Deprecated. Use name and field_description instead. The description for the field.',
        })
        .exactOptional(),
      field: z
        .string()
        .meta({
          description: 'Output only. The name of the field for associated with this description.',
          readOnly: true,
        })
        .exactOptional(),
      fieldConstraints: GoogleChromePolicyVersionsV1FieldConstraintsSchema.meta({
        description:
          'Output only. Information on any input constraints associated on the values for the field.',
        readOnly: true,
      }).exactOptional(),
      fieldDependencies: z
        .array(GoogleChromePolicyVersionsV1PolicySchemaFieldDependenciesSchema)
        .meta({
          description:
            'Output only. Provides a list of fields and values. At least one of the fields must have the corresponding value in order for this field to be allowed to be set.',
          readOnly: true,
        })
        .exactOptional(),
      fieldDescription: z
        .string()
        .meta({ description: 'Output only. The description of the field.', readOnly: true })
        .exactOptional(),
      inputConstraint: z
        .string()
        .meta({
          description: 'Output only. Any input constraints associated on the values for the field.',
          readOnly: true,
        })
        .exactOptional(),
      knownValueDescriptions: z
        .array(GoogleChromePolicyVersionsV1PolicySchemaFieldKnownValueDescriptionSchema)
        .meta({
          description:
            'Output only. If the field has a set of known values, this field will provide a description for these values.',
          readOnly: true,
        })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'Output only. The name of the field.', readOnly: true })
        .exactOptional(),
      nestedFieldDescriptions: z
        .array(z.lazy(() => GoogleChromePolicyVersionsV1PolicySchemaFieldDescriptionSchema))
        .meta({
          description:
            'Output only. Provides the description of the fields nested in this field, if the field is a message type that defines multiple fields.',
          readOnly: true,
        })
        .exactOptional(),
      requiredItems: z
        .array(GoogleChromePolicyVersionsV1PolicySchemaRequiredItemsSchema)
        .meta({
          description:
            'Output only. Provides a list of fields that are required to be set if this field has a certain value.',
          readOnly: true,
        })
        .exactOptional(),
    })
    .meta({
      description:
        'Provides detailed information for a particular field that is part of a PolicySchema.',
    })

export type GoogleChromePolicyVersionsV1PolicySchemaFieldDescription = z.infer<
  typeof GoogleChromePolicyVersionsV1PolicySchemaFieldDescriptionSchema
>

export const GoogleChromePolicyVersionsV1PolicySchemaNoticeDescriptionSchema = z
  .object({
    acknowledgementRequired: z
      .boolean()
      .meta({
        description:
          'Output only. Whether the user needs to acknowledge the notice message before the value can be set.',
        readOnly: true,
      })
      .exactOptional(),
    field: z
      .string()
      .meta({
        description: 'Output only. The field name associated with the notice.',
        readOnly: true,
      })
      .exactOptional(),
    noticeMessage: z
      .string()
      .meta({
        description: 'Output only. The notice message associate with the value of the field.',
        readOnly: true,
      })
      .exactOptional(),
    noticeValue: z
      .string()
      .meta({
        description:
          'Output only. The value of the field that has a notice. When setting the field to this value, the user may be required to acknowledge the notice message in order for the value to be set.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Provides special notice messages related to a particular value in a field that is part of a PolicySchema.',
  })

export type GoogleChromePolicyVersionsV1PolicySchemaNoticeDescription = z.infer<
  typeof GoogleChromePolicyVersionsV1PolicySchemaNoticeDescriptionSchema
>

export const GoogleChromePolicyVersionsV1PolicySchemaSchema = z
  .object({
    accessRestrictions: z
      .array(z.string())
      .meta({
        description: 'Output only. Specific access restrictions related to this policy.',
        readOnly: true,
      })
      .exactOptional(),
    additionalTargetKeyNames: z
      .array(GoogleChromePolicyVersionsV1AdditionalTargetKeyNameSchema)
      .meta({
        description:
          'Output only. Additional key names that will be used to identify the target of the policy value. When specifying a `policyTargetKey`, each of the additional keys specified here will have to be included in the `additionalTargetKeys` map.',
        readOnly: true,
      })
      .exactOptional(),
    categoryTitle: z
      .string()
      .meta({ description: 'Title of the category in which a setting belongs.' })
      .exactOptional(),
    definition: Proto2FileDescriptorProtoSchema.meta({
      description: 'Schema definition using proto descriptor.',
    }).exactOptional(),
    fieldDescriptions: z
      .array(GoogleChromePolicyVersionsV1PolicySchemaFieldDescriptionSchema)
      .meta({
        description: 'Output only. Detailed description of each field that is part of the schema.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Format: name=customers/{customer}/policySchemas/{schema_namespace}' })
      .exactOptional(),
    notices: z
      .array(GoogleChromePolicyVersionsV1PolicySchemaNoticeDescriptionSchema)
      .meta({
        description:
          'Output only. Special notice messages related to setting certain values in certain fields in the schema.',
        readOnly: true,
      })
      .exactOptional(),
    policyApiLifecycle: ChromeCrosDpanelAutosettingsProtoPolicyApiLifecycleSchema.meta({
      description: 'Output only. Current lifecycle information.',
      readOnly: true,
    }).exactOptional(),
    policyDescription: z
      .string()
      .meta({
        description: 'Output only. Description about the policy schema for user consumption.',
        readOnly: true,
      })
      .exactOptional(),
    schemaName: z
      .string()
      .meta({
        description:
          'Output only. The fully qualified name of the policy schema. This value is used to fill the field `policy_schema` in PolicyValue when calling BatchInheritOrgUnitPolicies BatchModifyOrgUnitPolicies BatchModifyGroupPolicies or BatchDeleteGroupPolicies.',
        readOnly: true,
      })
      .exactOptional(),
    supportUri: z
      .string()
      .meta({
        description: 'Output only. URI to related support article for this schema.',
        readOnly: true,
      })
      .exactOptional(),
    validTargetResources: z
      .array(z.enum(['TARGET_RESOURCE_UNSPECIFIED', 'ORG_UNIT', 'GROUP']))
      .meta({
        description: 'Output only. Information about applicable target resources for the policy.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Resource representing a policy schema.' })

export type GoogleChromePolicyVersionsV1PolicySchema = z.infer<
  typeof GoogleChromePolicyVersionsV1PolicySchemaSchema
>

export const GoogleChromePolicyVersionsV1ListPolicySchemasResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'The page token used to get the next page of policy schemas.' })
      .exactOptional(),
    policySchemas: z
      .array(GoogleChromePolicyVersionsV1PolicySchemaSchema)
      .meta({ description: 'The list of policy schemas that match the query.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for listing policy schemas that match a filter.' })

export type GoogleChromePolicyVersionsV1ListPolicySchemasResponse = z.infer<
  typeof GoogleChromePolicyVersionsV1ListPolicySchemasResponseSchema
>

export const GoogleChromePolicyVersionsV1PolicyModificationFieldErrorSchema = z
  .object({
    error: z
      .string()
      .meta({ description: 'Output only. The error message related to the field.', readOnly: true })
      .exactOptional(),
    field: z
      .string()
      .meta({ description: 'Output only. The name of the field with the error.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'Error information for a modification request of a specific field on a specific policy.',
  })

export type GoogleChromePolicyVersionsV1PolicyModificationFieldError = z.infer<
  typeof GoogleChromePolicyVersionsV1PolicyModificationFieldErrorSchema
>

export const GoogleChromePolicyVersionsV1PolicyModificationErrorSchema = z
  .object({
    errors: z
      .array(z.string())
      .meta({
        description: 'Output only. The non-field errors related to the modification.',
        readOnly: true,
      })
      .exactOptional(),
    fieldErrors: z
      .array(GoogleChromePolicyVersionsV1PolicyModificationFieldErrorSchema)
      .meta({
        description: 'Output only. The error messages related to the modification.',
        readOnly: true,
      })
      .exactOptional(),
    policySchema: z
      .string()
      .meta({
        description: 'Output only. The specific policy schema modification that had an error.',
        readOnly: true,
      })
      .exactOptional(),
    policyTargetKey: GoogleChromePolicyVersionsV1PolicyTargetKeySchema.meta({
      description: 'Output only. The specific policy target modification that had error.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({
    description:
      'Error information for a modification request of a specific policy on a specific target.',
  })

export type GoogleChromePolicyVersionsV1PolicyModificationError = z.infer<
  typeof GoogleChromePolicyVersionsV1PolicyModificationErrorSchema
>

export const GoogleChromePolicyVersionsV1PolicyModificationErrorDetailsSchema = z
  .object({
    modificationErrors: z
      .array(GoogleChromePolicyVersionsV1PolicyModificationErrorSchema)
      .meta({
        description:
          'Output only. List of specific policy modifications errors that may have occurred during a modifying request.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Details of the errors encountered during a policy modification request. This message will be returned as part of the details of a google.rpc.Status returned to the user when there is an error in their request.',
  })

export type GoogleChromePolicyVersionsV1PolicyModificationErrorDetails = z.infer<
  typeof GoogleChromePolicyVersionsV1PolicyModificationErrorDetailsSchema
>

export const GoogleChromePolicyVersionsV1RemoveCertificateErrorDetailsSchema = z
  .object({
    certificateReferences: z
      .array(GoogleChromePolicyVersionsV1CertificateReferenceSchema)
      .meta({
        description:
          'Output only. If the certificate was not removed, a list of references to the certificate that prevented it from being removed. Only unreferenced certificates can be removed.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Details of the errors encountered during a remove certificate request. This message will be returned as part of the details of a google.rpc.Status returned to the user when there is an error in their request.',
  })

export type GoogleChromePolicyVersionsV1RemoveCertificateErrorDetails = z.infer<
  typeof GoogleChromePolicyVersionsV1RemoveCertificateErrorDetailsSchema
>

export const GoogleChromePolicyVersionsV1RemoveCertificateRequestSchema = z
  .object({
    networkId: z
      .string()
      .meta({ description: 'Required. The GUID of the certificate to remove.' })
      .exactOptional(),
    targetResource: z
      .string()
      .meta({
        description:
          'Required. The target resource on which this certificate will be removed. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request object for removing a certificate.' })

export type GoogleChromePolicyVersionsV1RemoveCertificateRequest = z.infer<
  typeof GoogleChromePolicyVersionsV1RemoveCertificateRequestSchema
>

export const GoogleChromePolicyVersionsV1RemoveCertificateResponseSchema = z
  .object({})
  .meta({ description: 'Response object for removing a certificate.' })

export type GoogleChromePolicyVersionsV1RemoveCertificateResponse = z.infer<
  typeof GoogleChromePolicyVersionsV1RemoveCertificateResponseSchema
>

export const GoogleChromePolicyVersionsV1RemoveNetworkRequestSchema = z
  .object({
    networkId: z
      .string()
      .meta({ description: 'Required. The GUID of the network to remove.' })
      .exactOptional(),
    targetResource: z
      .string()
      .meta({
        description:
          'Required. The target resource on which this network will be removed. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request object for removing a network' })

export type GoogleChromePolicyVersionsV1RemoveNetworkRequest = z.infer<
  typeof GoogleChromePolicyVersionsV1RemoveNetworkRequestSchema
>

export const GoogleChromePolicyVersionsV1RemoveNetworkResponseSchema = z
  .object({})
  .meta({ description: 'Response object for removing a network.' })

export type GoogleChromePolicyVersionsV1RemoveNetworkResponse = z.infer<
  typeof GoogleChromePolicyVersionsV1RemoveNetworkResponseSchema
>

export const GoogleChromePolicyVersionsV1ResolveRequestSchema = z
  .object({
    pageSize: z
      .int32()
      .meta({
        description:
          'The maximum number of policies to return, defaults to 100 and has a maximum of 1000.',
      })
      .exactOptional(),
    pageToken: z
      .string()
      .meta({ description: 'The page token used to retrieve a specific page of the request.' })
      .exactOptional(),
    policySchemaFilter: z
      .string()
      .meta({
        description:
          'Required. The schema filter to apply to the resolve request. Specify a schema name to view a particular schema, for example: chrome.users.ShowLogoutButton Wildcards are supported, but only in the leaf portion of the schema name. Wildcards cannot be used in namespace directly. Please read https://developers.google.com/chrome/policy/guides/policy-schemas for details on schema namespaces. For example: Valid: "chrome.users.*", "chrome.users.apps.*", "chrome.printers.*" Invalid: "*", "*.users", "chrome.*", "chrome.*.apps.*"',
      })
      .exactOptional(),
    policyTargetKey: GoogleChromePolicyVersionsV1PolicyTargetKeySchema.meta({
      description:
        'Required. The key of the target resource on which the policies should be resolved.',
    }).exactOptional(),
  })
  .meta({
    description: 'Request message for getting the resolved policy value for a specific target.',
  })

export type GoogleChromePolicyVersionsV1ResolveRequest = z.infer<
  typeof GoogleChromePolicyVersionsV1ResolveRequestSchema
>

export const GoogleChromePolicyVersionsV1ResolvedPolicySchema = z
  .object({
    addedSourceKey: GoogleChromePolicyVersionsV1PolicyTargetKeySchema.meta({
      description:
        'Output only. The added source key establishes at which level an entity was explicitly added for management. This is useful for certain type of policies that are only applied if they are explicitly added for management. For example: apps and networks. An entity can only be deleted from management in an Organizational Unit that it was explicitly added to. If this is not present it means that the policy is managed without the need to explicitly add an entity, for example: standard user or device policies.',
      readOnly: true,
    }).exactOptional(),
    sourceKey: GoogleChromePolicyVersionsV1PolicyTargetKeySchema.meta({
      description:
        'Output only. The source resource from which this policy value is obtained. May be the same as `targetKey` if the policy is directly modified on the target, otherwise it would be another resource from which the policy gets its value (if applicable). If not present, the source is the default value for the customer.',
      readOnly: true,
    }).exactOptional(),
    targetKey: GoogleChromePolicyVersionsV1PolicyTargetKeySchema.meta({
      description: 'Output only. The target resource for which the resolved policy value applies.',
      readOnly: true,
    }).exactOptional(),
    value: GoogleChromePolicyVersionsV1PolicyValueSchema.meta({
      description: 'Output only. The resolved value of the policy.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'The resolved value of a policy for a given target.' })

export type GoogleChromePolicyVersionsV1ResolvedPolicy = z.infer<
  typeof GoogleChromePolicyVersionsV1ResolvedPolicySchema
>

export const GoogleChromePolicyVersionsV1ResolveResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'The page token used to get the next set of resolved policies found by the request.',
      })
      .exactOptional(),
    resolvedPolicies: z
      .array(GoogleChromePolicyVersionsV1ResolvedPolicySchema)
      .meta({ description: 'The list of resolved policies found by the resolve request.' })
      .exactOptional(),
  })
  .meta({
    description: 'Response message for getting the resolved policy value for a specific target.',
  })

export type GoogleChromePolicyVersionsV1ResolveResponse = z.infer<
  typeof GoogleChromePolicyVersionsV1ResolveResponseSchema
>

export const GoogleChromePolicyVersionsV1UpdateGroupPriorityOrderingRequestSchema = z
  .object({
    groupIds: z
      .array(z.string())
      .meta({ description: 'Required. The group IDs, in desired priority ordering.' })
      .exactOptional(),
    policyNamespace: z
      .string()
      .meta({ description: 'The namespace of the policy type for the request.' })
      .exactOptional(),
    policySchema: z
      .string()
      .meta({ description: 'The schema name of the policy for the request.' })
      .exactOptional(),
    policyTargetKey: GoogleChromePolicyVersionsV1PolicyTargetKeySchema.meta({
      description:
        'Required. The key of the target for which we want to update the group priority ordering. The target resource must point to an app.',
    }).exactOptional(),
  })
  .meta({ description: 'Request message for updating the group priority ordering of an app.' })

export type GoogleChromePolicyVersionsV1UpdateGroupPriorityOrderingRequest = z.infer<
  typeof GoogleChromePolicyVersionsV1UpdateGroupPriorityOrderingRequestSchema
>

export const GoogleChromePolicyVersionsV1UploadPolicyFileRequestSchema = z
  .object({
    policyField: z
      .string()
      .meta({
        description:
          'Required. The fully qualified policy schema and field name this file is uploaded for. This information will be used to validate the content type of the file.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for uploading a file for a policy.' })

export type GoogleChromePolicyVersionsV1UploadPolicyFileRequest = z.infer<
  typeof GoogleChromePolicyVersionsV1UploadPolicyFileRequestSchema
>

export const GoogleChromePolicyVersionsV1UploadPolicyFileResponseSchema = z
  .object({
    downloadUri: z
      .string()
      .meta({ description: 'The uri for end user to download the file.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for downloading an uploaded file.' })

export type GoogleChromePolicyVersionsV1UploadPolicyFileResponse = z.infer<
  typeof GoogleChromePolicyVersionsV1UploadPolicyFileResponseSchema
>

export const GoogleProtobufEmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type GoogleProtobufEmpty = z.infer<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  param: z.object({ customer: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: GoogleChromePolicyVersionsV1UploadPolicyFileResponseSchema,
})

export const postV1CustomerPoliciesGroupsBatchDeleteHandler = defineHandler({
  param: z.object({ customer: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleChromePolicyVersionsV1BatchDeleteGroupPoliciesRequestSchema,
  response: GoogleProtobufEmptySchema,
})

export const postV1CustomerPoliciesGroupsBatchModifyHandler = defineHandler({
  param: z.object({ customer: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleChromePolicyVersionsV1BatchModifyGroupPoliciesRequestSchema,
  response: GoogleProtobufEmptySchema,
})

export const postV1CustomerPoliciesGroupsListGroupPriorityOrderingHandler = defineHandler({
  param: z.object({ customer: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleChromePolicyVersionsV1ListGroupPriorityOrderingRequestSchema,
  response: GoogleChromePolicyVersionsV1ListGroupPriorityOrderingResponseSchema,
})

export const postV1CustomerPoliciesGroupsUpdateGroupPriorityOrderingHandler = defineHandler({
  param: z.object({ customer: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleChromePolicyVersionsV1UpdateGroupPriorityOrderingRequestSchema,
  response: GoogleProtobufEmptySchema,
})

export const postV1CustomerPoliciesNetworksDefineCertificateHandler = defineHandler({
  param: z.object({ customer: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleChromePolicyVersionsV1DefineCertificateRequestSchema,
  response: GoogleChromePolicyVersionsV1DefineCertificateResponseSchema,
})

export const postV1CustomerPoliciesNetworksDefineNetworkHandler = defineHandler({
  param: z.object({ customer: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleChromePolicyVersionsV1DefineNetworkRequestSchema,
  response: GoogleChromePolicyVersionsV1DefineNetworkResponseSchema,
})

export const postV1CustomerPoliciesNetworksRemoveCertificateHandler = defineHandler({
  param: z.object({ customer: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleChromePolicyVersionsV1RemoveCertificateRequestSchema,
  response: GoogleChromePolicyVersionsV1RemoveCertificateResponseSchema,
})

export const postV1CustomerPoliciesNetworksRemoveNetworkHandler = defineHandler({
  param: z.object({ customer: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleChromePolicyVersionsV1RemoveNetworkRequestSchema,
  response: GoogleChromePolicyVersionsV1RemoveNetworkResponseSchema,
})

export const postV1CustomerPoliciesOrgunitsBatchInheritHandler = defineHandler({
  param: z.object({ customer: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleChromePolicyVersionsV1BatchInheritOrgUnitPoliciesRequestSchema,
  response: GoogleProtobufEmptySchema,
})

export const postV1CustomerPoliciesOrgunitsBatchModifyHandler = defineHandler({
  param: z.object({ customer: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleChromePolicyVersionsV1BatchModifyOrgUnitPoliciesRequestSchema,
  response: GoogleProtobufEmptySchema,
})

export const postV1CustomerPoliciesResolveHandler = defineHandler({
  param: z.object({ customer: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleChromePolicyVersionsV1ResolveRequestSchema,
  response: GoogleChromePolicyVersionsV1ResolveResponseSchema,
})

export const getV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: GoogleChromePolicyVersionsV1PolicySchemaSchema,
})

export const getV1ParentPolicySchemasHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleChromePolicyVersionsV1ListPolicySchemasResponseSchema,
})
