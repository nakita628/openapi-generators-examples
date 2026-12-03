import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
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

export const BeezUPCommonProductColumnFilterOperatorNameSchema = Type.String({
  ref: 'BeezUP.Common.ProductColumnFilterOperatorName',
  description: 'Indicate the operator you want to make on the columnId',
})

export type BeezUPCommonProductColumnFilterOperatorName = Static<
  typeof BeezUPCommonProductColumnFilterOperatorNameSchema
>

export const BeezUPCommonAdditionalProductFiltersValueSchema = Type.Object(
  {
    operatorName: Type.Optional(BeezUPCommonProductColumnFilterOperatorNameSchema),
    values: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Must be null if the operator is "IsNull" or "IsNotNull".\nCan contains multiple value in case of "InList" operator. Otherwise a single value is expected.\n',
        examples: [['My value']],
      }),
    ),
  },
  {
    ref: 'BeezUP.Common.AdditionalProductFiltersValue',
    examples: [
      { '672644c7-5bd0-4e25-88c1-1f732bda5e4c': { operatorName: 'GreaterTo', values: ['100'] } },
    ],
  },
)

export type BeezUPCommonAdditionalProductFiltersValue = Static<
  typeof BeezUPCommonAdditionalProductFiltersValueSchema
>

export const BeezUPCommonAdditionalProductFiltersSchema = Type.Record(
  Type.String(),
  BeezUPCommonAdditionalProductFiltersValueSchema,
  {
    ref: 'BeezUP.Common.AdditionalProductFilters',
    description:
      "Describe a filter on a product's column.\nThe key is the column identifier of your catalog or a custom column.\n",
  },
)

export type BeezUPCommonAdditionalProductFilters = Static<
  typeof BeezUPCommonAdditionalProductFiltersSchema
>

export const BeezUPCommonApiSettingsStatusSchema = Type.Union(
  [Type.Literal('warning'), Type.Literal('success'), Type.Literal('failed')],
  { ref: 'BeezUP.Common.ApiSettingsStatus', examples: ['success'] },
)

export type BeezUPCommonApiSettingsStatus = Static<typeof BeezUPCommonApiSettingsStatusSchema>

export const BeezUPCommonBeezUPColumnNameSchema = Type.String({
  ref: 'BeezUP.Common.BeezUPColumnName',
  description: 'The BeezUP column name',
  examples: ['CategoryFirstLevel'],
})

export type BeezUPCommonBeezUPColumnName = Static<typeof BeezUPCommonBeezUPColumnNameSchema>

export const BeezUPCommonCatalogCategoryFilterSchema = Type.Object(
  {
    categoryPath: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Indicates on which catalog category path you want to make the filter',
        examples: [['Maison', 'Chambre']],
      }),
    ),
  },
  { ref: 'BeezUP.Common.CatalogCategoryFilter' },
)

export type BeezUPCommonCatalogCategoryFilter = Static<
  typeof BeezUPCommonCatalogCategoryFilterSchema
>

export const BeezUPCommonCatalogCategoryIdSchema = Type.String({
  ref: 'BeezUP.Common.CatalogCategoryId',
  description: 'The catalog category identifier',
  examples: ['81a058a6-0451-4b79-84ef-94c58d0ed4ac'],
})

export type BeezUPCommonCatalogCategoryId = Static<typeof BeezUPCommonCatalogCategoryIdSchema>

export const BeezUPCommonCatalogCategoryPathSchema = Type.Array(Type.String(), {
  ref: 'BeezUP.Common.CatalogCategoryPath',
  description: 'The catalog category path',
  examples: [['Vêtements', 'Femmes', 'Chaussures']],
})

export type BeezUPCommonCatalogCategoryPath = Static<typeof BeezUPCommonCatalogCategoryPathSchema>

export const BeezUPCommonCatalogColumnIdSchema = Type.String({
  ref: 'BeezUP.Common.CatalogColumnId',
  description: 'The catalog column identifier (catalog or custom column)',
  examples: ['bea7c21e-948b-4ac3-9ffd-4396e62c4163'],
})

export type BeezUPCommonCatalogColumnId = Static<typeof BeezUPCommonCatalogColumnIdSchema>

export const BeezUPCommonCatalogColumnUserNameSchema = Type.String({
  ref: 'BeezUP.Common.CatalogColumnUserName',
  description: 'The catalog column named by the user (catalog or custom column)',
  examples: ['My title'],
})

export type BeezUPCommonCatalogColumnUserName = Static<
  typeof BeezUPCommonCatalogColumnUserNameSchema
>

export const BeezUPCommonChannelIdSchema = Type.String({
  ref: 'BeezUP.Common.ChannelId',
  description: 'The channel identifier',
  examples: ['2dc136a7-0d3d-4cc9-a825-a28a42c53e28'],
})

export type BeezUPCommonChannelId = Static<typeof BeezUPCommonChannelIdSchema>

export const BeezUPCommonHttpUrlSchema = Type.String({
  ref: 'BeezUP.Common.HttpUrl',
  pattern: '^(https?:\\/\\/)?([\\da-z\\.-]+)\\.([a-z\\.]{2,6})([\\/\\w \\.-]*)*\\/?$',
  description:
    'The URL <a href="https://en.wikipedia.org/wiki/URL">https://en.wikipedia.org/wiki/URL</a>',
  examples: ['http://www.mydomain.com'],
})

export type BeezUPCommonHttpUrl = Static<typeof BeezUPCommonHttpUrlSchema>

export const BeezUPCommonChannelNameSchema = Type.String({
  ref: 'BeezUP.Common.ChannelName',
  description: 'The channel name',
  examples: ['Amazon FRA'],
})

export type BeezUPCommonChannelName = Static<typeof BeezUPCommonChannelNameSchema>

export const BeezUPCommonChannelBasicInfoSchema = Type.Object(
  {
    channelId: BeezUPCommonChannelIdSchema,
    channelImageUrl: BeezUPCommonHttpUrlSchema,
    channelName: BeezUPCommonChannelNameSchema,
  },
  { ref: 'BeezUP.Common.ChannelBasicInfo', description: 'The basic info related to a channel' },
)

export type BeezUPCommonChannelBasicInfo = Static<typeof BeezUPCommonChannelBasicInfoSchema>

export const BeezUPCommonChannelCatalogIdSchema = Type.String({
  ref: 'BeezUP.Common.ChannelCatalogId',
  description: 'The channel catalog identifier',
  examples: ['6d6b04de-406b-4539-8e7e-bf3e8da5dfb0'],
})

export type BeezUPCommonChannelCatalogId = Static<typeof BeezUPCommonChannelCatalogIdSchema>

export const BeezUPCommonChannelCategoryFilterSchema = Type.Object(
  {
    categoryPath: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Indicates on which channel category path you want to make the filter',
        examples: [['Home', 'Bedroom']],
      }),
    ),
  },
  { ref: 'BeezUP.Common.ChannelCategoryFilter' },
)

export type BeezUPCommonChannelCategoryFilter = Static<
  typeof BeezUPCommonChannelCategoryFilterSchema
>

export const BeezUPCommonChannelCategoryIdSchema = Type.String({
  ref: 'BeezUP.Common.ChannelCategoryId',
  examples: ['24f508da-a069-4467-b9d3-15baebe9bac7'],
})

export type BeezUPCommonChannelCategoryId = Static<typeof BeezUPCommonChannelCategoryIdSchema>

export const BeezUPCommonChannelCategoryPathSchema = Type.Array(Type.String(), {
  ref: 'BeezUP.Common.ChannelCategoryPath',
  description: 'The channel category path',
  examples: [['Clothing', 'Women', 'Shoes']],
})

export type BeezUPCommonChannelCategoryPath = Static<typeof BeezUPCommonChannelCategoryPathSchema>

export const BeezUPCommonChannelColumnIdSchema = Type.String({
  ref: 'BeezUP.Common.ChannelColumnId',
  description: 'The channel column identifier',
  examples: ['8a76f06a-fefc-4c0d-bcfe-b210f1482977'],
})

export type BeezUPCommonChannelColumnId = Static<typeof BeezUPCommonChannelColumnIdSchema>

export const BeezUPCommonChannelColumnNameSchema = Type.String({
  ref: 'BeezUP.Common.ChannelColumnName',
  description: 'The channel column name',
  examples: ['NAME'],
})

export type BeezUPCommonChannelColumnName = Static<typeof BeezUPCommonChannelColumnNameSchema>

export const BeezUPCommonColumnDataTypeSchema = Type.Optional(
  Type.Union(
    [
      Type.Literal('String'),
      Type.Literal('Url'),
      Type.Literal('Text'),
      Type.Literal('Decimal'),
      Type.Literal('DateTime'),
      Type.Literal('Int'),
      Type.Literal('SpecialInt'),
      Type.Literal('InStock'),
      Type.Literal('Unknown'),
      Type.Literal('ImageUrl'),
    ],
    {
      ref: 'BeezUP.Common.ColumnDataType',
      description: 'Data type of the column, will be used for parsing and for consolidation proces',
      examples: ['String'],
      default: 'String',
    },
  ),
)

export type BeezUPCommonColumnDataType = Static<typeof BeezUPCommonColumnDataTypeSchema>

export const BeezUPCommonColumnImportanceSchema = Type.Optional(
  Type.Union([Type.Literal('Required'), Type.Literal('Recommended'), Type.Literal('Optional')], {
    ref: 'BeezUP.Common.ColumnImportance',
    description: 'Importance of the column',
    examples: ['Required'],
    default: 'Optional',
  }),
)

export type BeezUPCommonColumnImportance = Static<typeof BeezUPCommonColumnImportanceSchema>

export const BeezUPCommonCountryIsoCodeAlpha3Schema = Type.String({
  ref: 'BeezUP.Common.CountryIsoCodeAlpha3',
  description:
    'The country iso code alpha 3 <a href="https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3">(ISO 3166-1_alpha-3)</a>',
  examples: ['FRA'],
})

export type BeezUPCommonCountryIsoCodeAlpha3 = Static<typeof BeezUPCommonCountryIsoCodeAlpha3Schema>

export const BeezUPCommonCurrencyCodeSchema = Type.String({
  ref: 'BeezUP.Common.CurrencyCode',
  description:
    'The currency code <a href="https://en.wikipedia.org/wiki/ISO_4217">(ISO 4217)</a>\n',
  examples: ['EUR'],
})

export type BeezUPCommonCurrencyCode = Static<typeof BeezUPCommonCurrencyCodeSchema>

export const BeezUPCommonDocUrlSchema = Type.String({
  ref: 'BeezUP.Common.DocUrl',
  format: 'uri',
  description: 'The documentation related to this operation.',
  examples: ['https://api-docs.beezup.com/#operation/EnableChannelCatalog'],
})

export type BeezUPCommonDocUrl = Static<typeof BeezUPCommonDocUrlSchema>

export const BeezUPCommonEmailSchema = Type.String({
  ref: 'BeezUP.Common.Email',
  format: 'email',
  pattern: '^([a-zA-Z0-9_\\-\\.]+)@([a-zA-Z0-9_\\-\\.]+)\\.([a-zA-Z]{2,5})$',
  description: 'The email',
  examples: ['paulsimon@mysupercompany.com'],
})

export type BeezUPCommonEmail = Static<typeof BeezUPCommonEmailSchema>

export const BeezUPCommonUserErrorMessageSchema = Type.Object(
  {
    arguments: Type.Optional(
      Type.Array(
        Type.Object({
          name: Type.String({
            description: 'The key of the parameter',
            examples: ['currentCatalogImportationId'],
          }),
          value: Type.Object(
            {},
            { description: 'The value of the parameter. Depending to the type.' },
          ),
        }),
        { description: 'a dictionary string/object' },
      ),
    ),
    code: Type.String({
      description: "the error code. The error code can be a pattern containing the argument's name",
      examples: ['CatalogImportationAlreadyInProgress(ExecutionId currentCatalogImportationId)'],
    }),
    cultureName: Type.Optional(
      Type.String({
        description: 'If the error is translated, the culture name will be indicated',
        examples: ['en'],
      }),
    ),
    docUrl: Type.Optional(BeezUPCommonDocUrlSchema),
    message: Type.String({
      description: 'The error message',
      examples: [
        'There is already an importation in progress: b24d0dd8-a561-478a-9b26-34f573f03527\n',
      ],
    }),
  },
  { ref: 'BeezUP.Common.UserErrorMessage' },
)

export type BeezUPCommonUserErrorMessage = Static<typeof BeezUPCommonUserErrorMessageSchema>

export const BeezUPCommonErrorResponseMessageSchema = Type.Object(
  { errors: Type.Array(BeezUPCommonUserErrorMessageSchema) },
  { ref: 'BeezUP.Common.ErrorResponseMessage' },
)

export type BeezUPCommonErrorResponseMessage = Static<typeof BeezUPCommonErrorResponseMessageSchema>

export const BeezUPCommonExceptionDetailSchema = Type.Object(
  {
    helpLink: Type.Optional(Type.String()),
    message: Type.Optional(Type.String()),
    stackTrace: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
  },
  { ref: 'BeezUP.Common.ExceptionDetail' },
)

export type BeezUPCommonExceptionDetail = Static<typeof BeezUPCommonExceptionDetailSchema>

export const BeezUPCommonErrorSummarySchema = Type.Object(
  {
    errorArguments: Type.Optional(Type.Record(Type.String(), Type.String())),
    errorCode: Type.Optional(Type.String()),
    errorGuid: Type.Optional(Type.String({ format: 'uuid' })),
    errorMessage: Type.Optional(Type.String()),
    exceptionDetail: Type.Optional(BeezUPCommonExceptionDetailSchema),
    objectName: Type.Optional(Type.String()),
    propertyName: Type.Optional(Type.String()),
    propertyValue: Type.Optional(Type.String()),
    source: Type.Optional(Type.String()),
    technicalErrorMessage: Type.Optional(Type.String()),
    utcDate: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'BeezUP.Common.ErrorSummary' },
)

export type BeezUPCommonErrorSummary = Static<typeof BeezUPCommonErrorSummarySchema>

export const BeezUPCommonHrefSchema = Type.String({
  ref: 'BeezUP.Common.Href',
  description: 'Indicate the relative uri for this link',
  examples: ['/v2/marketplaces/orders/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}'],
})

export type BeezUPCommonHref = Static<typeof BeezUPCommonHrefSchema>

export const BeezUPCommonHttpMethodSchema = Type.Optional(
  Type.Union(
    [
      Type.Literal('GET'),
      Type.Literal('POST'),
      Type.Literal('PATCH'),
      Type.Literal('DELETE'),
      Type.Literal('PUT'),
      Type.Literal('HEAD'),
    ],
    {
      ref: 'BeezUP.Common.HttpMethod',
      description: 'Indicate the http method to use on this link',
      examples: ['GET'],
      default: 'GET',
    },
  ),
)

export type BeezUPCommonHttpMethod = Static<typeof BeezUPCommonHttpMethodSchema>

export const BeezUPCommonInfoSummarySchema = Type.Object(
  {
    informationArguments: Type.Optional(Type.Record(Type.String(), Type.String())),
    informationCode: Type.Optional(Type.String()),
    informationMessage: Type.Optional(Type.String()),
    objectName: Type.Optional(Type.String()),
    propertyName: Type.Optional(Type.String()),
    propertyValue: Type.Optional(Type.String()),
  },
  { ref: 'BeezUP.Common.InfoSummary' },
)

export type BeezUPCommonInfoSummary = Static<typeof BeezUPCommonInfoSummarySchema>

export const BeezUPCommonSuccessSummarySchema = Type.Object(
  {
    objectName: Type.Optional(Type.String()),
    propertyName: Type.Optional(Type.String()),
    propertyValue: Type.Optional(Type.String()),
    successArguments: Type.Optional(Type.Record(Type.String(), Type.String())),
    successCode: Type.Optional(Type.String()),
    successMessage: Type.Optional(Type.String()),
  },
  { ref: 'BeezUP.Common.SuccessSummary' },
)

export type BeezUPCommonSuccessSummary = Static<typeof BeezUPCommonSuccessSummarySchema>

export const BeezUPCommonWarningSummarySchema = Type.Object(
  {
    technicalErrorMessage: Type.Optional(Type.String()),
    warningArguments: Type.Optional(Type.Record(Type.String(), Type.String())),
    warningCode: Type.Optional(Type.String()),
    warningMessage: Type.Optional(Type.String()),
  },
  { ref: 'BeezUP.Common.WarningSummary' },
)

export type BeezUPCommonWarningSummary = Static<typeof BeezUPCommonWarningSummarySchema>

export const BeezUPCommonInfoSummariesSchema = Type.Object(
  {
    errors: Type.Optional(Type.Array(BeezUPCommonErrorSummarySchema)),
    informations: Type.Optional(Type.Array(BeezUPCommonInfoSummarySchema)),
    successes: Type.Optional(Type.Array(BeezUPCommonSuccessSummarySchema)),
    warnings: Type.Optional(Type.Array(BeezUPCommonWarningSummarySchema)),
  },
  { ref: 'BeezUP.Common.InfoSummaries' },
)

export type BeezUPCommonInfoSummaries = Static<typeof BeezUPCommonInfoSummariesSchema>

export const BeezUPCommonLOVLink3Schema = Type.Object(
  {
    href: Type.String({
      format: 'uri',
      description: 'Indicate the uri to the list of value',
      examples: ['/v2/public/Go2CultureName'],
    }),
    method: Type.Optional(BeezUPCommonHttpMethodSchema),
  },
  {
    ref: 'BeezUP.Common.LOVLink3',
    description: 'Describe the way you have to follow to get access to the LOV',
  },
)

export type BeezUPCommonLOVLink3 = Static<typeof BeezUPCommonLOVLink3Schema>

export const BeezUPCommonOperationIdSchema = Type.String({
  ref: 'BeezUP.Common.OperationId',
  description: 'The operationId to call.',
  examples: ['GetOrder'],
})

export type BeezUPCommonOperationId = Static<typeof BeezUPCommonOperationIdSchema>

export const BeezUPCommonParameterInSchema = Type.Union(
  [Type.Literal('path'), Type.Literal('header'), Type.Literal('query'), Type.Literal('body')],
  {
    ref: 'BeezUP.Common.ParameterIn',
    description:
      '* path: if the parameter must be pass in the path uri\n* header: if the parameter must be passed in http header\n* query: if the parameter must be passed in querystring\n* body: if the paramter must be passed in the body\n',
    examples: ['path'],
  },
)

export type BeezUPCommonParameterIn = Static<typeof BeezUPCommonParameterInSchema>

export const BeezUPCommonParameterTypeSchema = Type.Optional(
  Type.Union(
    [
      Type.Literal('string'),
      Type.Literal('integer'),
      Type.Literal('number'),
      Type.Literal('boolean'),
      Type.Literal('object'),
      Type.Literal('array'),
      Type.Literal('date'),
      Type.Literal('date-time'),
    ],
    {
      ref: 'BeezUP.Common.ParameterType',
      description: 'The value type of the parameter',
      examples: ['string'],
      default: 'string',
    },
  ),
)

export type BeezUPCommonParameterType = Static<typeof BeezUPCommonParameterTypeSchema>

export const BeezUPCommonLinkParameterProperty3Schema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'description of the parameter',
        examples: ['the store identifier'],
      }),
    ),
    label: Type.Optional(
      Type.String({
        description:
          'The label corresponding to the link parameter property. This label is automatically translated based on the Accept-Language http header.',
        examples: ['The translated label'],
      }),
    ),
    lovLink: Type.Optional(BeezUPCommonLOVLink3Schema),
    lovRequired: Type.Optional(
      Type.Boolean({
        description:
          "If true, you MUST use indicate a value from the list of values otherwise it's a freetext",
        examples: ['true'],
      }),
    ),
    required: Type.Optional(Type.Boolean({ examples: ['true'] })),
    schema: Type.Optional(
      Type.String({ description: 'schema of the parameter', examples: ['orderListRequest'] }),
    ),
    type: BeezUPCommonParameterTypeSchema,
    value: Type.Optional(
      Type.Object(
        {},
        { description: 'The value of the parameter. It can be an integer a string or an object.' },
      ),
    ),
  },
  { ref: 'BeezUP.Common.LinkParameterProperty3' },
)

export type BeezUPCommonLinkParameterProperty3 = Static<
  typeof BeezUPCommonLinkParameterProperty3Schema
>

export const BeezUPCommonLinkParameter3Schema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'description of the parameter',
        examples: ['the store identifier'],
      }),
    ),
    in: BeezUPCommonParameterInSchema,
    label: Type.Optional(
      Type.String({
        description:
          'The label corresponding to the link parameter. This label is automatically translated based on the Accept-Language http header.',
        examples: ['The translated label'],
      }),
    ),
    lovLink: Type.Optional(BeezUPCommonLOVLink3Schema),
    lovRequired: Type.Optional(
      Type.Boolean({
        description:
          "If true, you MUST indicate a value from the list of values otherwise it's a freetext",
        examples: ['true'],
      }),
    ),
    properties: Type.Optional(
      Type.Record(Type.String(), BeezUPCommonLinkParameterProperty3Schema, {
        description:
          'If the parameter is an object with flexible properties (additionProperties/dictionary), we will describe the properties of the object.',
        examples: [{ shipOrder: { type: 'string' } }],
      }),
    ),
    required: Type.Optional(Type.Boolean({ examples: ['true'], default: false })),
    schema: Type.Optional(
      Type.String({ description: 'schema of the parameter', examples: ['orderListRequest'] }),
    ),
    type: Type.Optional(BeezUPCommonParameterTypeSchema),
    value: Type.Optional(
      Type.Object(
        {},
        { description: 'The value of the parameter. It can be an integer a string or an object.' },
      ),
    ),
  },
  { ref: 'BeezUP.Common.LinkParameter3' },
)

export type BeezUPCommonLinkParameter3 = Static<typeof BeezUPCommonLinkParameter3Schema>

export const BeezUPCommonLink3Schema = Type.Object(
  {
    allOptionalParamsProvided: Type.Optional(
      Type.Boolean({ description: 'indicates whether all optionals params have been provided' }),
    ),
    allRequiredParamsProvided: Type.Optional(
      Type.Boolean({ description: 'indicates whether all required params have been provided' }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'The description of the link',
        examples: ['This is a description link'],
      }),
    ),
    docUrl: Type.Optional(BeezUPCommonDocUrlSchema),
    href: BeezUPCommonHrefSchema,
    info: Type.Optional(BeezUPCommonInfoSummariesSchema),
    label: Type.Optional(
      Type.String({
        description:
          'The label corresponding to the link. This label is automatically translated based on the Accept-Language http header.',
        examples: ['The translated label'],
      }),
    ),
    method: Type.Optional(BeezUPCommonHttpMethodSchema),
    operationId: Type.Optional(BeezUPCommonOperationIdSchema),
    parameters: Type.Optional(Type.Record(Type.String(), BeezUPCommonLinkParameter3Schema)),
    urlTemplated: Type.Optional(
      Type.Boolean({ description: 'indicates whether the href is templated or not' }),
    ),
  },
  { ref: 'BeezUP.Common.Link3' },
)

export type BeezUPCommonLink3 = Static<typeof BeezUPCommonLink3Schema>

export const BeezUPCommonListOfValueItemSchema = Type.Object(
  {
    codeIdentifier: Type.String({ examples: ['FRA'] }),
    intIdentifier: Type.Integer({ examples: ['1'] }),
    position: Type.Optional(Type.Integer({ examples: ['1'] })),
    translationText: Type.Optional(Type.String({ examples: ['France'] })),
  },
  { ref: 'BeezUP.Common.ListOfValueItem', description: 'This object is used by LOV apis' },
)

export type BeezUPCommonListOfValueItem = Static<typeof BeezUPCommonListOfValueItemSchema>

export const BeezUPCommonMarketplaceAccountIdSchema = Type.Integer({
  ref: 'BeezUP.Common.MarketplaceAccountId',
  description:
    'The marketplace account identifier in BeezUP. This account identifier is based on your api settings.',
  examples: ['1234'],
})

export type BeezUPCommonMarketplaceAccountId = Static<typeof BeezUPCommonMarketplaceAccountIdSchema>

export const BeezUPCommonMarketplaceBusinessCodeSchema = Type.String({
  ref: 'BeezUP.Common.MarketplaceBusinessCode',
  description:
    'In an marketplace technical code like CDiscount you can have several marketplaces like GO SPORT, etc. We identify them by a business code.',
  examples: ['GOSPORT'],
})

export type BeezUPCommonMarketplaceBusinessCode = Static<
  typeof BeezUPCommonMarketplaceBusinessCodeSchema
>

export const BeezUPCommonMarketplaceTechnicalCodeSchema = Type.String({
  ref: 'BeezUP.Common.MarketplaceTechnicalCode',
  description: 'The technical code of the marketplace.',
  examples: ['Amazon'],
})

export type BeezUPCommonMarketplaceTechnicalCode = Static<
  typeof BeezUPCommonMarketplaceTechnicalCodeSchema
>

export const BeezUPCommonPageNumberSchema = Type.Optional(
  Type.Integer({
    ref: 'BeezUP.Common.PageNumber',
    minimum: 1,
    description: 'Indicates the page number',
    examples: ['1'],
    default: 1,
  }),
)

export type BeezUPCommonPageNumber = Static<typeof BeezUPCommonPageNumberSchema>

export const BeezUPCommonPageSizeSchema = Type.Optional(
  Type.Integer({
    ref: 'BeezUP.Common.PageSize',
    minimum: 25,
    maximum: 100,
    description: 'Indicate the item count per page',
    examples: ['100'],
    default: 100,
  }),
)

export type BeezUPCommonPageSize = Static<typeof BeezUPCommonPageSizeSchema>

export const BeezUPCommonPaginationResultLinksSchema = Type.Object(
  {
    first: BeezUPCommonLink3Schema,
    last: BeezUPCommonLink3Schema,
    next: Type.Optional(BeezUPCommonLink3Schema),
    previous: Type.Optional(BeezUPCommonLink3Schema),
  },
  {
    ref: 'BeezUP.Common.PaginationResultLinks',
    description: "The navigation links 'first', 'last', 'next', 'previous'",
  },
)

export type BeezUPCommonPaginationResultLinks = Static<
  typeof BeezUPCommonPaginationResultLinksSchema
>

export const BeezUPCommonPaginationResultSchema = Type.Object(
  {
    entryCount: Type.Integer({
      minimum: 0,
      description: 'The entry count currently returned',
      examples: ['25'],
    }),
    links: BeezUPCommonPaginationResultLinksSchema,
    pageCount: Type.Integer({ minimum: 0, description: 'The page count', examples: ['38'] }),
    totalEntryCount: Type.Integer({
      minimum: 0,
      description: 'The total entry count',
      examples: ['943'],
    }),
  },
  {
    ref: 'BeezUP.Common.PaginationResult',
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
  },
)

export type BeezUPCommonPaginationResult = Static<typeof BeezUPCommonPaginationResultSchema>

export const BeezUPCommonProductBasicInfoSchema = Type.Object(
  {
    productExists: Type.Boolean({
      description: 'Indicates if the product still exists in your catalog',
      examples: ['true'],
    }),
    productId: Type.String({
      description: 'The product identifier',
      examples: ['00000000-0000-0000-0000-000000000000'],
    }),
    productImageUrl: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'The product image Url',
        examples: [
          'http://i2.cdscdn.com/pdt2/3/9/0/1/550x550/hai6901018043390/rw/haier-b20fwrss-refrigerateur-americain.jpg',
        ],
      }),
    ),
    productSku: Type.String({ description: 'The product SKU', examples: ['SKU1234'] }),
    productTitle: Type.String({ description: 'The product tile', examples: ['My supert product'] }),
  },
  {
    ref: 'BeezUP.Common.ProductBasicInfo',
    description: 'The basic information related to a product',
  },
)

export type BeezUPCommonProductBasicInfo = Static<typeof BeezUPCommonProductBasicInfoSchema>

export const BeezUPCommonProductIdSchema = Type.String({
  ref: 'BeezUP.Common.ProductId',
  description: 'The product identifier',
  examples: ['578419df-1bbf-41a6-96fa-862e42182b67'],
})

export type BeezUPCommonProductId = Static<typeof BeezUPCommonProductIdSchema>

export const BeezUPCommonStoreIdSchema = Type.String({
  ref: 'BeezUP.Common.StoreId',
  description: 'The store identifier',
  examples: ['64f43358-63a1-47f7-97ec-0301fc39956b'],
})

export type BeezUPCommonStoreId = Static<typeof BeezUPCommonStoreIdSchema>

export const BeezUPCommonUserIdSchema = Type.String({
  ref: 'BeezUP.Common.UserId',
  description: 'The user identifier',
  examples: ['8a7fbdec-9e71-472e-9974-27d5c1d57cf8'],
})

export type BeezUPCommonUserId = Static<typeof BeezUPCommonUserIdSchema>

export const HttpMethodSchema = Type.Optional(
  Type.Union(
    [
      Type.Literal('GET'),
      Type.Literal('POST'),
      Type.Literal('PATCH'),
      Type.Literal('DELETE'),
      Type.Literal('PUT'),
      Type.Literal('HEAD'),
    ],
    {
      ref: 'httpMethod',
      description: 'Indicate the http method to use on this link',
      examples: ['GET'],
      default: 'GET',
    },
  ),
)

export type HttpMethod = Static<typeof HttpMethodSchema>

export const LOVLink3Schema = Type.Object(
  {
    href: Type.String({
      format: 'uri',
      description: 'Indicate the uri to the list of value',
      examples: ['/merchant/lov/v1/Go2CultureName'],
    }),
    method: Type.Optional(HttpMethodSchema),
  },
  { ref: 'LOVLink3', description: 'Describe the way you have to follow to get access to the LOV' },
)

export type LOVLink3 = Static<typeof LOVLink3Schema>

export const AccountIdSchema = Type.Integer({
  ref: 'accountId',
  description:
    'The marketplace account identifier in BeezUP. This account identifier is based on your api settings.',
  examples: ['1234'],
})

export type AccountId = Static<typeof AccountIdSchema>

export const AccountingEmailsSchema = Type.Array(BeezUPCommonEmailSchema, {
  ref: 'accountingEmails',
  description: 'Your company accounting emails',
  examples: [['myaccountemail@mysupercompany.com']],
})

export type AccountingEmails = Static<typeof AccountingEmailsSchema>

export const AddressSchema = Type.String({
  ref: 'address',
  description: 'Your address',
  examples: ['21 jump street'],
})

export type Address = Static<typeof AddressSchema>

export const CitySchema = Type.String({
  ref: 'city',
  description: 'Your address city',
  examples: ['New-York'],
})

export type City = Static<typeof CitySchema>

export const CompanySchema = Type.String({
  ref: 'company',
  description: 'Your company name',
  examples: ['My super company'],
})

export type Company = Static<typeof CompanySchema>

export const PostalCodeSchema = Type.String({
  ref: 'postalCode',
  description: 'Your address postal code',
  examples: ['13014'],
})

export type PostalCode = Static<typeof PostalCodeSchema>

export const VatNumberSchema = Type.String({
  ref: 'vatNumber',
  description:
    'Your company VATNumber. Used for french company. This number is checked with official web service before being saved.',
  examples: ['1234567890'],
})

export type VatNumber = Static<typeof VatNumberSchema>

export const CompanyInfoSchema = Type.Object(
  {
    accountingEmails: Type.Optional(AccountingEmailsSchema),
    address: AddressSchema,
    city: CitySchema,
    company: CompanySchema,
    countryIsoCodeAlpha3: BeezUPCommonCountryIsoCodeAlpha3Schema,
    postalCode: PostalCodeSchema,
    vatNumber: Type.Optional(VatNumberSchema),
  },
  { ref: 'companyInfo' },
)

export type CompanyInfo = Static<typeof CompanyInfoSchema>

export const LinksActivateUserAccountLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({ examples: [{ href: '/v2/user/customer/account/activate', method: 'POST' }] }),
  ],
  { ref: 'links.activateUserAccountLink' },
)

export type LinksActivateUserAccountLink = Static<typeof LinksActivateUserAccountLinkSchema>

export const LinksChangeEmailLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({ examples: [{ href: '/v2/user/customer/account/changeEmail', method: 'POST' }] }),
  ],
  { ref: 'links.changeEmailLink' },
)

export type LinksChangeEmailLink = Static<typeof LinksChangeEmailLinkSchema>

export const LinksChangePasswordLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({ examples: [{ href: '/v2/user/customer/account/changePassword', method: 'POST' }] }),
  ],
  { ref: 'links.changePasswordLink' },
)

export type LinksChangePasswordLink = Static<typeof LinksChangePasswordLinkSchema>

export const LinksGetCreditCardInfoLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({ examples: [{ href: '/v2/user/customer/account/creditCardInfo', method: 'GET' }] }),
  ],
  { ref: 'links.getCreditCardInfoLink' },
)

export type LinksGetCreditCardInfoLink = Static<typeof LinksGetCreditCardInfoLinkSchema>

export const LinksGetProfilePictureInfoLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [{ href: '/v2/user/customer/account/profilePictureInfo', method: 'GET' }],
    }),
  ],
  { ref: 'links.getProfilePictureInfoLink' },
)

export type LinksGetProfilePictureInfoLink = Static<typeof LinksGetProfilePictureInfoLinkSchema>

export const LinksSaveCompanyInfoLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({ examples: [{ href: '/v2/user/customer/account/companyInfo', method: 'PUT' }] }),
  ],
  { ref: 'links.saveCompanyInfoLink' },
)

export type LinksSaveCompanyInfoLink = Static<typeof LinksSaveCompanyInfoLinkSchema>

export const LinksSaveCreditCardInfoLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({ examples: [{ href: '/v2/user/customer/account/creditCardInfo', method: 'PUT' }] }),
  ],
  { ref: 'links.saveCreditCardInfoLink' },
)

export type LinksSaveCreditCardInfoLink = Static<typeof LinksSaveCreditCardInfoLinkSchema>

export const LinksSavePersonalInfoLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({ examples: [{ href: '/v2/user/customer/account/personalInfo', method: 'PUT' }] }),
  ],
  { ref: 'links.savePersonalInfoLink' },
)

export type LinksSavePersonalInfoLink = Static<typeof LinksSavePersonalInfoLinkSchema>

export const LinksSaveProfilePictureInfoLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [{ href: '/v2/user/customer/account/profilePictureInfo', method: 'PUT' }],
    }),
  ],
  { ref: 'links.saveProfilePictureInfoLink' },
)

export type LinksSaveProfilePictureInfoLink = Static<typeof LinksSaveProfilePictureInfoLinkSchema>

export const LinksGetUserAccountInfoLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({ examples: [{ href: '/v2/user/customer/account', method: 'GET' }] }),
  ],
  { ref: 'links.getUserAccountInfoLink' },
)

export type LinksGetUserAccountInfoLink = Static<typeof LinksGetUserAccountInfoLinkSchema>

export const AccountInfoLinksSchema = Type.Object(
  {
    activateUserAccount: Type.Optional(LinksActivateUserAccountLinkSchema),
    changeEmail: LinksChangeEmailLinkSchema,
    changePassword: LinksChangePasswordLinkSchema,
    getCreditCardInfo: LinksGetCreditCardInfoLinkSchema,
    getProfilePictureInfo: LinksGetProfilePictureInfoLinkSchema,
    saveCompanyInfo: LinksSaveCompanyInfoLinkSchema,
    saveCreditCardInfo: LinksSaveCreditCardInfoLinkSchema,
    savePersonalInfo: LinksSavePersonalInfoLinkSchema,
    saveProfilePictureInfo: LinksSaveProfilePictureInfoLinkSchema,
    self: LinksGetUserAccountInfoLinkSchema,
  },
  { ref: 'accountInfoLinks', description: 'The different actions you can make on this account' },
)

export type AccountInfoLinks = Static<typeof AccountInfoLinksSchema>

export const BeezUPTimeZoneIdSchema = Type.Integer({
  ref: 'beezUPTimeZoneId',
  description: 'The time zone identifier based on the list of values /v2/user/lov/BeezUPTimeZone',
  examples: ['79'],
})

export type BeezUPTimeZoneId = Static<typeof BeezUPTimeZoneIdSchema>

export const FirstNameSchema = Type.String({
  ref: 'firstName',
  description: 'Your first name',
  examples: ['Paul'],
})

export type FirstName = Static<typeof FirstNameSchema>

export const LastNameSchema = Type.String({
  ref: 'lastName',
  description: 'Your last name',
  examples: ['Simon'],
})

export type LastName = Static<typeof LastNameSchema>

export const PhoneNumberSchema = Type.String({
  ref: 'phoneNumber',
  description: 'Your phone number',
  examples: ['5551234'],
})

export type PhoneNumber = Static<typeof PhoneNumberSchema>

export const WhatIDoSchema = Type.String({
  ref: 'whatIDo',
  description: 'Your role in your company',
  examples: ["I'm the Manager on this company"],
})

export type WhatIDo = Static<typeof WhatIDoSchema>

export const PersonalInfoSchema = Type.Object(
  {
    beezUPTimeZoneId: BeezUPTimeZoneIdSchema,
    firstName: FirstNameSchema,
    lastName: LastNameSchema,
    phoneNumber: PhoneNumberSchema,
    whatIDo: Type.Optional(WhatIDoSchema),
  },
  { ref: 'personalInfo' },
)

export type PersonalInfo = Static<typeof PersonalInfoSchema>

export const ProfilePictureUrlSchema = Type.String({
  ref: 'profilePictureUrl',
  pattern: '^(https?:\\/\\/)?([\\da-z\\.-]+)\\.([a-z\\.]{2,6})([\\/\\w \\.-]*)*\\/?$',
  description: 'Indicate the url of your picture profil',
  examples: [
    'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Marlon_Brando_%28cropped%29.jpg/220px-Marlon_Brando_%28cropped%29.jpg',
  ],
})

export type ProfilePictureUrl = Static<typeof ProfilePictureUrlSchema>

export const AccountStatusSchema = Type.Union(
  [
    Type.Literal('Active'),
    Type.Literal('SystemBlocked'),
    Type.Literal('UserBlocked'),
    Type.Literal('NotActivated'),
  ],
  {
    ref: 'accountStatus',
    description:
      'The account status\n* Active:  When the account is active\n* SystemBlocked:  When all stores on the account are blocked by the system\n* UserBlocked: When all stores on the account are blocked on GO not on the system\n* NotActivated: When the email is not verified\n',
    examples: ['Active'],
  },
)

export type AccountStatus = Static<typeof AccountStatusSchema>

export const AccountInfoSchema = Type.Object(
  {
    commercialOwnerEmail: Type.Optional(BeezUPCommonEmailSchema),
    companyInfo: Type.Optional(CompanyInfoSchema),
    email: BeezUPCommonEmailSchema,
    info: Type.Optional(BeezUPCommonInfoSummariesSchema),
    links: AccountInfoLinksSchema,
    personalInfo: Type.Optional(PersonalInfoSchema),
    profilePictureUrl: Type.Optional(ProfilePictureUrlSchema),
    status: AccountStatusSchema,
    userId: BeezUPCommonUserIdSchema,
  },
  { ref: 'accountInfo' },
)

export type AccountInfo = Static<typeof AccountInfoSchema>

export const LinksGetPublicationsLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [{ href: '/v2/user/marketplaces/channelcatalogs/publications/Amazon/123/history' }],
    }),
  ],
  { ref: 'links.GetPublicationsLink' },
)

export type LinksGetPublicationsLink = Static<typeof LinksGetPublicationsLinkSchema>

export const AccountPublicationsLinksSchema = Type.Object(
  { self: LinksGetPublicationsLinkSchema },
  { ref: 'accountPublicationsLinks' },
)

export type AccountPublicationsLinks = Static<typeof AccountPublicationsLinksSchema>

export const FeedTypeSchema = Type.Union(
  [
    Type.Literal('Products'),
    Type.Literal('Inventory'),
    Type.Literal('Pricing'),
    Type.Literal('Images'),
    Type.Literal('Relationships'),
    Type.Literal('Unpublish'),
    Type.Literal('Offers'),
  ],
  { ref: 'feedType', description: 'The Feed Type', examples: ['Offers'] },
)

export type FeedType = Static<typeof FeedTypeSchema>

export const PublicationFeedReportingSchema = Type.Object(
  {
    completed: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the publication is completed or not',
        examples: ['true'],
      }),
    ),
    endUtcDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The feed publication end time (UTC timezone)',
        examples: ['2016-02-13T12:02:00Z'],
      }),
    ),
    errorMessage: Type.Optional(Type.String({ description: 'The error message', examples: [''] })),
    exportedProducts: Type.Optional(
      Type.Integer({
        description: 'The product count downloaded from BeezUP Export',
        examples: ['10142'],
      }),
    ),
    failedItems: Type.Optional(
      Type.Integer({
        description: 'The item count (products or offers) the marketplace flagged as failed',
        examples: ['1'],
      }),
    ),
    feedType: FeedTypeSchema,
    htmlReportGenerationErrorMessage: Type.Optional(
      Type.String({
        description: 'The error message if the Html Report generation failed',
        examples: ['Example error message'],
      }),
    ),
    htmlReportUrl: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'The Url for the Html Report generated',
        examples: ['http://www.myreporthtml.com'],
      }),
    ),
    processingStatus: Type.String({ description: 'The processing status', examples: ['Done'] }),
    publishedItems: Type.Optional(
      Type.Integer({
        description: 'The item count (products or offers) the marketplace flagged as successful',
        examples: ['10041'],
      }),
    ),
    publishedItemsWithWarning: Type.Optional(
      Type.Integer({
        description:
          'The item count (products or offers) the marketplace flagged as successful with warnings',
        examples: ['123'],
      }),
    ),
    startUtcDate: Type.String({
      format: 'date-time',
      description: 'The feed publication start time (UTC timezone)',
      examples: ['2016-02-13T12:01:11Z'],
    }),
    transmittedItems: Type.Optional(
      Type.Integer({
        description: 'The item count (products or offers) sent to the marketplace',
        examples: ['10042'],
      }),
    ),
  },
  { ref: 'publicationFeedReporting', description: 'Publication feed reporting' },
)

export type PublicationFeedReporting = Static<typeof PublicationFeedReportingSchema>

export const PublicationTypeSchema = Type.Union(
  [Type.Literal('PublishProducts'), Type.Literal('PublishOffers'), Type.Literal('Unpublish')],
  { ref: 'publicationType', description: 'The Publication Type', examples: ['PublishOffers'] },
)

export type PublicationType = Static<typeof PublicationTypeSchema>

export const PublicationReportingSchema = Type.Object(
  {
    feeds: Type.Array(PublicationFeedReportingSchema, {
      description: 'The feeds that were published',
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
    publicationType: PublicationTypeSchema,
  },
  {
    ref: 'publicationReporting',
    description: 'Model for a publication reporting, can have multiple feeds',
  },
)

export type PublicationReporting = Static<typeof PublicationReportingSchema>

export const AccountPublicationsSchema = Type.Object(
  {
    links: AccountPublicationsLinksSchema,
    publications: Type.Array(PublicationReportingSchema, {
      description: 'The recent publications for the requested account',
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
  },
  { ref: 'accountPublications', description: 'The publication history for an account' },
)

export type AccountPublications = Static<typeof AccountPublicationsSchema>

export const AccountSynchronizationSchema = Type.Object(
  {
    accountId: AccountIdSchema,
    completedHarvestSynchroUtcDate: Type.Optional(Type.String({ format: 'date-time' })),
    marketplaceBusinessCode: BeezUPCommonMarketplaceBusinessCodeSchema,
    marketplaceTechnicalCode: BeezUPCommonMarketplaceTechnicalCodeSchema,
  },
  { ref: 'accountSynchronization' },
)

export type AccountSynchronization = Static<typeof AccountSynchronizationSchema>

export const AccountSynchronizationListSchema = Type.Object(
  { accountSynchronizations: Type.Optional(Type.Array(AccountSynchronizationSchema)) },
  { ref: 'accountSynchronizationList' },
)

export type AccountSynchronizationList = Static<typeof AccountSynchronizationListSchema>

export const ActivateSubscriptionRequestSchema = Type.Object(
  {
    recoverBeginPeriodOrderLastModificationUtcDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'If set, the date must be in the past the subscription will recover existing orders using the begin period order last modification date. If not set then you will receive new/updated orders in real-time.',
      }),
    ),
    recoverEndPeriodOrderLastModificationUtcDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'If end period set, first the date must be in the past, the subscription will recover existing orders using the begin and the end period order last modification date. \nIf end period is not set and the begin period is set, then you will recover existing orders from the past using the begin period last modification date and after than you will continue to receive new/updated orders in real-time.\nIf begin/end period are not set then you will receive new/updated orders in real-time.\nREMARK: The begin period is required if the end period is fulfilled.\nREMARK: If the end period is order last modification date is indicated then once we have push all orders to your target url the subscription will be desactivated.',
      }),
    ),
  },
  { ref: 'activateSubscriptionRequest' },
)

export type ActivateSubscriptionRequest = Static<typeof ActivateSubscriptionRequestSchema>

export const AddChannelCatalogRequestSchema = Type.Object(
  { channelId: BeezUPCommonChannelIdSchema, storeId: BeezUPCommonStoreIdSchema },
  { ref: 'addChannelCatalogRequest' },
)

export type AddChannelCatalogRequest = Static<typeof AddChannelCatalogRequestSchema>

export const AnalyticsProductColumnFilterOperatorNameSchema = Type.String({
  ref: 'analyticsProductColumnFilterOperatorName',
  description: 'Indicate the operator you want to apply on the columnId',
})

export type AnalyticsProductColumnFilterOperatorName = Static<
  typeof AnalyticsProductColumnFilterOperatorNameSchema
>

export const AnalyticsProductColumnFilterSchema = Type.Object(
  {
    operatorName: AnalyticsProductColumnFilterOperatorNameSchema,
    values: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Must be null if the operator is "IsNull" or "IsNotNull".\nCan contains multiple value in case of "InList" operator. Otherwise a single value is expected.\n',
        examples: [['My value']],
      }),
    ),
  },
  {
    ref: 'analyticsProductColumnFilter',
    examples: [
      {
        '672644c7-5bd0-4e25-88c1-1f732bda5e4c': {
          operatorName: 'NumericalGreaterThan',
          values: ['100'],
        },
      },
    ],
  },
)

export type AnalyticsProductColumnFilter = Static<typeof AnalyticsProductColumnFilterSchema>

export const AdditionalAnalyticsProductColumnFiltersSchema = Type.Record(
  Type.String(),
  AnalyticsProductColumnFilterSchema,
  {
    ref: 'additionalAnalyticsProductColumnFilters',
    description:
      "Describes a filter on a product's column.\nThe key is the column identifier of your catalog or a custom column.\n",
  },
)

export type AdditionalAnalyticsProductColumnFilters = Static<
  typeof AdditionalAnalyticsProductColumnFiltersSchema
>

export const AlertEnabledSchema = Type.Boolean({
  ref: 'alertEnabled',
  description: 'Is the alert enable ?',
  examples: ['true'],
})

export type AlertEnabled = Static<typeof AlertEnabledSchema>

export const AlertIdSchema = Type.Integer({
  ref: 'alertId',
  description: 'Alert identifier',
  examples: ['8'],
})

export type AlertId = Static<typeof AlertIdSchema>

export const AlertNameSchema = Type.String({
  ref: 'alertName',
  description: 'The alert name',
  examples: ['NoImportSinceXDays'],
})

export type AlertName = Static<typeof AlertNameSchema>

export const AlertPropertyIdSchema = Type.Integer({
  ref: 'alertPropertyId',
  description: 'The property identifier of the alert',
  examples: ['2'],
})

export type AlertPropertyId = Static<typeof AlertPropertyIdSchema>

export const AlertPropertyValueSchema = Type.String({
  ref: 'alertPropertyValue',
  description: 'The property value',
  examples: ['2'],
})

export type AlertPropertyValue = Static<typeof AlertPropertyValueSchema>

export const LinksAnalyticsIndexLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({ examples: [{ href: '/v2/user/analytics', method: 'GET' }] }),
  ],
  { ref: 'links.AnalyticsIndexLink' },
)

export type LinksAnalyticsIndexLink = Static<typeof LinksAnalyticsIndexLinkSchema>

export const LinksGetTrackingStatusLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({ examples: [{ href: '/v2/user/analytics/tracking/status', method: 'GET' }] }),
  ],
  { ref: 'links.GetTrackingStatusLink' },
)

export type LinksGetTrackingStatusLink = Static<typeof LinksGetTrackingStatusLinkSchema>

export const AnalyticsIndexLinksSchema = Type.Object(
  {
    self: LinksAnalyticsIndexLinkSchema,
    trackingStatus: Type.Optional(LinksGetTrackingStatusLinkSchema),
  },
  { ref: 'analyticsIndexLinks' },
)

export type AnalyticsIndexLinks = Static<typeof AnalyticsIndexLinksSchema>

export const AnalyticsIndexLovLinksSchema = Type.Object(
  {
    analyticsNumericalProductColumnFilterOperatorNameLov: Type.Optional(BeezUPCommonLOVLink3Schema),
    analyticsProductColumnFilterOperatorNameLov: Type.Optional(BeezUPCommonLOVLink3Schema),
    analyticsStringProductColumnFilterOperatorNameLov: Type.Optional(BeezUPCommonLOVLink3Schema),
    performanceIndicatorFilterOperatorNameLov: Type.Optional(BeezUPCommonLOVLink3Schema),
    performanceIndicatorFormulaOperatorNameLov: Type.Optional(BeezUPCommonLOVLink3Schema),
    performanceIndicatorFormulaParameterTypeLov: Type.Optional(BeezUPCommonLOVLink3Schema),
    performanceIndicatorTypeForReportsByCategoryLov: Type.Optional(BeezUPCommonLOVLink3Schema),
    performanceIndicatorTypeForReportsByChannelLov: Type.Optional(BeezUPCommonLOVLink3Schema),
    performanceIndicatorTypeForReportsByProductLov: Type.Optional(BeezUPCommonLOVLink3Schema),
    performanceIndicatorTypeLov: Type.Optional(BeezUPCommonLOVLink3Schema),
    storeOptimisationRuleExecutionStatusLov: Type.Optional(BeezUPCommonLOVLink3Schema),
  },
  { ref: 'analyticsIndexLovLinks' },
)

export type AnalyticsIndexLovLinks = Static<typeof AnalyticsIndexLovLinksSchema>

export const LinksOptimiseLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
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
  ],
  { ref: 'links.OptimiseLink' },
)

export type LinksOptimiseLink = Static<typeof LinksOptimiseLinkSchema>

export const LinksOptimiseAllLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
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
  ],
  { ref: 'links.OptimiseAllLink' },
)

export type LinksOptimiseAllLink = Static<typeof LinksOptimiseAllLinkSchema>

export const LinksOptimiseByCategoryLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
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
  ],
  { ref: 'links.OptimiseByCategoryLink' },
)

export type LinksOptimiseByCategoryLink = Static<typeof LinksOptimiseByCategoryLinkSchema>

export const LinksOptimiseByChannelLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/analytics/8f95eb1a-3691-4750-950d-a13c4a8a9bcc/optimisations/byChannel/a2d38563-50f0-43f1-be2b-b16e7ec4f007/enable',
          method: 'POST',
        },
      ],
    }),
  ],
  { ref: 'links.OptimiseByChannelLink' },
)

export type LinksOptimiseByChannelLink = Static<typeof LinksOptimiseByChannelLinkSchema>

export const LinksOptimiseByProductLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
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
  ],
  { ref: 'links.OptimiseByProductLink' },
)

export type LinksOptimiseByProductLink = Static<typeof LinksOptimiseByProductLinkSchema>

export const LinksGetStoreReportByCategoryLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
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
  ],
  { ref: 'links.GetStoreReportByCategoryLink' },
)

export type LinksGetStoreReportByCategoryLink = Static<
  typeof LinksGetStoreReportByCategoryLinkSchema
>

export const LinksGetStoreReportByChannelLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/analytics/8f95eb1a-3691-4750-950d-a13c4a8a9bcc/reports/bychannel',
          method: 'POST',
          parameters: { request: { in: 'body', schema: 'reportByChannelRequest', type: 'object' } },
        },
      ],
    }),
  ],
  { ref: 'links.GetStoreReportByChannelLink' },
)

export type LinksGetStoreReportByChannelLink = Static<typeof LinksGetStoreReportByChannelLinkSchema>

export const LinksGetStoreReportByDayLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/analytics/8f95eb1a-3691-4750-950d-a13c4a8a9bcc/reports/byday',
          method: 'POST',
          parameters: { request: { in: 'body', schema: 'reportByDayRequest', type: 'object' } },
        },
      ],
    }),
  ],
  { ref: 'links.GetStoreReportByDayLink' },
)

export type LinksGetStoreReportByDayLink = Static<typeof LinksGetStoreReportByDayLinkSchema>

export const LinksGetStoreReportByProductLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/analytics/8f95eb1a-3691-4750-950d-a13c4a8a9bcc/reports/byproduct',
          method: 'POST',
          parameters: { request: { in: 'body', schema: 'reportByProductRequest', type: 'object' } },
        },
      ],
    }),
  ],
  { ref: 'links.GetStoreReportByProductLink' },
)

export type LinksGetStoreReportByProductLink = Static<typeof LinksGetStoreReportByProductLinkSchema>

export const LinksGetReportFiltersLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/analytics/8f95eb1a-3691-4750-950d-a13c4a8a9bcc/reports/filters',
          method: 'GET',
        },
      ],
    }),
  ],
  { ref: 'links.GetReportFiltersLink' },
)

export type LinksGetReportFiltersLink = Static<typeof LinksGetReportFiltersLinkSchema>

export const LinksGetRulesLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        { href: '/v2/user/analytics/10af9486-e28e-47ab-b045-e13e4acd55c3/rules', method: 'GET' },
      ],
    }),
  ],
  { ref: 'links.GetRulesLink' },
)

export type LinksGetRulesLink = Static<typeof LinksGetRulesLinkSchema>

export const LinksGetStoreTrackedClicksLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/analytics/8f95eb1a-3691-4750-950d-a13c4a8a9bcc/tracking/clicks',
          method: 'GET',
        },
      ],
    }),
  ],
  { ref: 'links.GetStoreTrackedClicksLink' },
)

export type LinksGetStoreTrackedClicksLink = Static<typeof LinksGetStoreTrackedClicksLinkSchema>

export const LinksGetStoreTrackedExternalOrdersLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/analytics/8f95eb1a-3691-4750-950d-a13c4a8a9bcc/tracking/externalorders',
          method: 'GET',
        },
      ],
    }),
  ],
  { ref: 'links.GetStoreTrackedExternalOrdersLink' },
)

export type LinksGetStoreTrackedExternalOrdersLink = Static<
  typeof LinksGetStoreTrackedExternalOrdersLinkSchema
>

export const LinksGetStoreTrackedOrdersLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/analytics/8f95eb1a-3691-4750-950d-a13c4a8a9bcc/tracking/orders',
          method: 'GET',
        },
      ],
    }),
  ],
  { ref: 'links.GetStoreTrackedOrdersLink' },
)

export type LinksGetStoreTrackedOrdersLink = Static<typeof LinksGetStoreTrackedOrdersLinkSchema>

export const LinksGetStoreTrackingStatusLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/analytics/8f95eb1a-3691-4750-950d-a13c4a8a9bcc/tracking/status',
          method: 'GET',
        },
      ],
    }),
  ],
  { ref: 'links.GetStoreTrackingStatusLink' },
)

export type LinksGetStoreTrackingStatusLink = Static<typeof LinksGetStoreTrackingStatusLinkSchema>

export const AnalyticsStoreIndexLinksSchema = Type.Object(
  {
    optimise: Type.Optional(LinksOptimiseLinkSchema),
    optimiseAll: Type.Optional(LinksOptimiseAllLinkSchema),
    optimiseByCategory: Type.Optional(LinksOptimiseByCategoryLinkSchema),
    optimiseByChannel: Type.Optional(LinksOptimiseByChannelLinkSchema),
    optimiseByProduct: Type.Optional(LinksOptimiseByProductLinkSchema),
    reportByCategory: Type.Optional(LinksGetStoreReportByCategoryLinkSchema),
    reportByChannel: Type.Optional(LinksGetStoreReportByChannelLinkSchema),
    reportByDay: Type.Optional(LinksGetStoreReportByDayLinkSchema),
    reportByProduct: Type.Optional(LinksGetStoreReportByProductLinkSchema),
    reportFilters: LinksGetReportFiltersLinkSchema,
    rules: Type.Optional(LinksGetRulesLinkSchema),
    self: LinksAnalyticsIndexLinkSchema,
    trackedClicks: LinksGetStoreTrackedClicksLinkSchema,
    trackedExternalOrders: Type.Optional(LinksGetStoreTrackedExternalOrdersLinkSchema),
    trackedOrders: LinksGetStoreTrackedOrdersLinkSchema,
    trackingStatus: LinksGetStoreTrackingStatusLinkSchema,
  },
  { ref: 'analyticsStoreIndexLinks' },
)

export type AnalyticsStoreIndexLinks = Static<typeof AnalyticsStoreIndexLinksSchema>

export const AnalyticsStoreIndexSchema = Type.Object(
  { links: AnalyticsStoreIndexLinksSchema },
  { ref: 'analyticsStoreIndex' },
)

export type AnalyticsStoreIndex = Static<typeof AnalyticsStoreIndexSchema>

export const AnalyticsIndexSchema = Type.Object(
  {
    links: AnalyticsIndexLinksSchema,
    lovLinks: Type.Optional(AnalyticsIndexLovLinksSchema),
    stores: Type.Array(AnalyticsStoreIndexSchema),
  },
  { ref: 'analyticsIndex', description: 'The Analytics API operation index.' },
)

export type AnalyticsIndex = Static<typeof AnalyticsIndexSchema>

export const AnalyticsProductColumnFiltersSchema = Type.Object(
  {
    additionalAnalyticsProductColumnFilters: Type.Optional(
      AdditionalAnalyticsProductColumnFiltersSchema,
    ),
    sku: Type.Optional(Type.String({ description: 'The product sku filter', examples: ['M1234'] })),
    title: Type.Optional(
      Type.String({ description: 'The product title filter', examples: ['Refrigérateur'] }),
    ),
  },
  { ref: 'analyticsProductColumnFilters' },
)

export type AnalyticsProductColumnFilters = Static<typeof AnalyticsProductColumnFiltersSchema>

export const ApiCredentialSchema = Type.Object(
  {
    primaryToken: Type.Optional(
      Type.String({
        description: 'The primary token to be used in the next call in the user scope API',
        examples: ['3b22980d8d1143c6ba7adf4e55b9a153'],
      }),
    ),
    productName: Type.Optional(
      Type.String({
        description: 'The product name related to this credential',
        examples: ['UserAPI'],
      }),
    ),
    secondaryToken: Type.Optional(
      Type.String({
        description:
          'The secondary token. Could be usefull if you want to share your access with someone else.',
        examples: ['162ae17fd52044c38cce3388ea5b0c91'],
      }),
    ),
  },
  { ref: 'apiCredential', description: 'Your api credential' },
)

export type ApiCredential = Static<typeof ApiCredentialSchema>

export const ApiCredentialsSchema = Type.Object(
  {
    credentials: Type.Optional(
      Type.Array(ApiCredentialSchema, {
        description: 'Your API credential list',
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
  },
  { ref: 'apiCredentials' },
)

export type ApiCredentials = Static<typeof ApiCredentialsSchema>

export const CompareOptionsSchema = Type.Optional(
  Type.Union(
    [
      Type.Literal('None'),
      Type.Literal('IgnoreCase'),
      Type.Literal('IgnoreNonSpace'),
      Type.Literal('IgnoreSymbols'),
      Type.Literal('OrdinalIgnoreCase'),
      Type.Literal('StringSort'),
      Type.Literal('Ordinal'),
    ],
    {
      ref: 'compareOptions',
      description: 'Indicate how the product sku are compared for the duplication check.',
      examples: ['IgnoreCase'],
      default: 'None',
    },
  ),
)

export type CompareOptions = Static<typeof CompareOptionsSchema>

export const DuplicateProductValueStrategySchema = Type.Optional(
  Type.Union(
    [
      Type.Literal('None'),
      Type.Literal('SkipAllDuplicateProducts'),
      Type.Literal('KeepFirstDuplicateProductOnly'),
      Type.Literal('FailImportationIfAnyDuplicateProduct'),
    ],
    {
      ref: 'duplicateProductValueStrategy',
      description: 'Indicate the duplicate product sku strategy.',
      examples: ['KeepFirstDuplicateProductOnly'],
      default: 'None',
    },
  ),
)

export type DuplicateProductValueStrategy = Static<typeof DuplicateProductValueStrategySchema>

export const DuplicateProductValueConfigurationSchema = Type.Object(
  { compareOptions: CompareOptionsSchema, strategy: DuplicateProductValueStrategySchema },
  {
    ref: 'duplicateProductValueConfiguration',
    description: 'Describe how you want to manage the duplication of the product value',
  },
)

export type DuplicateProductValueConfiguration = Static<
  typeof DuplicateProductValueConfigurationSchema
>

export const CompressionFormatStrategySchema = Type.Union(
  [
    Type.Literal('None'),
    Type.Literal('Zip'),
    Type.Literal('TarGz'),
    Type.Literal('Gzip'),
    Type.Literal('Bzip2'),
    Type.Literal('Rar'),
  ],
  {
    ref: 'compressionFormatStrategy',
    description: 'Indicate the compression type',
    examples: ['None'],
  },
)

export type CompressionFormatStrategy = Static<typeof CompressionFormatStrategySchema>

export const CredentialSchema = Type.Object(
  {
    password: Type.Optional(Type.String({ description: 'The password', examples: ['MyPassword'] })),
    userName: Type.String({ description: 'The user name', examples: ['MyLogin'] }),
  },
  { ref: 'credential', description: 'Provides the credentials' },
)

export type Credential = Static<typeof CredentialSchema>

export const DownloadCatalogStrategySchema = Type.Union(
  [
    Type.Literal('SimpleUri'),
    Type.Literal('FtpLatest'),
    Type.Literal('Sftp'),
    Type.Literal('SftpLatest'),
    Type.Literal('Ftps'),
    Type.Literal('FtpsLatest'),
    Type.Literal('Local'),
  ],
  {
    ref: 'downloadCatalogStrategy',
    description: 'Indicate the download strategy (simple uri, ftps, ftplatest file, etc...)',
    examples: ['SimpleUri'],
  },
)

export type DownloadCatalogStrategy = Static<typeof DownloadCatalogStrategySchema>

export const InputFileFetchConfigurationSchema = Type.Object(
  {
    compressedRelativePath: Type.Optional(
      Type.String({
        description: 'Indicate the relative path in the compressed file',
        examples: ['folder/file.xxx'],
      }),
    ),
    compressionFormatStrategy: Type.Optional(CompressionFormatStrategySchema),
    credential: Type.Optional(CredentialSchema),
    downloadCatalogStrategy: DownloadCatalogStrategySchema,
    downloadTimeout: Type.Optional(
      Type.Integer({
        description: 'Indicate the download time out in second',
        examples: ['360'],
        default: 30,
      }),
    ),
    uri: Type.String({
      description: 'Indicate the Uri of the file. (http, https, ftp, ftps, sftp are allowed)',
      examples: ['http://www.mywebsite.com/mycatalog.csv'],
    }),
  },
  { ref: 'inputFileFetchConfiguration', description: 'Describe the way to download the file' },
)

export type InputFileFetchConfiguration = Static<typeof InputFileFetchConfigurationSchema>

export const CsvSeparatorSchema = Type.Optional(
  Type.String({
    ref: 'csvSeparator',
    description: 'Indicate the separator of the values in the CSV file. Generally ";"',
    examples: [';'],
    default: ';',
  }),
)

export type CsvSeparator = Static<typeof CsvSeparatorSchema>

export const InputFileReadCsvConfigurationSchema = Type.Object(
  {
    csvSeparator: CsvSeparatorSchema,
    csvTextQualifier: Type.Optional(
      Type.String({
        description: 'Indicate the text qualifier of the CSV file. Generally the value is "',
        examples: ['"'],
        default: '"',
      }),
    ),
    hasHeaderRecord: Type.Optional(
      Type.Boolean({
        description: 'Indicate if the csv file contains the column name at the first row',
        examples: ['true'],
        default: true,
      }),
    ),
    ignoreHeaderRecord: Type.Optional(
      Type.Boolean({
        description: 'Indicate if the importation should not use the csv column name from the file',
        examples: ['true'],
        default: false,
      }),
    ),
  },
  { ref: 'inputFileReadCsvConfiguration', description: 'The CSV file description' },
)

export type InputFileReadCsvConfiguration = Static<typeof InputFileReadCsvConfigurationSchema>

export const FileFormatStrategySchema = Type.Union(
  [Type.Literal('Unknown'), Type.Literal('Csv'), Type.Literal('Xml'), Type.Literal('Json')],
  { ref: 'fileFormatStrategy', description: 'CSV or XML', examples: ['Csv'] },
)

export type FileFormatStrategy = Static<typeof FileFormatStrategySchema>

export const InputFileReadXmlConfigurationSchema = Type.Object(
  {
    flattenXmlChildElements: Type.Boolean({
      description:
        'Indicate if the children xml nodes should be flatten with there parent to take in account the sub node values.',
      examples: ['true'],
    }),
    useXmlAttributes: Type.Boolean({
      description:
        'Indicate if the importation should take in account the attribute in the xml nodes.',
      examples: ['true'],
    }),
  },
  { ref: 'inputFileReadXmlConfiguration', description: 'The XML file description' },
)

export type InputFileReadXmlConfiguration = Static<typeof InputFileReadXmlConfigurationSchema>

export const InputFileReadConfigurationSchema = Type.Object(
  {
    csvFileReadProperties: Type.Optional(InputFileReadCsvConfigurationSchema),
    cultureName: Type.Optional(
      Type.String({
        description:
          'The culture name of the file.  (i.e. fr-FR). If null then Invariant culture will be used.',
        examples: ['fr-FR'],
        default: '',
      }),
    ),
    encodingTypeName: Type.Optional(
      Type.String({
        description: 'The encoding type. UTF-8 by default.',
        examples: ['UTF-8'],
        default: 'UTF-8',
      }),
    ),
    format: FileFormatStrategySchema,
    xmlFileReadProperties: Type.Optional(InputFileReadXmlConfigurationSchema),
  },
  {
    ref: 'inputFileReadConfiguration',
    description:
      'Describe how to read the file. If FileFormatStrategy is CSV, csvFileReadProperties is required. Otherwise the xmlFileReadProperties is required.\n',
  },
)

export type InputFileReadConfiguration = Static<typeof InputFileReadConfigurationSchema>

export const InputFileConfigurationSchema = Type.Object(
  {
    fetch: InputFileFetchConfigurationSchema,
    fileNumber: Type.Integer({
      minimum: 1,
      description: 'The file number starting by 1',
      examples: ['1'],
    }),
    read: InputFileReadConfigurationSchema,
  },
  { ref: 'inputFileConfiguration', description: 'Describe how to get and read a file' },
)

export type InputFileConfiguration = Static<typeof InputFileConfigurationSchema>

export const InputConfigurationSchema = Type.Object(
  {
    files: Type.Array(InputFileConfigurationSchema, {
      minItems: 1,
      description: 'The list of files to get and read',
    }),
    transformFileUrl: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'Can be null. Use to transform multiple files with an XSLT file.',
        examples: ['http://beezupblob.com/Mytransformation.xslt'],
      }),
    ),
  },
  { ref: 'inputConfiguration', description: 'Describe the input configuration' },
)

export type InputConfiguration = Static<typeof InputConfigurationSchema>

export const SchedulingTypeSchema = Type.Optional(
  Type.Union([Type.Literal('Schedule'), Type.Literal('Interval')], {
    ref: 'schedulingType',
    description:
      'Indicate the scheduling type. Schedule or Interval. We recommand you to use interval for a better reporting.',
    examples: ['Schedule'],
    default: 'Interval',
  }),
)

export type SchedulingType = Static<typeof SchedulingTypeSchema>

export const AutoImportConfigurationSchema = Type.Object(
  {
    duplicateProductConfiguration: DuplicateProductValueConfigurationSchema,
    input: InputConfigurationSchema,
    inputConfiguredByUserId: BeezUPCommonUserIdSchema,
    pauseStatusChangedByUserId: Type.Optional(BeezUPCommonUserIdSchema),
    pauseStatusChangedUtcDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Indicate when the pause status has changed in UTC date.',
        examples: ['2017-04-01T13:21:42Z'],
      }),
    ),
    paused: Type.Optional(
      Type.Boolean({
        description: 'Indicate if the auto import is in pause or not.',
        examples: ['false'],
        default: false,
      }),
    ),
    scheduledByUserId: Type.Optional(BeezUPCommonUserIdSchema),
    schedulingLocalTimeZoneName: Type.Optional(
      Type.String({
        description:
          'Indicate the time zone name of the scheduling. If the scheduling type is "Schedule"',
        examples: ['Romance Standard Time'],
        default: 'Romance Standard Time',
      }),
    ),
    schedulingType: SchedulingTypeSchema,
    schedulingValue: Type.Array(Type.String(), {
      minItems: 1,
      description:
        'Indicate the scheduling value. If the scheduling type is Interval then the value will be a duration otherwise the values will be the time.',
      examples: [['21:00:00', '23:00:00', '08:30:00']],
    }),
  },
  { ref: 'autoImportConfiguration' },
)

export type AutoImportConfiguration = Static<typeof AutoImportConfigurationSchema>

export const LinksImportationActivateAutoImportLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/autoImport/activate',
          method: 'POST',
        },
      ],
    }),
  ],
  { ref: 'links.Importation_ActivateAutoImportLink' },
)

export type LinksImportationActivateAutoImportLink = Static<
  typeof LinksImportationActivateAutoImportLinkSchema
>

export const LinksAutoPauseAutoImportLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/autoImport/pause',
          method: 'POST',
        },
      ],
    }),
  ],
  { ref: 'links.Auto_PauseAutoImportLink' },
)

export type LinksAutoPauseAutoImportLink = Static<typeof LinksAutoPauseAutoImportLinkSchema>

export const LinksAutoResumeAutoImportLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/autoImport/resume',
          method: 'POST',
        },
      ],
    }),
  ],
  { ref: 'links.Auto_ResumeAutoImportLink' },
)

export type LinksAutoResumeAutoImportLink = Static<typeof LinksAutoResumeAutoImportLinkSchema>

export const LinksAutoScheduleAutoImportLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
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
  ],
  { ref: 'links.Auto_ScheduleAutoImportLink' },
)

export type LinksAutoScheduleAutoImportLink = Static<typeof LinksAutoScheduleAutoImportLinkSchema>

export const LinksAutoConfigureAutoImportIntervalLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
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
  ],
  { ref: 'links.Auto_ConfigureAutoImportIntervalLink' },
)

export type LinksAutoConfigureAutoImportIntervalLink = Static<
  typeof LinksAutoConfigureAutoImportIntervalLinkSchema
>

export const LinksAutoGetAutoImportConfigurationLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/autoImport',
          method: 'GET',
        },
      ],
    }),
  ],
  { ref: 'links.Auto_GetAutoImportConfigurationLink' },
)

export type LinksAutoGetAutoImportConfigurationLink = Static<
  typeof LinksAutoGetAutoImportConfigurationLinkSchema
>

export const LinksAutoStartAutoImportLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/autoImport/start',
          method: 'POST',
        },
      ],
    }),
  ],
  { ref: 'links.Auto_StartAutoImportLink' },
)

export type LinksAutoStartAutoImportLink = Static<typeof LinksAutoStartAutoImportLinkSchema>

export const AutoImportConfigurationLinksSchema = Type.Object(
  {
    activate: Type.Optional(LinksImportationActivateAutoImportLinkSchema),
    pause: Type.Optional(LinksAutoPauseAutoImportLinkSchema),
    resume: Type.Optional(LinksAutoResumeAutoImportLinkSchema),
    schedule: Type.Optional(LinksAutoScheduleAutoImportLinkSchema),
    scheduleInterval: Type.Optional(LinksAutoConfigureAutoImportIntervalLinkSchema),
    self: LinksAutoGetAutoImportConfigurationLinkSchema,
    start: Type.Optional(LinksAutoStartAutoImportLinkSchema),
  },
  { ref: 'autoImportConfigurationLinks' },
)

export type AutoImportConfigurationLinks = Static<typeof AutoImportConfigurationLinksSchema>

export const AutomaticTransitionSchema = Type.Object(
  {
    accountId: AccountIdSchema,
    enabled: Type.Boolean({ examples: ['false'] }),
    marketplaceTechnicalCode: BeezUPCommonMarketplaceTechnicalCodeSchema,
    orderStatusTransitionId: Type.Integer({ examples: ['1234'] }),
  },
  { ref: 'automaticTransition' },
)

export type AutomaticTransition = Static<typeof AutomaticTransitionSchema>

export const BeezUPOrderStatusSchema = Type.String({
  ref: 'beezUPOrderStatus',
  description: 'BeezUP order status. Unified for all marketplaces.',
  examples: ['Shipped'],
})

export type BeezUPOrderStatus = Static<typeof BeezUPOrderStatusSchema>

export const BusinessOperationTypeSchema = Type.String({
  ref: 'businessOperationType',
  examples: ['ShipOrder'],
})

export type BusinessOperationType = Static<typeof BusinessOperationTypeSchema>

export const LinksConfigureAutomaticTransitionsLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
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
  ],
  { ref: 'links.ConfigureAutomaticTransitionsLink' },
)

export type LinksConfigureAutomaticTransitionsLink = Static<
  typeof LinksConfigureAutomaticTransitionsLinkSchema
>

export const AutomaticTransitionInfoLinksSchema = Type.Object(
  { configure: LinksConfigureAutomaticTransitionsLinkSchema },
  { ref: 'automaticTransitionInfoLinks' },
)

export type AutomaticTransitionInfoLinks = Static<typeof AutomaticTransitionInfoLinksSchema>

export const AutomaticTransitionInfoSchema = Type.Intersect(
  [
    AutomaticTransitionSchema,
    Type.Object({
      beezUPOrderStatus: BeezUPOrderStatusSchema,
      businessOperationType: BusinessOperationTypeSchema,
      links: Type.Optional(AutomaticTransitionInfoLinksSchema),
      marketplaceBusinessCode: BeezUPCommonMarketplaceBusinessCodeSchema,
      marketplaceTechnicalCode: Type.Unknown(),
      accountId: Type.Unknown(),
      orderStatusTransitionId: Type.Unknown(),
      enabled: Type.Unknown(),
    }),
  ],
  { ref: 'automaticTransitionInfo' },
)

export type AutomaticTransitionInfo = Static<typeof AutomaticTransitionInfoSchema>

export const LinksGetAutomaticTransitionsLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [{ href: '/v2/user/marketplaces/orders/autoTransitions', method: 'GET' }],
    }),
  ],
  { ref: 'links.GetAutomaticTransitionsLink' },
)

export type LinksGetAutomaticTransitionsLink = Static<typeof LinksGetAutomaticTransitionsLinkSchema>

export const AutomaticTransitionInfoListLinksSchema = Type.Object(
  {
    configure: LinksConfigureAutomaticTransitionsLinkSchema,
    self: LinksGetAutomaticTransitionsLinkSchema,
  },
  { ref: 'automaticTransitionInfoListLinks' },
)

export type AutomaticTransitionInfoListLinks = Static<typeof AutomaticTransitionInfoListLinksSchema>

export const AutomaticTransitionInfoListSchema = Type.Object(
  {
    automaticTransitionInfos: Type.Optional(Type.Array(AutomaticTransitionInfoSchema)),
    links: AutomaticTransitionInfoListLinksSchema,
  },
  { ref: 'automaticTransitionInfoList' },
)

export type AutomaticTransitionInfoList = Static<typeof AutomaticTransitionInfoListSchema>

export const BeezUPOrderIdSchema = Type.String({
  ref: 'beezUPOrderId',
  format: 'uuid',
  description: 'The BeezUP Order identifier',
  examples: ['00000000000000000000000000000000000000000000000'],
})

export type BeezUPOrderId = Static<typeof BeezUPOrderIdSchema>

export const OrderIdentifierSchema = Type.Object(
  {
    accountId: AccountIdSchema,
    beezUPOrderId: BeezUPOrderIdSchema,
    marketplaceTechnicalCode: BeezUPCommonMarketplaceTechnicalCodeSchema,
  },
  { ref: 'orderIdentifier' },
)

export type OrderIdentifier = Static<typeof OrderIdentifierSchema>

export const OrderOperationResponseSchema = Type.Object(
  {
    errors: Type.Optional(
      Type.Array(BeezUPCommonUserErrorMessageSchema, { description: 'The error list' }),
    ),
    order: OrderIdentifierSchema,
    status: Type.Integer({
      description: 'Indicates the http status corresponding to the individual operation',
      examples: ['204'],
    }),
    success: Type.Boolean({
      description: 'Indicates if the operation succeed or not',
      examples: ['true'],
    }),
  },
  {
    ref: 'orderOperationResponse',
    description: 'The response given by the batch operation for an order',
  },
)

export type OrderOperationResponse = Static<typeof OrderOperationResponseSchema>

export const BatchOrderOperationResponseSchema = Type.Object(
  { operations: Type.Array(OrderOperationResponseSchema) },
  { ref: 'batchOrderOperationResponse', description: 'The response given by the batch operation' },
)

export type BatchOrderOperationResponse = Static<typeof BatchOrderOperationResponseSchema>

export const CanBeTruncatedSchema = Type.Optional(
  Type.Boolean({
    ref: 'canBeTruncated',
    description:
      'If the size of the value is greater than the limit we can truncate the value instead of failing...',
    examples: ['false'],
    default: false,
  }),
)

export type CanBeTruncated = Static<typeof CanBeTruncatedSchema>

export const DisplayGroupNameSchema = Type.String({
  ref: 'displayGroupName',
  description: 'Indicate the display group name where the column must be putted',
  examples: ['Category'],
})

export type DisplayGroupName = Static<typeof DisplayGroupNameSchema>

export const BeezUPColumnConfigurationSchema = Type.Object(
  {
    beezUPColumnName: BeezUPCommonBeezUPColumnNameSchema,
    canBeTruncated: Type.Optional(CanBeTruncatedSchema),
    columnDataType: Type.Optional(BeezUPCommonColumnDataTypeSchema),
    columnImportance: BeezUPCommonColumnImportanceSchema,
    description: Type.Optional(
      Type.String({
        description: 'Describe the BeezUP column',
        examples: ['Use for big text, like description'],
      }),
    ),
    displayGroupName: DisplayGroupNameSchema,
    unique: Type.Optional(
      Type.Boolean({
        description:
          '/!\\ ONLY AVAILABLE ON CATALOG COLUMN NOT ON CUSTOM COLUMNS!!\r\nIf true, an error happen at the second occurence of the same value for this column\r\nThis information will be used during the importation process and later for mapping proposal',
        examples: ['false'],
        default: false,
      }),
    ),
  },
  { ref: 'beezUPColumnConfiguration', description: 'Describe a BeezUP column' },
)

export type BeezUPColumnConfiguration = Static<typeof BeezUPColumnConfigurationSchema>

export const BeezUPMarketplaceAccountIdSchema = Type.Integer({
  ref: 'beezUPMarketplaceAccountId',
  description:
    'The marketplace account identifier in BeezUP. This account identifier is based on your api settings.',
  examples: ['1234'],
})

export type BeezUPMarketplaceAccountId = Static<typeof BeezUPMarketplaceAccountIdSchema>

export const BeezUPMarketplaceBusinessCodeSchema = Type.String({
  ref: 'beezUPMarketplaceBusinessCode',
  description:
    'In an marketplace technical code like CDiscount you can have several marketplaces like GO SPORT, etc. We identify them by a business code.',
  examples: ['GOSPORT'],
})

export type BeezUPMarketplaceBusinessCode = Static<typeof BeezUPMarketplaceBusinessCodeSchema>

export const BeezUPMarketplaceTechnicalCodeSchema = Type.String({
  ref: 'beezUPMarketplaceTechnicalCode',
  description: 'The technical code of the marketplace.',
  examples: ['Amazon'],
})

export type BeezUPMarketplaceTechnicalCode = Static<typeof BeezUPMarketplaceTechnicalCodeSchema>

export const BeezUPOrderUUIDSchema = Type.String({
  ref: 'beezUPOrderUUID',
  description: 'beezUPOrderUUID',
})

export type BeezUPOrderUUID = Static<typeof BeezUPOrderUUIDSchema>

export const BillingPeriodSchema = Type.Object(
  {
    billingPeriodInMonth: Type.Integer({
      description: 'The billing period in month',
      examples: ['12'],
    }),
    discountPercentage: Type.Number({
      description: 'The discount percentage related to this billing period',
      examples: ['20.0'],
    }),
  },
  { ref: 'billingPeriod' },
)

export type BillingPeriod = Static<typeof BillingPeriodSchema>

export const BillingPeriodInMonthSchema = Type.Integer({
  ref: 'billingPeriodInMonth',
  minimum: 1,
  description: 'Can be null. The billing period in month based on /billingPeriods',
  examples: ['12'],
})

export type BillingPeriodInMonth = Static<typeof BillingPeriodInMonthSchema>

export const LinksGetBillingPeriodsLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({ examples: [{ href: '/v2/user/customer/billingPeriods', method: 'GET' }] }),
  ],
  { ref: 'links.getBillingPeriodsLink' },
)

export type LinksGetBillingPeriodsLink = Static<typeof LinksGetBillingPeriodsLinkSchema>

export const BillingPeriodListLinksSchema = Type.Object(
  { self: Type.Optional(LinksGetBillingPeriodsLinkSchema) },
  { ref: 'billingPeriodListLinks' },
)

export type BillingPeriodListLinks = Static<typeof BillingPeriodListLinksSchema>

export const BillingPeriodListSchema = Type.Object(
  {
    billingPeriods: Type.Array(BillingPeriodSchema, {
      description: 'The billing period list',
      examples: [[{ billingPeriodInMonth: '12', discountPercentage: '20' }]],
    }),
    links: BillingPeriodListLinksSchema,
  },
  { ref: 'billingPeriodList' },
)

export type BillingPeriodList = Static<typeof BillingPeriodListSchema>

export const BonusTypeSchema = Type.Union(
  [
    Type.Literal('OnlinePaymentMethodBonus'),
    Type.Literal('PreviousInvoiceProrataBonus'),
    Type.Literal('PreviousContractBonus'),
  ],
  { ref: 'bonusType' },
)

export type BonusType = Static<typeof BonusTypeSchema>

export const BonusInfoSchema = Type.Object(
  { amount: Type.Number({ examples: ['12.34'] }), bonusType: BonusTypeSchema },
  { ref: 'bonusInfo' },
)

export type BonusInfo = Static<typeof BonusInfoSchema>

export const CardNumberSchema = Type.String({
  ref: 'cardNumber',
  description: 'Card number',
  examples: ['1234567890091234'],
})

export type CardNumber = Static<typeof CardNumberSchema>

export const CardVerificationCodeSchema = Type.String({
  ref: 'cardVerificationCode',
  description: 'Card Verification Code',
  examples: ['123'],
})

export type CardVerificationCode = Static<typeof CardVerificationCodeSchema>

export const CatalogColumnNameSchema = Type.String({
  ref: 'catalogColumnName',
  description: 'The catalog column name',
  examples: ['SKU'],
})

export type CatalogColumnName = Static<typeof CatalogColumnNameSchema>

export const ColumnCultureNameSchema = Type.String({
  ref: 'columnCultureName',
  description:
    'If non null, culture used to parse the value to the storage type of this column\\r\\n will be used for parsing and for consolidation proces',
  examples: ['fr-FR'],
})

export type ColumnCultureName = Static<typeof ColumnCultureNameSchema>

export const ColumnFormatSchema = Type.String({
  ref: 'columnFormat',
  description:
    'If non null, format used to parse the value to the storage type of this column\\r\\n will be used for parsing and for consolidation proces',
  examples: ['MM/dd/yyyy'],
})

export type ColumnFormat = Static<typeof ColumnFormatSchema>

export const ColumnConfigurationSchema = Type.Object(
  {
    beezUPColumnName: Type.Optional(BeezUPCommonBeezUPColumnNameSchema),
    canBeTruncated: Type.Optional(CanBeTruncatedSchema),
    columnCultureName: Type.Optional(ColumnCultureNameSchema),
    columnDataType: BeezUPCommonColumnDataTypeSchema,
    columnFormat: Type.Optional(ColumnFormatSchema),
    columnImportance: BeezUPCommonColumnImportanceSchema,
    displayGroupName: Type.Optional(DisplayGroupNameSchema),
  },
  {
    ref: 'columnConfiguration',
    description:
      'Indicates the configuration applied on the column (catalog or custom) during the importation process.',
  },
)

export type ColumnConfiguration = Static<typeof ColumnConfigurationSchema>

export const ColumnIdSchema = Type.String({
  ref: 'columnId',
  description: 'The catalog column identifier',
  examples: ['8f6671d6-a9bc-4de0-a0c4-4643b0c3f871'],
})

export type ColumnId = Static<typeof ColumnIdSchema>

export const LinksCatalogChangeCatalogColumnUserNameLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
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
  ],
  { ref: 'links.Catalog_ChangeCatalogColumnUserNameLink' },
)

export type LinksCatalogChangeCatalogColumnUserNameLink = Static<
  typeof LinksCatalogChangeCatalogColumnUserNameLinkSchema
>

export const CatalogColumnLinksSchema = Type.Object(
  { rename: Type.Optional(LinksCatalogChangeCatalogColumnUserNameLinkSchema) },
  { ref: 'catalogColumnLinks' },
)

export type CatalogColumnLinks = Static<typeof CatalogColumnLinksSchema>

export const UserColumNameSchema = Type.String({
  ref: 'userColumName',
  description: 'Column named by the user',
  examples: ['My SKU'],
})

export type UserColumName = Static<typeof UserColumNameSchema>

export const CatalogColumnSchema = Type.Object(
  {
    catalogColumnName: CatalogColumnNameSchema,
    configuration: ColumnConfigurationSchema,
    duplicateProductValueConfiguration: Type.Optional(DuplicateProductValueConfigurationSchema),
    id: ColumnIdSchema,
    ignored: Type.Optional(
      Type.Boolean({
        description:
          'IF true, the product values of this column will be not taken in account during the importation process',
        default: false,
      }),
    ),
    links: CatalogColumnLinksSchema,
    userColumName: UserColumNameSchema,
  },
  {
    ref: 'catalogColumn',
    description: 'The catalog column configuration',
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
  },
)

export type CatalogColumn = Static<typeof CatalogColumnSchema>

export const CatalogColumnListSchema = Type.Object(
  { catalogColumns: Type.Array(CatalogColumnSchema) },
  { ref: 'catalogColumnList' },
)

export type CatalogColumnList = Static<typeof CatalogColumnListSchema>

export const LinksCatalogGetBeezUPColumnsLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({ examples: [{ href: '/v2/user/catalogs/beezupColumns', method: 'GET' }] }),
  ],
  { ref: 'links.Catalog_GetBeezUPColumnsLink' },
)

export type LinksCatalogGetBeezUPColumnsLink = Static<typeof LinksCatalogGetBeezUPColumnsLinkSchema>

export const LinksCatalogIndexLinkSchema = Type.Intersect(
  [BeezUPCommonLink3Schema, Type.Any({ examples: [{ href: '/v2/user/catalogs', method: 'GET' }] })],
  { ref: 'links.CatalogIndexLink' },
)

export type LinksCatalogIndexLink = Static<typeof LinksCatalogIndexLinkSchema>

export const CatalogIndexLinksSchema = Type.Object(
  { beezUPColumns: LinksCatalogGetBeezUPColumnsLinkSchema, self: LinksCatalogIndexLinkSchema },
  { ref: 'catalogIndexLinks' },
)

export type CatalogIndexLinks = Static<typeof CatalogIndexLinksSchema>

export const CatalogIndexLOVLinksSchema = Type.Object(
  {
    beezUPColumnDataTypeLov: BeezUPCommonLOVLink3Schema,
    beezUPColumnDisplayGroupLov: BeezUPCommonLOVLink3Schema,
    beezUPColumnImportanceLov: BeezUPCommonLOVLink3Schema,
    beezUPColumnLov: BeezUPCommonLOVLink3Schema,
    compareOptionLov: BeezUPCommonLOVLink3Schema,
    duplicateProductValueStrategyLov: BeezUPCommonLOVLink3Schema,
  },
  { ref: 'catalogIndexLOVLinks' },
)

export type CatalogIndexLOVLinks = Static<typeof CatalogIndexLOVLinksSchema>

export const LinksCatalogGetCatalogColumnsLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/catalogColumns',
          method: 'GET',
        },
      ],
    }),
  ],
  { ref: 'links.Catalog_GetCatalogColumnsLink' },
)

export type LinksCatalogGetCatalogColumnsLink = Static<
  typeof LinksCatalogGetCatalogColumnsLinkSchema
>

export const LinksCatalogGetCategoriesLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/categories',
          method: 'GET',
        },
      ],
    }),
  ],
  { ref: 'links.Catalog_GetCategoriesLink' },
)

export type LinksCatalogGetCategoriesLink = Static<typeof LinksCatalogGetCategoriesLinkSchema>

export const LinksCatalogComputeExpressionLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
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
  ],
  { ref: 'links.Catalog_ComputeExpressionLink' },
)

export type LinksCatalogComputeExpressionLink = Static<
  typeof LinksCatalogComputeExpressionLinkSchema
>

export const LinksCatalogGetCustomColumnsLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/customColumns',
          method: 'GET',
        },
      ],
    }),
  ],
  { ref: 'links.Catalog_GetCustomColumnsLink' },
)

export type LinksCatalogGetCustomColumnsLink = Static<typeof LinksCatalogGetCustomColumnsLinkSchema>

export const LinksImportationGetReportingsLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations',
          method: 'GET',
        },
      ],
    }),
  ],
  { ref: 'links.Importation_GetReportingsLink' },
)

export type LinksImportationGetReportingsLink = Static<
  typeof LinksImportationGetReportingsLinkSchema
>

export const LinksImportationGetManualUpdateLastInputConfigLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/inputConfiguration',
          method: 'GET',
        },
      ],
    }),
  ],
  { ref: 'links.Importation_GetManualUpdateLastInputConfigLink' },
)

export type LinksImportationGetManualUpdateLastInputConfigLink = Static<
  typeof LinksImportationGetManualUpdateLastInputConfigLinkSchema
>

export const LinksCatalogGetProductsLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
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
  ],
  { ref: 'links.Catalog_GetProductsLink' },
)

export type LinksCatalogGetProductsLink = Static<typeof LinksCatalogGetProductsLinkSchema>

export const LinksCatalogGetRandomProductsLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/products/random',
          method: 'GET',
        },
      ],
    }),
  ],
  { ref: 'links.Catalog_GetRandomProductsLink' },
)

export type LinksCatalogGetRandomProductsLink = Static<
  typeof LinksCatalogGetRandomProductsLinkSchema
>

export const LinksCatalogStoreIndexLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [{ href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3', method: 'GET' }],
    }),
  ],
  { ref: 'links.CatalogStoreIndexLink' },
)

export type LinksCatalogStoreIndexLink = Static<typeof LinksCatalogStoreIndexLinkSchema>

export const LinksImportationStartManualUpdateLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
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
  ],
  { ref: 'links.Importation_StartManualUpdateLink' },
)

export type LinksImportationStartManualUpdateLink = Static<
  typeof LinksImportationStartManualUpdateLinkSchema
>

export const CatalogStoreIndexLinksSchema = Type.Object(
  {
    autoImportInfo: Type.Optional(LinksAutoGetAutoImportConfigurationLinkSchema),
    catalogColumns: Type.Optional(LinksCatalogGetCatalogColumnsLinkSchema),
    categories: Type.Optional(LinksCatalogGetCategoriesLinkSchema),
    computeExpression: Type.Optional(LinksCatalogComputeExpressionLinkSchema),
    customColumns: Type.Optional(LinksCatalogGetCustomColumnsLinkSchema),
    importations: Type.Optional(LinksImportationGetReportingsLinkSchema),
    inputConfiguration: Type.Optional(LinksImportationGetManualUpdateLastInputConfigLinkSchema),
    products: Type.Optional(LinksCatalogGetProductsLinkSchema),
    randomProducts: Type.Optional(LinksCatalogGetRandomProductsLinkSchema),
    self: LinksCatalogStoreIndexLinkSchema,
    startImportation: Type.Optional(LinksImportationStartManualUpdateLinkSchema),
  },
  { ref: 'catalogStoreIndexLinks' },
)

export type CatalogStoreIndexLinks = Static<typeof CatalogStoreIndexLinksSchema>

export const CatalogStoreStatusSchema = Type.Union(
  [Type.Literal('OK'), Type.Literal('Failed'), Type.Literal('Outdated')],
  {
    ref: 'catalogStoreStatus',
    description:
      'Indicates the status of the catalog store.\n* OK: If the latest importation is a success!\n* Failed: If the latest importation has failed !\n* Outdated: If the latest succeed importation is later than 1 day.\n',
    examples: ['OK'],
  },
)

export type CatalogStoreStatus = Static<typeof CatalogStoreStatusSchema>

export const CatalogStoreIndexSchema = Type.Object(
  { links: CatalogStoreIndexLinksSchema, status: CatalogStoreStatusSchema },
  { ref: 'catalogStoreIndex' },
)

export type CatalogStoreIndex = Static<typeof CatalogStoreIndexSchema>

export const CatalogStoreIndexListSchema = Type.Object(
  {
    links: Type.Optional(
      Type.Record(Type.String(), CatalogStoreIndexSchema, {
        description: 'The key is the store identifier.',
      }),
    ),
  },
  { ref: 'catalogStoreIndexList' },
)

export type CatalogStoreIndexList = Static<typeof CatalogStoreIndexListSchema>

export const CatalogIndexSchema = Type.Object(
  {
    links: CatalogIndexLinksSchema,
    lovLinks: CatalogIndexLOVLinksSchema,
    storeLinks: Type.Optional(CatalogStoreIndexListSchema),
  },
  { ref: 'catalogIndex' },
)

export type CatalogIndex = Static<typeof CatalogIndexSchema>

export const CategorySchema = Type.Object(
  {
    categoryId: Type.Optional(BeezUPCommonCatalogCategoryIdSchema),
    categoryPath: BeezUPCommonCatalogCategoryPathSchema,
    selfProductCount: Type.Integer({
      description: 'The product count related to this category',
      examples: ['101'],
    }),
    totalProductCount: Type.Integer({
      description: 'The total product count related to this category and his sub categories',
      examples: ['101'],
    }),
  },
  { ref: 'category', description: 'The catalog category' },
)

export type Category = Static<typeof CategorySchema>

export const CategoryListSchema = Type.Object(
  { categories: Type.Array(CategorySchema, { description: 'The category list' }) },
  { ref: 'categoryList', description: 'The object which contains the category list' },
)

export type CategoryList = Static<typeof CategoryListSchema>

export const CategoryMappingStatusSchema = Type.Union(
  [Type.Literal('warning'), Type.Literal('success'), Type.Literal('failed')],
  { ref: 'categoryMappingStatus', examples: ['success'] },
)

export type CategoryMappingStatus = Static<typeof CategoryMappingStatusSchema>

export const CategoryMappingStateSchema = Type.Object(
  {
    status: Type.Optional(CategoryMappingStatusSchema),
    uncategorizedProductCount: Type.Optional(
      Type.Integer({ description: 'Indicates the uncategorized product count', examples: ['101'] }),
    ),
    withoutCategoryCostProductCount: Type.Optional(
      Type.Integer({
        description: 'Indicates the count of products without cost defined',
        examples: ['42'],
      }),
    ),
  },
  { ref: 'categoryMappingState', description: 'The category mapping state of the channel catalog' },
)

export type CategoryMappingState = Static<typeof CategoryMappingStateSchema>

export const EncryptedBlocklyExpressionSchema = Type.String({
  ref: 'encryptedBlocklyExpression',
  description: 'The encrypted XML Blockly representation of the expression',
  examples: ['apokpoa,opz,sixsoisiosnoisn'],
})

export type EncryptedBlocklyExpression = Static<typeof EncryptedBlocklyExpressionSchema>

export const EncryptedExpressionSchema = Type.String({
  ref: 'encryptedExpression',
  description: 'The encrypted excel expression of the column',
  examples: ['uziushdczaniodnndonisodndsiondsoidsndoin'],
})

export type EncryptedExpression = Static<typeof EncryptedExpressionSchema>

export const ChangeCustomColumnExpressionRequestSchema = Type.Object(
  {
    encryptedBlocklyExpression: EncryptedBlocklyExpressionSchema,
    encryptedExpression: EncryptedExpressionSchema,
  },
  {
    ref: 'changeCustomColumnExpressionRequest',
    description: 'The request message to change the custom column expression',
  },
)

export type ChangeCustomColumnExpressionRequest = Static<
  typeof ChangeCustomColumnExpressionRequestSchema
>

export const ChangeCustomColumnRequestSchema = Type.Object(
  {
    encryptedBlocklyExpression: EncryptedBlocklyExpressionSchema,
    encryptedExpression: EncryptedExpressionSchema,
    userColumName: UserColumNameSchema,
  },
  {
    ref: 'changeCustomColumnRequest',
    description: 'The message request to change a custom column expression an user name',
  },
)

export type ChangeCustomColumnRequest = Static<typeof ChangeCustomColumnRequestSchema>

export const ChangeEmailRequestSchema = Type.Object(
  { newEmail: BeezUPCommonEmailSchema },
  { ref: 'changeEmailRequest' },
)

export type ChangeEmailRequest = Static<typeof ChangeEmailRequestSchema>

export const ChangeOrderRequestSchema = Type.Record(Type.String(), Type.String(), {
  ref: 'changeOrderRequest',
  description:
    'All properties with the prefix order_ are translated in the list of values /user/lov#OrderMetaInfoPosted',
  examples: [
    {
      order_Shipping_CarrierName: 'La poste',
      order_Shipping_EstimatedDeliveryDate: '2014-09-24T09:58:00Z',
      order_Shipping_FulfillmentDate: '2014-09-23T09:58:00Z',
      order_Shipping_ShipperTrackingNumber: '1H01845163783',
      order_Shipping_ShippingUrl: 'https://trackingpackage.com?number=1H01845163783',
    },
  ],
})

export type ChangeOrderRequest = Static<typeof ChangeOrderRequestSchema>

export const EtagSchema = Type.String({
  ref: 'etag',
  description:
    'ETag value to identify the order.\\\nThis information is required for the operation GetOrder and ChangeOrder.\\\nFor more details go to this link: http://tools.ietf.org/html/rfc7232#section-2.3\n',
  examples: ['"ca071a4580129f932a03971968ffef69"'],
})

export type Etag = Static<typeof EtagSchema>

export const OrderIdentifierWithETagSchema = Type.Intersect(
  [
    OrderIdentifierSchema,
    Type.Object({
      etag: EtagSchema,
      marketplaceTechnicalCode: Type.Unknown(),
      accountId: Type.Unknown(),
      beezUPOrderId: Type.Unknown(),
    }),
  ],
  { ref: 'orderIdentifierWithETag' },
)

export type OrderIdentifierWithETag = Static<typeof OrderIdentifierWithETagSchema>

export const ChangeOrderListRequestItemSchema = Type.Object(
  {
    changeOrderRequest: Type.Optional(ChangeOrderRequestSchema),
    order: OrderIdentifierWithETagSchema,
  },
  {
    ref: 'changeOrderListRequestItem',
    description: 'Contains the order identifier and the change order request',
  },
)

export type ChangeOrderListRequestItem = Static<typeof ChangeOrderListRequestItemSchema>

export const ChangeOrderListRequestSchema = Type.Object(
  {
    changeOrders: Type.Array(ChangeOrderListRequestItemSchema, {
      description: 'The change order operations',
    }),
  },
  {
    ref: 'changeOrderListRequest',
    description: 'Contains all change order operations you want to make.  (max 100 items per call)',
  },
)

export type ChangeOrderListRequest = Static<typeof ChangeOrderListRequestSchema>

export const ChangeOrderListRequestItemV2Schema = Type.Object(
  { changeOrderRequest: Type.Optional(ChangeOrderRequestSchema), order: OrderIdentifierSchema },
  {
    ref: 'changeOrderListRequestItemV2',
    description: 'Contains the order identifier and the change order request',
  },
)

export type ChangeOrderListRequestItemV2 = Static<typeof ChangeOrderListRequestItemV2Schema>

export const ChangeOrderListRequestV2Schema = Type.Object(
  {
    changeOrders: Type.Array(ChangeOrderListRequestItemV2Schema, {
      description: 'The change order operations',
    }),
  },
  {
    ref: 'changeOrderListRequestV2',
    description: 'Contains all change order operations you want to make.  (max 100 items per call)',
  },
)

export type ChangeOrderListRequestV2 = Static<typeof ChangeOrderListRequestV2Schema>

export const ExecutionUUIDSchema = Type.String({
  ref: 'executionUUID',
  format: 'uuid',
  description: 'The execution identifier',
  examples: ['8D4176FA78D5A7Fffa91e9edc694ec5858be9a1b109507c'],
})

export type ExecutionUUID = Static<typeof ExecutionUUIDSchema>

export const SourceTypeSchema = Type.Union([Type.Literal('Api'), Type.Literal('Go')], {
  ref: 'sourceType',
  description: 'Indicates the origin of the operation',
  examples: ['Api'],
})

export type SourceType = Static<typeof SourceTypeSchema>

export const ChangeOrderReportingSchema = Type.Object(
  {
    changeOrderType: Type.Optional(BusinessOperationTypeSchema),
    creationUtcDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The creation UTC date of the execution',
        examples: ['2017-04-01T13:10:03Z'],
      }),
    ),
    details: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    errorMessage: Type.Optional(
      Type.String({
        description: 'The error message during the execution',
        examples: ['This is an error message'],
      }),
    ),
    executionUUID: Type.Optional(ExecutionUUIDSchema),
    ipAddress: Type.Optional(
      Type.String({
        description: 'The IP address who request this operation',
        examples: ['127.0.0.1'],
      }),
    ),
    lastUpdateUtcDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The last update UTC date of the execution',
        examples: ['2017-04-01T13:10:05Z'],
      }),
    ),
    processingStatus: Type.Optional(
      Type.String({ description: 'The processing status of the execution', examples: ['Done'] }),
    ),
    sourceType: Type.Optional(SourceTypeSchema),
    sourceUserId: Type.Optional(BeezUPCommonUserIdSchema),
    sourceUserName: Type.Optional(Type.String({ examples: ['Guillaume Tell'] })),
    testMode: Type.Optional(
      Type.Boolean({ description: 'This operation was a test', examples: ['false'] }),
    ),
  },
  { ref: 'changeOrderReporting', description: 'The reporting related to a change order operation' },
)

export type ChangeOrderReporting = Static<typeof ChangeOrderReportingSchema>

export const ChangePasswordRequestSchema = Type.Object(
  {
    newPassword: Type.String({
      description:
        'Your new password. Which must respect the same constraints as the user registeration',
    }),
    oldPassword: Type.String({ description: 'Your current password' }),
  },
  { ref: 'changePasswordRequest' },
)

export type ChangePasswordRequest = Static<typeof ChangePasswordRequestSchema>

export const ChangeUserColumnNameRequestSchema = Type.Object(
  { userColumName: UserColumNameSchema },
  {
    ref: 'changeUserColumnNameRequest',
    description: 'The message request for the change user column name',
  },
)

export type ChangeUserColumnNameRequest = Static<typeof ChangeUserColumnNameRequestSchema>

export const ChannelCatalogCategoryMappingSettingsSchema = Type.Object(
  {
    categoryMappingDisabledByMerchant: Type.Optional(
      Type.Boolean({
        description:
          "Optional parameter. Indicates that you have decided to do not map your categories with the channel's categories.",
        examples: ['false'],
      }),
    ),
  },
  { ref: 'channelCatalogCategoryMappingSettings' },
)

export type ChannelCatalogCategoryMappingSettings = Static<
  typeof ChannelCatalogCategoryMappingSettingsSchema
>

export const ChannelCategorySettingsSchema = Type.Object(
  {
    mappingLeafRequired: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the category mapping is required on category path leaf or not',
        examples: ['true'],
      }),
    ),
    mappingRequired: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the category mapping is required, otherwise you can map the categories but it will not block the publication of your catalog',
        examples: ['true'],
      }),
    ),
  },
  { ref: 'channelCategorySettings' },
)

export type ChannelCategorySettings = Static<typeof ChannelCategorySettingsSchema>

export const CostTypeSchema = Type.Union(
  [
    Type.Literal('CPC_Global'),
    Type.Literal('CPA_Global'),
    Type.Literal('CPC_ByCategory'),
    Type.Literal('CPA_ByCategory'),
    Type.Literal('Fixed_Global'),
  ],
  {
    ref: 'costType',
    description:
      'CPC means cost per click.\nCPA means cost per action.\nYou can have CPC/CPA with a global cost value.\nYou can have CPC/CPA by category the cost value MUST be null\nYou can have global fixed price.\n',
    examples: ['Fixed_Global'],
  },
)

export type CostType = Static<typeof CostTypeSchema>

export const ChannelCostSettingsSchema = Type.Object(
  {
    costType: CostTypeSchema,
    globalCostValue: Type.Optional(
      Type.Number({
        description: 'In case of global cost type, you have to indicate the cost value.',
        examples: ['10.21'],
      }),
    ),
  },
  {
    ref: 'channelCostSettings',
    description: 'Indicate the default configuration of the cost on this channel.',
  },
)

export type ChannelCostSettings = Static<typeof ChannelCostSettingsSchema>

export const ChannelCatalogColumnMappingSchema = Type.Object(
  {
    catalogColumnId: Type.Optional(BeezUPCommonCatalogColumnIdSchema),
    channelCategoryPath: Type.Optional(BeezUPCommonChannelCategoryPathSchema),
    channelColumnId: BeezUPCommonChannelColumnIdSchema,
  },
  {
    ref: 'channelCatalogColumnMapping',
    description:
      'Represent a mapping between a channel column (considering channel category mapping) and a catalog column',
  },
)

export type ChannelCatalogColumnMapping = Static<typeof ChannelCatalogColumnMappingSchema>

export const ChannelCatalogColumnMappingWithNameSchema = Type.Intersect(
  [
    ChannelCatalogColumnMappingSchema,
    Type.Object({
      catalogBeezUPColumnName: Type.Optional(BeezUPCommonBeezUPColumnNameSchema),
      catalogColumnName: Type.Optional(BeezUPCommonCatalogColumnUserNameSchema),
      channelBeezUPColumnName: Type.Optional(BeezUPCommonBeezUPColumnNameSchema),
      channelColumnName: BeezUPCommonChannelColumnNameSchema,
      channelColumnId: Type.Unknown(),
    }),
  ],
  { ref: 'channelCatalogColumnMappingWithName' },
)

export type ChannelCatalogColumnMappingWithName = Static<
  typeof ChannelCatalogColumnMappingWithNameSchema
>

export const ChannelCatalogColumnMappingListWithNameSchema = Type.Array(
  ChannelCatalogColumnMappingWithNameSchema,
  {
    ref: 'channelCatalogColumnMappingListWithName',
    description: 'The column mapping list between a channel and a catalog',
  },
)

export type ChannelCatalogColumnMappingListWithName = Static<
  typeof ChannelCatalogColumnMappingListWithNameSchema
>

export const CostSettingsSchema = Type.Object(
  {
    costType: CostTypeSchema,
    globalCostValue: Type.Optional(
      Type.Number({
        description: 'In case of global cost type, you have to indicate the cost value.',
        examples: ['10.21'],
      }),
    ),
  },
  {
    ref: 'costSettings',
    description:
      'If this property is not indicated please force the user to configure the cost settings.\nDefines the cost type you have on this channel with the cost value.\n',
  },
)

export type CostSettings = Static<typeof CostSettingsSchema>

export const ExclusionFilterNameSchema = Type.String({
  ref: 'exclusionFilterName',
  description: 'The exclusion filter name',
  examples: ['Exclude sony products'],
})

export type ExclusionFilterName = Static<typeof ExclusionFilterNameSchema>

export const FilterOperatorNameSchema = Type.String({
  ref: 'filterOperatorName',
  description: 'The exclusion filter operator name',
  examples: ['Contains'],
})

export type FilterOperatorName = Static<typeof FilterOperatorNameSchema>

export const ExclusionFilterSchema = Type.Object(
  {
    channelColumnId: BeezUPCommonChannelColumnIdSchema,
    enabled: Type.Boolean({
      description: 'indicates if the filter is currently enable.',
      examples: ['true'],
    }),
    groupId: Type.String({
      description:
        'Indicate the filter\'s group. All filters in the same group means an "AND" operation in the filter group',
      examples: ['d9833f4b-718a-436f-bab5-89da3d21bf60'],
    }),
    name: ExclusionFilterNameSchema,
    operatorName: FilterOperatorNameSchema,
    position: Type.Integer({
      minimum: 1,
      description: 'The position of the exclusion filter',
      examples: ['1'],
    }),
    positionInGroup: Type.Integer({
      minimum: 1,
      description:
        'Indicate the filter group position. This information is used for the UI purpose and must be unique in the filter group.',
      examples: ['1'],
    }),
    value: Type.Optional(
      Type.String({
        maxLength: 4000,
        description: 'The value indicate by the user when the filter operation requires it.',
        examples: ['sony'],
      }),
    ),
  },
  { ref: 'exclusionFilter', description: 'The exclusion filter' },
)

export type ExclusionFilter = Static<typeof ExclusionFilterSchema>

export const ExclusionFiltersSchema = Type.Array(ExclusionFilterSchema, {
  ref: 'exclusionFilters',
  description: 'The exclusion filter list',
})

export type ExclusionFilters = Static<typeof ExclusionFiltersSchema>

export const GeneralSettingsSchema = Type.Object(
  {
    acceptToPublishInfo: Type.Boolean({
      description:
        'If true then you authorize disclosure of my statistics generated from clicks and sales',
      examples: ['true'],
    }),
    activeBeezUPTracking: Type.Optional(
      Type.Boolean({
        description: 'Activate BeezUP tracking for my statistics (checked by default)',
        examples: ['true'],
        default: true,
      }),
    ),
    doNotExportOutOfStockProducts: Type.Boolean({
      description:
        'Do not export "out of stock" products. Note: this option is not taken into account by the counter.\n',
      examples: ['true'],
    }),
  },
  {
    ref: 'generalSettings',
    description: 'Represents the general settings of your channel catalog',
  },
)

export type GeneralSettings = Static<typeof GeneralSettingsSchema>

export const LinksGetChannelCatalogCategoriesLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      description: 'If you did not configure the cost settings this link will not be displayed.',
    }),
    Type.Any({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/categories',
          method: 'GET',
        },
      ],
    }),
  ],
  { ref: 'links.GetChannelCatalogCategoriesLink' },
)

export type LinksGetChannelCatalogCategoriesLink = Static<
  typeof LinksGetChannelCatalogCategoriesLinkSchema
>

export const ExternalLinksGetChannelInfoLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [{ href: '/v2/user/channels/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0', method: 'GET' }],
    }),
  ],
  { ref: 'externalLinks.GetChannelInfoLink' },
)

export type ExternalLinksGetChannelInfoLink = Static<typeof ExternalLinksGetChannelInfoLinkSchema>

export const LinksConfigureChannelCatalogColumnMappingsLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/columnMappings',
          method: 'PUT',
        },
      ],
    }),
  ],
  { ref: 'links.ConfigureChannelCatalogColumnMappingsLink' },
)

export type LinksConfigureChannelCatalogColumnMappingsLink = Static<
  typeof LinksConfigureChannelCatalogColumnMappingsLinkSchema
>

export const LinksConfigureChannelCatalogCostSettingsLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/settings/cost',
          method: 'POST',
        },
      ],
    }),
  ],
  { ref: 'links.ConfigureChannelCatalogCostSettingsLink' },
)

export type LinksConfigureChannelCatalogCostSettingsLink = Static<
  typeof LinksConfigureChannelCatalogCostSettingsLinkSchema
>

export const LinksConfigureChannelCatalogGeneralSettingsLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/settings/general',
          method: 'POST',
        },
      ],
    }),
  ],
  { ref: 'links.ConfigureChannelCatalogGeneralSettingsLink' },
)

export type LinksConfigureChannelCatalogGeneralSettingsLink = Static<
  typeof LinksConfigureChannelCatalogGeneralSettingsLinkSchema
>

export const LinksDeleteChannelCatalogLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        { href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0', method: 'DELETE' },
      ],
    }),
  ],
  { ref: 'links.DeleteChannelCatalogLink' },
)

export type LinksDeleteChannelCatalogLink = Static<typeof LinksDeleteChannelCatalogLinkSchema>

export const LinksDisableChannelCatalogLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/disable',
          method: 'POST',
        },
      ],
    }),
  ],
  { ref: 'links.DisableChannelCatalogLink' },
)

export type LinksDisableChannelCatalogLink = Static<typeof LinksDisableChannelCatalogLinkSchema>

export const LinksDisableChannelCatalogCategoryMappingLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/categories/disableMapping',
          method: 'POST',
        },
      ],
    }),
  ],
  { ref: 'links.DisableChannelCatalogCategoryMappingLink' },
)

export type LinksDisableChannelCatalogCategoryMappingLink = Static<
  typeof LinksDisableChannelCatalogCategoryMappingLinkSchema
>

export const LinksEnableChannelCatalogLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/enable',
          method: 'POST',
        },
      ],
    }),
  ],
  { ref: 'links.EnableChannelCatalogLink' },
)

export type LinksEnableChannelCatalogLink = Static<typeof LinksEnableChannelCatalogLinkSchema>

export const LinksGetChannelCatalogExclusionFiltersLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/exclusionFilters',
          method: 'GET',
        },
      ],
    }),
  ],
  { ref: 'links.GetChannelCatalogExclusionFiltersLink' },
)

export type LinksGetChannelCatalogExclusionFiltersLink = Static<
  typeof LinksGetChannelCatalogExclusionFiltersLinkSchema
>

export const LinksGetChannelCatalogExportationCacheInfoLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/exportations/cache',
          method: 'GET',
        },
      ],
    }),
  ],
  { ref: 'links.GetChannelCatalogExportationCacheInfoLink' },
)

export type LinksGetChannelCatalogExportationCacheInfoLink = Static<
  typeof LinksGetChannelCatalogExportationCacheInfoLinkSchema
>

export const ExternalLinksGetChannelCatalogMarketplaceSettingsLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/marketplaces/channelcatatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/settings',
          method: 'GET',
        },
      ],
    }),
  ],
  { ref: 'externalLinks.GetChannelCatalogMarketplaceSettingsLink' },
)

export type ExternalLinksGetChannelCatalogMarketplaceSettingsLink = Static<
  typeof ExternalLinksGetChannelCatalogMarketplaceSettingsLinkSchema
>

export const LinksGetChannelCatalogProductInfoListLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/products',
          method: 'POST',
        },
      ],
    }),
  ],
  { ref: 'links.GetChannelCatalogProductInfoListLink' },
)

export type LinksGetChannelCatalogProductInfoListLink = Static<
  typeof LinksGetChannelCatalogProductInfoListLinkSchema
>

export const LinksReenableChannelCatalogCategoryMappingLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/categories/reenableMapping',
          method: 'POST',
        },
      ],
    }),
  ],
  { ref: 'links.ReenableChannelCatalogCategoryMappingLink' },
)

export type LinksReenableChannelCatalogCategoryMappingLink = Static<
  typeof LinksReenableChannelCatalogCategoryMappingLinkSchema
>

export const LinksGetChannelCatalogLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        { href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0', method: 'GET' },
      ],
    }),
  ],
  { ref: 'links.GetChannelCatalogLink' },
)

export type LinksGetChannelCatalogLink = Static<typeof LinksGetChannelCatalogLinkSchema>

export const ChannelCatalogLinksSchema = Type.Object(
  {
    categoryMappings: Type.Optional(LinksGetChannelCatalogCategoriesLinkSchema),
    channelInfo: Type.Optional(ExternalLinksGetChannelInfoLinkSchema),
    configureColumnMappings: Type.Optional(LinksConfigureChannelCatalogColumnMappingsLinkSchema),
    configureCostSettings: Type.Optional(LinksConfigureChannelCatalogCostSettingsLinkSchema),
    configureGeneralSettings: Type.Optional(LinksConfigureChannelCatalogGeneralSettingsLinkSchema),
    delete: Type.Optional(LinksDeleteChannelCatalogLinkSchema),
    disable: Type.Optional(LinksDisableChannelCatalogLinkSchema),
    disableCategoryMappings: Type.Optional(LinksDisableChannelCatalogCategoryMappingLinkSchema),
    enable: Type.Optional(LinksEnableChannelCatalogLinkSchema),
    exclusionFilters: Type.Optional(LinksGetChannelCatalogExclusionFiltersLinkSchema),
    exportationCacheInfo: Type.Optional(LinksGetChannelCatalogExportationCacheInfoLinkSchema),
    marketplaceSettings: Type.Optional(ExternalLinksGetChannelCatalogMarketplaceSettingsLinkSchema),
    products: Type.Optional(LinksGetChannelCatalogProductInfoListLinkSchema),
    reenableCategoryMappings: Type.Optional(LinksReenableChannelCatalogCategoryMappingLinkSchema),
    self: LinksGetChannelCatalogLinkSchema,
  },
  {
    ref: 'channelCatalogLinks',
    description: 'Indicates the actions you can do on a channel catalog',
  },
)

export type ChannelCatalogLinks = Static<typeof ChannelCatalogLinksSchema>

export const ColumnMappingStatusSchema = Type.Union(
  [Type.Literal('warning'), Type.Literal('success'), Type.Literal('failed')],
  { ref: 'columnMappingStatus', examples: ['success'] },
)

export type ColumnMappingStatus = Static<typeof ColumnMappingStatusSchema>

export const ChannelCatalogStateSchema = Type.Object(
  {
    apiSettingsStatus: Type.Optional(BeezUPCommonApiSettingsStatusSchema),
    categoryMappingState: CategoryMappingStateSchema,
    columnMappingStatus: ColumnMappingStatusSchema,
    exportedProductCount: Type.Integer({ examples: ['101'] }),
  },
  { ref: 'channelCatalogState', description: 'Channel Catalog State' },
)

export type ChannelCatalogState = Static<typeof ChannelCatalogStateSchema>

export const ChannelCatalogSchema = Type.Intersect(
  [
    BeezUPCommonChannelBasicInfoSchema,
    Type.Object(
      {
        categoryMappingSettings: Type.Optional(ChannelCatalogCategoryMappingSettingsSchema),
        channelCatalogId: BeezUPCommonChannelCatalogIdSchema,
        channelCategorySettings: ChannelCategorySettingsSchema,
        channelCostSettings: ChannelCostSettingsSchema,
        columnMappings: Type.Optional(ChannelCatalogColumnMappingListWithNameSchema),
        costSettings: Type.Optional(CostSettingsSchema),
        enabled: Type.Boolean({
          description: 'Indicates if the channel catalog is enable',
          examples: ['true'],
        }),
        exclusionFilters: Type.Optional(ExclusionFiltersSchema),
        exportUrl: Type.Optional(BeezUPCommonHttpUrlSchema),
        generalSettings: GeneralSettingsSchema,
        isMarketplace: Type.Boolean({
          description: 'Indicates if this channel catalog is related to a marketplace',
          examples: ['true'],
        }),
        links: ChannelCatalogLinksSchema,
        state: ChannelCatalogStateSchema,
        storeId: BeezUPCommonStoreIdSchema,
        types: Type.Array(Type.String(), {
          description: 'The channel type list related to the channel',
          examples: [['Marketplace']],
        }),
        channelId: Type.Unknown(),
        channelName: Type.Unknown(),
        channelImageUrl: Type.Unknown(),
      },
      { description: 'The channel catalog' },
    ),
  ],
  { ref: 'channelCatalog' },
)

export type ChannelCatalog = Static<typeof ChannelCatalogSchema>

export const ChannelCatalogCategoryCostValueSchema = Type.Number({
  ref: 'channelCatalogCategoryCostValue',
  description:
    'In case of CPC_ByCategory or CPA_ByCategory cost type, you have to indicate the cost value.',
  examples: ['10.21'],
})

export type ChannelCatalogCategoryCostValue = Static<typeof ChannelCatalogCategoryCostValueSchema>

export const ChannelCatalogCategoryConfigurationSchema = Type.Object(
  {
    autoMapNewSubCategories: Type.Boolean({
      description:
        'Great feature! In case of mapping to parent catalog category, you can ask to automatically map new sub catalog category in the next importation to this channel category path.',
      examples: ['true'],
    }),
    catalogCategoryPath: BeezUPCommonCatalogCategoryPathSchema,
    channelCategoryPath: Type.Optional(BeezUPCommonChannelCategoryPathSchema),
    costValue: Type.Optional(ChannelCatalogCategoryCostValueSchema),
  },
  {
    ref: 'channelCatalogCategoryConfiguration',
    description:
      'Represent a mapping between a catalog category path and a channel category path.\nThe cost on this mapping can be applied.\n',
  },
)

export type ChannelCatalogCategoryConfiguration = Static<
  typeof ChannelCatalogCategoryConfigurationSchema
>

export const LinksConfigureChannelCatalogCategoryLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/category/configure',
          method: 'POST',
        },
      ],
    }),
  ],
  { ref: 'links.ConfigureChannelCatalogCategoryLink' },
)

export type LinksConfigureChannelCatalogCategoryLink = Static<
  typeof LinksConfigureChannelCatalogCategoryLinkSchema
>

export const ChannelCatalogCategoryMappingInfoLinksSchema = Type.Object(
  { configureCategories: Type.Optional(LinksConfigureChannelCatalogCategoryLinkSchema) },
  { ref: 'channelCatalogCategoryMappingInfoLinks' },
)

export type ChannelCatalogCategoryMappingInfoLinks = Static<
  typeof ChannelCatalogCategoryMappingInfoLinksSchema
>

export const ChannelCatalogCategoryConfigurationInfoSchema = Type.Object(
  {
    catalogCategoryPath: BeezUPCommonCatalogCategoryPathSchema,
    channelCategoryPath: Type.Optional(BeezUPCommonChannelCategoryPathSchema),
    costValue: Type.Optional(ChannelCatalogCategoryCostValueSchema),
    links: ChannelCatalogCategoryMappingInfoLinksSchema,
  },
  {
    ref: 'channelCatalogCategoryConfigurationInfo',
    description: 'For all catalog categories the current mapping applied',
  },
)

export type ChannelCatalogCategoryConfigurationInfo = Static<
  typeof ChannelCatalogCategoryConfigurationInfoSchema
>

export const CostStatusSchema = Type.Union(
  [Type.Literal('required'), Type.Literal('optional'), Type.Literal('notConfigurable')],
  { ref: 'costStatus', examples: ['required'] },
)

export type CostStatus = Static<typeof CostStatusSchema>

export const ChannelCatalogCategoryMappingsLinksSchema = Type.Object(
  {
    disable: Type.Optional(LinksDisableChannelCatalogCategoryMappingLinkSchema),
    reenable: Type.Optional(LinksReenableChannelCatalogCategoryMappingLinkSchema),
    self: LinksGetChannelCatalogCategoriesLinkSchema,
  },
  {
    ref: 'channelCatalogCategoryMappingsLinks',
    description: 'The action you can do on the category mappings',
  },
)

export type ChannelCatalogCategoryMappingsLinks = Static<
  typeof ChannelCatalogCategoryMappingsLinksSchema
>

export const MappingStatusSchema = Type.Union(
  [Type.Literal('required'), Type.Literal('optional'), Type.Literal('notConfigurable')],
  { ref: 'mappingStatus', examples: ['required'] },
)

export type MappingStatus = Static<typeof MappingStatusSchema>

export const ChannelCatalogCategoryConfigurationListSchema = Type.Object(
  {
    channelCatalogCategoryConfigurations: Type.Array(ChannelCatalogCategoryConfigurationInfoSchema),
    costStatus: CostStatusSchema,
    links: ChannelCatalogCategoryMappingsLinksSchema,
    mappingStatus: MappingStatusSchema,
  },
  { ref: 'channelCatalogCategoryConfigurationList' },
)

export type ChannelCatalogCategoryConfigurationList = Static<
  typeof ChannelCatalogCategoryConfigurationListSchema
>

export const ChannelCatalogColumnMappingListSchema = Type.Array(ChannelCatalogColumnMappingSchema, {
  ref: 'channelCatalogColumnMappingList',
  description: 'The column mapping list between a channel and a catalog',
})

export type ChannelCatalogColumnMappingList = Static<typeof ChannelCatalogColumnMappingListSchema>

export const ChannelCatalogExportCacheInfoSchema = Type.Object(
  {
    cacheStatus: Type.String({ description: 'The cache status', examples: ['ReadyForGeneration'] }),
    expirationUtcDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The expiration UTC date of the cache',
        examples: ['2014-08-25T08:02:31.584Z'],
      }),
    ),
    feedUrl: Type.Optional(
      Type.String({
        description: 'The feed url',
        examples: ['https://www.scootmotoshop.com/feed.xml'],
      }),
    ),
    lastContentChangeUtcDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The last content change UTC date',
        examples: ['2014-08-25T07:30:31.584Z'],
      }),
    ),
    lastUpdateUtcDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The last update UTC date of the cache',
        examples: ['2014-08-25T07:32:31.584Z'],
      }),
    ),
  },
  { ref: 'channelCatalogExportCacheInfo' },
)

export type ChannelCatalogExportCacheInfo = Static<typeof ChannelCatalogExportCacheInfoSchema>

export const LinksClearChannelCatalogExportationCacheLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/exportations/cache/clear',
          method: 'POST',
        },
      ],
    }),
  ],
  { ref: 'links.ClearChannelCatalogExportationCacheLink' },
)

export type LinksClearChannelCatalogExportationCacheLink = Static<
  typeof LinksClearChannelCatalogExportationCacheLinkSchema
>

export const ChannelCatalogExportCacheInfoResponseLinksSchema = Type.Object(
  {
    clear: Type.Optional(LinksClearChannelCatalogExportationCacheLinkSchema),
    self: LinksGetChannelCatalogExportationCacheInfoLinkSchema,
  },
  { ref: 'channelCatalogExportCacheInfoResponseLinks' },
)

export type ChannelCatalogExportCacheInfoResponseLinks = Static<
  typeof ChannelCatalogExportCacheInfoResponseLinksSchema
>

export const ChannelCatalogExportCacheInfoResponseSchema = Type.Object(
  {
    cacheInfo: ChannelCatalogExportCacheInfoSchema,
    links: ChannelCatalogExportCacheInfoResponseLinksSchema,
  },
  { ref: 'channelCatalogExportCacheInfoResponse' },
)

export type ChannelCatalogExportCacheInfoResponse = Static<
  typeof ChannelCatalogExportCacheInfoResponseSchema
>

export const ChannelCatalogExportationReportingSchema = Type.Object(
  {
    cacheStatus: Type.Optional(
      Type.String({
        description: 'The cache status during the exportation',
        examples: ['Available'],
      }),
    ),
    clientIpAddress: Type.String({
      description: 'The IP address of the client who requests this exportation',
      examples: ['42.101.42.101'],
    }),
    clientUserAgent: Type.String({
      description: 'The http header User-Agent sent by the client who requests this operation',
      examples: ['Wget/1.13.4 (linux-gnu)'],
    }),
    exportationDuration: Type.Optional(
      Type.String({
        pattern:
          '(00:1[5-9])|(00:[2-5][0-9])|(0[1-9]:[0-5][0-9])|(1[0-9]:[0-5][0-9])|(2[0-3]:[0-5][0-9])',
        description: "The exportation duration. \\\n'00:01:00' measn 1 minute.\n",
        examples: ['00:01:00'],
      }),
    ),
    exportationUtcDate: Type.String({
      format: 'date-time',
      description: 'The exportation UTC date',
      examples: ['2014-08-25T07:32:31.584Z'],
    }),
    exportedProductCount: Type.Optional(
      Type.Integer({
        description: 'The exportated product count during this exportation',
        examples: ['10142'],
      }),
    ),
  },
  { ref: 'channelCatalogExportationReporting' },
)

export type ChannelCatalogExportationReporting = Static<
  typeof ChannelCatalogExportationReportingSchema
>

export const LinksGetChannelCatalogExportationHistoryLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/exportations/history',
          method: 'GET',
        },
      ],
    }),
  ],
  { ref: 'links.GetChannelCatalogExportationHistoryLink' },
)

export type LinksGetChannelCatalogExportationHistoryLink = Static<
  typeof LinksGetChannelCatalogExportationHistoryLinkSchema
>

export const ChannelCatalogExportationHistoryLinksSchema = Type.Object(
  { self: Type.Optional(LinksGetChannelCatalogExportationHistoryLinkSchema) },
  { ref: 'channelCatalogExportationHistoryLinks' },
)

export type ChannelCatalogExportationHistoryLinks = Static<
  typeof ChannelCatalogExportationHistoryLinksSchema
>

export const ChannelCatalogExportationHistorySchema = Type.Object(
  {
    exportations: Type.Array(ChannelCatalogExportationReportingSchema),
    links: ChannelCatalogExportationHistoryLinksSchema,
    paginationResult: Type.Optional(BeezUPCommonPaginationResultSchema),
  },
  { ref: 'channelCatalogExportationHistory' },
)

export type ChannelCatalogExportationHistory = Static<typeof ChannelCatalogExportationHistorySchema>

export const LinksAddChannelCatalogLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({ examples: [{ href: '/v2/user/channelCatalogs', method: 'POST' }] }),
  ],
  { ref: 'links.AddChannelCatalogLink' },
)

export type LinksAddChannelCatalogLink = Static<typeof LinksAddChannelCatalogLinkSchema>

export const ExternalLinksCatalogGetBeezUPColumnsLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({ examples: [{ href: '/v2/user/catalogs/beezUPColumns', method: 'GET' }] }),
  ],
  { ref: 'externalLinks.Catalog_GetBeezUPColumnsLink' },
)

export type ExternalLinksCatalogGetBeezUPColumnsLink = Static<
  typeof ExternalLinksCatalogGetBeezUPColumnsLinkSchema
>

export const LinksGetChannelCatalogFilterOperatorsLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({ examples: [{ href: '/v2/user/channelCatalogs/filterOperators', method: 'GET' }] }),
  ],
  { ref: 'links.GetChannelCatalogFilterOperatorsLink' },
)

export type LinksGetChannelCatalogFilterOperatorsLink = Static<
  typeof LinksGetChannelCatalogFilterOperatorsLinkSchema
>

export const LinksGetChannelCatalogsLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({ examples: [{ href: '/v2/user/channelCatalogs', method: 'GET' }] }),
  ],
  { ref: 'links.GetChannelCatalogsLink' },
)

export type LinksGetChannelCatalogsLink = Static<typeof LinksGetChannelCatalogsLinkSchema>

export const ChannelCatalogListLinksSchema = Type.Object(
  {
    add: Type.Optional(LinksAddChannelCatalogLinkSchema),
    beezUPColumns: Type.Optional(ExternalLinksCatalogGetBeezUPColumnsLinkSchema),
    filterOperators: Type.Optional(LinksGetChannelCatalogFilterOperatorsLinkSchema),
    self: Type.Optional(LinksGetChannelCatalogsLinkSchema),
  },
  {
    ref: 'channelCatalogListLinks',
    description:
      'Indicates how global actions you can do like how to create a channel catalog, exclusion filter operators, etc...\n',
  },
)

export type ChannelCatalogListLinks = Static<typeof ChannelCatalogListLinksSchema>

export const ChannelCatalogListLovLinksSchema = Type.Object(
  {
    channelCatalogExclusionFilterOperatorLov: Type.Optional(BeezUPCommonLOVLink3Schema),
    channelCatalogExportCacheStatusLov: Type.Optional(BeezUPCommonLOVLink3Schema),
  },
  { ref: 'channelCatalogListLovLinks' },
)

export type ChannelCatalogListLovLinks = Static<typeof ChannelCatalogListLovLinksSchema>

export const ChannelCatalogListSchema = Type.Object(
  {
    channelCatalogs: Type.Optional(
      Type.Record(Type.String(), ChannelCatalogSchema, {
        description: 'The channel catalog list. The key is the channel catalog identifier',
      }),
    ),
    links: Type.Optional(ChannelCatalogListLinksSchema),
    lovLinks: Type.Optional(ChannelCatalogListLovLinksSchema),
  },
  { ref: 'channelCatalogList', description: 'This is the index of the channel catalog API' },
)

export type ChannelCatalogList = Static<typeof ChannelCatalogListSchema>

export const ChannelCatalogMarketplacePropertyDiscriminatorTypeSchema = Type.Union(
  [
    Type.Literal('channelCatalogMarketplaceStringProperty'),
    Type.Literal('channelCatalogMarketplaceIntegerProperty'),
    Type.Literal('channelCatalogMarketplaceBooleanProperty'),
    Type.Literal('channelCatalogMarketplaceNumberProperty'),
  ],
  { ref: 'channelCatalogMarketplacePropertyDiscriminatorType', examples: ['string'] },
)

export type ChannelCatalogMarketplacePropertyDiscriminatorType = Static<
  typeof ChannelCatalogMarketplacePropertyDiscriminatorTypeSchema
>

export const ChannelCatalogMarketplacePropertyNameSchema = Type.String({
  ref: 'channelCatalogMarketplacePropertyName',
  description: 'Channel catalog marketplace property name',
  examples: ['PaypalAddress'],
})

export type ChannelCatalogMarketplacePropertyName = Static<
  typeof ChannelCatalogMarketplacePropertyNameSchema
>

export const TypeSchema = Type.Union(
  [
    Type.Literal('string'),
    Type.Literal('integer'),
    Type.Literal('boolean'),
    Type.Literal('number'),
  ],
  { ref: 'type', description: 'The Data Type', examples: ['string'] },
)

export type TypeType = Static<typeof TypeSchema>

export const ChannelCatalogMarketplacePropertySchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'Indicate the description of the property',
        examples: ['If true allows to retireve one marketplace country only'],
      }),
    ),
    discriminatorType: ChannelCatalogMarketplacePropertyDiscriminatorTypeSchema,
    info: Type.Optional(BeezUPCommonInfoSummariesSchema),
    lovLink: Type.Optional(BeezUPCommonLOVLink3Schema),
    lovRequired: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the property value must be in the list of value.',
        examples: ['true'],
        default: false,
      }),
    ),
    maxItems: Type.Optional(
      Type.Integer({
        minimum: 1,
        description: 'Indicates the maximum item count of the property value',
        examples: ['2'],
        default: 1,
      }),
    ),
    maxLength: Type.Optional(
      Type.Integer({
        minimum: 1,
        description: 'Indicates the maximum size of the property value',
        examples: ['500'],
      }),
    ),
    minItems: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'Indicates the minimum item count of the property value.',
        examples: ['1'],
        default: 1,
      }),
    ),
    minLength: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'Indicates the minimum size of the property value',
        examples: ['1'],
        default: 0,
      }),
    ),
    name: ChannelCatalogMarketplacePropertyNameSchema,
    offerIdRequired: Type.Optional(
      Type.Integer({
        description: 'Indicates the offer identifier required to configure this property.',
        examples: ['10'],
      }),
    ),
    pattern: Type.Optional(
      Type.String({
        description:
          'Channel catalog marketplace setting value format validation regular expression',
        examples: [
          '(?:[a-z0-9!#$%&\'*+/=?^_`{|}~-]+(?:\\.[a-z0-9!#$%&\'*+/=?^_`{|}~-]+)*|"(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21\\x23-\\x5b\\x5d-\\x7f]|\\\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])*")@(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?|\\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[a-z0-9-]*[a-z0-9]:(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21-\\x5a\\x53-\\x7f]|\\\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])+)\\])',
        ],
      }),
    ),
    position: Type.Integer({
      minimum: 1,
      description: 'Indicate the position of the property in the display group',
      examples: ['1'],
    }),
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'Indicate if the value cannot be changed. This is used for example for ebay token that should not be changed.',
        examples: ['false'],
        default: false,
      }),
    ),
    required: Type.Optional(
      Type.Boolean({
        description: 'Indicate if the property is required or not',
        examples: ['true'],
        default: false,
      }),
    ),
    type: TypeSchema,
    visible: Type.Optional(
      Type.Boolean({
        description: 'Indicates if this property should be displayed in the configuration page.',
        examples: ['true'],
        default: true,
      }),
    ),
  },
  {
    ref: 'channelCatalogMarketplaceProperty',
    description: 'Model for fetching a channel catalog marketplace property',
  },
)

export type ChannelCatalogMarketplaceProperty = Static<
  typeof ChannelCatalogMarketplacePropertySchema
>

export const ChannelCatalogMarketplaceBooleanPropertySchema = Type.Intersect(
  [
    ChannelCatalogMarketplacePropertySchema,
    Type.Object({
      default: Type.Optional(
        Type.Boolean({
          description: 'Indicate the default values of the property',
          examples: ['false'],
        }),
      ),
    }),
  ],
  { ref: 'channelCatalogMarketplaceBooleanProperty' },
)

export type ChannelCatalogMarketplaceBooleanProperty = Static<
  typeof ChannelCatalogMarketplaceBooleanPropertySchema
>

export const ChannelCatalogMarketplaceSettingDiscriminatorTypeSchema = Type.Union(
  [
    Type.Literal('channelCatalogMarketplaceStringSetting'),
    Type.Literal('channelCatalogMarketplaceIntegerSetting'),
    Type.Literal('channelCatalogMarketplaceBooleanSetting'),
    Type.Literal('channelCatalogMarketplaceNumberSetting'),
  ],
  { ref: 'channelCatalogMarketplaceSettingDiscriminatorType', examples: ['string'] },
)

export type ChannelCatalogMarketplaceSettingDiscriminatorType = Static<
  typeof ChannelCatalogMarketplaceSettingDiscriminatorTypeSchema
>

export const ChannelCatalogMarketplaceSettingSchema = Type.Object(
  {
    discriminatorType: ChannelCatalogMarketplaceSettingDiscriminatorTypeSchema,
    name: ChannelCatalogMarketplacePropertyNameSchema,
  },
  {
    ref: 'channelCatalogMarketplaceSetting',
    description: 'Model for fetching a channel catalog marketplace setting',
  },
)

export type ChannelCatalogMarketplaceSetting = Static<typeof ChannelCatalogMarketplaceSettingSchema>

export const ChannelCatalogMarketplaceBooleanSettingSchema = Type.Intersect(
  [
    ChannelCatalogMarketplaceSettingSchema,
    Type.Object({
      value: Type.Optional(
        Type.Boolean({
          description: 'Channel catalog marketplace property values',
          examples: ['false'],
        }),
      ),
    }),
  ],
  { ref: 'channelCatalogMarketplaceBooleanSetting' },
)

export type ChannelCatalogMarketplaceBooleanSetting = Static<
  typeof ChannelCatalogMarketplaceBooleanSettingSchema
>

export const ChannelCatalogMarketplaceIntegerPropertySchema = Type.Intersect(
  [
    ChannelCatalogMarketplacePropertySchema,
    Type.Object({
      default: Type.Optional(
        Type.Array(Type.Integer(), {
          description: 'Indicate the default values of the property',
          examples: [['201']],
        }),
      ),
    }),
  ],
  { ref: 'channelCatalogMarketplaceIntegerProperty' },
)

export type ChannelCatalogMarketplaceIntegerProperty = Static<
  typeof ChannelCatalogMarketplaceIntegerPropertySchema
>

export const ChannelCatalogMarketplaceIntegerSettingSchema = Type.Intersect(
  [
    ChannelCatalogMarketplaceSettingSchema,
    Type.Object({
      values: Type.Optional(
        Type.Array(Type.Integer(), {
          description: 'Channel catalog marketplace property values',
          examples: [['201']],
        }),
      ),
    }),
  ],
  { ref: 'channelCatalogMarketplaceIntegerSetting' },
)

export type ChannelCatalogMarketplaceIntegerSetting = Static<
  typeof ChannelCatalogMarketplaceIntegerSettingSchema
>

export const ChannelCatalogMarketplaceNumberPropertySchema = Type.Intersect(
  [
    ChannelCatalogMarketplacePropertySchema,
    Type.Object({
      default: Type.Optional(
        Type.Array(Type.Number(), {
          description: 'Indicate the default values of the property',
          examples: [['201.69']],
        }),
      ),
    }),
  ],
  { ref: 'channelCatalogMarketplaceNumberProperty' },
)

export type ChannelCatalogMarketplaceNumberProperty = Static<
  typeof ChannelCatalogMarketplaceNumberPropertySchema
>

export const ChannelCatalogMarketplaceNumberSettingSchema = Type.Intersect(
  [
    ChannelCatalogMarketplaceSettingSchema,
    Type.Object({
      values: Type.Optional(
        Type.Array(Type.Number(), {
          description: 'Channel catalog marketplace property values',
          examples: [['201.69']],
        }),
      ),
    }),
  ],
  { ref: 'channelCatalogMarketplaceNumberSetting' },
)

export type ChannelCatalogMarketplaceNumberSetting = Static<
  typeof ChannelCatalogMarketplaceNumberSettingSchema
>

export const ExternalLinksGetExternalConfigurationPageLinkSchema = BeezUPCommonLink3Schema

export type ExternalLinksGetExternalConfigurationPageLink = Static<
  typeof ExternalLinksGetExternalConfigurationPageLinkSchema
>

export const LinksGetChannelCatalogMarketplacePropertiesLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/marketplaces/channelcatatalogs/6a90fcfd-24c7-422e-a65f-aadb1725bbfe/properties',
        },
      ],
    }),
  ],
  { ref: 'links.GetChannelCatalogMarketplacePropertiesLink' },
)

export type LinksGetChannelCatalogMarketplacePropertiesLink = Static<
  typeof LinksGetChannelCatalogMarketplacePropertiesLinkSchema
>

export const LinksGetChannelCatalogMarketplaceSettingsLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/marketplaces/channelcatatalogs/6a90fcfd-24c7-422e-a65f-aadb1725bbfe/settings',
        },
      ],
    }),
  ],
  { ref: 'links.GetChannelCatalogMarketplaceSettingsLink' },
)

export type LinksGetChannelCatalogMarketplaceSettingsLink = Static<
  typeof LinksGetChannelCatalogMarketplaceSettingsLinkSchema
>

export const ChannelCatalogMarketplacePropertiesLinksSchema = Type.Object(
  {
    externalConfigurationPage: Type.Optional(ExternalLinksGetExternalConfigurationPageLinkSchema),
    self: LinksGetChannelCatalogMarketplacePropertiesLinkSchema,
    settings: Type.Optional(LinksGetChannelCatalogMarketplaceSettingsLinkSchema),
  },
  { ref: 'channelCatalogMarketplacePropertiesLinks' },
)

export type ChannelCatalogMarketplacePropertiesLinks = Static<
  typeof ChannelCatalogMarketplacePropertiesLinksSchema
>

export const ChannelCatalogMarketplacePropertyGroupSchema = Type.Object(
  {
    name: Type.String({
      description: 'Indicate the code identifier of the group',
      examples: ['AccountInformations'],
    }),
    position: Type.Integer({
      minimum: 1,
      description: 'Indicate the position of the group',
      examples: ['1'],
    }),
    properties: Type.Array(ChannelCatalogMarketplacePropertySchema, {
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
  },
  { ref: 'channelCatalogMarketplacePropertyGroup' },
)

export type ChannelCatalogMarketplacePropertyGroup = Static<
  typeof ChannelCatalogMarketplacePropertyGroupSchema
>

export const ChannelCatalogMarketplacePropertiesSchema = Type.Object(
  {
    info: Type.Optional(BeezUPCommonInfoSummariesSchema),
    links: ChannelCatalogMarketplacePropertiesLinksSchema,
    propertyGroups: Type.Array(ChannelCatalogMarketplacePropertyGroupSchema, {
      description: 'The groups settings with constraints',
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
  },
  { ref: 'channelCatalogMarketplaceProperties' },
)

export type ChannelCatalogMarketplaceProperties = Static<
  typeof ChannelCatalogMarketplacePropertiesSchema
>

export const ChannelCatalogMarketplaceSettingArraySchema = Type.Array(
  ChannelCatalogMarketplaceSettingSchema,
  {
    ref: 'channelCatalogMarketplaceSettingArray',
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
  },
)

export type ChannelCatalogMarketplaceSettingArray = Static<
  typeof ChannelCatalogMarketplaceSettingArraySchema
>

export const LinksSetChannelCatalogMarketplaceSettingsLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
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
  ],
  { ref: 'links.SetChannelCatalogMarketplaceSettingsLink' },
)

export type LinksSetChannelCatalogMarketplaceSettingsLink = Static<
  typeof LinksSetChannelCatalogMarketplaceSettingsLinkSchema
>

export const ChannelCatalogMarketplaceSettingsLinksSchema = Type.Object(
  {
    save: LinksSetChannelCatalogMarketplaceSettingsLinkSchema,
    self: LinksGetChannelCatalogMarketplaceSettingsLinkSchema,
  },
  { ref: 'channelCatalogMarketplaceSettingsLinks' },
)

export type ChannelCatalogMarketplaceSettingsLinks = Static<
  typeof ChannelCatalogMarketplaceSettingsLinksSchema
>

export const ChannelCatalogMarketplaceSettingsSchema = Type.Object(
  {
    links: ChannelCatalogMarketplaceSettingsLinksSchema,
    settings: Type.Array(ChannelCatalogMarketplaceSettingSchema, {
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
  },
  {
    ref: 'channelCatalogMarketplaceSettings',
    description: 'The channel catalog marketplace settings',
  },
)

export type ChannelCatalogMarketplaceSettings = Static<
  typeof ChannelCatalogMarketplaceSettingsSchema
>

export const ChannelCatalogMarketplaceStringPropertySchema = Type.Intersect(
  [
    ChannelCatalogMarketplacePropertySchema,
    Type.Object({
      default: Type.Optional(
        Type.Array(Type.String(), {
          description: 'Indicate the default values of the property',
          examples: [['My default value']],
        }),
      ),
    }),
  ],
  { ref: 'channelCatalogMarketplaceStringProperty' },
)

export type ChannelCatalogMarketplaceStringProperty = Static<
  typeof ChannelCatalogMarketplaceStringPropertySchema
>

export const ChannelCatalogMarketplaceStringSettingSchema = Type.Intersect(
  [
    ChannelCatalogMarketplaceSettingSchema,
    Type.Object({
      values: Type.Optional(
        Type.Array(Type.String(), {
          description: 'Channel catalog marketplace property values',
          examples: [['myemail@mydomain.com']],
        }),
      ),
    }),
  ],
  { ref: 'channelCatalogMarketplaceStringSetting' },
)

export type ChannelCatalogMarketplaceStringSetting = Static<
  typeof ChannelCatalogMarketplaceStringSettingSchema
>

export const ChannelCatalogProductByChannelCatalogRequestSchema = Type.Object(
  {
    channelCatalogIds: Type.Array(BeezUPCommonChannelCatalogIdSchema, {
      description: 'The list of channel catalog identifier',
    }),
    productId: BeezUPCommonProductIdSchema,
    storeId: BeezUPCommonStoreIdSchema,
  },
  { ref: 'channelCatalogProductByChannelCatalogRequest' },
)

export type ChannelCatalogProductByChannelCatalogRequest = Static<
  typeof ChannelCatalogProductByChannelCatalogRequestSchema
>

export const LinksDisableChannelCatalogProductLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/products/578419df-1bbf-41a6-96fa-862e42182b67/disable',
          method: 'POST',
        },
      ],
    }),
  ],
  { ref: 'links.DisableChannelCatalogProductLink' },
)

export type LinksDisableChannelCatalogProductLink = Static<
  typeof LinksDisableChannelCatalogProductLinkSchema
>

export const LinksOverrideChannelCatalogProductValuesLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/products/578419df-1bbf-41a6-96fa-862e42182b67/overrides',
          method: 'POST',
        },
      ],
    }),
  ],
  { ref: 'links.OverrideChannelCatalogProductValuesLink' },
)

export type LinksOverrideChannelCatalogProductValuesLink = Static<
  typeof LinksOverrideChannelCatalogProductValuesLinkSchema
>

export const LinksReenableChannelCatalogProductLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/products/578419df-1bbf-41a6-96fa-862e42182b67/reenable',
          method: 'POST',
        },
      ],
    }),
  ],
  { ref: 'links.ReenableChannelCatalogProductLink' },
)

export type LinksReenableChannelCatalogProductLink = Static<
  typeof LinksReenableChannelCatalogProductLinkSchema
>

export const LinksGetChannelCatalogProductInfoLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/products/578419df-1bbf-41a6-96fa-862e42182b67',
          method: 'GET',
        },
      ],
    }),
  ],
  { ref: 'links.GetChannelCatalogProductInfoLink' },
)

export type LinksGetChannelCatalogProductInfoLink = Static<
  typeof LinksGetChannelCatalogProductInfoLinkSchema
>

export const ChannelCatalogProductInfoLinksSchema = Type.Object(
  {
    disable: Type.Optional(LinksDisableChannelCatalogProductLinkSchema),
    override: LinksOverrideChannelCatalogProductValuesLinkSchema,
    reenable: Type.Optional(LinksReenableChannelCatalogProductLinkSchema),
    self: LinksGetChannelCatalogProductInfoLinkSchema,
  },
  {
    ref: 'channelCatalogProductInfoLinks',
    description: 'Indicates the differents actions you can do on a channel product',
  },
)

export type ChannelCatalogProductInfoLinks = Static<typeof ChannelCatalogProductInfoLinksSchema>

export const ProductOverrideWithCatalogValueSchema = Type.Object(
  {
    catalogValue: Type.Optional(
      Type.String({ description: 'The catalog product value', examples: ['Sony'] }),
    ),
    override: Type.String({
      description: 'The overridden product value',
      examples: ['Sony bravia'],
    }),
  },
  { ref: 'productOverrideWithCatalogValue' },
)

export type ProductOverrideWithCatalogValue = Static<typeof ProductOverrideWithCatalogValueSchema>

export const ProductOverridesWithCatalogValuesSchema = Type.Record(
  Type.String(),
  ProductOverrideWithCatalogValueSchema,
  {
    ref: 'productOverridesWithCatalogValues',
    description: 'The key is the channel column identifier',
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
  },
)

export type ProductOverridesWithCatalogValues = Static<
  typeof ProductOverridesWithCatalogValuesSchema
>

export const ChannelCatalogProductInfoSchema = Type.Intersect(
  [
    BeezUPCommonProductBasicInfoSchema,
    Type.Object(
      {
        disabled: Type.Optional(
          Type.Boolean({
            description: 'Indicates if the product has been disabled or not',
            examples: ['false'],
            default: false,
          }),
        ),
        excluded: Type.Optional(
          Type.Boolean({
            description: 'Indicates if the product has been excluded by a exclusion filter',
            examples: ['true'],
            default: false,
          }),
        ),
        excludedBy: Type.Optional(
          Type.Array(ExclusionFilterNameSchema, { examples: [['Exclude sony products']] }),
        ),
        links: ChannelCatalogProductInfoLinksSchema,
        overrides: ProductOverridesWithCatalogValuesSchema,
        uncategorized: Type.Boolean({
          description:
            "Indicates if the product's category has been NOT mapped to a channel category",
          examples: ['true'],
        }),
        productId: Type.Unknown(),
        productExists: Type.Unknown(),
      },
      { description: 'The channel catalog product information' },
    ),
  ],
  { ref: 'channelCatalogProductInfo' },
)

export type ChannelCatalogProductInfo = Static<typeof ChannelCatalogProductInfoSchema>

export const ChannelCatalogProductByChannelCatalogResponseSchema = Type.Object(
  {
    channelCatalogs: Type.Optional(
      Type.Record(Type.String(), ChannelCatalogProductInfoSchema, {
        description:
          'The channel catalog product by channel catalog. The key is the channel catalog identifier',
      }),
    ),
  },
  { ref: 'channelCatalogProductByChannelCatalogResponse' },
)

export type ChannelCatalogProductByChannelCatalogResponse = Static<
  typeof ChannelCatalogProductByChannelCatalogResponseSchema
>

export const ChannelCatalogProductFiltersSchema = Type.Object(
  {
    additionalProductFilters: Type.Optional(BeezUPCommonAdditionalProductFiltersSchema),
    catalogEans: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The catalog product EAN filter (multiple values)',
      }),
    ),
    catalogMpns: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The catalog product MPN filter (multiple values)',
      }),
    ),
    catalogSkus: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The catalog product SKU filter (multiple values)',
      }),
    ),
    channelEans: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The channel product EAN filter (multiple values)',
      }),
    ),
    channelMpns: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The channel product MPN filter (multiple values)',
      }),
    ),
    channelSkus: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The channel product SKU filter (multiple values)',
      }),
    ),
    title: Type.Optional(
      Type.String({ description: 'The product title filter', examples: ['Refrigérateur'] }),
    ),
  },
  { ref: 'channelCatalogProductFilters' },
)

export type ChannelCatalogProductFilters = Static<typeof ChannelCatalogProductFiltersSchema>

export const LinksExportChannelCatalogProductInfoListLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/products/export',
          method: 'POST',
          parameters: { format: { in: 'query', required: true, type: 'string', value: 'csv' } },
        },
      ],
    }),
  ],
  { ref: 'links.ExportChannelCatalogProductInfoListLink' },
)

export type LinksExportChannelCatalogProductInfoListLink = Static<
  typeof LinksExportChannelCatalogProductInfoListLinkSchema
>

export const ChannelCatalogProductInfoListLinksSchema = Type.Object(
  {
    export: Type.Optional(LinksExportChannelCatalogProductInfoListLinkSchema),
    self: LinksGetChannelCatalogProductInfoListLinkSchema,
  },
  { ref: 'channelCatalogProductInfoListLinks' },
)

export type ChannelCatalogProductInfoListLinks = Static<
  typeof ChannelCatalogProductInfoListLinksSchema
>

export const ChannelCatalogProductInfoListSchema = Type.Object(
  {
    links: ChannelCatalogProductInfoListLinksSchema,
    paginationResult: BeezUPCommonPaginationResultSchema,
    productInfos: Type.Array(ChannelCatalogProductInfoSchema),
  },
  { ref: 'channelCatalogProductInfoList', description: 'The channel catalog product info list' },
)

export type ChannelCatalogProductInfoList = Static<typeof ChannelCatalogProductInfoListSchema>

export const ChannelCatalogProductsCountersSchema = Type.Object(
  {
    disabledProductCountExcludingUncategorized: Type.Optional(
      Type.Integer({
        description:
          'Disabled product count EXCLUDING uncategorized products on existing products.',
        examples: ['150'],
      }),
    ),
    disabledProductCountIncludingUncategorized: Type.Optional(
      Type.Integer({
        description:
          'Disabled product count INCLUDING uncategorized products on existing products.',
        examples: ['169'],
      }),
    ),
    excludedProductCountExcludingUncategorizedAndDisabled: Type.Optional(
      Type.Integer({
        description:
          'Excluded product count EXCLUDING uncategorized products AND disabled products on existing products.',
        examples: ['50'],
      }),
    ),
    excludedProductCountIncludingUncategorizedAndDisabled: Type.Optional(
      Type.Integer({
        description:
          'Excluded product count INCLUDING uncategorized products AND disabled products on existing products.',
        examples: ['66'],
      }),
    ),
    existingProductCount: Type.Optional(
      Type.Integer({
        description: 'Imported product count currently in your catalog.',
        examples: ['1000'],
      }),
    ),
    uncategorizedProductCount: Type.Optional(
      Type.Integer({
        description: 'Product count WITHOUT category mapped on existing products.',
        examples: ['250'],
      }),
    ),
  },
  {
    ref: 'channelCatalogProductsCounters',
    description: 'The channel catalog products counters. For each counter you will have a count.',
  },
)

export type ChannelCatalogProductsCounters = Static<typeof ChannelCatalogProductsCountersSchema>

export const ChannelCategoryChannelCodeSchema = Type.String({
  ref: 'channelCategoryChannelCode',
  description: 'The channel category channel code identifier',
  examples: ['1342'],
})

export type ChannelCategoryChannelCode = Static<typeof ChannelCategoryChannelCodeSchema>

export const ChannelColumnDescriptionSchema = Type.String({
  ref: 'channelColumnDescription',
  description: 'The channel column description',
  examples: [
    'Please enter the base prices (price per unit) according to <a href="http://www.gesetze-im-internet.de/pangv/__2.html">Article PAngV</a>',
  ],
})

export type ChannelColumnDescription = Static<typeof ChannelColumnDescriptionSchema>

export const ChannelColumnConfigurationSchema = Type.Object(
  {
    beezUPColumnName: Type.Optional(BeezUPCommonBeezUPColumnNameSchema),
    columnDataType: BeezUPCommonColumnDataTypeSchema,
    columnImportance: BeezUPCommonColumnImportanceSchema,
  },
  {
    ref: 'channelColumnConfiguration',
    description:
      'The channel column configuration. The BeezUP Column Name is optional. If the BeezUP column is mapped we will indicate the data type and column importance of the BeezUP column.',
  },
)

export type ChannelColumnConfiguration = Static<typeof ChannelColumnConfigurationSchema>

export const ChannelColumnRestrictedValuesSchema = Type.Record(Type.String(), Type.String(), {
  ref: 'channelColumnRestrictedValues',
  description:
    'The restricted values. The key will be the restricted value identifier (format:guid) and the value will be the restriced value\n',
})

export type ChannelColumnRestrictedValues = Static<typeof ChannelColumnRestrictedValuesSchema>

export const ChannelColumnShowInMappingSchema = Type.Boolean({
  ref: 'channelColumnShowInMapping',
  description: 'Indicates if this column must shown in the mapping page or not',
  examples: ['true'],
})

export type ChannelColumnShowInMapping = Static<typeof ChannelColumnShowInMappingSchema>

export const ChannelCategoryColumnOverrideSchema = Type.Object(
  {
    channelColumnDescription: Type.Optional(ChannelColumnDescriptionSchema),
    channelColumnId: BeezUPCommonChannelColumnIdSchema,
    channelColumnName: BeezUPCommonChannelColumnNameSchema,
    configuration: ChannelColumnConfigurationSchema,
    restrictedValues: Type.Optional(ChannelColumnRestrictedValuesSchema),
    showInMapping: ChannelColumnShowInMappingSchema,
  },
  { ref: 'channelCategoryColumnOverride' },
)

export type ChannelCategoryColumnOverride = Static<typeof ChannelCategoryColumnOverrideSchema>

export const ChannelCategoryColumnOverridesSchema = Type.Record(
  Type.String(),
  ChannelCategoryColumnOverrideSchema,
  { ref: 'channelCategoryColumnOverrides', description: 'The channel category column overrides' },
)

export type ChannelCategoryColumnOverrides = Static<typeof ChannelCategoryColumnOverridesSchema>

export const ChannelCategoryDefaultCostSchema = Type.Number({
  ref: 'channelCategoryDefaultCost',
  description: 'The default cost on this channel category',
  examples: ['10.42'],
})

export type ChannelCategoryDefaultCost = Static<typeof ChannelCategoryDefaultCostSchema>

export const ChannelCategoryLevelSchema = Type.Integer({
  ref: 'channelCategoryLevel',
  minimum: 1,
  maximum: 9,
  description: 'The channel category level starting from 1',
  examples: ['3'],
})

export type ChannelCategoryLevel = Static<typeof ChannelCategoryLevelSchema>

export const ChannelCategorySchema = Type.Object(
  {
    channelCategoryChannelCode: Type.Optional(ChannelCategoryChannelCodeSchema),
    channelCategoryColumnOverrides: Type.Optional(ChannelCategoryColumnOverridesSchema),
    channelCategoryDefaultCost: Type.Optional(ChannelCategoryDefaultCostSchema),
    channelCategoryId: BeezUPCommonChannelCategoryIdSchema,
    channelCategoryLevel: ChannelCategoryLevelSchema,
    channelCategoryPath: BeezUPCommonChannelCategoryPathSchema,
  },
  { ref: 'channelCategory', description: 'The channel category' },
)

export type ChannelCategory = Static<typeof ChannelCategorySchema>

export const ChannelColumnSchema = Type.Object(
  {
    channelColumnDescription: Type.Optional(ChannelColumnDescriptionSchema),
    channelColumnId: BeezUPCommonChannelColumnIdSchema,
    channelColumnName: BeezUPCommonChannelColumnNameSchema,
    configuration: ChannelColumnConfigurationSchema,
    position: Type.Integer({
      description: 'The position of the column starting from 1',
      examples: ['1'],
    }),
    restrictedValues: Type.Optional(ChannelColumnRestrictedValuesSchema),
    showInMapping: ChannelColumnShowInMappingSchema,
  },
  { ref: 'channelColumn', description: 'The channel column' },
)

export type ChannelColumn = Static<typeof ChannelColumnSchema>

export const ChannelFirstLevelCategorySchema = Type.Object(
  {
    channelCategoryChannelCode: Type.Optional(ChannelCategoryChannelCodeSchema),
    channelCategoryColumnOverrides: Type.Optional(ChannelCategoryColumnOverridesSchema),
    channelCategoryDefaultCost: Type.Optional(ChannelCategoryDefaultCostSchema),
    channelCategoryId: BeezUPCommonChannelCategoryIdSchema,
    channelCategoryLevel: ChannelCategoryLevelSchema,
    channelCategoryName: Type.String({
      description: 'The channel category name',
      examples: ['Clothing'],
    }),
    subCategories: Type.Optional(Type.Array(ChannelCategorySchema)),
  },
  {
    ref: 'channelFirstLevelCategory',
    description: 'The first level category with his sub categories',
  },
)

export type ChannelFirstLevelCategory = Static<typeof ChannelFirstLevelCategorySchema>

export const LinksGetChannelInfoLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [{ href: '/v2/user/channels/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0', method: 'GET' }],
    }),
  ],
  { ref: 'links.GetChannelInfoLink' },
)

export type LinksGetChannelInfoLink = Static<typeof LinksGetChannelInfoLinkSchema>

export const ChannelHeaderLinksSchema = Type.Object(
  { self: Type.Optional(LinksGetChannelInfoLinkSchema) },
  { ref: 'channelHeaderLinks', description: 'The links related to an available channel' },
)

export type ChannelHeaderLinks = Static<typeof ChannelHeaderLinksSchema>

export const ChannelHeaderSchema = Type.Object(
  {
    channelId: BeezUPCommonChannelIdSchema,
    channelLogoUrl: BeezUPCommonHttpUrlSchema,
    channelName: BeezUPCommonChannelNameSchema,
    links: ChannelHeaderLinksSchema,
    types: Type.Array(Type.String(), {
      description: 'The type list related to a channel',
      examples: [['Marketplace']],
    }),
  },
  { ref: 'channelHeader', description: 'The available channel' },
)

export type ChannelHeader = Static<typeof ChannelHeaderSchema>

export const ChannelInfoSchema = Type.Object(
  {
    beezUPOffer: Type.Optional(
      Type.String({ description: 'Indicate the BeezUP offer', examples: ['First month free'] }),
    ),
    channelDescription: Type.Optional(
      Type.String({
        description: 'Indicae a description to the channel',
        examples: [
          'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Mollitia dolorum, animi voluptatibus maiores, assumenda maxime illum, labore quae quas ducimus laudantium provident veritatis doloremque dignissimos eum. Error magni illum autem.',
        ],
      }),
    ),
    channelId: BeezUPCommonChannelIdSchema,
    channelLogoUrl: Type.Optional(BeezUPCommonHttpUrlSchema),
    channelName: BeezUPCommonChannelNameSchema,
    details: Type.Optional(
      Type.Object({
        businessModel: Type.Optional(
          Type.String({ description: 'The business model of the channel', examples: ['CPC'] }),
        ),
        category: Type.Optional(
          Type.String({ description: 'The channel category', examples: ['NULL'] }),
        ),
        channelType: Type.Optional(
          Type.String({ description: 'The channel type', examples: ['Comparator'] }),
        ),
        costs: Type.Optional(
          Type.String({
            description: "The cost's description of the channel",
            examples: ['CPC variation from 0.10€ to 0.20€'],
          }),
        ),
        homeUrl: Type.Optional(
          Type.String({
            format: 'uri',
            description: 'The home url of the channel',
            examples: ['http://www.achetezfacile.com'],
          }),
        ),
        subscriptionLink: Type.Optional(
          Type.String({
            description: 'The subscription link to the channel',
            examples: ['By Email at : stephanie.gregis@m6.fr\n'],
          }),
        ),
        trackingType: Type.Optional(
          Type.String({ description: 'The tracking type', examples: ['Redirect'] }),
        ),
      }),
    ),
    keyNumbers: Type.Optional(
      Type.Object({
        categories: Type.Optional(
          Type.String({
            description: 'The estimated category count of the channel',
            examples: ['NC'],
          }),
        ),
        products: Type.Optional(
          Type.String({
            description: 'The estimated product count of the channel',
            examples: ['1M'],
          }),
        ),
        stores: Type.Optional(
          Type.String({
            description: 'The estimated store count of the channel',
            examples: ['3000'],
          }),
        ),
        viewsPerMonth: Type.Optional(
          Type.String({
            description: 'The estimated view count per month of the channel',
            examples: ['3M'],
          }),
        ),
      }),
    ),
    salesContact: Type.Optional(
      Type.Object({
        email: Type.Optional(
          Type.String({
            format: 'email',
            description: 'Indicate the sales contact email',
            examples: ['stephanie.gregis@m6.fr'],
          }),
        ),
        name: Type.Optional(
          Type.String({ description: 'Indicate the BeezUP offer', examples: ['Stéphanie Gregis'] }),
        ),
        phoneNumber: Type.Optional(
          Type.String({
            description: 'The sales contact phone number',
            examples: ['0033 6 08 87 85 45'],
          }),
        ),
      }),
    ),
    technicalContact: Type.Optional(
      Type.Object({
        email: Type.Optional(
          Type.String({
            description: 'The technical contact email',
            examples: ['pierre.guedon@m6.fr'],
          }),
        ),
        name: Type.Optional(
          Type.String({ description: 'The technical contact name', examples: ['Pierre Guédon'] }),
        ),
        phoneNumber: Type.Optional(
          Type.String({ description: 'The technical contact phone number', examples: ['NC'] }),
        ),
      }),
    ),
  },
  { ref: 'channelInfo' },
)

export type ChannelInfo = Static<typeof ChannelInfoSchema>

export const ChannelRootCategorySchema = Type.Object(
  { firstLevelCategories: Type.Array(ChannelFirstLevelCategorySchema) },
  { ref: 'channelRootCategory', description: 'Get channel first level category list' },
)

export type ChannelRootCategory = Static<typeof ChannelRootCategorySchema>

export const ClearMerchantOrderInfoListRequestSchema = Type.Object(
  {
    orders: Type.Array(OrderIdentifierSchema, {
      minItems: 1,
      maxItems: 100,
      uniqueItems: true,
      examples: [
        [
          { accountId: '1234', beezUPOrderId: '0', marketplaceTechnicalCode: 'Amazon' },
          { accountId: '5678', beezUPOrderId: '0', marketplaceTechnicalCode: 'Amazon' },
          { accountId: '9876', beezUPOrderId: '0', marketplaceTechnicalCode: 'Ebay' },
        ],
      ],
    }),
  },
  { ref: 'clearMerchantOrderInfoListRequest' },
)

export type ClearMerchantOrderInfoListRequest = Static<
  typeof ClearMerchantOrderInfoListRequestSchema
>

export const ClickIncludedAndAdditionalClickPriceSchema = Type.Object(
  {
    additionalClickPrice: Type.Optional(Type.Number({ description: 'The additional click price' })),
    clickIncluded: Type.Optional(Type.Integer({ description: 'The click included' })),
  },
  { ref: 'clickIncludedAndAdditionalClickPrice' },
)

export type ClickIncludedAndAdditionalClickPrice = Static<
  typeof ClickIncludedAndAdditionalClickPriceSchema
>

export const ClickIncludedAndVariablePriceSchema = Type.Object(
  {
    clickIncluded: Type.Optional(Type.Integer({ description: 'Click included' })),
    variablePrice: Type.Optional(
      Type.Number({ description: 'The pricing applied for this range' }),
    ),
  },
  { ref: 'clickIncludedAndVariablePrice' },
)

export type ClickIncludedAndVariablePrice = Static<typeof ClickIncludedAndVariablePriceSchema>

export const ProductValuesSchema = Type.Record(Type.String(), Type.String(), {
  ref: 'productValues',
  description: 'The key is the column identifier',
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
})

export type ProductValues = Static<typeof ProductValuesSchema>

export const ComputeExpressionRequestSchema = Type.Object(
  { encryptedExpression: EncryptedExpressionSchema, productValues: ProductValuesSchema },
  {
    ref: 'computeExpressionRequest',
    description:
      'The request message to compute an expression based on the provided product values',
  },
)

export type ComputeExpressionRequest = Static<typeof ComputeExpressionRequestSchema>

export const ConfigureAutoImportIntervalRequestSchema = Type.Object(
  {
    interval: Type.String({
      pattern:
        '(00:1[5-9])|(00:[2-5][0-9])|(0[1-9]:[0-5][0-9])|(1[0-9]:[0-5][0-9])|(2[0-3]:[0-5][0-9])',
      description: 'Indicate the interval in time span. (i.e. "04:00:00" for every 4 hours)',
      examples: ['04:00:00'],
    }),
  },
  {
    ref: 'configureAutoImportIntervalRequest',
    description: 'The message request to configure the auto import interval',
  },
)

export type ConfigureAutoImportIntervalRequest = Static<
  typeof ConfigureAutoImportIntervalRequestSchema
>

export const ConfigureAutomaticTransitionRequestSchema = Type.Object(
  { automaticTransitions: Type.Array(AutomaticTransitionSchema) },
  { ref: 'configureAutomaticTransitionRequest' },
)

export type ConfigureAutomaticTransitionRequest = Static<
  typeof ConfigureAutomaticTransitionRequestSchema
>

export const ConfigureCatalogColumnCatalogRequestSchema = Type.Object(
  { catalogColumn: CatalogColumnSchema },
  {
    ref: 'configureCatalogColumnCatalogRequest',
    description: 'The request to configure a catalog column',
  },
)

export type ConfigureCatalogColumnCatalogRequest = Static<
  typeof ConfigureCatalogColumnCatalogRequestSchema
>

export const ConfigureCategoryRequestSchema = Type.Object(
  {
    channelCatalogCategories: Type.Array(ChannelCatalogCategoryConfigurationSchema),
    overrideSubCategoryMappings: Type.Boolean({
      description:
        'Great feature! In case of mapping to parent channel category, you can ask to override the mapping of all sub channel category to this catalog category path',
      examples: ['true'],
    }),
  },
  {
    ref: 'configureCategoryRequest',
    description:
      'The request message to make a mapping between catalog category path and a channel category path',
  },
)

export type ConfigureCategoryRequest = Static<typeof ConfigureCategoryRequestSchema>

export const ConsumptionAvailabilityStatusSchema = Type.Union(
  [Type.Literal('Available'), Type.Literal('Degraded'), Type.Literal('Unavailable')],
  { ref: 'consumptionAvailabilityStatus', description: 'The subscription consumption status' },
)

export type ConsumptionAvailabilityStatus = Static<typeof ConsumptionAvailabilityStatusSchema>

export const ContractBillingPeriodInfoSchema = Type.Object(
  {
    amountBillingPeriodDiscount: Type.Optional(
      Type.Number({
        description: 'The amount discounted related to the billing period',
        examples: ['20.0'],
      }),
    ),
    billingPeriodInMonth: Type.Optional(BillingPeriodInMonthSchema),
    billingPeriodPercentDiscount: Type.Optional(
      Type.Number({
        description: 'The discount percent related to the billing period',
        examples: ['10.0'],
      }),
    ),
  },
  {
    ref: 'contractBillingPeriodInfo',
    description: 'Describe the billing period information related to the offer.',
  },
)

export type ContractBillingPeriodInfo = Static<typeof ContractBillingPeriodInfoSchema>

export const ContractBonusInfoSchema = Type.Object(
  { bonuses: Type.Array(BonusInfoSchema) },
  {
    ref: 'contractBonusInfo',
    description: 'Describe the bonus information related to your current contract.',
  },
)

export type ContractBonusInfo = Static<typeof ContractBonusInfoSchema>

export const ContractClickInfoSchema = Type.Object(
  {
    additionalClickPrice: Type.Optional(
      Type.Number({ description: 'The addition click price in the offer', examples: ['0.001'] }),
    ),
    clickIncluded: Type.Optional(
      Type.Integer({ description: 'The click included in the offer', examples: ['5000'] }),
    ),
    initialOfferClickIncluded: Type.Optional(
      Type.Integer({
        description: 'The click included in your current contract',
        examples: ['5000'],
      }),
    ),
  },
  { ref: 'contractClickInfo', description: 'Describe the click information related to the offer.' },
)

export type ContractClickInfo = Static<typeof ContractClickInfoSchema>

export const CouponOfferCodeSchema = Type.String({
  ref: 'couponOfferCode',
  description: 'Your special coupon offer identifier',
  examples: ['04efc310-bc25-4710-a83a-faf200284fe5'],
})

export type CouponOfferCode = Static<typeof CouponOfferCodeSchema>

export const PaymentMethodSchema = Type.Optional(
  Type.Union(
    [
      Type.Literal('Transfer'),
      Type.Literal('Debit'),
      Type.Literal('Paypal'),
      Type.Literal('Check'),
      Type.Literal('CreditNote'),
      Type.Literal('Loss'),
      Type.Literal('OnlinePayment'),
    ],
    { ref: 'paymentMethod', description: 'Payment method', default: 'OnlinePayment' },
  ),
)

export type PaymentMethod = Static<typeof PaymentMethodSchema>

export const FixedAndVariableClickModelInfoSchema = Type.Object(
  { clickIncludedAndAdditionalClickPrices: Type.Array(ClickIncludedAndAdditionalClickPriceSchema) },
  {
    ref: 'fixedAndVariableClickModelInfo',
    description: 'Internal usage: Old offer type. Describe the fix and variable model information',
  },
)

export type FixedAndVariableClickModelInfo = Static<typeof FixedAndVariableClickModelInfoSchema>

export const OfferIdSchema = Type.Integer({
  ref: 'offerId',
  minimum: 1,
  description: 'The offer id based on /offers. Not a free offer of course.',
  examples: ['1'],
})

export type OfferId = Static<typeof OfferIdSchema>

export const VariableModelInfoSchema = Type.Object(
  {
    clickIncludedAndVariablePrices: Type.Array(ClickIncludedAndVariablePriceSchema, {
      description: 'Click included with variable pricing information',
    }),
    overflowClickCount: Type.Integer({ description: 'The overflow click count' }),
    overflowClickPrice: Type.Number({ description: 'The overflow click price' }),
  },
  {
    ref: 'variableModelInfo',
    description: 'Internal usage: Old offer type. Describe the fix and variable model information',
  },
)

export type VariableModelInfo = Static<typeof VariableModelInfoSchema>

export const ContractCommitmentInfoSchema = Type.Object(
  {
    commercialCreatorUserId: Type.Optional(
      Type.String({
        description: 'The commercial that is responsible of the creation of your account',
        examples: ['6e07814d-26a9-494b-91b2-e5ed0b9aba8c'],
      }),
    ),
    commercialUserId: Type.Optional(
      Type.String({
        description: 'Your current commercial user id',
        examples: ['0ddc2b79-10fe-4071-8161-42faa897082f'],
      }),
    ),
    commitmentCalculatedFinishDate: Type.Optional(
      Type.String({
        format: 'date',
        description: 'The commitment end date related to the offer',
        examples: ['2017-06-02'],
      }),
    ),
    commitmentPeriodInMonth: Type.Optional(
      Type.Integer({
        description: 'The commitment period in month related to the offer',
        examples: ['1'],
      }),
    ),
    contractType: Type.Optional(
      Type.Integer({
        description: 'Internal usage: Old offer type. Your contract type',
        examples: ['1234'],
      }),
    ),
    couponOfferCode: Type.Optional(CouponOfferCodeSchema),
    currentContractId: Type.Optional(
      Type.String({
        description: 'Your current contract id',
        examples: ['dce56457-aa23-478d-8d76-b56eb9be799f'],
      }),
    ),
    currentContractTerminationDate: Type.Optional(
      Type.String({
        format: 'date',
        description: 'The current contract termination date',
        examples: ['2017-06-02'],
      }),
    ),
    currentCustomerPaymentMethod: Type.Optional(PaymentMethodSchema),
    fixedAndVariableClickInfo: Type.Optional(FixedAndVariableClickModelInfoSchema),
    isCustomerWantsToTerminateHisContract: Type.Optional(
      Type.Boolean({
        description: "If true, this means you want to leave us and that's sad... :'-(",
        examples: ['false'],
      }),
    ),
    isModelMustBeTransmittedInNewContract: Type.Optional(
      Type.Boolean({
        description:
          'Internal usage: Old offer type. Is the current contract model needs to be converted into a new contract type',
        examples: ['false'],
      }),
    ),
    minBillingPeriodInMonths: Type.Optional(
      Type.Integer({
        description: 'The minimum billing period in month authorized for this offer.',
        examples: ['1'],
      }),
    ),
    model: Type.Optional(
      Type.String({
        description: 'Interal usage: Old offer type. The model description',
        examples: ['BLABLA'],
      }),
    ),
    newContractStartDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The start date related to the offer',
        examples: ['2017-05-01T13:02:24'],
      }),
    ),
    offerId: Type.Optional(OfferIdSchema),
    offerName: Type.Optional(Type.String({ description: 'The offer Name', examples: ['Premium'] })),
    paymentDelayInDays: Type.Optional(
      Type.Integer({
        description: 'The payment delay in days related to the offer',
        examples: ['1'],
      }),
    ),
    paymentMethodAuthorized: Type.Optional(PaymentMethodSchema),
    requestedPaymentMethod: Type.Optional(PaymentMethodSchema),
    trialPeriodFinishDate: Type.Optional(
      Type.String({
        format: 'date',
        description: 'The trial period end date related to the offer',
      }),
    ),
    trialPeriodInMonth: Type.Optional(
      Type.Integer({
        description: 'The trial period in month related to the offer',
        examples: ['0'],
      }),
    ),
    variableModelInfo: Type.Optional(VariableModelInfoSchema),
  },
  {
    ref: 'contractCommitmentInfo',
    description: 'Describe the commitment information related to the offer.',
  },
)

export type ContractCommitmentInfo = Static<typeof ContractCommitmentInfoSchema>

export const PromotionalCodeValiditySchema = Type.Union(
  [
    Type.Literal('None'),
    Type.Literal('Valid'),
    Type.Literal('Invalid'),
    Type.Literal('ExpiredOrInactive'),
  ],
  {
    ref: 'promotionalCodeValidity',
    description: 'Indicate the validaty of the discount',
    examples: ['Valid'],
  },
)

export type PromotionalCodeValidity = Static<typeof PromotionalCodeValiditySchema>

export const ContractDiscountInfoSchema = Type.Object(
  {
    amountCodePromoDiscount: Type.Optional(
      Type.Number({ description: 'The discount amount', examples: ['101.42'] }),
    ),
    amountCodePromoDiscountPerMonth: Type.Optional(
      Type.Number({ description: 'The amount discounted per month', examples: ['101.42'] }),
    ),
    couponDiscountCode: Type.Optional(
      Type.String({ description: 'The discount code', examples: ['I-LOVE-BEEZUP'] }),
    ),
    couponDiscountId: Type.Optional(
      Type.Integer({ description: 'Internal use: The discount id', examples: ['1'] }),
    ),
    customerHasActualDiscount: Type.Optional(
      Type.Boolean({
        description: 'Do you have currently a discount on your contract ?',
        examples: ['true'],
      }),
    ),
    discountDurationInMonth: Type.Optional(
      Type.Integer({ description: 'Duration of the discount in month', examples: ['1'] }),
    ),
    isCouponDiscountLinkedToCouponOffer: Type.Optional(
      Type.Boolean({
        description: 'Is this discount is related to a coupon offer',
        examples: ['true'],
      }),
    ),
    percentDiscount: Type.Optional(
      Type.Number({ description: 'Percentage of the discount', examples: ['20.0'] }),
    ),
    promotionalCodeValidity: Type.Optional(PromotionalCodeValiditySchema),
  },
  {
    ref: 'contractDiscountInfo',
    description: 'Describe the discount information related to the offer.',
  },
)

export type ContractDiscountInfo = Static<typeof ContractDiscountInfoSchema>

export const ContractIdSchema = Type.String({
  ref: 'contractId',
  description: 'Your contract identifier',
  examples: ['7098487a-86f6-4322-b8a5-b67f7363b3e7'],
})

export type ContractId = Static<typeof ContractIdSchema>

export const StoreCountSchema = Type.Integer({
  ref: 'storeCount',
  minimum: 1,
  description: 'The store count you want to have in your contract.',
  examples: ['1'],
})

export type StoreCount = Static<typeof StoreCountSchema>

export const ContractInfoSchema = Type.Object(
  {
    additionalClickPrice: Type.Optional(Type.Number({ description: 'Additional click price' })),
    billingPeriodInMonth: Type.Optional(
      Type.Integer({ description: 'The billing period in month' }),
    ),
    billingPeriodPercentDiscount: Type.Optional(
      Type.Number({ description: 'The percent discount related to the billing period' }),
    ),
    clickIncluded: Type.Optional(Type.Integer({ description: 'The click included' })),
    commitmentCalculatedFinishUtcDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'The calculated end date of commitment' }),
    ),
    commitmentPeriodInMonth: Type.Optional(
      Type.Integer({ description: 'The commitment period in month' }),
    ),
    contractId: Type.Optional(ContractIdSchema),
    currencyCode: Type.Optional(BeezUPCommonCurrencyCodeSchema),
    discountDurationInMonth: Type.Optional(
      Type.Integer({ description: 'The discount duration in month' }),
    ),
    discountEndUtcDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'The end of your discount' }),
    ),
    fixedAndVariableClickInfo: Type.Optional(FixedAndVariableClickModelInfoSchema),
    fixedPrice: Type.Optional(Type.Number({ description: 'The fixed price of your contract' })),
    ipUserCreation: Type.Optional(
      Type.String({ description: 'The IP of the user who creates the contract' }),
    ),
    ipUserModification: Type.Optional(
      Type.String({ description: 'The IP of the user who modified the contract' }),
    ),
    isCommitmentRenewalAutomatically: Type.Optional(
      Type.Boolean({ description: 'Is commitment is automatically renewed' }),
    ),
    isModifiableContract: Type.Optional(
      Type.Boolean({ description: 'Is the contract is modifiable ?' }),
    ),
    offerId: Type.Optional(OfferIdSchema),
    offerName: Type.Optional(Type.String({ description: 'The offer name based on /offers' })),
    percentDiscount: Type.Optional(Type.Number({ description: 'The percent of the discount' })),
    startUtcDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'The start date of your contract' }),
    ),
    storeCount: Type.Optional(StoreCountSchema),
    trialPeriodInMonth: Type.Optional(Type.Integer({ description: 'The trial period in month' })),
    variableModelInfo: Type.Optional(VariableModelInfoSchema),
  },
  { ref: 'contractInfo', description: 'Describe the conditions of a contract' },
)

export type ContractInfo = Static<typeof ContractInfoSchema>

export const ContractMoneyInfoSchema = Type.Object(
  {
    amountExcludingTaxesAndExcludingCodePromoDiscountIncludingBillingPeriodDiscount: Type.Optional(
      Type.Number({
        description:
          'The amount excluding taxes and excluding code promo discount including billing period discount.',
      }),
    ),
    amountExcludingTaxesAndExcludingDiscounts: Type.Optional(
      Type.Number({ description: 'The amount excluding taxes and excluding discounts.' }),
    ),
    amountExcludingTaxesIncludingDiscounts: Type.Optional(
      Type.Number({ description: 'The amount excluding taxes including discounts.' }),
    ),
    amountExcludingTaxesIncludingDiscountsPerMonth: Type.Optional(
      Type.Number({ description: 'The amount excluding taxes including discounts per month.' }),
    ),
    amountIncludingTaxesExcludingDiscountIncludingBillingPeriodDiscount: Type.Optional(
      Type.Number({
        description:
          'The amount including taxes excluding discount including billing period discount.',
      }),
    ),
    amountIncludingTaxesIncludingDiscounts: Type.Optional(
      Type.Number({ description: 'The amount including taxes including discounts.' }),
    ),
    amountTaxesExcludingDiscountIncludingBillingPeriodDiscount: Type.Optional(
      Type.Number({
        description: 'The taxes excluding discount including billing period discount.',
      }),
    ),
    amountTaxesIncludingDiscounts: Type.Optional(
      Type.Number({ description: 'Taxes including discounts.' }),
    ),
    currencyCode: Type.Optional(BeezUPCommonCurrencyCodeSchema),
    initialOfferFixedPrice: Type.Optional(
      Type.Number({ description: 'The initial offer fixed price.' }),
    ),
    vatPercent: Type.Optional(Type.Number({ description: 'The VAT percent.' })),
  },
  {
    ref: 'contractMoneyInfo',
    description: 'Describe the pricing information related to the offer.',
  },
)

export type ContractMoneyInfo = Static<typeof ContractMoneyInfoSchema>

export const ContractStoreInfoSchema = Type.Object(
  {
    additionalStorePrice: Type.Optional(
      Type.Number({ description: 'The additional store price.' }),
    ),
    maxStoreCount: Type.Optional(
      Type.Integer({ description: 'The maximum store count related to the offer.' }),
    ),
    minStoreCount: Type.Optional(
      Type.Integer({ description: 'The minimum store count related to the offer.' }),
    ),
    ownedStoreCount: Type.Optional(Type.Integer({ description: 'The owned store count.' })),
    storeCount: Type.Optional(StoreCountSchema),
    storeIncluded: Type.Optional(
      Type.Integer({ description: 'The store count included in the offer.' }),
    ),
  },
  { ref: 'contractStoreInfo', description: 'Describe the store information related to the offer.' },
)

export type ContractStoreInfo = Static<typeof ContractStoreInfoSchema>

export const ContractTerminationReasonSchema = Type.String({
  ref: 'contractTerminationReason',
  description: 'The termination reason, if your current contract is scheduled to be terminated.',
  examples: ["I'm crazy, I want to leave your splendid service..."],
})

export type ContractTerminationReason = Static<typeof ContractTerminationReasonSchema>

export const ContractTerminationReasonTypeSchema = Type.Integer({
  ref: 'contractTerminationReasonType',
  description:
    'The contract termination reason type identifier, if your current contract is scheduled to be terminated. The value is based on the list of values /user/lov/ContractTerminationReason',
  examples: ['1'],
})

export type ContractTerminationReasonType = Static<typeof ContractTerminationReasonTypeSchema>

export const LinksTerminateCurrentContractLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        { href: '/v2/user/customer/contracts/current/disableAutoRenewal', method: 'POST' },
      ],
    }),
  ],
  { ref: 'links.terminateCurrentContractLink' },
)

export type LinksTerminateCurrentContractLink = Static<
  typeof LinksTerminateCurrentContractLinkSchema
>

export const LinksReactivateCurrentContractLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        { href: '/v2/user/customer/contracts/current/reenableAutoRenewal', method: 'POST' },
      ],
    }),
  ],
  { ref: 'links.reactivateCurrentContractLink' },
)

export type LinksReactivateCurrentContractLink = Static<
  typeof LinksReactivateCurrentContractLinkSchema
>

export const CurrentContractInfoLinksSchema = Type.Object(
  {
    disable: Type.Optional(LinksTerminateCurrentContractLinkSchema),
    reenable: Type.Optional(LinksReactivateCurrentContractLinkSchema),
  },
  { ref: 'currentContractInfoLinks' },
)

export type CurrentContractInfoLinks = Static<typeof CurrentContractInfoLinksSchema>

export const CurrentContractInfoSchema = Type.Intersect(
  [
    ContractInfoSchema,
    Type.Object(
      { links: CurrentContractInfoLinksSchema },
      { description: 'Get the conditions of your current contract' },
    ),
  ],
  { ref: 'currentContractInfo' },
)

export type CurrentContractInfo = Static<typeof CurrentContractInfoSchema>

export const LinksCreateContractLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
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
  ],
  { ref: 'links.createContractLink' },
)

export type LinksCreateContractLink = Static<typeof LinksCreateContractLinkSchema>

export const LinksGetContractsLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({ examples: [{ href: '/v2/user/customer/contracts', method: 'GET' }] }),
  ],
  { ref: 'links.getContractsLink' },
)

export type LinksGetContractsLink = Static<typeof LinksGetContractsLinkSchema>

export const ContractsLinksSchema = Type.Object(
  {
    create: Type.Optional(LinksCreateContractLinkSchema),
    self: Type.Optional(LinksGetContractsLinkSchema),
  },
  { ref: 'contractsLinks' },
)

export type ContractsLinks = Static<typeof ContractsLinksSchema>

export const LinksDeleteNextContractLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({ examples: [{ href: '/v2/user/customer/contracts/next', method: 'DELETE' }] }),
  ],
  { ref: 'links.deleteNextContractLink' },
)

export type LinksDeleteNextContractLink = Static<typeof LinksDeleteNextContractLinkSchema>

export const NextContractInfoLinksSchema = Type.Object(
  { delete: Type.Optional(LinksDeleteNextContractLinkSchema) },
  { ref: 'nextContractInfoLinks' },
)

export type NextContractInfoLinks = Static<typeof NextContractInfoLinksSchema>

export const NextContractInfoSchema = Type.Intersect(
  [
    ContractInfoSchema,
    Type.Object(
      { links: NextContractInfoLinksSchema },
      { description: 'Get the conditions of your next contract' },
    ),
  ],
  { ref: 'nextContractInfo' },
)

export type NextContractInfo = Static<typeof NextContractInfoSchema>

export const ContractsSchema = Type.Object(
  {
    current: Type.Optional(CurrentContractInfoSchema),
    links: ContractsLinksSchema,
    next: Type.Optional(NextContractInfoSchema),
  },
  { ref: 'contracts' },
)

export type Contracts = Static<typeof ContractsSchema>

export const CopyOptimisationRequestSchema = Type.Object(
  {
    channelIdSource: BeezUPCommonChannelIdSchema,
    channelIdTarget: BeezUPCommonChannelIdSchema,
    keepExistingOptimisation: Type.Boolean({
      description: 'If true the existing optimisation will be kept',
      examples: ['false'],
    }),
  },
  { ref: 'copyOptimisationRequest', description: 'Copy the optimisation between 2 channels' },
)

export type CopyOptimisationRequest = Static<typeof CopyOptimisationRequestSchema>

export const CopyOptimisationResponseSchema = Type.Object(
  {
    catalogProductCount: Type.Integer({
      description: 'The catalog product count',
      examples: ['101'],
    }),
    channel: BeezUPCommonChannelBasicInfoSchema,
    enabledProductCount: Type.Integer({
      description: 'The enabled product count',
      examples: ['101'],
    }),
  },
  { ref: 'copyOptimisationResponse', description: 'Products optimisatisation copied' },
)

export type CopyOptimisationResponse = Static<typeof CopyOptimisationResponseSchema>

export const CouponDiscountCodeSchema = Type.String({
  ref: 'couponDiscountCode',
  description: 'The coupon discount code',
  examples: ['I-LOVE-BEEZUP'],
})

export type CouponDiscountCode = Static<typeof CouponDiscountCodeSchema>

export const OfferRequestSchema = Type.Object(
  {
    billingPeriodInMonth: BillingPeriodInMonthSchema,
    couponDiscountCode: Type.Optional(CouponDiscountCodeSchema),
    couponOfferCode: Type.Optional(CouponOfferCodeSchema),
    offerId: OfferIdSchema,
    storeCount: StoreCountSchema,
  },
  { ref: 'offerRequest' },
)

export type OfferRequest = Static<typeof OfferRequestSchema>

export const CreateContractSchema = OfferRequestSchema

export type CreateContract = Static<typeof CreateContractSchema>

export const CreateContractResponseLinksSchema = Type.Object(
  {
    contracts: Type.Optional(LinksGetContractsLinkSchema),
    self: Type.Optional(LinksCreateContractLinkSchema),
  },
  { ref: 'createContractResponseLinks' },
)

export type CreateContractResponseLinks = Static<typeof CreateContractResponseLinksSchema>

export const CreateContractResponseSchema = Type.Object(
  {
    info: Type.Optional(BeezUPCommonInfoSummariesSchema),
    links: Type.Optional(CreateContractResponseLinksSchema),
  },
  { ref: 'createContractResponse' },
)

export type CreateContractResponse = Static<typeof CreateContractResponseSchema>

export const CreateCustomColumnRequestSchema = Type.Object(
  {
    displayGroupName: DisplayGroupNameSchema,
    encryptedBlocklyExpression: EncryptedBlocklyExpressionSchema,
    encryptedExpression: EncryptedExpressionSchema,
    userColumnName: UserColumNameSchema,
  },
  {
    ref: 'createCustomColumnRequest',
    description: 'The request message to create a custom column',
  },
)

export type CreateCustomColumnRequest = Static<typeof CreateCustomColumnRequestSchema>

export const OptimisationActionNameSchema = Type.Union(
  [Type.Literal('reenable'), Type.Literal('disable')],
  { ref: 'optimisationActionName', description: 'The optimisation action', examples: ['reenable'] },
)

export type OptimisationActionName = Static<typeof OptimisationActionNameSchema>

export const CreateRuleRequestSchema = Type.Object(
  {
    endUtcDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The end validity utc date of the rule',
        examples: ['2017-09-30T10:42:40.001Z'],
      }),
    ),
    optimisationActionName: OptimisationActionNameSchema,
    reportFilterId: Type.String({
      description: 'The report filter to use for the rule',
      examples: ['fb19c53c-2f63-4262-9d94-2d7faa500acd'],
    }),
    ruleName: Type.String({ description: 'The name of the rule', examples: ['My rule'] }),
    startUtcDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The start validity utc date of the rule',
        examples: ['2016-08-29T09:12:33.001Z'],
      }),
    ),
  },
  { ref: 'createRuleRequest' },
)

export type CreateRuleRequest = Static<typeof CreateRuleRequestSchema>

export const StoreCountryIsoCodeAlpha3Schema = Type.String({
  ref: 'storeCountryIsoCodeAlpha3',
  description: 'The country iso code alpha 3 based on the list of values /user/lov/StoreCountry',
  examples: ['DEU'],
})

export type StoreCountryIsoCodeAlpha3 = Static<typeof StoreCountryIsoCodeAlpha3Schema>

export const StoreNameSchema = Type.String({
  ref: 'storeName',
  description: 'The store name. Must be unique.',
  examples: ['My Store'],
})

export type StoreName = Static<typeof StoreNameSchema>

export const StoreSectorSchema = Type.String({
  ref: 'storeSector',
  description: "The store's sector based on the list of values /user/lov/ParamSector",
  examples: ['ANIMALERIE'],
})

export type StoreSector = Static<typeof StoreSectorSchema>

export const StoreSectorsSchema = Type.Array(StoreSectorSchema, {
  ref: 'storeSectors',
  description: "The store's sectors based on the list of values /user/lov/ParamSector",
  examples: [['ANIMALERIE', 'AUTOMOTO']],
})

export type StoreSectors = Static<typeof StoreSectorsSchema>

export const StoreUrlSchema = Type.String({
  ref: 'storeUrl',
  pattern: '^(https?:\\/\\/)?([\\da-z\\.-]+)\\.([a-z\\.]{2,6})([\\/\\w \\.-]*)*\\/?$',
  description: 'The url of your store',
  examples: ['http://www.mystore.com'],
})

export type StoreUrl = Static<typeof StoreUrlSchema>

export const CreateStoreRequestSchema = Type.Object(
  {
    countryIsoCodeAlpha3: StoreCountryIsoCodeAlpha3Schema,
    id: Type.Optional(BeezUPCommonStoreIdSchema),
    name: StoreNameSchema,
    sectors: StoreSectorsSchema,
    url: StoreUrlSchema,
  },
  {
    ref: 'createStoreRequest',
    description:
      'The request to create a store. The store identifier is optional, if null it will be automatically computed.',
  },
)

export type CreateStoreRequest = Static<typeof CreateStoreRequestSchema>

export const SubscriptionMerchantApplicationNameSchema = Type.String({
  ref: 'subscriptionMerchantApplicationName',
  description: 'The name of your application',
  examples: ['MyApp'],
})

export type SubscriptionMerchantApplicationName = Static<
  typeof SubscriptionMerchantApplicationNameSchema
>

export const SubscriptionMerchantApplicationVersionSchema = Type.Optional(
  Type.String({
    ref: 'subscriptionMerchantApplicationVersion',
    description: 'The version of your application',
    examples: ['1.0'],
    default: '1.0',
  }),
)

export type SubscriptionMerchantApplicationVersion = Static<
  typeof SubscriptionMerchantApplicationVersionSchema
>

export const EmailSchema = Type.String({
  ref: 'email',
  format: 'email',
  pattern: '^(.+)@(.+)$',
  description: 'The email',
  examples: ['paulsimon@mysupercompany.com'],
})

export type Email = Static<typeof EmailSchema>

export const SubscriptionNameSchema = Type.String({
  ref: 'subscriptionName',
  description: 'The subscription name you want to use',
  examples: ['MySubscriptionName'],
})

export type SubscriptionName = Static<typeof SubscriptionNameSchema>

export const HttpUrlSchema = Type.String({
  ref: 'httpUrl',
  pattern: '^(https?:\\/\\/)?([\\da-z\\.-]+)\\.([a-z\\.]{2,6})([\\/\\w \\.-]*)*\\/?$',
  description:
    'The URL <a href="https://en.wikipedia.org/wiki/URL">https://en.wikipedia.org/wiki/URL</a>',
  examples: ['http://www.mydomain.com'],
})

export type HttpUrl = Static<typeof HttpUrlSchema>

export const CreateSubscriptionRequestSchema = Type.Object(
  {
    merchantApplicationName: SubscriptionMerchantApplicationNameSchema,
    merchantApplicationVersion: SubscriptionMerchantApplicationVersionSchema,
    merchantEmailAlert: Type.Optional(EmailSchema),
    name: SubscriptionNameSchema,
    targetUrl: HttpUrlSchema,
  },
  { ref: 'createSubscriptionRequest' },
)

export type CreateSubscriptionRequest = Static<typeof CreateSubscriptionRequestSchema>

export const ExpirationMonthSchema = Type.Integer({
  ref: 'expirationMonth',
  minimum: 1,
  maximum: 12,
  description: 'Expiration Month',
  examples: ['12'],
})

export type ExpirationMonth = Static<typeof ExpirationMonthSchema>

export const ExpirationYearSchema = Type.Integer({
  ref: 'expirationYear',
  minimum: 2017,
  maximum: 9000,
  description: 'Expiration Year',
  examples: ['2017'],
})

export type ExpirationYear = Static<typeof ExpirationYearSchema>

export const CreditCardInfoSchema = Type.Object(
  {
    cardNumber: CardNumberSchema,
    cardVerificationCode: CardVerificationCodeSchema,
    expirationMonth: ExpirationMonthSchema,
    expirationYear: ExpirationYearSchema,
  },
  { ref: 'creditCardInfo' },
)

export type CreditCardInfo = Static<typeof CreditCardInfoSchema>

export const CreditCardInfoWithCardTypeSchema = Type.Object(
  {
    cardNumber: CardNumberSchema,
    cardType: Type.String({
      description: 'Your credit card type. Example: VISA, MasterCard, etc...',
      examples: ['VISA'],
    }),
    expirationMonth: ExpirationMonthSchema,
    expirationYear: ExpirationYearSchema,
  },
  { ref: 'creditCardInfoWithCardType' },
)

export type CreditCardInfoWithCardType = Static<typeof CreditCardInfoWithCardTypeSchema>

export const CreditCardInfoResponseLinksSchema = Type.Object(
  { saveCreditCardInfo: LinksSaveCreditCardInfoLinkSchema, self: LinksGetCreditCardInfoLinkSchema },
  {
    ref: 'creditCardInfoResponseLinks',
    description: 'The different actions you can make on this offer',
  },
)

export type CreditCardInfoResponseLinks = Static<typeof CreditCardInfoResponseLinksSchema>

export const CreditCardInfoResponseSchema = Type.Object(
  {
    creditCardInfo: Type.Optional(CreditCardInfoWithCardTypeSchema),
    currentPaymentMethod: PaymentMethodSchema,
    info: Type.Optional(BeezUPCommonInfoSummariesSchema),
    links: CreditCardInfoResponseLinksSchema,
  },
  { ref: 'creditCardInfoResponse' },
)

export type CreditCardInfoResponse = Static<typeof CreditCardInfoResponseSchema>

export const CultureNameSchema = Type.String({
  ref: 'cultureName',
  description: 'If the error is translated, the culture name will be indicated',
  examples: ['en'],
})

export type CultureName = Static<typeof CultureNameSchema>

export const CurrencyCodeSchema = Type.String({
  ref: 'currencyCode',
  pattern: '^[A-Z]{3}$',
  description:
    'The currency code <a href="https://en.wikipedia.org/wiki/ISO_4217">(ISO 4217)</a>\n',
  examples: ['EUR'],
})

export type CurrencyCode = Static<typeof CurrencyCodeSchema>

export const LinksCatalogDeleteCustomColumnLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/customColumns/5b56bb78-bc0b-485e-abd8-8db7eed995cb',
          method: 'DELETE',
        },
      ],
    }),
  ],
  { ref: 'links.Catalog_DeleteCustomColumnLink' },
)

export type LinksCatalogDeleteCustomColumnLink = Static<
  typeof LinksCatalogDeleteCustomColumnLinkSchema
>

export const LinksCatalogGetCustomColumnExpressionLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/customColumns/5b56bb78-bc0b-485e-abd8-8db7eed995cb/expression',
          method: 'GET',
        },
      ],
    }),
  ],
  { ref: 'links.Catalog_GetCustomColumnExpressionLink' },
)

export type LinksCatalogGetCustomColumnExpressionLink = Static<
  typeof LinksCatalogGetCustomColumnExpressionLinkSchema
>

export const LinksCatalogChangeCustomColumnUserNameLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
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
  ],
  { ref: 'links.Catalog_ChangeCustomColumnUserNameLink' },
)

export type LinksCatalogChangeCustomColumnUserNameLink = Static<
  typeof LinksCatalogChangeCustomColumnUserNameLinkSchema
>

export const LinksCatalogSaveCustomColumnLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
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
  ],
  { ref: 'links.Catalog_SaveCustomColumnLink' },
)

export type LinksCatalogSaveCustomColumnLink = Static<typeof LinksCatalogSaveCustomColumnLinkSchema>

export const LinksCatalogChangeCustomColumnExpressionLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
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
  ],
  { ref: 'links.Catalog_ChangeCustomColumnExpressionLink' },
)

export type LinksCatalogChangeCustomColumnExpressionLink = Static<
  typeof LinksCatalogChangeCustomColumnExpressionLinkSchema
>

export const CustomColumnLinksSchema = Type.Object(
  {
    delete: LinksCatalogDeleteCustomColumnLinkSchema,
    expression: LinksCatalogGetCustomColumnExpressionLinkSchema,
    rename: LinksCatalogChangeCustomColumnUserNameLinkSchema,
    save: LinksCatalogSaveCustomColumnLinkSchema,
    saveExpression: LinksCatalogChangeCustomColumnExpressionLinkSchema,
  },
  { ref: 'customColumnLinks' },
)

export type CustomColumnLinks = Static<typeof CustomColumnLinksSchema>

export const CustomColumnSchema = Type.Object(
  {
    catalogColumnDependencies: Type.Optional(Type.Array(CatalogColumnNameSchema)),
    configuration: ColumnConfigurationSchema,
    id: ColumnIdSchema,
    links: CustomColumnLinksSchema,
    userColumName: UserColumNameSchema,
  },
  { ref: 'customColumn', description: 'The custom column configuration' },
)

export type CustomColumn = Static<typeof CustomColumnSchema>

export const CustomColumnListLinksSchema = Type.Object(
  {
    add: Type.Optional(LinksCatalogSaveCustomColumnLinkSchema),
    self: LinksCatalogGetCustomColumnsLinkSchema,
  },
  { ref: 'customColumnListLinks' },
)

export type CustomColumnListLinks = Static<typeof CustomColumnListLinksSchema>

export const CustomColumnListSchema = Type.Object(
  { customColumns: Type.Array(CustomColumnSchema), links: CustomColumnListLinksSchema },
  { ref: 'customColumnList' },
)

export type CustomColumnList = Static<typeof CustomColumnListSchema>

export const LinksGetFriendInfoLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/customer/friends/{userId}',
          method: 'GET',
          parameters: { userId: { in: 'path', required: true, type: 'string' } },
        },
      ],
    }),
  ],
  { ref: 'links.getFriendInfoLink' },
)

export type LinksGetFriendInfoLink = Static<typeof LinksGetFriendInfoLinkSchema>

export const LinksGetOfferLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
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
  ],
  { ref: 'links.getOfferLink' },
)

export type LinksGetOfferLink = Static<typeof LinksGetOfferLinkSchema>

export const LinksGetInvoicesLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({ examples: [{ href: '/v2/user/customer/invoices', method: 'GET' }] }),
  ],
  { ref: 'links.getInvoicesLink' },
)

export type LinksGetInvoicesLink = Static<typeof LinksGetInvoicesLinkSchema>

export const LinksLogoutLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({ examples: [{ href: '/v2/user/customer/security/logout', method: 'POST' }] }),
  ],
  { ref: 'links.logoutLink' },
)

export type LinksLogoutLink = Static<typeof LinksLogoutLinkSchema>

export const LinksGetCustomerIndexLinkSchema = Type.Intersect(
  [BeezUPCommonLink3Schema, Type.Any({ examples: [{ href: '/v2/user/customer', method: 'GET' }] })],
  { ref: 'links.GetCustomerIndexLink' },
)

export type LinksGetCustomerIndexLink = Static<typeof LinksGetCustomerIndexLinkSchema>

export const LinksGetStandardOffersLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({ examples: [{ href: '/v2/user/customer/offers', method: 'GET' }] }),
  ],
  { ref: 'links.getStandardOffersLink' },
)

export type LinksGetStandardOffersLink = Static<typeof LinksGetStandardOffersLinkSchema>

export const LinksGetStoresLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({ examples: [{ href: '/v2/user/customer/stores', method: 'GET' }] }),
  ],
  { ref: 'links.getStoresLink' },
)

export type LinksGetStoresLink = Static<typeof LinksGetStoresLinkSchema>

export const CustomerIndexLinksSchema = Type.Object(
  {
    accountInfo: LinksGetUserAccountInfoLinkSchema,
    billingPeriods: LinksGetBillingPeriodsLinkSchema,
    contracts: Type.Optional(LinksGetContractsLinkSchema),
    friendInfo: LinksGetFriendInfoLinkSchema,
    getOffer: Type.Optional(LinksGetOfferLinkSchema),
    invoices: Type.Optional(LinksGetInvoicesLinkSchema),
    logout: Type.Optional(LinksLogoutLinkSchema),
    self: LinksGetCustomerIndexLinkSchema,
    standardOffers: LinksGetStandardOffersLinkSchema,
    stores: Type.Optional(LinksGetStoresLinkSchema),
  },
  { ref: 'customerIndexLinks', description: 'Gives you want you can do on this API' },
)

export type CustomerIndexLinks = Static<typeof CustomerIndexLinksSchema>

export const CustomerIndexLovLinksSchema = Type.Object(
  {
    activeOfferLov: Type.Optional(BeezUPCommonLOVLink3Schema),
    beezUPTimeZoneLov: Type.Optional(BeezUPCommonLOVLink3Schema),
    contractTerminationReasonLov: Type.Optional(BeezUPCommonLOVLink3Schema),
    countryLov: Type.Optional(BeezUPCommonLOVLink3Schema),
    customerStatusLov: Type.Optional(BeezUPCommonLOVLink3Schema),
    invoicePaymentStatusLov: Type.Optional(BeezUPCommonLOVLink3Schema),
    offerLov: Type.Optional(BeezUPCommonLOVLink3Schema),
    storeCountryLov: Type.Optional(BeezUPCommonLOVLink3Schema),
    storeSectorLov: Type.Optional(BeezUPCommonLOVLink3Schema),
  },
  { ref: 'customerIndexLovLinks' },
)

export type CustomerIndexLovLinks = Static<typeof CustomerIndexLovLinksSchema>

export const CustomerIndexSchema = Type.Object(
  { links: CustomerIndexLinksSchema, lovLinks: CustomerIndexLovLinksSchema },
  { ref: 'customerIndex', description: 'The index of the customer API' },
)

export type CustomerIndex = Static<typeof CustomerIndexSchema>

export const DateSearchTypeSchema = Type.Optional(
  Type.Union(
    [
      Type.Literal('Modification'),
      Type.Literal('Purchase'),
      Type.Literal('MarketPlaceModification'),
    ],
    {
      ref: 'dateSearchType',
      description: 'Indicates on which date you want to make the filter',
      default: 'Modification',
    },
  ),
)

export type DateSearchType = Static<typeof DateSearchTypeSchema>

export const LinksImportationConfigureCatalogColumnLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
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
  ],
  { ref: 'links.Importation_ConfigureCatalogColumnLink' },
)

export type LinksImportationConfigureCatalogColumnLink = Static<
  typeof LinksImportationConfigureCatalogColumnLinkSchema
>

export const LinksImportationIgnoreColumnLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/catalogColumns/b45c1999-e089-4bb1-a219-80a7a50a6f53/ignore',
          method: 'POST',
        },
      ],
    }),
  ],
  { ref: 'links.Importation_IgnoreColumnLink' },
)

export type LinksImportationIgnoreColumnLink = Static<typeof LinksImportationIgnoreColumnLinkSchema>

export const LinksImportationMapCatalogColumnLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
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
  ],
  { ref: 'links.Importation_MapCatalogColumnLink' },
)

export type LinksImportationMapCatalogColumnLink = Static<
  typeof LinksImportationMapCatalogColumnLinkSchema
>

export const LinksImportationReattendColumnLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/catalogColumns/b45c1999-e089-4bb1-a219-80a7a50a6f53/reattend',
          method: 'POST',
        },
      ],
    }),
  ],
  { ref: 'links.Importation_ReattendColumnLink' },
)

export type LinksImportationReattendColumnLink = Static<
  typeof LinksImportationReattendColumnLinkSchema
>

export const LinksImportationUnmapCatalogColumnLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/catalogColumns/b45c1999-e089-4bb1-a219-80a7a50a6f53/map',
          method: 'POST',
        },
      ],
    }),
  ],
  { ref: 'links.Importation_UnmapCatalogColumnLink' },
)

export type LinksImportationUnmapCatalogColumnLink = Static<
  typeof LinksImportationUnmapCatalogColumnLinkSchema
>

export const DetectedCatalogColumnLinksSchema = Type.Object(
  {
    configure: Type.Optional(LinksImportationConfigureCatalogColumnLinkSchema),
    ignore: Type.Optional(LinksImportationIgnoreColumnLinkSchema),
    map: Type.Optional(LinksImportationMapCatalogColumnLinkSchema),
    reattend: Type.Optional(LinksImportationReattendColumnLinkSchema),
    unmap: Type.Optional(LinksImportationUnmapCatalogColumnLinkSchema),
  },
  { ref: 'detectedCatalogColumnLinks' },
)

export type DetectedCatalogColumnLinks = Static<typeof DetectedCatalogColumnLinksSchema>

export const DetectedCatalogColumnSchema = Type.Intersect(
  [
    CatalogColumnSchema,
    Type.Object(
      {
        links: DetectedCatalogColumnLinksSchema,
        id: Type.Unknown(),
        catalogColumnName: Type.Unknown(),
      },
      { description: 'The catalog column detected during the first parsing step' },
    ),
  ],
  { ref: 'detectedCatalogColumn' },
)

export type DetectedCatalogColumn = Static<typeof DetectedCatalogColumnSchema>

export const LinksImportationGetDetectedCatalogColumnsLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/catalogColumns',
          method: 'GET',
        },
      ],
    }),
  ],
  { ref: 'links.Importation_GetDetectedCatalogColumnsLink' },
)

export type LinksImportationGetDetectedCatalogColumnsLink = Static<
  typeof LinksImportationGetDetectedCatalogColumnsLinkSchema
>

export const DetectedCatalogColumnListLinksSchema = Type.Object(
  { self: LinksImportationGetDetectedCatalogColumnsLinkSchema },
  { ref: 'detectedCatalogColumnListLinks' },
)

export type DetectedCatalogColumnListLinks = Static<typeof DetectedCatalogColumnListLinksSchema>

export const DetectedCatalogColumnListSchema = Type.Object(
  {
    detectedCatalogColumns: Type.Optional(
      Type.Array(DetectedCatalogColumnSchema, {
        description: 'Contains all deteted catalog columns',
      }),
    ),
    links: DetectedCatalogColumnListLinksSchema,
  },
  { ref: 'detectedCatalogColumnList', description: 'The list of detected catalog column' },
)

export type DetectedCatalogColumnList = Static<typeof DetectedCatalogColumnListSchema>

export const DocUrlSchema = Type.String({
  ref: 'docUrl',
  format: 'uri',
  description: 'The documentation related to this operation.',
  examples: ['https://api-docs.imn.io/#operation/EnableChannelCatalog'],
})

export type DocUrl = Static<typeof DocUrlSchema>

export const ErrorCodeSchema = Type.String({ ref: 'errorCode', description: 'Error Code' })

export type ErrorCode = Static<typeof ErrorCodeSchema>

export const UserErrorMessageArgumentsSchema = Type.Record(Type.String(), Type.Object({}), {
  ref: 'userErrorMessageArguments',
  description: 'a dictionary string/object',
})

export type UserErrorMessageArguments = Static<typeof UserErrorMessageArgumentsSchema>

export const UserErrorMessageSchema = Type.Object(
  {
    arguments: Type.Optional(UserErrorMessageArgumentsSchema),
    code: ErrorCodeSchema,
    cultureName: Type.Optional(CultureNameSchema),
    docUrl: Type.Optional(DocUrlSchema),
    message: Type.String({
      description: 'The error message',
      examples: [
        'There is already an importation in progress: b24d0dd8-a561-478a-9b26-34f573f03527\n',
      ],
    }),
  },
  { ref: 'userErrorMessage' },
)

export type UserErrorMessage = Static<typeof UserErrorMessageSchema>

export const ErrorResponseMessageSchema = Type.Object(
  { errors: Type.Array(UserErrorMessageSchema) },
  { ref: 'errorResponseMessage' },
)

export type ErrorResponseMessage = Static<typeof ErrorResponseMessageSchema>

export const ErrorResponseMessagePaymentRequiredLinksSchema = Type.Object(
  { offer: LinksGetOfferLinkSchema },
  { ref: 'errorResponseMessagePaymentRequiredLinks' },
)

export type ErrorResponseMessagePaymentRequiredLinks = Static<
  typeof ErrorResponseMessagePaymentRequiredLinksSchema
>

export const ErrorResponseMessagePaymentRequiredSchema = Type.Intersect(
  [
    BeezUPCommonErrorResponseMessageSchema,
    Type.Object({ links: ErrorResponseMessagePaymentRequiredLinksSchema, errors: Type.Unknown() }),
  ],
  { ref: 'errorResponseMessagePaymentRequired' },
)

export type ErrorResponseMessagePaymentRequired = Static<
  typeof ErrorResponseMessagePaymentRequiredSchema
>

export const ExceptionDetailSchema = Type.Object(
  {
    helpLink: Type.Optional(Type.String()),
    message: Type.Optional(Type.String()),
    stackTrace: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
  },
  { ref: 'exceptionDetail' },
)

export type ExceptionDetail = Static<typeof ExceptionDetailSchema>

export const ErrorSummarySchema = Type.Object(
  {
    errorArguments: Type.Optional(Type.Record(Type.String(), Type.String())),
    errorCode: Type.Optional(Type.String()),
    errorGuid: Type.Optional(Type.String({ format: 'uuid' })),
    errorMessage: Type.Optional(Type.String()),
    exceptionDetail: Type.Optional(ExceptionDetailSchema),
    objectName: Type.Optional(Type.String()),
    propertyName: Type.Optional(Type.String()),
    propertyValue: Type.Optional(Type.String()),
    source: Type.Optional(Type.String()),
    technicalErrorMessage: Type.Optional(Type.String()),
    utcDate: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'errorSummary' },
)

export type ErrorSummary = Static<typeof ErrorSummarySchema>

export const ExchangedMessagesItemSchema = Type.Object(
  {
    operationName: Type.String(),
    requestUri: Type.Optional(Type.String({ format: 'uri' })),
    requestUtcDate: Type.Optional(Type.String({ format: 'date-time' })),
    responseUri: Type.Optional(Type.String({ format: 'uri' })),
    responseUtcDate: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'exchangedMessagesItem' },
)

export type ExchangedMessagesItem = Static<typeof ExchangedMessagesItemSchema>

export const LinksConfigureChannelCatalogExclusionFiltersLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/exclusionFilters',
          method: 'PUT',
        },
      ],
    }),
  ],
  { ref: 'links.ConfigureChannelCatalogExclusionFiltersLink' },
)

export type LinksConfigureChannelCatalogExclusionFiltersLink = Static<
  typeof LinksConfigureChannelCatalogExclusionFiltersLinkSchema
>

export const ExclusionFiltersResponseLinksSchema = Type.Object(
  {
    configure: Type.Optional(LinksConfigureChannelCatalogExclusionFiltersLinkSchema),
    self: LinksGetChannelCatalogExclusionFiltersLinkSchema,
  },
  { ref: 'exclusionFiltersResponseLinks' },
)

export type ExclusionFiltersResponseLinks = Static<typeof ExclusionFiltersResponseLinksSchema>

export const ExclusionFiltersResponseSchema = Type.Object(
  {
    exclusionFilters: Type.Optional(ExclusionFiltersSchema),
    links: ExclusionFiltersResponseLinksSchema,
  },
  { ref: 'exclusionFiltersResponse' },
)

export type ExclusionFiltersResponse = Static<typeof ExclusionFiltersResponseSchema>

export const ExecutionIdSchema = Type.String({
  ref: 'executionId',
  description: 'The execution identifier of the catalog importation',
  examples: ['bf3bc288-604c-4267-925e-66b1a15dca75'],
})

export type ExecutionId = Static<typeof ExecutionIdSchema>

export const ExportOrderListFormatSchema = Type.Optional(
  Type.Literal('csv', {
    ref: 'exportOrderListFormat',
    description: 'The type of the file to export',
    examples: ['csv'],
    default: 'csv',
  }),
)

export type ExportOrderListFormat = Static<typeof ExportOrderListFormatSchema>

export const InvoiceAvailabilityTypeSchema = Type.String({
  ref: 'invoiceAvailabilityType',
  description: 'Indicates on which invoice availability to filter',
  examples: ['All'],
})

export type InvoiceAvailabilityType = Static<typeof InvoiceAvailabilityTypeSchema>

export const MarketplaceOrderIdSchema = Type.String({
  ref: 'marketplaceOrderId',
  description: 'The order marketplace identifier',
  examples: ['AMAZON12345'],
})

export type MarketplaceOrderId = Static<typeof MarketplaceOrderIdSchema>

export const OrderMerchantInfoSynchronizationStatusSchema = Type.String({
  ref: 'orderMerchantInfoSynchronizationStatus',
  description: 'Indicates on which order merchant info synchronization status to filter',
  examples: ['All'],
})

export type OrderMerchantInfoSynchronizationStatus = Static<
  typeof OrderMerchantInfoSynchronizationStatusSchema
>

export const OrderBuyerNameSchema = Type.String({
  ref: 'order_Buyer_Name',
  description: 'Buyer full name',
  examples: ['Monroe'],
})

export type OrderBuyerName = Static<typeof OrderBuyerNameSchema>

export const OrderMerchantOrderIdSchema = Type.String({
  ref: 'order_MerchantOrderId',
  description: 'The order merchant identifier',
  examples: ['MyOrderMerchantId'],
})

export type OrderMerchantOrderId = Static<typeof OrderMerchantOrderIdSchema>

export const OrderListRequestWithoutPaginationSchema = Type.Object(
  {
    accountIds: Type.Optional(
      Type.Array(AccountIdSchema, { description: 'Account Id list', examples: [['12345']] }),
    ),
    beezUPOrderStatuses: Type.Optional(
      Type.Array(BeezUPOrderStatusSchema, { examples: [['InProgress']] }),
    ),
    beginPeriodUtcDate: Type.String({
      format: 'date-time',
      description:
        'The begin period you want to make the search. \\\nThe period MUST not be greater than 62 days.\nThe begin period MUST be lower than the end period.\n',
      examples: ['2017-03-01T13:10:01Z'],
    }),
    dateSearchType: Type.Optional(DateSearchTypeSchema),
    endPeriodUtcDate: Type.String({
      format: 'date-time',
      description:
        'The end period of you search. \\\nThe period MUST not be greater than 62 days. \\\nThe end period MUST be greater than the begin period.\nThe end period MUST be lower to the current date.\n',
      examples: ['2017-04-01T13:10:01Z'],
    }),
    invoiceAvailabilityType: Type.Optional(InvoiceAvailabilityTypeSchema),
    marketplaceBusinessCodes: Type.Optional(
      Type.Array(BeezUPCommonMarketplaceBusinessCodeSchema, { examples: [['PRICEMINISTER']] }),
    ),
    marketplaceOrderIds: Type.Optional(
      Type.Array(MarketplaceOrderIdSchema, { examples: [['AmazonOrderId1234']] }),
    ),
    marketplaceTechnicalCodes: Type.Optional(
      Type.Array(BeezUPCommonMarketplaceTechnicalCodeSchema, { examples: [['PriceMinister']] }),
    ),
    orderMerchantInfoSynchronizationStatus: Type.Optional(
      OrderMerchantInfoSynchronizationStatusSchema,
    ),
    order_Buyer_Name: Type.Optional(OrderBuyerNameSchema),
    order_MerchantOrderIds: Type.Optional(
      Type.Array(OrderMerchantOrderIdSchema, {
        description: 'Merchant order id list',
        examples: [['MyOrderId1234']],
      }),
    ),
    storeIds: Type.Optional(
      Type.Array(BeezUPCommonStoreIdSchema, { description: 'Store Id list' }),
    ),
  },
  { ref: 'orderListRequestWithoutPagination' },
)

export type OrderListRequestWithoutPagination = Static<
  typeof OrderListRequestWithoutPaginationSchema
>

export const ExportOrderListRequestSchema = Type.Object(
  {
    format: Type.Optional(ExportOrderListFormatSchema),
    orderListRequestWithoutPagination: OrderListRequestWithoutPaginationSchema,
    storeId: BeezUPCommonStoreIdSchema,
  },
  {
    ref: 'exportOrderListRequest',
    description:
      'The message request to export order list. The store identifier is requested to regroup the exportations.',
  },
)

export type ExportOrderListRequest = Static<typeof ExportOrderListRequestSchema>

export const FilterOperatorDataTypeSchema = Type.Optional(
  Type.Union([Type.Literal('string'), Type.Literal('number')], {
    ref: 'filterOperatorDataType',
    description: 'Data type of the operator',
    examples: ['string'],
    default: 'string',
  }),
)

export type FilterOperatorDataType = Static<typeof FilterOperatorDataTypeSchema>

export const FilterOperatorSchema = Type.Object(
  {
    expectedChannelColumnDataType: Type.Optional(FilterOperatorDataTypeSchema),
    expectedValueDataType: Type.Optional(FilterOperatorDataTypeSchema),
    name: Type.Optional(FilterOperatorNameSchema),
    valueRequired: Type.Optional(
      Type.Boolean({ description: 'This operator requires a value', examples: ['true'] }),
    ),
  },
  { ref: 'filterOperator', description: 'The filter operator' },
)

export type FilterOperator = Static<typeof FilterOperatorSchema>

export const FooterContentHtmlSchema = Type.String({
  ref: 'footerContentHtml',
  maxLength: 1000,
  description: 'Footer Content HTML',
})

export type FooterContentHtml = Static<typeof FooterContentHtmlSchema>

export const FriendCountryIsoCodeAlpha3Schema = Type.String({
  ref: 'friendCountryIsoCodeAlpha3',
  description: "Your friend's user country iso code alpha 3",
  examples: ['USA'],
})

export type FriendCountryIsoCodeAlpha3 = Static<typeof FriendCountryIsoCodeAlpha3Schema>

export const FriendEmailSchema = Type.String({
  ref: 'friendEmail',
  format: 'email',
  pattern: '^([a-zA-Z0-9_\\-\\.]+)@([a-zA-Z0-9_\\-\\.]+)\\.([a-zA-Z]{2,5})$',
  description: "Your friend's user email",
  examples: ['humphray.bogart@yahoo.ma'],
})

export type FriendEmail = Static<typeof FriendEmailSchema>

export const FriendProfilePictureUrlSchema = Type.String({
  ref: 'friendProfilePictureUrl',
  pattern: '^(https?:\\/\\/)?([\\da-z\\.-]+)\\.([a-z\\.]{2,6})([\\/\\w \\.-]*)*\\/?$',
  description: "Your friend's user profile picture url",
  examples: [
    'https://www.biography.com/.image/c_fill,cs_srgb,dpr_1.0,g_face,h_300,q_80,w_300/MTE4MDAzNDEwNDU3MjMyOTEw/humphrey-bogart-9217486-1-402.jpg',
  ],
})

export type FriendProfilePictureUrl = Static<typeof FriendProfilePictureUrlSchema>

export const FunctionalitySchema = Type.Object(
  {
    code: Type.String({ description: 'The functionality code', examples: ['MARKETMANA'] }),
    order: Type.Integer({
      description: 'UI purpose: Indicate the position of the functionality',
      examples: ['1'],
    }),
  },
  { ref: 'functionality' },
)

export type Functionality = Static<typeof FunctionalitySchema>

export const FunctionalityRightInfoSchema = Type.Object(
  {
    functionalityCode: Type.String({
      description: 'The functionality code',
      examples: ['COMPAMANA'],
    }),
    maxValueInterger: Type.Optional(
      Type.Integer({
        description: 'The max value for this functionality code considering your rights',
        examples: ['10'],
      }),
    ),
    unlimited: Type.Optional(
      Type.Boolean({
        description: 'If you can use this functionality unlimitedly',
        examples: ['true'],
      }),
    ),
  },
  { ref: 'functionalityRightInfo', description: 'Describe the rights for a functionality' },
)

export type FunctionalityRightInfo = Static<typeof FunctionalityRightInfoSchema>

export const MarketplaceAccountIdSchema = Type.Integer({
  ref: 'marketplaceAccountId',
  description: 'Marketplace Account Identifier',
  examples: ['50'],
})

export type MarketplaceAccountId = Static<typeof MarketplaceAccountIdSchema>

export const InvoiceSequenceNumberSchema = Type.Integer({
  ref: 'invoiceSequenceNumber',
  minimum: 0,
  description: 'Invoice Sequence Number',
  examples: ['879'],
})

export type InvoiceSequenceNumber = Static<typeof InvoiceSequenceNumberSchema>

export const MarketplaceTechnicalCodeSchema = Type.String({
  ref: 'marketplaceTechnicalCode',
  description: 'Marketplace Technical Code',
  examples: ['CDISCOUNT'],
})

export type MarketplaceTechnicalCode = Static<typeof MarketplaceTechnicalCodeSchema>

export const GenerateBatchOrderInvoiceRequestItemSchema = Type.Object(
  {
    accountId: MarketplaceAccountIdSchema,
    beezUPOrderUUID: BeezUPOrderUUIDSchema,
    invoiceSequenceNumber: InvoiceSequenceNumberSchema,
    marketplaceTechnicalCode: MarketplaceTechnicalCodeSchema,
  },
  { ref: 'generateBatchOrderInvoiceRequestItem' },
)

export type GenerateBatchOrderInvoiceRequestItem = Static<
  typeof GenerateBatchOrderInvoiceRequestItemSchema
>

export const GenerateBatchOrderInvoiceErrorResponseItemDetailSchema = Type.Object(
  {
    errorMessage: Type.Optional(UserErrorMessageSchema),
    request: Type.Optional(GenerateBatchOrderInvoiceRequestItemSchema),
  },
  { ref: 'generateBatchOrderInvoiceErrorResponseItemDetail' },
)

export type GenerateBatchOrderInvoiceErrorResponseItemDetail = Static<
  typeof GenerateBatchOrderInvoiceErrorResponseItemDetailSchema
>

export const GenerateBatchOrderInvoiceErrorResponseItemDetailsSchema = Type.Array(
  GenerateBatchOrderInvoiceErrorResponseItemDetailSchema,
  { ref: 'generateBatchOrderInvoiceErrorResponseItemDetails' },
)

export type GenerateBatchOrderInvoiceErrorResponseItemDetails = Static<
  typeof GenerateBatchOrderInvoiceErrorResponseItemDetailsSchema
>

export const GenerateBatchOrderInvoiceErrorResponseItemSchema = Type.Object(
  {
    count: Type.Integer(),
    errorType: Type.String(),
    errors: GenerateBatchOrderInvoiceErrorResponseItemDetailsSchema,
  },
  { ref: 'generateBatchOrderInvoiceErrorResponseItem' },
)

export type GenerateBatchOrderInvoiceErrorResponseItem = Static<
  typeof GenerateBatchOrderInvoiceErrorResponseItemSchema
>

export const GenerateBatchOrderInvoiceRequestSchema = Type.Array(
  GenerateBatchOrderInvoiceRequestItemSchema,
  { ref: 'generateBatchOrderInvoiceRequest' },
)

export type GenerateBatchOrderInvoiceRequest = Static<typeof GenerateBatchOrderInvoiceRequestSchema>

export const InvoiceLocationSchema = Type.String({ ref: 'invoiceLocation' })

export type InvoiceLocation = Static<typeof InvoiceLocationSchema>

export const GenerateOrderInvoiceResponseSchema = Type.Object(
  {
    accountId: MarketplaceAccountIdSchema,
    beezUPOrderUUID: BeezUPOrderUUIDSchema,
    invoiceLocation: Type.Optional(InvoiceLocationSchema),
    invoiceSequenceNumber: Type.Optional(InvoiceSequenceNumberSchema),
    marketplaceTechnicalCode: MarketplaceTechnicalCodeSchema,
  },
  { ref: 'generateOrderInvoiceResponse' },
)

export type GenerateOrderInvoiceResponse = Static<typeof GenerateOrderInvoiceResponseSchema>

export const GenerateBatchOrderInvoiceResponseSchema = Type.Array(
  GenerateOrderInvoiceResponseSchema,
  { ref: 'generateBatchOrderInvoiceResponse' },
)

export type GenerateBatchOrderInvoiceResponse = Static<
  typeof GenerateBatchOrderInvoiceResponseSchema
>

export const GenerateOrderInvoiceRequestSchema = Type.Object(
  { invoiceSequenceNumber: Type.Optional(InvoiceSequenceNumberSchema) },
  { ref: 'generateOrderInvoiceRequest' },
)

export type GenerateOrderInvoiceRequest = Static<typeof GenerateOrderInvoiceRequestSchema>

export const ProductSetVisibilityCriteriaLogicTypeSchema = Type.Union(
  [Type.Literal('funnel'), Type.Literal('cumulative')],
  {
    ref: 'productSetVisibilityCriteriaLogicType',
    description:
      'Indicate how you want to combine the filters:\n* funnel: You will get the products which meet at least one of the product set criterion. The criteria are applied in the following order:\n  - categorization\n  - exclusion filters\n  - deactivations\n* cumulative: You will get the products which have all the product set criteria\n',
  },
)

export type ProductSetVisibilityCriteriaLogicType = Static<
  typeof ProductSetVisibilityCriteriaLogicTypeSchema
>

export const ProductSetVisibilityCriteriaSchema = Type.Object(
  {
    disabled: Type.Optional(
      Type.Boolean({
        description: 'Search disabled products. If null the filter will not be taken in account.',
        examples: ['false'],
      }),
    ),
    excluded: Type.Optional(
      Type.Boolean({
        description:
          'Search excluded products by at least an exclusion filter. If null the filter will not be taken in account.',
        examples: ['false'],
      }),
    ),
    exist: Type.Optional(
      Type.Boolean({
        description:
          'If false, search for products absent from the current catalog. If true, search for products currently in the catalog. If null the filter will not be taken in account.',
        examples: ['true'],
      }),
    ),
    logic: ProductSetVisibilityCriteriaLogicTypeSchema,
    uncategorized: Type.Optional(
      Type.Boolean({
        description:
          'Search product WITHOUT category mapped with the channel. If null the filter will not be taken in account.',
        examples: ['false'],
      }),
    ),
  },
  { ref: 'productSetVisibilityCriteria' },
)

export type ProductSetVisibilityCriteria = Static<typeof ProductSetVisibilityCriteriaSchema>

export const GetChannelCatalogProductInfoListRequestSchema = Type.Object(
  {
    catalogCategoryFilter: Type.Optional(BeezUPCommonCatalogCategoryFilterSchema),
    channelCategoryFilter: Type.Optional(BeezUPCommonChannelCategoryFilterSchema),
    criteria: ProductSetVisibilityCriteriaSchema,
    overridden: Type.Optional(
      Type.Boolean({
        description: 'Search overridden products. If null the filter will not be taken in account.',
        examples: ['true'],
      }),
    ),
    pageNumber: Type.Integer({ minimum: 1, examples: ['1'] }),
    pageSize: Type.Integer({ minimum: 100, examples: ['100'] }),
    productFilters: Type.Optional(ChannelCatalogProductFiltersSchema),
  },
  { ref: 'getChannelCatalogProductInfoListRequest' },
)

export type GetChannelCatalogProductInfoListRequest = Static<
  typeof GetChannelCatalogProductInfoListRequestSchema
>

export const GetImportationProductsReportRequestErrorCodeSchema = Type.Object(
  { errorCode: Type.Optional(ErrorCodeSchema), userColumnName: Type.Optional(UserColumNameSchema) },
  {
    ref: 'getImportationProductsReportRequestErrorCode',
    description: 'Get Importation Products Report Request Error Codes',
  },
)

export type GetImportationProductsReportRequestErrorCode = Static<
  typeof GetImportationProductsReportRequestErrorCodeSchema
>

export const GetImportationProductsReportRequestErrorCodesSchema = Type.Array(
  GetImportationProductsReportRequestErrorCodeSchema,
  {
    ref: 'getImportationProductsReportRequestErrorCodes',
    description: 'Get Importation Products Report Request Error Codes',
  },
)

export type GetImportationProductsReportRequestErrorCodes = Static<
  typeof GetImportationProductsReportRequestErrorCodesSchema
>

export const GetImportationProductsReportRequestSchema = Type.Object(
  {
    ean: Type.Optional(Type.String({ description: 'Filter by EAN (equals)' })),
    errorCodes: Type.Optional(GetImportationProductsReportRequestErrorCodesSchema),
    mpn: Type.Optional(Type.String({ description: 'Filter by MPN (equals)' })),
    pageNumber: BeezUPCommonPageNumberSchema,
    pageSize: BeezUPCommonPageSizeSchema,
    sku: Type.Optional(Type.String({ description: 'Filter by Sku (equals)' })),
    title: Type.Optional(Type.String({ description: 'Filter by Title (StartsWith)' })),
  },
  {
    ref: 'getImportationProductsReportRequest',
    description: 'Get Importation Products Report Request',
  },
)

export type GetImportationProductsReportRequest = Static<
  typeof GetImportationProductsReportRequestSchema
>

export const ProductErrorCodeSchema = Type.Object(
  {
    beezUPColumnName: Type.Optional(BeezUPCommonBeezUPColumnNameSchema),
    errorCode: Type.Optional(ErrorCodeSchema),
    errorMessage: Type.Optional(Type.String()),
    userColumName: Type.Optional(UserColumNameSchema),
  },
  { ref: 'productErrorCode' },
)

export type ProductErrorCode = Static<typeof ProductErrorCodeSchema>

export const ProductErrorCodesSchema = Type.Array(ProductErrorCodeSchema, {
  ref: 'productErrorCodes',
})

export type ProductErrorCodes = Static<typeof ProductErrorCodesSchema>

export const SkuSchema = Type.String({
  ref: 'sku',
  maxLength: 50,
  description:
    'The Stock Keeping Unit (SKU), i.e. a merchant-specific identifier for a product or service, or the product to which the offer refers. http://schema.org/sku',
})

export type Sku = Static<typeof SkuSchema>

export const ProductErrorSchema = Type.Object(
  {
    ean: Type.Optional(Type.String()),
    errors: ProductErrorCodesSchema,
    lineNumber: Type.Integer(),
    mpn: Type.Optional(Type.String()),
    sku: Type.Optional(SkuSchema),
    title: Type.Optional(Type.String()),
  },
  { ref: 'productError' },
)

export type ProductError = Static<typeof ProductErrorSchema>

export const ProductErrorsSchema = Type.Array(ProductErrorSchema, {
  ref: 'productErrors',
  description: 'Product Errors',
})

export type ProductErrors = Static<typeof ProductErrorsSchema>

export const GetImportationProductsReportResponseSchema = Type.Object(
  {
    paginationResult: BeezUPCommonPaginationResultSchema,
    productErrors: Type.Optional(ProductErrorsSchema),
  },
  {
    ref: 'getImportationProductsReportResponse',
    description: 'Get Importation Products Report Response',
  },
)

export type GetImportationProductsReportResponse = Static<
  typeof GetImportationProductsReportResponseSchema
>

export const GetImportationReportResponseDiffSchema = Type.Object(
  {
    createdCount: Type.Integer(),
    deletedCount: Type.Integer(),
    unchangedCount: Type.Optional(Type.Integer()),
    updatedCount: Type.Integer(),
  },
  { ref: 'getImportationReportResponseDiff' },
)

export type GetImportationReportResponseDiff = Static<typeof GetImportationReportResponseDiffSchema>

export const GetImportationReportResponseErrorSchema = Type.Object(
  {
    beezUPColumnName: Type.Optional(BeezUPCommonBeezUPColumnNameSchema),
    errorCode: ErrorCodeSchema,
    productCount: Type.Integer(),
    userColumName: UserColumNameSchema,
  },
  { ref: 'getImportationReportResponseError' },
)

export type GetImportationReportResponseError = Static<
  typeof GetImportationReportResponseErrorSchema
>

export const GetImportationReportResponseErrorsSchema = Type.Array(
  GetImportationReportResponseErrorSchema,
  { ref: 'getImportationReportResponseErrors' },
)

export type GetImportationReportResponseErrors = Static<
  typeof GetImportationReportResponseErrorsSchema
>

export const GetImportationReportResponseImportationInfoSchema = Type.Object(
  {
    beginUtcDate: Type.String({
      format: 'date-time',
      description: 'The start date of the importation',
      examples: ['2017-04-01T13:01:01Z'],
    }),
    endUtcDate: Type.String({
      format: 'date-time',
      description: 'The start date of the importation',
      examples: ['2017-04-01T13:01:01Z'],
    }),
    inputConfiguration: InputFileConfigurationSchema,
    userId: BeezUPCommonUserIdSchema,
  },
  { ref: 'getImportationReportResponseImportationInfo' },
)

export type GetImportationReportResponseImportationInfo = Static<
  typeof GetImportationReportResponseImportationInfoSchema
>

export const GetImportationReportResponseProductMetricsSchema = Type.Object(
  {
    activeCount: Type.Integer(),
    detectedCount: Type.Integer(),
    duplicatedCount: Type.Integer(),
    failedCount: Type.Integer(),
  },
  { ref: 'getImportationReportResponseProductMetrics' },
)

export type GetImportationReportResponseProductMetrics = Static<
  typeof GetImportationReportResponseProductMetricsSchema
>

export const GetImportationReportResponseSchema = Type.Object(
  {
    categories: Type.Optional(GetImportationReportResponseDiffSchema),
    columns: Type.Optional(GetImportationReportResponseDiffSchema),
    errors: GetImportationReportResponseErrorsSchema,
    executionId: ExecutionIdSchema,
    importationInfo: GetImportationReportResponseImportationInfoSchema,
    productMetrics: Type.Optional(GetImportationReportResponseProductMetricsSchema),
    products: Type.Optional(GetImportationReportResponseDiffSchema),
  },
  { ref: 'getImportationReportResponse', description: 'Get Importation Report Response' },
)

export type GetImportationReportResponse = Static<typeof GetImportationReportResponseSchema>

export const InvoiceContentHtmlSchema = Type.String({
  ref: 'invoiceContentHtml',
  description: 'Invoice Content HTML',
})

export type InvoiceContentHtml = Static<typeof InvoiceContentHtmlSchema>

export const GetOrderInvoiceDesignPreviewResponseSchema = Type.Object(
  { invoiceHtmlContent: InvoiceContentHtmlSchema },
  { ref: 'getOrderInvoiceDesignPreviewResponse' },
)

export type GetOrderInvoiceDesignPreviewResponse = Static<
  typeof GetOrderInvoiceDesignPreviewResponseSchema
>

export const InvoicePrefixSchema = Type.String({
  ref: 'invoicePrefix',
  pattern: '^[a-zA-Z0-9#_-]{1,50}$',
  description:
    'Invoice Prefix. Can contain 1 to 50 characters, with alphanumeric characters in lowercase uppercase and #, _, -',
  examples: ['TOTO'],
})

export type InvoicePrefix = Static<typeof InvoicePrefixSchema>

export const ProductVATPercentSchema = Type.Number({
  ref: 'productVATPercent',
  minimum: 0,
  maximum: 100,
  description: 'Product VAT in percent',
  examples: ['4.0'],
})

export type ProductVATPercent = Static<typeof ProductVATPercentSchema>

export const ShippingVATPercentSchema = Type.Number({
  ref: 'shippingVATPercent',
  minimum: 0,
  maximum: 100,
  description: 'Shipping cost VAT in percent',
  examples: ['8.0'],
})

export type ShippingVATPercent = Static<typeof ShippingVATPercentSchema>

export const OrderInvoiceGeneralSettingsSchema = Type.Object(
  {
    cultureName: CultureNameSchema,
    invoicePrefix: InvoicePrefixSchema,
    invoiceStartingSequenceNumber: InvoiceSequenceNumberSchema,
    productVATPercent: ProductVATPercentSchema,
    shippingVATPercent: ShippingVATPercentSchema,
  },
  { ref: 'orderInvoiceGeneralSettings', description: 'Order Invoice General Settings' },
)

export type OrderInvoiceGeneralSettings = Static<typeof OrderInvoiceGeneralSettingsSchema>

export const GetOrderInvoiceGeneralSettingsResponseSchema = Type.Intersect(
  [
    OrderInvoiceGeneralSettingsSchema,
    Type.Object({ lastInvoiceSequenceNumber: Type.Optional(InvoiceSequenceNumberSchema) }),
  ],
  { ref: 'getOrderInvoiceGeneralSettingsResponse' },
)

export type GetOrderInvoiceGeneralSettingsResponse = Static<
  typeof GetOrderInvoiceGeneralSettingsResponseSchema
>

export const OrderInvoiceUriSchema = Type.String({
  ref: 'orderInvoiceUri',
  pattern: '^(https?:\\/\\/)?([\\da-z\\.-]+)\\.([a-z\\.]{2,6})([\\/\\w \\.?&\\%-=])*\\/?$',
  description: 'order invoice url',
  examples: ['http://www.mydomain.com'],
})

export type OrderInvoiceUri = Static<typeof OrderInvoiceUriSchema>

export const GetOrderInvoicePdfFromHtmlInvoiceUrlRequestSchema = Type.Object(
  { orderInvoiceUri: OrderInvoiceUriSchema },
  { ref: 'getOrderInvoicePdfFromHtmlInvoiceUrlRequest' },
)

export type GetOrderInvoicePdfFromHtmlInvoiceUrlRequest = Static<
  typeof GetOrderInvoicePdfFromHtmlInvoiceUrlRequestSchema
>

export const GetProductsRequestSchema = Type.Object(
  {
    categoryPath: Type.Optional(BeezUPCommonCatalogCategoryPathSchema),
    columnIdList: Type.Optional(
      Type.Array(BeezUPCommonCatalogColumnIdSchema, { minItems: 1, maxItems: 5 }),
    ),
    ean: Type.Optional(
      Type.String({ description: 'Search for product by ean', examples: ['MySku123'] }),
    ),
    exists: Type.Optional(
      Type.Boolean({
        description: 'Search for existing products or not. If null you will received both.',
        examples: ['true'],
      }),
    ),
    mpn: Type.Optional(
      Type.String({ description: 'Search for product by mpn', examples: ['MySku123'] }),
    ),
    orderByCatalogColumnId: Type.Optional(BeezUPCommonCatalogColumnIdSchema),
    pageNumber: BeezUPCommonPageNumberSchema,
    pageSize: BeezUPCommonPageSizeSchema,
    productIdList: Type.Optional(
      Type.Array(BeezUPCommonProductIdSchema, {
        description: 'Filter with a list of product identifier',
      }),
    ),
    sku: Type.Optional(
      Type.String({ description: 'Search for product by sku', examples: ['MySku123'] }),
    ),
    title: Type.Optional(
      Type.String({
        description: 'Search for products containing this title',
        examples: ['Frigo'],
      }),
    ),
    withoutSubCategories: Type.Optional(
      Type.Boolean({
        description: 'Do not retrieve sub categories. By default, this value is set to false',
        examples: ['false'],
      }),
    ),
  },
  {
    ref: 'getProductsRequest',
    description: 'The request message to get products based on these filters',
  },
)

export type GetProductsRequest = Static<typeof GetProductsRequestSchema>

export const GravatarProfilePictureUrlSchema = Type.String({
  ref: 'gravatarProfilePictureUrl',
  pattern: '^(https?:\\/\\/)?([\\da-z\\.-]+)\\.([a-z\\.]{2,6})([\\/\\w \\.-]*)*\\/?$',
  description: 'Indicate the url of your picture profil based on gravatar',
  examples: ['https://www.gravatar.com/avatar/205e460b479e2e5b48aec07710c08d50?d=mm'],
})

export type GravatarProfilePictureUrl = Static<typeof GravatarProfilePictureUrlSchema>

export const HarvestOrderReportingSchema = Type.Object(
  {
    beezUPForcedStatus: Type.Optional(
      Type.String({
        description:
          'The marketplace order status forced by BeezUP during the order change oepration. This could happend when there is no status on the marketplace side.',
        examples: ['In_progress_3'],
      }),
    ),
    beezUPStatus: Type.Optional(BeezUPOrderStatusSchema),
    creationUtcDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The creation UTC date of the execution',
        examples: ['2017-04-01T13:10:03Z'],
      }),
    ),
    errorMessage: Type.Optional(
      Type.String({
        description: 'The warning message during the execution',
        examples: ['This is an error message'],
      }),
    ),
    executionUUID: Type.Optional(ExecutionUUIDSchema),
    lastUpdateUtcDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The last update UTC date of the execution',
        examples: ['2017-04-01T13:10:05Z'],
      }),
    ),
    marketplaceStatus: Type.Optional(
      Type.String({ description: 'The order marketplace status', examples: ['In_progress_3'] }),
    ),
    processingStatus: Type.Optional(
      Type.String({ description: 'The processing status of the execution', examples: ['Done'] }),
    ),
    warningMessage: Type.Optional(
      Type.String({
        description: 'The warning message during the execution',
        examples: ['This is a warning'],
      }),
    ),
  },
  {
    ref: 'harvestOrderReporting',
    description: 'The reporting related to a harvest order operation',
  },
)

export type HarvestOrderReporting = Static<typeof HarvestOrderReportingSchema>

export const HeaderContentHtmlSchema = Type.String({
  ref: 'headerContentHtml',
  maxLength: 1000,
  description: 'Header Content HTML',
})

export type HeaderContentHtml = Static<typeof HeaderContentHtmlSchema>

export const HrefSchema = Type.String({
  ref: 'href',
  description: 'Indicate the relative uri for this link',
  examples: ['/merchant/orders/v1/{marketplaceCode}/{IMNOrderId}'],
})

export type Href = Static<typeof HrefSchema>

export const LinksImportationCancelLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/cancel',
          method: 'POST',
        },
      ],
    }),
  ],
  { ref: 'links.Importation_CancelLink' },
)

export type LinksImportationCancelLink = Static<typeof LinksImportationCancelLinkSchema>

export const LinksImportationGetImportationMonitoringLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c',
          method: 'GET',
        },
      ],
    }),
  ],
  { ref: 'links.Importation_GetImportationMonitoringLink' },
)

export type LinksImportationGetImportationMonitoringLink = Static<
  typeof LinksImportationGetImportationMonitoringLinkSchema
>

export const ImportAlreadyInProgressResponseLinksSchema = Type.Object(
  {
    cancelCurrentImportation: LinksImportationCancelLinkSchema,
    currentImportation: LinksImportationGetImportationMonitoringLinkSchema,
  },
  { ref: 'importAlreadyInProgressResponseLinks', description: 'The action links' },
)

export type ImportAlreadyInProgressResponseLinks = Static<
  typeof ImportAlreadyInProgressResponseLinksSchema
>

export const ImportAlreadyInProgressResponseSchema = Type.Object(
  {
    errors: Type.Array(BeezUPCommonUserErrorMessageSchema, {
      description: 'The error message list',
    }),
    links: ImportAlreadyInProgressResponseLinksSchema,
  },
  { ref: 'importAlreadyInProgressResponse' },
)

export type ImportAlreadyInProgressResponse = Static<typeof ImportAlreadyInProgressResponseSchema>

export const LinksImportationMapCustomColumnLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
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
  ],
  { ref: 'links.Importation_MapCustomColumnLink' },
)

export type LinksImportationMapCustomColumnLink = Static<
  typeof LinksImportationMapCustomColumnLinkSchema
>

export const LinksImportationGetProductSampleCustomColumnValueLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/productSamples/{productSampleIndex}/customColumns/5b56bb78-bc0b-485e-abd8-8db7eed995cb',
          method: 'GET',
          parameters: { productSampleIndex: { in: 'path', required: true, type: 'integer' } },
        },
      ],
    }),
  ],
  { ref: 'links.Importation_GetProductSampleCustomColumnValueLink' },
)

export type LinksImportationGetProductSampleCustomColumnValueLink = Static<
  typeof LinksImportationGetProductSampleCustomColumnValueLinkSchema
>

export const LinksImportationSaveCustomColumnLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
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
  ],
  { ref: 'links.Importation_SaveCustomColumnLink' },
)

export type LinksImportationSaveCustomColumnLink = Static<
  typeof LinksImportationSaveCustomColumnLinkSchema
>

export const LinksImportationUnmapCustomColumnLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/customColumns/5b56bb78-bc0b-485e-abd8-8db7eed995cb/map',
          method: 'POST',
        },
      ],
    }),
  ],
  { ref: 'links.Importation_UnmapCustomColumnLink' },
)

export type LinksImportationUnmapCustomColumnLink = Static<
  typeof LinksImportationUnmapCustomColumnLinkSchema
>

export const ImportationCustomColumnLinksSchema = Type.Object(
  {
    delete: LinksCatalogDeleteCustomColumnLinkSchema,
    expression: LinksCatalogGetCustomColumnExpressionLinkSchema,
    map: Type.Optional(LinksImportationMapCustomColumnLinkSchema),
    productSampleValue: Type.Optional(LinksImportationGetProductSampleCustomColumnValueLinkSchema),
    save: LinksImportationSaveCustomColumnLinkSchema,
    unmap: Type.Optional(LinksImportationUnmapCustomColumnLinkSchema),
  },
  { ref: 'importationCustomColumnLinks' },
)

export type ImportationCustomColumnLinks = Static<typeof ImportationCustomColumnLinksSchema>

export const ImportationCustomColumnSchema = Type.Object(
  {
    configuration: ColumnConfigurationSchema,
    id: ColumnIdSchema,
    links: ImportationCustomColumnLinksSchema,
    userColumName: UserColumNameSchema,
  },
  { ref: 'importationCustomColumn', description: 'The custom column configuration' },
)

export type ImportationCustomColumn = Static<typeof ImportationCustomColumnSchema>

export const ImportationCustomColumnListSchema = Type.Object(
  { customColumns: Type.Array(ImportationCustomColumnSchema), links: CustomColumnListLinksSchema },
  { ref: 'importationCustomColumnList' },
)

export type ImportationCustomColumnList = Static<typeof ImportationCustomColumnListSchema>

export const LinksImportationGetCustomColumnsLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/customColumns',
          method: 'GET',
        },
      ],
    }),
  ],
  { ref: 'links.Importation_GetCustomColumnsLink' },
)

export type LinksImportationGetCustomColumnsLink = Static<
  typeof LinksImportationGetCustomColumnsLinkSchema
>

export const ImportationCustomColumnListLinksSchema = Type.Object(
  {
    add: Type.Optional(LinksImportationSaveCustomColumnLinkSchema),
    self: LinksImportationGetCustomColumnsLinkSchema,
  },
  { ref: 'importationCustomColumnListLinks' },
)

export type ImportationCustomColumnListLinks = Static<typeof ImportationCustomColumnListLinksSchema>

export const LinksImportationCommitLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/commit',
          method: 'POST',
        },
      ],
    }),
  ],
  { ref: 'links.Importation_CommitLink' },
)

export type LinksImportationCommitLink = Static<typeof LinksImportationCommitLinkSchema>

export const LinksImportationCommitColumnsLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/commitColumns',
          method: 'POST',
        },
      ],
    }),
  ],
  { ref: 'links.Importation_CommitColumnsLink' },
)

export type LinksImportationCommitColumnsLink = Static<
  typeof LinksImportationCommitColumnsLinkSchema
>

export const LinksImportationConfigureRemainingCatalogColumnsLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/configureRemainingCatalogColumns',
          method: 'POST',
        },
      ],
    }),
  ],
  { ref: 'links.Importation_ConfigureRemainingCatalogColumnsLink' },
)

export type LinksImportationConfigureRemainingCatalogColumnsLink = Static<
  typeof LinksImportationConfigureRemainingCatalogColumnsLinkSchema
>

export const LinksImportationGetProductSampleLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/productSamples/{productSampleIndex}',
          method: 'GET',
          parameters: { productSampleIndex: { in: 'path', required: true, type: 'integer' } },
        },
      ],
    }),
  ],
  { ref: 'links.Importation_GetProductSampleLink' },
)

export type LinksImportationGetProductSampleLink = Static<
  typeof LinksImportationGetProductSampleLinkSchema
>

export const LinksImportationTechnicalProgressionLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/technicalProgression',
          method: 'GET',
        },
      ],
    }),
  ],
  { ref: 'links.Importation_TechnicalProgressionLink' },
)

export type LinksImportationTechnicalProgressionLink = Static<
  typeof LinksImportationTechnicalProgressionLinkSchema
>

export const ImportationMonitoringLinksSchema = Type.Object(
  {
    activateAutoImport: Type.Optional(LinksImportationActivateAutoImportLinkSchema),
    cancel: Type.Optional(LinksImportationCancelLinkSchema),
    catalogColumns: Type.Optional(LinksImportationGetDetectedCatalogColumnsLinkSchema),
    commit: Type.Optional(LinksImportationCommitLinkSchema),
    commitColumns: Type.Optional(LinksImportationCommitColumnsLinkSchema),
    configureRemainingCatalogColumns: Type.Optional(
      LinksImportationConfigureRemainingCatalogColumnsLinkSchema,
    ),
    customColumns: Type.Optional(LinksImportationGetCustomColumnsLinkSchema),
    productSamples: Type.Optional(LinksImportationGetProductSampleLinkSchema),
    self: LinksImportationGetImportationMonitoringLinkSchema,
    technicalProgression: LinksImportationTechnicalProgressionLinkSchema,
  },
  {
    ref: 'importationMonitoringLinks',
    description: 'Applicable operations considering the state of the importation',
  },
)

export type ImportationMonitoringLinks = Static<typeof ImportationMonitoringLinksSchema>

export const ImportationMonitoringSchema = Type.Object(
  {
    beginUtcDate: Type.String({
      format: 'date-time',
      description: 'The start date of the importation',
      examples: ['2017-04-01T13:01:01Z'],
    }),
    errors: Type.Optional(
      Type.Array(BeezUPCommonUserErrorMessageSchema, {
        description: 'In case of error a description will be indicated',
      }),
    ),
    executionId: ExecutionIdSchema,
    lastUpdateUtcDate: Type.String({
      format: 'date-time',
      description: 'The last update of the reporting',
      examples: ['2017-04-01T13:10:09Z'],
    }),
    links: Type.Optional(ImportationMonitoringLinksSchema),
    steps: Type.Record(Type.String(), Type.Boolean(), {
      description:
        'Contains all steps of the importation process with a boolean. If true the step has been passed, false the step is not complete',
      examples: [
        {
          isCatalogImportComputeDiffCompleted: 'false',
          isCatalogImportPrepareReadCompleted: 'false',
          isCatalogUpdateCompleted: 'false',
          isSavedInDb: 'false',
        },
      ],
    }),
    success: Type.Boolean({
      description: 'Indicates if the importation was successfully completed or not',
      examples: ['true'],
    }),
    userId: Type.Optional(BeezUPCommonUserIdSchema),
  },
  {
    ref: 'importationMonitoring',
    description: 'Describe the reporting of the catalog importation',
  },
)

export type ImportationMonitoring = Static<typeof ImportationMonitoringSchema>

export const LinksImportationGetReportLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e911432/report',
          method: 'GET',
        },
      ],
    }),
  ],
  { ref: 'links.Importation_GetReportLink' },
)

export type LinksImportationGetReportLink = Static<typeof LinksImportationGetReportLinkSchema>

export const ImportationReportingLinksSchema = Type.Object(
  { report: Type.Optional(LinksImportationGetReportLinkSchema) },
  { ref: 'importationReportingLinks' },
)

export type ImportationReportingLinks = Static<typeof ImportationReportingLinksSchema>

export const ImportationReportingSchema = Type.Object(
  {
    autoImported: Type.Optional(
      Type.Boolean({
        description: 'Indicate if this importation is an auto import or not.',
        examples: ['true'],
      }),
    ),
    beginUtcDate: Type.String({
      format: 'date-time',
      description: 'Indicate the begin UTC date of this importation.',
      examples: ['2017-04-01T13:01:01Z'],
    }),
    endUtcDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Indicate the end UTC date of this importation.',
        examples: ['2017-04-01T13:10:09Z'],
      }),
    ),
    errors: Type.Optional(
      Type.Array(BeezUPCommonUserErrorMessageSchema, {
        description: 'Indicate the error message list related to this importation.',
      }),
    ),
    executionId: ExecutionIdSchema,
    inputConfigurationUrl: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'Indicate the input url of this importation.',
        examples: ['http://blal.com/catalog.csv'],
      }),
    ),
    lastUpdateUtcDate: Type.String({
      format: 'date-time',
      description: 'Indicate the last update UTC date of the reporting.',
      examples: ['2017-04-01T13:10:09Z'],
    }),
    links: Type.Optional(ImportationReportingLinksSchema),
    stepName: Type.Optional(
      Type.String({
        description: 'The last step name of the importation process',
        examples: ['IsSaveInDb'],
      }),
    ),
    steps: Type.Record(Type.String(), Type.Boolean(), {
      description: 'Indicate the steps that have been passed during the importation process',
      examples: [
        {
          isCatalogImportComputeDiffCompleted: 'false',
          isCatalogImportPrepareReadCompleted: 'false',
          isCatalogUpdateCompleted: 'false',
          isSavedInDb: 'false',
        },
      ],
    }),
    success: Type.Optional(
      Type.Boolean({
        description: 'Indicate if the importation succeed or not.',
        examples: ['true'],
      }),
    ),
    totalProductCount: Type.Optional(
      Type.Integer({
        description:
          'Indicate the total product count detected in the catalog during the importation.',
        examples: ['101'],
      }),
    ),
    totalProductErrorCount: Type.Optional(
      Type.Integer({
        description:
          'Indicate the total product count in error detected in the catalog during the importation.',
        examples: ['0'],
      }),
    ),
    totalProductSuccessCount: Type.Optional(
      Type.Integer({
        description:
          'Indicate the total product count in success in the catalog during the importation.',
        examples: ['101'],
      }),
    ),
    userId: Type.Optional(BeezUPCommonUserIdSchema),
  },
  { ref: 'importationReporting', description: 'The catalog importation reporting' },
)

export type ImportationReporting = Static<typeof ImportationReportingSchema>

export const ImportationTechnicalProgressionSchema = Type.Object(
  {
    stepsProgression: Type.Optional(
      Type.Record(Type.String(), Type.Array(Type.String()), {
        description: 'Indicate for each step of the importation the uris to look at',
      }),
    ),
  },
  { ref: 'importationTechnicalProgression' },
)

export type ImportationTechnicalProgression = Static<typeof ImportationTechnicalProgressionSchema>

export const ImportationsResponseLinksSchema = Type.Object(
  {
    self: Type.Optional(LinksImportationGetReportingsLinkSchema),
    start: Type.Optional(LinksImportationStartManualUpdateLinkSchema),
  },
  { ref: 'importationsResponseLinks' },
)

export type ImportationsResponseLinks = Static<typeof ImportationsResponseLinksSchema>

export const ImportationsResponseSchema = Type.Object(
  {
    importations: Type.Optional(Type.Array(ImportationReportingSchema)),
    links: Type.Optional(ImportationsResponseLinksSchema),
  },
  { ref: 'importationsResponse' },
)

export type ImportationsResponse = Static<typeof ImportationsResponseSchema>

export const ImportationsPerStoreResponseSchema = Type.Record(
  Type.String(),
  ImportationsResponseSchema,
  { ref: 'importationsPerStoreResponse' },
)

export type ImportationsPerStoreResponse = Static<typeof ImportationsPerStoreResponseSchema>

export const InfoSummarySchema = Type.Object(
  {
    informationArguments: Type.Optional(Type.Record(Type.String(), Type.String())),
    informationCode: Type.Optional(Type.String()),
    informationMessage: Type.Optional(Type.String()),
    objectName: Type.Optional(Type.String()),
    propertyName: Type.Optional(Type.String()),
    propertyValue: Type.Optional(Type.String()),
  },
  { ref: 'infoSummary' },
)

export type InfoSummary = Static<typeof InfoSummarySchema>

export const SuccessSummarySchema = Type.Object(
  {
    objectName: Type.Optional(Type.String()),
    propertyName: Type.Optional(Type.String()),
    propertyValue: Type.Optional(Type.String()),
    successArguments: Type.Optional(Type.Record(Type.String(), Type.String())),
    successCode: Type.Optional(Type.String()),
    successMessage: Type.Optional(Type.String()),
  },
  { ref: 'successSummary' },
)

export type SuccessSummary = Static<typeof SuccessSummarySchema>

export const WarningSummarySchema = Type.Object(
  {
    technicalErrorMessage: Type.Optional(Type.String()),
    warningArguments: Type.Optional(Type.Record(Type.String(), Type.String())),
    warningCode: Type.Optional(Type.String()),
    warningMessage: Type.Optional(Type.String()),
  },
  { ref: 'warningSummary' },
)

export type WarningSummary = Static<typeof WarningSummarySchema>

export const InfoSummariesSchema = Type.Object(
  {
    errors: Type.Optional(Type.Array(ErrorSummarySchema)),
    informations: Type.Optional(Type.Array(InfoSummarySchema)),
    successes: Type.Optional(Type.Array(SuccessSummarySchema)),
    warnings: Type.Optional(Type.Array(WarningSummarySchema)),
  },
  { ref: 'infoSummaries' },
)

export type InfoSummaries = Static<typeof InfoSummariesSchema>

export const InitialsProfilePictureUrlSchema = Type.String({
  ref: 'initialsProfilePictureUrl',
  pattern: '^(https?:\\/\\/)?([\\da-z\\.-]+)\\.([a-z\\.]{2,6})([\\/\\w \\.-]*)*\\/?$',
  description: 'Indicate the url of your picture profil based on your initials',
  examples: ['https://dummyimage.com/50x50/000000/fff&text=AM'],
})

export type InitialsProfilePictureUrl = Static<typeof InitialsProfilePictureUrlSchema>

export const InvoiceNumberSchema = Type.String({
  ref: 'invoiceNumber',
  description: 'Your invoice number',
  examples: ['B1234'],
})

export type InvoiceNumber = Static<typeof InvoiceNumberSchema>

export const InvoicePaymentStatusSchema = Type.Union(
  [
    Type.Literal('Paid'),
    Type.Literal('NotPaid'),
    Type.Literal('PartiallyPaid'),
    Type.Literal('Loss'),
  ],
  { ref: 'invoicePaymentStatus', description: 'The payment status', examples: ['Paid'] },
)

export type InvoicePaymentStatus = Static<typeof InvoicePaymentStatusSchema>

export const InvoiceSchema = Type.Object(
  {
    amount: Type.Number({ description: 'The amount of your invoice', examples: ['101.42'] }),
    amountToBePaid: Type.Number({
      description: 'The remaining amount to be paid for this invoice',
      examples: ['0.0'],
    }),
    contractId: ContractIdSchema,
    currencyCode: BeezUPCommonCurrencyCodeSchema,
    dueDate: Type.String({ format: 'date', examples: ['2016-05-10'] }),
    invoiceDate: Type.String({
      format: 'date',
      description: 'The invoice date',
      examples: ['2016-05-01'],
    }),
    invoiceNumber: InvoiceNumberSchema,
    invoiceUrl: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'The url of the invoice document',
        examples: [
          'https://beezupbilling.blob.core.windows.net/invoicepdf/2000/CustomerUserId_00000000-0000-0000-0000-000000000000/ContractId_00000000-0000-0000-0000-000000000000/2000-01-01_B1234.pdf',
        ],
      }),
    ),
    paymentStatus: InvoicePaymentStatusSchema,
  },
  { ref: 'invoice' },
)

export type Invoice = Static<typeof InvoiceSchema>

export const InvoiceListLinksSchema = Type.Object(
  { self: LinksGetInvoicesLinkSchema },
  { ref: 'invoiceListLinks' },
)

export type InvoiceListLinks = Static<typeof InvoiceListLinksSchema>

export const InvoiceListSchema = Type.Object(
  {
    invoices: Type.Array(InvoiceSchema, {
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
    links: InvoiceListLinksSchema,
  },
  { ref: 'invoiceList' },
)

export type InvoiceList = Static<typeof InvoiceListSchema>

export const LastManualImportInputConfigurationSchema = Type.Object(
  { input: InputConfigurationSchema },
  {
    ref: 'lastManualImportInputConfiguration',
    description: 'Last manual import input configuration',
  },
)

export type LastManualImportInputConfiguration = Static<
  typeof LastManualImportInputConfigurationSchema
>

export const LinksMigrateLegacyTrackingChannelCatalogLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/legacyTracking/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/migrate',
          method: 'POST',
        },
      ],
    }),
  ],
  { ref: 'links.MigrateLegacyTrackingChannelCatalogLink' },
)

export type LinksMigrateLegacyTrackingChannelCatalogLink = Static<
  typeof LinksMigrateLegacyTrackingChannelCatalogLinkSchema
>

export const LinksGetLegacyTrackingChannelCatalogLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/legacyTracking/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0',
          method: 'GET',
        },
      ],
    }),
  ],
  { ref: 'links.GetLegacyTrackingChannelCatalogLink' },
)

export type LinksGetLegacyTrackingChannelCatalogLink = Static<
  typeof LinksGetLegacyTrackingChannelCatalogLinkSchema
>

export const LegacyTrackingChannelCatalogLinksSchema = Type.Object(
  {
    migrate: Type.Optional(LinksMigrateLegacyTrackingChannelCatalogLinkSchema),
    self: LinksGetLegacyTrackingChannelCatalogLinkSchema,
  },
  {
    ref: 'legacyTrackingChannelCatalogLinks',
    description: 'Indicates the actions you can do on a channel catalog',
  },
)

export type LegacyTrackingChannelCatalogLinks = Static<
  typeof LegacyTrackingChannelCatalogLinksSchema
>

export const LegacyTrackingChannelCatalogSchema = Type.Object(
  { links: LegacyTrackingChannelCatalogLinksSchema },
  { ref: 'legacyTrackingChannelCatalog', description: 'The channel catalog' },
)

export type LegacyTrackingChannelCatalog = Static<typeof LegacyTrackingChannelCatalogSchema>

export const LinksGetLegacyTrackingChannelCatalogsLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({ examples: [{ href: '/v2/user/legacyTracking/channelCatalogs', method: 'GET' }] }),
  ],
  { ref: 'links.GetLegacyTrackingChannelCatalogsLink' },
)

export type LinksGetLegacyTrackingChannelCatalogsLink = Static<
  typeof LinksGetLegacyTrackingChannelCatalogsLinkSchema
>

export const LegacyTrackingChannelCatalogListLinksSchema = Type.Object(
  { self: Type.Optional(LinksGetLegacyTrackingChannelCatalogsLinkSchema) },
  {
    ref: 'legacyTrackingChannelCatalogListLinks',
    description:
      'Indicates how global actions you can do like how to create a channel catalog, exclusion filter operators, etc...\n',
  },
)

export type LegacyTrackingChannelCatalogListLinks = Static<
  typeof LegacyTrackingChannelCatalogListLinksSchema
>

export const LegacyTrackingChannelCatalogListSchema = Type.Object(
  {
    channelCatalogs: Type.Optional(
      Type.Record(Type.String(), LegacyTrackingChannelCatalogSchema, {
        description: 'The channel catalog list. The key is the channel catalog identifier',
      }),
    ),
    links: Type.Optional(LegacyTrackingChannelCatalogListLinksSchema),
  },
  {
    ref: 'legacyTrackingChannelCatalogList',
    description: 'This is the index of the channel catalog API',
  },
)

export type LegacyTrackingChannelCatalogList = Static<typeof LegacyTrackingChannelCatalogListSchema>

export const OperationIdSchema = Type.String({
  ref: 'operationId',
  description: 'The operationId to call.',
  examples: ['GetOrder'],
})

export type OperationId = Static<typeof OperationIdSchema>

export const ParameterInSchema = Type.Union(
  [
    Type.Literal('path'),
    Type.Literal('header'),
    Type.Literal('query'),
    Type.Literal('body'),
    Type.Literal('file'),
  ],
  {
    ref: 'parameterIn',
    description:
      '* path: if the parameter must be pass in the path uri\n* header: if the parameter must be passed in http header\n* query: if the parameter must be passed in querystring\n* body: if the parameter must be passed in the body\n* file: if the parameter must be passed in a multipart/form-data (https://swagger.io/docs/specification/2-0/file-upload/)\n',
    examples: ['path'],
  },
)

export type ParameterIn = Static<typeof ParameterInSchema>

export const ValidationPatternSchema = Type.String({
  ref: 'validationPattern',
  description: 'The regular expression to validate the value',
  examples: ['*.-api$'],
})

export type ValidationPattern = Static<typeof ValidationPatternSchema>

export const ParameterTypeSchema = Type.Optional(
  Type.Union(
    [
      Type.Literal('string'),
      Type.Literal('integer'),
      Type.Literal('number'),
      Type.Literal('boolean'),
      Type.Literal('object'),
      Type.Literal('array'),
      Type.Literal('date'),
      Type.Literal('date-time'),
      Type.Literal('file'),
    ],
    {
      ref: 'parameterType',
      description: 'The value type of the parameter',
      examples: ['string'],
      default: 'string',
    },
  ),
)

export type ParameterType = Static<typeof ParameterTypeSchema>

export const LinkParameterProperty3Schema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'description of the parameter',
        examples: ['the store identifier'],
      }),
    ),
    label: Type.Optional(
      Type.String({
        description:
          'The label corresponding to the link parameter property. This label is automatically translated based on the Accept-Language http header.',
        examples: ['The translated label'],
      }),
    ),
    lovLink: Type.Optional(LOVLink3Schema),
    lovRequired: Type.Optional(
      Type.Boolean({
        description:
          "If true, you MUST use indicate a value from the list of values otherwise it's a freetext",
        examples: ['true'],
      }),
    ),
    pattern: Type.Optional(ValidationPatternSchema),
    required: Type.Optional(Type.Boolean({ examples: ['true'] })),
    schema: Type.Optional(
      Type.String({ description: 'schema of the parameter', examples: ['orderListRequest'] }),
    ),
    type: ParameterTypeSchema,
    value: Type.Optional(
      Type.Object(
        {},
        { description: 'The value of the parameter. It can be an integer a string or an object.' },
      ),
    ),
  },
  { ref: 'linkParameterProperty3' },
)

export type LinkParameterProperty3 = Static<typeof LinkParameterProperty3Schema>

export const LinkParameter3Schema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'description of the parameter',
        examples: ['the store identifier'],
      }),
    ),
    in: ParameterInSchema,
    label: Type.Optional(
      Type.String({
        description:
          'The label corresponding to the link parameter. This label is automatically translated based on the Accept-Language http header.',
        examples: ['The translated label'],
      }),
    ),
    lovLink: Type.Optional(LOVLink3Schema),
    lovRequired: Type.Optional(
      Type.Boolean({
        description:
          "If true, you MUST indicate a value from the list of values otherwise it's a freetext",
        examples: ['true'],
      }),
    ),
    pattern: Type.Optional(ValidationPatternSchema),
    properties: Type.Optional(
      Type.Record(Type.String(), LinkParameterProperty3Schema, {
        description:
          'If the parameter is an object with flexible properties (additionProperties/dictionary), we will describe the properties of the object.',
      }),
    ),
    required: Type.Optional(Type.Boolean({ examples: ['true'], default: false })),
    schema: Type.Optional(
      Type.String({ description: 'schema of the parameter', examples: ['orderListRequest'] }),
    ),
    value: Type.Optional(
      Type.Object(
        {},
        { description: 'The value of the parameter. It can be an integer a string or an object.' },
      ),
    ),
  },
  { ref: 'linkParameter3' },
)

export type LinkParameter3 = Static<typeof LinkParameter3Schema>

export const LinkParameter3TypesSchema = Type.Record(Type.String(), LinkParameter3Schema, {
  ref: 'linkParameter3Types',
})

export type LinkParameter3Types = Static<typeof LinkParameter3TypesSchema>

export const Link3Schema = Type.Object(
  {
    allOptionalParamsProvided: Type.Optional(
      Type.Boolean({ description: 'indicates whether all optionals params have been provided' }),
    ),
    allRequiredParamsProvided: Type.Optional(
      Type.Boolean({ description: 'indicates whether all required params have been provided' }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'The description of the link',
        examples: ['This is a description link'],
      }),
    ),
    docUrl: Type.Optional(DocUrlSchema),
    href: HrefSchema,
    info: Type.Optional(InfoSummariesSchema),
    label: Type.Optional(
      Type.String({
        description:
          'The label corresponding to the link. This label is automatically translated based on the Accept-Language http header.',
        examples: ['The translated label'],
      }),
    ),
    method: Type.Optional(HttpMethodSchema),
    operationId: Type.Optional(OperationIdSchema),
    parameters: Type.Optional(LinkParameter3TypesSchema),
    rel: Type.Optional(
      Type.String({ description: 'Indicate the relation name related to the link' }),
    ),
    urlTemplated: Type.Optional(
      Type.Boolean({ description: 'indicates whether the href is templated or not' }),
    ),
  },
  { ref: 'link3' },
)

export type Link3 = Static<typeof Link3Schema>

export const LinkClickToOrderTypeSchema = Type.Optional(
  Type.Union([Type.Literal('OnPurchaseDate'), Type.Literal('OnClickDate')], {
    ref: 'linkClickToOrderType',
    examples: ['OnClickDate'],
    default: 'OnPurchaseDate',
  }),
)

export type LinkClickToOrderType = Static<typeof LinkClickToOrderTypeSchema>

export const LinksChangeOrderLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Object({
      rel: Type.Optional(
        Type.String({
          description: 'Indicate the relation name related to the link',
          examples: ['self'],
        }),
      ),
    }),
    Type.Any({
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
  ],
  { ref: 'links.ChangeOrderLink' },
)

export type LinksChangeOrderLink = Static<typeof LinksChangeOrderLinkSchema>

export const LinksChangeOrderV3LinkSchema = Type.Intersect(
  [
    Link3Schema,
    Type.Object({
      rel: Type.Optional(
        Type.String({
          description: 'Indicate the relation name related to the link',
          examples: ['self'],
        }),
      ),
    }),
    Type.Any({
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
  ],
  { ref: 'links.ChangeOrderV3Link' },
)

export type LinksChangeOrderV3Link = Static<typeof LinksChangeOrderV3LinkSchema>

export const LinksClearMerchantOrderInfoLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/marketplaces/orders/Amazon/1001/00000000000000000000000000000000000000000000000/clearMerchantOrderInfo',
          method: 'POST',
        },
      ],
    }),
  ],
  { ref: 'links.ClearMerchantOrderInfoLink' },
)

export type LinksClearMerchantOrderInfoLink = Static<typeof LinksClearMerchantOrderInfoLinkSchema>

export const LinksClearMerchantOrderInfoListLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [{ href: '/v2/user/marketplaces/orders/clearMerchantOrderInfos', method: 'POST' }],
    }),
  ],
  { ref: 'links.ClearMerchantOrderInfoListLink' },
)

export type LinksClearMerchantOrderInfoListLink = Static<
  typeof LinksClearMerchantOrderInfoListLinkSchema
>

export const LinksClearMerchantOrderInfoListV3LinkSchema = Type.Intersect(
  [
    Link3Schema,
    Type.Any({ examples: [{ href: '/orders/v3/clearMerchantOrderInfos', method: 'POST' }] }),
  ],
  { ref: 'links.ClearMerchantOrderInfoListV3Link' },
)

export type LinksClearMerchantOrderInfoListV3Link = Static<
  typeof LinksClearMerchantOrderInfoListV3LinkSchema
>

export const LinksClearMerchantOrderInfoV3LinkSchema = Type.Intersect(
  [
    Link3Schema,
    Type.Any({
      examples: [
        {
          href: '/orders/v3/Amazon/1001/00000000000000000000000000000000000000000000000/clearMerchantOrderInfo',
          method: 'POST',
        },
      ],
    }),
  ],
  { ref: 'links.ClearMerchantOrderInfoV3Link' },
)

export type LinksClearMerchantOrderInfoV3Link = Static<
  typeof LinksClearMerchantOrderInfoV3LinkSchema
>

export const LinksConfigureChannelCatalogExclusionFiltersCopyLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/exclusionFilters/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/copy',
          method: 'POST',
        },
      ],
    }),
  ],
  { ref: 'links.ConfigureChannelCatalogExclusionFiltersCopyLink' },
)

export type LinksConfigureChannelCatalogExclusionFiltersCopyLink = Static<
  typeof LinksConfigureChannelCatalogExclusionFiltersCopyLinkSchema
>

export const LinksConfigureChannelCatalogProductValueOverrideCopyLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/products/578419df-1bbf-41a6-96fa-862e42182b67/overrides/copy',
          method: 'POST',
        },
      ],
    }),
  ],
  { ref: 'links.ConfigureChannelCatalogProductValueOverrideCopyLink' },
)

export type LinksConfigureChannelCatalogProductValueOverrideCopyLink = Static<
  typeof LinksConfigureChannelCatalogProductValueOverrideCopyLinkSchema
>

export const LinksCreateRuleLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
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
  ],
  { ref: 'links.CreateRuleLink' },
)

export type LinksCreateRuleLink = Static<typeof LinksCreateRuleLinkSchema>

export const LinksDeleteReportFilterLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/analytics/8f95eb1a-3691-4750-950d-a13c4a8a9bcc/reports/filters/fb19c53c-2f63-4262-9d94-2d7faa500acd',
          method: 'DELETE',
        },
      ],
    }),
  ],
  { ref: 'links.DeleteReportFilterLink' },
)

export type LinksDeleteReportFilterLink = Static<typeof LinksDeleteReportFilterLinkSchema>

export const LinksDeleteRuleLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/analytics/10af9486-e28e-47ab-b045-e13e4acd55c3/rules/c38006b4-29d0-4b8a-978b-701a0b12d5a8',
          method: 'DELETE',
        },
      ],
    }),
  ],
  { ref: 'links.DeleteRuleLink' },
)

export type LinksDeleteRuleLink = Static<typeof LinksDeleteRuleLinkSchema>

export const LinksDisableRuleLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/analytics/10af9486-e28e-47ab-b045-e13e4acd55c3/rules/c38006b4-29d0-4b8a-978b-701a0b12d5a8/disable',
          method: 'POST',
        },
      ],
    }),
  ],
  { ref: 'links.DisableRuleLink' },
)

export type LinksDisableRuleLink = Static<typeof LinksDisableRuleLinkSchema>

export const LinksEnableRuleLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/analytics/10af9486-e28e-47ab-b045-e13e4acd55c3/rules/c38006b4-29d0-4b8a-978b-701a0b12d5a8/enable',
          method: 'POST',
        },
      ],
    }),
  ],
  { ref: 'links.EnableRuleLink' },
)

export type LinksEnableRuleLink = Static<typeof LinksEnableRuleLinkSchema>

export const LinksExportOrdersLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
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
  ],
  { ref: 'links.ExportOrdersLink' },
)

export type LinksExportOrdersLink = Static<typeof LinksExportOrdersLinkSchema>

export const LinksGetChannelCatalogExclusionFiltersCopyLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/exclusionFilters/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/copy',
          method: 'GET',
        },
      ],
    }),
  ],
  { ref: 'links.GetChannelCatalogExclusionFiltersCopyLink' },
)

export type LinksGetChannelCatalogExclusionFiltersCopyLink = Static<
  typeof LinksGetChannelCatalogExclusionFiltersCopyLinkSchema
>

export const LinksGetChannelCatalogProductValueOverrideCopyLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/products/578419df-1bbf-41a6-96fa-862e42182b67/overrides/copy',
          method: 'GET',
        },
      ],
    }),
  ],
  { ref: 'links.GetChannelCatalogProductValueOverrideCopyLink' },
)

export type LinksGetChannelCatalogProductValueOverrideCopyLink = Static<
  typeof LinksGetChannelCatalogProductValueOverrideCopyLinkSchema
>

export const LinksGetChannelsIndexLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({ examples: [{ href: '/v2/public/channels', method: 'GET' }] }),
  ],
  { ref: 'links.GetChannelsIndexLink' },
)

export type LinksGetChannelsIndexLink = Static<typeof LinksGetChannelsIndexLinkSchema>

export const LinksGetChannelsLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({ examples: [{ href: '/v2/public/channels/FRA', method: 'GET' }] }),
  ],
  { ref: 'links.GetChannelsLink' },
)

export type LinksGetChannelsLink = Static<typeof LinksGetChannelsLinkSchema>

export const LinksGetMarketplaceAccountsSynchronizationLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({ examples: [{ href: '/v2/user/marketplaces/orders/status', method: 'GET' }] }),
  ],
  { ref: 'links.GetMarketplaceAccountsSynchronizationLink' },
)

export type LinksGetMarketplaceAccountsSynchronizationLink = Static<
  typeof LinksGetMarketplaceAccountsSynchronizationLinkSchema
>

export const LinksGetMarketplaceAccountsSynchronizationV3LinkSchema = Type.Intersect(
  [Link3Schema, Type.Any({ examples: [{ href: '/orders/v3/status', method: 'GET' }] })],
  { ref: 'links.GetMarketplaceAccountsSynchronizationV3Link' },
)

export type LinksGetMarketplaceAccountsSynchronizationV3Link = Static<
  typeof LinksGetMarketplaceAccountsSynchronizationV3LinkSchema
>

export const LinksGetMarketplaceChannelCatalogsLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({ examples: [{ href: '/v2/user/marketplaces/channelcatalogs' }] }),
  ],
  { ref: 'links.GetMarketplaceChannelCatalogsLink' },
)

export type LinksGetMarketplaceChannelCatalogsLink = Static<
  typeof LinksGetMarketplaceChannelCatalogsLinkSchema
>

export const LinksGetOrderExportationsLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({ examples: [{ href: '/v2/user/marketplaces/orders/exportations', method: 'GET' }] }),
  ],
  { ref: 'links.GetOrderExportationsLink' },
)

export type LinksGetOrderExportationsLink = Static<typeof LinksGetOrderExportationsLinkSchema>

export const LinksGetOrderHistoryLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/marketplaces/orders/Amazon/1001/00000000000000000000000000000000000000000000000/history',
          method: 'GET',
        },
      ],
    }),
  ],
  { ref: 'links.GetOrderHistoryLink' },
)

export type LinksGetOrderHistoryLink = Static<typeof LinksGetOrderHistoryLinkSchema>

export const LinksGetOrderHistoryV3LinkSchema = Type.Intersect(
  [
    Link3Schema,
    Type.Any({
      examples: [
        {
          href: '/orders/v3/Amazon/1001/00000000000000000000000000000000000000000000000/history',
          method: 'GET',
        },
      ],
    }),
  ],
  { ref: 'links.GetOrderHistoryV3Link' },
)

export type LinksGetOrderHistoryV3Link = Static<typeof LinksGetOrderHistoryV3LinkSchema>

export const LinksGetOrderIndexLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({ examples: [{ href: '/v2/user/marketplaces/orders', method: 'GET' }] }),
  ],
  { ref: 'links.GetOrderIndexLink' },
)

export type LinksGetOrderIndexLink = Static<typeof LinksGetOrderIndexLinkSchema>

export const LinksGetOrderLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/marketplaces/orders/Amazon/1001/00000000000000000000000000000000000000000000000',
          method: 'GET',
        },
      ],
    }),
  ],
  { ref: 'links.GetOrderLink' },
)

export type LinksGetOrderLink = Static<typeof LinksGetOrderLinkSchema>

export const LinksGetOrderListFullLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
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
  ],
  { ref: 'links.GetOrderListFullLink' },
)

export type LinksGetOrderListFullLink = Static<typeof LinksGetOrderListFullLinkSchema>

export const LinksGetOrderListFullV3LinkSchema = Type.Intersect(
  [
    Link3Schema,
    Type.Any({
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
  ],
  { ref: 'links.GetOrderListFullV3Link' },
)

export type LinksGetOrderListFullV3Link = Static<typeof LinksGetOrderListFullV3LinkSchema>

export const LinksGetOrderListLightLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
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
  ],
  { ref: 'links.GetOrderListLightLink' },
)

export type LinksGetOrderListLightLink = Static<typeof LinksGetOrderListLightLinkSchema>

export const LinksGetOrderListLightV3LinkSchema = Type.Intersect(
  [
    Link3Schema,
    Type.Any({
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
  ],
  { ref: 'links.GetOrderListLightV3Link' },
)

export type LinksGetOrderListLightV3Link = Static<typeof LinksGetOrderListLightV3LinkSchema>

export const LinksGetOrderV3LinkSchema = Type.Intersect(
  [
    Link3Schema,
    Type.Any({
      examples: [
        {
          href: '/orders/v3/Amazon/1001/00000000000000000000000000000000000000000000000',
          method: 'GET',
        },
      ],
    }),
  ],
  { ref: 'links.GetOrderV3Link' },
)

export type LinksGetOrderV3Link = Static<typeof LinksGetOrderV3LinkSchema>

export const LinksGetPublicListOfValuesLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({ examples: [{ href: '/v2/public/lov/ChannelType', method: 'GET' }] }),
  ],
  { ref: 'links.GetPublicListOfValuesLink' },
)

export type LinksGetPublicListOfValuesLink = Static<typeof LinksGetPublicListOfValuesLinkSchema>

export const LinksGetPublicLovIndexLinkSchema = Type.Intersect(
  [BeezUPCommonLink3Schema, Type.Any({ examples: [{ href: '/v2/public/lov', method: 'GET' }] })],
  { ref: 'links.GetPublicLovIndexLink' },
)

export type LinksGetPublicLovIndexLink = Static<typeof LinksGetPublicLovIndexLinkSchema>

export const LinksGetReportFilterLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/analytics/10af9486-e28e-47ab-b045-e13e4acd55c3/reports/filters/fb19c53c-2f63-4262-9d94-2d7faa500acd',
          method: 'GET',
        },
      ],
    }),
  ],
  { ref: 'links.GetReportFilterLink' },
)

export type LinksGetReportFilterLink = Static<typeof LinksGetReportFilterLinkSchema>

export const LinksGetRuleLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/analytics/10af9486-e28e-47ab-b045-e13e4acd55c3/rules/c38006b4-29d0-4b8a-978b-701a0b12d5a8',
          method: 'GET',
        },
      ],
    }),
  ],
  { ref: 'links.GetRuleLink' },
)

export type LinksGetRuleLink = Static<typeof LinksGetRuleLinkSchema>

export const LinksGetRulesExecutionsLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/analytics/10af9486-e28e-47ab-b045-e13e4acd55c3/rules/executions',
          method: 'GET',
        },
      ],
    }),
  ],
  { ref: 'links.GetRulesExecutionsLink' },
)

export type LinksGetRulesExecutionsLink = Static<typeof LinksGetRulesExecutionsLinkSchema>

export const LinksGetUserListOfValuesLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({ examples: [{ href: '/v2/user/lov/Go2CultureName', method: 'GET' }] }),
  ],
  { ref: 'links.GetUserListOfValuesLink' },
)

export type LinksGetUserListOfValuesLink = Static<typeof LinksGetUserListOfValuesLinkSchema>

export const LinksGetUserLovIndexLinkSchema = Type.Intersect(
  [BeezUPCommonLink3Schema, Type.Any({ examples: [{ href: '/v2/user/lov', method: 'GET' }] })],
  { ref: 'links.GetUserLovIndexLink' },
)

export type LinksGetUserLovIndexLink = Static<typeof LinksGetUserLovIndexLinkSchema>

export const LinksHarvestAllLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({ examples: [{ href: '/v2/user/marketplaces/orders/harvest', method: 'POST' }] }),
  ],
  { ref: 'links.HarvestAllLink' },
)

export type LinksHarvestAllLink = Static<typeof LinksHarvestAllLinkSchema>

export const LinksHarvestAllV3LinkSchema = Type.Intersect(
  [Link3Schema, Type.Any({ examples: [{ href: '/orders/v3/harvest', method: 'POST' }] })],
  { ref: 'links.HarvestAllV3Link' },
)

export type LinksHarvestAllV3Link = Static<typeof LinksHarvestAllV3LinkSchema>

export const LinksHarvestOrderLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/marketplaces/orders/Amazon/1001/00000000000000000000000000000000000000000000000/harvest',
          method: 'POST',
        },
      ],
    }),
  ],
  { ref: 'links.HarvestOrderLink' },
)

export type LinksHarvestOrderLink = Static<typeof LinksHarvestOrderLinkSchema>

export const LinksHarvestOrderV3LinkSchema = Type.Intersect(
  [
    Link3Schema,
    Type.Any({
      examples: [
        {
          href: '/orders/v3/Amazon/1001#/00000000000000000000000000000000000000000000000/harvest',
          method: 'POST',
        },
      ],
    }),
  ],
  { ref: 'links.HarvestOrderV3Link' },
)

export type LinksHarvestOrderV3Link = Static<typeof LinksHarvestOrderV3LinkSchema>

export const LinksImportationDeleteCustomColumnLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/customColumns/5b56bb78-bc0b-485e-abd8-8db7eed995cb',
          method: 'DELETE',
        },
      ],
    }),
  ],
  { ref: 'links.Importation_DeleteCustomColumnLink' },
)

export type LinksImportationDeleteCustomColumnLink = Static<
  typeof LinksImportationDeleteCustomColumnLinkSchema
>

export const LinksImportationGetCustomColumnExpressionLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/customColumns/5b56bb78-bc0b-485e-abd8-8db7eed995cb/expression',
          method: 'GET',
        },
      ],
    }),
  ],
  { ref: 'links.Importation_GetCustomColumnExpressionLink' },
)

export type LinksImportationGetCustomColumnExpressionLink = Static<
  typeof LinksImportationGetCustomColumnExpressionLinkSchema
>

export const LinksMoveDownRuleLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/analytics/10af9486-e28e-47ab-b045-e13e4acd55c3/rules/c38006b4-29d0-4b8a-978b-701a0b12d5a8/movedown',
          method: 'POST',
        },
      ],
    }),
  ],
  { ref: 'links.MoveDownRuleLink' },
)

export type LinksMoveDownRuleLink = Static<typeof LinksMoveDownRuleLinkSchema>

export const LinksMoveUpRuleLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/analytics/10af9486-e28e-47ab-b045-e13e4acd55c3/rules/c38006b4-29d0-4b8a-978b-701a0b12d5a8/moveup',
          method: 'POST',
        },
      ],
    }),
  ],
  { ref: 'links.MoveUpRuleLink' },
)

export type LinksMoveUpRuleLink = Static<typeof LinksMoveUpRuleLinkSchema>

export const LinksPublishCatalogToMarketplaceLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        { href: '/v2/user/marketplaces/channelcatalogs/publications/Cdiscount/123/publish' },
      ],
    }),
  ],
  { ref: 'links.PublishCatalogToMarketplaceLink' },
)

export type LinksPublishCatalogToMarketplaceLink = Static<
  typeof LinksPublishCatalogToMarketplaceLinkSchema
>

export const LinksRunRuleLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/analytics/10af9486-e28e-47ab-b045-e13e4acd55c3/rules/c38006b4-29d0-4b8a-978b-701a0b12d5a8/run',
          method: 'POST',
        },
      ],
    }),
  ],
  { ref: 'links.RunRuleLink' },
)

export type LinksRunRuleLink = Static<typeof LinksRunRuleLinkSchema>

export const LinksRunRulesLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/analytics/10af9486-e28e-47ab-b045-e13e4acd55c3/rules/run',
          method: 'POST',
        },
      ],
    }),
  ],
  { ref: 'links.RunRulesLink' },
)

export type LinksRunRulesLink = Static<typeof LinksRunRulesLinkSchema>

export const LinksSaveReportFilterLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/analytics/8f95eb1a-3691-4750-950d-a13c4a8a9bcc/reports/filters/{reportFilterId}',
          method: 'PUT',
          parameters: [{ in: 'path', name: 'reportFilterId', type: 'string' }],
          templated: 'true',
        },
      ],
    }),
  ],
  { ref: 'links.SaveReportFilterLink' },
)

export type LinksSaveReportFilterLink = Static<typeof LinksSaveReportFilterLinkSchema>

export const LinksSetMerchantOrderInfoLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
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
  ],
  { ref: 'links.SetMerchantOrderInfoLink' },
)

export type LinksSetMerchantOrderInfoLink = Static<typeof LinksSetMerchantOrderInfoLinkSchema>

export const LinksSetMerchantOrderInfoListLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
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
  ],
  { ref: 'links.SetMerchantOrderInfoListLink' },
)

export type LinksSetMerchantOrderInfoListLink = Static<
  typeof LinksSetMerchantOrderInfoListLinkSchema
>

export const LinksSetMerchantOrderInfoListV3LinkSchema = Type.Intersect(
  [
    Link3Schema,
    Type.Any({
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
  ],
  { ref: 'links.SetMerchantOrderInfoListV3Link' },
)

export type LinksSetMerchantOrderInfoListV3Link = Static<
  typeof LinksSetMerchantOrderInfoListV3LinkSchema
>

export const LinksSetMerchantOrderInfoV3LinkSchema = Type.Intersect(
  [
    Link3Schema,
    Type.Any({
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
  ],
  { ref: 'links.SetMerchantOrderInfoV3Link' },
)

export type LinksSetMerchantOrderInfoV3Link = Static<typeof LinksSetMerchantOrderInfoV3LinkSchema>

export const LinksUpdateRuleLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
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
  ],
  { ref: 'links.UpdateRuleLink' },
)

export type LinksUpdateRuleLink = Static<typeof LinksUpdateRuleLinkSchema>

export const LinksCreateStoreLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({ examples: [{ href: '/v2/user/customer/stores', method: 'POST' }] }),
  ],
  { ref: 'links.createStoreLink' },
)

export type LinksCreateStoreLink = Static<typeof LinksCreateStoreLinkSchema>

export const LinksDeleteStoreLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        { href: '/v2/user/customer/stores/51afae05-277e-4902-8b17-5a811a23a2c6', method: 'DELETE' },
      ],
    }),
  ],
  { ref: 'links.deleteStoreLink' },
)

export type LinksDeleteStoreLink = Static<typeof LinksDeleteStoreLinkSchema>

export const LinksDeleteStoreShareLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/stores/51afae05-277e-4902-8b17-5a811a23a2c6/shares/277596c1-a5a9-4cce-9f34-b5906451a98f',
          method: 'DELETE',
        },
      ],
    }),
  ],
  { ref: 'links.deleteStoreShareLink' },
)

export type LinksDeleteStoreShareLink = Static<typeof LinksDeleteStoreShareLinkSchema>

export const LinksGetStoreLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        { href: '/v2/user/customer/stores/51afae05-277e-4902-8b17-5a811a23a2c6', method: 'GET' },
      ],
    }),
  ],
  { ref: 'links.getStoreLink' },
)

export type LinksGetStoreLink = Static<typeof LinksGetStoreLinkSchema>

export const LinksGetStoreSharesLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/customer/stores/51afae05-277e-4902-8b17-5a811a23a2c6/shares',
          method: 'GET',
        },
      ],
    }),
  ],
  { ref: 'links.getStoreSharesLink' },
)

export type LinksGetStoreSharesLink = Static<typeof LinksGetStoreSharesLinkSchema>

export const LinksSaveStoreAlertsLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/customer/stores/51afae05-277e-4902-8b17-5a811a23a2c6/alerts',
          method: 'POST',
        },
      ],
    }),
  ],
  { ref: 'links.saveStoreAlertsLink' },
)

export type LinksSaveStoreAlertsLink = Static<typeof LinksSaveStoreAlertsLinkSchema>

export const LinksShareStoreLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        {
          href: '/v2/user/customer/stores/51afae05-277e-4902-8b17-5a811a23a2c6/shares',
          method: 'POST',
          parameters: { email: { in: 'body', required: true, type: 'string' } },
        },
      ],
    }),
  ],
  { ref: 'links.shareStoreLink' },
)

export type LinksShareStoreLink = Static<typeof LinksShareStoreLinkSchema>

export const LinksUpdateStoreLinkSchema = Type.Intersect(
  [
    BeezUPCommonLink3Schema,
    Type.Any({
      examples: [
        { href: '/v2/user/customer/stores/51afae05-277e-4902-8b17-5a811a23a2c6', method: 'PATCH' },
      ],
    }),
  ],
  { ref: 'links.updateStoreLink' },
)

export type LinksUpdateStoreLink = Static<typeof LinksUpdateStoreLinkSchema>

export const ListOfValueItemSchema = Type.Object(
  {
    codeIdentifier: Type.String({ examples: ['FRA'] }),
    intIdentifier: Type.Integer({ examples: ['1'] }),
    position: Type.Optional(Type.Integer({ examples: ['1'] })),
    translationText: Type.Optional(Type.String({ examples: ['France'] })),
  },
  { ref: 'listOfValueItem', description: 'This object is used by LOV apis' },
)

export type ListOfValueItem = Static<typeof ListOfValueItemSchema>

export const LoginRequestSchema = Type.Object(
  {
    login: BeezUPCommonEmailSchema,
    password: Type.String({ description: 'Your password', examples: ['I@mW0nder$Full'] }),
  },
  { ref: 'loginRequest' },
)

export type LoginRequest = Static<typeof LoginRequestSchema>

export const MapBeezUPColumnRequestSchema = Type.Object(
  { beezUPColumnName: BeezUPCommonBeezUPColumnNameSchema },
  { ref: 'mapBeezUPColumnRequest' },
)

export type MapBeezUPColumnRequest = Static<typeof MapBeezUPColumnRequestSchema>

export const MarginTypeSchema = Type.Optional(
  Type.Union([Type.Literal('Tracker'), Type.Literal('Global')], {
    ref: 'marginType',
    examples: ['Global'],
    default: 'Tracker',
  }),
)

export type MarginType = Static<typeof MarginTypeSchema>

export const PublicationStrategyKindSchema = Type.Optional(
  Type.Union([Type.Literal('Delta'), Type.Literal('Full')], {
    ref: 'publicationStrategyKind',
    description:
      'Define the publication strategy kind, for that you have 2 choices \n* Delta - This is the recommanded publication strategy kind, this strategy will push to the marketplace only the difference between your catalog and the previous published feeds done by BeezUP. \n* Full - If you want to force the publication of all your catalog feeds to the marketplace. \n      !WARNING! Depending to the marketplace this operation will purge the existing offers on the marketplace that are not in the catalog or unknown from the publication feed referential.\n',
    default: 'Delta',
  }),
)

export type PublicationStrategyKind = Static<typeof PublicationStrategyKindSchema>

export const PublicationStrategySchema = Type.String({
  ref: 'publicationStrategy',
  description: 'The Publication Type',
})

export type PublicationStrategy = Static<typeof PublicationStrategySchema>

export const MarketplaceChannelCatalogPublicationOptionSchema = Type.Object(
  {
    feedType: FeedTypeSchema,
    kind: PublicationStrategyKindSchema,
    link: LinksPublishCatalogToMarketplaceLinkSchema,
    strategy: PublicationStrategySchema,
    withUnpublish: Type.Boolean(),
  },
  { ref: 'marketplaceChannelCatalogPublicationOption' },
)

export type MarketplaceChannelCatalogPublicationOption = Static<
  typeof MarketplaceChannelCatalogPublicationOptionSchema
>

export const MarketplaceChannelCatalogLinksSchema = Type.Object(
  {
    properties: LinksGetChannelCatalogMarketplacePropertiesLinkSchema,
    publications: Type.Optional(LinksGetPublicationsLinkSchema),
    publishOptions: Type.Optional(Type.Array(MarketplaceChannelCatalogPublicationOptionSchema)),
    settings: LinksGetChannelCatalogMarketplaceSettingsLinkSchema,
  },
  {
    ref: 'marketplaceChannelCatalogLinks',
    description:
      'Indicate the actions you can do on a channel catalog. If the settings are valid, you will be able to access to the publication history.',
  },
)

export type MarketplaceChannelCatalogLinks = Static<typeof MarketplaceChannelCatalogLinksSchema>

export const MarketplaceChannelCatalogLovLinksSchema = Type.Object(
  {
    cancelationReasonCodeLOV: Type.Optional(BeezUPCommonLOVLink3Schema),
    carrierCodeLOV: Type.Optional(BeezUPCommonLOVLink3Schema),
    marketplaceStorePropertyGroupLOV: Type.Optional(BeezUPCommonLOVLink3Schema),
    marketplaceStorePropertyLOV: Type.Optional(BeezUPCommonLOVLink3Schema),
    refundReasonCodeLOV: Type.Optional(BeezUPCommonLOVLink3Schema),
    shippingMethodLOV: Type.Optional(BeezUPCommonLOVLink3Schema),
  },
  {
    ref: 'marketplaceChannelCatalogLovLinks',
    description: 'Indicates the List Of Values related to the marketplace',
  },
)

export type MarketplaceChannelCatalogLovLinks = Static<
  typeof MarketplaceChannelCatalogLovLinksSchema
>

export const MarketplaceChannelCatalogSchema = Type.Object(
  {
    apiSettingsStatus: BeezUPCommonApiSettingsStatusSchema,
    beezUPChannelCatalogId: BeezUPCommonChannelCatalogIdSchema,
    beezUPChannelId: BeezUPCommonChannelIdSchema,
    beezUPMarketplaceName: Type.Any({
      description: 'The marketplace name',
      examples: ['ebay FRA'],
    }),
    beezUPStoreId: BeezUPCommonStoreIdSchema,
    beezUPStoreName: Type.String({ description: 'The store name', examples: ['My Store 1'] }),
    enabled: Type.Boolean({
      description: 'The enabled status of the Channel Catalog',
      examples: ['true'],
    }),
    links: MarketplaceChannelCatalogLinksSchema,
    lovLinks: MarketplaceChannelCatalogLovLinksSchema,
    marketplaceAccountId: Type.Optional(BeezUPCommonMarketplaceAccountIdSchema),
    marketplaceBusinessCode: BeezUPCommonMarketplaceBusinessCodeSchema,
    marketplaceIsoCountryCodeAlpha2: Type.String({
      description:
        'The marketplace country iso code alpha 2 (see http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2#Decoding_table for more details)',
      examples: ['FR'],
    }),
    marketplaceMarketPlaceId: Type.String({
      description: 'The marketplace identifier in the marketplace',
      examples: ['71'],
    }),
    marketplaceMerchantIdentifiers: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'The marketplace merchant identifier list',
        examples: [{ Ebay_PayPalEmailAddress: 'yourEbayId@paypal.com' }],
      }),
    ),
    marketplaceTechnicalCode: BeezUPCommonMarketplaceTechnicalCodeSchema,
  },
  {
    ref: 'marketplaceChannelCatalog',
    description:
      'This object indicates you the association between a channel catalog and a marketplace. The account identifier will be automatically defined based on your marketplace merchant identfier.',
  },
)

export type MarketplaceChannelCatalog = Static<typeof MarketplaceChannelCatalogSchema>

export const MarketplaceChannelCatalogListLinksSchema = Type.Object(
  { self: LinksGetMarketplaceChannelCatalogsLinkSchema },
  { ref: 'marketplaceChannelCatalogListLinks' },
)

export type MarketplaceChannelCatalogListLinks = Static<
  typeof MarketplaceChannelCatalogListLinksSchema
>

export const MarketplaceChannelCatalogListSchema = Type.Object(
  {
    links: MarketplaceChannelCatalogListLinksSchema,
    marketplaceChannelCatalogs: Type.Array(MarketplaceChannelCatalogSchema, {
      description: 'The list of marketplace channel catalog',
    }),
  },
  { ref: 'marketplaceChannelCatalogList', description: 'The marketplace channel catalog list' },
)

export type MarketplaceChannelCatalogList = Static<typeof MarketplaceChannelCatalogListSchema>

export const MarketplaceOrderStatusSchema = Type.String({
  ref: 'marketplaceOrderStatus',
  description: 'The marketplace order state',
  examples: ['In_progress_3'],
})

export type MarketplaceOrderStatus = Static<typeof MarketplaceOrderStatusSchema>

export const MessageIdSchema = Type.String({
  ref: 'messageId',
  description: "The message identifier. It's a guid.",
  examples: ['b0d3faea-f881-439f-ba92-02b1168511ea'],
})

export type MessageId = Static<typeof MessageIdSchema>

export const OMReadyMarketplaceBusinessCodeResponseSchema = Type.Array(ListOfValueItemSchema, {
  ref: 'oMReadyMarketplaceBusinessCodeResponse',
})

export type OMReadyMarketplaceBusinessCodeResponse = Static<
  typeof OMReadyMarketplaceBusinessCodeResponseSchema
>

export const PreviousFixPeriodInvoiceProrataInfoSchema = Type.Object(
  {
    amountAfterTax: Type.Optional(
      Type.Number({
        description: 'The amout after tax of the previous invoice',
        examples: ['101.42'],
      }),
    ),
    amountToBePaid: Type.Optional(
      Type.Number({
        description: 'The amount to be payed of the previous invoice',
        examples: ['0.0'],
      }),
    ),
    computedProrataToBeDeducted: Type.Optional(
      Type.Number({ description: 'The prorata amount', examples: ['194.66'] }),
    ),
    contractId: Type.Optional(
      Type.String({
        description: 'The contract id related to the previous invoice',
        examples: ['8a7fbdec-9e71-472e-9974-27d5c1d57cf8'],
      }),
    ),
    fixedPeriodEndDate: Type.Optional(
      Type.String({
        format: 'date',
        description: 'The fixed end period of the previous invoice',
        examples: ['2017-05-01'],
      }),
    ),
    fixedPeriodStartDate: Type.Optional(
      Type.String({
        format: 'date',
        description: 'The fixed start period of the previous invoice',
        examples: ['2017-04-01'],
      }),
    ),
    invoiceNumber: Type.Optional(
      Type.String({ description: 'The previous invoice number', examples: ['B1234'] }),
    ),
  },
  {
    ref: 'previousFixPeriodInvoiceProrataInfo',
    description: 'Describe the prorata info based on your previous invoice',
  },
)

export type PreviousFixPeriodInvoiceProrataInfo = Static<
  typeof PreviousFixPeriodInvoiceProrataInfoSchema
>

export const OfferContentSchema = Type.Object(
  {
    contractBillingPeriodInfo: ContractBillingPeriodInfoSchema,
    contractBonusInfo: ContractBonusInfoSchema,
    contractClickInfo: ContractClickInfoSchema,
    contractCommitmentInfo: ContractCommitmentInfoSchema,
    contractDiscountInfo: ContractDiscountInfoSchema,
    contractMoneyInfo: ContractMoneyInfoSchema,
    contractStoreInfo: ContractStoreInfoSchema,
    contractTerminationReason: Type.Optional(ContractTerminationReasonSchema),
    contractTerminationReasonType: Type.Optional(ContractTerminationReasonTypeSchema),
    notifyVatExemption: Type.Boolean({
      description: 'Internal usage: Indicates if we have to notify you about VAT exemption.',
      examples: ['true'],
    }),
    previousFixPeriodInvoiceProrataInfo: PreviousFixPeriodInvoiceProrataInfoSchema,
  },
  { ref: 'offerContent' },
)

export type OfferContent = Static<typeof OfferContentSchema>

export const OfferLinksSchema = Type.Object(
  { createContract: Type.Optional(LinksCreateContractLinkSchema) },
  { ref: 'offerLinks', description: 'The different actions you can make on this offer' },
)

export type OfferLinks = Static<typeof OfferLinksSchema>

export const OfferSchema = Type.Object(
  {
    content: Type.Optional(OfferContentSchema),
    info: Type.Optional(BeezUPCommonInfoSummariesSchema),
    links: Type.Optional(OfferLinksSchema),
  },
  { ref: 'offer' },
)

export type Offer = Static<typeof OfferSchema>

export const OfferFunctionalitySchema = Type.Object(
  {
    functionalityCode: Type.String({
      description: 'The functionality code',
      examples: ['MARKETMANA'],
    }),
    maxValueInteger: Type.Optional(
      Type.Integer({
        description: 'The max value in integer for this feature in this offer',
        examples: ['4'],
      }),
    ),
    text: Type.Optional(
      Type.String({
        description: 'A description text of this feature',
        examples: ['Marketplace management'],
      }),
    ),
    unlimited: Type.Boolean({
      description: 'Is this feature is unlimited for this offer?',
      examples: ['false'],
    }),
  },
  { ref: 'offerFunctionality' },
)

export type OfferFunctionality = Static<typeof OfferFunctionalitySchema>

export const PerformanceIndicatorFormulaParameterTypeSchema = Type.Union(
  [
    Type.Literal('Cost'),
    Type.Literal('TotalSales'),
    Type.Literal('Margin'),
    Type.Literal('TotalSalesMinusCost'),
    Type.Literal('MarginMinusCost'),
    Type.Literal('OrderCount'),
    Type.Literal('ClickCount'),
    Type.Literal('SoldProductCount'),
    Type.Literal('One'),
  ],
  {
    ref: 'performanceIndicatorFormulaParameterType',
    description: 'Indicate on which indicator or value you want to make your formula',
    examples: ['Cost'],
  },
)

export type PerformanceIndicatorFormulaParameterType = Static<
  typeof PerformanceIndicatorFormulaParameterTypeSchema
>

export const PerformanceIndicatorFormulaOperatorNameSchema = Type.Union(
  [Type.Literal('Multiply'), Type.Literal('Divide')],
  { ref: 'performanceIndicatorFormulaOperatorName', examples: ['Multiply'] },
)

export type PerformanceIndicatorFormulaOperatorName = Static<
  typeof PerformanceIndicatorFormulaOperatorNameSchema
>

export const PerformanceIndicatorFormulaSchema = Type.Object(
  {
    firstParameter: Type.Optional(PerformanceIndicatorFormulaParameterTypeSchema),
    operatorName: Type.Optional(PerformanceIndicatorFormulaOperatorNameSchema),
    secondParameter: Type.Optional(PerformanceIndicatorFormulaParameterTypeSchema),
    thirdParameter: Type.Optional(
      Type.Integer({
        description: 'Indicate the value of the third parameter of your formula',
        examples: ['100'],
        default: 100,
      }),
    ),
  },
  {
    ref: 'performanceIndicatorFormula',
    description: 'The KPI formula',
    examples: [
      {
        firstParameter: 'Cost',
        operatorName: 'Multiply',
        secondParamter: 'ROI',
        thirdParameter: '100',
      },
    ],
  },
)

export type PerformanceIndicatorFormula = Static<typeof PerformanceIndicatorFormulaSchema>

export const ReportAdvancedFiltersSchema = Type.Object(
  {
    globalMarginPercent: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 100,
        description: "If the margin type is 'Global', indicate the percentage of sale price.",
        examples: ['10'],
      }),
    ),
    linkClickToOrderMaxDay: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 180,
        description:
          'If the linkOrderType is OnClickDate, indicate the max day to search the click from the order',
        examples: ['5'],
        default: 30,
      }),
    ),
    linkClickToOrderType: LinkClickToOrderTypeSchema,
    marginType: MarginTypeSchema,
    onlyDirectSales: Type.Optional(
      Type.Boolean({
        description:
          'If true, you will get only direct sales. Otherwise the indirect sales will be included.',
        examples: ['true'],
        default: false,
      }),
    ),
    onlyPaymentValidatedOrders: Type.Optional(
      Type.Boolean({
        description:
          'If true, you will get the only the orders with payment validated. Otherwise, you will get all orders validated or not.',
        examples: ['true'],
        default: false,
      }),
    ),
    performanceIndicatorFormula: PerformanceIndicatorFormulaSchema,
  },
  { ref: 'reportAdvancedFilters' },
)

export type ReportAdvancedFilters = Static<typeof ReportAdvancedFiltersSchema>

export const PerformanceIndicatorFilterOperatorNameSchema = Type.String({
  ref: 'performanceIndicatorFilterOperatorName',
  description: 'Indicates the operator you want to apply on this indicator',
  examples: ['Equals'],
})

export type PerformanceIndicatorFilterOperatorName = Static<
  typeof PerformanceIndicatorFilterOperatorNameSchema
>

export const PerformanceIndicatorTypeSchema = Type.Union(
  [
    Type.Literal('ClickCount'),
    Type.Literal('Cost'),
    Type.Literal('OrderCount'),
    Type.Literal('ProductCount'),
    Type.Literal('SoldProductCount'),
    Type.Literal('DisabledProductCount'),
    Type.Literal('EnabledProductCount'),
    Type.Literal('TotalSales'),
    Type.Literal('Margin'),
    Type.Literal('ROI'),
    Type.Literal('PerformanceIndicator'),
  ],
  {
    ref: 'performanceIndicatorType',
    description: 'Indicate on which indicator or value you want to make your formula',
    examples: ['Cost'],
  },
)

export type PerformanceIndicatorType = Static<typeof PerformanceIndicatorTypeSchema>

export const PerformanceIndicatorFilterSchema = Type.Object(
  {
    operatorName: PerformanceIndicatorFilterOperatorNameSchema,
    performanceIndicator: PerformanceIndicatorTypeSchema,
    value: Type.Number({
      description: 'Indicates the filter value to apply on this indicator',
      examples: ['10.42'],
    }),
  },
  { ref: 'performanceIndicatorFilter' },
)

export type PerformanceIndicatorFilter = Static<typeof PerformanceIndicatorFilterSchema>

export const ReportFilterPeriodTypeSchema = Type.Union(
  [
    Type.Literal('Custom'),
    Type.Literal('Yesterday'),
    Type.Literal('Last7Days'),
    Type.Literal('LastWeek'),
    Type.Literal('ThisMonth'),
    Type.Literal('Last30Days'),
    Type.Literal('LastMonth'),
    Type.Literal('Last60Days'),
    Type.Literal('Last90Days'),
    Type.Literal('Last3Months'),
  ],
  {
    ref: 'reportFilterPeriodType',
    description: 'Indicates the period type we want use for the report filter',
  },
)

export type ReportFilterPeriodType = Static<typeof ReportFilterPeriodTypeSchema>

export const ReportFilterCommonParametersSchema = Type.Object(
  {
    advancedFilters: ReportAdvancedFiltersSchema,
    beginPeriodUtcDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "The begin date period you want to get the report. It's required only in case of custom period type !",
        examples: ['2006-11-20T00:00:00Z'],
      }),
    ),
    categoryFilter: Type.Optional(BeezUPCommonCatalogCategoryFilterSchema),
    channelId: Type.Optional(BeezUPCommonChannelIdSchema),
    endPeriodUtcDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "The end date period you want to get the report. It's required only in case of custom period type !",
        examples: ['2006-12-20T00:00:00Z'],
      }),
    ),
    performanceIndicatorFilters: Type.Optional(
      Type.Array(PerformanceIndicatorFilterSchema, {
        examples: [[{ indicator: 'Cost', operatorName: 'Equals', value: '10' }]],
      }),
    ),
    periodType: ReportFilterPeriodTypeSchema,
  },
  { ref: 'reportFilterCommonParameters', description: 'Contains common filter parameters' },
)

export type ReportFilterCommonParameters = Static<typeof ReportFilterCommonParametersSchema>

export const OrderByDirectionSchema = Type.Union(
  [Type.Literal('Ascending'), Type.Literal('Descending')],
  {
    ref: 'orderByDirection',
    description: 'Indicate which direction to order results by',
    examples: ['Ascending'],
  },
)

export type OrderByDirection = Static<typeof OrderByDirectionSchema>

export const OrderedReportFilterCommonParametersSchema = Type.Intersect(
  [
    ReportFilterCommonParametersSchema,
    Type.Object({
      orderBy: Type.Optional(PerformanceIndicatorTypeSchema),
      orderByDirection: Type.Optional(OrderByDirectionSchema),
    }),
  ],
  {
    ref: 'orderedReportFilterCommonParameters',
    description: 'Contains common filter parameters with Order By functionnality',
  },
)

export type OrderedReportFilterCommonParameters = Static<
  typeof OrderedReportFilterCommonParametersSchema
>

export const ProductColumnsToDisplaySchema = Type.Array(BeezUPCommonCatalogColumnIdSchema, {
  ref: 'productColumnsToDisplay',
  minItems: 0,
  maxItems: 1,
  examples: [['4b460e31-3d1f-4117-922d-b159a64ec1d2']],
})

export type ProductColumnsToDisplay = Static<typeof ProductColumnsToDisplaySchema>

export const ProductStateFilterSchema = Type.Optional(
  Type.Union([Type.Literal('All'), Type.Literal('Enabled'), Type.Literal('Disabled')], {
    ref: 'productStateFilter',
    description: 'You can filter on the product state.',
    examples: ['All'],
    default: 'All',
  }),
)

export type ProductStateFilter = Static<typeof ProductStateFilterSchema>

export const ReportTypeSchema = Type.Union(
  [
    Type.Literal('ByChannel'),
    Type.Literal('ByCategory'),
    Type.Literal('ByProduct'),
    Type.Literal('ByDay'),
  ],
  { ref: 'reportType', description: 'The report type', examples: ['ByProduct'] },
)

export type ReportType = Static<typeof ReportTypeSchema>

export const OptimiseAllRequestSchema = Type.Intersect(
  [
    OrderedReportFilterCommonParametersSchema,
    Type.Object({
      analyticsProductColumnFilters: Type.Optional(AnalyticsProductColumnFiltersSchema),
      productColumnsToDisplay: Type.Optional(ProductColumnsToDisplaySchema),
      productState: Type.Optional(ProductStateFilterSchema),
      reportType: ReportTypeSchema,
      beginPeriodUtcDate: Type.Unknown(),
      endPeriodUtcDate: Type.Unknown(),
      advancedFilters: Type.Unknown(),
    }),
  ],
  { ref: 'optimiseAllRequest' },
)

export type OptimiseAllRequest = Static<typeof OptimiseAllRequestSchema>

export const PaginationRequestParametersSchema = Type.Object(
  {
    pageNumber: Type.Optional(BeezUPCommonPageNumberSchema),
    pageSize: Type.Optional(BeezUPCommonPageSizeSchema),
  },
  { ref: 'paginationRequestParameters' },
)

export type PaginationRequestParameters = Static<typeof PaginationRequestParametersSchema>

export const OptimiseRequestSchema = Type.Intersect(
  [OptimiseAllRequestSchema, PaginationRequestParametersSchema],
  { ref: 'optimiseRequest' },
)

export type OptimiseRequest = Static<typeof OptimiseRequestSchema>

export const OrderHeaderLinksSchema = Type.Object(
  { self: LinksGetOrderLinkSchema },
  { ref: 'orderHeaderLinks' },
)

export type OrderHeaderLinks = Static<typeof OrderHeaderLinksSchema>

export const OrderMerchantECommerceSoftwareNameSchema = Type.String({
  ref: 'order_MerchantECommerceSoftwareName',
  description: 'The e-commerce software name of the merchant',
  examples: ['Prestashop'],
})

export type OrderMerchantECommerceSoftwareName = Static<
  typeof OrderMerchantECommerceSoftwareNameSchema
>

export const OrderMerchantECommerceSoftwareVersionSchema = Type.String({
  ref: 'order_MerchantECommerceSoftwareVersion',
  description: 'The e-commece software version of the merchant',
  examples: ['123.0.1'],
})

export type OrderMerchantECommerceSoftwareVersion = Static<
  typeof OrderMerchantECommerceSoftwareVersionSchema
>

export const ProcessingSchema = Type.Boolean({
  ref: 'processing',
  description:
    'If true, there is currently a harvest or an order change in progress. Otherwise false.',
  examples: ['false'],
})

export type Processing = Static<typeof ProcessingSchema>

export const OrderHeaderSchema = Type.Object(
  {
    accountId: AccountIdSchema,
    beezUPOrderId: BeezUPOrderIdSchema,
    beezUPOrderUrl: Type.Optional(BeezUPCommonHttpUrlSchema),
    etag: EtagSchema,
    links: OrderHeaderLinksSchema,
    marketplaceBusinessCode: BeezUPCommonMarketplaceBusinessCodeSchema,
    marketplaceTechnicalCode: BeezUPCommonMarketplaceTechnicalCodeSchema,
    order_Buyer_Name: Type.Optional(OrderBuyerNameSchema),
    order_CurrencyCode: Type.Optional(BeezUPCommonCurrencyCodeSchema),
    order_Invoice_Number: Type.Optional(Type.String({ description: 'The order invoice number' })),
    order_Invoice_Uri: Type.Optional(Type.String({ description: 'The order invoice URI' })),
    order_LastModificationUtcDate: Type.String({
      format: 'date-time',
      description: 'The last modification UTC date done by BeezUP of this order',
      examples: ['2017-04-16T10:30:23Z'],
    }),
    order_MarketplaceLastModificationUtcDate: Type.String({
      format: 'date-time',
      description: 'The last modification UTC date done by the marketplace on this order',
      examples: ['2017-04-16T10:25:23Z'],
    }),
    order_MarketplaceOrderId: MarketplaceOrderIdSchema,
    order_MerchantECommerceSoftwareName: Type.Optional(OrderMerchantECommerceSoftwareNameSchema),
    order_MerchantECommerceSoftwareVersion: Type.Optional(
      OrderMerchantECommerceSoftwareVersionSchema,
    ),
    order_MerchantOrderId: Type.Optional(OrderMerchantOrderIdSchema),
    order_PurchaseUtcDate: Type.String({
      format: 'date-time',
      description: 'The purchase date of this order',
      examples: ['2017-03-31T21:30:23Z'],
    }),
    order_Status_BeezUPOrderStatus: BeezUPOrderStatusSchema,
    order_Status_MarketplaceOrderStatus: Type.Optional(MarketplaceOrderStatusSchema),
    order_TotalPrice: Type.Optional(
      Type.Number({
        description:
          'The total price of this order (corresponding to the amount paid by the customer)',
        examples: ['101.42'],
      }),
    ),
    processing: ProcessingSchema,
  },
  {
    ref: 'orderHeader',
    description:
      'Describe the basic information related to an order. All properties with the prefix order_ are translated in the list of values /user/lov/OrderMetaInfoOrderDetails',
  },
)

export type OrderHeader = Static<typeof OrderHeaderSchema>

export const OrderLinksSchema = Type.Intersect(
  [
    OrderHeaderLinksSchema,
    Type.Object({
      clearMerchantInfo: LinksClearMerchantOrderInfoLinkSchema,
      harvest: LinksHarvestOrderLinkSchema,
      history: LinksGetOrderHistoryLinkSchema,
      setMerchantInfo: LinksSetMerchantOrderInfoLinkSchema,
      self: Type.Unknown(),
    }),
  ],
  { ref: 'orderLinks' },
)

export type OrderLinks = Static<typeof OrderLinksSchema>

export const OrderItemSchema = Type.Object(
  {
    beezUPOrderItemId: Type.String({
      description: 'The BeezUP identifier of the order Item',
      examples: ['1'],
    }),
    orderItem_BeezUPStoreId: Type.Optional(
      Type.String({
        description:
          'The store id in the beezup system related to the order item. This property will help you to match the order to the inventory system.',
        examples: ['00000000-cceb-4c20-b2c9-000000000000'],
      }),
    ),
    orderItem_Condition: Type.Optional(
      Type.String({
        description: 'The merchant product condition of the order item',
        examples: ['New'],
      }),
    ),
    orderItem_ImageUrl: Type.Optional(
      Type.String({
        description: 'The URL of the image of the order item',
        examples: ['http://blabla.com//das6-45.jpg'],
      }),
    ),
    orderItem_ItemPrice: Type.Optional(
      Type.Number({ description: 'The price of the order item', examples: ['6.86'] }),
    ),
    orderItem_ItemTax: Type.Optional(
      Type.Number({ description: 'The tax of the order item', examples: ['0.0'] }),
    ),
    orderItem_MarketPlaceProductId: Type.Optional(
      Type.String({
        description: 'The marketplace product identifier of the order item',
        examples: [''],
      }),
    ),
    orderItem_MarketplaceImageUri: Type.Optional(
      Type.String({
        description: 'The marketplace image uri',
        examples: ['http://beezupblob.com/marketplaceImg.jpg'],
      }),
    ),
    orderItem_MarketplaceProductUri: Type.Optional(
      Type.String({
        description: 'The merchant product uri of the order item',
        examples: ['http://beezupblob.com/productLink.xml'],
      }),
    ),
    orderItem_MerchantImportedProductId: Type.Optional(
      Type.String({
        description:
          'The product id indicated in the catalog importation in BeezUP system for this order item. This property will help you to match the order to the inventory system.',
        examples: ['73267'],
      }),
    ),
    orderItem_MerchantImportedProductIdColumnName: Type.Optional(
      Type.String({
        description:
          'The column name for the product id indicated in the catalog importation in BeezUP system related to this order item. This property will help you to match the order to the inventory system.',
        examples: ['reference'],
      }),
    ),
    orderItem_MerchantImportedProductUrl: Type.Optional(
      Type.String({
        description:
          'The product url indicated in the catalog importation in BeezUP system related to this order item',
        examples: ['http://blabla.com/my-folder/73267.html'],
      }),
    ),
    orderItem_MerchantProductId: Type.Optional(
      Type.String({
        description: 'The merchant product id of the order item',
        examples: ['BlaLdas6-4.5'],
      }),
    ),
    orderItem_MerchantProductIdColumnName: Type.Optional(
      Type.String({
        description:
          'The column name indicate in the mapping for the product id related to the order item',
        examples: ['reference_produit'],
      }),
    ),
    orderItem_OrderItemType: Type.String({
      description: 'The order item type of the order item',
      examples: ['Product'],
    }),
    orderItem_Quantity: Type.Optional(
      Type.Number({ description: 'The quantity of the order item', examples: ['1.0'] }),
    ),
    orderItem_Shipping_Price: Type.Optional(
      Type.Number({ description: 'The shipping price of the order item', examples: ['0.0'] }),
    ),
    orderItem_Title: Type.Optional(
      Type.String({
        description: 'The title of the order item',
        examples: ['bLA acide-plomb 6v-4.5ah 70x48x106mm'],
      }),
    ),
    orderItem_TotalPrice: Type.Optional(
      Type.Number({ description: 'The total price of the order item', examples: ['6.86'] }),
    ),
    orderItem_gtin: Type.Optional(
      Type.String({ description: 'The order item gtin', examples: ['gtin_sample'] }),
    ),
  },
  {
    ref: 'orderItem',
    description:
      'Describe an order item. All properties with the prefix orderItem_ are translated in the list of values /user/lov/OrderMetaInfoOrderItems',
  },
)

export type OrderItem = Static<typeof OrderItemSchema>

export const OrderTransitionLinksSchema = Type.Array(LinksChangeOrderLinkSchema, {
  ref: 'orderTransitionLinks',
  description: 'Contains the authorized change actions for an order',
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
})

export type OrderTransitionLinks = Static<typeof OrderTransitionLinksSchema>

export const OrderSchema = Type.Intersect(
  [
    OrderHeaderSchema,
    Type.Object(
      {
        links: OrderLinksSchema,
        orderItems: Type.Array(OrderItemSchema),
        order_Buyer_AddressCity: Type.Optional(
          Type.String({
            description: 'The Buyer address city of this order',
            examples: ['Marseille'],
          }),
        ),
        order_Buyer_AddressCountryIsoCodeAlpha2: Type.Optional(
          Type.String({
            description:
              'The Buyer address country iso code alpha 2 (see http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2#/decoding_table for more details)',
            examples: ['FR'],
          }),
        ),
        order_Buyer_AddressCountryName: Type.Optional(
          Type.String({ description: 'The Buyer address country name', examples: ['France'] }),
        ),
        order_Buyer_AddressLine1: Type.Optional(
          Type.String({
            description: 'The Buyer address line 1 of this order',
            examples: ['5 rue amélie'],
          }),
        ),
        order_Buyer_AddressLine2: Type.Optional(
          Type.String({ description: 'The Buyer address line 2 of this order', examples: ['BDR'] }),
        ),
        order_Buyer_AddressLine3: Type.Optional(
          Type.String({ description: 'The Buyer address line 3 of this order', examples: ['RDC'] }),
        ),
        order_Buyer_AddressPostalCode: Type.Optional(
          Type.String({
            description: 'The Buyer address postal code of this order',
            examples: ['13014'],
          }),
        ),
        order_Buyer_AddressStateOrRegion: Type.Optional(
          Type.String({
            description: 'The Buyer address state or region of this order',
            examples: ['BDR'],
          }),
        ),
        order_Buyer_Civility: Type.Optional(
          Type.String({
            description: 'The buyer civility for this order',
            examples: ['Marseille'],
          }),
        ),
        order_Buyer_CompanyName: Type.Optional(
          Type.String({
            description: 'The buyer company name for this order',
            examples: ['Marsillia'],
          }),
        ),
        order_Buyer_Email: Type.Optional(
          Type.String({
            description: 'The email of the buyer for this order',
            examples: ['client_000000@manomano.fr'],
          }),
        ),
        order_Buyer_FirstName: Type.Optional(
          Type.String({ description: 'Order Buyer first name', examples: ['Monroe'] }),
        ),
        order_Buyer_Identifier: Type.Optional(
          Type.String({
            description: 'The buyer identifier for this order',
            examples: ['1234567890'],
          }),
        ),
        order_Buyer_LastName: Type.Optional(
          Type.String({ description: 'Order Buyer last name', examples: ['Monroe'] }),
        ),
        order_Buyer_MobilePhone: Type.Optional(
          Type.String({
            description: 'The mobile phone number of the buyer for this order',
            examples: ['+33000000042'],
          }),
        ),
        order_Buyer_Phone: Type.Optional(
          Type.String({
            description: 'The phone number of the buyer for this order',
            examples: ['+33000000101'],
          }),
        ),
        order_Comment: Type.Optional(
          Type.String({
            description: 'The comment associated to this order',
            examples: ['This is a comment'],
          }),
        ),
        order_FulfilledBy: Type.Optional(Type.String({ description: 'The order FulfilledBy' })),
        order_IsBusiness: Type.Optional(Type.Boolean({ description: 'The order IsBusiness' })),
        order_IsPrime: Type.Optional(
          Type.Boolean({
            description: 'Indicates if the order is considered as Prime (only on Amazon)',
            examples: ['true'],
          }),
        ),
        order_MarketPlaceChannel: Type.Optional(
          Type.String({
            description: 'Useful to identify the origin of the order. For example in Amazon.',
            examples: ['Amazon France'],
          }),
        ),
        order_OrderItemsSourceUri: Type.Optional(
          Type.String({
            format: 'uri',
            description:
              'Technical information: The url to the source of this order items. We received this information from the marketplace.\n',
            examples: ['http://beezupblob.com/orderItems.xml'],
          }),
        ),
        order_OrderSourceUri: Type.Optional(
          Type.String({
            format: 'uri',
            description:
              'Technical information: The url to the source of this order. We received this information from the marketplace.\n',
            examples: ['http://beezupblob.com/order.xml'],
          }),
        ),
        order_PayingUtcDate: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The UTC date of the payment of this order',
            examples: ['2017-04-01T13:22:01Z'],
          }),
        ),
        order_PaymentMethod: Type.Optional(
          Type.String({ description: 'The payment method of this order', examples: ['1 / 1X'] }),
        ),
        order_Shipping_AddressCity: Type.Optional(
          Type.String({
            description: 'The shipping address city of this order',
            examples: ['Marseille'],
          }),
        ),
        order_Shipping_AddressCountryIsoCodeAlpha2: Type.Optional(
          Type.String({
            description:
              'The shipping address country iso code alpha 2 (see http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2#/decoding_table for more details)',
            examples: ['FR'],
          }),
        ),
        order_Shipping_AddressCountryName: Type.Optional(
          Type.String({ description: 'The shipping address country name', examples: ['France'] }),
        ),
        order_Shipping_AddressLine1: Type.Optional(
          Type.String({
            description: 'The shipping address line 1 of this order',
            examples: ['5 rue amélie'],
          }),
        ),
        order_Shipping_AddressLine2: Type.Optional(
          Type.String({
            description: 'The shipping address line 2 of this order',
            examples: ['BDR'],
          }),
        ),
        order_Shipping_AddressLine3: Type.Optional(
          Type.String({
            description: 'The shipping address line 3 of this order',
            examples: ['RDC'],
          }),
        ),
        order_Shipping_AddressName: Type.Optional(
          Type.String({
            description: 'The name of the person in the shipping address for this order',
            examples: ['Jacques BAUREGARD'],
          }),
        ),
        order_Shipping_AddressPostalCode: Type.Optional(
          Type.String({
            description: 'The shipping address postal code of this order',
            examples: ['13014'],
          }),
        ),
        order_Shipping_AddressStateOrRegion: Type.Optional(
          Type.String({
            description: 'The shipping address state or region of this order',
            examples: ['BDR'],
          }),
        ),
        order_Shipping_Civility: Type.Optional(
          Type.String({
            description: 'The civility of the person in the shipping address for this order',
            examples: ['MRS'],
          }),
        ),
        order_Shipping_CompanyName: Type.Optional(
          Type.String({
            description: 'The company name of the shipping address for this order',
            examples: ['My Company'],
          }),
        ),
        order_Shipping_EarliestShipUtcDate: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The UTC date of the earliest ship for this order',
            examples: ['2017-04-02T21:30:00Z'],
          }),
        ),
        order_Shipping_Email: Type.Optional(
          Type.String({
            description: 'The email of the person in the shipping address for this order',
            examples: ['client_000000@manomano.fr'],
          }),
        ),
        order_Shipping_FirstName: Type.Optional(
          Type.String({ description: 'Order Shipping first name', examples: ['Monroe'] }),
        ),
        order_Shipping_LastName: Type.Optional(
          Type.String({ description: 'Order Shipping last name', examples: ['Monroe'] }),
        ),
        order_Shipping_LatestShipUtcDate: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The UTC date of the latest ship for this order',
            examples: ['2017-04-30T21:30:00Z'],
          }),
        ),
        order_Shipping_Method: Type.Optional(
          Type.String({
            description: 'The shipping method of this order',
            examples: ['DPD Domicile'],
          }),
        ),
        order_Shipping_MobilePhone: Type.Optional(
          Type.String({
            description:
              'The mobile phone number of the person in the shipping address for this order',
            examples: ['+33000000042'],
          }),
        ),
        order_Shipping_Phone: Type.Optional(
          Type.String({
            description: 'The phone number of the person in the shipping address for this order',
            examples: ['+33000000041'],
          }),
        ),
        order_Shipping_Price: Type.Optional(
          Type.Number({ description: 'The shipping price of this order', examples: ['6.9'] }),
        ),
        order_Shipping_ShippingTax: Type.Optional(
          Type.Number({ description: 'The shipping tax for this order', examples: ['0.0'] }),
        ),
        order_TotalCommission: Type.Optional(
          Type.Number({ description: 'The total commission of this order', examples: ['0.0'] }),
        ),
        order_TotalTax: Type.Optional(
          Type.Number({ description: 'The total tax of this order', examples: ['0.0'] }),
        ),
        transitionLinks: OrderTransitionLinksSchema,
        marketplaceTechnicalCode: Type.Unknown(),
        accountId: Type.Unknown(),
        beezUPOrderId: Type.Unknown(),
        marketplaceBusinessCode: Type.Unknown(),
        order_MarketplaceOrderId: Type.Unknown(),
        order_Status_BeezUPOrderStatus: Type.Unknown(),
        order_PurchaseUtcDate: Type.Unknown(),
        order_LastModificationUtcDate: Type.Unknown(),
        order_MarketplaceLastModificationUtcDate: Type.Unknown(),
        processing: Type.Unknown(),
        etag: Type.Unknown(),
      },
      {
        description:
          'Describe in details all informations related to an order. All properties with the prefix order_ are translated in the list of values /user/lov/OrderMetaInfoOrderDetails.',
      },
    ),
  ],
  { ref: 'order' },
)

export type Order = Static<typeof OrderSchema>

export const OrderChangeTypeSchema = Type.String({
  ref: 'orderChangeType',
  description: 'The business operation type that can be done on an order',
})

export type OrderChangeType = Static<typeof OrderChangeTypeSchema>

export const OrderExportationReportingProcessingStatusSchema = Type.Union(
  [
    Type.Literal('None'),
    Type.Literal('InProgress'),
    Type.Literal('Done'),
    Type.Literal('Failed'),
    Type.Literal('AlreadyInProgress'),
    Type.Literal('Aborted'),
    Type.Literal('Suspended'),
  ],
  { ref: 'orderExportationReportingProcessingStatus', examples: ['Done'] },
)

export type OrderExportationReportingProcessingStatus = Static<
  typeof OrderExportationReportingProcessingStatusSchema
>

export const OrderExportationReportingSchema = Type.Object(
  {
    abortionUtcDate: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2017-04-01T13:10:12Z'] }),
    ),
    beginUtcDate: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2017-04-01T13:10:12Z'] }),
    ),
    blobNameUri: Type.Optional(
      Type.String({ examples: ['http://beezuporder2.blob.com/yourReport.csv'] }),
    ),
    endUtcDate: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2017-04-01T15:10:12Z'] }),
    ),
    enqueuedUtcDate: Type.String({ format: 'date-time', examples: ['2017-04-01T13:09:12Z'] }),
    errorMessage: Type.Optional(Type.String({ examples: ['You have an error here'] })),
    executionUUID: Type.String({
      format: 'uuid',
      examples: ['00000000000000000000000000000000000000000000000'],
    }),
    expirationUtcDate: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2017-04-01T13:39:12Z'] }),
    ),
    failureUtcDate: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2017-04-01T13:39:12Z'] }),
    ),
    ipAddress: Type.String({ examples: ['127.0.0.1'] }),
    jsonCriteria: Type.Optional(
      Type.String({
        description: 'Raw representation of the JSON',
        examples: [
          '{"StartDate:"2016-09-30T22:00:00Z","EndDate:"2016-10-30T23:00:00Z","OrderListingFilterDateSearchType:0,"MarketPlaceOrderIds:null,"BeezUPOrderStatusNames:null,"ResultByPage:20,"MerchantOrderIds:null,"PageIndex:0,"MarketPlaceTechnicalCodes:["PriceMinister","Amazon","CDiscount","Mirakl"],"MarketPlaceBusinessCodes:["PRICEMINISTER"],"AccountIds:[1234,987],"StoreIds:["00000000-0000-0000-0000-00000000007c"],"BuyerFullName:null}',
        ],
      }),
    ),
    lastUpdateUtcDate: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2017-04-01T15:10:12Z'] }),
    ),
    orderCount: Type.Optional(Type.Integer({ examples: ['1024'] })),
    processingStatus: OrderExportationReportingProcessingStatusSchema,
    remainingOrderCount: Type.Optional(Type.Integer({ examples: ['0'] })),
    resumedUtcDate: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2017-04-01T13:39:12Z'] }),
    ),
    sourceType: SourceTypeSchema,
    sourceUserId: Type.Optional(BeezUPCommonUserIdSchema),
    sourceUserName: Type.String({ examples: ['Marilyn monroe'] }),
    suspendedUtcDate: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2017-04-01T13:39:12Z'] }),
    ),
    timeoutDuration: Type.Optional(Type.String({ examples: ['00:30:00'] })),
    warningMessage: Type.Optional(Type.String({ examples: ['You have a warning here'] })),
  },
  {
    ref: 'orderExportationReporting',
    description: 'Represent the reporting of the Order report exportations',
  },
)

export type OrderExportationReporting = Static<typeof OrderExportationReportingSchema>

export const OrderExportationsLinksSchema = Type.Object(
  { self: LinksGetOrderExportationsLinkSchema },
  { ref: 'orderExportationsLinks' },
)

export type OrderExportationsLinks = Static<typeof OrderExportationsLinksSchema>

export const OrderExportationsSchema = Type.Object(
  {
    exportations: Type.Array(OrderExportationReportingSchema),
    links: OrderExportationsLinksSchema,
    paginationResult: Type.Optional(BeezUPCommonPaginationResultSchema),
  },
  {
    ref: 'orderExportations',
    description:
      'The list of Order report exportations.\\\nThe paginationResult properties can be null if the list is empty.\n',
  },
)

export type OrderExportations = Static<typeof OrderExportationsSchema>

export const OrderHarvestErrorValueSchema = Type.Object(
  { errorMessage: Type.String(), technicalCodePropertyName: Type.String() },
  { ref: 'orderHarvestErrorValue' },
)

export type OrderHarvestErrorValue = Static<typeof OrderHarvestErrorValueSchema>

export const OrderHarvestErrorsSchema = Type.Record(Type.String(), OrderHarvestErrorValueSchema, {
  ref: 'orderHarvestErrors',
  description: 'The key is the OrderMetaInfo.',
})

export type OrderHarvestErrors = Static<typeof OrderHarvestErrorsSchema>

export const OrderHeaderWithLinksSchema = Type.Intersect(
  [OrderHeaderSchema, Type.Object({ links: OrderHeaderLinksSchema })],
  { ref: 'orderHeaderWithLinks' },
)

export type OrderHeaderWithLinks = Static<typeof OrderHeaderWithLinksSchema>

export const OrderHistorySchema = Type.Object(
  {
    changeOrderReportings: Type.Optional(
      Type.Array(ChangeOrderReportingSchema, { description: 'The list of change order operation' }),
    ),
    harvestOrderReportings: Type.Optional(Type.Array(HarvestOrderReportingSchema)),
    lastModificationUtcDate: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'orderHistory', description: 'Describe the history related to an order' },
)

export type OrderHistory = Static<typeof OrderHistorySchema>

export const OrderIndexLinksSchema = Type.Object(
  {
    autoTransitions: LinksGetAutomaticTransitionsLinkSchema,
    clearMerchantInfos: LinksClearMerchantOrderInfoListLinkSchema,
    export: LinksExportOrdersLinkSchema,
    exportations: Type.Optional(LinksGetOrderExportationsLinkSchema),
    harvest: LinksHarvestAllLinkSchema,
    lightOrders: LinksGetOrderListLightLinkSchema,
    orders: LinksGetOrderListFullLinkSchema,
    self: LinksGetOrderIndexLinkSchema,
    setMerchantInfos: LinksSetMerchantOrderInfoListLinkSchema,
    status: LinksGetMarketplaceAccountsSynchronizationLinkSchema,
  },
  {
    ref: 'orderIndexLinks',
    description: 'Gives you all entry point operations you can do on this API',
  },
)

export type OrderIndexLinks = Static<typeof OrderIndexLinksSchema>

export const OrderIndexLovLinksSchema = Type.Object(
  {
    orderChangeBusinessOperationType: BeezUPCommonLOVLink3Schema,
    orderProperty: BeezUPCommonLOVLink3Schema,
    orderPropertyPosted: BeezUPCommonLOVLink3Schema,
    orderState: BeezUPCommonLOVLink3Schema,
  },
  {
    ref: 'orderIndexLovLinks',
    description:
      'Gives you all the LOV to get the translations realated to operation name, codes, property names and statuses.',
  },
)

export type OrderIndexLovLinks = Static<typeof OrderIndexLovLinksSchema>

export const OrderIndexSchema = Type.Object(
  { links: OrderIndexLinksSchema, lovLinks: OrderIndexLovLinksSchema },
  { ref: 'orderIndex' },
)

export type OrderIndex = Static<typeof OrderIndexSchema>

export const OrderInvoiceDesignSettingsSchema = Type.Object(
  {
    footerContentHtml: Type.Optional(FooterContentHtmlSchema),
    headerContentHtml: Type.Optional(HeaderContentHtmlSchema),
  },
  { ref: 'orderInvoiceDesignSettings' },
)

export type OrderInvoiceDesignSettings = Static<typeof OrderInvoiceDesignSettingsSchema>

export const OrderListDateSearchTypeSchema = Type.Optional(
  Type.Union(
    [
      Type.Literal('Modification'),
      Type.Literal('Purchase'),
      Type.Literal('MarketPlaceModification'),
    ],
    {
      ref: 'orderListDateSearchType',
      description: 'Indicates on which date you want to make the filter',
      default: 'Modification',
    },
  ),
)

export type OrderListDateSearchType = Static<typeof OrderListDateSearchTypeSchema>

export const OrderListLinksSchema = Type.Object(
  {
    clearMerchantInfos: LinksClearMerchantOrderInfoListLinkSchema,
    export: LinksExportOrdersLinkSchema,
    harvest: LinksHarvestAllLinkSchema,
    setMerchantInfos: LinksSetMerchantOrderInfoListLinkSchema,
    status: LinksGetMarketplaceAccountsSynchronizationLinkSchema,
  },
  {
    ref: 'orderListLinks',
    description: 'The list of actions you can do from the order list response',
  },
)

export type OrderListLinks = Static<typeof OrderListLinksSchema>

export const OrderListFullLinksSchema = Type.Intersect(
  [
    OrderListLinksSchema,
    Type.Object({
      self: LinksGetOrderListFullLinkSchema,
      harvest: Type.Unknown(),
      setMerchantInfos: Type.Unknown(),
      clearMerchantInfos: Type.Unknown(),
      export: Type.Unknown(),
      status: Type.Unknown(),
    }),
  ],
  { ref: 'orderListFullLinks' },
)

export type OrderListFullLinks = Static<typeof OrderListFullLinksSchema>

export const OrderListFullSchema = Type.Object(
  {
    links: OrderListFullLinksSchema,
    orders: Type.Array(OrderSchema),
    paginationResult: Type.Optional(BeezUPCommonPaginationResultSchema),
  },
  {
    ref: 'orderListFull',
    description:
      'The order list with all information we have from the orders and its items.\\\nThe paginationResult properties can be null if the list is empty.\n',
  },
)

export type OrderListFull = Static<typeof OrderListFullSchema>

export const OrderWithLinksSchema = Type.Intersect(
  [
    OrderSchema,
    Type.Object({ links: OrderLinksSchema, transitionLinks: OrderTransitionLinksSchema }),
  ],
  { ref: 'orderWithLinks' },
)

export type OrderWithLinks = Static<typeof OrderWithLinksSchema>

export const PaginationResultLinksSchema = Type.Object(
  {
    first: Link3Schema,
    last: Link3Schema,
    next: Type.Optional(Link3Schema),
    previous: Type.Optional(Link3Schema),
  },
  {
    ref: 'paginationResultLinks',
    description: "The navigation links 'first', 'last', 'next', 'previous'",
  },
)

export type PaginationResultLinks = Static<typeof PaginationResultLinksSchema>

export const PaginationResultSchema = Type.Object(
  {
    entryCount: Type.Integer({
      minimum: 0,
      description: 'The entry count currently returned',
      examples: ['25'],
    }),
    links: PaginationResultLinksSchema,
    pageCount: Type.Integer({ minimum: 0, description: 'The page count', examples: ['38'] }),
    totalEntryCount: Type.Integer({
      minimum: 0,
      description: 'The total entry count',
      examples: ['943'],
    }),
  },
  {
    ref: 'paginationResult',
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
  },
)

export type PaginationResult = Static<typeof PaginationResultSchema>

export const OrderListFullWithLinksSchema = Type.Object(
  {
    links: OrderListFullLinksSchema,
    orders: Type.Array(OrderWithLinksSchema),
    paginationResult: PaginationResultSchema,
  },
  { ref: 'orderListFullWithLinks' },
)

export type OrderListFullWithLinks = Static<typeof OrderListFullWithLinksSchema>

export const OrderListLightLinksSchema = Type.Intersect(
  [
    OrderListLinksSchema,
    Type.Object({
      self: LinksGetOrderListLightLinkSchema,
      harvest: Type.Unknown(),
      setMerchantInfos: Type.Unknown(),
      clearMerchantInfos: Type.Unknown(),
      export: Type.Unknown(),
      status: Type.Unknown(),
    }),
  ],
  { ref: 'orderListLightLinks' },
)

export type OrderListLightLinks = Static<typeof OrderListLightLinksSchema>

export const OrderListLightSchema = Type.Object(
  {
    links: OrderListLightLinksSchema,
    orders: Type.Array(OrderHeaderSchema),
    paginationResult: Type.Optional(BeezUPCommonPaginationResultSchema),
  },
  {
    ref: 'orderListLight',
    description:
      'The order list with minimum information we have from the orders.\\\nThe paginationResult properties can be null if the list is empty.\n',
  },
)

export type OrderListLight = Static<typeof OrderListLightSchema>

export const OrderListLightWithLinksSchema = Type.Object(
  {
    links: OrderListLightLinksSchema,
    orders: Type.Array(OrderHeaderWithLinksSchema),
    paginationResult: PaginationResultSchema,
  },
  { ref: 'orderListLightWithLinks' },
)

export type OrderListLightWithLinks = Static<typeof OrderListLightWithLinksSchema>

export const PageNumberSchema = Type.Optional(
  Type.Integer({
    ref: 'pageNumber',
    minimum: 1,
    description: 'Indicates the page number',
    examples: ['1'],
    default: 1,
  }),
)

export type PageNumber = Static<typeof PageNumberSchema>

export const PageSizeSchema = Type.Optional(
  Type.Integer({
    ref: 'pageSize',
    minimum: 25,
    maximum: 100,
    description: 'Indicate the order count per page',
    examples: ['100'],
    default: 100,
  }),
)

export type PageSize = Static<typeof PageSizeSchema>

export const OrderListRequestSchema = Type.Intersect(
  [
    OrderListRequestWithoutPaginationSchema,
    Type.Object({
      pageNumber: PageNumberSchema,
      pageSize: PageSizeSchema,
      beginPeriodUtcDate: Type.Unknown(),
      endPeriodUtcDate: Type.Unknown(),
    }),
  ],
  { ref: 'orderListRequest' },
)

export type OrderListRequest = Static<typeof OrderListRequestSchema>

export const PreviewOrderInvoiceRequestSchema = Type.Object(
  { invoiceSequenceNumber: Type.Optional(InvoiceSequenceNumberSchema) },
  { ref: 'previewOrderInvoiceRequest' },
)

export type PreviewOrderInvoiceRequest = Static<typeof PreviewOrderInvoiceRequestSchema>

export const PreviewOrderInvoiceResponseSchema = Type.Object(
  { invoiceHtmlContent: InvoiceContentHtmlSchema },
  { ref: 'previewOrderInvoiceResponse' },
)

export type PreviewOrderInvoiceResponse = Static<typeof PreviewOrderInvoiceResponseSchema>

export const ProductSchema = Type.Object(
  {
    categoryId: BeezUPCommonCatalogCategoryIdSchema,
    exists: Type.Boolean({
      description: 'Indicates if the product exists in the current catalog',
      examples: ['true'],
    }),
    productId: BeezUPCommonProductIdSchema,
    values: ProductValuesSchema,
  },
  { ref: 'product', description: 'Represent a catalog product' },
)

export type Product = Static<typeof ProductSchema>

export const ProductListSchema = Type.Object(
  { paginationResult: BeezUPCommonPaginationResultSchema, products: Type.Array(ProductSchema) },
  { ref: 'productList' },
)

export type ProductList = Static<typeof ProductListSchema>

export const ProductOverridesSchema = Type.Record(Type.String(), Type.String(), {
  ref: 'productOverrides',
  description: 'The key is the channel column identifier',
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
})

export type ProductOverrides = Static<typeof ProductOverridesSchema>

export const ProductOverridesCopyResponseSchema = Type.Record(Type.String(), Type.String(), {
  ref: 'productOverridesCopyResponse',
  description: 'Product overrides compatibilites list',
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
})

export type ProductOverridesCopyResponse = Static<typeof ProductOverridesCopyResponseSchema>

export const ProductSampleSchema = Type.Object(
  { productValues: Type.Optional(ProductValuesSchema) },
  { ref: 'productSample', description: 'Describe a product sample' },
)

export type ProductSample = Static<typeof ProductSampleSchema>

export const ProfilePictureSelectedSchema = Type.Union(
  [Type.Literal('gravatar'), Type.Literal('initials'), Type.Literal('uploaded')],
  {
    ref: 'profilePictureSelected',
    description:
      'Your profile picture choice about usage of gravatar picture, initials picture or uploaded picture.',
    examples: ['initials'],
  },
)

export type ProfilePictureSelected = Static<typeof ProfilePictureSelectedSchema>

export const ProfilePictureInfoSchema = Type.Object(
  {
    profilePictureSelected: ProfilePictureSelectedSchema,
    profilePictureUrl: Type.Optional(ProfilePictureUrlSchema),
  },
  { ref: 'profilePictureInfo' },
)

export type ProfilePictureInfo = Static<typeof ProfilePictureInfoSchema>

export const ProfilePictureInfoResponseLinksSchema = Type.Object(
  { save: LinksSaveProfilePictureInfoLinkSchema, self: LinksGetProfilePictureInfoLinkSchema },
  { ref: 'profilePictureInfoResponseLinks' },
)

export type ProfilePictureInfoResponseLinks = Static<typeof ProfilePictureInfoResponseLinksSchema>

export const ProfilePictureInfoWithDefaultSchema = Type.Intersect(
  [
    ProfilePictureInfoSchema,
    Type.Object({
      gravatarProfilePictureUrl: GravatarProfilePictureUrlSchema,
      initialsProfilePictureUrl: InitialsProfilePictureUrlSchema,
      profilePictureSelected: Type.Unknown(),
    }),
  ],
  { ref: 'profilePictureInfoWithDefault' },
)

export type ProfilePictureInfoWithDefault = Static<typeof ProfilePictureInfoWithDefaultSchema>

export const ProfilePictureInfoResponseSchema = Type.Object(
  {
    links: ProfilePictureInfoResponseLinksSchema,
    profilePictureInfo: ProfilePictureInfoWithDefaultSchema,
  },
  { ref: 'profilePictureInfoResponse' },
)

export type ProfilePictureInfoResponse = Static<typeof ProfilePictureInfoResponseSchema>

export const PublicChannelIndexSchema = Type.Object(
  {
    channels: Type.Optional(
      Type.Record(Type.String(), LinksGetChannelsLinkSchema, {
        description: 'The key is the country iso code',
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
    links: Type.Optional(
      Type.Object(
        {
          channelCountryLov: Type.Optional(LinksGetPublicListOfValuesLinkSchema),
          channelTypeLov: Type.Optional(LinksGetPublicListOfValuesLinkSchema),
          sectorLov: Type.Optional(LinksGetPublicListOfValuesLinkSchema),
          self: Type.Optional(LinksGetChannelsIndexLinkSchema),
        },
        {
          examples: [
            {
              channelCountryLov: { href: '/v2/public/lov/www_ChannelCountry', method: 'GET' },
              channelTypeLov: { href: '/v2/public/lov/ChannelType', method: 'GET' },
              sectorLov: { href: '/v2/public/lov/ParamSector', method: 'GET' },
              self: { href: '/v2/public/channels', method: 'GET' },
            },
          ],
        },
      ),
    ),
  },
  { ref: 'publicChannelIndex' },
)

export type PublicChannelIndex = Static<typeof PublicChannelIndexSchema>

export const PublicChannelInfoSchema = Type.Object(
  {
    homeUrl: Type.String({
      format: 'uri',
      description: 'The channel home url',
      examples: ['http://www.amazon.fr'],
    }),
    logoUrl: Type.String({
      format: 'uri',
      description: 'The channel logo url',
      examples: [
        'http://beezupcdn.blob.core.windows.net/comparators/Amazon%2520Direct%2520FRA.png',
      ],
    }),
    name: Type.String({ description: 'The channel name', examples: ['Amazon Direct FRA'] }),
    sectors: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The sector list related to a channel',
        examples: [['BRICOLAGE', 'INFO', 'GENERALIST']],
      }),
    ),
    types: Type.Array(Type.String(), {
      description: 'The type list related to a channel',
      examples: [['Marketplace']],
    }),
  },
  { ref: 'publicChannelInfo' },
)

export type PublicChannelInfo = Static<typeof PublicChannelInfoSchema>

export const PublicChannelInfoListSchema = Type.Object(
  {
    channels: Type.Optional(Type.Array(PublicChannelInfoSchema)),
    links: Type.Optional(Type.Object({ self: Type.Optional(LinksGetChannelsLinkSchema) })),
  },
  { ref: 'publicChannelInfoList' },
)

export type PublicChannelInfoList = Static<typeof PublicChannelInfoListSchema>

export const PublicListOfValuesResponseLinksSchema = Type.Object(
  { self: Type.Optional(LinksGetPublicListOfValuesLinkSchema) },
  { ref: 'publicListOfValuesResponseLinks' },
)

export type PublicListOfValuesResponseLinks = Static<typeof PublicListOfValuesResponseLinksSchema>

export const PublicListOfValuesResponseSchema = Type.Object(
  {
    items: Type.Optional(Type.Array(BeezUPCommonListOfValueItemSchema)),
    links: Type.Optional(PublicListOfValuesResponseLinksSchema),
  },
  { ref: 'publicListOfValuesResponse' },
)

export type PublicListOfValuesResponse = Static<typeof PublicListOfValuesResponseSchema>

export const PublicLovLinksSchema = Type.Record(
  Type.String(),
  LinksGetPublicListOfValuesLinkSchema,
  { ref: 'publicLovLinks', description: 'List of lov link. The key is the list name.' },
)

export type PublicLovLinks = Static<typeof PublicLovLinksSchema>

export const PublicLovIndexLinksSchema = Type.Object(
  {
    lists: Type.Optional(PublicLovLinksSchema),
    self: Type.Optional(LinksGetPublicLovIndexLinkSchema),
  },
  { ref: 'publicLovIndexLinks' },
)

export type PublicLovIndexLinks = Static<typeof PublicLovIndexLinksSchema>

export const PublicLovIndexSchema = Type.Object(
  { links: Type.Optional(PublicLovIndexLinksSchema) },
  { ref: 'publicLovIndex' },
)

export type PublicLovIndex = Static<typeof PublicLovIndexSchema>

export const PublishCatalogToMarketplaceRequestSchema = Type.Object(
  {
    feedType: FeedTypeSchema,
    publicationStrategyKind: PublicationStrategyKindSchema,
    withUnpublish: Type.Boolean({
      description:
        'In full publication strategy kind, for some marktetplace, you can ask to unpublish or not your existing feeds on the markeptlace absent from your exported catalog.',
    }),
  },
  {
    ref: 'publishCatalogToMarketplaceRequest',
    description: 'Publish the catalog to the marketplace',
  },
)

export type PublishCatalogToMarketplaceRequest = Static<
  typeof PublishCatalogToMarketplaceRequestSchema
>

export const RandomProductListSchema = Type.Object(
  { products: Type.Array(ProductSchema) },
  { ref: 'randomProductList' },
)

export type RandomProductList = Static<typeof RandomProductListSchema>

export const RegisterRequestSchema = Type.Object(
  {
    commercialOwnerUserId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The user id of your commercial in BeezUP.',
        examples: ['47ea14ab-195d-4f9a-a24e-32c329ee40f6'],
      }),
    ),
    cultureName: Type.Optional(
      Type.String({
        description:
          'Can be null. Default: en-GB. The culture name you want to use. FYI. \\\nThe email activation will use this culture.\n',
        examples: ['en-GB'],
      }),
    ),
    email: Type.String({
      description: 'Your email. We refuse disposable email.',
      examples: ['myemail@mycompany.com'],
    }),
    password: Type.String({
      description:
        'The password you want to use for your new account. \\\nThe password length must be greater or equals to 6 and lower or equals to 128. \\\nThe password must contains at least one number and one special character\n',
      examples: ['I@mW0nder$Full'],
    }),
  },
  { ref: 'registerRequest' },
)

export type RegisterRequest = Static<typeof RegisterRequestSchema>

export const ReportByCategoryLinksSchema = Type.Object(
  {
    disableProducts: Type.Optional(LinksOptimiseByCategoryLinkSchema),
    enableProducts: Type.Optional(LinksOptimiseByCategoryLinkSchema),
  },
  { ref: 'reportByCategoryLinks' },
)

export type ReportByCategoryLinks = Static<typeof ReportByCategoryLinksSchema>

export const ReportByCategorySchema = Type.Object(
  {
    allProductCount: Type.Integer({
      description:
        'The product count for this category. This includes all the products that have been imported and can still have associated clicks and orders.',
      examples: ['101'],
    }),
    catalogCategoryId: BeezUPCommonCatalogCategoryIdSchema,
    catalogCategoryPath: Type.Optional(BeezUPCommonCatalogCategoryPathSchema),
    catalogProductCount: Type.Integer({
      description:
        'The catalog product count for this category. This includes all products that are still present in your imported catalog.',
      examples: ['101'],
    }),
    clickCount: Type.Integer({
      description: 'The click count for this category',
      examples: ['1001'],
    }),
    cost: Type.Number({ description: 'The cost for this category', examples: ['12.42'] }),
    enabledProductCount: Type.Integer({
      description:
        'The enabled product count for this category. This includes all products that are still present in your imported catalog and have not been disabled via the optimisation feature.',
      examples: ['101'],
    }),
    links: ReportByCategoryLinksSchema,
    margin: Type.Optional(
      Type.Number({ description: 'The margin for this category', examples: ['3.33'] }),
    ),
    orderCount: Type.Integer({
      description: 'The order count for this category',
      examples: ['25'],
    }),
    performanceIndicator: Type.Number({
      description:
        'The performance indicator based on the performance indicator formula indicated in the request for this category',
      examples: ['25.33'],
    }),
    roi: Type.Optional(
      Type.Number({
        description: 'The Return On Investment for this category',
        examples: ['25.33'],
      }),
    ),
    soldProductCount: Type.Integer({
      description: 'The product sold count count for this category',
      examples: ['2'],
    }),
    totalSales: Type.Number({
      description: 'The total sales for this category',
      examples: ['234.42'],
    }),
  },
  { ref: 'reportByCategory' },
)

export type ReportByCategory = Static<typeof ReportByCategorySchema>

export const ReportByCategoryRequestSchema = Type.Intersect(
  [OrderedReportFilterCommonParametersSchema, PaginationRequestParametersSchema],
  { ref: 'reportByCategoryRequest' },
)

export type ReportByCategoryRequest = Static<typeof ReportByCategoryRequestSchema>

export const ReportByCommonResponseLinksSchema = Type.Object(
  {
    disableAllProducts: Type.Optional(LinksOptimiseAllLinkSchema),
    disableProducts: Type.Optional(LinksOptimiseLinkSchema),
    enableAllProducts: Type.Optional(LinksOptimiseAllLinkSchema),
    enableProducts: Type.Optional(LinksOptimiseLinkSchema),
  },
  { ref: 'reportByCommonResponseLinks' },
)

export type ReportByCommonResponseLinks = Static<typeof ReportByCommonResponseLinksSchema>

export const ReportByCategoryResponseLinksSchema = ReportByCommonResponseLinksSchema

export type ReportByCategoryResponseLinks = Static<typeof ReportByCategoryResponseLinksSchema>

export const ReportByCategoryResponseSchema = Type.Object(
  {
    categories: Type.Optional(Type.Array(ReportByCategorySchema)),
    currencyCode: Type.Optional(BeezUPCommonCurrencyCodeSchema),
    links: Type.Optional(ReportByCategoryResponseLinksSchema),
    paginationResult: Type.Optional(BeezUPCommonPaginationResultSchema),
  },
  { ref: 'reportByCategoryResponse' },
)

export type ReportByCategoryResponse = Static<typeof ReportByCategoryResponseSchema>

export const ReportByChannelLinksSchema = Type.Object(
  {
    disableProducts: Type.Optional(LinksOptimiseByChannelLinkSchema),
    enableProducts: Type.Optional(LinksOptimiseByChannelLinkSchema),
  },
  { ref: 'reportByChannelLinks' },
)

export type ReportByChannelLinks = Static<typeof ReportByChannelLinksSchema>

export const ReportByChannelSchema = Type.Object(
  {
    catalogProductCount: Type.Integer({
      description: 'The catalog product count',
      examples: ['101'],
    }),
    channel: BeezUPCommonChannelBasicInfoSchema,
    clickCount: Type.Integer({ description: 'The click count', examples: ['1024'] }),
    cost: Type.Number({ description: 'The cost for', examples: ['1234.12'] }),
    enabledProductCount: Type.Integer({
      description: 'The enabled product count',
      examples: ['101'],
    }),
    links: ReportByChannelLinksSchema,
    margin: Type.Optional(Type.Number({ description: 'The margin', examples: ['23.1'] })),
    orderCount: Type.Integer({ description: 'The order count', examples: ['42'] }),
    performanceIndicator: Type.Number({
      description:
        'The performance indicator based on the performance indicator formula indicated in the request',
      examples: ['12.21'],
    }),
    roi: Type.Optional(
      Type.Number({ description: 'The Return On Investment', examples: ['42.42'] }),
    ),
    soldProductCount: Type.Integer({
      description: 'The product sold count count',
      examples: ['2'],
    }),
    totalSales: Type.Number({ description: 'The total sales', examples: ['234.42'] }),
  },
  { ref: 'reportByChannel' },
)

export type ReportByChannel = Static<typeof ReportByChannelSchema>

export const ReportByChannelRequestSchema = Type.Intersect(
  [OrderedReportFilterCommonParametersSchema, PaginationRequestParametersSchema],
  { ref: 'reportByChannelRequest' },
)

export type ReportByChannelRequest = Static<typeof ReportByChannelRequestSchema>

export const ReportByChannelResponseLinksSchema = ReportByCommonResponseLinksSchema

export type ReportByChannelResponseLinks = Static<typeof ReportByChannelResponseLinksSchema>

export const ReportByChannelResponseSchema = Type.Object(
  {
    channels: Type.Array(ReportByChannelSchema),
    currencyCode: BeezUPCommonCurrencyCodeSchema,
    links: ReportByChannelResponseLinksSchema,
    paginationResult: BeezUPCommonPaginationResultSchema,
  },
  { ref: 'reportByChannelResponse' },
)

export type ReportByChannelResponse = Static<typeof ReportByChannelResponseSchema>

export const ReportByDayAllChannelsSchema = Type.Object(
  {
    clickCount: Type.Integer({ description: 'The click count', examples: ['101'] }),
    cost: Type.Number({ description: 'The cost', examples: ['10.42'] }),
    margin: Type.Number({ description: 'The margin', examples: ['42.42'] }),
    orderCount: Type.Integer({ description: 'The order count', examples: ['42'] }),
    performanceIndicator: Type.Number({
      description:
        'The performance indicator based on the performance indicator formula indicated in the request',
      examples: ['23.09'],
    }),
    roi: Type.Number({ description: 'The Return On Investment', examples: ['23.11'] }),
    soldProductCount: Type.Integer({
      description: 'The product sold count count',
      examples: ['2'],
    }),
    totalSales: Type.Number({ description: 'The total sales', examples: ['234.42'] }),
  },
  { ref: 'reportByDayAllChannels' },
)

export type ReportByDayAllChannels = Static<typeof ReportByDayAllChannelsSchema>

export const ReportByDayByChannelSchema = Type.Intersect(
  [ReportByDayAllChannelsSchema, Type.Object({ channel: BeezUPCommonChannelBasicInfoSchema })],
  { ref: 'reportByDayByChannel' },
)

export type ReportByDayByChannel = Static<typeof ReportByDayByChannelSchema>

export const ReportByDaySchema = Type.Object(
  {
    allChannels: ReportByDayAllChannelsSchema,
    byChannels: Type.Array(ReportByDayByChannelSchema),
    day: Type.String({ format: 'date', examples: ['2017-04-23T00:00:00Z'] }),
  },
  { ref: 'reportByDay' },
)

export type ReportByDay = Static<typeof ReportByDaySchema>

export const ReportByDayGlobalAllChannelsSchema = Type.Object(
  {
    performanceIndicator: Type.Number({
      description: 'Indicates the global performance indicator',
      examples: ['10.42'],
    }),
  },
  { ref: 'reportByDayGlobalAllChannels' },
)

export type ReportByDayGlobalAllChannels = Static<typeof ReportByDayGlobalAllChannelsSchema>

export const ReportByDayGlobalByChannelSchema = Type.Intersect(
  [
    ReportByDayGlobalAllChannelsSchema,
    Type.Object({ channel: BeezUPCommonChannelBasicInfoSchema }),
  ],
  { ref: 'reportByDayGlobalByChannel' },
)

export type ReportByDayGlobalByChannel = Static<typeof ReportByDayGlobalByChannelSchema>

export const ReportByDayGlobalSchema = Type.Object(
  {
    allChannels: ReportByDayGlobalAllChannelsSchema,
    byChannels: Type.Array(ReportByDayGlobalByChannelSchema),
  },
  { ref: 'reportByDayGlobal' },
)

export type ReportByDayGlobal = Static<typeof ReportByDayGlobalSchema>

export const ReportByDayResponseSchema = Type.Object(
  {
    currencyCode: BeezUPCommonCurrencyCodeSchema,
    days: Type.Array(ReportByDaySchema),
    globalPerformanceIndicators: ReportByDayGlobalSchema,
  },
  { ref: 'reportByDayResponse' },
)

export type ReportByDayResponse = Static<typeof ReportByDayResponseSchema>

export const ReportByDayPerStoreResponseSchema = Type.Record(
  Type.String(),
  ReportByDayResponseSchema,
  { ref: 'reportByDayPerStoreResponse', description: 'The key is the StoreId.' },
)

export type ReportByDayPerStoreResponse = Static<typeof ReportByDayPerStoreResponseSchema>

export const ReportByDayRequestSchema = Type.Object(
  {
    advancedFilters: Type.Optional(ReportAdvancedFiltersSchema),
    beginPeriodUtcDate: Type.String({
      format: 'date',
      description: 'The begin date of the period for the report',
      examples: ['2006-11-20T00:00:00Z'],
    }),
    catalogCategoryId: Type.Optional(BeezUPCommonCatalogCategoryIdSchema),
    channelIds: Type.Optional(
      Type.Array(BeezUPCommonChannelIdSchema, {
        description: 'Indicate the channel identifier list',
        examples: [['2dc136a7-0d3d-4cc9-a825-a28a42c53e28']],
      }),
    ),
    endPeriodUtcDate: Type.String({
      format: 'date',
      description: 'The end date of the period for the report',
      examples: ['2006-12-20T00:00:00Z'],
    }),
    productId: Type.Optional(BeezUPCommonProductIdSchema),
  },
  { ref: 'reportByDayRequest' },
)

export type ReportByDayRequest = Static<typeof ReportByDayRequestSchema>

export const ReportByProductAllChannelsLinksSchema = Type.Object(
  {
    disableProductForAllChannels: LinksOptimiseByProductLinkSchema,
    enableProductForAllChannels: LinksOptimiseByProductLinkSchema,
  },
  { ref: 'reportByProductAllChannelsLinks' },
)

export type ReportByProductAllChannelsLinks = Static<typeof ReportByProductAllChannelsLinksSchema>

export const ReportByProductOneChannelLinksSchema = Type.Object(
  {
    disableProductForOneChannel: LinksOptimiseByProductLinkSchema,
    enableProductForOneChannel: LinksOptimiseByProductLinkSchema,
    productInfo: LinksGetChannelCatalogProductInfoLinkSchema,
  },
  {
    ref: 'reportByProductOneChannelLinks',
    description:
      'If the report concerned one product for one channel the channel catalog product info will give you all you need to enable or disable the product.',
  },
)

export type ReportByProductOneChannelLinks = Static<typeof ReportByProductOneChannelLinksSchema>

export const ReportByProductLinksSchema = Type.Object(
  {
    allChannelsLinks: Type.Optional(ReportByProductAllChannelsLinksSchema),
    oneChannelLinks: Type.Optional(ReportByProductOneChannelLinksSchema),
  },
  {
    ref: 'reportByProductLinks',
    description: 'Depending if the report concerned multiple channels or one channel.',
  },
)

export type ReportByProductLinks = Static<typeof ReportByProductLinksSchema>

export const ReportByProductSchema = Type.Object(
  {
    channelCount: Type.Integer({
      description: 'The channel count where this product can be enabled',
      examples: ['2'],
    }),
    clickCount: Type.Integer({
      description: 'The click count for this product',
      examples: ['1234'],
    }),
    cost: Type.Number({ description: 'The cost for this product', examples: ['101.42'] }),
    enabledOnChannelCount: Type.Integer({
      description: 'The count of channel where this product is enabled',
      examples: ['1'],
    }),
    links: ReportByProductLinksSchema,
    margin: Type.Optional(
      Type.Number({ description: 'The margin for this product', examples: ['50.0'] }),
    ),
    orderCount: Type.Integer({
      description: 'The order count for this product',
      examples: ['234'],
    }),
    performanceIndicator: Type.Number({
      description:
        'The performance indicator based on the performance indicator formula indicated in the request for this product',
      examples: ['10.12'],
    }),
    product: BeezUPCommonProductBasicInfoSchema,
    roi: Type.Optional(
      Type.Number({
        description: 'The Return On Investment for this product',
        examples: ['42.01'],
      }),
    ),
    soldProductCount: Type.Integer({
      description: 'The product sold count count for this product',
      examples: ['2'],
    }),
    totalSales: Type.Number({
      description: 'The total sales for this product',
      examples: ['234.42'],
    }),
  },
  { ref: 'reportByProduct' },
)

export type ReportByProduct = Static<typeof ReportByProductSchema>

export const ReportByProductRequestSchema = Type.Intersect(
  [
    OrderedReportFilterCommonParametersSchema,
    PaginationRequestParametersSchema,
    Type.Object({
      analyticsProductColumnFilters: Type.Optional(AnalyticsProductColumnFiltersSchema),
      productColumnsToDisplay: Type.Optional(ProductColumnsToDisplaySchema),
      productState: ProductStateFilterSchema,
      beginPeriodUtcDate: Type.Unknown(),
      endPeriodUtcDate: Type.Unknown(),
      advancedFilters: Type.Unknown(),
    }),
  ],
  { ref: 'reportByProductRequest' },
)

export type ReportByProductRequest = Static<typeof ReportByProductRequestSchema>

export const ReportByProductResponseLinksSchema = ReportByCommonResponseLinksSchema

export type ReportByProductResponseLinks = Static<typeof ReportByProductResponseLinksSchema>

export const ReportByProductResponseSchema = Type.Object(
  {
    currencyCode: BeezUPCommonCurrencyCodeSchema,
    links: ReportByProductResponseLinksSchema,
    paginationResult: BeezUPCommonPaginationResultSchema,
    products: Type.Array(ReportByProductSchema),
  },
  { ref: 'reportByProductResponse' },
)

export type ReportByProductResponse = Static<typeof ReportByProductResponseSchema>

export const ReportFilterLinksSchema = Type.Object(
  {
    delete: Type.Optional(LinksDeleteReportFilterLinkSchema),
    save: Type.Optional(LinksSaveReportFilterLinkSchema),
    self: Type.Optional(LinksGetReportFilterLinkSchema),
  },
  {
    ref: 'reportFilterLinks',
    description: 'Indicates the actions you can do on this report filter',
  },
)

export type ReportFilterLinks = Static<typeof ReportFilterLinksSchema>

export const ReportFilterParametersSchema = Type.Intersect(
  [
    ReportFilterCommonParametersSchema,
    Type.Object({
      analyticsProductColumnFilters: Type.Optional(AnalyticsProductColumnFiltersSchema),
      productColumnsToDisplay: Type.Optional(ProductColumnsToDisplaySchema),
      productState: Type.Optional(ProductStateFilterSchema),
      reportType: ReportTypeSchema,
      beginPeriodUtcDate: Type.Unknown(),
      endPeriodUtcDate: Type.Unknown(),
      advancedFilters: Type.Unknown(),
    }),
  ],
  { ref: 'reportFilterParameters' },
)

export type ReportFilterParameters = Static<typeof ReportFilterParametersSchema>

export const ReportFilterSchema = Type.Object(
  {
    links: Type.Optional(ReportFilterLinksSchema),
    parameters: ReportFilterParametersSchema,
    reportFilterId: Type.String({
      description: 'Report filter identifier',
      examples: ['fb19c53c-2f63-4262-9d94-2d7faa500acd'],
    }),
    reportFilterName: Type.String({
      description: 'Report filter name',
      examples: ['My report filter'],
    }),
  },
  { ref: 'reportFilter' },
)

export type ReportFilter = Static<typeof ReportFilterSchema>

export const ReportFilterHeaderLinksSchema = Type.Object(
  { self: LinksGetReportFilterLinkSchema },
  { ref: 'reportFilterHeaderLinks' },
)

export type ReportFilterHeaderLinks = Static<typeof ReportFilterHeaderLinksSchema>

export const ReportFilterHeaderSchema = Type.Object(
  {
    links: ReportFilterHeaderLinksSchema,
    reportFilterId: Type.String({
      description: 'Report filter identifier',
      examples: ['fb19c53c-2f63-4262-9d94-2d7faa500acd'],
    }),
    reportFilterName: Type.String({
      description: 'Report filter name',
      examples: ['My report filter'],
    }),
    reportType: ReportTypeSchema,
  },
  { ref: 'reportFilterHeader' },
)

export type ReportFilterHeader = Static<typeof ReportFilterHeaderSchema>

export const ReportFiltersLinksSchema = Type.Object(
  { save: LinksSaveReportFilterLinkSchema, self: LinksGetReportFiltersLinkSchema },
  { ref: 'reportFiltersLinks' },
)

export type ReportFiltersLinks = Static<typeof ReportFiltersLinksSchema>

export const ReportFilterListSchema = Type.Object(
  { links: ReportFiltersLinksSchema, reportFilters: Type.Array(ReportFilterHeaderSchema) },
  { ref: 'reportFilterList' },
)

export type ReportFilterList = Static<typeof ReportFilterListSchema>

export const RuleLastExecutionStatusSchema = Type.Union(
  [
    Type.Literal('InProgress'),
    Type.Literal('Succeeded'),
    Type.Literal('Failed'),
    Type.Literal('Unknown'),
  ],
  {
    ref: 'ruleLastExecutionStatus',
    description: 'The status of the last execution',
    examples: ['Succeeded'],
  },
)

export type RuleLastExecutionStatus = Static<typeof RuleLastExecutionStatusSchema>

export const RuleLinksSchema = Type.Object(
  {
    delete: Type.Optional(LinksDeleteRuleLinkSchema),
    disable: Type.Optional(LinksDisableRuleLinkSchema),
    enable: Type.Optional(LinksEnableRuleLinkSchema),
    movedown: Type.Optional(LinksMoveDownRuleLinkSchema),
    moveup: Type.Optional(LinksMoveUpRuleLinkSchema),
    reportFilter: Type.Optional(LinksGetReportFilterLinkSchema),
    run: Type.Optional(LinksRunRuleLinkSchema),
    self: LinksGetRuleLinkSchema,
    update: Type.Optional(LinksUpdateRuleLinkSchema),
  },
  { ref: 'ruleLinks', description: 'Links to retrieve/action on other entities' },
)

export type RuleLinks = Static<typeof RuleLinksSchema>

export const RuleSchema = Type.Object(
  {
    actionName: OptimisationActionNameSchema,
    enabled: Type.Boolean({ description: 'Is the rule enabled', examples: ['true'] }),
    lastExecutionStatus: Type.Optional(RuleLastExecutionStatusSchema),
    lastExecutionUtcDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The utc date of the last execution',
        examples: ['2016-08-29T09:12:33.001Z'],
      }),
    ),
    links: RuleLinksSchema,
    position: Type.Integer({ description: 'Rule execution position', examples: ['1'] }),
    reportFilterId: Type.String({
      description: 'Report filter identifier linked to the rule',
      examples: ['fb19c53c-2f63-4262-9d94-2d7faa500acd'],
    }),
    ruleId: Type.String({
      description: 'The identifier of the rule',
      examples: ['c38006b4-29d0-4b8a-978b-701a0b12d5a8'],
    }),
    ruleName: Type.String({ description: 'The name of the rule', examples: ['My Rule'] }),
    validityEndUtcDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Rule validity end utc date',
        examples: ['3016-08-29T09:12:33.001Z'],
      }),
    ),
    validityStartUtcDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Rule validity start utc date',
        examples: ['2016-08-29T09:12:33.001Z'],
      }),
    ),
  },
  { ref: 'rule' },
)

export type Rule = Static<typeof RuleSchema>

export const RuleExecutionReportingErrorTypeSchema = Type.Union(
  [Type.Literal('ChannelNotPresent'), Type.Literal('StoreIsInSystemBlockState')],
  {
    ref: 'ruleExecutionReportingErrorType',
    description: 'The error type for this execution if any',
    examples: ['ChannelNotPresent'],
  },
)

export type RuleExecutionReportingErrorType = Static<typeof RuleExecutionReportingErrorTypeSchema>

export const RuleExecutionReportingExecutionSourceSchema = Type.Union(
  [Type.Literal('Scheduler'), Type.Literal('User')],
  {
    ref: 'ruleExecutionReportingExecutionSource',
    description: 'The requestor type for the execution of the rule',
    examples: ['User'],
  },
)

export type RuleExecutionReportingExecutionSource = Static<
  typeof RuleExecutionReportingExecutionSourceSchema
>

export const RuleExecutionReportingLinksSchema = Type.Object(
  { rule: Type.Optional(LinksGetRuleLinkSchema) },
  {
    ref: 'ruleExecutionReportingLinks',
    description: 'Links to retrieve/action on this rule execution',
  },
)

export type RuleExecutionReportingLinks = Static<typeof RuleExecutionReportingLinksSchema>

export const RuleExecutionReportingStatusSchema = Type.Union(
  [
    Type.Literal('InProgress'),
    Type.Literal('Succeeded'),
    Type.Literal('AlreadyInProgress'),
    Type.Literal('Aborted'),
    Type.Literal('Failed'),
    Type.Literal('Unknown'),
  ],
  {
    ref: 'ruleExecutionReportingStatus',
    description: 'The status of the execution of the rule',
    examples: ['Succeeded'],
  },
)

export type RuleExecutionReportingStatus = Static<typeof RuleExecutionReportingStatusSchema>

export const RuleExecutionReportingSchema = Type.Object(
  {
    activeAffectedProductCount: Type.Optional(
      Type.Integer({ description: 'The count of affected active products', examples: ['1'] }),
    ),
    affectedChannelCount: Type.Optional(
      Type.Integer({
        description: 'The count of affected Channels across all products',
        examples: ['1'],
      }),
    ),
    affectedProductCount: Type.Optional(
      Type.Integer({
        description: 'The count of affected products, active or not',
        examples: ['1'],
      }),
    ),
    completedUtcDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The completed utc date of the execution of the rule',
        examples: ['2016-08-29T09:12:33.001Z'],
      }),
    ),
    errorType: Type.Optional(RuleExecutionReportingErrorTypeSchema),
    executionSource: RuleExecutionReportingExecutionSourceSchema,
    links: Type.Optional(RuleExecutionReportingLinksSchema),
    optimisationActionName: Type.Optional(OptimisationActionNameSchema),
    reportUrl: Type.Optional(
      Type.String({
        description: 'The url for the excel report for this execution',
        examples: ['http://www.google.com'],
      }),
    ),
    ruleId: Type.String({
      description: 'The rule identifier',
      examples: ['fd9a23a1-569b-40af-af91-f7275a57bf89'],
    }),
    ruleName: Type.String({ description: 'The name of the rule', examples: ['toto'] }),
    startedUtcDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The start utc date of the execution of the rule',
        examples: ['2016-08-29T09:12:33.001Z'],
      }),
    ),
    status: RuleExecutionReportingStatusSchema,
    userId: Type.Optional(
      Type.String({
        description: 'The userId that executed the rule if any',
        examples: ['e8289350-69f8-45a6-b0ca-b641c83e0422'],
      }),
    ),
  },
  { ref: 'ruleExecutionReporting' },
)

export type RuleExecutionReporting = Static<typeof RuleExecutionReportingSchema>

export const RuleExecutionReportingsSchema = Type.Object(
  {
    executions: Type.Optional(
      Type.Array(RuleExecutionReportingSchema, { description: 'The rules executions history' }),
    ),
    paginationResult: Type.Optional(BeezUPCommonPaginationResultSchema),
  },
  { ref: 'ruleExecutionReportings' },
)

export type RuleExecutionReportings = Static<typeof RuleExecutionReportingsSchema>

export const RuleListLinksSchema = Type.Object(
  {
    create: LinksCreateRuleLinkSchema,
    history: LinksGetRulesExecutionsLinkSchema,
    run: LinksRunRulesLinkSchema,
    self: LinksGetRulesLinkSchema,
  },
  {
    ref: 'ruleListLinks',
    description: 'Links to know if the user can create a rule or run all rules',
  },
)

export type RuleListLinks = Static<typeof RuleListLinksSchema>

export const RuleListSchema = Type.Object(
  { links: RuleListLinksSchema, rules: Type.Array(RuleSchema, { description: 'Rule list' }) },
  { ref: 'ruleList' },
)

export type RuleList = Static<typeof RuleListSchema>

export const SaveReportFilterRequestSchema = Type.Object(
  {
    parameters: ReportFilterParametersSchema,
    reportFilterName: Type.String({
      description: 'Report filter name',
      examples: ['My report filter'],
    }),
  },
  { ref: 'saveReportFilterRequest' },
)

export type SaveReportFilterRequest = Static<typeof SaveReportFilterRequestSchema>

export const StoreAlertPropertySchema = Type.Object(
  { propertyId: AlertPropertyIdSchema, propertyValue: AlertPropertyValueSchema },
  { ref: 'storeAlertProperty' },
)

export type StoreAlertProperty = Static<typeof StoreAlertPropertySchema>

export const SaveStoreAlertRequestSchema = Type.Object(
  {
    enabled: AlertEnabledSchema,
    properties: Type.Optional(
      Type.Array(StoreAlertPropertySchema, {
        description: 'Properties to configure the alert',
        examples: [[{ propertyId: '2', propertyValue: '3' }]],
      }),
    ),
  },
  { ref: 'saveStoreAlertRequest' },
)

export type SaveStoreAlertRequest = Static<typeof SaveStoreAlertRequestSchema>

export const SaveStoreAlertsRequestSchema = Type.Record(
  Type.String(),
  SaveStoreAlertRequestSchema,
  { ref: 'saveStoreAlertsRequest', description: 'The key is the alert identifier (alertId)' },
)

export type SaveStoreAlertsRequest = Static<typeof SaveStoreAlertsRequestSchema>

export const ScheduleAutoImportRequestSchema = Type.Object(
  {
    localTimeZoneName: Type.Optional(
      Type.String({
        description: 'If null the local time zone name will be "Romance Standard Time"',
        examples: ['Romance Standard Time'],
        default: 'Romance Standard Time',
      }),
    ),
    schedules: Type.Array(
      Type.String({
        pattern:
          '(00:1[5-9])|(00:[2-5][0-9])|(0[1-9]:[0-5][0-9])|(1[0-9]:[0-5][0-9])|(2[0-3]:[0-5][0-9])',
      }),
      {
        minItems: 1,
        uniqueItems: true,
        description:
          'Indicate the time span you want to import your catalog. (i.e. "21:00:00" to import your catalog at 9PM)',
        examples: [['21:00:00', '23:00:00', '08:30:00']],
      },
    ),
  },
  {
    ref: 'scheduleAutoImportRequest',
    description: 'The message request to schedule the auto import',
  },
)

export type ScheduleAutoImportRequest = Static<typeof ScheduleAutoImportRequestSchema>

export const SetChannelCatalogMarketplaceSettingsRequestSchema = Type.Object(
  { settings: ChannelCatalogMarketplaceSettingArraySchema },
  {
    ref: 'setChannelCatalogMarketplaceSettingsRequest',
    description: 'The channel catalog marketplace settings to save',
  },
)

export type SetChannelCatalogMarketplaceSettingsRequest = Static<
  typeof SetChannelCatalogMarketplaceSettingsRequestSchema
>

export const SetMerchantOrderInfoListRequestItemSchema = Type.Intersect(
  [
    OrderIdentifierSchema,
    Type.Object({
      order_MerchantOrderId: OrderMerchantOrderIdSchema,
      marketplaceTechnicalCode: Type.Unknown(),
      accountId: Type.Unknown(),
      beezUPOrderId: Type.Unknown(),
    }),
  ],
  { ref: 'setMerchantOrderInfoListRequestItem' },
)

export type SetMerchantOrderInfoListRequestItem = Static<
  typeof SetMerchantOrderInfoListRequestItemSchema
>

export const SetMerchantOrderInfoListRequestSchema = Type.Object(
  {
    order_MerchantECommerceSoftwareName: OrderMerchantECommerceSoftwareNameSchema,
    order_MerchantECommerceSoftwareVersion: OrderMerchantECommerceSoftwareVersionSchema,
    orders: Type.Array(SetMerchantOrderInfoListRequestItemSchema, {
      minItems: 1,
      maxItems: 100,
      uniqueItems: true,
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
  },
  { ref: 'setMerchantOrderInfoListRequest' },
)

export type SetMerchantOrderInfoListRequest = Static<typeof SetMerchantOrderInfoListRequestSchema>

export const SetMerchantOrderInfoRequestSchema = Type.Object(
  {
    order_MerchantECommerceSoftwareName: OrderMerchantECommerceSoftwareNameSchema,
    order_MerchantECommerceSoftwareVersion: OrderMerchantECommerceSoftwareVersionSchema,
    order_MerchantOrderId: OrderMerchantOrderIdSchema,
  },
  { ref: 'setMerchantOrderInfoRequest' },
)

export type SetMerchantOrderInfoRequest = Static<typeof SetMerchantOrderInfoRequestSchema>

export const StandardOfferLinksSchema = Type.Object(
  { getOffer: Type.Optional(LinksGetOfferLinkSchema) },
  { ref: 'standardOfferLinks' },
)

export type StandardOfferLinks = Static<typeof StandardOfferLinksSchema>

export const StandardOfferSchema = Type.Object(
  {
    additionalClickPrice: Type.Optional(
      Type.Number({ description: 'The additional click price', examples: ['0.1234'] }),
    ),
    currencyCode: Type.Optional(BeezUPCommonCurrencyCodeSchema),
    fixedPrice: Type.Optional(
      Type.Number({ description: 'The fixed price of the offer', examples: ['101.42'] }),
    ),
    functionalities: Type.Optional(
      Type.Array(OfferFunctionalitySchema, {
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
    includedClick: Type.Optional(
      Type.Integer({ description: 'The included click', examples: ['1200'] }),
    ),
    isMostPopular: Type.Optional(
      Type.Boolean({
        description: 'UI purpose. Is the offer is the most popular',
        examples: ['true'],
      }),
    ),
    isOldOffer: Type.Optional(
      Type.Boolean({ description: 'Is an old offer', examples: ['false'] }),
    ),
    links: StandardOfferLinksSchema,
    name: Type.String({ description: 'The offer name', examples: ['Wonder offer'] }),
    offerId: Type.Integer({ description: 'The offer Id', examples: ['1234'] }),
    position: Type.Optional(
      Type.Integer({ description: 'UI purpose. The position of the offer', examples: ['1'] }),
    ),
  },
  { ref: 'standardOffer' },
)

export type StandardOffer = Static<typeof StandardOfferSchema>

export const StandardOffersLinksSchema = Type.Object(
  { self: LinksGetStandardOffersLinkSchema },
  { ref: 'standardOffersLinks' },
)

export type StandardOffersLinks = Static<typeof StandardOffersLinksSchema>

export const StandardOffersSchema = Type.Object(
  {
    functionalities: Type.Array(FunctionalitySchema, {
      description: 'All functionalities...',
      examples: [[{ code: 'MARKETMANA', order: '1' }]],
    }),
    links: StandardOffersLinksSchema,
    offers: Type.Array(StandardOfferSchema, {
      description: 'All standard offers',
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
  },
  { ref: 'standardOffers' },
)

export type StandardOffers = Static<typeof StandardOffersSchema>

export const StartManualImportRequestSchema = Type.Object(
  {
    duplicateProductSkuConfiguration: Type.Optional(DuplicateProductValueConfigurationSchema),
    input: InputConfigurationSchema,
  },
  {
    ref: 'startManualImportRequest',
    description:
      'The message request start a manual importation process. Indicate the way to handle duplicate product. Can be null if you want to reuse the configuration of the previous importation succeed.',
  },
)

export type StartManualImportRequest = Static<typeof StartManualImportRequestSchema>

export const StoreLinksSchema = Type.Object(
  {
    deleteStore: Type.Optional(LinksDeleteStoreLinkSchema),
    self: Type.Optional(LinksGetStoreLinkSchema),
    share: Type.Optional(LinksShareStoreLinkSchema),
    shares: Type.Optional(LinksGetStoreSharesLinkSchema),
    updateStore: Type.Optional(LinksUpdateStoreLinkSchema),
  },
  { ref: 'storeLinks', description: 'The action links for this store' },
)

export type StoreLinks = Static<typeof StoreLinksSchema>

export const StoreStatusSchema = Type.Union(
  [Type.Literal('Active'), Type.Literal('SystemBlocked'), Type.Literal('UserBlocked')],
  {
    ref: 'storeStatus',
    description:
      'The store status\n* Active:  When the store is active\n* SystemBlocked:  When the store is blocked by the system\n* UserBlocked: When the store is blocked on GO not on the system\n',
    examples: ['Active'],
  },
)

export type StoreStatus = Static<typeof StoreStatusSchema>

export const StoreUserRoleSchema = Type.Union([Type.Literal('Owner'), Type.Literal('User')], {
  ref: 'storeUserRole',
  description:
    'Indicates the role can have a user on a store.\n* Owner: Indicates that you are the owner of this store\n* User: Indicates that you are a simple user on this store\n',
  examples: ['User'],
})

export type StoreUserRole = Static<typeof StoreUserRoleSchema>

export const StoreSchema = Type.Object(
  {
    countryIsoCodeAlpha3: StoreCountryIsoCodeAlpha3Schema,
    creationUtcDate: Type.String({
      format: 'date-time',
      description: 'The creation date of the store',
      examples: ['2017-04-01T22:30:00Z'],
    }),
    currencyCode: BeezUPCommonCurrencyCodeSchema,
    goVersion: Type.Integer({ description: 'The version of GO to use', examples: ['2'] }),
    isTest: Type.Boolean({ description: 'Is the store a test or a production store' }),
    links: StoreLinksSchema,
    name: StoreNameSchema,
    offerId: OfferIdSchema,
    offerName: Type.String({ description: 'The offer Name', examples: ['Premium'] }),
    ownerUserId: Type.String({
      description: 'The user id of the owner of the store',
      examples: ['00000000-0000-0000-0000-000000000000'],
    }),
    sectors: StoreSectorsSchema,
    shareCount: Type.Integer({
      description: 'The share count related to this store',
      examples: ['5'],
    }),
    status: StoreStatusSchema,
    storeId: BeezUPCommonStoreIdSchema,
    url: StoreUrlSchema,
    userRole: StoreUserRoleSchema,
  },
  { ref: 'store' },
)

export type Store = Static<typeof StoreSchema>

export const StoreAlertLinksSchema = Type.Object(
  { save: Type.Optional(LinksSaveStoreAlertsLinkSchema) },
  { ref: 'storeAlertLinks', description: 'The different actions you can make on this alert' },
)

export type StoreAlertLinks = Static<typeof StoreAlertLinksSchema>

export const StoreAlertPropertyInfoSchema = Type.Intersect(
  [
    StoreAlertPropertySchema,
    Type.Object({
      propertyName: Type.String({
        description: 'The property name of the alert',
        examples: ['NbDays'],
      }),
      propertyValidationExpression: Type.Optional(
        Type.String({
          description: 'The regular expression related to the alert property',
          examples: ['\\b0*([1-9]|[12][0-9]|30)\\b'],
        }),
      ),
      propertyId: Type.Unknown(),
      propertyValue: Type.Unknown(),
    }),
  ],
  { ref: 'storeAlertPropertyInfo' },
)

export type StoreAlertPropertyInfo = Static<typeof StoreAlertPropertyInfoSchema>

export const StoreAlertSchema = Type.Object(
  {
    alertId: AlertIdSchema,
    alertName: AlertNameSchema,
    enabled: AlertEnabledSchema,
    links: StoreAlertLinksSchema,
    properties: Type.Optional(
      Type.Array(StoreAlertPropertyInfoSchema, {
        description: 'The current configuration properties of the alert',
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
  },
  { ref: 'storeAlert' },
)

export type StoreAlert = Static<typeof StoreAlertSchema>

export const StoreAlertsSchema = Type.Object(
  {
    alerts: Type.Optional(
      Type.Array(StoreAlertSchema, {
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
  },
  { ref: 'storeAlerts' },
)

export type StoreAlerts = Static<typeof StoreAlertsSchema>

export const StoreIdSchema = Type.String({ ref: 'storeId', description: 'The store identifier' })

export type StoreId = Static<typeof StoreIdSchema>

export const StoreListLinksSchema = Type.Object(
  {
    createStore: Type.Optional(LinksCreateStoreLinkSchema),
    self: Type.Optional(LinksGetStoresLinkSchema),
  },
  { ref: 'storeListLinks', description: 'The action links you can do globally on stores' },
)

export type StoreListLinks = Static<typeof StoreListLinksSchema>

export const StoreListSchema = Type.Object(
  { links: StoreListLinksSchema, stores: Type.Array(StoreSchema) },
  { ref: 'storeList' },
)

export type StoreList = Static<typeof StoreListSchema>

export const StoreShareLinksSchema = Type.Object(
  { deleteShare: Type.Optional(LinksDeleteStoreShareLinkSchema) },
  { ref: 'storeShareLinks', description: 'The different actions you can make on this store share' },
)

export type StoreShareLinks = Static<typeof StoreShareLinksSchema>

export const StoreShareSchema = Type.Object(
  { links: StoreShareLinksSchema, userId: BeezUPCommonUserIdSchema, userRole: StoreUserRoleSchema },
  { ref: 'storeShare' },
)

export type StoreShare = Static<typeof StoreShareSchema>

export const StoreSharesLinksSchema = Type.Object(
  {
    self: Type.Optional(LinksGetStoreSharesLinkSchema),
    share: Type.Optional(LinksShareStoreLinkSchema),
  },
  { ref: 'storeSharesLinks' },
)

export type StoreSharesLinks = Static<typeof StoreSharesLinksSchema>

export const StoreSharesSchema = Type.Object(
  { links: StoreSharesLinksSchema, shares: Type.Array(StoreShareSchema) },
  { ref: 'storeShares' },
)

export type StoreShares = Static<typeof StoreSharesSchema>

export const StoreTrackingStatusSchema = Type.Object(
  {
    clickSynchronizationUtcDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The utc date of the latest synchronized click',
        examples: ['2016-08-29T09:12:33.001Z'],
      }),
    ),
    marketplaceOrderSynchonizationUtcDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The utc date of the latest synchronized marketplace order',
        examples: ['2016-08-29T09:12:33.001Z'],
      }),
    ),
    orderSynchonizationUtcDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The utc date of the latest synchronized order',
        examples: ['2016-08-29T09:12:33.001Z'],
      }),
    ),
  },
  { ref: 'storeTrackingStatus' },
)

export type StoreTrackingStatus = Static<typeof StoreTrackingStatusSchema>

export const SubscriptionIdSchema = Type.String({
  ref: 'subscriptionId',
  description: 'The identifier of the subscription to the orders for a merchant',
})

export type SubscriptionId = Static<typeof SubscriptionIdSchema>

export const SubscriptionStatusSchema = Type.Union(
  [Type.Literal('active'), Type.Literal('inactive')],
  {
    ref: 'subscriptionStatus',
    description: 'The status of your subscription',
    examples: ['active'],
  },
)

export type SubscriptionStatus = Static<typeof SubscriptionStatusSchema>

export const SubscriptionSchema = Type.Object(
  {
    consumerHealthStatus: Type.Optional(ConsumptionAvailabilityStatusSchema),
    consumerLastRequestSentUri: Type.Optional(HttpUrlSchema),
    consumerUnvailableSinceUtcDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'This date indicates since when the subscription consumer is unavailable',
      }),
    ),
    id: SubscriptionIdSchema,
    lastErrorMessage: Type.Optional(ErrorResponseMessageSchema),
    lastOrderPushedModificationUtcDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'This modification date correspond to the last order pushed by your subscription consumer',
      }),
    ),
    lastRetryUtcDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'The last date we retry to send orders' }),
    ),
    lastSuccessfulOrderPushedUtcDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date of the last pushed order successfully received by your subscription consumer',
      }),
    ),
    maxRetryCount: Type.Optional(
      Type.Integer({
        description:
          'The maximum BeezUP will retry to push orders. When we the retry count will reach maximum retry count, the subscription will be deactivated.',
      }),
    ),
    merchantApplicationName: SubscriptionMerchantApplicationNameSchema,
    merchantApplicationVersion: SubscriptionMerchantApplicationVersionSchema,
    merchantEmailAlert: Type.Optional(EmailSchema),
    name: SubscriptionNameSchema,
    nextScheduledRetryUtcDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The next scheduled  date we retry to send orders',
      }),
    ),
    recoverBeginPeriodOrderLastModificationUtcDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Recover existing orders using the begin period order last modification date. If not set then you will receive new/updated orders in real-time.',
      }),
    ),
    recoverEndPeriodOrderLastModificationUtcDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Recover existing orders using the begin and the end period order last modification date.\nOtherwise, you will receive new/updated orders in real-time.\n',
      }),
    ),
    retryCount: Type.Optional(
      Type.Integer({
        description:
          'The retry count. When we the retry count will reach maximum retry count, the subscription will be deactivated.',
      }),
    ),
    status: SubscriptionStatusSchema,
    targetUrl: HttpUrlSchema,
  },
  { ref: 'subscription', description: 'The subscription definition' },
)

export type Subscription = Static<typeof SubscriptionSchema>

export const SubscriptionLinksSchema = Type.Object(
  {
    activate: Type.Optional(Link3Schema),
    deactivate: Type.Optional(Link3Schema),
    delete: Type.Optional(Link3Schema),
    reporting: Type.Optional(Link3Schema),
    retry: Type.Optional(Link3Schema),
  },
  { ref: 'subscriptionLinks' },
)

export type SubscriptionLinks = Static<typeof SubscriptionLinksSchema>

export const SubscriptionIndexSchema = Type.Intersect(
  [SubscriptionSchema, Type.Object({ links: Type.Optional(SubscriptionLinksSchema) })],
  { ref: 'subscriptionIndex' },
)

export type SubscriptionIndex = Static<typeof SubscriptionIndexSchema>

export const SubscriptionPushReportingSchema = Type.Object(
  {
    duration: Type.String({ description: 'The duration of the push operation' }),
    errorMessage: Type.Optional(ErrorResponseMessageSchema),
    eventId: MessageIdSchema,
    httpStatus: Type.Optional(
      Type.Integer({ description: 'The HTTP status received from the consumer' }),
    ),
    lastOrderModificationUtcDate: Type.String({
      format: 'date-time',
      description:
        'This modification date correspond to the last order pushed by your subscription consumer',
    }),
    maxRetryCount: Type.Optional(
      Type.Integer({
        description:
          'The maximum BeezUP will retry to push orders. When we the retry count will reach maximum retry count, the subscription will be deactivated.',
      }),
    ),
    nextScheduledRetryUtcDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The next scheduled  date we retry to send orders',
      }),
    ),
    orderCount: Type.Integer({ description: 'The order count sent' }),
    requestUri: Type.Optional(HttpUrlSchema),
    responseUri: Type.Optional(HttpUrlSchema),
    retryCount: Type.Optional(
      Type.Integer({
        description:
          'The retry count. When we the retry count will reach maximum retry count, the subscription will be deactivated.',
      }),
    ),
    subscriptionId: SubscriptionIdSchema,
    succeed: Type.Boolean({ description: 'Indicates if the push operation has succeed' }),
  },
  { ref: 'subscriptionPushReporting', description: 'The subscription push reporting' },
)

export type SubscriptionPushReporting = Static<typeof SubscriptionPushReportingSchema>

export const TerminateContractSchema = Type.Object(
  {
    contractTerminationReason: Type.Optional(ContractTerminationReasonSchema),
    contractTerminationReasonType: ContractTerminationReasonTypeSchema,
  },
  { ref: 'terminateContract', description: 'The contract termination info' },
)

export type TerminateContract = Static<typeof TerminateContractSchema>

export const TrackedClickSchema = Type.Object(
  {
    channel: BeezUPCommonChannelBasicInfoSchema,
    ipAddress: Type.String({
      description: 'The user IP address for the click',
      examples: ['127.0.0.1'],
    }),
    product: BeezUPCommonProductBasicInfoSchema,
    utcDate: Type.String({
      format: 'date-time',
      description: 'The utc date of the click',
      examples: ['2016-08-29T09:12:33.001Z'],
    }),
  },
  { ref: 'trackedClick' },
)

export type TrackedClick = Static<typeof TrackedClickSchema>

export const TrackedClicksSchema = Type.Object(
  { clicks: Type.Array(TrackedClickSchema) },
  { ref: 'trackedClicks' },
)

export type TrackedClicks = Static<typeof TrackedClicksSchema>

export const TrackedExternalOrderProductSchema = Type.Object(
  {
    margin: Type.Optional(
      Type.String({
        description:
          "The product's margin for the external order. This property is voluntarily a string because the value could be an invalid one",
        examples: ['9.66'],
      }),
    ),
    productActive: Type.Optional(
      Type.Boolean({
        description:
          "We tried to get the catalog product if it's still active based on the product SKU. This property can be null, if we cannot found the product. This is possible if the product is not referenced in the imported catalog.",
        examples: ['true'],
      }),
    ),
    productId: Type.Optional(
      Type.String({
        description:
          'We tried to get the catalog product identifier based on the product SKU. This property can be null, if we cannot found the product. This is possible if the product is not referenced in the imported catalog.',
        examples: ['6d469a54-8426-4855-abc2-9e062e2056b9'],
      }),
    ),
    productImageUrl: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'We tried to get the catalog product image Url based on the product SKU. This property can be null, if we cannot found the product. This is possible if the product is not referenced in the imported catalog.',
        examples: [
          'http://cdn3.sarenza.net/static/_img/productsV4/0000010744/MD_0000010744_29411_09.jpg?201308142051',
        ],
      }),
    ),
    productSku: Type.String({
      description: 'The product sku received for the external order',
      examples: ['something'],
    }),
    productTitle: Type.Optional(
      Type.String({
        description:
          'We tried to get the catalog product title based on the product SKU. This property can be null, if we cannot found the product. This is possible if the product is not referenced in the imported catalog.',
        examples: ['Something great'],
      }),
    ),
    quantity: Type.Optional(
      Type.String({
        description:
          'The quantity of this product for the external order. This property is voluntarily a string because the value could be an invalid one',
        examples: ['1.00'],
      }),
    ),
    unitPrice: Type.Optional(
      Type.String({
        description:
          "The product's unit price for the external order. This property is voluntarily a string because the value could be an invalid one.",
        examples: ['101.42'],
      }),
    ),
  },
  { ref: 'trackedExternalOrderProduct' },
)

export type TrackedExternalOrderProduct = Static<typeof TrackedExternalOrderProductSchema>

export const TrackedExternalOrderSchema = Type.Object(
  {
    currencyCode: BeezUPCommonCurrencyCodeSchema,
    merchantOrderId: Type.String({
      description: 'The merchant order identifier',
      examples: ['My_Order_Merchant_Id'],
    }),
    paymentValidated: Type.Boolean({
      description: 'Indicate if the payment of this external order has been validated or not',
      examples: ['false'],
    }),
    products: Type.Optional(
      Type.Array(TrackedExternalOrderProductSchema, {
        description: 'Can be null. The product list included in the external order',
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
    totalAmount: Type.Number({
      description: 'The total amount of the external order',
      examples: ['101.42'],
    }),
    utcDate: Type.String({
      format: 'date-time',
      description: 'The utc date of the external order',
      examples: ['2016-08-29T09:12:33.001Z'],
    }),
    visitorId: Type.Optional(
      Type.String({
        description: 'Can be null. The visitor identifier of the external order',
        examples: ['A_VISITOR_ID'],
      }),
    ),
  },
  { ref: 'trackedExternalOrder' },
)

export type TrackedExternalOrder = Static<typeof TrackedExternalOrderSchema>

export const TrackedExternalOrdersSchema = Type.Object(
  { externalOrders: Type.Array(TrackedExternalOrderSchema) },
  { ref: 'trackedExternalOrders' },
)

export type TrackedExternalOrders = Static<typeof TrackedExternalOrdersSchema>

export const TrackedOrderProductSchema = Type.Intersect(
  [
    BeezUPCommonProductBasicInfoSchema,
    Type.Object({
      margin: Type.Number({
        description: "The product's margin for the order",
        examples: ['9.66'],
      }),
      quantity: Type.Number({
        description: 'The quantity of this product for the order',
        examples: ['1.0'],
      }),
      unitPrice: Type.Number({
        description: "The product's unit price for the order",
        examples: ['101.42'],
      }),
      productId: Type.Unknown(),
      productSku: Type.Unknown(),
      productTitle: Type.Unknown(),
      productImageUrl: Type.Unknown(),
      productExists: Type.Unknown(),
    }),
  ],
  { ref: 'trackedOrderProduct' },
)

export type TrackedOrderProduct = Static<typeof TrackedOrderProductSchema>

export const TrackedOrderSchema = Type.Object(
  {
    channel: BeezUPCommonChannelBasicInfoSchema,
    currencyCode: BeezUPCommonCurrencyCodeSchema,
    merchantOrderId: Type.String({
      description: 'The merchant order identifier',
      examples: ['My_Merchant_Order_Id'],
    }),
    paymentValidated: Type.Boolean({
      description: 'Indicate if the payment of this order has been validated or not',
      examples: ['false'],
    }),
    products: Type.Array(TrackedOrderProductSchema, {
      description: 'The product list of this order',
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
    totalAmount: Type.Number({
      description: 'The total amount of the order',
      examples: ['101.42'],
    }),
    utcDate: Type.String({
      format: 'date-time',
      description: 'The utc date of the order',
      examples: ['2016-08-29T09:12:33.001Z'],
    }),
  },
  { ref: 'trackedOrder' },
)

export type TrackedOrder = Static<typeof TrackedOrderSchema>

export const TrackedOrdersSchema = Type.Object(
  { orders: Type.Array(TrackedOrderSchema) },
  { ref: 'trackedOrders' },
)

export type TrackedOrders = Static<typeof TrackedOrdersSchema>

export const TrackingStatusSchema = Type.Object(
  {
    clickSynchronizationUtcDate: Type.String({
      format: 'date-time',
      description: 'The utc date of the latest synchronized click',
      examples: ['2016-08-29T09:12:33.001Z'],
    }),
    marketplaceOrderSynchonizationUtcDate: Type.String({
      format: 'date-time',
      description: 'The utc date of the latest synchronized marketplace order',
      examples: ['2016-08-29T09:12:33.001Z'],
    }),
    orderSynchonizationUtcDate: Type.String({
      format: 'date-time',
      description: 'The utc date of the latest synchronized order',
      examples: ['2016-08-29T09:12:33.001Z'],
    }),
  },
  { ref: 'trackingStatus' },
)

export type TrackingStatus = Static<typeof TrackingStatusSchema>

export const UnmapCategoryRequestSchema = Type.Object(
  { catalogCategoryPath: BeezUPCommonCatalogCategoryPathSchema },
  {
    ref: 'unmapCategoryRequest',
    description: 'The request message to unmap a catalog category path to a channel category path',
  },
)

export type UnmapCategoryRequest = Static<typeof UnmapCategoryRequestSchema>

export const UpdateRuleRequestSchema = Type.Object(
  {
    endUtcDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Not required. The end validity utc date of the rule',
        examples: ['2016-08-29T09:12:33.001Z'],
      }),
    ),
    ruleName: Type.String({ description: 'The name of the rule', examples: ['My Rule Renamed'] }),
    startUtcDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Not required. The start validity utc date of the rule.',
        examples: ['2016-08-29T09:12:33.001Z'],
      }),
    ),
  },
  { ref: 'updateRuleRequest', description: 'This update will replace the following values.' },
)

export type UpdateRuleRequest = Static<typeof UpdateRuleRequestSchema>

export const UpdateStoreRequestSchema = Type.Object(
  { name: StoreNameSchema, sectors: StoreSectorsSchema, url: StoreUrlSchema },
  { ref: 'updateStoreRequest' },
)

export type UpdateStoreRequest = Static<typeof UpdateStoreRequestSchema>

export const UpgradeOfferRequiredSchema = Type.Object(
  { offerId: Type.Integer({ description: 'The offer identifier required', examples: ['9'] }) },
  {
    ref: 'upgradeOfferRequired',
    description: 'The message contains the offer identifier required to execute this operation',
  },
)

export type UpgradeOfferRequired = Static<typeof UpgradeOfferRequiredSchema>

export const UserFriendInfoSchema = Type.Object(
  {
    company: Type.String({
      description: "Your friend's user company name",
      examples: ['World company'],
    }),
    countryIsoCodeAlpha3: FriendCountryIsoCodeAlpha3Schema,
    email: FriendEmailSchema,
    firstName: Type.String({ description: "Your friend's user first name", examples: ['Bogart'] }),
    lastName: Type.String({ description: "Your friend's user last name", examples: ['Humphrey'] }),
    profilePictureUrl: Type.Optional(FriendProfilePictureUrlSchema),
    userId: Type.String({
      description: "Your friend's user id",
      examples: ['00c4a9d2-fc8e-4b3d-8e52-c4f276245bc1'],
    }),
    whatIDo: Type.Optional(
      Type.String({
        description: "Your friend's user occupation in his company",
        examples: ["I'm an actor..."],
      }),
    ),
  },
  { ref: 'userFriendInfo' },
)

export type UserFriendInfo = Static<typeof UserFriendInfoSchema>

export const UserIdSchema = Type.String({
  ref: 'userId',
  description: 'The user identifier',
  examples: ['8a7fbdec-9e71-472e-9974-27d5c1d57cf8'],
})

export type UserId = Static<typeof UserIdSchema>

export const UserListOfValuesResponseLinksSchema = Type.Object(
  { self: Type.Optional(LinksGetUserListOfValuesLinkSchema) },
  { ref: 'userListOfValuesResponseLinks' },
)

export type UserListOfValuesResponseLinks = Static<typeof UserListOfValuesResponseLinksSchema>

export const UserListOfValuesResponseSchema = Type.Object(
  {
    items: Type.Optional(Type.Array(BeezUPCommonListOfValueItemSchema)),
    links: Type.Optional(UserListOfValuesResponseLinksSchema),
  },
  { ref: 'userListOfValuesResponse' },
)

export type UserListOfValuesResponse = Static<typeof UserListOfValuesResponseSchema>

export const UserLovLinksSchema = Type.Record(Type.String(), LinksGetUserListOfValuesLinkSchema, {
  ref: 'userLovLinks',
  description: 'List of lov link. The key is the list name.',
})

export type UserLovLinks = Static<typeof UserLovLinksSchema>

export const UserLovIndexLinksSchema = Type.Object(
  { lists: Type.Optional(UserLovLinksSchema), self: Type.Optional(LinksGetUserLovIndexLinkSchema) },
  { ref: 'userLovIndexLinks' },
)

export type UserLovIndexLinks = Static<typeof UserLovIndexLinksSchema>

export const UserLovIndexSchema = Type.Object(
  { links: Type.Optional(UserLovIndexLinksSchema) },
  { ref: 'userLovIndex' },
)

export type UserLovIndex = Static<typeof UserLovIndexSchema>

export const ZendeskTokenSchema = Type.Object(
  {
    token: Type.Optional(
      Type.String({
        description: 'A JWT token build from your name and email to use on Zendesk',
        examples: [
          'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
        ],
      }),
    ),
  },
  { ref: 'zendeskToken', description: 'JWT token to access Zendesk restricted help center' },
)

export type ZendeskToken = Static<typeof ZendeskTokenSchema>

export const AcceptEncodingRequiredParameterParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String())),
)
export const AcceptLanguageParameterParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String())),
)
export const AccountIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AccountIdParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const BeezUPOrderIdParameterParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'uuid' })),
)
export const BeezUPOrderUUIDParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CatalogColumnIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ChangeOrderTypeParameterParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ChannelCatalogIdParameterParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ChannelIdParameterParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CustomColumnIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ExecutionIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ExportFormatInQueryGeneralParameterParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('xlsx'), Type.Literal('csv')])),
)
export const GroupIdParameterParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const IfMatchParameterParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const IfNoneMatchParameterParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const MarketplaceTechnicalCodeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const MarketplaceTechnicalCodeParameterParamsSchema = resolver(
  toStandardSchemaV1(Type.String()),
)
export const OptimisationActionNameGeneralParametersParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('reenable'), Type.Literal('disable')])),
)
export const PageNumberQueryStrngParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
        (value) => Number(value) >= 1,
        () => 'must be >= 1',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const PageSizeQueryStrngParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
          (value) => Number(value) >= 25,
          () => 'must be >= 25',
        ),
        (value) => Number(value) <= 100,
        () => 'must be <= 100',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const ProductIdParameterParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ProductSampleIndexParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
          (value) => Number(value) >= 0,
          () => 'must be >= 0',
        ),
        (value) => Number(value) <= 99,
        () => 'must be <= 99',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const ReportFilterIdOnlyGeneralParametersParamsSchema = resolver(
  toStandardSchemaV1(Type.String()),
)
export const RuleIdOnlyGeneralParametersParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const StoreIdOnlyGeneralParametersParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const StoreIdsParameterParamsSchema = resolver(toStandardSchemaV1(Type.Array(Type.String())))
export const SubscriptionIdPathParameterParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TestModeInQueryParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          default: 'false',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
    ),
  ),
)
export const UserNameInQueryParameterParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const ApiKeySecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}

export const OptimiseByCategoryRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Array(Type.String(), {
            minItems: 1,
            maxItems: 1,
            uniqueItems: true,
            examples: [['a2d38563-50f0-43f1-be2b-b16e7ec4f007']],
          }),
        ),
      ),
    },
  },
  description: 'The channel identifier list concerned by this optimisation',
}
export const ChangeOrderListRequestRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ChangeOrderListRequestSchema)) },
  },
  required: true,
}
export const ChangeOrderRequestRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ChangeOrderRequestSchema)) },
  },
}
export const ChangeUserColumnNameRequestRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ChangeUserColumnNameRequestSchema)) },
  },
  required: true,
}
export const ClearMerchantOrderInfoListRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ClearMerchantOrderInfoListRequestSchema)),
    },
  },
  required: true,
}
export const GetChannelCatalogProductInfoListRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetChannelCatalogProductInfoListRequestSchema)),
    },
  },
  description: 'The channel catalog product list filter',
  required: true,
}
export const MapBeezUPColumnRequestRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(MapBeezUPColumnRequestSchema)) },
  },
  required: true,
}
export const OrderInvoiceDesignSettingsRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(OrderInvoiceDesignSettingsSchema)) },
  },
  required: true,
}
export const OrderListRequestRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(OrderListRequestSchema)) } },
  required: true,
}
export const ReportByDayRequestRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ReportByDayRequestSchema)) },
  },
  required: true,
}
export const SetMerchantOrderInfoListRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(SetMerchantOrderInfoListRequestSchema)),
    },
  },
  required: true,
}
export const SetMerchantOrderInfoRequestRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(SetMerchantOrderInfoRequestSchema)) },
  },
  required: true,
}

export const _304NotModifiedResponse = {
  description:
    'The ETag sent in the http header If-None-Match did not change. So you are up to date !',
  headers: {
    ETag: {
      description:
        'ETag value to identify the current version of the resource\\\nFor more details go to this link: http://tools.ietf.org/html/rfc7232#section-2.3\n',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'Last-Modified': {
      description:
        'Last modification UTC date of the resource\\\nFor more details go to this link: https://tools.ietf.org/html/rfc7232#section-2.2\n',
      schema: resolver(toStandardSchemaV1(Type.String({ format: 'date-time' }))),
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
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const BadRequestResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
    },
  },
  description: 'Invalid request',
}
export const GeneralErrorResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
    },
  },
  description: 'Occurs when something goes wrong',
}
export const StoreNotFoundResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
    },
  },
  description: 'Store or resource not found',
}
export const GenerateBatchOrderInvoiceErrorResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Array(GenerateBatchOrderInvoiceErrorResponseItemSchema)),
      ),
    },
  },
  description: 'GenerateBatchOrderInvoiceErrorResponse',
}
export const ImportAlreadyInProgressResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ImportAlreadyInProgressResponseSchema)),
    },
  },
  description: 'A catalog importation is already in progress!',
}
export const ImportStartedResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(LinksImportationGetImportationMonitoringLinkSchema)),
    },
  },
  description: 'Catalog importation started',
  headers: {
    Location: {
      description: 'The location of the new resource to poll',
      schema: resolver(toStandardSchemaV1(Type.String())),
      'x-example':
        '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c',
    },
    'Retry-After': {
      description: 'The duration in second to wait before polling this resource',
      schema: resolver(toStandardSchemaV1(Type.Optional(Type.Integer({ minimum: 5, default: 5 })))),
      'x-example': '5',
    },
  },
}
export const OrderGenerateForbiddenResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseMessageSchema)) },
  },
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
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseMessageSchema)) },
  },
  description: 'Too many Requests. Please retry in a few seconds\n',
  'x-exceptions': ['OrderInvoiceTooManyRequestsException'],
}
export const OrderInvoiceConflictResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseMessageSchema)) },
  },
  description: 'The InvoiceNumber is already used\nThere is already an invoice for this order\n',
  'x-exceptions': ['OrderInvoiceNumberAlreadyUsedException', 'OrderAlreadyHasInvoiceException'],
}
export const OrderInvoiceDesignSettingsNotFoundResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseMessageSchema)) },
  },
  description: 'The order invoice design is not found\n',
  'x-exceptions': ['OrderInvoiceDesignSettingsNotFoundException'],
}
export const OrderInvoiceGeneralSettingsNotFoundResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseMessageSchema)) },
  },
  description: 'The order invoice general settings are not found\n',
  'x-exceptions': ['OrderInvoiceGeneralSettingsNotFoundException'],
}
export const OrderInvoiceNotFoundResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseMessageSchema)) },
  },
  description: 'The order invoice does not exist\n',
  'x-exceptions': ['OrderInvoiceNotFoundException'],
}
export const OrderNotFoundResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseMessageSchema)) },
  },
  description: 'The order cannot be retrieved\n',
  'x-exceptions': ['OrderNotFoundException'],
}
export const OrderSubscriptionTargetNotAvailableResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseMessageSchema)) },
  },
  description: 'The target url is not available',
  'x-exceptions': ['OrderSubscriptionTargetNotAvailableException'],
}
export const OwnerIdNotAuthorizedResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseMessageSchema)) },
  },
  description: 'The ownerId is not found or not authorized',
  'x-exceptions': ['UserNotOwnerException'],
}
export const ProcessingResponseResponse = {
  description:
    'The marketplace configuration related to this channel catalog is currently in progress. Please retry later.',
  headers: {
    'Retry-After': {
      description: 'Indicate the duration to before the next retry in second.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
      'x-example': '120',
    },
  },
}
export const RetryRejectedResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseMessageSchema)) },
  },
  description:
    'The subscription is deactivated or your subscription consumption availability status is available.',
  'x-exceptions': ['OrderSubscriptionRetryRejectedException'],
}
export const SaveOrderInvoiceDesignSettingsBadRequestResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseMessageSchema)) },
  },
  description: 'The design did not pass the validation\n',
  'x-exceptions': ['OrderInvoiceDesignSettingsValidationFailedException'],
}
export const SaveOrderInvoiceGeneralSettingsBadRequestResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseMessageSchema)) },
  },
  description: 'The settingsgeneral did not pass the validation\n',
  'x-exceptions': ['OrderInvoiceGeneralSettingsValidationFailedException'],
}
export const SubscriptionAlreadyExistsResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseMessageSchema)) },
  },
  description: 'The subscription id is already used.',
  'x-exceptions': ['OrderSubscriptionAlreadyExistsException'],
}
export const SubscriptionNotFoundResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseMessageSchema)) },
  },
  description: 'The subscription is not found',
  'x-exceptions': ['OrderSubscriptionNotFoundException'],
}
