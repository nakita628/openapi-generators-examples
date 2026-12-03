import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ErrorDetailSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ErrorDetail' }),
)

export type ErrorDetail = v.InferOutput<typeof ErrorDetailSchema>

export const StandardErrorSchema = v.pipe(
  v.pipe(
    v.object({
      category: v.pipe(
        v.string(),
        v.description('A string indicating the general category of the error.'),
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
        v.description('Context about the error condition'),
        v.metadata({ examples: [null] }),
      ),
      errors: v.pipe(
        v.array(ErrorDetailSchema),
        v.description(
          'An array of ErrorDetail objects providing further information about the error.',
        ),
        v.metadata({ examples: [null] }),
      ),
      id: v.optional(
        v.pipe(
          v.string(),
          v.description('A string that uniquely identifies this error instance.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      links: v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An object mapping link names to associated URIs that contain documentation about the error or recommended remediation steps.',
        ),
        v.metadata({ examples: [null] }),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A human readable message describing the error along with remediation steps where appropriate',
        ),
        v.metadata({ examples: [null] }),
      ),
      status: v.pipe(
        v.string(),
        v.description('A string representing the status of the error.'),
        v.metadata({ examples: [null] }),
      ),
      subCategory: v.optional(
        v.pipe(
          v.partial(v.object({})),
          v.description('A specific category that contains more specific detail about the error'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description('Ye olde error'),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'StandardError' }),
)

export type StandardError = v.InferOutput<typeof StandardErrorSchema>

export const ActionResponseWithSingleResultURISchema = v.pipe(
  v.pipe(
    v.object({
      completedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The timestamp when the export was completed, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
      errors: v.optional(
        v.pipe(
          v.array(StandardErrorSchema),
          v.description(
            'An array of StandardError objects detailing any errors that occurred during the export task.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      links: v.optional(
        v.pipe(
          v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description('A collection of related links associated with the export.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      numErrors: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The number of errors encountered during the export process.'),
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
          v.description('The timestamp when the export request was made, in ISO 8601 format.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      result: v.optional(
        v.pipe(
          v.string(),
          v.description('The URL of the resulting file if the export status is COMPLETE.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      startedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The timestamp when the export process started, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
      status: v.pipe(
        v.picklist(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']),
        v.description(
          'The current status of the export, which can be PENDING, PROCESSING, COMPLETE or CANCELED.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ActionResponseWithSingleResultURI' }),
)

export type ActionResponseWithSingleResultURI = v.InferOutput<
  typeof ActionResponseWithSingleResultURISchema
>

export const ErrorSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const FilterSchema = v.pipe(
  v.pipe(
    v.object({
      highValue: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "A string representing the upper boundary value used with the 'BETWEEN' operator.",
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      operator: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          "The operator used to compare the property value against the specified value(s). Valid operators include 'EQ', 'NEQ', 'LT', 'LTE', 'GT', 'GTE', 'BETWEEN', 'IN', 'NOT_IN', 'HAS_PROPERTY', 'NOT_HAS_PROPERTY', 'CONTAINS_TOKEN', and 'NOT_CONTAINS_TOKEN'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      propertyName: v.pipe(
        v.string(),
        v.description('The name of the property to filter by. This is a string value.'),
        v.metadata({ examples: [null] }),
      ),
      value: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A string representing the value to compare the property against when using certain operators.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      values: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description(
            "An array of string values used with operators like 'IN' and 'NOT_IN' to specify multiple comparison values.",
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'Defines a single condition for searching CRM objects, specifying the property to filter on, the operator to use (such as equals, greater than, or contains), and the value(s) to compare against. ',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'Filter' }),
)

export type Filter = v.InferOutput<typeof FilterSchema>

export const FilterGroupSchema = v.pipe(
  v.pipe(
    v.object({
      filters: v.pipe(
        v.array(FilterSchema),
        v.description(
          'An array of filter objects that define the criteria for the filter group. Each filter specifies a property, an operator, and a value to be used in the filtering process.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'Represents a group of filters used to query data within HubSpot. This component is used to define criteria for filtering records in various API endpoints.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'FilterGroup' }),
)

export type FilterGroup = v.InferOutput<typeof FilterGroupSchema>

export const PublicCrmSearchRequestSchema = v.pipe(
  v.pipe(
    v.object({
      filterGroups: v.pipe(
        v.array(FilterGroupSchema),
        v.description(
          'An array of filter groups, where each group contains multiple filters. This allows for complex filtering logic by combining multiple filters together.',
        ),
        v.metadata({ examples: [null] }),
      ),
      filters: v.pipe(
        v.array(FilterSchema),
        v.description(
          'An array of filter objects used to specify the criteria for the search. Each filter defines a property, an operator, and a value to filter by.',
        ),
        v.metadata({ examples: [null] }),
      ),
      query: v.optional(
        v.pipe(
          v.string(),
          v.description('The search query string, to filter CRM records.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      sorts: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description('Defines the order in which the CRM records should be returned.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicCrmSearchRequest' }),
)

export type PublicCrmSearchRequest = v.InferOutput<typeof PublicCrmSearchRequestSchema>

export const PublicExportListRequestSchema = v.pipe(
  v.pipe(
    v.object({
      associatedObjectType: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of strings specifying the types of associated objects to include in the export.',
        ),
        v.metadata({ examples: [null] }),
      ),
      exportInternalValuesOptions: v.pipe(
        v.array(v.pipe(v.picklist(['NAMES', 'VALUES']), v.metadata({ examples: [null] }))),
        v.description(
          "An array of strings indicating options for exporting internal values. Valid values are 'NAMES' and 'VALUES'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      exportName: v.pipe(
        v.string(),
        v.description('A string representing the name of the export.'),
        v.metadata({ examples: [null] }),
      ),
      exportType: v.pipe(
        v.optional(v.literal('LIST'), 'LIST'),
        v.description("A string indicating the type of export, which is 'LIST' by default."),
        v.metadata({ examples: [null] }),
      ),
      format: v.pipe(
        v.picklist(['CSV', 'XLS', 'XLSX']),
        v.description(
          "A string specifying the format of the export file. Valid values are 'XLS', 'XLSX', and 'CSV'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      includeLabeledAssociations: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether to include labeled associations in the export.',
        ),
        v.metadata({ examples: [null] }),
      ),
      includePrimaryDisplayPropertyForAssociatedObjects: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether to include the primary display property for associated objects.',
        ),
        v.metadata({ examples: [null] }),
      ),
      language: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          "A string specifying the language for the export. Valid values include language codes such as 'EN', 'FR', 'DE', etc.",
        ),
        v.metadata({ examples: [null] }),
      ),
      listId: v.pipe(
        v.string(),
        v.description('A string representing the ID of the list to be exported.'),
        v.metadata({ examples: [null] }),
      ),
      objectProperties: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of strings listing the properties of the objects to be included in the export.',
        ),
        v.metadata({ examples: [null] }),
      ),
      objectType: v.pipe(
        v.string(),
        v.description('A string representing the type of objects being exported.'),
        v.metadata({ examples: [null] }),
      ),
      overrideAssociatedObjectsPerDefinitionPerRowLimit: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether to override the limit on associated objects per definition per row.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicExportListRequest' }),
)

export type PublicExportListRequest = v.InferOutput<typeof PublicExportListRequestSchema>

export const PublicExportViewRequestSchema = v.pipe(
  v.pipe(
    v.object({
      associatedObjectType: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of strings indicating the types of associated objects to include in the export.',
        ),
        v.metadata({ examples: [null] }),
      ),
      exportInternalValuesOptions: v.pipe(
        v.array(v.pipe(v.picklist(['NAMES', 'VALUES']), v.metadata({ examples: [null] }))),
        v.description(
          "An array of strings specifying options for internal values in the export. Valid values are 'NAMES' and 'VALUES'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      exportName: v.pipe(
        v.string(),
        v.description('The name assigned to the export, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
      exportType: v.pipe(
        v.optional(v.literal('VIEW'), 'VIEW'),
        v.description("The type of export being requested. The only valid value is 'VIEW'."),
        v.metadata({ examples: [null] }),
      ),
      format: v.pipe(
        v.picklist(['CSV', 'XLS', 'XLSX']),
        v.description(
          "The file format for the export. Valid options are 'XLS', 'XLSX', and 'CSV'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      includeLabeledAssociations: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether labeled associations should be included in the export.',
        ),
        v.metadata({ examples: [null] }),
      ),
      includePrimaryDisplayPropertyForAssociatedObjects: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether the primary display property for associated objects should be included.',
        ),
        v.metadata({ examples: [null] }),
      ),
      language: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          "The language code for the export. Valid values include 'EN', 'FR', 'DE', 'JA', 'ES', 'PT_BR', 'NL', 'BN', 'CS', 'DA_DK', 'EL_GR', 'ES_MX', 'FI', 'HR', 'HU', 'ID', 'IT', 'KO_KR', 'NO', 'PL', 'RO', 'RU', 'SV', 'TH', 'VI_VN', 'ZH_CN', 'ZH_HK', 'AF_ZA', 'AR_EG', 'BG', 'CA_ES', 'SL', 'TR', 'UK', 'EN_GB', 'FR_CA', 'HE_IL', 'LT_LT', 'PT_PT', 'SK_SK', 'MS', 'TL', 'ZH_TW', 'HI_IN', 'ET_EE'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      objectProperties: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of strings specifying the properties of the object to be included in the export.',
        ),
        v.metadata({ examples: [null] }),
      ),
      objectType: v.pipe(
        v.string(),
        v.description('A string representing the type of object being exported.'),
        v.metadata({ examples: [null] }),
      ),
      overrideAssociatedObjectsPerDefinitionPerRowLimit: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether to override the limit of associated objects per definition per row.',
        ),
        v.metadata({ examples: [null] }),
      ),
      publicCrmSearchRequest: v.optional(PublicCrmSearchRequestSchema),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicExportViewRequest' }),
)

export type PublicExportViewRequest = v.InferOutput<typeof PublicExportViewRequestSchema>

export const PublicExportRequestSchema = v.pipe(
  v.pipe(
    v.union([PublicExportViewRequestSchema, PublicExportListRequestSchema]),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicExportRequest' }),
)

export type PublicExportRequest = v.InferOutput<typeof PublicExportRequestSchema>

export const PublicExportResponseSchema = v.pipe(
  v.pipe(
    v.object({
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The timestamp when the export was created, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
      exportName: v.optional(
        v.pipe(
          v.string(),
          v.description('The name assigned to the export.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      exportState: v.pipe(
        v.picklist([
          'CANCELED',
          'CONFLICT',
          'DEFERRED',
          'DELETED',
          'DONE',
          'ENQUEUED',
          'FAILED',
          'PENDING_APPROVAL',
          'PROCESSING',
        ]),
        v.description('The current state of the export process.'),
        v.metadata({ examples: [null] }),
      ),
      exportType: v.pipe(
        v.picklist(['LIST', 'VIEW']),
        v.description('The type of export, which can be either VIEW or LIST.'),
        v.metadata({ examples: [null] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique ID of the export.'),
        v.metadata({ examples: [null] }),
      ),
      objectProperties: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description('The list of properties exported for the associated object.'),
        v.metadata({ examples: [null] }),
      ),
      objectType: v.pipe(
        v.string(),
        v.description('The associated CRM object being exported.'),
        v.metadata({ examples: [null] }),
      ),
      recordCount: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The total number of records included in the export.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      updatedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The timestamp when the export was last updated, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicExportResponse' }),
)

export type PublicExportResponse = v.InferOutput<typeof PublicExportResponseSchema>

export const TaskLocatorSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The unique ID of the export.'),
        v.metadata({ examples: [null] }),
      ),
      links: v.optional(
        v.pipe(
          v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description('An object containing relevant links related to the export process.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'TaskLocator' }),
)

export type TaskLocator = v.InferOutput<typeof TaskLocatorSchema>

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
  content: { '*/*': { schema: resolver(ErrorSchema), example: null } },
}
