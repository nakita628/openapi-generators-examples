import { defineHandler } from 'hono/factory'
import * as z from 'zod'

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
    category: z
      .string()
      .meta({
        description: 'A string indicating the general category of the error.',
        examples: [null],
      }),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({ description: 'Context about the error condition', examples: [null] }),
    errors: z
      .array(ErrorDetailSchema)
      .meta({
        description:
          'An array of ErrorDetail objects providing further information about the error.',
        examples: [null],
      }),
    id: z
      .string()
      .meta({
        description: 'A string that uniquely identifies this error instance.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An object mapping link names to associated URIs that contain documentation about the error or recommended remediation steps.',
        examples: [null],
      }),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate',
        examples: [null],
      }),
    status: z
      .string()
      .meta({ description: 'A string representing the status of the error.', examples: [null] }),
    subCategory: z
      .object({})
      .meta({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ description: 'Ye olde error', examples: [null] })

export type StandardError = z.infer<typeof StandardErrorSchema>

export const ActionResponseWithSingleResultURISchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp when the export was completed, in ISO 8601 format.',
        examples: [null],
      }),
    errors: z
      .array(StandardErrorSchema)
      .meta({
        description:
          'An array of StandardError objects detailing any errors that occurred during the export task.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description: 'A collection of related links associated with the export.',
        examples: [null],
      })
      .exactOptional(),
    numErrors: z
      .int32()
      .meta({
        description: 'The number of errors encountered during the export process.',
        examples: [null],
      })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp when the export request was made, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    result: z
      .string()
      .meta({
        description: 'The URL of the resulting file if the export status is COMPLETE.',
        examples: [null],
      })
      .exactOptional(),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp when the export process started, in ISO 8601 format.',
        examples: [null],
      }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({
        description:
          'The current status of the export, which can be PENDING, PROCESSING, COMPLETE or CANCELED.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ActionResponseWithSingleResultURI = z.infer<
  typeof ActionResponseWithSingleResultURISchema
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

export const FilterSchema = z
  .object({
    highValue: z
      .string()
      .meta({
        description:
          "A string representing the upper boundary value used with the 'BETWEEN' operator.",
        examples: [null],
      })
      .exactOptional(),
    operator: z
      .enum([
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
      ])
      .meta({
        description:
          "The operator used to compare the property value against the specified value(s). Valid operators include 'EQ', 'NEQ', 'LT', 'LTE', 'GT', 'GTE', 'BETWEEN', 'IN', 'NOT_IN', 'HAS_PROPERTY', 'NOT_HAS_PROPERTY', 'CONTAINS_TOKEN', and 'NOT_CONTAINS_TOKEN'.",
        examples: [null],
      }),
    propertyName: z
      .string()
      .meta({
        description: 'The name of the property to filter by. This is a string value.',
        examples: [null],
      }),
    value: z
      .string()
      .meta({
        description:
          'A string representing the value to compare the property against when using certain operators.',
        examples: [null],
      })
      .exactOptional(),
    values: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          "An array of string values used with operators like 'IN' and 'NOT_IN' to specify multiple comparison values.",
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Defines a single condition for searching CRM objects, specifying the property to filter on, the operator to use (such as equals, greater than, or contains), and the value(s) to compare against. ',
    examples: [null],
  })

export type Filter = z.infer<typeof FilterSchema>

export const FilterGroupSchema = z
  .object({
    filters: z
      .array(FilterSchema)
      .meta({
        description:
          'An array of filter objects that define the criteria for the filter group. Each filter specifies a property, an operator, and a value to be used in the filtering process.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents a group of filters used to query data within HubSpot. This component is used to define criteria for filtering records in various API endpoints.',
    examples: [null],
  })

export type FilterGroup = z.infer<typeof FilterGroupSchema>

export const PublicCrmSearchRequestSchema = z
  .object({
    filterGroups: z
      .array(FilterGroupSchema)
      .meta({
        description:
          'An array of filter groups, where each group contains multiple filters. This allows for complex filtering logic by combining multiple filters together.',
        examples: [null],
      }),
    filters: z
      .array(FilterSchema)
      .meta({
        description:
          'An array of filter objects used to specify the criteria for the search. Each filter defines a property, an operator, and a value to filter by.',
        examples: [null],
      }),
    query: z
      .string()
      .meta({ description: 'The search query string, to filter CRM records.', examples: [null] })
      .exactOptional(),
    sorts: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description: 'Defines the order in which the CRM records should be returned.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicCrmSearchRequest = z.infer<typeof PublicCrmSearchRequestSchema>

export const PublicExportListRequestSchema = z
  .object({
    associatedObjectType: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings specifying the types of associated objects to include in the export.',
        examples: [null],
      }),
    exportInternalValuesOptions: z
      .array(z.enum(['NAMES', 'VALUES']).meta({ examples: [null] }))
      .meta({
        description:
          "An array of strings indicating options for exporting internal values. Valid values are 'NAMES' and 'VALUES'.",
        examples: [null],
      }),
    exportName: z
      .string()
      .meta({ description: 'A string representing the name of the export.', examples: [null] }),
    exportType: z
      .literal('LIST')
      .default('LIST')
      .meta({
        description: "A string indicating the type of export, which is 'LIST' by default.",
        examples: [null],
      }),
    format: z
      .enum(['CSV', 'XLS', 'XLSX'])
      .meta({
        description:
          "A string specifying the format of the export file. Valid values are 'XLS', 'XLSX', and 'CSV'.",
        examples: [null],
      }),
    includeLabeledAssociations: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether to include labeled associations in the export.',
        examples: [null],
      }),
    includePrimaryDisplayPropertyForAssociatedObjects: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether to include the primary display property for associated objects.',
        examples: [null],
      }),
    language: z
      .enum([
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
      ])
      .meta({
        description:
          "A string specifying the language for the export. Valid values include language codes such as 'EN', 'FR', 'DE', etc.",
        examples: [null],
      }),
    listId: z
      .string()
      .meta({
        description: 'A string representing the ID of the list to be exported.',
        examples: [null],
      }),
    objectProperties: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings listing the properties of the objects to be included in the export.',
        examples: [null],
      }),
    objectType: z
      .string()
      .meta({
        description: 'A string representing the type of objects being exported.',
        examples: [null],
      }),
    overrideAssociatedObjectsPerDefinitionPerRowLimit: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether to override the limit on associated objects per definition per row.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicExportListRequest = z.infer<typeof PublicExportListRequestSchema>

export const PublicExportViewRequestSchema = z
  .object({
    associatedObjectType: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings indicating the types of associated objects to include in the export.',
        examples: [null],
      }),
    exportInternalValuesOptions: z
      .array(z.enum(['NAMES', 'VALUES']).meta({ examples: [null] }))
      .meta({
        description:
          "An array of strings specifying options for internal values in the export. Valid values are 'NAMES' and 'VALUES'.",
        examples: [null],
      }),
    exportName: z
      .string()
      .meta({
        description: 'The name assigned to the export, represented as a string.',
        examples: [null],
      }),
    exportType: z
      .literal('VIEW')
      .default('VIEW')
      .meta({
        description: "The type of export being requested. The only valid value is 'VIEW'.",
        examples: [null],
      }),
    format: z
      .enum(['CSV', 'XLS', 'XLSX'])
      .meta({
        description: "The file format for the export. Valid options are 'XLS', 'XLSX', and 'CSV'.",
        examples: [null],
      }),
    includeLabeledAssociations: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether labeled associations should be included in the export.',
        examples: [null],
      }),
    includePrimaryDisplayPropertyForAssociatedObjects: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether the primary display property for associated objects should be included.',
        examples: [null],
      }),
    language: z
      .enum([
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
      ])
      .meta({
        description:
          "The language code for the export. Valid values include 'EN', 'FR', 'DE', 'JA', 'ES', 'PT_BR', 'NL', 'BN', 'CS', 'DA_DK', 'EL_GR', 'ES_MX', 'FI', 'HR', 'HU', 'ID', 'IT', 'KO_KR', 'NO', 'PL', 'RO', 'RU', 'SV', 'TH', 'VI_VN', 'ZH_CN', 'ZH_HK', 'AF_ZA', 'AR_EG', 'BG', 'CA_ES', 'SL', 'TR', 'UK', 'EN_GB', 'FR_CA', 'HE_IL', 'LT_LT', 'PT_PT', 'SK_SK', 'MS', 'TL', 'ZH_TW', 'HI_IN', 'ET_EE'.",
        examples: [null],
      }),
    objectProperties: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings specifying the properties of the object to be included in the export.',
        examples: [null],
      }),
    objectType: z
      .string()
      .meta({
        description: 'A string representing the type of object being exported.',
        examples: [null],
      }),
    overrideAssociatedObjectsPerDefinitionPerRowLimit: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether to override the limit of associated objects per definition per row.',
        examples: [null],
      }),
    publicCrmSearchRequest: PublicCrmSearchRequestSchema.exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicExportViewRequest = z.infer<typeof PublicExportViewRequestSchema>

export const PublicExportRequestSchema = z
  .xor([PublicExportViewRequestSchema, PublicExportListRequestSchema])
  .meta({ examples: [null] })

export type PublicExportRequest = z.infer<typeof PublicExportRequestSchema>

export const PublicExportResponseSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp when the export was created, in ISO 8601 format.',
        examples: [null],
      }),
    exportName: z
      .string()
      .meta({ description: 'The name assigned to the export.', examples: [null] })
      .exactOptional(),
    exportState: z
      .enum([
        'CANCELED',
        'CONFLICT',
        'DEFERRED',
        'DELETED',
        'DONE',
        'ENQUEUED',
        'FAILED',
        'PENDING_APPROVAL',
        'PROCESSING',
      ])
      .meta({ description: 'The current state of the export process.', examples: [null] }),
    exportType: z
      .enum(['LIST', 'VIEW'])
      .meta({
        description: 'The type of export, which can be either VIEW or LIST.',
        examples: [null],
      }),
    id: z.string().meta({ description: 'The unique ID of the export.', examples: [null] }),
    objectProperties: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description: 'The list of properties exported for the associated object.',
        examples: [null],
      }),
    objectType: z
      .string()
      .meta({ description: 'The associated CRM object being exported.', examples: [null] }),
    recordCount: z
      .int32()
      .meta({
        description: 'The total number of records included in the export.',
        examples: [null],
      })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp when the export was last updated, in ISO 8601 format.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicExportResponse = z.infer<typeof PublicExportResponseSchema>

export const TaskLocatorSchema = z
  .object({
    id: z.string().meta({ description: 'The unique ID of the export.', examples: [null] }),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description: 'An object containing relevant links related to the export process.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type TaskLocator = z.infer<typeof TaskLocatorSchema>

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
  json: PublicExportRequestSchema,
  response: TaskLocatorSchema,
})

export const getCrmExports202609ExportAsyncTasksTaskIdStatusHandler = defineHandler({
  param: z.object({
    taskId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] }),
  }),
  response: ActionResponseWithSingleResultURISchema,
})

export const getCrmExports202609ExportExportIdHandler = defineHandler({
  param: z.object({
    exportId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] }),
  }),
  response: PublicExportResponseSchema,
})
