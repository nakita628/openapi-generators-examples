import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const BeezUPCommonProductColumnFilterOperatorNameSchema = Schema.String.annotate({
  description: 'Indicate the operator you want to make on the columnId',
})

export type BeezUPCommonProductColumnFilterOperatorName = Schema.Schema.Type<
  typeof BeezUPCommonProductColumnFilterOperatorNameSchema
>

export const BeezUPCommonAdditionalProductFiltersValueSchema = Schema.Struct({
  operatorName: Schema.optionalKey(BeezUPCommonProductColumnFilterOperatorNameSchema),
  values: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Must be null if the operator is "IsNull" or "IsNotNull".\nCan contains multiple value in case of "InList" operator. Otherwise a single value is expected.\n',
      jsonSchemaExamples: [['My value']],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    { '672644c7-5bd0-4e25-88c1-1f732bda5e4c': { operatorName: 'GreaterTo', values: ['100'] } },
  ],
})

export type BeezUPCommonAdditionalProductFiltersValue = Schema.Schema.Type<
  typeof BeezUPCommonAdditionalProductFiltersValueSchema
>

export const BeezUPCommonAdditionalProductFiltersSchema = Schema.Record(
  Schema.String,
  BeezUPCommonAdditionalProductFiltersValueSchema,
).annotate({
  description:
    "Describe a filter on a product's column.\nThe key is the column identifier of your catalog or a custom column.\n",
})

export type BeezUPCommonAdditionalProductFilters = Schema.Schema.Type<
  typeof BeezUPCommonAdditionalProductFiltersSchema
>

export const BeezUPCommonApiSettingsStatusSchema = Schema.Literals([
  'warning',
  'success',
  'failed',
]).annotate({ jsonSchemaExamples: ['success'] })

export type BeezUPCommonApiSettingsStatus = Schema.Schema.Type<
  typeof BeezUPCommonApiSettingsStatusSchema
>

export const BeezUPCommonBeezUPColumnNameSchema = Schema.String.annotate({
  description: 'The BeezUP column name',
  jsonSchemaExamples: ['CategoryFirstLevel'],
})

export type BeezUPCommonBeezUPColumnName = Schema.Schema.Type<
  typeof BeezUPCommonBeezUPColumnNameSchema
>

export const BeezUPCommonCatalogCategoryFilterSchema = Schema.Struct({
  categoryPath: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Indicates on which catalog category path you want to make the filter',
      jsonSchemaExamples: [['Maison', 'Chambre']],
    }),
  ),
})

export type BeezUPCommonCatalogCategoryFilter = Schema.Schema.Type<
  typeof BeezUPCommonCatalogCategoryFilterSchema
>

export const BeezUPCommonCatalogCategoryIdSchema = Schema.String.check(
  Schema.isPattern(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  ),
).annotate({
  description: 'The catalog category identifier',
  jsonSchemaExamples: ['81a058a6-0451-4b79-84ef-94c58d0ed4ac'],
})

export type BeezUPCommonCatalogCategoryId = Schema.Schema.Type<
  typeof BeezUPCommonCatalogCategoryIdSchema
>

export const BeezUPCommonCatalogCategoryPathSchema = Schema.Array(Schema.String).annotate({
  description: 'The catalog category path',
  jsonSchemaExamples: [['Vêtements', 'Femmes', 'Chaussures']],
})

export type BeezUPCommonCatalogCategoryPath = Schema.Schema.Type<
  typeof BeezUPCommonCatalogCategoryPathSchema
>

export const BeezUPCommonCatalogColumnIdSchema = Schema.String.check(
  Schema.isPattern(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  ),
).annotate({
  description: 'The catalog column identifier (catalog or custom column)',
  jsonSchemaExamples: ['bea7c21e-948b-4ac3-9ffd-4396e62c4163'],
})

export type BeezUPCommonCatalogColumnId = Schema.Schema.Type<
  typeof BeezUPCommonCatalogColumnIdSchema
>

export const BeezUPCommonCatalogColumnUserNameSchema = Schema.String.annotate({
  description: 'The catalog column named by the user (catalog or custom column)',
  jsonSchemaExamples: ['My title'],
})

export type BeezUPCommonCatalogColumnUserName = Schema.Schema.Type<
  typeof BeezUPCommonCatalogColumnUserNameSchema
>

export const BeezUPCommonChannelIdSchema = Schema.String.check(
  Schema.isPattern(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  ),
).annotate({
  description: 'The channel identifier',
  jsonSchemaExamples: ['2dc136a7-0d3d-4cc9-a825-a28a42c53e28'],
})

export type BeezUPCommonChannelId = Schema.Schema.Type<typeof BeezUPCommonChannelIdSchema>

export const BeezUPCommonHttpUrlSchema = Schema.String.check(
  Schema.isPattern(/^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/),
).annotate({
  description:
    'The URL <a href="https://en.wikipedia.org/wiki/URL">https://en.wikipedia.org/wiki/URL</a>',
  jsonSchemaExamples: ['http://www.mydomain.com'],
})

export type BeezUPCommonHttpUrl = Schema.Schema.Type<typeof BeezUPCommonHttpUrlSchema>

export const BeezUPCommonChannelNameSchema = Schema.String.annotate({
  description: 'The channel name',
  jsonSchemaExamples: ['Amazon FRA'],
})

export type BeezUPCommonChannelName = Schema.Schema.Type<typeof BeezUPCommonChannelNameSchema>

export const BeezUPCommonChannelBasicInfoSchema = Schema.Struct({
  channelId: BeezUPCommonChannelIdSchema,
  channelImageUrl: BeezUPCommonHttpUrlSchema,
  channelName: BeezUPCommonChannelNameSchema,
}).annotate({ description: 'The basic info related to a channel' })

export type BeezUPCommonChannelBasicInfo = Schema.Schema.Type<
  typeof BeezUPCommonChannelBasicInfoSchema
>

export const BeezUPCommonChannelCatalogIdSchema = Schema.String.check(
  Schema.isPattern(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  ),
).annotate({
  description: 'The channel catalog identifier',
  jsonSchemaExamples: ['6d6b04de-406b-4539-8e7e-bf3e8da5dfb0'],
})

export type BeezUPCommonChannelCatalogId = Schema.Schema.Type<
  typeof BeezUPCommonChannelCatalogIdSchema
>

export const BeezUPCommonChannelCategoryFilterSchema = Schema.Struct({
  categoryPath: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Indicates on which channel category path you want to make the filter',
      jsonSchemaExamples: [['Home', 'Bedroom']],
    }),
  ),
})

export type BeezUPCommonChannelCategoryFilter = Schema.Schema.Type<
  typeof BeezUPCommonChannelCategoryFilterSchema
>

export const BeezUPCommonChannelCategoryIdSchema = Schema.String.check(
  Schema.isPattern(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  ),
).annotate({ jsonSchemaExamples: ['24f508da-a069-4467-b9d3-15baebe9bac7'] })

export type BeezUPCommonChannelCategoryId = Schema.Schema.Type<
  typeof BeezUPCommonChannelCategoryIdSchema
>

export const BeezUPCommonChannelCategoryPathSchema = Schema.Array(Schema.String).annotate({
  description: 'The channel category path',
  jsonSchemaExamples: [['Clothing', 'Women', 'Shoes']],
})

export type BeezUPCommonChannelCategoryPath = Schema.Schema.Type<
  typeof BeezUPCommonChannelCategoryPathSchema
>

export const BeezUPCommonChannelColumnIdSchema = Schema.String.check(
  Schema.isPattern(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  ),
).annotate({
  description: 'The channel column identifier',
  jsonSchemaExamples: ['8a76f06a-fefc-4c0d-bcfe-b210f1482977'],
})

export type BeezUPCommonChannelColumnId = Schema.Schema.Type<
  typeof BeezUPCommonChannelColumnIdSchema
>

export const BeezUPCommonChannelColumnNameSchema = Schema.String.annotate({
  description: 'The channel column name',
  jsonSchemaExamples: ['NAME'],
})

export type BeezUPCommonChannelColumnName = Schema.Schema.Type<
  typeof BeezUPCommonChannelColumnNameSchema
>

export const BeezUPCommonColumnDataTypeSchema = Schema.Literals([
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
])
  .pipe(Schema.withDecodingDefault(Effect.succeed('String')))
  .annotate({
    description: 'Data type of the column, will be used for parsing and for consolidation proces',
    jsonSchemaExamples: ['String'],
  })

export type BeezUPCommonColumnDataType = Schema.Schema.Type<typeof BeezUPCommonColumnDataTypeSchema>

export const BeezUPCommonColumnImportanceSchema = Schema.Literals([
  'Required',
  'Recommended',
  'Optional',
])
  .pipe(Schema.withDecodingDefault(Effect.succeed('Optional')))
  .annotate({ description: 'Importance of the column', jsonSchemaExamples: ['Required'] })

export type BeezUPCommonColumnImportance = Schema.Schema.Type<
  typeof BeezUPCommonColumnImportanceSchema
>

export const BeezUPCommonCountryIsoCodeAlpha3Schema = Schema.String.annotate({
  description:
    'The country iso code alpha 3 <a href="https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3">(ISO 3166-1_alpha-3)</a>',
  jsonSchemaExamples: ['FRA'],
})

export type BeezUPCommonCountryIsoCodeAlpha3 = Schema.Schema.Type<
  typeof BeezUPCommonCountryIsoCodeAlpha3Schema
>

export const BeezUPCommonCurrencyCodeSchema = Schema.String.annotate({
  description:
    'The currency code <a href="https://en.wikipedia.org/wiki/ISO_4217">(ISO 4217)</a>\n',
  jsonSchemaExamples: ['EUR'],
})

export type BeezUPCommonCurrencyCode = Schema.Schema.Type<typeof BeezUPCommonCurrencyCodeSchema>

export const BeezUPCommonDocUrlSchema = Schema.String.check(
  Schema.makeFilter((input) => URL.canParse(input)),
).annotate({
  description: 'The documentation related to this operation.',
  jsonSchemaExamples: ['https://api-docs.beezup.com/#operation/EnableChannelCatalog'],
})

export type BeezUPCommonDocUrl = Schema.Schema.Type<typeof BeezUPCommonDocUrlSchema>

export const BeezUPCommonEmailSchema = Schema.String.check(
  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  Schema.isPattern(/^([a-zA-Z0-9_\-\.]+)@([a-zA-Z0-9_\-\.]+)\.([a-zA-Z]{2,5})$/),
).annotate({ description: 'The email', jsonSchemaExamples: ['paulsimon@mysupercompany.com'] })

export type BeezUPCommonEmail = Schema.Schema.Type<typeof BeezUPCommonEmailSchema>

export const BeezUPCommonUserErrorMessageSchema = Schema.Struct({
  arguments: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.String.annotate({
          description: 'The key of the parameter',
          jsonSchemaExamples: ['currentCatalogImportationId'],
        }),
        value: Schema.Struct({}).annotate({
          description: 'The value of the parameter. Depending to the type.',
        }),
      }),
    ).annotate({ description: 'a dictionary string/object' }),
  ),
  code: Schema.String.annotate({
    description: "the error code. The error code can be a pattern containing the argument's name",
    jsonSchemaExamples: [
      'CatalogImportationAlreadyInProgress(ExecutionId currentCatalogImportationId)',
    ],
  }),
  cultureName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If the error is translated, the culture name will be indicated',
      jsonSchemaExamples: ['en'],
    }),
  ),
  docUrl: Schema.optionalKey(BeezUPCommonDocUrlSchema),
  message: Schema.String.annotate({
    description: 'The error message',
    jsonSchemaExamples: [
      'There is already an importation in progress: b24d0dd8-a561-478a-9b26-34f573f03527\n',
    ],
  }),
})

export type BeezUPCommonUserErrorMessage = Schema.Schema.Type<
  typeof BeezUPCommonUserErrorMessageSchema
>

export const BeezUPCommonErrorResponseMessageSchema = Schema.Struct({
  errors: Schema.Array(BeezUPCommonUserErrorMessageSchema),
})

export type BeezUPCommonErrorResponseMessage = Schema.Schema.Type<
  typeof BeezUPCommonErrorResponseMessageSchema
>

export const BeezUPCommonExceptionDetailSchema = Schema.Struct({
  helpLink: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(Schema.String),
  stackTrace: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
})

export type BeezUPCommonExceptionDetail = Schema.Schema.Type<
  typeof BeezUPCommonExceptionDetailSchema
>

export const BeezUPCommonErrorSummarySchema = Schema.Struct({
  errorArguments: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  errorCode: Schema.optionalKey(Schema.String),
  errorGuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  errorMessage: Schema.optionalKey(Schema.String),
  exceptionDetail: Schema.optionalKey(BeezUPCommonExceptionDetailSchema),
  objectName: Schema.optionalKey(Schema.String),
  propertyName: Schema.optionalKey(Schema.String),
  propertyValue: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(Schema.String),
  technicalErrorMessage: Schema.optionalKey(Schema.String),
  utcDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type BeezUPCommonErrorSummary = Schema.Schema.Type<typeof BeezUPCommonErrorSummarySchema>

export const BeezUPCommonHrefSchema = Schema.String.annotate({
  description: 'Indicate the relative uri for this link',
  jsonSchemaExamples: [
    '/v2/marketplaces/orders/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}',
  ],
})

export type BeezUPCommonHref = Schema.Schema.Type<typeof BeezUPCommonHrefSchema>

export const BeezUPCommonHttpMethodSchema = Schema.Literals([
  'GET',
  'POST',
  'PATCH',
  'DELETE',
  'PUT',
  'HEAD',
])
  .pipe(Schema.withDecodingDefault(Effect.succeed('GET')))
  .annotate({
    description: 'Indicate the http method to use on this link',
    jsonSchemaExamples: ['GET'],
  })

export type BeezUPCommonHttpMethod = Schema.Schema.Type<typeof BeezUPCommonHttpMethodSchema>

export const BeezUPCommonInfoSummarySchema = Schema.Struct({
  informationArguments: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  informationCode: Schema.optionalKey(Schema.String),
  informationMessage: Schema.optionalKey(Schema.String),
  objectName: Schema.optionalKey(Schema.String),
  propertyName: Schema.optionalKey(Schema.String),
  propertyValue: Schema.optionalKey(Schema.String),
})

export type BeezUPCommonInfoSummary = Schema.Schema.Type<typeof BeezUPCommonInfoSummarySchema>

export const BeezUPCommonSuccessSummarySchema = Schema.Struct({
  objectName: Schema.optionalKey(Schema.String),
  propertyName: Schema.optionalKey(Schema.String),
  propertyValue: Schema.optionalKey(Schema.String),
  successArguments: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  successCode: Schema.optionalKey(Schema.String),
  successMessage: Schema.optionalKey(Schema.String),
})

export type BeezUPCommonSuccessSummary = Schema.Schema.Type<typeof BeezUPCommonSuccessSummarySchema>

export const BeezUPCommonWarningSummarySchema = Schema.Struct({
  technicalErrorMessage: Schema.optionalKey(Schema.String),
  warningArguments: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  warningCode: Schema.optionalKey(Schema.String),
  warningMessage: Schema.optionalKey(Schema.String),
})

export type BeezUPCommonWarningSummary = Schema.Schema.Type<typeof BeezUPCommonWarningSummarySchema>

export const BeezUPCommonInfoSummariesSchema = Schema.Struct({
  errors: Schema.optionalKey(Schema.Array(BeezUPCommonErrorSummarySchema)),
  informations: Schema.optionalKey(Schema.Array(BeezUPCommonInfoSummarySchema)),
  successes: Schema.optionalKey(Schema.Array(BeezUPCommonSuccessSummarySchema)),
  warnings: Schema.optionalKey(Schema.Array(BeezUPCommonWarningSummarySchema)),
})

export type BeezUPCommonInfoSummaries = Schema.Schema.Type<typeof BeezUPCommonInfoSummariesSchema>

export const BeezUPCommonLOVLink3Schema = Schema.Struct({
  href: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'Indicate the uri to the list of value',
    jsonSchemaExamples: ['/v2/public/Go2CultureName'],
  }),
  method: Schema.optionalKey(BeezUPCommonHttpMethodSchema),
}).annotate({ description: 'Describe the way you have to follow to get access to the LOV' })

export type BeezUPCommonLOVLink3 = Schema.Schema.Type<typeof BeezUPCommonLOVLink3Schema>

export const BeezUPCommonOperationIdSchema = Schema.String.annotate({
  description: 'The operationId to call.',
  jsonSchemaExamples: ['GetOrder'],
})

export type BeezUPCommonOperationId = Schema.Schema.Type<typeof BeezUPCommonOperationIdSchema>

export const BeezUPCommonParameterInSchema = Schema.Literals([
  'path',
  'header',
  'query',
  'body',
]).annotate({
  description:
    '* path: if the parameter must be pass in the path uri\n* header: if the parameter must be passed in http header\n* query: if the parameter must be passed in querystring\n* body: if the paramter must be passed in the body\n',
  jsonSchemaExamples: ['path'],
})

export type BeezUPCommonParameterIn = Schema.Schema.Type<typeof BeezUPCommonParameterInSchema>

export const BeezUPCommonParameterTypeSchema = Schema.Literals([
  'string',
  'integer',
  'number',
  'boolean',
  'object',
  'array',
  'date',
  'date-time',
])
  .pipe(Schema.withDecodingDefault(Effect.succeed('string')))
  .annotate({ description: 'The value type of the parameter', jsonSchemaExamples: ['string'] })

export type BeezUPCommonParameterType = Schema.Schema.Type<typeof BeezUPCommonParameterTypeSchema>

export const BeezUPCommonLinkParameterProperty3Schema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'description of the parameter',
      jsonSchemaExamples: ['the store identifier'],
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The label corresponding to the link parameter property. This label is automatically translated based on the Accept-Language http header.',
      jsonSchemaExamples: ['The translated label'],
    }),
  ),
  lovLink: Schema.optionalKey(BeezUPCommonLOVLink3Schema),
  lovRequired: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If true, you MUST use indicate a value from the list of values otherwise it's a freetext",
      jsonSchemaExamples: ['true'],
    }),
  ),
  required: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['true'] })),
  schema: Schema.optionalKey(
    Schema.String.annotate({
      description: 'schema of the parameter',
      jsonSchemaExamples: ['orderListRequest'],
    }),
  ),
  type: BeezUPCommonParameterTypeSchema,
  value: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'The value of the parameter. It can be an integer a string or an object.',
    }),
  ),
})

export type BeezUPCommonLinkParameterProperty3 = Schema.Schema.Type<
  typeof BeezUPCommonLinkParameterProperty3Schema
>

export const BeezUPCommonLinkParameter3Schema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'description of the parameter',
      jsonSchemaExamples: ['the store identifier'],
    }),
  ),
  in: BeezUPCommonParameterInSchema,
  label: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The label corresponding to the link parameter. This label is automatically translated based on the Accept-Language http header.',
      jsonSchemaExamples: ['The translated label'],
    }),
  ),
  lovLink: Schema.optionalKey(BeezUPCommonLOVLink3Schema),
  lovRequired: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If true, you MUST indicate a value from the list of values otherwise it's a freetext",
      jsonSchemaExamples: ['true'],
    }),
  ),
  properties: Schema.optionalKey(
    Schema.Record(Schema.String, BeezUPCommonLinkParameterProperty3Schema).annotate({
      description:
        'If the parameter is an object with flexible properties (additionProperties/dictionary), we will describe the properties of the object.',
      jsonSchemaExamples: [{ shipOrder: { type: 'string' } }],
    }),
  ),
  required: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    jsonSchemaExamples: ['true'],
  }),
  schema: Schema.optionalKey(
    Schema.String.annotate({
      description: 'schema of the parameter',
      jsonSchemaExamples: ['orderListRequest'],
    }),
  ),
  type: Schema.optionalKey(BeezUPCommonParameterTypeSchema),
  value: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'The value of the parameter. It can be an integer a string or an object.',
    }),
  ),
})

export type BeezUPCommonLinkParameter3 = Schema.Schema.Type<typeof BeezUPCommonLinkParameter3Schema>

export const BeezUPCommonLink3Schema = Schema.Struct({
  allOptionalParamsProvided: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'indicates whether all optionals params have been provided',
    }),
  ),
  allRequiredParamsProvided: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'indicates whether all required params have been provided',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description of the link',
      jsonSchemaExamples: ['This is a description link'],
    }),
  ),
  docUrl: Schema.optionalKey(BeezUPCommonDocUrlSchema),
  href: BeezUPCommonHrefSchema,
  info: Schema.optionalKey(BeezUPCommonInfoSummariesSchema),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The label corresponding to the link. This label is automatically translated based on the Accept-Language http header.',
      jsonSchemaExamples: ['The translated label'],
    }),
  ),
  method: Schema.optionalKey(BeezUPCommonHttpMethodSchema),
  operationId: Schema.optionalKey(BeezUPCommonOperationIdSchema),
  parameters: Schema.optionalKey(Schema.Record(Schema.String, BeezUPCommonLinkParameter3Schema)),
  urlTemplated: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'indicates whether the href is templated or not' }),
  ),
})

export type BeezUPCommonLink3 = Schema.Schema.Type<typeof BeezUPCommonLink3Schema>

export const BeezUPCommonListOfValueItemSchema = Schema.Struct({
  codeIdentifier: Schema.String.annotate({ jsonSchemaExamples: ['FRA'] }),
  intIdentifier: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: ['1'] }),
  position: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: ['1'] }),
  ),
  translationText: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['France'] })),
}).annotate({ description: 'This object is used by LOV apis' })

export type BeezUPCommonListOfValueItem = Schema.Schema.Type<
  typeof BeezUPCommonListOfValueItemSchema
>

export const BeezUPCommonMarketplaceAccountIdSchema = Schema.Number.check(
  Schema.isInt32(),
).annotate({
  description:
    'The marketplace account identifier in BeezUP. This account identifier is based on your api settings.',
  jsonSchemaExamples: ['1234'],
})

export type BeezUPCommonMarketplaceAccountId = Schema.Schema.Type<
  typeof BeezUPCommonMarketplaceAccountIdSchema
>

export const BeezUPCommonMarketplaceBusinessCodeSchema = Schema.String.annotate({
  description:
    'In an marketplace technical code like CDiscount you can have several marketplaces like GO SPORT, etc. We identify them by a business code.',
  jsonSchemaExamples: ['GOSPORT'],
})

export type BeezUPCommonMarketplaceBusinessCode = Schema.Schema.Type<
  typeof BeezUPCommonMarketplaceBusinessCodeSchema
>

export const BeezUPCommonMarketplaceTechnicalCodeSchema = Schema.String.annotate({
  description: 'The technical code of the marketplace.',
  jsonSchemaExamples: ['Amazon'],
})

export type BeezUPCommonMarketplaceTechnicalCode = Schema.Schema.Type<
  typeof BeezUPCommonMarketplaceTechnicalCodeSchema
>

export const BeezUPCommonPageNumberSchema = Schema.Number.check(
  Schema.isInt32(),
  Schema.isGreaterThanOrEqualTo(1),
)
  .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
  .annotate({ description: 'Indicates the page number', jsonSchemaExamples: ['1'] })

export type BeezUPCommonPageNumber = Schema.Schema.Type<typeof BeezUPCommonPageNumberSchema>

export const BeezUPCommonPageSizeSchema = Schema.Number.check(
  Schema.isInt32(),
  Schema.isGreaterThanOrEqualTo(25),
  Schema.isLessThanOrEqualTo(100),
)
  .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
  .annotate({ description: 'Indicate the item count per page', jsonSchemaExamples: ['100'] })

export type BeezUPCommonPageSize = Schema.Schema.Type<typeof BeezUPCommonPageSizeSchema>

export const BeezUPCommonPaginationResultLinksSchema = Schema.Struct({
  first: BeezUPCommonLink3Schema,
  last: BeezUPCommonLink3Schema,
  next: Schema.optionalKey(BeezUPCommonLink3Schema),
  previous: Schema.optionalKey(BeezUPCommonLink3Schema),
}).annotate({ description: "The navigation links 'first', 'last', 'next', 'previous'" })

export type BeezUPCommonPaginationResultLinks = Schema.Schema.Type<
  typeof BeezUPCommonPaginationResultLinksSchema
>

export const BeezUPCommonPaginationResultSchema = Schema.Struct({
  entryCount: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'The entry count currently returned',
    jsonSchemaExamples: ['25'],
  }),
  links: BeezUPCommonPaginationResultLinksSchema,
  pageCount: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'The page count',
    jsonSchemaExamples: ['38'],
  }),
  totalEntryCount: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'The total entry count',
    jsonSchemaExamples: ['943'],
  }),
}).annotate({
  jsonSchemaExamples: [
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
})

export type BeezUPCommonPaginationResult = Schema.Schema.Type<
  typeof BeezUPCommonPaginationResultSchema
>

export const BeezUPCommonProductBasicInfoSchema = Schema.Struct({
  productExists: Schema.Boolean.annotate({
    description: 'Indicates if the product still exists in your catalog',
    jsonSchemaExamples: ['true'],
  }),
  productId: Schema.String.check(
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({
    description: 'The product identifier',
    jsonSchemaExamples: ['00000000-0000-0000-0000-000000000000'],
  }),
  productImageUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The product image Url',
      jsonSchemaExamples: [
        'http://i2.cdscdn.com/pdt2/3/9/0/1/550x550/hai6901018043390/rw/haier-b20fwrss-refrigerateur-americain.jpg',
      ],
    }),
  ),
  productSku: Schema.String.annotate({
    description: 'The product SKU',
    jsonSchemaExamples: ['SKU1234'],
  }),
  productTitle: Schema.String.annotate({
    description: 'The product tile',
    jsonSchemaExamples: ['My supert product'],
  }),
}).annotate({ description: 'The basic information related to a product' })

export type BeezUPCommonProductBasicInfo = Schema.Schema.Type<
  typeof BeezUPCommonProductBasicInfoSchema
>

export const BeezUPCommonProductIdSchema = Schema.String.check(
  Schema.isPattern(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  ),
).annotate({
  description: 'The product identifier',
  jsonSchemaExamples: ['578419df-1bbf-41a6-96fa-862e42182b67'],
})

export type BeezUPCommonProductId = Schema.Schema.Type<typeof BeezUPCommonProductIdSchema>

export const BeezUPCommonStoreIdSchema = Schema.String.check(
  Schema.isPattern(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  ),
).annotate({
  description: 'The store identifier',
  jsonSchemaExamples: ['64f43358-63a1-47f7-97ec-0301fc39956b'],
})

export type BeezUPCommonStoreId = Schema.Schema.Type<typeof BeezUPCommonStoreIdSchema>

export const BeezUPCommonUserIdSchema = Schema.String.check(
  Schema.isPattern(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  ),
).annotate({
  description: 'The user identifier',
  jsonSchemaExamples: ['8a7fbdec-9e71-472e-9974-27d5c1d57cf8'],
})

export type BeezUPCommonUserId = Schema.Schema.Type<typeof BeezUPCommonUserIdSchema>

export const HttpMethodSchema = Schema.Literals(['GET', 'POST', 'PATCH', 'DELETE', 'PUT', 'HEAD'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('GET')))
  .annotate({
    description: 'Indicate the http method to use on this link',
    jsonSchemaExamples: ['GET'],
  })

export type HttpMethod = Schema.Schema.Type<typeof HttpMethodSchema>

export const LOVLink3Schema = Schema.Struct({
  href: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'Indicate the uri to the list of value',
    jsonSchemaExamples: ['/merchant/lov/v1/Go2CultureName'],
  }),
  method: Schema.optionalKey(HttpMethodSchema),
}).annotate({ description: 'Describe the way you have to follow to get access to the LOV' })

export type LOVLink3 = Schema.Schema.Type<typeof LOVLink3Schema>

export const AccountIdSchema = Schema.Number.check(Schema.isInt32()).annotate({
  description:
    'The marketplace account identifier in BeezUP. This account identifier is based on your api settings.',
  jsonSchemaExamples: ['1234'],
})

export type AccountId = Schema.Schema.Type<typeof AccountIdSchema>

export const AccountingEmailsSchema = Schema.Array(BeezUPCommonEmailSchema).annotate({
  description: 'Your company accounting emails',
  jsonSchemaExamples: [['myaccountemail@mysupercompany.com']],
})

export type AccountingEmails = Schema.Schema.Type<typeof AccountingEmailsSchema>

export const AddressSchema = Schema.String.annotate({
  description: 'Your address',
  jsonSchemaExamples: ['21 jump street'],
})

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const CitySchema = Schema.String.annotate({
  description: 'Your address city',
  jsonSchemaExamples: ['New-York'],
})

export type City = Schema.Schema.Type<typeof CitySchema>

export const CompanySchema = Schema.String.annotate({
  description: 'Your company name',
  jsonSchemaExamples: ['My super company'],
})

export type Company = Schema.Schema.Type<typeof CompanySchema>

export const PostalCodeSchema = Schema.String.annotate({
  description: 'Your address postal code',
  jsonSchemaExamples: ['13014'],
})

export type PostalCode = Schema.Schema.Type<typeof PostalCodeSchema>

export const VatNumberSchema = Schema.String.annotate({
  description:
    'Your company VATNumber. Used for french company. This number is checked with official web service before being saved.',
  jsonSchemaExamples: ['1234567890'],
})

export type VatNumber = Schema.Schema.Type<typeof VatNumberSchema>

export const CompanyInfoSchema = Schema.Struct({
  accountingEmails: Schema.optionalKey(AccountingEmailsSchema),
  address: AddressSchema,
  city: CitySchema,
  company: CompanySchema,
  countryIsoCodeAlpha3: BeezUPCommonCountryIsoCodeAlpha3Schema,
  postalCode: PostalCodeSchema,
  vatNumber: Schema.optionalKey(VatNumberSchema),
})

export type CompanyInfo = Schema.Schema.Type<typeof CompanyInfoSchema>

export const LinksActivateUserAccountLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [{ href: '/v2/user/customer/account/activate', method: 'POST' }],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksActivateUserAccountLink = Schema.Schema.Type<
  typeof LinksActivateUserAccountLinkSchema
>

export const LinksChangeEmailLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [{ href: '/v2/user/customer/account/changeEmail', method: 'POST' }],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksChangeEmailLink = Schema.Schema.Type<typeof LinksChangeEmailLinkSchema>

export const LinksChangePasswordLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [{ href: '/v2/user/customer/account/changePassword', method: 'POST' }],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksChangePasswordLink = Schema.Schema.Type<typeof LinksChangePasswordLinkSchema>

export const LinksGetCreditCardInfoLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [{ href: '/v2/user/customer/account/creditCardInfo', method: 'GET' }],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetCreditCardInfoLink = Schema.Schema.Type<typeof LinksGetCreditCardInfoLinkSchema>

export const LinksGetProfilePictureInfoLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [{ href: '/v2/user/customer/account/profilePictureInfo', method: 'GET' }],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetProfilePictureInfoLink = Schema.Schema.Type<
  typeof LinksGetProfilePictureInfoLinkSchema
>

export const LinksSaveCompanyInfoLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [{ href: '/v2/user/customer/account/companyInfo', method: 'PUT' }],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksSaveCompanyInfoLink = Schema.Schema.Type<typeof LinksSaveCompanyInfoLinkSchema>

export const LinksSaveCreditCardInfoLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [{ href: '/v2/user/customer/account/creditCardInfo', method: 'PUT' }],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksSaveCreditCardInfoLink = Schema.Schema.Type<
  typeof LinksSaveCreditCardInfoLinkSchema
>

export const LinksSavePersonalInfoLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [{ href: '/v2/user/customer/account/personalInfo', method: 'PUT' }],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksSavePersonalInfoLink = Schema.Schema.Type<typeof LinksSavePersonalInfoLinkSchema>

export const LinksSaveProfilePictureInfoLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [{ href: '/v2/user/customer/account/profilePictureInfo', method: 'PUT' }],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksSaveProfilePictureInfoLink = Schema.Schema.Type<
  typeof LinksSaveProfilePictureInfoLinkSchema
>

export const LinksGetUserAccountInfoLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [{ href: '/v2/user/customer/account', method: 'GET' }],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetUserAccountInfoLink = Schema.Schema.Type<
  typeof LinksGetUserAccountInfoLinkSchema
>

export const AccountInfoLinksSchema = Schema.Struct({
  activateUserAccount: Schema.optionalKey(LinksActivateUserAccountLinkSchema),
  changeEmail: LinksChangeEmailLinkSchema,
  changePassword: LinksChangePasswordLinkSchema,
  getCreditCardInfo: LinksGetCreditCardInfoLinkSchema,
  getProfilePictureInfo: LinksGetProfilePictureInfoLinkSchema,
  saveCompanyInfo: LinksSaveCompanyInfoLinkSchema,
  saveCreditCardInfo: LinksSaveCreditCardInfoLinkSchema,
  savePersonalInfo: LinksSavePersonalInfoLinkSchema,
  saveProfilePictureInfo: LinksSaveProfilePictureInfoLinkSchema,
  self: LinksGetUserAccountInfoLinkSchema,
}).annotate({ description: 'The different actions you can make on this account' })

export type AccountInfoLinks = Schema.Schema.Type<typeof AccountInfoLinksSchema>

export const BeezUPTimeZoneIdSchema = Schema.Number.check(Schema.isInt32()).annotate({
  description: 'The time zone identifier based on the list of values /v2/user/lov/BeezUPTimeZone',
  jsonSchemaExamples: ['79'],
})

export type BeezUPTimeZoneId = Schema.Schema.Type<typeof BeezUPTimeZoneIdSchema>

export const FirstNameSchema = Schema.String.annotate({
  description: 'Your first name',
  jsonSchemaExamples: ['Paul'],
})

export type FirstName = Schema.Schema.Type<typeof FirstNameSchema>

export const LastNameSchema = Schema.String.annotate({
  description: 'Your last name',
  jsonSchemaExamples: ['Simon'],
})

export type LastName = Schema.Schema.Type<typeof LastNameSchema>

export const PhoneNumberSchema = Schema.String.annotate({
  description: 'Your phone number',
  jsonSchemaExamples: ['5551234'],
})

export type PhoneNumber = Schema.Schema.Type<typeof PhoneNumberSchema>

export const WhatIDoSchema = Schema.String.annotate({
  description: 'Your role in your company',
  jsonSchemaExamples: ["I'm the Manager on this company"],
})

export type WhatIDo = Schema.Schema.Type<typeof WhatIDoSchema>

export const PersonalInfoSchema = Schema.Struct({
  beezUPTimeZoneId: BeezUPTimeZoneIdSchema,
  firstName: FirstNameSchema,
  lastName: LastNameSchema,
  phoneNumber: PhoneNumberSchema,
  whatIDo: Schema.optionalKey(WhatIDoSchema),
})

export type PersonalInfo = Schema.Schema.Type<typeof PersonalInfoSchema>

export const ProfilePictureUrlSchema = Schema.String.check(
  Schema.isPattern(/^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/),
).annotate({
  description: 'Indicate the url of your picture profil',
  jsonSchemaExamples: [
    'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Marlon_Brando_%28cropped%29.jpg/220px-Marlon_Brando_%28cropped%29.jpg',
  ],
})

export type ProfilePictureUrl = Schema.Schema.Type<typeof ProfilePictureUrlSchema>

export const AccountStatusSchema = Schema.Literals([
  'Active',
  'SystemBlocked',
  'UserBlocked',
  'NotActivated',
]).annotate({
  description:
    'The account status\n* Active:  When the account is active\n* SystemBlocked:  When all stores on the account are blocked by the system\n* UserBlocked: When all stores on the account are blocked on GO not on the system\n* NotActivated: When the email is not verified\n',
  jsonSchemaExamples: ['Active'],
})

export type AccountStatus = Schema.Schema.Type<typeof AccountStatusSchema>

export const AccountInfoSchema = Schema.Struct({
  commercialOwnerEmail: Schema.optionalKey(BeezUPCommonEmailSchema),
  companyInfo: Schema.optionalKey(CompanyInfoSchema),
  email: BeezUPCommonEmailSchema,
  info: Schema.optionalKey(BeezUPCommonInfoSummariesSchema),
  links: AccountInfoLinksSchema,
  personalInfo: Schema.optionalKey(PersonalInfoSchema),
  profilePictureUrl: Schema.optionalKey(ProfilePictureUrlSchema),
  status: AccountStatusSchema,
  userId: BeezUPCommonUserIdSchema,
})

export type AccountInfo = Schema.Schema.Type<typeof AccountInfoSchema>

export const LinksGetPublicationsLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      { href: '/v2/user/marketplaces/channelcatalogs/publications/Amazon/123/history' },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetPublicationsLink = Schema.Schema.Type<typeof LinksGetPublicationsLinkSchema>

export const AccountPublicationsLinksSchema = Schema.Struct({
  self: LinksGetPublicationsLinkSchema,
})

export type AccountPublicationsLinks = Schema.Schema.Type<typeof AccountPublicationsLinksSchema>

export const FeedTypeSchema = Schema.Literals([
  'Products',
  'Inventory',
  'Pricing',
  'Images',
  'Relationships',
  'Unpublish',
  'Offers',
]).annotate({ description: 'The Feed Type', jsonSchemaExamples: ['Offers'] })

export type FeedType = Schema.Schema.Type<typeof FeedTypeSchema>

export const PublicationFeedReportingSchema = Schema.Struct({
  completed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the publication is completed or not',
      jsonSchemaExamples: ['true'],
    }),
  ),
  endUtcDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The feed publication end time (UTC timezone)',
      jsonSchemaExamples: ['2016-02-13T12:02:00Z'],
    }),
  ),
  errorMessage: Schema.optionalKey(
    Schema.String.annotate({ description: 'The error message', jsonSchemaExamples: [''] }),
  ),
  exportedProducts: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The product count downloaded from BeezUP Export',
      jsonSchemaExamples: ['10142'],
    }),
  ),
  failedItems: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The item count (products or offers) the marketplace flagged as failed',
      jsonSchemaExamples: ['1'],
    }),
  ),
  feedType: FeedTypeSchema,
  htmlReportGenerationErrorMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The error message if the Html Report generation failed',
      jsonSchemaExamples: ['Example error message'],
    }),
  ),
  htmlReportUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The Url for the Html Report generated',
      jsonSchemaExamples: ['http://www.myreporthtml.com'],
    }),
  ),
  processingStatus: Schema.String.annotate({
    description: 'The processing status',
    jsonSchemaExamples: ['Done'],
  }),
  publishedItems: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The item count (products or offers) the marketplace flagged as successful',
      jsonSchemaExamples: ['10041'],
    }),
  ),
  publishedItemsWithWarning: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The item count (products or offers) the marketplace flagged as successful with warnings',
      jsonSchemaExamples: ['123'],
    }),
  ),
  startUtcDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The feed publication start time (UTC timezone)',
    jsonSchemaExamples: ['2016-02-13T12:01:11Z'],
  }),
  transmittedItems: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The item count (products or offers) sent to the marketplace',
      jsonSchemaExamples: ['10042'],
    }),
  ),
}).annotate({ description: 'Publication feed reporting' })

export type PublicationFeedReporting = Schema.Schema.Type<typeof PublicationFeedReportingSchema>

export const PublicationTypeSchema = Schema.Literals([
  'PublishProducts',
  'PublishOffers',
  'Unpublish',
]).annotate({ description: 'The Publication Type', jsonSchemaExamples: ['PublishOffers'] })

export type PublicationType = Schema.Schema.Type<typeof PublicationTypeSchema>

export const PublicationReportingSchema = Schema.Struct({
  feeds: Schema.Array(PublicationFeedReportingSchema).annotate({
    description: 'The feeds that were published',
    jsonSchemaExamples: [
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
  publicationType: PublicationTypeSchema,
}).annotate({ description: 'Model for a publication reporting, can have multiple feeds' })

export type PublicationReporting = Schema.Schema.Type<typeof PublicationReportingSchema>

export const AccountPublicationsSchema = Schema.Struct({
  links: AccountPublicationsLinksSchema,
  publications: Schema.Array(PublicationReportingSchema).annotate({
    description: 'The recent publications for the requested account',
    jsonSchemaExamples: [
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
}).annotate({ description: 'The publication history for an account' })

export type AccountPublications = Schema.Schema.Type<typeof AccountPublicationsSchema>

export const AccountSynchronizationSchema = Schema.Struct({
  accountId: AccountIdSchema,
  completedHarvestSynchroUtcDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  marketplaceBusinessCode: BeezUPCommonMarketplaceBusinessCodeSchema,
  marketplaceTechnicalCode: BeezUPCommonMarketplaceTechnicalCodeSchema,
})

export type AccountSynchronization = Schema.Schema.Type<typeof AccountSynchronizationSchema>

export const AccountSynchronizationListSchema = Schema.Struct({
  accountSynchronizations: Schema.optionalKey(Schema.Array(AccountSynchronizationSchema)),
})

export type AccountSynchronizationList = Schema.Schema.Type<typeof AccountSynchronizationListSchema>

export const ActivateSubscriptionRequestSchema = Schema.Struct({
  recoverBeginPeriodOrderLastModificationUtcDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'If set, the date must be in the past the subscription will recover existing orders using the begin period order last modification date. If not set then you will receive new/updated orders in real-time.',
    }),
  ),
  recoverEndPeriodOrderLastModificationUtcDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'If end period set, first the date must be in the past, the subscription will recover existing orders using the begin and the end period order last modification date. \nIf end period is not set and the begin period is set, then you will recover existing orders from the past using the begin period last modification date and after than you will continue to receive new/updated orders in real-time.\nIf begin/end period are not set then you will receive new/updated orders in real-time.\nREMARK: The begin period is required if the end period is fulfilled.\nREMARK: If the end period is order last modification date is indicated then once we have push all orders to your target url the subscription will be desactivated.',
    }),
  ),
})

export type ActivateSubscriptionRequest = Schema.Schema.Type<
  typeof ActivateSubscriptionRequestSchema
>

export const AddChannelCatalogRequestSchema = Schema.Struct({
  channelId: BeezUPCommonChannelIdSchema,
  storeId: BeezUPCommonStoreIdSchema,
})

export type AddChannelCatalogRequest = Schema.Schema.Type<typeof AddChannelCatalogRequestSchema>

export const AnalyticsProductColumnFilterOperatorNameSchema = Schema.String.annotate({
  description: 'Indicate the operator you want to apply on the columnId',
})

export type AnalyticsProductColumnFilterOperatorName = Schema.Schema.Type<
  typeof AnalyticsProductColumnFilterOperatorNameSchema
>

export const AnalyticsProductColumnFilterSchema = Schema.Struct({
  operatorName: AnalyticsProductColumnFilterOperatorNameSchema,
  values: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Must be null if the operator is "IsNull" or "IsNotNull".\nCan contains multiple value in case of "InList" operator. Otherwise a single value is expected.\n',
      jsonSchemaExamples: [['My value']],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      '672644c7-5bd0-4e25-88c1-1f732bda5e4c': {
        operatorName: 'NumericalGreaterThan',
        values: ['100'],
      },
    },
  ],
})

export type AnalyticsProductColumnFilter = Schema.Schema.Type<
  typeof AnalyticsProductColumnFilterSchema
>

export const AdditionalAnalyticsProductColumnFiltersSchema = Schema.Record(
  Schema.String,
  AnalyticsProductColumnFilterSchema,
).annotate({
  description:
    "Describes a filter on a product's column.\nThe key is the column identifier of your catalog or a custom column.\n",
})

export type AdditionalAnalyticsProductColumnFilters = Schema.Schema.Type<
  typeof AdditionalAnalyticsProductColumnFiltersSchema
>

export const AlertEnabledSchema = Schema.Boolean.annotate({
  description: 'Is the alert enable ?',
  jsonSchemaExamples: ['true'],
})

export type AlertEnabled = Schema.Schema.Type<typeof AlertEnabledSchema>

export const AlertIdSchema = Schema.Number.check(Schema.isInt32()).annotate({
  description: 'Alert identifier',
  jsonSchemaExamples: ['8'],
})

export type AlertId = Schema.Schema.Type<typeof AlertIdSchema>

export const AlertNameSchema = Schema.String.annotate({
  description: 'The alert name',
  jsonSchemaExamples: ['NoImportSinceXDays'],
})

export type AlertName = Schema.Schema.Type<typeof AlertNameSchema>

export const AlertPropertyIdSchema = Schema.Number.check(Schema.isInt32()).annotate({
  description: 'The property identifier of the alert',
  jsonSchemaExamples: ['2'],
})

export type AlertPropertyId = Schema.Schema.Type<typeof AlertPropertyIdSchema>

export const AlertPropertyValueSchema = Schema.String.annotate({
  description: 'The property value',
  jsonSchemaExamples: ['2'],
})

export type AlertPropertyValue = Schema.Schema.Type<typeof AlertPropertyValueSchema>

export const LinksAnalyticsIndexLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [{ href: '/v2/user/analytics', method: 'GET' }],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksAnalyticsIndexLink = Schema.Schema.Type<typeof LinksAnalyticsIndexLinkSchema>

export const LinksGetTrackingStatusLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [{ href: '/v2/user/analytics/tracking/status', method: 'GET' }],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetTrackingStatusLink = Schema.Schema.Type<typeof LinksGetTrackingStatusLinkSchema>

export const AnalyticsIndexLinksSchema = Schema.Struct({
  self: LinksAnalyticsIndexLinkSchema,
  trackingStatus: Schema.optionalKey(LinksGetTrackingStatusLinkSchema),
})

export type AnalyticsIndexLinks = Schema.Schema.Type<typeof AnalyticsIndexLinksSchema>

export const AnalyticsIndexLovLinksSchema = Schema.Struct({
  analyticsNumericalProductColumnFilterOperatorNameLov: Schema.optionalKey(
    BeezUPCommonLOVLink3Schema,
  ),
  analyticsProductColumnFilterOperatorNameLov: Schema.optionalKey(BeezUPCommonLOVLink3Schema),
  analyticsStringProductColumnFilterOperatorNameLov: Schema.optionalKey(BeezUPCommonLOVLink3Schema),
  performanceIndicatorFilterOperatorNameLov: Schema.optionalKey(BeezUPCommonLOVLink3Schema),
  performanceIndicatorFormulaOperatorNameLov: Schema.optionalKey(BeezUPCommonLOVLink3Schema),
  performanceIndicatorFormulaParameterTypeLov: Schema.optionalKey(BeezUPCommonLOVLink3Schema),
  performanceIndicatorTypeForReportsByCategoryLov: Schema.optionalKey(BeezUPCommonLOVLink3Schema),
  performanceIndicatorTypeForReportsByChannelLov: Schema.optionalKey(BeezUPCommonLOVLink3Schema),
  performanceIndicatorTypeForReportsByProductLov: Schema.optionalKey(BeezUPCommonLOVLink3Schema),
  performanceIndicatorTypeLov: Schema.optionalKey(BeezUPCommonLOVLink3Schema),
  storeOptimisationRuleExecutionStatusLov: Schema.optionalKey(BeezUPCommonLOVLink3Schema),
})

export type AnalyticsIndexLovLinks = Schema.Schema.Type<typeof AnalyticsIndexLovLinksSchema>

export const LinksOptimiseLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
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
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksOptimiseLink = Schema.Schema.Type<typeof LinksOptimiseLinkSchema>

export const LinksOptimiseAllLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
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
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksOptimiseAllLink = Schema.Schema.Type<typeof LinksOptimiseAllLinkSchema>

export const LinksOptimiseByCategoryLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/analytics/8f95eb1a-3691-4750-950d-a13c4a8a9bcc/optimisations/byCategory/4c376178-25b4-4656-a86e-e3bd3a25b139/enable',
        method: 'POST',
        parameters: {
          request: { in: 'body', type: '​array', value: ['a2d38563-50f0-43f1-be2b-b16e7ec4f007'] },
        },
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksOptimiseByCategoryLink = Schema.Schema.Type<
  typeof LinksOptimiseByCategoryLinkSchema
>

export const LinksOptimiseByChannelLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/analytics/8f95eb1a-3691-4750-950d-a13c4a8a9bcc/optimisations/byChannel/a2d38563-50f0-43f1-be2b-b16e7ec4f007/enable',
        method: 'POST',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksOptimiseByChannelLink = Schema.Schema.Type<typeof LinksOptimiseByChannelLinkSchema>

export const LinksOptimiseByProductLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/analytics/8f95eb1a-3691-4750-950d-a13c4a8a9bcc/optimisations/byProduct/6d469a54-8426-4855-abc2-9e062e2056b9/enable',
        method: 'POST',
        parameters: {
          request: { in: 'body', type: '​array', value: ['a2d38563-50f0-43f1-be2b-b16e7ec4f007'] },
        },
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksOptimiseByProductLink = Schema.Schema.Type<typeof LinksOptimiseByProductLinkSchema>

export const LinksGetStoreReportByCategoryLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/analytics/8f95eb1a-3691-4750-950d-a13c4a8a9bcc/reports/bycategory',
        method: 'POST',
        parameters: { request: { in: 'body', schema: 'reportByCategoryRequest', type: 'object' } },
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetStoreReportByCategoryLink = Schema.Schema.Type<
  typeof LinksGetStoreReportByCategoryLinkSchema
>

export const LinksGetStoreReportByChannelLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/analytics/8f95eb1a-3691-4750-950d-a13c4a8a9bcc/reports/bychannel',
        method: 'POST',
        parameters: { request: { in: 'body', schema: 'reportByChannelRequest', type: 'object' } },
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetStoreReportByChannelLink = Schema.Schema.Type<
  typeof LinksGetStoreReportByChannelLinkSchema
>

export const LinksGetStoreReportByDayLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/analytics/8f95eb1a-3691-4750-950d-a13c4a8a9bcc/reports/byday',
        method: 'POST',
        parameters: { request: { in: 'body', schema: 'reportByDayRequest', type: 'object' } },
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetStoreReportByDayLink = Schema.Schema.Type<
  typeof LinksGetStoreReportByDayLinkSchema
>

export const LinksGetStoreReportByProductLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/analytics/8f95eb1a-3691-4750-950d-a13c4a8a9bcc/reports/byproduct',
        method: 'POST',
        parameters: { request: { in: 'body', schema: 'reportByProductRequest', type: 'object' } },
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetStoreReportByProductLink = Schema.Schema.Type<
  typeof LinksGetStoreReportByProductLinkSchema
>

export const LinksGetReportFiltersLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/analytics/8f95eb1a-3691-4750-950d-a13c4a8a9bcc/reports/filters',
        method: 'GET',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetReportFiltersLink = Schema.Schema.Type<typeof LinksGetReportFiltersLinkSchema>

export const LinksGetRulesLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      { href: '/v2/user/analytics/10af9486-e28e-47ab-b045-e13e4acd55c3/rules', method: 'GET' },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetRulesLink = Schema.Schema.Type<typeof LinksGetRulesLinkSchema>

export const LinksGetStoreTrackedClicksLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/analytics/8f95eb1a-3691-4750-950d-a13c4a8a9bcc/tracking/clicks',
        method: 'GET',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetStoreTrackedClicksLink = Schema.Schema.Type<
  typeof LinksGetStoreTrackedClicksLinkSchema
>

export const LinksGetStoreTrackedExternalOrdersLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/analytics/8f95eb1a-3691-4750-950d-a13c4a8a9bcc/tracking/externalorders',
        method: 'GET',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetStoreTrackedExternalOrdersLink = Schema.Schema.Type<
  typeof LinksGetStoreTrackedExternalOrdersLinkSchema
>

export const LinksGetStoreTrackedOrdersLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/analytics/8f95eb1a-3691-4750-950d-a13c4a8a9bcc/tracking/orders',
        method: 'GET',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetStoreTrackedOrdersLink = Schema.Schema.Type<
  typeof LinksGetStoreTrackedOrdersLinkSchema
>

export const LinksGetStoreTrackingStatusLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/analytics/8f95eb1a-3691-4750-950d-a13c4a8a9bcc/tracking/status',
        method: 'GET',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetStoreTrackingStatusLink = Schema.Schema.Type<
  typeof LinksGetStoreTrackingStatusLinkSchema
>

export const AnalyticsStoreIndexLinksSchema = Schema.Struct({
  optimise: Schema.optionalKey(LinksOptimiseLinkSchema),
  optimiseAll: Schema.optionalKey(LinksOptimiseAllLinkSchema),
  optimiseByCategory: Schema.optionalKey(LinksOptimiseByCategoryLinkSchema),
  optimiseByChannel: Schema.optionalKey(LinksOptimiseByChannelLinkSchema),
  optimiseByProduct: Schema.optionalKey(LinksOptimiseByProductLinkSchema),
  reportByCategory: Schema.optionalKey(LinksGetStoreReportByCategoryLinkSchema),
  reportByChannel: Schema.optionalKey(LinksGetStoreReportByChannelLinkSchema),
  reportByDay: Schema.optionalKey(LinksGetStoreReportByDayLinkSchema),
  reportByProduct: Schema.optionalKey(LinksGetStoreReportByProductLinkSchema),
  reportFilters: LinksGetReportFiltersLinkSchema,
  rules: Schema.optionalKey(LinksGetRulesLinkSchema),
  self: LinksAnalyticsIndexLinkSchema,
  trackedClicks: LinksGetStoreTrackedClicksLinkSchema,
  trackedExternalOrders: Schema.optionalKey(LinksGetStoreTrackedExternalOrdersLinkSchema),
  trackedOrders: LinksGetStoreTrackedOrdersLinkSchema,
  trackingStatus: LinksGetStoreTrackingStatusLinkSchema,
})

export type AnalyticsStoreIndexLinks = Schema.Schema.Type<typeof AnalyticsStoreIndexLinksSchema>

export const AnalyticsStoreIndexSchema = Schema.Struct({ links: AnalyticsStoreIndexLinksSchema })

export type AnalyticsStoreIndex = Schema.Schema.Type<typeof AnalyticsStoreIndexSchema>

export const AnalyticsIndexSchema = Schema.Struct({
  links: AnalyticsIndexLinksSchema,
  lovLinks: Schema.optionalKey(AnalyticsIndexLovLinksSchema),
  stores: Schema.Array(AnalyticsStoreIndexSchema),
}).annotate({ description: 'The Analytics API operation index.' })

export type AnalyticsIndex = Schema.Schema.Type<typeof AnalyticsIndexSchema>

export const AnalyticsProductColumnFiltersSchema = Schema.Struct({
  additionalAnalyticsProductColumnFilters: Schema.optionalKey(
    AdditionalAnalyticsProductColumnFiltersSchema,
  ),
  sku: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The product sku filter',
      jsonSchemaExamples: ['M1234'],
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The product title filter',
      jsonSchemaExamples: ['Refrigérateur'],
    }),
  ),
})

export type AnalyticsProductColumnFilters = Schema.Schema.Type<
  typeof AnalyticsProductColumnFiltersSchema
>

export const ApiCredentialSchema = Schema.Struct({
  primaryToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The primary token to be used in the next call in the user scope API',
      jsonSchemaExamples: ['3b22980d8d1143c6ba7adf4e55b9a153'],
    }),
  ),
  productName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The product name related to this credential',
      jsonSchemaExamples: ['UserAPI'],
    }),
  ),
  secondaryToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The secondary token. Could be usefull if you want to share your access with someone else.',
      jsonSchemaExamples: ['162ae17fd52044c38cce3388ea5b0c91'],
    }),
  ),
}).annotate({ description: 'Your api credential' })

export type ApiCredential = Schema.Schema.Type<typeof ApiCredentialSchema>

export const ApiCredentialsSchema = Schema.Struct({
  credentials: Schema.optionalKey(
    Schema.Array(ApiCredentialSchema).annotate({
      description: 'Your API credential list',
      jsonSchemaExamples: [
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
})

export type ApiCredentials = Schema.Schema.Type<typeof ApiCredentialsSchema>

export const CompareOptionsSchema = Schema.Literals([
  'None',
  'IgnoreCase',
  'IgnoreNonSpace',
  'IgnoreSymbols',
  'OrdinalIgnoreCase',
  'StringSort',
  'Ordinal',
])
  .pipe(Schema.withDecodingDefault(Effect.succeed('None')))
  .annotate({
    description: 'Indicate how the product sku are compared for the duplication check.',
    jsonSchemaExamples: ['IgnoreCase'],
  })

export type CompareOptions = Schema.Schema.Type<typeof CompareOptionsSchema>

export const DuplicateProductValueStrategySchema = Schema.Literals([
  'None',
  'SkipAllDuplicateProducts',
  'KeepFirstDuplicateProductOnly',
  'FailImportationIfAnyDuplicateProduct',
])
  .pipe(Schema.withDecodingDefault(Effect.succeed('None')))
  .annotate({
    description: 'Indicate the duplicate product sku strategy.',
    jsonSchemaExamples: ['KeepFirstDuplicateProductOnly'],
  })

export type DuplicateProductValueStrategy = Schema.Schema.Type<
  typeof DuplicateProductValueStrategySchema
>

export const DuplicateProductValueConfigurationSchema = Schema.Struct({
  compareOptions: CompareOptionsSchema,
  strategy: DuplicateProductValueStrategySchema,
}).annotate({ description: 'Describe how you want to manage the duplication of the product value' })

export type DuplicateProductValueConfiguration = Schema.Schema.Type<
  typeof DuplicateProductValueConfigurationSchema
>

export const CompressionFormatStrategySchema = Schema.Literals([
  'None',
  'Zip',
  'TarGz',
  'Gzip',
  'Bzip2',
  'Rar',
]).annotate({ description: 'Indicate the compression type', jsonSchemaExamples: ['None'] })

export type CompressionFormatStrategy = Schema.Schema.Type<typeof CompressionFormatStrategySchema>

export const CredentialSchema = Schema.Struct({
  password: Schema.optionalKey(
    Schema.String.annotate({ description: 'The password', jsonSchemaExamples: ['MyPassword'] }),
  ),
  userName: Schema.String.annotate({
    description: 'The user name',
    jsonSchemaExamples: ['MyLogin'],
  }),
}).annotate({ description: 'Provides the credentials' })

export type Credential = Schema.Schema.Type<typeof CredentialSchema>

export const DownloadCatalogStrategySchema = Schema.Literals([
  'SimpleUri',
  'FtpLatest',
  'Sftp',
  'SftpLatest',
  'Ftps',
  'FtpsLatest',
  'Local',
]).annotate({
  description: 'Indicate the download strategy (simple uri, ftps, ftplatest file, etc...)',
  jsonSchemaExamples: ['SimpleUri'],
})

export type DownloadCatalogStrategy = Schema.Schema.Type<typeof DownloadCatalogStrategySchema>

export const InputFileFetchConfigurationSchema = Schema.Struct({
  compressedRelativePath: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Indicate the relative path in the compressed file',
      jsonSchemaExamples: ['folder/file.xxx'],
    }),
  ),
  compressionFormatStrategy: Schema.optionalKey(CompressionFormatStrategySchema),
  credential: Schema.optionalKey(CredentialSchema),
  downloadCatalogStrategy: DownloadCatalogStrategySchema,
  downloadTimeout: Schema.Number.check(Schema.isInt32())
    .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
    .annotate({
      description: 'Indicate the download time out in second',
      jsonSchemaExamples: ['360'],
    }),
  uri: Schema.String.annotate({
    description: 'Indicate the Uri of the file. (http, https, ftp, ftps, sftp are allowed)',
    jsonSchemaExamples: ['http://www.mywebsite.com/mycatalog.csv'],
  }),
}).annotate({ description: 'Describe the way to download the file' })

export type InputFileFetchConfiguration = Schema.Schema.Type<
  typeof InputFileFetchConfigurationSchema
>

export const CsvSeparatorSchema = Schema.String.pipe(
  Schema.withDecodingDefault(Effect.succeed(';')),
).annotate({
  description: 'Indicate the separator of the values in the CSV file. Generally ";"',
  jsonSchemaExamples: [';'],
})

export type CsvSeparator = Schema.Schema.Type<typeof CsvSeparatorSchema>

export const InputFileReadCsvConfigurationSchema = Schema.Struct({
  csvSeparator: CsvSeparatorSchema,
  csvTextQualifier: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('"'))).annotate({
    description: 'Indicate the text qualifier of the CSV file. Generally the value is "',
    jsonSchemaExamples: ['"'],
  }),
  hasHeaderRecord: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Indicate if the csv file contains the column name at the first row',
    jsonSchemaExamples: ['true'],
  }),
  ignoreHeaderRecord: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description: 'Indicate if the importation should not use the csv column name from the file',
    jsonSchemaExamples: ['true'],
  }),
}).annotate({ description: 'The CSV file description' })

export type InputFileReadCsvConfiguration = Schema.Schema.Type<
  typeof InputFileReadCsvConfigurationSchema
>

export const FileFormatStrategySchema = Schema.Literals(['Unknown', 'Csv', 'Xml', 'Json']).annotate(
  { description: 'CSV or XML', jsonSchemaExamples: ['Csv'] },
)

export type FileFormatStrategy = Schema.Schema.Type<typeof FileFormatStrategySchema>

export const InputFileReadXmlConfigurationSchema = Schema.Struct({
  flattenXmlChildElements: Schema.Boolean.annotate({
    description:
      'Indicate if the children xml nodes should be flatten with there parent to take in account the sub node values.',
    jsonSchemaExamples: ['true'],
  }),
  useXmlAttributes: Schema.Boolean.annotate({
    description:
      'Indicate if the importation should take in account the attribute in the xml nodes.',
    jsonSchemaExamples: ['true'],
  }),
}).annotate({ description: 'The XML file description' })

export type InputFileReadXmlConfiguration = Schema.Schema.Type<
  typeof InputFileReadXmlConfigurationSchema
>

export const InputFileReadConfigurationSchema = Schema.Struct({
  csvFileReadProperties: Schema.optionalKey(InputFileReadCsvConfigurationSchema),
  cultureName: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'The culture name of the file.  (i.e. fr-FR). If null then Invariant culture will be used.',
    jsonSchemaExamples: ['fr-FR'],
  }),
  encodingTypeName: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('UTF-8')),
  ).annotate({
    description: 'The encoding type. UTF-8 by default.',
    jsonSchemaExamples: ['UTF-8'],
  }),
  format: FileFormatStrategySchema,
  xmlFileReadProperties: Schema.optionalKey(InputFileReadXmlConfigurationSchema),
}).annotate({
  description:
    'Describe how to read the file. If FileFormatStrategy is CSV, csvFileReadProperties is required. Otherwise the xmlFileReadProperties is required.\n',
})

export type InputFileReadConfiguration = Schema.Schema.Type<typeof InputFileReadConfigurationSchema>

export const InputFileConfigurationSchema = Schema.Struct({
  fetch: InputFileFetchConfigurationSchema,
  fileNumber: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'The file number starting by 1',
    jsonSchemaExamples: ['1'],
  }),
  read: InputFileReadConfigurationSchema,
}).annotate({ description: 'Describe how to get and read a file' })

export type InputFileConfiguration = Schema.Schema.Type<typeof InputFileConfigurationSchema>

export const InputConfigurationSchema = Schema.Struct({
  files: Schema.Array(InputFileConfigurationSchema)
    .check(Schema.isMinLength(1))
    .annotate({ description: 'The list of files to get and read' }),
  transformFileUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'Can be null. Use to transform multiple files with an XSLT file.',
      jsonSchemaExamples: ['http://beezupblob.com/Mytransformation.xslt'],
    }),
  ),
}).annotate({ description: 'Describe the input configuration' })

export type InputConfiguration = Schema.Schema.Type<typeof InputConfigurationSchema>

export const SchedulingTypeSchema = Schema.Literals(['Schedule', 'Interval'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('Interval')))
  .annotate({
    description:
      'Indicate the scheduling type. Schedule or Interval. We recommand you to use interval for a better reporting.',
    jsonSchemaExamples: ['Schedule'],
  })

export type SchedulingType = Schema.Schema.Type<typeof SchedulingTypeSchema>

export const AutoImportConfigurationSchema = Schema.Struct({
  duplicateProductConfiguration: DuplicateProductValueConfigurationSchema,
  input: InputConfigurationSchema,
  inputConfiguredByUserId: BeezUPCommonUserIdSchema,
  pauseStatusChangedByUserId: Schema.optionalKey(BeezUPCommonUserIdSchema),
  pauseStatusChangedUtcDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Indicate when the pause status has changed in UTC date.',
      jsonSchemaExamples: ['2017-04-01T13:21:42Z'],
    }),
  ),
  paused: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Indicate if the auto import is in pause or not.',
    jsonSchemaExamples: ['false'],
  }),
  scheduledByUserId: Schema.optionalKey(BeezUPCommonUserIdSchema),
  schedulingLocalTimeZoneName: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('Romance Standard Time')),
  ).annotate({
    description:
      'Indicate the time zone name of the scheduling. If the scheduling type is "Schedule"',
    jsonSchemaExamples: ['Romance Standard Time'],
  }),
  schedulingType: SchedulingTypeSchema,
  schedulingValue: Schema.Array(Schema.String)
    .check(Schema.isMinLength(1))
    .annotate({
      description:
        'Indicate the scheduling value. If the scheduling type is Interval then the value will be a duration otherwise the values will be the time.',
      jsonSchemaExamples: [['21:00:00', '23:00:00', '08:30:00']],
    }),
})

export type AutoImportConfiguration = Schema.Schema.Type<typeof AutoImportConfigurationSchema>

export const LinksImportationActivateAutoImportLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/autoImport/activate',
        method: 'POST',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksImportationActivateAutoImportLink = Schema.Schema.Type<
  typeof LinksImportationActivateAutoImportLinkSchema
>

export const LinksAutoPauseAutoImportLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/autoImport/pause',
        method: 'POST',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksAutoPauseAutoImportLink = Schema.Schema.Type<
  typeof LinksAutoPauseAutoImportLinkSchema
>

export const LinksAutoResumeAutoImportLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/autoImport/resume',
        method: 'POST',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksAutoResumeAutoImportLink = Schema.Schema.Type<
  typeof LinksAutoResumeAutoImportLinkSchema
>

export const LinksAutoScheduleAutoImportLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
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
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksAutoScheduleAutoImportLink = Schema.Schema.Type<
  typeof LinksAutoScheduleAutoImportLinkSchema
>

export const LinksAutoConfigureAutoImportIntervalLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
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
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksAutoConfigureAutoImportIntervalLink = Schema.Schema.Type<
  typeof LinksAutoConfigureAutoImportIntervalLinkSchema
>

export const LinksAutoGetAutoImportConfigurationLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      { href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/autoImport', method: 'GET' },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksAutoGetAutoImportConfigurationLink = Schema.Schema.Type<
  typeof LinksAutoGetAutoImportConfigurationLinkSchema
>

export const LinksAutoStartAutoImportLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/autoImport/start',
        method: 'POST',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksAutoStartAutoImportLink = Schema.Schema.Type<
  typeof LinksAutoStartAutoImportLinkSchema
>

export const AutoImportConfigurationLinksSchema = Schema.Struct({
  activate: Schema.optionalKey(LinksImportationActivateAutoImportLinkSchema),
  pause: Schema.optionalKey(LinksAutoPauseAutoImportLinkSchema),
  resume: Schema.optionalKey(LinksAutoResumeAutoImportLinkSchema),
  schedule: Schema.optionalKey(LinksAutoScheduleAutoImportLinkSchema),
  scheduleInterval: Schema.optionalKey(LinksAutoConfigureAutoImportIntervalLinkSchema),
  self: LinksAutoGetAutoImportConfigurationLinkSchema,
  start: Schema.optionalKey(LinksAutoStartAutoImportLinkSchema),
})

export type AutoImportConfigurationLinks = Schema.Schema.Type<
  typeof AutoImportConfigurationLinksSchema
>

export const AutomaticTransitionSchema = Schema.Struct({
  accountId: AccountIdSchema,
  enabled: Schema.Boolean.annotate({ jsonSchemaExamples: ['false'] }),
  marketplaceTechnicalCode: BeezUPCommonMarketplaceTechnicalCodeSchema,
  orderStatusTransitionId: Schema.Number.check(Schema.isInt32()).annotate({
    jsonSchemaExamples: ['1234'],
  }),
})

export type AutomaticTransition = Schema.Schema.Type<typeof AutomaticTransitionSchema>

export const BeezUPOrderStatusSchema = Schema.String.annotate({
  description: 'BeezUP order status. Unified for all marketplaces.',
  jsonSchemaExamples: ['Shipped'],
})

export type BeezUPOrderStatus = Schema.Schema.Type<typeof BeezUPOrderStatusSchema>

export const BusinessOperationTypeSchema = Schema.String.annotate({
  jsonSchemaExamples: ['ShipOrder'],
})

export type BusinessOperationType = Schema.Schema.Type<typeof BusinessOperationTypeSchema>

export const LinksConfigureAutomaticTransitionsLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/marketplaces/orders/autoTransitions',
        method: 'POST',
        parameters: {
          request: { in: 'body', request: 'true', schema: 'configureAutomaticTransitionRequest' },
        },
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksConfigureAutomaticTransitionsLink = Schema.Schema.Type<
  typeof LinksConfigureAutomaticTransitionsLinkSchema
>

export const AutomaticTransitionInfoLinksSchema = Schema.Struct({
  configure: LinksConfigureAutomaticTransitionsLinkSchema,
})

export type AutomaticTransitionInfoLinks = Schema.Schema.Type<
  typeof AutomaticTransitionInfoLinksSchema
>

export const AutomaticTransitionInfoSchema = (() => {
  const M0 = AutomaticTransitionSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      beezUPOrderStatus: BeezUPOrderStatusSchema,
      businessOperationType: BusinessOperationTypeSchema,
      links: Schema.optionalKey(AutomaticTransitionInfoLinksSchema),
      marketplaceBusinessCode: BeezUPCommonMarketplaceBusinessCodeSchema,
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      ['marketplaceTechnicalCode', 'accountId', 'orderStatusTransitionId', 'enabled'].every(
        (key) => key in input,
      ),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type AutomaticTransitionInfo = Schema.Schema.Type<typeof AutomaticTransitionInfoSchema>

export const LinksGetAutomaticTransitionsLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [{ href: '/v2/user/marketplaces/orders/autoTransitions', method: 'GET' }],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetAutomaticTransitionsLink = Schema.Schema.Type<
  typeof LinksGetAutomaticTransitionsLinkSchema
>

export const AutomaticTransitionInfoListLinksSchema = Schema.Struct({
  configure: LinksConfigureAutomaticTransitionsLinkSchema,
  self: LinksGetAutomaticTransitionsLinkSchema,
})

export type AutomaticTransitionInfoListLinks = Schema.Schema.Type<
  typeof AutomaticTransitionInfoListLinksSchema
>

export const AutomaticTransitionInfoListSchema = Schema.Struct({
  automaticTransitionInfos: Schema.optionalKey(Schema.Array(AutomaticTransitionInfoSchema)),
  links: AutomaticTransitionInfoListLinksSchema,
})

export type AutomaticTransitionInfoList = Schema.Schema.Type<
  typeof AutomaticTransitionInfoListSchema
>

export const BeezUPOrderIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  description: 'The BeezUP Order identifier',
  jsonSchemaExamples: ['00000000000000000000000000000000000000000000000'],
})

export type BeezUPOrderId = Schema.Schema.Type<typeof BeezUPOrderIdSchema>

export const OrderIdentifierSchema = Schema.Struct({
  accountId: AccountIdSchema,
  beezUPOrderId: BeezUPOrderIdSchema,
  marketplaceTechnicalCode: BeezUPCommonMarketplaceTechnicalCodeSchema,
})

export type OrderIdentifier = Schema.Schema.Type<typeof OrderIdentifierSchema>

export const OrderOperationResponseSchema = Schema.Struct({
  errors: Schema.optionalKey(
    Schema.Array(BeezUPCommonUserErrorMessageSchema).annotate({ description: 'The error list' }),
  ),
  order: OrderIdentifierSchema,
  status: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Indicates the http status corresponding to the individual operation',
    jsonSchemaExamples: ['204'],
  }),
  success: Schema.Boolean.annotate({
    description: 'Indicates if the operation succeed or not',
    jsonSchemaExamples: ['true'],
  }),
}).annotate({ description: 'The response given by the batch operation for an order' })

export type OrderOperationResponse = Schema.Schema.Type<typeof OrderOperationResponseSchema>

export const BatchOrderOperationResponseSchema = Schema.Struct({
  operations: Schema.Array(OrderOperationResponseSchema),
}).annotate({ description: 'The response given by the batch operation' })

export type BatchOrderOperationResponse = Schema.Schema.Type<
  typeof BatchOrderOperationResponseSchema
>

export const CanBeTruncatedSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
).annotate({
  description:
    'If the size of the value is greater than the limit we can truncate the value instead of failing...',
  jsonSchemaExamples: ['false'],
})

export type CanBeTruncated = Schema.Schema.Type<typeof CanBeTruncatedSchema>

export const DisplayGroupNameSchema = Schema.String.annotate({
  description: 'Indicate the display group name where the column must be putted',
  jsonSchemaExamples: ['Category'],
})

export type DisplayGroupName = Schema.Schema.Type<typeof DisplayGroupNameSchema>

export const BeezUPColumnConfigurationSchema = Schema.Struct({
  beezUPColumnName: BeezUPCommonBeezUPColumnNameSchema,
  canBeTruncated: Schema.optionalKey(CanBeTruncatedSchema),
  columnDataType: Schema.optionalKey(BeezUPCommonColumnDataTypeSchema),
  columnImportance: BeezUPCommonColumnImportanceSchema,
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Describe the BeezUP column',
      jsonSchemaExamples: ['Use for big text, like description'],
    }),
  ),
  displayGroupName: DisplayGroupNameSchema,
  unique: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      '/!\\ ONLY AVAILABLE ON CATALOG COLUMN NOT ON CUSTOM COLUMNS!!\r\nIf true, an error happen at the second occurence of the same value for this column\r\nThis information will be used during the importation process and later for mapping proposal',
    jsonSchemaExamples: ['false'],
  }),
}).annotate({ description: 'Describe a BeezUP column' })

export type BeezUPColumnConfiguration = Schema.Schema.Type<typeof BeezUPColumnConfigurationSchema>

export const BeezUPMarketplaceAccountIdSchema = Schema.Number.check(Schema.isInt32()).annotate({
  description:
    'The marketplace account identifier in BeezUP. This account identifier is based on your api settings.',
  jsonSchemaExamples: ['1234'],
})

export type BeezUPMarketplaceAccountId = Schema.Schema.Type<typeof BeezUPMarketplaceAccountIdSchema>

export const BeezUPMarketplaceBusinessCodeSchema = Schema.String.annotate({
  description:
    'In an marketplace technical code like CDiscount you can have several marketplaces like GO SPORT, etc. We identify them by a business code.',
  jsonSchemaExamples: ['GOSPORT'],
})

export type BeezUPMarketplaceBusinessCode = Schema.Schema.Type<
  typeof BeezUPMarketplaceBusinessCodeSchema
>

export const BeezUPMarketplaceTechnicalCodeSchema = Schema.String.annotate({
  description: 'The technical code of the marketplace.',
  jsonSchemaExamples: ['Amazon'],
})

export type BeezUPMarketplaceTechnicalCode = Schema.Schema.Type<
  typeof BeezUPMarketplaceTechnicalCodeSchema
>

export const BeezUPOrderUUIDSchema = Schema.String.annotate({ description: 'beezUPOrderUUID' })

export type BeezUPOrderUUID = Schema.Schema.Type<typeof BeezUPOrderUUIDSchema>

export const BillingPeriodSchema = Schema.Struct({
  billingPeriodInMonth: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The billing period in month',
    jsonSchemaExamples: ['12'],
  }),
  discountPercentage: Schema.Number.annotate({
    description: 'The discount percentage related to this billing period',
    jsonSchemaExamples: ['20.0'],
  }),
})

export type BillingPeriod = Schema.Schema.Type<typeof BillingPeriodSchema>

export const BillingPeriodInMonthSchema = Schema.Number.check(
  Schema.isInt32(),
  Schema.isGreaterThanOrEqualTo(1),
).annotate({
  description: 'Can be null. The billing period in month based on /billingPeriods',
  jsonSchemaExamples: ['12'],
})

export type BillingPeriodInMonth = Schema.Schema.Type<typeof BillingPeriodInMonthSchema>

export const LinksGetBillingPeriodsLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [{ href: '/v2/user/customer/billingPeriods', method: 'GET' }],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetBillingPeriodsLink = Schema.Schema.Type<typeof LinksGetBillingPeriodsLinkSchema>

export const BillingPeriodListLinksSchema = Schema.Struct({
  self: Schema.optionalKey(LinksGetBillingPeriodsLinkSchema),
})

export type BillingPeriodListLinks = Schema.Schema.Type<typeof BillingPeriodListLinksSchema>

export const BillingPeriodListSchema = Schema.Struct({
  billingPeriods: Schema.Array(BillingPeriodSchema).annotate({
    description: 'The billing period list',
    jsonSchemaExamples: [[{ billingPeriodInMonth: '12', discountPercentage: '20' }]],
  }),
  links: BillingPeriodListLinksSchema,
})

export type BillingPeriodList = Schema.Schema.Type<typeof BillingPeriodListSchema>

export const BonusTypeSchema = Schema.Literals([
  'OnlinePaymentMethodBonus',
  'PreviousInvoiceProrataBonus',
  'PreviousContractBonus',
])

export type BonusType = Schema.Schema.Type<typeof BonusTypeSchema>

export const BonusInfoSchema = Schema.Struct({
  amount: Schema.Number.annotate({ jsonSchemaExamples: ['12.34'] }),
  bonusType: BonusTypeSchema,
})

export type BonusInfo = Schema.Schema.Type<typeof BonusInfoSchema>

export const CardNumberSchema = Schema.String.annotate({
  description: 'Card number',
  jsonSchemaExamples: ['1234567890091234'],
})

export type CardNumber = Schema.Schema.Type<typeof CardNumberSchema>

export const CardVerificationCodeSchema = Schema.String.annotate({
  description: 'Card Verification Code',
  jsonSchemaExamples: ['123'],
})

export type CardVerificationCode = Schema.Schema.Type<typeof CardVerificationCodeSchema>

export const CatalogColumnNameSchema = Schema.String.annotate({
  description: 'The catalog column name',
  jsonSchemaExamples: ['SKU'],
})

export type CatalogColumnName = Schema.Schema.Type<typeof CatalogColumnNameSchema>

export const ColumnCultureNameSchema = Schema.String.annotate({
  description:
    'If non null, culture used to parse the value to the storage type of this column\\r\\n will be used for parsing and for consolidation proces',
  jsonSchemaExamples: ['fr-FR'],
})

export type ColumnCultureName = Schema.Schema.Type<typeof ColumnCultureNameSchema>

export const ColumnFormatSchema = Schema.String.annotate({
  description:
    'If non null, format used to parse the value to the storage type of this column\\r\\n will be used for parsing and for consolidation proces',
  jsonSchemaExamples: ['MM/dd/yyyy'],
})

export type ColumnFormat = Schema.Schema.Type<typeof ColumnFormatSchema>

export const ColumnConfigurationSchema = Schema.Struct({
  beezUPColumnName: Schema.optionalKey(BeezUPCommonBeezUPColumnNameSchema),
  canBeTruncated: Schema.optionalKey(CanBeTruncatedSchema),
  columnCultureName: Schema.optionalKey(ColumnCultureNameSchema),
  columnDataType: BeezUPCommonColumnDataTypeSchema,
  columnFormat: Schema.optionalKey(ColumnFormatSchema),
  columnImportance: BeezUPCommonColumnImportanceSchema,
  displayGroupName: Schema.optionalKey(DisplayGroupNameSchema),
}).annotate({
  description:
    'Indicates the configuration applied on the column (catalog or custom) during the importation process.',
})

export type ColumnConfiguration = Schema.Schema.Type<typeof ColumnConfigurationSchema>

export const ColumnIdSchema = Schema.String.check(
  Schema.isPattern(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  ),
).annotate({
  description: 'The catalog column identifier',
  jsonSchemaExamples: ['8f6671d6-a9bc-4de0-a0c4-4643b0c3f871'],
})

export type ColumnId = Schema.Schema.Type<typeof ColumnIdSchema>

export const LinksCatalogChangeCatalogColumnUserNameLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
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
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksCatalogChangeCatalogColumnUserNameLink = Schema.Schema.Type<
  typeof LinksCatalogChangeCatalogColumnUserNameLinkSchema
>

export const CatalogColumnLinksSchema = Schema.Struct({
  rename: Schema.optionalKey(LinksCatalogChangeCatalogColumnUserNameLinkSchema),
})

export type CatalogColumnLinks = Schema.Schema.Type<typeof CatalogColumnLinksSchema>

export const UserColumNameSchema = Schema.String.annotate({
  description: 'Column named by the user',
  jsonSchemaExamples: ['My SKU'],
})

export type UserColumName = Schema.Schema.Type<typeof UserColumNameSchema>

export const CatalogColumnSchema = Schema.Struct({
  catalogColumnName: CatalogColumnNameSchema,
  configuration: ColumnConfigurationSchema,
  duplicateProductValueConfiguration: Schema.optionalKey(DuplicateProductValueConfigurationSchema),
  id: ColumnIdSchema,
  ignored: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'IF true, the product values of this column will be not taken in account during the importation process',
  }),
  links: CatalogColumnLinksSchema,
  userColumName: UserColumNameSchema,
}).annotate({
  description: 'The catalog column configuration',
  jsonSchemaExamples: [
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
})

export type CatalogColumn = Schema.Schema.Type<typeof CatalogColumnSchema>

export const CatalogColumnListSchema = Schema.Struct({
  catalogColumns: Schema.Array(CatalogColumnSchema),
})

export type CatalogColumnList = Schema.Schema.Type<typeof CatalogColumnListSchema>

export const LinksCatalogGetBeezUPColumnsLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [{ href: '/v2/user/catalogs/beezupColumns', method: 'GET' }],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksCatalogGetBeezUPColumnsLink = Schema.Schema.Type<
  typeof LinksCatalogGetBeezUPColumnsLinkSchema
>

export const LinksCatalogIndexLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [{ href: '/v2/user/catalogs', method: 'GET' }],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksCatalogIndexLink = Schema.Schema.Type<typeof LinksCatalogIndexLinkSchema>

export const CatalogIndexLinksSchema = Schema.Struct({
  beezUPColumns: LinksCatalogGetBeezUPColumnsLinkSchema,
  self: LinksCatalogIndexLinkSchema,
})

export type CatalogIndexLinks = Schema.Schema.Type<typeof CatalogIndexLinksSchema>

export const CatalogIndexLOVLinksSchema = Schema.Struct({
  beezUPColumnDataTypeLov: BeezUPCommonLOVLink3Schema,
  beezUPColumnDisplayGroupLov: BeezUPCommonLOVLink3Schema,
  beezUPColumnImportanceLov: BeezUPCommonLOVLink3Schema,
  beezUPColumnLov: BeezUPCommonLOVLink3Schema,
  compareOptionLov: BeezUPCommonLOVLink3Schema,
  duplicateProductValueStrategyLov: BeezUPCommonLOVLink3Schema,
})

export type CatalogIndexLOVLinks = Schema.Schema.Type<typeof CatalogIndexLOVLinksSchema>

export const LinksCatalogGetCatalogColumnsLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/catalogColumns',
        method: 'GET',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksCatalogGetCatalogColumnsLink = Schema.Schema.Type<
  typeof LinksCatalogGetCatalogColumnsLinkSchema
>

export const LinksCatalogGetCategoriesLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      { href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/categories', method: 'GET' },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksCatalogGetCategoriesLink = Schema.Schema.Type<
  typeof LinksCatalogGetCategoriesLinkSchema
>

export const LinksCatalogComputeExpressionLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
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
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksCatalogComputeExpressionLink = Schema.Schema.Type<
  typeof LinksCatalogComputeExpressionLinkSchema
>

export const LinksCatalogGetCustomColumnsLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/customColumns',
        method: 'GET',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksCatalogGetCustomColumnsLink = Schema.Schema.Type<
  typeof LinksCatalogGetCustomColumnsLinkSchema
>

export const LinksImportationGetReportingsLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations',
        method: 'GET',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksImportationGetReportingsLink = Schema.Schema.Type<
  typeof LinksImportationGetReportingsLinkSchema
>

export const LinksImportationGetManualUpdateLastInputConfigLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/inputConfiguration',
        method: 'GET',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksImportationGetManualUpdateLastInputConfigLink = Schema.Schema.Type<
  typeof LinksImportationGetManualUpdateLastInputConfigLinkSchema
>

export const LinksCatalogGetProductsLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/products/list',
        method: 'POST',
        parameters: {
          request: { in: 'body', required: true, schema: 'getProductsRequest', type: 'object' },
        },
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksCatalogGetProductsLink = Schema.Schema.Type<
  typeof LinksCatalogGetProductsLinkSchema
>

export const LinksCatalogGetRandomProductsLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/products/random',
        method: 'GET',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksCatalogGetRandomProductsLink = Schema.Schema.Type<
  typeof LinksCatalogGetRandomProductsLinkSchema
>

export const LinksCatalogStoreIndexLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      { href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3', method: 'GET' },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksCatalogStoreIndexLink = Schema.Schema.Type<typeof LinksCatalogStoreIndexLinkSchema>

export const LinksImportationStartManualUpdateLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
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
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksImportationStartManualUpdateLink = Schema.Schema.Type<
  typeof LinksImportationStartManualUpdateLinkSchema
>

export const CatalogStoreIndexLinksSchema = Schema.Struct({
  autoImportInfo: Schema.optionalKey(LinksAutoGetAutoImportConfigurationLinkSchema),
  catalogColumns: Schema.optionalKey(LinksCatalogGetCatalogColumnsLinkSchema),
  categories: Schema.optionalKey(LinksCatalogGetCategoriesLinkSchema),
  computeExpression: Schema.optionalKey(LinksCatalogComputeExpressionLinkSchema),
  customColumns: Schema.optionalKey(LinksCatalogGetCustomColumnsLinkSchema),
  importations: Schema.optionalKey(LinksImportationGetReportingsLinkSchema),
  inputConfiguration: Schema.optionalKey(LinksImportationGetManualUpdateLastInputConfigLinkSchema),
  products: Schema.optionalKey(LinksCatalogGetProductsLinkSchema),
  randomProducts: Schema.optionalKey(LinksCatalogGetRandomProductsLinkSchema),
  self: LinksCatalogStoreIndexLinkSchema,
  startImportation: Schema.optionalKey(LinksImportationStartManualUpdateLinkSchema),
})

export type CatalogStoreIndexLinks = Schema.Schema.Type<typeof CatalogStoreIndexLinksSchema>

export const CatalogStoreStatusSchema = Schema.Literals(['OK', 'Failed', 'Outdated']).annotate({
  description:
    'Indicates the status of the catalog store.\n* OK: If the latest importation is a success!\n* Failed: If the latest importation has failed !\n* Outdated: If the latest succeed importation is later than 1 day.\n',
  jsonSchemaExamples: ['OK'],
})

export type CatalogStoreStatus = Schema.Schema.Type<typeof CatalogStoreStatusSchema>

export const CatalogStoreIndexSchema = Schema.Struct({
  links: CatalogStoreIndexLinksSchema,
  status: CatalogStoreStatusSchema,
})

export type CatalogStoreIndex = Schema.Schema.Type<typeof CatalogStoreIndexSchema>

export const CatalogStoreIndexListSchema = Schema.Struct({
  links: Schema.optionalKey(
    Schema.Record(Schema.String, CatalogStoreIndexSchema).annotate({
      description: 'The key is the store identifier.',
    }),
  ),
})

export type CatalogStoreIndexList = Schema.Schema.Type<typeof CatalogStoreIndexListSchema>

export const CatalogIndexSchema = Schema.Struct({
  links: CatalogIndexLinksSchema,
  lovLinks: CatalogIndexLOVLinksSchema,
  storeLinks: Schema.optionalKey(CatalogStoreIndexListSchema),
})

export type CatalogIndex = Schema.Schema.Type<typeof CatalogIndexSchema>

export const CategorySchema = Schema.Struct({
  categoryId: Schema.optionalKey(BeezUPCommonCatalogCategoryIdSchema),
  categoryPath: BeezUPCommonCatalogCategoryPathSchema,
  selfProductCount: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The product count related to this category',
    jsonSchemaExamples: ['101'],
  }),
  totalProductCount: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The total product count related to this category and his sub categories',
    jsonSchemaExamples: ['101'],
  }),
}).annotate({ description: 'The catalog category' })

export type Category = Schema.Schema.Type<typeof CategorySchema>

export const CategoryListSchema = Schema.Struct({
  categories: Schema.Array(CategorySchema).annotate({ description: 'The category list' }),
}).annotate({ description: 'The object which contains the category list' })

export type CategoryList = Schema.Schema.Type<typeof CategoryListSchema>

export const CategoryMappingStatusSchema = Schema.Literals([
  'warning',
  'success',
  'failed',
]).annotate({ jsonSchemaExamples: ['success'] })

export type CategoryMappingStatus = Schema.Schema.Type<typeof CategoryMappingStatusSchema>

export const CategoryMappingStateSchema = Schema.Struct({
  status: Schema.optionalKey(CategoryMappingStatusSchema),
  uncategorizedProductCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Indicates the uncategorized product count',
      jsonSchemaExamples: ['101'],
    }),
  ),
  withoutCategoryCostProductCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Indicates the count of products without cost defined',
      jsonSchemaExamples: ['42'],
    }),
  ),
}).annotate({ description: 'The category mapping state of the channel catalog' })

export type CategoryMappingState = Schema.Schema.Type<typeof CategoryMappingStateSchema>

export const EncryptedBlocklyExpressionSchema = Schema.String.annotate({
  description: 'The encrypted XML Blockly representation of the expression',
  jsonSchemaExamples: ['apokpoa,opz,sixsoisiosnoisn'],
})

export type EncryptedBlocklyExpression = Schema.Schema.Type<typeof EncryptedBlocklyExpressionSchema>

export const EncryptedExpressionSchema = Schema.String.annotate({
  description: 'The encrypted excel expression of the column',
  jsonSchemaExamples: ['uziushdczaniodnndonisodndsiondsoidsndoin'],
})

export type EncryptedExpression = Schema.Schema.Type<typeof EncryptedExpressionSchema>

export const ChangeCustomColumnExpressionRequestSchema = Schema.Struct({
  encryptedBlocklyExpression: EncryptedBlocklyExpressionSchema,
  encryptedExpression: EncryptedExpressionSchema,
}).annotate({ description: 'The request message to change the custom column expression' })

export type ChangeCustomColumnExpressionRequest = Schema.Schema.Type<
  typeof ChangeCustomColumnExpressionRequestSchema
>

export const ChangeCustomColumnRequestSchema = Schema.Struct({
  encryptedBlocklyExpression: EncryptedBlocklyExpressionSchema,
  encryptedExpression: EncryptedExpressionSchema,
  userColumName: UserColumNameSchema,
}).annotate({
  description: 'The message request to change a custom column expression an user name',
})

export type ChangeCustomColumnRequest = Schema.Schema.Type<typeof ChangeCustomColumnRequestSchema>

export const ChangeEmailRequestSchema = Schema.Struct({ newEmail: BeezUPCommonEmailSchema })

export type ChangeEmailRequest = Schema.Schema.Type<typeof ChangeEmailRequestSchema>

export const ChangeOrderRequestSchema = Schema.Record(Schema.String, Schema.String).annotate({
  description:
    'All properties with the prefix order_ are translated in the list of values /user/lov#OrderMetaInfoPosted',
  jsonSchemaExamples: [
    {
      order_Shipping_CarrierName: 'La poste',
      order_Shipping_EstimatedDeliveryDate: '2014-09-24T09:58:00Z',
      order_Shipping_FulfillmentDate: '2014-09-23T09:58:00Z',
      order_Shipping_ShipperTrackingNumber: '1H01845163783',
      order_Shipping_ShippingUrl: 'https://trackingpackage.com?number=1H01845163783',
    },
  ],
})

export type ChangeOrderRequest = Schema.Schema.Type<typeof ChangeOrderRequestSchema>

export const EtagSchema = Schema.String.annotate({
  description:
    'ETag value to identify the order.\\\nThis information is required for the operation GetOrder and ChangeOrder.\\\nFor more details go to this link: http://tools.ietf.org/html/rfc7232#section-2.3\n',
  jsonSchemaExamples: ['"ca071a4580129f932a03971968ffef69"'],
})

export type Etag = Schema.Schema.Type<typeof EtagSchema>

export const OrderIdentifierWithETagSchema = (() => {
  const M0 = OrderIdentifierSchema
  const M1 = Schema.StructWithRest(Schema.Struct({ etag: EtagSchema }), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      ['marketplaceTechnicalCode', 'accountId', 'beezUPOrderId'].every((key) => key in input),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type OrderIdentifierWithETag = Schema.Schema.Type<typeof OrderIdentifierWithETagSchema>

export const ChangeOrderListRequestItemSchema = Schema.Struct({
  changeOrderRequest: Schema.optionalKey(ChangeOrderRequestSchema),
  order: OrderIdentifierWithETagSchema,
}).annotate({ description: 'Contains the order identifier and the change order request' })

export type ChangeOrderListRequestItem = Schema.Schema.Type<typeof ChangeOrderListRequestItemSchema>

export const ChangeOrderListRequestSchema = Schema.Struct({
  changeOrders: Schema.Array(ChangeOrderListRequestItemSchema).annotate({
    description: 'The change order operations',
  }),
}).annotate({
  description: 'Contains all change order operations you want to make.  (max 100 items per call)',
})

export type ChangeOrderListRequest = Schema.Schema.Type<typeof ChangeOrderListRequestSchema>

export const ChangeOrderListRequestItemV2Schema = Schema.Struct({
  changeOrderRequest: Schema.optionalKey(ChangeOrderRequestSchema),
  order: OrderIdentifierSchema,
}).annotate({ description: 'Contains the order identifier and the change order request' })

export type ChangeOrderListRequestItemV2 = Schema.Schema.Type<
  typeof ChangeOrderListRequestItemV2Schema
>

export const ChangeOrderListRequestV2Schema = Schema.Struct({
  changeOrders: Schema.Array(ChangeOrderListRequestItemV2Schema).annotate({
    description: 'The change order operations',
  }),
}).annotate({
  description: 'Contains all change order operations you want to make.  (max 100 items per call)',
})

export type ChangeOrderListRequestV2 = Schema.Schema.Type<typeof ChangeOrderListRequestV2Schema>

export const ExecutionUUIDSchema = Schema.String.check(Schema.isUUID()).annotate({
  description: 'The execution identifier',
  jsonSchemaExamples: ['8D4176FA78D5A7Fffa91e9edc694ec5858be9a1b109507c'],
})

export type ExecutionUUID = Schema.Schema.Type<typeof ExecutionUUIDSchema>

export const SourceTypeSchema = Schema.Literals(['Api', 'Go']).annotate({
  description: 'Indicates the origin of the operation',
  jsonSchemaExamples: ['Api'],
})

export type SourceType = Schema.Schema.Type<typeof SourceTypeSchema>

export const ChangeOrderReportingSchema = Schema.Struct({
  changeOrderType: Schema.optionalKey(BusinessOperationTypeSchema),
  creationUtcDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The creation UTC date of the execution',
      jsonSchemaExamples: ['2017-04-01T13:10:03Z'],
    }),
  ),
  details: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  errorMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The error message during the execution',
      jsonSchemaExamples: ['This is an error message'],
    }),
  ),
  executionUUID: Schema.optionalKey(ExecutionUUIDSchema),
  ipAddress: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The IP address who request this operation',
      jsonSchemaExamples: ['127.0.0.1'],
    }),
  ),
  lastUpdateUtcDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The last update UTC date of the execution',
      jsonSchemaExamples: ['2017-04-01T13:10:05Z'],
    }),
  ),
  processingStatus: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The processing status of the execution',
      jsonSchemaExamples: ['Done'],
    }),
  ),
  sourceType: Schema.optionalKey(SourceTypeSchema),
  sourceUserId: Schema.optionalKey(BeezUPCommonUserIdSchema),
  sourceUserName: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Guillaume Tell'] }),
  ),
  testMode: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'This operation was a test',
      jsonSchemaExamples: ['false'],
    }),
  ),
}).annotate({ description: 'The reporting related to a change order operation' })

export type ChangeOrderReporting = Schema.Schema.Type<typeof ChangeOrderReportingSchema>

export const ChangePasswordRequestSchema = Schema.Struct({
  newPassword: Schema.String.annotate({
    description:
      'Your new password. Which must respect the same constraints as the user registeration',
  }),
  oldPassword: Schema.String.annotate({ description: 'Your current password' }),
})

export type ChangePasswordRequest = Schema.Schema.Type<typeof ChangePasswordRequestSchema>

export const ChangeUserColumnNameRequestSchema = Schema.Struct({
  userColumName: UserColumNameSchema,
}).annotate({ description: 'The message request for the change user column name' })

export type ChangeUserColumnNameRequest = Schema.Schema.Type<
  typeof ChangeUserColumnNameRequestSchema
>

export const ChannelCatalogCategoryMappingSettingsSchema = Schema.Struct({
  categoryMappingDisabledByMerchant: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Optional parameter. Indicates that you have decided to do not map your categories with the channel's categories.",
      jsonSchemaExamples: ['false'],
    }),
  ),
})

export type ChannelCatalogCategoryMappingSettings = Schema.Schema.Type<
  typeof ChannelCatalogCategoryMappingSettingsSchema
>

export const ChannelCategorySettingsSchema = Schema.Struct({
  mappingLeafRequired: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the category mapping is required on category path leaf or not',
      jsonSchemaExamples: ['true'],
    }),
  ),
  mappingRequired: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if the category mapping is required, otherwise you can map the categories but it will not block the publication of your catalog',
      jsonSchemaExamples: ['true'],
    }),
  ),
})

export type ChannelCategorySettings = Schema.Schema.Type<typeof ChannelCategorySettingsSchema>

export const CostTypeSchema = Schema.Literals([
  'CPC_Global',
  'CPA_Global',
  'CPC_ByCategory',
  'CPA_ByCategory',
  'Fixed_Global',
]).annotate({
  description:
    'CPC means cost per click.\nCPA means cost per action.\nYou can have CPC/CPA with a global cost value.\nYou can have CPC/CPA by category the cost value MUST be null\nYou can have global fixed price.\n',
  jsonSchemaExamples: ['Fixed_Global'],
})

export type CostType = Schema.Schema.Type<typeof CostTypeSchema>

export const ChannelCostSettingsSchema = Schema.Struct({
  costType: CostTypeSchema,
  globalCostValue: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'In case of global cost type, you have to indicate the cost value.',
      jsonSchemaExamples: ['10.21'],
    }),
  ),
}).annotate({ description: 'Indicate the default configuration of the cost on this channel.' })

export type ChannelCostSettings = Schema.Schema.Type<typeof ChannelCostSettingsSchema>

export const ChannelCatalogColumnMappingSchema = Schema.Struct({
  catalogColumnId: Schema.optionalKey(BeezUPCommonCatalogColumnIdSchema),
  channelCategoryPath: Schema.optionalKey(BeezUPCommonChannelCategoryPathSchema),
  channelColumnId: BeezUPCommonChannelColumnIdSchema,
}).annotate({
  description:
    'Represent a mapping between a channel column (considering channel category mapping) and a catalog column',
})

export type ChannelCatalogColumnMapping = Schema.Schema.Type<
  typeof ChannelCatalogColumnMappingSchema
>

export const ChannelCatalogColumnMappingWithNameSchema = (() => {
  const M0 = ChannelCatalogColumnMappingSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      catalogBeezUPColumnName: Schema.optionalKey(BeezUPCommonBeezUPColumnNameSchema),
      catalogColumnName: Schema.optionalKey(BeezUPCommonCatalogColumnUserNameSchema),
      channelBeezUPColumnName: Schema.optionalKey(BeezUPCommonBeezUPColumnNameSchema),
      channelColumnName: BeezUPCommonChannelColumnNameSchema,
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => ['channelColumnId'].every((key) => key in input)))
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ChannelCatalogColumnMappingWithName = Schema.Schema.Type<
  typeof ChannelCatalogColumnMappingWithNameSchema
>

export const ChannelCatalogColumnMappingListWithNameSchema = Schema.Array(
  ChannelCatalogColumnMappingWithNameSchema,
).annotate({ description: 'The column mapping list between a channel and a catalog' })

export type ChannelCatalogColumnMappingListWithName = Schema.Schema.Type<
  typeof ChannelCatalogColumnMappingListWithNameSchema
>

export const CostSettingsSchema = Schema.Struct({
  costType: CostTypeSchema,
  globalCostValue: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'In case of global cost type, you have to indicate the cost value.',
      jsonSchemaExamples: ['10.21'],
    }),
  ),
}).annotate({
  description:
    'If this property is not indicated please force the user to configure the cost settings.\nDefines the cost type you have on this channel with the cost value.\n',
})

export type CostSettings = Schema.Schema.Type<typeof CostSettingsSchema>

export const ExclusionFilterNameSchema = Schema.String.annotate({
  description: 'The exclusion filter name',
  jsonSchemaExamples: ['Exclude sony products'],
})

export type ExclusionFilterName = Schema.Schema.Type<typeof ExclusionFilterNameSchema>

export const FilterOperatorNameSchema = Schema.String.annotate({
  description: 'The exclusion filter operator name',
  jsonSchemaExamples: ['Contains'],
})

export type FilterOperatorName = Schema.Schema.Type<typeof FilterOperatorNameSchema>

export const ExclusionFilterSchema = Schema.Struct({
  channelColumnId: BeezUPCommonChannelColumnIdSchema,
  enabled: Schema.Boolean.annotate({
    description: 'indicates if the filter is currently enable.',
    jsonSchemaExamples: ['true'],
  }),
  groupId: Schema.String.check(
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({
    description:
      'Indicate the filter\'s group. All filters in the same group means an "AND" operation in the filter group',
    jsonSchemaExamples: ['d9833f4b-718a-436f-bab5-89da3d21bf60'],
  }),
  name: ExclusionFilterNameSchema,
  operatorName: FilterOperatorNameSchema,
  position: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'The position of the exclusion filter',
    jsonSchemaExamples: ['1'],
  }),
  positionInGroup: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).annotate(
    {
      description:
        'Indicate the filter group position. This information is used for the UI purpose and must be unique in the filter group.',
      jsonSchemaExamples: ['1'],
    },
  ),
  value: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 4000, {
        expected: 'a string of at most 4000 characters',
      }),
    ).annotate({
      description: 'The value indicate by the user when the filter operation requires it.',
      jsonSchemaExamples: ['sony'],
    }),
  ),
}).annotate({ description: 'The exclusion filter' })

export type ExclusionFilter = Schema.Schema.Type<typeof ExclusionFilterSchema>

export const ExclusionFiltersSchema = Schema.Array(ExclusionFilterSchema).annotate({
  description: 'The exclusion filter list',
})

export type ExclusionFilters = Schema.Schema.Type<typeof ExclusionFiltersSchema>

export const GeneralSettingsSchema = Schema.Struct({
  acceptToPublishInfo: Schema.Boolean.annotate({
    description:
      'If true then you authorize disclosure of my statistics generated from clicks and sales',
    jsonSchemaExamples: ['true'],
  }),
  activeBeezUPTracking: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description: 'Activate BeezUP tracking for my statistics (checked by default)',
    jsonSchemaExamples: ['true'],
  }),
  doNotExportOutOfStockProducts: Schema.Boolean.annotate({
    description:
      'Do not export "out of stock" products. Note: this option is not taken into account by the counter.\n',
    jsonSchemaExamples: ['true'],
  }),
}).annotate({ description: 'Represents the general settings of your channel catalog' })

export type GeneralSettings = Schema.Schema.Type<typeof GeneralSettingsSchema>

export const LinksGetChannelCatalogCategoriesLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    description: 'If you did not configure the cost settings this link will not be displayed.',
  })
  const M2 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/categories',
        method: 'GET',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetChannelCatalogCategoriesLink = Schema.Schema.Type<
  typeof LinksGetChannelCatalogCategoriesLinkSchema
>

export const ExternalLinksGetChannelInfoLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      { href: '/v2/user/channels/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0', method: 'GET' },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ExternalLinksGetChannelInfoLink = Schema.Schema.Type<
  typeof ExternalLinksGetChannelInfoLinkSchema
>

export const LinksConfigureChannelCatalogColumnMappingsLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/columnMappings',
        method: 'PUT',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksConfigureChannelCatalogColumnMappingsLink = Schema.Schema.Type<
  typeof LinksConfigureChannelCatalogColumnMappingsLinkSchema
>

export const LinksConfigureChannelCatalogCostSettingsLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/settings/cost',
        method: 'POST',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksConfigureChannelCatalogCostSettingsLink = Schema.Schema.Type<
  typeof LinksConfigureChannelCatalogCostSettingsLinkSchema
>

export const LinksConfigureChannelCatalogGeneralSettingsLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/settings/general',
        method: 'POST',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksConfigureChannelCatalogGeneralSettingsLink = Schema.Schema.Type<
  typeof LinksConfigureChannelCatalogGeneralSettingsLinkSchema
>

export const LinksDeleteChannelCatalogLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      { href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0', method: 'DELETE' },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksDeleteChannelCatalogLink = Schema.Schema.Type<
  typeof LinksDeleteChannelCatalogLinkSchema
>

export const LinksDisableChannelCatalogLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/disable',
        method: 'POST',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksDisableChannelCatalogLink = Schema.Schema.Type<
  typeof LinksDisableChannelCatalogLinkSchema
>

export const LinksDisableChannelCatalogCategoryMappingLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/categories/disableMapping',
        method: 'POST',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksDisableChannelCatalogCategoryMappingLink = Schema.Schema.Type<
  typeof LinksDisableChannelCatalogCategoryMappingLinkSchema
>

export const LinksEnableChannelCatalogLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/enable',
        method: 'POST',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksEnableChannelCatalogLink = Schema.Schema.Type<
  typeof LinksEnableChannelCatalogLinkSchema
>

export const LinksGetChannelCatalogExclusionFiltersLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/exclusionFilters',
        method: 'GET',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetChannelCatalogExclusionFiltersLink = Schema.Schema.Type<
  typeof LinksGetChannelCatalogExclusionFiltersLinkSchema
>

export const LinksGetChannelCatalogExportationCacheInfoLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/exportations/cache',
        method: 'GET',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetChannelCatalogExportationCacheInfoLink = Schema.Schema.Type<
  typeof LinksGetChannelCatalogExportationCacheInfoLinkSchema
>

export const ExternalLinksGetChannelCatalogMarketplaceSettingsLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/marketplaces/channelcatatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/settings',
        method: 'GET',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ExternalLinksGetChannelCatalogMarketplaceSettingsLink = Schema.Schema.Type<
  typeof ExternalLinksGetChannelCatalogMarketplaceSettingsLinkSchema
>

export const LinksGetChannelCatalogProductInfoListLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/products',
        method: 'POST',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetChannelCatalogProductInfoListLink = Schema.Schema.Type<
  typeof LinksGetChannelCatalogProductInfoListLinkSchema
>

export const LinksReenableChannelCatalogCategoryMappingLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/categories/reenableMapping',
        method: 'POST',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksReenableChannelCatalogCategoryMappingLink = Schema.Schema.Type<
  typeof LinksReenableChannelCatalogCategoryMappingLinkSchema
>

export const LinksGetChannelCatalogLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      { href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0', method: 'GET' },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetChannelCatalogLink = Schema.Schema.Type<typeof LinksGetChannelCatalogLinkSchema>

export const ChannelCatalogLinksSchema = Schema.Struct({
  categoryMappings: Schema.optionalKey(LinksGetChannelCatalogCategoriesLinkSchema),
  channelInfo: Schema.optionalKey(ExternalLinksGetChannelInfoLinkSchema),
  configureColumnMappings: Schema.optionalKey(LinksConfigureChannelCatalogColumnMappingsLinkSchema),
  configureCostSettings: Schema.optionalKey(LinksConfigureChannelCatalogCostSettingsLinkSchema),
  configureGeneralSettings: Schema.optionalKey(
    LinksConfigureChannelCatalogGeneralSettingsLinkSchema,
  ),
  delete: Schema.optionalKey(LinksDeleteChannelCatalogLinkSchema),
  disable: Schema.optionalKey(LinksDisableChannelCatalogLinkSchema),
  disableCategoryMappings: Schema.optionalKey(LinksDisableChannelCatalogCategoryMappingLinkSchema),
  enable: Schema.optionalKey(LinksEnableChannelCatalogLinkSchema),
  exclusionFilters: Schema.optionalKey(LinksGetChannelCatalogExclusionFiltersLinkSchema),
  exportationCacheInfo: Schema.optionalKey(LinksGetChannelCatalogExportationCacheInfoLinkSchema),
  marketplaceSettings: Schema.optionalKey(
    ExternalLinksGetChannelCatalogMarketplaceSettingsLinkSchema,
  ),
  products: Schema.optionalKey(LinksGetChannelCatalogProductInfoListLinkSchema),
  reenableCategoryMappings: Schema.optionalKey(
    LinksReenableChannelCatalogCategoryMappingLinkSchema,
  ),
  self: LinksGetChannelCatalogLinkSchema,
}).annotate({ description: 'Indicates the actions you can do on a channel catalog' })

export type ChannelCatalogLinks = Schema.Schema.Type<typeof ChannelCatalogLinksSchema>

export const ColumnMappingStatusSchema = Schema.Literals(['warning', 'success', 'failed']).annotate(
  { jsonSchemaExamples: ['success'] },
)

export type ColumnMappingStatus = Schema.Schema.Type<typeof ColumnMappingStatusSchema>

export const ChannelCatalogStateSchema = Schema.Struct({
  apiSettingsStatus: Schema.optionalKey(BeezUPCommonApiSettingsStatusSchema),
  categoryMappingState: CategoryMappingStateSchema,
  columnMappingStatus: ColumnMappingStatusSchema,
  exportedProductCount: Schema.Number.check(Schema.isInt32()).annotate({
    jsonSchemaExamples: ['101'],
  }),
}).annotate({ description: 'Channel Catalog State' })

export type ChannelCatalogState = Schema.Schema.Type<typeof ChannelCatalogStateSchema>

export const ChannelCatalogSchema = (() => {
  const M0 = BeezUPCommonChannelBasicInfoSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      categoryMappingSettings: Schema.optionalKey(ChannelCatalogCategoryMappingSettingsSchema),
      channelCatalogId: BeezUPCommonChannelCatalogIdSchema,
      channelCategorySettings: ChannelCategorySettingsSchema,
      channelCostSettings: ChannelCostSettingsSchema,
      columnMappings: Schema.optionalKey(ChannelCatalogColumnMappingListWithNameSchema),
      costSettings: Schema.optionalKey(CostSettingsSchema),
      enabled: Schema.Boolean.annotate({
        description: 'Indicates if the channel catalog is enable',
        jsonSchemaExamples: ['true'],
      }),
      exclusionFilters: Schema.optionalKey(ExclusionFiltersSchema),
      exportUrl: Schema.optionalKey(BeezUPCommonHttpUrlSchema),
      generalSettings: GeneralSettingsSchema,
      isMarketplace: Schema.Boolean.annotate({
        description: 'Indicates if this channel catalog is related to a marketplace',
        jsonSchemaExamples: ['true'],
      }),
      links: ChannelCatalogLinksSchema,
      state: ChannelCatalogStateSchema,
      storeId: BeezUPCommonStoreIdSchema,
      types: Schema.Array(Schema.String).annotate({
        description: 'The channel type list related to the channel',
        jsonSchemaExamples: [['Marketplace']],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        ['channelId', 'channelName', 'channelImageUrl'].every((key) => key in input),
      ),
    )
    .annotate({ description: 'The channel catalog' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ChannelCatalog = Schema.Schema.Type<typeof ChannelCatalogSchema>

export const ChannelCatalogCategoryCostValueSchema = Schema.Number.annotate({
  description:
    'In case of CPC_ByCategory or CPA_ByCategory cost type, you have to indicate the cost value.',
  jsonSchemaExamples: ['10.21'],
})

export type ChannelCatalogCategoryCostValue = Schema.Schema.Type<
  typeof ChannelCatalogCategoryCostValueSchema
>

export const ChannelCatalogCategoryConfigurationSchema = Schema.Struct({
  autoMapNewSubCategories: Schema.Boolean.annotate({
    description:
      'Great feature! In case of mapping to parent catalog category, you can ask to automatically map new sub catalog category in the next importation to this channel category path.',
    jsonSchemaExamples: ['true'],
  }),
  catalogCategoryPath: BeezUPCommonCatalogCategoryPathSchema,
  channelCategoryPath: Schema.optionalKey(BeezUPCommonChannelCategoryPathSchema),
  costValue: Schema.optionalKey(ChannelCatalogCategoryCostValueSchema),
}).annotate({
  description:
    'Represent a mapping between a catalog category path and a channel category path.\nThe cost on this mapping can be applied.\n',
})

export type ChannelCatalogCategoryConfiguration = Schema.Schema.Type<
  typeof ChannelCatalogCategoryConfigurationSchema
>

export const LinksConfigureChannelCatalogCategoryLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/category/configure',
        method: 'POST',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksConfigureChannelCatalogCategoryLink = Schema.Schema.Type<
  typeof LinksConfigureChannelCatalogCategoryLinkSchema
>

export const ChannelCatalogCategoryMappingInfoLinksSchema = Schema.Struct({
  configureCategories: Schema.optionalKey(LinksConfigureChannelCatalogCategoryLinkSchema),
})

export type ChannelCatalogCategoryMappingInfoLinks = Schema.Schema.Type<
  typeof ChannelCatalogCategoryMappingInfoLinksSchema
>

export const ChannelCatalogCategoryConfigurationInfoSchema = Schema.Struct({
  catalogCategoryPath: BeezUPCommonCatalogCategoryPathSchema,
  channelCategoryPath: Schema.optionalKey(BeezUPCommonChannelCategoryPathSchema),
  costValue: Schema.optionalKey(ChannelCatalogCategoryCostValueSchema),
  links: ChannelCatalogCategoryMappingInfoLinksSchema,
}).annotate({ description: 'For all catalog categories the current mapping applied' })

export type ChannelCatalogCategoryConfigurationInfo = Schema.Schema.Type<
  typeof ChannelCatalogCategoryConfigurationInfoSchema
>

export const CostStatusSchema = Schema.Literals([
  'required',
  'optional',
  'notConfigurable',
]).annotate({ jsonSchemaExamples: ['required'] })

export type CostStatus = Schema.Schema.Type<typeof CostStatusSchema>

export const ChannelCatalogCategoryMappingsLinksSchema = Schema.Struct({
  disable: Schema.optionalKey(LinksDisableChannelCatalogCategoryMappingLinkSchema),
  reenable: Schema.optionalKey(LinksReenableChannelCatalogCategoryMappingLinkSchema),
  self: LinksGetChannelCatalogCategoriesLinkSchema,
}).annotate({ description: 'The action you can do on the category mappings' })

export type ChannelCatalogCategoryMappingsLinks = Schema.Schema.Type<
  typeof ChannelCatalogCategoryMappingsLinksSchema
>

export const MappingStatusSchema = Schema.Literals([
  'required',
  'optional',
  'notConfigurable',
]).annotate({ jsonSchemaExamples: ['required'] })

export type MappingStatus = Schema.Schema.Type<typeof MappingStatusSchema>

export const ChannelCatalogCategoryConfigurationListSchema = Schema.Struct({
  channelCatalogCategoryConfigurations: Schema.Array(ChannelCatalogCategoryConfigurationInfoSchema),
  costStatus: CostStatusSchema,
  links: ChannelCatalogCategoryMappingsLinksSchema,
  mappingStatus: MappingStatusSchema,
})

export type ChannelCatalogCategoryConfigurationList = Schema.Schema.Type<
  typeof ChannelCatalogCategoryConfigurationListSchema
>

export const ChannelCatalogColumnMappingListSchema = Schema.Array(
  ChannelCatalogColumnMappingSchema,
).annotate({ description: 'The column mapping list between a channel and a catalog' })

export type ChannelCatalogColumnMappingList = Schema.Schema.Type<
  typeof ChannelCatalogColumnMappingListSchema
>

export const ChannelCatalogExportCacheInfoSchema = Schema.Struct({
  cacheStatus: Schema.String.annotate({
    description: 'The cache status',
    jsonSchemaExamples: ['ReadyForGeneration'],
  }),
  expirationUtcDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The expiration UTC date of the cache',
      jsonSchemaExamples: ['2014-08-25T08:02:31.584Z'],
    }),
  ),
  feedUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The feed url',
      jsonSchemaExamples: ['https://www.scootmotoshop.com/feed.xml'],
    }),
  ),
  lastContentChangeUtcDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The last content change UTC date',
      jsonSchemaExamples: ['2014-08-25T07:30:31.584Z'],
    }),
  ),
  lastUpdateUtcDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The last update UTC date of the cache',
      jsonSchemaExamples: ['2014-08-25T07:32:31.584Z'],
    }),
  ),
})

export type ChannelCatalogExportCacheInfo = Schema.Schema.Type<
  typeof ChannelCatalogExportCacheInfoSchema
>

export const LinksClearChannelCatalogExportationCacheLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/exportations/cache/clear',
        method: 'POST',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksClearChannelCatalogExportationCacheLink = Schema.Schema.Type<
  typeof LinksClearChannelCatalogExportationCacheLinkSchema
>

export const ChannelCatalogExportCacheInfoResponseLinksSchema = Schema.Struct({
  clear: Schema.optionalKey(LinksClearChannelCatalogExportationCacheLinkSchema),
  self: LinksGetChannelCatalogExportationCacheInfoLinkSchema,
})

export type ChannelCatalogExportCacheInfoResponseLinks = Schema.Schema.Type<
  typeof ChannelCatalogExportCacheInfoResponseLinksSchema
>

export const ChannelCatalogExportCacheInfoResponseSchema = Schema.Struct({
  cacheInfo: ChannelCatalogExportCacheInfoSchema,
  links: ChannelCatalogExportCacheInfoResponseLinksSchema,
})

export type ChannelCatalogExportCacheInfoResponse = Schema.Schema.Type<
  typeof ChannelCatalogExportCacheInfoResponseSchema
>

export const ChannelCatalogExportationReportingSchema = Schema.Struct({
  cacheStatus: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The cache status during the exportation',
      jsonSchemaExamples: ['Available'],
    }),
  ),
  clientIpAddress: Schema.String.annotate({
    description: 'The IP address of the client who requests this exportation',
    jsonSchemaExamples: ['42.101.42.101'],
  }),
  clientUserAgent: Schema.String.annotate({
    description: 'The http header User-Agent sent by the client who requests this operation',
    jsonSchemaExamples: ['Wget/1.13.4 (linux-gnu)'],
  }),
  exportationDuration: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /(00:1[5-9])|(00:[2-5][0-9])|(0[1-9]:[0-5][0-9])|(1[0-9]:[0-5][0-9])|(2[0-3]:[0-5][0-9])/,
      ),
    ).annotate({
      description: "The exportation duration. \\\n'00:01:00' measn 1 minute.\n",
      jsonSchemaExamples: ['00:01:00'],
    }),
  ),
  exportationUtcDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The exportation UTC date',
    jsonSchemaExamples: ['2014-08-25T07:32:31.584Z'],
  }),
  exportedProductCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The exportated product count during this exportation',
      jsonSchemaExamples: ['10142'],
    }),
  ),
})

export type ChannelCatalogExportationReporting = Schema.Schema.Type<
  typeof ChannelCatalogExportationReportingSchema
>

export const LinksGetChannelCatalogExportationHistoryLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/exportations/history',
        method: 'GET',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetChannelCatalogExportationHistoryLink = Schema.Schema.Type<
  typeof LinksGetChannelCatalogExportationHistoryLinkSchema
>

export const ChannelCatalogExportationHistoryLinksSchema = Schema.Struct({
  self: Schema.optionalKey(LinksGetChannelCatalogExportationHistoryLinkSchema),
})

export type ChannelCatalogExportationHistoryLinks = Schema.Schema.Type<
  typeof ChannelCatalogExportationHistoryLinksSchema
>

export const ChannelCatalogExportationHistorySchema = Schema.Struct({
  exportations: Schema.Array(ChannelCatalogExportationReportingSchema),
  links: ChannelCatalogExportationHistoryLinksSchema,
  paginationResult: Schema.optionalKey(BeezUPCommonPaginationResultSchema),
})

export type ChannelCatalogExportationHistory = Schema.Schema.Type<
  typeof ChannelCatalogExportationHistorySchema
>

export const LinksAddChannelCatalogLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [{ href: '/v2/user/channelCatalogs', method: 'POST' }],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksAddChannelCatalogLink = Schema.Schema.Type<typeof LinksAddChannelCatalogLinkSchema>

export const ExternalLinksCatalogGetBeezUPColumnsLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [{ href: '/v2/user/catalogs/beezUPColumns', method: 'GET' }],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ExternalLinksCatalogGetBeezUPColumnsLink = Schema.Schema.Type<
  typeof ExternalLinksCatalogGetBeezUPColumnsLinkSchema
>

export const LinksGetChannelCatalogFilterOperatorsLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [{ href: '/v2/user/channelCatalogs/filterOperators', method: 'GET' }],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetChannelCatalogFilterOperatorsLink = Schema.Schema.Type<
  typeof LinksGetChannelCatalogFilterOperatorsLinkSchema
>

export const LinksGetChannelCatalogsLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [{ href: '/v2/user/channelCatalogs', method: 'GET' }],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetChannelCatalogsLink = Schema.Schema.Type<
  typeof LinksGetChannelCatalogsLinkSchema
>

export const ChannelCatalogListLinksSchema = Schema.Struct({
  add: Schema.optionalKey(LinksAddChannelCatalogLinkSchema),
  beezUPColumns: Schema.optionalKey(ExternalLinksCatalogGetBeezUPColumnsLinkSchema),
  filterOperators: Schema.optionalKey(LinksGetChannelCatalogFilterOperatorsLinkSchema),
  self: Schema.optionalKey(LinksGetChannelCatalogsLinkSchema),
}).annotate({
  description:
    'Indicates how global actions you can do like how to create a channel catalog, exclusion filter operators, etc...\n',
})

export type ChannelCatalogListLinks = Schema.Schema.Type<typeof ChannelCatalogListLinksSchema>

export const ChannelCatalogListLovLinksSchema = Schema.Struct({
  channelCatalogExclusionFilterOperatorLov: Schema.optionalKey(BeezUPCommonLOVLink3Schema),
  channelCatalogExportCacheStatusLov: Schema.optionalKey(BeezUPCommonLOVLink3Schema),
})

export type ChannelCatalogListLovLinks = Schema.Schema.Type<typeof ChannelCatalogListLovLinksSchema>

export const ChannelCatalogListSchema = Schema.Struct({
  channelCatalogs: Schema.optionalKey(
    Schema.Record(Schema.String, ChannelCatalogSchema).annotate({
      description: 'The channel catalog list. The key is the channel catalog identifier',
    }),
  ),
  links: Schema.optionalKey(ChannelCatalogListLinksSchema),
  lovLinks: Schema.optionalKey(ChannelCatalogListLovLinksSchema),
}).annotate({ description: 'This is the index of the channel catalog API' })

export type ChannelCatalogList = Schema.Schema.Type<typeof ChannelCatalogListSchema>

export const ChannelCatalogMarketplacePropertyDiscriminatorTypeSchema = Schema.Literals([
  'channelCatalogMarketplaceStringProperty',
  'channelCatalogMarketplaceIntegerProperty',
  'channelCatalogMarketplaceBooleanProperty',
  'channelCatalogMarketplaceNumberProperty',
]).annotate({ jsonSchemaExamples: ['string'] })

export type ChannelCatalogMarketplacePropertyDiscriminatorType = Schema.Schema.Type<
  typeof ChannelCatalogMarketplacePropertyDiscriminatorTypeSchema
>

export const ChannelCatalogMarketplacePropertyNameSchema = Schema.String.annotate({
  description: 'Channel catalog marketplace property name',
  jsonSchemaExamples: ['PaypalAddress'],
})

export type ChannelCatalogMarketplacePropertyName = Schema.Schema.Type<
  typeof ChannelCatalogMarketplacePropertyNameSchema
>

export const TypeSchema = Schema.Literals(['string', 'integer', 'boolean', 'number']).annotate({
  description: 'The Data Type',
  jsonSchemaExamples: ['string'],
})

export type Type = Schema.Schema.Type<typeof TypeSchema>

export const ChannelCatalogMarketplacePropertySchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Indicate the description of the property',
      jsonSchemaExamples: ['If true allows to retireve one marketplace country only'],
    }),
  ),
  discriminatorType: ChannelCatalogMarketplacePropertyDiscriminatorTypeSchema,
  info: Schema.optionalKey(BeezUPCommonInfoSummariesSchema),
  lovLink: Schema.optionalKey(BeezUPCommonLOVLink3Schema),
  lovRequired: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Indicates if the property value must be in the list of value.',
    jsonSchemaExamples: ['true'],
  }),
  maxItems: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description: 'Indicates the maximum item count of the property value',
      jsonSchemaExamples: ['2'],
    }),
  maxLength: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'Indicates the maximum size of the property value',
      jsonSchemaExamples: ['500'],
    }),
  ),
  minItems: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description: 'Indicates the minimum item count of the property value.',
      jsonSchemaExamples: ['1'],
    }),
  minLength: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({
      description: 'Indicates the minimum size of the property value',
      jsonSchemaExamples: ['1'],
    }),
  name: ChannelCatalogMarketplacePropertyNameSchema,
  offerIdRequired: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Indicates the offer identifier required to configure this property.',
      jsonSchemaExamples: ['10'],
    }),
  ),
  pattern: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Channel catalog marketplace setting value format validation regular expression',
      jsonSchemaExamples: [
        '(?:[a-z0-9!#$%&\'*+/=?^_`{|}~-]+(?:\\.[a-z0-9!#$%&\'*+/=?^_`{|}~-]+)*|"(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21\\x23-\\x5b\\x5d-\\x7f]|\\\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])*")@(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?|\\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[a-z0-9-]*[a-z0-9]:(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21-\\x5a\\x53-\\x7f]|\\\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])+)\\])',
      ],
    }),
  ),
  position: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'Indicate the position of the property in the display group',
    jsonSchemaExamples: ['1'],
  }),
  readOnly: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Indicate if the value cannot be changed. This is used for example for ebay token that should not be changed.',
    jsonSchemaExamples: ['false'],
  }),
  required: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Indicate if the property is required or not',
    jsonSchemaExamples: ['true'],
  }),
  type: TypeSchema,
  visible: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Indicates if this property should be displayed in the configuration page.',
    jsonSchemaExamples: ['true'],
  }),
}).annotate({ description: 'Model for fetching a channel catalog marketplace property' })

export type ChannelCatalogMarketplaceProperty = Schema.Schema.Type<
  typeof ChannelCatalogMarketplacePropertySchema
>

export const ChannelCatalogMarketplaceBooleanPropertySchema = (() => {
  const M0 = ChannelCatalogMarketplacePropertySchema
  const M1 = Schema.Struct({
    default: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicate the default values of the property',
        jsonSchemaExamples: ['false'],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ChannelCatalogMarketplaceBooleanProperty = Schema.Schema.Type<
  typeof ChannelCatalogMarketplaceBooleanPropertySchema
>

export const ChannelCatalogMarketplaceSettingDiscriminatorTypeSchema = Schema.Literals([
  'channelCatalogMarketplaceStringSetting',
  'channelCatalogMarketplaceIntegerSetting',
  'channelCatalogMarketplaceBooleanSetting',
  'channelCatalogMarketplaceNumberSetting',
]).annotate({ jsonSchemaExamples: ['string'] })

export type ChannelCatalogMarketplaceSettingDiscriminatorType = Schema.Schema.Type<
  typeof ChannelCatalogMarketplaceSettingDiscriminatorTypeSchema
>

export const ChannelCatalogMarketplaceSettingSchema = Schema.Struct({
  discriminatorType: ChannelCatalogMarketplaceSettingDiscriminatorTypeSchema,
  name: ChannelCatalogMarketplacePropertyNameSchema,
}).annotate({ description: 'Model for fetching a channel catalog marketplace setting' })

export type ChannelCatalogMarketplaceSetting = Schema.Schema.Type<
  typeof ChannelCatalogMarketplaceSettingSchema
>

export const ChannelCatalogMarketplaceBooleanSettingSchema = (() => {
  const M0 = ChannelCatalogMarketplaceSettingSchema
  const M1 = Schema.Struct({
    value: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Channel catalog marketplace property values',
        jsonSchemaExamples: ['false'],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ChannelCatalogMarketplaceBooleanSetting = Schema.Schema.Type<
  typeof ChannelCatalogMarketplaceBooleanSettingSchema
>

export const ChannelCatalogMarketplaceIntegerPropertySchema = (() => {
  const M0 = ChannelCatalogMarketplacePropertySchema
  const M1 = Schema.Struct({
    default: Schema.optionalKey(
      Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
        description: 'Indicate the default values of the property',
        jsonSchemaExamples: [['201']],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ChannelCatalogMarketplaceIntegerProperty = Schema.Schema.Type<
  typeof ChannelCatalogMarketplaceIntegerPropertySchema
>

export const ChannelCatalogMarketplaceIntegerSettingSchema = (() => {
  const M0 = ChannelCatalogMarketplaceSettingSchema
  const M1 = Schema.Struct({
    values: Schema.optionalKey(
      Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
        description: 'Channel catalog marketplace property values',
        jsonSchemaExamples: [['201']],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ChannelCatalogMarketplaceIntegerSetting = Schema.Schema.Type<
  typeof ChannelCatalogMarketplaceIntegerSettingSchema
>

export const ChannelCatalogMarketplaceNumberPropertySchema = (() => {
  const M0 = ChannelCatalogMarketplacePropertySchema
  const M1 = Schema.Struct({
    default: Schema.optionalKey(
      Schema.Array(Schema.Number).annotate({
        description: 'Indicate the default values of the property',
        jsonSchemaExamples: [['201.69']],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ChannelCatalogMarketplaceNumberProperty = Schema.Schema.Type<
  typeof ChannelCatalogMarketplaceNumberPropertySchema
>

export const ChannelCatalogMarketplaceNumberSettingSchema = (() => {
  const M0 = ChannelCatalogMarketplaceSettingSchema
  const M1 = Schema.Struct({
    values: Schema.optionalKey(
      Schema.Array(Schema.Number).annotate({
        description: 'Channel catalog marketplace property values',
        jsonSchemaExamples: [['201.69']],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ChannelCatalogMarketplaceNumberSetting = Schema.Schema.Type<
  typeof ChannelCatalogMarketplaceNumberSettingSchema
>

export const ExternalLinksGetExternalConfigurationPageLinkSchema = BeezUPCommonLink3Schema

export type ExternalLinksGetExternalConfigurationPageLink = Schema.Schema.Type<
  typeof ExternalLinksGetExternalConfigurationPageLinkSchema
>

export const LinksGetChannelCatalogMarketplacePropertiesLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/marketplaces/channelcatatalogs/6a90fcfd-24c7-422e-a65f-aadb1725bbfe/properties',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetChannelCatalogMarketplacePropertiesLink = Schema.Schema.Type<
  typeof LinksGetChannelCatalogMarketplacePropertiesLinkSchema
>

export const LinksGetChannelCatalogMarketplaceSettingsLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/marketplaces/channelcatatalogs/6a90fcfd-24c7-422e-a65f-aadb1725bbfe/settings',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetChannelCatalogMarketplaceSettingsLink = Schema.Schema.Type<
  typeof LinksGetChannelCatalogMarketplaceSettingsLinkSchema
>

export const ChannelCatalogMarketplacePropertiesLinksSchema = Schema.Struct({
  externalConfigurationPage: Schema.optionalKey(
    ExternalLinksGetExternalConfigurationPageLinkSchema,
  ),
  self: LinksGetChannelCatalogMarketplacePropertiesLinkSchema,
  settings: Schema.optionalKey(LinksGetChannelCatalogMarketplaceSettingsLinkSchema),
})

export type ChannelCatalogMarketplacePropertiesLinks = Schema.Schema.Type<
  typeof ChannelCatalogMarketplacePropertiesLinksSchema
>

export const ChannelCatalogMarketplacePropertyGroupSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Indicate the code identifier of the group',
    jsonSchemaExamples: ['AccountInformations'],
  }),
  position: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'Indicate the position of the group',
    jsonSchemaExamples: ['1'],
  }),
  properties: Schema.Array(ChannelCatalogMarketplacePropertySchema).annotate({
    jsonSchemaExamples: [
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
})

export type ChannelCatalogMarketplacePropertyGroup = Schema.Schema.Type<
  typeof ChannelCatalogMarketplacePropertyGroupSchema
>

export const ChannelCatalogMarketplacePropertiesSchema = Schema.Struct({
  info: Schema.optionalKey(BeezUPCommonInfoSummariesSchema),
  links: ChannelCatalogMarketplacePropertiesLinksSchema,
  propertyGroups: Schema.Array(ChannelCatalogMarketplacePropertyGroupSchema).annotate({
    description: 'The groups settings with constraints',
    jsonSchemaExamples: [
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
          properties: [{ maxLength: 50000, name: 'Template_HTML', position: '1', required: false }],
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
})

export type ChannelCatalogMarketplaceProperties = Schema.Schema.Type<
  typeof ChannelCatalogMarketplacePropertiesSchema
>

export const ChannelCatalogMarketplaceSettingArraySchema = Schema.Array(
  ChannelCatalogMarketplaceSettingSchema,
).annotate({
  jsonSchemaExamples: [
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
})

export type ChannelCatalogMarketplaceSettingArray = Schema.Schema.Type<
  typeof ChannelCatalogMarketplaceSettingArraySchema
>

export const LinksSetChannelCatalogMarketplaceSettingsLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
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
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksSetChannelCatalogMarketplaceSettingsLink = Schema.Schema.Type<
  typeof LinksSetChannelCatalogMarketplaceSettingsLinkSchema
>

export const ChannelCatalogMarketplaceSettingsLinksSchema = Schema.Struct({
  save: LinksSetChannelCatalogMarketplaceSettingsLinkSchema,
  self: LinksGetChannelCatalogMarketplaceSettingsLinkSchema,
})

export type ChannelCatalogMarketplaceSettingsLinks = Schema.Schema.Type<
  typeof ChannelCatalogMarketplaceSettingsLinksSchema
>

export const ChannelCatalogMarketplaceSettingsSchema = Schema.Struct({
  links: ChannelCatalogMarketplaceSettingsLinksSchema,
  settings: Schema.Array(ChannelCatalogMarketplaceSettingSchema).annotate({
    jsonSchemaExamples: [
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
}).annotate({ description: 'The channel catalog marketplace settings' })

export type ChannelCatalogMarketplaceSettings = Schema.Schema.Type<
  typeof ChannelCatalogMarketplaceSettingsSchema
>

export const ChannelCatalogMarketplaceStringPropertySchema = (() => {
  const M0 = ChannelCatalogMarketplacePropertySchema
  const M1 = Schema.Struct({
    default: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Indicate the default values of the property',
        jsonSchemaExamples: [['My default value']],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ChannelCatalogMarketplaceStringProperty = Schema.Schema.Type<
  typeof ChannelCatalogMarketplaceStringPropertySchema
>

export const ChannelCatalogMarketplaceStringSettingSchema = (() => {
  const M0 = ChannelCatalogMarketplaceSettingSchema
  const M1 = Schema.Struct({
    values: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Channel catalog marketplace property values',
        jsonSchemaExamples: [['myemail@mydomain.com']],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ChannelCatalogMarketplaceStringSetting = Schema.Schema.Type<
  typeof ChannelCatalogMarketplaceStringSettingSchema
>

export const ChannelCatalogProductByChannelCatalogRequestSchema = Schema.Struct({
  channelCatalogIds: Schema.Array(BeezUPCommonChannelCatalogIdSchema).annotate({
    description: 'The list of channel catalog identifier',
  }),
  productId: BeezUPCommonProductIdSchema,
  storeId: BeezUPCommonStoreIdSchema,
})

export type ChannelCatalogProductByChannelCatalogRequest = Schema.Schema.Type<
  typeof ChannelCatalogProductByChannelCatalogRequestSchema
>

export const LinksDisableChannelCatalogProductLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/products/578419df-1bbf-41a6-96fa-862e42182b67/disable',
        method: 'POST',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksDisableChannelCatalogProductLink = Schema.Schema.Type<
  typeof LinksDisableChannelCatalogProductLinkSchema
>

export const LinksOverrideChannelCatalogProductValuesLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/products/578419df-1bbf-41a6-96fa-862e42182b67/overrides',
        method: 'POST',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksOverrideChannelCatalogProductValuesLink = Schema.Schema.Type<
  typeof LinksOverrideChannelCatalogProductValuesLinkSchema
>

export const LinksReenableChannelCatalogProductLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/products/578419df-1bbf-41a6-96fa-862e42182b67/reenable',
        method: 'POST',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksReenableChannelCatalogProductLink = Schema.Schema.Type<
  typeof LinksReenableChannelCatalogProductLinkSchema
>

export const LinksGetChannelCatalogProductInfoLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/products/578419df-1bbf-41a6-96fa-862e42182b67',
        method: 'GET',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetChannelCatalogProductInfoLink = Schema.Schema.Type<
  typeof LinksGetChannelCatalogProductInfoLinkSchema
>

export const ChannelCatalogProductInfoLinksSchema = Schema.Struct({
  disable: Schema.optionalKey(LinksDisableChannelCatalogProductLinkSchema),
  override: LinksOverrideChannelCatalogProductValuesLinkSchema,
  reenable: Schema.optionalKey(LinksReenableChannelCatalogProductLinkSchema),
  self: LinksGetChannelCatalogProductInfoLinkSchema,
}).annotate({ description: 'Indicates the differents actions you can do on a channel product' })

export type ChannelCatalogProductInfoLinks = Schema.Schema.Type<
  typeof ChannelCatalogProductInfoLinksSchema
>

export const ProductOverrideWithCatalogValueSchema = Schema.Struct({
  catalogValue: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The catalog product value',
      jsonSchemaExamples: ['Sony'],
    }),
  ),
  override: Schema.String.annotate({
    description: 'The overridden product value',
    jsonSchemaExamples: ['Sony bravia'],
  }),
})

export type ProductOverrideWithCatalogValue = Schema.Schema.Type<
  typeof ProductOverrideWithCatalogValueSchema
>

export const ProductOverridesWithCatalogValuesSchema = Schema.Record(
  Schema.String,
  ProductOverrideWithCatalogValueSchema,
).annotate({
  description: 'The key is the channel column identifier',
  jsonSchemaExamples: [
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
})

export type ProductOverridesWithCatalogValues = Schema.Schema.Type<
  typeof ProductOverridesWithCatalogValuesSchema
>

export const ChannelCatalogProductInfoSchema = (() => {
  const M0 = BeezUPCommonProductBasicInfoSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      disabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        description: 'Indicates if the product has been disabled or not',
        jsonSchemaExamples: ['false'],
      }),
      excluded: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        description: 'Indicates if the product has been excluded by a exclusion filter',
        jsonSchemaExamples: ['true'],
      }),
      excludedBy: Schema.optionalKey(
        Schema.Array(ExclusionFilterNameSchema).annotate({
          jsonSchemaExamples: [['Exclude sony products']],
        }),
      ),
      links: ChannelCatalogProductInfoLinksSchema,
      overrides: ProductOverridesWithCatalogValuesSchema,
      uncategorized: Schema.Boolean.annotate({
        description:
          "Indicates if the product's category has been NOT mapped to a channel category",
        jsonSchemaExamples: ['true'],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) => ['productId', 'productExists'].every((key) => key in input)),
    )
    .annotate({ description: 'The channel catalog product information' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ChannelCatalogProductInfo = Schema.Schema.Type<typeof ChannelCatalogProductInfoSchema>

export const ChannelCatalogProductByChannelCatalogResponseSchema = Schema.Struct({
  channelCatalogs: Schema.optionalKey(
    Schema.Record(Schema.String, ChannelCatalogProductInfoSchema).annotate({
      description:
        'The channel catalog product by channel catalog. The key is the channel catalog identifier',
    }),
  ),
})

export type ChannelCatalogProductByChannelCatalogResponse = Schema.Schema.Type<
  typeof ChannelCatalogProductByChannelCatalogResponseSchema
>

export const ChannelCatalogProductFiltersSchema = Schema.Struct({
  additionalProductFilters: Schema.optionalKey(BeezUPCommonAdditionalProductFiltersSchema),
  catalogEans: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The catalog product EAN filter (multiple values)',
    }),
  ),
  catalogMpns: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The catalog product MPN filter (multiple values)',
    }),
  ),
  catalogSkus: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The catalog product SKU filter (multiple values)',
    }),
  ),
  channelEans: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The channel product EAN filter (multiple values)',
    }),
  ),
  channelMpns: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The channel product MPN filter (multiple values)',
    }),
  ),
  channelSkus: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The channel product SKU filter (multiple values)',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The product title filter',
      jsonSchemaExamples: ['Refrigérateur'],
    }),
  ),
})

export type ChannelCatalogProductFilters = Schema.Schema.Type<
  typeof ChannelCatalogProductFiltersSchema
>

export const LinksExportChannelCatalogProductInfoListLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/products/export',
        method: 'POST',
        parameters: { format: { in: 'query', required: true, type: 'string', value: 'csv' } },
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksExportChannelCatalogProductInfoListLink = Schema.Schema.Type<
  typeof LinksExportChannelCatalogProductInfoListLinkSchema
>

export const ChannelCatalogProductInfoListLinksSchema = Schema.Struct({
  export: Schema.optionalKey(LinksExportChannelCatalogProductInfoListLinkSchema),
  self: LinksGetChannelCatalogProductInfoListLinkSchema,
})

export type ChannelCatalogProductInfoListLinks = Schema.Schema.Type<
  typeof ChannelCatalogProductInfoListLinksSchema
>

export const ChannelCatalogProductInfoListSchema = Schema.Struct({
  links: ChannelCatalogProductInfoListLinksSchema,
  paginationResult: BeezUPCommonPaginationResultSchema,
  productInfos: Schema.Array(ChannelCatalogProductInfoSchema),
}).annotate({ description: 'The channel catalog product info list' })

export type ChannelCatalogProductInfoList = Schema.Schema.Type<
  typeof ChannelCatalogProductInfoListSchema
>

export const ChannelCatalogProductsCountersSchema = Schema.Struct({
  disabledProductCountExcludingUncategorized: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Disabled product count EXCLUDING uncategorized products on existing products.',
      jsonSchemaExamples: ['150'],
    }),
  ),
  disabledProductCountIncludingUncategorized: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Disabled product count INCLUDING uncategorized products on existing products.',
      jsonSchemaExamples: ['169'],
    }),
  ),
  excludedProductCountExcludingUncategorizedAndDisabled: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Excluded product count EXCLUDING uncategorized products AND disabled products on existing products.',
      jsonSchemaExamples: ['50'],
    }),
  ),
  excludedProductCountIncludingUncategorizedAndDisabled: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Excluded product count INCLUDING uncategorized products AND disabled products on existing products.',
      jsonSchemaExamples: ['66'],
    }),
  ),
  existingProductCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Imported product count currently in your catalog.',
      jsonSchemaExamples: ['1000'],
    }),
  ),
  uncategorizedProductCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Product count WITHOUT category mapped on existing products.',
      jsonSchemaExamples: ['250'],
    }),
  ),
}).annotate({
  description: 'The channel catalog products counters. For each counter you will have a count.',
})

export type ChannelCatalogProductsCounters = Schema.Schema.Type<
  typeof ChannelCatalogProductsCountersSchema
>

export const ChannelCategoryChannelCodeSchema = Schema.String.annotate({
  description: 'The channel category channel code identifier',
  jsonSchemaExamples: ['1342'],
})

export type ChannelCategoryChannelCode = Schema.Schema.Type<typeof ChannelCategoryChannelCodeSchema>

export const ChannelColumnDescriptionSchema = Schema.String.annotate({
  description: 'The channel column description',
  jsonSchemaExamples: [
    'Please enter the base prices (price per unit) according to <a href="http://www.gesetze-im-internet.de/pangv/__2.html">Article PAngV</a>',
  ],
})

export type ChannelColumnDescription = Schema.Schema.Type<typeof ChannelColumnDescriptionSchema>

export const ChannelColumnConfigurationSchema = Schema.Struct({
  beezUPColumnName: Schema.optionalKey(BeezUPCommonBeezUPColumnNameSchema),
  columnDataType: BeezUPCommonColumnDataTypeSchema,
  columnImportance: BeezUPCommonColumnImportanceSchema,
}).annotate({
  description:
    'The channel column configuration. The BeezUP Column Name is optional. If the BeezUP column is mapped we will indicate the data type and column importance of the BeezUP column.',
})

export type ChannelColumnConfiguration = Schema.Schema.Type<typeof ChannelColumnConfigurationSchema>

export const ChannelColumnRestrictedValuesSchema = Schema.Record(
  Schema.String,
  Schema.String,
).annotate({
  description:
    'The restricted values. The key will be the restricted value identifier (format:guid) and the value will be the restriced value\n',
})

export type ChannelColumnRestrictedValues = Schema.Schema.Type<
  typeof ChannelColumnRestrictedValuesSchema
>

export const ChannelColumnShowInMappingSchema = Schema.Boolean.annotate({
  description: 'Indicates if this column must shown in the mapping page or not',
  jsonSchemaExamples: ['true'],
})

export type ChannelColumnShowInMapping = Schema.Schema.Type<typeof ChannelColumnShowInMappingSchema>

export const ChannelCategoryColumnOverrideSchema = Schema.Struct({
  channelColumnDescription: Schema.optionalKey(ChannelColumnDescriptionSchema),
  channelColumnId: BeezUPCommonChannelColumnIdSchema,
  channelColumnName: BeezUPCommonChannelColumnNameSchema,
  configuration: ChannelColumnConfigurationSchema,
  restrictedValues: Schema.optionalKey(ChannelColumnRestrictedValuesSchema),
  showInMapping: ChannelColumnShowInMappingSchema,
})

export type ChannelCategoryColumnOverride = Schema.Schema.Type<
  typeof ChannelCategoryColumnOverrideSchema
>

export const ChannelCategoryColumnOverridesSchema = Schema.Record(
  Schema.String,
  ChannelCategoryColumnOverrideSchema,
).annotate({ description: 'The channel category column overrides' })

export type ChannelCategoryColumnOverrides = Schema.Schema.Type<
  typeof ChannelCategoryColumnOverridesSchema
>

export const ChannelCategoryDefaultCostSchema = Schema.Number.annotate({
  description: 'The default cost on this channel category',
  jsonSchemaExamples: ['10.42'],
})

export type ChannelCategoryDefaultCost = Schema.Schema.Type<typeof ChannelCategoryDefaultCostSchema>

export const ChannelCategoryLevelSchema = Schema.Number.check(
  Schema.isInt32(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(9),
).annotate({ description: 'The channel category level starting from 1', jsonSchemaExamples: ['3'] })

export type ChannelCategoryLevel = Schema.Schema.Type<typeof ChannelCategoryLevelSchema>

export const ChannelCategorySchema = Schema.Struct({
  channelCategoryChannelCode: Schema.optionalKey(ChannelCategoryChannelCodeSchema),
  channelCategoryColumnOverrides: Schema.optionalKey(ChannelCategoryColumnOverridesSchema),
  channelCategoryDefaultCost: Schema.optionalKey(ChannelCategoryDefaultCostSchema),
  channelCategoryId: BeezUPCommonChannelCategoryIdSchema,
  channelCategoryLevel: ChannelCategoryLevelSchema,
  channelCategoryPath: BeezUPCommonChannelCategoryPathSchema,
}).annotate({ description: 'The channel category' })

export type ChannelCategory = Schema.Schema.Type<typeof ChannelCategorySchema>

export const ChannelColumnSchema = Schema.Struct({
  channelColumnDescription: Schema.optionalKey(ChannelColumnDescriptionSchema),
  channelColumnId: BeezUPCommonChannelColumnIdSchema,
  channelColumnName: BeezUPCommonChannelColumnNameSchema,
  configuration: ChannelColumnConfigurationSchema,
  position: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The position of the column starting from 1',
    jsonSchemaExamples: ['1'],
  }),
  restrictedValues: Schema.optionalKey(ChannelColumnRestrictedValuesSchema),
  showInMapping: ChannelColumnShowInMappingSchema,
}).annotate({ description: 'The channel column' })

export type ChannelColumn = Schema.Schema.Type<typeof ChannelColumnSchema>

export const ChannelFirstLevelCategorySchema = Schema.Struct({
  channelCategoryChannelCode: Schema.optionalKey(ChannelCategoryChannelCodeSchema),
  channelCategoryColumnOverrides: Schema.optionalKey(ChannelCategoryColumnOverridesSchema),
  channelCategoryDefaultCost: Schema.optionalKey(ChannelCategoryDefaultCostSchema),
  channelCategoryId: BeezUPCommonChannelCategoryIdSchema,
  channelCategoryLevel: ChannelCategoryLevelSchema,
  channelCategoryName: Schema.String.annotate({
    description: 'The channel category name',
    jsonSchemaExamples: ['Clothing'],
  }),
  subCategories: Schema.optionalKey(Schema.Array(ChannelCategorySchema)),
}).annotate({ description: 'The first level category with his sub categories' })

export type ChannelFirstLevelCategory = Schema.Schema.Type<typeof ChannelFirstLevelCategorySchema>

export const LinksGetChannelInfoLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      { href: '/v2/user/channels/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0', method: 'GET' },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetChannelInfoLink = Schema.Schema.Type<typeof LinksGetChannelInfoLinkSchema>

export const ChannelHeaderLinksSchema = Schema.Struct({
  self: Schema.optionalKey(LinksGetChannelInfoLinkSchema),
}).annotate({ description: 'The links related to an available channel' })

export type ChannelHeaderLinks = Schema.Schema.Type<typeof ChannelHeaderLinksSchema>

export const ChannelHeaderSchema = Schema.Struct({
  channelId: BeezUPCommonChannelIdSchema,
  channelLogoUrl: BeezUPCommonHttpUrlSchema,
  channelName: BeezUPCommonChannelNameSchema,
  links: ChannelHeaderLinksSchema,
  types: Schema.Array(Schema.String).annotate({
    description: 'The type list related to a channel',
    jsonSchemaExamples: [['Marketplace']],
  }),
}).annotate({ description: 'The available channel' })

export type ChannelHeader = Schema.Schema.Type<typeof ChannelHeaderSchema>

export const ChannelInfoSchema = Schema.Struct({
  beezUPOffer: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Indicate the BeezUP offer',
      jsonSchemaExamples: ['First month free'],
    }),
  ),
  channelDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Indicae a description to the channel',
      jsonSchemaExamples: [
        'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Mollitia dolorum, animi voluptatibus maiores, assumenda maxime illum, labore quae quas ducimus laudantium provident veritatis doloremque dignissimos eum. Error magni illum autem.',
      ],
    }),
  ),
  channelId: BeezUPCommonChannelIdSchema,
  channelLogoUrl: Schema.optionalKey(BeezUPCommonHttpUrlSchema),
  channelName: BeezUPCommonChannelNameSchema,
  details: Schema.optionalKey(
    Schema.Struct({
      businessModel: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The business model of the channel',
          jsonSchemaExamples: ['CPC'],
        }),
      ),
      category: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The channel category',
          jsonSchemaExamples: ['NULL'],
        }),
      ),
      channelType: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The channel type',
          jsonSchemaExamples: ['Comparator'],
        }),
      ),
      costs: Schema.optionalKey(
        Schema.String.annotate({
          description: "The cost's description of the channel",
          jsonSchemaExamples: ['CPC variation from 0.10€ to 0.20€'],
        }),
      ),
      homeUrl: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description: 'The home url of the channel',
          jsonSchemaExamples: ['http://www.achetezfacile.com'],
        }),
      ),
      subscriptionLink: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The subscription link to the channel',
          jsonSchemaExamples: ['By Email at : stephanie.gregis@m6.fr\n'],
        }),
      ),
      trackingType: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The tracking type',
          jsonSchemaExamples: ['Redirect'],
        }),
      ),
    }),
  ),
  keyNumbers: Schema.optionalKey(
    Schema.Struct({
      categories: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The estimated category count of the channel',
          jsonSchemaExamples: ['NC'],
        }),
      ),
      products: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The estimated product count of the channel',
          jsonSchemaExamples: ['1M'],
        }),
      ),
      stores: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The estimated store count of the channel',
          jsonSchemaExamples: ['3000'],
        }),
      ),
      viewsPerMonth: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The estimated view count per month of the channel',
          jsonSchemaExamples: ['3M'],
        }),
      ),
    }),
  ),
  salesContact: Schema.optionalKey(
    Schema.Struct({
      email: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
        ).annotate({
          description: 'Indicate the sales contact email',
          jsonSchemaExamples: ['stephanie.gregis@m6.fr'],
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Indicate the BeezUP offer',
          jsonSchemaExamples: ['Stéphanie Gregis'],
        }),
      ),
      phoneNumber: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The sales contact phone number',
          jsonSchemaExamples: ['0033 6 08 87 85 45'],
        }),
      ),
    }),
  ),
  technicalContact: Schema.optionalKey(
    Schema.Struct({
      email: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The technical contact email',
          jsonSchemaExamples: ['pierre.guedon@m6.fr'],
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The technical contact name',
          jsonSchemaExamples: ['Pierre Guédon'],
        }),
      ),
      phoneNumber: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The technical contact phone number',
          jsonSchemaExamples: ['NC'],
        }),
      ),
    }),
  ),
})

export type ChannelInfo = Schema.Schema.Type<typeof ChannelInfoSchema>

export const ChannelRootCategorySchema = Schema.Struct({
  firstLevelCategories: Schema.Array(ChannelFirstLevelCategorySchema),
}).annotate({ description: 'Get channel first level category list' })

export type ChannelRootCategory = Schema.Schema.Type<typeof ChannelRootCategorySchema>

export const ClearMerchantOrderInfoListRequestSchema = Schema.Struct({
  orders: Schema.Array(OrderIdentifierSchema)
    .check(Schema.isMinLength(1), Schema.isMaxLength(100), Schema.isUnique())
    .annotate({
      jsonSchemaExamples: [
        [
          { accountId: '1234', beezUPOrderId: '0', marketplaceTechnicalCode: 'Amazon' },
          { accountId: '5678', beezUPOrderId: '0', marketplaceTechnicalCode: 'Amazon' },
          { accountId: '9876', beezUPOrderId: '0', marketplaceTechnicalCode: 'Ebay' },
        ],
      ],
    }),
})

export type ClearMerchantOrderInfoListRequest = Schema.Schema.Type<
  typeof ClearMerchantOrderInfoListRequestSchema
>

export const ClickIncludedAndAdditionalClickPriceSchema = Schema.Struct({
  additionalClickPrice: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The additional click price' }),
  ),
  clickIncluded: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The click included' }),
  ),
})

export type ClickIncludedAndAdditionalClickPrice = Schema.Schema.Type<
  typeof ClickIncludedAndAdditionalClickPriceSchema
>

export const ClickIncludedAndVariablePriceSchema = Schema.Struct({
  clickIncluded: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Click included' }),
  ),
  variablePrice: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The pricing applied for this range' }),
  ),
})

export type ClickIncludedAndVariablePrice = Schema.Schema.Type<
  typeof ClickIncludedAndVariablePriceSchema
>

export const ProductValuesSchema = Schema.Record(Schema.String, Schema.String).annotate({
  description: 'The key is the column identifier',
  jsonSchemaExamples: [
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
})

export type ProductValues = Schema.Schema.Type<typeof ProductValuesSchema>

export const ComputeExpressionRequestSchema = Schema.Struct({
  encryptedExpression: EncryptedExpressionSchema,
  productValues: ProductValuesSchema,
}).annotate({
  description: 'The request message to compute an expression based on the provided product values',
})

export type ComputeExpressionRequest = Schema.Schema.Type<typeof ComputeExpressionRequestSchema>

export const ConfigureAutoImportIntervalRequestSchema = Schema.Struct({
  interval: Schema.String.check(
    Schema.isPattern(
      /(00:1[5-9])|(00:[2-5][0-9])|(0[1-9]:[0-5][0-9])|(1[0-9]:[0-5][0-9])|(2[0-3]:[0-5][0-9])/,
    ),
  ).annotate({
    description: 'Indicate the interval in time span. (i.e. "04:00:00" for every 4 hours)',
    jsonSchemaExamples: ['04:00:00'],
  }),
}).annotate({ description: 'The message request to configure the auto import interval' })

export type ConfigureAutoImportIntervalRequest = Schema.Schema.Type<
  typeof ConfigureAutoImportIntervalRequestSchema
>

export const ConfigureAutomaticTransitionRequestSchema = Schema.Struct({
  automaticTransitions: Schema.Array(AutomaticTransitionSchema),
})

export type ConfigureAutomaticTransitionRequest = Schema.Schema.Type<
  typeof ConfigureAutomaticTransitionRequestSchema
>

export const ConfigureCatalogColumnCatalogRequestSchema = Schema.Struct({
  catalogColumn: CatalogColumnSchema,
}).annotate({ description: 'The request to configure a catalog column' })

export type ConfigureCatalogColumnCatalogRequest = Schema.Schema.Type<
  typeof ConfigureCatalogColumnCatalogRequestSchema
>

export const ConfigureCategoryRequestSchema = Schema.Struct({
  channelCatalogCategories: Schema.Array(ChannelCatalogCategoryConfigurationSchema),
  overrideSubCategoryMappings: Schema.Boolean.annotate({
    description:
      'Great feature! In case of mapping to parent channel category, you can ask to override the mapping of all sub channel category to this catalog category path',
    jsonSchemaExamples: ['true'],
  }),
}).annotate({
  description:
    'The request message to make a mapping between catalog category path and a channel category path',
})

export type ConfigureCategoryRequest = Schema.Schema.Type<typeof ConfigureCategoryRequestSchema>

export const ConsumptionAvailabilityStatusSchema = Schema.Literals([
  'Available',
  'Degraded',
  'Unavailable',
]).annotate({ description: 'The subscription consumption status' })

export type ConsumptionAvailabilityStatus = Schema.Schema.Type<
  typeof ConsumptionAvailabilityStatusSchema
>

export const ContractBillingPeriodInfoSchema = Schema.Struct({
  amountBillingPeriodDiscount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The amount discounted related to the billing period',
      jsonSchemaExamples: ['20.0'],
    }),
  ),
  billingPeriodInMonth: Schema.optionalKey(BillingPeriodInMonthSchema),
  billingPeriodPercentDiscount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The discount percent related to the billing period',
      jsonSchemaExamples: ['10.0'],
    }),
  ),
}).annotate({ description: 'Describe the billing period information related to the offer.' })

export type ContractBillingPeriodInfo = Schema.Schema.Type<typeof ContractBillingPeriodInfoSchema>

export const ContractBonusInfoSchema = Schema.Struct({
  bonuses: Schema.Array(BonusInfoSchema),
}).annotate({ description: 'Describe the bonus information related to your current contract.' })

export type ContractBonusInfo = Schema.Schema.Type<typeof ContractBonusInfoSchema>

export const ContractClickInfoSchema = Schema.Struct({
  additionalClickPrice: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The addition click price in the offer',
      jsonSchemaExamples: ['0.001'],
    }),
  ),
  clickIncluded: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The click included in the offer',
      jsonSchemaExamples: ['5000'],
    }),
  ),
  initialOfferClickIncluded: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The click included in your current contract',
      jsonSchemaExamples: ['5000'],
    }),
  ),
}).annotate({ description: 'Describe the click information related to the offer.' })

export type ContractClickInfo = Schema.Schema.Type<typeof ContractClickInfoSchema>

export const CouponOfferCodeSchema = Schema.String.check(
  Schema.isPattern(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  ),
).annotate({
  description: 'Your special coupon offer identifier',
  jsonSchemaExamples: ['04efc310-bc25-4710-a83a-faf200284fe5'],
})

export type CouponOfferCode = Schema.Schema.Type<typeof CouponOfferCodeSchema>

export const PaymentMethodSchema = Schema.Literals([
  'Transfer',
  'Debit',
  'Paypal',
  'Check',
  'CreditNote',
  'Loss',
  'OnlinePayment',
])
  .pipe(Schema.withDecodingDefault(Effect.succeed('OnlinePayment')))
  .annotate({ description: 'Payment method' })

export type PaymentMethod = Schema.Schema.Type<typeof PaymentMethodSchema>

export const FixedAndVariableClickModelInfoSchema = Schema.Struct({
  clickIncludedAndAdditionalClickPrices: Schema.Array(ClickIncludedAndAdditionalClickPriceSchema),
}).annotate({
  description: 'Internal usage: Old offer type. Describe the fix and variable model information',
})

export type FixedAndVariableClickModelInfo = Schema.Schema.Type<
  typeof FixedAndVariableClickModelInfoSchema
>

export const OfferIdSchema = Schema.Number.check(
  Schema.isInt32(),
  Schema.isGreaterThanOrEqualTo(1),
).annotate({
  description: 'The offer id based on /offers. Not a free offer of course.',
  jsonSchemaExamples: ['1'],
})

export type OfferId = Schema.Schema.Type<typeof OfferIdSchema>

export const VariableModelInfoSchema = Schema.Struct({
  clickIncludedAndVariablePrices: Schema.Array(ClickIncludedAndVariablePriceSchema).annotate({
    description: 'Click included with variable pricing information',
  }),
  overflowClickCount: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The overflow click count',
  }),
  overflowClickPrice: Schema.Number.annotate({ description: 'The overflow click price' }),
}).annotate({
  description: 'Internal usage: Old offer type. Describe the fix and variable model information',
})

export type VariableModelInfo = Schema.Schema.Type<typeof VariableModelInfoSchema>

export const ContractCommitmentInfoSchema = Schema.Struct({
  commercialCreatorUserId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
      ),
    ).annotate({
      description: 'The commercial that is responsible of the creation of your account',
      jsonSchemaExamples: ['6e07814d-26a9-494b-91b2-e5ed0b9aba8c'],
    }),
  ),
  commercialUserId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
      ),
    ).annotate({
      description: 'Your current commercial user id',
      jsonSchemaExamples: ['0ddc2b79-10fe-4071-8161-42faa897082f'],
    }),
  ),
  commitmentCalculatedFinishDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'The commitment end date related to the offer',
      jsonSchemaExamples: ['2017-06-02'],
    }),
  ),
  commitmentPeriodInMonth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The commitment period in month related to the offer',
      jsonSchemaExamples: ['1'],
    }),
  ),
  contractType: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Internal usage: Old offer type. Your contract type',
      jsonSchemaExamples: ['1234'],
    }),
  ),
  couponOfferCode: Schema.optionalKey(CouponOfferCodeSchema),
  currentContractId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
      ),
    ).annotate({
      description: 'Your current contract id',
      jsonSchemaExamples: ['dce56457-aa23-478d-8d76-b56eb9be799f'],
    }),
  ),
  currentContractTerminationDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'The current contract termination date',
      jsonSchemaExamples: ['2017-06-02'],
    }),
  ),
  currentCustomerPaymentMethod: Schema.optionalKey(PaymentMethodSchema),
  fixedAndVariableClickInfo: Schema.optionalKey(FixedAndVariableClickModelInfoSchema),
  isCustomerWantsToTerminateHisContract: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "If true, this means you want to leave us and that's sad... :'-(",
      jsonSchemaExamples: ['false'],
    }),
  ),
  isModelMustBeTransmittedInNewContract: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Internal usage: Old offer type. Is the current contract model needs to be converted into a new contract type',
      jsonSchemaExamples: ['false'],
    }),
  ),
  minBillingPeriodInMonths: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The minimum billing period in month authorized for this offer.',
      jsonSchemaExamples: ['1'],
    }),
  ),
  model: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Interal usage: Old offer type. The model description',
      jsonSchemaExamples: ['BLABLA'],
    }),
  ),
  newContractStartDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The start date related to the offer',
      jsonSchemaExamples: ['2017-05-01T13:02:24'],
    }),
  ),
  offerId: Schema.optionalKey(OfferIdSchema),
  offerName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The offer Name', jsonSchemaExamples: ['Premium'] }),
  ),
  paymentDelayInDays: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The payment delay in days related to the offer',
      jsonSchemaExamples: ['1'],
    }),
  ),
  paymentMethodAuthorized: Schema.optionalKey(PaymentMethodSchema),
  requestedPaymentMethod: Schema.optionalKey(PaymentMethodSchema),
  trialPeriodFinishDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'The trial period end date related to the offer' }),
  ),
  trialPeriodInMonth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The trial period in month related to the offer',
      jsonSchemaExamples: ['0'],
    }),
  ),
  variableModelInfo: Schema.optionalKey(VariableModelInfoSchema),
}).annotate({ description: 'Describe the commitment information related to the offer.' })

export type ContractCommitmentInfo = Schema.Schema.Type<typeof ContractCommitmentInfoSchema>

export const PromotionalCodeValiditySchema = Schema.Literals([
  'None',
  'Valid',
  'Invalid',
  'ExpiredOrInactive',
]).annotate({ description: 'Indicate the validaty of the discount', jsonSchemaExamples: ['Valid'] })

export type PromotionalCodeValidity = Schema.Schema.Type<typeof PromotionalCodeValiditySchema>

export const ContractDiscountInfoSchema = Schema.Struct({
  amountCodePromoDiscount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The discount amount', jsonSchemaExamples: ['101.42'] }),
  ),
  amountCodePromoDiscountPerMonth: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The amount discounted per month',
      jsonSchemaExamples: ['101.42'],
    }),
  ),
  couponDiscountCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The discount code',
      jsonSchemaExamples: ['I-LOVE-BEEZUP'],
    }),
  ),
  couponDiscountId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Internal use: The discount id',
      jsonSchemaExamples: ['1'],
    }),
  ),
  customerHasActualDiscount: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Do you have currently a discount on your contract ?',
      jsonSchemaExamples: ['true'],
    }),
  ),
  discountDurationInMonth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Duration of the discount in month',
      jsonSchemaExamples: ['1'],
    }),
  ),
  isCouponDiscountLinkedToCouponOffer: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Is this discount is related to a coupon offer',
      jsonSchemaExamples: ['true'],
    }),
  ),
  percentDiscount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Percentage of the discount',
      jsonSchemaExamples: ['20.0'],
    }),
  ),
  promotionalCodeValidity: Schema.optionalKey(PromotionalCodeValiditySchema),
}).annotate({ description: 'Describe the discount information related to the offer.' })

export type ContractDiscountInfo = Schema.Schema.Type<typeof ContractDiscountInfoSchema>

export const ContractIdSchema = Schema.String.check(
  Schema.isPattern(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  ),
).annotate({
  description: 'Your contract identifier',
  jsonSchemaExamples: ['7098487a-86f6-4322-b8a5-b67f7363b3e7'],
})

export type ContractId = Schema.Schema.Type<typeof ContractIdSchema>

export const StoreCountSchema = Schema.Number.check(
  Schema.isInt32(),
  Schema.isGreaterThanOrEqualTo(1),
).annotate({
  description: 'The store count you want to have in your contract.',
  jsonSchemaExamples: ['1'],
})

export type StoreCount = Schema.Schema.Type<typeof StoreCountSchema>

export const ContractInfoSchema = Schema.Struct({
  additionalClickPrice: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Additional click price' }),
  ),
  billingPeriodInMonth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The billing period in month' }),
  ),
  billingPeriodPercentDiscount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The percent discount related to the billing period' }),
  ),
  clickIncluded: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The click included' }),
  ),
  commitmentCalculatedFinishUtcDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The calculated end date of commitment' }),
  ),
  commitmentPeriodInMonth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The commitment period in month',
    }),
  ),
  contractId: Schema.optionalKey(ContractIdSchema),
  currencyCode: Schema.optionalKey(BeezUPCommonCurrencyCodeSchema),
  discountDurationInMonth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The discount duration in month',
    }),
  ),
  discountEndUtcDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The end of your discount' }),
  ),
  fixedAndVariableClickInfo: Schema.optionalKey(FixedAndVariableClickModelInfoSchema),
  fixedPrice: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The fixed price of your contract' }),
  ),
  ipUserCreation: Schema.optionalKey(
    Schema.String.annotate({ description: 'The IP of the user who creates the contract' }),
  ),
  ipUserModification: Schema.optionalKey(
    Schema.String.annotate({ description: 'The IP of the user who modified the contract' }),
  ),
  isCommitmentRenewalAutomatically: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Is commitment is automatically renewed' }),
  ),
  isModifiableContract: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Is the contract is modifiable ?' }),
  ),
  offerId: Schema.optionalKey(OfferIdSchema),
  offerName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The offer name based on /offers' }),
  ),
  percentDiscount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The percent of the discount' }),
  ),
  startUtcDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The start date of your contract' }),
  ),
  storeCount: Schema.optionalKey(StoreCountSchema),
  trialPeriodInMonth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The trial period in month' }),
  ),
  variableModelInfo: Schema.optionalKey(VariableModelInfoSchema),
}).annotate({ description: 'Describe the conditions of a contract' })

export type ContractInfo = Schema.Schema.Type<typeof ContractInfoSchema>

export const ContractMoneyInfoSchema = Schema.Struct({
  amountExcludingTaxesAndExcludingCodePromoDiscountIncludingBillingPeriodDiscount:
    Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'The amount excluding taxes and excluding code promo discount including billing period discount.',
      }),
    ),
  amountExcludingTaxesAndExcludingDiscounts: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The amount excluding taxes and excluding discounts.' }),
  ),
  amountExcludingTaxesIncludingDiscounts: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The amount excluding taxes including discounts.' }),
  ),
  amountExcludingTaxesIncludingDiscountsPerMonth: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The amount excluding taxes including discounts per month.',
    }),
  ),
  amountIncludingTaxesExcludingDiscountIncludingBillingPeriodDiscount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The amount including taxes excluding discount including billing period discount.',
    }),
  ),
  amountIncludingTaxesIncludingDiscounts: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The amount including taxes including discounts.' }),
  ),
  amountTaxesExcludingDiscountIncludingBillingPeriodDiscount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The taxes excluding discount including billing period discount.',
    }),
  ),
  amountTaxesIncludingDiscounts: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Taxes including discounts.' }),
  ),
  currencyCode: Schema.optionalKey(BeezUPCommonCurrencyCodeSchema),
  initialOfferFixedPrice: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The initial offer fixed price.' }),
  ),
  vatPercent: Schema.optionalKey(Schema.Number.annotate({ description: 'The VAT percent.' })),
}).annotate({ description: 'Describe the pricing information related to the offer.' })

export type ContractMoneyInfo = Schema.Schema.Type<typeof ContractMoneyInfoSchema>

export const ContractStoreInfoSchema = Schema.Struct({
  additionalStorePrice: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The additional store price.' }),
  ),
  maxStoreCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The maximum store count related to the offer.',
    }),
  ),
  minStoreCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The minimum store count related to the offer.',
    }),
  ),
  ownedStoreCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The owned store count.' }),
  ),
  storeCount: Schema.optionalKey(StoreCountSchema),
  storeIncluded: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The store count included in the offer.',
    }),
  ),
}).annotate({ description: 'Describe the store information related to the offer.' })

export type ContractStoreInfo = Schema.Schema.Type<typeof ContractStoreInfoSchema>

export const ContractTerminationReasonSchema = Schema.String.annotate({
  description: 'The termination reason, if your current contract is scheduled to be terminated.',
  jsonSchemaExamples: ["I'm crazy, I want to leave your splendid service..."],
})

export type ContractTerminationReason = Schema.Schema.Type<typeof ContractTerminationReasonSchema>

export const ContractTerminationReasonTypeSchema = Schema.Number.check(Schema.isInt32()).annotate({
  description:
    'The contract termination reason type identifier, if your current contract is scheduled to be terminated. The value is based on the list of values /user/lov/ContractTerminationReason',
  jsonSchemaExamples: ['1'],
})

export type ContractTerminationReasonType = Schema.Schema.Type<
  typeof ContractTerminationReasonTypeSchema
>

export const LinksTerminateCurrentContractLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      { href: '/v2/user/customer/contracts/current/disableAutoRenewal', method: 'POST' },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksTerminateCurrentContractLink = Schema.Schema.Type<
  typeof LinksTerminateCurrentContractLinkSchema
>

export const LinksReactivateCurrentContractLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      { href: '/v2/user/customer/contracts/current/reenableAutoRenewal', method: 'POST' },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksReactivateCurrentContractLink = Schema.Schema.Type<
  typeof LinksReactivateCurrentContractLinkSchema
>

export const CurrentContractInfoLinksSchema = Schema.Struct({
  disable: Schema.optionalKey(LinksTerminateCurrentContractLinkSchema),
  reenable: Schema.optionalKey(LinksReactivateCurrentContractLinkSchema),
})

export type CurrentContractInfoLinks = Schema.Schema.Type<typeof CurrentContractInfoLinksSchema>

export const CurrentContractInfoSchema = (() => {
  const M0 = ContractInfoSchema
  const M1 = Schema.Struct({ links: CurrentContractInfoLinksSchema }).annotate({
    description: 'Get the conditions of your current contract',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type CurrentContractInfo = Schema.Schema.Type<typeof CurrentContractInfoSchema>

export const LinksCreateContractLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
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
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksCreateContractLink = Schema.Schema.Type<typeof LinksCreateContractLinkSchema>

export const LinksGetContractsLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [{ href: '/v2/user/customer/contracts', method: 'GET' }],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetContractsLink = Schema.Schema.Type<typeof LinksGetContractsLinkSchema>

export const ContractsLinksSchema = Schema.Struct({
  create: Schema.optionalKey(LinksCreateContractLinkSchema),
  self: Schema.optionalKey(LinksGetContractsLinkSchema),
})

export type ContractsLinks = Schema.Schema.Type<typeof ContractsLinksSchema>

export const LinksDeleteNextContractLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [{ href: '/v2/user/customer/contracts/next', method: 'DELETE' }],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksDeleteNextContractLink = Schema.Schema.Type<
  typeof LinksDeleteNextContractLinkSchema
>

export const NextContractInfoLinksSchema = Schema.Struct({
  delete: Schema.optionalKey(LinksDeleteNextContractLinkSchema),
})

export type NextContractInfoLinks = Schema.Schema.Type<typeof NextContractInfoLinksSchema>

export const NextContractInfoSchema = (() => {
  const M0 = ContractInfoSchema
  const M1 = Schema.Struct({ links: NextContractInfoLinksSchema }).annotate({
    description: 'Get the conditions of your next contract',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type NextContractInfo = Schema.Schema.Type<typeof NextContractInfoSchema>

export const ContractsSchema = Schema.Struct({
  current: Schema.optionalKey(CurrentContractInfoSchema),
  links: ContractsLinksSchema,
  next: Schema.optionalKey(NextContractInfoSchema),
})

export type Contracts = Schema.Schema.Type<typeof ContractsSchema>

export const CopyOptimisationRequestSchema = Schema.Struct({
  channelIdSource: BeezUPCommonChannelIdSchema,
  channelIdTarget: BeezUPCommonChannelIdSchema,
  keepExistingOptimisation: Schema.Boolean.annotate({
    description: 'If true the existing optimisation will be kept',
    jsonSchemaExamples: ['false'],
  }),
}).annotate({ description: 'Copy the optimisation between 2 channels' })

export type CopyOptimisationRequest = Schema.Schema.Type<typeof CopyOptimisationRequestSchema>

export const CopyOptimisationResponseSchema = Schema.Struct({
  catalogProductCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The catalog product count',
    jsonSchemaExamples: ['101'],
  }),
  channel: BeezUPCommonChannelBasicInfoSchema,
  enabledProductCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The enabled product count',
    jsonSchemaExamples: ['101'],
  }),
}).annotate({ description: 'Products optimisatisation copied' })

export type CopyOptimisationResponse = Schema.Schema.Type<typeof CopyOptimisationResponseSchema>

export const CouponDiscountCodeSchema = Schema.String.annotate({
  description: 'The coupon discount code',
  jsonSchemaExamples: ['I-LOVE-BEEZUP'],
})

export type CouponDiscountCode = Schema.Schema.Type<typeof CouponDiscountCodeSchema>

export const OfferRequestSchema = Schema.Struct({
  billingPeriodInMonth: BillingPeriodInMonthSchema,
  couponDiscountCode: Schema.optionalKey(CouponDiscountCodeSchema),
  couponOfferCode: Schema.optionalKey(CouponOfferCodeSchema),
  offerId: OfferIdSchema,
  storeCount: StoreCountSchema,
})

export type OfferRequest = Schema.Schema.Type<typeof OfferRequestSchema>

export const CreateContractSchema = OfferRequestSchema

export type CreateContract = Schema.Schema.Type<typeof CreateContractSchema>

export const CreateContractResponseLinksSchema = Schema.Struct({
  contracts: Schema.optionalKey(LinksGetContractsLinkSchema),
  self: Schema.optionalKey(LinksCreateContractLinkSchema),
})

export type CreateContractResponseLinks = Schema.Schema.Type<
  typeof CreateContractResponseLinksSchema
>

export const CreateContractResponseSchema = Schema.Struct({
  info: Schema.optionalKey(BeezUPCommonInfoSummariesSchema),
  links: Schema.optionalKey(CreateContractResponseLinksSchema),
})

export type CreateContractResponse = Schema.Schema.Type<typeof CreateContractResponseSchema>

export const CreateCustomColumnRequestSchema = Schema.Struct({
  displayGroupName: DisplayGroupNameSchema,
  encryptedBlocklyExpression: EncryptedBlocklyExpressionSchema,
  encryptedExpression: EncryptedExpressionSchema,
  userColumnName: UserColumNameSchema,
}).annotate({ description: 'The request message to create a custom column' })

export type CreateCustomColumnRequest = Schema.Schema.Type<typeof CreateCustomColumnRequestSchema>

export const OptimisationActionNameSchema = Schema.Literals(['reenable', 'disable']).annotate({
  description: 'The optimisation action',
  jsonSchemaExamples: ['reenable'],
})

export type OptimisationActionName = Schema.Schema.Type<typeof OptimisationActionNameSchema>

export const CreateRuleRequestSchema = Schema.Struct({
  endUtcDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The end validity utc date of the rule',
      jsonSchemaExamples: ['2017-09-30T10:42:40.001Z'],
    }),
  ),
  optimisationActionName: OptimisationActionNameSchema,
  reportFilterId: Schema.String.check(
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({
    description: 'The report filter to use for the rule',
    jsonSchemaExamples: ['fb19c53c-2f63-4262-9d94-2d7faa500acd'],
  }),
  ruleName: Schema.String.annotate({
    description: 'The name of the rule',
    jsonSchemaExamples: ['My rule'],
  }),
  startUtcDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The start validity utc date of the rule',
      jsonSchemaExamples: ['2016-08-29T09:12:33.001Z'],
    }),
  ),
})

export type CreateRuleRequest = Schema.Schema.Type<typeof CreateRuleRequestSchema>

export const StoreCountryIsoCodeAlpha3Schema = Schema.String.annotate({
  description: 'The country iso code alpha 3 based on the list of values /user/lov/StoreCountry',
  jsonSchemaExamples: ['DEU'],
})

export type StoreCountryIsoCodeAlpha3 = Schema.Schema.Type<typeof StoreCountryIsoCodeAlpha3Schema>

export const StoreNameSchema = Schema.String.annotate({
  description: 'The store name. Must be unique.',
  jsonSchemaExamples: ['My Store'],
})

export type StoreName = Schema.Schema.Type<typeof StoreNameSchema>

export const StoreSectorSchema = Schema.String.annotate({
  description: "The store's sector based on the list of values /user/lov/ParamSector",
  jsonSchemaExamples: ['ANIMALERIE'],
})

export type StoreSector = Schema.Schema.Type<typeof StoreSectorSchema>

export const StoreSectorsSchema = Schema.Array(StoreSectorSchema).annotate({
  description: "The store's sectors based on the list of values /user/lov/ParamSector",
  jsonSchemaExamples: [['ANIMALERIE', 'AUTOMOTO']],
})

export type StoreSectors = Schema.Schema.Type<typeof StoreSectorsSchema>

export const StoreUrlSchema = Schema.String.check(
  Schema.isPattern(/^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/),
).annotate({ description: 'The url of your store', jsonSchemaExamples: ['http://www.mystore.com'] })

export type StoreUrl = Schema.Schema.Type<typeof StoreUrlSchema>

export const CreateStoreRequestSchema = Schema.Struct({
  countryIsoCodeAlpha3: StoreCountryIsoCodeAlpha3Schema,
  id: Schema.optionalKey(BeezUPCommonStoreIdSchema),
  name: StoreNameSchema,
  sectors: StoreSectorsSchema,
  url: StoreUrlSchema,
}).annotate({
  description:
    'The request to create a store. The store identifier is optional, if null it will be automatically computed.',
})

export type CreateStoreRequest = Schema.Schema.Type<typeof CreateStoreRequestSchema>

export const SubscriptionMerchantApplicationNameSchema = Schema.String.annotate({
  description: 'The name of your application',
  jsonSchemaExamples: ['MyApp'],
})

export type SubscriptionMerchantApplicationName = Schema.Schema.Type<
  typeof SubscriptionMerchantApplicationNameSchema
>

export const SubscriptionMerchantApplicationVersionSchema = Schema.String.pipe(
  Schema.withDecodingDefault(Effect.succeed('1.0')),
).annotate({ description: 'The version of your application', jsonSchemaExamples: ['1.0'] })

export type SubscriptionMerchantApplicationVersion = Schema.Schema.Type<
  typeof SubscriptionMerchantApplicationVersionSchema
>

export const EmailSchema = Schema.String.check(
  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  Schema.isPattern(/^(.+)@(.+)$/),
).annotate({ description: 'The email', jsonSchemaExamples: ['paulsimon@mysupercompany.com'] })

export type Email = Schema.Schema.Type<typeof EmailSchema>

export const SubscriptionNameSchema = Schema.String.annotate({
  description: 'The subscription name you want to use',
  jsonSchemaExamples: ['MySubscriptionName'],
})

export type SubscriptionName = Schema.Schema.Type<typeof SubscriptionNameSchema>

export const HttpUrlSchema = Schema.String.check(
  Schema.isPattern(/^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/),
).annotate({
  description:
    'The URL <a href="https://en.wikipedia.org/wiki/URL">https://en.wikipedia.org/wiki/URL</a>',
  jsonSchemaExamples: ['http://www.mydomain.com'],
})

export type HttpUrl = Schema.Schema.Type<typeof HttpUrlSchema>

export const CreateSubscriptionRequestSchema = Schema.Struct({
  merchantApplicationName: SubscriptionMerchantApplicationNameSchema,
  merchantApplicationVersion: SubscriptionMerchantApplicationVersionSchema,
  merchantEmailAlert: Schema.optionalKey(EmailSchema),
  name: SubscriptionNameSchema,
  targetUrl: HttpUrlSchema,
})

export type CreateSubscriptionRequest = Schema.Schema.Type<typeof CreateSubscriptionRequestSchema>

export const ExpirationMonthSchema = Schema.Number.check(
  Schema.isInt32(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(12),
).annotate({ description: 'Expiration Month', jsonSchemaExamples: ['12'] })

export type ExpirationMonth = Schema.Schema.Type<typeof ExpirationMonthSchema>

export const ExpirationYearSchema = Schema.Number.check(
  Schema.isInt32(),
  Schema.isGreaterThanOrEqualTo(2017),
  Schema.isLessThanOrEqualTo(9000),
).annotate({ description: 'Expiration Year', jsonSchemaExamples: ['2017'] })

export type ExpirationYear = Schema.Schema.Type<typeof ExpirationYearSchema>

export const CreditCardInfoSchema = Schema.Struct({
  cardNumber: CardNumberSchema,
  cardVerificationCode: CardVerificationCodeSchema,
  expirationMonth: ExpirationMonthSchema,
  expirationYear: ExpirationYearSchema,
})

export type CreditCardInfo = Schema.Schema.Type<typeof CreditCardInfoSchema>

export const CreditCardInfoWithCardTypeSchema = Schema.Struct({
  cardNumber: CardNumberSchema,
  cardType: Schema.String.annotate({
    description: 'Your credit card type. Example: VISA, MasterCard, etc...',
    jsonSchemaExamples: ['VISA'],
  }),
  expirationMonth: ExpirationMonthSchema,
  expirationYear: ExpirationYearSchema,
})

export type CreditCardInfoWithCardType = Schema.Schema.Type<typeof CreditCardInfoWithCardTypeSchema>

export const CreditCardInfoResponseLinksSchema = Schema.Struct({
  saveCreditCardInfo: LinksSaveCreditCardInfoLinkSchema,
  self: LinksGetCreditCardInfoLinkSchema,
}).annotate({ description: 'The different actions you can make on this offer' })

export type CreditCardInfoResponseLinks = Schema.Schema.Type<
  typeof CreditCardInfoResponseLinksSchema
>

export const CreditCardInfoResponseSchema = Schema.Struct({
  creditCardInfo: Schema.optionalKey(CreditCardInfoWithCardTypeSchema),
  currentPaymentMethod: PaymentMethodSchema,
  info: Schema.optionalKey(BeezUPCommonInfoSummariesSchema),
  links: CreditCardInfoResponseLinksSchema,
})

export type CreditCardInfoResponse = Schema.Schema.Type<typeof CreditCardInfoResponseSchema>

export const CultureNameSchema = Schema.String.annotate({
  description: 'If the error is translated, the culture name will be indicated',
  jsonSchemaExamples: ['en'],
})

export type CultureName = Schema.Schema.Type<typeof CultureNameSchema>

export const CurrencyCodeSchema = Schema.String.check(Schema.isPattern(/^[A-Z]{3}$/)).annotate({
  description:
    'The currency code <a href="https://en.wikipedia.org/wiki/ISO_4217">(ISO 4217)</a>\n',
  jsonSchemaExamples: ['EUR'],
})

export type CurrencyCode = Schema.Schema.Type<typeof CurrencyCodeSchema>

export const LinksCatalogDeleteCustomColumnLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/customColumns/5b56bb78-bc0b-485e-abd8-8db7eed995cb',
        method: 'DELETE',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksCatalogDeleteCustomColumnLink = Schema.Schema.Type<
  typeof LinksCatalogDeleteCustomColumnLinkSchema
>

export const LinksCatalogGetCustomColumnExpressionLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/customColumns/5b56bb78-bc0b-485e-abd8-8db7eed995cb/expression',
        method: 'GET',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksCatalogGetCustomColumnExpressionLink = Schema.Schema.Type<
  typeof LinksCatalogGetCustomColumnExpressionLinkSchema
>

export const LinksCatalogChangeCustomColumnUserNameLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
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
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksCatalogChangeCustomColumnUserNameLink = Schema.Schema.Type<
  typeof LinksCatalogChangeCustomColumnUserNameLinkSchema
>

export const LinksCatalogSaveCustomColumnLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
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
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksCatalogSaveCustomColumnLink = Schema.Schema.Type<
  typeof LinksCatalogSaveCustomColumnLinkSchema
>

export const LinksCatalogChangeCustomColumnExpressionLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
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
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksCatalogChangeCustomColumnExpressionLink = Schema.Schema.Type<
  typeof LinksCatalogChangeCustomColumnExpressionLinkSchema
>

export const CustomColumnLinksSchema = Schema.Struct({
  delete: LinksCatalogDeleteCustomColumnLinkSchema,
  expression: LinksCatalogGetCustomColumnExpressionLinkSchema,
  rename: LinksCatalogChangeCustomColumnUserNameLinkSchema,
  save: LinksCatalogSaveCustomColumnLinkSchema,
  saveExpression: LinksCatalogChangeCustomColumnExpressionLinkSchema,
})

export type CustomColumnLinks = Schema.Schema.Type<typeof CustomColumnLinksSchema>

export const CustomColumnSchema = Schema.Struct({
  catalogColumnDependencies: Schema.optionalKey(Schema.Array(CatalogColumnNameSchema)),
  configuration: ColumnConfigurationSchema,
  id: ColumnIdSchema,
  links: CustomColumnLinksSchema,
  userColumName: UserColumNameSchema,
}).annotate({ description: 'The custom column configuration' })

export type CustomColumn = Schema.Schema.Type<typeof CustomColumnSchema>

export const CustomColumnListLinksSchema = Schema.Struct({
  add: Schema.optionalKey(LinksCatalogSaveCustomColumnLinkSchema),
  self: LinksCatalogGetCustomColumnsLinkSchema,
})

export type CustomColumnListLinks = Schema.Schema.Type<typeof CustomColumnListLinksSchema>

export const CustomColumnListSchema = Schema.Struct({
  customColumns: Schema.Array(CustomColumnSchema),
  links: CustomColumnListLinksSchema,
})

export type CustomColumnList = Schema.Schema.Type<typeof CustomColumnListSchema>

export const LinksGetFriendInfoLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/customer/friends/{userId}',
        method: 'GET',
        parameters: { userId: { in: 'path', required: true, type: 'string' } },
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetFriendInfoLink = Schema.Schema.Type<typeof LinksGetFriendInfoLinkSchema>

export const LinksGetOfferLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/customer/offers',
        method: 'POST',
        parameters: {
          request: { in: 'body', required: true, schema: 'offerRequest', type: 'object' },
        },
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetOfferLink = Schema.Schema.Type<typeof LinksGetOfferLinkSchema>

export const LinksGetInvoicesLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [{ href: '/v2/user/customer/invoices', method: 'GET' }],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetInvoicesLink = Schema.Schema.Type<typeof LinksGetInvoicesLinkSchema>

export const LinksLogoutLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [{ href: '/v2/user/customer/security/logout', method: 'POST' }],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksLogoutLink = Schema.Schema.Type<typeof LinksLogoutLinkSchema>

export const LinksGetCustomerIndexLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [{ href: '/v2/user/customer', method: 'GET' }],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetCustomerIndexLink = Schema.Schema.Type<typeof LinksGetCustomerIndexLinkSchema>

export const LinksGetStandardOffersLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [{ href: '/v2/user/customer/offers', method: 'GET' }],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetStandardOffersLink = Schema.Schema.Type<typeof LinksGetStandardOffersLinkSchema>

export const LinksGetStoresLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [{ href: '/v2/user/customer/stores', method: 'GET' }],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetStoresLink = Schema.Schema.Type<typeof LinksGetStoresLinkSchema>

export const CustomerIndexLinksSchema = Schema.Struct({
  accountInfo: LinksGetUserAccountInfoLinkSchema,
  billingPeriods: LinksGetBillingPeriodsLinkSchema,
  contracts: Schema.optionalKey(LinksGetContractsLinkSchema),
  friendInfo: LinksGetFriendInfoLinkSchema,
  getOffer: Schema.optionalKey(LinksGetOfferLinkSchema),
  invoices: Schema.optionalKey(LinksGetInvoicesLinkSchema),
  logout: Schema.optionalKey(LinksLogoutLinkSchema),
  self: LinksGetCustomerIndexLinkSchema,
  standardOffers: LinksGetStandardOffersLinkSchema,
  stores: Schema.optionalKey(LinksGetStoresLinkSchema),
}).annotate({ description: 'Gives you want you can do on this API' })

export type CustomerIndexLinks = Schema.Schema.Type<typeof CustomerIndexLinksSchema>

export const CustomerIndexLovLinksSchema = Schema.Struct({
  activeOfferLov: Schema.optionalKey(BeezUPCommonLOVLink3Schema),
  beezUPTimeZoneLov: Schema.optionalKey(BeezUPCommonLOVLink3Schema),
  contractTerminationReasonLov: Schema.optionalKey(BeezUPCommonLOVLink3Schema),
  countryLov: Schema.optionalKey(BeezUPCommonLOVLink3Schema),
  customerStatusLov: Schema.optionalKey(BeezUPCommonLOVLink3Schema),
  invoicePaymentStatusLov: Schema.optionalKey(BeezUPCommonLOVLink3Schema),
  offerLov: Schema.optionalKey(BeezUPCommonLOVLink3Schema),
  storeCountryLov: Schema.optionalKey(BeezUPCommonLOVLink3Schema),
  storeSectorLov: Schema.optionalKey(BeezUPCommonLOVLink3Schema),
})

export type CustomerIndexLovLinks = Schema.Schema.Type<typeof CustomerIndexLovLinksSchema>

export const CustomerIndexSchema = Schema.Struct({
  links: CustomerIndexLinksSchema,
  lovLinks: CustomerIndexLovLinksSchema,
}).annotate({ description: 'The index of the customer API' })

export type CustomerIndex = Schema.Schema.Type<typeof CustomerIndexSchema>

export const DateSearchTypeSchema = Schema.Literals([
  'Modification',
  'Purchase',
  'MarketPlaceModification',
])
  .pipe(Schema.withDecodingDefault(Effect.succeed('Modification')))
  .annotate({ description: 'Indicates on which date you want to make the filter' })

export type DateSearchType = Schema.Schema.Type<typeof DateSearchTypeSchema>

export const LinksImportationConfigureCatalogColumnLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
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
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksImportationConfigureCatalogColumnLink = Schema.Schema.Type<
  typeof LinksImportationConfigureCatalogColumnLinkSchema
>

export const LinksImportationIgnoreColumnLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/catalogColumns/b45c1999-e089-4bb1-a219-80a7a50a6f53/ignore',
        method: 'POST',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksImportationIgnoreColumnLink = Schema.Schema.Type<
  typeof LinksImportationIgnoreColumnLinkSchema
>

export const LinksImportationMapCatalogColumnLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/catalogColumns/b45c1999-e089-4bb1-a219-80a7a50a6f53/map',
        method: 'POST',
        parameters: {
          request: { in: 'body', required: true, schema: 'mapBeezUPColumnRequest', type: 'object' },
        },
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksImportationMapCatalogColumnLink = Schema.Schema.Type<
  typeof LinksImportationMapCatalogColumnLinkSchema
>

export const LinksImportationReattendColumnLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/catalogColumns/b45c1999-e089-4bb1-a219-80a7a50a6f53/reattend',
        method: 'POST',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksImportationReattendColumnLink = Schema.Schema.Type<
  typeof LinksImportationReattendColumnLinkSchema
>

export const LinksImportationUnmapCatalogColumnLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/catalogColumns/b45c1999-e089-4bb1-a219-80a7a50a6f53/map',
        method: 'POST',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksImportationUnmapCatalogColumnLink = Schema.Schema.Type<
  typeof LinksImportationUnmapCatalogColumnLinkSchema
>

export const DetectedCatalogColumnLinksSchema = Schema.Struct({
  configure: Schema.optionalKey(LinksImportationConfigureCatalogColumnLinkSchema),
  ignore: Schema.optionalKey(LinksImportationIgnoreColumnLinkSchema),
  map: Schema.optionalKey(LinksImportationMapCatalogColumnLinkSchema),
  reattend: Schema.optionalKey(LinksImportationReattendColumnLinkSchema),
  unmap: Schema.optionalKey(LinksImportationUnmapCatalogColumnLinkSchema),
})

export type DetectedCatalogColumnLinks = Schema.Schema.Type<typeof DetectedCatalogColumnLinksSchema>

export const DetectedCatalogColumnSchema = (() => {
  const M0 = CatalogColumnSchema
  const M1 = Schema.StructWithRest(Schema.Struct({ links: DetectedCatalogColumnLinksSchema }), [
    Schema.Record(Schema.String, Schema.Unknown),
  ])
    .check(Schema.makeFilter((input) => ['id', 'catalogColumnName'].every((key) => key in input)))
    .annotate({ description: 'The catalog column detected during the first parsing step' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type DetectedCatalogColumn = Schema.Schema.Type<typeof DetectedCatalogColumnSchema>

export const LinksImportationGetDetectedCatalogColumnsLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/catalogColumns',
        method: 'GET',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksImportationGetDetectedCatalogColumnsLink = Schema.Schema.Type<
  typeof LinksImportationGetDetectedCatalogColumnsLinkSchema
>

export const DetectedCatalogColumnListLinksSchema = Schema.Struct({
  self: LinksImportationGetDetectedCatalogColumnsLinkSchema,
})

export type DetectedCatalogColumnListLinks = Schema.Schema.Type<
  typeof DetectedCatalogColumnListLinksSchema
>

export const DetectedCatalogColumnListSchema = Schema.Struct({
  detectedCatalogColumns: Schema.optionalKey(
    Schema.Array(DetectedCatalogColumnSchema).annotate({
      description: 'Contains all deteted catalog columns',
    }),
  ),
  links: DetectedCatalogColumnListLinksSchema,
}).annotate({ description: 'The list of detected catalog column' })

export type DetectedCatalogColumnList = Schema.Schema.Type<typeof DetectedCatalogColumnListSchema>

export const DocUrlSchema = Schema.String.check(
  Schema.makeFilter((input) => URL.canParse(input)),
).annotate({
  description: 'The documentation related to this operation.',
  jsonSchemaExamples: ['https://api-docs.imn.io/#operation/EnableChannelCatalog'],
})

export type DocUrl = Schema.Schema.Type<typeof DocUrlSchema>

export const ErrorCodeSchema = Schema.String.annotate({ description: 'Error Code' })

export type ErrorCode = Schema.Schema.Type<typeof ErrorCodeSchema>

export const UserErrorMessageArgumentsSchema = Schema.Record(
  Schema.String,
  Schema.Struct({}),
).annotate({ description: 'a dictionary string/object' })

export type UserErrorMessageArguments = Schema.Schema.Type<typeof UserErrorMessageArgumentsSchema>

export const UserErrorMessageSchema = Schema.Struct({
  arguments: Schema.optionalKey(UserErrorMessageArgumentsSchema),
  code: ErrorCodeSchema,
  cultureName: Schema.optionalKey(CultureNameSchema),
  docUrl: Schema.optionalKey(DocUrlSchema),
  message: Schema.String.annotate({
    description: 'The error message',
    jsonSchemaExamples: [
      'There is already an importation in progress: b24d0dd8-a561-478a-9b26-34f573f03527\n',
    ],
  }),
})

export type UserErrorMessage = Schema.Schema.Type<typeof UserErrorMessageSchema>

export const ErrorResponseMessageSchema = Schema.Struct({
  errors: Schema.Array(UserErrorMessageSchema),
})

export type ErrorResponseMessage = Schema.Schema.Type<typeof ErrorResponseMessageSchema>

export const ErrorResponseMessagePaymentRequiredLinksSchema = Schema.Struct({
  offer: LinksGetOfferLinkSchema,
})

export type ErrorResponseMessagePaymentRequiredLinks = Schema.Schema.Type<
  typeof ErrorResponseMessagePaymentRequiredLinksSchema
>

export const ErrorResponseMessagePaymentRequiredSchema = (() => {
  const M0 = BeezUPCommonErrorResponseMessageSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({ links: ErrorResponseMessagePaymentRequiredLinksSchema }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => ['errors'].every((key) => key in input)))
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ErrorResponseMessagePaymentRequired = Schema.Schema.Type<
  typeof ErrorResponseMessagePaymentRequiredSchema
>

export const ExceptionDetailSchema = Schema.Struct({
  helpLink: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(Schema.String),
  stackTrace: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
})

export type ExceptionDetail = Schema.Schema.Type<typeof ExceptionDetailSchema>

export const ErrorSummarySchema = Schema.Struct({
  errorArguments: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  errorCode: Schema.optionalKey(Schema.String),
  errorGuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  errorMessage: Schema.optionalKey(Schema.String),
  exceptionDetail: Schema.optionalKey(ExceptionDetailSchema),
  objectName: Schema.optionalKey(Schema.String),
  propertyName: Schema.optionalKey(Schema.String),
  propertyValue: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(Schema.String),
  technicalErrorMessage: Schema.optionalKey(Schema.String),
  utcDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type ErrorSummary = Schema.Schema.Type<typeof ErrorSummarySchema>

export const ExchangedMessagesItemSchema = Schema.Struct({
  operationName: Schema.String,
  requestUri: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  requestUtcDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  responseUri: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  responseUtcDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type ExchangedMessagesItem = Schema.Schema.Type<typeof ExchangedMessagesItemSchema>

export const LinksConfigureChannelCatalogExclusionFiltersLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/exclusionFilters',
        method: 'PUT',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksConfigureChannelCatalogExclusionFiltersLink = Schema.Schema.Type<
  typeof LinksConfigureChannelCatalogExclusionFiltersLinkSchema
>

export const ExclusionFiltersResponseLinksSchema = Schema.Struct({
  configure: Schema.optionalKey(LinksConfigureChannelCatalogExclusionFiltersLinkSchema),
  self: LinksGetChannelCatalogExclusionFiltersLinkSchema,
})

export type ExclusionFiltersResponseLinks = Schema.Schema.Type<
  typeof ExclusionFiltersResponseLinksSchema
>

export const ExclusionFiltersResponseSchema = Schema.Struct({
  exclusionFilters: Schema.optionalKey(ExclusionFiltersSchema),
  links: ExclusionFiltersResponseLinksSchema,
})

export type ExclusionFiltersResponse = Schema.Schema.Type<typeof ExclusionFiltersResponseSchema>

export const ExecutionIdSchema = Schema.String.check(
  Schema.isPattern(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  ),
).annotate({
  description: 'The execution identifier of the catalog importation',
  jsonSchemaExamples: ['bf3bc288-604c-4267-925e-66b1a15dca75'],
})

export type ExecutionId = Schema.Schema.Type<typeof ExecutionIdSchema>

export const ExportOrderListFormatSchema = Schema.Literal('csv')
  .pipe(Schema.withDecodingDefault(Effect.succeed('csv')))
  .annotate({ description: 'The type of the file to export', jsonSchemaExamples: ['csv'] })

export type ExportOrderListFormat = Schema.Schema.Type<typeof ExportOrderListFormatSchema>

export const InvoiceAvailabilityTypeSchema = Schema.String.annotate({
  description: 'Indicates on which invoice availability to filter',
  jsonSchemaExamples: ['All'],
})

export type InvoiceAvailabilityType = Schema.Schema.Type<typeof InvoiceAvailabilityTypeSchema>

export const MarketplaceOrderIdSchema = Schema.String.annotate({
  description: 'The order marketplace identifier',
  jsonSchemaExamples: ['AMAZON12345'],
})

export type MarketplaceOrderId = Schema.Schema.Type<typeof MarketplaceOrderIdSchema>

export const OrderMerchantInfoSynchronizationStatusSchema = Schema.String.annotate({
  description: 'Indicates on which order merchant info synchronization status to filter',
  jsonSchemaExamples: ['All'],
})

export type OrderMerchantInfoSynchronizationStatus = Schema.Schema.Type<
  typeof OrderMerchantInfoSynchronizationStatusSchema
>

export const OrderBuyerNameSchema = Schema.String.annotate({
  description: 'Buyer full name',
  jsonSchemaExamples: ['Monroe'],
})

export type OrderBuyerName = Schema.Schema.Type<typeof OrderBuyerNameSchema>

export const OrderMerchantOrderIdSchema = Schema.String.annotate({
  description: 'The order merchant identifier',
  jsonSchemaExamples: ['MyOrderMerchantId'],
})

export type OrderMerchantOrderId = Schema.Schema.Type<typeof OrderMerchantOrderIdSchema>

export const OrderListRequestWithoutPaginationSchema = Schema.Struct({
  accountIds: Schema.optionalKey(
    Schema.Array(AccountIdSchema).annotate({
      description: 'Account Id list',
      jsonSchemaExamples: [['12345']],
    }),
  ),
  beezUPOrderStatuses: Schema.optionalKey(
    Schema.Array(BeezUPOrderStatusSchema).annotate({ jsonSchemaExamples: [['InProgress']] }),
  ),
  beginPeriodUtcDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The begin period you want to make the search. \\\nThe period MUST not be greater than 62 days.\nThe begin period MUST be lower than the end period.\n',
    jsonSchemaExamples: ['2017-03-01T13:10:01Z'],
  }),
  dateSearchType: Schema.optionalKey(DateSearchTypeSchema),
  endPeriodUtcDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The end period of you search. \\\nThe period MUST not be greater than 62 days. \\\nThe end period MUST be greater than the begin period.\nThe end period MUST be lower to the current date.\n',
    jsonSchemaExamples: ['2017-04-01T13:10:01Z'],
  }),
  invoiceAvailabilityType: Schema.optionalKey(InvoiceAvailabilityTypeSchema),
  marketplaceBusinessCodes: Schema.optionalKey(
    Schema.Array(BeezUPCommonMarketplaceBusinessCodeSchema).annotate({
      jsonSchemaExamples: [['PRICEMINISTER']],
    }),
  ),
  marketplaceOrderIds: Schema.optionalKey(
    Schema.Array(MarketplaceOrderIdSchema).annotate({
      jsonSchemaExamples: [['AmazonOrderId1234']],
    }),
  ),
  marketplaceTechnicalCodes: Schema.optionalKey(
    Schema.Array(BeezUPCommonMarketplaceTechnicalCodeSchema).annotate({
      jsonSchemaExamples: [['PriceMinister']],
    }),
  ),
  orderMerchantInfoSynchronizationStatus: Schema.optionalKey(
    OrderMerchantInfoSynchronizationStatusSchema,
  ),
  order_Buyer_Name: Schema.optionalKey(OrderBuyerNameSchema),
  order_MerchantOrderIds: Schema.optionalKey(
    Schema.Array(OrderMerchantOrderIdSchema).annotate({
      description: 'Merchant order id list',
      jsonSchemaExamples: [['MyOrderId1234']],
    }),
  ),
  storeIds: Schema.optionalKey(
    Schema.Array(BeezUPCommonStoreIdSchema).annotate({ description: 'Store Id list' }),
  ),
})

export type OrderListRequestWithoutPagination = Schema.Schema.Type<
  typeof OrderListRequestWithoutPaginationSchema
>

export const ExportOrderListRequestSchema = Schema.Struct({
  format: Schema.optionalKey(ExportOrderListFormatSchema),
  orderListRequestWithoutPagination: OrderListRequestWithoutPaginationSchema,
  storeId: BeezUPCommonStoreIdSchema,
}).annotate({
  description:
    'The message request to export order list. The store identifier is requested to regroup the exportations.',
})

export type ExportOrderListRequest = Schema.Schema.Type<typeof ExportOrderListRequestSchema>

export const FilterOperatorDataTypeSchema = Schema.Literals(['string', 'number'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('string')))
  .annotate({ description: 'Data type of the operator', jsonSchemaExamples: ['string'] })

export type FilterOperatorDataType = Schema.Schema.Type<typeof FilterOperatorDataTypeSchema>

export const FilterOperatorSchema = Schema.Struct({
  expectedChannelColumnDataType: Schema.optionalKey(FilterOperatorDataTypeSchema),
  expectedValueDataType: Schema.optionalKey(FilterOperatorDataTypeSchema),
  name: Schema.optionalKey(FilterOperatorNameSchema),
  valueRequired: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'This operator requires a value',
      jsonSchemaExamples: ['true'],
    }),
  ),
}).annotate({ description: 'The filter operator' })

export type FilterOperator = Schema.Schema.Type<typeof FilterOperatorSchema>

export const FooterContentHtmlSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 1000, {
    expected: 'a string of at most 1000 characters',
  }),
).annotate({ description: 'Footer Content HTML' })

export type FooterContentHtml = Schema.Schema.Type<typeof FooterContentHtmlSchema>

export const FriendCountryIsoCodeAlpha3Schema = Schema.String.annotate({
  description: "Your friend's user country iso code alpha 3",
  jsonSchemaExamples: ['USA'],
})

export type FriendCountryIsoCodeAlpha3 = Schema.Schema.Type<typeof FriendCountryIsoCodeAlpha3Schema>

export const FriendEmailSchema = Schema.String.check(
  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  Schema.isPattern(/^([a-zA-Z0-9_\-\.]+)@([a-zA-Z0-9_\-\.]+)\.([a-zA-Z]{2,5})$/),
).annotate({
  description: "Your friend's user email",
  jsonSchemaExamples: ['humphray.bogart@yahoo.ma'],
})

export type FriendEmail = Schema.Schema.Type<typeof FriendEmailSchema>

export const FriendProfilePictureUrlSchema = Schema.String.check(
  Schema.isPattern(/^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/),
).annotate({
  description: "Your friend's user profile picture url",
  jsonSchemaExamples: [
    'https://www.biography.com/.image/c_fill,cs_srgb,dpr_1.0,g_face,h_300,q_80,w_300/MTE4MDAzNDEwNDU3MjMyOTEw/humphrey-bogart-9217486-1-402.jpg',
  ],
})

export type FriendProfilePictureUrl = Schema.Schema.Type<typeof FriendProfilePictureUrlSchema>

export const FunctionalitySchema = Schema.Struct({
  code: Schema.String.annotate({
    description: 'The functionality code',
    jsonSchemaExamples: ['MARKETMANA'],
  }),
  order: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'UI purpose: Indicate the position of the functionality',
    jsonSchemaExamples: ['1'],
  }),
})

export type Functionality = Schema.Schema.Type<typeof FunctionalitySchema>

export const FunctionalityRightInfoSchema = Schema.Struct({
  functionalityCode: Schema.String.annotate({
    description: 'The functionality code',
    jsonSchemaExamples: ['COMPAMANA'],
  }),
  maxValueInterger: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The max value for this functionality code considering your rights',
      jsonSchemaExamples: ['10'],
    }),
  ),
  unlimited: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If you can use this functionality unlimitedly',
      jsonSchemaExamples: ['true'],
    }),
  ),
}).annotate({ description: 'Describe the rights for a functionality' })

export type FunctionalityRightInfo = Schema.Schema.Type<typeof FunctionalityRightInfoSchema>

export const MarketplaceAccountIdSchema = Schema.Number.check(Schema.isInt()).annotate({
  description: 'Marketplace Account Identifier',
  jsonSchemaExamples: ['50'],
})

export type MarketplaceAccountId = Schema.Schema.Type<typeof MarketplaceAccountIdSchema>

export const InvoiceSequenceNumberSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
).annotate({ description: 'Invoice Sequence Number', jsonSchemaExamples: ['879'] })

export type InvoiceSequenceNumber = Schema.Schema.Type<typeof InvoiceSequenceNumberSchema>

export const MarketplaceTechnicalCodeSchema = Schema.String.annotate({
  description: 'Marketplace Technical Code',
  jsonSchemaExamples: ['CDISCOUNT'],
})

export type MarketplaceTechnicalCode = Schema.Schema.Type<typeof MarketplaceTechnicalCodeSchema>

export const GenerateBatchOrderInvoiceRequestItemSchema = Schema.Struct({
  accountId: MarketplaceAccountIdSchema,
  beezUPOrderUUID: BeezUPOrderUUIDSchema,
  invoiceSequenceNumber: InvoiceSequenceNumberSchema,
  marketplaceTechnicalCode: MarketplaceTechnicalCodeSchema,
})

export type GenerateBatchOrderInvoiceRequestItem = Schema.Schema.Type<
  typeof GenerateBatchOrderInvoiceRequestItemSchema
>

export const GenerateBatchOrderInvoiceErrorResponseItemDetailSchema = Schema.Struct({
  errorMessage: Schema.optionalKey(UserErrorMessageSchema),
  request: Schema.optionalKey(GenerateBatchOrderInvoiceRequestItemSchema),
})

export type GenerateBatchOrderInvoiceErrorResponseItemDetail = Schema.Schema.Type<
  typeof GenerateBatchOrderInvoiceErrorResponseItemDetailSchema
>

export const GenerateBatchOrderInvoiceErrorResponseItemDetailsSchema = Schema.Array(
  GenerateBatchOrderInvoiceErrorResponseItemDetailSchema,
)

export type GenerateBatchOrderInvoiceErrorResponseItemDetails = Schema.Schema.Type<
  typeof GenerateBatchOrderInvoiceErrorResponseItemDetailsSchema
>

export const GenerateBatchOrderInvoiceErrorResponseItemSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()),
  errorType: Schema.String,
  errors: GenerateBatchOrderInvoiceErrorResponseItemDetailsSchema,
})

export type GenerateBatchOrderInvoiceErrorResponseItem = Schema.Schema.Type<
  typeof GenerateBatchOrderInvoiceErrorResponseItemSchema
>

export const GenerateBatchOrderInvoiceRequestSchema = Schema.Array(
  GenerateBatchOrderInvoiceRequestItemSchema,
)

export type GenerateBatchOrderInvoiceRequest = Schema.Schema.Type<
  typeof GenerateBatchOrderInvoiceRequestSchema
>

export const InvoiceLocationSchema = Schema.String

export type InvoiceLocation = Schema.Schema.Type<typeof InvoiceLocationSchema>

export const GenerateOrderInvoiceResponseSchema = Schema.Struct({
  accountId: MarketplaceAccountIdSchema,
  beezUPOrderUUID: BeezUPOrderUUIDSchema,
  invoiceLocation: Schema.optionalKey(InvoiceLocationSchema),
  invoiceSequenceNumber: Schema.optionalKey(InvoiceSequenceNumberSchema),
  marketplaceTechnicalCode: MarketplaceTechnicalCodeSchema,
})

export type GenerateOrderInvoiceResponse = Schema.Schema.Type<
  typeof GenerateOrderInvoiceResponseSchema
>

export const GenerateBatchOrderInvoiceResponseSchema = Schema.Array(
  GenerateOrderInvoiceResponseSchema,
)

export type GenerateBatchOrderInvoiceResponse = Schema.Schema.Type<
  typeof GenerateBatchOrderInvoiceResponseSchema
>

export const GenerateOrderInvoiceRequestSchema = Schema.Struct({
  invoiceSequenceNumber: Schema.optionalKey(InvoiceSequenceNumberSchema),
})

export type GenerateOrderInvoiceRequest = Schema.Schema.Type<
  typeof GenerateOrderInvoiceRequestSchema
>

export const ProductSetVisibilityCriteriaLogicTypeSchema = Schema.Literals([
  'funnel',
  'cumulative',
]).annotate({
  description:
    'Indicate how you want to combine the filters:\n* funnel: You will get the products which meet at least one of the product set criterion. The criteria are applied in the following order:\n  - categorization\n  - exclusion filters\n  - deactivations\n* cumulative: You will get the products which have all the product set criteria\n',
})

export type ProductSetVisibilityCriteriaLogicType = Schema.Schema.Type<
  typeof ProductSetVisibilityCriteriaLogicTypeSchema
>

export const ProductSetVisibilityCriteriaSchema = Schema.Struct({
  disabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Search disabled products. If null the filter will not be taken in account.',
      jsonSchemaExamples: ['false'],
    }),
  ),
  excluded: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Search excluded products by at least an exclusion filter. If null the filter will not be taken in account.',
      jsonSchemaExamples: ['false'],
    }),
  ),
  exist: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If false, search for products absent from the current catalog. If true, search for products currently in the catalog. If null the filter will not be taken in account.',
      jsonSchemaExamples: ['true'],
    }),
  ),
  logic: ProductSetVisibilityCriteriaLogicTypeSchema,
  uncategorized: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Search product WITHOUT category mapped with the channel. If null the filter will not be taken in account.',
      jsonSchemaExamples: ['false'],
    }),
  ),
})

export type ProductSetVisibilityCriteria = Schema.Schema.Type<
  typeof ProductSetVisibilityCriteriaSchema
>

export const GetChannelCatalogProductInfoListRequestSchema = Schema.Struct({
  catalogCategoryFilter: Schema.optionalKey(BeezUPCommonCatalogCategoryFilterSchema),
  channelCategoryFilter: Schema.optionalKey(BeezUPCommonChannelCategoryFilterSchema),
  criteria: ProductSetVisibilityCriteriaSchema,
  overridden: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Search overridden products. If null the filter will not be taken in account.',
      jsonSchemaExamples: ['true'],
    }),
  ),
  pageNumber: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    jsonSchemaExamples: ['1'],
  }),
  pageSize: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(100)).annotate({
    jsonSchemaExamples: ['100'],
  }),
  productFilters: Schema.optionalKey(ChannelCatalogProductFiltersSchema),
})

export type GetChannelCatalogProductInfoListRequest = Schema.Schema.Type<
  typeof GetChannelCatalogProductInfoListRequestSchema
>

export const GetImportationProductsReportRequestErrorCodeSchema = Schema.Struct({
  errorCode: Schema.optionalKey(ErrorCodeSchema),
  userColumnName: Schema.optionalKey(UserColumNameSchema),
}).annotate({ description: 'Get Importation Products Report Request Error Codes' })

export type GetImportationProductsReportRequestErrorCode = Schema.Schema.Type<
  typeof GetImportationProductsReportRequestErrorCodeSchema
>

export const GetImportationProductsReportRequestErrorCodesSchema = Schema.Array(
  GetImportationProductsReportRequestErrorCodeSchema,
).annotate({ description: 'Get Importation Products Report Request Error Codes' })

export type GetImportationProductsReportRequestErrorCodes = Schema.Schema.Type<
  typeof GetImportationProductsReportRequestErrorCodesSchema
>

export const GetImportationProductsReportRequestSchema = Schema.Struct({
  ean: Schema.optionalKey(Schema.String.annotate({ description: 'Filter by EAN (equals)' })),
  errorCodes: Schema.optionalKey(GetImportationProductsReportRequestErrorCodesSchema),
  mpn: Schema.optionalKey(Schema.String.annotate({ description: 'Filter by MPN (equals)' })),
  pageNumber: BeezUPCommonPageNumberSchema,
  pageSize: BeezUPCommonPageSizeSchema,
  sku: Schema.optionalKey(Schema.String.annotate({ description: 'Filter by Sku (equals)' })),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Filter by Title (StartsWith)' }),
  ),
}).annotate({ description: 'Get Importation Products Report Request' })

export type GetImportationProductsReportRequest = Schema.Schema.Type<
  typeof GetImportationProductsReportRequestSchema
>

export const ProductErrorCodeSchema = Schema.Struct({
  beezUPColumnName: Schema.optionalKey(BeezUPCommonBeezUPColumnNameSchema),
  errorCode: Schema.optionalKey(ErrorCodeSchema),
  errorMessage: Schema.optionalKey(Schema.String),
  userColumName: Schema.optionalKey(UserColumNameSchema),
})

export type ProductErrorCode = Schema.Schema.Type<typeof ProductErrorCodeSchema>

export const ProductErrorCodesSchema = Schema.Array(ProductErrorCodeSchema)

export type ProductErrorCodes = Schema.Schema.Type<typeof ProductErrorCodesSchema>

export const SkuSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 50, {
    expected: 'a string of at most 50 characters',
  }),
).annotate({
  description:
    'The Stock Keeping Unit (SKU), i.e. a merchant-specific identifier for a product or service, or the product to which the offer refers. http://schema.org/sku',
})

export type Sku = Schema.Schema.Type<typeof SkuSchema>

export const ProductErrorSchema = Schema.Struct({
  ean: Schema.optionalKey(Schema.String),
  errors: ProductErrorCodesSchema,
  lineNumber: Schema.Number.check(Schema.isInt()),
  mpn: Schema.optionalKey(Schema.String),
  sku: Schema.optionalKey(SkuSchema),
  title: Schema.optionalKey(Schema.String),
})

export type ProductError = Schema.Schema.Type<typeof ProductErrorSchema>

export const ProductErrorsSchema = Schema.Array(ProductErrorSchema).annotate({
  description: 'Product Errors',
})

export type ProductErrors = Schema.Schema.Type<typeof ProductErrorsSchema>

export const GetImportationProductsReportResponseSchema = Schema.Struct({
  paginationResult: BeezUPCommonPaginationResultSchema,
  productErrors: Schema.optionalKey(ProductErrorsSchema),
}).annotate({ description: 'Get Importation Products Report Response' })

export type GetImportationProductsReportResponse = Schema.Schema.Type<
  typeof GetImportationProductsReportResponseSchema
>

export const GetImportationReportResponseDiffSchema = Schema.Struct({
  createdCount: Schema.Number.check(Schema.isInt()),
  deletedCount: Schema.Number.check(Schema.isInt()),
  unchangedCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  updatedCount: Schema.Number.check(Schema.isInt()),
})

export type GetImportationReportResponseDiff = Schema.Schema.Type<
  typeof GetImportationReportResponseDiffSchema
>

export const GetImportationReportResponseErrorSchema = Schema.Struct({
  beezUPColumnName: Schema.optionalKey(BeezUPCommonBeezUPColumnNameSchema),
  errorCode: ErrorCodeSchema,
  productCount: Schema.Number.check(Schema.isInt()),
  userColumName: UserColumNameSchema,
})

export type GetImportationReportResponseError = Schema.Schema.Type<
  typeof GetImportationReportResponseErrorSchema
>

export const GetImportationReportResponseErrorsSchema = Schema.Array(
  GetImportationReportResponseErrorSchema,
)

export type GetImportationReportResponseErrors = Schema.Schema.Type<
  typeof GetImportationReportResponseErrorsSchema
>

export const GetImportationReportResponseImportationInfoSchema = Schema.Struct({
  beginUtcDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The start date of the importation',
    jsonSchemaExamples: ['2017-04-01T13:01:01Z'],
  }),
  endUtcDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The start date of the importation',
    jsonSchemaExamples: ['2017-04-01T13:01:01Z'],
  }),
  inputConfiguration: InputFileConfigurationSchema,
  userId: BeezUPCommonUserIdSchema,
})

export type GetImportationReportResponseImportationInfo = Schema.Schema.Type<
  typeof GetImportationReportResponseImportationInfoSchema
>

export const GetImportationReportResponseProductMetricsSchema = Schema.Struct({
  activeCount: Schema.Number.check(Schema.isInt()),
  detectedCount: Schema.Number.check(Schema.isInt()),
  duplicatedCount: Schema.Number.check(Schema.isInt()),
  failedCount: Schema.Number.check(Schema.isInt()),
})

export type GetImportationReportResponseProductMetrics = Schema.Schema.Type<
  typeof GetImportationReportResponseProductMetricsSchema
>

export const GetImportationReportResponseSchema = Schema.Struct({
  categories: Schema.optionalKey(GetImportationReportResponseDiffSchema),
  columns: Schema.optionalKey(GetImportationReportResponseDiffSchema),
  errors: GetImportationReportResponseErrorsSchema,
  executionId: ExecutionIdSchema,
  importationInfo: GetImportationReportResponseImportationInfoSchema,
  productMetrics: Schema.optionalKey(GetImportationReportResponseProductMetricsSchema),
  products: Schema.optionalKey(GetImportationReportResponseDiffSchema),
}).annotate({ description: 'Get Importation Report Response' })

export type GetImportationReportResponse = Schema.Schema.Type<
  typeof GetImportationReportResponseSchema
>

export const InvoiceContentHtmlSchema = Schema.String.annotate({
  description: 'Invoice Content HTML',
})

export type InvoiceContentHtml = Schema.Schema.Type<typeof InvoiceContentHtmlSchema>

export const GetOrderInvoiceDesignPreviewResponseSchema = Schema.Struct({
  invoiceHtmlContent: InvoiceContentHtmlSchema,
})

export type GetOrderInvoiceDesignPreviewResponse = Schema.Schema.Type<
  typeof GetOrderInvoiceDesignPreviewResponseSchema
>

export const InvoicePrefixSchema = Schema.String.check(
  Schema.isPattern(/^[a-zA-Z0-9#_-]{1,50}$/),
).annotate({
  description:
    'Invoice Prefix. Can contain 1 to 50 characters, with alphanumeric characters in lowercase uppercase and #, _, -',
  jsonSchemaExamples: ['TOTO'],
})

export type InvoicePrefix = Schema.Schema.Type<typeof InvoicePrefixSchema>

export const ProductVATPercentSchema = Schema.Number.check(
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(100),
).annotate({ description: 'Product VAT in percent', jsonSchemaExamples: ['4.0'] })

export type ProductVATPercent = Schema.Schema.Type<typeof ProductVATPercentSchema>

export const ShippingVATPercentSchema = Schema.Number.check(
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(100),
).annotate({ description: 'Shipping cost VAT in percent', jsonSchemaExamples: ['8.0'] })

export type ShippingVATPercent = Schema.Schema.Type<typeof ShippingVATPercentSchema>

export const OrderInvoiceGeneralSettingsSchema = Schema.Struct({
  cultureName: CultureNameSchema,
  invoicePrefix: InvoicePrefixSchema,
  invoiceStartingSequenceNumber: InvoiceSequenceNumberSchema,
  productVATPercent: ProductVATPercentSchema,
  shippingVATPercent: ShippingVATPercentSchema,
}).annotate({ description: 'Order Invoice General Settings' })

export type OrderInvoiceGeneralSettings = Schema.Schema.Type<
  typeof OrderInvoiceGeneralSettingsSchema
>

export const GetOrderInvoiceGeneralSettingsResponseSchema = (() => {
  const M0 = OrderInvoiceGeneralSettingsSchema
  const M1 = Schema.Struct({
    lastInvoiceSequenceNumber: Schema.optionalKey(InvoiceSequenceNumberSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type GetOrderInvoiceGeneralSettingsResponse = Schema.Schema.Type<
  typeof GetOrderInvoiceGeneralSettingsResponseSchema
>

export const OrderInvoiceUriSchema = Schema.String.check(
  Schema.isPattern(/^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.?&\%-=])*\/?$/),
).annotate({ description: 'order invoice url', jsonSchemaExamples: ['http://www.mydomain.com'] })

export type OrderInvoiceUri = Schema.Schema.Type<typeof OrderInvoiceUriSchema>

export const GetOrderInvoicePdfFromHtmlInvoiceUrlRequestSchema = Schema.Struct({
  orderInvoiceUri: OrderInvoiceUriSchema,
})

export type GetOrderInvoicePdfFromHtmlInvoiceUrlRequest = Schema.Schema.Type<
  typeof GetOrderInvoicePdfFromHtmlInvoiceUrlRequestSchema
>

export const GetProductsRequestSchema = Schema.Struct({
  categoryPath: Schema.optionalKey(BeezUPCommonCatalogCategoryPathSchema),
  columnIdList: Schema.optionalKey(
    Schema.Array(BeezUPCommonCatalogColumnIdSchema).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(5),
    ),
  ),
  ean: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Search for product by ean',
      jsonSchemaExamples: ['MySku123'],
    }),
  ),
  exists: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Search for existing products or not. If null you will received both.',
      jsonSchemaExamples: ['true'],
    }),
  ),
  mpn: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Search for product by mpn',
      jsonSchemaExamples: ['MySku123'],
    }),
  ),
  orderByCatalogColumnId: Schema.optionalKey(BeezUPCommonCatalogColumnIdSchema),
  pageNumber: BeezUPCommonPageNumberSchema,
  pageSize: BeezUPCommonPageSizeSchema,
  productIdList: Schema.optionalKey(
    Schema.Array(BeezUPCommonProductIdSchema).annotate({
      description: 'Filter with a list of product identifier',
    }),
  ),
  sku: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Search for product by sku',
      jsonSchemaExamples: ['MySku123'],
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Search for products containing this title',
      jsonSchemaExamples: ['Frigo'],
    }),
  ),
  withoutSubCategories: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Do not retrieve sub categories. By default, this value is set to false',
      jsonSchemaExamples: ['false'],
    }),
  ),
}).annotate({ description: 'The request message to get products based on these filters' })

export type GetProductsRequest = Schema.Schema.Type<typeof GetProductsRequestSchema>

export const GravatarProfilePictureUrlSchema = Schema.String.check(
  Schema.isPattern(/^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/),
).annotate({
  description: 'Indicate the url of your picture profil based on gravatar',
  jsonSchemaExamples: ['https://www.gravatar.com/avatar/205e460b479e2e5b48aec07710c08d50?d=mm'],
})

export type GravatarProfilePictureUrl = Schema.Schema.Type<typeof GravatarProfilePictureUrlSchema>

export const HarvestOrderReportingSchema = Schema.Struct({
  beezUPForcedStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The marketplace order status forced by BeezUP during the order change oepration. This could happend when there is no status on the marketplace side.',
      jsonSchemaExamples: ['In_progress_3'],
    }),
  ),
  beezUPStatus: Schema.optionalKey(BeezUPOrderStatusSchema),
  creationUtcDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The creation UTC date of the execution',
      jsonSchemaExamples: ['2017-04-01T13:10:03Z'],
    }),
  ),
  errorMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The warning message during the execution',
      jsonSchemaExamples: ['This is an error message'],
    }),
  ),
  executionUUID: Schema.optionalKey(ExecutionUUIDSchema),
  lastUpdateUtcDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The last update UTC date of the execution',
      jsonSchemaExamples: ['2017-04-01T13:10:05Z'],
    }),
  ),
  marketplaceStatus: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The order marketplace status',
      jsonSchemaExamples: ['In_progress_3'],
    }),
  ),
  processingStatus: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The processing status of the execution',
      jsonSchemaExamples: ['Done'],
    }),
  ),
  warningMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The warning message during the execution',
      jsonSchemaExamples: ['This is a warning'],
    }),
  ),
}).annotate({ description: 'The reporting related to a harvest order operation' })

export type HarvestOrderReporting = Schema.Schema.Type<typeof HarvestOrderReportingSchema>

export const HeaderContentHtmlSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 1000, {
    expected: 'a string of at most 1000 characters',
  }),
).annotate({ description: 'Header Content HTML' })

export type HeaderContentHtml = Schema.Schema.Type<typeof HeaderContentHtmlSchema>

export const HrefSchema = Schema.String.annotate({
  description: 'Indicate the relative uri for this link',
  jsonSchemaExamples: ['/merchant/orders/v1/{marketplaceCode}/{IMNOrderId}'],
})

export type Href = Schema.Schema.Type<typeof HrefSchema>

export const LinksImportationCancelLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/cancel',
        method: 'POST',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksImportationCancelLink = Schema.Schema.Type<typeof LinksImportationCancelLinkSchema>

export const LinksImportationGetImportationMonitoringLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c',
        method: 'GET',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksImportationGetImportationMonitoringLink = Schema.Schema.Type<
  typeof LinksImportationGetImportationMonitoringLinkSchema
>

export const ImportAlreadyInProgressResponseLinksSchema = Schema.Struct({
  cancelCurrentImportation: LinksImportationCancelLinkSchema,
  currentImportation: LinksImportationGetImportationMonitoringLinkSchema,
}).annotate({ description: 'The action links' })

export type ImportAlreadyInProgressResponseLinks = Schema.Schema.Type<
  typeof ImportAlreadyInProgressResponseLinksSchema
>

export const ImportAlreadyInProgressResponseSchema = Schema.Struct({
  errors: Schema.Array(BeezUPCommonUserErrorMessageSchema).annotate({
    description: 'The error message list',
  }),
  links: ImportAlreadyInProgressResponseLinksSchema,
})

export type ImportAlreadyInProgressResponse = Schema.Schema.Type<
  typeof ImportAlreadyInProgressResponseSchema
>

export const LinksImportationMapCustomColumnLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/customColumns/5b56bb78-bc0b-485e-abd8-8db7eed995cb/map',
        method: 'POST',
        parameters: {
          request: { in: 'body', required: true, schema: 'mapBeezUPColumnRequest', type: 'object' },
        },
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksImportationMapCustomColumnLink = Schema.Schema.Type<
  typeof LinksImportationMapCustomColumnLinkSchema
>

export const LinksImportationGetProductSampleCustomColumnValueLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/productSamples/{productSampleIndex}/customColumns/5b56bb78-bc0b-485e-abd8-8db7eed995cb',
        method: 'GET',
        parameters: { productSampleIndex: { in: 'path', required: true, type: 'integer' } },
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksImportationGetProductSampleCustomColumnValueLink = Schema.Schema.Type<
  typeof LinksImportationGetProductSampleCustomColumnValueLinkSchema
>

export const LinksImportationSaveCustomColumnLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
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
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksImportationSaveCustomColumnLink = Schema.Schema.Type<
  typeof LinksImportationSaveCustomColumnLinkSchema
>

export const LinksImportationUnmapCustomColumnLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/customColumns/5b56bb78-bc0b-485e-abd8-8db7eed995cb/map',
        method: 'POST',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksImportationUnmapCustomColumnLink = Schema.Schema.Type<
  typeof LinksImportationUnmapCustomColumnLinkSchema
>

export const ImportationCustomColumnLinksSchema = Schema.Struct({
  delete: LinksCatalogDeleteCustomColumnLinkSchema,
  expression: LinksCatalogGetCustomColumnExpressionLinkSchema,
  map: Schema.optionalKey(LinksImportationMapCustomColumnLinkSchema),
  productSampleValue: Schema.optionalKey(
    LinksImportationGetProductSampleCustomColumnValueLinkSchema,
  ),
  save: LinksImportationSaveCustomColumnLinkSchema,
  unmap: Schema.optionalKey(LinksImportationUnmapCustomColumnLinkSchema),
})

export type ImportationCustomColumnLinks = Schema.Schema.Type<
  typeof ImportationCustomColumnLinksSchema
>

export const ImportationCustomColumnSchema = Schema.Struct({
  configuration: ColumnConfigurationSchema,
  id: ColumnIdSchema,
  links: ImportationCustomColumnLinksSchema,
  userColumName: UserColumNameSchema,
}).annotate({ description: 'The custom column configuration' })

export type ImportationCustomColumn = Schema.Schema.Type<typeof ImportationCustomColumnSchema>

export const ImportationCustomColumnListSchema = Schema.Struct({
  customColumns: Schema.Array(ImportationCustomColumnSchema),
  links: CustomColumnListLinksSchema,
})

export type ImportationCustomColumnList = Schema.Schema.Type<
  typeof ImportationCustomColumnListSchema
>

export const LinksImportationGetCustomColumnsLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/customColumns',
        method: 'GET',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksImportationGetCustomColumnsLink = Schema.Schema.Type<
  typeof LinksImportationGetCustomColumnsLinkSchema
>

export const ImportationCustomColumnListLinksSchema = Schema.Struct({
  add: Schema.optionalKey(LinksImportationSaveCustomColumnLinkSchema),
  self: LinksImportationGetCustomColumnsLinkSchema,
})

export type ImportationCustomColumnListLinks = Schema.Schema.Type<
  typeof ImportationCustomColumnListLinksSchema
>

export const LinksImportationCommitLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/commit',
        method: 'POST',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksImportationCommitLink = Schema.Schema.Type<typeof LinksImportationCommitLinkSchema>

export const LinksImportationCommitColumnsLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/commitColumns',
        method: 'POST',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksImportationCommitColumnsLink = Schema.Schema.Type<
  typeof LinksImportationCommitColumnsLinkSchema
>

export const LinksImportationConfigureRemainingCatalogColumnsLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/configureRemainingCatalogColumns',
        method: 'POST',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksImportationConfigureRemainingCatalogColumnsLink = Schema.Schema.Type<
  typeof LinksImportationConfigureRemainingCatalogColumnsLinkSchema
>

export const LinksImportationGetProductSampleLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/productSamples/{productSampleIndex}',
        method: 'GET',
        parameters: { productSampleIndex: { in: 'path', required: true, type: 'integer' } },
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksImportationGetProductSampleLink = Schema.Schema.Type<
  typeof LinksImportationGetProductSampleLinkSchema
>

export const LinksImportationTechnicalProgressionLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/technicalProgression',
        method: 'GET',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksImportationTechnicalProgressionLink = Schema.Schema.Type<
  typeof LinksImportationTechnicalProgressionLinkSchema
>

export const ImportationMonitoringLinksSchema = Schema.Struct({
  activateAutoImport: Schema.optionalKey(LinksImportationActivateAutoImportLinkSchema),
  cancel: Schema.optionalKey(LinksImportationCancelLinkSchema),
  catalogColumns: Schema.optionalKey(LinksImportationGetDetectedCatalogColumnsLinkSchema),
  commit: Schema.optionalKey(LinksImportationCommitLinkSchema),
  commitColumns: Schema.optionalKey(LinksImportationCommitColumnsLinkSchema),
  configureRemainingCatalogColumns: Schema.optionalKey(
    LinksImportationConfigureRemainingCatalogColumnsLinkSchema,
  ),
  customColumns: Schema.optionalKey(LinksImportationGetCustomColumnsLinkSchema),
  productSamples: Schema.optionalKey(LinksImportationGetProductSampleLinkSchema),
  self: LinksImportationGetImportationMonitoringLinkSchema,
  technicalProgression: LinksImportationTechnicalProgressionLinkSchema,
}).annotate({ description: 'Applicable operations considering the state of the importation' })

export type ImportationMonitoringLinks = Schema.Schema.Type<typeof ImportationMonitoringLinksSchema>

export const ImportationMonitoringSchema = Schema.Struct({
  beginUtcDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The start date of the importation',
    jsonSchemaExamples: ['2017-04-01T13:01:01Z'],
  }),
  errors: Schema.optionalKey(
    Schema.Array(BeezUPCommonUserErrorMessageSchema).annotate({
      description: 'In case of error a description will be indicated',
    }),
  ),
  executionId: ExecutionIdSchema,
  lastUpdateUtcDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The last update of the reporting',
    jsonSchemaExamples: ['2017-04-01T13:10:09Z'],
  }),
  links: Schema.optionalKey(ImportationMonitoringLinksSchema),
  steps: Schema.Record(Schema.String, Schema.Boolean).annotate({
    description:
      'Contains all steps of the importation process with a boolean. If true the step has been passed, false the step is not complete',
    jsonSchemaExamples: [
      {
        isCatalogImportComputeDiffCompleted: 'false',
        isCatalogImportPrepareReadCompleted: 'false',
        isCatalogUpdateCompleted: 'false',
        isSavedInDb: 'false',
      },
    ],
  }),
  success: Schema.Boolean.annotate({
    description: 'Indicates if the importation was successfully completed or not',
    jsonSchemaExamples: ['true'],
  }),
  userId: Schema.optionalKey(BeezUPCommonUserIdSchema),
}).annotate({ description: 'Describe the reporting of the catalog importation' })

export type ImportationMonitoring = Schema.Schema.Type<typeof ImportationMonitoringSchema>

export const LinksImportationGetReportLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e911432/report',
        method: 'GET',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksImportationGetReportLink = Schema.Schema.Type<
  typeof LinksImportationGetReportLinkSchema
>

export const ImportationReportingLinksSchema = Schema.Struct({
  report: Schema.optionalKey(LinksImportationGetReportLinkSchema),
})

export type ImportationReportingLinks = Schema.Schema.Type<typeof ImportationReportingLinksSchema>

export const ImportationReportingSchema = Schema.Struct({
  autoImported: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicate if this importation is an auto import or not.',
      jsonSchemaExamples: ['true'],
    }),
  ),
  beginUtcDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Indicate the begin UTC date of this importation.',
    jsonSchemaExamples: ['2017-04-01T13:01:01Z'],
  }),
  endUtcDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Indicate the end UTC date of this importation.',
      jsonSchemaExamples: ['2017-04-01T13:10:09Z'],
    }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(BeezUPCommonUserErrorMessageSchema).annotate({
      description: 'Indicate the error message list related to this importation.',
    }),
  ),
  executionId: ExecutionIdSchema,
  inputConfigurationUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'Indicate the input url of this importation.',
      jsonSchemaExamples: ['http://blal.com/catalog.csv'],
    }),
  ),
  lastUpdateUtcDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Indicate the last update UTC date of the reporting.',
    jsonSchemaExamples: ['2017-04-01T13:10:09Z'],
  }),
  links: Schema.optionalKey(ImportationReportingLinksSchema),
  stepName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The last step name of the importation process',
      jsonSchemaExamples: ['IsSaveInDb'],
    }),
  ),
  steps: Schema.Record(Schema.String, Schema.Boolean).annotate({
    description: 'Indicate the steps that have been passed during the importation process',
    jsonSchemaExamples: [
      {
        isCatalogImportComputeDiffCompleted: 'false',
        isCatalogImportPrepareReadCompleted: 'false',
        isCatalogUpdateCompleted: 'false',
        isSavedInDb: 'false',
      },
    ],
  }),
  success: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicate if the importation succeed or not.',
      jsonSchemaExamples: ['true'],
    }),
  ),
  totalProductCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Indicate the total product count detected in the catalog during the importation.',
      jsonSchemaExamples: ['101'],
    }),
  ),
  totalProductErrorCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Indicate the total product count in error detected in the catalog during the importation.',
      jsonSchemaExamples: ['0'],
    }),
  ),
  totalProductSuccessCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Indicate the total product count in success in the catalog during the importation.',
      jsonSchemaExamples: ['101'],
    }),
  ),
  userId: Schema.optionalKey(BeezUPCommonUserIdSchema),
}).annotate({ description: 'The catalog importation reporting' })

export type ImportationReporting = Schema.Schema.Type<typeof ImportationReportingSchema>

export const ImportationTechnicalProgressionSchema = Schema.Struct({
  stepsProgression: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
      description: 'Indicate for each step of the importation the uris to look at',
    }),
  ),
})

export type ImportationTechnicalProgression = Schema.Schema.Type<
  typeof ImportationTechnicalProgressionSchema
>

export const ImportationsResponseLinksSchema = Schema.Struct({
  self: Schema.optionalKey(LinksImportationGetReportingsLinkSchema),
  start: Schema.optionalKey(LinksImportationStartManualUpdateLinkSchema),
})

export type ImportationsResponseLinks = Schema.Schema.Type<typeof ImportationsResponseLinksSchema>

export const ImportationsResponseSchema = Schema.Struct({
  importations: Schema.optionalKey(Schema.Array(ImportationReportingSchema)),
  links: Schema.optionalKey(ImportationsResponseLinksSchema),
})

export type ImportationsResponse = Schema.Schema.Type<typeof ImportationsResponseSchema>

export const ImportationsPerStoreResponseSchema = Schema.Record(
  Schema.String,
  ImportationsResponseSchema,
)

export type ImportationsPerStoreResponse = Schema.Schema.Type<
  typeof ImportationsPerStoreResponseSchema
>

export const InfoSummarySchema = Schema.Struct({
  informationArguments: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  informationCode: Schema.optionalKey(Schema.String),
  informationMessage: Schema.optionalKey(Schema.String),
  objectName: Schema.optionalKey(Schema.String),
  propertyName: Schema.optionalKey(Schema.String),
  propertyValue: Schema.optionalKey(Schema.String),
})

export type InfoSummary = Schema.Schema.Type<typeof InfoSummarySchema>

export const SuccessSummarySchema = Schema.Struct({
  objectName: Schema.optionalKey(Schema.String),
  propertyName: Schema.optionalKey(Schema.String),
  propertyValue: Schema.optionalKey(Schema.String),
  successArguments: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  successCode: Schema.optionalKey(Schema.String),
  successMessage: Schema.optionalKey(Schema.String),
})

export type SuccessSummary = Schema.Schema.Type<typeof SuccessSummarySchema>

export const WarningSummarySchema = Schema.Struct({
  technicalErrorMessage: Schema.optionalKey(Schema.String),
  warningArguments: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  warningCode: Schema.optionalKey(Schema.String),
  warningMessage: Schema.optionalKey(Schema.String),
})

export type WarningSummary = Schema.Schema.Type<typeof WarningSummarySchema>

export const InfoSummariesSchema = Schema.Struct({
  errors: Schema.optionalKey(Schema.Array(ErrorSummarySchema)),
  informations: Schema.optionalKey(Schema.Array(InfoSummarySchema)),
  successes: Schema.optionalKey(Schema.Array(SuccessSummarySchema)),
  warnings: Schema.optionalKey(Schema.Array(WarningSummarySchema)),
})

export type InfoSummaries = Schema.Schema.Type<typeof InfoSummariesSchema>

export const InitialsProfilePictureUrlSchema = Schema.String.check(
  Schema.isPattern(/^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/),
).annotate({
  description: 'Indicate the url of your picture profil based on your initials',
  jsonSchemaExamples: ['https://dummyimage.com/50x50/000000/fff&text=AM'],
})

export type InitialsProfilePictureUrl = Schema.Schema.Type<typeof InitialsProfilePictureUrlSchema>

export const InvoiceNumberSchema = Schema.String.annotate({
  description: 'Your invoice number',
  jsonSchemaExamples: ['B1234'],
})

export type InvoiceNumber = Schema.Schema.Type<typeof InvoiceNumberSchema>

export const InvoicePaymentStatusSchema = Schema.Literals([
  'Paid',
  'NotPaid',
  'PartiallyPaid',
  'Loss',
]).annotate({ description: 'The payment status', jsonSchemaExamples: ['Paid'] })

export type InvoicePaymentStatus = Schema.Schema.Type<typeof InvoicePaymentStatusSchema>

export const InvoiceSchema = Schema.Struct({
  amount: Schema.Number.annotate({
    description: 'The amount of your invoice',
    jsonSchemaExamples: ['101.42'],
  }),
  amountToBePaid: Schema.Number.annotate({
    description: 'The remaining amount to be paid for this invoice',
    jsonSchemaExamples: ['0.0'],
  }),
  contractId: ContractIdSchema,
  currencyCode: BeezUPCommonCurrencyCodeSchema,
  dueDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ jsonSchemaExamples: ['2016-05-10'] }),
  invoiceDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'The invoice date', jsonSchemaExamples: ['2016-05-01'] }),
  invoiceNumber: InvoiceNumberSchema,
  invoiceUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The url of the invoice document',
      jsonSchemaExamples: [
        'https://beezupbilling.blob.core.windows.net/invoicepdf/2000/CustomerUserId_00000000-0000-0000-0000-000000000000/ContractId_00000000-0000-0000-0000-000000000000/2000-01-01_B1234.pdf',
      ],
    }),
  ),
  paymentStatus: InvoicePaymentStatusSchema,
})

export type Invoice = Schema.Schema.Type<typeof InvoiceSchema>

export const InvoiceListLinksSchema = Schema.Struct({ self: LinksGetInvoicesLinkSchema })

export type InvoiceListLinks = Schema.Schema.Type<typeof InvoiceListLinksSchema>

export const InvoiceListSchema = Schema.Struct({
  invoices: Schema.Array(InvoiceSchema).annotate({
    jsonSchemaExamples: [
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
  links: InvoiceListLinksSchema,
})

export type InvoiceList = Schema.Schema.Type<typeof InvoiceListSchema>

export const LastManualImportInputConfigurationSchema = Schema.Struct({
  input: InputConfigurationSchema,
}).annotate({ description: 'Last manual import input configuration' })

export type LastManualImportInputConfiguration = Schema.Schema.Type<
  typeof LastManualImportInputConfigurationSchema
>

export const LinksMigrateLegacyTrackingChannelCatalogLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/legacyTracking/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/migrate',
        method: 'POST',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksMigrateLegacyTrackingChannelCatalogLink = Schema.Schema.Type<
  typeof LinksMigrateLegacyTrackingChannelCatalogLinkSchema
>

export const LinksGetLegacyTrackingChannelCatalogLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/legacyTracking/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0',
        method: 'GET',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetLegacyTrackingChannelCatalogLink = Schema.Schema.Type<
  typeof LinksGetLegacyTrackingChannelCatalogLinkSchema
>

export const LegacyTrackingChannelCatalogLinksSchema = Schema.Struct({
  migrate: Schema.optionalKey(LinksMigrateLegacyTrackingChannelCatalogLinkSchema),
  self: LinksGetLegacyTrackingChannelCatalogLinkSchema,
}).annotate({ description: 'Indicates the actions you can do on a channel catalog' })

export type LegacyTrackingChannelCatalogLinks = Schema.Schema.Type<
  typeof LegacyTrackingChannelCatalogLinksSchema
>

export const LegacyTrackingChannelCatalogSchema = Schema.Struct({
  links: LegacyTrackingChannelCatalogLinksSchema,
}).annotate({ description: 'The channel catalog' })

export type LegacyTrackingChannelCatalog = Schema.Schema.Type<
  typeof LegacyTrackingChannelCatalogSchema
>

export const LinksGetLegacyTrackingChannelCatalogsLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [{ href: '/v2/user/legacyTracking/channelCatalogs', method: 'GET' }],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetLegacyTrackingChannelCatalogsLink = Schema.Schema.Type<
  typeof LinksGetLegacyTrackingChannelCatalogsLinkSchema
>

export const LegacyTrackingChannelCatalogListLinksSchema = Schema.Struct({
  self: Schema.optionalKey(LinksGetLegacyTrackingChannelCatalogsLinkSchema),
}).annotate({
  description:
    'Indicates how global actions you can do like how to create a channel catalog, exclusion filter operators, etc...\n',
})

export type LegacyTrackingChannelCatalogListLinks = Schema.Schema.Type<
  typeof LegacyTrackingChannelCatalogListLinksSchema
>

export const LegacyTrackingChannelCatalogListSchema = Schema.Struct({
  channelCatalogs: Schema.optionalKey(
    Schema.Record(Schema.String, LegacyTrackingChannelCatalogSchema).annotate({
      description: 'The channel catalog list. The key is the channel catalog identifier',
    }),
  ),
  links: Schema.optionalKey(LegacyTrackingChannelCatalogListLinksSchema),
}).annotate({ description: 'This is the index of the channel catalog API' })

export type LegacyTrackingChannelCatalogList = Schema.Schema.Type<
  typeof LegacyTrackingChannelCatalogListSchema
>

export const OperationIdSchema = Schema.String.annotate({
  description: 'The operationId to call.',
  jsonSchemaExamples: ['GetOrder'],
})

export type OperationId = Schema.Schema.Type<typeof OperationIdSchema>

export const ParameterInSchema = Schema.Literals([
  'path',
  'header',
  'query',
  'body',
  'file',
]).annotate({
  description:
    '* path: if the parameter must be pass in the path uri\n* header: if the parameter must be passed in http header\n* query: if the parameter must be passed in querystring\n* body: if the parameter must be passed in the body\n* file: if the parameter must be passed in a multipart/form-data (https://swagger.io/docs/specification/2-0/file-upload/)\n',
  jsonSchemaExamples: ['path'],
})

export type ParameterIn = Schema.Schema.Type<typeof ParameterInSchema>

export const ValidationPatternSchema = Schema.String.annotate({
  description: 'The regular expression to validate the value',
  jsonSchemaExamples: ['*.-api$'],
})

export type ValidationPattern = Schema.Schema.Type<typeof ValidationPatternSchema>

export const ParameterTypeSchema = Schema.Literals([
  'string',
  'integer',
  'number',
  'boolean',
  'object',
  'array',
  'date',
  'date-time',
  'file',
])
  .pipe(Schema.withDecodingDefault(Effect.succeed('string')))
  .annotate({ description: 'The value type of the parameter', jsonSchemaExamples: ['string'] })

export type ParameterType = Schema.Schema.Type<typeof ParameterTypeSchema>

export const LinkParameterProperty3Schema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'description of the parameter',
      jsonSchemaExamples: ['the store identifier'],
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The label corresponding to the link parameter property. This label is automatically translated based on the Accept-Language http header.',
      jsonSchemaExamples: ['The translated label'],
    }),
  ),
  lovLink: Schema.optionalKey(LOVLink3Schema),
  lovRequired: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If true, you MUST use indicate a value from the list of values otherwise it's a freetext",
      jsonSchemaExamples: ['true'],
    }),
  ),
  pattern: Schema.optionalKey(ValidationPatternSchema),
  required: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['true'] })),
  schema: Schema.optionalKey(
    Schema.String.annotate({
      description: 'schema of the parameter',
      jsonSchemaExamples: ['orderListRequest'],
    }),
  ),
  type: ParameterTypeSchema,
  value: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'The value of the parameter. It can be an integer a string or an object.',
    }),
  ),
})

export type LinkParameterProperty3 = Schema.Schema.Type<typeof LinkParameterProperty3Schema>

export const LinkParameter3Schema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'description of the parameter',
      jsonSchemaExamples: ['the store identifier'],
    }),
  ),
  in: ParameterInSchema,
  label: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The label corresponding to the link parameter. This label is automatically translated based on the Accept-Language http header.',
      jsonSchemaExamples: ['The translated label'],
    }),
  ),
  lovLink: Schema.optionalKey(LOVLink3Schema),
  lovRequired: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If true, you MUST indicate a value from the list of values otherwise it's a freetext",
      jsonSchemaExamples: ['true'],
    }),
  ),
  pattern: Schema.optionalKey(ValidationPatternSchema),
  properties: Schema.optionalKey(
    Schema.Record(Schema.String, LinkParameterProperty3Schema).annotate({
      description:
        'If the parameter is an object with flexible properties (additionProperties/dictionary), we will describe the properties of the object.',
    }),
  ),
  required: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    jsonSchemaExamples: ['true'],
  }),
  schema: Schema.optionalKey(
    Schema.String.annotate({
      description: 'schema of the parameter',
      jsonSchemaExamples: ['orderListRequest'],
    }),
  ),
  value: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'The value of the parameter. It can be an integer a string or an object.',
    }),
  ),
})

export type LinkParameter3 = Schema.Schema.Type<typeof LinkParameter3Schema>

export const LinkParameter3TypesSchema = Schema.Record(Schema.String, LinkParameter3Schema)

export type LinkParameter3Types = Schema.Schema.Type<typeof LinkParameter3TypesSchema>

export const Link3Schema = Schema.Struct({
  allOptionalParamsProvided: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'indicates whether all optionals params have been provided',
    }),
  ),
  allRequiredParamsProvided: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'indicates whether all required params have been provided',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description of the link',
      jsonSchemaExamples: ['This is a description link'],
    }),
  ),
  docUrl: Schema.optionalKey(DocUrlSchema),
  href: HrefSchema,
  info: Schema.optionalKey(InfoSummariesSchema),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The label corresponding to the link. This label is automatically translated based on the Accept-Language http header.',
      jsonSchemaExamples: ['The translated label'],
    }),
  ),
  method: Schema.optionalKey(HttpMethodSchema),
  operationId: Schema.optionalKey(OperationIdSchema),
  parameters: Schema.optionalKey(LinkParameter3TypesSchema),
  rel: Schema.optionalKey(
    Schema.String.annotate({ description: 'Indicate the relation name related to the link' }),
  ),
  urlTemplated: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'indicates whether the href is templated or not' }),
  ),
})

export type Link3 = Schema.Schema.Type<typeof Link3Schema>

export const LinkClickToOrderTypeSchema = Schema.Literals(['OnPurchaseDate', 'OnClickDate'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('OnPurchaseDate')))
  .annotate({ jsonSchemaExamples: ['OnClickDate'] })

export type LinkClickToOrderType = Schema.Schema.Type<typeof LinkClickToOrderTypeSchema>

export const LinksChangeOrderLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Struct({
    rel: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Indicate the relation name related to the link',
        jsonSchemaExamples: ['self'],
      }),
    ),
  })
  const M2 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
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
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksChangeOrderLink = Schema.Schema.Type<typeof LinksChangeOrderLinkSchema>

export const LinksChangeOrderV3LinkSchema = (() => {
  const M0 = Link3Schema
  const M1 = Schema.Struct({
    rel: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Indicate the relation name related to the link',
        jsonSchemaExamples: ['self'],
      }),
    ),
  })
  const M2 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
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
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksChangeOrderV3Link = Schema.Schema.Type<typeof LinksChangeOrderV3LinkSchema>

export const LinksClearMerchantOrderInfoLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/marketplaces/orders/Amazon/1001/00000000000000000000000000000000000000000000000/clearMerchantOrderInfo',
        method: 'POST',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksClearMerchantOrderInfoLink = Schema.Schema.Type<
  typeof LinksClearMerchantOrderInfoLinkSchema
>

export const LinksClearMerchantOrderInfoListLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      { href: '/v2/user/marketplaces/orders/clearMerchantOrderInfos', method: 'POST' },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksClearMerchantOrderInfoListLink = Schema.Schema.Type<
  typeof LinksClearMerchantOrderInfoListLinkSchema
>

export const LinksClearMerchantOrderInfoListV3LinkSchema = (() => {
  const M0 = Link3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [{ href: '/orders/v3/clearMerchantOrderInfos', method: 'POST' }],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksClearMerchantOrderInfoListV3Link = Schema.Schema.Type<
  typeof LinksClearMerchantOrderInfoListV3LinkSchema
>

export const LinksClearMerchantOrderInfoV3LinkSchema = (() => {
  const M0 = Link3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/orders/v3/Amazon/1001/00000000000000000000000000000000000000000000000/clearMerchantOrderInfo',
        method: 'POST',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksClearMerchantOrderInfoV3Link = Schema.Schema.Type<
  typeof LinksClearMerchantOrderInfoV3LinkSchema
>

export const LinksConfigureChannelCatalogExclusionFiltersCopyLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/exclusionFilters/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/copy',
        method: 'POST',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksConfigureChannelCatalogExclusionFiltersCopyLink = Schema.Schema.Type<
  typeof LinksConfigureChannelCatalogExclusionFiltersCopyLinkSchema
>

export const LinksConfigureChannelCatalogProductValueOverrideCopyLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/products/578419df-1bbf-41a6-96fa-862e42182b67/overrides/copy',
        method: 'POST',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksConfigureChannelCatalogProductValueOverrideCopyLink = Schema.Schema.Type<
  typeof LinksConfigureChannelCatalogProductValueOverrideCopyLinkSchema
>

export const LinksCreateRuleLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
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
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksCreateRuleLink = Schema.Schema.Type<typeof LinksCreateRuleLinkSchema>

export const LinksDeleteReportFilterLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/analytics/8f95eb1a-3691-4750-950d-a13c4a8a9bcc/reports/filters/fb19c53c-2f63-4262-9d94-2d7faa500acd',
        method: 'DELETE',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksDeleteReportFilterLink = Schema.Schema.Type<
  typeof LinksDeleteReportFilterLinkSchema
>

export const LinksDeleteRuleLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/analytics/10af9486-e28e-47ab-b045-e13e4acd55c3/rules/c38006b4-29d0-4b8a-978b-701a0b12d5a8',
        method: 'DELETE',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksDeleteRuleLink = Schema.Schema.Type<typeof LinksDeleteRuleLinkSchema>

export const LinksDisableRuleLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/analytics/10af9486-e28e-47ab-b045-e13e4acd55c3/rules/c38006b4-29d0-4b8a-978b-701a0b12d5a8/disable',
        method: 'POST',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksDisableRuleLink = Schema.Schema.Type<typeof LinksDisableRuleLinkSchema>

export const LinksEnableRuleLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/analytics/10af9486-e28e-47ab-b045-e13e4acd55c3/rules/c38006b4-29d0-4b8a-978b-701a0b12d5a8/enable',
        method: 'POST',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksEnableRuleLink = Schema.Schema.Type<typeof LinksEnableRuleLinkSchema>

export const LinksExportOrdersLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/marketplaces/orders/exportations',
        method: 'POST',
        properties: {
          request: { in: 'body', required: true, schema: 'exportOrderListRequest', type: 'object' },
        },
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksExportOrdersLink = Schema.Schema.Type<typeof LinksExportOrdersLinkSchema>

export const LinksGetChannelCatalogExclusionFiltersCopyLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/exclusionFilters/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/copy',
        method: 'GET',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetChannelCatalogExclusionFiltersCopyLink = Schema.Schema.Type<
  typeof LinksGetChannelCatalogExclusionFiltersCopyLinkSchema
>

export const LinksGetChannelCatalogProductValueOverrideCopyLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/products/578419df-1bbf-41a6-96fa-862e42182b67/overrides/copy',
        method: 'GET',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetChannelCatalogProductValueOverrideCopyLink = Schema.Schema.Type<
  typeof LinksGetChannelCatalogProductValueOverrideCopyLinkSchema
>

export const LinksGetChannelsIndexLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [{ href: '/v2/public/channels', method: 'GET' }],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetChannelsIndexLink = Schema.Schema.Type<typeof LinksGetChannelsIndexLinkSchema>

export const LinksGetChannelsLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [{ href: '/v2/public/channels/FRA', method: 'GET' }],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetChannelsLink = Schema.Schema.Type<typeof LinksGetChannelsLinkSchema>

export const LinksGetMarketplaceAccountsSynchronizationLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [{ href: '/v2/user/marketplaces/orders/status', method: 'GET' }],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetMarketplaceAccountsSynchronizationLink = Schema.Schema.Type<
  typeof LinksGetMarketplaceAccountsSynchronizationLinkSchema
>

export const LinksGetMarketplaceAccountsSynchronizationV3LinkSchema = (() => {
  const M0 = Link3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [{ href: '/orders/v3/status', method: 'GET' }],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetMarketplaceAccountsSynchronizationV3Link = Schema.Schema.Type<
  typeof LinksGetMarketplaceAccountsSynchronizationV3LinkSchema
>

export const LinksGetMarketplaceChannelCatalogsLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [{ href: '/v2/user/marketplaces/channelcatalogs' }],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetMarketplaceChannelCatalogsLink = Schema.Schema.Type<
  typeof LinksGetMarketplaceChannelCatalogsLinkSchema
>

export const LinksGetOrderExportationsLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [{ href: '/v2/user/marketplaces/orders/exportations', method: 'GET' }],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetOrderExportationsLink = Schema.Schema.Type<
  typeof LinksGetOrderExportationsLinkSchema
>

export const LinksGetOrderHistoryLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/marketplaces/orders/Amazon/1001/00000000000000000000000000000000000000000000000/history',
        method: 'GET',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetOrderHistoryLink = Schema.Schema.Type<typeof LinksGetOrderHistoryLinkSchema>

export const LinksGetOrderHistoryV3LinkSchema = (() => {
  const M0 = Link3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/orders/v3/Amazon/1001/00000000000000000000000000000000000000000000000/history',
        method: 'GET',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetOrderHistoryV3Link = Schema.Schema.Type<typeof LinksGetOrderHistoryV3LinkSchema>

export const LinksGetOrderIndexLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [{ href: '/v2/user/marketplaces/orders', method: 'GET' }],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetOrderIndexLink = Schema.Schema.Type<typeof LinksGetOrderIndexLinkSchema>

export const LinksGetOrderLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/marketplaces/orders/Amazon/1001/00000000000000000000000000000000000000000000000',
        method: 'GET',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetOrderLink = Schema.Schema.Type<typeof LinksGetOrderLinkSchema>

export const LinksGetOrderListFullLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/marketplaces/orders/list/full',
        method: 'POST',
        properties: {
          'Accept-Encoding': { in: 'header', required: true, schema: 'string', type: '​array' },
          request: { in: 'body', required: false, schema: 'orderListRequest', type: 'object' },
        },
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetOrderListFullLink = Schema.Schema.Type<typeof LinksGetOrderListFullLinkSchema>

export const LinksGetOrderListFullV3LinkSchema = (() => {
  const M0 = Link3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/orders/v3/list/full',
        method: 'POST',
        properties: {
          'Accept-Encoding': { in: 'header', required: true, type: 'string' },
          request: { in: 'body', required: false, schema: 'orderListRequest', type: 'object' },
        },
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetOrderListFullV3Link = Schema.Schema.Type<
  typeof LinksGetOrderListFullV3LinkSchema
>

export const LinksGetOrderListLightLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/marketplaces/orders/list/light',
        method: 'POST',
        properties: {
          request: { in: 'body', required: false, schema: 'orderListRequest', type: 'object' },
        },
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetOrderListLightLink = Schema.Schema.Type<typeof LinksGetOrderListLightLinkSchema>

export const LinksGetOrderListLightV3LinkSchema = (() => {
  const M0 = Link3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/orders/v3/list/light',
        method: 'POST',
        properties: {
          request: { in: 'body', required: false, schema: 'orderListRequest', type: 'object' },
        },
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetOrderListLightV3Link = Schema.Schema.Type<
  typeof LinksGetOrderListLightV3LinkSchema
>

export const LinksGetOrderV3LinkSchema = (() => {
  const M0 = Link3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/orders/v3/Amazon/1001/00000000000000000000000000000000000000000000000',
        method: 'GET',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetOrderV3Link = Schema.Schema.Type<typeof LinksGetOrderV3LinkSchema>

export const LinksGetPublicListOfValuesLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [{ href: '/v2/public/lov/ChannelType', method: 'GET' }],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetPublicListOfValuesLink = Schema.Schema.Type<
  typeof LinksGetPublicListOfValuesLinkSchema
>

export const LinksGetPublicLovIndexLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [{ href: '/v2/public/lov', method: 'GET' }],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetPublicLovIndexLink = Schema.Schema.Type<typeof LinksGetPublicLovIndexLinkSchema>

export const LinksGetReportFilterLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/analytics/10af9486-e28e-47ab-b045-e13e4acd55c3/reports/filters/fb19c53c-2f63-4262-9d94-2d7faa500acd',
        method: 'GET',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetReportFilterLink = Schema.Schema.Type<typeof LinksGetReportFilterLinkSchema>

export const LinksGetRuleLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/analytics/10af9486-e28e-47ab-b045-e13e4acd55c3/rules/c38006b4-29d0-4b8a-978b-701a0b12d5a8',
        method: 'GET',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetRuleLink = Schema.Schema.Type<typeof LinksGetRuleLinkSchema>

export const LinksGetRulesExecutionsLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/analytics/10af9486-e28e-47ab-b045-e13e4acd55c3/rules/executions',
        method: 'GET',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetRulesExecutionsLink = Schema.Schema.Type<
  typeof LinksGetRulesExecutionsLinkSchema
>

export const LinksGetUserListOfValuesLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [{ href: '/v2/user/lov/Go2CultureName', method: 'GET' }],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetUserListOfValuesLink = Schema.Schema.Type<
  typeof LinksGetUserListOfValuesLinkSchema
>

export const LinksGetUserLovIndexLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [{ href: '/v2/user/lov', method: 'GET' }],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetUserLovIndexLink = Schema.Schema.Type<typeof LinksGetUserLovIndexLinkSchema>

export const LinksHarvestAllLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [{ href: '/v2/user/marketplaces/orders/harvest', method: 'POST' }],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksHarvestAllLink = Schema.Schema.Type<typeof LinksHarvestAllLinkSchema>

export const LinksHarvestAllV3LinkSchema = (() => {
  const M0 = Link3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [{ href: '/orders/v3/harvest', method: 'POST' }],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksHarvestAllV3Link = Schema.Schema.Type<typeof LinksHarvestAllV3LinkSchema>

export const LinksHarvestOrderLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/marketplaces/orders/Amazon/1001/00000000000000000000000000000000000000000000000/harvest',
        method: 'POST',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksHarvestOrderLink = Schema.Schema.Type<typeof LinksHarvestOrderLinkSchema>

export const LinksHarvestOrderV3LinkSchema = (() => {
  const M0 = Link3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/orders/v3/Amazon/1001#/00000000000000000000000000000000000000000000000/harvest',
        method: 'POST',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksHarvestOrderV3Link = Schema.Schema.Type<typeof LinksHarvestOrderV3LinkSchema>

export const LinksImportationDeleteCustomColumnLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/customColumns/5b56bb78-bc0b-485e-abd8-8db7eed995cb',
        method: 'DELETE',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksImportationDeleteCustomColumnLink = Schema.Schema.Type<
  typeof LinksImportationDeleteCustomColumnLinkSchema
>

export const LinksImportationGetCustomColumnExpressionLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/customColumns/5b56bb78-bc0b-485e-abd8-8db7eed995cb/expression',
        method: 'GET',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksImportationGetCustomColumnExpressionLink = Schema.Schema.Type<
  typeof LinksImportationGetCustomColumnExpressionLinkSchema
>

export const LinksMoveDownRuleLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/analytics/10af9486-e28e-47ab-b045-e13e4acd55c3/rules/c38006b4-29d0-4b8a-978b-701a0b12d5a8/movedown',
        method: 'POST',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksMoveDownRuleLink = Schema.Schema.Type<typeof LinksMoveDownRuleLinkSchema>

export const LinksMoveUpRuleLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/analytics/10af9486-e28e-47ab-b045-e13e4acd55c3/rules/c38006b4-29d0-4b8a-978b-701a0b12d5a8/moveup',
        method: 'POST',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksMoveUpRuleLink = Schema.Schema.Type<typeof LinksMoveUpRuleLinkSchema>

export const LinksPublishCatalogToMarketplaceLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      { href: '/v2/user/marketplaces/channelcatalogs/publications/Cdiscount/123/publish' },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksPublishCatalogToMarketplaceLink = Schema.Schema.Type<
  typeof LinksPublishCatalogToMarketplaceLinkSchema
>

export const LinksRunRuleLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/analytics/10af9486-e28e-47ab-b045-e13e4acd55c3/rules/c38006b4-29d0-4b8a-978b-701a0b12d5a8/run',
        method: 'POST',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksRunRuleLink = Schema.Schema.Type<typeof LinksRunRuleLinkSchema>

export const LinksRunRulesLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      { href: '/v2/user/analytics/10af9486-e28e-47ab-b045-e13e4acd55c3/rules/run', method: 'POST' },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksRunRulesLink = Schema.Schema.Type<typeof LinksRunRulesLinkSchema>

export const LinksSaveReportFilterLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/analytics/8f95eb1a-3691-4750-950d-a13c4a8a9bcc/reports/filters/{reportFilterId}',
        method: 'PUT',
        parameters: [{ in: 'path', name: 'reportFilterId', type: 'string' }],
        templated: 'true',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksSaveReportFilterLink = Schema.Schema.Type<typeof LinksSaveReportFilterLinkSchema>

export const LinksSetMerchantOrderInfoLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/marketplaces/orders/Amazon/1001/00000000000000000000000000000000000000000000000/setMerchantOrderInfo',
        method: 'POST',
        parameters: {
          request: { in: 'body', schema: 'setMerchantOrderInfoRequest', type: 'object' },
        },
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksSetMerchantOrderInfoLink = Schema.Schema.Type<
  typeof LinksSetMerchantOrderInfoLinkSchema
>

export const LinksSetMerchantOrderInfoListLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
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
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksSetMerchantOrderInfoListLink = Schema.Schema.Type<
  typeof LinksSetMerchantOrderInfoListLinkSchema
>

export const LinksSetMerchantOrderInfoListV3LinkSchema = (() => {
  const M0 = Link3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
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
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksSetMerchantOrderInfoListV3Link = Schema.Schema.Type<
  typeof LinksSetMerchantOrderInfoListV3LinkSchema
>

export const LinksSetMerchantOrderInfoV3LinkSchema = (() => {
  const M0 = Link3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/orders/v3/Amazon/1001/00000000000000000000000000000000000000000000000/setMerchantOrderInfo',
        method: 'POST',
        parameters: {
          request: { in: 'body', schema: 'setMerchantOrderInfoRequest', type: 'object' },
        },
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksSetMerchantOrderInfoV3Link = Schema.Schema.Type<
  typeof LinksSetMerchantOrderInfoV3LinkSchema
>

export const LinksUpdateRuleLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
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
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksUpdateRuleLink = Schema.Schema.Type<typeof LinksUpdateRuleLinkSchema>

export const LinksCreateStoreLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [{ href: '/v2/user/customer/stores', method: 'POST' }],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksCreateStoreLink = Schema.Schema.Type<typeof LinksCreateStoreLinkSchema>

export const LinksDeleteStoreLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      { href: '/v2/user/customer/stores/51afae05-277e-4902-8b17-5a811a23a2c6', method: 'DELETE' },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksDeleteStoreLink = Schema.Schema.Type<typeof LinksDeleteStoreLinkSchema>

export const LinksDeleteStoreShareLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/stores/51afae05-277e-4902-8b17-5a811a23a2c6/shares/277596c1-a5a9-4cce-9f34-b5906451a98f',
        method: 'DELETE',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksDeleteStoreShareLink = Schema.Schema.Type<typeof LinksDeleteStoreShareLinkSchema>

export const LinksGetStoreLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      { href: '/v2/user/customer/stores/51afae05-277e-4902-8b17-5a811a23a2c6', method: 'GET' },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetStoreLink = Schema.Schema.Type<typeof LinksGetStoreLinkSchema>

export const LinksGetStoreSharesLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/customer/stores/51afae05-277e-4902-8b17-5a811a23a2c6/shares',
        method: 'GET',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksGetStoreSharesLink = Schema.Schema.Type<typeof LinksGetStoreSharesLinkSchema>

export const LinksSaveStoreAlertsLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/customer/stores/51afae05-277e-4902-8b17-5a811a23a2c6/alerts',
        method: 'POST',
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksSaveStoreAlertsLink = Schema.Schema.Type<typeof LinksSaveStoreAlertsLinkSchema>

export const LinksShareStoreLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      {
        href: '/v2/user/customer/stores/51afae05-277e-4902-8b17-5a811a23a2c6/shares',
        method: 'POST',
        parameters: { email: { in: 'body', required: true, type: 'string' } },
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksShareStoreLink = Schema.Schema.Type<typeof LinksShareStoreLinkSchema>

export const LinksUpdateStoreLinkSchema = (() => {
  const M0 = BeezUPCommonLink3Schema
  const M1 = Schema.Unknown.annotate({
    jsonSchemaExamples: [
      { href: '/v2/user/customer/stores/51afae05-277e-4902-8b17-5a811a23a2c6', method: 'PATCH' },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LinksUpdateStoreLink = Schema.Schema.Type<typeof LinksUpdateStoreLinkSchema>

export const ListOfValueItemSchema = Schema.Struct({
  codeIdentifier: Schema.String.annotate({ jsonSchemaExamples: ['FRA'] }),
  intIdentifier: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: ['1'] }),
  position: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: ['1'] }),
  ),
  translationText: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['France'] })),
}).annotate({ description: 'This object is used by LOV apis' })

export type ListOfValueItem = Schema.Schema.Type<typeof ListOfValueItemSchema>

export const LoginRequestSchema = Schema.Struct({
  login: BeezUPCommonEmailSchema,
  password: Schema.String.annotate({
    description: 'Your password',
    jsonSchemaExamples: ['I@mW0nder$Full'],
  }),
})

export type LoginRequest = Schema.Schema.Type<typeof LoginRequestSchema>

export const MapBeezUPColumnRequestSchema = Schema.Struct({
  beezUPColumnName: BeezUPCommonBeezUPColumnNameSchema,
})

export type MapBeezUPColumnRequest = Schema.Schema.Type<typeof MapBeezUPColumnRequestSchema>

export const MarginTypeSchema = Schema.Literals(['Tracker', 'Global'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('Tracker')))
  .annotate({ jsonSchemaExamples: ['Global'] })

export type MarginType = Schema.Schema.Type<typeof MarginTypeSchema>

export const PublicationStrategyKindSchema = Schema.Literals(['Delta', 'Full'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('Delta')))
  .annotate({
    description:
      'Define the publication strategy kind, for that you have 2 choices \n* Delta - This is the recommanded publication strategy kind, this strategy will push to the marketplace only the difference between your catalog and the previous published feeds done by BeezUP. \n* Full - If you want to force the publication of all your catalog feeds to the marketplace. \n      !WARNING! Depending to the marketplace this operation will purge the existing offers on the marketplace that are not in the catalog or unknown from the publication feed referential.\n',
  })

export type PublicationStrategyKind = Schema.Schema.Type<typeof PublicationStrategyKindSchema>

export const PublicationStrategySchema = Schema.String.annotate({
  description: 'The Publication Type',
})

export type PublicationStrategy = Schema.Schema.Type<typeof PublicationStrategySchema>

export const MarketplaceChannelCatalogPublicationOptionSchema = Schema.Struct({
  feedType: FeedTypeSchema,
  kind: PublicationStrategyKindSchema,
  link: LinksPublishCatalogToMarketplaceLinkSchema,
  strategy: PublicationStrategySchema,
  withUnpublish: Schema.Boolean,
})

export type MarketplaceChannelCatalogPublicationOption = Schema.Schema.Type<
  typeof MarketplaceChannelCatalogPublicationOptionSchema
>

export const MarketplaceChannelCatalogLinksSchema = Schema.Struct({
  properties: LinksGetChannelCatalogMarketplacePropertiesLinkSchema,
  publications: Schema.optionalKey(LinksGetPublicationsLinkSchema),
  publishOptions: Schema.optionalKey(
    Schema.Array(MarketplaceChannelCatalogPublicationOptionSchema),
  ),
  settings: LinksGetChannelCatalogMarketplaceSettingsLinkSchema,
}).annotate({
  description:
    'Indicate the actions you can do on a channel catalog. If the settings are valid, you will be able to access to the publication history.',
})

export type MarketplaceChannelCatalogLinks = Schema.Schema.Type<
  typeof MarketplaceChannelCatalogLinksSchema
>

export const MarketplaceChannelCatalogLovLinksSchema = Schema.Struct({
  cancelationReasonCodeLOV: Schema.optionalKey(BeezUPCommonLOVLink3Schema),
  carrierCodeLOV: Schema.optionalKey(BeezUPCommonLOVLink3Schema),
  marketplaceStorePropertyGroupLOV: Schema.optionalKey(BeezUPCommonLOVLink3Schema),
  marketplaceStorePropertyLOV: Schema.optionalKey(BeezUPCommonLOVLink3Schema),
  refundReasonCodeLOV: Schema.optionalKey(BeezUPCommonLOVLink3Schema),
  shippingMethodLOV: Schema.optionalKey(BeezUPCommonLOVLink3Schema),
}).annotate({ description: 'Indicates the List Of Values related to the marketplace' })

export type MarketplaceChannelCatalogLovLinks = Schema.Schema.Type<
  typeof MarketplaceChannelCatalogLovLinksSchema
>

export const MarketplaceChannelCatalogSchema = Schema.Struct({
  apiSettingsStatus: BeezUPCommonApiSettingsStatusSchema,
  beezUPChannelCatalogId: BeezUPCommonChannelCatalogIdSchema,
  beezUPChannelId: BeezUPCommonChannelIdSchema,
  beezUPMarketplaceName: Schema.Unknown.annotate({
    description: 'The marketplace name',
    jsonSchemaExamples: ['ebay FRA'],
  }),
  beezUPStoreId: BeezUPCommonStoreIdSchema,
  beezUPStoreName: Schema.String.annotate({
    description: 'The store name',
    jsonSchemaExamples: ['My Store 1'],
  }),
  enabled: Schema.Boolean.annotate({
    description: 'The enabled status of the Channel Catalog',
    jsonSchemaExamples: ['true'],
  }),
  links: MarketplaceChannelCatalogLinksSchema,
  lovLinks: MarketplaceChannelCatalogLovLinksSchema,
  marketplaceAccountId: Schema.optionalKey(BeezUPCommonMarketplaceAccountIdSchema),
  marketplaceBusinessCode: BeezUPCommonMarketplaceBusinessCodeSchema,
  marketplaceIsoCountryCodeAlpha2: Schema.String.annotate({
    description:
      'The marketplace country iso code alpha 2 (see http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2#Decoding_table for more details)',
    jsonSchemaExamples: ['FR'],
  }),
  marketplaceMarketPlaceId: Schema.String.annotate({
    description: 'The marketplace identifier in the marketplace',
    jsonSchemaExamples: ['71'],
  }),
  marketplaceMerchantIdentifiers: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'The marketplace merchant identifier list',
      jsonSchemaExamples: [{ Ebay_PayPalEmailAddress: 'yourEbayId@paypal.com' }],
    }),
  ),
  marketplaceTechnicalCode: BeezUPCommonMarketplaceTechnicalCodeSchema,
}).annotate({
  description:
    'This object indicates you the association between a channel catalog and a marketplace. The account identifier will be automatically defined based on your marketplace merchant identfier.',
})

export type MarketplaceChannelCatalog = Schema.Schema.Type<typeof MarketplaceChannelCatalogSchema>

export const MarketplaceChannelCatalogListLinksSchema = Schema.Struct({
  self: LinksGetMarketplaceChannelCatalogsLinkSchema,
})

export type MarketplaceChannelCatalogListLinks = Schema.Schema.Type<
  typeof MarketplaceChannelCatalogListLinksSchema
>

export const MarketplaceChannelCatalogListSchema = Schema.Struct({
  links: MarketplaceChannelCatalogListLinksSchema,
  marketplaceChannelCatalogs: Schema.Array(MarketplaceChannelCatalogSchema).annotate({
    description: 'The list of marketplace channel catalog',
  }),
}).annotate({ description: 'The marketplace channel catalog list' })

export type MarketplaceChannelCatalogList = Schema.Schema.Type<
  typeof MarketplaceChannelCatalogListSchema
>

export const MarketplaceOrderStatusSchema = Schema.String.annotate({
  description: 'The marketplace order state',
  jsonSchemaExamples: ['In_progress_3'],
})

export type MarketplaceOrderStatus = Schema.Schema.Type<typeof MarketplaceOrderStatusSchema>

export const MessageIdSchema = Schema.String.annotate({
  description: "The message identifier. It's a guid.",
  jsonSchemaExamples: ['b0d3faea-f881-439f-ba92-02b1168511ea'],
})

export type MessageId = Schema.Schema.Type<typeof MessageIdSchema>

export const OMReadyMarketplaceBusinessCodeResponseSchema = Schema.Array(ListOfValueItemSchema)

export type OMReadyMarketplaceBusinessCodeResponse = Schema.Schema.Type<
  typeof OMReadyMarketplaceBusinessCodeResponseSchema
>

export const PreviousFixPeriodInvoiceProrataInfoSchema = Schema.Struct({
  amountAfterTax: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The amout after tax of the previous invoice',
      jsonSchemaExamples: ['101.42'],
    }),
  ),
  amountToBePaid: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The amount to be payed of the previous invoice',
      jsonSchemaExamples: ['0.0'],
    }),
  ),
  computedProrataToBeDeducted: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The prorata amount', jsonSchemaExamples: ['194.66'] }),
  ),
  contractId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
      ),
    ).annotate({
      description: 'The contract id related to the previous invoice',
      jsonSchemaExamples: ['8a7fbdec-9e71-472e-9974-27d5c1d57cf8'],
    }),
  ),
  fixedPeriodEndDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'The fixed end period of the previous invoice',
      jsonSchemaExamples: ['2017-05-01'],
    }),
  ),
  fixedPeriodStartDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'The fixed start period of the previous invoice',
      jsonSchemaExamples: ['2017-04-01'],
    }),
  ),
  invoiceNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The previous invoice number',
      jsonSchemaExamples: ['B1234'],
    }),
  ),
}).annotate({ description: 'Describe the prorata info based on your previous invoice' })

export type PreviousFixPeriodInvoiceProrataInfo = Schema.Schema.Type<
  typeof PreviousFixPeriodInvoiceProrataInfoSchema
>

export const OfferContentSchema = Schema.Struct({
  contractBillingPeriodInfo: ContractBillingPeriodInfoSchema,
  contractBonusInfo: ContractBonusInfoSchema,
  contractClickInfo: ContractClickInfoSchema,
  contractCommitmentInfo: ContractCommitmentInfoSchema,
  contractDiscountInfo: ContractDiscountInfoSchema,
  contractMoneyInfo: ContractMoneyInfoSchema,
  contractStoreInfo: ContractStoreInfoSchema,
  contractTerminationReason: Schema.optionalKey(ContractTerminationReasonSchema),
  contractTerminationReasonType: Schema.optionalKey(ContractTerminationReasonTypeSchema),
  notifyVatExemption: Schema.Boolean.annotate({
    description: 'Internal usage: Indicates if we have to notify you about VAT exemption.',
    jsonSchemaExamples: ['true'],
  }),
  previousFixPeriodInvoiceProrataInfo: PreviousFixPeriodInvoiceProrataInfoSchema,
})

export type OfferContent = Schema.Schema.Type<typeof OfferContentSchema>

export const OfferLinksSchema = Schema.Struct({
  createContract: Schema.optionalKey(LinksCreateContractLinkSchema),
}).annotate({ description: 'The different actions you can make on this offer' })

export type OfferLinks = Schema.Schema.Type<typeof OfferLinksSchema>

export const OfferSchema = Schema.Struct({
  content: Schema.optionalKey(OfferContentSchema),
  info: Schema.optionalKey(BeezUPCommonInfoSummariesSchema),
  links: Schema.optionalKey(OfferLinksSchema),
})

export type Offer = Schema.Schema.Type<typeof OfferSchema>

export const OfferFunctionalitySchema = Schema.Struct({
  functionalityCode: Schema.String.annotate({
    description: 'The functionality code',
    jsonSchemaExamples: ['MARKETMANA'],
  }),
  maxValueInteger: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The max value in integer for this feature in this offer',
      jsonSchemaExamples: ['4'],
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A description text of this feature',
      jsonSchemaExamples: ['Marketplace management'],
    }),
  ),
  unlimited: Schema.Boolean.annotate({
    description: 'Is this feature is unlimited for this offer?',
    jsonSchemaExamples: ['false'],
  }),
})

export type OfferFunctionality = Schema.Schema.Type<typeof OfferFunctionalitySchema>

export const PerformanceIndicatorFormulaParameterTypeSchema = Schema.Literals([
  'Cost',
  'TotalSales',
  'Margin',
  'TotalSalesMinusCost',
  'MarginMinusCost',
  'OrderCount',
  'ClickCount',
  'SoldProductCount',
  'One',
]).annotate({
  description: 'Indicate on which indicator or value you want to make your formula',
  jsonSchemaExamples: ['Cost'],
})

export type PerformanceIndicatorFormulaParameterType = Schema.Schema.Type<
  typeof PerformanceIndicatorFormulaParameterTypeSchema
>

export const PerformanceIndicatorFormulaOperatorNameSchema = Schema.Literals([
  'Multiply',
  'Divide',
]).annotate({ jsonSchemaExamples: ['Multiply'] })

export type PerformanceIndicatorFormulaOperatorName = Schema.Schema.Type<
  typeof PerformanceIndicatorFormulaOperatorNameSchema
>

export const PerformanceIndicatorFormulaSchema = Schema.Struct({
  firstParameter: Schema.optionalKey(PerformanceIndicatorFormulaParameterTypeSchema),
  operatorName: Schema.optionalKey(PerformanceIndicatorFormulaOperatorNameSchema),
  secondParameter: Schema.optionalKey(PerformanceIndicatorFormulaParameterTypeSchema),
  thirdParameter: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
    .annotate({
      description: 'Indicate the value of the third parameter of your formula',
      jsonSchemaExamples: ['100'],
    }),
}).annotate({
  description: 'The KPI formula',
  jsonSchemaExamples: [
    {
      firstParameter: 'Cost',
      operatorName: 'Multiply',
      secondParamter: 'ROI',
      thirdParameter: '100',
    },
  ],
})

export type PerformanceIndicatorFormula = Schema.Schema.Type<
  typeof PerformanceIndicatorFormulaSchema
>

export const ReportAdvancedFiltersSchema = Schema.Struct({
  globalMarginPercent: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ).annotate({
      description: "If the margin type is 'Global', indicate the percentage of sale price.",
      jsonSchemaExamples: ['10'],
    }),
  ),
  linkClickToOrderMaxDay: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(180),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
    .annotate({
      description:
        'If the linkOrderType is OnClickDate, indicate the max day to search the click from the order',
      jsonSchemaExamples: ['5'],
    }),
  linkClickToOrderType: LinkClickToOrderTypeSchema,
  marginType: MarginTypeSchema,
  onlyDirectSales: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'If true, you will get only direct sales. Otherwise the indirect sales will be included.',
    jsonSchemaExamples: ['true'],
  }),
  onlyPaymentValidatedOrders: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'If true, you will get the only the orders with payment validated. Otherwise, you will get all orders validated or not.',
    jsonSchemaExamples: ['true'],
  }),
  performanceIndicatorFormula: PerformanceIndicatorFormulaSchema,
})

export type ReportAdvancedFilters = Schema.Schema.Type<typeof ReportAdvancedFiltersSchema>

export const PerformanceIndicatorFilterOperatorNameSchema = Schema.String.annotate({
  description: 'Indicates the operator you want to apply on this indicator',
  jsonSchemaExamples: ['Equals'],
})

export type PerformanceIndicatorFilterOperatorName = Schema.Schema.Type<
  typeof PerformanceIndicatorFilterOperatorNameSchema
>

export const PerformanceIndicatorTypeSchema = Schema.Literals([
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
]).annotate({
  description: 'Indicate on which indicator or value you want to make your formula',
  jsonSchemaExamples: ['Cost'],
})

export type PerformanceIndicatorType = Schema.Schema.Type<typeof PerformanceIndicatorTypeSchema>

export const PerformanceIndicatorFilterSchema = Schema.Struct({
  operatorName: PerformanceIndicatorFilterOperatorNameSchema,
  performanceIndicator: PerformanceIndicatorTypeSchema,
  value: Schema.Number.annotate({
    description: 'Indicates the filter value to apply on this indicator',
    jsonSchemaExamples: ['10.42'],
  }),
})

export type PerformanceIndicatorFilter = Schema.Schema.Type<typeof PerformanceIndicatorFilterSchema>

export const ReportFilterPeriodTypeSchema = Schema.Literals([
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
]).annotate({ description: 'Indicates the period type we want use for the report filter' })

export type ReportFilterPeriodType = Schema.Schema.Type<typeof ReportFilterPeriodTypeSchema>

export const ReportFilterCommonParametersSchema = Schema.Struct({
  advancedFilters: ReportAdvancedFiltersSchema,
  beginPeriodUtcDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "The begin date period you want to get the report. It's required only in case of custom period type !",
      jsonSchemaExamples: ['2006-11-20T00:00:00Z'],
    }),
  ),
  categoryFilter: Schema.optionalKey(BeezUPCommonCatalogCategoryFilterSchema),
  channelId: Schema.optionalKey(BeezUPCommonChannelIdSchema),
  endPeriodUtcDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "The end date period you want to get the report. It's required only in case of custom period type !",
      jsonSchemaExamples: ['2006-12-20T00:00:00Z'],
    }),
  ),
  performanceIndicatorFilters: Schema.optionalKey(
    Schema.Array(PerformanceIndicatorFilterSchema).annotate({
      jsonSchemaExamples: [[{ indicator: 'Cost', operatorName: 'Equals', value: '10' }]],
    }),
  ),
  periodType: ReportFilterPeriodTypeSchema,
}).annotate({ description: 'Contains common filter parameters' })

export type ReportFilterCommonParameters = Schema.Schema.Type<
  typeof ReportFilterCommonParametersSchema
>

export const OrderByDirectionSchema = Schema.Literals(['Ascending', 'Descending']).annotate({
  description: 'Indicate which direction to order results by',
  jsonSchemaExamples: ['Ascending'],
})

export type OrderByDirection = Schema.Schema.Type<typeof OrderByDirectionSchema>

export const OrderedReportFilterCommonParametersSchema = (() => {
  const M0 = ReportFilterCommonParametersSchema
  const M1 = Schema.Struct({
    orderBy: Schema.optionalKey(PerformanceIndicatorTypeSchema),
    orderByDirection: Schema.optionalKey(OrderByDirectionSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Contains common filter parameters with Order By functionnality' })

export type OrderedReportFilterCommonParameters = Schema.Schema.Type<
  typeof OrderedReportFilterCommonParametersSchema
>

export const ProductColumnsToDisplaySchema = Schema.Array(BeezUPCommonCatalogColumnIdSchema)
  .check(Schema.isMinLength(0), Schema.isMaxLength(1))
  .annotate({ jsonSchemaExamples: [['4b460e31-3d1f-4117-922d-b159a64ec1d2']] })

export type ProductColumnsToDisplay = Schema.Schema.Type<typeof ProductColumnsToDisplaySchema>

export const ProductStateFilterSchema = Schema.Literals(['All', 'Enabled', 'Disabled'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('All')))
  .annotate({ description: 'You can filter on the product state.', jsonSchemaExamples: ['All'] })

export type ProductStateFilter = Schema.Schema.Type<typeof ProductStateFilterSchema>

export const ReportTypeSchema = Schema.Literals([
  'ByChannel',
  'ByCategory',
  'ByProduct',
  'ByDay',
]).annotate({ description: 'The report type', jsonSchemaExamples: ['ByProduct'] })

export type ReportType = Schema.Schema.Type<typeof ReportTypeSchema>

export const OptimiseAllRequestSchema = (() => {
  const M0 = OrderedReportFilterCommonParametersSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      analyticsProductColumnFilters: Schema.optionalKey(AnalyticsProductColumnFiltersSchema),
      productColumnsToDisplay: Schema.optionalKey(ProductColumnsToDisplaySchema),
      productState: Schema.optionalKey(ProductStateFilterSchema),
      reportType: ReportTypeSchema,
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      ['beginPeriodUtcDate', 'endPeriodUtcDate', 'advancedFilters'].every((key) => key in input),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type OptimiseAllRequest = Schema.Schema.Type<typeof OptimiseAllRequestSchema>

export const PaginationRequestParametersSchema = Schema.Struct({
  pageNumber: Schema.optionalKey(BeezUPCommonPageNumberSchema),
  pageSize: Schema.optionalKey(BeezUPCommonPageSizeSchema),
})

export type PaginationRequestParameters = Schema.Schema.Type<
  typeof PaginationRequestParametersSchema
>

export const OptimiseRequestSchema = (() => {
  const M0 = OptimiseAllRequestSchema
  const M1 = PaginationRequestParametersSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type OptimiseRequest = Schema.Schema.Type<typeof OptimiseRequestSchema>

export const OrderHeaderLinksSchema = Schema.Struct({ self: LinksGetOrderLinkSchema })

export type OrderHeaderLinks = Schema.Schema.Type<typeof OrderHeaderLinksSchema>

export const OrderMerchantECommerceSoftwareNameSchema = Schema.String.annotate({
  description: 'The e-commerce software name of the merchant',
  jsonSchemaExamples: ['Prestashop'],
})

export type OrderMerchantECommerceSoftwareName = Schema.Schema.Type<
  typeof OrderMerchantECommerceSoftwareNameSchema
>

export const OrderMerchantECommerceSoftwareVersionSchema = Schema.String.annotate({
  description: 'The e-commece software version of the merchant',
  jsonSchemaExamples: ['123.0.1'],
})

export type OrderMerchantECommerceSoftwareVersion = Schema.Schema.Type<
  typeof OrderMerchantECommerceSoftwareVersionSchema
>

export const ProcessingSchema = Schema.Boolean.annotate({
  description:
    'If true, there is currently a harvest or an order change in progress. Otherwise false.',
  jsonSchemaExamples: ['false'],
})

export type Processing = Schema.Schema.Type<typeof ProcessingSchema>

export const OrderHeaderSchema = Schema.Struct({
  accountId: AccountIdSchema,
  beezUPOrderId: BeezUPOrderIdSchema,
  beezUPOrderUrl: Schema.optionalKey(BeezUPCommonHttpUrlSchema),
  etag: EtagSchema,
  links: OrderHeaderLinksSchema,
  marketplaceBusinessCode: BeezUPCommonMarketplaceBusinessCodeSchema,
  marketplaceTechnicalCode: BeezUPCommonMarketplaceTechnicalCodeSchema,
  order_Buyer_Name: Schema.optionalKey(OrderBuyerNameSchema),
  order_CurrencyCode: Schema.optionalKey(BeezUPCommonCurrencyCodeSchema),
  order_Invoice_Number: Schema.optionalKey(
    Schema.String.annotate({ description: 'The order invoice number' }),
  ),
  order_Invoice_Uri: Schema.optionalKey(
    Schema.String.annotate({ description: 'The order invoice URI' }),
  ),
  order_LastModificationUtcDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The last modification UTC date done by BeezUP of this order',
    jsonSchemaExamples: ['2017-04-16T10:30:23Z'],
  }),
  order_MarketplaceLastModificationUtcDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The last modification UTC date done by the marketplace on this order',
    jsonSchemaExamples: ['2017-04-16T10:25:23Z'],
  }),
  order_MarketplaceOrderId: MarketplaceOrderIdSchema,
  order_MerchantECommerceSoftwareName: Schema.optionalKey(OrderMerchantECommerceSoftwareNameSchema),
  order_MerchantECommerceSoftwareVersion: Schema.optionalKey(
    OrderMerchantECommerceSoftwareVersionSchema,
  ),
  order_MerchantOrderId: Schema.optionalKey(OrderMerchantOrderIdSchema),
  order_PurchaseUtcDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The purchase date of this order',
    jsonSchemaExamples: ['2017-03-31T21:30:23Z'],
  }),
  order_Status_BeezUPOrderStatus: BeezUPOrderStatusSchema,
  order_Status_MarketplaceOrderStatus: Schema.optionalKey(MarketplaceOrderStatusSchema),
  order_TotalPrice: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The total price of this order (corresponding to the amount paid by the customer)',
      jsonSchemaExamples: ['101.42'],
    }),
  ),
  processing: ProcessingSchema,
}).annotate({
  description:
    'Describe the basic information related to an order. All properties with the prefix order_ are translated in the list of values /user/lov/OrderMetaInfoOrderDetails',
})

export type OrderHeader = Schema.Schema.Type<typeof OrderHeaderSchema>

export const OrderLinksSchema = (() => {
  const M0 = OrderHeaderLinksSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      clearMerchantInfo: LinksClearMerchantOrderInfoLinkSchema,
      harvest: LinksHarvestOrderLinkSchema,
      history: LinksGetOrderHistoryLinkSchema,
      setMerchantInfo: LinksSetMerchantOrderInfoLinkSchema,
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => ['self'].every((key) => key in input)))
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type OrderLinks = Schema.Schema.Type<typeof OrderLinksSchema>

export const OrderItemSchema = Schema.Struct({
  beezUPOrderItemId: Schema.String.annotate({
    description: 'The BeezUP identifier of the order Item',
    jsonSchemaExamples: ['1'],
  }),
  orderItem_BeezUPStoreId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The store id in the beezup system related to the order item. This property will help you to match the order to the inventory system.',
      jsonSchemaExamples: ['00000000-cceb-4c20-b2c9-000000000000'],
    }),
  ),
  orderItem_Condition: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The merchant product condition of the order item',
      jsonSchemaExamples: ['New'],
    }),
  ),
  orderItem_ImageUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL of the image of the order item',
      jsonSchemaExamples: ['http://blabla.com//das6-45.jpg'],
    }),
  ),
  orderItem_ItemPrice: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The price of the order item',
      jsonSchemaExamples: ['6.86'],
    }),
  ),
  orderItem_ItemTax: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The tax of the order item',
      jsonSchemaExamples: ['0.0'],
    }),
  ),
  orderItem_MarketPlaceProductId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The marketplace product identifier of the order item',
      jsonSchemaExamples: [''],
    }),
  ),
  orderItem_MarketplaceImageUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The marketplace image uri',
      jsonSchemaExamples: ['http://beezupblob.com/marketplaceImg.jpg'],
    }),
  ),
  orderItem_MarketplaceProductUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The merchant product uri of the order item',
      jsonSchemaExamples: ['http://beezupblob.com/productLink.xml'],
    }),
  ),
  orderItem_MerchantImportedProductId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The product id indicated in the catalog importation in BeezUP system for this order item. This property will help you to match the order to the inventory system.',
      jsonSchemaExamples: ['73267'],
    }),
  ),
  orderItem_MerchantImportedProductIdColumnName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The column name for the product id indicated in the catalog importation in BeezUP system related to this order item. This property will help you to match the order to the inventory system.',
      jsonSchemaExamples: ['reference'],
    }),
  ),
  orderItem_MerchantImportedProductUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The product url indicated in the catalog importation in BeezUP system related to this order item',
      jsonSchemaExamples: ['http://blabla.com/my-folder/73267.html'],
    }),
  ),
  orderItem_MerchantProductId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The merchant product id of the order item',
      jsonSchemaExamples: ['BlaLdas6-4.5'],
    }),
  ),
  orderItem_MerchantProductIdColumnName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The column name indicate in the mapping for the product id related to the order item',
      jsonSchemaExamples: ['reference_produit'],
    }),
  ),
  orderItem_OrderItemType: Schema.String.annotate({
    description: 'The order item type of the order item',
    jsonSchemaExamples: ['Product'],
  }),
  orderItem_Quantity: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The quantity of the order item',
      jsonSchemaExamples: ['1.0'],
    }),
  ),
  orderItem_Shipping_Price: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The shipping price of the order item',
      jsonSchemaExamples: ['0.0'],
    }),
  ),
  orderItem_Title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The title of the order item',
      jsonSchemaExamples: ['bLA acide-plomb 6v-4.5ah 70x48x106mm'],
    }),
  ),
  orderItem_TotalPrice: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The total price of the order item',
      jsonSchemaExamples: ['6.86'],
    }),
  ),
  orderItem_gtin: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The order item gtin',
      jsonSchemaExamples: ['gtin_sample'],
    }),
  ),
}).annotate({
  description:
    'Describe an order item. All properties with the prefix orderItem_ are translated in the list of values /user/lov/OrderMetaInfoOrderItems',
})

export type OrderItem = Schema.Schema.Type<typeof OrderItemSchema>

export const OrderTransitionLinksSchema = Schema.Array(LinksChangeOrderLinkSchema).annotate({
  description: 'Contains the authorized change actions for an order',
  jsonSchemaExamples: [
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
})

export type OrderTransitionLinks = Schema.Schema.Type<typeof OrderTransitionLinksSchema>

export const OrderSchema = (() => {
  const M0 = OrderHeaderSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      links: OrderLinksSchema,
      orderItems: Schema.Array(OrderItemSchema),
      order_Buyer_AddressCity: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The Buyer address city of this order',
          jsonSchemaExamples: ['Marseille'],
        }),
      ),
      order_Buyer_AddressCountryIsoCodeAlpha2: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The Buyer address country iso code alpha 2 (see http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2#/decoding_table for more details)',
          jsonSchemaExamples: ['FR'],
        }),
      ),
      order_Buyer_AddressCountryName: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The Buyer address country name',
          jsonSchemaExamples: ['France'],
        }),
      ),
      order_Buyer_AddressLine1: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The Buyer address line 1 of this order',
          jsonSchemaExamples: ['5 rue amélie'],
        }),
      ),
      order_Buyer_AddressLine2: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The Buyer address line 2 of this order',
          jsonSchemaExamples: ['BDR'],
        }),
      ),
      order_Buyer_AddressLine3: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The Buyer address line 3 of this order',
          jsonSchemaExamples: ['RDC'],
        }),
      ),
      order_Buyer_AddressPostalCode: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The Buyer address postal code of this order',
          jsonSchemaExamples: ['13014'],
        }),
      ),
      order_Buyer_AddressStateOrRegion: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The Buyer address state or region of this order',
          jsonSchemaExamples: ['BDR'],
        }),
      ),
      order_Buyer_Civility: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The buyer civility for this order',
          jsonSchemaExamples: ['Marseille'],
        }),
      ),
      order_Buyer_CompanyName: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The buyer company name for this order',
          jsonSchemaExamples: ['Marsillia'],
        }),
      ),
      order_Buyer_Email: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The email of the buyer for this order',
          jsonSchemaExamples: ['client_000000@manomano.fr'],
        }),
      ),
      order_Buyer_FirstName: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Order Buyer first name',
          jsonSchemaExamples: ['Monroe'],
        }),
      ),
      order_Buyer_Identifier: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The buyer identifier for this order',
          jsonSchemaExamples: ['1234567890'],
        }),
      ),
      order_Buyer_LastName: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Order Buyer last name',
          jsonSchemaExamples: ['Monroe'],
        }),
      ),
      order_Buyer_MobilePhone: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The mobile phone number of the buyer for this order',
          jsonSchemaExamples: ['+33000000042'],
        }),
      ),
      order_Buyer_Phone: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The phone number of the buyer for this order',
          jsonSchemaExamples: ['+33000000101'],
        }),
      ),
      order_Comment: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The comment associated to this order',
          jsonSchemaExamples: ['This is a comment'],
        }),
      ),
      order_FulfilledBy: Schema.optionalKey(
        Schema.String.annotate({ description: 'The order FulfilledBy' }),
      ),
      order_IsBusiness: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'The order IsBusiness' }),
      ),
      order_IsPrime: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Indicates if the order is considered as Prime (only on Amazon)',
          jsonSchemaExamples: ['true'],
        }),
      ),
      order_MarketPlaceChannel: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Useful to identify the origin of the order. For example in Amazon.',
          jsonSchemaExamples: ['Amazon France'],
        }),
      ),
      order_OrderItemsSourceUri: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description:
            'Technical information: The url to the source of this order items. We received this information from the marketplace.\n',
          jsonSchemaExamples: ['http://beezupblob.com/orderItems.xml'],
        }),
      ),
      order_OrderSourceUri: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description:
            'Technical information: The url to the source of this order. We received this information from the marketplace.\n',
          jsonSchemaExamples: ['http://beezupblob.com/order.xml'],
        }),
      ),
      order_PayingUtcDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description: 'The UTC date of the payment of this order',
          jsonSchemaExamples: ['2017-04-01T13:22:01Z'],
        }),
      ),
      order_PaymentMethod: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The payment method of this order',
          jsonSchemaExamples: ['1 / 1X'],
        }),
      ),
      order_Shipping_AddressCity: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The shipping address city of this order',
          jsonSchemaExamples: ['Marseille'],
        }),
      ),
      order_Shipping_AddressCountryIsoCodeAlpha2: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The shipping address country iso code alpha 2 (see http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2#/decoding_table for more details)',
          jsonSchemaExamples: ['FR'],
        }),
      ),
      order_Shipping_AddressCountryName: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The shipping address country name',
          jsonSchemaExamples: ['France'],
        }),
      ),
      order_Shipping_AddressLine1: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The shipping address line 1 of this order',
          jsonSchemaExamples: ['5 rue amélie'],
        }),
      ),
      order_Shipping_AddressLine2: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The shipping address line 2 of this order',
          jsonSchemaExamples: ['BDR'],
        }),
      ),
      order_Shipping_AddressLine3: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The shipping address line 3 of this order',
          jsonSchemaExamples: ['RDC'],
        }),
      ),
      order_Shipping_AddressName: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The name of the person in the shipping address for this order',
          jsonSchemaExamples: ['Jacques BAUREGARD'],
        }),
      ),
      order_Shipping_AddressPostalCode: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The shipping address postal code of this order',
          jsonSchemaExamples: ['13014'],
        }),
      ),
      order_Shipping_AddressStateOrRegion: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The shipping address state or region of this order',
          jsonSchemaExamples: ['BDR'],
        }),
      ),
      order_Shipping_Civility: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The civility of the person in the shipping address for this order',
          jsonSchemaExamples: ['MRS'],
        }),
      ),
      order_Shipping_CompanyName: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The company name of the shipping address for this order',
          jsonSchemaExamples: ['My Company'],
        }),
      ),
      order_Shipping_EarliestShipUtcDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description: 'The UTC date of the earliest ship for this order',
          jsonSchemaExamples: ['2017-04-02T21:30:00Z'],
        }),
      ),
      order_Shipping_Email: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The email of the person in the shipping address for this order',
          jsonSchemaExamples: ['client_000000@manomano.fr'],
        }),
      ),
      order_Shipping_FirstName: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Order Shipping first name',
          jsonSchemaExamples: ['Monroe'],
        }),
      ),
      order_Shipping_LastName: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Order Shipping last name',
          jsonSchemaExamples: ['Monroe'],
        }),
      ),
      order_Shipping_LatestShipUtcDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description: 'The UTC date of the latest ship for this order',
          jsonSchemaExamples: ['2017-04-30T21:30:00Z'],
        }),
      ),
      order_Shipping_Method: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The shipping method of this order',
          jsonSchemaExamples: ['DPD Domicile'],
        }),
      ),
      order_Shipping_MobilePhone: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The mobile phone number of the person in the shipping address for this order',
          jsonSchemaExamples: ['+33000000042'],
        }),
      ),
      order_Shipping_Phone: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The phone number of the person in the shipping address for this order',
          jsonSchemaExamples: ['+33000000041'],
        }),
      ),
      order_Shipping_Price: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'The shipping price of this order',
          jsonSchemaExamples: ['6.9'],
        }),
      ),
      order_Shipping_ShippingTax: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'The shipping tax for this order',
          jsonSchemaExamples: ['0.0'],
        }),
      ),
      order_TotalCommission: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'The total commission of this order',
          jsonSchemaExamples: ['0.0'],
        }),
      ),
      order_TotalTax: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'The total tax of this order',
          jsonSchemaExamples: ['0.0'],
        }),
      ),
      transitionLinks: OrderTransitionLinksSchema,
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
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
    )
    .annotate({
      description:
        'Describe in details all informations related to an order. All properties with the prefix order_ are translated in the list of values /user/lov/OrderMetaInfoOrderDetails.',
    })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type Order = Schema.Schema.Type<typeof OrderSchema>

export const OrderChangeTypeSchema = Schema.String.annotate({
  description: 'The business operation type that can be done on an order',
})

export type OrderChangeType = Schema.Schema.Type<typeof OrderChangeTypeSchema>

export const OrderExportationReportingProcessingStatusSchema = Schema.Literals([
  'None',
  'InProgress',
  'Done',
  'Failed',
  'AlreadyInProgress',
  'Aborted',
  'Suspended',
]).annotate({ jsonSchemaExamples: ['Done'] })

export type OrderExportationReportingProcessingStatus = Schema.Schema.Type<
  typeof OrderExportationReportingProcessingStatusSchema
>

export const OrderExportationReportingSchema = Schema.Struct({
  abortionUtcDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2017-04-01T13:10:12Z'] }),
  ),
  beginUtcDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2017-04-01T13:10:12Z'] }),
  ),
  blobNameUri: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['http://beezuporder2.blob.com/yourReport.csv'] }),
  ),
  endUtcDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2017-04-01T15:10:12Z'] }),
  ),
  enqueuedUtcDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ jsonSchemaExamples: ['2017-04-01T13:09:12Z'] }),
  errorMessage: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['You have an error here'] }),
  ),
  executionUUID: Schema.String.check(Schema.isUUID()).annotate({
    jsonSchemaExamples: ['00000000000000000000000000000000000000000000000'],
  }),
  expirationUtcDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2017-04-01T13:39:12Z'] }),
  ),
  failureUtcDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2017-04-01T13:39:12Z'] }),
  ),
  ipAddress: Schema.String.annotate({ jsonSchemaExamples: ['127.0.0.1'] }),
  jsonCriteria: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Raw representation of the JSON',
      jsonSchemaExamples: [
        '{"StartDate:"2016-09-30T22:00:00Z","EndDate:"2016-10-30T23:00:00Z","OrderListingFilterDateSearchType:0,"MarketPlaceOrderIds:null,"BeezUPOrderStatusNames:null,"ResultByPage:20,"MerchantOrderIds:null,"PageIndex:0,"MarketPlaceTechnicalCodes:["PriceMinister","Amazon","CDiscount","Mirakl"],"MarketPlaceBusinessCodes:["PRICEMINISTER"],"AccountIds:[1234,987],"StoreIds:["00000000-0000-0000-0000-00000000007c"],"BuyerFullName:null}',
      ],
    }),
  ),
  lastUpdateUtcDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2017-04-01T15:10:12Z'] }),
  ),
  orderCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: ['1024'] }),
  ),
  processingStatus: OrderExportationReportingProcessingStatusSchema,
  remainingOrderCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: ['0'] }),
  ),
  resumedUtcDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2017-04-01T13:39:12Z'] }),
  ),
  sourceType: SourceTypeSchema,
  sourceUserId: Schema.optionalKey(BeezUPCommonUserIdSchema),
  sourceUserName: Schema.String.annotate({ jsonSchemaExamples: ['Marilyn monroe'] }),
  suspendedUtcDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2017-04-01T13:39:12Z'] }),
  ),
  timeoutDuration: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['00:30:00'] })),
  warningMessage: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['You have a warning here'] }),
  ),
}).annotate({ description: 'Represent the reporting of the Order report exportations' })

export type OrderExportationReporting = Schema.Schema.Type<typeof OrderExportationReportingSchema>

export const OrderExportationsLinksSchema = Schema.Struct({
  self: LinksGetOrderExportationsLinkSchema,
})

export type OrderExportationsLinks = Schema.Schema.Type<typeof OrderExportationsLinksSchema>

export const OrderExportationsSchema = Schema.Struct({
  exportations: Schema.Array(OrderExportationReportingSchema),
  links: OrderExportationsLinksSchema,
  paginationResult: Schema.optionalKey(BeezUPCommonPaginationResultSchema),
}).annotate({
  description:
    'The list of Order report exportations.\\\nThe paginationResult properties can be null if the list is empty.\n',
})

export type OrderExportations = Schema.Schema.Type<typeof OrderExportationsSchema>

export const OrderHarvestErrorValueSchema = Schema.Struct({
  errorMessage: Schema.String,
  technicalCodePropertyName: Schema.String,
})

export type OrderHarvestErrorValue = Schema.Schema.Type<typeof OrderHarvestErrorValueSchema>

export const OrderHarvestErrorsSchema = Schema.Record(
  Schema.String,
  OrderHarvestErrorValueSchema,
).annotate({ description: 'The key is the OrderMetaInfo.' })

export type OrderHarvestErrors = Schema.Schema.Type<typeof OrderHarvestErrorsSchema>

export const OrderHeaderWithLinksSchema = (() => {
  const M0 = OrderHeaderSchema
  const M1 = Schema.Struct({ links: OrderHeaderLinksSchema })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type OrderHeaderWithLinks = Schema.Schema.Type<typeof OrderHeaderWithLinksSchema>

export const OrderHistorySchema = Schema.Struct({
  changeOrderReportings: Schema.optionalKey(
    Schema.Array(ChangeOrderReportingSchema).annotate({
      description: 'The list of change order operation',
    }),
  ),
  harvestOrderReportings: Schema.optionalKey(Schema.Array(HarvestOrderReportingSchema)),
  lastModificationUtcDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
}).annotate({ description: 'Describe the history related to an order' })

export type OrderHistory = Schema.Schema.Type<typeof OrderHistorySchema>

export const OrderIndexLinksSchema = Schema.Struct({
  autoTransitions: LinksGetAutomaticTransitionsLinkSchema,
  clearMerchantInfos: LinksClearMerchantOrderInfoListLinkSchema,
  export: LinksExportOrdersLinkSchema,
  exportations: Schema.optionalKey(LinksGetOrderExportationsLinkSchema),
  harvest: LinksHarvestAllLinkSchema,
  lightOrders: LinksGetOrderListLightLinkSchema,
  orders: LinksGetOrderListFullLinkSchema,
  self: LinksGetOrderIndexLinkSchema,
  setMerchantInfos: LinksSetMerchantOrderInfoListLinkSchema,
  status: LinksGetMarketplaceAccountsSynchronizationLinkSchema,
}).annotate({ description: 'Gives you all entry point operations you can do on this API' })

export type OrderIndexLinks = Schema.Schema.Type<typeof OrderIndexLinksSchema>

export const OrderIndexLovLinksSchema = Schema.Struct({
  orderChangeBusinessOperationType: BeezUPCommonLOVLink3Schema,
  orderProperty: BeezUPCommonLOVLink3Schema,
  orderPropertyPosted: BeezUPCommonLOVLink3Schema,
  orderState: BeezUPCommonLOVLink3Schema,
}).annotate({
  description:
    'Gives you all the LOV to get the translations realated to operation name, codes, property names and statuses.',
})

export type OrderIndexLovLinks = Schema.Schema.Type<typeof OrderIndexLovLinksSchema>

export const OrderIndexSchema = Schema.Struct({
  links: OrderIndexLinksSchema,
  lovLinks: OrderIndexLovLinksSchema,
})

export type OrderIndex = Schema.Schema.Type<typeof OrderIndexSchema>

export const OrderInvoiceDesignSettingsSchema = Schema.Struct({
  footerContentHtml: Schema.optionalKey(FooterContentHtmlSchema),
  headerContentHtml: Schema.optionalKey(HeaderContentHtmlSchema),
})

export type OrderInvoiceDesignSettings = Schema.Schema.Type<typeof OrderInvoiceDesignSettingsSchema>

export const OrderListDateSearchTypeSchema = Schema.Literals([
  'Modification',
  'Purchase',
  'MarketPlaceModification',
])
  .pipe(Schema.withDecodingDefault(Effect.succeed('Modification')))
  .annotate({ description: 'Indicates on which date you want to make the filter' })

export type OrderListDateSearchType = Schema.Schema.Type<typeof OrderListDateSearchTypeSchema>

export const OrderListLinksSchema = Schema.Struct({
  clearMerchantInfos: LinksClearMerchantOrderInfoListLinkSchema,
  export: LinksExportOrdersLinkSchema,
  harvest: LinksHarvestAllLinkSchema,
  setMerchantInfos: LinksSetMerchantOrderInfoListLinkSchema,
  status: LinksGetMarketplaceAccountsSynchronizationLinkSchema,
}).annotate({ description: 'The list of actions you can do from the order list response' })

export type OrderListLinks = Schema.Schema.Type<typeof OrderListLinksSchema>

export const OrderListFullLinksSchema = (() => {
  const M0 = OrderListLinksSchema
  const M1 = Schema.StructWithRest(Schema.Struct({ self: LinksGetOrderListFullLinkSchema }), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      ['harvest', 'setMerchantInfos', 'clearMerchantInfos', 'export', 'status'].every(
        (key) => key in input,
      ),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type OrderListFullLinks = Schema.Schema.Type<typeof OrderListFullLinksSchema>

export const OrderListFullSchema = Schema.Struct({
  links: OrderListFullLinksSchema,
  orders: Schema.Array(OrderSchema),
  paginationResult: Schema.optionalKey(BeezUPCommonPaginationResultSchema),
}).annotate({
  description:
    'The order list with all information we have from the orders and its items.\\\nThe paginationResult properties can be null if the list is empty.\n',
})

export type OrderListFull = Schema.Schema.Type<typeof OrderListFullSchema>

export const OrderWithLinksSchema = (() => {
  const M0 = OrderSchema
  const M1 = Schema.Struct({ links: OrderLinksSchema, transitionLinks: OrderTransitionLinksSchema })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type OrderWithLinks = Schema.Schema.Type<typeof OrderWithLinksSchema>

export const PaginationResultLinksSchema = Schema.Struct({
  first: Link3Schema,
  last: Link3Schema,
  next: Schema.optionalKey(Link3Schema),
  previous: Schema.optionalKey(Link3Schema),
}).annotate({ description: "The navigation links 'first', 'last', 'next', 'previous'" })

export type PaginationResultLinks = Schema.Schema.Type<typeof PaginationResultLinksSchema>

export const PaginationResultSchema = Schema.Struct({
  entryCount: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'The entry count currently returned',
    jsonSchemaExamples: ['25'],
  }),
  links: PaginationResultLinksSchema,
  pageCount: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'The page count',
    jsonSchemaExamples: ['38'],
  }),
  totalEntryCount: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'The total entry count',
    jsonSchemaExamples: ['943'],
  }),
}).annotate({
  jsonSchemaExamples: [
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
})

export type PaginationResult = Schema.Schema.Type<typeof PaginationResultSchema>

export const OrderListFullWithLinksSchema = Schema.Struct({
  links: OrderListFullLinksSchema,
  orders: Schema.Array(OrderWithLinksSchema),
  paginationResult: PaginationResultSchema,
})

export type OrderListFullWithLinks = Schema.Schema.Type<typeof OrderListFullWithLinksSchema>

export const OrderListLightLinksSchema = (() => {
  const M0 = OrderListLinksSchema
  const M1 = Schema.StructWithRest(Schema.Struct({ self: LinksGetOrderListLightLinkSchema }), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      ['harvest', 'setMerchantInfos', 'clearMerchantInfos', 'export', 'status'].every(
        (key) => key in input,
      ),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type OrderListLightLinks = Schema.Schema.Type<typeof OrderListLightLinksSchema>

export const OrderListLightSchema = Schema.Struct({
  links: OrderListLightLinksSchema,
  orders: Schema.Array(OrderHeaderSchema),
  paginationResult: Schema.optionalKey(BeezUPCommonPaginationResultSchema),
}).annotate({
  description:
    'The order list with minimum information we have from the orders.\\\nThe paginationResult properties can be null if the list is empty.\n',
})

export type OrderListLight = Schema.Schema.Type<typeof OrderListLightSchema>

export const OrderListLightWithLinksSchema = Schema.Struct({
  links: OrderListLightLinksSchema,
  orders: Schema.Array(OrderHeaderWithLinksSchema),
  paginationResult: PaginationResultSchema,
})

export type OrderListLightWithLinks = Schema.Schema.Type<typeof OrderListLightWithLinksSchema>

export const PageNumberSchema = Schema.Number.check(
  Schema.isInt32(),
  Schema.isGreaterThanOrEqualTo(1),
)
  .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
  .annotate({ description: 'Indicates the page number', jsonSchemaExamples: ['1'] })

export type PageNumber = Schema.Schema.Type<typeof PageNumberSchema>

export const PageSizeSchema = Schema.Number.check(
  Schema.isInt32(),
  Schema.isGreaterThanOrEqualTo(25),
  Schema.isLessThanOrEqualTo(100),
)
  .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
  .annotate({ description: 'Indicate the order count per page', jsonSchemaExamples: ['100'] })

export type PageSize = Schema.Schema.Type<typeof PageSizeSchema>

export const OrderListRequestSchema = (() => {
  const M0 = OrderListRequestWithoutPaginationSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({ pageNumber: PageNumberSchema, pageSize: PageSizeSchema }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      ['beginPeriodUtcDate', 'endPeriodUtcDate'].every((key) => key in input),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type OrderListRequest = Schema.Schema.Type<typeof OrderListRequestSchema>

export const PreviewOrderInvoiceRequestSchema = Schema.Struct({
  invoiceSequenceNumber: Schema.optionalKey(InvoiceSequenceNumberSchema),
})

export type PreviewOrderInvoiceRequest = Schema.Schema.Type<typeof PreviewOrderInvoiceRequestSchema>

export const PreviewOrderInvoiceResponseSchema = Schema.Struct({
  invoiceHtmlContent: InvoiceContentHtmlSchema,
})

export type PreviewOrderInvoiceResponse = Schema.Schema.Type<
  typeof PreviewOrderInvoiceResponseSchema
>

export const ProductSchema = Schema.Struct({
  categoryId: BeezUPCommonCatalogCategoryIdSchema,
  exists: Schema.Boolean.annotate({
    description: 'Indicates if the product exists in the current catalog',
    jsonSchemaExamples: ['true'],
  }),
  productId: BeezUPCommonProductIdSchema,
  values: ProductValuesSchema,
}).annotate({ description: 'Represent a catalog product' })

export type Product = Schema.Schema.Type<typeof ProductSchema>

export const ProductListSchema = Schema.Struct({
  paginationResult: BeezUPCommonPaginationResultSchema,
  products: Schema.Array(ProductSchema),
})

export type ProductList = Schema.Schema.Type<typeof ProductListSchema>

export const ProductOverridesSchema = Schema.Record(Schema.String, Schema.String).annotate({
  description: 'The key is the channel column identifier',
  jsonSchemaExamples: [
    {
      '0EA21509-1141-57BD-B679-371BC98B2ADA': 'http://www.blalbla.nl/images/cache/ldldld.jpg',
      '2A77749D-0AAB-5245-89B5-6A1A4E06DACA': 'http://www.blalbla.nl/images/cache/dldldl.jpg',
      '54B3B3CB-5CA5-5471-9DAE-5310C032059A': 'http://www.blalbla.nl/images/cache/dlmdl.jpg',
      '57F70E81-E4F2-5034-BC65-E1D5C48EBEDA': 'Sony bravia',
      '8a76f06a-fefc-4c0d-bcfe-b210f1482977': '3563',
      'B7B79A0B-A8DE-54DA-964C-E2704DF3738A': 'SHBELNL56',
    },
  ],
})

export type ProductOverrides = Schema.Schema.Type<typeof ProductOverridesSchema>

export const ProductOverridesCopyResponseSchema = Schema.Record(
  Schema.String,
  Schema.String,
).annotate({
  description: 'Product overrides compatibilites list',
  jsonSchemaExamples: [
    {
      '0EA21509-1141-57BD-B679-371BC98B2ADA': 'http://www.blalbla.nl/images/cache/ldldld.jpg',
      '2A77749D-0AAB-5245-89B5-6A1A4E06DACA': 'http://www.blalbla.nl/images/cache/dldldl.jpg',
      '54B3B3CB-5CA5-5471-9DAE-5310C032059A': 'http://www.blalbla.nl/images/cache/dlmdl.jpg',
      '57F70E81-E4F2-5034-BC65-E1D5C48EBEDA': 'Sony bravia',
      '8a76f06a-fefc-4c0d-bcfe-b210f1482977': '3563',
      'B7B79A0B-A8DE-54DA-964C-E2704DF3738A': 'SHBELNL56',
    },
  ],
})

export type ProductOverridesCopyResponse = Schema.Schema.Type<
  typeof ProductOverridesCopyResponseSchema
>

export const ProductSampleSchema = Schema.Struct({
  productValues: Schema.optionalKey(ProductValuesSchema),
}).annotate({ description: 'Describe a product sample' })

export type ProductSample = Schema.Schema.Type<typeof ProductSampleSchema>

export const ProfilePictureSelectedSchema = Schema.Literals([
  'gravatar',
  'initials',
  'uploaded',
]).annotate({
  description:
    'Your profile picture choice about usage of gravatar picture, initials picture or uploaded picture.',
  jsonSchemaExamples: ['initials'],
})

export type ProfilePictureSelected = Schema.Schema.Type<typeof ProfilePictureSelectedSchema>

export const ProfilePictureInfoSchema = Schema.Struct({
  profilePictureSelected: ProfilePictureSelectedSchema,
  profilePictureUrl: Schema.optionalKey(ProfilePictureUrlSchema),
})

export type ProfilePictureInfo = Schema.Schema.Type<typeof ProfilePictureInfoSchema>

export const ProfilePictureInfoResponseLinksSchema = Schema.Struct({
  save: LinksSaveProfilePictureInfoLinkSchema,
  self: LinksGetProfilePictureInfoLinkSchema,
})

export type ProfilePictureInfoResponseLinks = Schema.Schema.Type<
  typeof ProfilePictureInfoResponseLinksSchema
>

export const ProfilePictureInfoWithDefaultSchema = (() => {
  const M0 = ProfilePictureInfoSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      gravatarProfilePictureUrl: GravatarProfilePictureUrlSchema,
      initialsProfilePictureUrl: InitialsProfilePictureUrlSchema,
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => ['profilePictureSelected'].every((key) => key in input)))
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ProfilePictureInfoWithDefault = Schema.Schema.Type<
  typeof ProfilePictureInfoWithDefaultSchema
>

export const ProfilePictureInfoResponseSchema = Schema.Struct({
  links: ProfilePictureInfoResponseLinksSchema,
  profilePictureInfo: ProfilePictureInfoWithDefaultSchema,
})

export type ProfilePictureInfoResponse = Schema.Schema.Type<typeof ProfilePictureInfoResponseSchema>

export const PublicChannelIndexSchema = Schema.Struct({
  channels: Schema.optionalKey(
    Schema.Record(Schema.String, LinksGetChannelsLinkSchema).annotate({
      description: 'The key is the country iso code',
      jsonSchemaExamples: [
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
  links: Schema.optionalKey(
    Schema.Struct({
      channelCountryLov: Schema.optionalKey(LinksGetPublicListOfValuesLinkSchema),
      channelTypeLov: Schema.optionalKey(LinksGetPublicListOfValuesLinkSchema),
      sectorLov: Schema.optionalKey(LinksGetPublicListOfValuesLinkSchema),
      self: Schema.optionalKey(LinksGetChannelsIndexLinkSchema),
    }).annotate({
      jsonSchemaExamples: [
        {
          channelCountryLov: { href: '/v2/public/lov/www_ChannelCountry', method: 'GET' },
          channelTypeLov: { href: '/v2/public/lov/ChannelType', method: 'GET' },
          sectorLov: { href: '/v2/public/lov/ParamSector', method: 'GET' },
          self: { href: '/v2/public/channels', method: 'GET' },
        },
      ],
    }),
  ),
})

export type PublicChannelIndex = Schema.Schema.Type<typeof PublicChannelIndexSchema>

export const PublicChannelInfoSchema = Schema.Struct({
  homeUrl: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The channel home url',
    jsonSchemaExamples: ['http://www.amazon.fr'],
  }),
  logoUrl: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The channel logo url',
    jsonSchemaExamples: [
      'http://beezupcdn.blob.core.windows.net/comparators/Amazon%2520Direct%2520FRA.png',
    ],
  }),
  name: Schema.String.annotate({
    description: 'The channel name',
    jsonSchemaExamples: ['Amazon Direct FRA'],
  }),
  sectors: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The sector list related to a channel',
      jsonSchemaExamples: [['BRICOLAGE', 'INFO', 'GENERALIST']],
    }),
  ),
  types: Schema.Array(Schema.String).annotate({
    description: 'The type list related to a channel',
    jsonSchemaExamples: [['Marketplace']],
  }),
})

export type PublicChannelInfo = Schema.Schema.Type<typeof PublicChannelInfoSchema>

export const PublicChannelInfoListSchema = Schema.Struct({
  channels: Schema.optionalKey(Schema.Array(PublicChannelInfoSchema)),
  links: Schema.optionalKey(
    Schema.Struct({ self: Schema.optionalKey(LinksGetChannelsLinkSchema) }),
  ),
})

export type PublicChannelInfoList = Schema.Schema.Type<typeof PublicChannelInfoListSchema>

export const PublicListOfValuesResponseLinksSchema = Schema.Struct({
  self: Schema.optionalKey(LinksGetPublicListOfValuesLinkSchema),
})

export type PublicListOfValuesResponseLinks = Schema.Schema.Type<
  typeof PublicListOfValuesResponseLinksSchema
>

export const PublicListOfValuesResponseSchema = Schema.Struct({
  items: Schema.optionalKey(Schema.Array(BeezUPCommonListOfValueItemSchema)),
  links: Schema.optionalKey(PublicListOfValuesResponseLinksSchema),
})

export type PublicListOfValuesResponse = Schema.Schema.Type<typeof PublicListOfValuesResponseSchema>

export const PublicLovLinksSchema = Schema.Record(
  Schema.String,
  LinksGetPublicListOfValuesLinkSchema,
).annotate({ description: 'List of lov link. The key is the list name.' })

export type PublicLovLinks = Schema.Schema.Type<typeof PublicLovLinksSchema>

export const PublicLovIndexLinksSchema = Schema.Struct({
  lists: Schema.optionalKey(PublicLovLinksSchema),
  self: Schema.optionalKey(LinksGetPublicLovIndexLinkSchema),
})

export type PublicLovIndexLinks = Schema.Schema.Type<typeof PublicLovIndexLinksSchema>

export const PublicLovIndexSchema = Schema.Struct({
  links: Schema.optionalKey(PublicLovIndexLinksSchema),
})

export type PublicLovIndex = Schema.Schema.Type<typeof PublicLovIndexSchema>

export const PublishCatalogToMarketplaceRequestSchema = Schema.Struct({
  feedType: FeedTypeSchema,
  publicationStrategyKind: PublicationStrategyKindSchema,
  withUnpublish: Schema.Boolean.annotate({
    description:
      'In full publication strategy kind, for some marktetplace, you can ask to unpublish or not your existing feeds on the markeptlace absent from your exported catalog.',
  }),
}).annotate({ description: 'Publish the catalog to the marketplace' })

export type PublishCatalogToMarketplaceRequest = Schema.Schema.Type<
  typeof PublishCatalogToMarketplaceRequestSchema
>

export const RandomProductListSchema = Schema.Struct({ products: Schema.Array(ProductSchema) })

export type RandomProductList = Schema.Schema.Type<typeof RandomProductListSchema>

export const RegisterRequestSchema = Schema.Struct({
  commercialOwnerUserId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The user id of your commercial in BeezUP.',
      jsonSchemaExamples: ['47ea14ab-195d-4f9a-a24e-32c329ee40f6'],
    }),
  ),
  cultureName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Can be null. Default: en-GB. The culture name you want to use. FYI. \\\nThe email activation will use this culture.\n',
      jsonSchemaExamples: ['en-GB'],
    }),
  ),
  email: Schema.String.annotate({
    description: 'Your email. We refuse disposable email.',
    jsonSchemaExamples: ['myemail@mycompany.com'],
  }),
  password: Schema.String.annotate({
    description:
      'The password you want to use for your new account. \\\nThe password length must be greater or equals to 6 and lower or equals to 128. \\\nThe password must contains at least one number and one special character\n',
    jsonSchemaExamples: ['I@mW0nder$Full'],
  }),
})

export type RegisterRequest = Schema.Schema.Type<typeof RegisterRequestSchema>

export const ReportByCategoryLinksSchema = Schema.Struct({
  disableProducts: Schema.optionalKey(LinksOptimiseByCategoryLinkSchema),
  enableProducts: Schema.optionalKey(LinksOptimiseByCategoryLinkSchema),
})

export type ReportByCategoryLinks = Schema.Schema.Type<typeof ReportByCategoryLinksSchema>

export const ReportByCategorySchema = Schema.Struct({
  allProductCount: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The product count for this category. This includes all the products that have been imported and can still have associated clicks and orders.',
    jsonSchemaExamples: ['101'],
  }),
  catalogCategoryId: BeezUPCommonCatalogCategoryIdSchema,
  catalogCategoryPath: Schema.optionalKey(BeezUPCommonCatalogCategoryPathSchema),
  catalogProductCount: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The catalog product count for this category. This includes all products that are still present in your imported catalog.',
    jsonSchemaExamples: ['101'],
  }),
  clickCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The click count for this category',
    jsonSchemaExamples: ['1001'],
  }),
  cost: Schema.Number.annotate({
    description: 'The cost for this category',
    jsonSchemaExamples: ['12.42'],
  }),
  enabledProductCount: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The enabled product count for this category. This includes all products that are still present in your imported catalog and have not been disabled via the optimisation feature.',
    jsonSchemaExamples: ['101'],
  }),
  links: ReportByCategoryLinksSchema,
  margin: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The margin for this category',
      jsonSchemaExamples: ['3.33'],
    }),
  ),
  orderCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The order count for this category',
    jsonSchemaExamples: ['25'],
  }),
  performanceIndicator: Schema.Number.annotate({
    description:
      'The performance indicator based on the performance indicator formula indicated in the request for this category',
    jsonSchemaExamples: ['25.33'],
  }),
  roi: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The Return On Investment for this category',
      jsonSchemaExamples: ['25.33'],
    }),
  ),
  soldProductCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The product sold count count for this category',
    jsonSchemaExamples: ['2'],
  }),
  totalSales: Schema.Number.annotate({
    description: 'The total sales for this category',
    jsonSchemaExamples: ['234.42'],
  }),
})

export type ReportByCategory = Schema.Schema.Type<typeof ReportByCategorySchema>

export const ReportByCategoryRequestSchema = (() => {
  const M0 = OrderedReportFilterCommonParametersSchema
  const M1 = PaginationRequestParametersSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ReportByCategoryRequest = Schema.Schema.Type<typeof ReportByCategoryRequestSchema>

export const ReportByCommonResponseLinksSchema = Schema.Struct({
  disableAllProducts: Schema.optionalKey(LinksOptimiseAllLinkSchema),
  disableProducts: Schema.optionalKey(LinksOptimiseLinkSchema),
  enableAllProducts: Schema.optionalKey(LinksOptimiseAllLinkSchema),
  enableProducts: Schema.optionalKey(LinksOptimiseLinkSchema),
})

export type ReportByCommonResponseLinks = Schema.Schema.Type<
  typeof ReportByCommonResponseLinksSchema
>

export const ReportByCategoryResponseLinksSchema = ReportByCommonResponseLinksSchema

export type ReportByCategoryResponseLinks = Schema.Schema.Type<
  typeof ReportByCategoryResponseLinksSchema
>

export const ReportByCategoryResponseSchema = Schema.Struct({
  categories: Schema.optionalKey(Schema.Array(ReportByCategorySchema)),
  currencyCode: Schema.optionalKey(BeezUPCommonCurrencyCodeSchema),
  links: Schema.optionalKey(ReportByCategoryResponseLinksSchema),
  paginationResult: Schema.optionalKey(BeezUPCommonPaginationResultSchema),
})

export type ReportByCategoryResponse = Schema.Schema.Type<typeof ReportByCategoryResponseSchema>

export const ReportByChannelLinksSchema = Schema.Struct({
  disableProducts: Schema.optionalKey(LinksOptimiseByChannelLinkSchema),
  enableProducts: Schema.optionalKey(LinksOptimiseByChannelLinkSchema),
})

export type ReportByChannelLinks = Schema.Schema.Type<typeof ReportByChannelLinksSchema>

export const ReportByChannelSchema = Schema.Struct({
  catalogProductCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The catalog product count',
    jsonSchemaExamples: ['101'],
  }),
  channel: BeezUPCommonChannelBasicInfoSchema,
  clickCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The click count',
    jsonSchemaExamples: ['1024'],
  }),
  cost: Schema.Number.annotate({ description: 'The cost for', jsonSchemaExamples: ['1234.12'] }),
  enabledProductCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The enabled product count',
    jsonSchemaExamples: ['101'],
  }),
  links: ReportByChannelLinksSchema,
  margin: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The margin', jsonSchemaExamples: ['23.1'] }),
  ),
  orderCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The order count',
    jsonSchemaExamples: ['42'],
  }),
  performanceIndicator: Schema.Number.annotate({
    description:
      'The performance indicator based on the performance indicator formula indicated in the request',
    jsonSchemaExamples: ['12.21'],
  }),
  roi: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The Return On Investment',
      jsonSchemaExamples: ['42.42'],
    }),
  ),
  soldProductCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The product sold count count',
    jsonSchemaExamples: ['2'],
  }),
  totalSales: Schema.Number.annotate({
    description: 'The total sales',
    jsonSchemaExamples: ['234.42'],
  }),
})

export type ReportByChannel = Schema.Schema.Type<typeof ReportByChannelSchema>

export const ReportByChannelRequestSchema = (() => {
  const M0 = OrderedReportFilterCommonParametersSchema
  const M1 = PaginationRequestParametersSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ReportByChannelRequest = Schema.Schema.Type<typeof ReportByChannelRequestSchema>

export const ReportByChannelResponseLinksSchema = ReportByCommonResponseLinksSchema

export type ReportByChannelResponseLinks = Schema.Schema.Type<
  typeof ReportByChannelResponseLinksSchema
>

export const ReportByChannelResponseSchema = Schema.Struct({
  channels: Schema.Array(ReportByChannelSchema),
  currencyCode: BeezUPCommonCurrencyCodeSchema,
  links: ReportByChannelResponseLinksSchema,
  paginationResult: BeezUPCommonPaginationResultSchema,
})

export type ReportByChannelResponse = Schema.Schema.Type<typeof ReportByChannelResponseSchema>

export const ReportByDayAllChannelsSchema = Schema.Struct({
  clickCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The click count',
    jsonSchemaExamples: ['101'],
  }),
  cost: Schema.Number.annotate({ description: 'The cost', jsonSchemaExamples: ['10.42'] }),
  margin: Schema.Number.annotate({ description: 'The margin', jsonSchemaExamples: ['42.42'] }),
  orderCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The order count',
    jsonSchemaExamples: ['42'],
  }),
  performanceIndicator: Schema.Number.annotate({
    description:
      'The performance indicator based on the performance indicator formula indicated in the request',
    jsonSchemaExamples: ['23.09'],
  }),
  roi: Schema.Number.annotate({
    description: 'The Return On Investment',
    jsonSchemaExamples: ['23.11'],
  }),
  soldProductCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The product sold count count',
    jsonSchemaExamples: ['2'],
  }),
  totalSales: Schema.Number.annotate({
    description: 'The total sales',
    jsonSchemaExamples: ['234.42'],
  }),
})

export type ReportByDayAllChannels = Schema.Schema.Type<typeof ReportByDayAllChannelsSchema>

export const ReportByDayByChannelSchema = (() => {
  const M0 = ReportByDayAllChannelsSchema
  const M1 = Schema.Struct({ channel: BeezUPCommonChannelBasicInfoSchema })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ReportByDayByChannel = Schema.Schema.Type<typeof ReportByDayByChannelSchema>

export const ReportByDaySchema = Schema.Struct({
  allChannels: ReportByDayAllChannelsSchema,
  byChannels: Schema.Array(ReportByDayByChannelSchema),
  day: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ jsonSchemaExamples: ['2017-04-23T00:00:00Z'] }),
})

export type ReportByDay = Schema.Schema.Type<typeof ReportByDaySchema>

export const ReportByDayGlobalAllChannelsSchema = Schema.Struct({
  performanceIndicator: Schema.Number.annotate({
    description: 'Indicates the global performance indicator',
    jsonSchemaExamples: ['10.42'],
  }),
})

export type ReportByDayGlobalAllChannels = Schema.Schema.Type<
  typeof ReportByDayGlobalAllChannelsSchema
>

export const ReportByDayGlobalByChannelSchema = (() => {
  const M0 = ReportByDayGlobalAllChannelsSchema
  const M1 = Schema.Struct({ channel: BeezUPCommonChannelBasicInfoSchema })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ReportByDayGlobalByChannel = Schema.Schema.Type<typeof ReportByDayGlobalByChannelSchema>

export const ReportByDayGlobalSchema = Schema.Struct({
  allChannels: ReportByDayGlobalAllChannelsSchema,
  byChannels: Schema.Array(ReportByDayGlobalByChannelSchema),
})

export type ReportByDayGlobal = Schema.Schema.Type<typeof ReportByDayGlobalSchema>

export const ReportByDayResponseSchema = Schema.Struct({
  currencyCode: BeezUPCommonCurrencyCodeSchema,
  days: Schema.Array(ReportByDaySchema),
  globalPerformanceIndicators: ReportByDayGlobalSchema,
})

export type ReportByDayResponse = Schema.Schema.Type<typeof ReportByDayResponseSchema>

export const ReportByDayPerStoreResponseSchema = Schema.Record(
  Schema.String,
  ReportByDayResponseSchema,
).annotate({ description: 'The key is the StoreId.' })

export type ReportByDayPerStoreResponse = Schema.Schema.Type<
  typeof ReportByDayPerStoreResponseSchema
>

export const ReportByDayRequestSchema = Schema.Struct({
  advancedFilters: Schema.optionalKey(ReportAdvancedFiltersSchema),
  beginPeriodUtcDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({
    description: 'The begin date of the period for the report',
    jsonSchemaExamples: ['2006-11-20T00:00:00Z'],
  }),
  catalogCategoryId: Schema.optionalKey(BeezUPCommonCatalogCategoryIdSchema),
  channelIds: Schema.optionalKey(
    Schema.Array(BeezUPCommonChannelIdSchema).annotate({
      description: 'Indicate the channel identifier list',
      jsonSchemaExamples: [['2dc136a7-0d3d-4cc9-a825-a28a42c53e28']],
    }),
  ),
  endPeriodUtcDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({
    description: 'The end date of the period for the report',
    jsonSchemaExamples: ['2006-12-20T00:00:00Z'],
  }),
  productId: Schema.optionalKey(BeezUPCommonProductIdSchema),
})

export type ReportByDayRequest = Schema.Schema.Type<typeof ReportByDayRequestSchema>

export const ReportByProductAllChannelsLinksSchema = Schema.Struct({
  disableProductForAllChannels: LinksOptimiseByProductLinkSchema,
  enableProductForAllChannels: LinksOptimiseByProductLinkSchema,
})

export type ReportByProductAllChannelsLinks = Schema.Schema.Type<
  typeof ReportByProductAllChannelsLinksSchema
>

export const ReportByProductOneChannelLinksSchema = Schema.Struct({
  disableProductForOneChannel: LinksOptimiseByProductLinkSchema,
  enableProductForOneChannel: LinksOptimiseByProductLinkSchema,
  productInfo: LinksGetChannelCatalogProductInfoLinkSchema,
}).annotate({
  description:
    'If the report concerned one product for one channel the channel catalog product info will give you all you need to enable or disable the product.',
})

export type ReportByProductOneChannelLinks = Schema.Schema.Type<
  typeof ReportByProductOneChannelLinksSchema
>

export const ReportByProductLinksSchema = Schema.Struct({
  allChannelsLinks: Schema.optionalKey(ReportByProductAllChannelsLinksSchema),
  oneChannelLinks: Schema.optionalKey(ReportByProductOneChannelLinksSchema),
}).annotate({ description: 'Depending if the report concerned multiple channels or one channel.' })

export type ReportByProductLinks = Schema.Schema.Type<typeof ReportByProductLinksSchema>

export const ReportByProductSchema = Schema.Struct({
  channelCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The channel count where this product can be enabled',
    jsonSchemaExamples: ['2'],
  }),
  clickCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The click count for this product',
    jsonSchemaExamples: ['1234'],
  }),
  cost: Schema.Number.annotate({
    description: 'The cost for this product',
    jsonSchemaExamples: ['101.42'],
  }),
  enabledOnChannelCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The count of channel where this product is enabled',
    jsonSchemaExamples: ['1'],
  }),
  links: ReportByProductLinksSchema,
  margin: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The margin for this product',
      jsonSchemaExamples: ['50.0'],
    }),
  ),
  orderCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The order count for this product',
    jsonSchemaExamples: ['234'],
  }),
  performanceIndicator: Schema.Number.annotate({
    description:
      'The performance indicator based on the performance indicator formula indicated in the request for this product',
    jsonSchemaExamples: ['10.12'],
  }),
  product: BeezUPCommonProductBasicInfoSchema,
  roi: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The Return On Investment for this product',
      jsonSchemaExamples: ['42.01'],
    }),
  ),
  soldProductCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The product sold count count for this product',
    jsonSchemaExamples: ['2'],
  }),
  totalSales: Schema.Number.annotate({
    description: 'The total sales for this product',
    jsonSchemaExamples: ['234.42'],
  }),
})

export type ReportByProduct = Schema.Schema.Type<typeof ReportByProductSchema>

export const ReportByProductRequestSchema = (() => {
  const M0 = OrderedReportFilterCommonParametersSchema
  const M1 = PaginationRequestParametersSchema
  const M2 = Schema.StructWithRest(
    Schema.Struct({
      analyticsProductColumnFilters: Schema.optionalKey(AnalyticsProductColumnFiltersSchema),
      productColumnsToDisplay: Schema.optionalKey(ProductColumnsToDisplaySchema),
      productState: ProductStateFilterSchema,
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      ['beginPeriodUtcDate', 'endPeriodUtcDate', 'advancedFilters'].every((key) => key in input),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ReportByProductRequest = Schema.Schema.Type<typeof ReportByProductRequestSchema>

export const ReportByProductResponseLinksSchema = ReportByCommonResponseLinksSchema

export type ReportByProductResponseLinks = Schema.Schema.Type<
  typeof ReportByProductResponseLinksSchema
>

export const ReportByProductResponseSchema = Schema.Struct({
  currencyCode: BeezUPCommonCurrencyCodeSchema,
  links: ReportByProductResponseLinksSchema,
  paginationResult: BeezUPCommonPaginationResultSchema,
  products: Schema.Array(ReportByProductSchema),
})

export type ReportByProductResponse = Schema.Schema.Type<typeof ReportByProductResponseSchema>

export const ReportFilterLinksSchema = Schema.Struct({
  delete: Schema.optionalKey(LinksDeleteReportFilterLinkSchema),
  save: Schema.optionalKey(LinksSaveReportFilterLinkSchema),
  self: Schema.optionalKey(LinksGetReportFilterLinkSchema),
}).annotate({ description: 'Indicates the actions you can do on this report filter' })

export type ReportFilterLinks = Schema.Schema.Type<typeof ReportFilterLinksSchema>

export const ReportFilterParametersSchema = (() => {
  const M0 = ReportFilterCommonParametersSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      analyticsProductColumnFilters: Schema.optionalKey(AnalyticsProductColumnFiltersSchema),
      productColumnsToDisplay: Schema.optionalKey(ProductColumnsToDisplaySchema),
      productState: Schema.optionalKey(ProductStateFilterSchema),
      reportType: ReportTypeSchema,
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      ['beginPeriodUtcDate', 'endPeriodUtcDate', 'advancedFilters'].every((key) => key in input),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ReportFilterParameters = Schema.Schema.Type<typeof ReportFilterParametersSchema>

export const ReportFilterSchema = Schema.Struct({
  links: Schema.optionalKey(ReportFilterLinksSchema),
  parameters: ReportFilterParametersSchema,
  reportFilterId: Schema.String.check(
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({
    description: 'Report filter identifier',
    jsonSchemaExamples: ['fb19c53c-2f63-4262-9d94-2d7faa500acd'],
  }),
  reportFilterName: Schema.String.annotate({
    description: 'Report filter name',
    jsonSchemaExamples: ['My report filter'],
  }),
})

export type ReportFilter = Schema.Schema.Type<typeof ReportFilterSchema>

export const ReportFilterHeaderLinksSchema = Schema.Struct({ self: LinksGetReportFilterLinkSchema })

export type ReportFilterHeaderLinks = Schema.Schema.Type<typeof ReportFilterHeaderLinksSchema>

export const ReportFilterHeaderSchema = Schema.Struct({
  links: ReportFilterHeaderLinksSchema,
  reportFilterId: Schema.String.check(
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({
    description: 'Report filter identifier',
    jsonSchemaExamples: ['fb19c53c-2f63-4262-9d94-2d7faa500acd'],
  }),
  reportFilterName: Schema.String.annotate({
    description: 'Report filter name',
    jsonSchemaExamples: ['My report filter'],
  }),
  reportType: ReportTypeSchema,
})

export type ReportFilterHeader = Schema.Schema.Type<typeof ReportFilterHeaderSchema>

export const ReportFiltersLinksSchema = Schema.Struct({
  save: LinksSaveReportFilterLinkSchema,
  self: LinksGetReportFiltersLinkSchema,
})

export type ReportFiltersLinks = Schema.Schema.Type<typeof ReportFiltersLinksSchema>

export const ReportFilterListSchema = Schema.Struct({
  links: ReportFiltersLinksSchema,
  reportFilters: Schema.Array(ReportFilterHeaderSchema),
})

export type ReportFilterList = Schema.Schema.Type<typeof ReportFilterListSchema>

export const RuleLastExecutionStatusSchema = Schema.Literals([
  'InProgress',
  'Succeeded',
  'Failed',
  'Unknown',
]).annotate({ description: 'The status of the last execution', jsonSchemaExamples: ['Succeeded'] })

export type RuleLastExecutionStatus = Schema.Schema.Type<typeof RuleLastExecutionStatusSchema>

export const RuleLinksSchema = Schema.Struct({
  delete: Schema.optionalKey(LinksDeleteRuleLinkSchema),
  disable: Schema.optionalKey(LinksDisableRuleLinkSchema),
  enable: Schema.optionalKey(LinksEnableRuleLinkSchema),
  movedown: Schema.optionalKey(LinksMoveDownRuleLinkSchema),
  moveup: Schema.optionalKey(LinksMoveUpRuleLinkSchema),
  reportFilter: Schema.optionalKey(LinksGetReportFilterLinkSchema),
  run: Schema.optionalKey(LinksRunRuleLinkSchema),
  self: LinksGetRuleLinkSchema,
  update: Schema.optionalKey(LinksUpdateRuleLinkSchema),
}).annotate({ description: 'Links to retrieve/action on other entities' })

export type RuleLinks = Schema.Schema.Type<typeof RuleLinksSchema>

export const RuleSchema = Schema.Struct({
  actionName: OptimisationActionNameSchema,
  enabled: Schema.Boolean.annotate({
    description: 'Is the rule enabled',
    jsonSchemaExamples: ['true'],
  }),
  lastExecutionStatus: Schema.optionalKey(RuleLastExecutionStatusSchema),
  lastExecutionUtcDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The utc date of the last execution',
      jsonSchemaExamples: ['2016-08-29T09:12:33.001Z'],
    }),
  ),
  links: RuleLinksSchema,
  position: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Rule execution position',
    jsonSchemaExamples: ['1'],
  }),
  reportFilterId: Schema.String.check(
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({
    description: 'Report filter identifier linked to the rule',
    jsonSchemaExamples: ['fb19c53c-2f63-4262-9d94-2d7faa500acd'],
  }),
  ruleId: Schema.String.check(
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({
    description: 'The identifier of the rule',
    jsonSchemaExamples: ['c38006b4-29d0-4b8a-978b-701a0b12d5a8'],
  }),
  ruleName: Schema.String.annotate({
    description: 'The name of the rule',
    jsonSchemaExamples: ['My Rule'],
  }),
  validityEndUtcDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Rule validity end utc date',
      jsonSchemaExamples: ['3016-08-29T09:12:33.001Z'],
    }),
  ),
  validityStartUtcDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Rule validity start utc date',
      jsonSchemaExamples: ['2016-08-29T09:12:33.001Z'],
    }),
  ),
})

export type Rule = Schema.Schema.Type<typeof RuleSchema>

export const RuleExecutionReportingErrorTypeSchema = Schema.Literals([
  'ChannelNotPresent',
  'StoreIsInSystemBlockState',
]).annotate({
  description: 'The error type for this execution if any',
  jsonSchemaExamples: ['ChannelNotPresent'],
})

export type RuleExecutionReportingErrorType = Schema.Schema.Type<
  typeof RuleExecutionReportingErrorTypeSchema
>

export const RuleExecutionReportingExecutionSourceSchema = Schema.Literals([
  'Scheduler',
  'User',
]).annotate({
  description: 'The requestor type for the execution of the rule',
  jsonSchemaExamples: ['User'],
})

export type RuleExecutionReportingExecutionSource = Schema.Schema.Type<
  typeof RuleExecutionReportingExecutionSourceSchema
>

export const RuleExecutionReportingLinksSchema = Schema.Struct({
  rule: Schema.optionalKey(LinksGetRuleLinkSchema),
}).annotate({ description: 'Links to retrieve/action on this rule execution' })

export type RuleExecutionReportingLinks = Schema.Schema.Type<
  typeof RuleExecutionReportingLinksSchema
>

export const RuleExecutionReportingStatusSchema = Schema.Literals([
  'InProgress',
  'Succeeded',
  'AlreadyInProgress',
  'Aborted',
  'Failed',
  'Unknown',
]).annotate({
  description: 'The status of the execution of the rule',
  jsonSchemaExamples: ['Succeeded'],
})

export type RuleExecutionReportingStatus = Schema.Schema.Type<
  typeof RuleExecutionReportingStatusSchema
>

export const RuleExecutionReportingSchema = Schema.Struct({
  activeAffectedProductCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The count of affected active products',
      jsonSchemaExamples: ['1'],
    }),
  ),
  affectedChannelCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The count of affected Channels across all products',
      jsonSchemaExamples: ['1'],
    }),
  ),
  affectedProductCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The count of affected products, active or not',
      jsonSchemaExamples: ['1'],
    }),
  ),
  completedUtcDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The completed utc date of the execution of the rule',
      jsonSchemaExamples: ['2016-08-29T09:12:33.001Z'],
    }),
  ),
  errorType: Schema.optionalKey(RuleExecutionReportingErrorTypeSchema),
  executionSource: RuleExecutionReportingExecutionSourceSchema,
  links: Schema.optionalKey(RuleExecutionReportingLinksSchema),
  optimisationActionName: Schema.optionalKey(OptimisationActionNameSchema),
  reportUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The url for the excel report for this execution',
      jsonSchemaExamples: ['http://www.google.com'],
    }),
  ),
  ruleId: Schema.String.check(
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({
    description: 'The rule identifier',
    jsonSchemaExamples: ['fd9a23a1-569b-40af-af91-f7275a57bf89'],
  }),
  ruleName: Schema.String.annotate({
    description: 'The name of the rule',
    jsonSchemaExamples: ['toto'],
  }),
  startedUtcDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The start utc date of the execution of the rule',
      jsonSchemaExamples: ['2016-08-29T09:12:33.001Z'],
    }),
  ),
  status: RuleExecutionReportingStatusSchema,
  userId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
      ),
    ).annotate({
      description: 'The userId that executed the rule if any',
      jsonSchemaExamples: ['e8289350-69f8-45a6-b0ca-b641c83e0422'],
    }),
  ),
})

export type RuleExecutionReporting = Schema.Schema.Type<typeof RuleExecutionReportingSchema>

export const RuleExecutionReportingsSchema = Schema.Struct({
  executions: Schema.optionalKey(
    Schema.Array(RuleExecutionReportingSchema).annotate({
      description: 'The rules executions history',
    }),
  ),
  paginationResult: Schema.optionalKey(BeezUPCommonPaginationResultSchema),
})

export type RuleExecutionReportings = Schema.Schema.Type<typeof RuleExecutionReportingsSchema>

export const RuleListLinksSchema = Schema.Struct({
  create: LinksCreateRuleLinkSchema,
  history: LinksGetRulesExecutionsLinkSchema,
  run: LinksRunRulesLinkSchema,
  self: LinksGetRulesLinkSchema,
}).annotate({ description: 'Links to know if the user can create a rule or run all rules' })

export type RuleListLinks = Schema.Schema.Type<typeof RuleListLinksSchema>

export const RuleListSchema = Schema.Struct({
  links: RuleListLinksSchema,
  rules: Schema.Array(RuleSchema).annotate({ description: 'Rule list' }),
})

export type RuleList = Schema.Schema.Type<typeof RuleListSchema>

export const SaveReportFilterRequestSchema = Schema.Struct({
  parameters: ReportFilterParametersSchema,
  reportFilterName: Schema.String.annotate({
    description: 'Report filter name',
    jsonSchemaExamples: ['My report filter'],
  }),
})

export type SaveReportFilterRequest = Schema.Schema.Type<typeof SaveReportFilterRequestSchema>

export const StoreAlertPropertySchema = Schema.Struct({
  propertyId: AlertPropertyIdSchema,
  propertyValue: AlertPropertyValueSchema,
})

export type StoreAlertProperty = Schema.Schema.Type<typeof StoreAlertPropertySchema>

export const SaveStoreAlertRequestSchema = Schema.Struct({
  enabled: AlertEnabledSchema,
  properties: Schema.optionalKey(
    Schema.Array(StoreAlertPropertySchema).annotate({
      description: 'Properties to configure the alert',
      jsonSchemaExamples: [[{ propertyId: '2', propertyValue: '3' }]],
    }),
  ),
})

export type SaveStoreAlertRequest = Schema.Schema.Type<typeof SaveStoreAlertRequestSchema>

export const SaveStoreAlertsRequestSchema = Schema.Record(
  Schema.String,
  SaveStoreAlertRequestSchema,
).annotate({ description: 'The key is the alert identifier (alertId)' })

export type SaveStoreAlertsRequest = Schema.Schema.Type<typeof SaveStoreAlertsRequestSchema>

export const ScheduleAutoImportRequestSchema = Schema.Struct({
  localTimeZoneName: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('Romance Standard Time')),
  ).annotate({
    description: 'If null the local time zone name will be "Romance Standard Time"',
    jsonSchemaExamples: ['Romance Standard Time'],
  }),
  schedules: Schema.Array(
    Schema.String.check(
      Schema.isPattern(
        /(00:1[5-9])|(00:[2-5][0-9])|(0[1-9]:[0-5][0-9])|(1[0-9]:[0-5][0-9])|(2[0-3]:[0-5][0-9])/,
      ),
    ),
  )
    .check(Schema.isMinLength(1), Schema.isUnique())
    .annotate({
      description:
        'Indicate the time span you want to import your catalog. (i.e. "21:00:00" to import your catalog at 9PM)',
      jsonSchemaExamples: [['21:00:00', '23:00:00', '08:30:00']],
    }),
}).annotate({ description: 'The message request to schedule the auto import' })

export type ScheduleAutoImportRequest = Schema.Schema.Type<typeof ScheduleAutoImportRequestSchema>

export const SetChannelCatalogMarketplaceSettingsRequestSchema = Schema.Struct({
  settings: ChannelCatalogMarketplaceSettingArraySchema,
}).annotate({ description: 'The channel catalog marketplace settings to save' })

export type SetChannelCatalogMarketplaceSettingsRequest = Schema.Schema.Type<
  typeof SetChannelCatalogMarketplaceSettingsRequestSchema
>

export const SetMerchantOrderInfoListRequestItemSchema = (() => {
  const M0 = OrderIdentifierSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({ order_MerchantOrderId: OrderMerchantOrderIdSchema }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      ['marketplaceTechnicalCode', 'accountId', 'beezUPOrderId'].every((key) => key in input),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SetMerchantOrderInfoListRequestItem = Schema.Schema.Type<
  typeof SetMerchantOrderInfoListRequestItemSchema
>

export const SetMerchantOrderInfoListRequestSchema = Schema.Struct({
  order_MerchantECommerceSoftwareName: OrderMerchantECommerceSoftwareNameSchema,
  order_MerchantECommerceSoftwareVersion: OrderMerchantECommerceSoftwareVersionSchema,
  orders: Schema.Array(SetMerchantOrderInfoListRequestItemSchema)
    .check(Schema.isMinLength(1), Schema.isMaxLength(100), Schema.isUnique())
    .annotate({
      jsonSchemaExamples: [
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
})

export type SetMerchantOrderInfoListRequest = Schema.Schema.Type<
  typeof SetMerchantOrderInfoListRequestSchema
>

export const SetMerchantOrderInfoRequestSchema = Schema.Struct({
  order_MerchantECommerceSoftwareName: OrderMerchantECommerceSoftwareNameSchema,
  order_MerchantECommerceSoftwareVersion: OrderMerchantECommerceSoftwareVersionSchema,
  order_MerchantOrderId: OrderMerchantOrderIdSchema,
})

export type SetMerchantOrderInfoRequest = Schema.Schema.Type<
  typeof SetMerchantOrderInfoRequestSchema
>

export const StandardOfferLinksSchema = Schema.Struct({
  getOffer: Schema.optionalKey(LinksGetOfferLinkSchema),
})

export type StandardOfferLinks = Schema.Schema.Type<typeof StandardOfferLinksSchema>

export const StandardOfferSchema = Schema.Struct({
  additionalClickPrice: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The additional click price',
      jsonSchemaExamples: ['0.1234'],
    }),
  ),
  currencyCode: Schema.optionalKey(BeezUPCommonCurrencyCodeSchema),
  fixedPrice: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The fixed price of the offer',
      jsonSchemaExamples: ['101.42'],
    }),
  ),
  functionalities: Schema.optionalKey(
    Schema.Array(OfferFunctionalitySchema).annotate({
      jsonSchemaExamples: [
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
  includedClick: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The included click',
      jsonSchemaExamples: ['1200'],
    }),
  ),
  isMostPopular: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'UI purpose. Is the offer is the most popular',
      jsonSchemaExamples: ['true'],
    }),
  ),
  isOldOffer: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Is an old offer', jsonSchemaExamples: ['false'] }),
  ),
  links: StandardOfferLinksSchema,
  name: Schema.String.annotate({
    description: 'The offer name',
    jsonSchemaExamples: ['Wonder offer'],
  }),
  offerId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The offer Id',
    jsonSchemaExamples: ['1234'],
  }),
  position: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'UI purpose. The position of the offer',
      jsonSchemaExamples: ['1'],
    }),
  ),
})

export type StandardOffer = Schema.Schema.Type<typeof StandardOfferSchema>

export const StandardOffersLinksSchema = Schema.Struct({ self: LinksGetStandardOffersLinkSchema })

export type StandardOffersLinks = Schema.Schema.Type<typeof StandardOffersLinksSchema>

export const StandardOffersSchema = Schema.Struct({
  functionalities: Schema.Array(FunctionalitySchema).annotate({
    description: 'All functionalities...',
    jsonSchemaExamples: [[{ code: 'MARKETMANA', order: '1' }]],
  }),
  links: StandardOffersLinksSchema,
  offers: Schema.Array(StandardOfferSchema).annotate({
    description: 'All standard offers',
    jsonSchemaExamples: [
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
})

export type StandardOffers = Schema.Schema.Type<typeof StandardOffersSchema>

export const StartManualImportRequestSchema = Schema.Struct({
  duplicateProductSkuConfiguration: Schema.optionalKey(DuplicateProductValueConfigurationSchema),
  input: InputConfigurationSchema,
}).annotate({
  description:
    'The message request start a manual importation process. Indicate the way to handle duplicate product. Can be null if you want to reuse the configuration of the previous importation succeed.',
})

export type StartManualImportRequest = Schema.Schema.Type<typeof StartManualImportRequestSchema>

export const StoreLinksSchema = Schema.Struct({
  deleteStore: Schema.optionalKey(LinksDeleteStoreLinkSchema),
  self: Schema.optionalKey(LinksGetStoreLinkSchema),
  share: Schema.optionalKey(LinksShareStoreLinkSchema),
  shares: Schema.optionalKey(LinksGetStoreSharesLinkSchema),
  updateStore: Schema.optionalKey(LinksUpdateStoreLinkSchema),
}).annotate({ description: 'The action links for this store' })

export type StoreLinks = Schema.Schema.Type<typeof StoreLinksSchema>

export const StoreStatusSchema = Schema.Literals([
  'Active',
  'SystemBlocked',
  'UserBlocked',
]).annotate({
  description:
    'The store status\n* Active:  When the store is active\n* SystemBlocked:  When the store is blocked by the system\n* UserBlocked: When the store is blocked on GO not on the system\n',
  jsonSchemaExamples: ['Active'],
})

export type StoreStatus = Schema.Schema.Type<typeof StoreStatusSchema>

export const StoreUserRoleSchema = Schema.Literals(['Owner', 'User']).annotate({
  description:
    'Indicates the role can have a user on a store.\n* Owner: Indicates that you are the owner of this store\n* User: Indicates that you are a simple user on this store\n',
  jsonSchemaExamples: ['User'],
})

export type StoreUserRole = Schema.Schema.Type<typeof StoreUserRoleSchema>

export const StoreSchema = Schema.Struct({
  countryIsoCodeAlpha3: StoreCountryIsoCodeAlpha3Schema,
  creationUtcDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The creation date of the store',
    jsonSchemaExamples: ['2017-04-01T22:30:00Z'],
  }),
  currencyCode: BeezUPCommonCurrencyCodeSchema,
  goVersion: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The version of GO to use',
    jsonSchemaExamples: ['2'],
  }),
  isTest: Schema.Boolean.annotate({ description: 'Is the store a test or a production store' }),
  links: StoreLinksSchema,
  name: StoreNameSchema,
  offerId: OfferIdSchema,
  offerName: Schema.String.annotate({
    description: 'The offer Name',
    jsonSchemaExamples: ['Premium'],
  }),
  ownerUserId: Schema.String.check(
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({
    description: 'The user id of the owner of the store',
    jsonSchemaExamples: ['00000000-0000-0000-0000-000000000000'],
  }),
  sectors: StoreSectorsSchema,
  shareCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The share count related to this store',
    jsonSchemaExamples: ['5'],
  }),
  status: StoreStatusSchema,
  storeId: BeezUPCommonStoreIdSchema,
  url: StoreUrlSchema,
  userRole: StoreUserRoleSchema,
})

export type Store = Schema.Schema.Type<typeof StoreSchema>

export const StoreAlertLinksSchema = Schema.Struct({
  save: Schema.optionalKey(LinksSaveStoreAlertsLinkSchema),
}).annotate({ description: 'The different actions you can make on this alert' })

export type StoreAlertLinks = Schema.Schema.Type<typeof StoreAlertLinksSchema>

export const StoreAlertPropertyInfoSchema = (() => {
  const M0 = StoreAlertPropertySchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      propertyName: Schema.String.annotate({
        description: 'The property name of the alert',
        jsonSchemaExamples: ['NbDays'],
      }),
      propertyValidationExpression: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The regular expression related to the alert property',
          jsonSchemaExamples: ['\\b0*([1-9]|[12][0-9]|30)\\b'],
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) => ['propertyId', 'propertyValue'].every((key) => key in input)),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type StoreAlertPropertyInfo = Schema.Schema.Type<typeof StoreAlertPropertyInfoSchema>

export const StoreAlertSchema = Schema.Struct({
  alertId: AlertIdSchema,
  alertName: AlertNameSchema,
  enabled: AlertEnabledSchema,
  links: StoreAlertLinksSchema,
  properties: Schema.optionalKey(
    Schema.Array(StoreAlertPropertyInfoSchema).annotate({
      description: 'The current configuration properties of the alert',
      jsonSchemaExamples: [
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
})

export type StoreAlert = Schema.Schema.Type<typeof StoreAlertSchema>

export const StoreAlertsSchema = Schema.Struct({
  alerts: Schema.optionalKey(
    Schema.Array(StoreAlertSchema).annotate({
      jsonSchemaExamples: [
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
})

export type StoreAlerts = Schema.Schema.Type<typeof StoreAlertsSchema>

export const StoreIdSchema = Schema.String.check(
  Schema.isPattern(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  ),
).annotate({ description: 'The store identifier' })

export type StoreId = Schema.Schema.Type<typeof StoreIdSchema>

export const StoreListLinksSchema = Schema.Struct({
  createStore: Schema.optionalKey(LinksCreateStoreLinkSchema),
  self: Schema.optionalKey(LinksGetStoresLinkSchema),
}).annotate({ description: 'The action links you can do globally on stores' })

export type StoreListLinks = Schema.Schema.Type<typeof StoreListLinksSchema>

export const StoreListSchema = Schema.Struct({
  links: StoreListLinksSchema,
  stores: Schema.Array(StoreSchema),
})

export type StoreList = Schema.Schema.Type<typeof StoreListSchema>

export const StoreShareLinksSchema = Schema.Struct({
  deleteShare: Schema.optionalKey(LinksDeleteStoreShareLinkSchema),
}).annotate({ description: 'The different actions you can make on this store share' })

export type StoreShareLinks = Schema.Schema.Type<typeof StoreShareLinksSchema>

export const StoreShareSchema = Schema.Struct({
  links: StoreShareLinksSchema,
  userId: BeezUPCommonUserIdSchema,
  userRole: StoreUserRoleSchema,
})

export type StoreShare = Schema.Schema.Type<typeof StoreShareSchema>

export const StoreSharesLinksSchema = Schema.Struct({
  self: Schema.optionalKey(LinksGetStoreSharesLinkSchema),
  share: Schema.optionalKey(LinksShareStoreLinkSchema),
})

export type StoreSharesLinks = Schema.Schema.Type<typeof StoreSharesLinksSchema>

export const StoreSharesSchema = Schema.Struct({
  links: StoreSharesLinksSchema,
  shares: Schema.Array(StoreShareSchema),
})

export type StoreShares = Schema.Schema.Type<typeof StoreSharesSchema>

export const StoreTrackingStatusSchema = Schema.Struct({
  clickSynchronizationUtcDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The utc date of the latest synchronized click',
      jsonSchemaExamples: ['2016-08-29T09:12:33.001Z'],
    }),
  ),
  marketplaceOrderSynchonizationUtcDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The utc date of the latest synchronized marketplace order',
      jsonSchemaExamples: ['2016-08-29T09:12:33.001Z'],
    }),
  ),
  orderSynchonizationUtcDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The utc date of the latest synchronized order',
      jsonSchemaExamples: ['2016-08-29T09:12:33.001Z'],
    }),
  ),
})

export type StoreTrackingStatus = Schema.Schema.Type<typeof StoreTrackingStatusSchema>

export const SubscriptionIdSchema = Schema.String.check(
  Schema.isPattern(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  ),
).annotate({ description: 'The identifier of the subscription to the orders for a merchant' })

export type SubscriptionId = Schema.Schema.Type<typeof SubscriptionIdSchema>

export const SubscriptionStatusSchema = Schema.Literals(['active', 'inactive']).annotate({
  description: 'The status of your subscription',
  jsonSchemaExamples: ['active'],
})

export type SubscriptionStatus = Schema.Schema.Type<typeof SubscriptionStatusSchema>

export const SubscriptionSchema = Schema.Struct({
  consumerHealthStatus: Schema.optionalKey(ConsumptionAvailabilityStatusSchema),
  consumerLastRequestSentUri: Schema.optionalKey(HttpUrlSchema),
  consumerUnvailableSinceUtcDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'This date indicates since when the subscription consumer is unavailable',
    }),
  ),
  id: SubscriptionIdSchema,
  lastErrorMessage: Schema.optionalKey(ErrorResponseMessageSchema),
  lastOrderPushedModificationUtcDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'This modification date correspond to the last order pushed by your subscription consumer',
    }),
  ),
  lastRetryUtcDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The last date we retry to send orders' }),
  ),
  lastSuccessfulOrderPushedUtcDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date of the last pushed order successfully received by your subscription consumer',
    }),
  ),
  maxRetryCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The maximum BeezUP will retry to push orders. When we the retry count will reach maximum retry count, the subscription will be deactivated.',
    }),
  ),
  merchantApplicationName: SubscriptionMerchantApplicationNameSchema,
  merchantApplicationVersion: SubscriptionMerchantApplicationVersionSchema,
  merchantEmailAlert: Schema.optionalKey(EmailSchema),
  name: SubscriptionNameSchema,
  nextScheduledRetryUtcDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The next scheduled  date we retry to send orders' }),
  ),
  recoverBeginPeriodOrderLastModificationUtcDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Recover existing orders using the begin period order last modification date. If not set then you will receive new/updated orders in real-time.',
    }),
  ),
  recoverEndPeriodOrderLastModificationUtcDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Recover existing orders using the begin and the end period order last modification date.\nOtherwise, you will receive new/updated orders in real-time.\n',
    }),
  ),
  retryCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The retry count. When we the retry count will reach maximum retry count, the subscription will be deactivated.',
    }),
  ),
  status: SubscriptionStatusSchema,
  targetUrl: HttpUrlSchema,
}).annotate({ description: 'The subscription definition' })

export type Subscription = Schema.Schema.Type<typeof SubscriptionSchema>

export const SubscriptionLinksSchema = Schema.Struct({
  activate: Schema.optionalKey(Link3Schema),
  deactivate: Schema.optionalKey(Link3Schema),
  delete: Schema.optionalKey(Link3Schema),
  reporting: Schema.optionalKey(Link3Schema),
  retry: Schema.optionalKey(Link3Schema),
})

export type SubscriptionLinks = Schema.Schema.Type<typeof SubscriptionLinksSchema>

export const SubscriptionIndexSchema = (() => {
  const M0 = SubscriptionSchema
  const M1 = Schema.Struct({ links: Schema.optionalKey(SubscriptionLinksSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SubscriptionIndex = Schema.Schema.Type<typeof SubscriptionIndexSchema>

export const SubscriptionPushReportingSchema = Schema.Struct({
  duration: Schema.String.annotate({ description: 'The duration of the push operation' }),
  errorMessage: Schema.optionalKey(ErrorResponseMessageSchema),
  eventId: MessageIdSchema,
  httpStatus: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The HTTP status received from the consumer',
    }),
  ),
  lastOrderModificationUtcDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'This modification date correspond to the last order pushed by your subscription consumer',
  }),
  maxRetryCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The maximum BeezUP will retry to push orders. When we the retry count will reach maximum retry count, the subscription will be deactivated.',
    }),
  ),
  nextScheduledRetryUtcDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The next scheduled  date we retry to send orders' }),
  ),
  orderCount: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The order count sent',
  }),
  requestUri: Schema.optionalKey(HttpUrlSchema),
  responseUri: Schema.optionalKey(HttpUrlSchema),
  retryCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The retry count. When we the retry count will reach maximum retry count, the subscription will be deactivated.',
    }),
  ),
  subscriptionId: SubscriptionIdSchema,
  succeed: Schema.Boolean.annotate({ description: 'Indicates if the push operation has succeed' }),
}).annotate({ description: 'The subscription push reporting' })

export type SubscriptionPushReporting = Schema.Schema.Type<typeof SubscriptionPushReportingSchema>

export const TerminateContractSchema = Schema.Struct({
  contractTerminationReason: Schema.optionalKey(ContractTerminationReasonSchema),
  contractTerminationReasonType: ContractTerminationReasonTypeSchema,
}).annotate({ description: 'The contract termination info' })

export type TerminateContract = Schema.Schema.Type<typeof TerminateContractSchema>

export const TrackedClickSchema = Schema.Struct({
  channel: BeezUPCommonChannelBasicInfoSchema,
  ipAddress: Schema.String.annotate({
    description: 'The user IP address for the click',
    jsonSchemaExamples: ['127.0.0.1'],
  }),
  product: BeezUPCommonProductBasicInfoSchema,
  utcDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The utc date of the click',
    jsonSchemaExamples: ['2016-08-29T09:12:33.001Z'],
  }),
})

export type TrackedClick = Schema.Schema.Type<typeof TrackedClickSchema>

export const TrackedClicksSchema = Schema.Struct({ clicks: Schema.Array(TrackedClickSchema) })

export type TrackedClicks = Schema.Schema.Type<typeof TrackedClicksSchema>

export const TrackedExternalOrderProductSchema = Schema.Struct({
  margin: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The product's margin for the external order. This property is voluntarily a string because the value could be an invalid one",
      jsonSchemaExamples: ['9.66'],
    }),
  ),
  productActive: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "We tried to get the catalog product if it's still active based on the product SKU. This property can be null, if we cannot found the product. This is possible if the product is not referenced in the imported catalog.",
      jsonSchemaExamples: ['true'],
    }),
  ),
  productId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
      ),
    ).annotate({
      description:
        'We tried to get the catalog product identifier based on the product SKU. This property can be null, if we cannot found the product. This is possible if the product is not referenced in the imported catalog.',
      jsonSchemaExamples: ['6d469a54-8426-4855-abc2-9e062e2056b9'],
    }),
  ),
  productImageUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'We tried to get the catalog product image Url based on the product SKU. This property can be null, if we cannot found the product. This is possible if the product is not referenced in the imported catalog.',
      jsonSchemaExamples: [
        'http://cdn3.sarenza.net/static/_img/productsV4/0000010744/MD_0000010744_29411_09.jpg?201308142051',
      ],
    }),
  ),
  productSku: Schema.String.annotate({
    description: 'The product sku received for the external order',
    jsonSchemaExamples: ['something'],
  }),
  productTitle: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'We tried to get the catalog product title based on the product SKU. This property can be null, if we cannot found the product. This is possible if the product is not referenced in the imported catalog.',
      jsonSchemaExamples: ['Something great'],
    }),
  ),
  quantity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The quantity of this product for the external order. This property is voluntarily a string because the value could be an invalid one',
      jsonSchemaExamples: ['1.00'],
    }),
  ),
  unitPrice: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The product's unit price for the external order. This property is voluntarily a string because the value could be an invalid one.",
      jsonSchemaExamples: ['101.42'],
    }),
  ),
})

export type TrackedExternalOrderProduct = Schema.Schema.Type<
  typeof TrackedExternalOrderProductSchema
>

export const TrackedExternalOrderSchema = Schema.Struct({
  currencyCode: BeezUPCommonCurrencyCodeSchema,
  merchantOrderId: Schema.String.annotate({
    description: 'The merchant order identifier',
    jsonSchemaExamples: ['My_Order_Merchant_Id'],
  }),
  paymentValidated: Schema.Boolean.annotate({
    description: 'Indicate if the payment of this external order has been validated or not',
    jsonSchemaExamples: ['false'],
  }),
  products: Schema.optionalKey(
    Schema.Array(TrackedExternalOrderProductSchema).annotate({
      description: 'Can be null. The product list included in the external order',
      jsonSchemaExamples: [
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
  totalAmount: Schema.Number.annotate({
    description: 'The total amount of the external order',
    jsonSchemaExamples: ['101.42'],
  }),
  utcDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The utc date of the external order',
    jsonSchemaExamples: ['2016-08-29T09:12:33.001Z'],
  }),
  visitorId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Can be null. The visitor identifier of the external order',
      jsonSchemaExamples: ['A_VISITOR_ID'],
    }),
  ),
})

export type TrackedExternalOrder = Schema.Schema.Type<typeof TrackedExternalOrderSchema>

export const TrackedExternalOrdersSchema = Schema.Struct({
  externalOrders: Schema.Array(TrackedExternalOrderSchema),
})

export type TrackedExternalOrders = Schema.Schema.Type<typeof TrackedExternalOrdersSchema>

export const TrackedOrderProductSchema = (() => {
  const M0 = BeezUPCommonProductBasicInfoSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      margin: Schema.Number.annotate({
        description: "The product's margin for the order",
        jsonSchemaExamples: ['9.66'],
      }),
      quantity: Schema.Number.annotate({
        description: 'The quantity of this product for the order',
        jsonSchemaExamples: ['1.0'],
      }),
      unitPrice: Schema.Number.annotate({
        description: "The product's unit price for the order",
        jsonSchemaExamples: ['101.42'],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      ['productId', 'productSku', 'productTitle', 'productImageUrl', 'productExists'].every(
        (key) => key in input,
      ),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type TrackedOrderProduct = Schema.Schema.Type<typeof TrackedOrderProductSchema>

export const TrackedOrderSchema = Schema.Struct({
  channel: BeezUPCommonChannelBasicInfoSchema,
  currencyCode: BeezUPCommonCurrencyCodeSchema,
  merchantOrderId: Schema.String.annotate({
    description: 'The merchant order identifier',
    jsonSchemaExamples: ['My_Merchant_Order_Id'],
  }),
  paymentValidated: Schema.Boolean.annotate({
    description: 'Indicate if the payment of this order has been validated or not',
    jsonSchemaExamples: ['false'],
  }),
  products: Schema.Array(TrackedOrderProductSchema).annotate({
    description: 'The product list of this order',
    jsonSchemaExamples: [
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
  totalAmount: Schema.Number.annotate({
    description: 'The total amount of the order',
    jsonSchemaExamples: ['101.42'],
  }),
  utcDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The utc date of the order',
    jsonSchemaExamples: ['2016-08-29T09:12:33.001Z'],
  }),
})

export type TrackedOrder = Schema.Schema.Type<typeof TrackedOrderSchema>

export const TrackedOrdersSchema = Schema.Struct({ orders: Schema.Array(TrackedOrderSchema) })

export type TrackedOrders = Schema.Schema.Type<typeof TrackedOrdersSchema>

export const TrackingStatusSchema = Schema.Struct({
  clickSynchronizationUtcDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The utc date of the latest synchronized click',
    jsonSchemaExamples: ['2016-08-29T09:12:33.001Z'],
  }),
  marketplaceOrderSynchonizationUtcDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The utc date of the latest synchronized marketplace order',
    jsonSchemaExamples: ['2016-08-29T09:12:33.001Z'],
  }),
  orderSynchonizationUtcDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The utc date of the latest synchronized order',
    jsonSchemaExamples: ['2016-08-29T09:12:33.001Z'],
  }),
})

export type TrackingStatus = Schema.Schema.Type<typeof TrackingStatusSchema>

export const UnmapCategoryRequestSchema = Schema.Struct({
  catalogCategoryPath: BeezUPCommonCatalogCategoryPathSchema,
}).annotate({
  description: 'The request message to unmap a catalog category path to a channel category path',
})

export type UnmapCategoryRequest = Schema.Schema.Type<typeof UnmapCategoryRequestSchema>

export const UpdateRuleRequestSchema = Schema.Struct({
  endUtcDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Not required. The end validity utc date of the rule',
      jsonSchemaExamples: ['2016-08-29T09:12:33.001Z'],
    }),
  ),
  ruleName: Schema.String.annotate({
    description: 'The name of the rule',
    jsonSchemaExamples: ['My Rule Renamed'],
  }),
  startUtcDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Not required. The start validity utc date of the rule.',
      jsonSchemaExamples: ['2016-08-29T09:12:33.001Z'],
    }),
  ),
}).annotate({ description: 'This update will replace the following values.' })

export type UpdateRuleRequest = Schema.Schema.Type<typeof UpdateRuleRequestSchema>

export const UpdateStoreRequestSchema = Schema.Struct({
  name: StoreNameSchema,
  sectors: StoreSectorsSchema,
  url: StoreUrlSchema,
})

export type UpdateStoreRequest = Schema.Schema.Type<typeof UpdateStoreRequestSchema>

export const UpgradeOfferRequiredSchema = Schema.Struct({
  offerId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The offer identifier required',
    jsonSchemaExamples: ['9'],
  }),
}).annotate({
  description: 'The message contains the offer identifier required to execute this operation',
})

export type UpgradeOfferRequired = Schema.Schema.Type<typeof UpgradeOfferRequiredSchema>

export const UserFriendInfoSchema = Schema.Struct({
  company: Schema.String.annotate({
    description: "Your friend's user company name",
    jsonSchemaExamples: ['World company'],
  }),
  countryIsoCodeAlpha3: FriendCountryIsoCodeAlpha3Schema,
  email: FriendEmailSchema,
  firstName: Schema.String.annotate({
    description: "Your friend's user first name",
    jsonSchemaExamples: ['Bogart'],
  }),
  lastName: Schema.String.annotate({
    description: "Your friend's user last name",
    jsonSchemaExamples: ['Humphrey'],
  }),
  profilePictureUrl: Schema.optionalKey(FriendProfilePictureUrlSchema),
  userId: Schema.String.check(
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({
    description: "Your friend's user id",
    jsonSchemaExamples: ['00c4a9d2-fc8e-4b3d-8e52-c4f276245bc1'],
  }),
  whatIDo: Schema.optionalKey(
    Schema.String.annotate({
      description: "Your friend's user occupation in his company",
      jsonSchemaExamples: ["I'm an actor..."],
    }),
  ),
})

export type UserFriendInfo = Schema.Schema.Type<typeof UserFriendInfoSchema>

export const UserIdSchema = Schema.String.check(
  Schema.isPattern(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  ),
).annotate({
  description: 'The user identifier',
  jsonSchemaExamples: ['8a7fbdec-9e71-472e-9974-27d5c1d57cf8'],
})

export type UserId = Schema.Schema.Type<typeof UserIdSchema>

export const UserListOfValuesResponseLinksSchema = Schema.Struct({
  self: Schema.optionalKey(LinksGetUserListOfValuesLinkSchema),
})

export type UserListOfValuesResponseLinks = Schema.Schema.Type<
  typeof UserListOfValuesResponseLinksSchema
>

export const UserListOfValuesResponseSchema = Schema.Struct({
  items: Schema.optionalKey(Schema.Array(BeezUPCommonListOfValueItemSchema)),
  links: Schema.optionalKey(UserListOfValuesResponseLinksSchema),
})

export type UserListOfValuesResponse = Schema.Schema.Type<typeof UserListOfValuesResponseSchema>

export const UserLovLinksSchema = Schema.Record(
  Schema.String,
  LinksGetUserListOfValuesLinkSchema,
).annotate({ description: 'List of lov link. The key is the list name.' })

export type UserLovLinks = Schema.Schema.Type<typeof UserLovLinksSchema>

export const UserLovIndexLinksSchema = Schema.Struct({
  lists: Schema.optionalKey(UserLovLinksSchema),
  self: Schema.optionalKey(LinksGetUserLovIndexLinkSchema),
})

export type UserLovIndexLinks = Schema.Schema.Type<typeof UserLovIndexLinksSchema>

export const UserLovIndexSchema = Schema.Struct({
  links: Schema.optionalKey(UserLovIndexLinksSchema),
})

export type UserLovIndex = Schema.Schema.Type<typeof UserLovIndexSchema>

export const ZendeskTokenSchema = Schema.Struct({
  token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A JWT token build from your name and email to use on Zendesk',
      jsonSchemaExamples: [
        'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
      ],
    }),
  ),
}).annotate({ description: 'JWT token to access Zendesk restricted help center' })

export type ZendeskToken = Schema.Schema.Type<typeof ZendeskTokenSchema>

export const AcceptEncodingRequiredParameterParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String)),
    ),
  ),
)
export const AcceptLanguageParameterParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String)),
    ),
  ),
)
export const AccountIdParamsSchema = Schema.String
export const AccountIdParameterParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt32())
export const BeezUPOrderIdParameterParamsSchema = Schema.String.check(Schema.isUUID())
export const BeezUPOrderUUIDParamsSchema = Schema.String
export const CatalogColumnIdParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  ),
)
export const ChangeOrderTypeParameterParamsSchema = Schema.String
export const ChannelCatalogIdParameterParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  ),
)
export const ChannelIdParameterParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  ),
)
export const CustomColumnIdParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  ),
)
export const ExecutionIdParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  ),
)
export const ExportFormatInQueryGeneralParameterParamsSchema = Schema.Literals(['xlsx', 'csv'])
export const GroupIdParameterParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  ),
)
export const IfMatchParameterParamsSchema = Schema.String
export const IfNoneMatchParameterParamsSchema = Schema.String
export const MarketplaceTechnicalCodeParamsSchema = Schema.String
export const MarketplaceTechnicalCodeParameterParamsSchema = Schema.String
export const OptimisationActionNameGeneralParametersParamsSchema = Schema.Literals([
  'reenable',
  'disable',
])
export const PageNumberQueryStrngParameterParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
export const PageSizeQueryStrngParameterParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(25), Schema.isLessThanOrEqualTo(100))
export const ProductIdParameterParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  ),
)
export const ProductSampleIndexParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(99))
export const ReportFilterIdOnlyGeneralParametersParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  ),
)
export const RuleIdOnlyGeneralParametersParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  ),
)
export const StoreIdOnlyGeneralParametersParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  ),
)
export const StoreIdsParameterParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String)),
    ),
  ),
)
export const SubscriptionIdPathParameterParamsSchema = Schema.String
export const TestModeInQueryParameterParamsSchema = Schema.String.check(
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
export const UserNameInQueryParameterParamsSchema = Schema.String

export const ApiKeySecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}

export const OptimiseByCategoryRequestRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Array(
        Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      )
        .check(Schema.isBetweenLength(1, 1), Schema.isUnique())
        .annotate({ jsonSchemaExamples: [['a2d38563-50f0-43f1-be2b-b16e7ec4f007']] }),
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
      schema: Schema.String,
    },
    'Last-Modified': {
      description:
        'Last modification UTC date of the resource\\\nFor more details go to this link: https://tools.ietf.org/html/rfc7232#section-2.2\n',
      schema: Schema.String.check(
        Schema.isPattern(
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
      schema: Schema.String,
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
    'application/json': { schema: Schema.Array(GenerateBatchOrderInvoiceErrorResponseItemSchema) },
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
      schema: Schema.String,
      'x-example':
        '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c',
    },
    'Retry-After': {
      description: 'The duration in second to wait before polling this resource',
      schema: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(5)).pipe(
        Schema.withDecodingDefault(Effect.succeed(5)),
      ),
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
      schema: Schema.Number.check(Schema.isInt32()),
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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      userName: Schema.String,
      testMode: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  json: Schema.toStandardSchemaV1(ChangeOrderListRequestSchema),
  response: Schema.toStandardSchemaV1(BatchOrderOperationResponseSchema),
})

export const postOrdersV3BatchesChangeOrdersChangeOrderTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ changeOrderType: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      userName: Schema.String,
      testMode: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  json: Schema.toStandardSchemaV1(ChangeOrderListRequestV2Schema),
  response: Schema.toStandardSchemaV1(BatchOrderOperationResponseSchema),
})

export const postOrdersV3BatchesClearMerchantOrderInfosHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      testMode: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  json: Schema.toStandardSchemaV1(ClearMerchantOrderInfoListRequestSchema),
  response: Schema.toStandardSchemaV1(BatchOrderOperationResponseSchema),
})

export const postOrdersV3BatchesSetMerchantOrderInfosHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      testMode: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  json: Schema.toStandardSchemaV1(SetMerchantOrderInfoListRequestSchema),
  response: Schema.toStandardSchemaV1(BatchOrderOperationResponseSchema),
})

export const postOrdersV3HarvestHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ storeId: Schema.optionalKey(Schema.String) })),
})

export const postOrdersV3ListFullHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'accept-encoding': Schema.String })),
  json: Schema.toStandardSchemaV1(OrderListRequestSchema),
  response: Schema.toStandardSchemaV1(OrderListFullWithLinksSchema),
})

export const postOrdersV3ListLightHandler = defineHandler({
  json: Schema.toStandardSchemaV1(OrderListRequestSchema),
  response: Schema.toStandardSchemaV1(OrderListLightWithLinksSchema),
})

export const getOrdersV3LovOrderManagementReadyMarketplaceBusinessCodeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OMReadyMarketplaceBusinessCodeResponseSchema),
})

export const getOrdersV3StatusHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(AccountSynchronizationListSchema),
})

export const postOrdersV3MarketplaceTechnicalCodeAccountIdHarvestHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      marketplaceTechnicalCode: Schema.String,
      accountId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      marketplaceOrderId: Schema.optionalKey(Schema.String),
      beezUPOrderId: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      marketplaceTechnicalCode: Schema.String,
      accountId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      beezUPOrderId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(OrderWithLinksSchema),
})

export const headOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      marketplaceTechnicalCode: Schema.String,
      accountId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      beezUPOrderId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
})

export const postOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdClearMerchantOrderInfoHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        marketplaceTechnicalCode: Schema.String,
        accountId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        beezUPOrderId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        testMode: Schema.String.check(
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
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      }),
    ),
  })

export const postOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHarvestHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        marketplaceTechnicalCode: Schema.String,
        accountId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        beezUPOrderId: Schema.String.check(Schema.isUUID()),
      }),
    ),
  })

export const getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        marketplaceTechnicalCode: Schema.String,
        accountId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        beezUPOrderId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    response: Schema.toStandardSchemaV1(OrderHistorySchema),
  })

export const getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryOrderChangeExecutionUUIDHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        marketplaceTechnicalCode: Schema.String,
        accountId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        beezUPOrderId: Schema.String.check(Schema.isUUID()),
        orderChangeExecutionUUID: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(ChangeOrderReportingSchema),
  })

export const postOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdSetMerchantOrderInfoHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        marketplaceTechnicalCode: Schema.String,
        accountId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        beezUPOrderId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        testMode: Schema.String.check(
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
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      }),
    ),
    json: Schema.toStandardSchemaV1(SetMerchantOrderInfoRequestSchema),
  })

export const postOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdChangeOrderTypeHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        marketplaceTechnicalCode: Schema.String,
        accountId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        beezUPOrderId: Schema.String.check(Schema.isUUID()),
        changeOrderType: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        userName: Schema.String,
        testMode: Schema.String.check(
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
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      }),
    ),
    json: Schema.toStandardSchemaV1(ChangeOrderRequestSchema),
  })

export const getV2PublicChannelsIndexHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(PublicChannelIndexSchema),
})

export const getV2PublicChannelsCountryIsoCodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ countryIsoCode: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-encoding': Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      'if-none-match': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PublicChannelInfoListSchema),
})

export const getV2PublicLovIndexHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(PublicLovIndexSchema),
})

export const getV2PublicLovListNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ listName: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'if-none-match': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PublicListOfValuesResponseSchema),
})

export const postV2PublicSecurityLoginHandler = defineHandler({
  json: Schema.toStandardSchemaV1(LoginRequestSchema),
  response: Schema.toStandardSchemaV1(ApiCredentialsSchema),
})

export const postV2PublicSecurityLostpasswordHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BeezUPCommonEmailSchema),
})

export const postV2PublicSecurityRegisterHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RegisterRequestSchema),
})

export const getV2UserAnalyticsIndexHandler = defineHandler({
  response: Schema.toStandardSchemaV1(AnalyticsIndexSchema),
})

export const postV2UserAnalyticsReportsBydayHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ReportByDayRequestSchema),
  response: Schema.toStandardSchemaV1(ReportByDayPerStoreResponseSchema),
})

export const getV2UserAnalyticsTrackingStatusHandler = defineHandler({
  response: Schema.toStandardSchemaV1(TrackingStatusSchema),
})

export const getV2UserAnalyticsStoreIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AnalyticsStoreIndexSchema),
})

export const postV2UserAnalyticsStoreIdOptimisationsAllActionNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
      actionName: Schema.Literals(['reenable', 'disable']),
    }),
  ),
  json: Schema.toStandardSchemaV1(OptimiseAllRequestSchema),
})

export const postV2UserAnalyticsStoreIdOptimisationsBycategoryCatalogCategoryIdActionNameHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        storeId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        catalogCategoryId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        actionName: Schema.Literals(['reenable', 'disable']),
      }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      )
        .check(Schema.isBetweenLength(1, 1), Schema.isUnique())
        .annotate({ jsonSchemaExamples: [['a2d38563-50f0-43f1-be2b-b16e7ec4f007']] }),
    ),
  })

export const postV2UserAnalyticsStoreIdOptimisationsBychannelChannelIdActionNameHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        storeId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        channelId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        actionName: Schema.Literals(['reenable', 'disable']),
      }),
    ),
  })

export const postV2UserAnalyticsStoreIdOptimisationsByproductProductIdActionNameHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        storeId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        productId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        actionName: Schema.Literals(['reenable', 'disable']),
      }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      )
        .check(Schema.isBetweenLength(1, 1), Schema.isUnique())
        .annotate({ jsonSchemaExamples: [['a2d38563-50f0-43f1-be2b-b16e7ec4f007']] }),
    ),
  })

export const postV2UserAnalyticsStoreIdOptimisationsCopyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CopyOptimisationRequestSchema),
  response: Schema.toStandardSchemaV1(CopyOptimisationResponseSchema),
})

export const postV2UserAnalyticsStoreIdOptimisationsActionNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
      actionName: Schema.Literals(['reenable', 'disable']),
    }),
  ),
  json: Schema.toStandardSchemaV1(OptimiseRequestSchema),
})

export const postV2UserAnalyticsStoreIdReportsBycategoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ReportByCategoryRequestSchema),
  response: Schema.toStandardSchemaV1(ReportByCategoryResponseSchema),
})

export const postV2UserAnalyticsStoreIdReportsBychannelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ReportByChannelRequestSchema),
  response: Schema.toStandardSchemaV1(ReportByChannelResponseSchema),
})

export const postV2UserAnalyticsStoreIdReportsBydayHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ReportByDayRequestSchema),
  response: Schema.toStandardSchemaV1(ReportByDayResponseSchema),
})

export const postV2UserAnalyticsStoreIdReportsByproductHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ReportByProductRequestSchema),
  response: Schema.toStandardSchemaV1(ReportByProductResponseSchema),
})

export const getV2UserAnalyticsStoreIdReportsFiltersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ReportFilterListSchema),
})

export const getV2UserAnalyticsStoreIdReportsFiltersReportFilterIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
      reportFilterId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ReportFilterSchema),
})

export const putV2UserAnalyticsStoreIdReportsFiltersReportFilterIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
      reportFilterId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SaveReportFilterRequestSchema),
})

export const deleteV2UserAnalyticsStoreIdReportsFiltersReportFilterIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
      reportFilterId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
})

export const getV2UserAnalyticsStoreIdRulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(RuleListSchema),
})

export const postV2UserAnalyticsStoreIdRulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateRuleRequestSchema),
})

export const getV2UserAnalyticsStoreIdRulesExecutionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(10), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
    }),
  ),
  response: Schema.toStandardSchemaV1(RuleExecutionReportingsSchema),
})

export const postV2UserAnalyticsStoreIdRulesRunHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
})

export const getV2UserAnalyticsStoreIdRulesRuleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
      ruleId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(RuleSchema),
})

export const deleteV2UserAnalyticsStoreIdRulesRuleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
      ruleId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
})

export const patchV2UserAnalyticsStoreIdRulesRuleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
      ruleId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateRuleRequestSchema),
})

export const postV2UserAnalyticsStoreIdRulesRuleIdDisableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
      ruleId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
})

export const postV2UserAnalyticsStoreIdRulesRuleIdEnableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
      ruleId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
})

export const postV2UserAnalyticsStoreIdRulesRuleIdMovedownHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
      ruleId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
})

export const postV2UserAnalyticsStoreIdRulesRuleIdMoveupHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
      ruleId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
})

export const postV2UserAnalyticsStoreIdRulesRuleIdRunHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
      ruleId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
})

export const getV2UserAnalyticsStoreIdTrackingClicksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(5), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  response: Schema.toStandardSchemaV1(TrackedClicksSchema),
})

export const getV2UserAnalyticsStoreIdTrackingExternalordersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(5), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  response: Schema.toStandardSchemaV1(TrackedExternalOrdersSchema),
})

export const getV2UserAnalyticsStoreIdTrackingOrdersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(5), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  response: Schema.toStandardSchemaV1(TrackedOrdersSchema),
})

export const getV2UserAnalyticsStoreIdTrackingStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(StoreTrackingStatusSchema),
})

export const getV2UserCatalogsIndexHandler = defineHandler({
  response: Schema.toStandardSchemaV1(CatalogIndexSchema),
})

export const getV2UserCatalogsBeezupColumnsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(BeezUPColumnConfigurationSchema)),
})

export const getV2UserCatalogsImportationsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ImportationsPerStoreResponseSchema),
})

export const getV2UserCatalogsStoreIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CatalogStoreIndexSchema),
})

export const getV2UserCatalogsStoreIdAutoImportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AutoImportConfigurationSchema),
})

export const deleteV2UserCatalogsStoreIdAutoImportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
})

export const postV2UserCatalogsStoreIdAutoImportActivateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
})

export const postV2UserCatalogsStoreIdAutoImportPauseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
})

export const postV2UserCatalogsStoreIdAutoImportResumeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
})

export const postV2UserCatalogsStoreIdAutoImportSchedulingIntervalHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ConfigureAutoImportIntervalRequestSchema),
})

export const postV2UserCatalogsStoreIdAutoImportSchedulingSchedulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ScheduleAutoImportRequestSchema),
})

export const postV2UserCatalogsStoreIdAutoImportStartHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinksImportationGetImportationMonitoringLinkSchema),
})

export const getV2UserCatalogsStoreIdCatalogColumnsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CatalogColumnListSchema),
})

export const postV2UserCatalogsStoreIdCatalogColumnsColumnIdRenameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
      columnId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ChangeUserColumnNameRequestSchema),
})

export const getV2UserCatalogsStoreIdCategoriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-encoding': Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CategoryListSchema),
})

export const getV2UserCatalogsStoreIdCustomColumnsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CustomColumnListSchema),
})

export const postV2UserCatalogsStoreIdCustomColumnsComputeExpressionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ComputeExpressionRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putV2UserCatalogsStoreIdCustomColumnsColumnIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
      columnId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateCustomColumnRequestSchema),
})

export const deleteV2UserCatalogsStoreIdCustomColumnsColumnIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
      columnId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
})

export const getV2UserCatalogsStoreIdCustomColumnsColumnIdExpressionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
      columnId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.String.annotate({ jsonSchemaExamples: ['zlkzjkzjlzlknzklnzlknaklnaklanlknaklan'] }),
  ),
})

export const putV2UserCatalogsStoreIdCustomColumnsColumnIdExpressionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
      columnId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ChangeCustomColumnExpressionRequestSchema),
})

export const postV2UserCatalogsStoreIdCustomColumnsColumnIdRenameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
      columnId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ChangeUserColumnNameRequestSchema),
})

export const getV2UserCatalogsStoreIdImportationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ImportationsResponseSchema),
})

export const postV2UserCatalogsStoreIdImportationsStartHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(StartManualImportRequestSchema),
  response: Schema.toStandardSchemaV1(LinksImportationGetImportationMonitoringLinkSchema),
})

export const getV2UserCatalogsStoreIdImportationsExecutionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
      executionId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ImportationMonitoringSchema),
})

export const postV2UserCatalogsStoreIdImportationsExecutionIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
      executionId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
})

export const getV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
      executionId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DetectedCatalogColumnListSchema),
})

export const postV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        storeId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        executionId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        columnId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(ConfigureCatalogColumnCatalogRequestSchema),
  })

export const postV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdIgnoreHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        storeId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        executionId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        columnId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  })

export const postV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdMapHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        storeId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        executionId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        columnId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(MapBeezUPColumnRequestSchema),
  })

export const postV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdReattendHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        storeId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        executionId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        columnId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  })

export const postV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdUnmapHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        storeId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        executionId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        columnId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  })

export const postV2UserCatalogsStoreIdImportationsExecutionIdCommitHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
      executionId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
})

export const postV2UserCatalogsStoreIdImportationsExecutionIdCommitColumnsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
      executionId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
})

export const postV2UserCatalogsStoreIdImportationsExecutionIdConfigureRemainingCatalogColumnsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        storeId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        executionId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  })

export const getV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
      executionId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ImportationCustomColumnListSchema),
})

export const putV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        storeId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        executionId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        columnId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(ChangeCustomColumnRequestSchema),
  })

export const deleteV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        storeId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        executionId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        columnId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  })

export const getV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdExpressionHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        storeId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        executionId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        columnId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.String.annotate({ jsonSchemaExamples: ['zlkzjkzjlzlknzklnzlknaklnaklanlknaklan'] }),
    ),
  })

export const postV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdMapHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        storeId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        executionId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        columnId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(MapBeezUPColumnRequestSchema),
  })

export const postV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdUnmapHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        storeId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        executionId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        columnId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  })

export const getV2UserCatalogsStoreIdImportationsExecutionIdProductSamplesProductSampleIndexHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        storeId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        executionId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        productSampleIndex: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(99),
          ),
      }),
    ),
    response: Schema.toStandardSchemaV1(ProductSampleSchema),
  })

export const getV2UserCatalogsStoreIdImportationsExecutionIdProductSamplesProductSampleIndexCustomColumnsColumnIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        storeId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        executionId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        productSampleIndex: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(99),
          ),
        columnId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.String.annotate({ jsonSchemaExamples: ['A value computed from a expression'] }),
    ),
  })

export const postV2UserCatalogsStoreIdImportationsExecutionIdProductsListHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
      executionId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(GetImportationProductsReportRequestSchema),
  response: Schema.toStandardSchemaV1(GetImportationProductsReportResponseSchema),
})

export const getV2UserCatalogsStoreIdImportationsExecutionIdReportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
      executionId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetImportationReportResponseSchema),
})

export const getV2UserCatalogsStoreIdImportationsExecutionIdTechnicalProgressionHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        storeId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        executionId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(ImportationTechnicalProgressionSchema),
  })

export const getV2UserCatalogsStoreIdInputConfigurationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(LastManualImportInputConfigurationSchema),
})

export const getV2UserCatalogsStoreIdProductsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ sku: Schema.String })),
  response: Schema.toStandardSchemaV1(ProductSchema),
})

export const postV2UserCatalogsStoreIdProductsListHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(GetProductsRequestSchema),
  response: Schema.toStandardSchemaV1(ProductListSchema),
})

export const getV2UserCatalogsStoreIdProductsRandomHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(RandomProductListSchema),
})

export const getV2UserCatalogsStoreIdProductsProductIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
      productId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProductSchema),
})

export const getV2UserChannelCatalogsIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ChannelCatalogListSchema),
})

export const postV2UserChannelCatalogsIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AddChannelCatalogRequestSchema),
  response: Schema.toStandardSchemaV1(LinksGetChannelCatalogLinkSchema),
})

export const getV2UserChannelCatalogsFilterOperatorsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(FilterOperatorSchema)),
})

export const postV2UserChannelCatalogsProductsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ChannelCatalogProductByChannelCatalogRequestSchema),
  response: Schema.toStandardSchemaV1(ChannelCatalogProductByChannelCatalogResponseSchema),
})

export const getV2UserChannelCatalogsChannelCatalogIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelCatalogId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ChannelCatalogSchema),
})

export const deleteV2UserChannelCatalogsChannelCatalogIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelCatalogId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
})

export const getV2UserChannelCatalogsChannelCatalogIdCategoriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelCatalogId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ChannelCatalogCategoryConfigurationListSchema),
})

export const postV2UserChannelCatalogsChannelCatalogIdCategoriesConfigureHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelCatalogId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ConfigureCategoryRequestSchema),
})

export const postV2UserChannelCatalogsChannelCatalogIdCategoriesDisableMappingHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        channelCatalogId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  })

export const postV2UserChannelCatalogsChannelCatalogIdCategoriesReenableMappingHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        channelCatalogId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  })

export const putV2UserChannelCatalogsChannelCatalogIdColumnMappingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelCatalogId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ChannelCatalogColumnMappingListSchema),
})

export const postV2UserChannelCatalogsChannelCatalogIdDisableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelCatalogId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
})

export const postV2UserChannelCatalogsChannelCatalogIdEnableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelCatalogId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
})

export const getV2UserChannelCatalogsChannelCatalogIdExclusionFiltersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelCatalogId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ExclusionFiltersResponseSchema),
})

export const putV2UserChannelCatalogsChannelCatalogIdExclusionFiltersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelCatalogId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ExclusionFiltersSchema),
})

export const getV2UserChannelCatalogsChannelCatalogIdExportationsCacheHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelCatalogId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ChannelCatalogExportCacheInfoResponseSchema),
})

export const postV2UserChannelCatalogsChannelCatalogIdExportationsCacheClearHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        channelCatalogId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  },
)

export const getV2UserChannelCatalogsChannelCatalogIdExportationsHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelCatalogId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(25),
          Schema.isLessThanOrEqualTo(100),
        ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ChannelCatalogExportationHistorySchema),
})

export const postV2UserChannelCatalogsChannelCatalogIdProductsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelCatalogId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(GetChannelCatalogProductInfoListRequestSchema),
  response: Schema.toStandardSchemaV1(ChannelCatalogProductInfoListSchema),
})

export const getV2UserChannelCatalogsChannelCatalogIdProductsCountersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelCatalogId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ChannelCatalogProductsCountersSchema),
})

export const postV2UserChannelCatalogsChannelCatalogIdProductsExportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelCatalogId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.Literals(['xlsx', 'csv']) })),
  json: Schema.toStandardSchemaV1(GetChannelCatalogProductInfoListRequestSchema),
  response: Schema.toStandardSchemaV1(BeezUPCommonLink3Schema),
})

export const getV2UserChannelCatalogsChannelCatalogIdProductsProductIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelCatalogId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
      productId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ChannelCatalogProductInfoSchema),
})

export const postV2UserChannelCatalogsChannelCatalogIdProductsProductIdDisableHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        channelCatalogId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        productId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  })

export const putV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        channelCatalogId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        productId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(ProductOverridesSchema),
  })

export const getV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesCopyHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        channelCatalogId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        productId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  })

export const postV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesCopyHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        channelCatalogId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        productId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  })

export const deleteV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesChannelColumnIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        channelCatalogId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        productId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        channelColumnId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  })

export const postV2UserChannelCatalogsChannelCatalogIdProductsProductIdReenableHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        channelCatalogId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        productId: Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  })

export const putV2UserChannelCatalogsChannelCatalogIdSettingsCostHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelCatalogId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CostSettingsSchema),
})

export const putV2UserChannelCatalogsChannelCatalogIdSettingsGeneralHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelCatalogId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(GeneralSettingsSchema),
})

export const getV2UserChannelsIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ChannelHeaderSchema)),
})

export const getV2UserChannelsChannelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ChannelInfoSchema),
})

export const getV2UserChannelsChannelIdCategoriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-encoding': Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ChannelRootCategorySchema),
})

export const postV2UserChannelsChannelIdColumnsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-encoding': Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(BeezUPCommonChannelColumnIdSchema)),
  response: Schema.toStandardSchemaV1(Schema.Array(ChannelColumnSchema)),
})

export const getV2UserCustomerIndexHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(CustomerIndexSchema),
})

export const getV2UserCustomerAccountHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(AccountInfoSchema),
})

export const postV2UserCustomerAccountActivateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
      ),
    ),
  ),
})

export const postV2UserCustomerAccountChangeEmailHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ChangeEmailRequestSchema),
})

export const postV2UserCustomerAccountChangePasswordHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ChangePasswordRequestSchema),
})

export const putV2UserCustomerAccountCompanyInfoHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CompanyInfoSchema),
})

export const getV2UserCustomerAccountCreditCardInfoHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(CreditCardInfoResponseSchema),
})

export const putV2UserCustomerAccountCreditCardInfoHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreditCardInfoSchema),
})

export const putV2UserCustomerAccountPersonalInfoHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PersonalInfoSchema),
})

export const getV2UserCustomerAccountProfilePictureInfoHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ProfilePictureInfoResponseSchema),
})

export const putV2UserCustomerAccountProfilePictureInfoHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ProfilePictureInfoSchema),
})

export const postV2UserCustomerAccountResendEmailActivationHandler = defineHandler({})

export const getV2UserCustomerBillingPeriodsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(BillingPeriodListSchema),
})

export const getV2UserCustomerContractsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ContractsSchema),
})

export const postV2UserCustomerContractsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateContractSchema),
  response: Schema.toStandardSchemaV1(CreateContractResponseSchema),
})

export const postV2UserCustomerContractsCurrentDisableAutoRenewalHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TerminateContractSchema),
})

export const postV2UserCustomerContractsCurrentReenableAutoRenewalHandler = defineHandler({})

export const deleteV2UserCustomerContractsNextHandler = defineHandler({})

export const getV2UserCustomerFriendsUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(UserFriendInfoSchema),
})

export const getV2UserCustomerInvoicesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(InvoiceListSchema),
})

export const getV2UserCustomerOffersHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(StandardOffersSchema),
})

export const postV2UserCustomerOffersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(OfferRequestSchema),
  response: Schema.toStandardSchemaV1(OfferSchema),
})

export const postV2UserCustomerSecurityLogoutHandler = defineHandler({})

export const getV2UserCustomerStoresHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(StoreListSchema),
})

export const postV2UserCustomerStoresHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateStoreRequestSchema),
  response: Schema.toStandardSchemaV1(LinksGetStoreLinkSchema),
})

export const getV2UserCustomerStoresStoreIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(StoreSchema),
})

export const deleteV2UserCustomerStoresStoreIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
})

export const patchV2UserCustomerStoresStoreIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateStoreRequestSchema),
})

export const getV2UserCustomerStoresStoreIdAlertsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(StoreAlertsSchema),
})

export const postV2UserCustomerStoresStoreIdAlertsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SaveStoreAlertsRequestSchema),
})

export const getV2UserCustomerStoresStoreIdRightsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(FunctionalityRightInfoSchema)),
})

export const getV2UserCustomerStoresStoreIdSharesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(StoreSharesSchema),
})

export const postV2UserCustomerStoresStoreIdSharesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(FriendEmailSchema),
})

export const deleteV2UserCustomerStoresStoreIdSharesUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
      userId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
})

export const getV2UserCustomerZendeskTokenHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ZendeskTokenSchema),
})

export const getV2UserLegacyTrackingChannelCatalogsIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(LegacyTrackingChannelCatalogListSchema),
})

export const getV2UserLegacyTrackingChannelCatalogsChannelCatalogIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelCatalogId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(LegacyTrackingChannelCatalogSchema),
})

export const postV2UserLegacyTrackingChannelCatalogsChannelCatalogIdMigrateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelCatalogId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
})

export const getV2UserLovIndexHandler = defineHandler({
  response: Schema.toStandardSchemaV1(UserLovIndexSchema),
})

export const getV2UserLovListNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ listName: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'if-none-match': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserListOfValuesResponseSchema),
})

export const getV2UserMarketplacesChannelcatalogsIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(MarketplaceChannelCatalogListSchema),
})

export const getV2UserMarketplacesChannelcatalogsPublicationsMarketplaceTechnicalCodeAccountIdHistoryHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        marketplaceTechnicalCode: Schema.String,
        accountId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        channelCatalogId: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        ),
        count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(10),
            Schema.isLessThanOrEqualTo(100),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
        publicationTypes: Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(AccountPublicationsSchema),
  })

export const postV2UserMarketplacesChannelcatalogsPublicationsMarketplaceTechnicalCodeAccountIdPublishHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        marketplaceTechnicalCode: Schema.String,
        accountId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      }),
    ),
    json: Schema.toStandardSchemaV1(PublishCatalogToMarketplaceRequestSchema),
  })

export const getV2UserMarketplacesChannelcatalogsChannelCatalogIdPropertiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelCatalogId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      redirectionPageUrl: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ChannelCatalogMarketplacePropertiesSchema),
})

export const getV2UserMarketplacesChannelcatalogsChannelCatalogIdSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelCatalogId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ChannelCatalogMarketplaceSettingsSchema),
})

export const postV2UserMarketplacesChannelcatalogsChannelCatalogIdSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelCatalogId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SetChannelCatalogMarketplaceSettingsRequestSchema),
})

export const getV2UserMarketplacesOrdersIndexHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(OrderIndexSchema),
})

export const getV2UserMarketplacesOrdersAutomaticTransitionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(AutomaticTransitionInfoListSchema),
})

export const postV2UserMarketplacesOrdersAutomaticTransitionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ConfigureAutomaticTransitionRequestSchema),
})

export const postV2UserMarketplacesOrdersBatchesChangeOrdersChangeOrderTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ changeOrderType: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      userName: Schema.String,
      testMode: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  json: Schema.toStandardSchemaV1(ChangeOrderListRequestSchema),
  response: Schema.toStandardSchemaV1(BatchOrderOperationResponseSchema),
})

export const postV2UserMarketplacesOrdersBatchesClearMerchantOrderInfosHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ClearMerchantOrderInfoListRequestSchema),
  response: Schema.toStandardSchemaV1(BatchOrderOperationResponseSchema),
})

export const postV2UserMarketplacesOrdersBatchesSetMerchantOrderInfosHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SetMerchantOrderInfoListRequestSchema),
  response: Schema.toStandardSchemaV1(BatchOrderOperationResponseSchema),
})

export const getV2UserMarketplacesOrdersExportationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(25),
          Schema.isLessThanOrEqualTo(100),
        ),
      storeId: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(OrderExportationsSchema),
})

export const postV2UserMarketplacesOrdersExportationsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ExportOrderListRequestSchema),
})

export const postV2UserMarketplacesOrdersHarvestHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      ),
    }),
  ),
})

export const postV2UserMarketplacesOrdersInvoicesGenerateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ userName: Schema.String })),
  json: Schema.toStandardSchemaV1(GenerateBatchOrderInvoiceRequestSchema),
  response: Schema.toStandardSchemaV1(GenerateBatchOrderInvoiceResponseSchema),
})

export const postV2UserMarketplacesOrdersInvoicesGetPdfInvoiceHandler = defineHandler({
  json: Schema.toStandardSchemaV1(GetOrderInvoicePdfFromHtmlInvoiceUrlRequestSchema),
})

export const getV2UserMarketplacesOrdersInvoicesSettingsDesignHandler = defineHandler({
  response: Schema.toStandardSchemaV1(OrderInvoiceDesignSettingsSchema),
})

export const putV2UserMarketplacesOrdersInvoicesSettingsDesignHandler = defineHandler({
  json: Schema.toStandardSchemaV1(OrderInvoiceDesignSettingsSchema),
})

export const postV2UserMarketplacesOrdersInvoicesSettingsDesignPreviewHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'accept-encoding': Schema.String })),
  json: Schema.toStandardSchemaV1(OrderInvoiceDesignSettingsSchema),
  response: Schema.toStandardSchemaV1(GetOrderInvoiceDesignPreviewResponseSchema),
})

export const getV2UserMarketplacesOrdersInvoicesSettingsGeneralHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GetOrderInvoiceGeneralSettingsResponseSchema),
})

export const putV2UserMarketplacesOrdersInvoicesSettingsGeneralHandler = defineHandler({
  json: Schema.toStandardSchemaV1(OrderInvoiceGeneralSettingsSchema),
})

export const postV2UserMarketplacesOrdersInvoicesMarketplaceTechnicalCodeAccountIdBeezUPOrderUUIDGenerateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        marketplaceTechnicalCode: Schema.String,
        accountId: Schema.String,
        beezUPOrderUUID: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(Schema.Struct({ userName: Schema.String })),
    json: Schema.toStandardSchemaV1(GenerateOrderInvoiceRequestSchema),
  })

export const postV2UserMarketplacesOrdersInvoicesMarketplaceTechnicalCodeAccountIdBeezUPOrderUUIDPreviewHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        marketplaceTechnicalCode: Schema.String,
        accountId: Schema.String,
        beezUPOrderUUID: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(Schema.Struct({ 'accept-encoding': Schema.String })),
    json: Schema.toStandardSchemaV1(PreviewOrderInvoiceRequestSchema),
    response: Schema.toStandardSchemaV1(PreviewOrderInvoiceResponseSchema),
  })

export const postV2UserMarketplacesOrdersListFullHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-encoding': Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(OrderListRequestSchema),
  response: Schema.toStandardSchemaV1(OrderListFullSchema),
})

export const postV2UserMarketplacesOrdersListLightHandler = defineHandler({
  json: Schema.toStandardSchemaV1(OrderListRequestSchema),
  response: Schema.toStandardSchemaV1(OrderListLightSchema),
})

export const getV2UserMarketplacesOrdersStatusHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(AccountSynchronizationListSchema),
})

export const getV2UserMarketplacesOrdersSubscriptionsIndexHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(SubscriptionIndexSchema)),
})

export const getV2UserMarketplacesOrdersSubscriptionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(SubscriptionIndexSchema),
})

export const postV2UserMarketplacesOrdersSubscriptionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateSubscriptionRequestSchema),
})

export const deleteV2UserMarketplacesOrdersSubscriptionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postV2UserMarketplacesOrdersSubscriptionsIdActivateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(ActivateSubscriptionRequestSchema),
})

export const postV2UserMarketplacesOrdersSubscriptionsIdDeactivateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getV2UserMarketplacesOrdersSubscriptionsIdReportingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SubscriptionPushReportingSchema)),
})

export const postV2UserMarketplacesOrdersSubscriptionsIdRetryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        marketplaceTechnicalCode: Schema.String,
        accountId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        beezUPOrderId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
    ),
    response: Schema.toStandardSchemaV1(OrderSchema),
  })

export const headV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        marketplaceTechnicalCode: Schema.String,
        accountId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        beezUPOrderId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
    ),
  })

export const postV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdClearMerchantOrderInfoHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        marketplaceTechnicalCode: Schema.String,
        accountId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        beezUPOrderId: Schema.String.check(Schema.isUUID()),
      }),
    ),
  })

export const postV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdHarvestHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        marketplaceTechnicalCode: Schema.String,
        accountId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        beezUPOrderId: Schema.String.check(Schema.isUUID()),
      }),
    ),
  })

export const getV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        marketplaceTechnicalCode: Schema.String,
        accountId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        beezUPOrderId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
    ),
    response: Schema.toStandardSchemaV1(OrderHistorySchema),
  })

export const postV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdSetMerchantOrderInfoHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        marketplaceTechnicalCode: Schema.String,
        accountId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        beezUPOrderId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    json: Schema.toStandardSchemaV1(SetMerchantOrderInfoRequestSchema),
  })

export const postV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdChangeOrderTypeHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        marketplaceTechnicalCode: Schema.String,
        accountId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        beezUPOrderId: Schema.String.check(Schema.isUUID()),
        changeOrderType: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        userName: Schema.String,
        testMode: Schema.String.check(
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
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      }),
    ),
    header: Schema.toStandardSchemaV1(Schema.Struct({ 'if-match': Schema.String })),
    json: Schema.toStandardSchemaV1(ChangeOrderRequestSchema),
  })
