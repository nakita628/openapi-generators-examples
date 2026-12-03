import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const OptionInputSchema = type({
  'description?': type('string').describe('A description of the option.'),
  displayOrder: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Options are shown in order starting with the lowest positive integer value. Values of -1 will cause the option to be displayed after any positive values.',
  ),
  hidden: type('boolean').describe("Hidden options won't be shown in HubSpot."),
  label: type('string').describe('A human-readable option label that will be shown in HubSpot.'),
  value: type('string').describe(
    'The internal value of the option, which must be used when setting the property value through the API.',
  ),
})

export type OptionInput = typeof OptionInputSchema.infer

export const PropertyCreateSchema = type({
  'calculationFormula?': type('string').describe(
    'Represents a formula that is used to compute a calculated property.',
  ),
  'currencyPropertyName?': type('string').describe(
    'A string representing the name of the currency property.',
  ),
  'dataSensitivity?': type("'highly_sensitive' | 'non_sensitive' | 'sensitive'").describe(
    'Indicates the sensitivity level of the property, with options: highly_sensitive, non_sensitive, or sensitive.',
  ),
  'description?': type('string').describe(
    'A description of the property that will be shown as help text in HubSpot.',
  ),
  'displayOrder?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Properties are displayed in order starting with the lowest positive integer value. Values of -1 will cause the property to be displayed after any positive values.',
  ),
  'externalOptions?': type('boolean').describe(
    "Applicable only for 'enumeration' type properties.  Should be set to true in conjunction with a 'referencedObjectType' of 'OWNER'.  Otherwise false.",
  ),
  fieldType: type(
    "'booleancheckbox' | 'calculation_equation' | 'checkbox' | 'date' | 'file' | 'html' | 'number' | 'phonenumber' | 'radio' | 'select' | 'text' | 'textarea'",
  ).describe('Controls how the property appears in HubSpot.'),
  'formField?': type('boolean').describe(
    'Whether or not the property can be used in a HubSpot form.',
  ),
  groupName: type('string').describe('The name of the property group the property belongs to.'),
  'hasUniqueValue?': type('boolean').describe(
    "Whether or not the property's value must be unique. Once set, this can't be changed.",
  ),
  'hidden?': type('boolean').describe(
    "If true, the property won't be visible and can't be used in HubSpot.",
  ),
  label: type('string').describe('A human-readable property label that will be shown in HubSpot.'),
  name: type('string').describe(
    'The internal property name, which must be used when referencing the property via the API.',
  ),
  'numberDisplayHint?': type(
    "'currency' | 'duration' | 'formatted' | 'percentage' | 'probability' | 'unformatted'",
  ).describe(
    "A string providing a hint on how to display numbers. Valid values include 'unformatted', 'formatted', 'currency', 'percentage', 'duration', 'probability'.",
  ),
  'options?': type(OptionInputSchema)
    .array()
    .describe(
      'A list of valid options for the property. This field is required for enumerated properties.',
    ),
  'referencedObjectType?': type('string').describe(
    "Should be set to 'OWNER' when 'externalOptions' is true, which causes the property to dynamically pull option values from the current HubSpot users.",
  ),
  'showCurrencySymbol?': type('boolean').describe(
    'A boolean indicating whether to show the currency symbol for currency fields.',
  ),
  'textDisplayHint?': type(
    "'domain_name' | 'email' | 'ip_address' | 'multi_line' | 'phone_number' | 'physical_address' | 'postal_code' | 'unformatted_single_line'",
  ).describe(
    "A string providing a hint on how to display text. Valid values include 'unformatted_single_line', 'multi_line', 'email', 'phone_number', 'domain_name', 'ip_address', 'physical_address', 'postal_code'.",
  ),
  type: type(
    "'bool' | 'date' | 'datetime' | 'enumeration' | 'number' | 'phone_number' | 'string'",
  ).describe('The data type of the property.'),
})

export type PropertyCreate = typeof PropertyCreateSchema.infer

export const BatchInputPropertyCreateSchema = type({
  inputs: type(PropertyCreateSchema)
    .array()
    .describe(
      'An array of PropertyCreate objects, each representing a property to be created. This field is required.',
    ),
})

export type BatchInputPropertyCreate = typeof BatchInputPropertyCreateSchema.infer

export const PropertyNameSchema = type({
  name: type('string').describe('The name of the property to read or modify.'),
})

export type PropertyName = typeof PropertyNameSchema.infer

export const BatchInputPropertyNameSchema = type({
  inputs: type(PropertyNameSchema)
    .array()
    .describe(
      'An array of property names to be processed in the batch operation. Each item in the array is a reference to a PropertyName object.',
    ),
})

export type BatchInputPropertyName = typeof BatchInputPropertyNameSchema.infer

export const BatchReadInputPropertyNameSchema = type({
  archived: type('boolean').describe('Specifies whether the property is archived.'),
  dataSensitivity: type("'highly_sensitive' | 'non_sensitive' | 'sensitive'").describe(
    "Indicates the sensitivity level of the data, such as 'non_sensitive', 'sensitive', or 'highly_sensitive'.",
  ),
  inputs: type(PropertyNameSchema)
    .array()
    .describe(
      'An array of property names to be included in the batch read operation. Each item in the array is a reference to a PropertyName object.',
    ),
})

export type BatchReadInputPropertyName = typeof BatchReadInputPropertyNameSchema.infer

export const PropertyModificationMetadataSchema = type({
  archivable: type('boolean').describe('Specifies whether the property can be archived.'),
  readOnlyDefinition: type('boolean').describe(
    "Indicates whether the property's definition is read-only and cannot be modified.",
  ),
  'readOnlyOptions?': type('boolean').describe(
    "Indicates whether the property's options are read-only and cannot be modified.",
  ),
  readOnlyValue: type('boolean').describe(
    "Indicates whether the property's value is read-only and cannot be modified.",
  ),
})

export type PropertyModificationMetadata = typeof PropertyModificationMetadataSchema.infer

export const OptionSchema = type({
  'description?': type('string').describe('A description of the option.'),
  'displayOrder?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Options are displayed in order starting with the lowest positive integer value. Values of -1 will cause the option to be displayed after any positive values.',
  ),
  hidden: type('boolean').describe('Hidden options will not be displayed in HubSpot.'),
  label: type('string').describe('A human-readable option label that will be shown in HubSpot.'),
  value: type('string').describe(
    'The internal value of the option, which must be used when setting the property value through the API.',
  ),
}).describe('A HubSpot property option')

export type Option = typeof OptionSchema.infer

export const PropertySchema = type({
  'archived?': type('boolean').describe('Whether or not the property is archived.'),
  'archivedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the property was archived.'),
  'calculated?': type('boolean').describe(
    'For default properties, true indicates that the property is calculated by a HubSpot process. It has no effect for custom properties.',
  ),
  'calculationFormula?': type('string').describe(
    'Represents a formula that is used to compute a calculated property.',
  ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the property was created, in ISO 8601 format.'),
  'createdUserId?': type('string').describe(
    'The internal user ID of the user who created the property in HubSpot. This field may not exist if the property was created outside of HubSpot.',
  ),
  'currencyPropertyName?': type('string').describe(
    'The name of the currency property associated with this property, if applicable.',
  ),
  'dataSensitivity?': type("'highly_sensitive' | 'non_sensitive' | 'sensitive'").describe(
    "The sensitivity level of the data. Valid values include 'non_sensitive', 'sensitive', and 'highly_sensitive'.",
  ),
  'dateDisplayHint?': type(
    "'absolute' | 'absolute_with_relative' | 'time_since' | 'time_until'",
  ).describe(
    "Indicates how date values should be displayed, with options such as 'absolute', 'absolute_with_relative', 'time_since', or 'time_until'.",
  ),
  description: type('string').describe(
    'A description of the property that will be shown as help text in HubSpot.',
  ),
  'displayOrder?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Properties are shown in order, starting with the lowest positive integer value.',
  ),
  'externalOptions?': type('boolean').describe(
    'For default properties, true indicates that the options are stored externally to the property settings.',
  ),
  fieldType: type('string').describe('Controls how the property appears in HubSpot.'),
  'formField?': type('boolean').describe(
    'Whether or not the property can be used in a HubSpot form.',
  ),
  groupName: type('string').describe('The name of the property group the property belongs to.'),
  'hasUniqueValue?': type('boolean').describe(
    "Whether or not the property's value must be unique. Once set, this can't be changed.",
  ),
  'hidden?': type('boolean').describe(
    "Whether or not the property will be hidden from the HubSpot UI. It's recommended this be set to false for custom properties.",
  ),
  'hubspotDefined?': type('boolean').describe(
    'This will be true for default object properties built into HubSpot.',
  ),
  label: type('string').describe('A human-readable property label that will be shown in HubSpot.'),
  'modificationMetadata?': PropertyModificationMetadataSchema,
  name: type('string').describe(
    'The internal property name, which must be used when referencing the property via the API.',
  ),
  'numberDisplayHint?': type(
    "'currency' | 'duration' | 'formatted' | 'percentage' | 'probability' | 'unformatted'",
  ).describe(
    "A hint for displaying number properties. Valid values include 'unformatted', 'formatted', 'currency', 'percentage', 'duration', and 'probability'.",
  ),
  options: type(OptionSchema)
    .array()
    .describe(
      'A list of valid options for the property. This field is required for enumerated properties, but will be empty for other property types.',
    ),
  'referencedObjectType?': type('string').describe(
    "If this property is related to other object(s), they'll be listed here.",
  ),
  'sensitiveDataCategories?': type('string[]').describe(
    'An array of categories indicating the sensitivity of the data contained in the property.',
  ),
  'showCurrencySymbol?': type('boolean').describe(
    'Whether or not the property will display the currency symbol set in the account settings.',
  ),
  'textDisplayHint?': type(
    "'domain_name' | 'email' | 'ip_address' | 'multi_line' | 'phone_number' | 'physical_address' | 'postal_code' | 'unformatted_single_line'",
  ).describe(
    "A hint for displaying text properties. Valid values include 'unformatted_single_line', 'multi_line', 'email', 'phone_number', 'domain_name', 'ip_address', 'physical_address', and 'postal_code'.",
  ),
  type: type('string').describe('The property data type.'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the property was last updated, in ISO 8601 format.'),
  'updatedUserId?': type('string').describe(
    'The internal user ID of the user who updated the property in HubSpot. This field may not exist if the property was updated outside of HubSpot.',
  ),
}).describe('A HubSpot property')

export type Property = typeof PropertySchema.infer

export const BatchResponsePropertySchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp indicating when the batch operation was completed.'),
  'links?': type({ '[string]': 'string' }).describe(
    'A collection of URLs linking to documentation or resources related to the batch operation.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp indicating when the batch operation was requested.'),
  results: type(PropertySchema)
    .array()
    .describe('An array of Property objects representing the results of the batch operation.'),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp indicating when the batch operation began processing.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    'The current status of the batch operation, with possible values being CANCELED, COMPLETE, PENDING, or PROCESSING.',
  ),
})

export type BatchResponseProperty = typeof BatchResponsePropertySchema.infer

export const ErrorDetailSchema = type({
  'code?': type('string').describe('The status code associated with the error detail'),
  'context?': type({ '[string]': 'string[]' }).describe('Context about the error condition'),
  'in?': type('string').describe(
    'The name of the field or parameter in which the error was found.',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error',
  ),
}).describe(
  'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
)

export type ErrorDetail = typeof ErrorDetailSchema.infer

export const StandardErrorSchema = type({
  category: type('string').describe('The main category of the error.'),
  context: type({ '[string]': 'string[]' }).describe(
    'Additional context-specific information related to the error.',
  ),
  errors: type(ErrorDetailSchema).array().describe('The detailed error objects.'),
  'id?': type('string').describe('A unique ID for the error instance.'),
  links: type({ '[string]': 'string' }).describe(
    'URLs linking to documentation or resources associated with the error.',
  ),
  message: type('string').describe(
    'A human-readable string describing the error and possible remediation steps.',
  ),
  status: type('string').describe('The HTTP status code associated with the error.'),
  'subCategory?': type({}).describe('A more specific error category within each main category.'),
}).describe(
  'Represents a standard error response in the HubSpot API, providing detailed information about an error that occurred during an API request.',
)

export type StandardError = typeof StandardErrorSchema.infer

export const BatchResponsePropertyWithErrorsSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was completed, in ISO 8601 format.'),
  'errors?': type(StandardErrorSchema)
    .array()
    .describe(
      'An array of errors encountered during the batch operation, each represented by a StandardError object.',
    ),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to their associated URIs, providing additional information or actions related to the batch operation.',
  ),
  'numErrors?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of errors encountered during the batch operation.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was requested, in ISO 8601 format.'),
  results: type(PropertySchema)
    .array()
    .describe('An array of properties that were processed in the batch operation.'),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation started, in ISO 8601 format.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
  ),
})

export type BatchResponsePropertyWithErrors = typeof BatchResponsePropertyWithErrorsSchema.infer

export const PropertyGroupSchema = type({
  archived: type('boolean').describe('Indicates whether the property group is archived.'),
  'displayOrder?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Property groups are displayed in order starting with the lowest positive integer value. Values of -1 will cause the property group to be displayed after any positive values.',
  ),
  label: type('string').describe('A human-readable label that will be shown in HubSpot.'),
  name: type('string').describe(
    'The internal property group name, which must be used when referencing the property group via the API.',
  ),
})

export type PropertyGroup = typeof PropertyGroupSchema.infer

export const CollectionResponsePropertyGroupNoPagingSchema = type({
  results: type(PropertyGroupSchema)
    .array()
    .describe(
      'An array of property groups, where each group is represented by a PropertyGroup object.',
    ),
})

export type CollectionResponsePropertyGroupNoPaging =
  typeof CollectionResponsePropertyGroupNoPagingSchema.infer

export const CollectionResponsePropertyNoPagingSchema = type({
  results: type(PropertySchema)
    .array()
    .describe(
      'An array of Property objects, each representing a specific property associated with the object type. This array contains the details of each property such as name, label, type, and other metadata.',
    ),
})

export type CollectionResponsePropertyNoPaging =
  typeof CollectionResponsePropertyNoPagingSchema.infer

export const ErrorSchema = type({
  category: type('string').describe('The error category'),
  'context?': type({ '[string]': 'string[]' }).describe('Context about the error condition'),
  correlationId: type('string.uuid').describe(
    'A unique identifier for the request. Include this value with any error reports or support tickets',
  ),
  'errors?': type(ErrorDetailSchema).array().describe('further information about the error'),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error',
  ),
}).describe(
  'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
)

export type Error = typeof ErrorSchema.infer

export const PropertyGroupCreateSchema = type({
  'displayOrder?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Property groups are displayed in order starting with the lowest positive integer value. Values of -1 will cause the property group to be displayed after any positive values.',
  ),
  label: type('string').describe('A human-readable label that will be shown in HubSpot.'),
  name: type('string').describe(
    'The internal property group name, which must be used when referencing the property group via the API.',
  ),
})

export type PropertyGroupCreate = typeof PropertyGroupCreateSchema.infer

export const PropertyGroupUpdateSchema = type({
  'displayOrder?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Property groups are displayed in order starting with the lowest positive integer value. Values of -1 will cause the property group to be displayed after any positive values.',
  ),
  'label?': type('string').describe('A human-readable label that will be shown in HubSpot.'),
})

export type PropertyGroupUpdate = typeof PropertyGroupUpdateSchema.infer

export const PropertyUpdateSchema = type({
  'calculationFormula?': type('string').describe(
    'Represents a formula that is used to compute a calculated property.',
  ),
  'currencyPropertyName?': type('string').describe(
    'A string specifying the name of the property that holds the currency information, applicable when showCurrencySymbol is true.',
  ),
  'description?': type('string').describe(
    'A description of the property that will be shown as help text in HubSpot.',
  ),
  'displayOrder?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Properties are displayed in order starting with the lowest positive integer value. Values of -1 will cause the Property to be displayed after any positive values.',
  ),
  'fieldType?': type(
    "'booleancheckbox' | 'calculation_equation' | 'checkbox' | 'date' | 'file' | 'html' | 'number' | 'phonenumber' | 'radio' | 'select' | 'text' | 'textarea'",
  ).describe('Controls how the property appears in HubSpot.'),
  'formField?': type('boolean').describe(
    'Whether or not the property can be used in a HubSpot form.',
  ),
  'groupName?': type('string').describe('The name of the property group the property belongs to.'),
  'hidden?': type('boolean').describe(
    "If true, the property won't be visible and can't be used in HubSpot.",
  ),
  'label?': type('string').describe(
    'A human-readable property label that will be shown in HubSpot.',
  ),
  'numberDisplayHint?': type(
    "'currency' | 'duration' | 'formatted' | 'percentage' | 'probability' | 'unformatted'",
  ).describe(
    "A string providing a hint for displaying number values. Valid values include 'unformatted', 'formatted', 'currency', 'percentage', 'duration', and 'probability'.",
  ),
  'options?': type(OptionInputSchema).array().describe('A list of valid options for the property.'),
  'showCurrencySymbol?': type('boolean').describe(
    'A boolean indicating whether to display a currency symbol for number fields formatted as currency.',
  ),
  'textDisplayHint?': type(
    "'domain_name' | 'email' | 'ip_address' | 'multi_line' | 'phone_number' | 'physical_address' | 'postal_code' | 'unformatted_single_line'",
  ).describe(
    "A string providing a hint for displaying text values. Valid values include 'unformatted_single_line', 'multi_line', 'email', 'phone_number', 'domain_name', 'ip_address', 'physical_address', and 'postal_code'.",
  ),
  'type?': type(
    "'bool' | 'date' | 'datetime' | 'enumeration' | 'number' | 'phone_number' | 'string'",
  ).describe('The data type of the property.'),
})

export type PropertyUpdate = typeof PropertyUpdateSchema.infer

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
  param: { '~standard': type({ objectType: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'dataSensitivity?': "'highly_sensitive' | 'non_sensitive' | 'sensitive'",
      'locale?': 'string',
      'properties?': 'string',
    })['~standard'],
  },
  response: { '~standard': CollectionResponsePropertyNoPagingSchema['~standard'] },
})

export const postCrmProperties202609ObjectTypeHandler = defineHandler({
  param: { '~standard': type({ objectType: 'string' })['~standard'] },
  json: { '~standard': PropertyCreateSchema['~standard'] },
  response: { '~standard': PropertySchema['~standard'] },
})

export const postCrmProperties202609ObjectTypeBatchArchiveHandler = defineHandler({
  param: { '~standard': type({ objectType: 'string' })['~standard'] },
  json: { '~standard': BatchInputPropertyNameSchema['~standard'] },
})

export const postCrmProperties202609ObjectTypeBatchCreateHandler = defineHandler({
  param: { '~standard': type({ objectType: 'string' })['~standard'] },
  json: { '~standard': BatchInputPropertyCreateSchema['~standard'] },
  response: {
    '~standard': type(BatchResponsePropertySchema).or(BatchResponsePropertyWithErrorsSchema)[
      '~standard'
    ],
  },
})

export const postCrmProperties202609ObjectTypeBatchReadHandler = defineHandler({
  param: { '~standard': type({ objectType: 'string' })['~standard'] },
  query: { '~standard': type({ 'locale?': 'string' })['~standard'] },
  json: { '~standard': BatchReadInputPropertyNameSchema['~standard'] },
  response: {
    '~standard': type(BatchResponsePropertySchema).or(BatchResponsePropertyWithErrorsSchema)[
      '~standard'
    ],
  },
})

export const getCrmProperties202609ObjectTypeGroupsHandler = defineHandler({
  param: { '~standard': type({ objectType: 'string' })['~standard'] },
  query: { '~standard': type({ 'locale?': 'string' })['~standard'] },
  response: { '~standard': CollectionResponsePropertyGroupNoPagingSchema['~standard'] },
})

export const postCrmProperties202609ObjectTypeGroupsHandler = defineHandler({
  param: { '~standard': type({ objectType: 'string' })['~standard'] },
  json: { '~standard': PropertyGroupCreateSchema['~standard'] },
  response: { '~standard': PropertyGroupSchema['~standard'] },
})

export const getCrmProperties202609ObjectTypeGroupsGroupNameHandler = defineHandler({
  param: { '~standard': type({ groupName: 'string', objectType: 'string' })['~standard'] },
  query: { '~standard': type({ 'locale?': 'string' })['~standard'] },
  response: { '~standard': PropertyGroupSchema['~standard'] },
})

export const deleteCrmProperties202609ObjectTypeGroupsGroupNameHandler = defineHandler({
  param: { '~standard': type({ groupName: 'string', objectType: 'string' })['~standard'] },
})

export const patchCrmProperties202609ObjectTypeGroupsGroupNameHandler = defineHandler({
  param: { '~standard': type({ groupName: 'string', objectType: 'string' })['~standard'] },
  json: { '~standard': PropertyGroupUpdateSchema['~standard'] },
  response: { '~standard': PropertyGroupSchema['~standard'] },
})

export const getCrmProperties202609ObjectTypePropertyNameHandler = defineHandler({
  param: { '~standard': type({ objectType: 'string', propertyName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'dataSensitivity?': "'highly_sensitive' | 'non_sensitive' | 'sensitive'",
      'locale?': 'string',
      'properties?': 'string',
    })['~standard'],
  },
  response: { '~standard': PropertySchema['~standard'] },
})

export const deleteCrmProperties202609ObjectTypePropertyNameHandler = defineHandler({
  param: { '~standard': type({ objectType: 'string', propertyName: 'string' })['~standard'] },
})

export const patchCrmProperties202609ObjectTypePropertyNameHandler = defineHandler({
  param: { '~standard': type({ objectType: 'string', propertyName: 'string' })['~standard'] },
  json: { '~standard': PropertyUpdateSchema['~standard'] },
  response: { '~standard': PropertySchema['~standard'] },
})
