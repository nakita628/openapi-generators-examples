import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const OptionInputSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'A description of the option.', examples: [null] }),
    ),
    displayOrder: Type.Integer({
      description:
        'Options are shown in order starting with the lowest positive integer value. Values of -1 will cause the option to be displayed after any positive values.',
      examples: [null],
    }),
    hidden: Type.Boolean({
      description: "Hidden options won't be shown in HubSpot.",
      examples: [null],
    }),
    label: Type.String({
      description: 'A human-readable option label that will be shown in HubSpot.',
      examples: [null],
    }),
    value: Type.String({
      description:
        'The internal value of the option, which must be used when setting the property value through the API.',
      examples: [null],
    }),
  },
  { ref: 'OptionInput', examples: [null] },
)

export type OptionInput = Static<typeof OptionInputSchema>

export const PropertyCreateSchema = Type.Object(
  {
    calculationFormula: Type.Optional(
      Type.String({
        description: 'Represents a formula that is used to compute a calculated property.',
        examples: [null],
      }),
    ),
    currencyPropertyName: Type.Optional(
      Type.String({
        description: 'A string representing the name of the currency property.',
        examples: [null],
      }),
    ),
    dataSensitivity: Type.Optional(
      Type.Union(
        [
          Type.Literal('highly_sensitive'),
          Type.Literal('non_sensitive'),
          Type.Literal('sensitive'),
        ],
        {
          description:
            'Indicates the sensitivity level of the property, with options: highly_sensitive, non_sensitive, or sensitive.',
          examples: [null],
        },
      ),
    ),
    description: Type.Optional(
      Type.String({
        description: 'A description of the property that will be shown as help text in HubSpot.',
        examples: [null],
      }),
    ),
    displayOrder: Type.Optional(
      Type.Integer({
        description:
          'Properties are displayed in order starting with the lowest positive integer value. Values of -1 will cause the property to be displayed after any positive values.',
        examples: [null],
      }),
    ),
    externalOptions: Type.Optional(
      Type.Boolean({
        description:
          "Applicable only for 'enumeration' type properties.  Should be set to true in conjunction with a 'referencedObjectType' of 'OWNER'.  Otherwise false.",
        examples: [null],
      }),
    ),
    fieldType: Type.Union(
      [
        Type.Literal('booleancheckbox'),
        Type.Literal('calculation_equation'),
        Type.Literal('checkbox'),
        Type.Literal('date'),
        Type.Literal('file'),
        Type.Literal('html'),
        Type.Literal('number'),
        Type.Literal('phonenumber'),
        Type.Literal('radio'),
        Type.Literal('select'),
        Type.Literal('text'),
        Type.Literal('textarea'),
      ],
      { description: 'Controls how the property appears in HubSpot.', examples: [null] },
    ),
    formField: Type.Optional(
      Type.Boolean({
        description: 'Whether or not the property can be used in a HubSpot form.',
        examples: [null],
      }),
    ),
    groupName: Type.String({
      description: 'The name of the property group the property belongs to.',
      examples: [null],
    }),
    hasUniqueValue: Type.Optional(
      Type.Boolean({
        description:
          "Whether or not the property's value must be unique. Once set, this can't be changed.",
        examples: [null],
      }),
    ),
    hidden: Type.Optional(
      Type.Boolean({
        description: "If true, the property won't be visible and can't be used in HubSpot.",
        examples: [null],
      }),
    ),
    label: Type.String({
      description: 'A human-readable property label that will be shown in HubSpot.',
      examples: [null],
    }),
    name: Type.String({
      description:
        'The internal property name, which must be used when referencing the property via the API.',
      examples: [null],
    }),
    numberDisplayHint: Type.Optional(
      Type.Union(
        [
          Type.Literal('currency'),
          Type.Literal('duration'),
          Type.Literal('formatted'),
          Type.Literal('percentage'),
          Type.Literal('probability'),
          Type.Literal('unformatted'),
        ],
        {
          description:
            "A string providing a hint on how to display numbers. Valid values include 'unformatted', 'formatted', 'currency', 'percentage', 'duration', 'probability'.",
          examples: [null],
        },
      ),
    ),
    options: Type.Optional(
      Type.Array(OptionInputSchema, {
        description:
          'A list of valid options for the property. This field is required for enumerated properties.',
        examples: [null],
      }),
    ),
    referencedObjectType: Type.Optional(
      Type.String({
        description:
          "Should be set to 'OWNER' when 'externalOptions' is true, which causes the property to dynamically pull option values from the current HubSpot users.",
        examples: [null],
      }),
    ),
    showCurrencySymbol: Type.Optional(
      Type.Boolean({
        description:
          'A boolean indicating whether to show the currency symbol for currency fields.',
        examples: [null],
      }),
    ),
    textDisplayHint: Type.Optional(
      Type.Union(
        [
          Type.Literal('domain_name'),
          Type.Literal('email'),
          Type.Literal('ip_address'),
          Type.Literal('multi_line'),
          Type.Literal('phone_number'),
          Type.Literal('physical_address'),
          Type.Literal('postal_code'),
          Type.Literal('unformatted_single_line'),
        ],
        {
          description:
            "A string providing a hint on how to display text. Valid values include 'unformatted_single_line', 'multi_line', 'email', 'phone_number', 'domain_name', 'ip_address', 'physical_address', 'postal_code'.",
          examples: [null],
        },
      ),
    ),
    type: Type.Union(
      [
        Type.Literal('bool'),
        Type.Literal('date'),
        Type.Literal('datetime'),
        Type.Literal('enumeration'),
        Type.Literal('number'),
        Type.Literal('phone_number'),
        Type.Literal('string'),
      ],
      { description: 'The data type of the property.', examples: [null] },
    ),
  },
  { ref: 'PropertyCreate', examples: [null] },
)

export type PropertyCreate = Static<typeof PropertyCreateSchema>

export const BatchInputPropertyCreateSchema = Type.Object(
  {
    inputs: Type.Array(PropertyCreateSchema, {
      description:
        'An array of PropertyCreate objects, each representing a property to be created. This field is required.',
      examples: [null],
    }),
  },
  { ref: 'BatchInputPropertyCreate', examples: [null] },
)

export type BatchInputPropertyCreate = Static<typeof BatchInputPropertyCreateSchema>

export const PropertyNameSchema = Type.Object(
  {
    name: Type.String({
      description: 'The name of the property to read or modify.',
      examples: [null],
    }),
  },
  { ref: 'PropertyName', examples: [null] },
)

export type PropertyName = Static<typeof PropertyNameSchema>

export const BatchInputPropertyNameSchema = Type.Object(
  {
    inputs: Type.Array(PropertyNameSchema, {
      description:
        'An array of property names to be processed in the batch operation. Each item in the array is a reference to a PropertyName object.',
      examples: [null],
    }),
  },
  { ref: 'BatchInputPropertyName', examples: [null] },
)

export type BatchInputPropertyName = Static<typeof BatchInputPropertyNameSchema>

export const BatchReadInputPropertyNameSchema = Type.Object(
  {
    archived: Type.Boolean({
      description: 'Specifies whether the property is archived.',
      examples: [null],
    }),
    dataSensitivity: Type.Union(
      [Type.Literal('highly_sensitive'), Type.Literal('non_sensitive'), Type.Literal('sensitive')],
      {
        description:
          "Indicates the sensitivity level of the data, such as 'non_sensitive', 'sensitive', or 'highly_sensitive'.",
        examples: [null],
      },
    ),
    inputs: Type.Array(PropertyNameSchema, {
      description:
        'An array of property names to be included in the batch read operation. Each item in the array is a reference to a PropertyName object.',
      examples: [null],
    }),
  },
  { ref: 'BatchReadInputPropertyName', examples: [null] },
)

export type BatchReadInputPropertyName = Static<typeof BatchReadInputPropertyNameSchema>

export const PropertyModificationMetadataSchema = Type.Object(
  {
    archivable: Type.Boolean({
      description: 'Specifies whether the property can be archived.',
      examples: [null],
    }),
    readOnlyDefinition: Type.Boolean({
      description:
        "Indicates whether the property's definition is read-only and cannot be modified.",
      examples: [null],
    }),
    readOnlyOptions: Type.Optional(
      Type.Boolean({
        description:
          "Indicates whether the property's options are read-only and cannot be modified.",
        examples: [null],
      }),
    ),
    readOnlyValue: Type.Boolean({
      description: "Indicates whether the property's value is read-only and cannot be modified.",
      examples: [null],
    }),
  },
  { ref: 'PropertyModificationMetadata', examples: [null] },
)

export type PropertyModificationMetadata = Static<typeof PropertyModificationMetadataSchema>

export const OptionSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'A description of the option.', examples: [null] }),
    ),
    displayOrder: Type.Optional(
      Type.Integer({
        description:
          'Options are displayed in order starting with the lowest positive integer value. Values of -1 will cause the option to be displayed after any positive values.',
        examples: [null],
      }),
    ),
    hidden: Type.Boolean({
      description: 'Hidden options will not be displayed in HubSpot.',
      examples: [null],
    }),
    label: Type.String({
      description: 'A human-readable option label that will be shown in HubSpot.',
      examples: [null],
    }),
    value: Type.String({
      description:
        'The internal value of the option, which must be used when setting the property value through the API.',
      examples: [null],
    }),
  },
  { ref: 'Option', description: 'A HubSpot property option', examples: [null] },
)

export type Option = Static<typeof OptionSchema>

export const PropertySchema = Type.Object(
  {
    archived: Type.Optional(
      Type.Boolean({ description: 'Whether or not the property is archived.', examples: [null] }),
    ),
    archivedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the property was archived.',
        examples: [null],
      }),
    ),
    calculated: Type.Optional(
      Type.Boolean({
        description:
          'For default properties, true indicates that the property is calculated by a HubSpot process. It has no effect for custom properties.',
        examples: [null],
      }),
    ),
    calculationFormula: Type.Optional(
      Type.String({
        description: 'Represents a formula that is used to compute a calculated property.',
        examples: [null],
      }),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The timestamp when the property was created, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    createdUserId: Type.Optional(
      Type.String({
        description:
          'The internal user ID of the user who created the property in HubSpot. This field may not exist if the property was created outside of HubSpot.',
        examples: [null],
      }),
    ),
    currencyPropertyName: Type.Optional(
      Type.String({
        description:
          'The name of the currency property associated with this property, if applicable.',
        examples: [null],
      }),
    ),
    dataSensitivity: Type.Optional(
      Type.Union(
        [
          Type.Literal('highly_sensitive'),
          Type.Literal('non_sensitive'),
          Type.Literal('sensitive'),
        ],
        {
          description:
            "The sensitivity level of the data. Valid values include 'non_sensitive', 'sensitive', and 'highly_sensitive'.",
          examples: [null],
        },
      ),
    ),
    dateDisplayHint: Type.Optional(
      Type.Union(
        [
          Type.Literal('absolute'),
          Type.Literal('absolute_with_relative'),
          Type.Literal('time_since'),
          Type.Literal('time_until'),
        ],
        {
          description:
            "Indicates how date values should be displayed, with options such as 'absolute', 'absolute_with_relative', 'time_since', or 'time_until'.",
          examples: [null],
        },
      ),
    ),
    description: Type.String({
      description: 'A description of the property that will be shown as help text in HubSpot.',
      examples: [null],
    }),
    displayOrder: Type.Optional(
      Type.Integer({
        description:
          'Properties are shown in order, starting with the lowest positive integer value.',
        examples: [null],
      }),
    ),
    externalOptions: Type.Optional(
      Type.Boolean({
        description:
          'For default properties, true indicates that the options are stored externally to the property settings.',
        examples: [null],
      }),
    ),
    fieldType: Type.String({
      description: 'Controls how the property appears in HubSpot.',
      examples: [null],
    }),
    formField: Type.Optional(
      Type.Boolean({
        description: 'Whether or not the property can be used in a HubSpot form.',
        examples: [null],
      }),
    ),
    groupName: Type.String({
      description: 'The name of the property group the property belongs to.',
      examples: [null],
    }),
    hasUniqueValue: Type.Optional(
      Type.Boolean({
        description:
          "Whether or not the property's value must be unique. Once set, this can't be changed.",
        examples: [null],
      }),
    ),
    hidden: Type.Optional(
      Type.Boolean({
        description:
          "Whether or not the property will be hidden from the HubSpot UI. It's recommended this be set to false for custom properties.",
        examples: [false],
      }),
    ),
    hubspotDefined: Type.Optional(
      Type.Boolean({
        description: 'This will be true for default object properties built into HubSpot.',
        examples: [null],
      }),
    ),
    label: Type.String({
      description: 'A human-readable property label that will be shown in HubSpot.',
      examples: [null],
    }),
    modificationMetadata: Type.Optional(PropertyModificationMetadataSchema),
    name: Type.String({
      description:
        'The internal property name, which must be used when referencing the property via the API.',
      examples: [null],
    }),
    numberDisplayHint: Type.Optional(
      Type.Union(
        [
          Type.Literal('currency'),
          Type.Literal('duration'),
          Type.Literal('formatted'),
          Type.Literal('percentage'),
          Type.Literal('probability'),
          Type.Literal('unformatted'),
        ],
        {
          description:
            "A hint for displaying number properties. Valid values include 'unformatted', 'formatted', 'currency', 'percentage', 'duration', and 'probability'.",
          examples: [null],
        },
      ),
    ),
    options: Type.Array(OptionSchema, {
      description:
        'A list of valid options for the property. This field is required for enumerated properties, but will be empty for other property types.',
      examples: [null],
    }),
    referencedObjectType: Type.Optional(
      Type.String({
        description: "If this property is related to other object(s), they'll be listed here.",
        examples: [null],
      }),
    ),
    sensitiveDataCategories: Type.Optional(
      Type.Array(Type.String({ examples: [null] }), {
        description:
          'An array of categories indicating the sensitivity of the data contained in the property.',
        examples: [null],
      }),
    ),
    showCurrencySymbol: Type.Optional(
      Type.Boolean({
        description:
          'Whether or not the property will display the currency symbol set in the account settings.',
        examples: [null],
      }),
    ),
    textDisplayHint: Type.Optional(
      Type.Union(
        [
          Type.Literal('domain_name'),
          Type.Literal('email'),
          Type.Literal('ip_address'),
          Type.Literal('multi_line'),
          Type.Literal('phone_number'),
          Type.Literal('physical_address'),
          Type.Literal('postal_code'),
          Type.Literal('unformatted_single_line'),
        ],
        {
          description:
            "A hint for displaying text properties. Valid values include 'unformatted_single_line', 'multi_line', 'email', 'phone_number', 'domain_name', 'ip_address', 'physical_address', and 'postal_code'.",
          examples: [null],
        },
      ),
    ),
    type: Type.String({ description: 'The property data type.', examples: [null] }),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The timestamp when the property was last updated, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    updatedUserId: Type.Optional(
      Type.String({
        description:
          'The internal user ID of the user who updated the property in HubSpot. This field may not exist if the property was updated outside of HubSpot.',
        examples: [null],
      }),
    ),
  },
  { ref: 'Property', description: 'A HubSpot property', examples: [null] },
)

export type Property = Static<typeof PropertySchema>

export const BatchResponsePropertySchema = Type.Object(
  {
    completedAt: Type.String({
      format: 'date-time',
      description: 'The timestamp indicating when the batch operation was completed.',
      examples: [null],
    }),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'A collection of URLs linking to documentation or resources related to the batch operation.',
        examples: [null],
      }),
    ),
    requestedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The timestamp indicating when the batch operation was requested.',
        examples: [null],
      }),
    ),
    results: Type.Array(PropertySchema, {
      description: 'An array of Property objects representing the results of the batch operation.',
      examples: [null],
    }),
    startedAt: Type.String({
      format: 'date-time',
      description: 'The timestamp indicating when the batch operation began processing.',
      examples: [null],
    }),
    status: Type.Union(
      [
        Type.Literal('CANCELED'),
        Type.Literal('COMPLETE'),
        Type.Literal('PENDING'),
        Type.Literal('PROCESSING'),
      ],
      {
        description:
          'The current status of the batch operation, with possible values being CANCELED, COMPLETE, PENDING, or PROCESSING.',
        examples: [null],
      },
    ),
  },
  { ref: 'BatchResponseProperty', examples: [null] },
)

export type BatchResponseProperty = Static<typeof BatchResponsePropertySchema>

export const ErrorDetailSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        description: 'The status code associated with the error detail',
        examples: [null],
      }),
    ),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description: 'Context about the error condition',
          examples: ['{missingScopes=[scope1, scope2]}'],
        },
      ),
    ),
    in: Type.Optional(
      Type.String({
        description: 'The name of the field or parameter in which the error was found.',
        examples: [null],
      }),
    ),
    message: Type.String({
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
      examples: [null],
    }),
    subCategory: Type.Optional(
      Type.String({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'ErrorDetail',
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    examples: [null],
  },
)

export type ErrorDetail = Static<typeof ErrorDetailSchema>

export const StandardErrorSchema = Type.Object(
  {
    category: Type.String({ description: 'The main category of the error.', examples: [null] }),
    context: Type.Record(
      Type.String(),
      Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
      {
        description: 'Additional context-specific information related to the error.',
        examples: [null],
      },
    ),
    errors: Type.Array(ErrorDetailSchema, {
      description: 'The detailed error objects.',
      examples: [null],
    }),
    id: Type.Optional(
      Type.String({ description: 'A unique ID for the error instance.', examples: [null] }),
    ),
    links: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description: 'URLs linking to documentation or resources associated with the error.',
      examples: [null],
    }),
    message: Type.String({
      description: 'A human-readable string describing the error and possible remediation steps.',
      examples: [null],
    }),
    status: Type.String({
      description: 'The HTTP status code associated with the error.',
      examples: [null],
    }),
    subCategory: Type.Optional(
      Type.Object(
        {},
        {
          description: 'A more specific error category within each main category.',
          examples: [null],
        },
      ),
    ),
  },
  {
    ref: 'StandardError',
    description:
      'Represents a standard error response in the HubSpot API, providing detailed information about an error that occurred during an API request.',
    examples: [null],
  },
)

export type StandardError = Static<typeof StandardErrorSchema>

export const BatchResponsePropertyWithErrorsSchema = Type.Object(
  {
    completedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
      examples: [null],
    }),
    errors: Type.Optional(
      Type.Array(StandardErrorSchema, {
        description:
          'An array of errors encountered during the batch operation, each represented by a StandardError object.',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'A map of link names to their associated URIs, providing additional information or actions related to the batch operation.',
        examples: [null],
      }),
    ),
    numErrors: Type.Optional(
      Type.Integer({
        description: 'The number of errors encountered during the batch operation.',
        examples: [null],
      }),
    ),
    requestedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    results: Type.Array(PropertySchema, {
      description: 'An array of properties that were processed in the batch operation.',
      examples: [null],
    }),
    startedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the batch operation started, in ISO 8601 format.',
      examples: [null],
    }),
    status: Type.Union(
      [
        Type.Literal('CANCELED'),
        Type.Literal('COMPLETE'),
        Type.Literal('PENDING'),
        Type.Literal('PROCESSING'),
      ],
      {
        description:
          "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
        examples: [null],
      },
    ),
  },
  { ref: 'BatchResponsePropertyWithErrors', examples: [null] },
)

export type BatchResponsePropertyWithErrors = Static<typeof BatchResponsePropertyWithErrorsSchema>

export const PropertyGroupSchema = Type.Object(
  {
    archived: Type.Boolean({
      description: 'Indicates whether the property group is archived.',
      examples: [null],
    }),
    displayOrder: Type.Optional(
      Type.Integer({
        description:
          'Property groups are displayed in order starting with the lowest positive integer value. Values of -1 will cause the property group to be displayed after any positive values.',
        examples: [null],
      }),
    ),
    label: Type.String({
      description: 'A human-readable label that will be shown in HubSpot.',
      examples: [null],
    }),
    name: Type.String({
      description:
        'The internal property group name, which must be used when referencing the property group via the API.',
      examples: [null],
    }),
  },
  { ref: 'PropertyGroup', examples: [null] },
)

export type PropertyGroup = Static<typeof PropertyGroupSchema>

export const CollectionResponsePropertyGroupNoPagingSchema = Type.Object(
  {
    results: Type.Array(PropertyGroupSchema, {
      description:
        'An array of property groups, where each group is represented by a PropertyGroup object.',
      examples: [null],
    }),
  },
  { ref: 'CollectionResponsePropertyGroupNoPaging', examples: [null] },
)

export type CollectionResponsePropertyGroupNoPaging = Static<
  typeof CollectionResponsePropertyGroupNoPagingSchema
>

export const CollectionResponsePropertyNoPagingSchema = Type.Object(
  {
    results: Type.Array(PropertySchema, {
      description:
        'An array of Property objects, each representing a specific property associated with the object type. This array contains the details of each property such as name, label, type, and other metadata.',
      examples: [null],
    }),
  },
  { ref: 'CollectionResponsePropertyNoPaging', examples: [null] },
)

export type CollectionResponsePropertyNoPaging = Static<
  typeof CollectionResponsePropertyNoPagingSchema
>

export const ErrorSchema = Type.Object(
  {
    category: Type.String({ description: 'The error category', examples: [null] }),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description: 'Context about the error condition',
          examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
        },
      ),
    ),
    correlationId: Type.String({
      format: 'uuid',
      description:
        'A unique identifier for the request. Include this value with any error reports or support tickets',
      examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
    }),
    errors: Type.Optional(
      Type.Array(ErrorDetailSchema, {
        description: 'further information about the error',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        examples: [null],
      }),
    ),
    message: Type.String({
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
      examples: ['An error occurred'],
    }),
    subCategory: Type.Optional(
      Type.String({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'Error',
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
  },
)

export type Error = Static<typeof ErrorSchema>

export const PropertyGroupCreateSchema = Type.Object(
  {
    displayOrder: Type.Optional(
      Type.Integer({
        description:
          'Property groups are displayed in order starting with the lowest positive integer value. Values of -1 will cause the property group to be displayed after any positive values.',
        examples: [null],
      }),
    ),
    label: Type.String({
      description: 'A human-readable label that will be shown in HubSpot.',
      examples: [null],
    }),
    name: Type.String({
      description:
        'The internal property group name, which must be used when referencing the property group via the API.',
      examples: [null],
    }),
  },
  { ref: 'PropertyGroupCreate', examples: [null] },
)

export type PropertyGroupCreate = Static<typeof PropertyGroupCreateSchema>

export const PropertyGroupUpdateSchema = Type.Object(
  {
    displayOrder: Type.Optional(
      Type.Integer({
        description:
          'Property groups are displayed in order starting with the lowest positive integer value. Values of -1 will cause the property group to be displayed after any positive values.',
        examples: [null],
      }),
    ),
    label: Type.Optional(
      Type.String({
        description: 'A human-readable label that will be shown in HubSpot.',
        examples: [null],
      }),
    ),
  },
  { ref: 'PropertyGroupUpdate', examples: [null] },
)

export type PropertyGroupUpdate = Static<typeof PropertyGroupUpdateSchema>

export const PropertyUpdateSchema = Type.Object(
  {
    calculationFormula: Type.Optional(
      Type.String({
        description: 'Represents a formula that is used to compute a calculated property.',
        examples: [null],
      }),
    ),
    currencyPropertyName: Type.Optional(
      Type.String({
        description:
          'A string specifying the name of the property that holds the currency information, applicable when showCurrencySymbol is true.',
        examples: [null],
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'A description of the property that will be shown as help text in HubSpot.',
        examples: [null],
      }),
    ),
    displayOrder: Type.Optional(
      Type.Integer({
        description:
          'Properties are displayed in order starting with the lowest positive integer value. Values of -1 will cause the Property to be displayed after any positive values.',
        examples: [null],
      }),
    ),
    fieldType: Type.Optional(
      Type.Union(
        [
          Type.Literal('booleancheckbox'),
          Type.Literal('calculation_equation'),
          Type.Literal('checkbox'),
          Type.Literal('date'),
          Type.Literal('file'),
          Type.Literal('html'),
          Type.Literal('number'),
          Type.Literal('phonenumber'),
          Type.Literal('radio'),
          Type.Literal('select'),
          Type.Literal('text'),
          Type.Literal('textarea'),
        ],
        { description: 'Controls how the property appears in HubSpot.', examples: [null] },
      ),
    ),
    formField: Type.Optional(
      Type.Boolean({
        description: 'Whether or not the property can be used in a HubSpot form.',
        examples: [null],
      }),
    ),
    groupName: Type.Optional(
      Type.String({
        description: 'The name of the property group the property belongs to.',
        examples: [null],
      }),
    ),
    hidden: Type.Optional(
      Type.Boolean({
        description: "If true, the property won't be visible and can't be used in HubSpot.",
        examples: [null],
      }),
    ),
    label: Type.Optional(
      Type.String({
        description: 'A human-readable property label that will be shown in HubSpot.',
        examples: [null],
      }),
    ),
    numberDisplayHint: Type.Optional(
      Type.Union(
        [
          Type.Literal('currency'),
          Type.Literal('duration'),
          Type.Literal('formatted'),
          Type.Literal('percentage'),
          Type.Literal('probability'),
          Type.Literal('unformatted'),
        ],
        {
          description:
            "A string providing a hint for displaying number values. Valid values include 'unformatted', 'formatted', 'currency', 'percentage', 'duration', and 'probability'.",
          examples: [null],
        },
      ),
    ),
    options: Type.Optional(
      Type.Array(OptionInputSchema, {
        description: 'A list of valid options for the property.',
        examples: [null],
      }),
    ),
    showCurrencySymbol: Type.Optional(
      Type.Boolean({
        description:
          'A boolean indicating whether to display a currency symbol for number fields formatted as currency.',
        examples: [null],
      }),
    ),
    textDisplayHint: Type.Optional(
      Type.Union(
        [
          Type.Literal('domain_name'),
          Type.Literal('email'),
          Type.Literal('ip_address'),
          Type.Literal('multi_line'),
          Type.Literal('phone_number'),
          Type.Literal('physical_address'),
          Type.Literal('postal_code'),
          Type.Literal('unformatted_single_line'),
        ],
        {
          description:
            "A string providing a hint for displaying text values. Valid values include 'unformatted_single_line', 'multi_line', 'email', 'phone_number', 'domain_name', 'ip_address', 'physical_address', and 'postal_code'.",
          examples: [null],
        },
      ),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('bool'),
          Type.Literal('date'),
          Type.Literal('datetime'),
          Type.Literal('enumeration'),
          Type.Literal('number'),
          Type.Literal('phone_number'),
          Type.Literal('string'),
        ],
        { description: 'The data type of the property.', examples: [null] },
      ),
    ),
  },
  { ref: 'PropertyUpdate', examples: [null] },
)

export type PropertyUpdate = Static<typeof PropertyUpdateSchema>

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
  content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)), example: null } },
}
