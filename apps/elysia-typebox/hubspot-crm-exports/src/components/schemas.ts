import { t } from 'elysia'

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
    category: t.String({
      example: null,
      description: 'A string indicating the general category of the error.',
    }),
    context: t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
      example: null,
      description: 'Context about the error condition',
    }),
    errors: t.Array(ErrorDetailSchema, {
      example: null,
      description: 'An array of ErrorDetail objects providing further information about the error.',
    }),
    id: t.Optional(
      t.String({
        example: null,
        description: 'A string that uniquely identifies this error instance.',
      }),
    ),
    links: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description:
        'An object mapping link names to associated URIs that contain documentation about the error or recommended remediation steps.',
    }),
    message: t.String({
      example: null,
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
    }),
    status: t.String({
      example: null,
      description: 'A string representing the status of the error.',
    }),
    subCategory: t.Optional(
      t.Object(
        {},
        {
          example: null,
          description: 'A specific category that contains more specific detail about the error',
        },
      ),
    ),
  },
  { example: null, description: 'Ye olde error' },
)

export const ActionResponseWithSingleResultURISchema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description: 'The timestamp when the export was completed, in ISO 8601 format.',
    }),
    errors: t.Optional(
      t.Array(StandardErrorSchema, {
        example: null,
        description:
          'An array of StandardError objects detailing any errors that occurred during the export task.',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description: 'A collection of related links associated with the export.',
      }),
    ),
    numErrors: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The number of errors encountered during the export process.',
      }),
    ),
    requestedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The timestamp when the export request was made, in ISO 8601 format.',
      }),
    ),
    result: t.Optional(
      t.String({
        example: null,
        description: 'The URL of the resulting file if the export status is COMPLETE.',
      }),
    ),
    startedAt: t.Date({
      example: null,
      description: 'The timestamp when the export process started, in ISO 8601 format.',
    }),
    status: t.UnionEnum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'], {
      example: null,
      description:
        'The current status of the export, which can be PENDING, PROCESSING, COMPLETE or CANCELED.',
      default: undefined,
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

export const FilterSchema = t.Object(
  {
    highValue: t.Optional(
      t.String({
        example: null,
        description:
          "A string representing the upper boundary value used with the 'BETWEEN' operator.",
      }),
    ),
    operator: t.UnionEnum(
      [
        'BETWEEN',
        'CONTAINS_TOKEN',
        'EQ',
        'GT',
        'GTE',
        'HAS_PROPERTY',
        'IN',
        'LT',
        'LTE',
        'NEQ',
        'NOT_CONTAINS_TOKEN',
        'NOT_HAS_PROPERTY',
        'NOT_IN',
      ],
      {
        example: null,
        description:
          "The operator used to compare the property value against the specified value(s). Valid operators include 'EQ', 'NEQ', 'LT', 'LTE', 'GT', 'GTE', 'BETWEEN', 'IN', 'NOT_IN', 'HAS_PROPERTY', 'NOT_HAS_PROPERTY', 'CONTAINS_TOKEN', and 'NOT_CONTAINS_TOKEN'.",
        default: undefined,
      },
    ),
    propertyName: t.String({
      example: null,
      description: 'The name of the property to filter by. This is a string value.',
    }),
    value: t.Optional(
      t.String({
        example: null,
        description:
          'A string representing the value to compare the property against when using certain operators.',
      }),
    ),
    values: t.Optional(
      t.Array(t.String({ example: null }), {
        example: null,
        description:
          "An array of string values used with operators like 'IN' and 'NOT_IN' to specify multiple comparison values.",
      }),
    ),
  },
  {
    example: null,
    description:
      'Defines a single condition for searching CRM objects, specifying the property to filter on, the operator to use (such as equals, greater than, or contains), and the value(s) to compare against. ',
  },
)

export const FilterGroupSchema = t.Object(
  {
    filters: t.Array(FilterSchema, {
      example: null,
      description:
        'An array of filter objects that define the criteria for the filter group. Each filter specifies a property, an operator, and a value to be used in the filtering process.',
    }),
  },
  {
    example: null,
    description:
      'Represents a group of filters used to query data within HubSpot. This component is used to define criteria for filtering records in various API endpoints.',
  },
)

export const PublicCrmSearchRequestSchema = t.Object(
  {
    filterGroups: t.Array(FilterGroupSchema, {
      example: null,
      description:
        'An array of filter groups, where each group contains multiple filters. This allows for complex filtering logic by combining multiple filters together.',
    }),
    filters: t.Array(FilterSchema, {
      example: null,
      description:
        'An array of filter objects used to specify the criteria for the search. Each filter defines a property, an operator, and a value to filter by.',
    }),
    query: t.Optional(
      t.String({ example: null, description: 'The search query string, to filter CRM records.' }),
    ),
    sorts: t.Array(t.String({ example: null }), {
      example: null,
      description: 'Defines the order in which the CRM records should be returned.',
    }),
  },
  { example: null },
)

export const PublicExportListRequestSchema = t.Object(
  {
    associatedObjectType: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of strings specifying the types of associated objects to include in the export.',
    }),
    exportInternalValuesOptions: t.Array(
      t.UnionEnum(['NAMES', 'VALUES'], { example: null, default: undefined }),
      {
        example: null,
        description:
          "An array of strings indicating options for exporting internal values. Valid values are 'NAMES' and 'VALUES'.",
      },
    ),
    exportName: t.String({
      example: null,
      description: 'A string representing the name of the export.',
    }),
    exportType: t.Literal('LIST', {
      example: null,
      description: "A string indicating the type of export, which is 'LIST' by default.",
      default: 'LIST',
    }),
    format: t.UnionEnum(['CSV', 'XLS', 'XLSX'], {
      example: null,
      description:
        "A string specifying the format of the export file. Valid values are 'XLS', 'XLSX', and 'CSV'.",
      default: undefined,
    }),
    includeLabeledAssociations: t.Boolean({
      example: null,
      description: 'A boolean indicating whether to include labeled associations in the export.',
    }),
    includePrimaryDisplayPropertyForAssociatedObjects: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether to include the primary display property for associated objects.',
    }),
    language: t.UnionEnum(
      [
        'AF_ZA',
        'AR_EG',
        'BG',
        'BN',
        'CA_ES',
        'CS',
        'DA_DK',
        'DE',
        'EL_GR',
        'EN',
        'EN_GB',
        'ES',
        'ES_MX',
        'ET_EE',
        'FI',
        'FR',
        'FR_CA',
        'HE_IL',
        'HI_IN',
        'HR',
        'HU',
        'ID',
        'IT',
        'JA',
        'KO_KR',
        'LT_LT',
        'MS',
        'NL',
        'NO',
        'PL',
        'PT_BR',
        'PT_PT',
        'RO',
        'RU',
        'SK_SK',
        'SL',
        'SV',
        'TH',
        'TL',
        'TR',
        'UK',
        'VI_VN',
        'ZH_CN',
        'ZH_HK',
        'ZH_TW',
      ],
      {
        example: null,
        description:
          "A string specifying the language for the export. Valid values include language codes such as 'EN', 'FR', 'DE', etc.",
        default: undefined,
      },
    ),
    listId: t.String({
      example: null,
      description: 'A string representing the ID of the list to be exported.',
    }),
    objectProperties: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of strings listing the properties of the objects to be included in the export.',
    }),
    objectType: t.String({
      example: null,
      description: 'A string representing the type of objects being exported.',
    }),
    overrideAssociatedObjectsPerDefinitionPerRowLimit: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether to override the limit on associated objects per definition per row.',
    }),
  },
  { example: null },
)

export const PublicExportViewRequestSchema = t.Object(
  {
    associatedObjectType: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of strings indicating the types of associated objects to include in the export.',
    }),
    exportInternalValuesOptions: t.Array(
      t.UnionEnum(['NAMES', 'VALUES'], { example: null, default: undefined }),
      {
        example: null,
        description:
          "An array of strings specifying options for internal values in the export. Valid values are 'NAMES' and 'VALUES'.",
      },
    ),
    exportName: t.String({
      example: null,
      description: 'The name assigned to the export, represented as a string.',
    }),
    exportType: t.Literal('VIEW', {
      example: null,
      description: "The type of export being requested. The only valid value is 'VIEW'.",
      default: 'VIEW',
    }),
    format: t.UnionEnum(['CSV', 'XLS', 'XLSX'], {
      example: null,
      description: "The file format for the export. Valid options are 'XLS', 'XLSX', and 'CSV'.",
      default: undefined,
    }),
    includeLabeledAssociations: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether labeled associations should be included in the export.',
    }),
    includePrimaryDisplayPropertyForAssociatedObjects: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether the primary display property for associated objects should be included.',
    }),
    language: t.UnionEnum(
      [
        'AF_ZA',
        'AR_EG',
        'BG',
        'BN',
        'CA_ES',
        'CS',
        'DA_DK',
        'DE',
        'EL_GR',
        'EN',
        'EN_GB',
        'ES',
        'ES_MX',
        'ET_EE',
        'FI',
        'FR',
        'FR_CA',
        'HE_IL',
        'HI_IN',
        'HR',
        'HU',
        'ID',
        'IT',
        'JA',
        'KO_KR',
        'LT_LT',
        'MS',
        'NL',
        'NO',
        'PL',
        'PT_BR',
        'PT_PT',
        'RO',
        'RU',
        'SK_SK',
        'SL',
        'SV',
        'TH',
        'TL',
        'TR',
        'UK',
        'VI_VN',
        'ZH_CN',
        'ZH_HK',
        'ZH_TW',
      ],
      {
        example: null,
        description:
          "The language code for the export. Valid values include 'EN', 'FR', 'DE', 'JA', 'ES', 'PT_BR', 'NL', 'BN', 'CS', 'DA_DK', 'EL_GR', 'ES_MX', 'FI', 'HR', 'HU', 'ID', 'IT', 'KO_KR', 'NO', 'PL', 'RO', 'RU', 'SV', 'TH', 'VI_VN', 'ZH_CN', 'ZH_HK', 'AF_ZA', 'AR_EG', 'BG', 'CA_ES', 'SL', 'TR', 'UK', 'EN_GB', 'FR_CA', 'HE_IL', 'LT_LT', 'PT_PT', 'SK_SK', 'MS', 'TL', 'ZH_TW', 'HI_IN', 'ET_EE'.",
        default: undefined,
      },
    ),
    objectProperties: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of strings specifying the properties of the object to be included in the export.',
    }),
    objectType: t.String({
      example: null,
      description: 'A string representing the type of object being exported.',
    }),
    overrideAssociatedObjectsPerDefinitionPerRowLimit: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether to override the limit of associated objects per definition per row.',
    }),
    publicCrmSearchRequest: t.Optional(PublicCrmSearchRequestSchema),
  },
  { example: null },
)

export const PublicExportRequestSchema = t.Union(
  [PublicExportViewRequestSchema, PublicExportListRequestSchema],
  { example: null },
)

export const PublicExportResponseSchema = t.Object(
  {
    createdAt: t.Date({
      example: null,
      description: 'The timestamp when the export was created, in ISO 8601 format.',
    }),
    exportName: t.Optional(
      t.String({ example: null, description: 'The name assigned to the export.' }),
    ),
    exportState: t.UnionEnum(
      [
        'CANCELED',
        'CONFLICT',
        'DEFERRED',
        'DELETED',
        'DONE',
        'ENQUEUED',
        'FAILED',
        'PENDING_APPROVAL',
        'PROCESSING',
      ],
      {
        example: null,
        description: 'The current state of the export process.',
        default: undefined,
      },
    ),
    exportType: t.UnionEnum(['LIST', 'VIEW'], {
      example: null,
      description: 'The type of export, which can be either VIEW or LIST.',
      default: undefined,
    }),
    id: t.String({ example: null, description: 'The unique ID of the export.' }),
    objectProperties: t.Array(t.String({ example: null }), {
      example: null,
      description: 'The list of properties exported for the associated object.',
    }),
    objectType: t.String({
      example: null,
      description: 'The associated CRM object being exported.',
    }),
    recordCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The total number of records included in the export.',
      }),
    ),
    updatedAt: t.Date({
      example: null,
      description: 'The timestamp when the export was last updated, in ISO 8601 format.',
    }),
  },
  { example: null },
)

export const TaskLocatorSchema = t.Object(
  {
    id: t.String({ example: null, description: 'The unique ID of the export.' }),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description: 'An object containing relevant links related to the export process.',
      }),
    ),
  },
  { example: null },
)
