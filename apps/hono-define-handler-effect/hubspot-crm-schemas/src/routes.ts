import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AssociationDefinitionSchema = Schema.Struct({
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'When the association was defined.', jsonSchemaExamples: [null] }),
  ),
  fromObjectTypeId: Schema.String.annotate({
    description: 'ID of the primary object type to link from.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.String.annotate({
    description: 'A unique ID for this association.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique name for this association.',
      jsonSchemaExamples: [null],
    }),
  ),
  toObjectTypeId: Schema.String.annotate({
    description: 'ID of the target object type ID to link to.',
    jsonSchemaExamples: [null],
  }),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the association was last updated.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ description: 'The definition of an association', jsonSchemaExamples: [null] })

export type AssociationDefinition = Schema.Schema.Type<typeof AssociationDefinitionSchema>

export const AssociationDefinitionEggSchema = Schema.Struct({
  fromObjectTypeId: Schema.String.annotate({
    description: 'ID of the primary object type to link from.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique name for this association.',
      jsonSchemaExamples: [null],
    }),
  ),
  toObjectTypeId: Schema.String.annotate({
    description: 'ID of the target object type ID to link to.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type AssociationDefinitionEgg = Schema.Schema.Type<typeof AssociationDefinitionEggSchema>

export const ObjectTypeDefinitionLabelsSchema = Schema.Struct({
  plural: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The word for multiple objects. (There’s no way to change this later.)',
      jsonSchemaExamples: [null],
    }),
  ),
  singular: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The word for one object. (There’s no way to change this later.)',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type ObjectTypeDefinitionLabels = Schema.Schema.Type<typeof ObjectTypeDefinitionLabelsSchema>

export const PropertyModificationMetadataSchema = Schema.Struct({
  archivable: Schema.Boolean.annotate({
    description: 'Indicates whether the property can be archived.',
    jsonSchemaExamples: [null],
  }),
  readOnlyDefinition: Schema.Boolean.annotate({
    description: "Indicates whether the property's definition is read-only.",
    jsonSchemaExamples: [null],
  }),
  readOnlyOptions: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Indicates whether the property's options are read-only.",
      jsonSchemaExamples: [null],
    }),
  ),
  readOnlyValue: Schema.Boolean.annotate({
    description: "Indicates whether the property's value is read-only.",
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PropertyModificationMetadata = Schema.Schema.Type<
  typeof PropertyModificationMetadataSchema
>

export const OptionSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A description of the option.',
      jsonSchemaExamples: [null],
    }),
  ),
  displayOrder: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Options are displayed in order starting with the lowest positive integer value. Values of -1 will cause the option to be displayed after any positive values.',
      jsonSchemaExamples: [null],
    }),
  ),
  hidden: Schema.Boolean.annotate({
    description: 'Hidden options will not be displayed in HubSpot.',
    jsonSchemaExamples: [null],
  }),
  label: Schema.String.annotate({
    description: 'A human-readable option label that will be shown in HubSpot.',
    jsonSchemaExamples: [null],
  }),
  value: Schema.String.annotate({
    description:
      'The internal value of the option, which must be used when setting the property value through the API.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ description: 'A HubSpot property option', jsonSchemaExamples: [null] })

export type Option = Schema.Schema.Type<typeof OptionSchema>

export const PropertySchema = Schema.Struct({
  archived: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not the property is archived.',
      jsonSchemaExamples: [null],
    }),
  ),
  archivedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'When the property was archived.', jsonSchemaExamples: [null] }),
  ),
  calculated: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'For default properties, true indicates that the property is calculated by a HubSpot process. It has no effect for custom properties.',
      jsonSchemaExamples: [null],
    }),
  ),
  calculationFormula: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The formula used to calculate the value of this property, if it is a calculated property.',
      jsonSchemaExamples: [null],
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'When the property was created', jsonSchemaExamples: [null] }),
  ),
  createdUserId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The internal ID of the user who created the property in HubSpot. This field may not exist if the property was created outside of HubSpot.',
      jsonSchemaExamples: [null],
    }),
  ),
  currencyPropertyName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the property that defines the currency for this property, if applicable.',
      jsonSchemaExamples: [null],
    }),
  ),
  dataSensitivity: Schema.optionalKey(
    Schema.Literals(['highly_sensitive', 'non_sensitive', 'sensitive']).annotate({
      description:
        "The sensitivity level of the data stored in this property, such as 'sensitive' or 'highly_sensitive'.",
      jsonSchemaExamples: [null],
    }),
  ),
  dateDisplayHint: Schema.optionalKey(
    Schema.Literals(['absolute', 'absolute_with_relative', 'time_since', 'time_until']).annotate({
      description:
        "Controls how date properties are displayed in the HubSpot UI, with options such as 'absolute', 'absolute_with_relative', 'time_since', and 'time_until'.",
      jsonSchemaExamples: [null],
    }),
  ),
  description: Schema.String.annotate({
    description: 'A description of the property that will be shown as help text in HubSpot.',
    jsonSchemaExamples: [null],
  }),
  displayOrder: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The order that this property should be displayed in the HubSpot UI relative to other properties for this object type. Properties are displayed in order starting with the lowest positive integer value. A value of -1 will cause the property to be displayed **after** any positive values.',
      jsonSchemaExamples: [null],
    }),
  ),
  externalOptions: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'For default properties, true indicates that the options are stored externally to the property settings.',
      jsonSchemaExamples: [null],
    }),
  ),
  fieldType: Schema.String.annotate({
    description: 'Controls how the property appears in HubSpot.',
    jsonSchemaExamples: [null],
  }),
  formField: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not the property can be used in a HubSpot form.',
      jsonSchemaExamples: [null],
    }),
  ),
  groupName: Schema.String.annotate({
    description: 'The name of the property group the property belongs to.',
    jsonSchemaExamples: [null],
  }),
  hasUniqueValue: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether or not the property's value must be unique. Once set, this can't be changed.",
      jsonSchemaExamples: [null],
    }),
  ),
  hidden: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Hidden options won't be shown in HubSpot.",
      jsonSchemaExamples: [false],
    }),
  ),
  hubspotDefined: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'This will be true for default object properties built into HubSpot.',
      jsonSchemaExamples: [null],
    }),
  ),
  label: Schema.String.annotate({
    description: 'A human-readable property label that will be shown in HubSpot.',
    jsonSchemaExamples: [null],
  }),
  modificationMetadata: Schema.optionalKey(PropertyModificationMetadataSchema),
  name: Schema.String.annotate({
    description:
      'The internal property name, which must be used when referencing the property via the API.',
    jsonSchemaExamples: [null],
  }),
  numberDisplayHint: Schema.optionalKey(
    Schema.Literals([
      'currency',
      'duration',
      'formatted',
      'percentage',
      'probability',
      'unformatted',
    ]).annotate({
      description:
        "A hint for how number values should be displayed, with options like 'formatted' or 'currency'.",
      jsonSchemaExamples: [null],
    }),
  ),
  options: Schema.Array(OptionSchema).annotate({
    description:
      'A list of valid options for the property. This field is required for enumerated properties, but will be empty for other property types.',
    jsonSchemaExamples: [null],
  }),
  referencedObjectType: Schema.optionalKey(
    Schema.String.annotate({
      description: "If this property is related to other object(s), they'll be listed here.",
      jsonSchemaExamples: [null],
    }),
  ),
  sensitiveDataCategories: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'An array of categories that describe the types of sensitive data contained in this property.',
      jsonSchemaExamples: [null],
    }),
  ),
  showCurrencySymbol: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the property will display the currency symbol set in the account settings.',
      jsonSchemaExamples: [null],
    }),
  ),
  textDisplayHint: Schema.optionalKey(
    Schema.Literals([
      'domain_name',
      'email',
      'ip_address',
      'multi_line',
      'phone_number',
      'physical_address',
      'postal_code',
      'unformatted_single_line',
    ]).annotate({
      description:
        "A hint for how text values should be displayed, with options like 'email' or 'phone_number'.",
      jsonSchemaExamples: [null],
    }),
  ),
  type: Schema.String.annotate({
    description: 'The property data type.',
    jsonSchemaExamples: [null],
  }),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the object type was last updated.',
      jsonSchemaExamples: [null],
    }),
  ),
  updatedUserId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The internal user ID of the user who updated the property in HubSpot. This field may not exist if the property was updated outside of HubSpot.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ description: 'A HubSpot property', jsonSchemaExamples: [null] })

export type Property = Schema.Schema.Type<typeof PropertySchema>

export const ObjectSchemaSchema = Schema.Struct({
  allowsSensitiveProperties: Schema.Boolean.annotate({
    description: 'A boolean indicating whether the object schema allows sensitive properties.',
    jsonSchemaExamples: [null],
  }),
  archived: Schema.Boolean.annotate({
    description: 'A boolean indicating whether the object schema is archived.',
    jsonSchemaExamples: [null],
  }),
  associations: Schema.Array(AssociationDefinitionSchema).annotate({
    description: 'Associations defined for a given object type.',
    jsonSchemaExamples: [null],
  }),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'When the object schema was created.', jsonSchemaExamples: [null] }),
  ),
  createdByUserId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the ID of the user who created the object schema.',
      jsonSchemaExamples: [null],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string providing a description of the object schema.',
      jsonSchemaExamples: [null],
    }),
  ),
  fullyQualifiedName: Schema.String.annotate({
    description: 'An assigned unique ID for the object, including portal ID and object name.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.String.annotate({
    description:
      "A unique ID for this schema's object type. Will be defined as {meta-type}-{unique ID}.",
    jsonSchemaExamples: [null],
  }),
  labels: ObjectTypeDefinitionLabelsSchema,
  name: Schema.String.annotate({
    description: "A unique name for the schema's object type.",
    jsonSchemaExamples: [null],
  }),
  objectTypeId: Schema.String.annotate({
    description: 'A string representing the type ID of the object.',
    jsonSchemaExamples: [null],
  }),
  primaryDisplayProperty: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the primary property for this object. This will be displayed as primary on the HubSpot record page for this object type.',
      jsonSchemaExamples: [null],
    }),
  ),
  properties: Schema.Array(PropertySchema).annotate({
    description: 'Properties defined for this object type.',
    jsonSchemaExamples: [null],
  }),
  requiredProperties: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate(
    {
      description:
        'The names of properties that should be **required** when creating an object of this type.',
      jsonSchemaExamples: [null],
    },
  ),
  searchableProperties: Schema.Array(
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      "Names of properties that will be indexed for this object type in by HubSpot's product search.",
    jsonSchemaExamples: [null],
  }),
  secondaryDisplayProperties: Schema.Array(
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'The names of secondary properties for this object. These will be displayed as secondary on the HubSpot record page for this object type.',
    jsonSchemaExamples: [null],
  }),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the object schema was last updated.',
      jsonSchemaExamples: [null],
    }),
  ),
  updatedByUserId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the ID of the user who last updated the object schema.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type ObjectSchema = Schema.Schema.Type<typeof ObjectSchemaSchema>

export const CollectionResponseObjectSchemaNoPagingSchema = Schema.Struct({
  results: Schema.Array(ObjectSchemaSchema).annotate({
    description:
      'An array of object schemas, each represented by an ObjectSchema. This property contains the list of schemas returned by the API call.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponseObjectSchemaNoPaging = Schema.Schema.Type<
  typeof CollectionResponseObjectSchemaNoPagingSchema
>

export const ErrorDetailSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status code associated with the error detail',
      jsonSchemaExamples: [null],
    }),
  ),
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
        jsonSchemaExamples: [null],
      }),
    ).annotate({
      description: 'Context about the error condition',
      jsonSchemaExamples: ['{missingScopes=[scope1, scope2]}'],
    }),
  ),
  in: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the field or parameter in which the error was found.',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate',
    jsonSchemaExamples: [null],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A specific category that contains more specific detail about the error',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  jsonSchemaExamples: [null],
})

export type ErrorDetail = Schema.Schema.Type<typeof ErrorDetailSchema>

export const ErrorSchema = Schema.Struct({
  category: Schema.String.annotate({
    description: 'The error category',
    jsonSchemaExamples: [null],
  }),
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
        jsonSchemaExamples: [null],
      }),
    ).annotate({
      description: 'Context about the error condition',
      jsonSchemaExamples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
    }),
  ),
  correlationId: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'A unique identifier for the request. Include this value with any error reports or support tickets',
    jsonSchemaExamples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
  }),
  errors: Schema.optionalKey(
    Schema.Array(ErrorDetailSchema).annotate({
      description: 'further information about the error',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate',
    jsonSchemaExamples: ['An error occurred'],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A specific category that contains more specific detail about the error',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  jsonSchemaExamples: [
    {
      message: 'Invalid input (details will vary based on the error)',
      correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      category: 'VALIDATION_ERROR',
      links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
    },
  ],
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const ObjectSchemaBatchReadRequestSchema = Schema.Struct({
  includeAssociationDefinitions: Schema.Boolean.annotate({
    description: 'Indicates whether to include association definitions in the response.',
    jsonSchemaExamples: [null],
  }),
  includeAuditMetadata: Schema.Boolean.annotate({
    description: 'Indicates whether to include audit metadata in the response.',
    jsonSchemaExamples: [null],
  }),
  includePropertyDefinitions: Schema.Boolean.annotate({
    description: 'Indicates whether to include property definitions in the response.',
    jsonSchemaExamples: [null],
  }),
  inputs: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description:
      'An array of strings representing the identifiers of the object schemas to be read.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ObjectSchemaBatchReadRequest = Schema.Schema.Type<
  typeof ObjectSchemaBatchReadRequestSchema
>

export const OptionInputSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A description of the option.',
      jsonSchemaExamples: [null],
    }),
  ),
  displayOrder: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'Options are shown in order starting with the lowest positive integer value. Values of -1 will cause the option to be displayed after any positive values.',
    jsonSchemaExamples: [null],
  }),
  hidden: Schema.Boolean.annotate({
    description: "Hidden options won't be shown in HubSpot.",
    jsonSchemaExamples: [null],
  }),
  label: Schema.String.annotate({
    description: 'A human-readable option label that will be shown in HubSpot.',
    jsonSchemaExamples: [null],
  }),
  value: Schema.String.annotate({
    description:
      'The internal value of the option, which must be used when setting the property value through the API.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type OptionInput = Schema.Schema.Type<typeof OptionInputSchema>

export const ObjectTypePropertyCreateSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A description of the property that will be shown as help text in HubSpot.',
      jsonSchemaExamples: [null],
    }),
  ),
  displayOrder: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The order that this property should be displayed in the HubSpot UI relative to other properties for this object type. Properties are displayed in order starting with the lowest positive integer value. A value of -1 will cause the property to be displayed **after** any positive values.',
      jsonSchemaExamples: [null],
    }),
  ),
  externalOptionsReferenceType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specifies the reference type for external options associated with the property.',
      jsonSchemaExamples: [null],
    }),
  ),
  fieldType: Schema.String.annotate({
    description: 'Controls how the property appears in HubSpot.',
    jsonSchemaExamples: [null],
  }),
  formField: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the property can be used in a HubSpot form.',
      jsonSchemaExamples: [null],
    }),
  ),
  groupName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the group this property belongs to.',
      jsonSchemaExamples: [null],
    }),
  ),
  hasUniqueValue: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether or not the property's value must be unique. Once set, this can't be changed.",
      jsonSchemaExamples: [null],
    }),
  ),
  hidden: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Hidden options won't be shown in HubSpot.",
      jsonSchemaExamples: [null],
    }),
  ),
  label: Schema.String.annotate({
    description: 'A human-readable property label that will be shown in HubSpot.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.String.annotate({
    description:
      'The internal property name, which must be used when referencing the property from the API.',
    jsonSchemaExamples: [null],
  }),
  numberDisplayHint: Schema.optionalKey(
    Schema.Literals([
      'currency',
      'duration',
      'formatted',
      'percentage',
      'probability',
      'unformatted',
    ]).annotate({
      description: 'Controls how numeric properties are formatted in the HubSpot UI',
      jsonSchemaExamples: [null],
    }),
  ),
  optionSortStrategy: Schema.optionalKey(
    Schema.Literals(['ALPHABETICAL', 'DISPLAY_ORDER']).annotate({
      description: 'Controls how the property options will be sorted in the HubSpot UI.',
      jsonSchemaExamples: [null],
    }),
  ),
  options: Schema.optionalKey(
    Schema.Array(OptionInputSchema).annotate({
      description:
        'A list of available options for the property. This field is only required for enumerated properties.',
      jsonSchemaExamples: [null],
    }),
  ),
  referencedObjectType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Defines the options this property will return, e.g. OWNER would return name of users on the portal.',
      jsonSchemaExamples: [null],
    }),
  ),
  searchableInGlobalSearch: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Allow users to search for information entered to this field (limited to 3 properties)',
      jsonSchemaExamples: [null],
    }),
  ),
  showCurrencySymbol: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the property will display the currency symbol in the HubSpot UI.',
      jsonSchemaExamples: [null],
    }),
  ),
  textDisplayHint: Schema.optionalKey(
    Schema.Literals([
      'domain_name',
      'email',
      'ip_address',
      'multi_line',
      'phone_number',
      'physical_address',
      'postal_code',
      'unformatted_single_line',
    ]).annotate({
      description: 'Controls how text properties are formatted in the HubSpot UI',
      jsonSchemaExamples: [null],
    }),
  ),
  type: Schema.Literals([
    'bool',
    'date',
    'datetime',
    'enumeration',
    'number',
    'phone_number',
    'string',
  ]).annotate({ description: 'The data type of the property.', jsonSchemaExamples: [null] }),
}).annotate({ jsonSchemaExamples: [null] })

export type ObjectTypePropertyCreate = Schema.Schema.Type<typeof ObjectTypePropertyCreateSchema>

export const ObjectSchemaEggSchema = Schema.Struct({
  allowsSensitiveProperties: Schema.Boolean.annotate({
    description:
      'Determines if the object type can include properties that are marked as sensitive.',
    jsonSchemaExamples: [null],
  }),
  associatedObjects: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description: 'Associations defined for this object type.',
    jsonSchemaExamples: [null],
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A brief explanation of the object type.',
      jsonSchemaExamples: [null],
    }),
  ),
  labels: ObjectTypeDefinitionLabelsSchema,
  name: Schema.String.annotate({
    description: 'A unique name for this object. For internal use only.',
    jsonSchemaExamples: [null],
  }),
  primaryDisplayProperty: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the primary property for this object. This will be displayed as primary on the HubSpot record page for this object type.',
      jsonSchemaExamples: [null],
    }),
  ),
  properties: Schema.Array(ObjectTypePropertyCreateSchema).annotate({
    description: 'Properties defined for this object type.',
    jsonSchemaExamples: [null],
  }),
  requiredProperties: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate(
    {
      description:
        'The names of properties that should be **required** when creating an object of this type.',
      jsonSchemaExamples: [null],
    },
  ),
  searchableProperties: Schema.Array(
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      "Names of properties that will be indexed for this object type in by HubSpot's product search.",
    jsonSchemaExamples: [null],
  }),
  secondaryDisplayProperties: Schema.Array(
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'The names of secondary properties for this object. These will be displayed as secondary on the HubSpot record page for this object type.',
    jsonSchemaExamples: [null],
  }),
  shouldCreateSameObjectAssociation: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether associations should be created between objects of the same type.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ObjectSchemaEgg = Schema.Schema.Type<typeof ObjectSchemaEggSchema>

export const ObjectTypeDefinitionSchema = Schema.Struct({
  allowsSensitiveProperties: Schema.Boolean.annotate({
    description: 'Indicates whether the object type allows properties that contain sensitive data.',
    jsonSchemaExamples: [null],
  }),
  archived: Schema.Boolean.annotate({
    description: 'Indicates whether the object type is archived.',
    jsonSchemaExamples: [null],
  }),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'When the object type was created.', jsonSchemaExamples: [null] }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A description of the object type.',
      jsonSchemaExamples: [null],
    }),
  ),
  fullyQualifiedName: Schema.String.annotate({
    description: 'An assigned unique ID for the object, including portal ID and object name.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.String.annotate({
    description: 'A unique ID for this object type. Will be defined as {meta-type}-{unique ID}.',
    jsonSchemaExamples: [null],
  }),
  labels: ObjectTypeDefinitionLabelsSchema,
  name: Schema.String.annotate({
    description: 'A unique name for this object. For internal use only.',
    jsonSchemaExamples: [null],
  }),
  objectTypeId: Schema.String.annotate({
    description: 'A unique identifier for the object type.',
    jsonSchemaExamples: [null],
  }),
  portalId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The ID of the account that this object type is specific to.',
      jsonSchemaExamples: [null],
    }),
  ),
  primaryDisplayProperty: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the primary property for this object. This will be displayed as primary on the HubSpot record page for this object type.',
      jsonSchemaExamples: [null],
    }),
  ),
  requiredProperties: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate(
    {
      description:
        'The names of properties that should be **required** when creating an object of this type.',
      jsonSchemaExamples: [null],
    },
  ),
  searchableProperties: Schema.Array(
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      "Names of properties that will be indexed for this object type in by HubSpot's product search.",
    jsonSchemaExamples: [null],
  }),
  secondaryDisplayProperties: Schema.Array(
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'The names of secondary properties for this object. These will be displayed as secondary on the HubSpot record page for this object type.',
    jsonSchemaExamples: [null],
  }),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the object type was last updated.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type ObjectTypeDefinition = Schema.Schema.Type<typeof ObjectTypeDefinitionSchema>

export const ObjectTypeDefinitionPatchSchema = Schema.Struct({
  allowsSensitiveProperties: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Determines if the object type can include properties that are marked as sensitive.',
      jsonSchemaExamples: [null],
    }),
  ),
  clearDescription: Schema.Boolean.annotate({
    description: 'Indicates whether the description of the object type should be cleared.',
    jsonSchemaExamples: [null],
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A brief explanation of the object type.',
      jsonSchemaExamples: [null],
    }),
  ),
  labels: Schema.optionalKey(ObjectTypeDefinitionLabelsSchema),
  primaryDisplayProperty: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the primary property for this object. This will be displayed as primary on the HubSpot record page for this object type.',
      jsonSchemaExamples: [null],
    }),
  ),
  requiredProperties: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'The names of properties that should be **required** when creating an object of this type.',
      jsonSchemaExamples: [null],
    }),
  ),
  restorable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Specifies if the object type can be restored after being deleted.',
      jsonSchemaExamples: [null],
    }),
  ),
  searchableProperties: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        "Names of properties that will be indexed for this object type in by HubSpot's product search.",
      jsonSchemaExamples: [null],
    }),
  ),
  secondaryDisplayProperties: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'The names of secondary properties for this object. These will be displayed as secondary on the HubSpot record page for this object type.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type ObjectTypeDefinitionPatch = Schema.Schema.Type<typeof ObjectTypeDefinitionPatchSchema>

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: {
        'crm.objects.custom.highly_sensitive.read.v2': '',
        'crm.objects.custom.highly_sensitive.write.v2': '',
        'crm.objects.custom.read': '',
        'crm.objects.custom.sensitive.read.v2': '',
        'crm.objects.custom.sensitive.write.v2': '',
        'crm.objects.custom.write': '',
        'crm.schemas.custom.read': '',
        'crm.schemas.custom.write': '',
        oauth: '',
      },
    },
  },
  'x-hubspot-app-availability': {
    'crm.objects.custom.highly_sensitive.read.v2': { portal: ['private'], developer: false },
    'crm.objects.custom.highly_sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.custom.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: true,
    },
    'crm.objects.custom.sensitive.read.v2': { portal: ['private'], developer: false },
    'crm.objects.custom.sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.custom.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: true,
    },
    'crm.schemas.custom.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: true,
    },
    'crm.schemas.custom.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: true,
    },
    oauth: { portal: ['public', 'private'], user: ['public', 'private'], developer: false },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const getCrmObjectSchemas202609SchemasHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      archived: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({ jsonSchemaExamples: [null] }),
      includeAssociationDefinitions: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
        .annotate({ jsonSchemaExamples: [null] }),
      includeAuditMetadata: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
        .annotate({ jsonSchemaExamples: [null] }),
      includePropertyDefinitions: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
        .annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(CollectionResponseObjectSchemaNoPagingSchema),
})

export const postCrmObjectSchemas202609SchemasHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ObjectSchemaEggSchema),
  response: Schema.toStandardSchemaV1(ObjectSchemaSchema),
})

export const postCrmObjectSchemas202609SchemasBatchReadHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ObjectSchemaBatchReadRequestSchema),
  response: Schema.toStandardSchemaV1(CollectionResponseObjectSchemaNoPagingSchema),
})

export const getCrmObjectSchemas202609SchemasObjectTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      includeAssociationDefinitions: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
        .annotate({ jsonSchemaExamples: [null] }),
      includeAuditMetadata: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
        .annotate({ jsonSchemaExamples: [null] }),
      includePropertyDefinitions: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
        .annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ObjectSchemaSchema),
})

export const deleteCrmObjectSchemas202609SchemasObjectTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      archived: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
})

export const patchCrmObjectSchemas202609SchemasObjectTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  json: Schema.toStandardSchemaV1(ObjectTypeDefinitionPatchSchema),
  response: Schema.toStandardSchemaV1(ObjectTypeDefinitionSchema),
})

export const postCrmObjectSchemas202609SchemasObjectTypeAssociationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  json: Schema.toStandardSchemaV1(AssociationDefinitionEggSchema),
  response: Schema.toStandardSchemaV1(AssociationDefinitionSchema),
})

export const deleteCrmObjectSchemas202609SchemasObjectTypeAssociationsAssociationIdentifierHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        associationIdentifier: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
  })
