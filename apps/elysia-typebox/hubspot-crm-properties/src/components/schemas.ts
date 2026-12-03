import { t } from 'elysia'

export const OptionInputSchema = t.Object(
  {
    description: t.Optional(
      t.String({ example: null, description: 'A description of the option.' }),
    ),
    displayOrder: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        'Options are shown in order starting with the lowest positive integer value. Values of -1 will cause the option to be displayed after any positive values.',
    }),
    hidden: t.Boolean({ example: null, description: "Hidden options won't be shown in HubSpot." }),
    label: t.String({
      example: null,
      description: 'A human-readable option label that will be shown in HubSpot.',
    }),
    value: t.String({
      example: null,
      description:
        'The internal value of the option, which must be used when setting the property value through the API.',
    }),
  },
  { example: null },
)

export const PropertyCreateSchema = t.Object(
  {
    calculationFormula: t.Optional(
      t.String({
        example: null,
        description: 'Represents a formula that is used to compute a calculated property.',
      }),
    ),
    currencyPropertyName: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the name of the currency property.',
      }),
    ),
    dataSensitivity: t.Optional(
      t.UnionEnum(['highly_sensitive', 'non_sensitive', 'sensitive'], {
        example: null,
        description:
          'Indicates the sensitivity level of the property, with options: highly_sensitive, non_sensitive, or sensitive.',
        default: undefined,
      }),
    ),
    description: t.Optional(
      t.String({
        example: null,
        description: 'A description of the property that will be shown as help text in HubSpot.',
      }),
    ),
    displayOrder: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description:
          'Properties are displayed in order starting with the lowest positive integer value. Values of -1 will cause the property to be displayed after any positive values.',
      }),
    ),
    externalOptions: t.Optional(
      t.Boolean({
        example: null,
        description:
          "Applicable only for 'enumeration' type properties.  Should be set to true in conjunction with a 'referencedObjectType' of 'OWNER'.  Otherwise false.",
      }),
    ),
    fieldType: t.UnionEnum(
      [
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
      ],
      {
        example: null,
        description: 'Controls how the property appears in HubSpot.',
        default: undefined,
      },
    ),
    formField: t.Optional(
      t.Boolean({
        example: null,
        description: 'Whether or not the property can be used in a HubSpot form.',
      }),
    ),
    groupName: t.String({
      example: null,
      description: 'The name of the property group the property belongs to.',
    }),
    hasUniqueValue: t.Optional(
      t.Boolean({
        example: null,
        description:
          "Whether or not the property's value must be unique. Once set, this can't be changed.",
      }),
    ),
    hidden: t.Optional(
      t.Boolean({
        example: null,
        description: "If true, the property won't be visible and can't be used in HubSpot.",
      }),
    ),
    label: t.String({
      example: null,
      description: 'A human-readable property label that will be shown in HubSpot.',
    }),
    name: t.String({
      example: null,
      description:
        'The internal property name, which must be used when referencing the property via the API.',
    }),
    numberDisplayHint: t.Optional(
      t.UnionEnum(
        ['currency', 'duration', 'formatted', 'percentage', 'probability', 'unformatted'],
        {
          example: null,
          description:
            "A string providing a hint on how to display numbers. Valid values include 'unformatted', 'formatted', 'currency', 'percentage', 'duration', 'probability'.",
          default: undefined,
        },
      ),
    ),
    options: t.Optional(
      t.Array(OptionInputSchema, {
        example: null,
        description:
          'A list of valid options for the property. This field is required for enumerated properties.',
      }),
    ),
    referencedObjectType: t.Optional(
      t.String({
        example: null,
        description:
          "Should be set to 'OWNER' when 'externalOptions' is true, which causes the property to dynamically pull option values from the current HubSpot users.",
      }),
    ),
    showCurrencySymbol: t.Optional(
      t.Boolean({
        example: null,
        description:
          'A boolean indicating whether to show the currency symbol for currency fields.',
      }),
    ),
    textDisplayHint: t.Optional(
      t.UnionEnum(
        [
          'domain_name',
          'email',
          'ip_address',
          'multi_line',
          'phone_number',
          'physical_address',
          'postal_code',
          'unformatted_single_line',
        ],
        {
          example: null,
          description:
            "A string providing a hint on how to display text. Valid values include 'unformatted_single_line', 'multi_line', 'email', 'phone_number', 'domain_name', 'ip_address', 'physical_address', 'postal_code'.",
          default: undefined,
        },
      ),
    ),
    type: t.UnionEnum(
      ['bool', 'date', 'datetime', 'enumeration', 'number', 'phone_number', 'string'],
      { example: null, description: 'The data type of the property.', default: undefined },
    ),
  },
  { example: null },
)

export const BatchInputPropertyCreateSchema = t.Object(
  {
    inputs: t.Array(PropertyCreateSchema, {
      example: null,
      description:
        'An array of PropertyCreate objects, each representing a property to be created. This field is required.',
    }),
  },
  { example: null },
)

export const PropertyNameSchema = t.Object(
  { name: t.String({ example: null, description: 'The name of the property to read or modify.' }) },
  { example: null },
)

export const BatchInputPropertyNameSchema = t.Object(
  {
    inputs: t.Array(PropertyNameSchema, {
      example: null,
      description:
        'An array of property names to be processed in the batch operation. Each item in the array is a reference to a PropertyName object.',
    }),
  },
  { example: null },
)

export const BatchReadInputPropertyNameSchema = t.Object(
  {
    archived: t.Boolean({
      example: null,
      description: 'Specifies whether the property is archived.',
    }),
    dataSensitivity: t.UnionEnum(['highly_sensitive', 'non_sensitive', 'sensitive'], {
      example: null,
      description:
        "Indicates the sensitivity level of the data, such as 'non_sensitive', 'sensitive', or 'highly_sensitive'.",
      default: undefined,
    }),
    inputs: t.Array(PropertyNameSchema, {
      example: null,
      description:
        'An array of property names to be included in the batch read operation. Each item in the array is a reference to a PropertyName object.',
    }),
  },
  { example: null },
)

export const PropertyModificationMetadataSchema = t.Object(
  {
    archivable: t.Boolean({
      example: null,
      description: 'Specifies whether the property can be archived.',
    }),
    readOnlyDefinition: t.Boolean({
      example: null,
      description:
        "Indicates whether the property's definition is read-only and cannot be modified.",
    }),
    readOnlyOptions: t.Optional(
      t.Boolean({
        example: null,
        description:
          "Indicates whether the property's options are read-only and cannot be modified.",
      }),
    ),
    readOnlyValue: t.Boolean({
      example: null,
      description: "Indicates whether the property's value is read-only and cannot be modified.",
    }),
  },
  { example: null },
)

export const OptionSchema = t.Object(
  {
    description: t.Optional(
      t.String({ example: null, description: 'A description of the option.' }),
    ),
    displayOrder: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description:
          'Options are displayed in order starting with the lowest positive integer value. Values of -1 will cause the option to be displayed after any positive values.',
      }),
    ),
    hidden: t.Boolean({
      example: null,
      description: 'Hidden options will not be displayed in HubSpot.',
    }),
    label: t.String({
      example: null,
      description: 'A human-readable option label that will be shown in HubSpot.',
    }),
    value: t.String({
      example: null,
      description:
        'The internal value of the option, which must be used when setting the property value through the API.',
    }),
  },
  { example: null, description: 'A HubSpot property option' },
)

export const PropertySchema = t.Object(
  {
    archived: t.Optional(
      t.Boolean({ example: null, description: 'Whether or not the property is archived.' }),
    ),
    archivedAt: t.Optional(
      t.Date({ example: null, description: 'When the property was archived.' }),
    ),
    calculated: t.Optional(
      t.Boolean({
        example: null,
        description:
          'For default properties, true indicates that the property is calculated by a HubSpot process. It has no effect for custom properties.',
      }),
    ),
    calculationFormula: t.Optional(
      t.String({
        example: null,
        description: 'Represents a formula that is used to compute a calculated property.',
      }),
    ),
    createdAt: t.Optional(
      t.Date({
        example: null,
        description: 'The timestamp when the property was created, in ISO 8601 format.',
      }),
    ),
    createdUserId: t.Optional(
      t.String({
        example: null,
        description:
          'The internal user ID of the user who created the property in HubSpot. This field may not exist if the property was created outside of HubSpot.',
      }),
    ),
    currencyPropertyName: t.Optional(
      t.String({
        example: null,
        description:
          'The name of the currency property associated with this property, if applicable.',
      }),
    ),
    dataSensitivity: t.Optional(
      t.UnionEnum(['highly_sensitive', 'non_sensitive', 'sensitive'], {
        example: null,
        description:
          "The sensitivity level of the data. Valid values include 'non_sensitive', 'sensitive', and 'highly_sensitive'.",
        default: undefined,
      }),
    ),
    dateDisplayHint: t.Optional(
      t.UnionEnum(['absolute', 'absolute_with_relative', 'time_since', 'time_until'], {
        example: null,
        description:
          "Indicates how date values should be displayed, with options such as 'absolute', 'absolute_with_relative', 'time_since', or 'time_until'.",
        default: undefined,
      }),
    ),
    description: t.String({
      example: null,
      description: 'A description of the property that will be shown as help text in HubSpot.',
    }),
    displayOrder: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description:
          'Properties are shown in order, starting with the lowest positive integer value.',
      }),
    ),
    externalOptions: t.Optional(
      t.Boolean({
        example: null,
        description:
          'For default properties, true indicates that the options are stored externally to the property settings.',
      }),
    ),
    fieldType: t.String({
      example: null,
      description: 'Controls how the property appears in HubSpot.',
    }),
    formField: t.Optional(
      t.Boolean({
        example: null,
        description: 'Whether or not the property can be used in a HubSpot form.',
      }),
    ),
    groupName: t.String({
      example: null,
      description: 'The name of the property group the property belongs to.',
    }),
    hasUniqueValue: t.Optional(
      t.Boolean({
        example: null,
        description:
          "Whether or not the property's value must be unique. Once set, this can't be changed.",
      }),
    ),
    hidden: t.Optional(
      t.Boolean({
        example: false,
        description:
          "Whether or not the property will be hidden from the HubSpot UI. It's recommended this be set to false for custom properties.",
      }),
    ),
    hubspotDefined: t.Optional(
      t.Boolean({
        example: null,
        description: 'This will be true for default object properties built into HubSpot.',
      }),
    ),
    label: t.String({
      example: null,
      description: 'A human-readable property label that will be shown in HubSpot.',
    }),
    modificationMetadata: t.Optional(PropertyModificationMetadataSchema),
    name: t.String({
      example: null,
      description:
        'The internal property name, which must be used when referencing the property via the API.',
    }),
    numberDisplayHint: t.Optional(
      t.UnionEnum(
        ['currency', 'duration', 'formatted', 'percentage', 'probability', 'unformatted'],
        {
          example: null,
          description:
            "A hint for displaying number properties. Valid values include 'unformatted', 'formatted', 'currency', 'percentage', 'duration', and 'probability'.",
          default: undefined,
        },
      ),
    ),
    options: t.Array(OptionSchema, {
      example: null,
      description:
        'A list of valid options for the property. This field is required for enumerated properties, but will be empty for other property types.',
    }),
    referencedObjectType: t.Optional(
      t.String({
        example: null,
        description: "If this property is related to other object(s), they'll be listed here.",
      }),
    ),
    sensitiveDataCategories: t.Optional(
      t.Array(t.String({ example: null }), {
        example: null,
        description:
          'An array of categories indicating the sensitivity of the data contained in the property.',
      }),
    ),
    showCurrencySymbol: t.Optional(
      t.Boolean({
        example: null,
        description:
          'Whether or not the property will display the currency symbol set in the account settings.',
      }),
    ),
    textDisplayHint: t.Optional(
      t.UnionEnum(
        [
          'domain_name',
          'email',
          'ip_address',
          'multi_line',
          'phone_number',
          'physical_address',
          'postal_code',
          'unformatted_single_line',
        ],
        {
          example: null,
          description:
            "A hint for displaying text properties. Valid values include 'unformatted_single_line', 'multi_line', 'email', 'phone_number', 'domain_name', 'ip_address', 'physical_address', and 'postal_code'.",
          default: undefined,
        },
      ),
    ),
    type: t.String({ example: null, description: 'The property data type.' }),
    updatedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The timestamp when the property was last updated, in ISO 8601 format.',
      }),
    ),
    updatedUserId: t.Optional(
      t.String({
        example: null,
        description:
          'The internal user ID of the user who updated the property in HubSpot. This field may not exist if the property was updated outside of HubSpot.',
      }),
    ),
  },
  { example: null, description: 'A HubSpot property' },
)

export const BatchResponsePropertySchema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description: 'The timestamp indicating when the batch operation was completed.',
    }),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A collection of URLs linking to documentation or resources related to the batch operation.',
      }),
    ),
    requestedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The timestamp indicating when the batch operation was requested.',
      }),
    ),
    results: t.Array(PropertySchema, {
      example: null,
      description: 'An array of Property objects representing the results of the batch operation.',
    }),
    startedAt: t.Date({
      example: null,
      description: 'The timestamp indicating when the batch operation began processing.',
    }),
    status: t.UnionEnum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'], {
      example: null,
      description:
        'The current status of the batch operation, with possible values being CANCELED, COMPLETE, PENDING, or PROCESSING.',
      default: undefined,
    }),
  },
  { example: null },
)

export const ErrorDetailSchema = t.Object(
  {
    code: t.Optional(
      t.String({ example: null, description: 'The status code associated with the error detail' }),
    ),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{missingScopes=[scope1, scope2]}',
        description: 'Context about the error condition',
      }),
    ),
    in: t.Optional(
      t.String({
        example: null,
        description: 'The name of the field or parameter in which the error was found.',
      }),
    ),
    message: t.String({
      example: null,
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description: 'A specific category that contains more specific detail about the error',
      }),
    ),
  },
  {
    example: null,
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  },
)

export const StandardErrorSchema = t.Object(
  {
    category: t.String({ example: null, description: 'The main category of the error.' }),
    context: t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
      example: null,
      description: 'Additional context-specific information related to the error.',
    }),
    errors: t.Array(ErrorDetailSchema, {
      example: null,
      description: 'The detailed error objects.',
    }),
    id: t.Optional(t.String({ example: null, description: 'A unique ID for the error instance.' })),
    links: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description: 'URLs linking to documentation or resources associated with the error.',
    }),
    message: t.String({
      example: null,
      description: 'A human-readable string describing the error and possible remediation steps.',
    }),
    status: t.String({
      example: null,
      description: 'The HTTP status code associated with the error.',
    }),
    subCategory: t.Optional(
      t.Object(
        {},
        { example: null, description: 'A more specific error category within each main category.' },
      ),
    ),
  },
  {
    example: null,
    description:
      'Represents a standard error response in the HubSpot API, providing detailed information about an error that occurred during an API request.',
  },
)

export const BatchResponsePropertyWithErrorsSchema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
    }),
    errors: t.Optional(
      t.Array(StandardErrorSchema, {
        example: null,
        description:
          'An array of errors encountered during the batch operation, each represented by a StandardError object.',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of link names to their associated URIs, providing additional information or actions related to the batch operation.',
      }),
    ),
    numErrors: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The number of errors encountered during the batch operation.',
      }),
    ),
    requestedAt: t.Optional(
      t.Date({
        example: null,
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
      }),
    ),
    results: t.Array(PropertySchema, {
      example: null,
      description: 'An array of properties that were processed in the batch operation.',
    }),
    startedAt: t.Date({
      example: null,
      description: 'The date and time when the batch operation started, in ISO 8601 format.',
    }),
    status: t.UnionEnum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'], {
      example: null,
      description:
        "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
      default: undefined,
    }),
  },
  { example: null },
)

export const PropertyGroupSchema = t.Object(
  {
    archived: t.Boolean({
      example: null,
      description: 'Indicates whether the property group is archived.',
    }),
    displayOrder: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description:
          'Property groups are displayed in order starting with the lowest positive integer value. Values of -1 will cause the property group to be displayed after any positive values.',
      }),
    ),
    label: t.String({
      example: null,
      description: 'A human-readable label that will be shown in HubSpot.',
    }),
    name: t.String({
      example: null,
      description:
        'The internal property group name, which must be used when referencing the property group via the API.',
    }),
  },
  { example: null },
)

export const CollectionResponsePropertyGroupNoPagingSchema = t.Object(
  {
    results: t.Array(PropertyGroupSchema, {
      example: null,
      description:
        'An array of property groups, where each group is represented by a PropertyGroup object.',
    }),
  },
  { example: null },
)

export const CollectionResponsePropertyNoPagingSchema = t.Object(
  {
    results: t.Array(PropertySchema, {
      example: null,
      description:
        'An array of Property objects, each representing a specific property associated with the object type. This array contains the details of each property such as name, label, type, and other metadata.',
    }),
  },
  { example: null },
)

export const ErrorSchema = t.Object(
  {
    category: t.String({ example: null, description: 'The error category' }),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}',
        description: 'Context about the error condition',
      }),
    ),
    correlationId: t.String({
      format: 'uuid',
      example: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      description:
        'A unique identifier for the request. Include this value with any error reports or support tickets',
    }),
    errors: t.Optional(
      t.Array(ErrorDetailSchema, {
        example: null,
        description: 'further information about the error',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
      }),
    ),
    message: t.String({
      example: 'An error occurred',
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description: 'A specific category that contains more specific detail about the error',
      }),
    ),
  },
  {
    example: {
      message: 'Invalid input (details will vary based on the error)',
      correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      category: 'VALIDATION_ERROR',
      links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
    },
    description:
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  },
)

export const PropertyGroupCreateSchema = t.Object(
  {
    displayOrder: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description:
          'Property groups are displayed in order starting with the lowest positive integer value. Values of -1 will cause the property group to be displayed after any positive values.',
      }),
    ),
    label: t.String({
      example: null,
      description: 'A human-readable label that will be shown in HubSpot.',
    }),
    name: t.String({
      example: null,
      description:
        'The internal property group name, which must be used when referencing the property group via the API.',
    }),
  },
  { example: null },
)

export const PropertyGroupUpdateSchema = t.Object(
  {
    displayOrder: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description:
          'Property groups are displayed in order starting with the lowest positive integer value. Values of -1 will cause the property group to be displayed after any positive values.',
      }),
    ),
    label: t.Optional(
      t.String({
        example: null,
        description: 'A human-readable label that will be shown in HubSpot.',
      }),
    ),
  },
  { example: null },
)

export const PropertyUpdateSchema = t.Object(
  {
    calculationFormula: t.Optional(
      t.String({
        example: null,
        description: 'Represents a formula that is used to compute a calculated property.',
      }),
    ),
    currencyPropertyName: t.Optional(
      t.String({
        example: null,
        description:
          'A string specifying the name of the property that holds the currency information, applicable when showCurrencySymbol is true.',
      }),
    ),
    description: t.Optional(
      t.String({
        example: null,
        description: 'A description of the property that will be shown as help text in HubSpot.',
      }),
    ),
    displayOrder: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description:
          'Properties are displayed in order starting with the lowest positive integer value. Values of -1 will cause the Property to be displayed after any positive values.',
      }),
    ),
    fieldType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          example: null,
          description: 'Controls how the property appears in HubSpot.',
          default: undefined,
        },
      ),
    ),
    formField: t.Optional(
      t.Boolean({
        example: null,
        description: 'Whether or not the property can be used in a HubSpot form.',
      }),
    ),
    groupName: t.Optional(
      t.String({
        example: null,
        description: 'The name of the property group the property belongs to.',
      }),
    ),
    hidden: t.Optional(
      t.Boolean({
        example: null,
        description: "If true, the property won't be visible and can't be used in HubSpot.",
      }),
    ),
    label: t.Optional(
      t.String({
        example: null,
        description: 'A human-readable property label that will be shown in HubSpot.',
      }),
    ),
    numberDisplayHint: t.Optional(
      t.UnionEnum(
        ['currency', 'duration', 'formatted', 'percentage', 'probability', 'unformatted'],
        {
          example: null,
          description:
            "A string providing a hint for displaying number values. Valid values include 'unformatted', 'formatted', 'currency', 'percentage', 'duration', and 'probability'.",
          default: undefined,
        },
      ),
    ),
    options: t.Optional(
      t.Array(OptionInputSchema, {
        example: null,
        description: 'A list of valid options for the property.',
      }),
    ),
    showCurrencySymbol: t.Optional(
      t.Boolean({
        example: null,
        description:
          'A boolean indicating whether to display a currency symbol for number fields formatted as currency.',
      }),
    ),
    textDisplayHint: t.Optional(
      t.UnionEnum(
        [
          'domain_name',
          'email',
          'ip_address',
          'multi_line',
          'phone_number',
          'physical_address',
          'postal_code',
          'unformatted_single_line',
        ],
        {
          example: null,
          description:
            "A string providing a hint for displaying text values. Valid values include 'unformatted_single_line', 'multi_line', 'email', 'phone_number', 'domain_name', 'ip_address', 'physical_address', and 'postal_code'.",
          default: undefined,
        },
      ),
    ),
    type: t.Optional(
      t.UnionEnum(['bool', 'date', 'datetime', 'enumeration', 'number', 'phone_number', 'string'], {
        example: null,
        description: 'The data type of the property.',
        default: undefined,
      }),
    ),
  },
  { example: null },
)
