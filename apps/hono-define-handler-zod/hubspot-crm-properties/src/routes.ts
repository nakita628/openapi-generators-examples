import { defineHandler } from 'hono/factory'
import * as z from 'zod'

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

export const PropertyCreateSchema = z
  .object({
    calculationFormula: z
      .string()
      .meta({
        description: 'Represents a formula that is used to compute a calculated property.',
        examples: [null],
      })
      .exactOptional(),
    currencyPropertyName: z
      .string()
      .meta({
        description: 'A string representing the name of the currency property.',
        examples: [null],
      })
      .exactOptional(),
    dataSensitivity: z
      .enum(['highly_sensitive', 'non_sensitive', 'sensitive'])
      .meta({
        description:
          'Indicates the sensitivity level of the property, with options: highly_sensitive, non_sensitive, or sensitive.',
        examples: [null],
      })
      .exactOptional(),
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
          'Properties are displayed in order starting with the lowest positive integer value. Values of -1 will cause the property to be displayed after any positive values.',
        examples: [null],
      })
      .exactOptional(),
    externalOptions: z
      .boolean()
      .meta({
        description:
          "Applicable only for 'enumeration' type properties.  Should be set to true in conjunction with a 'referencedObjectType' of 'OWNER'.  Otherwise false.",
        examples: [null],
      })
      .exactOptional(),
    fieldType: z
      .enum([
        'booleancheckbox',
        'calculation_equation',
        'checkbox',
        'date',
        'file',
        'html',
        'number',
        'phonenumber',
        'radio',
        'select',
        'text',
        'textarea',
      ])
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
      .meta({
        description: "If true, the property won't be visible and can't be used in HubSpot.",
        examples: [null],
      })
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
          'The internal property name, which must be used when referencing the property via the API.',
        examples: [null],
      }),
    numberDisplayHint: z
      .enum(['currency', 'duration', 'formatted', 'percentage', 'probability', 'unformatted'])
      .meta({
        description:
          "A string providing a hint on how to display numbers. Valid values include 'unformatted', 'formatted', 'currency', 'percentage', 'duration', 'probability'.",
        examples: [null],
      })
      .exactOptional(),
    options: z
      .array(OptionInputSchema)
      .meta({
        description:
          'A list of valid options for the property. This field is required for enumerated properties.',
        examples: [null],
      })
      .exactOptional(),
    referencedObjectType: z
      .string()
      .meta({
        description:
          "Should be set to 'OWNER' when 'externalOptions' is true, which causes the property to dynamically pull option values from the current HubSpot users.",
        examples: [null],
      })
      .exactOptional(),
    showCurrencySymbol: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether to show the currency symbol for currency fields.',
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
          "A string providing a hint on how to display text. Valid values include 'unformatted_single_line', 'multi_line', 'email', 'phone_number', 'domain_name', 'ip_address', 'physical_address', 'postal_code'.",
        examples: [null],
      })
      .exactOptional(),
    type: z
      .enum(['bool', 'date', 'datetime', 'enumeration', 'number', 'phone_number', 'string'])
      .meta({ description: 'The data type of the property.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type PropertyCreate = z.infer<typeof PropertyCreateSchema>

export const BatchInputPropertyCreateSchema = z
  .object({
    inputs: z
      .array(PropertyCreateSchema)
      .meta({
        description:
          'An array of PropertyCreate objects, each representing a property to be created. This field is required.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchInputPropertyCreate = z.infer<typeof BatchInputPropertyCreateSchema>

export const PropertyNameSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'The name of the property to read or modify.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type PropertyName = z.infer<typeof PropertyNameSchema>

export const BatchInputPropertyNameSchema = z
  .object({
    inputs: z
      .array(PropertyNameSchema)
      .meta({
        description:
          'An array of property names to be processed in the batch operation. Each item in the array is a reference to a PropertyName object.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchInputPropertyName = z.infer<typeof BatchInputPropertyNameSchema>

export const BatchReadInputPropertyNameSchema = z
  .object({
    archived: z
      .boolean()
      .meta({ description: 'Specifies whether the property is archived.', examples: [null] }),
    dataSensitivity: z
      .enum(['highly_sensitive', 'non_sensitive', 'sensitive'])
      .meta({
        description:
          "Indicates the sensitivity level of the data, such as 'non_sensitive', 'sensitive', or 'highly_sensitive'.",
        examples: [null],
      }),
    inputs: z
      .array(PropertyNameSchema)
      .meta({
        description:
          'An array of property names to be included in the batch read operation. Each item in the array is a reference to a PropertyName object.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchReadInputPropertyName = z.infer<typeof BatchReadInputPropertyNameSchema>

export const PropertyModificationMetadataSchema = z
  .object({
    archivable: z
      .boolean()
      .meta({ description: 'Specifies whether the property can be archived.', examples: [null] }),
    readOnlyDefinition: z
      .boolean()
      .meta({
        description:
          "Indicates whether the property's definition is read-only and cannot be modified.",
        examples: [null],
      }),
    readOnlyOptions: z
      .boolean()
      .meta({
        description:
          "Indicates whether the property's options are read-only and cannot be modified.",
        examples: [null],
      })
      .exactOptional(),
    readOnlyValue: z
      .boolean()
      .meta({
        description: "Indicates whether the property's value is read-only and cannot be modified.",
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
        description: 'Represents a formula that is used to compute a calculated property.',
        examples: [null],
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp when the property was created, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    createdUserId: z
      .string()
      .meta({
        description:
          'The internal user ID of the user who created the property in HubSpot. This field may not exist if the property was created outside of HubSpot.',
        examples: [null],
      })
      .exactOptional(),
    currencyPropertyName: z
      .string()
      .meta({
        description:
          'The name of the currency property associated with this property, if applicable.',
        examples: [null],
      })
      .exactOptional(),
    dataSensitivity: z
      .enum(['highly_sensitive', 'non_sensitive', 'sensitive'])
      .meta({
        description:
          "The sensitivity level of the data. Valid values include 'non_sensitive', 'sensitive', and 'highly_sensitive'.",
        examples: [null],
      })
      .exactOptional(),
    dateDisplayHint: z
      .enum(['absolute', 'absolute_with_relative', 'time_since', 'time_until'])
      .meta({
        description:
          "Indicates how date values should be displayed, with options such as 'absolute', 'absolute_with_relative', 'time_since', or 'time_until'.",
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
          'Properties are shown in order, starting with the lowest positive integer value.',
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
      .meta({
        description:
          "Whether or not the property will be hidden from the HubSpot UI. It's recommended this be set to false for custom properties.",
        examples: [false],
      })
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
          "A hint for displaying number properties. Valid values include 'unformatted', 'formatted', 'currency', 'percentage', 'duration', and 'probability'.",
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
          'An array of categories indicating the sensitivity of the data contained in the property.',
        examples: [null],
      })
      .exactOptional(),
    showCurrencySymbol: z
      .boolean()
      .meta({
        description:
          'Whether or not the property will display the currency symbol set in the account settings.',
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
          "A hint for displaying text properties. Valid values include 'unformatted_single_line', 'multi_line', 'email', 'phone_number', 'domain_name', 'ip_address', 'physical_address', and 'postal_code'.",
        examples: [null],
      })
      .exactOptional(),
    type: z.string().meta({ description: 'The property data type.', examples: [null] }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp when the property was last updated, in ISO 8601 format.',
        examples: [null],
      })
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

export const BatchResponsePropertySchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp indicating when the batch operation was completed.',
        examples: [null],
      }),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A collection of URLs linking to documentation or resources related to the batch operation.',
        examples: [null],
      })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp indicating when the batch operation was requested.',
        examples: [null],
      })
      .exactOptional(),
    results: z
      .array(PropertySchema)
      .meta({
        description:
          'An array of Property objects representing the results of the batch operation.',
        examples: [null],
      }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp indicating when the batch operation began processing.',
        examples: [null],
      }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({
        description:
          'The current status of the batch operation, with possible values being CANCELED, COMPLETE, PENDING, or PROCESSING.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchResponseProperty = z.infer<typeof BatchResponsePropertySchema>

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

export const StandardErrorSchema = z
  .object({
    category: z.string().meta({ description: 'The main category of the error.', examples: [null] }),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description: 'Additional context-specific information related to the error.',
        examples: [null],
      }),
    errors: z
      .array(ErrorDetailSchema)
      .meta({ description: 'The detailed error objects.', examples: [null] }),
    id: z
      .string()
      .meta({ description: 'A unique ID for the error instance.', examples: [null] })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description: 'URLs linking to documentation or resources associated with the error.',
        examples: [null],
      }),
    message: z
      .string()
      .meta({
        description: 'A human-readable string describing the error and possible remediation steps.',
        examples: [null],
      }),
    status: z
      .string()
      .meta({ description: 'The HTTP status code associated with the error.', examples: [null] }),
    subCategory: z
      .object({})
      .meta({
        description: 'A more specific error category within each main category.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a standard error response in the HubSpot API, providing detailed information about an error that occurred during an API request.',
    examples: [null],
  })

export type StandardError = z.infer<typeof StandardErrorSchema>

export const BatchResponsePropertyWithErrorsSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the batch operation was completed, in ISO 8601 format.',
        examples: [null],
      }),
    errors: z
      .array(StandardErrorSchema)
      .meta({
        description:
          'An array of errors encountered during the batch operation, each represented by a StandardError object.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to their associated URIs, providing additional information or actions related to the batch operation.',
        examples: [null],
      })
      .exactOptional(),
    numErrors: z
      .int32()
      .meta({
        description: 'The number of errors encountered during the batch operation.',
        examples: [null],
      })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    results: z
      .array(PropertySchema)
      .meta({
        description: 'An array of properties that were processed in the batch operation.',
        examples: [null],
      }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the batch operation started, in ISO 8601 format.',
        examples: [null],
      }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({
        description:
          "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchResponsePropertyWithErrors = z.infer<typeof BatchResponsePropertyWithErrorsSchema>

export const PropertyGroupSchema = z
  .object({
    archived: z
      .boolean()
      .meta({ description: 'Indicates whether the property group is archived.', examples: [null] }),
    displayOrder: z
      .int32()
      .meta({
        description:
          'Property groups are displayed in order starting with the lowest positive integer value. Values of -1 will cause the property group to be displayed after any positive values.',
        examples: [null],
      })
      .exactOptional(),
    label: z
      .string()
      .meta({
        description: 'A human-readable label that will be shown in HubSpot.',
        examples: [null],
      }),
    name: z
      .string()
      .meta({
        description:
          'The internal property group name, which must be used when referencing the property group via the API.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PropertyGroup = z.infer<typeof PropertyGroupSchema>

export const CollectionResponsePropertyGroupNoPagingSchema = z
  .object({
    results: z
      .array(PropertyGroupSchema)
      .meta({
        description:
          'An array of property groups, where each group is represented by a PropertyGroup object.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponsePropertyGroupNoPaging = z.infer<
  typeof CollectionResponsePropertyGroupNoPagingSchema
>

export const CollectionResponsePropertyNoPagingSchema = z
  .object({
    results: z
      .array(PropertySchema)
      .meta({
        description:
          'An array of Property objects, each representing a specific property associated with the object type. This array contains the details of each property such as name, label, type, and other metadata.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponsePropertyNoPaging = z.infer<
  typeof CollectionResponsePropertyNoPagingSchema
>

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

export const PropertyGroupCreateSchema = z
  .object({
    displayOrder: z
      .int32()
      .meta({
        description:
          'Property groups are displayed in order starting with the lowest positive integer value. Values of -1 will cause the property group to be displayed after any positive values.',
        examples: [null],
      })
      .exactOptional(),
    label: z
      .string()
      .meta({
        description: 'A human-readable label that will be shown in HubSpot.',
        examples: [null],
      }),
    name: z
      .string()
      .meta({
        description:
          'The internal property group name, which must be used when referencing the property group via the API.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PropertyGroupCreate = z.infer<typeof PropertyGroupCreateSchema>

export const PropertyGroupUpdateSchema = z
  .object({
    displayOrder: z
      .int32()
      .meta({
        description:
          'Property groups are displayed in order starting with the lowest positive integer value. Values of -1 will cause the property group to be displayed after any positive values.',
        examples: [null],
      })
      .exactOptional(),
    label: z
      .string()
      .meta({
        description: 'A human-readable label that will be shown in HubSpot.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PropertyGroupUpdate = z.infer<typeof PropertyGroupUpdateSchema>

export const PropertyUpdateSchema = z
  .object({
    calculationFormula: z
      .string()
      .meta({
        description: 'Represents a formula that is used to compute a calculated property.',
        examples: [null],
      })
      .exactOptional(),
    currencyPropertyName: z
      .string()
      .meta({
        description:
          'A string specifying the name of the property that holds the currency information, applicable when showCurrencySymbol is true.',
        examples: [null],
      })
      .exactOptional(),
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
          'Properties are displayed in order starting with the lowest positive integer value. Values of -1 will cause the Property to be displayed after any positive values.',
        examples: [null],
      })
      .exactOptional(),
    fieldType: z
      .enum([
        'booleancheckbox',
        'calculation_equation',
        'checkbox',
        'date',
        'file',
        'html',
        'number',
        'phonenumber',
        'radio',
        'select',
        'text',
        'textarea',
      ])
      .meta({ description: 'Controls how the property appears in HubSpot.', examples: [null] })
      .exactOptional(),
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
      })
      .exactOptional(),
    hidden: z
      .boolean()
      .meta({
        description: "If true, the property won't be visible and can't be used in HubSpot.",
        examples: [null],
      })
      .exactOptional(),
    label: z
      .string()
      .meta({
        description: 'A human-readable property label that will be shown in HubSpot.',
        examples: [null],
      })
      .exactOptional(),
    numberDisplayHint: z
      .enum(['currency', 'duration', 'formatted', 'percentage', 'probability', 'unformatted'])
      .meta({
        description:
          "A string providing a hint for displaying number values. Valid values include 'unformatted', 'formatted', 'currency', 'percentage', 'duration', and 'probability'.",
        examples: [null],
      })
      .exactOptional(),
    options: z
      .array(OptionInputSchema)
      .meta({ description: 'A list of valid options for the property.', examples: [null] })
      .exactOptional(),
    showCurrencySymbol: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether to display a currency symbol for number fields formatted as currency.',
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
          "A string providing a hint for displaying text values. Valid values include 'unformatted_single_line', 'multi_line', 'email', 'phone_number', 'domain_name', 'ip_address', 'physical_address', and 'postal_code'.",
        examples: [null],
      })
      .exactOptional(),
    type: z
      .enum(['bool', 'date', 'datetime', 'enumeration', 'number', 'phone_number', 'string'])
      .meta({ description: 'The data type of the property.', examples: [null] })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PropertyUpdate = z.infer<typeof PropertyUpdateSchema>

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: {
        automation: '',
        'cpq.price_books.read': '',
        'cpq.price_books.write': '',
        'cpq.quotes.read': '',
        'cpq.quotes.write': '',
        'crm.objects.appointments.read': '',
        'crm.objects.appointments.sensitive.read.v2': '',
        'crm.objects.appointments.sensitive.write.v2': '',
        'crm.objects.appointments.write': '',
        'crm.objects.calls.read': '',
        'crm.objects.calls.write': '',
        'crm.objects.carts.read': '',
        'crm.objects.carts.write': '',
        'crm.objects.commercepayments.write': '',
        'crm.objects.companies.highly_sensitive.read.v2': '',
        'crm.objects.companies.highly_sensitive.write.v2': '',
        'crm.objects.companies.read': '',
        'crm.objects.companies.sensitive.read.v2': '',
        'crm.objects.companies.sensitive.write.v2': '',
        'crm.objects.companies.write': '',
        'crm.objects.contacts.highly_sensitive.read.v2': '',
        'crm.objects.contacts.highly_sensitive.write.v2': '',
        'crm.objects.contacts.read': '',
        'crm.objects.contacts.sensitive.read.v2': '',
        'crm.objects.contacts.sensitive.write.v2': '',
        'crm.objects.contacts.write': '',
        'crm.objects.contracts.read': '',
        'crm.objects.courses.read': '',
        'crm.objects.courses.write': '',
        'crm.objects.custom.highly_sensitive.read.v2': '',
        'crm.objects.custom.highly_sensitive.write.v2': '',
        'crm.objects.custom.read': '',
        'crm.objects.custom.sensitive.read.v2': '',
        'crm.objects.custom.sensitive.write.v2': '',
        'crm.objects.custom.write': '',
        'crm.objects.deals.highly_sensitive.read.v2': '',
        'crm.objects.deals.highly_sensitive.write.v2': '',
        'crm.objects.deals.read': '',
        'crm.objects.deals.sensitive.read.v2': '',
        'crm.objects.deals.sensitive.write.v2': '',
        'crm.objects.deals.write': '',
        'crm.objects.emails.read': '',
        'crm.objects.emails.write': '',
        'crm.objects.feedback_submissions.read': '',
        'crm.objects.forecasts.read': '',
        'crm.objects.goals.read': '',
        'crm.objects.goals.write': '',
        'crm.objects.invoices.read': '',
        'crm.objects.invoices.write': '',
        'crm.objects.leads.read': '',
        'crm.objects.leads.write': '',
        'crm.objects.line_items.read': '',
        'crm.objects.line_items.write': '',
        'crm.objects.listings.read': '',
        'crm.objects.listings.write': '',
        'crm.objects.marketing_events.read': '',
        'crm.objects.marketing_events.write': '',
        'crm.objects.meetings.read': '',
        'crm.objects.meetings.write': '',
        'crm.objects.notes.read': '',
        'crm.objects.notes.write': '',
        'crm.objects.orders.read': '',
        'crm.objects.orders.write': '',
        'crm.objects.owners.read': '',
        'crm.objects.products.write': '',
        'crm.objects.projects.highly_sensitive.read': '',
        'crm.objects.projects.highly_sensitive.write': '',
        'crm.objects.projects.read': '',
        'crm.objects.projects.sensitive.read': '',
        'crm.objects.projects.sensitive.write': '',
        'crm.objects.projects.write': '',
        'crm.objects.quotes.read': '',
        'crm.objects.quotes.write': '',
        'crm.objects.services.read': '',
        'crm.objects.services.write': '',
        'crm.objects.subscriptions.read': '',
        'crm.objects.subscriptions.write': '',
        'crm.objects.tasks.read': '',
        'crm.objects.tasks.write': '',
        'crm.objects.tickets.highly_sensitive.read': '',
        'crm.objects.tickets.highly_sensitive.write': '',
        'crm.objects.tickets.read': '',
        'crm.objects.tickets.sensitive.read': '',
        'crm.objects.tickets.sensitive.write': '',
        'crm.objects.tickets.write': '',
        'crm.objects.users.read': '',
        'crm.objects.users.write': '',
        'crm.pipelines.approval.read': '',
        'crm.pipelines.orders.read': '',
        'crm.pipelines.orders.write': '',
        'crm.schemas.appointments.read': '',
        'crm.schemas.appointments.write': '',
        'crm.schemas.calls.read': '',
        'crm.schemas.calls.write': '',
        'crm.schemas.carts.read': '',
        'crm.schemas.carts.write': '',
        'crm.schemas.commercepayments.read': '',
        'crm.schemas.commercepayments.write': '',
        'crm.schemas.companies.read': '',
        'crm.schemas.companies.write': '',
        'crm.schemas.contacts.read': '',
        'crm.schemas.contacts.write': '',
        'crm.schemas.contracts.read': '',
        'crm.schemas.contracts.write': '',
        'crm.schemas.courses.read': '',
        'crm.schemas.courses.write': '',
        'crm.schemas.custom.read': '',
        'crm.schemas.custom.write': '',
        'crm.schemas.deals.read': '',
        'crm.schemas.deals.write': '',
        'crm.schemas.emails.read': '',
        'crm.schemas.emails.write': '',
        'crm.schemas.forecasts.read': '',
        'crm.schemas.invoices.read': '',
        'crm.schemas.invoices.write': '',
        'crm.schemas.line_items.read': '',
        'crm.schemas.listings.read': '',
        'crm.schemas.listings.write': '',
        'crm.schemas.meetings.read': '',
        'crm.schemas.meetings.write': '',
        'crm.schemas.notes.read': '',
        'crm.schemas.notes.write': '',
        'crm.schemas.orders.read': '',
        'crm.schemas.orders.write': '',
        'crm.schemas.projects.read': '',
        'crm.schemas.projects.write': '',
        'crm.schemas.quotes.read': '',
        'crm.schemas.quotes.write': '',
        'crm.schemas.services.read': '',
        'crm.schemas.services.write': '',
        'crm.schemas.subscriptions.read': '',
        'crm.schemas.subscriptions.write': '',
        'crm.schemas.tasks.read': '',
        'crm.schemas.tasks.write': '',
        'crm.schemas.tickets.read': '',
        'crm.schemas.tickets.write': '',
        'e-commerce': '',
        'media_bridge.read': '',
        'tickets.highly_sensitive.v2': '',
        'tickets.sensitive.v2': '',
        'workflows.read': '',
        'workflows.write': '',
      },
    },
  },
  'x-hubspot-app-availability': {
    automation: { portal: ['public', 'private'], developer: false },
    'cpq.price_books.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'cpq.price_books.write': { portal: ['public', 'private'], developer: false },
    'cpq.quotes.read': { portal: ['public'], user: ['public'], developer: false },
    'cpq.quotes.write': { portal: ['public'], user: ['public'], developer: false },
    'crm.objects.appointments.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.appointments.sensitive.read.v2': { portal: ['private'], developer: false },
    'crm.objects.appointments.sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.appointments.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.calls.read': { user: ['public', 'private'], developer: false },
    'crm.objects.calls.write': { user: ['public', 'private'], developer: false },
    'crm.objects.carts.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.carts.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.commercepayments.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.companies.highly_sensitive.read.v2': { portal: ['private'], developer: false },
    'crm.objects.companies.highly_sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.companies.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: true,
    },
    'crm.objects.companies.sensitive.read.v2': { portal: ['private'], developer: false },
    'crm.objects.companies.sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.companies.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.contacts.highly_sensitive.read.v2': { portal: ['private'], developer: false },
    'crm.objects.contacts.highly_sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.contacts.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: true,
    },
    'crm.objects.contacts.sensitive.read.v2': { portal: ['private'], developer: false },
    'crm.objects.contacts.sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.contacts.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.contracts.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.courses.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.courses.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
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
    'crm.objects.deals.highly_sensitive.read.v2': { portal: ['private'], developer: false },
    'crm.objects.deals.highly_sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.deals.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: true,
    },
    'crm.objects.deals.sensitive.read.v2': { portal: ['private'], developer: false },
    'crm.objects.deals.sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.deals.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.emails.read': { user: ['public', 'private'], developer: false },
    'crm.objects.emails.write': { user: ['public', 'private'], developer: false },
    'crm.objects.feedback_submissions.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.forecasts.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.goals.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.goals.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.invoices.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.invoices.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.leads.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.leads.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.line_items.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.line_items.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.listings.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.listings.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.marketing_events.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.marketing_events.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.meetings.read': { user: ['public', 'private'], developer: false },
    'crm.objects.meetings.write': { user: ['public', 'private'], developer: false },
    'crm.objects.notes.read': { user: ['public', 'private'], developer: false },
    'crm.objects.notes.write': { user: ['public', 'private'], developer: false },
    'crm.objects.orders.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.orders.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.owners.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: true,
    },
    'crm.objects.products.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.projects.highly_sensitive.read': { portal: ['private'], developer: false },
    'crm.objects.projects.highly_sensitive.write': { portal: ['private'], developer: false },
    'crm.objects.projects.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.projects.sensitive.read': { portal: ['private'], developer: false },
    'crm.objects.projects.sensitive.write': { portal: ['private'], developer: false },
    'crm.objects.projects.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.quotes.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.quotes.write': { portal: ['public', 'private'], developer: false },
    'crm.objects.services.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.services.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.subscriptions.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.subscriptions.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.tasks.read': { user: ['public', 'private'], developer: false },
    'crm.objects.tasks.write': { user: ['public', 'private'], developer: false },
    'crm.objects.tickets.highly_sensitive.read': { user: ['public', 'private'], developer: false },
    'crm.objects.tickets.highly_sensitive.write': { user: ['public', 'private'], developer: false },
    'crm.objects.tickets.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.tickets.sensitive.read': { user: ['public', 'private'], developer: false },
    'crm.objects.tickets.sensitive.write': { user: ['public', 'private'], developer: false },
    'crm.objects.tickets.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.users.read': { portal: ['public', 'private'], developer: false },
    'crm.objects.users.write': { portal: ['public', 'private'], developer: false },
    'crm.pipelines.approval.read': { portal: ['public', 'private'], developer: false },
    'crm.pipelines.orders.read': { portal: ['public', 'private'], developer: false },
    'crm.pipelines.orders.write': { portal: ['public', 'private'], developer: false },
    'crm.schemas.appointments.read': { portal: ['public', 'private'], developer: false },
    'crm.schemas.appointments.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.schemas.calls.read': { user: ['public', 'private'], developer: false },
    'crm.schemas.calls.write': { user: ['public', 'private'], developer: false },
    'crm.schemas.carts.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.schemas.carts.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.schemas.commercepayments.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.schemas.commercepayments.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.schemas.companies.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: true,
    },
    'crm.schemas.companies.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.schemas.contacts.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: true,
    },
    'crm.schemas.contacts.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.schemas.contracts.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.schemas.contracts.write': { user: ['public', 'private'], developer: false },
    'crm.schemas.courses.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.schemas.courses.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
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
    'crm.schemas.deals.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: true,
    },
    'crm.schemas.deals.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.schemas.emails.read': { user: ['public', 'private'], developer: false },
    'crm.schemas.emails.write': { user: ['public', 'private'], developer: false },
    'crm.schemas.forecasts.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.schemas.invoices.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.schemas.invoices.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.schemas.line_items.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.schemas.listings.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.schemas.listings.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.schemas.meetings.read': { user: ['public', 'private'], developer: false },
    'crm.schemas.meetings.write': { user: ['public', 'private'], developer: false },
    'crm.schemas.notes.read': { user: ['public', 'private'], developer: false },
    'crm.schemas.notes.write': { user: ['public', 'private'], developer: false },
    'crm.schemas.orders.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.schemas.orders.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.schemas.projects.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.schemas.projects.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.schemas.quotes.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.schemas.quotes.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.schemas.services.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.schemas.services.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.schemas.subscriptions.read': { portal: ['public', 'private'], developer: false },
    'crm.schemas.subscriptions.write': { portal: ['public', 'private'], developer: false },
    'crm.schemas.tasks.read': { user: ['public', 'private'], developer: false },
    'crm.schemas.tasks.write': { user: ['public', 'private'], developer: false },
    'crm.schemas.tickets.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.schemas.tickets.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'e-commerce': { portal: ['public', 'private'], developer: false },
    'media_bridge.read': { portal: ['public', 'private'], developer: false },
    'tickets.highly_sensitive.v2': { portal: ['private'], developer: false },
    'tickets.sensitive.v2': { portal: ['private'], developer: false },
    'workflows.read': { user: ['public', 'private'], developer: false },
    'workflows.write': { user: ['public', 'private'], developer: false },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const getCrmProperties202609ObjectTypeHandler = defineHandler({
  param: z.object({ objectType: z.string().meta({ examples: [null] }) }),
  query: z.object({
    archived: z
      .stringbool()
      .default(false)
      .meta({ examples: [null] })
      .exactOptional(),
    dataSensitivity: z
      .enum(['highly_sensitive', 'non_sensitive', 'sensitive'])
      .default('non_sensitive')
      .meta({ examples: [null] })
      .exactOptional(),
    locale: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    properties: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: CollectionResponsePropertyNoPagingSchema,
})

export const postCrmProperties202609ObjectTypeHandler = defineHandler({
  param: z.object({ objectType: z.string().meta({ examples: [null] }) }),
  json: PropertyCreateSchema,
  response: PropertySchema,
})

export const postCrmProperties202609ObjectTypeBatchArchiveHandler = defineHandler({
  param: z.object({ objectType: z.string().meta({ examples: [null] }) }),
  json: BatchInputPropertyNameSchema,
})

export const postCrmProperties202609ObjectTypeBatchCreateHandler = defineHandler({
  param: z.object({ objectType: z.string().meta({ examples: [null] }) }),
  json: BatchInputPropertyCreateSchema,
  response: z.union([BatchResponsePropertySchema, BatchResponsePropertyWithErrorsSchema]),
})

export const postCrmProperties202609ObjectTypeBatchReadHandler = defineHandler({
  param: z.object({ objectType: z.string().meta({ examples: [null] }) }),
  query: z.object({
    locale: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  json: BatchReadInputPropertyNameSchema,
  response: z.union([BatchResponsePropertySchema, BatchResponsePropertyWithErrorsSchema]),
})

export const getCrmProperties202609ObjectTypeGroupsHandler = defineHandler({
  param: z.object({ objectType: z.string().meta({ examples: [null] }) }),
  query: z.object({
    locale: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: CollectionResponsePropertyGroupNoPagingSchema,
})

export const postCrmProperties202609ObjectTypeGroupsHandler = defineHandler({
  param: z.object({ objectType: z.string().meta({ examples: [null] }) }),
  json: PropertyGroupCreateSchema,
  response: PropertyGroupSchema,
})

export const getCrmProperties202609ObjectTypeGroupsGroupNameHandler = defineHandler({
  param: z.object({
    groupName: z.string().meta({ examples: [null] }),
    objectType: z.string().meta({ examples: [null] }),
  }),
  query: z.object({
    locale: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: PropertyGroupSchema,
})

export const deleteCrmProperties202609ObjectTypeGroupsGroupNameHandler = defineHandler({
  param: z.object({
    groupName: z.string().meta({ examples: [null] }),
    objectType: z.string().meta({ examples: [null] }),
  }),
})

export const patchCrmProperties202609ObjectTypeGroupsGroupNameHandler = defineHandler({
  param: z.object({
    groupName: z.string().meta({ examples: [null] }),
    objectType: z.string().meta({ examples: [null] }),
  }),
  json: PropertyGroupUpdateSchema,
  response: PropertyGroupSchema,
})

export const getCrmProperties202609ObjectTypePropertyNameHandler = defineHandler({
  param: z.object({
    objectType: z.string().meta({ examples: [null] }),
    propertyName: z.string().meta({ examples: [null] }),
  }),
  query: z.object({
    archived: z
      .stringbool()
      .default(false)
      .meta({ examples: [null] })
      .exactOptional(),
    dataSensitivity: z
      .enum(['highly_sensitive', 'non_sensitive', 'sensitive'])
      .default('non_sensitive')
      .meta({ examples: [null] })
      .exactOptional(),
    locale: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    properties: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: PropertySchema,
})

export const deleteCrmProperties202609ObjectTypePropertyNameHandler = defineHandler({
  param: z.object({
    objectType: z.string().meta({ examples: [null] }),
    propertyName: z.string().meta({ examples: [null] }),
  }),
})

export const patchCrmProperties202609ObjectTypePropertyNameHandler = defineHandler({
  param: z.object({
    objectType: z.string().meta({ examples: [null] }),
    propertyName: z.string().meta({ examples: [null] }),
  }),
  json: PropertyUpdateSchema,
  response: PropertySchema,
})
