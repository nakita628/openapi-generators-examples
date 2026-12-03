import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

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
    description: 'A string indicating the general category of the error.',
    jsonSchemaExamples: [null],
  }),
  context: Schema.Record(
    Schema.String,
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      jsonSchemaExamples: [null],
    }),
  ).annotate({ description: 'Context about the error condition', jsonSchemaExamples: [null] }),
  errors: Schema.Array(ErrorDetailSchema).annotate({
    description: 'An array of ErrorDetail objects providing further information about the error.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string that uniquely identifies this error instance.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An object mapping link names to associated URIs that contain documentation about the error or recommended remediation steps.',
    jsonSchemaExamples: [null],
  }),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate',
    jsonSchemaExamples: [null],
  }),
  status: Schema.String.annotate({
    description: 'A string representing the status of the error.',
    jsonSchemaExamples: [null],
  }),
  subCategory: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'A specific category that contains more specific detail about the error',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ description: 'Ye olde error', jsonSchemaExamples: [null] })

export type StandardError = Schema.Schema.Type<typeof StandardErrorSchema>

export const ActionResponseWithSingleResultURISchema = Schema.Struct({
  completedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp when the export was completed, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  errors: Schema.optionalKey(
    Schema.Array(StandardErrorSchema).annotate({
      description:
        'An array of StandardError objects detailing any errors that occurred during the export task.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description: 'A collection of related links associated with the export.',
      jsonSchemaExamples: [null],
    }),
  ),
  numErrors: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of errors encountered during the export process.',
      jsonSchemaExamples: [null],
    }),
  ),
  requestedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The timestamp when the export request was made, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  result: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL of the resulting file if the export status is COMPLETE.',
      jsonSchemaExamples: [null],
    }),
  ),
  startedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp when the export process started, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
    description:
      'The current status of the export, which can be PENDING, PROCESSING, COMPLETE or CANCELED.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ActionResponseWithSingleResultURI = Schema.Schema.Type<
  typeof ActionResponseWithSingleResultURISchema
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

export const FilterSchema = Schema.Struct({
  highValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A string representing the upper boundary value used with the 'BETWEEN' operator.",
      jsonSchemaExamples: [null],
    }),
  ),
  operator: Schema.Literals([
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
  ]).annotate({
    description:
      "The operator used to compare the property value against the specified value(s). Valid operators include 'EQ', 'NEQ', 'LT', 'LTE', 'GT', 'GTE', 'BETWEEN', 'IN', 'NOT_IN', 'HAS_PROPERTY', 'NOT_HAS_PROPERTY', 'CONTAINS_TOKEN', and 'NOT_CONTAINS_TOKEN'.",
    jsonSchemaExamples: [null],
  }),
  propertyName: Schema.String.annotate({
    description: 'The name of the property to filter by. This is a string value.',
    jsonSchemaExamples: [null],
  }),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string representing the value to compare the property against when using certain operators.',
      jsonSchemaExamples: [null],
    }),
  ),
  values: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        "An array of string values used with operators like 'IN' and 'NOT_IN' to specify multiple comparison values.",
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Defines a single condition for searching CRM objects, specifying the property to filter on, the operator to use (such as equals, greater than, or contains), and the value(s) to compare against. ',
  jsonSchemaExamples: [null],
})

export type Filter = Schema.Schema.Type<typeof FilterSchema>

export const FilterGroupSchema = Schema.Struct({
  filters: Schema.Array(FilterSchema).annotate({
    description:
      'An array of filter objects that define the criteria for the filter group. Each filter specifies a property, an operator, and a value to be used in the filtering process.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'Represents a group of filters used to query data within HubSpot. This component is used to define criteria for filtering records in various API endpoints.',
  jsonSchemaExamples: [null],
})

export type FilterGroup = Schema.Schema.Type<typeof FilterGroupSchema>

export const PublicCrmSearchRequestSchema = Schema.Struct({
  filterGroups: Schema.Array(FilterGroupSchema).annotate({
    description:
      'An array of filter groups, where each group contains multiple filters. This allows for complex filtering logic by combining multiple filters together.',
    jsonSchemaExamples: [null],
  }),
  filters: Schema.Array(FilterSchema).annotate({
    description:
      'An array of filter objects used to specify the criteria for the search. Each filter defines a property, an operator, and a value to filter by.',
    jsonSchemaExamples: [null],
  }),
  query: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The search query string, to filter CRM records.',
      jsonSchemaExamples: [null],
    }),
  ),
  sorts: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description: 'Defines the order in which the CRM records should be returned.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicCrmSearchRequest = Schema.Schema.Type<typeof PublicCrmSearchRequestSchema>

export const PublicExportListRequestSchema = Schema.Struct({
  associatedObjectType: Schema.Array(
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An array of strings specifying the types of associated objects to include in the export.',
    jsonSchemaExamples: [null],
  }),
  exportInternalValuesOptions: Schema.Array(
    Schema.Literals(['NAMES', 'VALUES']).annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      "An array of strings indicating options for exporting internal values. Valid values are 'NAMES' and 'VALUES'.",
    jsonSchemaExamples: [null],
  }),
  exportName: Schema.String.annotate({
    description: 'A string representing the name of the export.',
    jsonSchemaExamples: [null],
  }),
  exportType: Schema.Literal('LIST')
    .pipe(Schema.withDecodingDefault(Effect.succeed('LIST')))
    .annotate({
      description: "A string indicating the type of export, which is 'LIST' by default.",
      jsonSchemaExamples: [null],
    }),
  format: Schema.Literals(['CSV', 'XLS', 'XLSX']).annotate({
    description:
      "A string specifying the format of the export file. Valid values are 'XLS', 'XLSX', and 'CSV'.",
    jsonSchemaExamples: [null],
  }),
  includeLabeledAssociations: Schema.Boolean.annotate({
    description: 'A boolean indicating whether to include labeled associations in the export.',
    jsonSchemaExamples: [null],
  }),
  includePrimaryDisplayPropertyForAssociatedObjects: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether to include the primary display property for associated objects.',
    jsonSchemaExamples: [null],
  }),
  language: Schema.Literals([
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
  ]).annotate({
    description:
      "A string specifying the language for the export. Valid values include language codes such as 'EN', 'FR', 'DE', etc.",
    jsonSchemaExamples: [null],
  }),
  listId: Schema.String.annotate({
    description: 'A string representing the ID of the list to be exported.',
    jsonSchemaExamples: [null],
  }),
  objectProperties: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description:
      'An array of strings listing the properties of the objects to be included in the export.',
    jsonSchemaExamples: [null],
  }),
  objectType: Schema.String.annotate({
    description: 'A string representing the type of objects being exported.',
    jsonSchemaExamples: [null],
  }),
  overrideAssociatedObjectsPerDefinitionPerRowLimit: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether to override the limit on associated objects per definition per row.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicExportListRequest = Schema.Schema.Type<typeof PublicExportListRequestSchema>

export const PublicExportViewRequestSchema = Schema.Struct({
  associatedObjectType: Schema.Array(
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An array of strings indicating the types of associated objects to include in the export.',
    jsonSchemaExamples: [null],
  }),
  exportInternalValuesOptions: Schema.Array(
    Schema.Literals(['NAMES', 'VALUES']).annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      "An array of strings specifying options for internal values in the export. Valid values are 'NAMES' and 'VALUES'.",
    jsonSchemaExamples: [null],
  }),
  exportName: Schema.String.annotate({
    description: 'The name assigned to the export, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  exportType: Schema.Literal('VIEW')
    .pipe(Schema.withDecodingDefault(Effect.succeed('VIEW')))
    .annotate({
      description: "The type of export being requested. The only valid value is 'VIEW'.",
      jsonSchemaExamples: [null],
    }),
  format: Schema.Literals(['CSV', 'XLS', 'XLSX']).annotate({
    description: "The file format for the export. Valid options are 'XLS', 'XLSX', and 'CSV'.",
    jsonSchemaExamples: [null],
  }),
  includeLabeledAssociations: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether labeled associations should be included in the export.',
    jsonSchemaExamples: [null],
  }),
  includePrimaryDisplayPropertyForAssociatedObjects: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether the primary display property for associated objects should be included.',
    jsonSchemaExamples: [null],
  }),
  language: Schema.Literals([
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
  ]).annotate({
    description:
      "The language code for the export. Valid values include 'EN', 'FR', 'DE', 'JA', 'ES', 'PT_BR', 'NL', 'BN', 'CS', 'DA_DK', 'EL_GR', 'ES_MX', 'FI', 'HR', 'HU', 'ID', 'IT', 'KO_KR', 'NO', 'PL', 'RO', 'RU', 'SV', 'TH', 'VI_VN', 'ZH_CN', 'ZH_HK', 'AF_ZA', 'AR_EG', 'BG', 'CA_ES', 'SL', 'TR', 'UK', 'EN_GB', 'FR_CA', 'HE_IL', 'LT_LT', 'PT_PT', 'SK_SK', 'MS', 'TL', 'ZH_TW', 'HI_IN', 'ET_EE'.",
    jsonSchemaExamples: [null],
  }),
  objectProperties: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description:
      'An array of strings specifying the properties of the object to be included in the export.',
    jsonSchemaExamples: [null],
  }),
  objectType: Schema.String.annotate({
    description: 'A string representing the type of object being exported.',
    jsonSchemaExamples: [null],
  }),
  overrideAssociatedObjectsPerDefinitionPerRowLimit: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether to override the limit of associated objects per definition per row.',
    jsonSchemaExamples: [null],
  }),
  publicCrmSearchRequest: Schema.optionalKey(PublicCrmSearchRequestSchema),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicExportViewRequest = Schema.Schema.Type<typeof PublicExportViewRequestSchema>

export const PublicExportRequestSchema = Schema.Union([
  PublicExportViewRequestSchema,
  PublicExportListRequestSchema,
]).annotate({ jsonSchemaExamples: [null] })

export type PublicExportRequest = Schema.Schema.Type<typeof PublicExportRequestSchema>

export const PublicExportResponseSchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp when the export was created, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  exportName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name assigned to the export.',
      jsonSchemaExamples: [null],
    }),
  ),
  exportState: Schema.Literals([
    'CANCELED',
    'CONFLICT',
    'DEFERRED',
    'DELETED',
    'DONE',
    'ENQUEUED',
    'FAILED',
    'PENDING_APPROVAL',
    'PROCESSING',
  ]).annotate({
    description: 'The current state of the export process.',
    jsonSchemaExamples: [null],
  }),
  exportType: Schema.Literals(['LIST', 'VIEW']).annotate({
    description: 'The type of export, which can be either VIEW or LIST.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.String.annotate({
    description: 'The unique ID of the export.',
    jsonSchemaExamples: [null],
  }),
  objectProperties: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description: 'The list of properties exported for the associated object.',
    jsonSchemaExamples: [null],
  }),
  objectType: Schema.String.annotate({
    description: 'The associated CRM object being exported.',
    jsonSchemaExamples: [null],
  }),
  recordCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of records included in the export.',
      jsonSchemaExamples: [null],
    }),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp when the export was last updated, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicExportResponse = Schema.Schema.Type<typeof PublicExportResponseSchema>

export const TaskLocatorSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique ID of the export.',
    jsonSchemaExamples: [null],
  }),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description: 'An object containing relevant links related to the export process.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type TaskLocator = Schema.Schema.Type<typeof TaskLocatorSchema>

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
  json: Schema.toStandardSchemaV1(PublicExportRequestSchema),
  response: Schema.toStandardSchemaV1(TaskLocatorSchema),
})

export const getCrmExports202609ExportAsyncTasksTaskIdStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      taskId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ActionResponseWithSingleResultURISchema),
})

export const getCrmExports202609ExportExportIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      exportId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PublicExportResponseSchema),
})
