import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const BeezUPCommonProductColumnFilterOperatorNameSchema = v.pipe(
  v.string(),
  v.description('Indicate the operator you want to make on the columnId'),
)

export type BeezUPCommonProductColumnFilterOperatorName = v.InferOutput<
  typeof BeezUPCommonProductColumnFilterOperatorNameSchema
>

export const BeezUPCommonAdditionalProductFiltersValueSchema = v.pipe(
  v.partial(
    v.object({
      operatorName: BeezUPCommonProductColumnFilterOperatorNameSchema,
      values: v.pipe(
        v.array(v.string()),
        v.description(
          'Must be null if the operator is "IsNull" or "IsNotNull".\nCan contains multiple value in case of "InList" operator. Otherwise a single value is expected.\n',
        ),
        v.metadata({ examples: [['My value']] }),
      ),
    }),
  ),
  v.metadata({
    examples: [
      { '672644c7-5bd0-4e25-88c1-1f732bda5e4c': { operatorName: 'GreaterTo', values: ['100'] } },
    ],
  }),
)

export type BeezUPCommonAdditionalProductFiltersValue = v.InferOutput<
  typeof BeezUPCommonAdditionalProductFiltersValueSchema
>

export const BeezUPCommonAdditionalProductFiltersSchema = v.pipe(
  v.record(v.string(), BeezUPCommonAdditionalProductFiltersValueSchema),
  v.description(
    "Describe a filter on a product's column.\nThe key is the column identifier of your catalog or a custom column.\n",
  ),
)

export type BeezUPCommonAdditionalProductFilters = v.InferOutput<
  typeof BeezUPCommonAdditionalProductFiltersSchema
>

export const BeezUPCommonApiSettingsStatusSchema = v.pipe(
  v.picklist(['warning', 'success', 'failed']),
  v.metadata({ examples: ['success'] }),
)

export type BeezUPCommonApiSettingsStatus = v.InferOutput<
  typeof BeezUPCommonApiSettingsStatusSchema
>

export const BeezUPCommonBeezUPColumnNameSchema = v.pipe(
  v.string(),
  v.description('The BeezUP column name'),
  v.metadata({ examples: ['CategoryFirstLevel'] }),
)

export type BeezUPCommonBeezUPColumnName = v.InferOutput<typeof BeezUPCommonBeezUPColumnNameSchema>

export const BeezUPCommonCatalogCategoryFilterSchema = v.partial(
  v.object({
    categoryPath: v.pipe(
      v.array(v.string()),
      v.description('Indicates on which catalog category path you want to make the filter'),
      v.metadata({ examples: [['Maison', 'Chambre']] }),
    ),
  }),
)

export type BeezUPCommonCatalogCategoryFilter = v.InferOutput<
  typeof BeezUPCommonCatalogCategoryFilterSchema
>

export const BeezUPCommonCatalogCategoryIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
  ),
  v.description('The catalog category identifier'),
  v.metadata({ examples: ['81a058a6-0451-4b79-84ef-94c58d0ed4ac'] }),
)

export type BeezUPCommonCatalogCategoryId = v.InferOutput<
  typeof BeezUPCommonCatalogCategoryIdSchema
>

export const BeezUPCommonCatalogCategoryPathSchema = v.pipe(
  v.array(v.string()),
  v.description('The catalog category path'),
  v.metadata({ examples: [['Vêtements', 'Femmes', 'Chaussures']] }),
)

export type BeezUPCommonCatalogCategoryPath = v.InferOutput<
  typeof BeezUPCommonCatalogCategoryPathSchema
>

export const BeezUPCommonCatalogColumnIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
  ),
  v.description('The catalog column identifier (catalog or custom column)'),
  v.metadata({ examples: ['bea7c21e-948b-4ac3-9ffd-4396e62c4163'] }),
)

export type BeezUPCommonCatalogColumnId = v.InferOutput<typeof BeezUPCommonCatalogColumnIdSchema>

export const BeezUPCommonCatalogColumnUserNameSchema = v.pipe(
  v.string(),
  v.description('The catalog column named by the user (catalog or custom column)'),
  v.metadata({ examples: ['My title'] }),
)

export type BeezUPCommonCatalogColumnUserName = v.InferOutput<
  typeof BeezUPCommonCatalogColumnUserNameSchema
>

export const BeezUPCommonChannelIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
  ),
  v.description('The channel identifier'),
  v.metadata({ examples: ['2dc136a7-0d3d-4cc9-a825-a28a42c53e28'] }),
)

export type BeezUPCommonChannelId = v.InferOutput<typeof BeezUPCommonChannelIdSchema>

export const BeezUPCommonHttpUrlSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/)),
  v.description(
    'The URL <a href="https://en.wikipedia.org/wiki/URL">https://en.wikipedia.org/wiki/URL</a>',
  ),
  v.metadata({ examples: ['http://www.mydomain.com'] }),
)

export type BeezUPCommonHttpUrl = v.InferOutput<typeof BeezUPCommonHttpUrlSchema>

export const BeezUPCommonChannelNameSchema = v.pipe(
  v.string(),
  v.description('The channel name'),
  v.metadata({ examples: ['Amazon FRA'] }),
)

export type BeezUPCommonChannelName = v.InferOutput<typeof BeezUPCommonChannelNameSchema>

export const BeezUPCommonChannelBasicInfoSchema = v.pipe(
  v.object({
    channelId: BeezUPCommonChannelIdSchema,
    channelImageUrl: BeezUPCommonHttpUrlSchema,
    channelName: BeezUPCommonChannelNameSchema,
  }),
  v.description('The basic info related to a channel'),
)

export type BeezUPCommonChannelBasicInfo = v.InferOutput<typeof BeezUPCommonChannelBasicInfoSchema>

export const BeezUPCommonChannelCatalogIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
  ),
  v.description('The channel catalog identifier'),
  v.metadata({ examples: ['6d6b04de-406b-4539-8e7e-bf3e8da5dfb0'] }),
)

export type BeezUPCommonChannelCatalogId = v.InferOutput<typeof BeezUPCommonChannelCatalogIdSchema>

export const BeezUPCommonChannelCategoryFilterSchema = v.partial(
  v.object({
    categoryPath: v.pipe(
      v.array(v.string()),
      v.description('Indicates on which channel category path you want to make the filter'),
      v.metadata({ examples: [['Home', 'Bedroom']] }),
    ),
  }),
)

export type BeezUPCommonChannelCategoryFilter = v.InferOutput<
  typeof BeezUPCommonChannelCategoryFilterSchema
>

export const BeezUPCommonChannelCategoryIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
  ),
  v.metadata({ examples: ['24f508da-a069-4467-b9d3-15baebe9bac7'] }),
)

export type BeezUPCommonChannelCategoryId = v.InferOutput<
  typeof BeezUPCommonChannelCategoryIdSchema
>

export const BeezUPCommonChannelCategoryPathSchema = v.pipe(
  v.array(v.string()),
  v.description('The channel category path'),
  v.metadata({ examples: [['Clothing', 'Women', 'Shoes']] }),
)

export type BeezUPCommonChannelCategoryPath = v.InferOutput<
  typeof BeezUPCommonChannelCategoryPathSchema
>

export const BeezUPCommonChannelColumnIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
  ),
  v.description('The channel column identifier'),
  v.metadata({ examples: ['8a76f06a-fefc-4c0d-bcfe-b210f1482977'] }),
)

export type BeezUPCommonChannelColumnId = v.InferOutput<typeof BeezUPCommonChannelColumnIdSchema>

export const BeezUPCommonChannelColumnNameSchema = v.pipe(
  v.string(),
  v.description('The channel column name'),
  v.metadata({ examples: ['NAME'] }),
)

export type BeezUPCommonChannelColumnName = v.InferOutput<
  typeof BeezUPCommonChannelColumnNameSchema
>

export const BeezUPCommonColumnDataTypeSchema = v.pipe(
  v.optional(
    v.picklist([
      'String',
      'Url',
      'Text',
      'Decimal',
      'DateTime',
      'Int',
      'SpecialInt',
      'InStock',
      'Unknown',
      'ImageUrl',
    ]),
    'String',
  ),
  v.description('Data type of the column, will be used for parsing and for consolidation proces'),
  v.metadata({ examples: ['String'] }),
)

export type BeezUPCommonColumnDataType = v.InferOutput<typeof BeezUPCommonColumnDataTypeSchema>

export const BeezUPCommonColumnImportanceSchema = v.pipe(
  v.optional(v.picklist(['Required', 'Recommended', 'Optional']), 'Optional'),
  v.description('Importance of the column'),
  v.metadata({ examples: ['Required'] }),
)

export type BeezUPCommonColumnImportance = v.InferOutput<typeof BeezUPCommonColumnImportanceSchema>

export const BeezUPCommonCountryIsoCodeAlpha3Schema = v.pipe(
  v.string(),
  v.description(
    'The country iso code alpha 3 <a href="https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3">(ISO 3166-1_alpha-3)</a>',
  ),
  v.metadata({ examples: ['FRA'] }),
)

export type BeezUPCommonCountryIsoCodeAlpha3 = v.InferOutput<
  typeof BeezUPCommonCountryIsoCodeAlpha3Schema
>

export const BeezUPCommonCurrencyCodeSchema = v.pipe(
  v.string(),
  v.description(
    'The currency code <a href="https://en.wikipedia.org/wiki/ISO_4217">(ISO 4217)</a>\n',
  ),
  v.metadata({ examples: ['EUR'] }),
)

export type BeezUPCommonCurrencyCode = v.InferOutput<typeof BeezUPCommonCurrencyCodeSchema>

export const BeezUPCommonDocUrlSchema = v.pipe(
  v.pipe(v.string(), v.url()),
  v.description('The documentation related to this operation.'),
  v.metadata({ examples: ['https://api-docs.beezup.com/#operation/EnableChannelCatalog'] }),
)

export type BeezUPCommonDocUrl = v.InferOutput<typeof BeezUPCommonDocUrlSchema>

export const BeezUPCommonEmailSchema = v.pipe(
  v.pipe(
    v.string(),
    v.email(),
    v.regex(/^([a-zA-Z0-9_\-\.]+)@([a-zA-Z0-9_\-\.]+)\.([a-zA-Z]{2,5})$/),
  ),
  v.description('The email'),
  v.metadata({ examples: ['paulsimon@mysupercompany.com'] }),
)

export type BeezUPCommonEmail = v.InferOutput<typeof BeezUPCommonEmailSchema>

export const BeezUPCommonUserErrorMessageSchema = v.object({
  arguments: v.optional(
    v.pipe(
      v.array(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('The key of the parameter'),
            v.metadata({ examples: ['currentCatalogImportationId'] }),
          ),
          value: v.pipe(
            v.object({}),
            v.description('The value of the parameter. Depending to the type.'),
          ),
        }),
      ),
      v.description('a dictionary string/object'),
    ),
  ),
  code: v.pipe(
    v.string(),
    v.description("the error code. The error code can be a pattern containing the argument's name"),
    v.metadata({
      examples: ['CatalogImportationAlreadyInProgress(ExecutionId currentCatalogImportationId)'],
    }),
  ),
  cultureName: v.optional(
    v.pipe(
      v.string(),
      v.description('If the error is translated, the culture name will be indicated'),
      v.metadata({ examples: ['en'] }),
    ),
  ),
  docUrl: v.optional(BeezUPCommonDocUrlSchema),
  message: v.pipe(
    v.string(),
    v.description('The error message'),
    v.metadata({
      examples: [
        'There is already an importation in progress: b24d0dd8-a561-478a-9b26-34f573f03527\n',
      ],
    }),
  ),
})

export type BeezUPCommonUserErrorMessage = v.InferOutput<typeof BeezUPCommonUserErrorMessageSchema>

export const BeezUPCommonErrorResponseMessageSchema = v.object({
  errors: v.array(BeezUPCommonUserErrorMessageSchema),
})

export type BeezUPCommonErrorResponseMessage = v.InferOutput<
  typeof BeezUPCommonErrorResponseMessageSchema
>

export const BeezUPCommonExceptionDetailSchema = v.partial(
  v.object({ helpLink: v.string(), message: v.string(), stackTrace: v.string(), type: v.string() }),
)

export type BeezUPCommonExceptionDetail = v.InferOutput<typeof BeezUPCommonExceptionDetailSchema>

export const BeezUPCommonErrorSummarySchema = v.partial(
  v.object({
    errorArguments: v.record(v.string(), v.string()),
    errorCode: v.string(),
    errorGuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    errorMessage: v.string(),
    exceptionDetail: BeezUPCommonExceptionDetailSchema,
    objectName: v.string(),
    propertyName: v.string(),
    propertyValue: v.string(),
    source: v.string(),
    technicalErrorMessage: v.string(),
    utcDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type BeezUPCommonErrorSummary = v.InferOutput<typeof BeezUPCommonErrorSummarySchema>

export const BeezUPCommonHrefSchema = v.pipe(
  v.string(),
  v.description('Indicate the relative uri for this link'),
  v.metadata({
    examples: ['/v2/marketplaces/orders/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}'],
  }),
)

export type BeezUPCommonHref = v.InferOutput<typeof BeezUPCommonHrefSchema>

export const BeezUPCommonHttpMethodSchema = v.pipe(
  v.optional(v.picklist(['GET', 'POST', 'PATCH', 'DELETE', 'PUT', 'HEAD']), 'GET'),
  v.description('Indicate the http method to use on this link'),
  v.metadata({ examples: ['GET'] }),
)

export type BeezUPCommonHttpMethod = v.InferOutput<typeof BeezUPCommonHttpMethodSchema>

export const BeezUPCommonInfoSummarySchema = v.partial(
  v.object({
    informationArguments: v.record(v.string(), v.string()),
    informationCode: v.string(),
    informationMessage: v.string(),
    objectName: v.string(),
    propertyName: v.string(),
    propertyValue: v.string(),
  }),
)

export type BeezUPCommonInfoSummary = v.InferOutput<typeof BeezUPCommonInfoSummarySchema>

export const BeezUPCommonSuccessSummarySchema = v.partial(
  v.object({
    objectName: v.string(),
    propertyName: v.string(),
    propertyValue: v.string(),
    successArguments: v.record(v.string(), v.string()),
    successCode: v.string(),
    successMessage: v.string(),
  }),
)

export type BeezUPCommonSuccessSummary = v.InferOutput<typeof BeezUPCommonSuccessSummarySchema>

export const BeezUPCommonWarningSummarySchema = v.partial(
  v.object({
    technicalErrorMessage: v.string(),
    warningArguments: v.record(v.string(), v.string()),
    warningCode: v.string(),
    warningMessage: v.string(),
  }),
)

export type BeezUPCommonWarningSummary = v.InferOutput<typeof BeezUPCommonWarningSummarySchema>

export const BeezUPCommonInfoSummariesSchema = v.partial(
  v.object({
    errors: v.array(BeezUPCommonErrorSummarySchema),
    informations: v.array(BeezUPCommonInfoSummarySchema),
    successes: v.array(BeezUPCommonSuccessSummarySchema),
    warnings: v.array(BeezUPCommonWarningSummarySchema),
  }),
)

export type BeezUPCommonInfoSummaries = v.InferOutput<typeof BeezUPCommonInfoSummariesSchema>

export const BeezUPCommonLOVLink3Schema = v.pipe(
  v.object({
    href: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('Indicate the uri to the list of value'),
      v.metadata({ examples: ['/v2/public/Go2CultureName'] }),
    ),
    method: v.optional(BeezUPCommonHttpMethodSchema),
  }),
  v.description('Describe the way you have to follow to get access to the LOV'),
)

export type BeezUPCommonLOVLink3 = v.InferOutput<typeof BeezUPCommonLOVLink3Schema>

export const BeezUPCommonOperationIdSchema = v.pipe(
  v.string(),
  v.description('The operationId to call.'),
  v.metadata({ examples: ['GetOrder'] }),
)

export type BeezUPCommonOperationId = v.InferOutput<typeof BeezUPCommonOperationIdSchema>

export const BeezUPCommonParameterInSchema = v.pipe(
  v.picklist(['path', 'header', 'query', 'body']),
  v.description(
    '* path: if the parameter must be pass in the path uri\n* header: if the parameter must be passed in http header\n* query: if the parameter must be passed in querystring\n* body: if the paramter must be passed in the body\n',
  ),
  v.metadata({ examples: ['path'] }),
)

export type BeezUPCommonParameterIn = v.InferOutput<typeof BeezUPCommonParameterInSchema>

export const BeezUPCommonParameterTypeSchema = v.pipe(
  v.optional(
    v.picklist(['string', 'integer', 'number', 'boolean', 'object', 'array', 'date', 'date-time']),
    'string',
  ),
  v.description('The value type of the parameter'),
  v.metadata({ examples: ['string'] }),
)

export type BeezUPCommonParameterType = v.InferOutput<typeof BeezUPCommonParameterTypeSchema>

export const BeezUPCommonLinkParameterProperty3Schema = v.object({
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('description of the parameter'),
      v.metadata({ examples: ['the store identifier'] }),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The label corresponding to the link parameter property. This label is automatically translated based on the Accept-Language http header.',
      ),
      v.metadata({ examples: ['The translated label'] }),
    ),
  ),
  lovLink: v.optional(BeezUPCommonLOVLink3Schema),
  lovRequired: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "If true, you MUST use indicate a value from the list of values otherwise it's a freetext",
      ),
      v.metadata({ examples: ['true'] }),
    ),
  ),
  required: v.optional(v.pipe(v.boolean(), v.metadata({ examples: ['true'] }))),
  schema: v.optional(
    v.pipe(
      v.string(),
      v.description('schema of the parameter'),
      v.metadata({ examples: ['orderListRequest'] }),
    ),
  ),
  type: BeezUPCommonParameterTypeSchema,
  value: v.optional(
    v.pipe(
      v.object({}),
      v.description('The value of the parameter. It can be an integer a string or an object.'),
    ),
  ),
})

export type BeezUPCommonLinkParameterProperty3 = v.InferOutput<
  typeof BeezUPCommonLinkParameterProperty3Schema
>

export const BeezUPCommonLinkParameter3Schema = v.object({
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('description of the parameter'),
      v.metadata({ examples: ['the store identifier'] }),
    ),
  ),
  in: BeezUPCommonParameterInSchema,
  label: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The label corresponding to the link parameter. This label is automatically translated based on the Accept-Language http header.',
      ),
      v.metadata({ examples: ['The translated label'] }),
    ),
  ),
  lovLink: v.optional(BeezUPCommonLOVLink3Schema),
  lovRequired: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "If true, you MUST indicate a value from the list of values otherwise it's a freetext",
      ),
      v.metadata({ examples: ['true'] }),
    ),
  ),
  properties: v.optional(
    v.pipe(
      v.record(v.string(), BeezUPCommonLinkParameterProperty3Schema),
      v.description(
        'If the parameter is an object with flexible properties (additionProperties/dictionary), we will describe the properties of the object.',
      ),
      v.metadata({ examples: [{ shipOrder: { type: 'string' } }] }),
    ),
  ),
  required: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: ['true'] })),
  schema: v.optional(
    v.pipe(
      v.string(),
      v.description('schema of the parameter'),
      v.metadata({ examples: ['orderListRequest'] }),
    ),
  ),
  type: v.optional(BeezUPCommonParameterTypeSchema),
  value: v.optional(
    v.pipe(
      v.object({}),
      v.description('The value of the parameter. It can be an integer a string or an object.'),
    ),
  ),
})

export type BeezUPCommonLinkParameter3 = v.InferOutput<typeof BeezUPCommonLinkParameter3Schema>

export const BeezUPCommonLink3Schema = v.object({
  allOptionalParamsProvided: v.optional(
    v.pipe(v.boolean(), v.description('indicates whether all optionals params have been provided')),
  ),
  allRequiredParamsProvided: v.optional(
    v.pipe(v.boolean(), v.description('indicates whether all required params have been provided')),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('The description of the link'),
      v.metadata({ examples: ['This is a description link'] }),
    ),
  ),
  docUrl: v.optional(BeezUPCommonDocUrlSchema),
  href: BeezUPCommonHrefSchema,
  info: v.optional(BeezUPCommonInfoSummariesSchema),
  label: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The label corresponding to the link. This label is automatically translated based on the Accept-Language http header.',
      ),
      v.metadata({ examples: ['The translated label'] }),
    ),
  ),
  method: v.optional(BeezUPCommonHttpMethodSchema),
  operationId: v.optional(BeezUPCommonOperationIdSchema),
  parameters: v.optional(v.record(v.string(), BeezUPCommonLinkParameter3Schema)),
  urlTemplated: v.optional(
    v.pipe(v.boolean(), v.description('indicates whether the href is templated or not')),
  ),
})

export type BeezUPCommonLink3 = v.InferOutput<typeof BeezUPCommonLink3Schema>

export const BeezUPCommonListOfValueItemSchema = v.pipe(
  v.object({
    codeIdentifier: v.pipe(v.string(), v.metadata({ examples: ['FRA'] })),
    intIdentifier: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: ['1'] }),
    ),
    position: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: ['1'] }),
      ),
    ),
    translationText: v.optional(v.pipe(v.string(), v.metadata({ examples: ['France'] }))),
  }),
  v.description('This object is used by LOV apis'),
)

export type BeezUPCommonListOfValueItem = v.InferOutput<typeof BeezUPCommonListOfValueItemSchema>

export const BeezUPCommonMarketplaceAccountIdSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  v.description(
    'The marketplace account identifier in BeezUP. This account identifier is based on your api settings.',
  ),
  v.metadata({ examples: ['1234'] }),
)

export type BeezUPCommonMarketplaceAccountId = v.InferOutput<
  typeof BeezUPCommonMarketplaceAccountIdSchema
>

export const BeezUPCommonMarketplaceBusinessCodeSchema = v.pipe(
  v.string(),
  v.description(
    'In an marketplace technical code like CDiscount you can have several marketplaces like GO SPORT, etc. We identify them by a business code.',
  ),
  v.metadata({ examples: ['GOSPORT'] }),
)

export type BeezUPCommonMarketplaceBusinessCode = v.InferOutput<
  typeof BeezUPCommonMarketplaceBusinessCodeSchema
>

export const BeezUPCommonMarketplaceTechnicalCodeSchema = v.pipe(
  v.string(),
  v.description('The technical code of the marketplace.'),
  v.metadata({ examples: ['Amazon'] }),
)

export type BeezUPCommonMarketplaceTechnicalCode = v.InferOutput<
  typeof BeezUPCommonMarketplaceTechnicalCodeSchema
>

export const BeezUPCommonPageNumberSchema = v.pipe(
  v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647), v.minValue(1)),
    1,
  ),
  v.description('Indicates the page number'),
  v.metadata({ examples: ['1'] }),
)

export type BeezUPCommonPageNumber = v.InferOutput<typeof BeezUPCommonPageNumberSchema>

export const BeezUPCommonPageSizeSchema = v.pipe(
  v.optional(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(25),
      v.maxValue(100),
    ),
    100,
  ),
  v.description('Indicate the item count per page'),
  v.metadata({ examples: ['100'] }),
)

export type BeezUPCommonPageSize = v.InferOutput<typeof BeezUPCommonPageSizeSchema>

export const BeezUPCommonPaginationResultLinksSchema = v.pipe(
  v.object({
    first: BeezUPCommonLink3Schema,
    last: BeezUPCommonLink3Schema,
    next: v.optional(BeezUPCommonLink3Schema),
    previous: v.optional(BeezUPCommonLink3Schema),
  }),
  v.description("The navigation links 'first', 'last', 'next', 'previous'"),
)

export type BeezUPCommonPaginationResultLinks = v.InferOutput<
  typeof BeezUPCommonPaginationResultLinksSchema
>

export const BeezUPCommonPaginationResultSchema = v.pipe(
  v.object({
    entryCount: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('The entry count currently returned'),
      v.metadata({ examples: ['25'] }),
    ),
    links: BeezUPCommonPaginationResultLinksSchema,
    pageCount: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('The page count'),
      v.metadata({ examples: ['38'] }),
    ),
    totalEntryCount: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('The total entry count'),
      v.metadata({ examples: ['943'] }),
    ),
  }),
  v.metadata({
    examples: [
      {
        entryCount: '25',
        links: {
          first: {
            href: '/v2/user/marketplaces/orders/list/full',
            method: 'POST',
            parameters: [
              {
                in: 'body',
                name: 'request',
                schema: 'orderListRequest',
                type: 'object',
                value: {
                  beginPeriodUtcDate: '2014-08-25T07:32:31.584Z',
                  endPeriodUtcDate: '2014-09-24T07:32:31.584Z',
                  pageNumber: '1',
                  pageSize: '25',
                },
              },
            ],
          },
          last: {
            href: '/v2/user/marketplaces/orders/list/full',
            method: 'POST',
            parameters: [
              {
                in: 'body',
                name: 'request',
                schema: 'orderListRequest',
                type: 'object',
                value: {
                  beginPeriodUtcDate: '2014-08-25T07:32:31.584Z',
                  endPeriodUtcDate: '2014-09-24T07:32:31.584Z',
                  pageNumber: '38',
                  pageSize: '25',
                },
              },
            ],
          },
          next: {
            href: '/v2/user/marketplaces/orders/list/full',
            method: 'POST',
            parameters: [
              {
                in: 'body',
                name: 'request',
                schema: 'orderListRequest',
                type: 'object',
                value: {
                  beginPeriodUtcDate: '2014-08-25T07:32:31.584Z',
                  endPeriodUtcDate: '2014-09-24T07:32:31.584Z',
                  pageNumber: '2',
                  pageSize: '25',
                },
              },
            ],
          },
        },
        pageCount: '38',
        totalEntryCount: '943',
      },
    ],
  }),
)

export type BeezUPCommonPaginationResult = v.InferOutput<typeof BeezUPCommonPaginationResultSchema>

export const BeezUPCommonProductBasicInfoSchema = v.pipe(
  v.object({
    productExists: v.pipe(
      v.boolean(),
      v.description('Indicates if the product still exists in your catalog'),
      v.metadata({ examples: ['true'] }),
    ),
    productId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      v.description('The product identifier'),
      v.metadata({ examples: ['00000000-0000-0000-0000-000000000000'] }),
    ),
    productImageUrl: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The product image Url'),
        v.metadata({
          examples: [
            'http://i2.cdscdn.com/pdt2/3/9/0/1/550x550/hai6901018043390/rw/haier-b20fwrss-refrigerateur-americain.jpg',
          ],
        }),
      ),
    ),
    productSku: v.pipe(
      v.string(),
      v.description('The product SKU'),
      v.metadata({ examples: ['SKU1234'] }),
    ),
    productTitle: v.pipe(
      v.string(),
      v.description('The product tile'),
      v.metadata({ examples: ['My supert product'] }),
    ),
  }),
  v.description('The basic information related to a product'),
)

export type BeezUPCommonProductBasicInfo = v.InferOutput<typeof BeezUPCommonProductBasicInfoSchema>

export const BeezUPCommonProductIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
  ),
  v.description('The product identifier'),
  v.metadata({ examples: ['578419df-1bbf-41a6-96fa-862e42182b67'] }),
)

export type BeezUPCommonProductId = v.InferOutput<typeof BeezUPCommonProductIdSchema>

export const BeezUPCommonStoreIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
  ),
  v.description('The store identifier'),
  v.metadata({ examples: ['64f43358-63a1-47f7-97ec-0301fc39956b'] }),
)

export type BeezUPCommonStoreId = v.InferOutput<typeof BeezUPCommonStoreIdSchema>

export const BeezUPCommonUserIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
  ),
  v.description('The user identifier'),
  v.metadata({ examples: ['8a7fbdec-9e71-472e-9974-27d5c1d57cf8'] }),
)

export type BeezUPCommonUserId = v.InferOutput<typeof BeezUPCommonUserIdSchema>

export const HttpMethodSchema = v.pipe(
  v.optional(v.picklist(['GET', 'POST', 'PATCH', 'DELETE', 'PUT', 'HEAD']), 'GET'),
  v.description('Indicate the http method to use on this link'),
  v.metadata({ examples: ['GET'] }),
)

export type HttpMethod = v.InferOutput<typeof HttpMethodSchema>

export const LOVLink3Schema = v.pipe(
  v.object({
    href: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('Indicate the uri to the list of value'),
      v.metadata({ examples: ['/merchant/lov/v1/Go2CultureName'] }),
    ),
    method: v.optional(HttpMethodSchema),
  }),
  v.description('Describe the way you have to follow to get access to the LOV'),
)

export type LOVLink3 = v.InferOutput<typeof LOVLink3Schema>

export const AccountIdSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  v.description(
    'The marketplace account identifier in BeezUP. This account identifier is based on your api settings.',
  ),
  v.metadata({ examples: ['1234'] }),
)

export type AccountId = v.InferOutput<typeof AccountIdSchema>

export const AccountingEmailsSchema = v.pipe(
  v.array(BeezUPCommonEmailSchema),
  v.description('Your company accounting emails'),
  v.metadata({ examples: [['myaccountemail@mysupercompany.com']] }),
)

export type AccountingEmails = v.InferOutput<typeof AccountingEmailsSchema>

export const AddressSchema = v.pipe(
  v.string(),
  v.description('Your address'),
  v.metadata({ examples: ['21 jump street'] }),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const CitySchema = v.pipe(
  v.string(),
  v.description('Your address city'),
  v.metadata({ examples: ['New-York'] }),
)

export type City = v.InferOutput<typeof CitySchema>

export const CompanySchema = v.pipe(
  v.string(),
  v.description('Your company name'),
  v.metadata({ examples: ['My super company'] }),
)

export type Company = v.InferOutput<typeof CompanySchema>

export const PostalCodeSchema = v.pipe(
  v.string(),
  v.description('Your address postal code'),
  v.metadata({ examples: ['13014'] }),
)

export type PostalCode = v.InferOutput<typeof PostalCodeSchema>

export const VatNumberSchema = v.pipe(
  v.string(),
  v.description(
    'Your company VATNumber. Used for french company. This number is checked with official web service before being saved.',
  ),
  v.metadata({ examples: ['1234567890'] }),
)

export type VatNumber = v.InferOutput<typeof VatNumberSchema>

export const CompanyInfoSchema = v.object({
  accountingEmails: v.optional(AccountingEmailsSchema),
  address: AddressSchema,
  city: CitySchema,
  company: CompanySchema,
  countryIsoCodeAlpha3: BeezUPCommonCountryIsoCodeAlpha3Schema,
  postalCode: PostalCodeSchema,
  vatNumber: v.optional(VatNumberSchema),
})

export type CompanyInfo = v.InferOutput<typeof CompanyInfoSchema>

export const LinksActivateUserAccountLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({ examples: [{ href: '/v2/user/customer/account/activate', method: 'POST' }] }),
  ),
])

export type LinksActivateUserAccountLink = v.InferOutput<typeof LinksActivateUserAccountLinkSchema>

export const LinksChangeEmailLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({ examples: [{ href: '/v2/user/customer/account/changeEmail', method: 'POST' }] }),
  ),
])

export type LinksChangeEmailLink = v.InferOutput<typeof LinksChangeEmailLinkSchema>

export const LinksChangePasswordLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [{ href: '/v2/user/customer/account/changePassword', method: 'POST' }],
    }),
  ),
])

export type LinksChangePasswordLink = v.InferOutput<typeof LinksChangePasswordLinkSchema>

export const LinksGetCreditCardInfoLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({ examples: [{ href: '/v2/user/customer/account/creditCardInfo', method: 'GET' }] }),
  ),
])

export type LinksGetCreditCardInfoLink = v.InferOutput<typeof LinksGetCreditCardInfoLinkSchema>

export const LinksGetProfilePictureInfoLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [{ href: '/v2/user/customer/account/profilePictureInfo', method: 'GET' }],
    }),
  ),
])

export type LinksGetProfilePictureInfoLink = v.InferOutput<
  typeof LinksGetProfilePictureInfoLinkSchema
>

export const LinksSaveCompanyInfoLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({ examples: [{ href: '/v2/user/customer/account/companyInfo', method: 'PUT' }] }),
  ),
])

export type LinksSaveCompanyInfoLink = v.InferOutput<typeof LinksSaveCompanyInfoLinkSchema>

export const LinksSaveCreditCardInfoLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({ examples: [{ href: '/v2/user/customer/account/creditCardInfo', method: 'PUT' }] }),
  ),
])

export type LinksSaveCreditCardInfoLink = v.InferOutput<typeof LinksSaveCreditCardInfoLinkSchema>

export const LinksSavePersonalInfoLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({ examples: [{ href: '/v2/user/customer/account/personalInfo', method: 'PUT' }] }),
  ),
])

export type LinksSavePersonalInfoLink = v.InferOutput<typeof LinksSavePersonalInfoLinkSchema>

export const LinksSaveProfilePictureInfoLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [{ href: '/v2/user/customer/account/profilePictureInfo', method: 'PUT' }],
    }),
  ),
])

export type LinksSaveProfilePictureInfoLink = v.InferOutput<
  typeof LinksSaveProfilePictureInfoLinkSchema
>

export const LinksGetUserAccountInfoLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(v.any(), v.metadata({ examples: [{ href: '/v2/user/customer/account', method: 'GET' }] })),
])

export type LinksGetUserAccountInfoLink = v.InferOutput<typeof LinksGetUserAccountInfoLinkSchema>

export const AccountInfoLinksSchema = v.pipe(
  v.object({
    activateUserAccount: v.optional(LinksActivateUserAccountLinkSchema),
    changeEmail: LinksChangeEmailLinkSchema,
    changePassword: LinksChangePasswordLinkSchema,
    getCreditCardInfo: LinksGetCreditCardInfoLinkSchema,
    getProfilePictureInfo: LinksGetProfilePictureInfoLinkSchema,
    saveCompanyInfo: LinksSaveCompanyInfoLinkSchema,
    saveCreditCardInfo: LinksSaveCreditCardInfoLinkSchema,
    savePersonalInfo: LinksSavePersonalInfoLinkSchema,
    saveProfilePictureInfo: LinksSaveProfilePictureInfoLinkSchema,
    self: LinksGetUserAccountInfoLinkSchema,
  }),
  v.description('The different actions you can make on this account'),
)

export type AccountInfoLinks = v.InferOutput<typeof AccountInfoLinksSchema>

export const BeezUPTimeZoneIdSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  v.description('The time zone identifier based on the list of values /v2/user/lov/BeezUPTimeZone'),
  v.metadata({ examples: ['79'] }),
)

export type BeezUPTimeZoneId = v.InferOutput<typeof BeezUPTimeZoneIdSchema>

export const FirstNameSchema = v.pipe(
  v.string(),
  v.description('Your first name'),
  v.metadata({ examples: ['Paul'] }),
)

export type FirstName = v.InferOutput<typeof FirstNameSchema>

export const LastNameSchema = v.pipe(
  v.string(),
  v.description('Your last name'),
  v.metadata({ examples: ['Simon'] }),
)

export type LastName = v.InferOutput<typeof LastNameSchema>

export const PhoneNumberSchema = v.pipe(
  v.string(),
  v.description('Your phone number'),
  v.metadata({ examples: ['5551234'] }),
)

export type PhoneNumber = v.InferOutput<typeof PhoneNumberSchema>

export const WhatIDoSchema = v.pipe(
  v.string(),
  v.description('Your role in your company'),
  v.metadata({ examples: ["I'm the Manager on this company"] }),
)

export type WhatIDo = v.InferOutput<typeof WhatIDoSchema>

export const PersonalInfoSchema = v.object({
  beezUPTimeZoneId: BeezUPTimeZoneIdSchema,
  firstName: FirstNameSchema,
  lastName: LastNameSchema,
  phoneNumber: PhoneNumberSchema,
  whatIDo: v.optional(WhatIDoSchema),
})

export type PersonalInfo = v.InferOutput<typeof PersonalInfoSchema>

export const ProfilePictureUrlSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/)),
  v.description('Indicate the url of your picture profil'),
  v.metadata({
    examples: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Marlon_Brando_%28cropped%29.jpg/220px-Marlon_Brando_%28cropped%29.jpg',
    ],
  }),
)

export type ProfilePictureUrl = v.InferOutput<typeof ProfilePictureUrlSchema>

export const AccountStatusSchema = v.pipe(
  v.picklist(['Active', 'SystemBlocked', 'UserBlocked', 'NotActivated']),
  v.description(
    'The account status\n* Active:  When the account is active\n* SystemBlocked:  When all stores on the account are blocked by the system\n* UserBlocked: When all stores on the account are blocked on GO not on the system\n* NotActivated: When the email is not verified\n',
  ),
  v.metadata({ examples: ['Active'] }),
)

export type AccountStatus = v.InferOutput<typeof AccountStatusSchema>

export const AccountInfoSchema = v.object({
  commercialOwnerEmail: v.optional(BeezUPCommonEmailSchema),
  companyInfo: v.optional(CompanyInfoSchema),
  email: BeezUPCommonEmailSchema,
  info: v.optional(BeezUPCommonInfoSummariesSchema),
  links: AccountInfoLinksSchema,
  personalInfo: v.optional(PersonalInfoSchema),
  profilePictureUrl: v.optional(ProfilePictureUrlSchema),
  status: AccountStatusSchema,
  userId: BeezUPCommonUserIdSchema,
})

export type AccountInfo = v.InferOutput<typeof AccountInfoSchema>

export const LinksGetPublicationsLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [{ href: '/v2/user/marketplaces/channelcatalogs/publications/Amazon/123/history' }],
    }),
  ),
])

export type LinksGetPublicationsLink = v.InferOutput<typeof LinksGetPublicationsLinkSchema>

export const AccountPublicationsLinksSchema = v.object({ self: LinksGetPublicationsLinkSchema })

export type AccountPublicationsLinks = v.InferOutput<typeof AccountPublicationsLinksSchema>

export const FeedTypeSchema = v.pipe(
  v.picklist([
    'Products',
    'Inventory',
    'Pricing',
    'Images',
    'Relationships',
    'Unpublish',
    'Offers',
  ]),
  v.description('The Feed Type'),
  v.metadata({ examples: ['Offers'] }),
)

export type FeedType = v.InferOutput<typeof FeedTypeSchema>

export const PublicationFeedReportingSchema = v.pipe(
  v.object({
    completed: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Indicates if the publication is completed or not'),
        v.metadata({ examples: ['true'] }),
      ),
    ),
    endUtcDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The feed publication end time (UTC timezone)'),
        v.metadata({ examples: ['2016-02-13T12:02:00Z'] }),
      ),
    ),
    errorMessage: v.optional(
      v.pipe(v.string(), v.description('The error message'), v.metadata({ examples: [''] })),
    ),
    exportedProducts: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The product count downloaded from BeezUP Export'),
        v.metadata({ examples: ['10142'] }),
      ),
    ),
    failedItems: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The item count (products or offers) the marketplace flagged as failed'),
        v.metadata({ examples: ['1'] }),
      ),
    ),
    feedType: FeedTypeSchema,
    htmlReportGenerationErrorMessage: v.optional(
      v.pipe(
        v.string(),
        v.description('The error message if the Html Report generation failed'),
        v.metadata({ examples: ['Example error message'] }),
      ),
    ),
    htmlReportUrl: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The Url for the Html Report generated'),
        v.metadata({ examples: ['http://www.myreporthtml.com'] }),
      ),
    ),
    processingStatus: v.pipe(
      v.string(),
      v.description('The processing status'),
      v.metadata({ examples: ['Done'] }),
    ),
    publishedItems: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The item count (products or offers) the marketplace flagged as successful'),
        v.metadata({ examples: ['10041'] }),
      ),
    ),
    publishedItemsWithWarning: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The item count (products or offers) the marketplace flagged as successful with warnings',
        ),
        v.metadata({ examples: ['123'] }),
      ),
    ),
    startUtcDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The feed publication start time (UTC timezone)'),
      v.metadata({ examples: ['2016-02-13T12:01:11Z'] }),
    ),
    transmittedItems: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The item count (products or offers) sent to the marketplace'),
        v.metadata({ examples: ['10042'] }),
      ),
    ),
  }),
  v.description('Publication feed reporting'),
)

export type PublicationFeedReporting = v.InferOutput<typeof PublicationFeedReportingSchema>

export const PublicationTypeSchema = v.pipe(
  v.picklist(['PublishProducts', 'PublishOffers', 'Unpublish']),
  v.description('The Publication Type'),
  v.metadata({ examples: ['PublishOffers'] }),
)

export type PublicationType = v.InferOutput<typeof PublicationTypeSchema>

export const PublicationReportingSchema = v.pipe(
  v.object({
    feeds: v.pipe(
      v.array(PublicationFeedReportingSchema),
      v.description('The feeds that were published'),
      v.metadata({
        examples: [
          [
            {
              endUtcDate: '2016-02-13T12:02:00Z',
              errorMessage: '',
              exportedProducts: '10142',
              failedItems: '1',
              feedType: 'Offers',
              htmlReportGenerationErrorMessage: '',
              htmlReportUrl: 'http://www.myreporthtml.com',
              processingStatus: 'Done',
              publishedItems: '10041',
              publishedItemsWithWarning: '123',
              startUtcDate: '2016-02-13T12:01:11Z',
              transmittedItems: '10042',
            },
          ],
        ],
      }),
    ),
    publicationType: PublicationTypeSchema,
  }),
  v.description('Model for a publication reporting, can have multiple feeds'),
)

export type PublicationReporting = v.InferOutput<typeof PublicationReportingSchema>

export const AccountPublicationsSchema = v.pipe(
  v.object({
    links: AccountPublicationsLinksSchema,
    publications: v.pipe(
      v.array(PublicationReportingSchema),
      v.description('The recent publications for the requested account'),
      v.metadata({
        examples: [
          [
            {
              feeds: [
                {
                  endUtcDate: '2016-02-13T12:02:00Z',
                  errorMessage: '',
                  exportedProducts: '10142',
                  failedItems: '1',
                  feedType: 'Offers',
                  htmlReportGenerationErrorMessage: '',
                  htmlReportUrl: 'http://www.myreporthtml.com',
                  processingStatus: 'Done',
                  publishedItems: '10041',
                  publishedItemsWithWarning: '123',
                  startUtcDate: '2016-02-13T12:01:11Z',
                  transmittedItems: '10042',
                },
                {
                  endUtcDate: '2016-02-13T12:02:00Z',
                  errorMessage: '',
                  exportedProducts: '10142',
                  failedItems: '1',
                  feedType: 'Inventory',
                  htmlReportGenerationErrorMessage: '',
                  htmlReportUrl: 'http://www.myreporthtml.com',
                  processingStatus: 'Done',
                  publishedItems: '10041',
                  publishedItemsWithWarning: '123',
                  startUtcDate: '2016-02-13T12:01:11Z',
                  transmittedItems: '10042',
                },
                {
                  errorMessage: '',
                  exportedProducts: '10142',
                  failedItems: '1',
                  feedType: 'Pricing',
                  htmlReportGenerationErrorMessage: '',
                  htmlReportUrl: 'http://www.myreporthtml.com',
                  processingStatus: 'InProgress',
                  publishedItems: '10041',
                  publishedItemsWithWarning: '123',
                  startUtcDate: '2016-02-13T12:01:11Z',
                  transmittedItems: '10042',
                },
              ],
              publicationType: 'PublishOffers',
            },
            {
              feeds: [
                {
                  endUtcDate: '2016-02-13T12:02:00Z',
                  errorMessage: '',
                  exportedProducts: '10142',
                  failedItems: '1',
                  feedType: 'Product',
                  htmlReportGenerationErrorMessage: '',
                  htmlReportUrl: 'http://www.myreporthtml.com',
                  processingStatus: 'Done',
                  publishedItems: '10041',
                  publishedItemsWithWarning: '123',
                  startUtcDate: '2016-02-13T12:01:11Z',
                  transmittedItems: '10042',
                },
                {
                  endUtcDate: '2016-02-13T12:02:00Z',
                  errorMessage: '',
                  exportedProducts: '10142',
                  failedItems: '1',
                  feedType: 'Inventory',
                  htmlReportGenerationErrorMessage: '',
                  htmlReportUrl: 'http://www.myreporthtml.com',
                  processingStatus: 'Done',
                  publishedItems: '10041',
                  publishedItemsWithWarning: '123',
                  startUtcDate: '2016-02-13T12:01:11Z',
                  transmittedItems: '10042',
                },
                {
                  errorMessage: '',
                  exportedProducts: '10142',
                  failedItems: '1',
                  feedType: 'Pricing',
                  htmlReportGenerationErrorMessage: '',
                  htmlReportUrl: 'http://www.myreporthtml.com',
                  processingStatus: 'InProgress',
                  publishedItems: '10041',
                  publishedItemsWithWarning: '123',
                  startUtcDate: '2016-02-13T12:01:11Z',
                  transmittedItems: '10042',
                },
              ],
              publicationType: 'PublishProducts',
            },
          ],
        ],
      }),
    ),
  }),
  v.description('The publication history for an account'),
)

export type AccountPublications = v.InferOutput<typeof AccountPublicationsSchema>

export const AccountSynchronizationSchema = v.object({
  accountId: AccountIdSchema,
  completedHarvestSynchroUtcDate: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  marketplaceBusinessCode: BeezUPCommonMarketplaceBusinessCodeSchema,
  marketplaceTechnicalCode: BeezUPCommonMarketplaceTechnicalCodeSchema,
})

export type AccountSynchronization = v.InferOutput<typeof AccountSynchronizationSchema>

export const AccountSynchronizationListSchema = v.partial(
  v.object({ accountSynchronizations: v.array(AccountSynchronizationSchema) }),
)

export type AccountSynchronizationList = v.InferOutput<typeof AccountSynchronizationListSchema>

export const ActivateSubscriptionRequestSchema = v.partial(
  v.object({
    recoverBeginPeriodOrderLastModificationUtcDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'If set, the date must be in the past the subscription will recover existing orders using the begin period order last modification date. If not set then you will receive new/updated orders in real-time.',
      ),
    ),
    recoverEndPeriodOrderLastModificationUtcDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'If end period set, first the date must be in the past, the subscription will recover existing orders using the begin and the end period order last modification date. \nIf end period is not set and the begin period is set, then you will recover existing orders from the past using the begin period last modification date and after than you will continue to receive new/updated orders in real-time.\nIf begin/end period are not set then you will receive new/updated orders in real-time.\nREMARK: The begin period is required if the end period is fulfilled.\nREMARK: If the end period is order last modification date is indicated then once we have push all orders to your target url the subscription will be desactivated.',
      ),
    ),
  }),
)

export type ActivateSubscriptionRequest = v.InferOutput<typeof ActivateSubscriptionRequestSchema>

export const AddChannelCatalogRequestSchema = v.object({
  channelId: BeezUPCommonChannelIdSchema,
  storeId: BeezUPCommonStoreIdSchema,
})

export type AddChannelCatalogRequest = v.InferOutput<typeof AddChannelCatalogRequestSchema>

export const AnalyticsProductColumnFilterOperatorNameSchema = v.pipe(
  v.string(),
  v.description('Indicate the operator you want to apply on the columnId'),
)

export type AnalyticsProductColumnFilterOperatorName = v.InferOutput<
  typeof AnalyticsProductColumnFilterOperatorNameSchema
>

export const AnalyticsProductColumnFilterSchema = v.pipe(
  v.object({
    operatorName: AnalyticsProductColumnFilterOperatorNameSchema,
    values: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Must be null if the operator is "IsNull" or "IsNotNull".\nCan contains multiple value in case of "InList" operator. Otherwise a single value is expected.\n',
        ),
        v.metadata({ examples: [['My value']] }),
      ),
    ),
  }),
  v.metadata({
    examples: [
      {
        '672644c7-5bd0-4e25-88c1-1f732bda5e4c': {
          operatorName: 'NumericalGreaterThan',
          values: ['100'],
        },
      },
    ],
  }),
)

export type AnalyticsProductColumnFilter = v.InferOutput<typeof AnalyticsProductColumnFilterSchema>

export const AdditionalAnalyticsProductColumnFiltersSchema = v.pipe(
  v.record(v.string(), AnalyticsProductColumnFilterSchema),
  v.description(
    "Describes a filter on a product's column.\nThe key is the column identifier of your catalog or a custom column.\n",
  ),
)

export type AdditionalAnalyticsProductColumnFilters = v.InferOutput<
  typeof AdditionalAnalyticsProductColumnFiltersSchema
>

export const AlertEnabledSchema = v.pipe(
  v.boolean(),
  v.description('Is the alert enable ?'),
  v.metadata({ examples: ['true'] }),
)

export type AlertEnabled = v.InferOutput<typeof AlertEnabledSchema>

export const AlertIdSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  v.description('Alert identifier'),
  v.metadata({ examples: ['8'] }),
)

export type AlertId = v.InferOutput<typeof AlertIdSchema>

export const AlertNameSchema = v.pipe(
  v.string(),
  v.description('The alert name'),
  v.metadata({ examples: ['NoImportSinceXDays'] }),
)

export type AlertName = v.InferOutput<typeof AlertNameSchema>

export const AlertPropertyIdSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  v.description('The property identifier of the alert'),
  v.metadata({ examples: ['2'] }),
)

export type AlertPropertyId = v.InferOutput<typeof AlertPropertyIdSchema>

export const AlertPropertyValueSchema = v.pipe(
  v.string(),
  v.description('The property value'),
  v.metadata({ examples: ['2'] }),
)

export type AlertPropertyValue = v.InferOutput<typeof AlertPropertyValueSchema>

export const LinksAnalyticsIndexLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(v.any(), v.metadata({ examples: [{ href: '/v2/user/analytics', method: 'GET' }] })),
])

export type LinksAnalyticsIndexLink = v.InferOutput<typeof LinksAnalyticsIndexLinkSchema>

export const LinksGetTrackingStatusLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({ examples: [{ href: '/v2/user/analytics/tracking/status', method: 'GET' }] }),
  ),
])

export type LinksGetTrackingStatusLink = v.InferOutput<typeof LinksGetTrackingStatusLinkSchema>

export const AnalyticsIndexLinksSchema = v.object({
  self: LinksAnalyticsIndexLinkSchema,
  trackingStatus: v.optional(LinksGetTrackingStatusLinkSchema),
})

export type AnalyticsIndexLinks = v.InferOutput<typeof AnalyticsIndexLinksSchema>

export const AnalyticsIndexLovLinksSchema = v.partial(
  v.object({
    analyticsNumericalProductColumnFilterOperatorNameLov: BeezUPCommonLOVLink3Schema,
    analyticsProductColumnFilterOperatorNameLov: BeezUPCommonLOVLink3Schema,
    analyticsStringProductColumnFilterOperatorNameLov: BeezUPCommonLOVLink3Schema,
    performanceIndicatorFilterOperatorNameLov: BeezUPCommonLOVLink3Schema,
    performanceIndicatorFormulaOperatorNameLov: BeezUPCommonLOVLink3Schema,
    performanceIndicatorFormulaParameterTypeLov: BeezUPCommonLOVLink3Schema,
    performanceIndicatorTypeForReportsByCategoryLov: BeezUPCommonLOVLink3Schema,
    performanceIndicatorTypeForReportsByChannelLov: BeezUPCommonLOVLink3Schema,
    performanceIndicatorTypeForReportsByProductLov: BeezUPCommonLOVLink3Schema,
    performanceIndicatorTypeLov: BeezUPCommonLOVLink3Schema,
    storeOptimisationRuleExecutionStatusLov: BeezUPCommonLOVLink3Schema,
  }),
)

export type AnalyticsIndexLovLinks = v.InferOutput<typeof AnalyticsIndexLovLinksSchema>

export const LinksOptimiseLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/analytics/8f95eb1a-3691-4750-950d-a13c4a8a9bcc/optimisations/enable',
          method: 'POST',
          parameters: {
            request: {
              in: 'body',
              schema: 'optimiseRequest',
              type: 'object',
              value: {
                advancedFilters: {
                  globalmarginPercent: '10',
                  linkClickToOrderMaxDay: '5',
                  linkClickToOrderType: 'OnClickDate',
                  marginType: 'Global',
                  onlyDirectSales: 'true',
                  onlyPaymentValidatedOrders: 'true',
                  performanceIndicatorFormula: {
                    firstParameter: 'Cost',
                    operatorName: 'Multiply',
                    secondParamter: 'ROI',
                    thirdParameter: '100',
                  },
                },
                analyticsProductColumnFilters: {
                  additionalAnalyticsProductColumnFilters: [
                    {
                      columnId: '672644c7-5bd0-4e25-88c1-1f732bda5e4c',
                      operatorName: 'NumericalGreaterThan',
                      values: ['100'],
                    },
                  ],
                  sku: 'M1234',
                  title: 'Refrigérateur',
                },
                beginPeriodUtcDate: '2006-11-20T00:00:00Z',
                categoryFilter: { categoryPath: ['Home', 'Bedroom'] },
                channelId: '2dc136a7-0d3d-4cc9-a825-a28a42c53e28',
                endPeriodUtcDate: '2006-12-20T00:00:00Z',
                pageNumber: '1',
                pageSize: '100',
                performanceIndicatorFilters: [
                  { operatorName: 'Equals', performanceIndicator: 'Cost', value: '10' },
                ],
                productState: 'All',
              },
            },
          },
        },
      ],
    }),
  ),
])

export type LinksOptimiseLink = v.InferOutput<typeof LinksOptimiseLinkSchema>

export const LinksOptimiseAllLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/analytics/8f95eb1a-3691-4750-950d-a13c4a8a9bcc/optimisations/all/enable',
          method: 'POST',
          parameters: {
            request: {
              in: 'body',
              schema: 'optimiseAllRequest',
              type: 'object',
              value: {
                advancedFilters: {
                  globalmarginPercent: '10',
                  linkClickToOrderMaxDay: '5',
                  linkClickToOrderType: 'OnClickDate',
                  marginType: 'Global',
                  onlyDirectSales: 'true',
                  onlyPaymentValidatedOrders: 'true',
                  performanceIndicatorFormula: {
                    firstParameter: 'Cost',
                    operatorName: 'Multiply',
                    secondParamter: 'ROI',
                    thirdParameter: '100',
                  },
                },
                analyticsProductColumnFilters: {
                  additionalAnalyticsProductColumnFilters: [
                    {
                      columnId: '672644c7-5bd0-4e25-88c1-1f732bda5e4c',
                      operatorName: 'NumericalGreaterThan',
                      values: ['100'],
                    },
                  ],
                  sku: 'M1234',
                  title: 'Refrigérateur',
                },
                beginPeriodUtcDate: '2006-11-20T00:00:00Z',
                categoryFilter: { categoryPath: ['Home', 'Bedroom'] },
                channelId: '2dc136a7-0d3d-4cc9-a825-a28a42c53e28',
                endPeriodUtcDate: '2006-12-20T00:00:00Z',
                performanceIndicatorFilters: [
                  { operatorName: 'Equals', performanceIndicator: 'Cost', value: '10' },
                ],
                productState: 'All',
              },
            },
          },
        },
      ],
    }),
  ),
])

export type LinksOptimiseAllLink = v.InferOutput<typeof LinksOptimiseAllLinkSchema>

export const LinksOptimiseByCategoryLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/analytics/8f95eb1a-3691-4750-950d-a13c4a8a9bcc/optimisations/byCategory/4c376178-25b4-4656-a86e-e3bd3a25b139/enable',
          method: 'POST',
          parameters: {
            request: { in: 'body', type: '​array', value: ['a2d38563-50f0-43f1-be2b-b16e7ec4f007'] },
          },
        },
      ],
    }),
  ),
])

export type LinksOptimiseByCategoryLink = v.InferOutput<typeof LinksOptimiseByCategoryLinkSchema>

export const LinksOptimiseByChannelLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/analytics/8f95eb1a-3691-4750-950d-a13c4a8a9bcc/optimisations/byChannel/a2d38563-50f0-43f1-be2b-b16e7ec4f007/enable',
          method: 'POST',
        },
      ],
    }),
  ),
])

export type LinksOptimiseByChannelLink = v.InferOutput<typeof LinksOptimiseByChannelLinkSchema>

export const LinksOptimiseByProductLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/analytics/8f95eb1a-3691-4750-950d-a13c4a8a9bcc/optimisations/byProduct/6d469a54-8426-4855-abc2-9e062e2056b9/enable',
          method: 'POST',
          parameters: {
            request: { in: 'body', type: '​array', value: ['a2d38563-50f0-43f1-be2b-b16e7ec4f007'] },
          },
        },
      ],
    }),
  ),
])

export type LinksOptimiseByProductLink = v.InferOutput<typeof LinksOptimiseByProductLinkSchema>

export const LinksGetStoreReportByCategoryLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/analytics/8f95eb1a-3691-4750-950d-a13c4a8a9bcc/reports/bycategory',
          method: 'POST',
          parameters: {
            request: { in: 'body', schema: 'reportByCategoryRequest', type: 'object' },
          },
        },
      ],
    }),
  ),
])

export type LinksGetStoreReportByCategoryLink = v.InferOutput<
  typeof LinksGetStoreReportByCategoryLinkSchema
>

export const LinksGetStoreReportByChannelLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/analytics/8f95eb1a-3691-4750-950d-a13c4a8a9bcc/reports/bychannel',
          method: 'POST',
          parameters: { request: { in: 'body', schema: 'reportByChannelRequest', type: 'object' } },
        },
      ],
    }),
  ),
])

export type LinksGetStoreReportByChannelLink = v.InferOutput<
  typeof LinksGetStoreReportByChannelLinkSchema
>

export const LinksGetStoreReportByDayLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/analytics/8f95eb1a-3691-4750-950d-a13c4a8a9bcc/reports/byday',
          method: 'POST',
          parameters: { request: { in: 'body', schema: 'reportByDayRequest', type: 'object' } },
        },
      ],
    }),
  ),
])

export type LinksGetStoreReportByDayLink = v.InferOutput<typeof LinksGetStoreReportByDayLinkSchema>

export const LinksGetStoreReportByProductLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/analytics/8f95eb1a-3691-4750-950d-a13c4a8a9bcc/reports/byproduct',
          method: 'POST',
          parameters: { request: { in: 'body', schema: 'reportByProductRequest', type: 'object' } },
        },
      ],
    }),
  ),
])

export type LinksGetStoreReportByProductLink = v.InferOutput<
  typeof LinksGetStoreReportByProductLinkSchema
>

export const LinksGetReportFiltersLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/analytics/8f95eb1a-3691-4750-950d-a13c4a8a9bcc/reports/filters',
          method: 'GET',
        },
      ],
    }),
  ),
])

export type LinksGetReportFiltersLink = v.InferOutput<typeof LinksGetReportFiltersLinkSchema>

export const LinksGetRulesLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        { href: '/v2/user/analytics/10af9486-e28e-47ab-b045-e13e4acd55c3/rules', method: 'GET' },
      ],
    }),
  ),
])

export type LinksGetRulesLink = v.InferOutput<typeof LinksGetRulesLinkSchema>

export const LinksGetStoreTrackedClicksLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/analytics/8f95eb1a-3691-4750-950d-a13c4a8a9bcc/tracking/clicks',
          method: 'GET',
        },
      ],
    }),
  ),
])

export type LinksGetStoreTrackedClicksLink = v.InferOutput<
  typeof LinksGetStoreTrackedClicksLinkSchema
>

export const LinksGetStoreTrackedExternalOrdersLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/analytics/8f95eb1a-3691-4750-950d-a13c4a8a9bcc/tracking/externalorders',
          method: 'GET',
        },
      ],
    }),
  ),
])

export type LinksGetStoreTrackedExternalOrdersLink = v.InferOutput<
  typeof LinksGetStoreTrackedExternalOrdersLinkSchema
>

export const LinksGetStoreTrackedOrdersLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/analytics/8f95eb1a-3691-4750-950d-a13c4a8a9bcc/tracking/orders',
          method: 'GET',
        },
      ],
    }),
  ),
])

export type LinksGetStoreTrackedOrdersLink = v.InferOutput<
  typeof LinksGetStoreTrackedOrdersLinkSchema
>

export const LinksGetStoreTrackingStatusLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/analytics/8f95eb1a-3691-4750-950d-a13c4a8a9bcc/tracking/status',
          method: 'GET',
        },
      ],
    }),
  ),
])

export type LinksGetStoreTrackingStatusLink = v.InferOutput<
  typeof LinksGetStoreTrackingStatusLinkSchema
>

export const AnalyticsStoreIndexLinksSchema = v.object({
  optimise: v.optional(LinksOptimiseLinkSchema),
  optimiseAll: v.optional(LinksOptimiseAllLinkSchema),
  optimiseByCategory: v.optional(LinksOptimiseByCategoryLinkSchema),
  optimiseByChannel: v.optional(LinksOptimiseByChannelLinkSchema),
  optimiseByProduct: v.optional(LinksOptimiseByProductLinkSchema),
  reportByCategory: v.optional(LinksGetStoreReportByCategoryLinkSchema),
  reportByChannel: v.optional(LinksGetStoreReportByChannelLinkSchema),
  reportByDay: v.optional(LinksGetStoreReportByDayLinkSchema),
  reportByProduct: v.optional(LinksGetStoreReportByProductLinkSchema),
  reportFilters: LinksGetReportFiltersLinkSchema,
  rules: v.optional(LinksGetRulesLinkSchema),
  self: LinksAnalyticsIndexLinkSchema,
  trackedClicks: LinksGetStoreTrackedClicksLinkSchema,
  trackedExternalOrders: v.optional(LinksGetStoreTrackedExternalOrdersLinkSchema),
  trackedOrders: LinksGetStoreTrackedOrdersLinkSchema,
  trackingStatus: LinksGetStoreTrackingStatusLinkSchema,
})

export type AnalyticsStoreIndexLinks = v.InferOutput<typeof AnalyticsStoreIndexLinksSchema>

export const AnalyticsStoreIndexSchema = v.object({ links: AnalyticsStoreIndexLinksSchema })

export type AnalyticsStoreIndex = v.InferOutput<typeof AnalyticsStoreIndexSchema>

export const AnalyticsIndexSchema = v.pipe(
  v.object({
    links: AnalyticsIndexLinksSchema,
    lovLinks: v.optional(AnalyticsIndexLovLinksSchema),
    stores: v.array(AnalyticsStoreIndexSchema),
  }),
  v.description('The Analytics API operation index.'),
)

export type AnalyticsIndex = v.InferOutput<typeof AnalyticsIndexSchema>

export const AnalyticsProductColumnFiltersSchema = v.partial(
  v.object({
    additionalAnalyticsProductColumnFilters: AdditionalAnalyticsProductColumnFiltersSchema,
    sku: v.pipe(
      v.string(),
      v.description('The product sku filter'),
      v.metadata({ examples: ['M1234'] }),
    ),
    title: v.pipe(
      v.string(),
      v.description('The product title filter'),
      v.metadata({ examples: ['Refrigérateur'] }),
    ),
  }),
)

export type AnalyticsProductColumnFilters = v.InferOutput<
  typeof AnalyticsProductColumnFiltersSchema
>

export const ApiCredentialSchema = v.pipe(
  v.partial(
    v.object({
      primaryToken: v.pipe(
        v.string(),
        v.description('The primary token to be used in the next call in the user scope API'),
        v.metadata({ examples: ['3b22980d8d1143c6ba7adf4e55b9a153'] }),
      ),
      productName: v.pipe(
        v.string(),
        v.description('The product name related to this credential'),
        v.metadata({ examples: ['UserAPI'] }),
      ),
      secondaryToken: v.pipe(
        v.string(),
        v.description(
          'The secondary token. Could be usefull if you want to share your access with someone else.',
        ),
        v.metadata({ examples: ['162ae17fd52044c38cce3388ea5b0c91'] }),
      ),
    }),
  ),
  v.description('Your api credential'),
)

export type ApiCredential = v.InferOutput<typeof ApiCredentialSchema>

export const ApiCredentialsSchema = v.partial(
  v.object({
    credentials: v.pipe(
      v.array(ApiCredentialSchema),
      v.description('Your API credential list'),
      v.metadata({
        examples: [
          [
            {
              primaryToken: '3b22980d8d1143c6ba7adf4e55b9a153',
              productName: 'UserApi',
              secondaryToken: '162ae17fd52044c38cce3388ea5b0c91',
            },
          ],
        ],
      }),
    ),
  }),
)

export type ApiCredentials = v.InferOutput<typeof ApiCredentialsSchema>

export const CompareOptionsSchema = v.pipe(
  v.optional(
    v.picklist([
      'None',
      'IgnoreCase',
      'IgnoreNonSpace',
      'IgnoreSymbols',
      'OrdinalIgnoreCase',
      'StringSort',
      'Ordinal',
    ]),
    'None',
  ),
  v.description('Indicate how the product sku are compared for the duplication check.'),
  v.metadata({ examples: ['IgnoreCase'] }),
)

export type CompareOptions = v.InferOutput<typeof CompareOptionsSchema>

export const DuplicateProductValueStrategySchema = v.pipe(
  v.optional(
    v.picklist([
      'None',
      'SkipAllDuplicateProducts',
      'KeepFirstDuplicateProductOnly',
      'FailImportationIfAnyDuplicateProduct',
    ]),
    'None',
  ),
  v.description('Indicate the duplicate product sku strategy.'),
  v.metadata({ examples: ['KeepFirstDuplicateProductOnly'] }),
)

export type DuplicateProductValueStrategy = v.InferOutput<
  typeof DuplicateProductValueStrategySchema
>

export const DuplicateProductValueConfigurationSchema = v.pipe(
  v.object({ compareOptions: CompareOptionsSchema, strategy: DuplicateProductValueStrategySchema }),
  v.description('Describe how you want to manage the duplication of the product value'),
)

export type DuplicateProductValueConfiguration = v.InferOutput<
  typeof DuplicateProductValueConfigurationSchema
>

export const CompressionFormatStrategySchema = v.pipe(
  v.picklist(['None', 'Zip', 'TarGz', 'Gzip', 'Bzip2', 'Rar']),
  v.description('Indicate the compression type'),
  v.metadata({ examples: ['None'] }),
)

export type CompressionFormatStrategy = v.InferOutput<typeof CompressionFormatStrategySchema>

export const CredentialSchema = v.pipe(
  v.object({
    password: v.optional(
      v.pipe(v.string(), v.description('The password'), v.metadata({ examples: ['MyPassword'] })),
    ),
    userName: v.pipe(
      v.string(),
      v.description('The user name'),
      v.metadata({ examples: ['MyLogin'] }),
    ),
  }),
  v.description('Provides the credentials'),
)

export type Credential = v.InferOutput<typeof CredentialSchema>

export const DownloadCatalogStrategySchema = v.pipe(
  v.picklist(['SimpleUri', 'FtpLatest', 'Sftp', 'SftpLatest', 'Ftps', 'FtpsLatest', 'Local']),
  v.description('Indicate the download strategy (simple uri, ftps, ftplatest file, etc...)'),
  v.metadata({ examples: ['SimpleUri'] }),
)

export type DownloadCatalogStrategy = v.InferOutput<typeof DownloadCatalogStrategySchema>

export const InputFileFetchConfigurationSchema = v.pipe(
  v.object({
    compressedRelativePath: v.optional(
      v.pipe(
        v.string(),
        v.description('Indicate the relative path in the compressed file'),
        v.metadata({ examples: ['folder/file.xxx'] }),
      ),
    ),
    compressionFormatStrategy: v.optional(CompressionFormatStrategySchema),
    credential: v.optional(CredentialSchema),
    downloadCatalogStrategy: DownloadCatalogStrategySchema,
    downloadTimeout: v.pipe(
      v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        30,
      ),
      v.description('Indicate the download time out in second'),
      v.metadata({ examples: ['360'] }),
    ),
    uri: v.pipe(
      v.string(),
      v.description('Indicate the Uri of the file. (http, https, ftp, ftps, sftp are allowed)'),
      v.metadata({ examples: ['http://www.mywebsite.com/mycatalog.csv'] }),
    ),
  }),
  v.description('Describe the way to download the file'),
)

export type InputFileFetchConfiguration = v.InferOutput<typeof InputFileFetchConfigurationSchema>

export const CsvSeparatorSchema = v.pipe(
  v.optional(v.string(), ';'),
  v.description('Indicate the separator of the values in the CSV file. Generally ";"'),
  v.metadata({ examples: [';'] }),
)

export type CsvSeparator = v.InferOutput<typeof CsvSeparatorSchema>

export const InputFileReadCsvConfigurationSchema = v.pipe(
  v.object({
    csvSeparator: CsvSeparatorSchema,
    csvTextQualifier: v.pipe(
      v.optional(v.string(), '"'),
      v.description('Indicate the text qualifier of the CSV file. Generally the value is "'),
      v.metadata({ examples: ['"'] }),
    ),
    hasHeaderRecord: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Indicate if the csv file contains the column name at the first row'),
      v.metadata({ examples: ['true'] }),
    ),
    ignoreHeaderRecord: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Indicate if the importation should not use the csv column name from the file'),
      v.metadata({ examples: ['true'] }),
    ),
  }),
  v.description('The CSV file description'),
)

export type InputFileReadCsvConfiguration = v.InferOutput<
  typeof InputFileReadCsvConfigurationSchema
>

export const FileFormatStrategySchema = v.pipe(
  v.picklist(['Unknown', 'Csv', 'Xml', 'Json']),
  v.description('CSV or XML'),
  v.metadata({ examples: ['Csv'] }),
)

export type FileFormatStrategy = v.InferOutput<typeof FileFormatStrategySchema>

export const InputFileReadXmlConfigurationSchema = v.pipe(
  v.object({
    flattenXmlChildElements: v.pipe(
      v.boolean(),
      v.description(
        'Indicate if the children xml nodes should be flatten with there parent to take in account the sub node values.',
      ),
      v.metadata({ examples: ['true'] }),
    ),
    useXmlAttributes: v.pipe(
      v.boolean(),
      v.description(
        'Indicate if the importation should take in account the attribute in the xml nodes.',
      ),
      v.metadata({ examples: ['true'] }),
    ),
  }),
  v.description('The XML file description'),
)

export type InputFileReadXmlConfiguration = v.InferOutput<
  typeof InputFileReadXmlConfigurationSchema
>

export const InputFileReadConfigurationSchema = v.pipe(
  v.object({
    csvFileReadProperties: v.optional(InputFileReadCsvConfigurationSchema),
    cultureName: v.pipe(
      v.optional(v.string(), ''),
      v.description(
        'The culture name of the file.  (i.e. fr-FR). If null then Invariant culture will be used.',
      ),
      v.metadata({ examples: ['fr-FR'] }),
    ),
    encodingTypeName: v.pipe(
      v.optional(v.string(), 'UTF-8'),
      v.description('The encoding type. UTF-8 by default.'),
      v.metadata({ examples: ['UTF-8'] }),
    ),
    format: FileFormatStrategySchema,
    xmlFileReadProperties: v.optional(InputFileReadXmlConfigurationSchema),
  }),
  v.description(
    'Describe how to read the file. If FileFormatStrategy is CSV, csvFileReadProperties is required. Otherwise the xmlFileReadProperties is required.\n',
  ),
)

export type InputFileReadConfiguration = v.InferOutput<typeof InputFileReadConfigurationSchema>

export const InputFileConfigurationSchema = v.pipe(
  v.object({
    fetch: InputFileFetchConfigurationSchema,
    fileNumber: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      v.description('The file number starting by 1'),
      v.metadata({ examples: ['1'] }),
    ),
    read: InputFileReadConfigurationSchema,
  }),
  v.description('Describe how to get and read a file'),
)

export type InputFileConfiguration = v.InferOutput<typeof InputFileConfigurationSchema>

export const InputConfigurationSchema = v.pipe(
  v.object({
    files: v.pipe(
      v.pipe(v.array(InputFileConfigurationSchema), v.minLength(1)),
      v.description('The list of files to get and read'),
    ),
    transformFileUrl: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('Can be null. Use to transform multiple files with an XSLT file.'),
        v.metadata({ examples: ['http://beezupblob.com/Mytransformation.xslt'] }),
      ),
    ),
  }),
  v.description('Describe the input configuration'),
)

export type InputConfiguration = v.InferOutput<typeof InputConfigurationSchema>

export const SchedulingTypeSchema = v.pipe(
  v.optional(v.picklist(['Schedule', 'Interval']), 'Interval'),
  v.description(
    'Indicate the scheduling type. Schedule or Interval. We recommand you to use interval for a better reporting.',
  ),
  v.metadata({ examples: ['Schedule'] }),
)

export type SchedulingType = v.InferOutput<typeof SchedulingTypeSchema>

export const AutoImportConfigurationSchema = v.object({
  duplicateProductConfiguration: DuplicateProductValueConfigurationSchema,
  input: InputConfigurationSchema,
  inputConfiguredByUserId: BeezUPCommonUserIdSchema,
  pauseStatusChangedByUserId: v.optional(BeezUPCommonUserIdSchema),
  pauseStatusChangedUtcDate: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Indicate when the pause status has changed in UTC date.'),
      v.metadata({ examples: ['2017-04-01T13:21:42Z'] }),
    ),
  ),
  paused: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Indicate if the auto import is in pause or not.'),
    v.metadata({ examples: ['false'] }),
  ),
  scheduledByUserId: v.optional(BeezUPCommonUserIdSchema),
  schedulingLocalTimeZoneName: v.pipe(
    v.optional(v.string(), 'Romance Standard Time'),
    v.description(
      'Indicate the time zone name of the scheduling. If the scheduling type is "Schedule"',
    ),
    v.metadata({ examples: ['Romance Standard Time'] }),
  ),
  schedulingType: SchedulingTypeSchema,
  schedulingValue: v.pipe(
    v.pipe(v.array(v.string()), v.minLength(1)),
    v.description(
      'Indicate the scheduling value. If the scheduling type is Interval then the value will be a duration otherwise the values will be the time.',
    ),
    v.metadata({ examples: [['21:00:00', '23:00:00', '08:30:00']] }),
  ),
})

export type AutoImportConfiguration = v.InferOutput<typeof AutoImportConfigurationSchema>

export const LinksImportationActivateAutoImportLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/autoImport/activate',
          method: 'POST',
        },
      ],
    }),
  ),
])

export type LinksImportationActivateAutoImportLink = v.InferOutput<
  typeof LinksImportationActivateAutoImportLinkSchema
>

export const LinksAutoPauseAutoImportLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/autoImport/pause',
          method: 'POST',
        },
      ],
    }),
  ),
])

export type LinksAutoPauseAutoImportLink = v.InferOutput<typeof LinksAutoPauseAutoImportLinkSchema>

export const LinksAutoResumeAutoImportLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/autoImport/resume',
          method: 'POST',
        },
      ],
    }),
  ),
])

export type LinksAutoResumeAutoImportLink = v.InferOutput<
  typeof LinksAutoResumeAutoImportLinkSchema
>

export const LinksAutoScheduleAutoImportLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/autoImport/scheduling/schedules',
          method: 'POST',
          parameters: {
            request: {
              in: 'body',
              required: true,
              schema: 'scheduleAutoImportRequest',
              type: 'object',
            },
          },
        },
      ],
    }),
  ),
])

export type LinksAutoScheduleAutoImportLink = v.InferOutput<
  typeof LinksAutoScheduleAutoImportLinkSchema
>

export const LinksAutoConfigureAutoImportIntervalLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/autoImport/scheduling/interval',
          method: 'POST',
          parameters: {
            request: {
              in: 'body',
              required: true,
              schema: 'configureAutoImportIntervalRequest',
              type: 'object',
            },
          },
        },
      ],
    }),
  ),
])

export type LinksAutoConfigureAutoImportIntervalLink = v.InferOutput<
  typeof LinksAutoConfigureAutoImportIntervalLinkSchema
>

export const LinksAutoGetAutoImportConfigurationLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/autoImport',
          method: 'GET',
        },
      ],
    }),
  ),
])

export type LinksAutoGetAutoImportConfigurationLink = v.InferOutput<
  typeof LinksAutoGetAutoImportConfigurationLinkSchema
>

export const LinksAutoStartAutoImportLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/autoImport/start',
          method: 'POST',
        },
      ],
    }),
  ),
])

export type LinksAutoStartAutoImportLink = v.InferOutput<typeof LinksAutoStartAutoImportLinkSchema>

export const AutoImportConfigurationLinksSchema = v.object({
  activate: v.optional(LinksImportationActivateAutoImportLinkSchema),
  pause: v.optional(LinksAutoPauseAutoImportLinkSchema),
  resume: v.optional(LinksAutoResumeAutoImportLinkSchema),
  schedule: v.optional(LinksAutoScheduleAutoImportLinkSchema),
  scheduleInterval: v.optional(LinksAutoConfigureAutoImportIntervalLinkSchema),
  self: LinksAutoGetAutoImportConfigurationLinkSchema,
  start: v.optional(LinksAutoStartAutoImportLinkSchema),
})

export type AutoImportConfigurationLinks = v.InferOutput<typeof AutoImportConfigurationLinksSchema>

export const AutomaticTransitionSchema = v.object({
  accountId: AccountIdSchema,
  enabled: v.pipe(v.boolean(), v.metadata({ examples: ['false'] })),
  marketplaceTechnicalCode: BeezUPCommonMarketplaceTechnicalCodeSchema,
  orderStatusTransitionId: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.metadata({ examples: ['1234'] }),
  ),
})

export type AutomaticTransition = v.InferOutput<typeof AutomaticTransitionSchema>

export const BeezUPOrderStatusSchema = v.pipe(
  v.string(),
  v.description('BeezUP order status. Unified for all marketplaces.'),
  v.metadata({ examples: ['Shipped'] }),
)

export type BeezUPOrderStatus = v.InferOutput<typeof BeezUPOrderStatusSchema>

export const BusinessOperationTypeSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['ShipOrder'] }),
)

export type BusinessOperationType = v.InferOutput<typeof BusinessOperationTypeSchema>

export const LinksConfigureAutomaticTransitionsLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/marketplaces/orders/autoTransitions',
          method: 'POST',
          parameters: {
            request: { in: 'body', request: 'true', schema: 'configureAutomaticTransitionRequest' },
          },
        },
      ],
    }),
  ),
])

export type LinksConfigureAutomaticTransitionsLink = v.InferOutput<
  typeof LinksConfigureAutomaticTransitionsLinkSchema
>

export const AutomaticTransitionInfoLinksSchema = v.object({
  configure: LinksConfigureAutomaticTransitionsLinkSchema,
})

export type AutomaticTransitionInfoLinks = v.InferOutput<typeof AutomaticTransitionInfoLinksSchema>

export const AutomaticTransitionInfoSchema = v.intersect([
  AutomaticTransitionSchema,
  v.pipe(
    v.looseObject({
      beezUPOrderStatus: BeezUPOrderStatusSchema,
      businessOperationType: BusinessOperationTypeSchema,
      links: v.optional(AutomaticTransitionInfoLinksSchema),
      marketplaceBusinessCode: BeezUPCommonMarketplaceBusinessCodeSchema,
    }),
    v.check((input) =>
      ['marketplaceTechnicalCode', 'accountId', 'orderStatusTransitionId', 'enabled'].every(
        (key) => key in input,
      ),
    ),
  ),
])

export type AutomaticTransitionInfo = v.InferOutput<typeof AutomaticTransitionInfoSchema>

export const LinksGetAutomaticTransitionsLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [{ href: '/v2/user/marketplaces/orders/autoTransitions', method: 'GET' }],
    }),
  ),
])

export type LinksGetAutomaticTransitionsLink = v.InferOutput<
  typeof LinksGetAutomaticTransitionsLinkSchema
>

export const AutomaticTransitionInfoListLinksSchema = v.object({
  configure: LinksConfigureAutomaticTransitionsLinkSchema,
  self: LinksGetAutomaticTransitionsLinkSchema,
})

export type AutomaticTransitionInfoListLinks = v.InferOutput<
  typeof AutomaticTransitionInfoListLinksSchema
>

export const AutomaticTransitionInfoListSchema = v.object({
  automaticTransitionInfos: v.optional(v.array(AutomaticTransitionInfoSchema)),
  links: AutomaticTransitionInfoListLinksSchema,
})

export type AutomaticTransitionInfoList = v.InferOutput<typeof AutomaticTransitionInfoListSchema>

export const BeezUPOrderIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  v.description('The BeezUP Order identifier'),
  v.metadata({ examples: ['00000000000000000000000000000000000000000000000'] }),
)

export type BeezUPOrderId = v.InferOutput<typeof BeezUPOrderIdSchema>

export const OrderIdentifierSchema = v.object({
  accountId: AccountIdSchema,
  beezUPOrderId: BeezUPOrderIdSchema,
  marketplaceTechnicalCode: BeezUPCommonMarketplaceTechnicalCodeSchema,
})

export type OrderIdentifier = v.InferOutput<typeof OrderIdentifierSchema>

export const OrderOperationResponseSchema = v.pipe(
  v.object({
    errors: v.optional(
      v.pipe(v.array(BeezUPCommonUserErrorMessageSchema), v.description('The error list')),
    ),
    order: OrderIdentifierSchema,
    status: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Indicates the http status corresponding to the individual operation'),
      v.metadata({ examples: ['204'] }),
    ),
    success: v.pipe(
      v.boolean(),
      v.description('Indicates if the operation succeed or not'),
      v.metadata({ examples: ['true'] }),
    ),
  }),
  v.description('The response given by the batch operation for an order'),
)

export type OrderOperationResponse = v.InferOutput<typeof OrderOperationResponseSchema>

export const BatchOrderOperationResponseSchema = v.pipe(
  v.object({ operations: v.array(OrderOperationResponseSchema) }),
  v.description('The response given by the batch operation'),
)

export type BatchOrderOperationResponse = v.InferOutput<typeof BatchOrderOperationResponseSchema>

export const CanBeTruncatedSchema = v.pipe(
  v.optional(v.boolean(), false),
  v.description(
    'If the size of the value is greater than the limit we can truncate the value instead of failing...',
  ),
  v.metadata({ examples: ['false'] }),
)

export type CanBeTruncated = v.InferOutput<typeof CanBeTruncatedSchema>

export const DisplayGroupNameSchema = v.pipe(
  v.string(),
  v.description('Indicate the display group name where the column must be putted'),
  v.metadata({ examples: ['Category'] }),
)

export type DisplayGroupName = v.InferOutput<typeof DisplayGroupNameSchema>

export const BeezUPColumnConfigurationSchema = v.pipe(
  v.object({
    beezUPColumnName: BeezUPCommonBeezUPColumnNameSchema,
    canBeTruncated: v.optional(CanBeTruncatedSchema),
    columnDataType: v.optional(BeezUPCommonColumnDataTypeSchema),
    columnImportance: BeezUPCommonColumnImportanceSchema,
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('Describe the BeezUP column'),
        v.metadata({ examples: ['Use for big text, like description'] }),
      ),
    ),
    displayGroupName: DisplayGroupNameSchema,
    unique: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        '/!\\ ONLY AVAILABLE ON CATALOG COLUMN NOT ON CUSTOM COLUMNS!!\r\nIf true, an error happen at the second occurence of the same value for this column\r\nThis information will be used during the importation process and later for mapping proposal',
      ),
      v.metadata({ examples: ['false'] }),
    ),
  }),
  v.description('Describe a BeezUP column'),
)

export type BeezUPColumnConfiguration = v.InferOutput<typeof BeezUPColumnConfigurationSchema>

export const BeezUPMarketplaceAccountIdSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  v.description(
    'The marketplace account identifier in BeezUP. This account identifier is based on your api settings.',
  ),
  v.metadata({ examples: ['1234'] }),
)

export type BeezUPMarketplaceAccountId = v.InferOutput<typeof BeezUPMarketplaceAccountIdSchema>

export const BeezUPMarketplaceBusinessCodeSchema = v.pipe(
  v.string(),
  v.description(
    'In an marketplace technical code like CDiscount you can have several marketplaces like GO SPORT, etc. We identify them by a business code.',
  ),
  v.metadata({ examples: ['GOSPORT'] }),
)

export type BeezUPMarketplaceBusinessCode = v.InferOutput<
  typeof BeezUPMarketplaceBusinessCodeSchema
>

export const BeezUPMarketplaceTechnicalCodeSchema = v.pipe(
  v.string(),
  v.description('The technical code of the marketplace.'),
  v.metadata({ examples: ['Amazon'] }),
)

export type BeezUPMarketplaceTechnicalCode = v.InferOutput<
  typeof BeezUPMarketplaceTechnicalCodeSchema
>

export const BeezUPOrderUUIDSchema = v.pipe(v.string(), v.description('beezUPOrderUUID'))

export type BeezUPOrderUUID = v.InferOutput<typeof BeezUPOrderUUIDSchema>

export const BillingPeriodSchema = v.object({
  billingPeriodInMonth: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The billing period in month'),
    v.metadata({ examples: ['12'] }),
  ),
  discountPercentage: v.pipe(
    v.number(),
    v.description('The discount percentage related to this billing period'),
    v.metadata({ examples: ['20.0'] }),
  ),
})

export type BillingPeriod = v.InferOutput<typeof BillingPeriodSchema>

export const BillingPeriodInMonthSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647), v.minValue(1)),
  v.description('Can be null. The billing period in month based on /billingPeriods'),
  v.metadata({ examples: ['12'] }),
)

export type BillingPeriodInMonth = v.InferOutput<typeof BillingPeriodInMonthSchema>

export const LinksGetBillingPeriodsLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({ examples: [{ href: '/v2/user/customer/billingPeriods', method: 'GET' }] }),
  ),
])

export type LinksGetBillingPeriodsLink = v.InferOutput<typeof LinksGetBillingPeriodsLinkSchema>

export const BillingPeriodListLinksSchema = v.partial(
  v.object({ self: LinksGetBillingPeriodsLinkSchema }),
)

export type BillingPeriodListLinks = v.InferOutput<typeof BillingPeriodListLinksSchema>

export const BillingPeriodListSchema = v.object({
  billingPeriods: v.pipe(
    v.array(BillingPeriodSchema),
    v.description('The billing period list'),
    v.metadata({ examples: [[{ billingPeriodInMonth: '12', discountPercentage: '20' }]] }),
  ),
  links: BillingPeriodListLinksSchema,
})

export type BillingPeriodList = v.InferOutput<typeof BillingPeriodListSchema>

export const BonusTypeSchema = v.picklist([
  'OnlinePaymentMethodBonus',
  'PreviousInvoiceProrataBonus',
  'PreviousContractBonus',
])

export type BonusType = v.InferOutput<typeof BonusTypeSchema>

export const BonusInfoSchema = v.object({
  amount: v.pipe(v.number(), v.metadata({ examples: ['12.34'] })),
  bonusType: BonusTypeSchema,
})

export type BonusInfo = v.InferOutput<typeof BonusInfoSchema>

export const CardNumberSchema = v.pipe(
  v.string(),
  v.description('Card number'),
  v.metadata({ examples: ['1234567890091234'] }),
)

export type CardNumber = v.InferOutput<typeof CardNumberSchema>

export const CardVerificationCodeSchema = v.pipe(
  v.string(),
  v.description('Card Verification Code'),
  v.metadata({ examples: ['123'] }),
)

export type CardVerificationCode = v.InferOutput<typeof CardVerificationCodeSchema>

export const CatalogColumnNameSchema = v.pipe(
  v.string(),
  v.description('The catalog column name'),
  v.metadata({ examples: ['SKU'] }),
)

export type CatalogColumnName = v.InferOutput<typeof CatalogColumnNameSchema>

export const ColumnCultureNameSchema = v.pipe(
  v.string(),
  v.description(
    'If non null, culture used to parse the value to the storage type of this column\\r\\n will be used for parsing and for consolidation proces',
  ),
  v.metadata({ examples: ['fr-FR'] }),
)

export type ColumnCultureName = v.InferOutput<typeof ColumnCultureNameSchema>

export const ColumnFormatSchema = v.pipe(
  v.string(),
  v.description(
    'If non null, format used to parse the value to the storage type of this column\\r\\n will be used for parsing and for consolidation proces',
  ),
  v.metadata({ examples: ['MM/dd/yyyy'] }),
)

export type ColumnFormat = v.InferOutput<typeof ColumnFormatSchema>

export const ColumnConfigurationSchema = v.pipe(
  v.object({
    beezUPColumnName: v.optional(BeezUPCommonBeezUPColumnNameSchema),
    canBeTruncated: v.optional(CanBeTruncatedSchema),
    columnCultureName: v.optional(ColumnCultureNameSchema),
    columnDataType: BeezUPCommonColumnDataTypeSchema,
    columnFormat: v.optional(ColumnFormatSchema),
    columnImportance: BeezUPCommonColumnImportanceSchema,
    displayGroupName: v.optional(DisplayGroupNameSchema),
  }),
  v.description(
    'Indicates the configuration applied on the column (catalog or custom) during the importation process.',
  ),
)

export type ColumnConfiguration = v.InferOutput<typeof ColumnConfigurationSchema>

export const ColumnIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
  ),
  v.description('The catalog column identifier'),
  v.metadata({ examples: ['8f6671d6-a9bc-4de0-a0c4-4643b0c3f871'] }),
)

export type ColumnId = v.InferOutput<typeof ColumnIdSchema>

export const LinksCatalogChangeCatalogColumnUserNameLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/catalogColumns/b45c1999-e089-4bb1-a219-80a7a50a6f53/rename',
          method: 'POST',
          parameters: {
            request: {
              in: 'body',
              required: true,
              schema: 'changeUserColumnNameRequest',
              type: 'object',
            },
          },
        },
      ],
    }),
  ),
])

export type LinksCatalogChangeCatalogColumnUserNameLink = v.InferOutput<
  typeof LinksCatalogChangeCatalogColumnUserNameLinkSchema
>

export const CatalogColumnLinksSchema = v.partial(
  v.object({ rename: LinksCatalogChangeCatalogColumnUserNameLinkSchema }),
)

export type CatalogColumnLinks = v.InferOutput<typeof CatalogColumnLinksSchema>

export const UserColumNameSchema = v.pipe(
  v.string(),
  v.description('Column named by the user'),
  v.metadata({ examples: ['My SKU'] }),
)

export type UserColumName = v.InferOutput<typeof UserColumNameSchema>

export const CatalogColumnSchema = v.pipe(
  v.object({
    catalogColumnName: CatalogColumnNameSchema,
    configuration: ColumnConfigurationSchema,
    duplicateProductValueConfiguration: v.optional(DuplicateProductValueConfigurationSchema),
    id: ColumnIdSchema,
    ignored: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'IF true, the product values of this column will be not taken in account during the importation process',
      ),
    ),
    links: CatalogColumnLinksSchema,
    userColumName: UserColumNameSchema,
  }),
  v.description('The catalog column configuration'),
  v.metadata({
    examples: [
      {
        catalogColumnName: 'SKU',
        configuration: {
          beezUPColumnName: 'CategoryFirstLevel',
          canBeTruncated: 'false',
          columnCultureName: 'fr-FR',
          columnDataType: 'String',
          columnFormat: 'MM/dd/yyyy',
          columnImportance: 'Required',
          displayGroupName: 'Category',
        },
        duplicateProductValueConfiguration: {
          compareOptions: 'IgnoreCase',
          strategy: 'KeepFirstDuplicateProductOnly',
        },
        id: '8a76f06a-fefc-4c0d-bcfe-b210f1482977',
        ignored: 'true',
        userColumName: 'My SKU',
      },
    ],
  }),
)

export type CatalogColumn = v.InferOutput<typeof CatalogColumnSchema>

export const CatalogColumnListSchema = v.object({ catalogColumns: v.array(CatalogColumnSchema) })

export type CatalogColumnList = v.InferOutput<typeof CatalogColumnListSchema>

export const LinksCatalogGetBeezUPColumnsLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({ examples: [{ href: '/v2/user/catalogs/beezupColumns', method: 'GET' }] }),
  ),
])

export type LinksCatalogGetBeezUPColumnsLink = v.InferOutput<
  typeof LinksCatalogGetBeezUPColumnsLinkSchema
>

export const LinksCatalogIndexLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(v.any(), v.metadata({ examples: [{ href: '/v2/user/catalogs', method: 'GET' }] })),
])

export type LinksCatalogIndexLink = v.InferOutput<typeof LinksCatalogIndexLinkSchema>

export const CatalogIndexLinksSchema = v.object({
  beezUPColumns: LinksCatalogGetBeezUPColumnsLinkSchema,
  self: LinksCatalogIndexLinkSchema,
})

export type CatalogIndexLinks = v.InferOutput<typeof CatalogIndexLinksSchema>

export const CatalogIndexLOVLinksSchema = v.object({
  beezUPColumnDataTypeLov: BeezUPCommonLOVLink3Schema,
  beezUPColumnDisplayGroupLov: BeezUPCommonLOVLink3Schema,
  beezUPColumnImportanceLov: BeezUPCommonLOVLink3Schema,
  beezUPColumnLov: BeezUPCommonLOVLink3Schema,
  compareOptionLov: BeezUPCommonLOVLink3Schema,
  duplicateProductValueStrategyLov: BeezUPCommonLOVLink3Schema,
})

export type CatalogIndexLOVLinks = v.InferOutput<typeof CatalogIndexLOVLinksSchema>

export const LinksCatalogGetCatalogColumnsLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/catalogColumns',
          method: 'GET',
        },
      ],
    }),
  ),
])

export type LinksCatalogGetCatalogColumnsLink = v.InferOutput<
  typeof LinksCatalogGetCatalogColumnsLinkSchema
>

export const LinksCatalogGetCategoriesLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/categories',
          method: 'GET',
        },
      ],
    }),
  ),
])

export type LinksCatalogGetCategoriesLink = v.InferOutput<
  typeof LinksCatalogGetCategoriesLinkSchema
>

export const LinksCatalogComputeExpressionLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/customColumns/computeExpression',
          method: 'POST',
          parameters: {
            request: {
              in: 'body',
              required: true,
              schema: 'computeExpressionRequest',
              type: 'object',
            },
          },
        },
      ],
    }),
  ),
])

export type LinksCatalogComputeExpressionLink = v.InferOutput<
  typeof LinksCatalogComputeExpressionLinkSchema
>

export const LinksCatalogGetCustomColumnsLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/customColumns',
          method: 'GET',
        },
      ],
    }),
  ),
])

export type LinksCatalogGetCustomColumnsLink = v.InferOutput<
  typeof LinksCatalogGetCustomColumnsLinkSchema
>

export const LinksImportationGetReportingsLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations',
          method: 'GET',
        },
      ],
    }),
  ),
])

export type LinksImportationGetReportingsLink = v.InferOutput<
  typeof LinksImportationGetReportingsLinkSchema
>

export const LinksImportationGetManualUpdateLastInputConfigLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/inputConfiguration',
          method: 'GET',
        },
      ],
    }),
  ),
])

export type LinksImportationGetManualUpdateLastInputConfigLink = v.InferOutput<
  typeof LinksImportationGetManualUpdateLastInputConfigLinkSchema
>

export const LinksCatalogGetProductsLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/products/list',
          method: 'POST',
          parameters: {
            request: { in: 'body', required: true, schema: 'getProductsRequest', type: 'object' },
          },
        },
      ],
    }),
  ),
])

export type LinksCatalogGetProductsLink = v.InferOutput<typeof LinksCatalogGetProductsLinkSchema>

export const LinksCatalogGetRandomProductsLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/products/random',
          method: 'GET',
        },
      ],
    }),
  ),
])

export type LinksCatalogGetRandomProductsLink = v.InferOutput<
  typeof LinksCatalogGetRandomProductsLinkSchema
>

export const LinksCatalogStoreIndexLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [{ href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3', method: 'GET' }],
    }),
  ),
])

export type LinksCatalogStoreIndexLink = v.InferOutput<typeof LinksCatalogStoreIndexLinkSchema>

export const LinksImportationStartManualUpdateLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/start',
          method: 'POST',
          parameters: {
            request: {
              in: 'body',
              required: true,
              schema: 'startManualImportRequest',
              type: 'object',
            },
          },
        },
      ],
    }),
  ),
])

export type LinksImportationStartManualUpdateLink = v.InferOutput<
  typeof LinksImportationStartManualUpdateLinkSchema
>

export const CatalogStoreIndexLinksSchema = v.object({
  autoImportInfo: v.optional(LinksAutoGetAutoImportConfigurationLinkSchema),
  catalogColumns: v.optional(LinksCatalogGetCatalogColumnsLinkSchema),
  categories: v.optional(LinksCatalogGetCategoriesLinkSchema),
  computeExpression: v.optional(LinksCatalogComputeExpressionLinkSchema),
  customColumns: v.optional(LinksCatalogGetCustomColumnsLinkSchema),
  importations: v.optional(LinksImportationGetReportingsLinkSchema),
  inputConfiguration: v.optional(LinksImportationGetManualUpdateLastInputConfigLinkSchema),
  products: v.optional(LinksCatalogGetProductsLinkSchema),
  randomProducts: v.optional(LinksCatalogGetRandomProductsLinkSchema),
  self: LinksCatalogStoreIndexLinkSchema,
  startImportation: v.optional(LinksImportationStartManualUpdateLinkSchema),
})

export type CatalogStoreIndexLinks = v.InferOutput<typeof CatalogStoreIndexLinksSchema>

export const CatalogStoreStatusSchema = v.pipe(
  v.picklist(['OK', 'Failed', 'Outdated']),
  v.description(
    'Indicates the status of the catalog store.\n* OK: If the latest importation is a success!\n* Failed: If the latest importation has failed !\n* Outdated: If the latest succeed importation is later than 1 day.\n',
  ),
  v.metadata({ examples: ['OK'] }),
)

export type CatalogStoreStatus = v.InferOutput<typeof CatalogStoreStatusSchema>

export const CatalogStoreIndexSchema = v.object({
  links: CatalogStoreIndexLinksSchema,
  status: CatalogStoreStatusSchema,
})

export type CatalogStoreIndex = v.InferOutput<typeof CatalogStoreIndexSchema>

export const CatalogStoreIndexListSchema = v.partial(
  v.object({
    links: v.pipe(
      v.record(v.string(), CatalogStoreIndexSchema),
      v.description('The key is the store identifier.'),
    ),
  }),
)

export type CatalogStoreIndexList = v.InferOutput<typeof CatalogStoreIndexListSchema>

export const CatalogIndexSchema = v.object({
  links: CatalogIndexLinksSchema,
  lovLinks: CatalogIndexLOVLinksSchema,
  storeLinks: v.optional(CatalogStoreIndexListSchema),
})

export type CatalogIndex = v.InferOutput<typeof CatalogIndexSchema>

export const CategorySchema = v.pipe(
  v.object({
    categoryId: v.optional(BeezUPCommonCatalogCategoryIdSchema),
    categoryPath: BeezUPCommonCatalogCategoryPathSchema,
    selfProductCount: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The product count related to this category'),
      v.metadata({ examples: ['101'] }),
    ),
    totalProductCount: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The total product count related to this category and his sub categories'),
      v.metadata({ examples: ['101'] }),
    ),
  }),
  v.description('The catalog category'),
)

export type Category = v.InferOutput<typeof CategorySchema>

export const CategoryListSchema = v.pipe(
  v.object({ categories: v.pipe(v.array(CategorySchema), v.description('The category list')) }),
  v.description('The object which contains the category list'),
)

export type CategoryList = v.InferOutput<typeof CategoryListSchema>

export const CategoryMappingStatusSchema = v.pipe(
  v.picklist(['warning', 'success', 'failed']),
  v.metadata({ examples: ['success'] }),
)

export type CategoryMappingStatus = v.InferOutput<typeof CategoryMappingStatusSchema>

export const CategoryMappingStateSchema = v.pipe(
  v.partial(
    v.object({
      status: CategoryMappingStatusSchema,
      uncategorizedProductCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Indicates the uncategorized product count'),
        v.metadata({ examples: ['101'] }),
      ),
      withoutCategoryCostProductCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Indicates the count of products without cost defined'),
        v.metadata({ examples: ['42'] }),
      ),
    }),
  ),
  v.description('The category mapping state of the channel catalog'),
)

export type CategoryMappingState = v.InferOutput<typeof CategoryMappingStateSchema>

export const EncryptedBlocklyExpressionSchema = v.pipe(
  v.string(),
  v.description('The encrypted XML Blockly representation of the expression'),
  v.metadata({ examples: ['apokpoa,opz,sixsoisiosnoisn'] }),
)

export type EncryptedBlocklyExpression = v.InferOutput<typeof EncryptedBlocklyExpressionSchema>

export const EncryptedExpressionSchema = v.pipe(
  v.string(),
  v.description('The encrypted excel expression of the column'),
  v.metadata({ examples: ['uziushdczaniodnndonisodndsiondsoidsndoin'] }),
)

export type EncryptedExpression = v.InferOutput<typeof EncryptedExpressionSchema>

export const ChangeCustomColumnExpressionRequestSchema = v.pipe(
  v.object({
    encryptedBlocklyExpression: EncryptedBlocklyExpressionSchema,
    encryptedExpression: EncryptedExpressionSchema,
  }),
  v.description('The request message to change the custom column expression'),
)

export type ChangeCustomColumnExpressionRequest = v.InferOutput<
  typeof ChangeCustomColumnExpressionRequestSchema
>

export const ChangeCustomColumnRequestSchema = v.pipe(
  v.object({
    encryptedBlocklyExpression: EncryptedBlocklyExpressionSchema,
    encryptedExpression: EncryptedExpressionSchema,
    userColumName: UserColumNameSchema,
  }),
  v.description('The message request to change a custom column expression an user name'),
)

export type ChangeCustomColumnRequest = v.InferOutput<typeof ChangeCustomColumnRequestSchema>

export const ChangeEmailRequestSchema = v.object({ newEmail: BeezUPCommonEmailSchema })

export type ChangeEmailRequest = v.InferOutput<typeof ChangeEmailRequestSchema>

export const ChangeOrderRequestSchema = v.pipe(
  v.record(v.string(), v.string()),
  v.description(
    'All properties with the prefix order_ are translated in the list of values /user/lov#OrderMetaInfoPosted',
  ),
  v.metadata({
    examples: [
      {
        order_Shipping_CarrierName: 'La poste',
        order_Shipping_EstimatedDeliveryDate: '2014-09-24T09:58:00Z',
        order_Shipping_FulfillmentDate: '2014-09-23T09:58:00Z',
        order_Shipping_ShipperTrackingNumber: '1H01845163783',
        order_Shipping_ShippingUrl: 'https://trackingpackage.com?number=1H01845163783',
      },
    ],
  }),
)

export type ChangeOrderRequest = v.InferOutput<typeof ChangeOrderRequestSchema>

export const EtagSchema = v.pipe(
  v.string(),
  v.description(
    'ETag value to identify the order.\\\nThis information is required for the operation GetOrder and ChangeOrder.\\\nFor more details go to this link: http://tools.ietf.org/html/rfc7232#section-2.3\n',
  ),
  v.metadata({ examples: ['"ca071a4580129f932a03971968ffef69"'] }),
)

export type Etag = v.InferOutput<typeof EtagSchema>

export const OrderIdentifierWithETagSchema = v.intersect([
  OrderIdentifierSchema,
  v.pipe(
    v.looseObject({ etag: EtagSchema }),
    v.check((input) =>
      ['marketplaceTechnicalCode', 'accountId', 'beezUPOrderId'].every((key) => key in input),
    ),
  ),
])

export type OrderIdentifierWithETag = v.InferOutput<typeof OrderIdentifierWithETagSchema>

export const ChangeOrderListRequestItemSchema = v.pipe(
  v.object({
    changeOrderRequest: v.optional(ChangeOrderRequestSchema),
    order: OrderIdentifierWithETagSchema,
  }),
  v.description('Contains the order identifier and the change order request'),
)

export type ChangeOrderListRequestItem = v.InferOutput<typeof ChangeOrderListRequestItemSchema>

export const ChangeOrderListRequestSchema = v.pipe(
  v.object({
    changeOrders: v.pipe(
      v.array(ChangeOrderListRequestItemSchema),
      v.description('The change order operations'),
    ),
  }),
  v.description('Contains all change order operations you want to make.  (max 100 items per call)'),
)

export type ChangeOrderListRequest = v.InferOutput<typeof ChangeOrderListRequestSchema>

export const ChangeOrderListRequestItemV2Schema = v.pipe(
  v.object({
    changeOrderRequest: v.optional(ChangeOrderRequestSchema),
    order: OrderIdentifierSchema,
  }),
  v.description('Contains the order identifier and the change order request'),
)

export type ChangeOrderListRequestItemV2 = v.InferOutput<typeof ChangeOrderListRequestItemV2Schema>

export const ChangeOrderListRequestV2Schema = v.pipe(
  v.object({
    changeOrders: v.pipe(
      v.array(ChangeOrderListRequestItemV2Schema),
      v.description('The change order operations'),
    ),
  }),
  v.description('Contains all change order operations you want to make.  (max 100 items per call)'),
)

export type ChangeOrderListRequestV2 = v.InferOutput<typeof ChangeOrderListRequestV2Schema>

export const ExecutionUUIDSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  v.description('The execution identifier'),
  v.metadata({ examples: ['8D4176FA78D5A7Fffa91e9edc694ec5858be9a1b109507c'] }),
)

export type ExecutionUUID = v.InferOutput<typeof ExecutionUUIDSchema>

export const SourceTypeSchema = v.pipe(
  v.picklist(['Api', 'Go']),
  v.description('Indicates the origin of the operation'),
  v.metadata({ examples: ['Api'] }),
)

export type SourceType = v.InferOutput<typeof SourceTypeSchema>

export const ChangeOrderReportingSchema = v.pipe(
  v.partial(
    v.object({
      changeOrderType: BusinessOperationTypeSchema,
      creationUtcDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The creation UTC date of the execution'),
        v.metadata({ examples: ['2017-04-01T13:10:03Z'] }),
      ),
      details: v.record(v.string(), v.object({})),
      errorMessage: v.pipe(
        v.string(),
        v.description('The error message during the execution'),
        v.metadata({ examples: ['This is an error message'] }),
      ),
      executionUUID: ExecutionUUIDSchema,
      ipAddress: v.pipe(
        v.string(),
        v.description('The IP address who request this operation'),
        v.metadata({ examples: ['127.0.0.1'] }),
      ),
      lastUpdateUtcDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The last update UTC date of the execution'),
        v.metadata({ examples: ['2017-04-01T13:10:05Z'] }),
      ),
      processingStatus: v.pipe(
        v.string(),
        v.description('The processing status of the execution'),
        v.metadata({ examples: ['Done'] }),
      ),
      sourceType: SourceTypeSchema,
      sourceUserId: BeezUPCommonUserIdSchema,
      sourceUserName: v.pipe(v.string(), v.metadata({ examples: ['Guillaume Tell'] })),
      testMode: v.pipe(
        v.boolean(),
        v.description('This operation was a test'),
        v.metadata({ examples: ['false'] }),
      ),
    }),
  ),
  v.description('The reporting related to a change order operation'),
)

export type ChangeOrderReporting = v.InferOutput<typeof ChangeOrderReportingSchema>

export const ChangePasswordRequestSchema = v.object({
  newPassword: v.pipe(
    v.string(),
    v.description(
      'Your new password. Which must respect the same constraints as the user registeration',
    ),
  ),
  oldPassword: v.pipe(v.string(), v.description('Your current password')),
})

export type ChangePasswordRequest = v.InferOutput<typeof ChangePasswordRequestSchema>

export const ChangeUserColumnNameRequestSchema = v.pipe(
  v.object({ userColumName: UserColumNameSchema }),
  v.description('The message request for the change user column name'),
)

export type ChangeUserColumnNameRequest = v.InferOutput<typeof ChangeUserColumnNameRequestSchema>

export const ChannelCatalogCategoryMappingSettingsSchema = v.partial(
  v.object({
    categoryMappingDisabledByMerchant: v.pipe(
      v.boolean(),
      v.description(
        "Optional parameter. Indicates that you have decided to do not map your categories with the channel's categories.",
      ),
      v.metadata({ examples: ['false'] }),
    ),
  }),
)

export type ChannelCatalogCategoryMappingSettings = v.InferOutput<
  typeof ChannelCatalogCategoryMappingSettingsSchema
>

export const ChannelCategorySettingsSchema = v.partial(
  v.object({
    mappingLeafRequired: v.pipe(
      v.boolean(),
      v.description('Indicates if the category mapping is required on category path leaf or not'),
      v.metadata({ examples: ['true'] }),
    ),
    mappingRequired: v.pipe(
      v.boolean(),
      v.description(
        'Indicates if the category mapping is required, otherwise you can map the categories but it will not block the publication of your catalog',
      ),
      v.metadata({ examples: ['true'] }),
    ),
  }),
)

export type ChannelCategorySettings = v.InferOutput<typeof ChannelCategorySettingsSchema>

export const CostTypeSchema = v.pipe(
  v.picklist(['CPC_Global', 'CPA_Global', 'CPC_ByCategory', 'CPA_ByCategory', 'Fixed_Global']),
  v.description(
    'CPC means cost per click.\nCPA means cost per action.\nYou can have CPC/CPA with a global cost value.\nYou can have CPC/CPA by category the cost value MUST be null\nYou can have global fixed price.\n',
  ),
  v.metadata({ examples: ['Fixed_Global'] }),
)

export type CostType = v.InferOutput<typeof CostTypeSchema>

export const ChannelCostSettingsSchema = v.pipe(
  v.object({
    costType: CostTypeSchema,
    globalCostValue: v.optional(
      v.pipe(
        v.number(),
        v.description('In case of global cost type, you have to indicate the cost value.'),
        v.metadata({ examples: ['10.21'] }),
      ),
    ),
  }),
  v.description('Indicate the default configuration of the cost on this channel.'),
)

export type ChannelCostSettings = v.InferOutput<typeof ChannelCostSettingsSchema>

export const ChannelCatalogColumnMappingSchema = v.pipe(
  v.object({
    catalogColumnId: v.optional(BeezUPCommonCatalogColumnIdSchema),
    channelCategoryPath: v.optional(BeezUPCommonChannelCategoryPathSchema),
    channelColumnId: BeezUPCommonChannelColumnIdSchema,
  }),
  v.description(
    'Represent a mapping between a channel column (considering channel category mapping) and a catalog column',
  ),
)

export type ChannelCatalogColumnMapping = v.InferOutput<typeof ChannelCatalogColumnMappingSchema>

export const ChannelCatalogColumnMappingWithNameSchema = v.intersect([
  ChannelCatalogColumnMappingSchema,
  v.pipe(
    v.looseObject({
      catalogBeezUPColumnName: v.optional(BeezUPCommonBeezUPColumnNameSchema),
      catalogColumnName: v.optional(BeezUPCommonCatalogColumnUserNameSchema),
      channelBeezUPColumnName: v.optional(BeezUPCommonBeezUPColumnNameSchema),
      channelColumnName: BeezUPCommonChannelColumnNameSchema,
    }),
    v.check((input) => ['channelColumnId'].every((key) => key in input)),
  ),
])

export type ChannelCatalogColumnMappingWithName = v.InferOutput<
  typeof ChannelCatalogColumnMappingWithNameSchema
>

export const ChannelCatalogColumnMappingListWithNameSchema = v.pipe(
  v.array(ChannelCatalogColumnMappingWithNameSchema),
  v.description('The column mapping list between a channel and a catalog'),
)

export type ChannelCatalogColumnMappingListWithName = v.InferOutput<
  typeof ChannelCatalogColumnMappingListWithNameSchema
>

export const CostSettingsSchema = v.pipe(
  v.object({
    costType: CostTypeSchema,
    globalCostValue: v.optional(
      v.pipe(
        v.number(),
        v.description('In case of global cost type, you have to indicate the cost value.'),
        v.metadata({ examples: ['10.21'] }),
      ),
    ),
  }),
  v.description(
    'If this property is not indicated please force the user to configure the cost settings.\nDefines the cost type you have on this channel with the cost value.\n',
  ),
)

export type CostSettings = v.InferOutput<typeof CostSettingsSchema>

export const ExclusionFilterNameSchema = v.pipe(
  v.string(),
  v.description('The exclusion filter name'),
  v.metadata({ examples: ['Exclude sony products'] }),
)

export type ExclusionFilterName = v.InferOutput<typeof ExclusionFilterNameSchema>

export const FilterOperatorNameSchema = v.pipe(
  v.string(),
  v.description('The exclusion filter operator name'),
  v.metadata({ examples: ['Contains'] }),
)

export type FilterOperatorName = v.InferOutput<typeof FilterOperatorNameSchema>

export const ExclusionFilterSchema = v.pipe(
  v.object({
    channelColumnId: BeezUPCommonChannelColumnIdSchema,
    enabled: v.pipe(
      v.boolean(),
      v.description('indicates if the filter is currently enable.'),
      v.metadata({ examples: ['true'] }),
    ),
    groupId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      v.description(
        'Indicate the filter\'s group. All filters in the same group means an "AND" operation in the filter group',
      ),
      v.metadata({ examples: ['d9833f4b-718a-436f-bab5-89da3d21bf60'] }),
    ),
    name: ExclusionFilterNameSchema,
    operatorName: FilterOperatorNameSchema,
    position: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      v.description('The position of the exclusion filter'),
      v.metadata({ examples: ['1'] }),
    ),
    positionInGroup: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      v.description(
        'Indicate the filter group position. This information is used for the UI purpose and must be unique in the filter group.',
      ),
      v.metadata({ examples: ['1'] }),
    ),
    value: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(4000)),
        v.description('The value indicate by the user when the filter operation requires it.'),
        v.metadata({ examples: ['sony'] }),
      ),
    ),
  }),
  v.description('The exclusion filter'),
)

export type ExclusionFilter = v.InferOutput<typeof ExclusionFilterSchema>

export const ExclusionFiltersSchema = v.pipe(
  v.array(ExclusionFilterSchema),
  v.description('The exclusion filter list'),
)

export type ExclusionFilters = v.InferOutput<typeof ExclusionFiltersSchema>

export const GeneralSettingsSchema = v.pipe(
  v.object({
    acceptToPublishInfo: v.pipe(
      v.boolean(),
      v.description(
        'If true then you authorize disclosure of my statistics generated from clicks and sales',
      ),
      v.metadata({ examples: ['true'] }),
    ),
    activeBeezUPTracking: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Activate BeezUP tracking for my statistics (checked by default)'),
      v.metadata({ examples: ['true'] }),
    ),
    doNotExportOutOfStockProducts: v.pipe(
      v.boolean(),
      v.description(
        'Do not export "out of stock" products. Note: this option is not taken into account by the counter.\n',
      ),
      v.metadata({ examples: ['true'] }),
    ),
  }),
  v.description('Represents the general settings of your channel catalog'),
)

export type GeneralSettings = v.InferOutput<typeof GeneralSettingsSchema>

export const LinksGetChannelCatalogCategoriesLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.description('If you did not configure the cost settings this link will not be displayed.'),
  ),
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/categories',
          method: 'GET',
        },
      ],
    }),
  ),
])

export type LinksGetChannelCatalogCategoriesLink = v.InferOutput<
  typeof LinksGetChannelCatalogCategoriesLinkSchema
>

export const ExternalLinksGetChannelInfoLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [{ href: '/v2/user/channels/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0', method: 'GET' }],
    }),
  ),
])

export type ExternalLinksGetChannelInfoLink = v.InferOutput<
  typeof ExternalLinksGetChannelInfoLinkSchema
>

export const LinksConfigureChannelCatalogColumnMappingsLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/columnMappings',
          method: 'PUT',
        },
      ],
    }),
  ),
])

export type LinksConfigureChannelCatalogColumnMappingsLink = v.InferOutput<
  typeof LinksConfigureChannelCatalogColumnMappingsLinkSchema
>

export const LinksConfigureChannelCatalogCostSettingsLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/settings/cost',
          method: 'POST',
        },
      ],
    }),
  ),
])

export type LinksConfigureChannelCatalogCostSettingsLink = v.InferOutput<
  typeof LinksConfigureChannelCatalogCostSettingsLinkSchema
>

export const LinksConfigureChannelCatalogGeneralSettingsLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/settings/general',
          method: 'POST',
        },
      ],
    }),
  ),
])

export type LinksConfigureChannelCatalogGeneralSettingsLink = v.InferOutput<
  typeof LinksConfigureChannelCatalogGeneralSettingsLinkSchema
>

export const LinksDeleteChannelCatalogLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        { href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0', method: 'DELETE' },
      ],
    }),
  ),
])

export type LinksDeleteChannelCatalogLink = v.InferOutput<
  typeof LinksDeleteChannelCatalogLinkSchema
>

export const LinksDisableChannelCatalogLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/disable',
          method: 'POST',
        },
      ],
    }),
  ),
])

export type LinksDisableChannelCatalogLink = v.InferOutput<
  typeof LinksDisableChannelCatalogLinkSchema
>

export const LinksDisableChannelCatalogCategoryMappingLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/categories/disableMapping',
          method: 'POST',
        },
      ],
    }),
  ),
])

export type LinksDisableChannelCatalogCategoryMappingLink = v.InferOutput<
  typeof LinksDisableChannelCatalogCategoryMappingLinkSchema
>

export const LinksEnableChannelCatalogLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/enable',
          method: 'POST',
        },
      ],
    }),
  ),
])

export type LinksEnableChannelCatalogLink = v.InferOutput<
  typeof LinksEnableChannelCatalogLinkSchema
>

export const LinksGetChannelCatalogExclusionFiltersLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/exclusionFilters',
          method: 'GET',
        },
      ],
    }),
  ),
])

export type LinksGetChannelCatalogExclusionFiltersLink = v.InferOutput<
  typeof LinksGetChannelCatalogExclusionFiltersLinkSchema
>

export const LinksGetChannelCatalogExportationCacheInfoLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/exportations/cache',
          method: 'GET',
        },
      ],
    }),
  ),
])

export type LinksGetChannelCatalogExportationCacheInfoLink = v.InferOutput<
  typeof LinksGetChannelCatalogExportationCacheInfoLinkSchema
>

export const ExternalLinksGetChannelCatalogMarketplaceSettingsLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/marketplaces/channelcatatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/settings',
          method: 'GET',
        },
      ],
    }),
  ),
])

export type ExternalLinksGetChannelCatalogMarketplaceSettingsLink = v.InferOutput<
  typeof ExternalLinksGetChannelCatalogMarketplaceSettingsLinkSchema
>

export const LinksGetChannelCatalogProductInfoListLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/products',
          method: 'POST',
        },
      ],
    }),
  ),
])

export type LinksGetChannelCatalogProductInfoListLink = v.InferOutput<
  typeof LinksGetChannelCatalogProductInfoListLinkSchema
>

export const LinksReenableChannelCatalogCategoryMappingLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/categories/reenableMapping',
          method: 'POST',
        },
      ],
    }),
  ),
])

export type LinksReenableChannelCatalogCategoryMappingLink = v.InferOutput<
  typeof LinksReenableChannelCatalogCategoryMappingLinkSchema
>

export const LinksGetChannelCatalogLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        { href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0', method: 'GET' },
      ],
    }),
  ),
])

export type LinksGetChannelCatalogLink = v.InferOutput<typeof LinksGetChannelCatalogLinkSchema>

export const ChannelCatalogLinksSchema = v.pipe(
  v.object({
    categoryMappings: v.optional(LinksGetChannelCatalogCategoriesLinkSchema),
    channelInfo: v.optional(ExternalLinksGetChannelInfoLinkSchema),
    configureColumnMappings: v.optional(LinksConfigureChannelCatalogColumnMappingsLinkSchema),
    configureCostSettings: v.optional(LinksConfigureChannelCatalogCostSettingsLinkSchema),
    configureGeneralSettings: v.optional(LinksConfigureChannelCatalogGeneralSettingsLinkSchema),
    delete: v.optional(LinksDeleteChannelCatalogLinkSchema),
    disable: v.optional(LinksDisableChannelCatalogLinkSchema),
    disableCategoryMappings: v.optional(LinksDisableChannelCatalogCategoryMappingLinkSchema),
    enable: v.optional(LinksEnableChannelCatalogLinkSchema),
    exclusionFilters: v.optional(LinksGetChannelCatalogExclusionFiltersLinkSchema),
    exportationCacheInfo: v.optional(LinksGetChannelCatalogExportationCacheInfoLinkSchema),
    marketplaceSettings: v.optional(ExternalLinksGetChannelCatalogMarketplaceSettingsLinkSchema),
    products: v.optional(LinksGetChannelCatalogProductInfoListLinkSchema),
    reenableCategoryMappings: v.optional(LinksReenableChannelCatalogCategoryMappingLinkSchema),
    self: LinksGetChannelCatalogLinkSchema,
  }),
  v.description('Indicates the actions you can do on a channel catalog'),
)

export type ChannelCatalogLinks = v.InferOutput<typeof ChannelCatalogLinksSchema>

export const ColumnMappingStatusSchema = v.pipe(
  v.picklist(['warning', 'success', 'failed']),
  v.metadata({ examples: ['success'] }),
)

export type ColumnMappingStatus = v.InferOutput<typeof ColumnMappingStatusSchema>

export const ChannelCatalogStateSchema = v.pipe(
  v.object({
    apiSettingsStatus: v.optional(BeezUPCommonApiSettingsStatusSchema),
    categoryMappingState: CategoryMappingStateSchema,
    columnMappingStatus: ColumnMappingStatusSchema,
    exportedProductCount: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: ['101'] }),
    ),
  }),
  v.description('Channel Catalog State'),
)

export type ChannelCatalogState = v.InferOutput<typeof ChannelCatalogStateSchema>

export const ChannelCatalogSchema = v.intersect([
  BeezUPCommonChannelBasicInfoSchema,
  v.pipe(
    v.pipe(
      v.looseObject({
        categoryMappingSettings: v.optional(ChannelCatalogCategoryMappingSettingsSchema),
        channelCatalogId: BeezUPCommonChannelCatalogIdSchema,
        channelCategorySettings: ChannelCategorySettingsSchema,
        channelCostSettings: ChannelCostSettingsSchema,
        columnMappings: v.optional(ChannelCatalogColumnMappingListWithNameSchema),
        costSettings: v.optional(CostSettingsSchema),
        enabled: v.pipe(
          v.boolean(),
          v.description('Indicates if the channel catalog is enable'),
          v.metadata({ examples: ['true'] }),
        ),
        exclusionFilters: v.optional(ExclusionFiltersSchema),
        exportUrl: v.optional(BeezUPCommonHttpUrlSchema),
        generalSettings: GeneralSettingsSchema,
        isMarketplace: v.pipe(
          v.boolean(),
          v.description('Indicates if this channel catalog is related to a marketplace'),
          v.metadata({ examples: ['true'] }),
        ),
        links: ChannelCatalogLinksSchema,
        state: ChannelCatalogStateSchema,
        storeId: BeezUPCommonStoreIdSchema,
        types: v.pipe(
          v.array(v.string()),
          v.description('The channel type list related to the channel'),
          v.metadata({ examples: [['Marketplace']] }),
        ),
      }),
      v.check((input) =>
        ['channelId', 'channelName', 'channelImageUrl'].every((key) => key in input),
      ),
    ),
    v.description('The channel catalog'),
  ),
])

export type ChannelCatalog = v.InferOutput<typeof ChannelCatalogSchema>

export const ChannelCatalogCategoryCostValueSchema = v.pipe(
  v.number(),
  v.description(
    'In case of CPC_ByCategory or CPA_ByCategory cost type, you have to indicate the cost value.',
  ),
  v.metadata({ examples: ['10.21'] }),
)

export type ChannelCatalogCategoryCostValue = v.InferOutput<
  typeof ChannelCatalogCategoryCostValueSchema
>

export const ChannelCatalogCategoryConfigurationSchema = v.pipe(
  v.object({
    autoMapNewSubCategories: v.pipe(
      v.boolean(),
      v.description(
        'Great feature! In case of mapping to parent catalog category, you can ask to automatically map new sub catalog category in the next importation to this channel category path.',
      ),
      v.metadata({ examples: ['true'] }),
    ),
    catalogCategoryPath: BeezUPCommonCatalogCategoryPathSchema,
    channelCategoryPath: v.optional(BeezUPCommonChannelCategoryPathSchema),
    costValue: v.optional(ChannelCatalogCategoryCostValueSchema),
  }),
  v.description(
    'Represent a mapping between a catalog category path and a channel category path.\nThe cost on this mapping can be applied.\n',
  ),
)

export type ChannelCatalogCategoryConfiguration = v.InferOutput<
  typeof ChannelCatalogCategoryConfigurationSchema
>

export const LinksConfigureChannelCatalogCategoryLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/category/configure',
          method: 'POST',
        },
      ],
    }),
  ),
])

export type LinksConfigureChannelCatalogCategoryLink = v.InferOutput<
  typeof LinksConfigureChannelCatalogCategoryLinkSchema
>

export const ChannelCatalogCategoryMappingInfoLinksSchema = v.partial(
  v.object({ configureCategories: LinksConfigureChannelCatalogCategoryLinkSchema }),
)

export type ChannelCatalogCategoryMappingInfoLinks = v.InferOutput<
  typeof ChannelCatalogCategoryMappingInfoLinksSchema
>

export const ChannelCatalogCategoryConfigurationInfoSchema = v.pipe(
  v.object({
    catalogCategoryPath: BeezUPCommonCatalogCategoryPathSchema,
    channelCategoryPath: v.optional(BeezUPCommonChannelCategoryPathSchema),
    costValue: v.optional(ChannelCatalogCategoryCostValueSchema),
    links: ChannelCatalogCategoryMappingInfoLinksSchema,
  }),
  v.description('For all catalog categories the current mapping applied'),
)

export type ChannelCatalogCategoryConfigurationInfo = v.InferOutput<
  typeof ChannelCatalogCategoryConfigurationInfoSchema
>

export const CostStatusSchema = v.pipe(
  v.picklist(['required', 'optional', 'notConfigurable']),
  v.metadata({ examples: ['required'] }),
)

export type CostStatus = v.InferOutput<typeof CostStatusSchema>

export const ChannelCatalogCategoryMappingsLinksSchema = v.pipe(
  v.object({
    disable: v.optional(LinksDisableChannelCatalogCategoryMappingLinkSchema),
    reenable: v.optional(LinksReenableChannelCatalogCategoryMappingLinkSchema),
    self: LinksGetChannelCatalogCategoriesLinkSchema,
  }),
  v.description('The action you can do on the category mappings'),
)

export type ChannelCatalogCategoryMappingsLinks = v.InferOutput<
  typeof ChannelCatalogCategoryMappingsLinksSchema
>

export const MappingStatusSchema = v.pipe(
  v.picklist(['required', 'optional', 'notConfigurable']),
  v.metadata({ examples: ['required'] }),
)

export type MappingStatus = v.InferOutput<typeof MappingStatusSchema>

export const ChannelCatalogCategoryConfigurationListSchema = v.object({
  channelCatalogCategoryConfigurations: v.array(ChannelCatalogCategoryConfigurationInfoSchema),
  costStatus: CostStatusSchema,
  links: ChannelCatalogCategoryMappingsLinksSchema,
  mappingStatus: MappingStatusSchema,
})

export type ChannelCatalogCategoryConfigurationList = v.InferOutput<
  typeof ChannelCatalogCategoryConfigurationListSchema
>

export const ChannelCatalogColumnMappingListSchema = v.pipe(
  v.array(ChannelCatalogColumnMappingSchema),
  v.description('The column mapping list between a channel and a catalog'),
)

export type ChannelCatalogColumnMappingList = v.InferOutput<
  typeof ChannelCatalogColumnMappingListSchema
>

export const ChannelCatalogExportCacheInfoSchema = v.object({
  cacheStatus: v.pipe(
    v.string(),
    v.description('The cache status'),
    v.metadata({ examples: ['ReadyForGeneration'] }),
  ),
  expirationUtcDate: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The expiration UTC date of the cache'),
      v.metadata({ examples: ['2014-08-25T08:02:31.584Z'] }),
    ),
  ),
  feedUrl: v.optional(
    v.pipe(
      v.string(),
      v.description('The feed url'),
      v.metadata({ examples: ['https://www.scootmotoshop.com/feed.xml'] }),
    ),
  ),
  lastContentChangeUtcDate: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The last content change UTC date'),
      v.metadata({ examples: ['2014-08-25T07:30:31.584Z'] }),
    ),
  ),
  lastUpdateUtcDate: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The last update UTC date of the cache'),
      v.metadata({ examples: ['2014-08-25T07:32:31.584Z'] }),
    ),
  ),
})

export type ChannelCatalogExportCacheInfo = v.InferOutput<
  typeof ChannelCatalogExportCacheInfoSchema
>

export const LinksClearChannelCatalogExportationCacheLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/exportations/cache/clear',
          method: 'POST',
        },
      ],
    }),
  ),
])

export type LinksClearChannelCatalogExportationCacheLink = v.InferOutput<
  typeof LinksClearChannelCatalogExportationCacheLinkSchema
>

export const ChannelCatalogExportCacheInfoResponseLinksSchema = v.object({
  clear: v.optional(LinksClearChannelCatalogExportationCacheLinkSchema),
  self: LinksGetChannelCatalogExportationCacheInfoLinkSchema,
})

export type ChannelCatalogExportCacheInfoResponseLinks = v.InferOutput<
  typeof ChannelCatalogExportCacheInfoResponseLinksSchema
>

export const ChannelCatalogExportCacheInfoResponseSchema = v.object({
  cacheInfo: ChannelCatalogExportCacheInfoSchema,
  links: ChannelCatalogExportCacheInfoResponseLinksSchema,
})

export type ChannelCatalogExportCacheInfoResponse = v.InferOutput<
  typeof ChannelCatalogExportCacheInfoResponseSchema
>

export const ChannelCatalogExportationReportingSchema = v.object({
  cacheStatus: v.optional(
    v.pipe(
      v.string(),
      v.description('The cache status during the exportation'),
      v.metadata({ examples: ['Available'] }),
    ),
  ),
  clientIpAddress: v.pipe(
    v.string(),
    v.description('The IP address of the client who requests this exportation'),
    v.metadata({ examples: ['42.101.42.101'] }),
  ),
  clientUserAgent: v.pipe(
    v.string(),
    v.description('The http header User-Agent sent by the client who requests this operation'),
    v.metadata({ examples: ['Wget/1.13.4 (linux-gnu)'] }),
  ),
  exportationDuration: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /(00:1[5-9])|(00:[2-5][0-9])|(0[1-9]:[0-5][0-9])|(1[0-9]:[0-5][0-9])|(2[0-3]:[0-5][0-9])/,
        ),
      ),
      v.description("The exportation duration. \\\n'00:01:00' measn 1 minute.\n"),
      v.metadata({ examples: ['00:01:00'] }),
    ),
  ),
  exportationUtcDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The exportation UTC date'),
    v.metadata({ examples: ['2014-08-25T07:32:31.584Z'] }),
  ),
  exportedProductCount: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The exportated product count during this exportation'),
      v.metadata({ examples: ['10142'] }),
    ),
  ),
})

export type ChannelCatalogExportationReporting = v.InferOutput<
  typeof ChannelCatalogExportationReportingSchema
>

export const LinksGetChannelCatalogExportationHistoryLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/exportations/history',
          method: 'GET',
        },
      ],
    }),
  ),
])

export type LinksGetChannelCatalogExportationHistoryLink = v.InferOutput<
  typeof LinksGetChannelCatalogExportationHistoryLinkSchema
>

export const ChannelCatalogExportationHistoryLinksSchema = v.partial(
  v.object({ self: LinksGetChannelCatalogExportationHistoryLinkSchema }),
)

export type ChannelCatalogExportationHistoryLinks = v.InferOutput<
  typeof ChannelCatalogExportationHistoryLinksSchema
>

export const ChannelCatalogExportationHistorySchema = v.object({
  exportations: v.array(ChannelCatalogExportationReportingSchema),
  links: ChannelCatalogExportationHistoryLinksSchema,
  paginationResult: v.optional(BeezUPCommonPaginationResultSchema),
})

export type ChannelCatalogExportationHistory = v.InferOutput<
  typeof ChannelCatalogExportationHistorySchema
>

export const LinksAddChannelCatalogLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(v.any(), v.metadata({ examples: [{ href: '/v2/user/channelCatalogs', method: 'POST' }] })),
])

export type LinksAddChannelCatalogLink = v.InferOutput<typeof LinksAddChannelCatalogLinkSchema>

export const ExternalLinksCatalogGetBeezUPColumnsLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({ examples: [{ href: '/v2/user/catalogs/beezUPColumns', method: 'GET' }] }),
  ),
])

export type ExternalLinksCatalogGetBeezUPColumnsLink = v.InferOutput<
  typeof ExternalLinksCatalogGetBeezUPColumnsLinkSchema
>

export const LinksGetChannelCatalogFilterOperatorsLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({ examples: [{ href: '/v2/user/channelCatalogs/filterOperators', method: 'GET' }] }),
  ),
])

export type LinksGetChannelCatalogFilterOperatorsLink = v.InferOutput<
  typeof LinksGetChannelCatalogFilterOperatorsLinkSchema
>

export const LinksGetChannelCatalogsLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(v.any(), v.metadata({ examples: [{ href: '/v2/user/channelCatalogs', method: 'GET' }] })),
])

export type LinksGetChannelCatalogsLink = v.InferOutput<typeof LinksGetChannelCatalogsLinkSchema>

export const ChannelCatalogListLinksSchema = v.pipe(
  v.partial(
    v.object({
      add: LinksAddChannelCatalogLinkSchema,
      beezUPColumns: ExternalLinksCatalogGetBeezUPColumnsLinkSchema,
      filterOperators: LinksGetChannelCatalogFilterOperatorsLinkSchema,
      self: LinksGetChannelCatalogsLinkSchema,
    }),
  ),
  v.description(
    'Indicates how global actions you can do like how to create a channel catalog, exclusion filter operators, etc...\n',
  ),
)

export type ChannelCatalogListLinks = v.InferOutput<typeof ChannelCatalogListLinksSchema>

export const ChannelCatalogListLovLinksSchema = v.partial(
  v.object({
    channelCatalogExclusionFilterOperatorLov: BeezUPCommonLOVLink3Schema,
    channelCatalogExportCacheStatusLov: BeezUPCommonLOVLink3Schema,
  }),
)

export type ChannelCatalogListLovLinks = v.InferOutput<typeof ChannelCatalogListLovLinksSchema>

export const ChannelCatalogListSchema = v.pipe(
  v.partial(
    v.object({
      channelCatalogs: v.pipe(
        v.record(v.string(), ChannelCatalogSchema),
        v.description('The channel catalog list. The key is the channel catalog identifier'),
      ),
      links: ChannelCatalogListLinksSchema,
      lovLinks: ChannelCatalogListLovLinksSchema,
    }),
  ),
  v.description('This is the index of the channel catalog API'),
)

export type ChannelCatalogList = v.InferOutput<typeof ChannelCatalogListSchema>

export const ChannelCatalogMarketplacePropertyDiscriminatorTypeSchema = v.pipe(
  v.picklist([
    'channelCatalogMarketplaceStringProperty',
    'channelCatalogMarketplaceIntegerProperty',
    'channelCatalogMarketplaceBooleanProperty',
    'channelCatalogMarketplaceNumberProperty',
  ]),
  v.metadata({ examples: ['string'] }),
)

export type ChannelCatalogMarketplacePropertyDiscriminatorType = v.InferOutput<
  typeof ChannelCatalogMarketplacePropertyDiscriminatorTypeSchema
>

export const ChannelCatalogMarketplacePropertyNameSchema = v.pipe(
  v.string(),
  v.description('Channel catalog marketplace property name'),
  v.metadata({ examples: ['PaypalAddress'] }),
)

export type ChannelCatalogMarketplacePropertyName = v.InferOutput<
  typeof ChannelCatalogMarketplacePropertyNameSchema
>

export const TypeSchema = v.pipe(
  v.picklist(['string', 'integer', 'boolean', 'number']),
  v.description('The Data Type'),
  v.metadata({ examples: ['string'] }),
)

export type Type = v.InferOutput<typeof TypeSchema>

export const ChannelCatalogMarketplacePropertySchema = v.pipe(
  v.object({
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('Indicate the description of the property'),
        v.metadata({ examples: ['If true allows to retireve one marketplace country only'] }),
      ),
    ),
    discriminatorType: ChannelCatalogMarketplacePropertyDiscriminatorTypeSchema,
    info: v.optional(BeezUPCommonInfoSummariesSchema),
    lovLink: v.optional(BeezUPCommonLOVLink3Schema),
    lovRequired: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Indicates if the property value must be in the list of value.'),
      v.metadata({ examples: ['true'] }),
    ),
    maxItems: v.pipe(
      v.optional(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        1,
      ),
      v.description('Indicates the maximum item count of the property value'),
      v.metadata({ examples: ['2'] }),
    ),
    maxLength: v.optional(
      v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        v.description('Indicates the maximum size of the property value'),
        v.metadata({ examples: ['500'] }),
      ),
    ),
    minItems: v.pipe(
      v.optional(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        1,
      ),
      v.description('Indicates the minimum item count of the property value.'),
      v.metadata({ examples: ['1'] }),
    ),
    minLength: v.pipe(
      v.optional(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        0,
      ),
      v.description('Indicates the minimum size of the property value'),
      v.metadata({ examples: ['1'] }),
    ),
    name: ChannelCatalogMarketplacePropertyNameSchema,
    offerIdRequired: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Indicates the offer identifier required to configure this property.'),
        v.metadata({ examples: ['10'] }),
      ),
    ),
    pattern: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Channel catalog marketplace setting value format validation regular expression',
        ),
        v.metadata({
          examples: [
            '(?:[a-z0-9!#$%&\'*+/=?^_`{|}~-]+(?:\\.[a-z0-9!#$%&\'*+/=?^_`{|}~-]+)*|"(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21\\x23-\\x5b\\x5d-\\x7f]|\\\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])*")@(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?|\\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[a-z0-9-]*[a-z0-9]:(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21-\\x5a\\x53-\\x7f]|\\\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])+)\\])',
          ],
        }),
      ),
    ),
    position: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description('Indicate the position of the property in the display group'),
      v.metadata({ examples: ['1'] }),
    ),
    readOnly: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Indicate if the value cannot be changed. This is used for example for ebay token that should not be changed.',
      ),
      v.metadata({ examples: ['false'] }),
    ),
    required: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Indicate if the property is required or not'),
      v.metadata({ examples: ['true'] }),
    ),
    type: TypeSchema,
    visible: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Indicates if this property should be displayed in the configuration page.'),
      v.metadata({ examples: ['true'] }),
    ),
  }),
  v.description('Model for fetching a channel catalog marketplace property'),
)

export type ChannelCatalogMarketplaceProperty = v.InferOutput<
  typeof ChannelCatalogMarketplacePropertySchema
>

export const ChannelCatalogMarketplaceBooleanPropertySchema = v.intersect([
  ChannelCatalogMarketplacePropertySchema,
  v.partial(
    v.object({
      default: v.pipe(
        v.boolean(),
        v.description('Indicate the default values of the property'),
        v.metadata({ examples: ['false'] }),
      ),
    }),
  ),
])

export type ChannelCatalogMarketplaceBooleanProperty = v.InferOutput<
  typeof ChannelCatalogMarketplaceBooleanPropertySchema
>

export const ChannelCatalogMarketplaceSettingDiscriminatorTypeSchema = v.pipe(
  v.picklist([
    'channelCatalogMarketplaceStringSetting',
    'channelCatalogMarketplaceIntegerSetting',
    'channelCatalogMarketplaceBooleanSetting',
    'channelCatalogMarketplaceNumberSetting',
  ]),
  v.metadata({ examples: ['string'] }),
)

export type ChannelCatalogMarketplaceSettingDiscriminatorType = v.InferOutput<
  typeof ChannelCatalogMarketplaceSettingDiscriminatorTypeSchema
>

export const ChannelCatalogMarketplaceSettingSchema = v.pipe(
  v.object({
    discriminatorType: ChannelCatalogMarketplaceSettingDiscriminatorTypeSchema,
    name: ChannelCatalogMarketplacePropertyNameSchema,
  }),
  v.description('Model for fetching a channel catalog marketplace setting'),
)

export type ChannelCatalogMarketplaceSetting = v.InferOutput<
  typeof ChannelCatalogMarketplaceSettingSchema
>

export const ChannelCatalogMarketplaceBooleanSettingSchema = v.intersect([
  ChannelCatalogMarketplaceSettingSchema,
  v.partial(
    v.object({
      value: v.pipe(
        v.boolean(),
        v.description('Channel catalog marketplace property values'),
        v.metadata({ examples: ['false'] }),
      ),
    }),
  ),
])

export type ChannelCatalogMarketplaceBooleanSetting = v.InferOutput<
  typeof ChannelCatalogMarketplaceBooleanSettingSchema
>

export const ChannelCatalogMarketplaceIntegerPropertySchema = v.intersect([
  ChannelCatalogMarketplacePropertySchema,
  v.partial(
    v.object({
      default: v.pipe(
        v.array(v.pipe(v.number(), v.integer())),
        v.description('Indicate the default values of the property'),
        v.metadata({ examples: [['201']] }),
      ),
    }),
  ),
])

export type ChannelCatalogMarketplaceIntegerProperty = v.InferOutput<
  typeof ChannelCatalogMarketplaceIntegerPropertySchema
>

export const ChannelCatalogMarketplaceIntegerSettingSchema = v.intersect([
  ChannelCatalogMarketplaceSettingSchema,
  v.partial(
    v.object({
      values: v.pipe(
        v.array(v.pipe(v.number(), v.integer())),
        v.description('Channel catalog marketplace property values'),
        v.metadata({ examples: [['201']] }),
      ),
    }),
  ),
])

export type ChannelCatalogMarketplaceIntegerSetting = v.InferOutput<
  typeof ChannelCatalogMarketplaceIntegerSettingSchema
>

export const ChannelCatalogMarketplaceNumberPropertySchema = v.intersect([
  ChannelCatalogMarketplacePropertySchema,
  v.partial(
    v.object({
      default: v.pipe(
        v.array(v.number()),
        v.description('Indicate the default values of the property'),
        v.metadata({ examples: [['201.69']] }),
      ),
    }),
  ),
])

export type ChannelCatalogMarketplaceNumberProperty = v.InferOutput<
  typeof ChannelCatalogMarketplaceNumberPropertySchema
>

export const ChannelCatalogMarketplaceNumberSettingSchema = v.intersect([
  ChannelCatalogMarketplaceSettingSchema,
  v.partial(
    v.object({
      values: v.pipe(
        v.array(v.number()),
        v.description('Channel catalog marketplace property values'),
        v.metadata({ examples: [['201.69']] }),
      ),
    }),
  ),
])

export type ChannelCatalogMarketplaceNumberSetting = v.InferOutput<
  typeof ChannelCatalogMarketplaceNumberSettingSchema
>

export const ExternalLinksGetExternalConfigurationPageLinkSchema = BeezUPCommonLink3Schema

export type ExternalLinksGetExternalConfigurationPageLink = v.InferOutput<
  typeof ExternalLinksGetExternalConfigurationPageLinkSchema
>

export const LinksGetChannelCatalogMarketplacePropertiesLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/marketplaces/channelcatatalogs/6a90fcfd-24c7-422e-a65f-aadb1725bbfe/properties',
        },
      ],
    }),
  ),
])

export type LinksGetChannelCatalogMarketplacePropertiesLink = v.InferOutput<
  typeof LinksGetChannelCatalogMarketplacePropertiesLinkSchema
>

export const LinksGetChannelCatalogMarketplaceSettingsLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/marketplaces/channelcatatalogs/6a90fcfd-24c7-422e-a65f-aadb1725bbfe/settings',
        },
      ],
    }),
  ),
])

export type LinksGetChannelCatalogMarketplaceSettingsLink = v.InferOutput<
  typeof LinksGetChannelCatalogMarketplaceSettingsLinkSchema
>

export const ChannelCatalogMarketplacePropertiesLinksSchema = v.object({
  externalConfigurationPage: v.optional(ExternalLinksGetExternalConfigurationPageLinkSchema),
  self: LinksGetChannelCatalogMarketplacePropertiesLinkSchema,
  settings: v.optional(LinksGetChannelCatalogMarketplaceSettingsLinkSchema),
})

export type ChannelCatalogMarketplacePropertiesLinks = v.InferOutput<
  typeof ChannelCatalogMarketplacePropertiesLinksSchema
>

export const ChannelCatalogMarketplacePropertyGroupSchema = v.object({
  name: v.pipe(
    v.string(),
    v.description('Indicate the code identifier of the group'),
    v.metadata({ examples: ['AccountInformations'] }),
  ),
  position: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1)),
    v.description('Indicate the position of the group'),
    v.metadata({ examples: ['1'] }),
  ),
  properties: v.pipe(
    v.array(ChannelCatalogMarketplacePropertySchema),
    v.metadata({
      examples: [
        [
          {
            name: 'EbayToken',
            position: '1',
            readOnly: 'true',
            values: [
              'AgAAAA**AQAAAA**aAAAAA**2VFhVg**nY+sHZ2PrBmdj6wVnY+sEZ2PrA2dj6AElISgCJaLpwWdj6x9nY+seQ**OEsBAA**AAMAAA**jzsVAMwj1dPBsyCEp0Fuj/toSBrfZF2JpKKDrrXIirMzgvgbsyxnA2h1wl7WjFD+TfdCmaBq3CAFLOog/433G5gsse1DLTT6uXFajdiHnPVfnL7QtKIpQEIwL8ZO5Tx1dGl0XQLsU7knPwbGHn5X6Z3JzXrCGvvpw2+MIzDNhasYlqPfOEr8Lct5dcsIIdhXl/qgrzALe5++v76/XjaXvP6eic3uCWBEXBiXC1uisjEtOqaNIPkFaiICBaXsQUzVZdM68bQatBg5bwf6hxvqOyNJRw4pttGStovcXXjL+aszw7ejbxLv1lJ6qeTMj5oRwTPl0AzBAejcY+DTBrLEmgdzrvWHLvMOa1ijGOGzVodBoDGimiqadCPQpAVZr0e7HvQIVbOlbmKpuCUFJ4RPCv0NxpkCm1/nxZWeS9H8gd/SfLf9Chgd115dcKzgxFBoSh7myJcw+MRM7szPQ2Pwv980dTRyHvbI8XR4OieYvXmU4H7Nl51N8B3qkjYFkdcp6J06eqs4dO68lDNdWZfXHkjwI3dY6umDUp4y82IdQl8IykPty3/DZfUAfqafgiAwMHZvXjewp5HhPjDi2zgf+5EcDlvf6rNMzjsghjdWUQi4WldDk+LXgkos6jswIQaNPdpW1D4KyPYWtGYknx0Xzzuc6WmBoVwGFalgMvCWWI9Gs2w6PG5GqB9zm1Fnr3svtPbNYPQ6q3VQpkKL2SWQXy383O1cp6ZMLI9GwZe0FnrqCxb/wc4XJUVw2RoR3qiX',
            ],
          },
          {
            name: 'PaypalAddress',
            pattern:
              '(?:[a-z0-9!#$%&\'*+/=?^_`{|}~-]+(?:\\.[a-z0-9!#$%&\'*+/=?^_`{|}~-]+)*|"(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21\\x23-\\x5b\\x5d-\\x7f]|\\\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])*")@(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?|\\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[a-z0-9-]*[a-z0-9]:(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21-\\x5a\\x53-\\x7f]|\\\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])+)\\])',
            position: '2',
            required: true,
            'x-pattern':
              '(?:[a-z0-9!#$%&\'*+/=?^_`{|}~-]+(?:\\.[a-z0-9!#$%&\'*+/=?^_`{|}~-]+)*|"(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21\\x23-\\x5b\\x5d-\\x7f]|\\\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])*")@(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?|\\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[a-z0-9-]*[a-z0-9]:(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21-\\x5a\\x53-\\x7f]|\\\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])+)\\])',
          },
        ],
      ],
    }),
  ),
})

export type ChannelCatalogMarketplacePropertyGroup = v.InferOutput<
  typeof ChannelCatalogMarketplacePropertyGroupSchema
>

export const ChannelCatalogMarketplacePropertiesSchema = v.object({
  info: v.optional(BeezUPCommonInfoSummariesSchema),
  links: ChannelCatalogMarketplacePropertiesLinksSchema,
  propertyGroups: v.pipe(
    v.array(ChannelCatalogMarketplacePropertyGroupSchema),
    v.description('The groups settings with constraints'),
    v.metadata({
      examples: [
        [
          {
            name: 'AccountInformations',
            position: '1',
            properties: [
              {
                name: 'EbayToken',
                position: '1',
                readOnly: 'true',
                values: [
                  'AgAAAA**AQAAAA**aAAAAA**2VFhVg**nY+sHZ2PrBmdj6wVnY+sEZ2PrA2dj6AElISgCJaLpwWdj6x9nY+seQ**OEsBAA**AAMAAA**jzsVAMwj1dPBsyCEp0Fuj/toSBrfZF2JpKKDrrXIirMzgvgbsyxnA2h1wl7WjFD+TfdCmaBq3CAFLOog/433G5gsse1DLTT6uXFajdiHnPVfnL7QtKIpQEIwL8ZO5Tx1dGl0XQLsU7knPwbGHn5X6Z3JzXrCGvvpw2+MIzDNhasYlqPfOEr8Lct5dcsIIdhXl/qgrzALe5++v76/XjaXvP6eic3uCWBEXBiXC1uisjEtOqaNIPkFaiICBaXsQUzVZdM68bQatBg5bwf6hxvqOyNJRw4pttGStovcXXjL+aszw7ejbxLv1lJ6qeTMj5oRwTPl0AzBAejcY+DTBrLEmgdzrvWHLvMOa1ijGOGzVodBoDGimiqadCPQpAVZr0e7HvQIVbOlbmKpuCUFJ4RPCv0NxpkCm1/nxZWeS9H8gd/SfLf9Chgd115dcKzgxFBoSh7myJcw+MRM7szPQ2Pwv980dTRyHvbI8XR4OieYvXmU4H7Nl51N8B3qkjYFkdcp6J06eqs4dO68lDNdWZfXHkjwI3dY6umDUp4y82IdQl8IykPty3/DZfUAfqafgiAwMHZvXjewp5HhPjDi2zgf+5EcDlvf6rNMzjsghjdWUQi4WldDk+LXgkos6jswIQaNPdpW1D4KyPYWtGYknx0Xzzuc6WmBoVwGFalgMvCWWI9Gs2w6PG5GqB9zm1Fnr3svtPbNYPQ6q3VQpkKL2SWQXy383O1cp6ZMLI9GwZe0FnrqCxb/wc4XJUVw2RoR3qiX',
                ],
              },
              {
                name: 'PayPalEmailAddress',
                pattern:
                  '(?:[a-z0-9!#$%&\'*+/=?^_`{|}~-]+(?:\\.[a-z0-9!#$%&\'*+/=?^_`{|}~-]+)*|"(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21\\x23-\\x5b\\x5d-\\x7f]|\\\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])*")@(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?|\\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[a-z0-9-]*[a-z0-9]:(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21-\\x5a\\x53-\\x7f]|\\\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])+)\\])',
                position: '2',
                required: true,
                'x-pattern':
                  '(?:[a-z0-9!#$%&\'*+/=?^_`{|}~-]+(?:\\.[a-z0-9!#$%&\'*+/=?^_`{|}~-]+)*|"(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21\\x23-\\x5b\\x5d-\\x7f]|\\\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])*")@(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?|\\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[a-z0-9-]*[a-z0-9]:(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21-\\x5a\\x53-\\x7f]|\\\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])+)\\])',
              },
            ],
          },
          {
            displayGroupCode: 'AnnounceTitle',
            displayGroupPosition: '2',
            properties: [
              { name: 'Postalcode', position: '1', required: true },
              {
                lovLink: { href: '/v2/user/lov/Country_eBay' },
                lovRequired: 'true',
                name: 'Country',
                position: '2',
                required: true,
              },
              {
                lovLink: { href: '/v2/user/lov/ReturnsWithinDuration_eBay' },
                lovRequired: 'true',
                name: 'ReturnsWithinOption',
                position: '3',
                required: true,
              },
              {
                lovLink: { href: '/v2/user/lov/FRA_ShippingService_eBay' },
                lovRequired: 'true',
                name: 'ShippingService',
                position: '4',
                required: true,
              },
              {
                lovLink: { href: '/v2/user/lov/Currency_eBay' },
                lovRequired: 'true',
                name: 'Currency',
                position: '5',
                required: true,
              },
              {
                lovLink: { href: '/v2/user/lov/PaymentMethods_eBay' },
                lovRequired: 'true',
                maxItems: 2,
                minItems: 1,
                name: 'PaymentMethods',
                position: '6',
                required: true,
              },
            ],
          },
          {
            displayGroupCode: 'SalesConditions',
            displayGroupPosition: '3',
            properties: [
              {
                lovLink: { href: '/v2/user/lov/ReturnsAcceptedOption_eBay' },
                lovRequired: 'true',
                name: 'ReturnsAcceptedOption',
                position: '1',
                required: true,
              },
              {
                lovLink: { href: '/v2/user/lov/ShippingCostPaidByOption_eBay' },
                lovRequired: 'true',
                name: 'ShippingCostPaidByOption',
                position: '2',
                required: true,
              },
              {
                lovLink: { href: '/v2/user/lov/RefundOption_eBay' },
                lovRequired: 'true',
                name: 'RefundOption',
                position: '3',
                required: true,
              },
              {
                lovLink: { href: '/v2/user/lov/ReturnsWithinDuration_eBay' },
                lovRequired: 'true',
                name: 'ReturnsWithinOption',
                position: '4',
                required: true,
              },
              { maxLength: 5000, name: 'ReturnDescription', position: '5', required: false },
            ],
          },
          {
            displayGroupCode: 'HTML',
            displayGroupPosition: '4',
            properties: [
              { maxLength: 50000, name: 'Template_HTML', position: '1', required: false },
            ],
          },
          {
            displayGroupCode: 'OrdersRetrievalOptions',
            displayGroupPosition: '5',
            properties: [
              {
                description: 'If true allows to retireve one marketplace country only',
                name: 'RetrieveOnlyOneCountry',
                position: '1',
                required: false,
                type: 'boolean',
              },
            ],
          },
        ],
      ],
    }),
  ),
})

export type ChannelCatalogMarketplaceProperties = v.InferOutput<
  typeof ChannelCatalogMarketplacePropertiesSchema
>

export const ChannelCatalogMarketplaceSettingArraySchema = v.pipe(
  v.array(ChannelCatalogMarketplaceSettingSchema),
  v.metadata({
    examples: [
      [
        { name: 'Country', values: ['FR'] },
        { name: 'Currency', values: ['EUR'] },
        { name: 'ListingDuration', values: ['GTC'] },
        { name: 'PaymentMethods', values: ['CCAccepted'] },
        { name: 'PayPalEmailAddress', values: ['pascal@ixeoline.com'] },
        { name: 'PostalCode', values: ['69630'] },
        { name: 'RefundOption', values: ['MoneyBackOrExchange'] },
        { name: 'ReturnsAcceptedOption', values: ['ReturnsAccepted'] },
        { name: 'ReturnsWithinOption', values: ['Days_10'] },
        { name: 'ShippingCostPaidByOption', values: ['Buyer'] },
        { name: 'ShippingService', values: ['FR_ColiposteColissimo'] },
      ],
    ],
  }),
)

export type ChannelCatalogMarketplaceSettingArray = v.InferOutput<
  typeof ChannelCatalogMarketplaceSettingArraySchema
>

export const LinksSetChannelCatalogMarketplaceSettingsLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/marketplaces/channelcatatalogs/6a90fcfd-24c7-422e-a65f-aadb1725bbfe/settings',
          method: 'POST',
          parameters: {
            request: {
              in: 'body',
              schema: 'setChannelCatalogMarketplaceSettingsRequest',
              type: 'object',
            },
          },
        },
      ],
    }),
  ),
])

export type LinksSetChannelCatalogMarketplaceSettingsLink = v.InferOutput<
  typeof LinksSetChannelCatalogMarketplaceSettingsLinkSchema
>

export const ChannelCatalogMarketplaceSettingsLinksSchema = v.object({
  save: LinksSetChannelCatalogMarketplaceSettingsLinkSchema,
  self: LinksGetChannelCatalogMarketplaceSettingsLinkSchema,
})

export type ChannelCatalogMarketplaceSettingsLinks = v.InferOutput<
  typeof ChannelCatalogMarketplaceSettingsLinksSchema
>

export const ChannelCatalogMarketplaceSettingsSchema = v.pipe(
  v.object({
    links: ChannelCatalogMarketplaceSettingsLinksSchema,
    settings: v.pipe(
      v.array(ChannelCatalogMarketplaceSettingSchema),
      v.metadata({
        examples: [
          [
            { name: 'Country', values: ['FR'] },
            { name: 'Currency', values: ['EUR'] },
            { name: 'ListingDuration', values: ['GTC'] },
            { name: 'PaymentMethods', values: ['CCAccepted'] },
            { name: 'PayPalEmailAddress', values: ['pascal@ixeoline.com'] },
            { name: 'PostalCode', values: ['69630'] },
            { name: 'RefundOption', values: ['MoneyBackOrExchange'] },
            { name: 'ReturnsAcceptedOption', values: ['ReturnsAccepted'] },
            { name: 'ReturnsWithinOption', values: ['Days_10'] },
            { name: 'ShippingCostPaidByOption', values: ['Buyer'] },
            { name: 'ShippingService', values: ['FR_ColiposteColissimo'] },
          ],
        ],
      }),
    ),
  }),
  v.description('The channel catalog marketplace settings'),
)

export type ChannelCatalogMarketplaceSettings = v.InferOutput<
  typeof ChannelCatalogMarketplaceSettingsSchema
>

export const ChannelCatalogMarketplaceStringPropertySchema = v.intersect([
  ChannelCatalogMarketplacePropertySchema,
  v.partial(
    v.object({
      default: v.pipe(
        v.array(v.string()),
        v.description('Indicate the default values of the property'),
        v.metadata({ examples: [['My default value']] }),
      ),
    }),
  ),
])

export type ChannelCatalogMarketplaceStringProperty = v.InferOutput<
  typeof ChannelCatalogMarketplaceStringPropertySchema
>

export const ChannelCatalogMarketplaceStringSettingSchema = v.intersect([
  ChannelCatalogMarketplaceSettingSchema,
  v.partial(
    v.object({
      values: v.pipe(
        v.array(v.string()),
        v.description('Channel catalog marketplace property values'),
        v.metadata({ examples: [['myemail@mydomain.com']] }),
      ),
    }),
  ),
])

export type ChannelCatalogMarketplaceStringSetting = v.InferOutput<
  typeof ChannelCatalogMarketplaceStringSettingSchema
>

export const ChannelCatalogProductByChannelCatalogRequestSchema = v.object({
  channelCatalogIds: v.pipe(
    v.array(BeezUPCommonChannelCatalogIdSchema),
    v.description('The list of channel catalog identifier'),
  ),
  productId: BeezUPCommonProductIdSchema,
  storeId: BeezUPCommonStoreIdSchema,
})

export type ChannelCatalogProductByChannelCatalogRequest = v.InferOutput<
  typeof ChannelCatalogProductByChannelCatalogRequestSchema
>

export const LinksDisableChannelCatalogProductLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/products/578419df-1bbf-41a6-96fa-862e42182b67/disable',
          method: 'POST',
        },
      ],
    }),
  ),
])

export type LinksDisableChannelCatalogProductLink = v.InferOutput<
  typeof LinksDisableChannelCatalogProductLinkSchema
>

export const LinksOverrideChannelCatalogProductValuesLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/products/578419df-1bbf-41a6-96fa-862e42182b67/overrides',
          method: 'POST',
        },
      ],
    }),
  ),
])

export type LinksOverrideChannelCatalogProductValuesLink = v.InferOutput<
  typeof LinksOverrideChannelCatalogProductValuesLinkSchema
>

export const LinksReenableChannelCatalogProductLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/products/578419df-1bbf-41a6-96fa-862e42182b67/reenable',
          method: 'POST',
        },
      ],
    }),
  ),
])

export type LinksReenableChannelCatalogProductLink = v.InferOutput<
  typeof LinksReenableChannelCatalogProductLinkSchema
>

export const LinksGetChannelCatalogProductInfoLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/products/578419df-1bbf-41a6-96fa-862e42182b67',
          method: 'GET',
        },
      ],
    }),
  ),
])

export type LinksGetChannelCatalogProductInfoLink = v.InferOutput<
  typeof LinksGetChannelCatalogProductInfoLinkSchema
>

export const ChannelCatalogProductInfoLinksSchema = v.pipe(
  v.object({
    disable: v.optional(LinksDisableChannelCatalogProductLinkSchema),
    override: LinksOverrideChannelCatalogProductValuesLinkSchema,
    reenable: v.optional(LinksReenableChannelCatalogProductLinkSchema),
    self: LinksGetChannelCatalogProductInfoLinkSchema,
  }),
  v.description('Indicates the differents actions you can do on a channel product'),
)

export type ChannelCatalogProductInfoLinks = v.InferOutput<
  typeof ChannelCatalogProductInfoLinksSchema
>

export const ProductOverrideWithCatalogValueSchema = v.object({
  catalogValue: v.optional(
    v.pipe(
      v.string(),
      v.description('The catalog product value'),
      v.metadata({ examples: ['Sony'] }),
    ),
  ),
  override: v.pipe(
    v.string(),
    v.description('The overridden product value'),
    v.metadata({ examples: ['Sony bravia'] }),
  ),
})

export type ProductOverrideWithCatalogValue = v.InferOutput<
  typeof ProductOverrideWithCatalogValueSchema
>

export const ProductOverridesWithCatalogValuesSchema = v.pipe(
  v.record(v.string(), ProductOverrideWithCatalogValueSchema),
  v.description('The key is the channel column identifier'),
  v.metadata({
    examples: [
      {
        '0EA21509-1141-57BD-B679-371BC98B2ADA': {
          catalogValue: 'http://www.toto.com/thing/images/cache/ldldld.jpg',
          override: 'http://www.blalbla.nl/images/cache/ldldld.jpg',
        },
        '2A77749D-0AAB-5245-89B5-6A1A4E06DACA': {
          catalogValue: 'http://www.toto.com/thing/images/cache/dldldl.jpg',
          override: 'http://www.blalbla.nl/images/cache/dldldl.jpg',
        },
        '54B3B3CB-5CA5-5471-9DAE-5310C032059A': {
          catalogValue: 'http://www.toto.com/thing/cache/dlmdl.jpg',
          override: 'http://www.blalbla.nl/images/cache/dlmdl.jpg',
        },
        '57F70E81-E4F2-5034-BC65-E1D5C48EBEDA': { catalogValue: 'Sony', override: 'Sony bravia' },
        '8a76f06a-fefc-4c0d-bcfe-b210f1482977': { catalogValue: 'x235', override: '3563' },
        'B7B79A0B-A8DE-54DA-964C-E2704DF3738A': {
          catalogValue: 'x_ezlSHBELNL56',
          override: 'SHBELNL56',
        },
      },
    ],
  }),
)

export type ProductOverridesWithCatalogValues = v.InferOutput<
  typeof ProductOverridesWithCatalogValuesSchema
>

export const ChannelCatalogProductInfoSchema = v.intersect([
  BeezUPCommonProductBasicInfoSchema,
  v.pipe(
    v.pipe(
      v.looseObject({
        disabled: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Indicates if the product has been disabled or not'),
          v.metadata({ examples: ['false'] }),
        ),
        excluded: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Indicates if the product has been excluded by a exclusion filter'),
          v.metadata({ examples: ['true'] }),
        ),
        excludedBy: v.optional(
          v.pipe(
            v.array(ExclusionFilterNameSchema),
            v.metadata({ examples: [['Exclude sony products']] }),
          ),
        ),
        links: ChannelCatalogProductInfoLinksSchema,
        overrides: ProductOverridesWithCatalogValuesSchema,
        uncategorized: v.pipe(
          v.boolean(),
          v.description(
            "Indicates if the product's category has been NOT mapped to a channel category",
          ),
          v.metadata({ examples: ['true'] }),
        ),
      }),
      v.check((input) => ['productId', 'productExists'].every((key) => key in input)),
    ),
    v.description('The channel catalog product information'),
  ),
])

export type ChannelCatalogProductInfo = v.InferOutput<typeof ChannelCatalogProductInfoSchema>

export const ChannelCatalogProductByChannelCatalogResponseSchema = v.partial(
  v.object({
    channelCatalogs: v.pipe(
      v.record(v.string(), ChannelCatalogProductInfoSchema),
      v.description(
        'The channel catalog product by channel catalog. The key is the channel catalog identifier',
      ),
    ),
  }),
)

export type ChannelCatalogProductByChannelCatalogResponse = v.InferOutput<
  typeof ChannelCatalogProductByChannelCatalogResponseSchema
>

export const ChannelCatalogProductFiltersSchema = v.partial(
  v.object({
    additionalProductFilters: BeezUPCommonAdditionalProductFiltersSchema,
    catalogEans: v.pipe(
      v.array(v.string()),
      v.description('The catalog product EAN filter (multiple values)'),
    ),
    catalogMpns: v.pipe(
      v.array(v.string()),
      v.description('The catalog product MPN filter (multiple values)'),
    ),
    catalogSkus: v.pipe(
      v.array(v.string()),
      v.description('The catalog product SKU filter (multiple values)'),
    ),
    channelEans: v.pipe(
      v.array(v.string()),
      v.description('The channel product EAN filter (multiple values)'),
    ),
    channelMpns: v.pipe(
      v.array(v.string()),
      v.description('The channel product MPN filter (multiple values)'),
    ),
    channelSkus: v.pipe(
      v.array(v.string()),
      v.description('The channel product SKU filter (multiple values)'),
    ),
    title: v.pipe(
      v.string(),
      v.description('The product title filter'),
      v.metadata({ examples: ['Refrigérateur'] }),
    ),
  }),
)

export type ChannelCatalogProductFilters = v.InferOutput<typeof ChannelCatalogProductFiltersSchema>

export const LinksExportChannelCatalogProductInfoListLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/products/export',
          method: 'POST',
          parameters: { format: { in: 'query', required: true, type: 'string', value: 'csv' } },
        },
      ],
    }),
  ),
])

export type LinksExportChannelCatalogProductInfoListLink = v.InferOutput<
  typeof LinksExportChannelCatalogProductInfoListLinkSchema
>

export const ChannelCatalogProductInfoListLinksSchema = v.object({
  export: v.optional(LinksExportChannelCatalogProductInfoListLinkSchema),
  self: LinksGetChannelCatalogProductInfoListLinkSchema,
})

export type ChannelCatalogProductInfoListLinks = v.InferOutput<
  typeof ChannelCatalogProductInfoListLinksSchema
>

export const ChannelCatalogProductInfoListSchema = v.pipe(
  v.object({
    links: ChannelCatalogProductInfoListLinksSchema,
    paginationResult: BeezUPCommonPaginationResultSchema,
    productInfos: v.array(ChannelCatalogProductInfoSchema),
  }),
  v.description('The channel catalog product info list'),
)

export type ChannelCatalogProductInfoList = v.InferOutput<
  typeof ChannelCatalogProductInfoListSchema
>

export const ChannelCatalogProductsCountersSchema = v.pipe(
  v.partial(
    v.object({
      disabledProductCountExcludingUncategorized: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Disabled product count EXCLUDING uncategorized products on existing products.',
        ),
        v.metadata({ examples: ['150'] }),
      ),
      disabledProductCountIncludingUncategorized: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Disabled product count INCLUDING uncategorized products on existing products.',
        ),
        v.metadata({ examples: ['169'] }),
      ),
      excludedProductCountExcludingUncategorizedAndDisabled: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Excluded product count EXCLUDING uncategorized products AND disabled products on existing products.',
        ),
        v.metadata({ examples: ['50'] }),
      ),
      excludedProductCountIncludingUncategorizedAndDisabled: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Excluded product count INCLUDING uncategorized products AND disabled products on existing products.',
        ),
        v.metadata({ examples: ['66'] }),
      ),
      existingProductCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Imported product count currently in your catalog.'),
        v.metadata({ examples: ['1000'] }),
      ),
      uncategorizedProductCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Product count WITHOUT category mapped on existing products.'),
        v.metadata({ examples: ['250'] }),
      ),
    }),
  ),
  v.description('The channel catalog products counters. For each counter you will have a count.'),
)

export type ChannelCatalogProductsCounters = v.InferOutput<
  typeof ChannelCatalogProductsCountersSchema
>

export const ChannelCategoryChannelCodeSchema = v.pipe(
  v.string(),
  v.description('The channel category channel code identifier'),
  v.metadata({ examples: ['1342'] }),
)

export type ChannelCategoryChannelCode = v.InferOutput<typeof ChannelCategoryChannelCodeSchema>

export const ChannelColumnDescriptionSchema = v.pipe(
  v.string(),
  v.description('The channel column description'),
  v.metadata({
    examples: [
      'Please enter the base prices (price per unit) according to <a href="http://www.gesetze-im-internet.de/pangv/__2.html">Article PAngV</a>',
    ],
  }),
)

export type ChannelColumnDescription = v.InferOutput<typeof ChannelColumnDescriptionSchema>

export const ChannelColumnConfigurationSchema = v.pipe(
  v.object({
    beezUPColumnName: v.optional(BeezUPCommonBeezUPColumnNameSchema),
    columnDataType: BeezUPCommonColumnDataTypeSchema,
    columnImportance: BeezUPCommonColumnImportanceSchema,
  }),
  v.description(
    'The channel column configuration. The BeezUP Column Name is optional. If the BeezUP column is mapped we will indicate the data type and column importance of the BeezUP column.',
  ),
)

export type ChannelColumnConfiguration = v.InferOutput<typeof ChannelColumnConfigurationSchema>

export const ChannelColumnRestrictedValuesSchema = v.pipe(
  v.record(v.string(), v.string()),
  v.description(
    'The restricted values. The key will be the restricted value identifier (format:guid) and the value will be the restriced value\n',
  ),
)

export type ChannelColumnRestrictedValues = v.InferOutput<
  typeof ChannelColumnRestrictedValuesSchema
>

export const ChannelColumnShowInMappingSchema = v.pipe(
  v.boolean(),
  v.description('Indicates if this column must shown in the mapping page or not'),
  v.metadata({ examples: ['true'] }),
)

export type ChannelColumnShowInMapping = v.InferOutput<typeof ChannelColumnShowInMappingSchema>

export const ChannelCategoryColumnOverrideSchema = v.object({
  channelColumnDescription: v.optional(ChannelColumnDescriptionSchema),
  channelColumnId: BeezUPCommonChannelColumnIdSchema,
  channelColumnName: BeezUPCommonChannelColumnNameSchema,
  configuration: ChannelColumnConfigurationSchema,
  restrictedValues: v.optional(ChannelColumnRestrictedValuesSchema),
  showInMapping: ChannelColumnShowInMappingSchema,
})

export type ChannelCategoryColumnOverride = v.InferOutput<
  typeof ChannelCategoryColumnOverrideSchema
>

export const ChannelCategoryColumnOverridesSchema = v.pipe(
  v.record(v.string(), ChannelCategoryColumnOverrideSchema),
  v.description('The channel category column overrides'),
)

export type ChannelCategoryColumnOverrides = v.InferOutput<
  typeof ChannelCategoryColumnOverridesSchema
>

export const ChannelCategoryDefaultCostSchema = v.pipe(
  v.number(),
  v.description('The default cost on this channel category'),
  v.metadata({ examples: ['10.42'] }),
)

export type ChannelCategoryDefaultCost = v.InferOutput<typeof ChannelCategoryDefaultCostSchema>

export const ChannelCategoryLevelSchema = v.pipe(
  v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
    v.minValue(1),
    v.maxValue(9),
  ),
  v.description('The channel category level starting from 1'),
  v.metadata({ examples: ['3'] }),
)

export type ChannelCategoryLevel = v.InferOutput<typeof ChannelCategoryLevelSchema>

export const ChannelCategorySchema = v.pipe(
  v.object({
    channelCategoryChannelCode: v.optional(ChannelCategoryChannelCodeSchema),
    channelCategoryColumnOverrides: v.optional(ChannelCategoryColumnOverridesSchema),
    channelCategoryDefaultCost: v.optional(ChannelCategoryDefaultCostSchema),
    channelCategoryId: BeezUPCommonChannelCategoryIdSchema,
    channelCategoryLevel: ChannelCategoryLevelSchema,
    channelCategoryPath: BeezUPCommonChannelCategoryPathSchema,
  }),
  v.description('The channel category'),
)

export type ChannelCategory = v.InferOutput<typeof ChannelCategorySchema>

export const ChannelColumnSchema = v.pipe(
  v.object({
    channelColumnDescription: v.optional(ChannelColumnDescriptionSchema),
    channelColumnId: BeezUPCommonChannelColumnIdSchema,
    channelColumnName: BeezUPCommonChannelColumnNameSchema,
    configuration: ChannelColumnConfigurationSchema,
    position: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The position of the column starting from 1'),
      v.metadata({ examples: ['1'] }),
    ),
    restrictedValues: v.optional(ChannelColumnRestrictedValuesSchema),
    showInMapping: ChannelColumnShowInMappingSchema,
  }),
  v.description('The channel column'),
)

export type ChannelColumn = v.InferOutput<typeof ChannelColumnSchema>

export const ChannelFirstLevelCategorySchema = v.pipe(
  v.object({
    channelCategoryChannelCode: v.optional(ChannelCategoryChannelCodeSchema),
    channelCategoryColumnOverrides: v.optional(ChannelCategoryColumnOverridesSchema),
    channelCategoryDefaultCost: v.optional(ChannelCategoryDefaultCostSchema),
    channelCategoryId: BeezUPCommonChannelCategoryIdSchema,
    channelCategoryLevel: ChannelCategoryLevelSchema,
    channelCategoryName: v.pipe(
      v.string(),
      v.description('The channel category name'),
      v.metadata({ examples: ['Clothing'] }),
    ),
    subCategories: v.optional(v.array(ChannelCategorySchema)),
  }),
  v.description('The first level category with his sub categories'),
)

export type ChannelFirstLevelCategory = v.InferOutput<typeof ChannelFirstLevelCategorySchema>

export const LinksGetChannelInfoLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [{ href: '/v2/user/channels/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0', method: 'GET' }],
    }),
  ),
])

export type LinksGetChannelInfoLink = v.InferOutput<typeof LinksGetChannelInfoLinkSchema>

export const ChannelHeaderLinksSchema = v.pipe(
  v.partial(v.object({ self: LinksGetChannelInfoLinkSchema })),
  v.description('The links related to an available channel'),
)

export type ChannelHeaderLinks = v.InferOutput<typeof ChannelHeaderLinksSchema>

export const ChannelHeaderSchema = v.pipe(
  v.object({
    channelId: BeezUPCommonChannelIdSchema,
    channelLogoUrl: BeezUPCommonHttpUrlSchema,
    channelName: BeezUPCommonChannelNameSchema,
    links: ChannelHeaderLinksSchema,
    types: v.pipe(
      v.array(v.string()),
      v.description('The type list related to a channel'),
      v.metadata({ examples: [['Marketplace']] }),
    ),
  }),
  v.description('The available channel'),
)

export type ChannelHeader = v.InferOutput<typeof ChannelHeaderSchema>

export const ChannelInfoSchema = v.object({
  beezUPOffer: v.optional(
    v.pipe(
      v.string(),
      v.description('Indicate the BeezUP offer'),
      v.metadata({ examples: ['First month free'] }),
    ),
  ),
  channelDescription: v.optional(
    v.pipe(
      v.string(),
      v.description('Indicae a description to the channel'),
      v.metadata({
        examples: [
          'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Mollitia dolorum, animi voluptatibus maiores, assumenda maxime illum, labore quae quas ducimus laudantium provident veritatis doloremque dignissimos eum. Error magni illum autem.',
        ],
      }),
    ),
  ),
  channelId: BeezUPCommonChannelIdSchema,
  channelLogoUrl: v.optional(BeezUPCommonHttpUrlSchema),
  channelName: BeezUPCommonChannelNameSchema,
  details: v.optional(
    v.partial(
      v.object({
        businessModel: v.pipe(
          v.string(),
          v.description('The business model of the channel'),
          v.metadata({ examples: ['CPC'] }),
        ),
        category: v.pipe(
          v.string(),
          v.description('The channel category'),
          v.metadata({ examples: ['NULL'] }),
        ),
        channelType: v.pipe(
          v.string(),
          v.description('The channel type'),
          v.metadata({ examples: ['Comparator'] }),
        ),
        costs: v.pipe(
          v.string(),
          v.description("The cost's description of the channel"),
          v.metadata({ examples: ['CPC variation from 0.10€ to 0.20€'] }),
        ),
        homeUrl: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description('The home url of the channel'),
          v.metadata({ examples: ['http://www.achetezfacile.com'] }),
        ),
        subscriptionLink: v.pipe(
          v.string(),
          v.description('The subscription link to the channel'),
          v.metadata({ examples: ['By Email at : stephanie.gregis@m6.fr\n'] }),
        ),
        trackingType: v.pipe(
          v.string(),
          v.description('The tracking type'),
          v.metadata({ examples: ['Redirect'] }),
        ),
      }),
    ),
  ),
  keyNumbers: v.optional(
    v.partial(
      v.object({
        categories: v.pipe(
          v.string(),
          v.description('The estimated category count of the channel'),
          v.metadata({ examples: ['NC'] }),
        ),
        products: v.pipe(
          v.string(),
          v.description('The estimated product count of the channel'),
          v.metadata({ examples: ['1M'] }),
        ),
        stores: v.pipe(
          v.string(),
          v.description('The estimated store count of the channel'),
          v.metadata({ examples: ['3000'] }),
        ),
        viewsPerMonth: v.pipe(
          v.string(),
          v.description('The estimated view count per month of the channel'),
          v.metadata({ examples: ['3M'] }),
        ),
      }),
    ),
  ),
  salesContact: v.optional(
    v.partial(
      v.object({
        email: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('Indicate the sales contact email'),
          v.metadata({ examples: ['stephanie.gregis@m6.fr'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Indicate the BeezUP offer'),
          v.metadata({ examples: ['Stéphanie Gregis'] }),
        ),
        phoneNumber: v.pipe(
          v.string(),
          v.description('The sales contact phone number'),
          v.metadata({ examples: ['0033 6 08 87 85 45'] }),
        ),
      }),
    ),
  ),
  technicalContact: v.optional(
    v.partial(
      v.object({
        email: v.pipe(
          v.string(),
          v.description('The technical contact email'),
          v.metadata({ examples: ['pierre.guedon@m6.fr'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The technical contact name'),
          v.metadata({ examples: ['Pierre Guédon'] }),
        ),
        phoneNumber: v.pipe(
          v.string(),
          v.description('The technical contact phone number'),
          v.metadata({ examples: ['NC'] }),
        ),
      }),
    ),
  ),
})

export type ChannelInfo = v.InferOutput<typeof ChannelInfoSchema>

export const ChannelRootCategorySchema = v.pipe(
  v.object({ firstLevelCategories: v.array(ChannelFirstLevelCategorySchema) }),
  v.description('Get channel first level category list'),
)

export type ChannelRootCategory = v.InferOutput<typeof ChannelRootCategorySchema>

export const ClearMerchantOrderInfoListRequestSchema = v.object({
  orders: v.pipe(
    v.pipe(
      v.array(OrderIdentifierSchema),
      v.minLength(1),
      v.maxLength(100),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.metadata({
      examples: [
        [
          { accountId: '1234', beezUPOrderId: '0', marketplaceTechnicalCode: 'Amazon' },
          { accountId: '5678', beezUPOrderId: '0', marketplaceTechnicalCode: 'Amazon' },
          { accountId: '9876', beezUPOrderId: '0', marketplaceTechnicalCode: 'Ebay' },
        ],
      ],
    }),
  ),
})

export type ClearMerchantOrderInfoListRequest = v.InferOutput<
  typeof ClearMerchantOrderInfoListRequestSchema
>

export const ClickIncludedAndAdditionalClickPriceSchema = v.partial(
  v.object({
    additionalClickPrice: v.pipe(v.number(), v.description('The additional click price')),
    clickIncluded: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The click included'),
    ),
  }),
)

export type ClickIncludedAndAdditionalClickPrice = v.InferOutput<
  typeof ClickIncludedAndAdditionalClickPriceSchema
>

export const ClickIncludedAndVariablePriceSchema = v.partial(
  v.object({
    clickIncluded: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Click included'),
    ),
    variablePrice: v.pipe(v.number(), v.description('The pricing applied for this range')),
  }),
)

export type ClickIncludedAndVariablePrice = v.InferOutput<
  typeof ClickIncludedAndVariablePriceSchema
>

export const ProductValuesSchema = v.pipe(
  v.record(v.string(), v.string()),
  v.description('The key is the column identifier'),
  v.metadata({
    examples: [
      {
        '012929c0-e78b-462a-a96e-25c061575385':
          'http://media.conforama.fr/Medias/500000/80000/5000/500/10/G_585511_A.jpg',
        '46602e10-bc45-4944-a440-63d5f7ece1f8': '42',
        '68082b11-4ffd-4bec-964a-465a471c7d37': 'SKU1234',
        'b6d74510-41ce-42ec-947a-0bdf62e9beee': 'Refrigerateur',
        'ba270fa0-8482-46be-905a-cae4ca746b92':
          'http://www.conforama.fr/gros-electromenager/encastrable/refrigerateur-encastrable/refrigerateur-combine-161-litres-far-r5115s/p/585511',
      },
    ],
  }),
)

export type ProductValues = v.InferOutput<typeof ProductValuesSchema>

export const ComputeExpressionRequestSchema = v.pipe(
  v.object({ encryptedExpression: EncryptedExpressionSchema, productValues: ProductValuesSchema }),
  v.description(
    'The request message to compute an expression based on the provided product values',
  ),
)

export type ComputeExpressionRequest = v.InferOutput<typeof ComputeExpressionRequestSchema>

export const ConfigureAutoImportIntervalRequestSchema = v.pipe(
  v.object({
    interval: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /(00:1[5-9])|(00:[2-5][0-9])|(0[1-9]:[0-5][0-9])|(1[0-9]:[0-5][0-9])|(2[0-3]:[0-5][0-9])/,
        ),
      ),
      v.description('Indicate the interval in time span. (i.e. "04:00:00" for every 4 hours)'),
      v.metadata({ examples: ['04:00:00'] }),
    ),
  }),
  v.description('The message request to configure the auto import interval'),
)

export type ConfigureAutoImportIntervalRequest = v.InferOutput<
  typeof ConfigureAutoImportIntervalRequestSchema
>

export const ConfigureAutomaticTransitionRequestSchema = v.object({
  automaticTransitions: v.array(AutomaticTransitionSchema),
})

export type ConfigureAutomaticTransitionRequest = v.InferOutput<
  typeof ConfigureAutomaticTransitionRequestSchema
>

export const ConfigureCatalogColumnCatalogRequestSchema = v.pipe(
  v.object({ catalogColumn: CatalogColumnSchema }),
  v.description('The request to configure a catalog column'),
)

export type ConfigureCatalogColumnCatalogRequest = v.InferOutput<
  typeof ConfigureCatalogColumnCatalogRequestSchema
>

export const ConfigureCategoryRequestSchema = v.pipe(
  v.object({
    channelCatalogCategories: v.array(ChannelCatalogCategoryConfigurationSchema),
    overrideSubCategoryMappings: v.pipe(
      v.boolean(),
      v.description(
        'Great feature! In case of mapping to parent channel category, you can ask to override the mapping of all sub channel category to this catalog category path',
      ),
      v.metadata({ examples: ['true'] }),
    ),
  }),
  v.description(
    'The request message to make a mapping between catalog category path and a channel category path',
  ),
)

export type ConfigureCategoryRequest = v.InferOutput<typeof ConfigureCategoryRequestSchema>

export const ConsumptionAvailabilityStatusSchema = v.pipe(
  v.picklist(['Available', 'Degraded', 'Unavailable']),
  v.description('The subscription consumption status'),
)

export type ConsumptionAvailabilityStatus = v.InferOutput<
  typeof ConsumptionAvailabilityStatusSchema
>

export const ContractBillingPeriodInfoSchema = v.pipe(
  v.partial(
    v.object({
      amountBillingPeriodDiscount: v.pipe(
        v.number(),
        v.description('The amount discounted related to the billing period'),
        v.metadata({ examples: ['20.0'] }),
      ),
      billingPeriodInMonth: BillingPeriodInMonthSchema,
      billingPeriodPercentDiscount: v.pipe(
        v.number(),
        v.description('The discount percent related to the billing period'),
        v.metadata({ examples: ['10.0'] }),
      ),
    }),
  ),
  v.description('Describe the billing period information related to the offer.'),
)

export type ContractBillingPeriodInfo = v.InferOutput<typeof ContractBillingPeriodInfoSchema>

export const ContractBonusInfoSchema = v.pipe(
  v.object({ bonuses: v.array(BonusInfoSchema) }),
  v.description('Describe the bonus information related to your current contract.'),
)

export type ContractBonusInfo = v.InferOutput<typeof ContractBonusInfoSchema>

export const ContractClickInfoSchema = v.pipe(
  v.partial(
    v.object({
      additionalClickPrice: v.pipe(
        v.number(),
        v.description('The addition click price in the offer'),
        v.metadata({ examples: ['0.001'] }),
      ),
      clickIncluded: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The click included in the offer'),
        v.metadata({ examples: ['5000'] }),
      ),
      initialOfferClickIncluded: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The click included in your current contract'),
        v.metadata({ examples: ['5000'] }),
      ),
    }),
  ),
  v.description('Describe the click information related to the offer.'),
)

export type ContractClickInfo = v.InferOutput<typeof ContractClickInfoSchema>

export const CouponOfferCodeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
  ),
  v.description('Your special coupon offer identifier'),
  v.metadata({ examples: ['04efc310-bc25-4710-a83a-faf200284fe5'] }),
)

export type CouponOfferCode = v.InferOutput<typeof CouponOfferCodeSchema>

export const PaymentMethodSchema = v.pipe(
  v.optional(
    v.picklist(['Transfer', 'Debit', 'Paypal', 'Check', 'CreditNote', 'Loss', 'OnlinePayment']),
    'OnlinePayment',
  ),
  v.description('Payment method'),
)

export type PaymentMethod = v.InferOutput<typeof PaymentMethodSchema>

export const FixedAndVariableClickModelInfoSchema = v.pipe(
  v.object({
    clickIncludedAndAdditionalClickPrices: v.array(ClickIncludedAndAdditionalClickPriceSchema),
  }),
  v.description('Internal usage: Old offer type. Describe the fix and variable model information'),
)

export type FixedAndVariableClickModelInfo = v.InferOutput<
  typeof FixedAndVariableClickModelInfoSchema
>

export const OfferIdSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647), v.minValue(1)),
  v.description('The offer id based on /offers. Not a free offer of course.'),
  v.metadata({ examples: ['1'] }),
)

export type OfferId = v.InferOutput<typeof OfferIdSchema>

export const VariableModelInfoSchema = v.pipe(
  v.object({
    clickIncludedAndVariablePrices: v.pipe(
      v.array(ClickIncludedAndVariablePriceSchema),
      v.description('Click included with variable pricing information'),
    ),
    overflowClickCount: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The overflow click count'),
    ),
    overflowClickPrice: v.pipe(v.number(), v.description('The overflow click price')),
  }),
  v.description('Internal usage: Old offer type. Describe the fix and variable model information'),
)

export type VariableModelInfo = v.InferOutput<typeof VariableModelInfoSchema>

export const ContractCommitmentInfoSchema = v.pipe(
  v.partial(
    v.object({
      commercialCreatorUserId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        v.description('The commercial that is responsible of the creation of your account'),
        v.metadata({ examples: ['6e07814d-26a9-494b-91b2-e5ed0b9aba8c'] }),
      ),
      commercialUserId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        v.description('Your current commercial user id'),
        v.metadata({ examples: ['0ddc2b79-10fe-4071-8161-42faa897082f'] }),
      ),
      commitmentCalculatedFinishDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('The commitment end date related to the offer'),
        v.metadata({ examples: ['2017-06-02'] }),
      ),
      commitmentPeriodInMonth: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The commitment period in month related to the offer'),
        v.metadata({ examples: ['1'] }),
      ),
      contractType: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Internal usage: Old offer type. Your contract type'),
        v.metadata({ examples: ['1234'] }),
      ),
      couponOfferCode: CouponOfferCodeSchema,
      currentContractId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        v.description('Your current contract id'),
        v.metadata({ examples: ['dce56457-aa23-478d-8d76-b56eb9be799f'] }),
      ),
      currentContractTerminationDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('The current contract termination date'),
        v.metadata({ examples: ['2017-06-02'] }),
      ),
      currentCustomerPaymentMethod: PaymentMethodSchema,
      fixedAndVariableClickInfo: FixedAndVariableClickModelInfoSchema,
      isCustomerWantsToTerminateHisContract: v.pipe(
        v.boolean(),
        v.description("If true, this means you want to leave us and that's sad... :'-("),
        v.metadata({ examples: ['false'] }),
      ),
      isModelMustBeTransmittedInNewContract: v.pipe(
        v.boolean(),
        v.description(
          'Internal usage: Old offer type. Is the current contract model needs to be converted into a new contract type',
        ),
        v.metadata({ examples: ['false'] }),
      ),
      minBillingPeriodInMonths: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The minimum billing period in month authorized for this offer.'),
        v.metadata({ examples: ['1'] }),
      ),
      model: v.pipe(
        v.string(),
        v.description('Interal usage: Old offer type. The model description'),
        v.metadata({ examples: ['BLABLA'] }),
      ),
      newContractStartDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The start date related to the offer'),
        v.metadata({ examples: ['2017-05-01T13:02:24'] }),
      ),
      offerId: OfferIdSchema,
      offerName: v.pipe(
        v.string(),
        v.description('The offer Name'),
        v.metadata({ examples: ['Premium'] }),
      ),
      paymentDelayInDays: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The payment delay in days related to the offer'),
        v.metadata({ examples: ['1'] }),
      ),
      paymentMethodAuthorized: PaymentMethodSchema,
      requestedPaymentMethod: PaymentMethodSchema,
      trialPeriodFinishDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('The trial period end date related to the offer'),
      ),
      trialPeriodInMonth: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The trial period in month related to the offer'),
        v.metadata({ examples: ['0'] }),
      ),
      variableModelInfo: VariableModelInfoSchema,
    }),
  ),
  v.description('Describe the commitment information related to the offer.'),
)

export type ContractCommitmentInfo = v.InferOutput<typeof ContractCommitmentInfoSchema>

export const PromotionalCodeValiditySchema = v.pipe(
  v.picklist(['None', 'Valid', 'Invalid', 'ExpiredOrInactive']),
  v.description('Indicate the validaty of the discount'),
  v.metadata({ examples: ['Valid'] }),
)

export type PromotionalCodeValidity = v.InferOutput<typeof PromotionalCodeValiditySchema>

export const ContractDiscountInfoSchema = v.pipe(
  v.partial(
    v.object({
      amountCodePromoDiscount: v.pipe(
        v.number(),
        v.description('The discount amount'),
        v.metadata({ examples: ['101.42'] }),
      ),
      amountCodePromoDiscountPerMonth: v.pipe(
        v.number(),
        v.description('The amount discounted per month'),
        v.metadata({ examples: ['101.42'] }),
      ),
      couponDiscountCode: v.pipe(
        v.string(),
        v.description('The discount code'),
        v.metadata({ examples: ['I-LOVE-BEEZUP'] }),
      ),
      couponDiscountId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Internal use: The discount id'),
        v.metadata({ examples: ['1'] }),
      ),
      customerHasActualDiscount: v.pipe(
        v.boolean(),
        v.description('Do you have currently a discount on your contract ?'),
        v.metadata({ examples: ['true'] }),
      ),
      discountDurationInMonth: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Duration of the discount in month'),
        v.metadata({ examples: ['1'] }),
      ),
      isCouponDiscountLinkedToCouponOffer: v.pipe(
        v.boolean(),
        v.description('Is this discount is related to a coupon offer'),
        v.metadata({ examples: ['true'] }),
      ),
      percentDiscount: v.pipe(
        v.number(),
        v.description('Percentage of the discount'),
        v.metadata({ examples: ['20.0'] }),
      ),
      promotionalCodeValidity: PromotionalCodeValiditySchema,
    }),
  ),
  v.description('Describe the discount information related to the offer.'),
)

export type ContractDiscountInfo = v.InferOutput<typeof ContractDiscountInfoSchema>

export const ContractIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
  ),
  v.description('Your contract identifier'),
  v.metadata({ examples: ['7098487a-86f6-4322-b8a5-b67f7363b3e7'] }),
)

export type ContractId = v.InferOutput<typeof ContractIdSchema>

export const StoreCountSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647), v.minValue(1)),
  v.description('The store count you want to have in your contract.'),
  v.metadata({ examples: ['1'] }),
)

export type StoreCount = v.InferOutput<typeof StoreCountSchema>

export const ContractInfoSchema = v.pipe(
  v.partial(
    v.object({
      additionalClickPrice: v.pipe(v.number(), v.description('Additional click price')),
      billingPeriodInMonth: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The billing period in month'),
      ),
      billingPeriodPercentDiscount: v.pipe(
        v.number(),
        v.description('The percent discount related to the billing period'),
      ),
      clickIncluded: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The click included'),
      ),
      commitmentCalculatedFinishUtcDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The calculated end date of commitment'),
      ),
      commitmentPeriodInMonth: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The commitment period in month'),
      ),
      contractId: ContractIdSchema,
      currencyCode: BeezUPCommonCurrencyCodeSchema,
      discountDurationInMonth: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The discount duration in month'),
      ),
      discountEndUtcDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The end of your discount'),
      ),
      fixedAndVariableClickInfo: FixedAndVariableClickModelInfoSchema,
      fixedPrice: v.pipe(v.number(), v.description('The fixed price of your contract')),
      ipUserCreation: v.pipe(
        v.string(),
        v.description('The IP of the user who creates the contract'),
      ),
      ipUserModification: v.pipe(
        v.string(),
        v.description('The IP of the user who modified the contract'),
      ),
      isCommitmentRenewalAutomatically: v.pipe(
        v.boolean(),
        v.description('Is commitment is automatically renewed'),
      ),
      isModifiableContract: v.pipe(v.boolean(), v.description('Is the contract is modifiable ?')),
      offerId: OfferIdSchema,
      offerName: v.pipe(v.string(), v.description('The offer name based on /offers')),
      percentDiscount: v.pipe(v.number(), v.description('The percent of the discount')),
      startUtcDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The start date of your contract'),
      ),
      storeCount: StoreCountSchema,
      trialPeriodInMonth: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The trial period in month'),
      ),
      variableModelInfo: VariableModelInfoSchema,
    }),
  ),
  v.description('Describe the conditions of a contract'),
)

export type ContractInfo = v.InferOutput<typeof ContractInfoSchema>

export const ContractMoneyInfoSchema = v.pipe(
  v.partial(
    v.object({
      amountExcludingTaxesAndExcludingCodePromoDiscountIncludingBillingPeriodDiscount: v.pipe(
        v.number(),
        v.description(
          'The amount excluding taxes and excluding code promo discount including billing period discount.',
        ),
      ),
      amountExcludingTaxesAndExcludingDiscounts: v.pipe(
        v.number(),
        v.description('The amount excluding taxes and excluding discounts.'),
      ),
      amountExcludingTaxesIncludingDiscounts: v.pipe(
        v.number(),
        v.description('The amount excluding taxes including discounts.'),
      ),
      amountExcludingTaxesIncludingDiscountsPerMonth: v.pipe(
        v.number(),
        v.description('The amount excluding taxes including discounts per month.'),
      ),
      amountIncludingTaxesExcludingDiscountIncludingBillingPeriodDiscount: v.pipe(
        v.number(),
        v.description(
          'The amount including taxes excluding discount including billing period discount.',
        ),
      ),
      amountIncludingTaxesIncludingDiscounts: v.pipe(
        v.number(),
        v.description('The amount including taxes including discounts.'),
      ),
      amountTaxesExcludingDiscountIncludingBillingPeriodDiscount: v.pipe(
        v.number(),
        v.description('The taxes excluding discount including billing period discount.'),
      ),
      amountTaxesIncludingDiscounts: v.pipe(
        v.number(),
        v.description('Taxes including discounts.'),
      ),
      currencyCode: BeezUPCommonCurrencyCodeSchema,
      initialOfferFixedPrice: v.pipe(v.number(), v.description('The initial offer fixed price.')),
      vatPercent: v.pipe(v.number(), v.description('The VAT percent.')),
    }),
  ),
  v.description('Describe the pricing information related to the offer.'),
)

export type ContractMoneyInfo = v.InferOutput<typeof ContractMoneyInfoSchema>

export const ContractStoreInfoSchema = v.pipe(
  v.partial(
    v.object({
      additionalStorePrice: v.pipe(v.number(), v.description('The additional store price.')),
      maxStoreCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum store count related to the offer.'),
      ),
      minStoreCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The minimum store count related to the offer.'),
      ),
      ownedStoreCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The owned store count.'),
      ),
      storeCount: StoreCountSchema,
      storeIncluded: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The store count included in the offer.'),
      ),
    }),
  ),
  v.description('Describe the store information related to the offer.'),
)

export type ContractStoreInfo = v.InferOutput<typeof ContractStoreInfoSchema>

export const ContractTerminationReasonSchema = v.pipe(
  v.string(),
  v.description('The termination reason, if your current contract is scheduled to be terminated.'),
  v.metadata({ examples: ["I'm crazy, I want to leave your splendid service..."] }),
)

export type ContractTerminationReason = v.InferOutput<typeof ContractTerminationReasonSchema>

export const ContractTerminationReasonTypeSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  v.description(
    'The contract termination reason type identifier, if your current contract is scheduled to be terminated. The value is based on the list of values /user/lov/ContractTerminationReason',
  ),
  v.metadata({ examples: ['1'] }),
)

export type ContractTerminationReasonType = v.InferOutput<
  typeof ContractTerminationReasonTypeSchema
>

export const LinksTerminateCurrentContractLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        { href: '/v2/user/customer/contracts/current/disableAutoRenewal', method: 'POST' },
      ],
    }),
  ),
])

export type LinksTerminateCurrentContractLink = v.InferOutput<
  typeof LinksTerminateCurrentContractLinkSchema
>

export const LinksReactivateCurrentContractLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        { href: '/v2/user/customer/contracts/current/reenableAutoRenewal', method: 'POST' },
      ],
    }),
  ),
])

export type LinksReactivateCurrentContractLink = v.InferOutput<
  typeof LinksReactivateCurrentContractLinkSchema
>

export const CurrentContractInfoLinksSchema = v.partial(
  v.object({
    disable: LinksTerminateCurrentContractLinkSchema,
    reenable: LinksReactivateCurrentContractLinkSchema,
  }),
)

export type CurrentContractInfoLinks = v.InferOutput<typeof CurrentContractInfoLinksSchema>

export const CurrentContractInfoSchema = v.intersect([
  ContractInfoSchema,
  v.pipe(
    v.object({ links: CurrentContractInfoLinksSchema }),
    v.description('Get the conditions of your current contract'),
  ),
])

export type CurrentContractInfo = v.InferOutput<typeof CurrentContractInfoSchema>

export const LinksCreateContractLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/customer/contracts',
          method: 'POST',
          parameters: {
            request: {
              in: 'body',
              type: 'object',
              value: {
                billingPeriodInMonth: '12',
                couponDiscountCode: 'I-LOVE-BEEZUP',
                couponOfferCode: '04efc310-bc25-4710-a83a-faf200284fe5',
                offerId: '1',
                storeCount: '1',
              },
            },
          },
        },
      ],
    }),
  ),
])

export type LinksCreateContractLink = v.InferOutput<typeof LinksCreateContractLinkSchema>

export const LinksGetContractsLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({ examples: [{ href: '/v2/user/customer/contracts', method: 'GET' }] }),
  ),
])

export type LinksGetContractsLink = v.InferOutput<typeof LinksGetContractsLinkSchema>

export const ContractsLinksSchema = v.partial(
  v.object({ create: LinksCreateContractLinkSchema, self: LinksGetContractsLinkSchema }),
)

export type ContractsLinks = v.InferOutput<typeof ContractsLinksSchema>

export const LinksDeleteNextContractLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({ examples: [{ href: '/v2/user/customer/contracts/next', method: 'DELETE' }] }),
  ),
])

export type LinksDeleteNextContractLink = v.InferOutput<typeof LinksDeleteNextContractLinkSchema>

export const NextContractInfoLinksSchema = v.partial(
  v.object({ delete: LinksDeleteNextContractLinkSchema }),
)

export type NextContractInfoLinks = v.InferOutput<typeof NextContractInfoLinksSchema>

export const NextContractInfoSchema = v.intersect([
  ContractInfoSchema,
  v.pipe(
    v.object({ links: NextContractInfoLinksSchema }),
    v.description('Get the conditions of your next contract'),
  ),
])

export type NextContractInfo = v.InferOutput<typeof NextContractInfoSchema>

export const ContractsSchema = v.object({
  current: v.optional(CurrentContractInfoSchema),
  links: ContractsLinksSchema,
  next: v.optional(NextContractInfoSchema),
})

export type Contracts = v.InferOutput<typeof ContractsSchema>

export const CopyOptimisationRequestSchema = v.pipe(
  v.object({
    channelIdSource: BeezUPCommonChannelIdSchema,
    channelIdTarget: BeezUPCommonChannelIdSchema,
    keepExistingOptimisation: v.pipe(
      v.boolean(),
      v.description('If true the existing optimisation will be kept'),
      v.metadata({ examples: ['false'] }),
    ),
  }),
  v.description('Copy the optimisation between 2 channels'),
)

export type CopyOptimisationRequest = v.InferOutput<typeof CopyOptimisationRequestSchema>

export const CopyOptimisationResponseSchema = v.pipe(
  v.object({
    catalogProductCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The catalog product count'),
      v.metadata({ examples: ['101'] }),
    ),
    channel: BeezUPCommonChannelBasicInfoSchema,
    enabledProductCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The enabled product count'),
      v.metadata({ examples: ['101'] }),
    ),
  }),
  v.description('Products optimisatisation copied'),
)

export type CopyOptimisationResponse = v.InferOutput<typeof CopyOptimisationResponseSchema>

export const CouponDiscountCodeSchema = v.pipe(
  v.string(),
  v.description('The coupon discount code'),
  v.metadata({ examples: ['I-LOVE-BEEZUP'] }),
)

export type CouponDiscountCode = v.InferOutput<typeof CouponDiscountCodeSchema>

export const OfferRequestSchema = v.object({
  billingPeriodInMonth: BillingPeriodInMonthSchema,
  couponDiscountCode: v.optional(CouponDiscountCodeSchema),
  couponOfferCode: v.optional(CouponOfferCodeSchema),
  offerId: OfferIdSchema,
  storeCount: StoreCountSchema,
})

export type OfferRequest = v.InferOutput<typeof OfferRequestSchema>

export const CreateContractSchema = OfferRequestSchema

export type CreateContract = v.InferOutput<typeof CreateContractSchema>

export const CreateContractResponseLinksSchema = v.partial(
  v.object({ contracts: LinksGetContractsLinkSchema, self: LinksCreateContractLinkSchema }),
)

export type CreateContractResponseLinks = v.InferOutput<typeof CreateContractResponseLinksSchema>

export const CreateContractResponseSchema = v.partial(
  v.object({ info: BeezUPCommonInfoSummariesSchema, links: CreateContractResponseLinksSchema }),
)

export type CreateContractResponse = v.InferOutput<typeof CreateContractResponseSchema>

export const CreateCustomColumnRequestSchema = v.pipe(
  v.object({
    displayGroupName: DisplayGroupNameSchema,
    encryptedBlocklyExpression: EncryptedBlocklyExpressionSchema,
    encryptedExpression: EncryptedExpressionSchema,
    userColumnName: UserColumNameSchema,
  }),
  v.description('The request message to create a custom column'),
)

export type CreateCustomColumnRequest = v.InferOutput<typeof CreateCustomColumnRequestSchema>

export const OptimisationActionNameSchema = v.pipe(
  v.picklist(['reenable', 'disable']),
  v.description('The optimisation action'),
  v.metadata({ examples: ['reenable'] }),
)

export type OptimisationActionName = v.InferOutput<typeof OptimisationActionNameSchema>

export const CreateRuleRequestSchema = v.object({
  endUtcDate: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The end validity utc date of the rule'),
      v.metadata({ examples: ['2017-09-30T10:42:40.001Z'] }),
    ),
  ),
  optimisationActionName: OptimisationActionNameSchema,
  reportFilterId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
    v.description('The report filter to use for the rule'),
    v.metadata({ examples: ['fb19c53c-2f63-4262-9d94-2d7faa500acd'] }),
  ),
  ruleName: v.pipe(
    v.string(),
    v.description('The name of the rule'),
    v.metadata({ examples: ['My rule'] }),
  ),
  startUtcDate: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The start validity utc date of the rule'),
      v.metadata({ examples: ['2016-08-29T09:12:33.001Z'] }),
    ),
  ),
})

export type CreateRuleRequest = v.InferOutput<typeof CreateRuleRequestSchema>

export const StoreCountryIsoCodeAlpha3Schema = v.pipe(
  v.string(),
  v.description('The country iso code alpha 3 based on the list of values /user/lov/StoreCountry'),
  v.metadata({ examples: ['DEU'] }),
)

export type StoreCountryIsoCodeAlpha3 = v.InferOutput<typeof StoreCountryIsoCodeAlpha3Schema>

export const StoreNameSchema = v.pipe(
  v.string(),
  v.description('The store name. Must be unique.'),
  v.metadata({ examples: ['My Store'] }),
)

export type StoreName = v.InferOutput<typeof StoreNameSchema>

export const StoreSectorSchema = v.pipe(
  v.string(),
  v.description("The store's sector based on the list of values /user/lov/ParamSector"),
  v.metadata({ examples: ['ANIMALERIE'] }),
)

export type StoreSector = v.InferOutput<typeof StoreSectorSchema>

export const StoreSectorsSchema = v.pipe(
  v.array(StoreSectorSchema),
  v.description("The store's sectors based on the list of values /user/lov/ParamSector"),
  v.metadata({ examples: [['ANIMALERIE', 'AUTOMOTO']] }),
)

export type StoreSectors = v.InferOutput<typeof StoreSectorsSchema>

export const StoreUrlSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/)),
  v.description('The url of your store'),
  v.metadata({ examples: ['http://www.mystore.com'] }),
)

export type StoreUrl = v.InferOutput<typeof StoreUrlSchema>

export const CreateStoreRequestSchema = v.pipe(
  v.object({
    countryIsoCodeAlpha3: StoreCountryIsoCodeAlpha3Schema,
    id: v.optional(BeezUPCommonStoreIdSchema),
    name: StoreNameSchema,
    sectors: StoreSectorsSchema,
    url: StoreUrlSchema,
  }),
  v.description(
    'The request to create a store. The store identifier is optional, if null it will be automatically computed.',
  ),
)

export type CreateStoreRequest = v.InferOutput<typeof CreateStoreRequestSchema>

export const SubscriptionMerchantApplicationNameSchema = v.pipe(
  v.string(),
  v.description('The name of your application'),
  v.metadata({ examples: ['MyApp'] }),
)

export type SubscriptionMerchantApplicationName = v.InferOutput<
  typeof SubscriptionMerchantApplicationNameSchema
>

export const SubscriptionMerchantApplicationVersionSchema = v.pipe(
  v.optional(v.string(), '1.0'),
  v.description('The version of your application'),
  v.metadata({ examples: ['1.0'] }),
)

export type SubscriptionMerchantApplicationVersion = v.InferOutput<
  typeof SubscriptionMerchantApplicationVersionSchema
>

export const EmailSchema = v.pipe(
  v.pipe(v.string(), v.email(), v.regex(/^(.+)@(.+)$/)),
  v.description('The email'),
  v.metadata({ examples: ['paulsimon@mysupercompany.com'] }),
)

export type Email = v.InferOutput<typeof EmailSchema>

export const SubscriptionNameSchema = v.pipe(
  v.string(),
  v.description('The subscription name you want to use'),
  v.metadata({ examples: ['MySubscriptionName'] }),
)

export type SubscriptionName = v.InferOutput<typeof SubscriptionNameSchema>

export const HttpUrlSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/)),
  v.description(
    'The URL <a href="https://en.wikipedia.org/wiki/URL">https://en.wikipedia.org/wiki/URL</a>',
  ),
  v.metadata({ examples: ['http://www.mydomain.com'] }),
)

export type HttpUrl = v.InferOutput<typeof HttpUrlSchema>

export const CreateSubscriptionRequestSchema = v.object({
  merchantApplicationName: SubscriptionMerchantApplicationNameSchema,
  merchantApplicationVersion: SubscriptionMerchantApplicationVersionSchema,
  merchantEmailAlert: v.optional(EmailSchema),
  name: SubscriptionNameSchema,
  targetUrl: HttpUrlSchema,
})

export type CreateSubscriptionRequest = v.InferOutput<typeof CreateSubscriptionRequestSchema>

export const ExpirationMonthSchema = v.pipe(
  v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
    v.minValue(1),
    v.maxValue(12),
  ),
  v.description('Expiration Month'),
  v.metadata({ examples: ['12'] }),
)

export type ExpirationMonth = v.InferOutput<typeof ExpirationMonthSchema>

export const ExpirationYearSchema = v.pipe(
  v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
    v.minValue(2017),
    v.maxValue(9000),
  ),
  v.description('Expiration Year'),
  v.metadata({ examples: ['2017'] }),
)

export type ExpirationYear = v.InferOutput<typeof ExpirationYearSchema>

export const CreditCardInfoSchema = v.object({
  cardNumber: CardNumberSchema,
  cardVerificationCode: CardVerificationCodeSchema,
  expirationMonth: ExpirationMonthSchema,
  expirationYear: ExpirationYearSchema,
})

export type CreditCardInfo = v.InferOutput<typeof CreditCardInfoSchema>

export const CreditCardInfoWithCardTypeSchema = v.object({
  cardNumber: CardNumberSchema,
  cardType: v.pipe(
    v.string(),
    v.description('Your credit card type. Example: VISA, MasterCard, etc...'),
    v.metadata({ examples: ['VISA'] }),
  ),
  expirationMonth: ExpirationMonthSchema,
  expirationYear: ExpirationYearSchema,
})

export type CreditCardInfoWithCardType = v.InferOutput<typeof CreditCardInfoWithCardTypeSchema>

export const CreditCardInfoResponseLinksSchema = v.pipe(
  v.object({
    saveCreditCardInfo: LinksSaveCreditCardInfoLinkSchema,
    self: LinksGetCreditCardInfoLinkSchema,
  }),
  v.description('The different actions you can make on this offer'),
)

export type CreditCardInfoResponseLinks = v.InferOutput<typeof CreditCardInfoResponseLinksSchema>

export const CreditCardInfoResponseSchema = v.object({
  creditCardInfo: v.optional(CreditCardInfoWithCardTypeSchema),
  currentPaymentMethod: PaymentMethodSchema,
  info: v.optional(BeezUPCommonInfoSummariesSchema),
  links: CreditCardInfoResponseLinksSchema,
})

export type CreditCardInfoResponse = v.InferOutput<typeof CreditCardInfoResponseSchema>

export const CultureNameSchema = v.pipe(
  v.string(),
  v.description('If the error is translated, the culture name will be indicated'),
  v.metadata({ examples: ['en'] }),
)

export type CultureName = v.InferOutput<typeof CultureNameSchema>

export const CurrencyCodeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[A-Z]{3}$/)),
  v.description(
    'The currency code <a href="https://en.wikipedia.org/wiki/ISO_4217">(ISO 4217)</a>\n',
  ),
  v.metadata({ examples: ['EUR'] }),
)

export type CurrencyCode = v.InferOutput<typeof CurrencyCodeSchema>

export const LinksCatalogDeleteCustomColumnLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/customColumns/5b56bb78-bc0b-485e-abd8-8db7eed995cb',
          method: 'DELETE',
        },
      ],
    }),
  ),
])

export type LinksCatalogDeleteCustomColumnLink = v.InferOutput<
  typeof LinksCatalogDeleteCustomColumnLinkSchema
>

export const LinksCatalogGetCustomColumnExpressionLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/customColumns/5b56bb78-bc0b-485e-abd8-8db7eed995cb/expression',
          method: 'GET',
        },
      ],
    }),
  ),
])

export type LinksCatalogGetCustomColumnExpressionLink = v.InferOutput<
  typeof LinksCatalogGetCustomColumnExpressionLinkSchema
>

export const LinksCatalogChangeCustomColumnUserNameLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/customColumns/5b56bb78-bc0b-485e-abd8-8db7eed995cb/rename',
          method: 'POST',
          parameters: {
            request: {
              in: 'body',
              required: true,
              schema: 'changeUserColumnNameRequest',
              type: 'object',
            },
          },
        },
      ],
    }),
  ),
])

export type LinksCatalogChangeCustomColumnUserNameLink = v.InferOutput<
  typeof LinksCatalogChangeCustomColumnUserNameLinkSchema
>

export const LinksCatalogSaveCustomColumnLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/customColumns/{columnId}',
          method: 'POST',
          parameters: {
            columnId: { in: 'path', required: true, type: 'string' },
            request: {
              in: 'body',
              required: true,
              schema: 'createCustomColumnRequest',
              type: 'object',
            },
          },
        },
      ],
    }),
  ),
])

export type LinksCatalogSaveCustomColumnLink = v.InferOutput<
  typeof LinksCatalogSaveCustomColumnLinkSchema
>

export const LinksCatalogChangeCustomColumnExpressionLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/customColumns/5b56bb78-bc0b-485e-abd8-8db7eed995cb/expression',
          method: 'PUT',
          parameters: {
            request: {
              in: 'body',
              required: true,
              schema: 'changeCustomColumnExpressionRequest',
              type: 'object',
            },
          },
        },
      ],
    }),
  ),
])

export type LinksCatalogChangeCustomColumnExpressionLink = v.InferOutput<
  typeof LinksCatalogChangeCustomColumnExpressionLinkSchema
>

export const CustomColumnLinksSchema = v.object({
  delete: LinksCatalogDeleteCustomColumnLinkSchema,
  expression: LinksCatalogGetCustomColumnExpressionLinkSchema,
  rename: LinksCatalogChangeCustomColumnUserNameLinkSchema,
  save: LinksCatalogSaveCustomColumnLinkSchema,
  saveExpression: LinksCatalogChangeCustomColumnExpressionLinkSchema,
})

export type CustomColumnLinks = v.InferOutput<typeof CustomColumnLinksSchema>

export const CustomColumnSchema = v.pipe(
  v.object({
    catalogColumnDependencies: v.optional(v.array(CatalogColumnNameSchema)),
    configuration: ColumnConfigurationSchema,
    id: ColumnIdSchema,
    links: CustomColumnLinksSchema,
    userColumName: UserColumNameSchema,
  }),
  v.description('The custom column configuration'),
)

export type CustomColumn = v.InferOutput<typeof CustomColumnSchema>

export const CustomColumnListLinksSchema = v.object({
  add: v.optional(LinksCatalogSaveCustomColumnLinkSchema),
  self: LinksCatalogGetCustomColumnsLinkSchema,
})

export type CustomColumnListLinks = v.InferOutput<typeof CustomColumnListLinksSchema>

export const CustomColumnListSchema = v.object({
  customColumns: v.array(CustomColumnSchema),
  links: CustomColumnListLinksSchema,
})

export type CustomColumnList = v.InferOutput<typeof CustomColumnListSchema>

export const LinksGetFriendInfoLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/customer/friends/{userId}',
          method: 'GET',
          parameters: { userId: { in: 'path', required: true, type: 'string' } },
        },
      ],
    }),
  ),
])

export type LinksGetFriendInfoLink = v.InferOutput<typeof LinksGetFriendInfoLinkSchema>

export const LinksGetOfferLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/customer/offers',
          method: 'POST',
          parameters: {
            request: { in: 'body', required: true, schema: 'offerRequest', type: 'object' },
          },
        },
      ],
    }),
  ),
])

export type LinksGetOfferLink = v.InferOutput<typeof LinksGetOfferLinkSchema>

export const LinksGetInvoicesLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({ examples: [{ href: '/v2/user/customer/invoices', method: 'GET' }] }),
  ),
])

export type LinksGetInvoicesLink = v.InferOutput<typeof LinksGetInvoicesLinkSchema>

export const LinksLogoutLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({ examples: [{ href: '/v2/user/customer/security/logout', method: 'POST' }] }),
  ),
])

export type LinksLogoutLink = v.InferOutput<typeof LinksLogoutLinkSchema>

export const LinksGetCustomerIndexLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(v.any(), v.metadata({ examples: [{ href: '/v2/user/customer', method: 'GET' }] })),
])

export type LinksGetCustomerIndexLink = v.InferOutput<typeof LinksGetCustomerIndexLinkSchema>

export const LinksGetStandardOffersLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(v.any(), v.metadata({ examples: [{ href: '/v2/user/customer/offers', method: 'GET' }] })),
])

export type LinksGetStandardOffersLink = v.InferOutput<typeof LinksGetStandardOffersLinkSchema>

export const LinksGetStoresLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(v.any(), v.metadata({ examples: [{ href: '/v2/user/customer/stores', method: 'GET' }] })),
])

export type LinksGetStoresLink = v.InferOutput<typeof LinksGetStoresLinkSchema>

export const CustomerIndexLinksSchema = v.pipe(
  v.object({
    accountInfo: LinksGetUserAccountInfoLinkSchema,
    billingPeriods: LinksGetBillingPeriodsLinkSchema,
    contracts: v.optional(LinksGetContractsLinkSchema),
    friendInfo: LinksGetFriendInfoLinkSchema,
    getOffer: v.optional(LinksGetOfferLinkSchema),
    invoices: v.optional(LinksGetInvoicesLinkSchema),
    logout: v.optional(LinksLogoutLinkSchema),
    self: LinksGetCustomerIndexLinkSchema,
    standardOffers: LinksGetStandardOffersLinkSchema,
    stores: v.optional(LinksGetStoresLinkSchema),
  }),
  v.description('Gives you want you can do on this API'),
)

export type CustomerIndexLinks = v.InferOutput<typeof CustomerIndexLinksSchema>

export const CustomerIndexLovLinksSchema = v.partial(
  v.object({
    activeOfferLov: BeezUPCommonLOVLink3Schema,
    beezUPTimeZoneLov: BeezUPCommonLOVLink3Schema,
    contractTerminationReasonLov: BeezUPCommonLOVLink3Schema,
    countryLov: BeezUPCommonLOVLink3Schema,
    customerStatusLov: BeezUPCommonLOVLink3Schema,
    invoicePaymentStatusLov: BeezUPCommonLOVLink3Schema,
    offerLov: BeezUPCommonLOVLink3Schema,
    storeCountryLov: BeezUPCommonLOVLink3Schema,
    storeSectorLov: BeezUPCommonLOVLink3Schema,
  }),
)

export type CustomerIndexLovLinks = v.InferOutput<typeof CustomerIndexLovLinksSchema>

export const CustomerIndexSchema = v.pipe(
  v.object({ links: CustomerIndexLinksSchema, lovLinks: CustomerIndexLovLinksSchema }),
  v.description('The index of the customer API'),
)

export type CustomerIndex = v.InferOutput<typeof CustomerIndexSchema>

export const DateSearchTypeSchema = v.pipe(
  v.optional(v.picklist(['Modification', 'Purchase', 'MarketPlaceModification']), 'Modification'),
  v.description('Indicates on which date you want to make the filter'),
)

export type DateSearchType = v.InferOutput<typeof DateSearchTypeSchema>

export const LinksImportationConfigureCatalogColumnLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/catalogColumns/b45c1999-e089-4bb1-a219-80a7a50a6f53',
          method: 'POST',
          parameters: {
            request: {
              in: 'body',
              required: true,
              schema: 'configureCatalogColumnCatalogRequest',
              type: 'object',
            },
          },
        },
      ],
    }),
  ),
])

export type LinksImportationConfigureCatalogColumnLink = v.InferOutput<
  typeof LinksImportationConfigureCatalogColumnLinkSchema
>

export const LinksImportationIgnoreColumnLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/catalogColumns/b45c1999-e089-4bb1-a219-80a7a50a6f53/ignore',
          method: 'POST',
        },
      ],
    }),
  ),
])

export type LinksImportationIgnoreColumnLink = v.InferOutput<
  typeof LinksImportationIgnoreColumnLinkSchema
>

export const LinksImportationMapCatalogColumnLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/catalogColumns/b45c1999-e089-4bb1-a219-80a7a50a6f53/map',
          method: 'POST',
          parameters: {
            request: {
              in: 'body',
              required: true,
              schema: 'mapBeezUPColumnRequest',
              type: 'object',
            },
          },
        },
      ],
    }),
  ),
])

export type LinksImportationMapCatalogColumnLink = v.InferOutput<
  typeof LinksImportationMapCatalogColumnLinkSchema
>

export const LinksImportationReattendColumnLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/catalogColumns/b45c1999-e089-4bb1-a219-80a7a50a6f53/reattend',
          method: 'POST',
        },
      ],
    }),
  ),
])

export type LinksImportationReattendColumnLink = v.InferOutput<
  typeof LinksImportationReattendColumnLinkSchema
>

export const LinksImportationUnmapCatalogColumnLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/catalogColumns/b45c1999-e089-4bb1-a219-80a7a50a6f53/map',
          method: 'POST',
        },
      ],
    }),
  ),
])

export type LinksImportationUnmapCatalogColumnLink = v.InferOutput<
  typeof LinksImportationUnmapCatalogColumnLinkSchema
>

export const DetectedCatalogColumnLinksSchema = v.partial(
  v.object({
    configure: LinksImportationConfigureCatalogColumnLinkSchema,
    ignore: LinksImportationIgnoreColumnLinkSchema,
    map: LinksImportationMapCatalogColumnLinkSchema,
    reattend: LinksImportationReattendColumnLinkSchema,
    unmap: LinksImportationUnmapCatalogColumnLinkSchema,
  }),
)

export type DetectedCatalogColumnLinks = v.InferOutput<typeof DetectedCatalogColumnLinksSchema>

export const DetectedCatalogColumnSchema = v.intersect([
  CatalogColumnSchema,
  v.pipe(
    v.pipe(
      v.looseObject({ links: DetectedCatalogColumnLinksSchema }),
      v.check((input) => ['id', 'catalogColumnName'].every((key) => key in input)),
    ),
    v.description('The catalog column detected during the first parsing step'),
  ),
])

export type DetectedCatalogColumn = v.InferOutput<typeof DetectedCatalogColumnSchema>

export const LinksImportationGetDetectedCatalogColumnsLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/catalogColumns',
          method: 'GET',
        },
      ],
    }),
  ),
])

export type LinksImportationGetDetectedCatalogColumnsLink = v.InferOutput<
  typeof LinksImportationGetDetectedCatalogColumnsLinkSchema
>

export const DetectedCatalogColumnListLinksSchema = v.object({
  self: LinksImportationGetDetectedCatalogColumnsLinkSchema,
})

export type DetectedCatalogColumnListLinks = v.InferOutput<
  typeof DetectedCatalogColumnListLinksSchema
>

export const DetectedCatalogColumnListSchema = v.pipe(
  v.object({
    detectedCatalogColumns: v.optional(
      v.pipe(
        v.array(DetectedCatalogColumnSchema),
        v.description('Contains all deteted catalog columns'),
      ),
    ),
    links: DetectedCatalogColumnListLinksSchema,
  }),
  v.description('The list of detected catalog column'),
)

export type DetectedCatalogColumnList = v.InferOutput<typeof DetectedCatalogColumnListSchema>

export const DocUrlSchema = v.pipe(
  v.pipe(v.string(), v.url()),
  v.description('The documentation related to this operation.'),
  v.metadata({ examples: ['https://api-docs.imn.io/#operation/EnableChannelCatalog'] }),
)

export type DocUrl = v.InferOutput<typeof DocUrlSchema>

export const ErrorCodeSchema = v.pipe(v.string(), v.description('Error Code'))

export type ErrorCode = v.InferOutput<typeof ErrorCodeSchema>

export const UserErrorMessageArgumentsSchema = v.pipe(
  v.record(v.string(), v.object({})),
  v.description('a dictionary string/object'),
)

export type UserErrorMessageArguments = v.InferOutput<typeof UserErrorMessageArgumentsSchema>

export const UserErrorMessageSchema = v.object({
  arguments: v.optional(UserErrorMessageArgumentsSchema),
  code: ErrorCodeSchema,
  cultureName: v.optional(CultureNameSchema),
  docUrl: v.optional(DocUrlSchema),
  message: v.pipe(
    v.string(),
    v.description('The error message'),
    v.metadata({
      examples: [
        'There is already an importation in progress: b24d0dd8-a561-478a-9b26-34f573f03527\n',
      ],
    }),
  ),
})

export type UserErrorMessage = v.InferOutput<typeof UserErrorMessageSchema>

export const ErrorResponseMessageSchema = v.object({ errors: v.array(UserErrorMessageSchema) })

export type ErrorResponseMessage = v.InferOutput<typeof ErrorResponseMessageSchema>

export const ErrorResponseMessagePaymentRequiredLinksSchema = v.object({
  offer: LinksGetOfferLinkSchema,
})

export type ErrorResponseMessagePaymentRequiredLinks = v.InferOutput<
  typeof ErrorResponseMessagePaymentRequiredLinksSchema
>

export const ErrorResponseMessagePaymentRequiredSchema = v.intersect([
  BeezUPCommonErrorResponseMessageSchema,
  v.pipe(
    v.looseObject({ links: ErrorResponseMessagePaymentRequiredLinksSchema }),
    v.check((input) => ['errors'].every((key) => key in input)),
  ),
])

export type ErrorResponseMessagePaymentRequired = v.InferOutput<
  typeof ErrorResponseMessagePaymentRequiredSchema
>

export const ExceptionDetailSchema = v.partial(
  v.object({ helpLink: v.string(), message: v.string(), stackTrace: v.string(), type: v.string() }),
)

export type ExceptionDetail = v.InferOutput<typeof ExceptionDetailSchema>

export const ErrorSummarySchema = v.partial(
  v.object({
    errorArguments: v.record(v.string(), v.string()),
    errorCode: v.string(),
    errorGuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    errorMessage: v.string(),
    exceptionDetail: ExceptionDetailSchema,
    objectName: v.string(),
    propertyName: v.string(),
    propertyValue: v.string(),
    source: v.string(),
    technicalErrorMessage: v.string(),
    utcDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type ErrorSummary = v.InferOutput<typeof ErrorSummarySchema>

export const ExchangedMessagesItemSchema = v.object({
  operationName: v.string(),
  requestUri: v.optional(v.pipe(v.string(), v.url())),
  requestUtcDate: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  responseUri: v.optional(v.pipe(v.string(), v.url())),
  responseUtcDate: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type ExchangedMessagesItem = v.InferOutput<typeof ExchangedMessagesItemSchema>

export const LinksConfigureChannelCatalogExclusionFiltersLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/exclusionFilters',
          method: 'PUT',
        },
      ],
    }),
  ),
])

export type LinksConfigureChannelCatalogExclusionFiltersLink = v.InferOutput<
  typeof LinksConfigureChannelCatalogExclusionFiltersLinkSchema
>

export const ExclusionFiltersResponseLinksSchema = v.object({
  configure: v.optional(LinksConfigureChannelCatalogExclusionFiltersLinkSchema),
  self: LinksGetChannelCatalogExclusionFiltersLinkSchema,
})

export type ExclusionFiltersResponseLinks = v.InferOutput<
  typeof ExclusionFiltersResponseLinksSchema
>

export const ExclusionFiltersResponseSchema = v.object({
  exclusionFilters: v.optional(ExclusionFiltersSchema),
  links: ExclusionFiltersResponseLinksSchema,
})

export type ExclusionFiltersResponse = v.InferOutput<typeof ExclusionFiltersResponseSchema>

export const ExecutionIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
  ),
  v.description('The execution identifier of the catalog importation'),
  v.metadata({ examples: ['bf3bc288-604c-4267-925e-66b1a15dca75'] }),
)

export type ExecutionId = v.InferOutput<typeof ExecutionIdSchema>

export const ExportOrderListFormatSchema = v.pipe(
  v.optional(v.literal('csv'), 'csv'),
  v.description('The type of the file to export'),
  v.metadata({ examples: ['csv'] }),
)

export type ExportOrderListFormat = v.InferOutput<typeof ExportOrderListFormatSchema>

export const InvoiceAvailabilityTypeSchema = v.pipe(
  v.string(),
  v.description('Indicates on which invoice availability to filter'),
  v.metadata({ examples: ['All'] }),
)

export type InvoiceAvailabilityType = v.InferOutput<typeof InvoiceAvailabilityTypeSchema>

export const MarketplaceOrderIdSchema = v.pipe(
  v.string(),
  v.description('The order marketplace identifier'),
  v.metadata({ examples: ['AMAZON12345'] }),
)

export type MarketplaceOrderId = v.InferOutput<typeof MarketplaceOrderIdSchema>

export const OrderMerchantInfoSynchronizationStatusSchema = v.pipe(
  v.string(),
  v.description('Indicates on which order merchant info synchronization status to filter'),
  v.metadata({ examples: ['All'] }),
)

export type OrderMerchantInfoSynchronizationStatus = v.InferOutput<
  typeof OrderMerchantInfoSynchronizationStatusSchema
>

export const OrderBuyerNameSchema = v.pipe(
  v.string(),
  v.description('Buyer full name'),
  v.metadata({ examples: ['Monroe'] }),
)

export type OrderBuyerName = v.InferOutput<typeof OrderBuyerNameSchema>

export const OrderMerchantOrderIdSchema = v.pipe(
  v.string(),
  v.description('The order merchant identifier'),
  v.metadata({ examples: ['MyOrderMerchantId'] }),
)

export type OrderMerchantOrderId = v.InferOutput<typeof OrderMerchantOrderIdSchema>

export const OrderListRequestWithoutPaginationSchema = v.object({
  accountIds: v.optional(
    v.pipe(
      v.array(AccountIdSchema),
      v.description('Account Id list'),
      v.metadata({ examples: [['12345']] }),
    ),
  ),
  beezUPOrderStatuses: v.optional(
    v.pipe(v.array(BeezUPOrderStatusSchema), v.metadata({ examples: [['InProgress']] })),
  ),
  beginPeriodUtcDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The begin period you want to make the search. \\\nThe period MUST not be greater than 62 days.\nThe begin period MUST be lower than the end period.\n',
    ),
    v.metadata({ examples: ['2017-03-01T13:10:01Z'] }),
  ),
  dateSearchType: v.optional(DateSearchTypeSchema),
  endPeriodUtcDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The end period of you search. \\\nThe period MUST not be greater than 62 days. \\\nThe end period MUST be greater than the begin period.\nThe end period MUST be lower to the current date.\n',
    ),
    v.metadata({ examples: ['2017-04-01T13:10:01Z'] }),
  ),
  invoiceAvailabilityType: v.optional(InvoiceAvailabilityTypeSchema),
  marketplaceBusinessCodes: v.optional(
    v.pipe(
      v.array(BeezUPCommonMarketplaceBusinessCodeSchema),
      v.metadata({ examples: [['PRICEMINISTER']] }),
    ),
  ),
  marketplaceOrderIds: v.optional(
    v.pipe(v.array(MarketplaceOrderIdSchema), v.metadata({ examples: [['AmazonOrderId1234']] })),
  ),
  marketplaceTechnicalCodes: v.optional(
    v.pipe(
      v.array(BeezUPCommonMarketplaceTechnicalCodeSchema),
      v.metadata({ examples: [['PriceMinister']] }),
    ),
  ),
  orderMerchantInfoSynchronizationStatus: v.optional(OrderMerchantInfoSynchronizationStatusSchema),
  order_Buyer_Name: v.optional(OrderBuyerNameSchema),
  order_MerchantOrderIds: v.optional(
    v.pipe(
      v.array(OrderMerchantOrderIdSchema),
      v.description('Merchant order id list'),
      v.metadata({ examples: [['MyOrderId1234']] }),
    ),
  ),
  storeIds: v.optional(v.pipe(v.array(BeezUPCommonStoreIdSchema), v.description('Store Id list'))),
})

export type OrderListRequestWithoutPagination = v.InferOutput<
  typeof OrderListRequestWithoutPaginationSchema
>

export const ExportOrderListRequestSchema = v.pipe(
  v.object({
    format: v.optional(ExportOrderListFormatSchema),
    orderListRequestWithoutPagination: OrderListRequestWithoutPaginationSchema,
    storeId: BeezUPCommonStoreIdSchema,
  }),
  v.description(
    'The message request to export order list. The store identifier is requested to regroup the exportations.',
  ),
)

export type ExportOrderListRequest = v.InferOutput<typeof ExportOrderListRequestSchema>

export const FilterOperatorDataTypeSchema = v.pipe(
  v.optional(v.picklist(['string', 'number']), 'string'),
  v.description('Data type of the operator'),
  v.metadata({ examples: ['string'] }),
)

export type FilterOperatorDataType = v.InferOutput<typeof FilterOperatorDataTypeSchema>

export const FilterOperatorSchema = v.pipe(
  v.partial(
    v.object({
      expectedChannelColumnDataType: FilterOperatorDataTypeSchema,
      expectedValueDataType: FilterOperatorDataTypeSchema,
      name: FilterOperatorNameSchema,
      valueRequired: v.pipe(
        v.boolean(),
        v.description('This operator requires a value'),
        v.metadata({ examples: ['true'] }),
      ),
    }),
  ),
  v.description('The filter operator'),
)

export type FilterOperator = v.InferOutput<typeof FilterOperatorSchema>

export const FooterContentHtmlSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(1000)),
  v.description('Footer Content HTML'),
)

export type FooterContentHtml = v.InferOutput<typeof FooterContentHtmlSchema>

export const FriendCountryIsoCodeAlpha3Schema = v.pipe(
  v.string(),
  v.description("Your friend's user country iso code alpha 3"),
  v.metadata({ examples: ['USA'] }),
)

export type FriendCountryIsoCodeAlpha3 = v.InferOutput<typeof FriendCountryIsoCodeAlpha3Schema>

export const FriendEmailSchema = v.pipe(
  v.pipe(
    v.string(),
    v.email(),
    v.regex(/^([a-zA-Z0-9_\-\.]+)@([a-zA-Z0-9_\-\.]+)\.([a-zA-Z]{2,5})$/),
  ),
  v.description("Your friend's user email"),
  v.metadata({ examples: ['humphray.bogart@yahoo.ma'] }),
)

export type FriendEmail = v.InferOutput<typeof FriendEmailSchema>

export const FriendProfilePictureUrlSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/)),
  v.description("Your friend's user profile picture url"),
  v.metadata({
    examples: [
      'https://www.biography.com/.image/c_fill,cs_srgb,dpr_1.0,g_face,h_300,q_80,w_300/MTE4MDAzNDEwNDU3MjMyOTEw/humphrey-bogart-9217486-1-402.jpg',
    ],
  }),
)

export type FriendProfilePictureUrl = v.InferOutput<typeof FriendProfilePictureUrlSchema>

export const FunctionalitySchema = v.object({
  code: v.pipe(
    v.string(),
    v.description('The functionality code'),
    v.metadata({ examples: ['MARKETMANA'] }),
  ),
  order: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('UI purpose: Indicate the position of the functionality'),
    v.metadata({ examples: ['1'] }),
  ),
})

export type Functionality = v.InferOutput<typeof FunctionalitySchema>

export const FunctionalityRightInfoSchema = v.pipe(
  v.object({
    functionalityCode: v.pipe(
      v.string(),
      v.description('The functionality code'),
      v.metadata({ examples: ['COMPAMANA'] }),
    ),
    maxValueInterger: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The max value for this functionality code considering your rights'),
        v.metadata({ examples: ['10'] }),
      ),
    ),
    unlimited: v.optional(
      v.pipe(
        v.boolean(),
        v.description('If you can use this functionality unlimitedly'),
        v.metadata({ examples: ['true'] }),
      ),
    ),
  }),
  v.description('Describe the rights for a functionality'),
)

export type FunctionalityRightInfo = v.InferOutput<typeof FunctionalityRightInfoSchema>

export const MarketplaceAccountIdSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description('Marketplace Account Identifier'),
  v.metadata({ examples: ['50'] }),
)

export type MarketplaceAccountId = v.InferOutput<typeof MarketplaceAccountIdSchema>

export const InvoiceSequenceNumberSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.description('Invoice Sequence Number'),
  v.metadata({ examples: ['879'] }),
)

export type InvoiceSequenceNumber = v.InferOutput<typeof InvoiceSequenceNumberSchema>

export const MarketplaceTechnicalCodeSchema = v.pipe(
  v.string(),
  v.description('Marketplace Technical Code'),
  v.metadata({ examples: ['CDISCOUNT'] }),
)

export type MarketplaceTechnicalCode = v.InferOutput<typeof MarketplaceTechnicalCodeSchema>

export const GenerateBatchOrderInvoiceRequestItemSchema = v.object({
  accountId: MarketplaceAccountIdSchema,
  beezUPOrderUUID: BeezUPOrderUUIDSchema,
  invoiceSequenceNumber: InvoiceSequenceNumberSchema,
  marketplaceTechnicalCode: MarketplaceTechnicalCodeSchema,
})

export type GenerateBatchOrderInvoiceRequestItem = v.InferOutput<
  typeof GenerateBatchOrderInvoiceRequestItemSchema
>

export const GenerateBatchOrderInvoiceErrorResponseItemDetailSchema = v.partial(
  v.object({
    errorMessage: UserErrorMessageSchema,
    request: GenerateBatchOrderInvoiceRequestItemSchema,
  }),
)

export type GenerateBatchOrderInvoiceErrorResponseItemDetail = v.InferOutput<
  typeof GenerateBatchOrderInvoiceErrorResponseItemDetailSchema
>

export const GenerateBatchOrderInvoiceErrorResponseItemDetailsSchema = v.array(
  GenerateBatchOrderInvoiceErrorResponseItemDetailSchema,
)

export type GenerateBatchOrderInvoiceErrorResponseItemDetails = v.InferOutput<
  typeof GenerateBatchOrderInvoiceErrorResponseItemDetailsSchema
>

export const GenerateBatchOrderInvoiceErrorResponseItemSchema = v.object({
  count: v.pipe(v.number(), v.integer()),
  errorType: v.string(),
  errors: GenerateBatchOrderInvoiceErrorResponseItemDetailsSchema,
})

export type GenerateBatchOrderInvoiceErrorResponseItem = v.InferOutput<
  typeof GenerateBatchOrderInvoiceErrorResponseItemSchema
>

export const GenerateBatchOrderInvoiceRequestSchema = v.array(
  GenerateBatchOrderInvoiceRequestItemSchema,
)

export type GenerateBatchOrderInvoiceRequest = v.InferOutput<
  typeof GenerateBatchOrderInvoiceRequestSchema
>

export const InvoiceLocationSchema = v.string()

export type InvoiceLocation = v.InferOutput<typeof InvoiceLocationSchema>

export const GenerateOrderInvoiceResponseSchema = v.object({
  accountId: MarketplaceAccountIdSchema,
  beezUPOrderUUID: BeezUPOrderUUIDSchema,
  invoiceLocation: v.optional(InvoiceLocationSchema),
  invoiceSequenceNumber: v.optional(InvoiceSequenceNumberSchema),
  marketplaceTechnicalCode: MarketplaceTechnicalCodeSchema,
})

export type GenerateOrderInvoiceResponse = v.InferOutput<typeof GenerateOrderInvoiceResponseSchema>

export const GenerateBatchOrderInvoiceResponseSchema = v.array(GenerateOrderInvoiceResponseSchema)

export type GenerateBatchOrderInvoiceResponse = v.InferOutput<
  typeof GenerateBatchOrderInvoiceResponseSchema
>

export const GenerateOrderInvoiceRequestSchema = v.partial(
  v.object({ invoiceSequenceNumber: InvoiceSequenceNumberSchema }),
)

export type GenerateOrderInvoiceRequest = v.InferOutput<typeof GenerateOrderInvoiceRequestSchema>

export const ProductSetVisibilityCriteriaLogicTypeSchema = v.pipe(
  v.picklist(['funnel', 'cumulative']),
  v.description(
    'Indicate how you want to combine the filters:\n* funnel: You will get the products which meet at least one of the product set criterion. The criteria are applied in the following order:\n  - categorization\n  - exclusion filters\n  - deactivations\n* cumulative: You will get the products which have all the product set criteria\n',
  ),
)

export type ProductSetVisibilityCriteriaLogicType = v.InferOutput<
  typeof ProductSetVisibilityCriteriaLogicTypeSchema
>

export const ProductSetVisibilityCriteriaSchema = v.object({
  disabled: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Search disabled products. If null the filter will not be taken in account.'),
      v.metadata({ examples: ['false'] }),
    ),
  ),
  excluded: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Search excluded products by at least an exclusion filter. If null the filter will not be taken in account.',
      ),
      v.metadata({ examples: ['false'] }),
    ),
  ),
  exist: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'If false, search for products absent from the current catalog. If true, search for products currently in the catalog. If null the filter will not be taken in account.',
      ),
      v.metadata({ examples: ['true'] }),
    ),
  ),
  logic: ProductSetVisibilityCriteriaLogicTypeSchema,
  uncategorized: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Search product WITHOUT category mapped with the channel. If null the filter will not be taken in account.',
      ),
      v.metadata({ examples: ['false'] }),
    ),
  ),
})

export type ProductSetVisibilityCriteria = v.InferOutput<typeof ProductSetVisibilityCriteriaSchema>

export const GetChannelCatalogProductInfoListRequestSchema = v.object({
  catalogCategoryFilter: v.optional(BeezUPCommonCatalogCategoryFilterSchema),
  channelCategoryFilter: v.optional(BeezUPCommonChannelCategoryFilterSchema),
  criteria: ProductSetVisibilityCriteriaSchema,
  overridden: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Search overridden products. If null the filter will not be taken in account.'),
      v.metadata({ examples: ['true'] }),
    ),
  ),
  pageNumber: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647), v.minValue(1)),
    v.metadata({ examples: ['1'] }),
  ),
  pageSize: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(100),
    ),
    v.metadata({ examples: ['100'] }),
  ),
  productFilters: v.optional(ChannelCatalogProductFiltersSchema),
})

export type GetChannelCatalogProductInfoListRequest = v.InferOutput<
  typeof GetChannelCatalogProductInfoListRequestSchema
>

export const GetImportationProductsReportRequestErrorCodeSchema = v.pipe(
  v.partial(v.object({ errorCode: ErrorCodeSchema, userColumnName: UserColumNameSchema })),
  v.description('Get Importation Products Report Request Error Codes'),
)

export type GetImportationProductsReportRequestErrorCode = v.InferOutput<
  typeof GetImportationProductsReportRequestErrorCodeSchema
>

export const GetImportationProductsReportRequestErrorCodesSchema = v.pipe(
  v.array(GetImportationProductsReportRequestErrorCodeSchema),
  v.description('Get Importation Products Report Request Error Codes'),
)

export type GetImportationProductsReportRequestErrorCodes = v.InferOutput<
  typeof GetImportationProductsReportRequestErrorCodesSchema
>

export const GetImportationProductsReportRequestSchema = v.pipe(
  v.object({
    ean: v.optional(v.pipe(v.string(), v.description('Filter by EAN (equals)'))),
    errorCodes: v.optional(GetImportationProductsReportRequestErrorCodesSchema),
    mpn: v.optional(v.pipe(v.string(), v.description('Filter by MPN (equals)'))),
    pageNumber: BeezUPCommonPageNumberSchema,
    pageSize: BeezUPCommonPageSizeSchema,
    sku: v.optional(v.pipe(v.string(), v.description('Filter by Sku (equals)'))),
    title: v.optional(v.pipe(v.string(), v.description('Filter by Title (StartsWith)'))),
  }),
  v.description('Get Importation Products Report Request'),
)

export type GetImportationProductsReportRequest = v.InferOutput<
  typeof GetImportationProductsReportRequestSchema
>

export const ProductErrorCodeSchema = v.partial(
  v.object({
    beezUPColumnName: BeezUPCommonBeezUPColumnNameSchema,
    errorCode: ErrorCodeSchema,
    errorMessage: v.string(),
    userColumName: UserColumNameSchema,
  }),
)

export type ProductErrorCode = v.InferOutput<typeof ProductErrorCodeSchema>

export const ProductErrorCodesSchema = v.array(ProductErrorCodeSchema)

export type ProductErrorCodes = v.InferOutput<typeof ProductErrorCodesSchema>

export const SkuSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(50)),
  v.description(
    'The Stock Keeping Unit (SKU), i.e. a merchant-specific identifier for a product or service, or the product to which the offer refers. http://schema.org/sku',
  ),
)

export type Sku = v.InferOutput<typeof SkuSchema>

export const ProductErrorSchema = v.object({
  ean: v.optional(v.string()),
  errors: ProductErrorCodesSchema,
  lineNumber: v.pipe(v.number(), v.integer()),
  mpn: v.optional(v.string()),
  sku: v.optional(SkuSchema),
  title: v.optional(v.string()),
})

export type ProductError = v.InferOutput<typeof ProductErrorSchema>

export const ProductErrorsSchema = v.pipe(
  v.array(ProductErrorSchema),
  v.description('Product Errors'),
)

export type ProductErrors = v.InferOutput<typeof ProductErrorsSchema>

export const GetImportationProductsReportResponseSchema = v.pipe(
  v.object({
    paginationResult: BeezUPCommonPaginationResultSchema,
    productErrors: v.optional(ProductErrorsSchema),
  }),
  v.description('Get Importation Products Report Response'),
)

export type GetImportationProductsReportResponse = v.InferOutput<
  typeof GetImportationProductsReportResponseSchema
>

export const GetImportationReportResponseDiffSchema = v.object({
  createdCount: v.pipe(v.number(), v.integer()),
  deletedCount: v.pipe(v.number(), v.integer()),
  unchangedCount: v.optional(v.pipe(v.number(), v.integer())),
  updatedCount: v.pipe(v.number(), v.integer()),
})

export type GetImportationReportResponseDiff = v.InferOutput<
  typeof GetImportationReportResponseDiffSchema
>

export const GetImportationReportResponseErrorSchema = v.object({
  beezUPColumnName: v.optional(BeezUPCommonBeezUPColumnNameSchema),
  errorCode: ErrorCodeSchema,
  productCount: v.pipe(v.number(), v.integer()),
  userColumName: UserColumNameSchema,
})

export type GetImportationReportResponseError = v.InferOutput<
  typeof GetImportationReportResponseErrorSchema
>

export const GetImportationReportResponseErrorsSchema = v.array(
  GetImportationReportResponseErrorSchema,
)

export type GetImportationReportResponseErrors = v.InferOutput<
  typeof GetImportationReportResponseErrorsSchema
>

export const GetImportationReportResponseImportationInfoSchema = v.object({
  beginUtcDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The start date of the importation'),
    v.metadata({ examples: ['2017-04-01T13:01:01Z'] }),
  ),
  endUtcDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The start date of the importation'),
    v.metadata({ examples: ['2017-04-01T13:01:01Z'] }),
  ),
  inputConfiguration: InputFileConfigurationSchema,
  userId: BeezUPCommonUserIdSchema,
})

export type GetImportationReportResponseImportationInfo = v.InferOutput<
  typeof GetImportationReportResponseImportationInfoSchema
>

export const GetImportationReportResponseProductMetricsSchema = v.object({
  activeCount: v.pipe(v.number(), v.integer()),
  detectedCount: v.pipe(v.number(), v.integer()),
  duplicatedCount: v.pipe(v.number(), v.integer()),
  failedCount: v.pipe(v.number(), v.integer()),
})

export type GetImportationReportResponseProductMetrics = v.InferOutput<
  typeof GetImportationReportResponseProductMetricsSchema
>

export const GetImportationReportResponseSchema = v.pipe(
  v.object({
    categories: v.optional(GetImportationReportResponseDiffSchema),
    columns: v.optional(GetImportationReportResponseDiffSchema),
    errors: GetImportationReportResponseErrorsSchema,
    executionId: ExecutionIdSchema,
    importationInfo: GetImportationReportResponseImportationInfoSchema,
    productMetrics: v.optional(GetImportationReportResponseProductMetricsSchema),
    products: v.optional(GetImportationReportResponseDiffSchema),
  }),
  v.description('Get Importation Report Response'),
)

export type GetImportationReportResponse = v.InferOutput<typeof GetImportationReportResponseSchema>

export const InvoiceContentHtmlSchema = v.pipe(v.string(), v.description('Invoice Content HTML'))

export type InvoiceContentHtml = v.InferOutput<typeof InvoiceContentHtmlSchema>

export const GetOrderInvoiceDesignPreviewResponseSchema = v.object({
  invoiceHtmlContent: InvoiceContentHtmlSchema,
})

export type GetOrderInvoiceDesignPreviewResponse = v.InferOutput<
  typeof GetOrderInvoiceDesignPreviewResponseSchema
>

export const InvoicePrefixSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9#_-]{1,50}$/)),
  v.description(
    'Invoice Prefix. Can contain 1 to 50 characters, with alphanumeric characters in lowercase uppercase and #, _, -',
  ),
  v.metadata({ examples: ['TOTO'] }),
)

export type InvoicePrefix = v.InferOutput<typeof InvoicePrefixSchema>

export const ProductVATPercentSchema = v.pipe(
  v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
  v.description('Product VAT in percent'),
  v.metadata({ examples: ['4.0'] }),
)

export type ProductVATPercent = v.InferOutput<typeof ProductVATPercentSchema>

export const ShippingVATPercentSchema = v.pipe(
  v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
  v.description('Shipping cost VAT in percent'),
  v.metadata({ examples: ['8.0'] }),
)

export type ShippingVATPercent = v.InferOutput<typeof ShippingVATPercentSchema>

export const OrderInvoiceGeneralSettingsSchema = v.pipe(
  v.object({
    cultureName: CultureNameSchema,
    invoicePrefix: InvoicePrefixSchema,
    invoiceStartingSequenceNumber: InvoiceSequenceNumberSchema,
    productVATPercent: ProductVATPercentSchema,
    shippingVATPercent: ShippingVATPercentSchema,
  }),
  v.description('Order Invoice General Settings'),
)

export type OrderInvoiceGeneralSettings = v.InferOutput<typeof OrderInvoiceGeneralSettingsSchema>

export const GetOrderInvoiceGeneralSettingsResponseSchema = v.intersect([
  OrderInvoiceGeneralSettingsSchema,
  v.partial(v.object({ lastInvoiceSequenceNumber: InvoiceSequenceNumberSchema })),
])

export type GetOrderInvoiceGeneralSettingsResponse = v.InferOutput<
  typeof GetOrderInvoiceGeneralSettingsResponseSchema
>

export const OrderInvoiceUriSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.?&\%-=])*\/?$/)),
  v.description('order invoice url'),
  v.metadata({ examples: ['http://www.mydomain.com'] }),
)

export type OrderInvoiceUri = v.InferOutput<typeof OrderInvoiceUriSchema>

export const GetOrderInvoicePdfFromHtmlInvoiceUrlRequestSchema = v.object({
  orderInvoiceUri: OrderInvoiceUriSchema,
})

export type GetOrderInvoicePdfFromHtmlInvoiceUrlRequest = v.InferOutput<
  typeof GetOrderInvoicePdfFromHtmlInvoiceUrlRequestSchema
>

export const GetProductsRequestSchema = v.pipe(
  v.object({
    categoryPath: v.optional(BeezUPCommonCatalogCategoryPathSchema),
    columnIdList: v.optional(
      v.pipe(v.array(BeezUPCommonCatalogColumnIdSchema), v.minLength(1), v.maxLength(5)),
    ),
    ean: v.optional(
      v.pipe(
        v.string(),
        v.description('Search for product by ean'),
        v.metadata({ examples: ['MySku123'] }),
      ),
    ),
    exists: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Search for existing products or not. If null you will received both.'),
        v.metadata({ examples: ['true'] }),
      ),
    ),
    mpn: v.optional(
      v.pipe(
        v.string(),
        v.description('Search for product by mpn'),
        v.metadata({ examples: ['MySku123'] }),
      ),
    ),
    orderByCatalogColumnId: v.optional(BeezUPCommonCatalogColumnIdSchema),
    pageNumber: BeezUPCommonPageNumberSchema,
    pageSize: BeezUPCommonPageSizeSchema,
    productIdList: v.optional(
      v.pipe(
        v.array(BeezUPCommonProductIdSchema),
        v.description('Filter with a list of product identifier'),
      ),
    ),
    sku: v.optional(
      v.pipe(
        v.string(),
        v.description('Search for product by sku'),
        v.metadata({ examples: ['MySku123'] }),
      ),
    ),
    title: v.optional(
      v.pipe(
        v.string(),
        v.description('Search for products containing this title'),
        v.metadata({ examples: ['Frigo'] }),
      ),
    ),
    withoutSubCategories: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Do not retrieve sub categories. By default, this value is set to false'),
        v.metadata({ examples: ['false'] }),
      ),
    ),
  }),
  v.description('The request message to get products based on these filters'),
)

export type GetProductsRequest = v.InferOutput<typeof GetProductsRequestSchema>

export const GravatarProfilePictureUrlSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/)),
  v.description('Indicate the url of your picture profil based on gravatar'),
  v.metadata({
    examples: ['https://www.gravatar.com/avatar/205e460b479e2e5b48aec07710c08d50?d=mm'],
  }),
)

export type GravatarProfilePictureUrl = v.InferOutput<typeof GravatarProfilePictureUrlSchema>

export const HarvestOrderReportingSchema = v.pipe(
  v.partial(
    v.object({
      beezUPForcedStatus: v.pipe(
        v.string(),
        v.description(
          'The marketplace order status forced by BeezUP during the order change oepration. This could happend when there is no status on the marketplace side.',
        ),
        v.metadata({ examples: ['In_progress_3'] }),
      ),
      beezUPStatus: BeezUPOrderStatusSchema,
      creationUtcDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The creation UTC date of the execution'),
        v.metadata({ examples: ['2017-04-01T13:10:03Z'] }),
      ),
      errorMessage: v.pipe(
        v.string(),
        v.description('The warning message during the execution'),
        v.metadata({ examples: ['This is an error message'] }),
      ),
      executionUUID: ExecutionUUIDSchema,
      lastUpdateUtcDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The last update UTC date of the execution'),
        v.metadata({ examples: ['2017-04-01T13:10:05Z'] }),
      ),
      marketplaceStatus: v.pipe(
        v.string(),
        v.description('The order marketplace status'),
        v.metadata({ examples: ['In_progress_3'] }),
      ),
      processingStatus: v.pipe(
        v.string(),
        v.description('The processing status of the execution'),
        v.metadata({ examples: ['Done'] }),
      ),
      warningMessage: v.pipe(
        v.string(),
        v.description('The warning message during the execution'),
        v.metadata({ examples: ['This is a warning'] }),
      ),
    }),
  ),
  v.description('The reporting related to a harvest order operation'),
)

export type HarvestOrderReporting = v.InferOutput<typeof HarvestOrderReportingSchema>

export const HeaderContentHtmlSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(1000)),
  v.description('Header Content HTML'),
)

export type HeaderContentHtml = v.InferOutput<typeof HeaderContentHtmlSchema>

export const HrefSchema = v.pipe(
  v.string(),
  v.description('Indicate the relative uri for this link'),
  v.metadata({ examples: ['/merchant/orders/v1/{marketplaceCode}/{IMNOrderId}'] }),
)

export type Href = v.InferOutput<typeof HrefSchema>

export const LinksImportationCancelLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/cancel',
          method: 'POST',
        },
      ],
    }),
  ),
])

export type LinksImportationCancelLink = v.InferOutput<typeof LinksImportationCancelLinkSchema>

export const LinksImportationGetImportationMonitoringLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c',
          method: 'GET',
        },
      ],
    }),
  ),
])

export type LinksImportationGetImportationMonitoringLink = v.InferOutput<
  typeof LinksImportationGetImportationMonitoringLinkSchema
>

export const ImportAlreadyInProgressResponseLinksSchema = v.pipe(
  v.object({
    cancelCurrentImportation: LinksImportationCancelLinkSchema,
    currentImportation: LinksImportationGetImportationMonitoringLinkSchema,
  }),
  v.description('The action links'),
)

export type ImportAlreadyInProgressResponseLinks = v.InferOutput<
  typeof ImportAlreadyInProgressResponseLinksSchema
>

export const ImportAlreadyInProgressResponseSchema = v.object({
  errors: v.pipe(
    v.array(BeezUPCommonUserErrorMessageSchema),
    v.description('The error message list'),
  ),
  links: ImportAlreadyInProgressResponseLinksSchema,
})

export type ImportAlreadyInProgressResponse = v.InferOutput<
  typeof ImportAlreadyInProgressResponseSchema
>

export const LinksImportationMapCustomColumnLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/customColumns/5b56bb78-bc0b-485e-abd8-8db7eed995cb/map',
          method: 'POST',
          parameters: {
            request: {
              in: 'body',
              required: true,
              schema: 'mapBeezUPColumnRequest',
              type: 'object',
            },
          },
        },
      ],
    }),
  ),
])

export type LinksImportationMapCustomColumnLink = v.InferOutput<
  typeof LinksImportationMapCustomColumnLinkSchema
>

export const LinksImportationGetProductSampleCustomColumnValueLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/productSamples/{productSampleIndex}/customColumns/5b56bb78-bc0b-485e-abd8-8db7eed995cb',
          method: 'GET',
          parameters: { productSampleIndex: { in: 'path', required: true, type: 'integer' } },
        },
      ],
    }),
  ),
])

export type LinksImportationGetProductSampleCustomColumnValueLink = v.InferOutput<
  typeof LinksImportationGetProductSampleCustomColumnValueLinkSchema
>

export const LinksImportationSaveCustomColumnLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/customColumns/{columnId}',
          method: 'POST',
          parameters: {
            columnId: { in: 'path', required: true, type: 'string' },
            request: {
              in: 'body',
              required: true,
              schema: 'createCustomColumnRequest',
              type: 'object',
            },
          },
        },
      ],
    }),
  ),
])

export type LinksImportationSaveCustomColumnLink = v.InferOutput<
  typeof LinksImportationSaveCustomColumnLinkSchema
>

export const LinksImportationUnmapCustomColumnLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/customColumns/5b56bb78-bc0b-485e-abd8-8db7eed995cb/map',
          method: 'POST',
        },
      ],
    }),
  ),
])

export type LinksImportationUnmapCustomColumnLink = v.InferOutput<
  typeof LinksImportationUnmapCustomColumnLinkSchema
>

export const ImportationCustomColumnLinksSchema = v.object({
  delete: LinksCatalogDeleteCustomColumnLinkSchema,
  expression: LinksCatalogGetCustomColumnExpressionLinkSchema,
  map: v.optional(LinksImportationMapCustomColumnLinkSchema),
  productSampleValue: v.optional(LinksImportationGetProductSampleCustomColumnValueLinkSchema),
  save: LinksImportationSaveCustomColumnLinkSchema,
  unmap: v.optional(LinksImportationUnmapCustomColumnLinkSchema),
})

export type ImportationCustomColumnLinks = v.InferOutput<typeof ImportationCustomColumnLinksSchema>

export const ImportationCustomColumnSchema = v.pipe(
  v.object({
    configuration: ColumnConfigurationSchema,
    id: ColumnIdSchema,
    links: ImportationCustomColumnLinksSchema,
    userColumName: UserColumNameSchema,
  }),
  v.description('The custom column configuration'),
)

export type ImportationCustomColumn = v.InferOutput<typeof ImportationCustomColumnSchema>

export const ImportationCustomColumnListSchema = v.object({
  customColumns: v.array(ImportationCustomColumnSchema),
  links: CustomColumnListLinksSchema,
})

export type ImportationCustomColumnList = v.InferOutput<typeof ImportationCustomColumnListSchema>

export const LinksImportationGetCustomColumnsLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/customColumns',
          method: 'GET',
        },
      ],
    }),
  ),
])

export type LinksImportationGetCustomColumnsLink = v.InferOutput<
  typeof LinksImportationGetCustomColumnsLinkSchema
>

export const ImportationCustomColumnListLinksSchema = v.object({
  add: v.optional(LinksImportationSaveCustomColumnLinkSchema),
  self: LinksImportationGetCustomColumnsLinkSchema,
})

export type ImportationCustomColumnListLinks = v.InferOutput<
  typeof ImportationCustomColumnListLinksSchema
>

export const LinksImportationCommitLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/commit',
          method: 'POST',
        },
      ],
    }),
  ),
])

export type LinksImportationCommitLink = v.InferOutput<typeof LinksImportationCommitLinkSchema>

export const LinksImportationCommitColumnsLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/commitColumns',
          method: 'POST',
        },
      ],
    }),
  ),
])

export type LinksImportationCommitColumnsLink = v.InferOutput<
  typeof LinksImportationCommitColumnsLinkSchema
>

export const LinksImportationConfigureRemainingCatalogColumnsLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/configureRemainingCatalogColumns',
          method: 'POST',
        },
      ],
    }),
  ),
])

export type LinksImportationConfigureRemainingCatalogColumnsLink = v.InferOutput<
  typeof LinksImportationConfigureRemainingCatalogColumnsLinkSchema
>

export const LinksImportationGetProductSampleLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/productSamples/{productSampleIndex}',
          method: 'GET',
          parameters: { productSampleIndex: { in: 'path', required: true, type: 'integer' } },
        },
      ],
    }),
  ),
])

export type LinksImportationGetProductSampleLink = v.InferOutput<
  typeof LinksImportationGetProductSampleLinkSchema
>

export const LinksImportationTechnicalProgressionLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/technicalProgression',
          method: 'GET',
        },
      ],
    }),
  ),
])

export type LinksImportationTechnicalProgressionLink = v.InferOutput<
  typeof LinksImportationTechnicalProgressionLinkSchema
>

export const ImportationMonitoringLinksSchema = v.pipe(
  v.object({
    activateAutoImport: v.optional(LinksImportationActivateAutoImportLinkSchema),
    cancel: v.optional(LinksImportationCancelLinkSchema),
    catalogColumns: v.optional(LinksImportationGetDetectedCatalogColumnsLinkSchema),
    commit: v.optional(LinksImportationCommitLinkSchema),
    commitColumns: v.optional(LinksImportationCommitColumnsLinkSchema),
    configureRemainingCatalogColumns: v.optional(
      LinksImportationConfigureRemainingCatalogColumnsLinkSchema,
    ),
    customColumns: v.optional(LinksImportationGetCustomColumnsLinkSchema),
    productSamples: v.optional(LinksImportationGetProductSampleLinkSchema),
    self: LinksImportationGetImportationMonitoringLinkSchema,
    technicalProgression: LinksImportationTechnicalProgressionLinkSchema,
  }),
  v.description('Applicable operations considering the state of the importation'),
)

export type ImportationMonitoringLinks = v.InferOutput<typeof ImportationMonitoringLinksSchema>

export const ImportationMonitoringSchema = v.pipe(
  v.object({
    beginUtcDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The start date of the importation'),
      v.metadata({ examples: ['2017-04-01T13:01:01Z'] }),
    ),
    errors: v.optional(
      v.pipe(
        v.array(BeezUPCommonUserErrorMessageSchema),
        v.description('In case of error a description will be indicated'),
      ),
    ),
    executionId: ExecutionIdSchema,
    lastUpdateUtcDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The last update of the reporting'),
      v.metadata({ examples: ['2017-04-01T13:10:09Z'] }),
    ),
    links: v.optional(ImportationMonitoringLinksSchema),
    steps: v.pipe(
      v.record(v.string(), v.boolean()),
      v.description(
        'Contains all steps of the importation process with a boolean. If true the step has been passed, false the step is not complete',
      ),
      v.metadata({
        examples: [
          {
            isCatalogImportComputeDiffCompleted: 'false',
            isCatalogImportPrepareReadCompleted: 'false',
            isCatalogUpdateCompleted: 'false',
            isSavedInDb: 'false',
          },
        ],
      }),
    ),
    success: v.pipe(
      v.boolean(),
      v.description('Indicates if the importation was successfully completed or not'),
      v.metadata({ examples: ['true'] }),
    ),
    userId: v.optional(BeezUPCommonUserIdSchema),
  }),
  v.description('Describe the reporting of the catalog importation'),
)

export type ImportationMonitoring = v.InferOutput<typeof ImportationMonitoringSchema>

export const LinksImportationGetReportLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e911432/report',
          method: 'GET',
        },
      ],
    }),
  ),
])

export type LinksImportationGetReportLink = v.InferOutput<
  typeof LinksImportationGetReportLinkSchema
>

export const ImportationReportingLinksSchema = v.partial(
  v.object({ report: LinksImportationGetReportLinkSchema }),
)

export type ImportationReportingLinks = v.InferOutput<typeof ImportationReportingLinksSchema>

export const ImportationReportingSchema = v.pipe(
  v.object({
    autoImported: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Indicate if this importation is an auto import or not.'),
        v.metadata({ examples: ['true'] }),
      ),
    ),
    beginUtcDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Indicate the begin UTC date of this importation.'),
      v.metadata({ examples: ['2017-04-01T13:01:01Z'] }),
    ),
    endUtcDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Indicate the end UTC date of this importation.'),
        v.metadata({ examples: ['2017-04-01T13:10:09Z'] }),
      ),
    ),
    errors: v.optional(
      v.pipe(
        v.array(BeezUPCommonUserErrorMessageSchema),
        v.description('Indicate the error message list related to this importation.'),
      ),
    ),
    executionId: ExecutionIdSchema,
    inputConfigurationUrl: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('Indicate the input url of this importation.'),
        v.metadata({ examples: ['http://blal.com/catalog.csv'] }),
      ),
    ),
    lastUpdateUtcDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Indicate the last update UTC date of the reporting.'),
      v.metadata({ examples: ['2017-04-01T13:10:09Z'] }),
    ),
    links: v.optional(ImportationReportingLinksSchema),
    stepName: v.optional(
      v.pipe(
        v.string(),
        v.description('The last step name of the importation process'),
        v.metadata({ examples: ['IsSaveInDb'] }),
      ),
    ),
    steps: v.pipe(
      v.record(v.string(), v.boolean()),
      v.description('Indicate the steps that have been passed during the importation process'),
      v.metadata({
        examples: [
          {
            isCatalogImportComputeDiffCompleted: 'false',
            isCatalogImportPrepareReadCompleted: 'false',
            isCatalogUpdateCompleted: 'false',
            isSavedInDb: 'false',
          },
        ],
      }),
    ),
    success: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Indicate if the importation succeed or not.'),
        v.metadata({ examples: ['true'] }),
      ),
    ),
    totalProductCount: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Indicate the total product count detected in the catalog during the importation.',
        ),
        v.metadata({ examples: ['101'] }),
      ),
    ),
    totalProductErrorCount: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Indicate the total product count in error detected in the catalog during the importation.',
        ),
        v.metadata({ examples: ['0'] }),
      ),
    ),
    totalProductSuccessCount: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Indicate the total product count in success in the catalog during the importation.',
        ),
        v.metadata({ examples: ['101'] }),
      ),
    ),
    userId: v.optional(BeezUPCommonUserIdSchema),
  }),
  v.description('The catalog importation reporting'),
)

export type ImportationReporting = v.InferOutput<typeof ImportationReportingSchema>

export const ImportationTechnicalProgressionSchema = v.partial(
  v.object({
    stepsProgression: v.pipe(
      v.record(v.string(), v.array(v.string())),
      v.description('Indicate for each step of the importation the uris to look at'),
    ),
  }),
)

export type ImportationTechnicalProgression = v.InferOutput<
  typeof ImportationTechnicalProgressionSchema
>

export const ImportationsResponseLinksSchema = v.partial(
  v.object({
    self: LinksImportationGetReportingsLinkSchema,
    start: LinksImportationStartManualUpdateLinkSchema,
  }),
)

export type ImportationsResponseLinks = v.InferOutput<typeof ImportationsResponseLinksSchema>

export const ImportationsResponseSchema = v.partial(
  v.object({
    importations: v.array(ImportationReportingSchema),
    links: ImportationsResponseLinksSchema,
  }),
)

export type ImportationsResponse = v.InferOutput<typeof ImportationsResponseSchema>

export const ImportationsPerStoreResponseSchema = v.record(v.string(), ImportationsResponseSchema)

export type ImportationsPerStoreResponse = v.InferOutput<typeof ImportationsPerStoreResponseSchema>

export const InfoSummarySchema = v.partial(
  v.object({
    informationArguments: v.record(v.string(), v.string()),
    informationCode: v.string(),
    informationMessage: v.string(),
    objectName: v.string(),
    propertyName: v.string(),
    propertyValue: v.string(),
  }),
)

export type InfoSummary = v.InferOutput<typeof InfoSummarySchema>

export const SuccessSummarySchema = v.partial(
  v.object({
    objectName: v.string(),
    propertyName: v.string(),
    propertyValue: v.string(),
    successArguments: v.record(v.string(), v.string()),
    successCode: v.string(),
    successMessage: v.string(),
  }),
)

export type SuccessSummary = v.InferOutput<typeof SuccessSummarySchema>

export const WarningSummarySchema = v.partial(
  v.object({
    technicalErrorMessage: v.string(),
    warningArguments: v.record(v.string(), v.string()),
    warningCode: v.string(),
    warningMessage: v.string(),
  }),
)

export type WarningSummary = v.InferOutput<typeof WarningSummarySchema>

export const InfoSummariesSchema = v.partial(
  v.object({
    errors: v.array(ErrorSummarySchema),
    informations: v.array(InfoSummarySchema),
    successes: v.array(SuccessSummarySchema),
    warnings: v.array(WarningSummarySchema),
  }),
)

export type InfoSummaries = v.InferOutput<typeof InfoSummariesSchema>

export const InitialsProfilePictureUrlSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/)),
  v.description('Indicate the url of your picture profil based on your initials'),
  v.metadata({ examples: ['https://dummyimage.com/50x50/000000/fff&text=AM'] }),
)

export type InitialsProfilePictureUrl = v.InferOutput<typeof InitialsProfilePictureUrlSchema>

export const InvoiceNumberSchema = v.pipe(
  v.string(),
  v.description('Your invoice number'),
  v.metadata({ examples: ['B1234'] }),
)

export type InvoiceNumber = v.InferOutput<typeof InvoiceNumberSchema>

export const InvoicePaymentStatusSchema = v.pipe(
  v.picklist(['Paid', 'NotPaid', 'PartiallyPaid', 'Loss']),
  v.description('The payment status'),
  v.metadata({ examples: ['Paid'] }),
)

export type InvoicePaymentStatus = v.InferOutput<typeof InvoicePaymentStatusSchema>

export const InvoiceSchema = v.object({
  amount: v.pipe(
    v.number(),
    v.description('The amount of your invoice'),
    v.metadata({ examples: ['101.42'] }),
  ),
  amountToBePaid: v.pipe(
    v.number(),
    v.description('The remaining amount to be paid for this invoice'),
    v.metadata({ examples: ['0.0'] }),
  ),
  contractId: ContractIdSchema,
  currencyCode: BeezUPCommonCurrencyCodeSchema,
  dueDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.metadata({ examples: ['2016-05-10'] }),
  ),
  invoiceDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.description('The invoice date'),
    v.metadata({ examples: ['2016-05-01'] }),
  ),
  invoiceNumber: InvoiceNumberSchema,
  invoiceUrl: v.optional(
    v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('The url of the invoice document'),
      v.metadata({
        examples: [
          'https://beezupbilling.blob.core.windows.net/invoicepdf/2000/CustomerUserId_00000000-0000-0000-0000-000000000000/ContractId_00000000-0000-0000-0000-000000000000/2000-01-01_B1234.pdf',
        ],
      }),
    ),
  ),
  paymentStatus: InvoicePaymentStatusSchema,
})

export type Invoice = v.InferOutput<typeof InvoiceSchema>

export const InvoiceListLinksSchema = v.object({ self: LinksGetInvoicesLinkSchema })

export type InvoiceListLinks = v.InferOutput<typeof InvoiceListLinksSchema>

export const InvoiceListSchema = v.object({
  invoices: v.pipe(
    v.array(InvoiceSchema),
    v.metadata({
      examples: [
        [
          {
            amount: '101',
            amountToBePaid: '0',
            contractId: '7098487a-86f6-4322-b8a5-b67f7363b3e7',
            currencyCode: 'EUR',
            dueDate: '2016-05-10',
            invoiceDate: '2016-05-01',
            invoiceNumber: 'B1234',
            invoiceUrl:
              'https://beezupbilling.blob.core.windows.net/invoicepdf/2000/CustomerUserId_00000000-0000-0000-0000-000000000000/ContractId_00000000-0000-0000-0000-000000000000/2000-01-01_B1234.pdf',
            paymentStatus: 'Paid',
          },
        ],
      ],
    }),
  ),
  links: InvoiceListLinksSchema,
})

export type InvoiceList = v.InferOutput<typeof InvoiceListSchema>

export const LastManualImportInputConfigurationSchema = v.pipe(
  v.object({ input: InputConfigurationSchema }),
  v.description('Last manual import input configuration'),
)

export type LastManualImportInputConfiguration = v.InferOutput<
  typeof LastManualImportInputConfigurationSchema
>

export const LinksMigrateLegacyTrackingChannelCatalogLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/legacyTracking/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/migrate',
          method: 'POST',
        },
      ],
    }),
  ),
])

export type LinksMigrateLegacyTrackingChannelCatalogLink = v.InferOutput<
  typeof LinksMigrateLegacyTrackingChannelCatalogLinkSchema
>

export const LinksGetLegacyTrackingChannelCatalogLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/legacyTracking/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0',
          method: 'GET',
        },
      ],
    }),
  ),
])

export type LinksGetLegacyTrackingChannelCatalogLink = v.InferOutput<
  typeof LinksGetLegacyTrackingChannelCatalogLinkSchema
>

export const LegacyTrackingChannelCatalogLinksSchema = v.pipe(
  v.object({
    migrate: v.optional(LinksMigrateLegacyTrackingChannelCatalogLinkSchema),
    self: LinksGetLegacyTrackingChannelCatalogLinkSchema,
  }),
  v.description('Indicates the actions you can do on a channel catalog'),
)

export type LegacyTrackingChannelCatalogLinks = v.InferOutput<
  typeof LegacyTrackingChannelCatalogLinksSchema
>

export const LegacyTrackingChannelCatalogSchema = v.pipe(
  v.object({ links: LegacyTrackingChannelCatalogLinksSchema }),
  v.description('The channel catalog'),
)

export type LegacyTrackingChannelCatalog = v.InferOutput<typeof LegacyTrackingChannelCatalogSchema>

export const LinksGetLegacyTrackingChannelCatalogsLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({ examples: [{ href: '/v2/user/legacyTracking/channelCatalogs', method: 'GET' }] }),
  ),
])

export type LinksGetLegacyTrackingChannelCatalogsLink = v.InferOutput<
  typeof LinksGetLegacyTrackingChannelCatalogsLinkSchema
>

export const LegacyTrackingChannelCatalogListLinksSchema = v.pipe(
  v.partial(v.object({ self: LinksGetLegacyTrackingChannelCatalogsLinkSchema })),
  v.description(
    'Indicates how global actions you can do like how to create a channel catalog, exclusion filter operators, etc...\n',
  ),
)

export type LegacyTrackingChannelCatalogListLinks = v.InferOutput<
  typeof LegacyTrackingChannelCatalogListLinksSchema
>

export const LegacyTrackingChannelCatalogListSchema = v.pipe(
  v.partial(
    v.object({
      channelCatalogs: v.pipe(
        v.record(v.string(), LegacyTrackingChannelCatalogSchema),
        v.description('The channel catalog list. The key is the channel catalog identifier'),
      ),
      links: LegacyTrackingChannelCatalogListLinksSchema,
    }),
  ),
  v.description('This is the index of the channel catalog API'),
)

export type LegacyTrackingChannelCatalogList = v.InferOutput<
  typeof LegacyTrackingChannelCatalogListSchema
>

export const OperationIdSchema = v.pipe(
  v.string(),
  v.description('The operationId to call.'),
  v.metadata({ examples: ['GetOrder'] }),
)

export type OperationId = v.InferOutput<typeof OperationIdSchema>

export const ParameterInSchema = v.pipe(
  v.picklist(['path', 'header', 'query', 'body', 'file']),
  v.description(
    '* path: if the parameter must be pass in the path uri\n* header: if the parameter must be passed in http header\n* query: if the parameter must be passed in querystring\n* body: if the parameter must be passed in the body\n* file: if the parameter must be passed in a multipart/form-data (https://swagger.io/docs/specification/2-0/file-upload/)\n',
  ),
  v.metadata({ examples: ['path'] }),
)

export type ParameterIn = v.InferOutput<typeof ParameterInSchema>

export const ValidationPatternSchema = v.pipe(
  v.string(),
  v.description('The regular expression to validate the value'),
  v.metadata({ examples: ['*.-api$'] }),
)

export type ValidationPattern = v.InferOutput<typeof ValidationPatternSchema>

export const ParameterTypeSchema = v.pipe(
  v.optional(
    v.picklist([
      'string',
      'integer',
      'number',
      'boolean',
      'object',
      'array',
      'date',
      'date-time',
      'file',
    ]),
    'string',
  ),
  v.description('The value type of the parameter'),
  v.metadata({ examples: ['string'] }),
)

export type ParameterType = v.InferOutput<typeof ParameterTypeSchema>

export const LinkParameterProperty3Schema = v.object({
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('description of the parameter'),
      v.metadata({ examples: ['the store identifier'] }),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The label corresponding to the link parameter property. This label is automatically translated based on the Accept-Language http header.',
      ),
      v.metadata({ examples: ['The translated label'] }),
    ),
  ),
  lovLink: v.optional(LOVLink3Schema),
  lovRequired: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "If true, you MUST use indicate a value from the list of values otherwise it's a freetext",
      ),
      v.metadata({ examples: ['true'] }),
    ),
  ),
  pattern: v.optional(ValidationPatternSchema),
  required: v.optional(v.pipe(v.boolean(), v.metadata({ examples: ['true'] }))),
  schema: v.optional(
    v.pipe(
      v.string(),
      v.description('schema of the parameter'),
      v.metadata({ examples: ['orderListRequest'] }),
    ),
  ),
  type: ParameterTypeSchema,
  value: v.optional(
    v.pipe(
      v.object({}),
      v.description('The value of the parameter. It can be an integer a string or an object.'),
    ),
  ),
})

export type LinkParameterProperty3 = v.InferOutput<typeof LinkParameterProperty3Schema>

export const LinkParameter3Schema = v.object({
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('description of the parameter'),
      v.metadata({ examples: ['the store identifier'] }),
    ),
  ),
  in: ParameterInSchema,
  label: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The label corresponding to the link parameter. This label is automatically translated based on the Accept-Language http header.',
      ),
      v.metadata({ examples: ['The translated label'] }),
    ),
  ),
  lovLink: v.optional(LOVLink3Schema),
  lovRequired: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "If true, you MUST indicate a value from the list of values otherwise it's a freetext",
      ),
      v.metadata({ examples: ['true'] }),
    ),
  ),
  pattern: v.optional(ValidationPatternSchema),
  properties: v.optional(
    v.pipe(
      v.record(v.string(), LinkParameterProperty3Schema),
      v.description(
        'If the parameter is an object with flexible properties (additionProperties/dictionary), we will describe the properties of the object.',
      ),
    ),
  ),
  required: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: ['true'] })),
  schema: v.optional(
    v.pipe(
      v.string(),
      v.description('schema of the parameter'),
      v.metadata({ examples: ['orderListRequest'] }),
    ),
  ),
  value: v.optional(
    v.pipe(
      v.object({}),
      v.description('The value of the parameter. It can be an integer a string or an object.'),
    ),
  ),
})

export type LinkParameter3 = v.InferOutput<typeof LinkParameter3Schema>

export const LinkParameter3TypesSchema = v.record(v.string(), LinkParameter3Schema)

export type LinkParameter3Types = v.InferOutput<typeof LinkParameter3TypesSchema>

export const Link3Schema = v.object({
  allOptionalParamsProvided: v.optional(
    v.pipe(v.boolean(), v.description('indicates whether all optionals params have been provided')),
  ),
  allRequiredParamsProvided: v.optional(
    v.pipe(v.boolean(), v.description('indicates whether all required params have been provided')),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('The description of the link'),
      v.metadata({ examples: ['This is a description link'] }),
    ),
  ),
  docUrl: v.optional(DocUrlSchema),
  href: HrefSchema,
  info: v.optional(InfoSummariesSchema),
  label: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The label corresponding to the link. This label is automatically translated based on the Accept-Language http header.',
      ),
      v.metadata({ examples: ['The translated label'] }),
    ),
  ),
  method: v.optional(HttpMethodSchema),
  operationId: v.optional(OperationIdSchema),
  parameters: v.optional(LinkParameter3TypesSchema),
  rel: v.optional(
    v.pipe(v.string(), v.description('Indicate the relation name related to the link')),
  ),
  urlTemplated: v.optional(
    v.pipe(v.boolean(), v.description('indicates whether the href is templated or not')),
  ),
})

export type Link3 = v.InferOutput<typeof Link3Schema>

export const LinkClickToOrderTypeSchema = v.pipe(
  v.optional(v.picklist(['OnPurchaseDate', 'OnClickDate']), 'OnPurchaseDate'),
  v.metadata({ examples: ['OnClickDate'] }),
)

export type LinkClickToOrderType = v.InferOutput<typeof LinkClickToOrderTypeSchema>

export const LinksChangeOrderLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.partial(
    v.object({
      rel: v.pipe(
        v.string(),
        v.description('Indicate the relation name related to the link'),
        v.metadata({ examples: ['self'] }),
      ),
    }),
  ),
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/marketplaces/orders/Amazon/1001/00000000000000000000000000000000000000000000000/ShipOrder',
          method: 'POST',
          parameters: {
            'If-Match': {
              in: 'header',
              required: true,
              type: 'string',
              value: '"ca071a4580129f932a03971968ffef69"',
            },
            request: {
              in: 'body',
              properties: {
                order_Shipping_CarrierName: {
                  lovLink: { href: '/v2/user/PriceMinisterCarrierName' },
                  lovRequired: 'true',
                  required: true,
                  type: 'string',
                },
                order_Shipping_FulfillmentDate: { required: true, type: 'date-time' },
                order_Shipping_Method: {
                  lovLink: { href: '/v2/user/ShippingMethod_PriceMinister' },
                  lovRequired: 'false',
                  required: true,
                  type: 'string',
                },
                order_Shipping_ShipperTrackingNumber: { required: true, type: 'string' },
              },
              schema: 'changeOrderRequest',
              type: 'object',
            },
            testMode: { in: 'query', required: false, type: 'boolean', value: 'false' },
            userName: { in: 'query', required: true, type: 'string' },
          },
          rel: 'ShipOrder',
          templated: 'true',
        },
      ],
    }),
  ),
])

export type LinksChangeOrderLink = v.InferOutput<typeof LinksChangeOrderLinkSchema>

export const LinksChangeOrderV3LinkSchema = v.intersect([
  Link3Schema,
  v.partial(
    v.object({
      rel: v.pipe(
        v.string(),
        v.description('Indicate the relation name related to the link'),
        v.metadata({ examples: ['self'] }),
      ),
    }),
  ),
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/orders/v3/Amazon/1001/00000000000000000000000000000000000000000000000/ShipOrder',
          method: 'POST',
          parameters: {
            'If-Match': {
              in: 'header',
              required: true,
              type: 'string',
              value: '"ca071a4580129f932a03971968ffef69"',
            },
            request: {
              in: 'body',
              properties: {
                order_Shipping_CarrierName: {
                  lovLink: { href: '/v2/user/PriceMinisterCarrierName' },
                  lovRequired: 'true',
                  required: true,
                  type: 'string',
                },
                order_Shipping_FulfillmentDate: { required: true, type: 'date-time' },
                order_Shipping_Method: {
                  lovLink: { href: '/v2/user/ShippingMethod_PriceMinister' },
                  lovRequired: 'false',
                  required: true,
                  type: 'string',
                },
                order_Shipping_ShipperTrackingNumber: { required: true, type: 'string' },
              },
              schema: 'changeOrderRequest',
              type: 'object',
            },
            testMode: { in: 'query', required: false, type: 'boolean', value: 'false' },
            userName: { in: 'query', required: true, type: 'string' },
          },
          rel: 'ShipOrder',
          templated: 'true',
        },
      ],
    }),
  ),
])

export type LinksChangeOrderV3Link = v.InferOutput<typeof LinksChangeOrderV3LinkSchema>

export const LinksClearMerchantOrderInfoLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/marketplaces/orders/Amazon/1001/00000000000000000000000000000000000000000000000/clearMerchantOrderInfo',
          method: 'POST',
        },
      ],
    }),
  ),
])

export type LinksClearMerchantOrderInfoLink = v.InferOutput<
  typeof LinksClearMerchantOrderInfoLinkSchema
>

export const LinksClearMerchantOrderInfoListLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [{ href: '/v2/user/marketplaces/orders/clearMerchantOrderInfos', method: 'POST' }],
    }),
  ),
])

export type LinksClearMerchantOrderInfoListLink = v.InferOutput<
  typeof LinksClearMerchantOrderInfoListLinkSchema
>

export const LinksClearMerchantOrderInfoListV3LinkSchema = v.intersect([
  Link3Schema,
  v.pipe(
    v.any(),
    v.metadata({ examples: [{ href: '/orders/v3/clearMerchantOrderInfos', method: 'POST' }] }),
  ),
])

export type LinksClearMerchantOrderInfoListV3Link = v.InferOutput<
  typeof LinksClearMerchantOrderInfoListV3LinkSchema
>

export const LinksClearMerchantOrderInfoV3LinkSchema = v.intersect([
  Link3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/orders/v3/Amazon/1001/00000000000000000000000000000000000000000000000/clearMerchantOrderInfo',
          method: 'POST',
        },
      ],
    }),
  ),
])

export type LinksClearMerchantOrderInfoV3Link = v.InferOutput<
  typeof LinksClearMerchantOrderInfoV3LinkSchema
>

export const LinksConfigureChannelCatalogExclusionFiltersCopyLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/exclusionFilters/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/copy',
          method: 'POST',
        },
      ],
    }),
  ),
])

export type LinksConfigureChannelCatalogExclusionFiltersCopyLink = v.InferOutput<
  typeof LinksConfigureChannelCatalogExclusionFiltersCopyLinkSchema
>

export const LinksConfigureChannelCatalogProductValueOverrideCopyLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/products/578419df-1bbf-41a6-96fa-862e42182b67/overrides/copy',
          method: 'POST',
        },
      ],
    }),
  ),
])

export type LinksConfigureChannelCatalogProductValueOverrideCopyLink = v.InferOutput<
  typeof LinksConfigureChannelCatalogProductValueOverrideCopyLinkSchema
>

export const LinksCreateRuleLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/analytics/10af9486-e28e-47ab-b045-e13e4acd55c3/rules',
          method: 'POST',
          parameters: {
            request: {
              in: 'body',
              schema: 'createRuleRequest',
              type: 'object',
              value: {
                endUtcDate: '2017-09-30T10:42:40.001Z',
                optimisationActionName: 'reenable',
                reportFilterId: 'fb19c53c-2f63-4262-9d94-2d7faa500acd',
                ruleName: 'My rule',
                startUtcDate: '2016-08-29T09:12:33.001Z',
              },
            },
          },
        },
      ],
    }),
  ),
])

export type LinksCreateRuleLink = v.InferOutput<typeof LinksCreateRuleLinkSchema>

export const LinksDeleteReportFilterLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/analytics/8f95eb1a-3691-4750-950d-a13c4a8a9bcc/reports/filters/fb19c53c-2f63-4262-9d94-2d7faa500acd',
          method: 'DELETE',
        },
      ],
    }),
  ),
])

export type LinksDeleteReportFilterLink = v.InferOutput<typeof LinksDeleteReportFilterLinkSchema>

export const LinksDeleteRuleLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/analytics/10af9486-e28e-47ab-b045-e13e4acd55c3/rules/c38006b4-29d0-4b8a-978b-701a0b12d5a8',
          method: 'DELETE',
        },
      ],
    }),
  ),
])

export type LinksDeleteRuleLink = v.InferOutput<typeof LinksDeleteRuleLinkSchema>

export const LinksDisableRuleLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/analytics/10af9486-e28e-47ab-b045-e13e4acd55c3/rules/c38006b4-29d0-4b8a-978b-701a0b12d5a8/disable',
          method: 'POST',
        },
      ],
    }),
  ),
])

export type LinksDisableRuleLink = v.InferOutput<typeof LinksDisableRuleLinkSchema>

export const LinksEnableRuleLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/analytics/10af9486-e28e-47ab-b045-e13e4acd55c3/rules/c38006b4-29d0-4b8a-978b-701a0b12d5a8/enable',
          method: 'POST',
        },
      ],
    }),
  ),
])

export type LinksEnableRuleLink = v.InferOutput<typeof LinksEnableRuleLinkSchema>

export const LinksExportOrdersLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/marketplaces/orders/exportations',
          method: 'POST',
          properties: {
            request: {
              in: 'body',
              required: true,
              schema: 'exportOrderListRequest',
              type: 'object',
            },
          },
        },
      ],
    }),
  ),
])

export type LinksExportOrdersLink = v.InferOutput<typeof LinksExportOrdersLinkSchema>

export const LinksGetChannelCatalogExclusionFiltersCopyLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/exclusionFilters/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/copy',
          method: 'GET',
        },
      ],
    }),
  ),
])

export type LinksGetChannelCatalogExclusionFiltersCopyLink = v.InferOutput<
  typeof LinksGetChannelCatalogExclusionFiltersCopyLinkSchema
>

export const LinksGetChannelCatalogProductValueOverrideCopyLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/products/578419df-1bbf-41a6-96fa-862e42182b67/overrides/copy',
          method: 'GET',
        },
      ],
    }),
  ),
])

export type LinksGetChannelCatalogProductValueOverrideCopyLink = v.InferOutput<
  typeof LinksGetChannelCatalogProductValueOverrideCopyLinkSchema
>

export const LinksGetChannelsIndexLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(v.any(), v.metadata({ examples: [{ href: '/v2/public/channels', method: 'GET' }] })),
])

export type LinksGetChannelsIndexLink = v.InferOutput<typeof LinksGetChannelsIndexLinkSchema>

export const LinksGetChannelsLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(v.any(), v.metadata({ examples: [{ href: '/v2/public/channels/FRA', method: 'GET' }] })),
])

export type LinksGetChannelsLink = v.InferOutput<typeof LinksGetChannelsLinkSchema>

export const LinksGetMarketplaceAccountsSynchronizationLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({ examples: [{ href: '/v2/user/marketplaces/orders/status', method: 'GET' }] }),
  ),
])

export type LinksGetMarketplaceAccountsSynchronizationLink = v.InferOutput<
  typeof LinksGetMarketplaceAccountsSynchronizationLinkSchema
>

export const LinksGetMarketplaceAccountsSynchronizationV3LinkSchema = v.intersect([
  Link3Schema,
  v.pipe(v.any(), v.metadata({ examples: [{ href: '/orders/v3/status', method: 'GET' }] })),
])

export type LinksGetMarketplaceAccountsSynchronizationV3Link = v.InferOutput<
  typeof LinksGetMarketplaceAccountsSynchronizationV3LinkSchema
>

export const LinksGetMarketplaceChannelCatalogsLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(v.any(), v.metadata({ examples: [{ href: '/v2/user/marketplaces/channelcatalogs' }] })),
])

export type LinksGetMarketplaceChannelCatalogsLink = v.InferOutput<
  typeof LinksGetMarketplaceChannelCatalogsLinkSchema
>

export const LinksGetOrderExportationsLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [{ href: '/v2/user/marketplaces/orders/exportations', method: 'GET' }],
    }),
  ),
])

export type LinksGetOrderExportationsLink = v.InferOutput<
  typeof LinksGetOrderExportationsLinkSchema
>

export const LinksGetOrderHistoryLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/marketplaces/orders/Amazon/1001/00000000000000000000000000000000000000000000000/history',
          method: 'GET',
        },
      ],
    }),
  ),
])

export type LinksGetOrderHistoryLink = v.InferOutput<typeof LinksGetOrderHistoryLinkSchema>

export const LinksGetOrderHistoryV3LinkSchema = v.intersect([
  Link3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/orders/v3/Amazon/1001/00000000000000000000000000000000000000000000000/history',
          method: 'GET',
        },
      ],
    }),
  ),
])

export type LinksGetOrderHistoryV3Link = v.InferOutput<typeof LinksGetOrderHistoryV3LinkSchema>

export const LinksGetOrderIndexLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({ examples: [{ href: '/v2/user/marketplaces/orders', method: 'GET' }] }),
  ),
])

export type LinksGetOrderIndexLink = v.InferOutput<typeof LinksGetOrderIndexLinkSchema>

export const LinksGetOrderLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/marketplaces/orders/Amazon/1001/00000000000000000000000000000000000000000000000',
          method: 'GET',
        },
      ],
    }),
  ),
])

export type LinksGetOrderLink = v.InferOutput<typeof LinksGetOrderLinkSchema>

export const LinksGetOrderListFullLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/marketplaces/orders/list/full',
          method: 'POST',
          properties: {
            'Accept-Encoding': { in: 'header', required: true, schema: 'string', type: '​array' },
            request: { in: 'body', required: false, schema: 'orderListRequest', type: 'object' },
          },
        },
      ],
    }),
  ),
])

export type LinksGetOrderListFullLink = v.InferOutput<typeof LinksGetOrderListFullLinkSchema>

export const LinksGetOrderListFullV3LinkSchema = v.intersect([
  Link3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/orders/v3/list/full',
          method: 'POST',
          properties: {
            'Accept-Encoding': { in: 'header', required: true, type: 'string' },
            request: { in: 'body', required: false, schema: 'orderListRequest', type: 'object' },
          },
        },
      ],
    }),
  ),
])

export type LinksGetOrderListFullV3Link = v.InferOutput<typeof LinksGetOrderListFullV3LinkSchema>

export const LinksGetOrderListLightLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/marketplaces/orders/list/light',
          method: 'POST',
          properties: {
            request: { in: 'body', required: false, schema: 'orderListRequest', type: 'object' },
          },
        },
      ],
    }),
  ),
])

export type LinksGetOrderListLightLink = v.InferOutput<typeof LinksGetOrderListLightLinkSchema>

export const LinksGetOrderListLightV3LinkSchema = v.intersect([
  Link3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/orders/v3/list/light',
          method: 'POST',
          properties: {
            request: { in: 'body', required: false, schema: 'orderListRequest', type: 'object' },
          },
        },
      ],
    }),
  ),
])

export type LinksGetOrderListLightV3Link = v.InferOutput<typeof LinksGetOrderListLightV3LinkSchema>

export const LinksGetOrderV3LinkSchema = v.intersect([
  Link3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/orders/v3/Amazon/1001/00000000000000000000000000000000000000000000000',
          method: 'GET',
        },
      ],
    }),
  ),
])

export type LinksGetOrderV3Link = v.InferOutput<typeof LinksGetOrderV3LinkSchema>

export const LinksGetPublicListOfValuesLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({ examples: [{ href: '/v2/public/lov/ChannelType', method: 'GET' }] }),
  ),
])

export type LinksGetPublicListOfValuesLink = v.InferOutput<
  typeof LinksGetPublicListOfValuesLinkSchema
>

export const LinksGetPublicLovIndexLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(v.any(), v.metadata({ examples: [{ href: '/v2/public/lov', method: 'GET' }] })),
])

export type LinksGetPublicLovIndexLink = v.InferOutput<typeof LinksGetPublicLovIndexLinkSchema>

export const LinksGetReportFilterLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/analytics/10af9486-e28e-47ab-b045-e13e4acd55c3/reports/filters/fb19c53c-2f63-4262-9d94-2d7faa500acd',
          method: 'GET',
        },
      ],
    }),
  ),
])

export type LinksGetReportFilterLink = v.InferOutput<typeof LinksGetReportFilterLinkSchema>

export const LinksGetRuleLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/analytics/10af9486-e28e-47ab-b045-e13e4acd55c3/rules/c38006b4-29d0-4b8a-978b-701a0b12d5a8',
          method: 'GET',
        },
      ],
    }),
  ),
])

export type LinksGetRuleLink = v.InferOutput<typeof LinksGetRuleLinkSchema>

export const LinksGetRulesExecutionsLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/analytics/10af9486-e28e-47ab-b045-e13e4acd55c3/rules/executions',
          method: 'GET',
        },
      ],
    }),
  ),
])

export type LinksGetRulesExecutionsLink = v.InferOutput<typeof LinksGetRulesExecutionsLinkSchema>

export const LinksGetUserListOfValuesLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({ examples: [{ href: '/v2/user/lov/Go2CultureName', method: 'GET' }] }),
  ),
])

export type LinksGetUserListOfValuesLink = v.InferOutput<typeof LinksGetUserListOfValuesLinkSchema>

export const LinksGetUserLovIndexLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(v.any(), v.metadata({ examples: [{ href: '/v2/user/lov', method: 'GET' }] })),
])

export type LinksGetUserLovIndexLink = v.InferOutput<typeof LinksGetUserLovIndexLinkSchema>

export const LinksHarvestAllLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({ examples: [{ href: '/v2/user/marketplaces/orders/harvest', method: 'POST' }] }),
  ),
])

export type LinksHarvestAllLink = v.InferOutput<typeof LinksHarvestAllLinkSchema>

export const LinksHarvestAllV3LinkSchema = v.intersect([
  Link3Schema,
  v.pipe(v.any(), v.metadata({ examples: [{ href: '/orders/v3/harvest', method: 'POST' }] })),
])

export type LinksHarvestAllV3Link = v.InferOutput<typeof LinksHarvestAllV3LinkSchema>

export const LinksHarvestOrderLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/marketplaces/orders/Amazon/1001/00000000000000000000000000000000000000000000000/harvest',
          method: 'POST',
        },
      ],
    }),
  ),
])

export type LinksHarvestOrderLink = v.InferOutput<typeof LinksHarvestOrderLinkSchema>

export const LinksHarvestOrderV3LinkSchema = v.intersect([
  Link3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/orders/v3/Amazon/1001#/00000000000000000000000000000000000000000000000/harvest',
          method: 'POST',
        },
      ],
    }),
  ),
])

export type LinksHarvestOrderV3Link = v.InferOutput<typeof LinksHarvestOrderV3LinkSchema>

export const LinksImportationDeleteCustomColumnLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/customColumns/5b56bb78-bc0b-485e-abd8-8db7eed995cb',
          method: 'DELETE',
        },
      ],
    }),
  ),
])

export type LinksImportationDeleteCustomColumnLink = v.InferOutput<
  typeof LinksImportationDeleteCustomColumnLinkSchema
>

export const LinksImportationGetCustomColumnExpressionLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/customColumns/5b56bb78-bc0b-485e-abd8-8db7eed995cb/expression',
          method: 'GET',
        },
      ],
    }),
  ),
])

export type LinksImportationGetCustomColumnExpressionLink = v.InferOutput<
  typeof LinksImportationGetCustomColumnExpressionLinkSchema
>

export const LinksMoveDownRuleLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/analytics/10af9486-e28e-47ab-b045-e13e4acd55c3/rules/c38006b4-29d0-4b8a-978b-701a0b12d5a8/movedown',
          method: 'POST',
        },
      ],
    }),
  ),
])

export type LinksMoveDownRuleLink = v.InferOutput<typeof LinksMoveDownRuleLinkSchema>

export const LinksMoveUpRuleLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/analytics/10af9486-e28e-47ab-b045-e13e4acd55c3/rules/c38006b4-29d0-4b8a-978b-701a0b12d5a8/moveup',
          method: 'POST',
        },
      ],
    }),
  ),
])

export type LinksMoveUpRuleLink = v.InferOutput<typeof LinksMoveUpRuleLinkSchema>

export const LinksPublishCatalogToMarketplaceLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        { href: '/v2/user/marketplaces/channelcatalogs/publications/Cdiscount/123/publish' },
      ],
    }),
  ),
])

export type LinksPublishCatalogToMarketplaceLink = v.InferOutput<
  typeof LinksPublishCatalogToMarketplaceLinkSchema
>

export const LinksRunRuleLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/analytics/10af9486-e28e-47ab-b045-e13e4acd55c3/rules/c38006b4-29d0-4b8a-978b-701a0b12d5a8/run',
          method: 'POST',
        },
      ],
    }),
  ),
])

export type LinksRunRuleLink = v.InferOutput<typeof LinksRunRuleLinkSchema>

export const LinksRunRulesLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/analytics/10af9486-e28e-47ab-b045-e13e4acd55c3/rules/run',
          method: 'POST',
        },
      ],
    }),
  ),
])

export type LinksRunRulesLink = v.InferOutput<typeof LinksRunRulesLinkSchema>

export const LinksSaveReportFilterLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/analytics/8f95eb1a-3691-4750-950d-a13c4a8a9bcc/reports/filters/{reportFilterId}',
          method: 'PUT',
          parameters: [{ in: 'path', name: 'reportFilterId', type: 'string' }],
          templated: 'true',
        },
      ],
    }),
  ),
])

export type LinksSaveReportFilterLink = v.InferOutput<typeof LinksSaveReportFilterLinkSchema>

export const LinksSetMerchantOrderInfoLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/marketplaces/orders/Amazon/1001/00000000000000000000000000000000000000000000000/setMerchantOrderInfo',
          method: 'POST',
          parameters: {
            request: { in: 'body', schema: 'setMerchantOrderInfoRequest', type: 'object' },
          },
        },
      ],
    }),
  ),
])

export type LinksSetMerchantOrderInfoLink = v.InferOutput<
  typeof LinksSetMerchantOrderInfoLinkSchema
>

export const LinksSetMerchantOrderInfoListLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/marketplaces/orders/setMerchantOrderInfos',
          method: 'POST',
          parameters: {
            request: {
              in: 'body',
              required: true,
              schema: 'setMerchantOrderInfoRequest',
              type: 'object',
            },
          },
        },
      ],
    }),
  ),
])

export type LinksSetMerchantOrderInfoListLink = v.InferOutput<
  typeof LinksSetMerchantOrderInfoListLinkSchema
>

export const LinksSetMerchantOrderInfoListV3LinkSchema = v.intersect([
  Link3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/orders/v3/setMerchantOrderInfos',
          method: 'POST',
          parameters: {
            request: {
              in: 'body',
              required: true,
              schema: 'setMerchantOrderInfoRequest',
              type: 'object',
            },
          },
        },
      ],
    }),
  ),
])

export type LinksSetMerchantOrderInfoListV3Link = v.InferOutput<
  typeof LinksSetMerchantOrderInfoListV3LinkSchema
>

export const LinksSetMerchantOrderInfoV3LinkSchema = v.intersect([
  Link3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/orders/v3/Amazon/1001/00000000000000000000000000000000000000000000000/setMerchantOrderInfo',
          method: 'POST',
          parameters: {
            request: { in: 'body', schema: 'setMerchantOrderInfoRequest', type: 'object' },
          },
        },
      ],
    }),
  ),
])

export type LinksSetMerchantOrderInfoV3Link = v.InferOutput<
  typeof LinksSetMerchantOrderInfoV3LinkSchema
>

export const LinksUpdateRuleLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/analytics/10af9486-e28e-47ab-b045-e13e4acd55c3/rules/c38006b4-29d0-4b8a-978b-701a0b12d5a8',
          method: 'PATCH',
          parameters: {
            request: {
              in: 'body',
              schema: 'updateRuleRequest',
              type: 'object',
              value: {
                'endUtcDate"': '2016-08-29T09:12:33.001Z',
                ruleName: 'My Rule Renamed',
                startUtcDate: '2016-08-29T09:12:33.001Z',
              },
            },
          },
        },
      ],
    }),
  ),
])

export type LinksUpdateRuleLink = v.InferOutput<typeof LinksUpdateRuleLinkSchema>

export const LinksCreateStoreLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(v.any(), v.metadata({ examples: [{ href: '/v2/user/customer/stores', method: 'POST' }] })),
])

export type LinksCreateStoreLink = v.InferOutput<typeof LinksCreateStoreLinkSchema>

export const LinksDeleteStoreLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        { href: '/v2/user/customer/stores/51afae05-277e-4902-8b17-5a811a23a2c6', method: 'DELETE' },
      ],
    }),
  ),
])

export type LinksDeleteStoreLink = v.InferOutput<typeof LinksDeleteStoreLinkSchema>

export const LinksDeleteStoreShareLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/stores/51afae05-277e-4902-8b17-5a811a23a2c6/shares/277596c1-a5a9-4cce-9f34-b5906451a98f',
          method: 'DELETE',
        },
      ],
    }),
  ),
])

export type LinksDeleteStoreShareLink = v.InferOutput<typeof LinksDeleteStoreShareLinkSchema>

export const LinksGetStoreLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        { href: '/v2/user/customer/stores/51afae05-277e-4902-8b17-5a811a23a2c6', method: 'GET' },
      ],
    }),
  ),
])

export type LinksGetStoreLink = v.InferOutput<typeof LinksGetStoreLinkSchema>

export const LinksGetStoreSharesLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/customer/stores/51afae05-277e-4902-8b17-5a811a23a2c6/shares',
          method: 'GET',
        },
      ],
    }),
  ),
])

export type LinksGetStoreSharesLink = v.InferOutput<typeof LinksGetStoreSharesLinkSchema>

export const LinksSaveStoreAlertsLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/customer/stores/51afae05-277e-4902-8b17-5a811a23a2c6/alerts',
          method: 'POST',
        },
      ],
    }),
  ),
])

export type LinksSaveStoreAlertsLink = v.InferOutput<typeof LinksSaveStoreAlertsLinkSchema>

export const LinksShareStoreLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        {
          href: '/v2/user/customer/stores/51afae05-277e-4902-8b17-5a811a23a2c6/shares',
          method: 'POST',
          parameters: { email: { in: 'body', required: true, type: 'string' } },
        },
      ],
    }),
  ),
])

export type LinksShareStoreLink = v.InferOutput<typeof LinksShareStoreLinkSchema>

export const LinksUpdateStoreLinkSchema = v.intersect([
  BeezUPCommonLink3Schema,
  v.pipe(
    v.any(),
    v.metadata({
      examples: [
        { href: '/v2/user/customer/stores/51afae05-277e-4902-8b17-5a811a23a2c6', method: 'PATCH' },
      ],
    }),
  ),
])

export type LinksUpdateStoreLink = v.InferOutput<typeof LinksUpdateStoreLinkSchema>

export const ListOfValueItemSchema = v.pipe(
  v.object({
    codeIdentifier: v.pipe(v.string(), v.metadata({ examples: ['FRA'] })),
    intIdentifier: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: ['1'] }),
    ),
    position: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: ['1'] }),
      ),
    ),
    translationText: v.optional(v.pipe(v.string(), v.metadata({ examples: ['France'] }))),
  }),
  v.description('This object is used by LOV apis'),
)

export type ListOfValueItem = v.InferOutput<typeof ListOfValueItemSchema>

export const LoginRequestSchema = v.object({
  login: BeezUPCommonEmailSchema,
  password: v.pipe(
    v.string(),
    v.description('Your password'),
    v.metadata({ examples: ['I@mW0nder$Full'] }),
  ),
})

export type LoginRequest = v.InferOutput<typeof LoginRequestSchema>

export const MapBeezUPColumnRequestSchema = v.object({
  beezUPColumnName: BeezUPCommonBeezUPColumnNameSchema,
})

export type MapBeezUPColumnRequest = v.InferOutput<typeof MapBeezUPColumnRequestSchema>

export const MarginTypeSchema = v.pipe(
  v.optional(v.picklist(['Tracker', 'Global']), 'Tracker'),
  v.metadata({ examples: ['Global'] }),
)

export type MarginType = v.InferOutput<typeof MarginTypeSchema>

export const PublicationStrategyKindSchema = v.pipe(
  v.optional(v.picklist(['Delta', 'Full']), 'Delta'),
  v.description(
    'Define the publication strategy kind, for that you have 2 choices \n* Delta - This is the recommanded publication strategy kind, this strategy will push to the marketplace only the difference between your catalog and the previous published feeds done by BeezUP. \n* Full - If you want to force the publication of all your catalog feeds to the marketplace. \n      !WARNING! Depending to the marketplace this operation will purge the existing offers on the marketplace that are not in the catalog or unknown from the publication feed referential.\n',
  ),
)

export type PublicationStrategyKind = v.InferOutput<typeof PublicationStrategyKindSchema>

export const PublicationStrategySchema = v.pipe(v.string(), v.description('The Publication Type'))

export type PublicationStrategy = v.InferOutput<typeof PublicationStrategySchema>

export const MarketplaceChannelCatalogPublicationOptionSchema = v.object({
  feedType: FeedTypeSchema,
  kind: PublicationStrategyKindSchema,
  link: LinksPublishCatalogToMarketplaceLinkSchema,
  strategy: PublicationStrategySchema,
  withUnpublish: v.boolean(),
})

export type MarketplaceChannelCatalogPublicationOption = v.InferOutput<
  typeof MarketplaceChannelCatalogPublicationOptionSchema
>

export const MarketplaceChannelCatalogLinksSchema = v.pipe(
  v.object({
    properties: LinksGetChannelCatalogMarketplacePropertiesLinkSchema,
    publications: v.optional(LinksGetPublicationsLinkSchema),
    publishOptions: v.optional(v.array(MarketplaceChannelCatalogPublicationOptionSchema)),
    settings: LinksGetChannelCatalogMarketplaceSettingsLinkSchema,
  }),
  v.description(
    'Indicate the actions you can do on a channel catalog. If the settings are valid, you will be able to access to the publication history.',
  ),
)

export type MarketplaceChannelCatalogLinks = v.InferOutput<
  typeof MarketplaceChannelCatalogLinksSchema
>

export const MarketplaceChannelCatalogLovLinksSchema = v.pipe(
  v.partial(
    v.object({
      cancelationReasonCodeLOV: BeezUPCommonLOVLink3Schema,
      carrierCodeLOV: BeezUPCommonLOVLink3Schema,
      marketplaceStorePropertyGroupLOV: BeezUPCommonLOVLink3Schema,
      marketplaceStorePropertyLOV: BeezUPCommonLOVLink3Schema,
      refundReasonCodeLOV: BeezUPCommonLOVLink3Schema,
      shippingMethodLOV: BeezUPCommonLOVLink3Schema,
    }),
  ),
  v.description('Indicates the List Of Values related to the marketplace'),
)

export type MarketplaceChannelCatalogLovLinks = v.InferOutput<
  typeof MarketplaceChannelCatalogLovLinksSchema
>

export const MarketplaceChannelCatalogSchema = v.pipe(
  v.object({
    apiSettingsStatus: BeezUPCommonApiSettingsStatusSchema,
    beezUPChannelCatalogId: BeezUPCommonChannelCatalogIdSchema,
    beezUPChannelId: BeezUPCommonChannelIdSchema,
    beezUPMarketplaceName: v.pipe(
      v.any(),
      v.description('The marketplace name'),
      v.metadata({ examples: ['ebay FRA'] }),
    ),
    beezUPStoreId: BeezUPCommonStoreIdSchema,
    beezUPStoreName: v.pipe(
      v.string(),
      v.description('The store name'),
      v.metadata({ examples: ['My Store 1'] }),
    ),
    enabled: v.pipe(
      v.boolean(),
      v.description('The enabled status of the Channel Catalog'),
      v.metadata({ examples: ['true'] }),
    ),
    links: MarketplaceChannelCatalogLinksSchema,
    lovLinks: MarketplaceChannelCatalogLovLinksSchema,
    marketplaceAccountId: v.optional(BeezUPCommonMarketplaceAccountIdSchema),
    marketplaceBusinessCode: BeezUPCommonMarketplaceBusinessCodeSchema,
    marketplaceIsoCountryCodeAlpha2: v.pipe(
      v.string(),
      v.description(
        'The marketplace country iso code alpha 2 (see http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2#Decoding_table for more details)',
      ),
      v.metadata({ examples: ['FR'] }),
    ),
    marketplaceMarketPlaceId: v.pipe(
      v.string(),
      v.description('The marketplace identifier in the marketplace'),
      v.metadata({ examples: ['71'] }),
    ),
    marketplaceMerchantIdentifiers: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description('The marketplace merchant identifier list'),
        v.metadata({ examples: [{ Ebay_PayPalEmailAddress: 'yourEbayId@paypal.com' }] }),
      ),
    ),
    marketplaceTechnicalCode: BeezUPCommonMarketplaceTechnicalCodeSchema,
  }),
  v.description(
    'This object indicates you the association between a channel catalog and a marketplace. The account identifier will be automatically defined based on your marketplace merchant identfier.',
  ),
)

export type MarketplaceChannelCatalog = v.InferOutput<typeof MarketplaceChannelCatalogSchema>

export const MarketplaceChannelCatalogListLinksSchema = v.object({
  self: LinksGetMarketplaceChannelCatalogsLinkSchema,
})

export type MarketplaceChannelCatalogListLinks = v.InferOutput<
  typeof MarketplaceChannelCatalogListLinksSchema
>

export const MarketplaceChannelCatalogListSchema = v.pipe(
  v.object({
    links: MarketplaceChannelCatalogListLinksSchema,
    marketplaceChannelCatalogs: v.pipe(
      v.array(MarketplaceChannelCatalogSchema),
      v.description('The list of marketplace channel catalog'),
    ),
  }),
  v.description('The marketplace channel catalog list'),
)

export type MarketplaceChannelCatalogList = v.InferOutput<
  typeof MarketplaceChannelCatalogListSchema
>

export const MarketplaceOrderStatusSchema = v.pipe(
  v.string(),
  v.description('The marketplace order state'),
  v.metadata({ examples: ['In_progress_3'] }),
)

export type MarketplaceOrderStatus = v.InferOutput<typeof MarketplaceOrderStatusSchema>

export const MessageIdSchema = v.pipe(
  v.string(),
  v.description("The message identifier. It's a guid."),
  v.metadata({ examples: ['b0d3faea-f881-439f-ba92-02b1168511ea'] }),
)

export type MessageId = v.InferOutput<typeof MessageIdSchema>

export const OMReadyMarketplaceBusinessCodeResponseSchema = v.array(ListOfValueItemSchema)

export type OMReadyMarketplaceBusinessCodeResponse = v.InferOutput<
  typeof OMReadyMarketplaceBusinessCodeResponseSchema
>

export const PreviousFixPeriodInvoiceProrataInfoSchema = v.pipe(
  v.partial(
    v.object({
      amountAfterTax: v.pipe(
        v.number(),
        v.description('The amout after tax of the previous invoice'),
        v.metadata({ examples: ['101.42'] }),
      ),
      amountToBePaid: v.pipe(
        v.number(),
        v.description('The amount to be payed of the previous invoice'),
        v.metadata({ examples: ['0.0'] }),
      ),
      computedProrataToBeDeducted: v.pipe(
        v.number(),
        v.description('The prorata amount'),
        v.metadata({ examples: ['194.66'] }),
      ),
      contractId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        v.description('The contract id related to the previous invoice'),
        v.metadata({ examples: ['8a7fbdec-9e71-472e-9974-27d5c1d57cf8'] }),
      ),
      fixedPeriodEndDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('The fixed end period of the previous invoice'),
        v.metadata({ examples: ['2017-05-01'] }),
      ),
      fixedPeriodStartDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('The fixed start period of the previous invoice'),
        v.metadata({ examples: ['2017-04-01'] }),
      ),
      invoiceNumber: v.pipe(
        v.string(),
        v.description('The previous invoice number'),
        v.metadata({ examples: ['B1234'] }),
      ),
    }),
  ),
  v.description('Describe the prorata info based on your previous invoice'),
)

export type PreviousFixPeriodInvoiceProrataInfo = v.InferOutput<
  typeof PreviousFixPeriodInvoiceProrataInfoSchema
>

export const OfferContentSchema = v.object({
  contractBillingPeriodInfo: ContractBillingPeriodInfoSchema,
  contractBonusInfo: ContractBonusInfoSchema,
  contractClickInfo: ContractClickInfoSchema,
  contractCommitmentInfo: ContractCommitmentInfoSchema,
  contractDiscountInfo: ContractDiscountInfoSchema,
  contractMoneyInfo: ContractMoneyInfoSchema,
  contractStoreInfo: ContractStoreInfoSchema,
  contractTerminationReason: v.optional(ContractTerminationReasonSchema),
  contractTerminationReasonType: v.optional(ContractTerminationReasonTypeSchema),
  notifyVatExemption: v.pipe(
    v.boolean(),
    v.description('Internal usage: Indicates if we have to notify you about VAT exemption.'),
    v.metadata({ examples: ['true'] }),
  ),
  previousFixPeriodInvoiceProrataInfo: PreviousFixPeriodInvoiceProrataInfoSchema,
})

export type OfferContent = v.InferOutput<typeof OfferContentSchema>

export const OfferLinksSchema = v.pipe(
  v.partial(v.object({ createContract: LinksCreateContractLinkSchema })),
  v.description('The different actions you can make on this offer'),
)

export type OfferLinks = v.InferOutput<typeof OfferLinksSchema>

export const OfferSchema = v.partial(
  v.object({
    content: OfferContentSchema,
    info: BeezUPCommonInfoSummariesSchema,
    links: OfferLinksSchema,
  }),
)

export type Offer = v.InferOutput<typeof OfferSchema>

export const OfferFunctionalitySchema = v.object({
  functionalityCode: v.pipe(
    v.string(),
    v.description('The functionality code'),
    v.metadata({ examples: ['MARKETMANA'] }),
  ),
  maxValueInteger: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The max value in integer for this feature in this offer'),
      v.metadata({ examples: ['4'] }),
    ),
  ),
  text: v.optional(
    v.pipe(
      v.string(),
      v.description('A description text of this feature'),
      v.metadata({ examples: ['Marketplace management'] }),
    ),
  ),
  unlimited: v.pipe(
    v.boolean(),
    v.description('Is this feature is unlimited for this offer?'),
    v.metadata({ examples: ['false'] }),
  ),
})

export type OfferFunctionality = v.InferOutput<typeof OfferFunctionalitySchema>

export const PerformanceIndicatorFormulaParameterTypeSchema = v.pipe(
  v.picklist([
    'Cost',
    'TotalSales',
    'Margin',
    'TotalSalesMinusCost',
    'MarginMinusCost',
    'OrderCount',
    'ClickCount',
    'SoldProductCount',
    'One',
  ]),
  v.description('Indicate on which indicator or value you want to make your formula'),
  v.metadata({ examples: ['Cost'] }),
)

export type PerformanceIndicatorFormulaParameterType = v.InferOutput<
  typeof PerformanceIndicatorFormulaParameterTypeSchema
>

export const PerformanceIndicatorFormulaOperatorNameSchema = v.pipe(
  v.picklist(['Multiply', 'Divide']),
  v.metadata({ examples: ['Multiply'] }),
)

export type PerformanceIndicatorFormulaOperatorName = v.InferOutput<
  typeof PerformanceIndicatorFormulaOperatorNameSchema
>

export const PerformanceIndicatorFormulaSchema = v.pipe(
  v.object({
    firstParameter: v.optional(PerformanceIndicatorFormulaParameterTypeSchema),
    operatorName: v.optional(PerformanceIndicatorFormulaOperatorNameSchema),
    secondParameter: v.optional(PerformanceIndicatorFormulaParameterTypeSchema),
    thirdParameter: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 100),
      v.description('Indicate the value of the third parameter of your formula'),
      v.metadata({ examples: ['100'] }),
    ),
  }),
  v.description('The KPI formula'),
  v.metadata({
    examples: [
      {
        firstParameter: 'Cost',
        operatorName: 'Multiply',
        secondParamter: 'ROI',
        thirdParameter: '100',
      },
    ],
  }),
)

export type PerformanceIndicatorFormula = v.InferOutput<typeof PerformanceIndicatorFormulaSchema>

export const ReportAdvancedFiltersSchema = v.object({
  globalMarginPercent: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
      v.description("If the margin type is 'Global', indicate the percentage of sale price."),
      v.metadata({ examples: ['10'] }),
    ),
  ),
  linkClickToOrderMaxDay: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(180)), 30),
    v.description(
      'If the linkOrderType is OnClickDate, indicate the max day to search the click from the order',
    ),
    v.metadata({ examples: ['5'] }),
  ),
  linkClickToOrderType: LinkClickToOrderTypeSchema,
  marginType: MarginTypeSchema,
  onlyDirectSales: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'If true, you will get only direct sales. Otherwise the indirect sales will be included.',
    ),
    v.metadata({ examples: ['true'] }),
  ),
  onlyPaymentValidatedOrders: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'If true, you will get the only the orders with payment validated. Otherwise, you will get all orders validated or not.',
    ),
    v.metadata({ examples: ['true'] }),
  ),
  performanceIndicatorFormula: PerformanceIndicatorFormulaSchema,
})

export type ReportAdvancedFilters = v.InferOutput<typeof ReportAdvancedFiltersSchema>

export const PerformanceIndicatorFilterOperatorNameSchema = v.pipe(
  v.string(),
  v.description('Indicates the operator you want to apply on this indicator'),
  v.metadata({ examples: ['Equals'] }),
)

export type PerformanceIndicatorFilterOperatorName = v.InferOutput<
  typeof PerformanceIndicatorFilterOperatorNameSchema
>

export const PerformanceIndicatorTypeSchema = v.pipe(
  v.picklist([
    'ClickCount',
    'Cost',
    'OrderCount',
    'ProductCount',
    'SoldProductCount',
    'DisabledProductCount',
    'EnabledProductCount',
    'TotalSales',
    'Margin',
    'ROI',
    'PerformanceIndicator',
  ]),
  v.description('Indicate on which indicator or value you want to make your formula'),
  v.metadata({ examples: ['Cost'] }),
)

export type PerformanceIndicatorType = v.InferOutput<typeof PerformanceIndicatorTypeSchema>

export const PerformanceIndicatorFilterSchema = v.object({
  operatorName: PerformanceIndicatorFilterOperatorNameSchema,
  performanceIndicator: PerformanceIndicatorTypeSchema,
  value: v.pipe(
    v.number(),
    v.description('Indicates the filter value to apply on this indicator'),
    v.metadata({ examples: ['10.42'] }),
  ),
})

export type PerformanceIndicatorFilter = v.InferOutput<typeof PerformanceIndicatorFilterSchema>

export const ReportFilterPeriodTypeSchema = v.pipe(
  v.picklist([
    'Custom',
    'Yesterday',
    'Last7Days',
    'LastWeek',
    'ThisMonth',
    'Last30Days',
    'LastMonth',
    'Last60Days',
    'Last90Days',
    'Last3Months',
  ]),
  v.description('Indicates the period type we want use for the report filter'),
)

export type ReportFilterPeriodType = v.InferOutput<typeof ReportFilterPeriodTypeSchema>

export const ReportFilterCommonParametersSchema = v.pipe(
  v.object({
    advancedFilters: ReportAdvancedFiltersSchema,
    beginPeriodUtcDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          "The begin date period you want to get the report. It's required only in case of custom period type !",
        ),
        v.metadata({ examples: ['2006-11-20T00:00:00Z'] }),
      ),
    ),
    categoryFilter: v.optional(BeezUPCommonCatalogCategoryFilterSchema),
    channelId: v.optional(BeezUPCommonChannelIdSchema),
    endPeriodUtcDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          "The end date period you want to get the report. It's required only in case of custom period type !",
        ),
        v.metadata({ examples: ['2006-12-20T00:00:00Z'] }),
      ),
    ),
    performanceIndicatorFilters: v.optional(
      v.pipe(
        v.array(PerformanceIndicatorFilterSchema),
        v.metadata({ examples: [[{ indicator: 'Cost', operatorName: 'Equals', value: '10' }]] }),
      ),
    ),
    periodType: ReportFilterPeriodTypeSchema,
  }),
  v.description('Contains common filter parameters'),
)

export type ReportFilterCommonParameters = v.InferOutput<typeof ReportFilterCommonParametersSchema>

export const OrderByDirectionSchema = v.pipe(
  v.picklist(['Ascending', 'Descending']),
  v.description('Indicate which direction to order results by'),
  v.metadata({ examples: ['Ascending'] }),
)

export type OrderByDirection = v.InferOutput<typeof OrderByDirectionSchema>

export const OrderedReportFilterCommonParametersSchema = v.pipe(
  v.intersect([
    ReportFilterCommonParametersSchema,
    v.partial(
      v.object({
        orderBy: PerformanceIndicatorTypeSchema,
        orderByDirection: OrderByDirectionSchema,
      }),
    ),
  ]),
  v.description('Contains common filter parameters with Order By functionnality'),
)

export type OrderedReportFilterCommonParameters = v.InferOutput<
  typeof OrderedReportFilterCommonParametersSchema
>

export const ProductColumnsToDisplaySchema = v.pipe(
  v.pipe(v.array(BeezUPCommonCatalogColumnIdSchema), v.minLength(0), v.maxLength(1)),
  v.metadata({ examples: [['4b460e31-3d1f-4117-922d-b159a64ec1d2']] }),
)

export type ProductColumnsToDisplay = v.InferOutput<typeof ProductColumnsToDisplaySchema>

export const ProductStateFilterSchema = v.pipe(
  v.optional(v.picklist(['All', 'Enabled', 'Disabled']), 'All'),
  v.description('You can filter on the product state.'),
  v.metadata({ examples: ['All'] }),
)

export type ProductStateFilter = v.InferOutput<typeof ProductStateFilterSchema>

export const ReportTypeSchema = v.pipe(
  v.picklist(['ByChannel', 'ByCategory', 'ByProduct', 'ByDay']),
  v.description('The report type'),
  v.metadata({ examples: ['ByProduct'] }),
)

export type ReportType = v.InferOutput<typeof ReportTypeSchema>

export const OptimiseAllRequestSchema = v.intersect([
  OrderedReportFilterCommonParametersSchema,
  v.pipe(
    v.looseObject({
      analyticsProductColumnFilters: v.optional(AnalyticsProductColumnFiltersSchema),
      productColumnsToDisplay: v.optional(ProductColumnsToDisplaySchema),
      productState: v.optional(ProductStateFilterSchema),
      reportType: ReportTypeSchema,
    }),
    v.check((input) =>
      ['beginPeriodUtcDate', 'endPeriodUtcDate', 'advancedFilters'].every((key) => key in input),
    ),
  ),
])

export type OptimiseAllRequest = v.InferOutput<typeof OptimiseAllRequestSchema>

export const PaginationRequestParametersSchema = v.partial(
  v.object({ pageNumber: BeezUPCommonPageNumberSchema, pageSize: BeezUPCommonPageSizeSchema }),
)

export type PaginationRequestParameters = v.InferOutput<typeof PaginationRequestParametersSchema>

export const OptimiseRequestSchema = v.intersect([
  OptimiseAllRequestSchema,
  PaginationRequestParametersSchema,
])

export type OptimiseRequest = v.InferOutput<typeof OptimiseRequestSchema>

export const OrderHeaderLinksSchema = v.object({ self: LinksGetOrderLinkSchema })

export type OrderHeaderLinks = v.InferOutput<typeof OrderHeaderLinksSchema>

export const OrderMerchantECommerceSoftwareNameSchema = v.pipe(
  v.string(),
  v.description('The e-commerce software name of the merchant'),
  v.metadata({ examples: ['Prestashop'] }),
)

export type OrderMerchantECommerceSoftwareName = v.InferOutput<
  typeof OrderMerchantECommerceSoftwareNameSchema
>

export const OrderMerchantECommerceSoftwareVersionSchema = v.pipe(
  v.string(),
  v.description('The e-commece software version of the merchant'),
  v.metadata({ examples: ['123.0.1'] }),
)

export type OrderMerchantECommerceSoftwareVersion = v.InferOutput<
  typeof OrderMerchantECommerceSoftwareVersionSchema
>

export const ProcessingSchema = v.pipe(
  v.boolean(),
  v.description(
    'If true, there is currently a harvest or an order change in progress. Otherwise false.',
  ),
  v.metadata({ examples: ['false'] }),
)

export type Processing = v.InferOutput<typeof ProcessingSchema>

export const OrderHeaderSchema = v.pipe(
  v.object({
    accountId: AccountIdSchema,
    beezUPOrderId: BeezUPOrderIdSchema,
    beezUPOrderUrl: v.optional(BeezUPCommonHttpUrlSchema),
    etag: EtagSchema,
    links: OrderHeaderLinksSchema,
    marketplaceBusinessCode: BeezUPCommonMarketplaceBusinessCodeSchema,
    marketplaceTechnicalCode: BeezUPCommonMarketplaceTechnicalCodeSchema,
    order_Buyer_Name: v.optional(OrderBuyerNameSchema),
    order_CurrencyCode: v.optional(BeezUPCommonCurrencyCodeSchema),
    order_Invoice_Number: v.optional(v.pipe(v.string(), v.description('The order invoice number'))),
    order_Invoice_Uri: v.optional(v.pipe(v.string(), v.description('The order invoice URI'))),
    order_LastModificationUtcDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The last modification UTC date done by BeezUP of this order'),
      v.metadata({ examples: ['2017-04-16T10:30:23Z'] }),
    ),
    order_MarketplaceLastModificationUtcDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The last modification UTC date done by the marketplace on this order'),
      v.metadata({ examples: ['2017-04-16T10:25:23Z'] }),
    ),
    order_MarketplaceOrderId: MarketplaceOrderIdSchema,
    order_MerchantECommerceSoftwareName: v.optional(OrderMerchantECommerceSoftwareNameSchema),
    order_MerchantECommerceSoftwareVersion: v.optional(OrderMerchantECommerceSoftwareVersionSchema),
    order_MerchantOrderId: v.optional(OrderMerchantOrderIdSchema),
    order_PurchaseUtcDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The purchase date of this order'),
      v.metadata({ examples: ['2017-03-31T21:30:23Z'] }),
    ),
    order_Status_BeezUPOrderStatus: BeezUPOrderStatusSchema,
    order_Status_MarketplaceOrderStatus: v.optional(MarketplaceOrderStatusSchema),
    order_TotalPrice: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The total price of this order (corresponding to the amount paid by the customer)',
        ),
        v.metadata({ examples: ['101.42'] }),
      ),
    ),
    processing: ProcessingSchema,
  }),
  v.description(
    'Describe the basic information related to an order. All properties with the prefix order_ are translated in the list of values /user/lov/OrderMetaInfoOrderDetails',
  ),
)

export type OrderHeader = v.InferOutput<typeof OrderHeaderSchema>

export const OrderLinksSchema = v.intersect([
  OrderHeaderLinksSchema,
  v.pipe(
    v.looseObject({
      clearMerchantInfo: LinksClearMerchantOrderInfoLinkSchema,
      harvest: LinksHarvestOrderLinkSchema,
      history: LinksGetOrderHistoryLinkSchema,
      setMerchantInfo: LinksSetMerchantOrderInfoLinkSchema,
    }),
    v.check((input) => ['self'].every((key) => key in input)),
  ),
])

export type OrderLinks = v.InferOutput<typeof OrderLinksSchema>

export const OrderItemSchema = v.pipe(
  v.object({
    beezUPOrderItemId: v.pipe(
      v.string(),
      v.description('The BeezUP identifier of the order Item'),
      v.metadata({ examples: ['1'] }),
    ),
    orderItem_BeezUPStoreId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The store id in the beezup system related to the order item. This property will help you to match the order to the inventory system.',
        ),
        v.metadata({ examples: ['00000000-cceb-4c20-b2c9-000000000000'] }),
      ),
    ),
    orderItem_Condition: v.optional(
      v.pipe(
        v.string(),
        v.description('The merchant product condition of the order item'),
        v.metadata({ examples: ['New'] }),
      ),
    ),
    orderItem_ImageUrl: v.optional(
      v.pipe(
        v.string(),
        v.description('The URL of the image of the order item'),
        v.metadata({ examples: ['http://blabla.com//das6-45.jpg'] }),
      ),
    ),
    orderItem_ItemPrice: v.optional(
      v.pipe(
        v.number(),
        v.description('The price of the order item'),
        v.metadata({ examples: ['6.86'] }),
      ),
    ),
    orderItem_ItemTax: v.optional(
      v.pipe(
        v.number(),
        v.description('The tax of the order item'),
        v.metadata({ examples: ['0.0'] }),
      ),
    ),
    orderItem_MarketPlaceProductId: v.optional(
      v.pipe(
        v.string(),
        v.description('The marketplace product identifier of the order item'),
        v.metadata({ examples: [''] }),
      ),
    ),
    orderItem_MarketplaceImageUri: v.optional(
      v.pipe(
        v.string(),
        v.description('The marketplace image uri'),
        v.metadata({ examples: ['http://beezupblob.com/marketplaceImg.jpg'] }),
      ),
    ),
    orderItem_MarketplaceProductUri: v.optional(
      v.pipe(
        v.string(),
        v.description('The merchant product uri of the order item'),
        v.metadata({ examples: ['http://beezupblob.com/productLink.xml'] }),
      ),
    ),
    orderItem_MerchantImportedProductId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The product id indicated in the catalog importation in BeezUP system for this order item. This property will help you to match the order to the inventory system.',
        ),
        v.metadata({ examples: ['73267'] }),
      ),
    ),
    orderItem_MerchantImportedProductIdColumnName: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The column name for the product id indicated in the catalog importation in BeezUP system related to this order item. This property will help you to match the order to the inventory system.',
        ),
        v.metadata({ examples: ['reference'] }),
      ),
    ),
    orderItem_MerchantImportedProductUrl: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The product url indicated in the catalog importation in BeezUP system related to this order item',
        ),
        v.metadata({ examples: ['http://blabla.com/my-folder/73267.html'] }),
      ),
    ),
    orderItem_MerchantProductId: v.optional(
      v.pipe(
        v.string(),
        v.description('The merchant product id of the order item'),
        v.metadata({ examples: ['BlaLdas6-4.5'] }),
      ),
    ),
    orderItem_MerchantProductIdColumnName: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The column name indicate in the mapping for the product id related to the order item',
        ),
        v.metadata({ examples: ['reference_produit'] }),
      ),
    ),
    orderItem_OrderItemType: v.pipe(
      v.string(),
      v.description('The order item type of the order item'),
      v.metadata({ examples: ['Product'] }),
    ),
    orderItem_Quantity: v.optional(
      v.pipe(
        v.number(),
        v.description('The quantity of the order item'),
        v.metadata({ examples: ['1.0'] }),
      ),
    ),
    orderItem_Shipping_Price: v.optional(
      v.pipe(
        v.number(),
        v.description('The shipping price of the order item'),
        v.metadata({ examples: ['0.0'] }),
      ),
    ),
    orderItem_Title: v.optional(
      v.pipe(
        v.string(),
        v.description('The title of the order item'),
        v.metadata({ examples: ['bLA acide-plomb 6v-4.5ah 70x48x106mm'] }),
      ),
    ),
    orderItem_TotalPrice: v.optional(
      v.pipe(
        v.number(),
        v.description('The total price of the order item'),
        v.metadata({ examples: ['6.86'] }),
      ),
    ),
    orderItem_gtin: v.optional(
      v.pipe(
        v.string(),
        v.description('The order item gtin'),
        v.metadata({ examples: ['gtin_sample'] }),
      ),
    ),
  }),
  v.description(
    'Describe an order item. All properties with the prefix orderItem_ are translated in the list of values /user/lov/OrderMetaInfoOrderItems',
  ),
)

export type OrderItem = v.InferOutput<typeof OrderItemSchema>

export const OrderTransitionLinksSchema = v.pipe(
  v.array(LinksChangeOrderLinkSchema),
  v.description('Contains the authorized change actions for an order'),
  v.metadata({
    examples: [
      [
        {
          href: '/v2/user/marketplaces/orders/Amazon/1001/00000000000000000000000000000000000000000000000/ShipOrder',
          method: 'POST',
          parameters: {
            'If-Match': {
              in: 'header',
              required: true,
              type: 'string',
              value: '"ca071a4580129f932a03971968ffef69"',
            },
            request: {
              in: 'body',
              properties: {
                order_Shipping_CarrierName: {
                  lovLink: { href: '/v2/user/PriceMinisterCarrierName' },
                  lovRequired: 'true',
                  required: true,
                  type: 'string',
                },
                order_Shipping_FulfillmentDate: { required: true, type: 'date-time' },
                order_Shipping_Method: {
                  lovLink: { href: '/v2/user/ShippingMethod_PriceMinister' },
                  lovRequired: 'false',
                  required: true,
                  type: 'string',
                },
                order_Shipping_ShipperTrackingNumber: { required: true, type: 'string' },
              },
              schema: 'changeOrderRequest',
              type: 'object',
            },
            testMode: { in: 'query', required: false, type: 'boolean', value: 'false' },
            userName: { in: 'query', required: true, type: 'string' },
          },
          rel: 'ShipOrder',
          templated: 'true',
        },
        {
          href: '/v2/user/marketplaces/orders/Amazon/1001/00000000000000000000000000000000000000000000000/CancelOrder',
          method: 'POST',
          parameters: {
            'If-Match': {
              in: 'header',
              required: true,
              type: 'string',
              value: '"ca071a4580129f932a03971968ffef69"',
            },
            request: {
              in: 'body',
              properties: { order_Cancel_Reason: { required: true, type: 'string' } },
              schema: 'changeOrderRequest',
              type: 'object',
            },
            testMode: { in: 'query', required: false, type: 'boolean', value: 'false' },
            userName: { in: 'query', required: true, type: 'string' },
          },
          rel: 'CancelOrder',
          templated: 'true',
        },
      ],
    ],
  }),
)

export type OrderTransitionLinks = v.InferOutput<typeof OrderTransitionLinksSchema>

export const OrderSchema = v.intersect([
  OrderHeaderSchema,
  v.pipe(
    v.pipe(
      v.looseObject({
        links: OrderLinksSchema,
        orderItems: v.array(OrderItemSchema),
        order_Buyer_AddressCity: v.optional(
          v.pipe(
            v.string(),
            v.description('The Buyer address city of this order'),
            v.metadata({ examples: ['Marseille'] }),
          ),
        ),
        order_Buyer_AddressCountryIsoCodeAlpha2: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The Buyer address country iso code alpha 2 (see http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2#/decoding_table for more details)',
            ),
            v.metadata({ examples: ['FR'] }),
          ),
        ),
        order_Buyer_AddressCountryName: v.optional(
          v.pipe(
            v.string(),
            v.description('The Buyer address country name'),
            v.metadata({ examples: ['France'] }),
          ),
        ),
        order_Buyer_AddressLine1: v.optional(
          v.pipe(
            v.string(),
            v.description('The Buyer address line 1 of this order'),
            v.metadata({ examples: ['5 rue amélie'] }),
          ),
        ),
        order_Buyer_AddressLine2: v.optional(
          v.pipe(
            v.string(),
            v.description('The Buyer address line 2 of this order'),
            v.metadata({ examples: ['BDR'] }),
          ),
        ),
        order_Buyer_AddressLine3: v.optional(
          v.pipe(
            v.string(),
            v.description('The Buyer address line 3 of this order'),
            v.metadata({ examples: ['RDC'] }),
          ),
        ),
        order_Buyer_AddressPostalCode: v.optional(
          v.pipe(
            v.string(),
            v.description('The Buyer address postal code of this order'),
            v.metadata({ examples: ['13014'] }),
          ),
        ),
        order_Buyer_AddressStateOrRegion: v.optional(
          v.pipe(
            v.string(),
            v.description('The Buyer address state or region of this order'),
            v.metadata({ examples: ['BDR'] }),
          ),
        ),
        order_Buyer_Civility: v.optional(
          v.pipe(
            v.string(),
            v.description('The buyer civility for this order'),
            v.metadata({ examples: ['Marseille'] }),
          ),
        ),
        order_Buyer_CompanyName: v.optional(
          v.pipe(
            v.string(),
            v.description('The buyer company name for this order'),
            v.metadata({ examples: ['Marsillia'] }),
          ),
        ),
        order_Buyer_Email: v.optional(
          v.pipe(
            v.string(),
            v.description('The email of the buyer for this order'),
            v.metadata({ examples: ['client_000000@manomano.fr'] }),
          ),
        ),
        order_Buyer_FirstName: v.optional(
          v.pipe(
            v.string(),
            v.description('Order Buyer first name'),
            v.metadata({ examples: ['Monroe'] }),
          ),
        ),
        order_Buyer_Identifier: v.optional(
          v.pipe(
            v.string(),
            v.description('The buyer identifier for this order'),
            v.metadata({ examples: ['1234567890'] }),
          ),
        ),
        order_Buyer_LastName: v.optional(
          v.pipe(
            v.string(),
            v.description('Order Buyer last name'),
            v.metadata({ examples: ['Monroe'] }),
          ),
        ),
        order_Buyer_MobilePhone: v.optional(
          v.pipe(
            v.string(),
            v.description('The mobile phone number of the buyer for this order'),
            v.metadata({ examples: ['+33000000042'] }),
          ),
        ),
        order_Buyer_Phone: v.optional(
          v.pipe(
            v.string(),
            v.description('The phone number of the buyer for this order'),
            v.metadata({ examples: ['+33000000101'] }),
          ),
        ),
        order_Comment: v.optional(
          v.pipe(
            v.string(),
            v.description('The comment associated to this order'),
            v.metadata({ examples: ['This is a comment'] }),
          ),
        ),
        order_FulfilledBy: v.optional(v.pipe(v.string(), v.description('The order FulfilledBy'))),
        order_IsBusiness: v.optional(v.pipe(v.boolean(), v.description('The order IsBusiness'))),
        order_IsPrime: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates if the order is considered as Prime (only on Amazon)'),
            v.metadata({ examples: ['true'] }),
          ),
        ),
        order_MarketPlaceChannel: v.optional(
          v.pipe(
            v.string(),
            v.description('Useful to identify the origin of the order. For example in Amazon.'),
            v.metadata({ examples: ['Amazon France'] }),
          ),
        ),
        order_OrderItemsSourceUri: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              'Technical information: The url to the source of this order items. We received this information from the marketplace.\n',
            ),
            v.metadata({ examples: ['http://beezupblob.com/orderItems.xml'] }),
          ),
        ),
        order_OrderSourceUri: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              'Technical information: The url to the source of this order. We received this information from the marketplace.\n',
            ),
            v.metadata({ examples: ['http://beezupblob.com/order.xml'] }),
          ),
        ),
        order_PayingUtcDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The UTC date of the payment of this order'),
            v.metadata({ examples: ['2017-04-01T13:22:01Z'] }),
          ),
        ),
        order_PaymentMethod: v.optional(
          v.pipe(
            v.string(),
            v.description('The payment method of this order'),
            v.metadata({ examples: ['1 / 1X'] }),
          ),
        ),
        order_Shipping_AddressCity: v.optional(
          v.pipe(
            v.string(),
            v.description('The shipping address city of this order'),
            v.metadata({ examples: ['Marseille'] }),
          ),
        ),
        order_Shipping_AddressCountryIsoCodeAlpha2: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The shipping address country iso code alpha 2 (see http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2#/decoding_table for more details)',
            ),
            v.metadata({ examples: ['FR'] }),
          ),
        ),
        order_Shipping_AddressCountryName: v.optional(
          v.pipe(
            v.string(),
            v.description('The shipping address country name'),
            v.metadata({ examples: ['France'] }),
          ),
        ),
        order_Shipping_AddressLine1: v.optional(
          v.pipe(
            v.string(),
            v.description('The shipping address line 1 of this order'),
            v.metadata({ examples: ['5 rue amélie'] }),
          ),
        ),
        order_Shipping_AddressLine2: v.optional(
          v.pipe(
            v.string(),
            v.description('The shipping address line 2 of this order'),
            v.metadata({ examples: ['BDR'] }),
          ),
        ),
        order_Shipping_AddressLine3: v.optional(
          v.pipe(
            v.string(),
            v.description('The shipping address line 3 of this order'),
            v.metadata({ examples: ['RDC'] }),
          ),
        ),
        order_Shipping_AddressName: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the person in the shipping address for this order'),
            v.metadata({ examples: ['Jacques BAUREGARD'] }),
          ),
        ),
        order_Shipping_AddressPostalCode: v.optional(
          v.pipe(
            v.string(),
            v.description('The shipping address postal code of this order'),
            v.metadata({ examples: ['13014'] }),
          ),
        ),
        order_Shipping_AddressStateOrRegion: v.optional(
          v.pipe(
            v.string(),
            v.description('The shipping address state or region of this order'),
            v.metadata({ examples: ['BDR'] }),
          ),
        ),
        order_Shipping_Civility: v.optional(
          v.pipe(
            v.string(),
            v.description('The civility of the person in the shipping address for this order'),
            v.metadata({ examples: ['MRS'] }),
          ),
        ),
        order_Shipping_CompanyName: v.optional(
          v.pipe(
            v.string(),
            v.description('The company name of the shipping address for this order'),
            v.metadata({ examples: ['My Company'] }),
          ),
        ),
        order_Shipping_EarliestShipUtcDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The UTC date of the earliest ship for this order'),
            v.metadata({ examples: ['2017-04-02T21:30:00Z'] }),
          ),
        ),
        order_Shipping_Email: v.optional(
          v.pipe(
            v.string(),
            v.description('The email of the person in the shipping address for this order'),
            v.metadata({ examples: ['client_000000@manomano.fr'] }),
          ),
        ),
        order_Shipping_FirstName: v.optional(
          v.pipe(
            v.string(),
            v.description('Order Shipping first name'),
            v.metadata({ examples: ['Monroe'] }),
          ),
        ),
        order_Shipping_LastName: v.optional(
          v.pipe(
            v.string(),
            v.description('Order Shipping last name'),
            v.metadata({ examples: ['Monroe'] }),
          ),
        ),
        order_Shipping_LatestShipUtcDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The UTC date of the latest ship for this order'),
            v.metadata({ examples: ['2017-04-30T21:30:00Z'] }),
          ),
        ),
        order_Shipping_Method: v.optional(
          v.pipe(
            v.string(),
            v.description('The shipping method of this order'),
            v.metadata({ examples: ['DPD Domicile'] }),
          ),
        ),
        order_Shipping_MobilePhone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The mobile phone number of the person in the shipping address for this order',
            ),
            v.metadata({ examples: ['+33000000042'] }),
          ),
        ),
        order_Shipping_Phone: v.optional(
          v.pipe(
            v.string(),
            v.description('The phone number of the person in the shipping address for this order'),
            v.metadata({ examples: ['+33000000041'] }),
          ),
        ),
        order_Shipping_Price: v.optional(
          v.pipe(
            v.number(),
            v.description('The shipping price of this order'),
            v.metadata({ examples: ['6.9'] }),
          ),
        ),
        order_Shipping_ShippingTax: v.optional(
          v.pipe(
            v.number(),
            v.description('The shipping tax for this order'),
            v.metadata({ examples: ['0.0'] }),
          ),
        ),
        order_TotalCommission: v.optional(
          v.pipe(
            v.number(),
            v.description('The total commission of this order'),
            v.metadata({ examples: ['0.0'] }),
          ),
        ),
        order_TotalTax: v.optional(
          v.pipe(
            v.number(),
            v.description('The total tax of this order'),
            v.metadata({ examples: ['0.0'] }),
          ),
        ),
        transitionLinks: OrderTransitionLinksSchema,
      }),
      v.check((input) =>
        [
          'marketplaceTechnicalCode',
          'accountId',
          'beezUPOrderId',
          'marketplaceBusinessCode',
          'order_MarketplaceOrderId',
          'order_Status_BeezUPOrderStatus',
          'order_PurchaseUtcDate',
          'order_LastModificationUtcDate',
          'order_MarketplaceLastModificationUtcDate',
          'processing',
          'etag',
        ].every((key) => key in input),
      ),
    ),
    v.description(
      'Describe in details all informations related to an order. All properties with the prefix order_ are translated in the list of values /user/lov/OrderMetaInfoOrderDetails.',
    ),
  ),
])

export type Order = v.InferOutput<typeof OrderSchema>

export const OrderChangeTypeSchema = v.pipe(
  v.string(),
  v.description('The business operation type that can be done on an order'),
)

export type OrderChangeType = v.InferOutput<typeof OrderChangeTypeSchema>

export const OrderExportationReportingProcessingStatusSchema = v.pipe(
  v.picklist(['None', 'InProgress', 'Done', 'Failed', 'AlreadyInProgress', 'Aborted', 'Suspended']),
  v.metadata({ examples: ['Done'] }),
)

export type OrderExportationReportingProcessingStatus = v.InferOutput<
  typeof OrderExportationReportingProcessingStatusSchema
>

export const OrderExportationReportingSchema = v.pipe(
  v.object({
    abortionUtcDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2017-04-01T13:10:12Z'] }),
      ),
    ),
    beginUtcDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2017-04-01T13:10:12Z'] }),
      ),
    ),
    blobNameUri: v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['http://beezuporder2.blob.com/yourReport.csv'] })),
    ),
    endUtcDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2017-04-01T15:10:12Z'] }),
      ),
    ),
    enqueuedUtcDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2017-04-01T13:09:12Z'] }),
    ),
    errorMessage: v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['You have an error here'] })),
    ),
    executionUUID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['00000000000000000000000000000000000000000000000'] }),
    ),
    expirationUtcDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2017-04-01T13:39:12Z'] }),
      ),
    ),
    failureUtcDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2017-04-01T13:39:12Z'] }),
      ),
    ),
    ipAddress: v.pipe(v.string(), v.metadata({ examples: ['127.0.0.1'] })),
    jsonCriteria: v.optional(
      v.pipe(
        v.string(),
        v.description('Raw representation of the JSON'),
        v.metadata({
          examples: [
            '{"StartDate:"2016-09-30T22:00:00Z","EndDate:"2016-10-30T23:00:00Z","OrderListingFilterDateSearchType:0,"MarketPlaceOrderIds:null,"BeezUPOrderStatusNames:null,"ResultByPage:20,"MerchantOrderIds:null,"PageIndex:0,"MarketPlaceTechnicalCodes:["PriceMinister","Amazon","CDiscount","Mirakl"],"MarketPlaceBusinessCodes:["PRICEMINISTER"],"AccountIds:[1234,987],"StoreIds:["00000000-0000-0000-0000-00000000007c"],"BuyerFullName:null}',
          ],
        }),
      ),
    ),
    lastUpdateUtcDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2017-04-01T15:10:12Z'] }),
      ),
    ),
    orderCount: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: ['1024'] }),
      ),
    ),
    processingStatus: OrderExportationReportingProcessingStatusSchema,
    remainingOrderCount: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: ['0'] }),
      ),
    ),
    resumedUtcDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2017-04-01T13:39:12Z'] }),
      ),
    ),
    sourceType: SourceTypeSchema,
    sourceUserId: v.optional(BeezUPCommonUserIdSchema),
    sourceUserName: v.pipe(v.string(), v.metadata({ examples: ['Marilyn monroe'] })),
    suspendedUtcDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2017-04-01T13:39:12Z'] }),
      ),
    ),
    timeoutDuration: v.optional(v.pipe(v.string(), v.metadata({ examples: ['00:30:00'] }))),
    warningMessage: v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['You have a warning here'] })),
    ),
  }),
  v.description('Represent the reporting of the Order report exportations'),
)

export type OrderExportationReporting = v.InferOutput<typeof OrderExportationReportingSchema>

export const OrderExportationsLinksSchema = v.object({ self: LinksGetOrderExportationsLinkSchema })

export type OrderExportationsLinks = v.InferOutput<typeof OrderExportationsLinksSchema>

export const OrderExportationsSchema = v.pipe(
  v.object({
    exportations: v.array(OrderExportationReportingSchema),
    links: OrderExportationsLinksSchema,
    paginationResult: v.optional(BeezUPCommonPaginationResultSchema),
  }),
  v.description(
    'The list of Order report exportations.\\\nThe paginationResult properties can be null if the list is empty.\n',
  ),
)

export type OrderExportations = v.InferOutput<typeof OrderExportationsSchema>

export const OrderHarvestErrorValueSchema = v.object({
  errorMessage: v.string(),
  technicalCodePropertyName: v.string(),
})

export type OrderHarvestErrorValue = v.InferOutput<typeof OrderHarvestErrorValueSchema>

export const OrderHarvestErrorsSchema = v.pipe(
  v.record(v.string(), OrderHarvestErrorValueSchema),
  v.description('The key is the OrderMetaInfo.'),
)

export type OrderHarvestErrors = v.InferOutput<typeof OrderHarvestErrorsSchema>

export const OrderHeaderWithLinksSchema = v.intersect([
  OrderHeaderSchema,
  v.object({ links: OrderHeaderLinksSchema }),
])

export type OrderHeaderWithLinks = v.InferOutput<typeof OrderHeaderWithLinksSchema>

export const OrderHistorySchema = v.pipe(
  v.partial(
    v.object({
      changeOrderReportings: v.pipe(
        v.array(ChangeOrderReportingSchema),
        v.description('The list of change order operation'),
      ),
      harvestOrderReportings: v.array(HarvestOrderReportingSchema),
      lastModificationUtcDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.description('Describe the history related to an order'),
)

export type OrderHistory = v.InferOutput<typeof OrderHistorySchema>

export const OrderIndexLinksSchema = v.pipe(
  v.object({
    autoTransitions: LinksGetAutomaticTransitionsLinkSchema,
    clearMerchantInfos: LinksClearMerchantOrderInfoListLinkSchema,
    export: LinksExportOrdersLinkSchema,
    exportations: v.optional(LinksGetOrderExportationsLinkSchema),
    harvest: LinksHarvestAllLinkSchema,
    lightOrders: LinksGetOrderListLightLinkSchema,
    orders: LinksGetOrderListFullLinkSchema,
    self: LinksGetOrderIndexLinkSchema,
    setMerchantInfos: LinksSetMerchantOrderInfoListLinkSchema,
    status: LinksGetMarketplaceAccountsSynchronizationLinkSchema,
  }),
  v.description('Gives you all entry point operations you can do on this API'),
)

export type OrderIndexLinks = v.InferOutput<typeof OrderIndexLinksSchema>

export const OrderIndexLovLinksSchema = v.pipe(
  v.object({
    orderChangeBusinessOperationType: BeezUPCommonLOVLink3Schema,
    orderProperty: BeezUPCommonLOVLink3Schema,
    orderPropertyPosted: BeezUPCommonLOVLink3Schema,
    orderState: BeezUPCommonLOVLink3Schema,
  }),
  v.description(
    'Gives you all the LOV to get the translations realated to operation name, codes, property names and statuses.',
  ),
)

export type OrderIndexLovLinks = v.InferOutput<typeof OrderIndexLovLinksSchema>

export const OrderIndexSchema = v.object({
  links: OrderIndexLinksSchema,
  lovLinks: OrderIndexLovLinksSchema,
})

export type OrderIndex = v.InferOutput<typeof OrderIndexSchema>

export const OrderInvoiceDesignSettingsSchema = v.partial(
  v.object({
    footerContentHtml: FooterContentHtmlSchema,
    headerContentHtml: HeaderContentHtmlSchema,
  }),
)

export type OrderInvoiceDesignSettings = v.InferOutput<typeof OrderInvoiceDesignSettingsSchema>

export const OrderListDateSearchTypeSchema = v.pipe(
  v.optional(v.picklist(['Modification', 'Purchase', 'MarketPlaceModification']), 'Modification'),
  v.description('Indicates on which date you want to make the filter'),
)

export type OrderListDateSearchType = v.InferOutput<typeof OrderListDateSearchTypeSchema>

export const OrderListLinksSchema = v.pipe(
  v.object({
    clearMerchantInfos: LinksClearMerchantOrderInfoListLinkSchema,
    export: LinksExportOrdersLinkSchema,
    harvest: LinksHarvestAllLinkSchema,
    setMerchantInfos: LinksSetMerchantOrderInfoListLinkSchema,
    status: LinksGetMarketplaceAccountsSynchronizationLinkSchema,
  }),
  v.description('The list of actions you can do from the order list response'),
)

export type OrderListLinks = v.InferOutput<typeof OrderListLinksSchema>

export const OrderListFullLinksSchema = v.intersect([
  OrderListLinksSchema,
  v.pipe(
    v.looseObject({ self: LinksGetOrderListFullLinkSchema }),
    v.check((input) =>
      ['harvest', 'setMerchantInfos', 'clearMerchantInfos', 'export', 'status'].every(
        (key) => key in input,
      ),
    ),
  ),
])

export type OrderListFullLinks = v.InferOutput<typeof OrderListFullLinksSchema>

export const OrderListFullSchema = v.pipe(
  v.object({
    links: OrderListFullLinksSchema,
    orders: v.array(OrderSchema),
    paginationResult: v.optional(BeezUPCommonPaginationResultSchema),
  }),
  v.description(
    'The order list with all information we have from the orders and its items.\\\nThe paginationResult properties can be null if the list is empty.\n',
  ),
)

export type OrderListFull = v.InferOutput<typeof OrderListFullSchema>

export const OrderWithLinksSchema = v.intersect([
  OrderSchema,
  v.object({ links: OrderLinksSchema, transitionLinks: OrderTransitionLinksSchema }),
])

export type OrderWithLinks = v.InferOutput<typeof OrderWithLinksSchema>

export const PaginationResultLinksSchema = v.pipe(
  v.object({
    first: Link3Schema,
    last: Link3Schema,
    next: v.optional(Link3Schema),
    previous: v.optional(Link3Schema),
  }),
  v.description("The navigation links 'first', 'last', 'next', 'previous'"),
)

export type PaginationResultLinks = v.InferOutput<typeof PaginationResultLinksSchema>

export const PaginationResultSchema = v.pipe(
  v.object({
    entryCount: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('The entry count currently returned'),
      v.metadata({ examples: ['25'] }),
    ),
    links: PaginationResultLinksSchema,
    pageCount: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('The page count'),
      v.metadata({ examples: ['38'] }),
    ),
    totalEntryCount: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('The total entry count'),
      v.metadata({ examples: ['943'] }),
    ),
  }),
  v.metadata({
    examples: [
      {
        entryCount: '25',
        links: {
          first: {
            href: '/merchant/orders/v1/list/full',
            method: 'POST',
            parameters: [
              {
                in: 'body',
                name: 'request',
                schema: 'orderListRequest',
                type: 'object',
                value: {
                  beginPeriodUtcDate: '2014-08-25T07:32:31.584Z',
                  endPeriodUtcDate: '2014-09-24T07:32:31.584Z',
                  pageNumber: '1',
                  pageSize: '25',
                },
              },
            ],
          },
          last: {
            href: '/merchant/orders/v1/list/full',
            method: 'POST',
            parameters: [
              {
                in: 'body',
                name: 'request',
                schema: 'orderListRequest',
                type: 'object',
                value: {
                  beginPeriodUtcDate: '2014-08-25T07:32:31.584Z',
                  endPeriodUtcDate: '2014-09-24T07:32:31.584Z',
                  pageNumber: '38',
                  pageSize: '25',
                },
              },
            ],
          },
          next: {
            href: '/merchant/orders/v1/list/full',
            method: 'POST',
            parameters: [
              {
                in: 'body',
                name: 'request',
                schema: 'orderListRequest',
                type: 'object',
                value: {
                  beginPeriodUtcDate: '2014-08-25T07:32:31.584Z',
                  endPeriodUtcDate: '2014-09-24T07:32:31.584Z',
                  pageNumber: '2',
                  pageSize: '25',
                },
              },
            ],
          },
        },
        pageCount: '38',
        totalEntryCount: '943',
      },
    ],
  }),
)

export type PaginationResult = v.InferOutput<typeof PaginationResultSchema>

export const OrderListFullWithLinksSchema = v.object({
  links: OrderListFullLinksSchema,
  orders: v.array(OrderWithLinksSchema),
  paginationResult: PaginationResultSchema,
})

export type OrderListFullWithLinks = v.InferOutput<typeof OrderListFullWithLinksSchema>

export const OrderListLightLinksSchema = v.intersect([
  OrderListLinksSchema,
  v.pipe(
    v.looseObject({ self: LinksGetOrderListLightLinkSchema }),
    v.check((input) =>
      ['harvest', 'setMerchantInfos', 'clearMerchantInfos', 'export', 'status'].every(
        (key) => key in input,
      ),
    ),
  ),
])

export type OrderListLightLinks = v.InferOutput<typeof OrderListLightLinksSchema>

export const OrderListLightSchema = v.pipe(
  v.object({
    links: OrderListLightLinksSchema,
    orders: v.array(OrderHeaderSchema),
    paginationResult: v.optional(BeezUPCommonPaginationResultSchema),
  }),
  v.description(
    'The order list with minimum information we have from the orders.\\\nThe paginationResult properties can be null if the list is empty.\n',
  ),
)

export type OrderListLight = v.InferOutput<typeof OrderListLightSchema>

export const OrderListLightWithLinksSchema = v.object({
  links: OrderListLightLinksSchema,
  orders: v.array(OrderHeaderWithLinksSchema),
  paginationResult: PaginationResultSchema,
})

export type OrderListLightWithLinks = v.InferOutput<typeof OrderListLightWithLinksSchema>

export const PageNumberSchema = v.pipe(
  v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647), v.minValue(1)),
    1,
  ),
  v.description('Indicates the page number'),
  v.metadata({ examples: ['1'] }),
)

export type PageNumber = v.InferOutput<typeof PageNumberSchema>

export const PageSizeSchema = v.pipe(
  v.optional(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(25),
      v.maxValue(100),
    ),
    100,
  ),
  v.description('Indicate the order count per page'),
  v.metadata({ examples: ['100'] }),
)

export type PageSize = v.InferOutput<typeof PageSizeSchema>

export const OrderListRequestSchema = v.intersect([
  OrderListRequestWithoutPaginationSchema,
  v.pipe(
    v.looseObject({ pageNumber: PageNumberSchema, pageSize: PageSizeSchema }),
    v.check((input) => ['beginPeriodUtcDate', 'endPeriodUtcDate'].every((key) => key in input)),
  ),
])

export type OrderListRequest = v.InferOutput<typeof OrderListRequestSchema>

export const PreviewOrderInvoiceRequestSchema = v.partial(
  v.object({ invoiceSequenceNumber: InvoiceSequenceNumberSchema }),
)

export type PreviewOrderInvoiceRequest = v.InferOutput<typeof PreviewOrderInvoiceRequestSchema>

export const PreviewOrderInvoiceResponseSchema = v.object({
  invoiceHtmlContent: InvoiceContentHtmlSchema,
})

export type PreviewOrderInvoiceResponse = v.InferOutput<typeof PreviewOrderInvoiceResponseSchema>

export const ProductSchema = v.pipe(
  v.object({
    categoryId: BeezUPCommonCatalogCategoryIdSchema,
    exists: v.pipe(
      v.boolean(),
      v.description('Indicates if the product exists in the current catalog'),
      v.metadata({ examples: ['true'] }),
    ),
    productId: BeezUPCommonProductIdSchema,
    values: ProductValuesSchema,
  }),
  v.description('Represent a catalog product'),
)

export type Product = v.InferOutput<typeof ProductSchema>

export const ProductListSchema = v.object({
  paginationResult: BeezUPCommonPaginationResultSchema,
  products: v.array(ProductSchema),
})

export type ProductList = v.InferOutput<typeof ProductListSchema>

export const ProductOverridesSchema = v.pipe(
  v.record(v.string(), v.string()),
  v.description('The key is the channel column identifier'),
  v.metadata({
    examples: [
      {
        '0EA21509-1141-57BD-B679-371BC98B2ADA': 'http://www.blalbla.nl/images/cache/ldldld.jpg',
        '2A77749D-0AAB-5245-89B5-6A1A4E06DACA': 'http://www.blalbla.nl/images/cache/dldldl.jpg',
        '54B3B3CB-5CA5-5471-9DAE-5310C032059A': 'http://www.blalbla.nl/images/cache/dlmdl.jpg',
        '57F70E81-E4F2-5034-BC65-E1D5C48EBEDA': 'Sony bravia',
        '8a76f06a-fefc-4c0d-bcfe-b210f1482977': '3563',
        'B7B79A0B-A8DE-54DA-964C-E2704DF3738A': 'SHBELNL56',
      },
    ],
  }),
)

export type ProductOverrides = v.InferOutput<typeof ProductOverridesSchema>

export const ProductOverridesCopyResponseSchema = v.pipe(
  v.record(v.string(), v.string()),
  v.description('Product overrides compatibilites list'),
  v.metadata({
    examples: [
      {
        '0EA21509-1141-57BD-B679-371BC98B2ADA': 'http://www.blalbla.nl/images/cache/ldldld.jpg',
        '2A77749D-0AAB-5245-89B5-6A1A4E06DACA': 'http://www.blalbla.nl/images/cache/dldldl.jpg',
        '54B3B3CB-5CA5-5471-9DAE-5310C032059A': 'http://www.blalbla.nl/images/cache/dlmdl.jpg',
        '57F70E81-E4F2-5034-BC65-E1D5C48EBEDA': 'Sony bravia',
        '8a76f06a-fefc-4c0d-bcfe-b210f1482977': '3563',
        'B7B79A0B-A8DE-54DA-964C-E2704DF3738A': 'SHBELNL56',
      },
    ],
  }),
)

export type ProductOverridesCopyResponse = v.InferOutput<typeof ProductOverridesCopyResponseSchema>

export const ProductSampleSchema = v.pipe(
  v.partial(v.object({ productValues: ProductValuesSchema })),
  v.description('Describe a product sample'),
)

export type ProductSample = v.InferOutput<typeof ProductSampleSchema>

export const ProfilePictureSelectedSchema = v.pipe(
  v.picklist(['gravatar', 'initials', 'uploaded']),
  v.description(
    'Your profile picture choice about usage of gravatar picture, initials picture or uploaded picture.',
  ),
  v.metadata({ examples: ['initials'] }),
)

export type ProfilePictureSelected = v.InferOutput<typeof ProfilePictureSelectedSchema>

export const ProfilePictureInfoSchema = v.object({
  profilePictureSelected: ProfilePictureSelectedSchema,
  profilePictureUrl: v.optional(ProfilePictureUrlSchema),
})

export type ProfilePictureInfo = v.InferOutput<typeof ProfilePictureInfoSchema>

export const ProfilePictureInfoResponseLinksSchema = v.object({
  save: LinksSaveProfilePictureInfoLinkSchema,
  self: LinksGetProfilePictureInfoLinkSchema,
})

export type ProfilePictureInfoResponseLinks = v.InferOutput<
  typeof ProfilePictureInfoResponseLinksSchema
>

export const ProfilePictureInfoWithDefaultSchema = v.intersect([
  ProfilePictureInfoSchema,
  v.pipe(
    v.looseObject({
      gravatarProfilePictureUrl: GravatarProfilePictureUrlSchema,
      initialsProfilePictureUrl: InitialsProfilePictureUrlSchema,
    }),
    v.check((input) => ['profilePictureSelected'].every((key) => key in input)),
  ),
])

export type ProfilePictureInfoWithDefault = v.InferOutput<
  typeof ProfilePictureInfoWithDefaultSchema
>

export const ProfilePictureInfoResponseSchema = v.object({
  links: ProfilePictureInfoResponseLinksSchema,
  profilePictureInfo: ProfilePictureInfoWithDefaultSchema,
})

export type ProfilePictureInfoResponse = v.InferOutput<typeof ProfilePictureInfoResponseSchema>

export const PublicChannelIndexSchema = v.partial(
  v.object({
    channels: v.pipe(
      v.record(v.string(), LinksGetChannelsLinkSchema),
      v.description('The key is the country iso code'),
      v.metadata({
        examples: [
          {
            DEU: { href: '/v2/public/channels/DEU', method: 'GET' },
            ESP: { href: "/v2/public/channels/ESP'", method: 'GET' },
            FRA: { href: '/v2/public/channels/FRA', method: 'GET' },
            GBR: { href: '/v2/public/channels/GBR', method: 'GET' },
            ITA: { href: '/v2/public/channels/ITA', method: 'GET' },
          },
        ],
      }),
    ),
    links: v.pipe(
      v.partial(
        v.object({
          channelCountryLov: LinksGetPublicListOfValuesLinkSchema,
          channelTypeLov: LinksGetPublicListOfValuesLinkSchema,
          sectorLov: LinksGetPublicListOfValuesLinkSchema,
          self: LinksGetChannelsIndexLinkSchema,
        }),
      ),
      v.metadata({
        examples: [
          {
            channelCountryLov: { href: '/v2/public/lov/www_ChannelCountry', method: 'GET' },
            channelTypeLov: { href: '/v2/public/lov/ChannelType', method: 'GET' },
            sectorLov: { href: '/v2/public/lov/ParamSector', method: 'GET' },
            self: { href: '/v2/public/channels', method: 'GET' },
          },
        ],
      }),
    ),
  }),
)

export type PublicChannelIndex = v.InferOutput<typeof PublicChannelIndexSchema>

export const PublicChannelInfoSchema = v.object({
  homeUrl: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('The channel home url'),
    v.metadata({ examples: ['http://www.amazon.fr'] }),
  ),
  logoUrl: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('The channel logo url'),
    v.metadata({
      examples: [
        'http://beezupcdn.blob.core.windows.net/comparators/Amazon%2520Direct%2520FRA.png',
      ],
    }),
  ),
  name: v.pipe(
    v.string(),
    v.description('The channel name'),
    v.metadata({ examples: ['Amazon Direct FRA'] }),
  ),
  sectors: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('The sector list related to a channel'),
      v.metadata({ examples: [['BRICOLAGE', 'INFO', 'GENERALIST']] }),
    ),
  ),
  types: v.pipe(
    v.array(v.string()),
    v.description('The type list related to a channel'),
    v.metadata({ examples: [['Marketplace']] }),
  ),
})

export type PublicChannelInfo = v.InferOutput<typeof PublicChannelInfoSchema>

export const PublicChannelInfoListSchema = v.partial(
  v.object({
    channels: v.array(PublicChannelInfoSchema),
    links: v.partial(v.object({ self: LinksGetChannelsLinkSchema })),
  }),
)

export type PublicChannelInfoList = v.InferOutput<typeof PublicChannelInfoListSchema>

export const PublicListOfValuesResponseLinksSchema = v.partial(
  v.object({ self: LinksGetPublicListOfValuesLinkSchema }),
)

export type PublicListOfValuesResponseLinks = v.InferOutput<
  typeof PublicListOfValuesResponseLinksSchema
>

export const PublicListOfValuesResponseSchema = v.partial(
  v.object({
    items: v.array(BeezUPCommonListOfValueItemSchema),
    links: PublicListOfValuesResponseLinksSchema,
  }),
)

export type PublicListOfValuesResponse = v.InferOutput<typeof PublicListOfValuesResponseSchema>

export const PublicLovLinksSchema = v.pipe(
  v.record(v.string(), LinksGetPublicListOfValuesLinkSchema),
  v.description('List of lov link. The key is the list name.'),
)

export type PublicLovLinks = v.InferOutput<typeof PublicLovLinksSchema>

export const PublicLovIndexLinksSchema = v.partial(
  v.object({ lists: PublicLovLinksSchema, self: LinksGetPublicLovIndexLinkSchema }),
)

export type PublicLovIndexLinks = v.InferOutput<typeof PublicLovIndexLinksSchema>

export const PublicLovIndexSchema = v.partial(v.object({ links: PublicLovIndexLinksSchema }))

export type PublicLovIndex = v.InferOutput<typeof PublicLovIndexSchema>

export const PublishCatalogToMarketplaceRequestSchema = v.pipe(
  v.object({
    feedType: FeedTypeSchema,
    publicationStrategyKind: PublicationStrategyKindSchema,
    withUnpublish: v.pipe(
      v.boolean(),
      v.description(
        'In full publication strategy kind, for some marktetplace, you can ask to unpublish or not your existing feeds on the markeptlace absent from your exported catalog.',
      ),
    ),
  }),
  v.description('Publish the catalog to the marketplace'),
)

export type PublishCatalogToMarketplaceRequest = v.InferOutput<
  typeof PublishCatalogToMarketplaceRequestSchema
>

export const RandomProductListSchema = v.object({ products: v.array(ProductSchema) })

export type RandomProductList = v.InferOutput<typeof RandomProductListSchema>

export const RegisterRequestSchema = v.object({
  commercialOwnerUserId: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The user id of your commercial in BeezUP.'),
      v.metadata({ examples: ['47ea14ab-195d-4f9a-a24e-32c329ee40f6'] }),
    ),
  ),
  cultureName: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Can be null. Default: en-GB. The culture name you want to use. FYI. \\\nThe email activation will use this culture.\n',
      ),
      v.metadata({ examples: ['en-GB'] }),
    ),
  ),
  email: v.pipe(
    v.string(),
    v.description('Your email. We refuse disposable email.'),
    v.metadata({ examples: ['myemail@mycompany.com'] }),
  ),
  password: v.pipe(
    v.string(),
    v.description(
      'The password you want to use for your new account. \\\nThe password length must be greater or equals to 6 and lower or equals to 128. \\\nThe password must contains at least one number and one special character\n',
    ),
    v.metadata({ examples: ['I@mW0nder$Full'] }),
  ),
})

export type RegisterRequest = v.InferOutput<typeof RegisterRequestSchema>

export const ReportByCategoryLinksSchema = v.partial(
  v.object({
    disableProducts: LinksOptimiseByCategoryLinkSchema,
    enableProducts: LinksOptimiseByCategoryLinkSchema,
  }),
)

export type ReportByCategoryLinks = v.InferOutput<typeof ReportByCategoryLinksSchema>

export const ReportByCategorySchema = v.object({
  allProductCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The product count for this category. This includes all the products that have been imported and can still have associated clicks and orders.',
    ),
    v.metadata({ examples: ['101'] }),
  ),
  catalogCategoryId: BeezUPCommonCatalogCategoryIdSchema,
  catalogCategoryPath: v.optional(BeezUPCommonCatalogCategoryPathSchema),
  catalogProductCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The catalog product count for this category. This includes all products that are still present in your imported catalog.',
    ),
    v.metadata({ examples: ['101'] }),
  ),
  clickCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The click count for this category'),
    v.metadata({ examples: ['1001'] }),
  ),
  cost: v.pipe(
    v.number(),
    v.description('The cost for this category'),
    v.metadata({ examples: ['12.42'] }),
  ),
  enabledProductCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The enabled product count for this category. This includes all products that are still present in your imported catalog and have not been disabled via the optimisation feature.',
    ),
    v.metadata({ examples: ['101'] }),
  ),
  links: ReportByCategoryLinksSchema,
  margin: v.optional(
    v.pipe(
      v.number(),
      v.description('The margin for this category'),
      v.metadata({ examples: ['3.33'] }),
    ),
  ),
  orderCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The order count for this category'),
    v.metadata({ examples: ['25'] }),
  ),
  performanceIndicator: v.pipe(
    v.number(),
    v.description(
      'The performance indicator based on the performance indicator formula indicated in the request for this category',
    ),
    v.metadata({ examples: ['25.33'] }),
  ),
  roi: v.optional(
    v.pipe(
      v.number(),
      v.description('The Return On Investment for this category'),
      v.metadata({ examples: ['25.33'] }),
    ),
  ),
  soldProductCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The product sold count count for this category'),
    v.metadata({ examples: ['2'] }),
  ),
  totalSales: v.pipe(
    v.number(),
    v.description('The total sales for this category'),
    v.metadata({ examples: ['234.42'] }),
  ),
})

export type ReportByCategory = v.InferOutput<typeof ReportByCategorySchema>

export const ReportByCategoryRequestSchema = v.intersect([
  OrderedReportFilterCommonParametersSchema,
  PaginationRequestParametersSchema,
])

export type ReportByCategoryRequest = v.InferOutput<typeof ReportByCategoryRequestSchema>

export const ReportByCommonResponseLinksSchema = v.partial(
  v.object({
    disableAllProducts: LinksOptimiseAllLinkSchema,
    disableProducts: LinksOptimiseLinkSchema,
    enableAllProducts: LinksOptimiseAllLinkSchema,
    enableProducts: LinksOptimiseLinkSchema,
  }),
)

export type ReportByCommonResponseLinks = v.InferOutput<typeof ReportByCommonResponseLinksSchema>

export const ReportByCategoryResponseLinksSchema = ReportByCommonResponseLinksSchema

export type ReportByCategoryResponseLinks = v.InferOutput<
  typeof ReportByCategoryResponseLinksSchema
>

export const ReportByCategoryResponseSchema = v.partial(
  v.object({
    categories: v.array(ReportByCategorySchema),
    currencyCode: BeezUPCommonCurrencyCodeSchema,
    links: ReportByCategoryResponseLinksSchema,
    paginationResult: BeezUPCommonPaginationResultSchema,
  }),
)

export type ReportByCategoryResponse = v.InferOutput<typeof ReportByCategoryResponseSchema>

export const ReportByChannelLinksSchema = v.partial(
  v.object({
    disableProducts: LinksOptimiseByChannelLinkSchema,
    enableProducts: LinksOptimiseByChannelLinkSchema,
  }),
)

export type ReportByChannelLinks = v.InferOutput<typeof ReportByChannelLinksSchema>

export const ReportByChannelSchema = v.object({
  catalogProductCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The catalog product count'),
    v.metadata({ examples: ['101'] }),
  ),
  channel: BeezUPCommonChannelBasicInfoSchema,
  clickCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The click count'),
    v.metadata({ examples: ['1024'] }),
  ),
  cost: v.pipe(v.number(), v.description('The cost for'), v.metadata({ examples: ['1234.12'] })),
  enabledProductCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The enabled product count'),
    v.metadata({ examples: ['101'] }),
  ),
  links: ReportByChannelLinksSchema,
  margin: v.optional(
    v.pipe(v.number(), v.description('The margin'), v.metadata({ examples: ['23.1'] })),
  ),
  orderCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The order count'),
    v.metadata({ examples: ['42'] }),
  ),
  performanceIndicator: v.pipe(
    v.number(),
    v.description(
      'The performance indicator based on the performance indicator formula indicated in the request',
    ),
    v.metadata({ examples: ['12.21'] }),
  ),
  roi: v.optional(
    v.pipe(
      v.number(),
      v.description('The Return On Investment'),
      v.metadata({ examples: ['42.42'] }),
    ),
  ),
  soldProductCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The product sold count count'),
    v.metadata({ examples: ['2'] }),
  ),
  totalSales: v.pipe(
    v.number(),
    v.description('The total sales'),
    v.metadata({ examples: ['234.42'] }),
  ),
})

export type ReportByChannel = v.InferOutput<typeof ReportByChannelSchema>

export const ReportByChannelRequestSchema = v.intersect([
  OrderedReportFilterCommonParametersSchema,
  PaginationRequestParametersSchema,
])

export type ReportByChannelRequest = v.InferOutput<typeof ReportByChannelRequestSchema>

export const ReportByChannelResponseLinksSchema = ReportByCommonResponseLinksSchema

export type ReportByChannelResponseLinks = v.InferOutput<typeof ReportByChannelResponseLinksSchema>

export const ReportByChannelResponseSchema = v.object({
  channels: v.array(ReportByChannelSchema),
  currencyCode: BeezUPCommonCurrencyCodeSchema,
  links: ReportByChannelResponseLinksSchema,
  paginationResult: BeezUPCommonPaginationResultSchema,
})

export type ReportByChannelResponse = v.InferOutput<typeof ReportByChannelResponseSchema>

export const ReportByDayAllChannelsSchema = v.object({
  clickCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The click count'),
    v.metadata({ examples: ['101'] }),
  ),
  cost: v.pipe(v.number(), v.description('The cost'), v.metadata({ examples: ['10.42'] })),
  margin: v.pipe(v.number(), v.description('The margin'), v.metadata({ examples: ['42.42'] })),
  orderCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The order count'),
    v.metadata({ examples: ['42'] }),
  ),
  performanceIndicator: v.pipe(
    v.number(),
    v.description(
      'The performance indicator based on the performance indicator formula indicated in the request',
    ),
    v.metadata({ examples: ['23.09'] }),
  ),
  roi: v.pipe(
    v.number(),
    v.description('The Return On Investment'),
    v.metadata({ examples: ['23.11'] }),
  ),
  soldProductCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The product sold count count'),
    v.metadata({ examples: ['2'] }),
  ),
  totalSales: v.pipe(
    v.number(),
    v.description('The total sales'),
    v.metadata({ examples: ['234.42'] }),
  ),
})

export type ReportByDayAllChannels = v.InferOutput<typeof ReportByDayAllChannelsSchema>

export const ReportByDayByChannelSchema = v.intersect([
  ReportByDayAllChannelsSchema,
  v.object({ channel: BeezUPCommonChannelBasicInfoSchema }),
])

export type ReportByDayByChannel = v.InferOutput<typeof ReportByDayByChannelSchema>

export const ReportByDaySchema = v.object({
  allChannels: ReportByDayAllChannelsSchema,
  byChannels: v.array(ReportByDayByChannelSchema),
  day: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.metadata({ examples: ['2017-04-23T00:00:00Z'] }),
  ),
})

export type ReportByDay = v.InferOutput<typeof ReportByDaySchema>

export const ReportByDayGlobalAllChannelsSchema = v.object({
  performanceIndicator: v.pipe(
    v.number(),
    v.description('Indicates the global performance indicator'),
    v.metadata({ examples: ['10.42'] }),
  ),
})

export type ReportByDayGlobalAllChannels = v.InferOutput<typeof ReportByDayGlobalAllChannelsSchema>

export const ReportByDayGlobalByChannelSchema = v.intersect([
  ReportByDayGlobalAllChannelsSchema,
  v.object({ channel: BeezUPCommonChannelBasicInfoSchema }),
])

export type ReportByDayGlobalByChannel = v.InferOutput<typeof ReportByDayGlobalByChannelSchema>

export const ReportByDayGlobalSchema = v.object({
  allChannels: ReportByDayGlobalAllChannelsSchema,
  byChannels: v.array(ReportByDayGlobalByChannelSchema),
})

export type ReportByDayGlobal = v.InferOutput<typeof ReportByDayGlobalSchema>

export const ReportByDayResponseSchema = v.object({
  currencyCode: BeezUPCommonCurrencyCodeSchema,
  days: v.array(ReportByDaySchema),
  globalPerformanceIndicators: ReportByDayGlobalSchema,
})

export type ReportByDayResponse = v.InferOutput<typeof ReportByDayResponseSchema>

export const ReportByDayPerStoreResponseSchema = v.pipe(
  v.record(v.string(), ReportByDayResponseSchema),
  v.description('The key is the StoreId.'),
)

export type ReportByDayPerStoreResponse = v.InferOutput<typeof ReportByDayPerStoreResponseSchema>

export const ReportByDayRequestSchema = v.object({
  advancedFilters: v.optional(ReportAdvancedFiltersSchema),
  beginPeriodUtcDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.description('The begin date of the period for the report'),
    v.metadata({ examples: ['2006-11-20T00:00:00Z'] }),
  ),
  catalogCategoryId: v.optional(BeezUPCommonCatalogCategoryIdSchema),
  channelIds: v.optional(
    v.pipe(
      v.array(BeezUPCommonChannelIdSchema),
      v.description('Indicate the channel identifier list'),
      v.metadata({ examples: [['2dc136a7-0d3d-4cc9-a825-a28a42c53e28']] }),
    ),
  ),
  endPeriodUtcDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.description('The end date of the period for the report'),
    v.metadata({ examples: ['2006-12-20T00:00:00Z'] }),
  ),
  productId: v.optional(BeezUPCommonProductIdSchema),
})

export type ReportByDayRequest = v.InferOutput<typeof ReportByDayRequestSchema>

export const ReportByProductAllChannelsLinksSchema = v.object({
  disableProductForAllChannels: LinksOptimiseByProductLinkSchema,
  enableProductForAllChannels: LinksOptimiseByProductLinkSchema,
})

export type ReportByProductAllChannelsLinks = v.InferOutput<
  typeof ReportByProductAllChannelsLinksSchema
>

export const ReportByProductOneChannelLinksSchema = v.pipe(
  v.object({
    disableProductForOneChannel: LinksOptimiseByProductLinkSchema,
    enableProductForOneChannel: LinksOptimiseByProductLinkSchema,
    productInfo: LinksGetChannelCatalogProductInfoLinkSchema,
  }),
  v.description(
    'If the report concerned one product for one channel the channel catalog product info will give you all you need to enable or disable the product.',
  ),
)

export type ReportByProductOneChannelLinks = v.InferOutput<
  typeof ReportByProductOneChannelLinksSchema
>

export const ReportByProductLinksSchema = v.pipe(
  v.partial(
    v.object({
      allChannelsLinks: ReportByProductAllChannelsLinksSchema,
      oneChannelLinks: ReportByProductOneChannelLinksSchema,
    }),
  ),
  v.description('Depending if the report concerned multiple channels or one channel.'),
)

export type ReportByProductLinks = v.InferOutput<typeof ReportByProductLinksSchema>

export const ReportByProductSchema = v.object({
  channelCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The channel count where this product can be enabled'),
    v.metadata({ examples: ['2'] }),
  ),
  clickCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The click count for this product'),
    v.metadata({ examples: ['1234'] }),
  ),
  cost: v.pipe(
    v.number(),
    v.description('The cost for this product'),
    v.metadata({ examples: ['101.42'] }),
  ),
  enabledOnChannelCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The count of channel where this product is enabled'),
    v.metadata({ examples: ['1'] }),
  ),
  links: ReportByProductLinksSchema,
  margin: v.optional(
    v.pipe(
      v.number(),
      v.description('The margin for this product'),
      v.metadata({ examples: ['50.0'] }),
    ),
  ),
  orderCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The order count for this product'),
    v.metadata({ examples: ['234'] }),
  ),
  performanceIndicator: v.pipe(
    v.number(),
    v.description(
      'The performance indicator based on the performance indicator formula indicated in the request for this product',
    ),
    v.metadata({ examples: ['10.12'] }),
  ),
  product: BeezUPCommonProductBasicInfoSchema,
  roi: v.optional(
    v.pipe(
      v.number(),
      v.description('The Return On Investment for this product'),
      v.metadata({ examples: ['42.01'] }),
    ),
  ),
  soldProductCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The product sold count count for this product'),
    v.metadata({ examples: ['2'] }),
  ),
  totalSales: v.pipe(
    v.number(),
    v.description('The total sales for this product'),
    v.metadata({ examples: ['234.42'] }),
  ),
})

export type ReportByProduct = v.InferOutput<typeof ReportByProductSchema>

export const ReportByProductRequestSchema = v.intersect([
  OrderedReportFilterCommonParametersSchema,
  PaginationRequestParametersSchema,
  v.pipe(
    v.looseObject({
      analyticsProductColumnFilters: v.optional(AnalyticsProductColumnFiltersSchema),
      productColumnsToDisplay: v.optional(ProductColumnsToDisplaySchema),
      productState: ProductStateFilterSchema,
    }),
    v.check((input) =>
      ['beginPeriodUtcDate', 'endPeriodUtcDate', 'advancedFilters'].every((key) => key in input),
    ),
  ),
])

export type ReportByProductRequest = v.InferOutput<typeof ReportByProductRequestSchema>

export const ReportByProductResponseLinksSchema = ReportByCommonResponseLinksSchema

export type ReportByProductResponseLinks = v.InferOutput<typeof ReportByProductResponseLinksSchema>

export const ReportByProductResponseSchema = v.object({
  currencyCode: BeezUPCommonCurrencyCodeSchema,
  links: ReportByProductResponseLinksSchema,
  paginationResult: BeezUPCommonPaginationResultSchema,
  products: v.array(ReportByProductSchema),
})

export type ReportByProductResponse = v.InferOutput<typeof ReportByProductResponseSchema>

export const ReportFilterLinksSchema = v.pipe(
  v.partial(
    v.object({
      delete: LinksDeleteReportFilterLinkSchema,
      save: LinksSaveReportFilterLinkSchema,
      self: LinksGetReportFilterLinkSchema,
    }),
  ),
  v.description('Indicates the actions you can do on this report filter'),
)

export type ReportFilterLinks = v.InferOutput<typeof ReportFilterLinksSchema>

export const ReportFilterParametersSchema = v.intersect([
  ReportFilterCommonParametersSchema,
  v.pipe(
    v.looseObject({
      analyticsProductColumnFilters: v.optional(AnalyticsProductColumnFiltersSchema),
      productColumnsToDisplay: v.optional(ProductColumnsToDisplaySchema),
      productState: v.optional(ProductStateFilterSchema),
      reportType: ReportTypeSchema,
    }),
    v.check((input) =>
      ['beginPeriodUtcDate', 'endPeriodUtcDate', 'advancedFilters'].every((key) => key in input),
    ),
  ),
])

export type ReportFilterParameters = v.InferOutput<typeof ReportFilterParametersSchema>

export const ReportFilterSchema = v.object({
  links: v.optional(ReportFilterLinksSchema),
  parameters: ReportFilterParametersSchema,
  reportFilterId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
    v.description('Report filter identifier'),
    v.metadata({ examples: ['fb19c53c-2f63-4262-9d94-2d7faa500acd'] }),
  ),
  reportFilterName: v.pipe(
    v.string(),
    v.description('Report filter name'),
    v.metadata({ examples: ['My report filter'] }),
  ),
})

export type ReportFilter = v.InferOutput<typeof ReportFilterSchema>

export const ReportFilterHeaderLinksSchema = v.object({ self: LinksGetReportFilterLinkSchema })

export type ReportFilterHeaderLinks = v.InferOutput<typeof ReportFilterHeaderLinksSchema>

export const ReportFilterHeaderSchema = v.object({
  links: ReportFilterHeaderLinksSchema,
  reportFilterId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
    v.description('Report filter identifier'),
    v.metadata({ examples: ['fb19c53c-2f63-4262-9d94-2d7faa500acd'] }),
  ),
  reportFilterName: v.pipe(
    v.string(),
    v.description('Report filter name'),
    v.metadata({ examples: ['My report filter'] }),
  ),
  reportType: ReportTypeSchema,
})

export type ReportFilterHeader = v.InferOutput<typeof ReportFilterHeaderSchema>

export const ReportFiltersLinksSchema = v.object({
  save: LinksSaveReportFilterLinkSchema,
  self: LinksGetReportFiltersLinkSchema,
})

export type ReportFiltersLinks = v.InferOutput<typeof ReportFiltersLinksSchema>

export const ReportFilterListSchema = v.object({
  links: ReportFiltersLinksSchema,
  reportFilters: v.array(ReportFilterHeaderSchema),
})

export type ReportFilterList = v.InferOutput<typeof ReportFilterListSchema>

export const RuleLastExecutionStatusSchema = v.pipe(
  v.picklist(['InProgress', 'Succeeded', 'Failed', 'Unknown']),
  v.description('The status of the last execution'),
  v.metadata({ examples: ['Succeeded'] }),
)

export type RuleLastExecutionStatus = v.InferOutput<typeof RuleLastExecutionStatusSchema>

export const RuleLinksSchema = v.pipe(
  v.object({
    delete: v.optional(LinksDeleteRuleLinkSchema),
    disable: v.optional(LinksDisableRuleLinkSchema),
    enable: v.optional(LinksEnableRuleLinkSchema),
    movedown: v.optional(LinksMoveDownRuleLinkSchema),
    moveup: v.optional(LinksMoveUpRuleLinkSchema),
    reportFilter: v.optional(LinksGetReportFilterLinkSchema),
    run: v.optional(LinksRunRuleLinkSchema),
    self: LinksGetRuleLinkSchema,
    update: v.optional(LinksUpdateRuleLinkSchema),
  }),
  v.description('Links to retrieve/action on other entities'),
)

export type RuleLinks = v.InferOutput<typeof RuleLinksSchema>

export const RuleSchema = v.object({
  actionName: OptimisationActionNameSchema,
  enabled: v.pipe(
    v.boolean(),
    v.description('Is the rule enabled'),
    v.metadata({ examples: ['true'] }),
  ),
  lastExecutionStatus: v.optional(RuleLastExecutionStatusSchema),
  lastExecutionUtcDate: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The utc date of the last execution'),
      v.metadata({ examples: ['2016-08-29T09:12:33.001Z'] }),
    ),
  ),
  links: RuleLinksSchema,
  position: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Rule execution position'),
    v.metadata({ examples: ['1'] }),
  ),
  reportFilterId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
    v.description('Report filter identifier linked to the rule'),
    v.metadata({ examples: ['fb19c53c-2f63-4262-9d94-2d7faa500acd'] }),
  ),
  ruleId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
    v.description('The identifier of the rule'),
    v.metadata({ examples: ['c38006b4-29d0-4b8a-978b-701a0b12d5a8'] }),
  ),
  ruleName: v.pipe(
    v.string(),
    v.description('The name of the rule'),
    v.metadata({ examples: ['My Rule'] }),
  ),
  validityEndUtcDate: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Rule validity end utc date'),
      v.metadata({ examples: ['3016-08-29T09:12:33.001Z'] }),
    ),
  ),
  validityStartUtcDate: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Rule validity start utc date'),
      v.metadata({ examples: ['2016-08-29T09:12:33.001Z'] }),
    ),
  ),
})

export type Rule = v.InferOutput<typeof RuleSchema>

export const RuleExecutionReportingErrorTypeSchema = v.pipe(
  v.picklist(['ChannelNotPresent', 'StoreIsInSystemBlockState']),
  v.description('The error type for this execution if any'),
  v.metadata({ examples: ['ChannelNotPresent'] }),
)

export type RuleExecutionReportingErrorType = v.InferOutput<
  typeof RuleExecutionReportingErrorTypeSchema
>

export const RuleExecutionReportingExecutionSourceSchema = v.pipe(
  v.picklist(['Scheduler', 'User']),
  v.description('The requestor type for the execution of the rule'),
  v.metadata({ examples: ['User'] }),
)

export type RuleExecutionReportingExecutionSource = v.InferOutput<
  typeof RuleExecutionReportingExecutionSourceSchema
>

export const RuleExecutionReportingLinksSchema = v.pipe(
  v.partial(v.object({ rule: LinksGetRuleLinkSchema })),
  v.description('Links to retrieve/action on this rule execution'),
)

export type RuleExecutionReportingLinks = v.InferOutput<typeof RuleExecutionReportingLinksSchema>

export const RuleExecutionReportingStatusSchema = v.pipe(
  v.picklist(['InProgress', 'Succeeded', 'AlreadyInProgress', 'Aborted', 'Failed', 'Unknown']),
  v.description('The status of the execution of the rule'),
  v.metadata({ examples: ['Succeeded'] }),
)

export type RuleExecutionReportingStatus = v.InferOutput<typeof RuleExecutionReportingStatusSchema>

export const RuleExecutionReportingSchema = v.object({
  activeAffectedProductCount: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The count of affected active products'),
      v.metadata({ examples: ['1'] }),
    ),
  ),
  affectedChannelCount: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The count of affected Channels across all products'),
      v.metadata({ examples: ['1'] }),
    ),
  ),
  affectedProductCount: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The count of affected products, active or not'),
      v.metadata({ examples: ['1'] }),
    ),
  ),
  completedUtcDate: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The completed utc date of the execution of the rule'),
      v.metadata({ examples: ['2016-08-29T09:12:33.001Z'] }),
    ),
  ),
  errorType: v.optional(RuleExecutionReportingErrorTypeSchema),
  executionSource: RuleExecutionReportingExecutionSourceSchema,
  links: v.optional(RuleExecutionReportingLinksSchema),
  optimisationActionName: v.optional(OptimisationActionNameSchema),
  reportUrl: v.optional(
    v.pipe(
      v.string(),
      v.description('The url for the excel report for this execution'),
      v.metadata({ examples: ['http://www.google.com'] }),
    ),
  ),
  ruleId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
    v.description('The rule identifier'),
    v.metadata({ examples: ['fd9a23a1-569b-40af-af91-f7275a57bf89'] }),
  ),
  ruleName: v.pipe(
    v.string(),
    v.description('The name of the rule'),
    v.metadata({ examples: ['toto'] }),
  ),
  startedUtcDate: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The start utc date of the execution of the rule'),
      v.metadata({ examples: ['2016-08-29T09:12:33.001Z'] }),
    ),
  ),
  status: RuleExecutionReportingStatusSchema,
  userId: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      v.description('The userId that executed the rule if any'),
      v.metadata({ examples: ['e8289350-69f8-45a6-b0ca-b641c83e0422'] }),
    ),
  ),
})

export type RuleExecutionReporting = v.InferOutput<typeof RuleExecutionReportingSchema>

export const RuleExecutionReportingsSchema = v.partial(
  v.object({
    executions: v.pipe(
      v.array(RuleExecutionReportingSchema),
      v.description('The rules executions history'),
    ),
    paginationResult: BeezUPCommonPaginationResultSchema,
  }),
)

export type RuleExecutionReportings = v.InferOutput<typeof RuleExecutionReportingsSchema>

export const RuleListLinksSchema = v.pipe(
  v.object({
    create: LinksCreateRuleLinkSchema,
    history: LinksGetRulesExecutionsLinkSchema,
    run: LinksRunRulesLinkSchema,
    self: LinksGetRulesLinkSchema,
  }),
  v.description('Links to know if the user can create a rule or run all rules'),
)

export type RuleListLinks = v.InferOutput<typeof RuleListLinksSchema>

export const RuleListSchema = v.object({
  links: RuleListLinksSchema,
  rules: v.pipe(v.array(RuleSchema), v.description('Rule list')),
})

export type RuleList = v.InferOutput<typeof RuleListSchema>

export const SaveReportFilterRequestSchema = v.object({
  parameters: ReportFilterParametersSchema,
  reportFilterName: v.pipe(
    v.string(),
    v.description('Report filter name'),
    v.metadata({ examples: ['My report filter'] }),
  ),
})

export type SaveReportFilterRequest = v.InferOutput<typeof SaveReportFilterRequestSchema>

export const StoreAlertPropertySchema = v.object({
  propertyId: AlertPropertyIdSchema,
  propertyValue: AlertPropertyValueSchema,
})

export type StoreAlertProperty = v.InferOutput<typeof StoreAlertPropertySchema>

export const SaveStoreAlertRequestSchema = v.object({
  enabled: AlertEnabledSchema,
  properties: v.optional(
    v.pipe(
      v.array(StoreAlertPropertySchema),
      v.description('Properties to configure the alert'),
      v.metadata({ examples: [[{ propertyId: '2', propertyValue: '3' }]] }),
    ),
  ),
})

export type SaveStoreAlertRequest = v.InferOutput<typeof SaveStoreAlertRequestSchema>

export const SaveStoreAlertsRequestSchema = v.pipe(
  v.record(v.string(), SaveStoreAlertRequestSchema),
  v.description('The key is the alert identifier (alertId)'),
)

export type SaveStoreAlertsRequest = v.InferOutput<typeof SaveStoreAlertsRequestSchema>

export const ScheduleAutoImportRequestSchema = v.pipe(
  v.object({
    localTimeZoneName: v.pipe(
      v.optional(v.string(), 'Romance Standard Time'),
      v.description('If null the local time zone name will be "Romance Standard Time"'),
      v.metadata({ examples: ['Romance Standard Time'] }),
    ),
    schedules: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /(00:1[5-9])|(00:[2-5][0-9])|(0[1-9]:[0-5][0-9])|(1[0-9]:[0-5][0-9])|(2[0-3]:[0-5][0-9])/,
            ),
          ),
        ),
        v.minLength(1),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description(
        'Indicate the time span you want to import your catalog. (i.e. "21:00:00" to import your catalog at 9PM)',
      ),
      v.metadata({ examples: [['21:00:00', '23:00:00', '08:30:00']] }),
    ),
  }),
  v.description('The message request to schedule the auto import'),
)

export type ScheduleAutoImportRequest = v.InferOutput<typeof ScheduleAutoImportRequestSchema>

export const SetChannelCatalogMarketplaceSettingsRequestSchema = v.pipe(
  v.object({ settings: ChannelCatalogMarketplaceSettingArraySchema }),
  v.description('The channel catalog marketplace settings to save'),
)

export type SetChannelCatalogMarketplaceSettingsRequest = v.InferOutput<
  typeof SetChannelCatalogMarketplaceSettingsRequestSchema
>

export const SetMerchantOrderInfoListRequestItemSchema = v.intersect([
  OrderIdentifierSchema,
  v.pipe(
    v.looseObject({ order_MerchantOrderId: OrderMerchantOrderIdSchema }),
    v.check((input) =>
      ['marketplaceTechnicalCode', 'accountId', 'beezUPOrderId'].every((key) => key in input),
    ),
  ),
])

export type SetMerchantOrderInfoListRequestItem = v.InferOutput<
  typeof SetMerchantOrderInfoListRequestItemSchema
>

export const SetMerchantOrderInfoListRequestSchema = v.object({
  order_MerchantECommerceSoftwareName: OrderMerchantECommerceSoftwareNameSchema,
  order_MerchantECommerceSoftwareVersion: OrderMerchantECommerceSoftwareVersionSchema,
  orders: v.pipe(
    v.pipe(
      v.array(SetMerchantOrderInfoListRequestItemSchema),
      v.minLength(1),
      v.maxLength(100),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.metadata({
      examples: [
        [
          {
            accountId: '1234',
            beezUPOrderId: '8D47FF1427A26B064ca98e95f644361ada5a5be0bbb3b53',
            marketplaceTechnicalCode: 'Amazon',
            order_MerchantOrderId: 'BX1234',
          },
          {
            accountId: '5678',
            beezUPOrderId: '8D47FF149F213D055f26e3c413e4c9ba5c5cfda460547a4',
            marketplaceTechnicalCode: 'Amazon',
            order_MerchantOrderId: 'BX5678',
          },
          {
            accountId: '9876',
            beezUPOrderId: '8D47FF150217B60bdec05ab61c445d1a59e3da050b52823',
            marketplaceTechnicalCode: 'Ebay',
            order_MerchantOrderId: 'BX9876',
          },
        ],
      ],
    }),
  ),
})

export type SetMerchantOrderInfoListRequest = v.InferOutput<
  typeof SetMerchantOrderInfoListRequestSchema
>

export const SetMerchantOrderInfoRequestSchema = v.object({
  order_MerchantECommerceSoftwareName: OrderMerchantECommerceSoftwareNameSchema,
  order_MerchantECommerceSoftwareVersion: OrderMerchantECommerceSoftwareVersionSchema,
  order_MerchantOrderId: OrderMerchantOrderIdSchema,
})

export type SetMerchantOrderInfoRequest = v.InferOutput<typeof SetMerchantOrderInfoRequestSchema>

export const StandardOfferLinksSchema = v.partial(v.object({ getOffer: LinksGetOfferLinkSchema }))

export type StandardOfferLinks = v.InferOutput<typeof StandardOfferLinksSchema>

export const StandardOfferSchema = v.object({
  additionalClickPrice: v.optional(
    v.pipe(
      v.number(),
      v.description('The additional click price'),
      v.metadata({ examples: ['0.1234'] }),
    ),
  ),
  currencyCode: v.optional(BeezUPCommonCurrencyCodeSchema),
  fixedPrice: v.optional(
    v.pipe(
      v.number(),
      v.description('The fixed price of the offer'),
      v.metadata({ examples: ['101.42'] }),
    ),
  ),
  functionalities: v.optional(
    v.pipe(
      v.array(OfferFunctionalitySchema),
      v.metadata({
        examples: [
          [
            {
              functionalityCode: 'MARKETMANA',
              maxValueInteger: '4',
              text: 'Marketplace management',
              unlimited: 'false',
            },
          ],
        ],
      }),
    ),
  ),
  includedClick: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The included click'),
      v.metadata({ examples: ['1200'] }),
    ),
  ),
  isMostPopular: v.optional(
    v.pipe(
      v.boolean(),
      v.description('UI purpose. Is the offer is the most popular'),
      v.metadata({ examples: ['true'] }),
    ),
  ),
  isOldOffer: v.optional(
    v.pipe(v.boolean(), v.description('Is an old offer'), v.metadata({ examples: ['false'] })),
  ),
  links: StandardOfferLinksSchema,
  name: v.pipe(
    v.string(),
    v.description('The offer name'),
    v.metadata({ examples: ['Wonder offer'] }),
  ),
  offerId: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The offer Id'),
    v.metadata({ examples: ['1234'] }),
  ),
  position: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('UI purpose. The position of the offer'),
      v.metadata({ examples: ['1'] }),
    ),
  ),
})

export type StandardOffer = v.InferOutput<typeof StandardOfferSchema>

export const StandardOffersLinksSchema = v.object({ self: LinksGetStandardOffersLinkSchema })

export type StandardOffersLinks = v.InferOutput<typeof StandardOffersLinksSchema>

export const StandardOffersSchema = v.object({
  functionalities: v.pipe(
    v.array(FunctionalitySchema),
    v.description('All functionalities...'),
    v.metadata({ examples: [[{ code: 'MARKETMANA', order: '1' }]] }),
  ),
  links: StandardOffersLinksSchema,
  offers: v.pipe(
    v.array(StandardOfferSchema),
    v.description('All standard offers'),
    v.metadata({
      examples: [
        [
          {
            additionalClickPrice: '0',
            currencyCode: 'EUR',
            fixedPrice: '101',
            functionalities: [
              {
                functionalityCode: 'MARKETMANA',
                maxValueInteger: '4',
                text: 'Marketplace management',
                unlimited: 'false',
              },
            ],
            includedClick: '1200',
            isMostPopular: 'true',
            name: 'Wonder offer',
            offerId: '1234',
            position: '1',
          },
        ],
      ],
    }),
  ),
})

export type StandardOffers = v.InferOutput<typeof StandardOffersSchema>

export const StartManualImportRequestSchema = v.pipe(
  v.object({
    duplicateProductSkuConfiguration: v.optional(DuplicateProductValueConfigurationSchema),
    input: InputConfigurationSchema,
  }),
  v.description(
    'The message request start a manual importation process. Indicate the way to handle duplicate product. Can be null if you want to reuse the configuration of the previous importation succeed.',
  ),
)

export type StartManualImportRequest = v.InferOutput<typeof StartManualImportRequestSchema>

export const StoreLinksSchema = v.pipe(
  v.partial(
    v.object({
      deleteStore: LinksDeleteStoreLinkSchema,
      self: LinksGetStoreLinkSchema,
      share: LinksShareStoreLinkSchema,
      shares: LinksGetStoreSharesLinkSchema,
      updateStore: LinksUpdateStoreLinkSchema,
    }),
  ),
  v.description('The action links for this store'),
)

export type StoreLinks = v.InferOutput<typeof StoreLinksSchema>

export const StoreStatusSchema = v.pipe(
  v.picklist(['Active', 'SystemBlocked', 'UserBlocked']),
  v.description(
    'The store status\n* Active:  When the store is active\n* SystemBlocked:  When the store is blocked by the system\n* UserBlocked: When the store is blocked on GO not on the system\n',
  ),
  v.metadata({ examples: ['Active'] }),
)

export type StoreStatus = v.InferOutput<typeof StoreStatusSchema>

export const StoreUserRoleSchema = v.pipe(
  v.picklist(['Owner', 'User']),
  v.description(
    'Indicates the role can have a user on a store.\n* Owner: Indicates that you are the owner of this store\n* User: Indicates that you are a simple user on this store\n',
  ),
  v.metadata({ examples: ['User'] }),
)

export type StoreUserRole = v.InferOutput<typeof StoreUserRoleSchema>

export const StoreSchema = v.object({
  countryIsoCodeAlpha3: StoreCountryIsoCodeAlpha3Schema,
  creationUtcDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The creation date of the store'),
    v.metadata({ examples: ['2017-04-01T22:30:00Z'] }),
  ),
  currencyCode: BeezUPCommonCurrencyCodeSchema,
  goVersion: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The version of GO to use'),
    v.metadata({ examples: ['2'] }),
  ),
  isTest: v.pipe(v.boolean(), v.description('Is the store a test or a production store')),
  links: StoreLinksSchema,
  name: StoreNameSchema,
  offerId: OfferIdSchema,
  offerName: v.pipe(
    v.string(),
    v.description('The offer Name'),
    v.metadata({ examples: ['Premium'] }),
  ),
  ownerUserId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
    v.description('The user id of the owner of the store'),
    v.metadata({ examples: ['00000000-0000-0000-0000-000000000000'] }),
  ),
  sectors: StoreSectorsSchema,
  shareCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The share count related to this store'),
    v.metadata({ examples: ['5'] }),
  ),
  status: StoreStatusSchema,
  storeId: BeezUPCommonStoreIdSchema,
  url: StoreUrlSchema,
  userRole: StoreUserRoleSchema,
})

export type Store = v.InferOutput<typeof StoreSchema>

export const StoreAlertLinksSchema = v.pipe(
  v.partial(v.object({ save: LinksSaveStoreAlertsLinkSchema })),
  v.description('The different actions you can make on this alert'),
)

export type StoreAlertLinks = v.InferOutput<typeof StoreAlertLinksSchema>

export const StoreAlertPropertyInfoSchema = v.intersect([
  StoreAlertPropertySchema,
  v.pipe(
    v.looseObject({
      propertyName: v.pipe(
        v.string(),
        v.description('The property name of the alert'),
        v.metadata({ examples: ['NbDays'] }),
      ),
      propertyValidationExpression: v.optional(
        v.pipe(
          v.string(),
          v.description('The regular expression related to the alert property'),
          v.metadata({ examples: ['\\b0*([1-9]|[12][0-9]|30)\\b'] }),
        ),
      ),
    }),
    v.check((input) => ['propertyId', 'propertyValue'].every((key) => key in input)),
  ),
])

export type StoreAlertPropertyInfo = v.InferOutput<typeof StoreAlertPropertyInfoSchema>

export const StoreAlertSchema = v.object({
  alertId: AlertIdSchema,
  alertName: AlertNameSchema,
  enabled: AlertEnabledSchema,
  links: StoreAlertLinksSchema,
  properties: v.optional(
    v.pipe(
      v.array(StoreAlertPropertyInfoSchema),
      v.description('The current configuration properties of the alert'),
      v.metadata({
        examples: [
          [
            {
              propertyId: '2',
              propertyValidationExpression: '\\b0*([1-9]|[12][0-9]|30)\\b',
              propertyValue: '2',
            },
          ],
        ],
      }),
    ),
  ),
})

export type StoreAlert = v.InferOutput<typeof StoreAlertSchema>

export const StoreAlertsSchema = v.partial(
  v.object({
    alerts: v.pipe(
      v.array(StoreAlertSchema),
      v.metadata({
        examples: [
          [
            {
              alertId: '8',
              alertName: 'NoImportSinceXDays',
              isActive: 'true',
              properties: [
                {
                  propertyId: '2',
                  propertyValidationExpression: '\\b0*([1-9]|[12][0-9]|30)\\b',
                  propertyValue: '2',
                },
              ],
            },
          ],
        ],
      }),
    ),
  }),
)

export type StoreAlerts = v.InferOutput<typeof StoreAlertsSchema>

export const StoreIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
  ),
  v.description('The store identifier'),
)

export type StoreId = v.InferOutput<typeof StoreIdSchema>

export const StoreListLinksSchema = v.pipe(
  v.partial(v.object({ createStore: LinksCreateStoreLinkSchema, self: LinksGetStoresLinkSchema })),
  v.description('The action links you can do globally on stores'),
)

export type StoreListLinks = v.InferOutput<typeof StoreListLinksSchema>

export const StoreListSchema = v.object({
  links: StoreListLinksSchema,
  stores: v.array(StoreSchema),
})

export type StoreList = v.InferOutput<typeof StoreListSchema>

export const StoreShareLinksSchema = v.pipe(
  v.partial(v.object({ deleteShare: LinksDeleteStoreShareLinkSchema })),
  v.description('The different actions you can make on this store share'),
)

export type StoreShareLinks = v.InferOutput<typeof StoreShareLinksSchema>

export const StoreShareSchema = v.object({
  links: StoreShareLinksSchema,
  userId: BeezUPCommonUserIdSchema,
  userRole: StoreUserRoleSchema,
})

export type StoreShare = v.InferOutput<typeof StoreShareSchema>

export const StoreSharesLinksSchema = v.partial(
  v.object({ self: LinksGetStoreSharesLinkSchema, share: LinksShareStoreLinkSchema }),
)

export type StoreSharesLinks = v.InferOutput<typeof StoreSharesLinksSchema>

export const StoreSharesSchema = v.object({
  links: StoreSharesLinksSchema,
  shares: v.array(StoreShareSchema),
})

export type StoreShares = v.InferOutput<typeof StoreSharesSchema>

export const StoreTrackingStatusSchema = v.partial(
  v.object({
    clickSynchronizationUtcDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The utc date of the latest synchronized click'),
      v.metadata({ examples: ['2016-08-29T09:12:33.001Z'] }),
    ),
    marketplaceOrderSynchonizationUtcDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The utc date of the latest synchronized marketplace order'),
      v.metadata({ examples: ['2016-08-29T09:12:33.001Z'] }),
    ),
    orderSynchonizationUtcDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The utc date of the latest synchronized order'),
      v.metadata({ examples: ['2016-08-29T09:12:33.001Z'] }),
    ),
  }),
)

export type StoreTrackingStatus = v.InferOutput<typeof StoreTrackingStatusSchema>

export const SubscriptionIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
  ),
  v.description('The identifier of the subscription to the orders for a merchant'),
)

export type SubscriptionId = v.InferOutput<typeof SubscriptionIdSchema>

export const SubscriptionStatusSchema = v.pipe(
  v.picklist(['active', 'inactive']),
  v.description('The status of your subscription'),
  v.metadata({ examples: ['active'] }),
)

export type SubscriptionStatus = v.InferOutput<typeof SubscriptionStatusSchema>

export const SubscriptionSchema = v.pipe(
  v.object({
    consumerHealthStatus: v.optional(ConsumptionAvailabilityStatusSchema),
    consumerLastRequestSentUri: v.optional(HttpUrlSchema),
    consumerUnvailableSinceUtcDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('This date indicates since when the subscription consumer is unavailable'),
      ),
    ),
    id: SubscriptionIdSchema,
    lastErrorMessage: v.optional(ErrorResponseMessageSchema),
    lastOrderPushedModificationUtcDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'This modification date correspond to the last order pushed by your subscription consumer',
        ),
      ),
    ),
    lastRetryUtcDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The last date we retry to send orders'),
      ),
    ),
    lastSuccessfulOrderPushedUtcDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date of the last pushed order successfully received by your subscription consumer',
        ),
      ),
    ),
    maxRetryCount: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The maximum BeezUP will retry to push orders. When we the retry count will reach maximum retry count, the subscription will be deactivated.',
        ),
      ),
    ),
    merchantApplicationName: SubscriptionMerchantApplicationNameSchema,
    merchantApplicationVersion: SubscriptionMerchantApplicationVersionSchema,
    merchantEmailAlert: v.optional(EmailSchema),
    name: SubscriptionNameSchema,
    nextScheduledRetryUtcDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The next scheduled  date we retry to send orders'),
      ),
    ),
    recoverBeginPeriodOrderLastModificationUtcDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Recover existing orders using the begin period order last modification date. If not set then you will receive new/updated orders in real-time.',
        ),
      ),
    ),
    recoverEndPeriodOrderLastModificationUtcDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Recover existing orders using the begin and the end period order last modification date.\nOtherwise, you will receive new/updated orders in real-time.\n',
        ),
      ),
    ),
    retryCount: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The retry count. When we the retry count will reach maximum retry count, the subscription will be deactivated.',
        ),
      ),
    ),
    status: SubscriptionStatusSchema,
    targetUrl: HttpUrlSchema,
  }),
  v.description('The subscription definition'),
)

export type Subscription = v.InferOutput<typeof SubscriptionSchema>

export const SubscriptionLinksSchema = v.partial(
  v.object({
    activate: Link3Schema,
    deactivate: Link3Schema,
    delete: Link3Schema,
    reporting: Link3Schema,
    retry: Link3Schema,
  }),
)

export type SubscriptionLinks = v.InferOutput<typeof SubscriptionLinksSchema>

export const SubscriptionIndexSchema = v.intersect([
  SubscriptionSchema,
  v.partial(v.object({ links: SubscriptionLinksSchema })),
])

export type SubscriptionIndex = v.InferOutput<typeof SubscriptionIndexSchema>

export const SubscriptionPushReportingSchema = v.pipe(
  v.object({
    duration: v.pipe(v.string(), v.description('The duration of the push operation')),
    errorMessage: v.optional(ErrorResponseMessageSchema),
    eventId: MessageIdSchema,
    httpStatus: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The HTTP status received from the consumer'),
      ),
    ),
    lastOrderModificationUtcDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'This modification date correspond to the last order pushed by your subscription consumer',
      ),
    ),
    maxRetryCount: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The maximum BeezUP will retry to push orders. When we the retry count will reach maximum retry count, the subscription will be deactivated.',
        ),
      ),
    ),
    nextScheduledRetryUtcDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The next scheduled  date we retry to send orders'),
      ),
    ),
    orderCount: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The order count sent'),
    ),
    requestUri: v.optional(HttpUrlSchema),
    responseUri: v.optional(HttpUrlSchema),
    retryCount: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The retry count. When we the retry count will reach maximum retry count, the subscription will be deactivated.',
        ),
      ),
    ),
    subscriptionId: SubscriptionIdSchema,
    succeed: v.pipe(v.boolean(), v.description('Indicates if the push operation has succeed')),
  }),
  v.description('The subscription push reporting'),
)

export type SubscriptionPushReporting = v.InferOutput<typeof SubscriptionPushReportingSchema>

export const TerminateContractSchema = v.pipe(
  v.object({
    contractTerminationReason: v.optional(ContractTerminationReasonSchema),
    contractTerminationReasonType: ContractTerminationReasonTypeSchema,
  }),
  v.description('The contract termination info'),
)

export type TerminateContract = v.InferOutput<typeof TerminateContractSchema>

export const TrackedClickSchema = v.object({
  channel: BeezUPCommonChannelBasicInfoSchema,
  ipAddress: v.pipe(
    v.string(),
    v.description('The user IP address for the click'),
    v.metadata({ examples: ['127.0.0.1'] }),
  ),
  product: BeezUPCommonProductBasicInfoSchema,
  utcDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The utc date of the click'),
    v.metadata({ examples: ['2016-08-29T09:12:33.001Z'] }),
  ),
})

export type TrackedClick = v.InferOutput<typeof TrackedClickSchema>

export const TrackedClicksSchema = v.object({ clicks: v.array(TrackedClickSchema) })

export type TrackedClicks = v.InferOutput<typeof TrackedClicksSchema>

export const TrackedExternalOrderProductSchema = v.object({
  margin: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The product's margin for the external order. This property is voluntarily a string because the value could be an invalid one",
      ),
      v.metadata({ examples: ['9.66'] }),
    ),
  ),
  productActive: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "We tried to get the catalog product if it's still active based on the product SKU. This property can be null, if we cannot found the product. This is possible if the product is not referenced in the imported catalog.",
      ),
      v.metadata({ examples: ['true'] }),
    ),
  ),
  productId: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      v.description(
        'We tried to get the catalog product identifier based on the product SKU. This property can be null, if we cannot found the product. This is possible if the product is not referenced in the imported catalog.',
      ),
      v.metadata({ examples: ['6d469a54-8426-4855-abc2-9e062e2056b9'] }),
    ),
  ),
  productImageUrl: v.optional(
    v.pipe(
      v.pipe(v.string(), v.url()),
      v.description(
        'We tried to get the catalog product image Url based on the product SKU. This property can be null, if we cannot found the product. This is possible if the product is not referenced in the imported catalog.',
      ),
      v.metadata({
        examples: [
          'http://cdn3.sarenza.net/static/_img/productsV4/0000010744/MD_0000010744_29411_09.jpg?201308142051',
        ],
      }),
    ),
  ),
  productSku: v.pipe(
    v.string(),
    v.description('The product sku received for the external order'),
    v.metadata({ examples: ['something'] }),
  ),
  productTitle: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'We tried to get the catalog product title based on the product SKU. This property can be null, if we cannot found the product. This is possible if the product is not referenced in the imported catalog.',
      ),
      v.metadata({ examples: ['Something great'] }),
    ),
  ),
  quantity: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The quantity of this product for the external order. This property is voluntarily a string because the value could be an invalid one',
      ),
      v.metadata({ examples: ['1.00'] }),
    ),
  ),
  unitPrice: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The product's unit price for the external order. This property is voluntarily a string because the value could be an invalid one.",
      ),
      v.metadata({ examples: ['101.42'] }),
    ),
  ),
})

export type TrackedExternalOrderProduct = v.InferOutput<typeof TrackedExternalOrderProductSchema>

export const TrackedExternalOrderSchema = v.object({
  currencyCode: BeezUPCommonCurrencyCodeSchema,
  merchantOrderId: v.pipe(
    v.string(),
    v.description('The merchant order identifier'),
    v.metadata({ examples: ['My_Order_Merchant_Id'] }),
  ),
  paymentValidated: v.pipe(
    v.boolean(),
    v.description('Indicate if the payment of this external order has been validated or not'),
    v.metadata({ examples: ['false'] }),
  ),
  products: v.optional(
    v.pipe(
      v.array(TrackedExternalOrderProductSchema),
      v.description('Can be null. The product list included in the external order'),
      v.metadata({
        examples: [
          [
            {
              margin: '9',
              merchantOrderId: 'My_Merchant_Order_Id',
              productActive: 'true',
              productImageUrl:
                'http://cdn3.sarenza.net/static/_img/productsV4/0000010744/MD_0000010744_29411_09.jpg?201308142051',
              productSku: 'something',
              productTitle: 'Something great',
              quantity: '1',
              unitPrice: '101',
            },
          ],
        ],
      }),
    ),
  ),
  totalAmount: v.pipe(
    v.number(),
    v.description('The total amount of the external order'),
    v.metadata({ examples: ['101.42'] }),
  ),
  utcDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The utc date of the external order'),
    v.metadata({ examples: ['2016-08-29T09:12:33.001Z'] }),
  ),
  visitorId: v.optional(
    v.pipe(
      v.string(),
      v.description('Can be null. The visitor identifier of the external order'),
      v.metadata({ examples: ['A_VISITOR_ID'] }),
    ),
  ),
})

export type TrackedExternalOrder = v.InferOutput<typeof TrackedExternalOrderSchema>

export const TrackedExternalOrdersSchema = v.object({
  externalOrders: v.array(TrackedExternalOrderSchema),
})

export type TrackedExternalOrders = v.InferOutput<typeof TrackedExternalOrdersSchema>

export const TrackedOrderProductSchema = v.intersect([
  BeezUPCommonProductBasicInfoSchema,
  v.pipe(
    v.looseObject({
      margin: v.pipe(
        v.number(),
        v.description("The product's margin for the order"),
        v.metadata({ examples: ['9.66'] }),
      ),
      quantity: v.pipe(
        v.number(),
        v.description('The quantity of this product for the order'),
        v.metadata({ examples: ['1.0'] }),
      ),
      unitPrice: v.pipe(
        v.number(),
        v.description("The product's unit price for the order"),
        v.metadata({ examples: ['101.42'] }),
      ),
    }),
    v.check((input) =>
      ['productId', 'productSku', 'productTitle', 'productImageUrl', 'productExists'].every(
        (key) => key in input,
      ),
    ),
  ),
])

export type TrackedOrderProduct = v.InferOutput<typeof TrackedOrderProductSchema>

export const TrackedOrderSchema = v.object({
  channel: BeezUPCommonChannelBasicInfoSchema,
  currencyCode: BeezUPCommonCurrencyCodeSchema,
  merchantOrderId: v.pipe(
    v.string(),
    v.description('The merchant order identifier'),
    v.metadata({ examples: ['My_Merchant_Order_Id'] }),
  ),
  paymentValidated: v.pipe(
    v.boolean(),
    v.description('Indicate if the payment of this order has been validated or not'),
    v.metadata({ examples: ['false'] }),
  ),
  products: v.pipe(
    v.array(TrackedOrderProductSchema),
    v.description('The product list of this order'),
    v.metadata({
      examples: [
        [
          {
            margin: '9',
            productActive: 'true',
            productId: '00000000-0000-0000-0000-000000000000',
            productImageUrl:
              'http://i2.cdscdn.com/pdt2/3/9/0/1/550x550/hai6901018043390/rw/haier-b20fwrss-refrigerateur-americain.jpg',
            productSku: 'SKU123345',
            productTitle: 'My super product title',
            quantity: '1',
            unitPrice: '101',
          },
        ],
      ],
    }),
  ),
  totalAmount: v.pipe(
    v.number(),
    v.description('The total amount of the order'),
    v.metadata({ examples: ['101.42'] }),
  ),
  utcDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The utc date of the order'),
    v.metadata({ examples: ['2016-08-29T09:12:33.001Z'] }),
  ),
})

export type TrackedOrder = v.InferOutput<typeof TrackedOrderSchema>

export const TrackedOrdersSchema = v.object({ orders: v.array(TrackedOrderSchema) })

export type TrackedOrders = v.InferOutput<typeof TrackedOrdersSchema>

export const TrackingStatusSchema = v.object({
  clickSynchronizationUtcDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The utc date of the latest synchronized click'),
    v.metadata({ examples: ['2016-08-29T09:12:33.001Z'] }),
  ),
  marketplaceOrderSynchonizationUtcDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The utc date of the latest synchronized marketplace order'),
    v.metadata({ examples: ['2016-08-29T09:12:33.001Z'] }),
  ),
  orderSynchonizationUtcDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The utc date of the latest synchronized order'),
    v.metadata({ examples: ['2016-08-29T09:12:33.001Z'] }),
  ),
})

export type TrackingStatus = v.InferOutput<typeof TrackingStatusSchema>

export const UnmapCategoryRequestSchema = v.pipe(
  v.object({ catalogCategoryPath: BeezUPCommonCatalogCategoryPathSchema }),
  v.description('The request message to unmap a catalog category path to a channel category path'),
)

export type UnmapCategoryRequest = v.InferOutput<typeof UnmapCategoryRequestSchema>

export const UpdateRuleRequestSchema = v.pipe(
  v.object({
    endUtcDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Not required. The end validity utc date of the rule'),
        v.metadata({ examples: ['2016-08-29T09:12:33.001Z'] }),
      ),
    ),
    ruleName: v.pipe(
      v.string(),
      v.description('The name of the rule'),
      v.metadata({ examples: ['My Rule Renamed'] }),
    ),
    startUtcDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Not required. The start validity utc date of the rule.'),
        v.metadata({ examples: ['2016-08-29T09:12:33.001Z'] }),
      ),
    ),
  }),
  v.description('This update will replace the following values.'),
)

export type UpdateRuleRequest = v.InferOutput<typeof UpdateRuleRequestSchema>

export const UpdateStoreRequestSchema = v.object({
  name: StoreNameSchema,
  sectors: StoreSectorsSchema,
  url: StoreUrlSchema,
})

export type UpdateStoreRequest = v.InferOutput<typeof UpdateStoreRequestSchema>

export const UpgradeOfferRequiredSchema = v.pipe(
  v.object({
    offerId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The offer identifier required'),
      v.metadata({ examples: ['9'] }),
    ),
  }),
  v.description('The message contains the offer identifier required to execute this operation'),
)

export type UpgradeOfferRequired = v.InferOutput<typeof UpgradeOfferRequiredSchema>

export const UserFriendInfoSchema = v.object({
  company: v.pipe(
    v.string(),
    v.description("Your friend's user company name"),
    v.metadata({ examples: ['World company'] }),
  ),
  countryIsoCodeAlpha3: FriendCountryIsoCodeAlpha3Schema,
  email: FriendEmailSchema,
  firstName: v.pipe(
    v.string(),
    v.description("Your friend's user first name"),
    v.metadata({ examples: ['Bogart'] }),
  ),
  lastName: v.pipe(
    v.string(),
    v.description("Your friend's user last name"),
    v.metadata({ examples: ['Humphrey'] }),
  ),
  profilePictureUrl: v.optional(FriendProfilePictureUrlSchema),
  userId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
    v.description("Your friend's user id"),
    v.metadata({ examples: ['00c4a9d2-fc8e-4b3d-8e52-c4f276245bc1'] }),
  ),
  whatIDo: v.optional(
    v.pipe(
      v.string(),
      v.description("Your friend's user occupation in his company"),
      v.metadata({ examples: ["I'm an actor..."] }),
    ),
  ),
})

export type UserFriendInfo = v.InferOutput<typeof UserFriendInfoSchema>

export const UserIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
  ),
  v.description('The user identifier'),
  v.metadata({ examples: ['8a7fbdec-9e71-472e-9974-27d5c1d57cf8'] }),
)

export type UserId = v.InferOutput<typeof UserIdSchema>

export const UserListOfValuesResponseLinksSchema = v.partial(
  v.object({ self: LinksGetUserListOfValuesLinkSchema }),
)

export type UserListOfValuesResponseLinks = v.InferOutput<
  typeof UserListOfValuesResponseLinksSchema
>

export const UserListOfValuesResponseSchema = v.partial(
  v.object({
    items: v.array(BeezUPCommonListOfValueItemSchema),
    links: UserListOfValuesResponseLinksSchema,
  }),
)

export type UserListOfValuesResponse = v.InferOutput<typeof UserListOfValuesResponseSchema>

export const UserLovLinksSchema = v.pipe(
  v.record(v.string(), LinksGetUserListOfValuesLinkSchema),
  v.description('List of lov link. The key is the list name.'),
)

export type UserLovLinks = v.InferOutput<typeof UserLovLinksSchema>

export const UserLovIndexLinksSchema = v.partial(
  v.object({ lists: UserLovLinksSchema, self: LinksGetUserLovIndexLinkSchema }),
)

export type UserLovIndexLinks = v.InferOutput<typeof UserLovIndexLinksSchema>

export const UserLovIndexSchema = v.partial(v.object({ links: UserLovIndexLinksSchema }))

export type UserLovIndex = v.InferOutput<typeof UserLovIndexSchema>

export const ZendeskTokenSchema = v.pipe(
  v.partial(
    v.object({
      token: v.pipe(
        v.string(),
        v.description('A JWT token build from your name and email to use on Zendesk'),
        v.metadata({
          examples: [
            'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
          ],
        }),
      ),
    }),
  ),
  v.description('JWT token to access Zendesk restricted help center'),
)

export type ZendeskToken = v.InferOutput<typeof ZendeskTokenSchema>

export const AcceptEncodingRequiredParameterParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.string()),
)
export const AcceptLanguageParameterParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.string()),
)
export const AccountIdParamsSchema = v.string()
export const AccountIdParameterParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
  v.minValue(-2147483648),
  v.maxValue(2147483647),
)
export const BeezUPOrderIdParameterParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const BeezUPOrderUUIDParamsSchema = v.string()
export const CatalogColumnIdParamsSchema = v.pipe(
  v.string(),
  v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
)
export const ChangeOrderTypeParameterParamsSchema = v.string()
export const ChannelCatalogIdParameterParamsSchema = v.pipe(
  v.string(),
  v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
)
export const ChannelIdParameterParamsSchema = v.pipe(
  v.string(),
  v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
)
export const CustomColumnIdParamsSchema = v.pipe(
  v.string(),
  v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
)
export const ExecutionIdParamsSchema = v.pipe(
  v.string(),
  v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
)
export const ExportFormatInQueryGeneralParameterParamsSchema = v.picklist(['xlsx', 'csv'])
export const GroupIdParameterParamsSchema = v.pipe(
  v.string(),
  v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
)
export const IfMatchParameterParamsSchema = v.string()
export const IfNoneMatchParameterParamsSchema = v.string()
export const MarketplaceTechnicalCodeParamsSchema = v.string()
export const MarketplaceTechnicalCodeParameterParamsSchema = v.string()
export const OptimisationActionNameGeneralParametersParamsSchema = v.picklist([
  'reenable',
  'disable',
])
export const PageNumberQueryStrngParameterParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
  v.minValue(-2147483648),
  v.maxValue(2147483647),
  v.minValue(1),
)
export const PageSizeQueryStrngParameterParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer', minimum: 25, maximum: 100 }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
  v.minValue(-2147483648),
  v.maxValue(2147483647),
  v.minValue(25),
  v.maxValue(100),
)
export const ProductIdParameterParamsSchema = v.pipe(
  v.string(),
  v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
)
export const ProductSampleIndexParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer', minimum: 0, maximum: 99 }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
  v.minValue(-2147483648),
  v.maxValue(2147483647),
  v.minValue(0),
  v.maxValue(99),
)
export const ReportFilterIdOnlyGeneralParametersParamsSchema = v.pipe(
  v.string(),
  v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
)
export const RuleIdOnlyGeneralParametersParamsSchema = v.pipe(
  v.string(),
  v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
)
export const StoreIdOnlyGeneralParametersParamsSchema = v.pipe(
  v.string(),
  v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
)
export const StoreIdsParameterParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.string()),
)
export const SubscriptionIdPathParameterParamsSchema = v.string()
export const TestModeInQueryParameterParamsSchema = v.optional(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
  'false',
)
export const UserNameInQueryParameterParamsSchema = v.string()

export const ApiKeySecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}

export const OptimiseByCategoryRequestRequestBody = {
  content: {
    'application/json': {
      schema: v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
              ),
            ),
          ),
          v.length(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.metadata({ examples: [['a2d38563-50f0-43f1-be2b-b16e7ec4f007']] }),
      ),
    },
  },
  description: 'The channel identifier list concerned by this optimisation',
}
export const ChangeOrderListRequestRequestBody = {
  content: { 'application/json': { schema: ChangeOrderListRequestSchema } },
  required: true,
}
export const ChangeOrderRequestRequestBody = {
  content: { 'application/json': { schema: ChangeOrderRequestSchema } },
}
export const ChangeUserColumnNameRequestRequestBody = {
  content: { 'application/json': { schema: ChangeUserColumnNameRequestSchema } },
  required: true,
}
export const ClearMerchantOrderInfoListRequestRequestBody = {
  content: { 'application/json': { schema: ClearMerchantOrderInfoListRequestSchema } },
  required: true,
}
export const GetChannelCatalogProductInfoListRequestRequestBody = {
  content: { 'application/json': { schema: GetChannelCatalogProductInfoListRequestSchema } },
  description: 'The channel catalog product list filter',
  required: true,
}
export const MapBeezUPColumnRequestRequestBody = {
  content: { 'application/json': { schema: MapBeezUPColumnRequestSchema } },
  required: true,
}
export const OrderInvoiceDesignSettingsRequestBody = {
  content: { 'application/json': { schema: OrderInvoiceDesignSettingsSchema } },
  required: true,
}
export const OrderListRequestRequestBody = {
  content: { 'application/json': { schema: OrderListRequestSchema } },
  required: true,
}
export const ReportByDayRequestRequestBody = {
  content: { 'application/json': { schema: ReportByDayRequestSchema } },
  required: true,
}
export const SetMerchantOrderInfoListRequestRequestBody = {
  content: { 'application/json': { schema: SetMerchantOrderInfoListRequestSchema } },
  required: true,
}
export const SetMerchantOrderInfoRequestRequestBody = {
  content: { 'application/json': { schema: SetMerchantOrderInfoRequestSchema } },
  required: true,
}

export const _304NotModifiedResponse = {
  description:
    'The ETag sent in the http header If-None-Match did not change. So you are up to date !',
  headers: {
    ETag: {
      description:
        'ETag value to identify the current version of the resource\\\nFor more details go to this link: http://tools.ietf.org/html/rfc7232#section-2.3\n',
      schema: v.string(),
    },
    'Last-Modified': {
      description:
        'Last modification UTC date of the resource\\\nFor more details go to this link: https://tools.ietf.org/html/rfc7232#section-2.2\n',
      schema: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    },
  },
}
export const _412PreConditionFailedResponse = {
  description:
    'The ETag sent in the http header If-Match did not match with the current version. Please refresh the information related to this resource.',
  headers: {
    ETag: {
      description:
        'The ETag value to identify the resource.\\\nFor more details go to this link: http://tools.ietf.org/html/rfc7232#section-2.3\n',
      schema: v.string(),
    },
  },
}
export const BadRequestResponseResponse = {
  content: { 'application/json': { schema: BeezUPCommonErrorResponseMessageSchema } },
  description: 'Invalid request',
}
export const GeneralErrorResponse = {
  content: { 'application/json': { schema: BeezUPCommonErrorResponseMessageSchema } },
  description: 'Occurs when something goes wrong',
}
export const StoreNotFoundResponseResponse = {
  content: { 'application/json': { schema: BeezUPCommonErrorResponseMessageSchema } },
  description: 'Store or resource not found',
}
export const GenerateBatchOrderInvoiceErrorResponseResponse = {
  content: {
    'application/json': { schema: v.array(GenerateBatchOrderInvoiceErrorResponseItemSchema) },
  },
  description: 'GenerateBatchOrderInvoiceErrorResponse',
}
export const ImportAlreadyInProgressResponse = {
  content: { 'application/json': { schema: ImportAlreadyInProgressResponseSchema } },
  description: 'A catalog importation is already in progress!',
}
export const ImportStartedResponse = {
  content: { 'application/json': { schema: LinksImportationGetImportationMonitoringLinkSchema } },
  description: 'Catalog importation started',
  headers: {
    Location: {
      description: 'The location of the new resource to poll',
      schema: v.string(),
      'x-example':
        '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c',
    },
    'Retry-After': {
      description: 'The duration in second to wait before polling this resource',
      schema: v.optional(v.pipe(v.number(), v.integer(), v.minValue(5)), 5),
      'x-example': '5',
    },
  },
}
export const OrderGenerateForbiddenResponseResponse = {
  content: { 'application/json': { schema: ErrorResponseMessageSchema } },
  description:
    'OwnerId not authorized\nThe required order invoice settings have not been set\nBeezUPOrderStatus forbidden\n',
  'x-exceptions': [
    'MultipleOwnerIdsException',
    'UserNotOwnerException',
    'OrderInvoiceDesignSettingsNotFoundException',
    'OrderInvoiceGeneralSettingsNotFoundException',
    'OrderInvoiceGenerationBeezUPOrderStatusForbiddenException',
  ],
}
export const OrderGenerateTooManyRequestsResponseResponse = {
  content: { 'application/json': { schema: ErrorResponseMessageSchema } },
  description: 'Too many Requests. Please retry in a few seconds\n',
  'x-exceptions': ['OrderInvoiceTooManyRequestsException'],
}
export const OrderInvoiceConflictResponseResponse = {
  content: { 'application/json': { schema: ErrorResponseMessageSchema } },
  description: 'The InvoiceNumber is already used\nThere is already an invoice for this order\n',
  'x-exceptions': ['OrderInvoiceNumberAlreadyUsedException', 'OrderAlreadyHasInvoiceException'],
}
export const OrderInvoiceDesignSettingsNotFoundResponseResponse = {
  content: { 'application/json': { schema: ErrorResponseMessageSchema } },
  description: 'The order invoice design is not found\n',
  'x-exceptions': ['OrderInvoiceDesignSettingsNotFoundException'],
}
export const OrderInvoiceGeneralSettingsNotFoundResponseResponse = {
  content: { 'application/json': { schema: ErrorResponseMessageSchema } },
  description: 'The order invoice general settings are not found\n',
  'x-exceptions': ['OrderInvoiceGeneralSettingsNotFoundException'],
}
export const OrderInvoiceNotFoundResponse = {
  content: { 'application/json': { schema: ErrorResponseMessageSchema } },
  description: 'The order invoice does not exist\n',
  'x-exceptions': ['OrderInvoiceNotFoundException'],
}
export const OrderNotFoundResponseResponse = {
  content: { 'application/json': { schema: ErrorResponseMessageSchema } },
  description: 'The order cannot be retrieved\n',
  'x-exceptions': ['OrderNotFoundException'],
}
export const OrderSubscriptionTargetNotAvailableResponseResponse = {
  content: { 'application/json': { schema: ErrorResponseMessageSchema } },
  description: 'The target url is not available',
  'x-exceptions': ['OrderSubscriptionTargetNotAvailableException'],
}
export const OwnerIdNotAuthorizedResponseResponse = {
  content: { 'application/json': { schema: ErrorResponseMessageSchema } },
  description: 'The ownerId is not found or not authorized',
  'x-exceptions': ['UserNotOwnerException'],
}
export const ProcessingResponseResponse = {
  description:
    'The marketplace configuration related to this channel catalog is currently in progress. Please retry later.',
  headers: {
    'Retry-After': {
      description: 'Indicate the duration to before the next retry in second.',
      schema: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      'x-example': '120',
    },
  },
}
export const RetryRejectedResponseResponse = {
  content: { 'application/json': { schema: ErrorResponseMessageSchema } },
  description:
    'The subscription is deactivated or your subscription consumption availability status is available.',
  'x-exceptions': ['OrderSubscriptionRetryRejectedException'],
}
export const SaveOrderInvoiceDesignSettingsBadRequestResponseResponse = {
  content: { 'application/json': { schema: ErrorResponseMessageSchema } },
  description: 'The design did not pass the validation\n',
  'x-exceptions': ['OrderInvoiceDesignSettingsValidationFailedException'],
}
export const SaveOrderInvoiceGeneralSettingsBadRequestResponseResponse = {
  content: { 'application/json': { schema: ErrorResponseMessageSchema } },
  description: 'The settingsgeneral did not pass the validation\n',
  'x-exceptions': ['OrderInvoiceGeneralSettingsValidationFailedException'],
}
export const SubscriptionAlreadyExistsResponseResponse = {
  content: { 'application/json': { schema: ErrorResponseMessageSchema } },
  description: 'The subscription id is already used.',
  'x-exceptions': ['OrderSubscriptionAlreadyExistsException'],
}
export const SubscriptionNotFoundResponseResponse = {
  content: { 'application/json': { schema: ErrorResponseMessageSchema } },
  description: 'The subscription is not found',
  'x-exceptions': ['OrderSubscriptionNotFoundException'],
}

export const postOrdersV3BatchesChangeOrdersHandler = defineHandler({
  query: v.object({
    userName: v.string(),
    testMode: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: ChangeOrderListRequestSchema,
  response: BatchOrderOperationResponseSchema,
})

export const postOrdersV3BatchesChangeOrdersChangeOrderTypeHandler = defineHandler({
  param: v.object({ changeOrderType: v.string() }),
  query: v.object({
    userName: v.string(),
    testMode: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: ChangeOrderListRequestV2Schema,
  response: BatchOrderOperationResponseSchema,
})

export const postOrdersV3BatchesClearMerchantOrderInfosHandler = defineHandler({
  query: v.object({
    testMode: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: ClearMerchantOrderInfoListRequestSchema,
  response: BatchOrderOperationResponseSchema,
})

export const postOrdersV3BatchesSetMerchantOrderInfosHandler = defineHandler({
  query: v.object({
    testMode: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: SetMerchantOrderInfoListRequestSchema,
  response: BatchOrderOperationResponseSchema,
})

export const postOrdersV3HarvestHandler = defineHandler({
  query: v.partial(v.object({ storeId: v.string() })),
})

export const postOrdersV3ListFullHandler = defineHandler({
  header: v.object({ 'accept-encoding': v.string() }),
  json: OrderListRequestSchema,
  response: OrderListFullWithLinksSchema,
})

export const postOrdersV3ListLightHandler = defineHandler({
  json: OrderListRequestSchema,
  response: OrderListLightWithLinksSchema,
})

export const getOrdersV3LovOrderManagementReadyMarketplaceBusinessCodeHandler = defineHandler({
  query: v.partial(
    v.object({
      storeIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'accept-language': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: OMReadyMarketplaceBusinessCodeResponseSchema,
})

export const getOrdersV3StatusHandler = defineHandler({
  query: v.partial(
    v.object({
      storeIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: AccountSynchronizationListSchema,
})

export const postOrdersV3MarketplaceTechnicalCodeAccountIdHarvestHandler = defineHandler({
  param: v.object({
    marketplaceTechnicalCode: v.string(),
    accountId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(v.object({ marketplaceOrderId: v.string(), beezUPOrderId: v.string() })),
})

export const getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHandler = defineHandler({
  param: v.object({
    marketplaceTechnicalCode: v.string(),
    accountId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    beezUPOrderId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: OrderWithLinksSchema,
})

export const headOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHandler = defineHandler({
  param: v.object({
    marketplaceTechnicalCode: v.string(),
    accountId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    beezUPOrderId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
})

export const postOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdClearMerchantOrderInfoHandler =
  defineHandler({
    param: v.object({
      marketplaceTechnicalCode: v.string(),
      accountId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      beezUPOrderId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    query: v.object({
      testMode: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  })

export const postOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHarvestHandler =
  defineHandler({
    param: v.object({
      marketplaceTechnicalCode: v.string(),
      accountId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      beezUPOrderId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  })

export const getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryHandler =
  defineHandler({
    param: v.object({
      marketplaceTechnicalCode: v.string(),
      accountId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      beezUPOrderId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    response: OrderHistorySchema,
  })

export const getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryOrderChangeExecutionUUIDHandler =
  defineHandler({
    param: v.object({
      marketplaceTechnicalCode: v.string(),
      accountId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      beezUPOrderId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      orderChangeExecutionUUID: v.string(),
    }),
    response: ChangeOrderReportingSchema,
  })

export const postOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdSetMerchantOrderInfoHandler =
  defineHandler({
    param: v.object({
      marketplaceTechnicalCode: v.string(),
      accountId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      beezUPOrderId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    query: v.object({
      testMode: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: SetMerchantOrderInfoRequestSchema,
  })

export const postOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdChangeOrderTypeHandler =
  defineHandler({
    param: v.object({
      marketplaceTechnicalCode: v.string(),
      accountId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      beezUPOrderId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      changeOrderType: v.string(),
    }),
    query: v.object({
      userName: v.string(),
      testMode: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: ChangeOrderRequestSchema,
  })

export const getV2PublicChannelsIndexHandler = defineHandler({
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: PublicChannelIndexSchema,
})

export const getV2PublicChannelsCountryIsoCodeHandler = defineHandler({
  param: v.object({ countryIsoCode: v.string() }),
  header: v.object({
    'accept-encoding': v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    'if-none-match': v.optional(v.string()),
  }),
  response: PublicChannelInfoListSchema,
})

export const getV2PublicLovIndexHandler = defineHandler({
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: PublicLovIndexSchema,
})

export const getV2PublicLovListNameHandler = defineHandler({
  param: v.object({ listName: v.string() }),
  header: v.partial(
    v.object({
      'accept-language': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'if-none-match': v.string(),
    }),
  ),
  response: PublicListOfValuesResponseSchema,
})

export const postV2PublicSecurityLoginHandler = defineHandler({
  json: LoginRequestSchema,
  response: ApiCredentialsSchema,
})

export const postV2PublicSecurityLostpasswordHandler = defineHandler({
  json: BeezUPCommonEmailSchema,
})

export const postV2PublicSecurityRegisterHandler = defineHandler({ json: RegisterRequestSchema })

export const getV2UserAnalyticsIndexHandler = defineHandler({ response: AnalyticsIndexSchema })

export const postV2UserAnalyticsReportsBydayHandler = defineHandler({
  json: ReportByDayRequestSchema,
  response: ReportByDayPerStoreResponseSchema,
})

export const getV2UserAnalyticsTrackingStatusHandler = defineHandler({
  response: TrackingStatusSchema,
})

export const getV2UserAnalyticsStoreIdHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  response: AnalyticsStoreIndexSchema,
})

export const postV2UserAnalyticsStoreIdOptimisationsAllActionNameHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
    actionName: v.picklist(['reenable', 'disable']),
  }),
  json: OptimiseAllRequestSchema,
})

export const postV2UserAnalyticsStoreIdOptimisationsBycategoryCatalogCategoryIdActionNameHandler =
  defineHandler({
    param: v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      catalogCategoryId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      actionName: v.picklist(['reenable', 'disable']),
    }),
    json: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        ),
        v.length(1),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.metadata({ examples: [['a2d38563-50f0-43f1-be2b-b16e7ec4f007']] }),
    ),
  })

export const postV2UserAnalyticsStoreIdOptimisationsBychannelChannelIdActionNameHandler =
  defineHandler({
    param: v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      channelId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      actionName: v.picklist(['reenable', 'disable']),
    }),
  })

export const postV2UserAnalyticsStoreIdOptimisationsByproductProductIdActionNameHandler =
  defineHandler({
    param: v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      productId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      actionName: v.picklist(['reenable', 'disable']),
    }),
    json: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        ),
        v.length(1),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.metadata({ examples: [['a2d38563-50f0-43f1-be2b-b16e7ec4f007']] }),
    ),
  })

export const postV2UserAnalyticsStoreIdOptimisationsCopyHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  json: CopyOptimisationRequestSchema,
  response: CopyOptimisationResponseSchema,
})

export const postV2UserAnalyticsStoreIdOptimisationsActionNameHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
    actionName: v.picklist(['reenable', 'disable']),
  }),
  json: OptimiseRequestSchema,
})

export const postV2UserAnalyticsStoreIdReportsBycategoryHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  json: ReportByCategoryRequestSchema,
  response: ReportByCategoryResponseSchema,
})

export const postV2UserAnalyticsStoreIdReportsBychannelHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  json: ReportByChannelRequestSchema,
  response: ReportByChannelResponseSchema,
})

export const postV2UserAnalyticsStoreIdReportsBydayHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  json: ReportByDayRequestSchema,
  response: ReportByDayResponseSchema,
})

export const postV2UserAnalyticsStoreIdReportsByproductHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  json: ReportByProductRequestSchema,
  response: ReportByProductResponseSchema,
})

export const getV2UserAnalyticsStoreIdReportsFiltersHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  response: ReportFilterListSchema,
})

export const getV2UserAnalyticsStoreIdReportsFiltersReportFilterIdHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
    reportFilterId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  response: ReportFilterSchema,
})

export const putV2UserAnalyticsStoreIdReportsFiltersReportFilterIdHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
    reportFilterId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  json: SaveReportFilterRequestSchema,
})

export const deleteV2UserAnalyticsStoreIdReportsFiltersReportFilterIdHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
    reportFilterId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
})

export const getV2UserAnalyticsStoreIdRulesHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  response: RuleListSchema,
})

export const postV2UserAnalyticsStoreIdRulesHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  json: CreateRuleRequestSchema,
})

export const getV2UserAnalyticsStoreIdRulesExecutionsHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  query: v.object({
    pageNumber: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 10, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(10),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
  }),
  response: RuleExecutionReportingsSchema,
})

export const postV2UserAnalyticsStoreIdRulesRunHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
})

export const getV2UserAnalyticsStoreIdRulesRuleIdHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
    ruleId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  response: RuleSchema,
})

export const deleteV2UserAnalyticsStoreIdRulesRuleIdHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
    ruleId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
})

export const patchV2UserAnalyticsStoreIdRulesRuleIdHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
    ruleId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  json: UpdateRuleRequestSchema,
})

export const postV2UserAnalyticsStoreIdRulesRuleIdDisableHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
    ruleId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
})

export const postV2UserAnalyticsStoreIdRulesRuleIdEnableHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
    ruleId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
})

export const postV2UserAnalyticsStoreIdRulesRuleIdMovedownHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
    ruleId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
})

export const postV2UserAnalyticsStoreIdRulesRuleIdMoveupHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
    ruleId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
})

export const postV2UserAnalyticsStoreIdRulesRuleIdRunHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
    ruleId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
})

export const getV2UserAnalyticsStoreIdTrackingClicksHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  query: v.object({
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 5, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(5),
          v.maxValue(100),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
  response: TrackedClicksSchema,
})

export const getV2UserAnalyticsStoreIdTrackingExternalordersHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  query: v.object({
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 5, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(5),
          v.maxValue(100),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
  response: TrackedExternalOrdersSchema,
})

export const getV2UserAnalyticsStoreIdTrackingOrdersHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  query: v.object({
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 5, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(5),
          v.maxValue(100),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
  response: TrackedOrdersSchema,
})

export const getV2UserAnalyticsStoreIdTrackingStatusHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  response: StoreTrackingStatusSchema,
})

export const getV2UserCatalogsIndexHandler = defineHandler({ response: CatalogIndexSchema })

export const getV2UserCatalogsBeezupColumnsHandler = defineHandler({
  response: v.array(BeezUPColumnConfigurationSchema),
})

export const getV2UserCatalogsImportationsHandler = defineHandler({
  response: ImportationsPerStoreResponseSchema,
})

export const getV2UserCatalogsStoreIdHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  response: CatalogStoreIndexSchema,
})

export const getV2UserCatalogsStoreIdAutoImportHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  response: AutoImportConfigurationSchema,
})

export const deleteV2UserCatalogsStoreIdAutoImportHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
})

export const postV2UserCatalogsStoreIdAutoImportActivateHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
})

export const postV2UserCatalogsStoreIdAutoImportPauseHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
})

export const postV2UserCatalogsStoreIdAutoImportResumeHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
})

export const postV2UserCatalogsStoreIdAutoImportSchedulingIntervalHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  json: ConfigureAutoImportIntervalRequestSchema,
})

export const postV2UserCatalogsStoreIdAutoImportSchedulingSchedulesHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  json: ScheduleAutoImportRequestSchema,
})

export const postV2UserCatalogsStoreIdAutoImportStartHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  response: LinksImportationGetImportationMonitoringLinkSchema,
})

export const getV2UserCatalogsStoreIdCatalogColumnsHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  response: CatalogColumnListSchema,
})

export const postV2UserCatalogsStoreIdCatalogColumnsColumnIdRenameHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
    columnId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  json: ChangeUserColumnNameRequestSchema,
})

export const getV2UserCatalogsStoreIdCategoriesHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  header: v.object({
    'accept-encoding': v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  response: CategoryListSchema,
})

export const getV2UserCatalogsStoreIdCustomColumnsHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  response: CustomColumnListSchema,
})

export const postV2UserCatalogsStoreIdCustomColumnsComputeExpressionHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  json: ComputeExpressionRequestSchema,
  response: v.string(),
})

export const putV2UserCatalogsStoreIdCustomColumnsColumnIdHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
    columnId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  json: CreateCustomColumnRequestSchema,
})

export const deleteV2UserCatalogsStoreIdCustomColumnsColumnIdHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
    columnId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
})

export const getV2UserCatalogsStoreIdCustomColumnsColumnIdExpressionHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
    columnId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  response: v.pipe(
    v.string(),
    v.metadata({ examples: ['zlkzjkzjlzlknzklnzlknaklnaklanlknaklan'] }),
  ),
})

export const putV2UserCatalogsStoreIdCustomColumnsColumnIdExpressionHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
    columnId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  json: ChangeCustomColumnExpressionRequestSchema,
})

export const postV2UserCatalogsStoreIdCustomColumnsColumnIdRenameHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
    columnId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  json: ChangeUserColumnNameRequestSchema,
})

export const getV2UserCatalogsStoreIdImportationsHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  response: ImportationsResponseSchema,
})

export const postV2UserCatalogsStoreIdImportationsStartHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  json: StartManualImportRequestSchema,
  response: LinksImportationGetImportationMonitoringLinkSchema,
})

export const getV2UserCatalogsStoreIdImportationsExecutionIdHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
    executionId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  response: ImportationMonitoringSchema,
})

export const postV2UserCatalogsStoreIdImportationsExecutionIdCancelHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
    executionId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
})

export const getV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
    executionId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  response: DetectedCatalogColumnListSchema,
})

export const postV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdHandler =
  defineHandler({
    param: v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      executionId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      columnId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
    json: ConfigureCatalogColumnCatalogRequestSchema,
  })

export const postV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdIgnoreHandler =
  defineHandler({
    param: v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      executionId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      columnId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  })

export const postV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdMapHandler =
  defineHandler({
    param: v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      executionId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      columnId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
    json: MapBeezUPColumnRequestSchema,
  })

export const postV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdReattendHandler =
  defineHandler({
    param: v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      executionId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      columnId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  })

export const postV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdUnmapHandler =
  defineHandler({
    param: v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      executionId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      columnId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  })

export const postV2UserCatalogsStoreIdImportationsExecutionIdCommitHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
    executionId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
})

export const postV2UserCatalogsStoreIdImportationsExecutionIdCommitColumnsHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
    executionId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
})

export const postV2UserCatalogsStoreIdImportationsExecutionIdConfigureRemainingCatalogColumnsHandler =
  defineHandler({
    param: v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      executionId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  })

export const getV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
    executionId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  response: ImportationCustomColumnListSchema,
})

export const putV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdHandler =
  defineHandler({
    param: v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      executionId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      columnId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
    json: ChangeCustomColumnRequestSchema,
  })

export const deleteV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdHandler =
  defineHandler({
    param: v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      executionId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      columnId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  })

export const getV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdExpressionHandler =
  defineHandler({
    param: v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      executionId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      columnId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
    response: v.pipe(
      v.string(),
      v.metadata({ examples: ['zlkzjkzjlzlknzklnzlknaklnaklanlknaklan'] }),
    ),
  })

export const postV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdMapHandler =
  defineHandler({
    param: v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      executionId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      columnId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
    json: MapBeezUPColumnRequestSchema,
  })

export const postV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdUnmapHandler =
  defineHandler({
    param: v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      executionId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      columnId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  })

export const getV2UserCatalogsStoreIdImportationsExecutionIdProductSamplesProductSampleIndexHandler =
  defineHandler({
    param: v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      executionId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      productSampleIndex: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 99 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(99),
      ),
    }),
    response: ProductSampleSchema,
  })

export const getV2UserCatalogsStoreIdImportationsExecutionIdProductSamplesProductSampleIndexCustomColumnsColumnIdHandler =
  defineHandler({
    param: v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      executionId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      productSampleIndex: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 99 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(99),
      ),
      columnId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
    response: v.pipe(v.string(), v.metadata({ examples: ['A value computed from a expression'] })),
  })

export const postV2UserCatalogsStoreIdImportationsExecutionIdProductsListHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
    executionId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  json: GetImportationProductsReportRequestSchema,
  response: GetImportationProductsReportResponseSchema,
})

export const getV2UserCatalogsStoreIdImportationsExecutionIdReportHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
    executionId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  response: GetImportationReportResponseSchema,
})

export const getV2UserCatalogsStoreIdImportationsExecutionIdTechnicalProgressionHandler =
  defineHandler({
    param: v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      executionId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
    response: ImportationTechnicalProgressionSchema,
  })

export const getV2UserCatalogsStoreIdInputConfigurationHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  response: LastManualImportInputConfigurationSchema,
})

export const getV2UserCatalogsStoreIdProductsHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  query: v.object({ sku: v.string() }),
  response: ProductSchema,
})

export const postV2UserCatalogsStoreIdProductsListHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  json: GetProductsRequestSchema,
  response: ProductListSchema,
})

export const getV2UserCatalogsStoreIdProductsRandomHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  response: RandomProductListSchema,
})

export const getV2UserCatalogsStoreIdProductsProductIdHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
    productId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  response: ProductSchema,
})

export const getV2UserChannelCatalogsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  ),
  response: ChannelCatalogListSchema,
})

export const postV2UserChannelCatalogsIndexHandler = defineHandler({
  json: AddChannelCatalogRequestSchema,
  response: LinksGetChannelCatalogLinkSchema,
})

export const getV2UserChannelCatalogsFilterOperatorsHandler = defineHandler({
  response: v.array(FilterOperatorSchema),
})

export const postV2UserChannelCatalogsProductsHandler = defineHandler({
  json: ChannelCatalogProductByChannelCatalogRequestSchema,
  response: ChannelCatalogProductByChannelCatalogResponseSchema,
})

export const getV2UserChannelCatalogsChannelCatalogIdHandler = defineHandler({
  param: v.object({
    channelCatalogId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  response: ChannelCatalogSchema,
})

export const deleteV2UserChannelCatalogsChannelCatalogIdHandler = defineHandler({
  param: v.object({
    channelCatalogId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
})

export const getV2UserChannelCatalogsChannelCatalogIdCategoriesHandler = defineHandler({
  param: v.object({
    channelCatalogId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  response: ChannelCatalogCategoryConfigurationListSchema,
})

export const postV2UserChannelCatalogsChannelCatalogIdCategoriesConfigureHandler = defineHandler({
  param: v.object({
    channelCatalogId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  json: ConfigureCategoryRequestSchema,
})

export const postV2UserChannelCatalogsChannelCatalogIdCategoriesDisableMappingHandler =
  defineHandler({
    param: v.object({
      channelCatalogId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  })

export const postV2UserChannelCatalogsChannelCatalogIdCategoriesReenableMappingHandler =
  defineHandler({
    param: v.object({
      channelCatalogId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  })

export const putV2UserChannelCatalogsChannelCatalogIdColumnMappingsHandler = defineHandler({
  param: v.object({
    channelCatalogId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  json: ChannelCatalogColumnMappingListSchema,
})

export const postV2UserChannelCatalogsChannelCatalogIdDisableHandler = defineHandler({
  param: v.object({
    channelCatalogId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
})

export const postV2UserChannelCatalogsChannelCatalogIdEnableHandler = defineHandler({
  param: v.object({
    channelCatalogId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
})

export const getV2UserChannelCatalogsChannelCatalogIdExclusionFiltersHandler = defineHandler({
  param: v.object({
    channelCatalogId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  response: ExclusionFiltersResponseSchema,
})

export const putV2UserChannelCatalogsChannelCatalogIdExclusionFiltersHandler = defineHandler({
  param: v.object({
    channelCatalogId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  json: ExclusionFiltersSchema,
})

export const getV2UserChannelCatalogsChannelCatalogIdExportationsCacheHandler = defineHandler({
  param: v.object({
    channelCatalogId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  response: ChannelCatalogExportCacheInfoResponseSchema,
})

export const postV2UserChannelCatalogsChannelCatalogIdExportationsCacheClearHandler = defineHandler(
  {
    param: v.object({
      channelCatalogId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  },
)

export const getV2UserChannelCatalogsChannelCatalogIdExportationsHistoryHandler = defineHandler({
  param: v.object({
    channelCatalogId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  query: v.object({
    pageNumber: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
    ),
    pageSize: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 25, maximum: 100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(25),
      v.maxValue(100),
    ),
  }),
  response: ChannelCatalogExportationHistorySchema,
})

export const postV2UserChannelCatalogsChannelCatalogIdProductsHandler = defineHandler({
  param: v.object({
    channelCatalogId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  json: GetChannelCatalogProductInfoListRequestSchema,
  response: ChannelCatalogProductInfoListSchema,
})

export const getV2UserChannelCatalogsChannelCatalogIdProductsCountersHandler = defineHandler({
  param: v.object({
    channelCatalogId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  response: ChannelCatalogProductsCountersSchema,
})

export const postV2UserChannelCatalogsChannelCatalogIdProductsExportHandler = defineHandler({
  param: v.object({
    channelCatalogId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  query: v.object({ format: v.picklist(['xlsx', 'csv']) }),
  json: GetChannelCatalogProductInfoListRequestSchema,
  response: BeezUPCommonLink3Schema,
})

export const getV2UserChannelCatalogsChannelCatalogIdProductsProductIdHandler = defineHandler({
  param: v.object({
    channelCatalogId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
    productId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  response: ChannelCatalogProductInfoSchema,
})

export const postV2UserChannelCatalogsChannelCatalogIdProductsProductIdDisableHandler =
  defineHandler({
    param: v.object({
      channelCatalogId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      productId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  })

export const putV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesHandler =
  defineHandler({
    param: v.object({
      channelCatalogId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      productId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
    json: ProductOverridesSchema,
  })

export const getV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesCopyHandler =
  defineHandler({
    param: v.object({
      channelCatalogId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      productId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  })

export const postV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesCopyHandler =
  defineHandler({
    param: v.object({
      channelCatalogId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      productId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  })

export const deleteV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesChannelColumnIdHandler =
  defineHandler({
    param: v.object({
      channelCatalogId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      productId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      channelColumnId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  })

export const postV2UserChannelCatalogsChannelCatalogIdProductsProductIdReenableHandler =
  defineHandler({
    param: v.object({
      channelCatalogId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      productId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  })

export const putV2UserChannelCatalogsChannelCatalogIdSettingsCostHandler = defineHandler({
  param: v.object({
    channelCatalogId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  json: CostSettingsSchema,
})

export const putV2UserChannelCatalogsChannelCatalogIdSettingsGeneralHandler = defineHandler({
  param: v.object({
    channelCatalogId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  json: GeneralSettingsSchema,
})

export const getV2UserChannelsIndexHandler = defineHandler({
  query: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  response: v.array(ChannelHeaderSchema),
})

export const getV2UserChannelsChannelIdHandler = defineHandler({
  param: v.object({
    channelId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  response: ChannelInfoSchema,
})

export const getV2UserChannelsChannelIdCategoriesHandler = defineHandler({
  param: v.object({
    channelId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  header: v.object({
    'accept-encoding': v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  response: ChannelRootCategorySchema,
})

export const postV2UserChannelsChannelIdColumnsHandler = defineHandler({
  param: v.object({
    channelId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  header: v.object({
    'accept-encoding': v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  json: v.array(BeezUPCommonChannelColumnIdSchema),
  response: v.array(ChannelColumnSchema),
})

export const getV2UserCustomerIndexHandler = defineHandler({
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: CustomerIndexSchema,
})

export const getV2UserCustomerAccountHandler = defineHandler({
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: AccountInfoSchema,
})

export const postV2UserCustomerAccountActivateHandler = defineHandler({
  json: v.pipe(
    v.string(),
    v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
  ),
})

export const postV2UserCustomerAccountChangeEmailHandler = defineHandler({
  json: ChangeEmailRequestSchema,
})

export const postV2UserCustomerAccountChangePasswordHandler = defineHandler({
  json: ChangePasswordRequestSchema,
})

export const putV2UserCustomerAccountCompanyInfoHandler = defineHandler({ json: CompanyInfoSchema })

export const getV2UserCustomerAccountCreditCardInfoHandler = defineHandler({
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: CreditCardInfoResponseSchema,
})

export const putV2UserCustomerAccountCreditCardInfoHandler = defineHandler({
  json: CreditCardInfoSchema,
})

export const putV2UserCustomerAccountPersonalInfoHandler = defineHandler({
  json: PersonalInfoSchema,
})

export const getV2UserCustomerAccountProfilePictureInfoHandler = defineHandler({
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: ProfilePictureInfoResponseSchema,
})

export const putV2UserCustomerAccountProfilePictureInfoHandler = defineHandler({
  json: ProfilePictureInfoSchema,
})

export const postV2UserCustomerAccountResendEmailActivationHandler = defineHandler({})

export const getV2UserCustomerBillingPeriodsHandler = defineHandler({
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: BillingPeriodListSchema,
})

export const getV2UserCustomerContractsHandler = defineHandler({
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: ContractsSchema,
})

export const postV2UserCustomerContractsHandler = defineHandler({
  json: CreateContractSchema,
  response: CreateContractResponseSchema,
})

export const postV2UserCustomerContractsCurrentDisableAutoRenewalHandler = defineHandler({
  json: TerminateContractSchema,
})

export const postV2UserCustomerContractsCurrentReenableAutoRenewalHandler = defineHandler({})

export const deleteV2UserCustomerContractsNextHandler = defineHandler({})

export const getV2UserCustomerFriendsUserIdHandler = defineHandler({
  param: v.object({
    userId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: UserFriendInfoSchema,
})

export const getV2UserCustomerInvoicesHandler = defineHandler({
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: InvoiceListSchema,
})

export const getV2UserCustomerOffersHandler = defineHandler({
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: StandardOffersSchema,
})

export const postV2UserCustomerOffersHandler = defineHandler({
  json: OfferRequestSchema,
  response: OfferSchema,
})

export const postV2UserCustomerSecurityLogoutHandler = defineHandler({})

export const getV2UserCustomerStoresHandler = defineHandler({
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: StoreListSchema,
})

export const postV2UserCustomerStoresHandler = defineHandler({
  json: CreateStoreRequestSchema,
  response: LinksGetStoreLinkSchema,
})

export const getV2UserCustomerStoresStoreIdHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: StoreSchema,
})

export const deleteV2UserCustomerStoresStoreIdHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
})

export const patchV2UserCustomerStoresStoreIdHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  json: UpdateStoreRequestSchema,
})

export const getV2UserCustomerStoresStoreIdAlertsHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: StoreAlertsSchema,
})

export const postV2UserCustomerStoresStoreIdAlertsHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  json: SaveStoreAlertsRequestSchema,
})

export const getV2UserCustomerStoresStoreIdRightsHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  response: v.array(FunctionalityRightInfoSchema),
})

export const getV2UserCustomerStoresStoreIdSharesHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: StoreSharesSchema,
})

export const postV2UserCustomerStoresStoreIdSharesHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  json: FriendEmailSchema,
})

export const deleteV2UserCustomerStoresStoreIdSharesUserIdHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
    userId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
})

export const getV2UserCustomerZendeskTokenHandler = defineHandler({ response: ZendeskTokenSchema })

export const getV2UserLegacyTrackingChannelCatalogsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  ),
  response: LegacyTrackingChannelCatalogListSchema,
})

export const getV2UserLegacyTrackingChannelCatalogsChannelCatalogIdHandler = defineHandler({
  param: v.object({
    channelCatalogId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  response: LegacyTrackingChannelCatalogSchema,
})

export const postV2UserLegacyTrackingChannelCatalogsChannelCatalogIdMigrateHandler = defineHandler({
  param: v.object({
    channelCatalogId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
})

export const getV2UserLovIndexHandler = defineHandler({ response: UserLovIndexSchema })

export const getV2UserLovListNameHandler = defineHandler({
  param: v.object({ listName: v.string() }),
  header: v.partial(
    v.object({
      'accept-language': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'if-none-match': v.string(),
    }),
  ),
  response: UserListOfValuesResponseSchema,
})

export const getV2UserMarketplacesChannelcatalogsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  ),
  response: MarketplaceChannelCatalogListSchema,
})

export const getV2UserMarketplacesChannelcatalogsPublicationsMarketplaceTechnicalCodeAccountIdHistoryHandler =
  defineHandler({
    param: v.object({
      marketplaceTechnicalCode: v.string(),
      accountId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
    query: v.object({
      channelCatalogId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      ),
      count: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 10, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(10),
            v.maxValue(100),
          ),
          '10',
        ),
        v.metadata({ default: 10 }),
      ),
      publicationTypes: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'PublishProducts',
            'PublishOffers',
            'Unpublish',
            'PublishRelationshipsEnum',
            'PublishProductImagesEnum',
            'PublishInventoryEnum',
            'PublishPricingEnum',
          ]),
        ),
      ),
    }),
    response: AccountPublicationsSchema,
  })

export const postV2UserMarketplacesChannelcatalogsPublicationsMarketplaceTechnicalCodeAccountIdPublishHandler =
  defineHandler({
    param: v.object({
      marketplaceTechnicalCode: v.string(),
      accountId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
    json: PublishCatalogToMarketplaceRequestSchema,
  })

export const getV2UserMarketplacesChannelcatalogsChannelCatalogIdPropertiesHandler = defineHandler({
  param: v.object({
    channelCatalogId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  query: v.object({ redirectionPageUrl: v.pipe(v.string(), v.url()) }),
  header: v.partial(
    v.object({
      'accept-language': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: ChannelCatalogMarketplacePropertiesSchema,
})

export const getV2UserMarketplacesChannelcatalogsChannelCatalogIdSettingsHandler = defineHandler({
  param: v.object({
    channelCatalogId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  response: ChannelCatalogMarketplaceSettingsSchema,
})

export const postV2UserMarketplacesChannelcatalogsChannelCatalogIdSettingsHandler = defineHandler({
  param: v.object({
    channelCatalogId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  json: SetChannelCatalogMarketplaceSettingsRequestSchema,
})

export const getV2UserMarketplacesOrdersIndexHandler = defineHandler({
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: OrderIndexSchema,
})

export const getV2UserMarketplacesOrdersAutomaticTransitionsHandler = defineHandler({
  query: v.partial(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  ),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: AutomaticTransitionInfoListSchema,
})

export const postV2UserMarketplacesOrdersAutomaticTransitionsHandler = defineHandler({
  json: ConfigureAutomaticTransitionRequestSchema,
})

export const postV2UserMarketplacesOrdersBatchesChangeOrdersChangeOrderTypeHandler = defineHandler({
  param: v.object({ changeOrderType: v.string() }),
  query: v.object({
    userName: v.string(),
    testMode: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: ChangeOrderListRequestSchema,
  response: BatchOrderOperationResponseSchema,
})

export const postV2UserMarketplacesOrdersBatchesClearMerchantOrderInfosHandler = defineHandler({
  json: ClearMerchantOrderInfoListRequestSchema,
  response: BatchOrderOperationResponseSchema,
})

export const postV2UserMarketplacesOrdersBatchesSetMerchantOrderInfosHandler = defineHandler({
  json: SetMerchantOrderInfoListRequestSchema,
  response: BatchOrderOperationResponseSchema,
})

export const getV2UserMarketplacesOrdersExportationsHandler = defineHandler({
  query: v.object({
    pageNumber: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
    ),
    pageSize: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 25, maximum: 100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(25),
      v.maxValue(100),
    ),
    storeId: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: OrderExportationsSchema,
})

export const postV2UserMarketplacesOrdersExportationsHandler = defineHandler({
  json: ExportOrderListRequestSchema,
})

export const postV2UserMarketplacesOrdersHarvestHandler = defineHandler({
  query: v.partial(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  ),
})

export const postV2UserMarketplacesOrdersInvoicesGenerateHandler = defineHandler({
  query: v.object({ userName: v.string() }),
  json: GenerateBatchOrderInvoiceRequestSchema,
  response: GenerateBatchOrderInvoiceResponseSchema,
})

export const postV2UserMarketplacesOrdersInvoicesGetPdfInvoiceHandler = defineHandler({
  json: GetOrderInvoicePdfFromHtmlInvoiceUrlRequestSchema,
})

export const getV2UserMarketplacesOrdersInvoicesSettingsDesignHandler = defineHandler({
  response: OrderInvoiceDesignSettingsSchema,
})

export const putV2UserMarketplacesOrdersInvoicesSettingsDesignHandler = defineHandler({
  json: OrderInvoiceDesignSettingsSchema,
})

export const postV2UserMarketplacesOrdersInvoicesSettingsDesignPreviewHandler = defineHandler({
  header: v.object({ 'accept-encoding': v.string() }),
  json: OrderInvoiceDesignSettingsSchema,
  response: GetOrderInvoiceDesignPreviewResponseSchema,
})

export const getV2UserMarketplacesOrdersInvoicesSettingsGeneralHandler = defineHandler({
  response: GetOrderInvoiceGeneralSettingsResponseSchema,
})

export const putV2UserMarketplacesOrdersInvoicesSettingsGeneralHandler = defineHandler({
  json: OrderInvoiceGeneralSettingsSchema,
})

export const postV2UserMarketplacesOrdersInvoicesMarketplaceTechnicalCodeAccountIdBeezUPOrderUUIDGenerateHandler =
  defineHandler({
    param: v.object({
      marketplaceTechnicalCode: v.string(),
      accountId: v.string(),
      beezUPOrderUUID: v.string(),
    }),
    query: v.object({ userName: v.string() }),
    json: GenerateOrderInvoiceRequestSchema,
  })

export const postV2UserMarketplacesOrdersInvoicesMarketplaceTechnicalCodeAccountIdBeezUPOrderUUIDPreviewHandler =
  defineHandler({
    param: v.object({
      marketplaceTechnicalCode: v.string(),
      accountId: v.string(),
      beezUPOrderUUID: v.string(),
    }),
    header: v.object({ 'accept-encoding': v.string() }),
    json: PreviewOrderInvoiceRequestSchema,
    response: PreviewOrderInvoiceResponseSchema,
  })

export const postV2UserMarketplacesOrdersListFullHandler = defineHandler({
  header: v.object({
    'accept-encoding': v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  json: OrderListRequestSchema,
  response: OrderListFullSchema,
})

export const postV2UserMarketplacesOrdersListLightHandler = defineHandler({
  json: OrderListRequestSchema,
  response: OrderListLightSchema,
})

export const getV2UserMarketplacesOrdersStatusHandler = defineHandler({
  query: v.partial(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  ),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: AccountSynchronizationListSchema,
})

export const getV2UserMarketplacesOrdersSubscriptionsIndexHandler = defineHandler({
  response: v.array(SubscriptionIndexSchema),
})

export const getV2UserMarketplacesOrdersSubscriptionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: SubscriptionIndexSchema,
})

export const postV2UserMarketplacesOrdersSubscriptionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: CreateSubscriptionRequestSchema,
})

export const deleteV2UserMarketplacesOrdersSubscriptionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const postV2UserMarketplacesOrdersSubscriptionsIdActivateHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: ActivateSubscriptionRequestSchema,
})

export const postV2UserMarketplacesOrdersSubscriptionsIdDeactivateHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const getV2UserMarketplacesOrdersSubscriptionsIdReportingHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      pageNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
    }),
  ),
  response: v.array(SubscriptionPushReportingSchema),
})

export const postV2UserMarketplacesOrdersSubscriptionsIdRetryHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const getV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdHandler =
  defineHandler({
    param: v.object({
      marketplaceTechnicalCode: v.string(),
      accountId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      beezUPOrderId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    header: v.partial(v.object({ 'if-none-match': v.string() })),
    response: OrderSchema,
  })

export const headV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdHandler =
  defineHandler({
    param: v.object({
      marketplaceTechnicalCode: v.string(),
      accountId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      beezUPOrderId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    header: v.partial(v.object({ 'if-none-match': v.string() })),
  })

export const postV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdClearMerchantOrderInfoHandler =
  defineHandler({
    param: v.object({
      marketplaceTechnicalCode: v.string(),
      accountId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      beezUPOrderId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  })

export const postV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdHarvestHandler =
  defineHandler({
    param: v.object({
      marketplaceTechnicalCode: v.string(),
      accountId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      beezUPOrderId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  })

export const getV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryHandler =
  defineHandler({
    param: v.object({
      marketplaceTechnicalCode: v.string(),
      accountId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      beezUPOrderId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    header: v.partial(v.object({ 'if-none-match': v.string() })),
    response: OrderHistorySchema,
  })

export const postV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdSetMerchantOrderInfoHandler =
  defineHandler({
    param: v.object({
      marketplaceTechnicalCode: v.string(),
      accountId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      beezUPOrderId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    json: SetMerchantOrderInfoRequestSchema,
  })

export const postV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdChangeOrderTypeHandler =
  defineHandler({
    param: v.object({
      marketplaceTechnicalCode: v.string(),
      accountId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      beezUPOrderId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      changeOrderType: v.string(),
    }),
    query: v.object({
      userName: v.string(),
      testMode: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    header: v.object({ 'if-match': v.string() }),
    json: ChangeOrderRequestSchema,
  })
