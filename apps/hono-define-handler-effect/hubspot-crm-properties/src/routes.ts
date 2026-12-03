import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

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

export const PropertyCreateSchema = Schema.Struct({
  calculationFormula: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Represents a formula that is used to compute a calculated property.',
      jsonSchemaExamples: [null],
    }),
  ),
  currencyPropertyName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the name of the currency property.',
      jsonSchemaExamples: [null],
    }),
  ),
  dataSensitivity: Schema.optionalKey(
    Schema.Literals(['highly_sensitive', 'non_sensitive', 'sensitive']).annotate({
      description:
        'Indicates the sensitivity level of the property, with options: highly_sensitive, non_sensitive, or sensitive.',
      jsonSchemaExamples: [null],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A description of the property that will be shown as help text in HubSpot.',
      jsonSchemaExamples: [null],
    }),
  ),
  displayOrder: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Properties are displayed in order starting with the lowest positive integer value. Values of -1 will cause the property to be displayed after any positive values.',
      jsonSchemaExamples: [null],
    }),
  ),
  externalOptions: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Applicable only for 'enumeration' type properties.  Should be set to true in conjunction with a 'referencedObjectType' of 'OWNER'.  Otherwise false.",
      jsonSchemaExamples: [null],
    }),
  ),
  fieldType: Schema.Literals([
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
  ]).annotate({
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
      description: "If true, the property won't be visible and can't be used in HubSpot.",
      jsonSchemaExamples: [null],
    }),
  ),
  label: Schema.String.annotate({
    description: 'A human-readable property label that will be shown in HubSpot.',
    jsonSchemaExamples: [null],
  }),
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
        "A string providing a hint on how to display numbers. Valid values include 'unformatted', 'formatted', 'currency', 'percentage', 'duration', 'probability'.",
      jsonSchemaExamples: [null],
    }),
  ),
  options: Schema.optionalKey(
    Schema.Array(OptionInputSchema).annotate({
      description:
        'A list of valid options for the property. This field is required for enumerated properties.',
      jsonSchemaExamples: [null],
    }),
  ),
  referencedObjectType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Should be set to 'OWNER' when 'externalOptions' is true, which causes the property to dynamically pull option values from the current HubSpot users.",
      jsonSchemaExamples: [null],
    }),
  ),
  showCurrencySymbol: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A boolean indicating whether to show the currency symbol for currency fields.',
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
        "A string providing a hint on how to display text. Valid values include 'unformatted_single_line', 'multi_line', 'email', 'phone_number', 'domain_name', 'ip_address', 'physical_address', 'postal_code'.",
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

export type PropertyCreate = Schema.Schema.Type<typeof PropertyCreateSchema>

export const BatchInputPropertyCreateSchema = Schema.Struct({
  inputs: Schema.Array(PropertyCreateSchema).annotate({
    description:
      'An array of PropertyCreate objects, each representing a property to be created. This field is required.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchInputPropertyCreate = Schema.Schema.Type<typeof BatchInputPropertyCreateSchema>

export const PropertyNameSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'The name of the property to read or modify.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PropertyName = Schema.Schema.Type<typeof PropertyNameSchema>

export const BatchInputPropertyNameSchema = Schema.Struct({
  inputs: Schema.Array(PropertyNameSchema).annotate({
    description:
      'An array of property names to be processed in the batch operation. Each item in the array is a reference to a PropertyName object.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchInputPropertyName = Schema.Schema.Type<typeof BatchInputPropertyNameSchema>

export const BatchReadInputPropertyNameSchema = Schema.Struct({
  archived: Schema.Boolean.annotate({
    description: 'Specifies whether the property is archived.',
    jsonSchemaExamples: [null],
  }),
  dataSensitivity: Schema.Literals(['highly_sensitive', 'non_sensitive', 'sensitive']).annotate({
    description:
      "Indicates the sensitivity level of the data, such as 'non_sensitive', 'sensitive', or 'highly_sensitive'.",
    jsonSchemaExamples: [null],
  }),
  inputs: Schema.Array(PropertyNameSchema).annotate({
    description:
      'An array of property names to be included in the batch read operation. Each item in the array is a reference to a PropertyName object.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchReadInputPropertyName = Schema.Schema.Type<typeof BatchReadInputPropertyNameSchema>

export const PropertyModificationMetadataSchema = Schema.Struct({
  archivable: Schema.Boolean.annotate({
    description: 'Specifies whether the property can be archived.',
    jsonSchemaExamples: [null],
  }),
  readOnlyDefinition: Schema.Boolean.annotate({
    description: "Indicates whether the property's definition is read-only and cannot be modified.",
    jsonSchemaExamples: [null],
  }),
  readOnlyOptions: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Indicates whether the property's options are read-only and cannot be modified.",
      jsonSchemaExamples: [null],
    }),
  ),
  readOnlyValue: Schema.Boolean.annotate({
    description: "Indicates whether the property's value is read-only and cannot be modified.",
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
      description: 'Represents a formula that is used to compute a calculated property.',
      jsonSchemaExamples: [null],
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The timestamp when the property was created, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  createdUserId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The internal user ID of the user who created the property in HubSpot. This field may not exist if the property was created outside of HubSpot.',
      jsonSchemaExamples: [null],
    }),
  ),
  currencyPropertyName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the currency property associated with this property, if applicable.',
      jsonSchemaExamples: [null],
    }),
  ),
  dataSensitivity: Schema.optionalKey(
    Schema.Literals(['highly_sensitive', 'non_sensitive', 'sensitive']).annotate({
      description:
        "The sensitivity level of the data. Valid values include 'non_sensitive', 'sensitive', and 'highly_sensitive'.",
      jsonSchemaExamples: [null],
    }),
  ),
  dateDisplayHint: Schema.optionalKey(
    Schema.Literals(['absolute', 'absolute_with_relative', 'time_since', 'time_until']).annotate({
      description:
        "Indicates how date values should be displayed, with options such as 'absolute', 'absolute_with_relative', 'time_since', or 'time_until'.",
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
        'Properties are shown in order, starting with the lowest positive integer value.',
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
      description:
        "Whether or not the property will be hidden from the HubSpot UI. It's recommended this be set to false for custom properties.",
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
        "A hint for displaying number properties. Valid values include 'unformatted', 'formatted', 'currency', 'percentage', 'duration', and 'probability'.",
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
        'An array of categories indicating the sensitivity of the data contained in the property.',
      jsonSchemaExamples: [null],
    }),
  ),
  showCurrencySymbol: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether or not the property will display the currency symbol set in the account settings.',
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
        "A hint for displaying text properties. Valid values include 'unformatted_single_line', 'multi_line', 'email', 'phone_number', 'domain_name', 'ip_address', 'physical_address', and 'postal_code'.",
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
      description: 'The timestamp when the property was last updated, in ISO 8601 format.',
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

export const BatchResponsePropertySchema = Schema.Struct({
  completedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp indicating when the batch operation was completed.',
    jsonSchemaExamples: [null],
  }),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'A collection of URLs linking to documentation or resources related to the batch operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  requestedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The timestamp indicating when the batch operation was requested.',
      jsonSchemaExamples: [null],
    }),
  ),
  results: Schema.Array(PropertySchema).annotate({
    description: 'An array of Property objects representing the results of the batch operation.',
    jsonSchemaExamples: [null],
  }),
  startedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp indicating when the batch operation began processing.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
    description:
      'The current status of the batch operation, with possible values being CANCELED, COMPLETE, PENDING, or PROCESSING.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchResponseProperty = Schema.Schema.Type<typeof BatchResponsePropertySchema>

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

export const StandardErrorSchema = Schema.Struct({
  category: Schema.String.annotate({
    description: 'The main category of the error.',
    jsonSchemaExamples: [null],
  }),
  context: Schema.Record(
    Schema.String,
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      jsonSchemaExamples: [null],
    }),
  ).annotate({
    description: 'Additional context-specific information related to the error.',
    jsonSchemaExamples: [null],
  }),
  errors: Schema.Array(ErrorDetailSchema).annotate({
    description: 'The detailed error objects.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique ID for the error instance.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description: 'URLs linking to documentation or resources associated with the error.',
    jsonSchemaExamples: [null],
  }),
  message: Schema.String.annotate({
    description: 'A human-readable string describing the error and possible remediation steps.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.String.annotate({
    description: 'The HTTP status code associated with the error.',
    jsonSchemaExamples: [null],
  }),
  subCategory: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'A more specific error category within each main category.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents a standard error response in the HubSpot API, providing detailed information about an error that occurred during an API request.',
  jsonSchemaExamples: [null],
})

export type StandardError = Schema.Schema.Type<typeof StandardErrorSchema>

export const BatchResponsePropertyWithErrorsSchema = Schema.Struct({
  completedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  errors: Schema.optionalKey(
    Schema.Array(StandardErrorSchema).annotate({
      description:
        'An array of errors encountered during the batch operation, each represented by a StandardError object.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'A map of link names to their associated URIs, providing additional information or actions related to the batch operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  numErrors: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of errors encountered during the batch operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  requestedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the batch operation was requested, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  results: Schema.Array(PropertySchema).annotate({
    description: 'An array of properties that were processed in the batch operation.',
    jsonSchemaExamples: [null],
  }),
  startedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the batch operation started, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
    description:
      "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchResponsePropertyWithErrors = Schema.Schema.Type<
  typeof BatchResponsePropertyWithErrorsSchema
>

export const PropertyGroupSchema = Schema.Struct({
  archived: Schema.Boolean.annotate({
    description: 'Indicates whether the property group is archived.',
    jsonSchemaExamples: [null],
  }),
  displayOrder: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Property groups are displayed in order starting with the lowest positive integer value. Values of -1 will cause the property group to be displayed after any positive values.',
      jsonSchemaExamples: [null],
    }),
  ),
  label: Schema.String.annotate({
    description: 'A human-readable label that will be shown in HubSpot.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.String.annotate({
    description:
      'The internal property group name, which must be used when referencing the property group via the API.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PropertyGroup = Schema.Schema.Type<typeof PropertyGroupSchema>

export const CollectionResponsePropertyGroupNoPagingSchema = Schema.Struct({
  results: Schema.Array(PropertyGroupSchema).annotate({
    description:
      'An array of property groups, where each group is represented by a PropertyGroup object.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponsePropertyGroupNoPaging = Schema.Schema.Type<
  typeof CollectionResponsePropertyGroupNoPagingSchema
>

export const CollectionResponsePropertyNoPagingSchema = Schema.Struct({
  results: Schema.Array(PropertySchema).annotate({
    description:
      'An array of Property objects, each representing a specific property associated with the object type. This array contains the details of each property such as name, label, type, and other metadata.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponsePropertyNoPaging = Schema.Schema.Type<
  typeof CollectionResponsePropertyNoPagingSchema
>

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

export const PropertyGroupCreateSchema = Schema.Struct({
  displayOrder: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Property groups are displayed in order starting with the lowest positive integer value. Values of -1 will cause the property group to be displayed after any positive values.',
      jsonSchemaExamples: [null],
    }),
  ),
  label: Schema.String.annotate({
    description: 'A human-readable label that will be shown in HubSpot.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.String.annotate({
    description:
      'The internal property group name, which must be used when referencing the property group via the API.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PropertyGroupCreate = Schema.Schema.Type<typeof PropertyGroupCreateSchema>

export const PropertyGroupUpdateSchema = Schema.Struct({
  displayOrder: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Property groups are displayed in order starting with the lowest positive integer value. Values of -1 will cause the property group to be displayed after any positive values.',
      jsonSchemaExamples: [null],
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable label that will be shown in HubSpot.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PropertyGroupUpdate = Schema.Schema.Type<typeof PropertyGroupUpdateSchema>

export const PropertyUpdateSchema = Schema.Struct({
  calculationFormula: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Represents a formula that is used to compute a calculated property.',
      jsonSchemaExamples: [null],
    }),
  ),
  currencyPropertyName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string specifying the name of the property that holds the currency information, applicable when showCurrencySymbol is true.',
      jsonSchemaExamples: [null],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A description of the property that will be shown as help text in HubSpot.',
      jsonSchemaExamples: [null],
    }),
  ),
  displayOrder: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Properties are displayed in order starting with the lowest positive integer value. Values of -1 will cause the Property to be displayed after any positive values.',
      jsonSchemaExamples: [null],
    }),
  ),
  fieldType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description: 'Controls how the property appears in HubSpot.',
      jsonSchemaExamples: [null],
    }),
  ),
  formField: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not the property can be used in a HubSpot form.',
      jsonSchemaExamples: [null],
    }),
  ),
  groupName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the property group the property belongs to.',
      jsonSchemaExamples: [null],
    }),
  ),
  hidden: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "If true, the property won't be visible and can't be used in HubSpot.",
      jsonSchemaExamples: [null],
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable property label that will be shown in HubSpot.',
      jsonSchemaExamples: [null],
    }),
  ),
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
        "A string providing a hint for displaying number values. Valid values include 'unformatted', 'formatted', 'currency', 'percentage', 'duration', and 'probability'.",
      jsonSchemaExamples: [null],
    }),
  ),
  options: Schema.optionalKey(
    Schema.Array(OptionInputSchema).annotate({
      description: 'A list of valid options for the property.',
      jsonSchemaExamples: [null],
    }),
  ),
  showCurrencySymbol: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A boolean indicating whether to display a currency symbol for number fields formatted as currency.',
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
        "A string providing a hint for displaying text values. Valid values include 'unformatted_single_line', 'multi_line', 'email', 'phone_number', 'domain_name', 'ip_address', 'physical_address', and 'postal_code'.",
      jsonSchemaExamples: [null],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'bool',
      'date',
      'datetime',
      'enumeration',
      'number',
      'phone_number',
      'string',
    ]).annotate({ description: 'The data type of the property.', jsonSchemaExamples: [null] }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PropertyUpdate = Schema.Schema.Type<typeof PropertyUpdateSchema>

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
      dataSensitivity: Schema.Literals(['highly_sensitive', 'non_sensitive', 'sensitive'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('non_sensitive')))
        .annotate({ jsonSchemaExamples: [null] }),
      locale: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      properties: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(CollectionResponsePropertyNoPagingSchema),
})

export const postCrmProperties202609ObjectTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  json: Schema.toStandardSchemaV1(PropertyCreateSchema),
  response: Schema.toStandardSchemaV1(PropertySchema),
})

export const postCrmProperties202609ObjectTypeBatchArchiveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  json: Schema.toStandardSchemaV1(BatchInputPropertyNameSchema),
})

export const postCrmProperties202609ObjectTypeBatchCreateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  json: Schema.toStandardSchemaV1(BatchInputPropertyCreateSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Union([BatchResponsePropertySchema, BatchResponsePropertyWithErrorsSchema]),
  ),
})

export const postCrmProperties202609ObjectTypeBatchReadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      locale: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
    }),
  ),
  json: Schema.toStandardSchemaV1(BatchReadInputPropertyNameSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Union([BatchResponsePropertySchema, BatchResponsePropertyWithErrorsSchema]),
  ),
})

export const getCrmProperties202609ObjectTypeGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      locale: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(CollectionResponsePropertyGroupNoPagingSchema),
})

export const postCrmProperties202609ObjectTypeGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  json: Schema.toStandardSchemaV1(PropertyGroupCreateSchema),
  response: Schema.toStandardSchemaV1(PropertyGroupSchema),
})

export const getCrmProperties202609ObjectTypeGroupsGroupNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      groupName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      locale: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(PropertyGroupSchema),
})

export const deleteCrmProperties202609ObjectTypeGroupsGroupNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      groupName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
})

export const patchCrmProperties202609ObjectTypeGroupsGroupNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      groupName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(PropertyGroupUpdateSchema),
  response: Schema.toStandardSchemaV1(PropertyGroupSchema),
})

export const getCrmProperties202609ObjectTypePropertyNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      propertyName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    }),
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
      dataSensitivity: Schema.Literals(['highly_sensitive', 'non_sensitive', 'sensitive'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('non_sensitive')))
        .annotate({ jsonSchemaExamples: [null] }),
      locale: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      properties: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(PropertySchema),
})

export const deleteCrmProperties202609ObjectTypePropertyNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      propertyName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
})

export const patchCrmProperties202609ObjectTypePropertyNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      propertyName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(PropertyUpdateSchema),
  response: Schema.toStandardSchemaV1(PropertySchema),
})
