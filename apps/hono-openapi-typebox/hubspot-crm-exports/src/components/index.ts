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
    category: Type.String({
      description: 'A string indicating the general category of the error.',
      examples: [null],
    }),
    context: Type.Record(
      Type.String(),
      Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
      { description: 'Context about the error condition', examples: [null] },
    ),
    errors: Type.Array(ErrorDetailSchema, {
      description: 'An array of ErrorDetail objects providing further information about the error.',
      examples: [null],
    }),
    id: Type.Optional(
      Type.String({
        description: 'A string that uniquely identifies this error instance.',
        examples: [null],
      }),
    ),
    links: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description:
        'An object mapping link names to associated URIs that contain documentation about the error or recommended remediation steps.',
      examples: [null],
    }),
    message: Type.String({
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
      examples: [null],
    }),
    status: Type.String({
      description: 'A string representing the status of the error.',
      examples: [null],
    }),
    subCategory: Type.Optional(
      Type.Object(
        {},
        {
          description: 'A specific category that contains more specific detail about the error',
          examples: [null],
        },
      ),
    ),
  },
  { ref: 'StandardError', description: 'Ye olde error', examples: [null] },
)

export type StandardError = Static<typeof StandardErrorSchema>

export const ActionResponseWithSingleResultURISchema = Type.Object(
  {
    completedAt: Type.String({
      format: 'date-time',
      description: 'The timestamp when the export was completed, in ISO 8601 format.',
      examples: [null],
    }),
    errors: Type.Optional(
      Type.Array(StandardErrorSchema, {
        description:
          'An array of StandardError objects detailing any errors that occurred during the export task.',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description: 'A collection of related links associated with the export.',
        examples: [null],
      }),
    ),
    numErrors: Type.Optional(
      Type.Integer({
        description: 'The number of errors encountered during the export process.',
        examples: [null],
      }),
    ),
    requestedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The timestamp when the export request was made, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    result: Type.Optional(
      Type.String({
        description: 'The URL of the resulting file if the export status is COMPLETE.',
        examples: [null],
      }),
    ),
    startedAt: Type.String({
      format: 'date-time',
      description: 'The timestamp when the export process started, in ISO 8601 format.',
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
          'The current status of the export, which can be PENDING, PROCESSING, COMPLETE or CANCELED.',
        examples: [null],
      },
    ),
  },
  { ref: 'ActionResponseWithSingleResultURI', examples: [null] },
)

export type ActionResponseWithSingleResultURI = Static<
  typeof ActionResponseWithSingleResultURISchema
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

export const FilterSchema = Type.Object(
  {
    highValue: Type.Optional(
      Type.String({
        description:
          "A string representing the upper boundary value used with the 'BETWEEN' operator.",
        examples: [null],
      }),
    ),
    operator: Type.Union(
      [
        Type.Literal('BETWEEN'),
        Type.Literal('CONTAINS_TOKEN'),
        Type.Literal('EQ'),
        Type.Literal('GT'),
        Type.Literal('GTE'),
        Type.Literal('HAS_PROPERTY'),
        Type.Literal('IN'),
        Type.Literal('LT'),
        Type.Literal('LTE'),
        Type.Literal('NEQ'),
        Type.Literal('NOT_CONTAINS_TOKEN'),
        Type.Literal('NOT_HAS_PROPERTY'),
        Type.Literal('NOT_IN'),
      ],
      {
        description:
          "The operator used to compare the property value against the specified value(s). Valid operators include 'EQ', 'NEQ', 'LT', 'LTE', 'GT', 'GTE', 'BETWEEN', 'IN', 'NOT_IN', 'HAS_PROPERTY', 'NOT_HAS_PROPERTY', 'CONTAINS_TOKEN', and 'NOT_CONTAINS_TOKEN'.",
        examples: [null],
      },
    ),
    propertyName: Type.String({
      description: 'The name of the property to filter by. This is a string value.',
      examples: [null],
    }),
    value: Type.Optional(
      Type.String({
        description:
          'A string representing the value to compare the property against when using certain operators.',
        examples: [null],
      }),
    ),
    values: Type.Optional(
      Type.Array(Type.String({ examples: [null] }), {
        description:
          "An array of string values used with operators like 'IN' and 'NOT_IN' to specify multiple comparison values.",
        examples: [null],
      }),
    ),
  },
  {
    ref: 'Filter',
    description:
      'Defines a single condition for searching CRM objects, specifying the property to filter on, the operator to use (such as equals, greater than, or contains), and the value(s) to compare against. ',
    examples: [null],
  },
)

export type Filter = Static<typeof FilterSchema>

export const FilterGroupSchema = Type.Object(
  {
    filters: Type.Array(FilterSchema, {
      description:
        'An array of filter objects that define the criteria for the filter group. Each filter specifies a property, an operator, and a value to be used in the filtering process.',
      examples: [null],
    }),
  },
  {
    ref: 'FilterGroup',
    description:
      'Represents a group of filters used to query data within HubSpot. This component is used to define criteria for filtering records in various API endpoints.',
    examples: [null],
  },
)

export type FilterGroup = Static<typeof FilterGroupSchema>

export const PublicCrmSearchRequestSchema = Type.Object(
  {
    filterGroups: Type.Array(FilterGroupSchema, {
      description:
        'An array of filter groups, where each group contains multiple filters. This allows for complex filtering logic by combining multiple filters together.',
      examples: [null],
    }),
    filters: Type.Array(FilterSchema, {
      description:
        'An array of filter objects used to specify the criteria for the search. Each filter defines a property, an operator, and a value to filter by.',
      examples: [null],
    }),
    query: Type.Optional(
      Type.String({
        description: 'The search query string, to filter CRM records.',
        examples: [null],
      }),
    ),
    sorts: Type.Array(Type.String({ examples: [null] }), {
      description: 'Defines the order in which the CRM records should be returned.',
      examples: [null],
    }),
  },
  { ref: 'PublicCrmSearchRequest', examples: [null] },
)

export type PublicCrmSearchRequest = Static<typeof PublicCrmSearchRequestSchema>

export const PublicExportListRequestSchema = Type.Object(
  {
    associatedObjectType: Type.Array(Type.String({ examples: [null] }), {
      description:
        'An array of strings specifying the types of associated objects to include in the export.',
      examples: [null],
    }),
    exportInternalValuesOptions: Type.Array(
      Type.Union([Type.Literal('NAMES'), Type.Literal('VALUES')], { examples: [null] }),
      {
        description:
          "An array of strings indicating options for exporting internal values. Valid values are 'NAMES' and 'VALUES'.",
        examples: [null],
      },
    ),
    exportName: Type.String({
      description: 'A string representing the name of the export.',
      examples: [null],
    }),
    exportType: Type.Optional(
      Type.Literal('LIST', {
        description: "A string indicating the type of export, which is 'LIST' by default.",
        examples: [null],
        default: 'LIST',
      }),
    ),
    format: Type.Union([Type.Literal('CSV'), Type.Literal('XLS'), Type.Literal('XLSX')], {
      description:
        "A string specifying the format of the export file. Valid values are 'XLS', 'XLSX', and 'CSV'.",
      examples: [null],
    }),
    includeLabeledAssociations: Type.Boolean({
      description: 'A boolean indicating whether to include labeled associations in the export.',
      examples: [null],
    }),
    includePrimaryDisplayPropertyForAssociatedObjects: Type.Boolean({
      description:
        'A boolean indicating whether to include the primary display property for associated objects.',
      examples: [null],
    }),
    language: Type.Union(
      [
        Type.Literal('AF_ZA'),
        Type.Literal('AR_EG'),
        Type.Literal('BG'),
        Type.Literal('BN'),
        Type.Literal('CA_ES'),
        Type.Literal('CS'),
        Type.Literal('DA_DK'),
        Type.Literal('DE'),
        Type.Literal('EL_GR'),
        Type.Literal('EN'),
        Type.Literal('EN_GB'),
        Type.Literal('ES'),
        Type.Literal('ES_MX'),
        Type.Literal('ET_EE'),
        Type.Literal('FI'),
        Type.Literal('FR'),
        Type.Literal('FR_CA'),
        Type.Literal('HE_IL'),
        Type.Literal('HI_IN'),
        Type.Literal('HR'),
        Type.Literal('HU'),
        Type.Literal('ID'),
        Type.Literal('IT'),
        Type.Literal('JA'),
        Type.Literal('KO_KR'),
        Type.Literal('LT_LT'),
        Type.Literal('MS'),
        Type.Literal('NL'),
        Type.Literal('NO'),
        Type.Literal('PL'),
        Type.Literal('PT_BR'),
        Type.Literal('PT_PT'),
        Type.Literal('RO'),
        Type.Literal('RU'),
        Type.Literal('SK_SK'),
        Type.Literal('SL'),
        Type.Literal('SV'),
        Type.Literal('TH'),
        Type.Literal('TL'),
        Type.Literal('TR'),
        Type.Literal('UK'),
        Type.Literal('VI_VN'),
        Type.Literal('ZH_CN'),
        Type.Literal('ZH_HK'),
        Type.Literal('ZH_TW'),
      ],
      {
        description:
          "A string specifying the language for the export. Valid values include language codes such as 'EN', 'FR', 'DE', etc.",
        examples: [null],
      },
    ),
    listId: Type.String({
      description: 'A string representing the ID of the list to be exported.',
      examples: [null],
    }),
    objectProperties: Type.Array(Type.String({ examples: [null] }), {
      description:
        'An array of strings listing the properties of the objects to be included in the export.',
      examples: [null],
    }),
    objectType: Type.String({
      description: 'A string representing the type of objects being exported.',
      examples: [null],
    }),
    overrideAssociatedObjectsPerDefinitionPerRowLimit: Type.Boolean({
      description:
        'A boolean indicating whether to override the limit on associated objects per definition per row.',
      examples: [null],
    }),
  },
  { ref: 'PublicExportListRequest', examples: [null] },
)

export type PublicExportListRequest = Static<typeof PublicExportListRequestSchema>

export const PublicExportViewRequestSchema = Type.Object(
  {
    associatedObjectType: Type.Array(Type.String({ examples: [null] }), {
      description:
        'An array of strings indicating the types of associated objects to include in the export.',
      examples: [null],
    }),
    exportInternalValuesOptions: Type.Array(
      Type.Union([Type.Literal('NAMES'), Type.Literal('VALUES')], { examples: [null] }),
      {
        description:
          "An array of strings specifying options for internal values in the export. Valid values are 'NAMES' and 'VALUES'.",
        examples: [null],
      },
    ),
    exportName: Type.String({
      description: 'The name assigned to the export, represented as a string.',
      examples: [null],
    }),
    exportType: Type.Optional(
      Type.Literal('VIEW', {
        description: "The type of export being requested. The only valid value is 'VIEW'.",
        examples: [null],
        default: 'VIEW',
      }),
    ),
    format: Type.Union([Type.Literal('CSV'), Type.Literal('XLS'), Type.Literal('XLSX')], {
      description: "The file format for the export. Valid options are 'XLS', 'XLSX', and 'CSV'.",
      examples: [null],
    }),
    includeLabeledAssociations: Type.Boolean({
      description:
        'A boolean indicating whether labeled associations should be included in the export.',
      examples: [null],
    }),
    includePrimaryDisplayPropertyForAssociatedObjects: Type.Boolean({
      description:
        'A boolean indicating whether the primary display property for associated objects should be included.',
      examples: [null],
    }),
    language: Type.Union(
      [
        Type.Literal('AF_ZA'),
        Type.Literal('AR_EG'),
        Type.Literal('BG'),
        Type.Literal('BN'),
        Type.Literal('CA_ES'),
        Type.Literal('CS'),
        Type.Literal('DA_DK'),
        Type.Literal('DE'),
        Type.Literal('EL_GR'),
        Type.Literal('EN'),
        Type.Literal('EN_GB'),
        Type.Literal('ES'),
        Type.Literal('ES_MX'),
        Type.Literal('ET_EE'),
        Type.Literal('FI'),
        Type.Literal('FR'),
        Type.Literal('FR_CA'),
        Type.Literal('HE_IL'),
        Type.Literal('HI_IN'),
        Type.Literal('HR'),
        Type.Literal('HU'),
        Type.Literal('ID'),
        Type.Literal('IT'),
        Type.Literal('JA'),
        Type.Literal('KO_KR'),
        Type.Literal('LT_LT'),
        Type.Literal('MS'),
        Type.Literal('NL'),
        Type.Literal('NO'),
        Type.Literal('PL'),
        Type.Literal('PT_BR'),
        Type.Literal('PT_PT'),
        Type.Literal('RO'),
        Type.Literal('RU'),
        Type.Literal('SK_SK'),
        Type.Literal('SL'),
        Type.Literal('SV'),
        Type.Literal('TH'),
        Type.Literal('TL'),
        Type.Literal('TR'),
        Type.Literal('UK'),
        Type.Literal('VI_VN'),
        Type.Literal('ZH_CN'),
        Type.Literal('ZH_HK'),
        Type.Literal('ZH_TW'),
      ],
      {
        description:
          "The language code for the export. Valid values include 'EN', 'FR', 'DE', 'JA', 'ES', 'PT_BR', 'NL', 'BN', 'CS', 'DA_DK', 'EL_GR', 'ES_MX', 'FI', 'HR', 'HU', 'ID', 'IT', 'KO_KR', 'NO', 'PL', 'RO', 'RU', 'SV', 'TH', 'VI_VN', 'ZH_CN', 'ZH_HK', 'AF_ZA', 'AR_EG', 'BG', 'CA_ES', 'SL', 'TR', 'UK', 'EN_GB', 'FR_CA', 'HE_IL', 'LT_LT', 'PT_PT', 'SK_SK', 'MS', 'TL', 'ZH_TW', 'HI_IN', 'ET_EE'.",
        examples: [null],
      },
    ),
    objectProperties: Type.Array(Type.String({ examples: [null] }), {
      description:
        'An array of strings specifying the properties of the object to be included in the export.',
      examples: [null],
    }),
    objectType: Type.String({
      description: 'A string representing the type of object being exported.',
      examples: [null],
    }),
    overrideAssociatedObjectsPerDefinitionPerRowLimit: Type.Boolean({
      description:
        'A boolean indicating whether to override the limit of associated objects per definition per row.',
      examples: [null],
    }),
    publicCrmSearchRequest: Type.Optional(PublicCrmSearchRequestSchema),
  },
  { ref: 'PublicExportViewRequest', examples: [null] },
)

export type PublicExportViewRequest = Static<typeof PublicExportViewRequestSchema>

export const PublicExportRequestSchema = Type.Union(
  [PublicExportViewRequestSchema, PublicExportListRequestSchema],
  { ref: 'PublicExportRequest', examples: [null] },
)

export type PublicExportRequest = Static<typeof PublicExportRequestSchema>

export const PublicExportResponseSchema = Type.Object(
  {
    createdAt: Type.String({
      format: 'date-time',
      description: 'The timestamp when the export was created, in ISO 8601 format.',
      examples: [null],
    }),
    exportName: Type.Optional(
      Type.String({ description: 'The name assigned to the export.', examples: [null] }),
    ),
    exportState: Type.Union(
      [
        Type.Literal('CANCELED'),
        Type.Literal('CONFLICT'),
        Type.Literal('DEFERRED'),
        Type.Literal('DELETED'),
        Type.Literal('DONE'),
        Type.Literal('ENQUEUED'),
        Type.Literal('FAILED'),
        Type.Literal('PENDING_APPROVAL'),
        Type.Literal('PROCESSING'),
      ],
      { description: 'The current state of the export process.', examples: [null] },
    ),
    exportType: Type.Union([Type.Literal('LIST'), Type.Literal('VIEW')], {
      description: 'The type of export, which can be either VIEW or LIST.',
      examples: [null],
    }),
    id: Type.String({ description: 'The unique ID of the export.', examples: [null] }),
    objectProperties: Type.Array(Type.String({ examples: [null] }), {
      description: 'The list of properties exported for the associated object.',
      examples: [null],
    }),
    objectType: Type.String({
      description: 'The associated CRM object being exported.',
      examples: [null],
    }),
    recordCount: Type.Optional(
      Type.Integer({
        description: 'The total number of records included in the export.',
        examples: [null],
      }),
    ),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'The timestamp when the export was last updated, in ISO 8601 format.',
      examples: [null],
    }),
  },
  { ref: 'PublicExportResponse', examples: [null] },
)

export type PublicExportResponse = Static<typeof PublicExportResponseSchema>

export const TaskLocatorSchema = Type.Object(
  {
    id: Type.String({ description: 'The unique ID of the export.', examples: [null] }),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description: 'An object containing relevant links related to the export process.',
        examples: [null],
      }),
    ),
  },
  { ref: 'TaskLocator', examples: [null] },
)

export type TaskLocator = Static<typeof TaskLocatorSchema>

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: { 'crm.export': '' },
    },
  },
  'x-hubspot-app-availability': {
    'crm.export': { portal: ['public', 'private'], developer: false },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)), example: null } },
}
