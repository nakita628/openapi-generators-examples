import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const OptionInputSchema = v.pipe(
  v.object({
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('A description of the option.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    displayOrder: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Options are shown in order starting with the lowest positive integer value. Values of -1 will cause the option to be displayed after any positive values.',
      ),
      v.metadata({ examples: [null] }),
    ),
    hidden: v.pipe(
      v.boolean(),
      v.description("Hidden options won't be shown in HubSpot."),
      v.metadata({ examples: [null] }),
    ),
    label: v.pipe(
      v.string(),
      v.description('A human-readable option label that will be shown in HubSpot.'),
      v.metadata({ examples: [null] }),
    ),
    value: v.pipe(
      v.string(),
      v.description(
        'The internal value of the option, which must be used when setting the property value through the API.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type OptionInput = v.InferOutput<typeof OptionInputSchema>

export const PropertyCreateSchema = v.pipe(
  v.object({
    calculationFormula: v.optional(
      v.pipe(
        v.string(),
        v.description('Represents a formula that is used to compute a calculated property.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    currencyPropertyName: v.optional(
      v.pipe(
        v.string(),
        v.description('A string representing the name of the currency property.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    dataSensitivity: v.optional(
      v.pipe(
        v.picklist(['highly_sensitive', 'non_sensitive', 'sensitive']),
        v.description(
          'Indicates the sensitivity level of the property, with options: highly_sensitive, non_sensitive, or sensitive.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('A description of the property that will be shown as help text in HubSpot.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    displayOrder: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Properties are displayed in order starting with the lowest positive integer value. Values of -1 will cause the property to be displayed after any positive values.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    externalOptions: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Applicable only for 'enumeration' type properties.  Should be set to true in conjunction with a 'referencedObjectType' of 'OWNER'.  Otherwise false.",
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    fieldType: v.pipe(
      v.picklist([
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
      ]),
      v.description('Controls how the property appears in HubSpot.'),
      v.metadata({ examples: [null] }),
    ),
    formField: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether or not the property can be used in a HubSpot form.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    groupName: v.pipe(
      v.string(),
      v.description('The name of the property group the property belongs to.'),
      v.metadata({ examples: [null] }),
    ),
    hasUniqueValue: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Whether or not the property's value must be unique. Once set, this can't be changed.",
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    hidden: v.optional(
      v.pipe(
        v.boolean(),
        v.description("If true, the property won't be visible and can't be used in HubSpot."),
        v.metadata({ examples: [null] }),
      ),
    ),
    label: v.pipe(
      v.string(),
      v.description('A human-readable property label that will be shown in HubSpot.'),
      v.metadata({ examples: [null] }),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'The internal property name, which must be used when referencing the property via the API.',
      ),
      v.metadata({ examples: [null] }),
    ),
    numberDisplayHint: v.optional(
      v.pipe(
        v.picklist([
          'currency',
          'duration',
          'formatted',
          'percentage',
          'probability',
          'unformatted',
        ]),
        v.description(
          "A string providing a hint on how to display numbers. Valid values include 'unformatted', 'formatted', 'currency', 'percentage', 'duration', 'probability'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    options: v.optional(
      v.pipe(
        v.array(OptionInputSchema),
        v.description(
          'A list of valid options for the property. This field is required for enumerated properties.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    referencedObjectType: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Should be set to 'OWNER' when 'externalOptions' is true, which causes the property to dynamically pull option values from the current HubSpot users.",
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    showCurrencySymbol: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether to show the currency symbol for currency fields.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    textDisplayHint: v.optional(
      v.pipe(
        v.picklist([
          'domain_name',
          'email',
          'ip_address',
          'multi_line',
          'phone_number',
          'physical_address',
          'postal_code',
          'unformatted_single_line',
        ]),
        v.description(
          "A string providing a hint on how to display text. Valid values include 'unformatted_single_line', 'multi_line', 'email', 'phone_number', 'domain_name', 'ip_address', 'physical_address', 'postal_code'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    type: v.pipe(
      v.picklist(['bool', 'date', 'datetime', 'enumeration', 'number', 'phone_number', 'string']),
      v.description('The data type of the property.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PropertyCreate = v.InferOutput<typeof PropertyCreateSchema>

export const BatchInputPropertyCreateSchema = v.pipe(
  v.object({
    inputs: v.pipe(
      v.array(PropertyCreateSchema),
      v.description(
        'An array of PropertyCreate objects, each representing a property to be created. This field is required.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchInputPropertyCreate = v.InferOutput<typeof BatchInputPropertyCreateSchema>

export const PropertyNameSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('The name of the property to read or modify.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PropertyName = v.InferOutput<typeof PropertyNameSchema>

export const BatchInputPropertyNameSchema = v.pipe(
  v.object({
    inputs: v.pipe(
      v.array(PropertyNameSchema),
      v.description(
        'An array of property names to be processed in the batch operation. Each item in the array is a reference to a PropertyName object.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchInputPropertyName = v.InferOutput<typeof BatchInputPropertyNameSchema>

export const BatchReadInputPropertyNameSchema = v.pipe(
  v.object({
    archived: v.pipe(
      v.boolean(),
      v.description('Specifies whether the property is archived.'),
      v.metadata({ examples: [null] }),
    ),
    dataSensitivity: v.pipe(
      v.picklist(['highly_sensitive', 'non_sensitive', 'sensitive']),
      v.description(
        "Indicates the sensitivity level of the data, such as 'non_sensitive', 'sensitive', or 'highly_sensitive'.",
      ),
      v.metadata({ examples: [null] }),
    ),
    inputs: v.pipe(
      v.array(PropertyNameSchema),
      v.description(
        'An array of property names to be included in the batch read operation. Each item in the array is a reference to a PropertyName object.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchReadInputPropertyName = v.InferOutput<typeof BatchReadInputPropertyNameSchema>

export const PropertyModificationMetadataSchema = v.pipe(
  v.object({
    archivable: v.pipe(
      v.boolean(),
      v.description('Specifies whether the property can be archived.'),
      v.metadata({ examples: [null] }),
    ),
    readOnlyDefinition: v.pipe(
      v.boolean(),
      v.description(
        "Indicates whether the property's definition is read-only and cannot be modified.",
      ),
      v.metadata({ examples: [null] }),
    ),
    readOnlyOptions: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Indicates whether the property's options are read-only and cannot be modified.",
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    readOnlyValue: v.pipe(
      v.boolean(),
      v.description("Indicates whether the property's value is read-only and cannot be modified."),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PropertyModificationMetadata = v.InferOutput<typeof PropertyModificationMetadataSchema>

export const OptionSchema = v.pipe(
  v.object({
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('A description of the option.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    displayOrder: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Options are displayed in order starting with the lowest positive integer value. Values of -1 will cause the option to be displayed after any positive values.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    hidden: v.pipe(
      v.boolean(),
      v.description('Hidden options will not be displayed in HubSpot.'),
      v.metadata({ examples: [null] }),
    ),
    label: v.pipe(
      v.string(),
      v.description('A human-readable option label that will be shown in HubSpot.'),
      v.metadata({ examples: [null] }),
    ),
    value: v.pipe(
      v.string(),
      v.description(
        'The internal value of the option, which must be used when setting the property value through the API.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description('A HubSpot property option'),
  v.metadata({ examples: [null] }),
)

export type Option = v.InferOutput<typeof OptionSchema>

export const PropertySchema = v.pipe(
  v.object({
    archived: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether or not the property is archived.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    archivedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the property was archived.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    calculated: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'For default properties, true indicates that the property is calculated by a HubSpot process. It has no effect for custom properties.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    calculationFormula: v.optional(
      v.pipe(
        v.string(),
        v.description('Represents a formula that is used to compute a calculated property.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    createdAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The timestamp when the property was created, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    createdUserId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The internal user ID of the user who created the property in HubSpot. This field may not exist if the property was created outside of HubSpot.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    currencyPropertyName: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The name of the currency property associated with this property, if applicable.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    dataSensitivity: v.optional(
      v.pipe(
        v.picklist(['highly_sensitive', 'non_sensitive', 'sensitive']),
        v.description(
          "The sensitivity level of the data. Valid values include 'non_sensitive', 'sensitive', and 'highly_sensitive'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    dateDisplayHint: v.optional(
      v.pipe(
        v.picklist(['absolute', 'absolute_with_relative', 'time_since', 'time_until']),
        v.description(
          "Indicates how date values should be displayed, with options such as 'absolute', 'absolute_with_relative', 'time_since', or 'time_until'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    description: v.pipe(
      v.string(),
      v.description('A description of the property that will be shown as help text in HubSpot.'),
      v.metadata({ examples: [null] }),
    ),
    displayOrder: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Properties are shown in order, starting with the lowest positive integer value.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    externalOptions: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'For default properties, true indicates that the options are stored externally to the property settings.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    fieldType: v.pipe(
      v.string(),
      v.description('Controls how the property appears in HubSpot.'),
      v.metadata({ examples: [null] }),
    ),
    formField: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether or not the property can be used in a HubSpot form.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    groupName: v.pipe(
      v.string(),
      v.description('The name of the property group the property belongs to.'),
      v.metadata({ examples: [null] }),
    ),
    hasUniqueValue: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Whether or not the property's value must be unique. Once set, this can't be changed.",
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    hidden: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Whether or not the property will be hidden from the HubSpot UI. It's recommended this be set to false for custom properties.",
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
    hubspotDefined: v.optional(
      v.pipe(
        v.boolean(),
        v.description('This will be true for default object properties built into HubSpot.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    label: v.pipe(
      v.string(),
      v.description('A human-readable property label that will be shown in HubSpot.'),
      v.metadata({ examples: [null] }),
    ),
    modificationMetadata: v.optional(PropertyModificationMetadataSchema),
    name: v.pipe(
      v.string(),
      v.description(
        'The internal property name, which must be used when referencing the property via the API.',
      ),
      v.metadata({ examples: [null] }),
    ),
    numberDisplayHint: v.optional(
      v.pipe(
        v.picklist([
          'currency',
          'duration',
          'formatted',
          'percentage',
          'probability',
          'unformatted',
        ]),
        v.description(
          "A hint for displaying number properties. Valid values include 'unformatted', 'formatted', 'currency', 'percentage', 'duration', and 'probability'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    options: v.pipe(
      v.array(OptionSchema),
      v.description(
        'A list of valid options for the property. This field is required for enumerated properties, but will be empty for other property types.',
      ),
      v.metadata({ examples: [null] }),
    ),
    referencedObjectType: v.optional(
      v.pipe(
        v.string(),
        v.description("If this property is related to other object(s), they'll be listed here."),
        v.metadata({ examples: [null] }),
      ),
    ),
    sensitiveDataCategories: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of categories indicating the sensitivity of the data contained in the property.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    showCurrencySymbol: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether or not the property will display the currency symbol set in the account settings.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    textDisplayHint: v.optional(
      v.pipe(
        v.picklist([
          'domain_name',
          'email',
          'ip_address',
          'multi_line',
          'phone_number',
          'physical_address',
          'postal_code',
          'unformatted_single_line',
        ]),
        v.description(
          "A hint for displaying text properties. Valid values include 'unformatted_single_line', 'multi_line', 'email', 'phone_number', 'domain_name', 'ip_address', 'physical_address', and 'postal_code'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    type: v.pipe(
      v.string(),
      v.description('The property data type.'),
      v.metadata({ examples: [null] }),
    ),
    updatedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The timestamp when the property was last updated, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    updatedUserId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The internal user ID of the user who updated the property in HubSpot. This field may not exist if the property was updated outside of HubSpot.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description('A HubSpot property'),
  v.metadata({ examples: [null] }),
)

export type Property = v.InferOutput<typeof PropertySchema>

export const BatchResponsePropertySchema = v.pipe(
  v.object({
    completedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp indicating when the batch operation was completed.'),
      v.metadata({ examples: [null] }),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'A collection of URLs linking to documentation or resources related to the batch operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    requestedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The timestamp indicating when the batch operation was requested.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    results: v.pipe(
      v.array(PropertySchema),
      v.description(
        'An array of Property objects representing the results of the batch operation.',
      ),
      v.metadata({ examples: [null] }),
    ),
    startedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp indicating when the batch operation began processing.'),
      v.metadata({ examples: [null] }),
    ),
    status: v.pipe(
      v.picklist(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']),
      v.description(
        'The current status of the batch operation, with possible values being CANCELED, COMPLETE, PENDING, or PROCESSING.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchResponseProperty = v.InferOutput<typeof BatchResponsePropertySchema>

export const ErrorDetailSchema = v.pipe(
  v.object({
    code: v.optional(
      v.pipe(
        v.string(),
        v.description('The status code associated with the error detail'),
        v.metadata({ examples: [null] }),
      ),
    ),
    context: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description('Context about the error condition'),
        v.metadata({ examples: ['{missingScopes=[scope1, scope2]}'] }),
      ),
    ),
    in: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the field or parameter in which the error was found.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    message: v.pipe(
      v.string(),
      v.description(
        'A human readable message describing the error along with remediation steps where appropriate',
      ),
      v.metadata({ examples: [null] }),
    ),
    subCategory: v.optional(
      v.pipe(
        v.string(),
        v.description('A specific category that contains more specific detail about the error'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  ),
  v.metadata({ examples: [null] }),
)

export type ErrorDetail = v.InferOutput<typeof ErrorDetailSchema>

export const StandardErrorSchema = v.pipe(
  v.object({
    category: v.pipe(
      v.string(),
      v.description('The main category of the error.'),
      v.metadata({ examples: [null] }),
    ),
    context: v.pipe(
      v.record(
        v.string(),
        v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.metadata({ examples: [null] }),
        ),
      ),
      v.description('Additional context-specific information related to the error.'),
      v.metadata({ examples: [null] }),
    ),
    errors: v.pipe(
      v.array(ErrorDetailSchema),
      v.description('The detailed error objects.'),
      v.metadata({ examples: [null] }),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('A unique ID for the error instance.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description('URLs linking to documentation or resources associated with the error.'),
      v.metadata({ examples: [null] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('A human-readable string describing the error and possible remediation steps.'),
      v.metadata({ examples: [null] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The HTTP status code associated with the error.'),
      v.metadata({ examples: [null] }),
    ),
    subCategory: v.optional(
      v.pipe(
        v.partial(v.object({})),
        v.description('A more specific error category within each main category.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'Represents a standard error response in the HubSpot API, providing detailed information about an error that occurred during an API request.',
  ),
  v.metadata({ examples: [null] }),
)

export type StandardError = v.InferOutput<typeof StandardErrorSchema>

export const BatchResponsePropertyWithErrorsSchema = v.pipe(
  v.object({
    completedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time when the batch operation was completed, in ISO 8601 format.',
      ),
      v.metadata({ examples: [null] }),
    ),
    errors: v.optional(
      v.pipe(
        v.array(StandardErrorSchema),
        v.description(
          'An array of errors encountered during the batch operation, each represented by a StandardError object.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'A map of link names to their associated URIs, providing additional information or actions related to the batch operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    numErrors: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of errors encountered during the batch operation.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    requestedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    results: v.pipe(
      v.array(PropertySchema),
      v.description('An array of properties that were processed in the batch operation.'),
      v.metadata({ examples: [null] }),
    ),
    startedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the batch operation started, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    status: v.pipe(
      v.picklist(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']),
      v.description(
        "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchResponsePropertyWithErrors = v.InferOutput<
  typeof BatchResponsePropertyWithErrorsSchema
>

export const PropertyGroupSchema = v.pipe(
  v.object({
    archived: v.pipe(
      v.boolean(),
      v.description('Indicates whether the property group is archived.'),
      v.metadata({ examples: [null] }),
    ),
    displayOrder: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Property groups are displayed in order starting with the lowest positive integer value. Values of -1 will cause the property group to be displayed after any positive values.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    label: v.pipe(
      v.string(),
      v.description('A human-readable label that will be shown in HubSpot.'),
      v.metadata({ examples: [null] }),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'The internal property group name, which must be used when referencing the property group via the API.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PropertyGroup = v.InferOutput<typeof PropertyGroupSchema>

export const CollectionResponsePropertyGroupNoPagingSchema = v.pipe(
  v.object({
    results: v.pipe(
      v.array(PropertyGroupSchema),
      v.description(
        'An array of property groups, where each group is represented by a PropertyGroup object.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CollectionResponsePropertyGroupNoPaging = v.InferOutput<
  typeof CollectionResponsePropertyGroupNoPagingSchema
>

export const CollectionResponsePropertyNoPagingSchema = v.pipe(
  v.object({
    results: v.pipe(
      v.array(PropertySchema),
      v.description(
        'An array of Property objects, each representing a specific property associated with the object type. This array contains the details of each property such as name, label, type, and other metadata.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CollectionResponsePropertyNoPaging = v.InferOutput<
  typeof CollectionResponsePropertyNoPagingSchema
>

export const ErrorSchema = v.pipe(
  v.object({
    category: v.pipe(
      v.string(),
      v.description('The error category'),
      v.metadata({ examples: [null] }),
    ),
    context: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description('Context about the error condition'),
        v.metadata({
          examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
        }),
      ),
    ),
    correlationId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'A unique identifier for the request. Include this value with any error reports or support tickets',
      ),
      v.metadata({ examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'] }),
    ),
    errors: v.optional(
      v.pipe(
        v.array(ErrorDetailSchema),
        v.description('further information about the error'),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    message: v.pipe(
      v.string(),
      v.description(
        'A human readable message describing the error along with remediation steps where appropriate',
      ),
      v.metadata({ examples: ['An error occurred'] }),
    ),
    subCategory: v.optional(
      v.pipe(
        v.string(),
        v.description('A specific category that contains more specific detail about the error'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  ),
  v.metadata({
    examples: [
      {
        message: 'Invalid input (details will vary based on the error)',
        correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
        category: 'VALIDATION_ERROR',
        links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
      },
    ],
  }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const PropertyGroupCreateSchema = v.pipe(
  v.object({
    displayOrder: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Property groups are displayed in order starting with the lowest positive integer value. Values of -1 will cause the property group to be displayed after any positive values.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    label: v.pipe(
      v.string(),
      v.description('A human-readable label that will be shown in HubSpot.'),
      v.metadata({ examples: [null] }),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'The internal property group name, which must be used when referencing the property group via the API.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PropertyGroupCreate = v.InferOutput<typeof PropertyGroupCreateSchema>

export const PropertyGroupUpdateSchema = v.pipe(
  v.partial(
    v.object({
      displayOrder: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Property groups are displayed in order starting with the lowest positive integer value. Values of -1 will cause the property group to be displayed after any positive values.',
        ),
        v.metadata({ examples: [null] }),
      ),
      label: v.pipe(
        v.string(),
        v.description('A human-readable label that will be shown in HubSpot.'),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  v.metadata({ examples: [null] }),
)

export type PropertyGroupUpdate = v.InferOutput<typeof PropertyGroupUpdateSchema>

export const PropertyUpdateSchema = v.pipe(
  v.partial(
    v.object({
      calculationFormula: v.pipe(
        v.string(),
        v.description('Represents a formula that is used to compute a calculated property.'),
        v.metadata({ examples: [null] }),
      ),
      currencyPropertyName: v.pipe(
        v.string(),
        v.description(
          'A string specifying the name of the property that holds the currency information, applicable when showCurrencySymbol is true.',
        ),
        v.metadata({ examples: [null] }),
      ),
      description: v.pipe(
        v.string(),
        v.description('A description of the property that will be shown as help text in HubSpot.'),
        v.metadata({ examples: [null] }),
      ),
      displayOrder: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Properties are displayed in order starting with the lowest positive integer value. Values of -1 will cause the Property to be displayed after any positive values.',
        ),
        v.metadata({ examples: [null] }),
      ),
      fieldType: v.pipe(
        v.picklist([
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
        ]),
        v.description('Controls how the property appears in HubSpot.'),
        v.metadata({ examples: [null] }),
      ),
      formField: v.pipe(
        v.boolean(),
        v.description('Whether or not the property can be used in a HubSpot form.'),
        v.metadata({ examples: [null] }),
      ),
      groupName: v.pipe(
        v.string(),
        v.description('The name of the property group the property belongs to.'),
        v.metadata({ examples: [null] }),
      ),
      hidden: v.pipe(
        v.boolean(),
        v.description("If true, the property won't be visible and can't be used in HubSpot."),
        v.metadata({ examples: [null] }),
      ),
      label: v.pipe(
        v.string(),
        v.description('A human-readable property label that will be shown in HubSpot.'),
        v.metadata({ examples: [null] }),
      ),
      numberDisplayHint: v.pipe(
        v.picklist([
          'currency',
          'duration',
          'formatted',
          'percentage',
          'probability',
          'unformatted',
        ]),
        v.description(
          "A string providing a hint for displaying number values. Valid values include 'unformatted', 'formatted', 'currency', 'percentage', 'duration', and 'probability'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      options: v.pipe(
        v.array(OptionInputSchema),
        v.description('A list of valid options for the property.'),
        v.metadata({ examples: [null] }),
      ),
      showCurrencySymbol: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether to display a currency symbol for number fields formatted as currency.',
        ),
        v.metadata({ examples: [null] }),
      ),
      textDisplayHint: v.pipe(
        v.picklist([
          'domain_name',
          'email',
          'ip_address',
          'multi_line',
          'phone_number',
          'physical_address',
          'postal_code',
          'unformatted_single_line',
        ]),
        v.description(
          "A string providing a hint for displaying text values. Valid values include 'unformatted_single_line', 'multi_line', 'email', 'phone_number', 'domain_name', 'ip_address', 'physical_address', and 'postal_code'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      type: v.pipe(
        v.picklist(['bool', 'date', 'datetime', 'enumeration', 'number', 'phone_number', 'string']),
        v.description('The data type of the property.'),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  v.metadata({ examples: [null] }),
)

export type PropertyUpdate = v.InferOutput<typeof PropertyUpdateSchema>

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
  param: v.object({ objectType: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  query: v.object({
    archived: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.metadata({ examples: [null] }),
    ),
    dataSensitivity: v.pipe(
      v.optional(v.picklist(['highly_sensitive', 'non_sensitive', 'sensitive']), 'non_sensitive'),
      v.metadata({ examples: [null] }),
    ),
    locale: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
    properties: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
  }),
  response: CollectionResponsePropertyNoPagingSchema,
})

export const postCrmProperties202609ObjectTypeHandler = defineHandler({
  param: v.object({ objectType: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  json: PropertyCreateSchema,
  response: PropertySchema,
})

export const postCrmProperties202609ObjectTypeBatchArchiveHandler = defineHandler({
  param: v.object({ objectType: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  json: BatchInputPropertyNameSchema,
})

export const postCrmProperties202609ObjectTypeBatchCreateHandler = defineHandler({
  param: v.object({ objectType: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  json: BatchInputPropertyCreateSchema,
  response: v.union([BatchResponsePropertySchema, BatchResponsePropertyWithErrorsSchema]),
})

export const postCrmProperties202609ObjectTypeBatchReadHandler = defineHandler({
  param: v.object({ objectType: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  query: v.partial(v.object({ locale: v.pipe(v.string(), v.metadata({ examples: [null] })) })),
  json: BatchReadInputPropertyNameSchema,
  response: v.union([BatchResponsePropertySchema, BatchResponsePropertyWithErrorsSchema]),
})

export const getCrmProperties202609ObjectTypeGroupsHandler = defineHandler({
  param: v.object({ objectType: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  query: v.partial(v.object({ locale: v.pipe(v.string(), v.metadata({ examples: [null] })) })),
  response: CollectionResponsePropertyGroupNoPagingSchema,
})

export const postCrmProperties202609ObjectTypeGroupsHandler = defineHandler({
  param: v.object({ objectType: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  json: PropertyGroupCreateSchema,
  response: PropertyGroupSchema,
})

export const getCrmProperties202609ObjectTypeGroupsGroupNameHandler = defineHandler({
  param: v.object({
    groupName: v.pipe(v.string(), v.metadata({ examples: [null] })),
    objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
  }),
  query: v.partial(v.object({ locale: v.pipe(v.string(), v.metadata({ examples: [null] })) })),
  response: PropertyGroupSchema,
})

export const deleteCrmProperties202609ObjectTypeGroupsGroupNameHandler = defineHandler({
  param: v.object({
    groupName: v.pipe(v.string(), v.metadata({ examples: [null] })),
    objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
  }),
})

export const patchCrmProperties202609ObjectTypeGroupsGroupNameHandler = defineHandler({
  param: v.object({
    groupName: v.pipe(v.string(), v.metadata({ examples: [null] })),
    objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
  }),
  json: PropertyGroupUpdateSchema,
  response: PropertyGroupSchema,
})

export const getCrmProperties202609ObjectTypePropertyNameHandler = defineHandler({
  param: v.object({
    objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
    propertyName: v.pipe(v.string(), v.metadata({ examples: [null] })),
  }),
  query: v.object({
    archived: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.metadata({ examples: [null] }),
    ),
    dataSensitivity: v.pipe(
      v.optional(v.picklist(['highly_sensitive', 'non_sensitive', 'sensitive']), 'non_sensitive'),
      v.metadata({ examples: [null] }),
    ),
    locale: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
    properties: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
  }),
  response: PropertySchema,
})

export const deleteCrmProperties202609ObjectTypePropertyNameHandler = defineHandler({
  param: v.object({
    objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
    propertyName: v.pipe(v.string(), v.metadata({ examples: [null] })),
  }),
})

export const patchCrmProperties202609ObjectTypePropertyNameHandler = defineHandler({
  param: v.object({
    objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
    propertyName: v.pipe(v.string(), v.metadata({ examples: [null] })),
  }),
  json: PropertyUpdateSchema,
  response: PropertySchema,
})
