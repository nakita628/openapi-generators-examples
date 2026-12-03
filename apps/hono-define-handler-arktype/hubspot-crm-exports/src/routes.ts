import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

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
  category: type('string').describe('A string indicating the general category of the error.'),
  context: type({ '[string]': 'string[]' }).describe('Context about the error condition'),
  errors: type(ErrorDetailSchema)
    .array()
    .describe('An array of ErrorDetail objects providing further information about the error.'),
  'id?': type('string').describe('A string that uniquely identifies this error instance.'),
  links: type({ '[string]': 'string' }).describe(
    'An object mapping link names to associated URIs that contain documentation about the error or recommended remediation steps.',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate',
  ),
  status: type('string').describe('A string representing the status of the error.'),
  'subCategory?': type({}).describe(
    'A specific category that contains more specific detail about the error',
  ),
}).describe('Ye olde error')

export type StandardError = typeof StandardErrorSchema.infer

export const ActionResponseWithSingleResultURISchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the export was completed, in ISO 8601 format.'),
  'errors?': type(StandardErrorSchema)
    .array()
    .describe(
      'An array of StandardError objects detailing any errors that occurred during the export task.',
    ),
  'links?': type({ '[string]': 'string' }).describe(
    'A collection of related links associated with the export.',
  ),
  'numErrors?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of errors encountered during the export process.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the export request was made, in ISO 8601 format.'),
  'result?': type('string').describe(
    'The URL of the resulting file if the export status is COMPLETE.',
  ),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the export process started, in ISO 8601 format.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    'The current status of the export, which can be PENDING, PROCESSING, COMPLETE or CANCELED.',
  ),
})

export type ActionResponseWithSingleResultURI = typeof ActionResponseWithSingleResultURISchema.infer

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

export const FilterSchema = type({
  'highValue?': type('string').describe(
    "A string representing the upper boundary value used with the 'BETWEEN' operator.",
  ),
  operator: type(
    "'BETWEEN' | 'CONTAINS_TOKEN' | 'EQ' | 'GT' | 'GTE' | 'HAS_PROPERTY' | 'IN' | 'LT' | 'LTE' | 'NEQ' | 'NOT_CONTAINS_TOKEN' | 'NOT_HAS_PROPERTY' | 'NOT_IN'",
  ).describe(
    "The operator used to compare the property value against the specified value(s). Valid operators include 'EQ', 'NEQ', 'LT', 'LTE', 'GT', 'GTE', 'BETWEEN', 'IN', 'NOT_IN', 'HAS_PROPERTY', 'NOT_HAS_PROPERTY', 'CONTAINS_TOKEN', and 'NOT_CONTAINS_TOKEN'.",
  ),
  propertyName: type('string').describe(
    'The name of the property to filter by. This is a string value.',
  ),
  'value?': type('string').describe(
    'A string representing the value to compare the property against when using certain operators.',
  ),
  'values?': type('string[]').describe(
    "An array of string values used with operators like 'IN' and 'NOT_IN' to specify multiple comparison values.",
  ),
}).describe(
  'Defines a single condition for searching CRM objects, specifying the property to filter on, the operator to use (such as equals, greater than, or contains), and the value(s) to compare against. ',
)

export type Filter = typeof FilterSchema.infer

export const FilterGroupSchema = type({
  filters: type(FilterSchema)
    .array()
    .describe(
      'An array of filter objects that define the criteria for the filter group. Each filter specifies a property, an operator, and a value to be used in the filtering process.',
    ),
}).describe(
  'Represents a group of filters used to query data within HubSpot. This component is used to define criteria for filtering records in various API endpoints.',
)

export type FilterGroup = typeof FilterGroupSchema.infer

export const PublicCrmSearchRequestSchema = type({
  filterGroups: type(FilterGroupSchema)
    .array()
    .describe(
      'An array of filter groups, where each group contains multiple filters. This allows for complex filtering logic by combining multiple filters together.',
    ),
  filters: type(FilterSchema)
    .array()
    .describe(
      'An array of filter objects used to specify the criteria for the search. Each filter defines a property, an operator, and a value to filter by.',
    ),
  'query?': type('string').describe('The search query string, to filter CRM records.'),
  sorts: type('string[]').describe(
    'Defines the order in which the CRM records should be returned.',
  ),
})

export type PublicCrmSearchRequest = typeof PublicCrmSearchRequestSchema.infer

export const PublicExportListRequestSchema = type({
  associatedObjectType: type('string[]').describe(
    'An array of strings specifying the types of associated objects to include in the export.',
  ),
  exportInternalValuesOptions: type("'NAMES' | 'VALUES'")
    .array()
    .describe(
      "An array of strings indicating options for exporting internal values. Valid values are 'NAMES' and 'VALUES'.",
    ),
  exportName: type('string').describe('A string representing the name of the export.'),
  exportType: type("'LIST'").describe(
    "A string indicating the type of export, which is 'LIST' by default.",
  ),
  format: type("'CSV' | 'XLS' | 'XLSX'").describe(
    "A string specifying the format of the export file. Valid values are 'XLS', 'XLSX', and 'CSV'.",
  ),
  includeLabeledAssociations: type('boolean').describe(
    'A boolean indicating whether to include labeled associations in the export.',
  ),
  includePrimaryDisplayPropertyForAssociatedObjects: type('boolean').describe(
    'A boolean indicating whether to include the primary display property for associated objects.',
  ),
  language: type
    .enumerated(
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
    )
    .describe(
      "A string specifying the language for the export. Valid values include language codes such as 'EN', 'FR', 'DE', etc.",
    ),
  listId: type('string').describe('A string representing the ID of the list to be exported.'),
  objectProperties: type('string[]').describe(
    'An array of strings listing the properties of the objects to be included in the export.',
  ),
  objectType: type('string').describe('A string representing the type of objects being exported.'),
  overrideAssociatedObjectsPerDefinitionPerRowLimit: type('boolean').describe(
    'A boolean indicating whether to override the limit on associated objects per definition per row.',
  ),
})

export type PublicExportListRequest = typeof PublicExportListRequestSchema.infer

export const PublicExportViewRequestSchema = type({
  associatedObjectType: type('string[]').describe(
    'An array of strings indicating the types of associated objects to include in the export.',
  ),
  exportInternalValuesOptions: type("'NAMES' | 'VALUES'")
    .array()
    .describe(
      "An array of strings specifying options for internal values in the export. Valid values are 'NAMES' and 'VALUES'.",
    ),
  exportName: type('string').describe('The name assigned to the export, represented as a string.'),
  exportType: type("'VIEW'").describe(
    "The type of export being requested. The only valid value is 'VIEW'.",
  ),
  format: type("'CSV' | 'XLS' | 'XLSX'").describe(
    "The file format for the export. Valid options are 'XLS', 'XLSX', and 'CSV'.",
  ),
  includeLabeledAssociations: type('boolean').describe(
    'A boolean indicating whether labeled associations should be included in the export.',
  ),
  includePrimaryDisplayPropertyForAssociatedObjects: type('boolean').describe(
    'A boolean indicating whether the primary display property for associated objects should be included.',
  ),
  language: type
    .enumerated(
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
    )
    .describe(
      "The language code for the export. Valid values include 'EN', 'FR', 'DE', 'JA', 'ES', 'PT_BR', 'NL', 'BN', 'CS', 'DA_DK', 'EL_GR', 'ES_MX', 'FI', 'HR', 'HU', 'ID', 'IT', 'KO_KR', 'NO', 'PL', 'RO', 'RU', 'SV', 'TH', 'VI_VN', 'ZH_CN', 'ZH_HK', 'AF_ZA', 'AR_EG', 'BG', 'CA_ES', 'SL', 'TR', 'UK', 'EN_GB', 'FR_CA', 'HE_IL', 'LT_LT', 'PT_PT', 'SK_SK', 'MS', 'TL', 'ZH_TW', 'HI_IN', 'ET_EE'.",
    ),
  objectProperties: type('string[]').describe(
    'An array of strings specifying the properties of the object to be included in the export.',
  ),
  objectType: type('string').describe('A string representing the type of object being exported.'),
  overrideAssociatedObjectsPerDefinitionPerRowLimit: type('boolean').describe(
    'A boolean indicating whether to override the limit of associated objects per definition per row.',
  ),
  'publicCrmSearchRequest?': PublicCrmSearchRequestSchema,
})

export type PublicExportViewRequest = typeof PublicExportViewRequestSchema.infer

export const PublicExportRequestSchema = type(PublicExportViewRequestSchema).or(
  PublicExportListRequestSchema,
)

export type PublicExportRequest = typeof PublicExportRequestSchema.infer

export const PublicExportResponseSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the export was created, in ISO 8601 format.'),
  'exportName?': type('string').describe('The name assigned to the export.'),
  exportState: type(
    "'CANCELED' | 'CONFLICT' | 'DEFERRED' | 'DELETED' | 'DONE' | 'ENQUEUED' | 'FAILED' | 'PENDING_APPROVAL' | 'PROCESSING'",
  ).describe('The current state of the export process.'),
  exportType: type("'LIST' | 'VIEW'").describe(
    'The type of export, which can be either VIEW or LIST.',
  ),
  id: type('string').describe('The unique ID of the export.'),
  objectProperties: type('string[]').describe(
    'The list of properties exported for the associated object.',
  ),
  objectType: type('string').describe('The associated CRM object being exported.'),
  'recordCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of records included in the export.',
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the export was last updated, in ISO 8601 format.'),
})

export type PublicExportResponse = typeof PublicExportResponseSchema.infer

export const TaskLocatorSchema = type({
  id: type('string').describe('The unique ID of the export.'),
  'links?': type({ '[string]': 'string' }).describe(
    'An object containing relevant links related to the export process.',
  ),
})

export type TaskLocator = typeof TaskLocatorSchema.infer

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
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const postCrmExports202609ExportAsyncHandler = defineHandler({
  json: { '~standard': PublicExportRequestSchema['~standard'] },
  response: { '~standard': TaskLocatorSchema['~standard'] },
})

export const getCrmExports202609ExportAsyncTasksTaskIdStatusHandler = defineHandler({
  param: {
    '~standard': type({
      taskId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': ActionResponseWithSingleResultURISchema['~standard'] },
})

export const getCrmExports202609ExportExportIdHandler = defineHandler({
  param: {
    '~standard': type({
      exportId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': PublicExportResponseSchema['~standard'] },
})
