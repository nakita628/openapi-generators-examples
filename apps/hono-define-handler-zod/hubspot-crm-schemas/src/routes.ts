import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AssociationDefinitionSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the association was defined.', examples: [null] })
      .exactOptional(),
    fromObjectTypeId: z
      .string()
      .meta({ description: 'ID of the primary object type to link from.', examples: [null] }),
    id: z.string().meta({ description: 'A unique ID for this association.', examples: [null] }),
    name: z
      .string()
      .meta({ description: 'A unique name for this association.', examples: [null] })
      .exactOptional(),
    toObjectTypeId: z
      .string()
      .meta({ description: 'ID of the target object type ID to link to.', examples: [null] }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the association was last updated.', examples: [null] })
      .exactOptional(),
  })
  .meta({ description: 'The definition of an association', examples: [null] })

export type AssociationDefinition = z.infer<typeof AssociationDefinitionSchema>

export const AssociationDefinitionEggSchema = z
  .object({
    fromObjectTypeId: z
      .string()
      .meta({ description: 'ID of the primary object type to link from.', examples: [null] }),
    name: z
      .string()
      .meta({ description: 'A unique name for this association.', examples: [null] })
      .exactOptional(),
    toObjectTypeId: z
      .string()
      .meta({ description: 'ID of the target object type ID to link to.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type AssociationDefinitionEgg = z.infer<typeof AssociationDefinitionEggSchema>

export const ObjectTypeDefinitionLabelsSchema = z
  .object({
    plural: z
      .string()
      .meta({
        description: 'The word for multiple objects. (There’s no way to change this later.)',
        examples: [null],
      })
      .exactOptional(),
    singular: z
      .string()
      .meta({
        description: 'The word for one object. (There’s no way to change this later.)',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type ObjectTypeDefinitionLabels = z.infer<typeof ObjectTypeDefinitionLabelsSchema>

export const PropertyModificationMetadataSchema = z
  .object({
    archivable: z
      .boolean()
      .meta({ description: 'Indicates whether the property can be archived.', examples: [null] }),
    readOnlyDefinition: z
      .boolean()
      .meta({
        description: "Indicates whether the property's definition is read-only.",
        examples: [null],
      }),
    readOnlyOptions: z
      .boolean()
      .meta({
        description: "Indicates whether the property's options are read-only.",
        examples: [null],
      })
      .exactOptional(),
    readOnlyValue: z
      .boolean()
      .meta({
        description: "Indicates whether the property's value is read-only.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PropertyModificationMetadata = z.infer<typeof PropertyModificationMetadataSchema>

export const OptionSchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'A description of the option.', examples: [null] })
      .exactOptional(),
    displayOrder: z
      .int32()
      .meta({
        description:
          'Options are displayed in order starting with the lowest positive integer value. Values of -1 will cause the option to be displayed after any positive values.',
        examples: [null],
      })
      .exactOptional(),
    hidden: z
      .boolean()
      .meta({ description: 'Hidden options will not be displayed in HubSpot.', examples: [null] }),
    label: z
      .string()
      .meta({
        description: 'A human-readable option label that will be shown in HubSpot.',
        examples: [null],
      }),
    value: z
      .string()
      .meta({
        description:
          'The internal value of the option, which must be used when setting the property value through the API.',
        examples: [null],
      }),
  })
  .meta({ description: 'A HubSpot property option', examples: [null] })

export type Option = z.infer<typeof OptionSchema>

export const PropertySchema = z
  .object({
    archived: z
      .boolean()
      .meta({ description: 'Whether or not the property is archived.', examples: [null] })
      .exactOptional(),
    archivedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the property was archived.', examples: [null] })
      .exactOptional(),
    calculated: z
      .boolean()
      .meta({
        description:
          'For default properties, true indicates that the property is calculated by a HubSpot process. It has no effect for custom properties.',
        examples: [null],
      })
      .exactOptional(),
    calculationFormula: z
      .string()
      .meta({
        description:
          'The formula used to calculate the value of this property, if it is a calculated property.',
        examples: [null],
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the property was created', examples: [null] })
      .exactOptional(),
    createdUserId: z
      .string()
      .meta({
        description:
          'The internal ID of the user who created the property in HubSpot. This field may not exist if the property was created outside of HubSpot.',
        examples: [null],
      })
      .exactOptional(),
    currencyPropertyName: z
      .string()
      .meta({
        description:
          'The name of the property that defines the currency for this property, if applicable.',
        examples: [null],
      })
      .exactOptional(),
    dataSensitivity: z
      .enum(['highly_sensitive', 'non_sensitive', 'sensitive'])
      .meta({
        description:
          "The sensitivity level of the data stored in this property, such as 'sensitive' or 'highly_sensitive'.",
        examples: [null],
      })
      .exactOptional(),
    dateDisplayHint: z
      .enum(['absolute', 'absolute_with_relative', 'time_since', 'time_until'])
      .meta({
        description:
          "Controls how date properties are displayed in the HubSpot UI, with options such as 'absolute', 'absolute_with_relative', 'time_since', and 'time_until'.",
        examples: [null],
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'A description of the property that will be shown as help text in HubSpot.',
        examples: [null],
      }),
    displayOrder: z
      .int32()
      .meta({
        description:
          'The order that this property should be displayed in the HubSpot UI relative to other properties for this object type. Properties are displayed in order starting with the lowest positive integer value. A value of -1 will cause the property to be displayed **after** any positive values.',
        examples: [null],
      })
      .exactOptional(),
    externalOptions: z
      .boolean()
      .meta({
        description:
          'For default properties, true indicates that the options are stored externally to the property settings.',
        examples: [null],
      })
      .exactOptional(),
    fieldType: z
      .string()
      .meta({ description: 'Controls how the property appears in HubSpot.', examples: [null] }),
    formField: z
      .boolean()
      .meta({
        description: 'Whether or not the property can be used in a HubSpot form.',
        examples: [null],
      })
      .exactOptional(),
    groupName: z
      .string()
      .meta({
        description: 'The name of the property group the property belongs to.',
        examples: [null],
      }),
    hasUniqueValue: z
      .boolean()
      .meta({
        description:
          "Whether or not the property's value must be unique. Once set, this can't be changed.",
        examples: [null],
      })
      .exactOptional(),
    hidden: z
      .boolean()
      .meta({ description: "Hidden options won't be shown in HubSpot.", examples: [false] })
      .exactOptional(),
    hubspotDefined: z
      .boolean()
      .meta({
        description: 'This will be true for default object properties built into HubSpot.',
        examples: [null],
      })
      .exactOptional(),
    label: z
      .string()
      .meta({
        description: 'A human-readable property label that will be shown in HubSpot.',
        examples: [null],
      }),
    modificationMetadata: PropertyModificationMetadataSchema.exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The internal property name, which must be used when referencing the property via the API.',
        examples: [null],
      }),
    numberDisplayHint: z
      .enum(['currency', 'duration', 'formatted', 'percentage', 'probability', 'unformatted'])
      .meta({
        description:
          "A hint for how number values should be displayed, with options like 'formatted' or 'currency'.",
        examples: [null],
      })
      .exactOptional(),
    options: z
      .array(OptionSchema)
      .meta({
        description:
          'A list of valid options for the property. This field is required for enumerated properties, but will be empty for other property types.',
        examples: [null],
      }),
    referencedObjectType: z
      .string()
      .meta({
        description: "If this property is related to other object(s), they'll be listed here.",
        examples: [null],
      })
      .exactOptional(),
    sensitiveDataCategories: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of categories that describe the types of sensitive data contained in this property.',
        examples: [null],
      })
      .exactOptional(),
    showCurrencySymbol: z
      .boolean()
      .meta({
        description:
          'Whether the property will display the currency symbol set in the account settings.',
        examples: [null],
      })
      .exactOptional(),
    textDisplayHint: z
      .enum([
        'domain_name',
        'email',
        'ip_address',
        'multi_line',
        'phone_number',
        'physical_address',
        'postal_code',
        'unformatted_single_line',
      ])
      .meta({
        description:
          "A hint for how text values should be displayed, with options like 'email' or 'phone_number'.",
        examples: [null],
      })
      .exactOptional(),
    type: z.string().meta({ description: 'The property data type.', examples: [null] }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the object type was last updated.', examples: [null] })
      .exactOptional(),
    updatedUserId: z
      .string()
      .meta({
        description:
          'The internal user ID of the user who updated the property in HubSpot. This field may not exist if the property was updated outside of HubSpot.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ description: 'A HubSpot property', examples: [null] })

export type Property = z.infer<typeof PropertySchema>

export const ObjectSchemaSchema = z
  .object({
    allowsSensitiveProperties: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the object schema allows sensitive properties.',
        examples: [null],
      }),
    archived: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the object schema is archived.',
        examples: [null],
      }),
    associations: z
      .array(AssociationDefinitionSchema)
      .meta({ description: 'Associations defined for a given object type.', examples: [null] }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the object schema was created.', examples: [null] })
      .exactOptional(),
    createdByUserId: z
      .int32()
      .meta({
        description: 'An integer representing the ID of the user who created the object schema.',
        examples: [null],
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'A string providing a description of the object schema.',
        examples: [null],
      })
      .exactOptional(),
    fullyQualifiedName: z
      .string()
      .meta({
        description: 'An assigned unique ID for the object, including portal ID and object name.',
        examples: [null],
      }),
    id: z
      .string()
      .meta({
        description:
          "A unique ID for this schema's object type. Will be defined as {meta-type}-{unique ID}.",
        examples: [null],
      }),
    labels: ObjectTypeDefinitionLabelsSchema,
    name: z
      .string()
      .meta({ description: "A unique name for the schema's object type.", examples: [null] }),
    objectTypeId: z
      .string()
      .meta({ description: 'A string representing the type ID of the object.', examples: [null] }),
    primaryDisplayProperty: z
      .string()
      .meta({
        description:
          'The name of the primary property for this object. This will be displayed as primary on the HubSpot record page for this object type.',
        examples: [null],
      })
      .exactOptional(),
    properties: z
      .array(PropertySchema)
      .meta({ description: 'Properties defined for this object type.', examples: [null] }),
    requiredProperties: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'The names of properties that should be **required** when creating an object of this type.',
        examples: [null],
      }),
    searchableProperties: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          "Names of properties that will be indexed for this object type in by HubSpot's product search.",
        examples: [null],
      }),
    secondaryDisplayProperties: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'The names of secondary properties for this object. These will be displayed as secondary on the HubSpot record page for this object type.',
        examples: [null],
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the object schema was last updated.', examples: [null] })
      .exactOptional(),
    updatedByUserId: z
      .int32()
      .meta({
        description:
          'An integer representing the ID of the user who last updated the object schema.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type ObjectSchema = z.infer<typeof ObjectSchemaSchema>

export const CollectionResponseObjectSchemaNoPagingSchema = z
  .object({
    results: z
      .array(ObjectSchemaSchema)
      .meta({
        description:
          'An array of object schemas, each represented by an ObjectSchema. This property contains the list of schemas returned by the API call.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponseObjectSchemaNoPaging = z.infer<
  typeof CollectionResponseObjectSchemaNoPagingSchema
>

export const ErrorDetailSchema = z
  .object({
    code: z
      .string()
      .meta({ description: 'The status code associated with the error detail', examples: [null] })
      .exactOptional(),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description: 'Context about the error condition',
        examples: ['{missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    in: z
      .string()
      .meta({
        description: 'The name of the field or parameter in which the error was found.',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate',
        examples: [null],
      }),
    subCategory: z
      .string()
      .meta({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    examples: [null],
  })

export type ErrorDetail = z.infer<typeof ErrorDetailSchema>

export const ErrorSchema = z
  .object({
    category: z.string().meta({ description: 'The error category', examples: [null] }),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description: 'Context about the error condition',
        examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    correlationId: z
      .uuid()
      .meta({
        description:
          'A unique identifier for the request. Include this value with any error reports or support tickets',
        examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
      }),
    errors: z
      .array(ErrorDetailSchema)
      .meta({ description: 'further information about the error', examples: [null] })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate',
        examples: ['An error occurred'],
      }),
    subCategory: z
      .string()
      .meta({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
    examples: [
      {
        message: 'Invalid input (details will vary based on the error)',
        correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
        category: 'VALIDATION_ERROR',
        links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
      },
    ],
  })

export type Error = z.infer<typeof ErrorSchema>

export const ObjectSchemaBatchReadRequestSchema = z
  .object({
    includeAssociationDefinitions: z
      .boolean()
      .meta({
        description: 'Indicates whether to include association definitions in the response.',
        examples: [null],
      }),
    includeAuditMetadata: z
      .boolean()
      .meta({
        description: 'Indicates whether to include audit metadata in the response.',
        examples: [null],
      }),
    includePropertyDefinitions: z
      .boolean()
      .meta({
        description: 'Indicates whether to include property definitions in the response.',
        examples: [null],
      }),
    inputs: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings representing the identifiers of the object schemas to be read.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ObjectSchemaBatchReadRequest = z.infer<typeof ObjectSchemaBatchReadRequestSchema>

export const OptionInputSchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'A description of the option.', examples: [null] })
      .exactOptional(),
    displayOrder: z
      .int32()
      .meta({
        description:
          'Options are shown in order starting with the lowest positive integer value. Values of -1 will cause the option to be displayed after any positive values.',
        examples: [null],
      }),
    hidden: z
      .boolean()
      .meta({ description: "Hidden options won't be shown in HubSpot.", examples: [null] }),
    label: z
      .string()
      .meta({
        description: 'A human-readable option label that will be shown in HubSpot.',
        examples: [null],
      }),
    value: z
      .string()
      .meta({
        description:
          'The internal value of the option, which must be used when setting the property value through the API.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type OptionInput = z.infer<typeof OptionInputSchema>

export const ObjectTypePropertyCreateSchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'A description of the property that will be shown as help text in HubSpot.',
        examples: [null],
      })
      .exactOptional(),
    displayOrder: z
      .int32()
      .meta({
        description:
          'The order that this property should be displayed in the HubSpot UI relative to other properties for this object type. Properties are displayed in order starting with the lowest positive integer value. A value of -1 will cause the property to be displayed **after** any positive values.',
        examples: [null],
      })
      .exactOptional(),
    externalOptionsReferenceType: z
      .string()
      .meta({
        description:
          'Specifies the reference type for external options associated with the property.',
        examples: [null],
      })
      .exactOptional(),
    fieldType: z
      .string()
      .meta({ description: 'Controls how the property appears in HubSpot.', examples: [null] }),
    formField: z
      .boolean()
      .meta({
        description: 'Whether the property can be used in a HubSpot form.',
        examples: [null],
      })
      .exactOptional(),
    groupName: z
      .string()
      .meta({ description: 'The name of the group this property belongs to.', examples: [null] })
      .exactOptional(),
    hasUniqueValue: z
      .boolean()
      .meta({
        description:
          "Whether or not the property's value must be unique. Once set, this can't be changed.",
        examples: [null],
      })
      .exactOptional(),
    hidden: z
      .boolean()
      .meta({ description: "Hidden options won't be shown in HubSpot.", examples: [null] })
      .exactOptional(),
    label: z
      .string()
      .meta({
        description: 'A human-readable property label that will be shown in HubSpot.',
        examples: [null],
      }),
    name: z
      .string()
      .meta({
        description:
          'The internal property name, which must be used when referencing the property from the API.',
        examples: [null],
      }),
    numberDisplayHint: z
      .enum(['currency', 'duration', 'formatted', 'percentage', 'probability', 'unformatted'])
      .meta({
        description: 'Controls how numeric properties are formatted in the HubSpot UI',
        examples: [null],
      })
      .exactOptional(),
    optionSortStrategy: z
      .enum(['ALPHABETICAL', 'DISPLAY_ORDER'])
      .meta({
        description: 'Controls how the property options will be sorted in the HubSpot UI.',
        examples: [null],
      })
      .exactOptional(),
    options: z
      .array(OptionInputSchema)
      .meta({
        description:
          'A list of available options for the property. This field is only required for enumerated properties.',
        examples: [null],
      })
      .exactOptional(),
    referencedObjectType: z
      .string()
      .meta({
        description:
          'Defines the options this property will return, e.g. OWNER would return name of users on the portal.',
        examples: [null],
      })
      .exactOptional(),
    searchableInGlobalSearch: z
      .boolean()
      .meta({
        description:
          'Allow users to search for information entered to this field (limited to 3 properties)',
        examples: [null],
      })
      .exactOptional(),
    showCurrencySymbol: z
      .boolean()
      .meta({
        description: 'Whether the property will display the currency symbol in the HubSpot UI.',
        examples: [null],
      })
      .exactOptional(),
    textDisplayHint: z
      .enum([
        'domain_name',
        'email',
        'ip_address',
        'multi_line',
        'phone_number',
        'physical_address',
        'postal_code',
        'unformatted_single_line',
      ])
      .meta({
        description: 'Controls how text properties are formatted in the HubSpot UI',
        examples: [null],
      })
      .exactOptional(),
    type: z
      .enum(['bool', 'date', 'datetime', 'enumeration', 'number', 'phone_number', 'string'])
      .meta({ description: 'The data type of the property.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type ObjectTypePropertyCreate = z.infer<typeof ObjectTypePropertyCreateSchema>

export const ObjectSchemaEggSchema = z
  .object({
    allowsSensitiveProperties: z
      .boolean()
      .meta({
        description:
          'Determines if the object type can include properties that are marked as sensitive.',
        examples: [null],
      }),
    associatedObjects: z
      .array(z.string().meta({ examples: [null] }))
      .meta({ description: 'Associations defined for this object type.', examples: [null] }),
    description: z
      .string()
      .meta({ description: 'A brief explanation of the object type.', examples: [null] })
      .exactOptional(),
    labels: ObjectTypeDefinitionLabelsSchema,
    name: z
      .string()
      .meta({
        description: 'A unique name for this object. For internal use only.',
        examples: [null],
      }),
    primaryDisplayProperty: z
      .string()
      .meta({
        description:
          'The name of the primary property for this object. This will be displayed as primary on the HubSpot record page for this object type.',
        examples: [null],
      })
      .exactOptional(),
    properties: z
      .array(ObjectTypePropertyCreateSchema)
      .meta({ description: 'Properties defined for this object type.', examples: [null] }),
    requiredProperties: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'The names of properties that should be **required** when creating an object of this type.',
        examples: [null],
      }),
    searchableProperties: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          "Names of properties that will be indexed for this object type in by HubSpot's product search.",
        examples: [null],
      }),
    secondaryDisplayProperties: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'The names of secondary properties for this object. These will be displayed as secondary on the HubSpot record page for this object type.',
        examples: [null],
      }),
    shouldCreateSameObjectAssociation: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether associations should be created between objects of the same type.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ObjectSchemaEgg = z.infer<typeof ObjectSchemaEggSchema>

export const ObjectTypeDefinitionSchema = z
  .object({
    allowsSensitiveProperties: z
      .boolean()
      .meta({
        description:
          'Indicates whether the object type allows properties that contain sensitive data.',
        examples: [null],
      }),
    archived: z
      .boolean()
      .meta({ description: 'Indicates whether the object type is archived.', examples: [null] }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the object type was created.', examples: [null] })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'A description of the object type.', examples: [null] })
      .exactOptional(),
    fullyQualifiedName: z
      .string()
      .meta({
        description: 'An assigned unique ID for the object, including portal ID and object name.',
        examples: [null],
      }),
    id: z
      .string()
      .meta({
        description:
          'A unique ID for this object type. Will be defined as {meta-type}-{unique ID}.',
        examples: [null],
      }),
    labels: ObjectTypeDefinitionLabelsSchema,
    name: z
      .string()
      .meta({
        description: 'A unique name for this object. For internal use only.',
        examples: [null],
      }),
    objectTypeId: z
      .string()
      .meta({ description: 'A unique identifier for the object type.', examples: [null] }),
    portalId: z
      .int32()
      .meta({
        description: 'The ID of the account that this object type is specific to.',
        examples: [null],
      })
      .exactOptional(),
    primaryDisplayProperty: z
      .string()
      .meta({
        description:
          'The name of the primary property for this object. This will be displayed as primary on the HubSpot record page for this object type.',
        examples: [null],
      })
      .exactOptional(),
    requiredProperties: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'The names of properties that should be **required** when creating an object of this type.',
        examples: [null],
      }),
    searchableProperties: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          "Names of properties that will be indexed for this object type in by HubSpot's product search.",
        examples: [null],
      }),
    secondaryDisplayProperties: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'The names of secondary properties for this object. These will be displayed as secondary on the HubSpot record page for this object type.',
        examples: [null],
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the object type was last updated.', examples: [null] })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type ObjectTypeDefinition = z.infer<typeof ObjectTypeDefinitionSchema>

export const ObjectTypeDefinitionPatchSchema = z
  .object({
    allowsSensitiveProperties: z
      .boolean()
      .meta({
        description:
          'Determines if the object type can include properties that are marked as sensitive.',
        examples: [null],
      })
      .exactOptional(),
    clearDescription: z
      .boolean()
      .meta({
        description: 'Indicates whether the description of the object type should be cleared.',
        examples: [null],
      }),
    description: z
      .string()
      .meta({ description: 'A brief explanation of the object type.', examples: [null] })
      .exactOptional(),
    labels: ObjectTypeDefinitionLabelsSchema.exactOptional(),
    primaryDisplayProperty: z
      .string()
      .meta({
        description:
          'The name of the primary property for this object. This will be displayed as primary on the HubSpot record page for this object type.',
        examples: [null],
      })
      .exactOptional(),
    requiredProperties: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'The names of properties that should be **required** when creating an object of this type.',
        examples: [null],
      })
      .exactOptional(),
    restorable: z
      .boolean()
      .meta({
        description: 'Specifies if the object type can be restored after being deleted.',
        examples: [null],
      })
      .exactOptional(),
    searchableProperties: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          "Names of properties that will be indexed for this object type in by HubSpot's product search.",
        examples: [null],
      })
      .exactOptional(),
    secondaryDisplayProperties: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'The names of secondary properties for this object. These will be displayed as secondary on the HubSpot record page for this object type.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type ObjectTypeDefinitionPatch = z.infer<typeof ObjectTypeDefinitionPatchSchema>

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
  query: z.object({
    archived: z
      .stringbool()
      .default(false)
      .meta({ examples: [null] })
      .exactOptional(),
    includeAssociationDefinitions: z
      .stringbool()
      .default(true)
      .meta({ examples: [null] })
      .exactOptional(),
    includeAuditMetadata: z
      .stringbool()
      .default(true)
      .meta({ examples: [null] })
      .exactOptional(),
    includePropertyDefinitions: z
      .stringbool()
      .default(true)
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: CollectionResponseObjectSchemaNoPagingSchema,
})

export const postCrmObjectSchemas202609SchemasHandler = defineHandler({
  json: ObjectSchemaEggSchema,
  response: ObjectSchemaSchema,
})

export const postCrmObjectSchemas202609SchemasBatchReadHandler = defineHandler({
  json: ObjectSchemaBatchReadRequestSchema,
  response: CollectionResponseObjectSchemaNoPagingSchema,
})

export const getCrmObjectSchemas202609SchemasObjectTypeHandler = defineHandler({
  param: z.object({ objectType: z.string().meta({ examples: [null] }) }),
  query: z.object({
    includeAssociationDefinitions: z
      .stringbool()
      .default(true)
      .meta({ examples: [null] })
      .exactOptional(),
    includeAuditMetadata: z
      .stringbool()
      .default(true)
      .meta({ examples: [null] })
      .exactOptional(),
    includePropertyDefinitions: z
      .stringbool()
      .default(true)
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: ObjectSchemaSchema,
})

export const deleteCrmObjectSchemas202609SchemasObjectTypeHandler = defineHandler({
  param: z.object({ objectType: z.string().meta({ examples: [null] }) }),
  query: z.object({
    archived: z
      .stringbool()
      .default(false)
      .meta({ examples: [null] })
      .exactOptional(),
  }),
})

export const patchCrmObjectSchemas202609SchemasObjectTypeHandler = defineHandler({
  param: z.object({ objectType: z.string().meta({ examples: [null] }) }),
  json: ObjectTypeDefinitionPatchSchema,
  response: ObjectTypeDefinitionSchema,
})

export const postCrmObjectSchemas202609SchemasObjectTypeAssociationsHandler = defineHandler({
  param: z.object({ objectType: z.string().meta({ examples: [null] }) }),
  json: AssociationDefinitionEggSchema,
  response: AssociationDefinitionSchema,
})

export const deleteCrmObjectSchemas202609SchemasObjectTypeAssociationsAssociationIdentifierHandler =
  defineHandler({
    param: z.object({
      associationIdentifier: z.string().meta({ examples: [null] }),
      objectType: z.string().meta({ examples: [null] }),
    }),
  })
