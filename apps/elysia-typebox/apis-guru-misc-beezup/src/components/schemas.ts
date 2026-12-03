import { t } from 'elysia'

export const BeezUPCommonProductColumnFilterOperatorNameSchema = t.String({
  description: 'Indicate the operator you want to make on the columnId',
})

export const BeezUPCommonAdditionalProductFiltersValueSchema = t.Object(
  {
    operatorName: t.Optional(BeezUPCommonProductColumnFilterOperatorNameSchema),
    values: t.Optional(
      t.Array(t.String(), {
        example: ['My value'],
        description:
          'Must be null if the operator is "IsNull" or "IsNotNull".\nCan contains multiple value in case of "InList" operator. Otherwise a single value is expected.\n',
      }),
    ),
  },
  {
    example: {
      '672644c7-5bd0-4e25-88c1-1f732bda5e4c': { operatorName: 'GreaterTo', values: ['100'] },
    },
  },
)

export const BeezUPCommonAdditionalProductFiltersSchema = t.Record(
  t.String(),
  BeezUPCommonAdditionalProductFiltersValueSchema,
  {
    description:
      "Describe a filter on a product's column.\nThe key is the column identifier of your catalog or a custom column.\n",
  },
)

export const BeezUPCommonApiSettingsStatusSchema = t.UnionEnum(['warning', 'success', 'failed'], {
  example: 'success',
  default: undefined,
})

export const BeezUPCommonBeezUPColumnNameSchema = t.String({
  example: 'CategoryFirstLevel',
  description: 'The BeezUP column name',
})

export const BeezUPCommonCatalogCategoryFilterSchema = t.Object({
  categoryPath: t.Optional(
    t.Array(t.String(), {
      example: ['Maison', 'Chambre'],
      description: 'Indicates on which catalog category path you want to make the filter',
    }),
  ),
})

export const BeezUPCommonCatalogCategoryIdSchema = t.String({
  pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
  example: '81a058a6-0451-4b79-84ef-94c58d0ed4ac',
  description: 'The catalog category identifier',
})

export const BeezUPCommonCatalogCategoryPathSchema = t.Array(t.String(), {
  example: ['Vêtements', 'Femmes', 'Chaussures'],
  description: 'The catalog category path',
})

export const BeezUPCommonCatalogColumnIdSchema = t.String({
  pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
  example: 'bea7c21e-948b-4ac3-9ffd-4396e62c4163',
  description: 'The catalog column identifier (catalog or custom column)',
})

export const BeezUPCommonCatalogColumnUserNameSchema = t.String({
  example: 'My title',
  description: 'The catalog column named by the user (catalog or custom column)',
})

export const BeezUPCommonChannelIdSchema = t.String({
  pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
  example: '2dc136a7-0d3d-4cc9-a825-a28a42c53e28',
  description: 'The channel identifier',
})

export const BeezUPCommonHttpUrlSchema = t.String({
  pattern: '^(https?:\\/\\/)?([\\da-z\\.-]+)\\.([a-z\\.]{2,6})([\\/\\w \\.-]*)*\\/?$',
  example: 'http://www.mydomain.com',
  description:
    'The URL <a href="https://en.wikipedia.org/wiki/URL">https://en.wikipedia.org/wiki/URL</a>',
})

export const BeezUPCommonChannelNameSchema = t.String({
  example: 'Amazon FRA',
  description: 'The channel name',
})

export const BeezUPCommonChannelBasicInfoSchema = t.Object(
  {
    channelId: BeezUPCommonChannelIdSchema,
    channelImageUrl: BeezUPCommonHttpUrlSchema,
    channelName: BeezUPCommonChannelNameSchema,
  },
  { description: 'The basic info related to a channel' },
)

export const BeezUPCommonChannelCatalogIdSchema = t.String({
  pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
  example: '6d6b04de-406b-4539-8e7e-bf3e8da5dfb0',
  description: 'The channel catalog identifier',
})

export const BeezUPCommonChannelCategoryFilterSchema = t.Object({
  categoryPath: t.Optional(
    t.Array(t.String(), {
      example: ['Home', 'Bedroom'],
      description: 'Indicates on which channel category path you want to make the filter',
    }),
  ),
})

export const BeezUPCommonChannelCategoryIdSchema = t.String({
  pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
  example: '24f508da-a069-4467-b9d3-15baebe9bac7',
})

export const BeezUPCommonChannelCategoryPathSchema = t.Array(t.String(), {
  example: ['Clothing', 'Women', 'Shoes'],
  description: 'The channel category path',
})

export const BeezUPCommonChannelColumnIdSchema = t.String({
  pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
  example: '8a76f06a-fefc-4c0d-bcfe-b210f1482977',
  description: 'The channel column identifier',
})

export const BeezUPCommonChannelColumnNameSchema = t.String({
  example: 'NAME',
  description: 'The channel column name',
})

export const BeezUPCommonColumnDataTypeSchema = t.UnionEnum(
  [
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
  ],
  {
    example: 'String',
    description: 'Data type of the column, will be used for parsing and for consolidation proces',
    default: 'String',
  },
)

export const BeezUPCommonColumnImportanceSchema = t.UnionEnum(
  ['Required', 'Recommended', 'Optional'],
  { example: 'Required', description: 'Importance of the column', default: 'Optional' },
)

export const BeezUPCommonCountryIsoCodeAlpha3Schema = t.String({
  example: 'FRA',
  description:
    'The country iso code alpha 3 <a href="https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3">(ISO 3166-1_alpha-3)</a>',
})

export const BeezUPCommonCurrencyCodeSchema = t.String({
  example: 'EUR',
  description:
    'The currency code <a href="https://en.wikipedia.org/wiki/ISO_4217">(ISO 4217)</a>\n',
})

export const BeezUPCommonDocUrlSchema = t.String({
  format: 'uri',
  example: 'https://api-docs.beezup.com/#operation/EnableChannelCatalog',
  description: 'The documentation related to this operation.',
})

export const BeezUPCommonEmailSchema = t.String({
  format: 'email',
  pattern: '^([a-zA-Z0-9_\\-\\.]+)@([a-zA-Z0-9_\\-\\.]+)\\.([a-zA-Z]{2,5})$',
  example: 'paulsimon@mysupercompany.com',
  description: 'The email',
})

export const BeezUPCommonUserErrorMessageSchema = t.Object({
  arguments: t.Optional(
    t.Array(
      t.Object({
        name: t.String({
          example: 'currentCatalogImportationId',
          description: 'The key of the parameter',
        }),
        value: t.Object({}, { description: 'The value of the parameter. Depending to the type.' }),
      }),
      { description: 'a dictionary string/object' },
    ),
  ),
  code: t.String({
    example: 'CatalogImportationAlreadyInProgress(ExecutionId currentCatalogImportationId)',
    description: "the error code. The error code can be a pattern containing the argument's name",
  }),
  cultureName: t.Optional(
    t.String({
      example: 'en',
      description: 'If the error is translated, the culture name will be indicated',
    }),
  ),
  docUrl: t.Optional(BeezUPCommonDocUrlSchema),
  message: t.String({
    example: 'There is already an importation in progress: b24d0dd8-a561-478a-9b26-34f573f03527\n',
    description: 'The error message',
  }),
})

export const BeezUPCommonErrorResponseMessageSchema = t.Object({
  errors: t.Array(BeezUPCommonUserErrorMessageSchema, { uniqueItems: false }),
})

export const BeezUPCommonExceptionDetailSchema = t.Object({
  helpLink: t.Optional(t.String()),
  message: t.Optional(t.String()),
  stackTrace: t.Optional(t.String()),
  type: t.Optional(t.String()),
})

export const BeezUPCommonErrorSummarySchema = t.Object({
  errorArguments: t.Optional(t.Record(t.String(), t.String())),
  errorCode: t.Optional(t.String()),
  errorGuid: t.Optional(t.String({ format: 'uuid' })),
  errorMessage: t.Optional(t.String()),
  exceptionDetail: t.Optional(BeezUPCommonExceptionDetailSchema),
  objectName: t.Optional(t.String()),
  propertyName: t.Optional(t.String()),
  propertyValue: t.Optional(t.String()),
  source: t.Optional(t.String()),
  technicalErrorMessage: t.Optional(t.String()),
  utcDate: t.Optional(t.Date()),
})

export const BeezUPCommonHrefSchema = t.String({
  example: '/v2/marketplaces/orders/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}',
  description: 'Indicate the relative uri for this link',
})

export const BeezUPCommonHttpMethodSchema = t.UnionEnum(
  ['GET', 'POST', 'PATCH', 'DELETE', 'PUT', 'HEAD'],
  { example: 'GET', description: 'Indicate the http method to use on this link', default: 'GET' },
)

export const BeezUPCommonInfoSummarySchema = t.Object({
  informationArguments: t.Optional(t.Record(t.String(), t.String())),
  informationCode: t.Optional(t.String()),
  informationMessage: t.Optional(t.String()),
  objectName: t.Optional(t.String()),
  propertyName: t.Optional(t.String()),
  propertyValue: t.Optional(t.String()),
})

export const BeezUPCommonSuccessSummarySchema = t.Object({
  objectName: t.Optional(t.String()),
  propertyName: t.Optional(t.String()),
  propertyValue: t.Optional(t.String()),
  successArguments: t.Optional(t.Record(t.String(), t.String())),
  successCode: t.Optional(t.String()),
  successMessage: t.Optional(t.String()),
})

export const BeezUPCommonWarningSummarySchema = t.Object({
  technicalErrorMessage: t.Optional(t.String()),
  warningArguments: t.Optional(t.Record(t.String(), t.String())),
  warningCode: t.Optional(t.String()),
  warningMessage: t.Optional(t.String()),
})

export const BeezUPCommonInfoSummariesSchema = t.Object({
  errors: t.Optional(t.Array(BeezUPCommonErrorSummarySchema)),
  informations: t.Optional(t.Array(BeezUPCommonInfoSummarySchema)),
  successes: t.Optional(t.Array(BeezUPCommonSuccessSummarySchema)),
  warnings: t.Optional(t.Array(BeezUPCommonWarningSummarySchema)),
})

export const BeezUPCommonLOVLink3Schema = t.Object(
  {
    href: t.String({
      format: 'uri',
      example: '/v2/public/Go2CultureName',
      description: 'Indicate the uri to the list of value',
    }),
    method: t.Optional(BeezUPCommonHttpMethodSchema),
  },
  { description: 'Describe the way you have to follow to get access to the LOV' },
)

export const BeezUPCommonOperationIdSchema = t.String({
  example: 'GetOrder',
  description: 'The operationId to call.',
})

export const BeezUPCommonParameterInSchema = t.UnionEnum(['path', 'header', 'query', 'body'], {
  example: 'path',
  description:
    '* path: if the parameter must be pass in the path uri\n* header: if the parameter must be passed in http header\n* query: if the parameter must be passed in querystring\n* body: if the paramter must be passed in the body\n',
  default: undefined,
})

export const BeezUPCommonParameterTypeSchema = t.UnionEnum(
  ['string', 'integer', 'number', 'boolean', 'object', 'array', 'date', 'date-time'],
  { example: 'string', description: 'The value type of the parameter', default: 'string' },
)

export const BeezUPCommonLinkParameterProperty3Schema = t.Object({
  description: t.Optional(
    t.String({ example: 'the store identifier', description: 'description of the parameter' }),
  ),
  label: t.Optional(
    t.String({
      example: 'The translated label',
      description:
        'The label corresponding to the link parameter property. This label is automatically translated based on the Accept-Language http header.',
    }),
  ),
  lovLink: t.Optional(BeezUPCommonLOVLink3Schema),
  lovRequired: t.Optional(
    t.Boolean({
      example: 'true',
      description:
        "If true, you MUST use indicate a value from the list of values otherwise it's a freetext",
    }),
  ),
  required: t.Optional(t.Boolean({ example: 'true' })),
  schema: t.Optional(
    t.String({ example: 'orderListRequest', description: 'schema of the parameter' }),
  ),
  type: BeezUPCommonParameterTypeSchema,
  value: t.Optional(
    t.Object(
      {},
      { description: 'The value of the parameter. It can be an integer a string or an object.' },
    ),
  ),
})

export const BeezUPCommonLinkParameter3Schema = t.Object({
  description: t.Optional(
    t.String({ example: 'the store identifier', description: 'description of the parameter' }),
  ),
  in: BeezUPCommonParameterInSchema,
  label: t.Optional(
    t.String({
      example: 'The translated label',
      description:
        'The label corresponding to the link parameter. This label is automatically translated based on the Accept-Language http header.',
    }),
  ),
  lovLink: t.Optional(BeezUPCommonLOVLink3Schema),
  lovRequired: t.Optional(
    t.Boolean({
      example: 'true',
      description:
        "If true, you MUST indicate a value from the list of values otherwise it's a freetext",
    }),
  ),
  properties: t.Optional(
    t.Record(t.String(), BeezUPCommonLinkParameterProperty3Schema, {
      example: { shipOrder: { type: 'string' } },
      description:
        'If the parameter is an object with flexible properties (additionProperties/dictionary), we will describe the properties of the object.',
    }),
  ),
  required: t.Optional(t.Boolean({ example: 'true', default: 'false' })),
  schema: t.Optional(
    t.String({ example: 'orderListRequest', description: 'schema of the parameter' }),
  ),
  type: t.Optional(BeezUPCommonParameterTypeSchema),
  value: t.Optional(
    t.Object(
      {},
      { description: 'The value of the parameter. It can be an integer a string or an object.' },
    ),
  ),
})

export const BeezUPCommonLink3Schema = t.Object({
  allOptionalParamsProvided: t.Optional(
    t.Boolean({ description: 'indicates whether all optionals params have been provided' }),
  ),
  allRequiredParamsProvided: t.Optional(
    t.Boolean({ description: 'indicates whether all required params have been provided' }),
  ),
  description: t.Optional(
    t.String({ example: 'This is a description link', description: 'The description of the link' }),
  ),
  docUrl: t.Optional(BeezUPCommonDocUrlSchema),
  href: BeezUPCommonHrefSchema,
  info: t.Optional(BeezUPCommonInfoSummariesSchema),
  label: t.Optional(
    t.String({
      example: 'The translated label',
      description:
        'The label corresponding to the link. This label is automatically translated based on the Accept-Language http header.',
    }),
  ),
  method: t.Optional(BeezUPCommonHttpMethodSchema),
  operationId: t.Optional(BeezUPCommonOperationIdSchema),
  parameters: t.Optional(t.Record(t.String(), BeezUPCommonLinkParameter3Schema)),
  urlTemplated: t.Optional(
    t.Boolean({ description: 'indicates whether the href is templated or not' }),
  ),
})

export const BeezUPCommonListOfValueItemSchema = t.Object(
  {
    codeIdentifier: t.String({ example: 'FRA' }),
    intIdentifier: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: '1',
    }),
    position: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: '1' }),
    ),
    translationText: t.Optional(t.String({ example: 'France' })),
  },
  { description: 'This object is used by LOV apis' },
)

export const BeezUPCommonMarketplaceAccountIdSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
  example: '1234',
  description:
    'The marketplace account identifier in BeezUP. This account identifier is based on your api settings.',
})

export const BeezUPCommonMarketplaceBusinessCodeSchema = t.String({
  example: 'GOSPORT',
  description:
    'In an marketplace technical code like CDiscount you can have several marketplaces like GO SPORT, etc. We identify them by a business code.',
})

export const BeezUPCommonMarketplaceTechnicalCodeSchema = t.String({
  example: 'Amazon',
  description: 'The technical code of the marketplace.',
})

export const BeezUPCommonPageNumberSchema = t.Integer({
  format: 'int32',
  minimum: 1,
  maximum: 2147483647,
  example: '1',
  description: 'Indicates the page number',
  default: '1',
})

export const BeezUPCommonPageSizeSchema = t.Integer({
  format: 'int32',
  minimum: 25,
  maximum: 100,
  example: '100',
  description: 'Indicate the item count per page',
  default: '100',
})

export const BeezUPCommonPaginationResultLinksSchema = t.Object(
  {
    first: BeezUPCommonLink3Schema,
    last: BeezUPCommonLink3Schema,
    next: t.Optional(BeezUPCommonLink3Schema),
    previous: t.Optional(BeezUPCommonLink3Schema),
  },
  { description: "The navigation links 'first', 'last', 'next', 'previous'" },
)

export const BeezUPCommonPaginationResultSchema = t.Object(
  {
    entryCount: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: '25',
      description: 'The entry count currently returned',
    }),
    links: BeezUPCommonPaginationResultLinksSchema,
    pageCount: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: '38',
      description: 'The page count',
    }),
    totalEntryCount: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: '943',
      description: 'The total entry count',
    }),
  },
  {
    example: {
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
  },
)

export const BeezUPCommonProductBasicInfoSchema = t.Object(
  {
    productExists: t.Boolean({
      example: 'true',
      description: 'Indicates if the product still exists in your catalog',
    }),
    productId: t.String({
      pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
      example: '00000000-0000-0000-0000-000000000000',
      description: 'The product identifier',
    }),
    productImageUrl: t.Optional(
      t.String({
        format: 'uri',
        example:
          'http://i2.cdscdn.com/pdt2/3/9/0/1/550x550/hai6901018043390/rw/haier-b20fwrss-refrigerateur-americain.jpg',
        description: 'The product image Url',
      }),
    ),
    productSku: t.String({ example: 'SKU1234', description: 'The product SKU' }),
    productTitle: t.String({ example: 'My supert product', description: 'The product tile' }),
  },
  { description: 'The basic information related to a product' },
)

export const BeezUPCommonProductIdSchema = t.String({
  pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
  example: '578419df-1bbf-41a6-96fa-862e42182b67',
  description: 'The product identifier',
})

export const BeezUPCommonStoreIdSchema = t.String({
  pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
  example: '64f43358-63a1-47f7-97ec-0301fc39956b',
  description: 'The store identifier',
})

export const BeezUPCommonUserIdSchema = t.String({
  pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
  example: '8a7fbdec-9e71-472e-9974-27d5c1d57cf8',
  description: 'The user identifier',
})

export const HttpMethodSchema = t.UnionEnum(['GET', 'POST', 'PATCH', 'DELETE', 'PUT', 'HEAD'], {
  example: 'GET',
  description: 'Indicate the http method to use on this link',
  default: 'GET',
})

export const LOVLink3Schema = t.Object(
  {
    href: t.String({
      format: 'uri',
      example: '/merchant/lov/v1/Go2CultureName',
      description: 'Indicate the uri to the list of value',
    }),
    method: t.Optional(HttpMethodSchema),
  },
  { description: 'Describe the way you have to follow to get access to the LOV' },
)

export const AccountIdSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
  example: '1234',
  description:
    'The marketplace account identifier in BeezUP. This account identifier is based on your api settings.',
})

export const AccountingEmailsSchema = t.Array(BeezUPCommonEmailSchema, {
  example: ['myaccountemail@mysupercompany.com'],
  description: 'Your company accounting emails',
})

export const AddressSchema = t.String({ example: '21 jump street', description: 'Your address' })

export const CitySchema = t.String({ example: 'New-York', description: 'Your address city' })

export const CompanySchema = t.String({
  example: 'My super company',
  description: 'Your company name',
})

export const PostalCodeSchema = t.String({
  example: '13014',
  description: 'Your address postal code',
})

export const VatNumberSchema = t.String({
  example: '1234567890',
  description:
    'Your company VATNumber. Used for french company. This number is checked with official web service before being saved.',
})

export const CompanyInfoSchema = t.Object({
  accountingEmails: t.Optional(AccountingEmailsSchema),
  address: AddressSchema,
  city: CitySchema,
  company: CompanySchema,
  countryIsoCodeAlpha3: BeezUPCommonCountryIsoCodeAlpha3Schema,
  postalCode: PostalCodeSchema,
  vatNumber: t.Optional(VatNumberSchema),
})

export const LinksActivateUserAccountLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksChangeEmailLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksChangePasswordLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksGetCreditCardInfoLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksGetProfilePictureInfoLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksSaveCompanyInfoLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksSaveCreditCardInfoLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksSavePersonalInfoLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksSaveProfilePictureInfoLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksGetUserAccountInfoLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const AccountInfoLinksSchema = t.Object(
  {
    activateUserAccount: t.Optional(LinksActivateUserAccountLinkSchema),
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
  { description: 'The different actions you can make on this account' },
)

export const BeezUPTimeZoneIdSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
  example: '79',
  description: 'The time zone identifier based on the list of values /v2/user/lov/BeezUPTimeZone',
})

export const FirstNameSchema = t.String({ example: 'Paul', description: 'Your first name' })

export const LastNameSchema = t.String({ example: 'Simon', description: 'Your last name' })

export const PhoneNumberSchema = t.String({ example: '5551234', description: 'Your phone number' })

export const WhatIDoSchema = t.String({
  example: "I'm the Manager on this company",
  description: 'Your role in your company',
})

export const PersonalInfoSchema = t.Object({
  beezUPTimeZoneId: BeezUPTimeZoneIdSchema,
  firstName: FirstNameSchema,
  lastName: LastNameSchema,
  phoneNumber: PhoneNumberSchema,
  whatIDo: t.Optional(WhatIDoSchema),
})

export const ProfilePictureUrlSchema = t.String({
  pattern: '^(https?:\\/\\/)?([\\da-z\\.-]+)\\.([a-z\\.]{2,6})([\\/\\w \\.-]*)*\\/?$',
  example:
    'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Marlon_Brando_%28cropped%29.jpg/220px-Marlon_Brando_%28cropped%29.jpg',
  description: 'Indicate the url of your picture profil',
})

export const AccountStatusSchema = t.UnionEnum(
  ['Active', 'SystemBlocked', 'UserBlocked', 'NotActivated'],
  {
    example: 'Active',
    description:
      'The account status\n* Active:  When the account is active\n* SystemBlocked:  When all stores on the account are blocked by the system\n* UserBlocked: When all stores on the account are blocked on GO not on the system\n* NotActivated: When the email is not verified\n',
    default: undefined,
  },
)

export const AccountInfoSchema = t.Object({
  commercialOwnerEmail: t.Optional(BeezUPCommonEmailSchema),
  companyInfo: t.Optional(CompanyInfoSchema),
  email: BeezUPCommonEmailSchema,
  info: t.Optional(BeezUPCommonInfoSummariesSchema),
  links: AccountInfoLinksSchema,
  personalInfo: t.Optional(PersonalInfoSchema),
  profilePictureUrl: t.Optional(ProfilePictureUrlSchema),
  status: AccountStatusSchema,
  userId: BeezUPCommonUserIdSchema,
})

export const LinksGetPublicationsLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const AccountPublicationsLinksSchema = t.Object({ self: LinksGetPublicationsLinkSchema })

export const FeedTypeSchema = t.UnionEnum(
  ['Products', 'Inventory', 'Pricing', 'Images', 'Relationships', 'Unpublish', 'Offers'],
  { example: 'Offers', description: 'The Feed Type', default: undefined },
)

export const PublicationFeedReportingSchema = t.Object(
  {
    completed: t.Optional(
      t.Boolean({
        example: 'true',
        description: 'Indicates if the publication is completed or not',
      }),
    ),
    endUtcDate: t.Optional(
      t.Date({
        example: '2016-02-13T12:02:00Z',
        description: 'The feed publication end time (UTC timezone)',
      }),
    ),
    errorMessage: t.Optional(t.String({ example: '', description: 'The error message' })),
    exportedProducts: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '10142',
        description: 'The product count downloaded from BeezUP Export',
      }),
    ),
    failedItems: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: 'The item count (products or offers) the marketplace flagged as failed',
      }),
    ),
    feedType: FeedTypeSchema,
    htmlReportGenerationErrorMessage: t.Optional(
      t.String({
        example: 'Example error message',
        description: 'The error message if the Html Report generation failed',
      }),
    ),
    htmlReportUrl: t.Optional(
      t.String({
        format: 'uri',
        example: 'http://www.myreporthtml.com',
        description: 'The Url for the Html Report generated',
      }),
    ),
    processingStatus: t.String({ example: 'Done', description: 'The processing status' }),
    publishedItems: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '10041',
        description: 'The item count (products or offers) the marketplace flagged as successful',
      }),
    ),
    publishedItemsWithWarning: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '123',
        description:
          'The item count (products or offers) the marketplace flagged as successful with warnings',
      }),
    ),
    startUtcDate: t.Date({
      example: '2016-02-13T12:01:11Z',
      description: 'The feed publication start time (UTC timezone)',
    }),
    transmittedItems: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '10042',
        description: 'The item count (products or offers) sent to the marketplace',
      }),
    ),
  },
  { description: 'Publication feed reporting' },
)

export const PublicationTypeSchema = t.UnionEnum(
  ['PublishProducts', 'PublishOffers', 'Unpublish'],
  { example: 'PublishOffers', description: 'The Publication Type', default: undefined },
)

export const PublicationReportingSchema = t.Object(
  {
    feeds: t.Array(PublicationFeedReportingSchema, {
      example: [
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
      description: 'The feeds that were published',
    }),
    publicationType: PublicationTypeSchema,
  },
  { description: 'Model for a publication reporting, can have multiple feeds' },
)

export const AccountPublicationsSchema = t.Object(
  {
    links: AccountPublicationsLinksSchema,
    publications: t.Array(PublicationReportingSchema, {
      example: [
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
      description: 'The recent publications for the requested account',
    }),
  },
  { description: 'The publication history for an account' },
)

export const AccountSynchronizationSchema = t.Object({
  accountId: AccountIdSchema,
  completedHarvestSynchroUtcDate: t.Optional(t.Date()),
  marketplaceBusinessCode: BeezUPCommonMarketplaceBusinessCodeSchema,
  marketplaceTechnicalCode: BeezUPCommonMarketplaceTechnicalCodeSchema,
})

export const AccountSynchronizationListSchema = t.Object({
  accountSynchronizations: t.Optional(t.Array(AccountSynchronizationSchema)),
})

export const ActivateSubscriptionRequestSchema = t.Object({
  recoverBeginPeriodOrderLastModificationUtcDate: t.Optional(
    t.Date({
      description:
        'If set, the date must be in the past the subscription will recover existing orders using the begin period order last modification date. If not set then you will receive new/updated orders in real-time.',
    }),
  ),
  recoverEndPeriodOrderLastModificationUtcDate: t.Optional(
    t.Date({
      description:
        'If end period set, first the date must be in the past, the subscription will recover existing orders using the begin and the end period order last modification date. \nIf end period is not set and the begin period is set, then you will recover existing orders from the past using the begin period last modification date and after than you will continue to receive new/updated orders in real-time.\nIf begin/end period are not set then you will receive new/updated orders in real-time.\nREMARK: The begin period is required if the end period is fulfilled.\nREMARK: If the end period is order last modification date is indicated then once we have push all orders to your target url the subscription will be desactivated.',
    }),
  ),
})

export const AddChannelCatalogRequestSchema = t.Object({
  channelId: BeezUPCommonChannelIdSchema,
  storeId: BeezUPCommonStoreIdSchema,
})

export const AnalyticsProductColumnFilterOperatorNameSchema = t.String({
  description: 'Indicate the operator you want to apply on the columnId',
})

export const AnalyticsProductColumnFilterSchema = t.Object(
  {
    operatorName: AnalyticsProductColumnFilterOperatorNameSchema,
    values: t.Optional(
      t.Array(t.String(), {
        example: ['My value'],
        description:
          'Must be null if the operator is "IsNull" or "IsNotNull".\nCan contains multiple value in case of "InList" operator. Otherwise a single value is expected.\n',
      }),
    ),
  },
  {
    example: {
      '672644c7-5bd0-4e25-88c1-1f732bda5e4c': {
        operatorName: 'NumericalGreaterThan',
        values: ['100'],
      },
    },
  },
)

export const AdditionalAnalyticsProductColumnFiltersSchema = t.Record(
  t.String(),
  AnalyticsProductColumnFilterSchema,
  {
    description:
      "Describes a filter on a product's column.\nThe key is the column identifier of your catalog or a custom column.\n",
  },
)

export const AlertEnabledSchema = t.Boolean({
  example: 'true',
  description: 'Is the alert enable ?',
})

export const AlertIdSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
  example: '8',
  description: 'Alert identifier',
})

export const AlertNameSchema = t.String({
  example: 'NoImportSinceXDays',
  description: 'The alert name',
})

export const AlertPropertyIdSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
  example: '2',
  description: 'The property identifier of the alert',
})

export const AlertPropertyValueSchema = t.String({
  example: '2',
  description: 'The property value',
})

export const LinksAnalyticsIndexLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksGetTrackingStatusLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const AnalyticsIndexLinksSchema = t.Object({
  self: LinksAnalyticsIndexLinkSchema,
  trackingStatus: t.Optional(LinksGetTrackingStatusLinkSchema),
})

export const AnalyticsIndexLovLinksSchema = t.Object({
  analyticsNumericalProductColumnFilterOperatorNameLov: t.Optional(BeezUPCommonLOVLink3Schema),
  analyticsProductColumnFilterOperatorNameLov: t.Optional(BeezUPCommonLOVLink3Schema),
  analyticsStringProductColumnFilterOperatorNameLov: t.Optional(BeezUPCommonLOVLink3Schema),
  performanceIndicatorFilterOperatorNameLov: t.Optional(BeezUPCommonLOVLink3Schema),
  performanceIndicatorFormulaOperatorNameLov: t.Optional(BeezUPCommonLOVLink3Schema),
  performanceIndicatorFormulaParameterTypeLov: t.Optional(BeezUPCommonLOVLink3Schema),
  performanceIndicatorTypeForReportsByCategoryLov: t.Optional(BeezUPCommonLOVLink3Schema),
  performanceIndicatorTypeForReportsByChannelLov: t.Optional(BeezUPCommonLOVLink3Schema),
  performanceIndicatorTypeForReportsByProductLov: t.Optional(BeezUPCommonLOVLink3Schema),
  performanceIndicatorTypeLov: t.Optional(BeezUPCommonLOVLink3Schema),
  storeOptimisationRuleExecutionStatusLov: t.Optional(BeezUPCommonLOVLink3Schema),
})

export const LinksOptimiseLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksOptimiseAllLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksOptimiseByCategoryLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksOptimiseByChannelLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksOptimiseByProductLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksGetStoreReportByCategoryLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksGetStoreReportByChannelLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksGetStoreReportByDayLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksGetStoreReportByProductLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksGetReportFiltersLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksGetRulesLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksGetStoreTrackedClicksLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksGetStoreTrackedExternalOrdersLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksGetStoreTrackedOrdersLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksGetStoreTrackingStatusLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const AnalyticsStoreIndexLinksSchema = t.Object({
  optimise: t.Optional(LinksOptimiseLinkSchema),
  optimiseAll: t.Optional(LinksOptimiseAllLinkSchema),
  optimiseByCategory: t.Optional(LinksOptimiseByCategoryLinkSchema),
  optimiseByChannel: t.Optional(LinksOptimiseByChannelLinkSchema),
  optimiseByProduct: t.Optional(LinksOptimiseByProductLinkSchema),
  reportByCategory: t.Optional(LinksGetStoreReportByCategoryLinkSchema),
  reportByChannel: t.Optional(LinksGetStoreReportByChannelLinkSchema),
  reportByDay: t.Optional(LinksGetStoreReportByDayLinkSchema),
  reportByProduct: t.Optional(LinksGetStoreReportByProductLinkSchema),
  reportFilters: LinksGetReportFiltersLinkSchema,
  rules: t.Optional(LinksGetRulesLinkSchema),
  self: LinksAnalyticsIndexLinkSchema,
  trackedClicks: LinksGetStoreTrackedClicksLinkSchema,
  trackedExternalOrders: t.Optional(LinksGetStoreTrackedExternalOrdersLinkSchema),
  trackedOrders: LinksGetStoreTrackedOrdersLinkSchema,
  trackingStatus: LinksGetStoreTrackingStatusLinkSchema,
})

export const AnalyticsStoreIndexSchema = t.Object({ links: AnalyticsStoreIndexLinksSchema })

export const AnalyticsIndexSchema = t.Object(
  {
    links: AnalyticsIndexLinksSchema,
    lovLinks: t.Optional(AnalyticsIndexLovLinksSchema),
    stores: t.Array(AnalyticsStoreIndexSchema),
  },
  { description: 'The Analytics API operation index.' },
)

export const AnalyticsProductColumnFiltersSchema = t.Object({
  additionalAnalyticsProductColumnFilters: t.Optional(
    AdditionalAnalyticsProductColumnFiltersSchema,
  ),
  sku: t.Optional(t.String({ example: 'M1234', description: 'The product sku filter' })),
  title: t.Optional(
    t.String({ example: 'Refrigérateur', description: 'The product title filter' }),
  ),
})

export const ApiCredentialSchema = t.Object(
  {
    primaryToken: t.Optional(
      t.String({
        example: '3b22980d8d1143c6ba7adf4e55b9a153',
        description: 'The primary token to be used in the next call in the user scope API',
      }),
    ),
    productName: t.Optional(
      t.String({ example: 'UserAPI', description: 'The product name related to this credential' }),
    ),
    secondaryToken: t.Optional(
      t.String({
        example: '162ae17fd52044c38cce3388ea5b0c91',
        description:
          'The secondary token. Could be usefull if you want to share your access with someone else.',
      }),
    ),
  },
  { description: 'Your api credential' },
)

export const ApiCredentialsSchema = t.Object({
  credentials: t.Optional(
    t.Array(ApiCredentialSchema, {
      example: [
        {
          primaryToken: '3b22980d8d1143c6ba7adf4e55b9a153',
          productName: 'UserApi',
          secondaryToken: '162ae17fd52044c38cce3388ea5b0c91',
        },
      ],
      description: 'Your API credential list',
    }),
  ),
})

export const CompareOptionsSchema = t.UnionEnum(
  [
    'None',
    'IgnoreCase',
    'IgnoreNonSpace',
    'IgnoreSymbols',
    'OrdinalIgnoreCase',
    'StringSort',
    'Ordinal',
  ],
  {
    example: 'IgnoreCase',
    description: 'Indicate how the product sku are compared for the duplication check.',
    default: 'None',
  },
)

export const DuplicateProductValueStrategySchema = t.UnionEnum(
  [
    'None',
    'SkipAllDuplicateProducts',
    'KeepFirstDuplicateProductOnly',
    'FailImportationIfAnyDuplicateProduct',
  ],
  {
    example: 'KeepFirstDuplicateProductOnly',
    description: 'Indicate the duplicate product sku strategy.',
    default: 'None',
  },
)

export const DuplicateProductValueConfigurationSchema = t.Object(
  { compareOptions: CompareOptionsSchema, strategy: DuplicateProductValueStrategySchema },
  { description: 'Describe how you want to manage the duplication of the product value' },
)

export const CompressionFormatStrategySchema = t.UnionEnum(
  ['None', 'Zip', 'TarGz', 'Gzip', 'Bzip2', 'Rar'],
  { example: 'None', description: 'Indicate the compression type', default: undefined },
)

export const CredentialSchema = t.Object(
  {
    password: t.Optional(t.String({ example: 'MyPassword', description: 'The password' })),
    userName: t.String({ example: 'MyLogin', description: 'The user name' }),
  },
  { description: 'Provides the credentials' },
)

export const DownloadCatalogStrategySchema = t.UnionEnum(
  ['SimpleUri', 'FtpLatest', 'Sftp', 'SftpLatest', 'Ftps', 'FtpsLatest', 'Local'],
  {
    example: 'SimpleUri',
    description: 'Indicate the download strategy (simple uri, ftps, ftplatest file, etc...)',
    default: undefined,
  },
)

export const InputFileFetchConfigurationSchema = t.Object(
  {
    compressedRelativePath: t.Optional(
      t.String({
        example: 'folder/file.xxx',
        description: 'Indicate the relative path in the compressed file',
      }),
    ),
    compressionFormatStrategy: t.Optional(CompressionFormatStrategySchema),
    credential: t.Optional(CredentialSchema),
    downloadCatalogStrategy: DownloadCatalogStrategySchema,
    downloadTimeout: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '360',
        description: 'Indicate the download time out in second',
        default: '30',
      }),
    ),
    uri: t.String({
      example: 'http://www.mywebsite.com/mycatalog.csv',
      description: 'Indicate the Uri of the file. (http, https, ftp, ftps, sftp are allowed)',
    }),
  },
  { description: 'Describe the way to download the file' },
)

export const CsvSeparatorSchema = t.String({
  example: ';',
  description: 'Indicate the separator of the values in the CSV file. Generally ";"',
  default: ';',
})

export const InputFileReadCsvConfigurationSchema = t.Object(
  {
    csvSeparator: CsvSeparatorSchema,
    csvTextQualifier: t.Optional(
      t.String({
        example: '"',
        description: 'Indicate the text qualifier of the CSV file. Generally the value is "',
        default: '"',
      }),
    ),
    hasHeaderRecord: t.Boolean({
      example: 'true',
      description: 'Indicate if the csv file contains the column name at the first row',
      default: 'true',
    }),
    ignoreHeaderRecord: t.Boolean({
      example: 'true',
      description: 'Indicate if the importation should not use the csv column name from the file',
      default: 'false',
    }),
  },
  { description: 'The CSV file description' },
)

export const FileFormatStrategySchema = t.UnionEnum(['Unknown', 'Csv', 'Xml', 'Json'], {
  example: 'Csv',
  description: 'CSV or XML',
  default: undefined,
})

export const InputFileReadXmlConfigurationSchema = t.Object(
  {
    flattenXmlChildElements: t.Boolean({
      example: 'true',
      description:
        'Indicate if the children xml nodes should be flatten with there parent to take in account the sub node values.',
    }),
    useXmlAttributes: t.Boolean({
      example: 'true',
      description:
        'Indicate if the importation should take in account the attribute in the xml nodes.',
    }),
  },
  { description: 'The XML file description' },
)

export const InputFileReadConfigurationSchema = t.Object(
  {
    csvFileReadProperties: t.Optional(InputFileReadCsvConfigurationSchema),
    cultureName: t.Optional(
      t.String({
        example: 'fr-FR',
        description:
          'The culture name of the file.  (i.e. fr-FR). If null then Invariant culture will be used.',
        default: '',
      }),
    ),
    encodingTypeName: t.Optional(
      t.String({
        example: 'UTF-8',
        description: 'The encoding type. UTF-8 by default.',
        default: 'UTF-8',
      }),
    ),
    format: FileFormatStrategySchema,
    xmlFileReadProperties: t.Optional(InputFileReadXmlConfigurationSchema),
  },
  {
    description:
      'Describe how to read the file. If FileFormatStrategy is CSV, csvFileReadProperties is required. Otherwise the xmlFileReadProperties is required.\n',
  },
)

export const InputFileConfigurationSchema = t.Object(
  {
    fetch: InputFileFetchConfigurationSchema,
    fileNumber: t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 2147483647,
      example: '1',
      description: 'The file number starting by 1',
    }),
    read: InputFileReadConfigurationSchema,
  },
  { description: 'Describe how to get and read a file' },
)

export const InputConfigurationSchema = t.Object(
  {
    files: t.Array(InputFileConfigurationSchema, {
      minItems: 1,
      description: 'The list of files to get and read',
    }),
    transformFileUrl: t.Optional(
      t.String({
        format: 'uri',
        example: 'http://beezupblob.com/Mytransformation.xslt',
        description: 'Can be null. Use to transform multiple files with an XSLT file.',
      }),
    ),
  },
  { description: 'Describe the input configuration' },
)

export const SchedulingTypeSchema = t.UnionEnum(['Schedule', 'Interval'], {
  example: 'Schedule',
  description:
    'Indicate the scheduling type. Schedule or Interval. We recommand you to use interval for a better reporting.',
  default: 'Interval',
})

export const AutoImportConfigurationSchema = t.Object({
  duplicateProductConfiguration: DuplicateProductValueConfigurationSchema,
  input: InputConfigurationSchema,
  inputConfiguredByUserId: BeezUPCommonUserIdSchema,
  pauseStatusChangedByUserId: t.Optional(BeezUPCommonUserIdSchema),
  pauseStatusChangedUtcDate: t.Optional(
    t.Date({
      example: '2017-04-01T13:21:42Z',
      description: 'Indicate when the pause status has changed in UTC date.',
    }),
  ),
  paused: t.Boolean({
    example: 'false',
    description: 'Indicate if the auto import is in pause or not.',
    default: 'false',
  }),
  scheduledByUserId: t.Optional(BeezUPCommonUserIdSchema),
  schedulingLocalTimeZoneName: t.Optional(
    t.String({
      example: 'Romance Standard Time',
      description:
        'Indicate the time zone name of the scheduling. If the scheduling type is "Schedule"',
      default: 'Romance Standard Time',
    }),
  ),
  schedulingType: SchedulingTypeSchema,
  schedulingValue: t.Array(t.String(), {
    minItems: 1,
    example: ['21:00:00', '23:00:00', '08:30:00'],
    description:
      'Indicate the scheduling value. If the scheduling type is Interval then the value will be a duration otherwise the values will be the time.',
  }),
})

export const LinksImportationActivateAutoImportLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksAutoPauseAutoImportLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksAutoResumeAutoImportLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksAutoScheduleAutoImportLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksAutoConfigureAutoImportIntervalLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksAutoGetAutoImportConfigurationLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksAutoStartAutoImportLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const AutoImportConfigurationLinksSchema = t.Object({
  activate: t.Optional(LinksImportationActivateAutoImportLinkSchema),
  pause: t.Optional(LinksAutoPauseAutoImportLinkSchema),
  resume: t.Optional(LinksAutoResumeAutoImportLinkSchema),
  schedule: t.Optional(LinksAutoScheduleAutoImportLinkSchema),
  scheduleInterval: t.Optional(LinksAutoConfigureAutoImportIntervalLinkSchema),
  self: LinksAutoGetAutoImportConfigurationLinkSchema,
  start: t.Optional(LinksAutoStartAutoImportLinkSchema),
})

export const AutomaticTransitionSchema = t.Object({
  accountId: AccountIdSchema,
  enabled: t.Boolean({ example: 'false' }),
  marketplaceTechnicalCode: BeezUPCommonMarketplaceTechnicalCodeSchema,
  orderStatusTransitionId: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    example: '1234',
  }),
})

export const BeezUPOrderStatusSchema = t.String({
  example: 'Shipped',
  description: 'BeezUP order status. Unified for all marketplaces.',
})

export const BusinessOperationTypeSchema = t.String({ example: 'ShipOrder' })

export const LinksConfigureAutomaticTransitionsLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const AutomaticTransitionInfoLinksSchema = t.Object({
  configure: LinksConfigureAutomaticTransitionsLinkSchema,
})

export const AutomaticTransitionInfoSchema = t.Intersect([
  AutomaticTransitionSchema,
  t.Object({
    beezUPOrderStatus: BeezUPOrderStatusSchema,
    businessOperationType: BusinessOperationTypeSchema,
    links: t.Optional(AutomaticTransitionInfoLinksSchema),
    marketplaceBusinessCode: BeezUPCommonMarketplaceBusinessCodeSchema,
  }),
])

export const LinksGetAutomaticTransitionsLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const AutomaticTransitionInfoListLinksSchema = t.Object({
  configure: LinksConfigureAutomaticTransitionsLinkSchema,
  self: LinksGetAutomaticTransitionsLinkSchema,
})

export const AutomaticTransitionInfoListSchema = t.Object({
  automaticTransitionInfos: t.Optional(t.Array(AutomaticTransitionInfoSchema)),
  links: AutomaticTransitionInfoListLinksSchema,
})

export const BeezUPOrderIdSchema = t.String({
  format: 'uuid',
  example: '00000000000000000000000000000000000000000000000',
  description: 'The BeezUP Order identifier',
})

export const OrderIdentifierSchema = t.Object({
  accountId: AccountIdSchema,
  beezUPOrderId: BeezUPOrderIdSchema,
  marketplaceTechnicalCode: BeezUPCommonMarketplaceTechnicalCodeSchema,
})

export const OrderOperationResponseSchema = t.Object(
  {
    errors: t.Optional(
      t.Array(BeezUPCommonUserErrorMessageSchema, { description: 'The error list' }),
    ),
    order: OrderIdentifierSchema,
    status: t.Integer({
      maximum: 9007199254740991,
      example: '204',
      description: 'Indicates the http status corresponding to the individual operation',
    }),
    success: t.Boolean({
      example: 'true',
      description: 'Indicates if the operation succeed or not',
    }),
  },
  { description: 'The response given by the batch operation for an order' },
)

export const BatchOrderOperationResponseSchema = t.Object(
  { operations: t.Array(OrderOperationResponseSchema) },
  { description: 'The response given by the batch operation' },
)

export const CanBeTruncatedSchema = t.Boolean({
  example: 'false',
  description:
    'If the size of the value is greater than the limit we can truncate the value instead of failing...',
  default: 'false',
})

export const DisplayGroupNameSchema = t.String({
  example: 'Category',
  description: 'Indicate the display group name where the column must be putted',
})

export const BeezUPColumnConfigurationSchema = t.Object(
  {
    beezUPColumnName: BeezUPCommonBeezUPColumnNameSchema,
    canBeTruncated: t.Optional(CanBeTruncatedSchema),
    columnDataType: t.Optional(BeezUPCommonColumnDataTypeSchema),
    columnImportance: BeezUPCommonColumnImportanceSchema,
    description: t.Optional(
      t.String({
        example: 'Use for big text, like description',
        description: 'Describe the BeezUP column',
      }),
    ),
    displayGroupName: DisplayGroupNameSchema,
    unique: t.Optional(
      t.Boolean({
        example: 'false',
        description:
          '/!\\ ONLY AVAILABLE ON CATALOG COLUMN NOT ON CUSTOM COLUMNS!!\r\nIf true, an error happen at the second occurence of the same value for this column\r\nThis information will be used during the importation process and later for mapping proposal',
        default: 'false',
      }),
    ),
  },
  { description: 'Describe a BeezUP column' },
)

export const BeezUPMarketplaceAccountIdSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
  example: '1234',
  description:
    'The marketplace account identifier in BeezUP. This account identifier is based on your api settings.',
})

export const BeezUPMarketplaceBusinessCodeSchema = t.String({
  example: 'GOSPORT',
  description:
    'In an marketplace technical code like CDiscount you can have several marketplaces like GO SPORT, etc. We identify them by a business code.',
})

export const BeezUPMarketplaceTechnicalCodeSchema = t.String({
  example: 'Amazon',
  description: 'The technical code of the marketplace.',
})

export const BeezUPOrderUUIDSchema = t.String({ description: 'beezUPOrderUUID' })

export const BillingPeriodSchema = t.Object({
  billingPeriodInMonth: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    example: '12',
    description: 'The billing period in month',
  }),
  discountPercentage: t.Number({
    format: 'double',
    example: '20.0',
    description: 'The discount percentage related to this billing period',
  }),
})

export const BillingPeriodInMonthSchema = t.Integer({
  format: 'int32',
  minimum: 1,
  maximum: 2147483647,
  example: '12',
  description: 'Can be null. The billing period in month based on /billingPeriods',
})

export const LinksGetBillingPeriodsLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const BillingPeriodListLinksSchema = t.Object({
  self: t.Optional(LinksGetBillingPeriodsLinkSchema),
})

export const BillingPeriodListSchema = t.Object({
  billingPeriods: t.Array(BillingPeriodSchema, {
    example: [{ billingPeriodInMonth: '12', discountPercentage: '20' }],
    description: 'The billing period list',
  }),
  links: BillingPeriodListLinksSchema,
})

export const BonusTypeSchema = t.UnionEnum(
  ['OnlinePaymentMethodBonus', 'PreviousInvoiceProrataBonus', 'PreviousContractBonus'],
  { default: undefined },
)

export const BonusInfoSchema = t.Object({
  amount: t.Number({ format: 'double', example: '12.34' }),
  bonusType: BonusTypeSchema,
})

export const CardNumberSchema = t.String({
  example: '1234567890091234',
  description: 'Card number',
})

export const CardVerificationCodeSchema = t.String({
  example: '123',
  description: 'Card Verification Code',
})

export const CatalogColumnNameSchema = t.String({
  example: 'SKU',
  description: 'The catalog column name',
})

export const ColumnCultureNameSchema = t.String({
  example: 'fr-FR',
  description:
    'If non null, culture used to parse the value to the storage type of this column\\r\\n will be used for parsing and for consolidation proces',
})

export const ColumnFormatSchema = t.String({
  example: 'MM/dd/yyyy',
  description:
    'If non null, format used to parse the value to the storage type of this column\\r\\n will be used for parsing and for consolidation proces',
})

export const ColumnConfigurationSchema = t.Object(
  {
    beezUPColumnName: t.Optional(BeezUPCommonBeezUPColumnNameSchema),
    canBeTruncated: t.Optional(CanBeTruncatedSchema),
    columnCultureName: t.Optional(ColumnCultureNameSchema),
    columnDataType: BeezUPCommonColumnDataTypeSchema,
    columnFormat: t.Optional(ColumnFormatSchema),
    columnImportance: BeezUPCommonColumnImportanceSchema,
    displayGroupName: t.Optional(DisplayGroupNameSchema),
  },
  {
    description:
      'Indicates the configuration applied on the column (catalog or custom) during the importation process.',
  },
)

export const ColumnIdSchema = t.String({
  pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
  example: '8f6671d6-a9bc-4de0-a0c4-4643b0c3f871',
  description: 'The catalog column identifier',
})

export const LinksCatalogChangeCatalogColumnUserNameLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const CatalogColumnLinksSchema = t.Object({
  rename: t.Optional(LinksCatalogChangeCatalogColumnUserNameLinkSchema),
})

export const UserColumNameSchema = t.String({
  example: 'My SKU',
  description: 'Column named by the user',
})

export const CatalogColumnSchema = t.Object(
  {
    catalogColumnName: CatalogColumnNameSchema,
    configuration: ColumnConfigurationSchema,
    duplicateProductValueConfiguration: t.Optional(DuplicateProductValueConfigurationSchema),
    id: ColumnIdSchema,
    ignored: t.Optional(
      t.Boolean({
        description:
          'IF true, the product values of this column will be not taken in account during the importation process',
        default: 'false',
      }),
    ),
    links: CatalogColumnLinksSchema,
    userColumName: UserColumNameSchema,
  },
  {
    example: {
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
    description: 'The catalog column configuration',
  },
)

export const CatalogColumnListSchema = t.Object({ catalogColumns: t.Array(CatalogColumnSchema) })

export const LinksCatalogGetBeezUPColumnsLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksCatalogIndexLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const CatalogIndexLinksSchema = t.Object({
  beezUPColumns: LinksCatalogGetBeezUPColumnsLinkSchema,
  self: LinksCatalogIndexLinkSchema,
})

export const CatalogIndexLOVLinksSchema = t.Object({
  beezUPColumnDataTypeLov: BeezUPCommonLOVLink3Schema,
  beezUPColumnDisplayGroupLov: BeezUPCommonLOVLink3Schema,
  beezUPColumnImportanceLov: BeezUPCommonLOVLink3Schema,
  beezUPColumnLov: BeezUPCommonLOVLink3Schema,
  compareOptionLov: BeezUPCommonLOVLink3Schema,
  duplicateProductValueStrategyLov: BeezUPCommonLOVLink3Schema,
})

export const LinksCatalogGetCatalogColumnsLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksCatalogGetCategoriesLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksCatalogComputeExpressionLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksCatalogGetCustomColumnsLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksImportationGetReportingsLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksImportationGetManualUpdateLastInputConfigLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksCatalogGetProductsLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksCatalogGetRandomProductsLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksCatalogStoreIndexLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksImportationStartManualUpdateLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const CatalogStoreIndexLinksSchema = t.Object({
  autoImportInfo: t.Optional(LinksAutoGetAutoImportConfigurationLinkSchema),
  catalogColumns: t.Optional(LinksCatalogGetCatalogColumnsLinkSchema),
  categories: t.Optional(LinksCatalogGetCategoriesLinkSchema),
  computeExpression: t.Optional(LinksCatalogComputeExpressionLinkSchema),
  customColumns: t.Optional(LinksCatalogGetCustomColumnsLinkSchema),
  importations: t.Optional(LinksImportationGetReportingsLinkSchema),
  inputConfiguration: t.Optional(LinksImportationGetManualUpdateLastInputConfigLinkSchema),
  products: t.Optional(LinksCatalogGetProductsLinkSchema),
  randomProducts: t.Optional(LinksCatalogGetRandomProductsLinkSchema),
  self: LinksCatalogStoreIndexLinkSchema,
  startImportation: t.Optional(LinksImportationStartManualUpdateLinkSchema),
})

export const CatalogStoreStatusSchema = t.UnionEnum(['OK', 'Failed', 'Outdated'], {
  example: 'OK',
  description:
    'Indicates the status of the catalog store.\n* OK: If the latest importation is a success!\n* Failed: If the latest importation has failed !\n* Outdated: If the latest succeed importation is later than 1 day.\n',
  default: undefined,
})

export const CatalogStoreIndexSchema = t.Object({
  links: CatalogStoreIndexLinksSchema,
  status: CatalogStoreStatusSchema,
})

export const CatalogStoreIndexListSchema = t.Object({
  links: t.Optional(
    t.Record(t.String(), CatalogStoreIndexSchema, {
      description: 'The key is the store identifier.',
    }),
  ),
})

export const CatalogIndexSchema = t.Object({
  links: CatalogIndexLinksSchema,
  lovLinks: CatalogIndexLOVLinksSchema,
  storeLinks: t.Optional(CatalogStoreIndexListSchema),
})

export const CategorySchema = t.Object(
  {
    categoryId: t.Optional(BeezUPCommonCatalogCategoryIdSchema),
    categoryPath: BeezUPCommonCatalogCategoryPathSchema,
    selfProductCount: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: '101',
      description: 'The product count related to this category',
    }),
    totalProductCount: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: '101',
      description: 'The total product count related to this category and his sub categories',
    }),
  },
  { description: 'The catalog category' },
)

export const CategoryListSchema = t.Object(
  { categories: t.Array(CategorySchema, { description: 'The category list' }) },
  { description: 'The object which contains the category list' },
)

export const CategoryMappingStatusSchema = t.UnionEnum(['warning', 'success', 'failed'], {
  example: 'success',
  default: undefined,
})

export const CategoryMappingStateSchema = t.Object(
  {
    status: t.Optional(CategoryMappingStatusSchema),
    uncategorizedProductCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '101',
        description: 'Indicates the uncategorized product count',
      }),
    ),
    withoutCategoryCostProductCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '42',
        description: 'Indicates the count of products without cost defined',
      }),
    ),
  },
  { description: 'The category mapping state of the channel catalog' },
)

export const EncryptedBlocklyExpressionSchema = t.String({
  example: 'apokpoa,opz,sixsoisiosnoisn',
  description: 'The encrypted XML Blockly representation of the expression',
})

export const EncryptedExpressionSchema = t.String({
  example: 'uziushdczaniodnndonisodndsiondsoidsndoin',
  description: 'The encrypted excel expression of the column',
})

export const ChangeCustomColumnExpressionRequestSchema = t.Object(
  {
    encryptedBlocklyExpression: EncryptedBlocklyExpressionSchema,
    encryptedExpression: EncryptedExpressionSchema,
  },
  { description: 'The request message to change the custom column expression' },
)

export const ChangeCustomColumnRequestSchema = t.Object(
  {
    encryptedBlocklyExpression: EncryptedBlocklyExpressionSchema,
    encryptedExpression: EncryptedExpressionSchema,
    userColumName: UserColumNameSchema,
  },
  { description: 'The message request to change a custom column expression an user name' },
)

export const ChangeEmailRequestSchema = t.Object({ newEmail: BeezUPCommonEmailSchema })

export const ChangeOrderRequestSchema = t.Record(t.String(), t.String(), {
  example: {
    order_Shipping_CarrierName: 'La poste',
    order_Shipping_EstimatedDeliveryDate: '2014-09-24T09:58:00Z',
    order_Shipping_FulfillmentDate: '2014-09-23T09:58:00Z',
    order_Shipping_ShipperTrackingNumber: '1H01845163783',
    order_Shipping_ShippingUrl: 'https://trackingpackage.com?number=1H01845163783',
  },
  description:
    'All properties with the prefix order_ are translated in the list of values /user/lov#OrderMetaInfoPosted',
})

export const EtagSchema = t.String({
  example: '"ca071a4580129f932a03971968ffef69"',
  description:
    'ETag value to identify the order.\\\nThis information is required for the operation GetOrder and ChangeOrder.\\\nFor more details go to this link: http://tools.ietf.org/html/rfc7232#section-2.3\n',
})

export const OrderIdentifierWithETagSchema = t.Intersect([
  OrderIdentifierSchema,
  t.Object({ etag: EtagSchema }),
])

export const ChangeOrderListRequestItemSchema = t.Object(
  {
    changeOrderRequest: t.Optional(ChangeOrderRequestSchema),
    order: OrderIdentifierWithETagSchema,
  },
  { description: 'Contains the order identifier and the change order request' },
)

export const ChangeOrderListRequestSchema = t.Object(
  {
    changeOrders: t.Array(ChangeOrderListRequestItemSchema, {
      description: 'The change order operations',
    }),
  },
  {
    description: 'Contains all change order operations you want to make.  (max 100 items per call)',
  },
)

export const ChangeOrderListRequestItemV2Schema = t.Object(
  { changeOrderRequest: t.Optional(ChangeOrderRequestSchema), order: OrderIdentifierSchema },
  { description: 'Contains the order identifier and the change order request' },
)

export const ChangeOrderListRequestV2Schema = t.Object(
  {
    changeOrders: t.Array(ChangeOrderListRequestItemV2Schema, {
      description: 'The change order operations',
    }),
  },
  {
    description: 'Contains all change order operations you want to make.  (max 100 items per call)',
  },
)

export const ExecutionUUIDSchema = t.String({
  format: 'uuid',
  example: '8D4176FA78D5A7Fffa91e9edc694ec5858be9a1b109507c',
  description: 'The execution identifier',
})

export const SourceTypeSchema = t.UnionEnum(['Api', 'Go'], {
  example: 'Api',
  description: 'Indicates the origin of the operation',
  default: undefined,
})

export const ChangeOrderReportingSchema = t.Object(
  {
    changeOrderType: t.Optional(BusinessOperationTypeSchema),
    creationUtcDate: t.Optional(
      t.Date({
        example: '2017-04-01T13:10:03Z',
        description: 'The creation UTC date of the execution',
      }),
    ),
    details: t.Optional(t.Record(t.String(), t.Object({}))),
    errorMessage: t.Optional(
      t.String({
        example: 'This is an error message',
        description: 'The error message during the execution',
      }),
    ),
    executionUUID: t.Optional(ExecutionUUIDSchema),
    ipAddress: t.Optional(
      t.String({ example: '127.0.0.1', description: 'The IP address who request this operation' }),
    ),
    lastUpdateUtcDate: t.Optional(
      t.Date({
        example: '2017-04-01T13:10:05Z',
        description: 'The last update UTC date of the execution',
      }),
    ),
    processingStatus: t.Optional(
      t.String({ example: 'Done', description: 'The processing status of the execution' }),
    ),
    sourceType: t.Optional(SourceTypeSchema),
    sourceUserId: t.Optional(BeezUPCommonUserIdSchema),
    sourceUserName: t.Optional(t.String({ example: 'Guillaume Tell' })),
    testMode: t.Optional(t.Boolean({ example: 'false', description: 'This operation was a test' })),
  },
  { description: 'The reporting related to a change order operation' },
)

export const ChangePasswordRequestSchema = t.Object({
  newPassword: t.String({
    description:
      'Your new password. Which must respect the same constraints as the user registeration',
  }),
  oldPassword: t.String({ description: 'Your current password' }),
})

export const ChangeUserColumnNameRequestSchema = t.Object(
  { userColumName: UserColumNameSchema },
  { description: 'The message request for the change user column name' },
)

export const ChannelCatalogCategoryMappingSettingsSchema = t.Object({
  categoryMappingDisabledByMerchant: t.Optional(
    t.Boolean({
      example: 'false',
      description:
        "Optional parameter. Indicates that you have decided to do not map your categories with the channel's categories.",
    }),
  ),
})

export const ChannelCategorySettingsSchema = t.Object({
  mappingLeafRequired: t.Optional(
    t.Boolean({
      example: 'true',
      description: 'Indicates if the category mapping is required on category path leaf or not',
    }),
  ),
  mappingRequired: t.Optional(
    t.Boolean({
      example: 'true',
      description:
        'Indicates if the category mapping is required, otherwise you can map the categories but it will not block the publication of your catalog',
    }),
  ),
})

export const CostTypeSchema = t.UnionEnum(
  ['CPC_Global', 'CPA_Global', 'CPC_ByCategory', 'CPA_ByCategory', 'Fixed_Global'],
  {
    example: 'Fixed_Global',
    description:
      'CPC means cost per click.\nCPA means cost per action.\nYou can have CPC/CPA with a global cost value.\nYou can have CPC/CPA by category the cost value MUST be null\nYou can have global fixed price.\n',
    default: undefined,
  },
)

export const ChannelCostSettingsSchema = t.Object(
  {
    costType: CostTypeSchema,
    globalCostValue: t.Optional(
      t.Number({
        format: 'decimal',
        example: '10.21',
        description: 'In case of global cost type, you have to indicate the cost value.',
      }),
    ),
  },
  { description: 'Indicate the default configuration of the cost on this channel.' },
)

export const ChannelCatalogColumnMappingSchema = t.Object(
  {
    catalogColumnId: t.Optional(BeezUPCommonCatalogColumnIdSchema),
    channelCategoryPath: t.Optional(BeezUPCommonChannelCategoryPathSchema),
    channelColumnId: BeezUPCommonChannelColumnIdSchema,
  },
  {
    description:
      'Represent a mapping between a channel column (considering channel category mapping) and a catalog column',
  },
)

export const ChannelCatalogColumnMappingWithNameSchema = t.Intersect([
  ChannelCatalogColumnMappingSchema,
  t.Object({
    catalogBeezUPColumnName: t.Optional(BeezUPCommonBeezUPColumnNameSchema),
    catalogColumnName: t.Optional(BeezUPCommonCatalogColumnUserNameSchema),
    channelBeezUPColumnName: t.Optional(BeezUPCommonBeezUPColumnNameSchema),
    channelColumnName: BeezUPCommonChannelColumnNameSchema,
  }),
])

export const ChannelCatalogColumnMappingListWithNameSchema = t.Array(
  ChannelCatalogColumnMappingWithNameSchema,
  { description: 'The column mapping list between a channel and a catalog' },
)

export const CostSettingsSchema = t.Object(
  {
    costType: CostTypeSchema,
    globalCostValue: t.Optional(
      t.Number({
        format: 'decimal',
        example: '10.21',
        description: 'In case of global cost type, you have to indicate the cost value.',
      }),
    ),
  },
  {
    description:
      'If this property is not indicated please force the user to configure the cost settings.\nDefines the cost type you have on this channel with the cost value.\n',
  },
)

export const ExclusionFilterNameSchema = t.String({
  example: 'Exclude sony products',
  description: 'The exclusion filter name',
})

export const FilterOperatorNameSchema = t.String({
  example: 'Contains',
  description: 'The exclusion filter operator name',
})

export const ExclusionFilterSchema = t.Object(
  {
    channelColumnId: BeezUPCommonChannelColumnIdSchema,
    enabled: t.Boolean({
      example: 'true',
      description: 'indicates if the filter is currently enable.',
    }),
    groupId: t.String({
      pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
      example: 'd9833f4b-718a-436f-bab5-89da3d21bf60',
      description:
        'Indicate the filter\'s group. All filters in the same group means an "AND" operation in the filter group',
    }),
    name: ExclusionFilterNameSchema,
    operatorName: FilterOperatorNameSchema,
    position: t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 2147483647,
      example: '1',
      description: 'The position of the exclusion filter',
    }),
    positionInGroup: t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 2147483647,
      example: '1',
      description:
        'Indicate the filter group position. This information is used for the UI purpose and must be unique in the filter group.',
    }),
    value: t.Optional(
      t.String({
        maxLength: 4000,
        example: 'sony',
        description: 'The value indicate by the user when the filter operation requires it.',
      }),
    ),
  },
  { description: 'The exclusion filter' },
)

export const ExclusionFiltersSchema = t.Array(ExclusionFilterSchema, {
  description: 'The exclusion filter list',
})

export const GeneralSettingsSchema = t.Object(
  {
    acceptToPublishInfo: t.Boolean({
      example: 'true',
      description:
        'If true then you authorize disclosure of my statistics generated from clicks and sales',
    }),
    activeBeezUPTracking: t.Boolean({
      example: 'true',
      description: 'Activate BeezUP tracking for my statistics (checked by default)',
      default: 'true',
    }),
    doNotExportOutOfStockProducts: t.Boolean({
      example: 'true',
      description:
        'Do not export "out of stock" products. Note: this option is not taken into account by the counter.\n',
    }),
  },
  { description: 'Represents the general settings of your channel catalog' },
)

export const LinksGetChannelCatalogCategoriesLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
  t.Unknown(),
])

export const ExternalLinksGetChannelInfoLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksConfigureChannelCatalogColumnMappingsLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksConfigureChannelCatalogCostSettingsLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksConfigureChannelCatalogGeneralSettingsLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksDeleteChannelCatalogLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksDisableChannelCatalogLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksDisableChannelCatalogCategoryMappingLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksEnableChannelCatalogLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksGetChannelCatalogExclusionFiltersLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksGetChannelCatalogExportationCacheInfoLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const ExternalLinksGetChannelCatalogMarketplaceSettingsLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksGetChannelCatalogProductInfoListLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksReenableChannelCatalogCategoryMappingLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksGetChannelCatalogLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const ChannelCatalogLinksSchema = t.Object(
  {
    categoryMappings: t.Optional(LinksGetChannelCatalogCategoriesLinkSchema),
    channelInfo: t.Optional(ExternalLinksGetChannelInfoLinkSchema),
    configureColumnMappings: t.Optional(LinksConfigureChannelCatalogColumnMappingsLinkSchema),
    configureCostSettings: t.Optional(LinksConfigureChannelCatalogCostSettingsLinkSchema),
    configureGeneralSettings: t.Optional(LinksConfigureChannelCatalogGeneralSettingsLinkSchema),
    delete: t.Optional(LinksDeleteChannelCatalogLinkSchema),
    disable: t.Optional(LinksDisableChannelCatalogLinkSchema),
    disableCategoryMappings: t.Optional(LinksDisableChannelCatalogCategoryMappingLinkSchema),
    enable: t.Optional(LinksEnableChannelCatalogLinkSchema),
    exclusionFilters: t.Optional(LinksGetChannelCatalogExclusionFiltersLinkSchema),
    exportationCacheInfo: t.Optional(LinksGetChannelCatalogExportationCacheInfoLinkSchema),
    marketplaceSettings: t.Optional(ExternalLinksGetChannelCatalogMarketplaceSettingsLinkSchema),
    products: t.Optional(LinksGetChannelCatalogProductInfoListLinkSchema),
    reenableCategoryMappings: t.Optional(LinksReenableChannelCatalogCategoryMappingLinkSchema),
    self: LinksGetChannelCatalogLinkSchema,
  },
  { description: 'Indicates the actions you can do on a channel catalog' },
)

export const ColumnMappingStatusSchema = t.UnionEnum(['warning', 'success', 'failed'], {
  example: 'success',
  default: undefined,
})

export const ChannelCatalogStateSchema = t.Object(
  {
    apiSettingsStatus: t.Optional(BeezUPCommonApiSettingsStatusSchema),
    categoryMappingState: CategoryMappingStateSchema,
    columnMappingStatus: ColumnMappingStatusSchema,
    exportedProductCount: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: '101',
    }),
  },
  { description: 'Channel Catalog State' },
)

export const ChannelCatalogSchema = t.Intersect([
  BeezUPCommonChannelBasicInfoSchema,
  t.Object(
    {
      categoryMappingSettings: t.Optional(ChannelCatalogCategoryMappingSettingsSchema),
      channelCatalogId: BeezUPCommonChannelCatalogIdSchema,
      channelCategorySettings: ChannelCategorySettingsSchema,
      channelCostSettings: ChannelCostSettingsSchema,
      columnMappings: t.Optional(ChannelCatalogColumnMappingListWithNameSchema),
      costSettings: t.Optional(CostSettingsSchema),
      enabled: t.Boolean({
        example: 'true',
        description: 'Indicates if the channel catalog is enable',
      }),
      exclusionFilters: t.Optional(ExclusionFiltersSchema),
      exportUrl: t.Optional(BeezUPCommonHttpUrlSchema),
      generalSettings: GeneralSettingsSchema,
      isMarketplace: t.Boolean({
        example: 'true',
        description: 'Indicates if this channel catalog is related to a marketplace',
      }),
      links: ChannelCatalogLinksSchema,
      state: ChannelCatalogStateSchema,
      storeId: BeezUPCommonStoreIdSchema,
      types: t.Array(t.String(), {
        example: ['Marketplace'],
        description: 'The channel type list related to the channel',
      }),
    },
    { description: 'The channel catalog' },
  ),
])

export const ChannelCatalogCategoryCostValueSchema = t.Number({
  format: 'decimal',
  example: '10.21',
  description:
    'In case of CPC_ByCategory or CPA_ByCategory cost type, you have to indicate the cost value.',
})

export const ChannelCatalogCategoryConfigurationSchema = t.Object(
  {
    autoMapNewSubCategories: t.Boolean({
      example: 'true',
      description:
        'Great feature! In case of mapping to parent catalog category, you can ask to automatically map new sub catalog category in the next importation to this channel category path.',
    }),
    catalogCategoryPath: BeezUPCommonCatalogCategoryPathSchema,
    channelCategoryPath: t.Optional(BeezUPCommonChannelCategoryPathSchema),
    costValue: t.Optional(ChannelCatalogCategoryCostValueSchema),
  },
  {
    description:
      'Represent a mapping between a catalog category path and a channel category path.\nThe cost on this mapping can be applied.\n',
  },
)

export const LinksConfigureChannelCatalogCategoryLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const ChannelCatalogCategoryMappingInfoLinksSchema = t.Object({
  configureCategories: t.Optional(LinksConfigureChannelCatalogCategoryLinkSchema),
})

export const ChannelCatalogCategoryConfigurationInfoSchema = t.Object(
  {
    catalogCategoryPath: BeezUPCommonCatalogCategoryPathSchema,
    channelCategoryPath: t.Optional(BeezUPCommonChannelCategoryPathSchema),
    costValue: t.Optional(ChannelCatalogCategoryCostValueSchema),
    links: ChannelCatalogCategoryMappingInfoLinksSchema,
  },
  { description: 'For all catalog categories the current mapping applied' },
)

export const CostStatusSchema = t.UnionEnum(['required', 'optional', 'notConfigurable'], {
  example: 'required',
  default: undefined,
})

export const ChannelCatalogCategoryMappingsLinksSchema = t.Object(
  {
    disable: t.Optional(LinksDisableChannelCatalogCategoryMappingLinkSchema),
    reenable: t.Optional(LinksReenableChannelCatalogCategoryMappingLinkSchema),
    self: LinksGetChannelCatalogCategoriesLinkSchema,
  },
  { description: 'The action you can do on the category mappings' },
)

export const MappingStatusSchema = t.UnionEnum(['required', 'optional', 'notConfigurable'], {
  example: 'required',
  default: undefined,
})

export const ChannelCatalogCategoryConfigurationListSchema = t.Object({
  channelCatalogCategoryConfigurations: t.Array(ChannelCatalogCategoryConfigurationInfoSchema),
  costStatus: CostStatusSchema,
  links: ChannelCatalogCategoryMappingsLinksSchema,
  mappingStatus: MappingStatusSchema,
})

export const ChannelCatalogColumnMappingListSchema = t.Array(ChannelCatalogColumnMappingSchema, {
  description: 'The column mapping list between a channel and a catalog',
})

export const ChannelCatalogExportCacheInfoSchema = t.Object({
  cacheStatus: t.String({ example: 'ReadyForGeneration', description: 'The cache status' }),
  expirationUtcDate: t.Optional(
    t.Date({
      example: '2014-08-25T08:02:31.584Z',
      description: 'The expiration UTC date of the cache',
    }),
  ),
  feedUrl: t.Optional(
    t.String({ example: 'https://www.scootmotoshop.com/feed.xml', description: 'The feed url' }),
  ),
  lastContentChangeUtcDate: t.Optional(
    t.Date({
      example: '2014-08-25T07:30:31.584Z',
      description: 'The last content change UTC date',
    }),
  ),
  lastUpdateUtcDate: t.Optional(
    t.Date({
      example: '2014-08-25T07:32:31.584Z',
      description: 'The last update UTC date of the cache',
    }),
  ),
})

export const LinksClearChannelCatalogExportationCacheLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const ChannelCatalogExportCacheInfoResponseLinksSchema = t.Object({
  clear: t.Optional(LinksClearChannelCatalogExportationCacheLinkSchema),
  self: LinksGetChannelCatalogExportationCacheInfoLinkSchema,
})

export const ChannelCatalogExportCacheInfoResponseSchema = t.Object({
  cacheInfo: ChannelCatalogExportCacheInfoSchema,
  links: ChannelCatalogExportCacheInfoResponseLinksSchema,
})

export const ChannelCatalogExportationReportingSchema = t.Object({
  cacheStatus: t.Optional(
    t.String({ example: 'Available', description: 'The cache status during the exportation' }),
  ),
  clientIpAddress: t.String({
    example: '42.101.42.101',
    description: 'The IP address of the client who requests this exportation',
  }),
  clientUserAgent: t.String({
    example: 'Wget/1.13.4 (linux-gnu)',
    description: 'The http header User-Agent sent by the client who requests this operation',
  }),
  exportationDuration: t.Optional(
    t.String({
      pattern:
        '(00:1[5-9])|(00:[2-5][0-9])|(0[1-9]:[0-5][0-9])|(1[0-9]:[0-5][0-9])|(2[0-3]:[0-5][0-9])',
      example: '00:01:00',
      description: "The exportation duration. \\\n'00:01:00' measn 1 minute.\n",
    }),
  ),
  exportationUtcDate: t.Date({
    example: '2014-08-25T07:32:31.584Z',
    description: 'The exportation UTC date',
  }),
  exportedProductCount: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: '10142',
      description: 'The exportated product count during this exportation',
    }),
  ),
})

export const LinksGetChannelCatalogExportationHistoryLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const ChannelCatalogExportationHistoryLinksSchema = t.Object({
  self: t.Optional(LinksGetChannelCatalogExportationHistoryLinkSchema),
})

export const ChannelCatalogExportationHistorySchema = t.Object({
  exportations: t.Array(ChannelCatalogExportationReportingSchema),
  links: ChannelCatalogExportationHistoryLinksSchema,
  paginationResult: t.Optional(BeezUPCommonPaginationResultSchema),
})

export const LinksAddChannelCatalogLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const ExternalLinksCatalogGetBeezUPColumnsLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksGetChannelCatalogFilterOperatorsLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksGetChannelCatalogsLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const ChannelCatalogListLinksSchema = t.Object(
  {
    add: t.Optional(LinksAddChannelCatalogLinkSchema),
    beezUPColumns: t.Optional(ExternalLinksCatalogGetBeezUPColumnsLinkSchema),
    filterOperators: t.Optional(LinksGetChannelCatalogFilterOperatorsLinkSchema),
    self: t.Optional(LinksGetChannelCatalogsLinkSchema),
  },
  {
    description:
      'Indicates how global actions you can do like how to create a channel catalog, exclusion filter operators, etc...\n',
  },
)

export const ChannelCatalogListLovLinksSchema = t.Object({
  channelCatalogExclusionFilterOperatorLov: t.Optional(BeezUPCommonLOVLink3Schema),
  channelCatalogExportCacheStatusLov: t.Optional(BeezUPCommonLOVLink3Schema),
})

export const ChannelCatalogListSchema = t.Object(
  {
    channelCatalogs: t.Optional(
      t.Record(t.String(), ChannelCatalogSchema, {
        description: 'The channel catalog list. The key is the channel catalog identifier',
      }),
    ),
    links: t.Optional(ChannelCatalogListLinksSchema),
    lovLinks: t.Optional(ChannelCatalogListLovLinksSchema),
  },
  { description: 'This is the index of the channel catalog API' },
)

export const ChannelCatalogMarketplacePropertyDiscriminatorTypeSchema = t.UnionEnum(
  [
    'channelCatalogMarketplaceStringProperty',
    'channelCatalogMarketplaceIntegerProperty',
    'channelCatalogMarketplaceBooleanProperty',
    'channelCatalogMarketplaceNumberProperty',
  ],
  { example: 'string', default: undefined },
)

export const ChannelCatalogMarketplacePropertyNameSchema = t.String({
  example: 'PaypalAddress',
  description: 'Channel catalog marketplace property name',
})

export const TypeSchema = t.UnionEnum(['string', 'integer', 'boolean', 'number'], {
  example: 'string',
  description: 'The Data Type',
  default: undefined,
})

export const ChannelCatalogMarketplacePropertySchema = t.Object(
  {
    description: t.Optional(
      t.String({
        example: 'If true allows to retireve one marketplace country only',
        description: 'Indicate the description of the property',
      }),
    ),
    discriminatorType: ChannelCatalogMarketplacePropertyDiscriminatorTypeSchema,
    info: t.Optional(BeezUPCommonInfoSummariesSchema),
    lovLink: t.Optional(BeezUPCommonLOVLink3Schema),
    lovRequired: t.Optional(
      t.Boolean({
        example: 'true',
        description: 'Indicates if the property value must be in the list of value.',
        default: 'false',
      }),
    ),
    maxItems: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 2147483647,
        example: '2',
        description: 'Indicates the maximum item count of the property value',
        default: '1',
      }),
    ),
    maxLength: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 2147483647,
        example: '500',
        description: 'Indicates the maximum size of the property value',
      }),
    ),
    minItems: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 2147483647,
        example: '1',
        description: 'Indicates the minimum item count of the property value.',
        default: '1',
      }),
    ),
    minLength: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 2147483647,
        example: '1',
        description: 'Indicates the minimum size of the property value',
        default: '0',
      }),
    ),
    name: ChannelCatalogMarketplacePropertyNameSchema,
    offerIdRequired: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: '10',
        description: 'Indicates the offer identifier required to configure this property.',
      }),
    ),
    pattern: t.Optional(
      t.String({
        example:
          '(?:[a-z0-9!#$%&\'*+/=?^_`{|}~-]+(?:\\.[a-z0-9!#$%&\'*+/=?^_`{|}~-]+)*|"(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21\\x23-\\x5b\\x5d-\\x7f]|\\\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])*")@(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?|\\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[a-z0-9-]*[a-z0-9]:(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21-\\x5a\\x53-\\x7f]|\\\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])+)\\])',
        description:
          'Channel catalog marketplace setting value format validation regular expression',
      }),
    ),
    position: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      example: '1',
      description: 'Indicate the position of the property in the display group',
    }),
    readOnly: t.Boolean({
      example: 'false',
      description:
        'Indicate if the value cannot be changed. This is used for example for ebay token that should not be changed.',
      default: 'false',
    }),
    required: t.Boolean({
      example: 'true',
      description: 'Indicate if the property is required or not',
      default: 'false',
    }),
    type: TypeSchema,
    visible: t.Boolean({
      example: 'true',
      description: 'Indicates if this property should be displayed in the configuration page.',
      default: 'true',
    }),
  },
  { description: 'Model for fetching a channel catalog marketplace property' },
)

export const ChannelCatalogMarketplaceBooleanPropertySchema = t.Intersect([
  ChannelCatalogMarketplacePropertySchema,
  t.Object({
    default: t.Optional(
      t.Boolean({ example: 'false', description: 'Indicate the default values of the property' }),
    ),
  }),
])

export const ChannelCatalogMarketplaceSettingDiscriminatorTypeSchema = t.UnionEnum(
  [
    'channelCatalogMarketplaceStringSetting',
    'channelCatalogMarketplaceIntegerSetting',
    'channelCatalogMarketplaceBooleanSetting',
    'channelCatalogMarketplaceNumberSetting',
  ],
  { example: 'string', default: undefined },
)

export const ChannelCatalogMarketplaceSettingSchema = t.Object(
  {
    discriminatorType: ChannelCatalogMarketplaceSettingDiscriminatorTypeSchema,
    name: ChannelCatalogMarketplacePropertyNameSchema,
  },
  { description: 'Model for fetching a channel catalog marketplace setting' },
)

export const ChannelCatalogMarketplaceBooleanSettingSchema = t.Intersect([
  ChannelCatalogMarketplaceSettingSchema,
  t.Object({
    value: t.Optional(
      t.Boolean({ example: 'false', description: 'Channel catalog marketplace property values' }),
    ),
  }),
])

export const ChannelCatalogMarketplaceIntegerPropertySchema = t.Intersect([
  ChannelCatalogMarketplacePropertySchema,
  t.Object({
    default: t.Optional(
      t.Array(t.Integer({ maximum: 9007199254740991 }), {
        example: ['201'],
        description: 'Indicate the default values of the property',
      }),
    ),
  }),
])

export const ChannelCatalogMarketplaceIntegerSettingSchema = t.Intersect([
  ChannelCatalogMarketplaceSettingSchema,
  t.Object({
    values: t.Optional(
      t.Array(t.Integer({ maximum: 9007199254740991 }), {
        example: ['201'],
        description: 'Channel catalog marketplace property values',
      }),
    ),
  }),
])

export const ChannelCatalogMarketplaceNumberPropertySchema = t.Intersect([
  ChannelCatalogMarketplacePropertySchema,
  t.Object({
    default: t.Optional(
      t.Array(t.Number(), {
        example: ['201.69'],
        description: 'Indicate the default values of the property',
      }),
    ),
  }),
])

export const ChannelCatalogMarketplaceNumberSettingSchema = t.Intersect([
  ChannelCatalogMarketplaceSettingSchema,
  t.Object({
    values: t.Optional(
      t.Array(t.Number(), {
        example: ['201.69'],
        description: 'Channel catalog marketplace property values',
      }),
    ),
  }),
])

export const ExternalLinksGetExternalConfigurationPageLinkSchema = BeezUPCommonLink3Schema

export const LinksGetChannelCatalogMarketplacePropertiesLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksGetChannelCatalogMarketplaceSettingsLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const ChannelCatalogMarketplacePropertiesLinksSchema = t.Object({
  externalConfigurationPage: t.Optional(ExternalLinksGetExternalConfigurationPageLinkSchema),
  self: LinksGetChannelCatalogMarketplacePropertiesLinkSchema,
  settings: t.Optional(LinksGetChannelCatalogMarketplaceSettingsLinkSchema),
})

export const ChannelCatalogMarketplacePropertyGroupSchema = t.Object({
  name: t.String({
    example: 'AccountInformations',
    description: 'Indicate the code identifier of the group',
  }),
  position: t.Integer({
    minimum: 1,
    maximum: 9007199254740991,
    example: '1',
    description: 'Indicate the position of the group',
  }),
  properties: t.Array(ChannelCatalogMarketplacePropertySchema, {
    example: [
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
  }),
})

export const ChannelCatalogMarketplacePropertiesSchema = t.Object({
  info: t.Optional(BeezUPCommonInfoSummariesSchema),
  links: ChannelCatalogMarketplacePropertiesLinksSchema,
  propertyGroups: t.Array(ChannelCatalogMarketplacePropertyGroupSchema, {
    example: [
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
    description: 'The groups settings with constraints',
  }),
})

export const ChannelCatalogMarketplaceSettingArraySchema = t.Array(
  ChannelCatalogMarketplaceSettingSchema,
  {
    example: [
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
  },
)

export const LinksSetChannelCatalogMarketplaceSettingsLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const ChannelCatalogMarketplaceSettingsLinksSchema = t.Object({
  save: LinksSetChannelCatalogMarketplaceSettingsLinkSchema,
  self: LinksGetChannelCatalogMarketplaceSettingsLinkSchema,
})

export const ChannelCatalogMarketplaceSettingsSchema = t.Object(
  {
    links: ChannelCatalogMarketplaceSettingsLinksSchema,
    settings: t.Array(ChannelCatalogMarketplaceSettingSchema, {
      example: [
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
    }),
  },
  { description: 'The channel catalog marketplace settings' },
)

export const ChannelCatalogMarketplaceStringPropertySchema = t.Intersect([
  ChannelCatalogMarketplacePropertySchema,
  t.Object({
    default: t.Optional(
      t.Array(t.String(), {
        example: ['My default value'],
        description: 'Indicate the default values of the property',
      }),
    ),
  }),
])

export const ChannelCatalogMarketplaceStringSettingSchema = t.Intersect([
  ChannelCatalogMarketplaceSettingSchema,
  t.Object({
    values: t.Optional(
      t.Array(t.String(), {
        example: ['myemail@mydomain.com'],
        description: 'Channel catalog marketplace property values',
      }),
    ),
  }),
])

export const ChannelCatalogProductByChannelCatalogRequestSchema = t.Object({
  channelCatalogIds: t.Array(BeezUPCommonChannelCatalogIdSchema, {
    description: 'The list of channel catalog identifier',
  }),
  productId: BeezUPCommonProductIdSchema,
  storeId: BeezUPCommonStoreIdSchema,
})

export const LinksDisableChannelCatalogProductLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksOverrideChannelCatalogProductValuesLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksReenableChannelCatalogProductLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksGetChannelCatalogProductInfoLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const ChannelCatalogProductInfoLinksSchema = t.Object(
  {
    disable: t.Optional(LinksDisableChannelCatalogProductLinkSchema),
    override: LinksOverrideChannelCatalogProductValuesLinkSchema,
    reenable: t.Optional(LinksReenableChannelCatalogProductLinkSchema),
    self: LinksGetChannelCatalogProductInfoLinkSchema,
  },
  { description: 'Indicates the differents actions you can do on a channel product' },
)

export const ProductOverrideWithCatalogValueSchema = t.Object({
  catalogValue: t.Optional(t.String({ example: 'Sony', description: 'The catalog product value' })),
  override: t.String({ example: 'Sony bravia', description: 'The overridden product value' }),
})

export const ProductOverridesWithCatalogValuesSchema = t.Record(
  t.String(),
  ProductOverrideWithCatalogValueSchema,
  {
    example: {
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
    description: 'The key is the channel column identifier',
  },
)

export const ChannelCatalogProductInfoSchema = t.Intersect([
  BeezUPCommonProductBasicInfoSchema,
  t.Object(
    {
      disabled: t.Boolean({
        example: 'false',
        description: 'Indicates if the product has been disabled or not',
        default: 'false',
      }),
      excluded: t.Boolean({
        example: 'true',
        description: 'Indicates if the product has been excluded by a exclusion filter',
        default: 'false',
      }),
      excludedBy: t.Optional(
        t.Array(ExclusionFilterNameSchema, { example: ['Exclude sony products'] }),
      ),
      links: ChannelCatalogProductInfoLinksSchema,
      overrides: ProductOverridesWithCatalogValuesSchema,
      uncategorized: t.Boolean({
        example: 'true',
        description:
          "Indicates if the product's category has been NOT mapped to a channel category",
      }),
    },
    { description: 'The channel catalog product information' },
  ),
])

export const ChannelCatalogProductByChannelCatalogResponseSchema = t.Object({
  channelCatalogs: t.Optional(
    t.Record(t.String(), ChannelCatalogProductInfoSchema, {
      description:
        'The channel catalog product by channel catalog. The key is the channel catalog identifier',
    }),
  ),
})

export const ChannelCatalogProductFiltersSchema = t.Object({
  additionalProductFilters: t.Optional(BeezUPCommonAdditionalProductFiltersSchema),
  catalogEans: t.Optional(
    t.Array(t.String(), { description: 'The catalog product EAN filter (multiple values)' }),
  ),
  catalogMpns: t.Optional(
    t.Array(t.String(), { description: 'The catalog product MPN filter (multiple values)' }),
  ),
  catalogSkus: t.Optional(
    t.Array(t.String(), { description: 'The catalog product SKU filter (multiple values)' }),
  ),
  channelEans: t.Optional(
    t.Array(t.String(), { description: 'The channel product EAN filter (multiple values)' }),
  ),
  channelMpns: t.Optional(
    t.Array(t.String(), { description: 'The channel product MPN filter (multiple values)' }),
  ),
  channelSkus: t.Optional(
    t.Array(t.String(), { description: 'The channel product SKU filter (multiple values)' }),
  ),
  title: t.Optional(
    t.String({ example: 'Refrigérateur', description: 'The product title filter' }),
  ),
})

export const LinksExportChannelCatalogProductInfoListLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const ChannelCatalogProductInfoListLinksSchema = t.Object({
  export: t.Optional(LinksExportChannelCatalogProductInfoListLinkSchema),
  self: LinksGetChannelCatalogProductInfoListLinkSchema,
})

export const ChannelCatalogProductInfoListSchema = t.Object(
  {
    links: ChannelCatalogProductInfoListLinksSchema,
    paginationResult: BeezUPCommonPaginationResultSchema,
    productInfos: t.Array(ChannelCatalogProductInfoSchema),
  },
  { description: 'The channel catalog product info list' },
)

export const ChannelCatalogProductsCountersSchema = t.Object(
  {
    disabledProductCountExcludingUncategorized: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '150',
        description:
          'Disabled product count EXCLUDING uncategorized products on existing products.',
      }),
    ),
    disabledProductCountIncludingUncategorized: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '169',
        description:
          'Disabled product count INCLUDING uncategorized products on existing products.',
      }),
    ),
    excludedProductCountExcludingUncategorizedAndDisabled: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '50',
        description:
          'Excluded product count EXCLUDING uncategorized products AND disabled products on existing products.',
      }),
    ),
    excludedProductCountIncludingUncategorizedAndDisabled: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '66',
        description:
          'Excluded product count INCLUDING uncategorized products AND disabled products on existing products.',
      }),
    ),
    existingProductCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1000',
        description: 'Imported product count currently in your catalog.',
      }),
    ),
    uncategorizedProductCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '250',
        description: 'Product count WITHOUT category mapped on existing products.',
      }),
    ),
  },
  { description: 'The channel catalog products counters. For each counter you will have a count.' },
)

export const ChannelCategoryChannelCodeSchema = t.String({
  example: '1342',
  description: 'The channel category channel code identifier',
})

export const ChannelColumnDescriptionSchema = t.String({
  example:
    'Please enter the base prices (price per unit) according to <a href="http://www.gesetze-im-internet.de/pangv/__2.html">Article PAngV</a>',
  description: 'The channel column description',
})

export const ChannelColumnConfigurationSchema = t.Object(
  {
    beezUPColumnName: t.Optional(BeezUPCommonBeezUPColumnNameSchema),
    columnDataType: BeezUPCommonColumnDataTypeSchema,
    columnImportance: BeezUPCommonColumnImportanceSchema,
  },
  {
    description:
      'The channel column configuration. The BeezUP Column Name is optional. If the BeezUP column is mapped we will indicate the data type and column importance of the BeezUP column.',
  },
)

export const ChannelColumnRestrictedValuesSchema = t.Record(t.String(), t.String(), {
  description:
    'The restricted values. The key will be the restricted value identifier (format:guid) and the value will be the restriced value\n',
})

export const ChannelColumnShowInMappingSchema = t.Boolean({
  example: 'true',
  description: 'Indicates if this column must shown in the mapping page or not',
})

export const ChannelCategoryColumnOverrideSchema = t.Object({
  channelColumnDescription: t.Optional(ChannelColumnDescriptionSchema),
  channelColumnId: BeezUPCommonChannelColumnIdSchema,
  channelColumnName: BeezUPCommonChannelColumnNameSchema,
  configuration: ChannelColumnConfigurationSchema,
  restrictedValues: t.Optional(ChannelColumnRestrictedValuesSchema),
  showInMapping: ChannelColumnShowInMappingSchema,
})

export const ChannelCategoryColumnOverridesSchema = t.Record(
  t.String(),
  ChannelCategoryColumnOverrideSchema,
  { description: 'The channel category column overrides' },
)

export const ChannelCategoryDefaultCostSchema = t.Number({
  format: 'decimal',
  example: '10.42',
  description: 'The default cost on this channel category',
})

export const ChannelCategoryLevelSchema = t.Integer({
  format: 'int32',
  minimum: 1,
  maximum: 9,
  example: '3',
  description: 'The channel category level starting from 1',
})

export const ChannelCategorySchema = t.Object(
  {
    channelCategoryChannelCode: t.Optional(ChannelCategoryChannelCodeSchema),
    channelCategoryColumnOverrides: t.Optional(ChannelCategoryColumnOverridesSchema),
    channelCategoryDefaultCost: t.Optional(ChannelCategoryDefaultCostSchema),
    channelCategoryId: BeezUPCommonChannelCategoryIdSchema,
    channelCategoryLevel: ChannelCategoryLevelSchema,
    channelCategoryPath: BeezUPCommonChannelCategoryPathSchema,
  },
  { description: 'The channel category' },
)

export const ChannelColumnSchema = t.Object(
  {
    channelColumnDescription: t.Optional(ChannelColumnDescriptionSchema),
    channelColumnId: BeezUPCommonChannelColumnIdSchema,
    channelColumnName: BeezUPCommonChannelColumnNameSchema,
    configuration: ChannelColumnConfigurationSchema,
    position: t.Integer({
      maximum: 9007199254740991,
      example: '1',
      description: 'The position of the column starting from 1',
    }),
    restrictedValues: t.Optional(ChannelColumnRestrictedValuesSchema),
    showInMapping: ChannelColumnShowInMappingSchema,
  },
  { description: 'The channel column' },
)

export const ChannelFirstLevelCategorySchema = t.Object(
  {
    channelCategoryChannelCode: t.Optional(ChannelCategoryChannelCodeSchema),
    channelCategoryColumnOverrides: t.Optional(ChannelCategoryColumnOverridesSchema),
    channelCategoryDefaultCost: t.Optional(ChannelCategoryDefaultCostSchema),
    channelCategoryId: BeezUPCommonChannelCategoryIdSchema,
    channelCategoryLevel: ChannelCategoryLevelSchema,
    channelCategoryName: t.String({
      example: 'Clothing',
      description: 'The channel category name',
    }),
    subCategories: t.Optional(t.Array(ChannelCategorySchema)),
  },
  { description: 'The first level category with his sub categories' },
)

export const LinksGetChannelInfoLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const ChannelHeaderLinksSchema = t.Object(
  { self: t.Optional(LinksGetChannelInfoLinkSchema) },
  { description: 'The links related to an available channel' },
)

export const ChannelHeaderSchema = t.Object(
  {
    channelId: BeezUPCommonChannelIdSchema,
    channelLogoUrl: BeezUPCommonHttpUrlSchema,
    channelName: BeezUPCommonChannelNameSchema,
    links: ChannelHeaderLinksSchema,
    types: t.Array(t.String(), {
      example: ['Marketplace'],
      description: 'The type list related to a channel',
    }),
  },
  { description: 'The available channel' },
)

export const ChannelInfoSchema = t.Object({
  beezUPOffer: t.Optional(
    t.String({ example: 'First month free', description: 'Indicate the BeezUP offer' }),
  ),
  channelDescription: t.Optional(
    t.String({
      example:
        'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Mollitia dolorum, animi voluptatibus maiores, assumenda maxime illum, labore quae quas ducimus laudantium provident veritatis doloremque dignissimos eum. Error magni illum autem.',
      description: 'Indicae a description to the channel',
    }),
  ),
  channelId: BeezUPCommonChannelIdSchema,
  channelLogoUrl: t.Optional(BeezUPCommonHttpUrlSchema),
  channelName: BeezUPCommonChannelNameSchema,
  details: t.Optional(
    t.Object({
      businessModel: t.Optional(
        t.String({ example: 'CPC', description: 'The business model of the channel' }),
      ),
      category: t.Optional(t.String({ example: 'NULL', description: 'The channel category' })),
      channelType: t.Optional(t.String({ example: 'Comparator', description: 'The channel type' })),
      costs: t.Optional(
        t.String({
          example: 'CPC variation from 0.10€ to 0.20€',
          description: "The cost's description of the channel",
        }),
      ),
      homeUrl: t.Optional(
        t.String({
          format: 'uri',
          example: 'http://www.achetezfacile.com',
          description: 'The home url of the channel',
        }),
      ),
      subscriptionLink: t.Optional(
        t.String({
          example: 'By Email at : stephanie.gregis@m6.fr\n',
          description: 'The subscription link to the channel',
        }),
      ),
      trackingType: t.Optional(t.String({ example: 'Redirect', description: 'The tracking type' })),
    }),
  ),
  keyNumbers: t.Optional(
    t.Object({
      categories: t.Optional(
        t.String({ example: 'NC', description: 'The estimated category count of the channel' }),
      ),
      products: t.Optional(
        t.String({ example: '1M', description: 'The estimated product count of the channel' }),
      ),
      stores: t.Optional(
        t.String({ example: '3000', description: 'The estimated store count of the channel' }),
      ),
      viewsPerMonth: t.Optional(
        t.String({
          example: '3M',
          description: 'The estimated view count per month of the channel',
        }),
      ),
    }),
  ),
  salesContact: t.Optional(
    t.Object({
      email: t.Optional(
        t.String({
          format: 'email',
          example: 'stephanie.gregis@m6.fr',
          description: 'Indicate the sales contact email',
        }),
      ),
      name: t.Optional(
        t.String({ example: 'Stéphanie Gregis', description: 'Indicate the BeezUP offer' }),
      ),
      phoneNumber: t.Optional(
        t.String({ example: '0033 6 08 87 85 45', description: 'The sales contact phone number' }),
      ),
    }),
  ),
  technicalContact: t.Optional(
    t.Object({
      email: t.Optional(
        t.String({ example: 'pierre.guedon@m6.fr', description: 'The technical contact email' }),
      ),
      name: t.Optional(
        t.String({ example: 'Pierre Guédon', description: 'The technical contact name' }),
      ),
      phoneNumber: t.Optional(
        t.String({ example: 'NC', description: 'The technical contact phone number' }),
      ),
    }),
  ),
})

export const ChannelRootCategorySchema = t.Object(
  { firstLevelCategories: t.Array(ChannelFirstLevelCategorySchema) },
  { description: 'Get channel first level category list' },
)

export const ClearMerchantOrderInfoListRequestSchema = t.Object({
  orders: t.Array(OrderIdentifierSchema, {
    minItems: 1,
    maxItems: 100,
    uniqueItems: true,
    example: [
      { accountId: '1234', beezUPOrderId: '0', marketplaceTechnicalCode: 'Amazon' },
      { accountId: '5678', beezUPOrderId: '0', marketplaceTechnicalCode: 'Amazon' },
      { accountId: '9876', beezUPOrderId: '0', marketplaceTechnicalCode: 'Ebay' },
    ],
  }),
})

export const ClickIncludedAndAdditionalClickPriceSchema = t.Object({
  additionalClickPrice: t.Optional(
    t.Number({ format: 'double', description: 'The additional click price' }),
  ),
  clickIncluded: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The click included',
    }),
  ),
})

export const ClickIncludedAndVariablePriceSchema = t.Object({
  clickIncluded: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Click included',
    }),
  ),
  variablePrice: t.Optional(
    t.Number({ format: 'double', description: 'The pricing applied for this range' }),
  ),
})

export const ProductValuesSchema = t.Record(t.String(), t.String(), {
  example: {
    '012929c0-e78b-462a-a96e-25c061575385':
      'http://media.conforama.fr/Medias/500000/80000/5000/500/10/G_585511_A.jpg',
    '46602e10-bc45-4944-a440-63d5f7ece1f8': '42',
    '68082b11-4ffd-4bec-964a-465a471c7d37': 'SKU1234',
    'b6d74510-41ce-42ec-947a-0bdf62e9beee': 'Refrigerateur',
    'ba270fa0-8482-46be-905a-cae4ca746b92':
      'http://www.conforama.fr/gros-electromenager/encastrable/refrigerateur-encastrable/refrigerateur-combine-161-litres-far-r5115s/p/585511',
  },
  description: 'The key is the column identifier',
})

export const ComputeExpressionRequestSchema = t.Object(
  { encryptedExpression: EncryptedExpressionSchema, productValues: ProductValuesSchema },
  {
    description:
      'The request message to compute an expression based on the provided product values',
  },
)

export const ConfigureAutoImportIntervalRequestSchema = t.Object(
  {
    interval: t.String({
      pattern:
        '(00:1[5-9])|(00:[2-5][0-9])|(0[1-9]:[0-5][0-9])|(1[0-9]:[0-5][0-9])|(2[0-3]:[0-5][0-9])',
      example: '04:00:00',
      description: 'Indicate the interval in time span. (i.e. "04:00:00" for every 4 hours)',
    }),
  },
  { description: 'The message request to configure the auto import interval' },
)

export const ConfigureAutomaticTransitionRequestSchema = t.Object({
  automaticTransitions: t.Array(AutomaticTransitionSchema),
})

export const ConfigureCatalogColumnCatalogRequestSchema = t.Object(
  { catalogColumn: CatalogColumnSchema },
  { description: 'The request to configure a catalog column' },
)

export const ConfigureCategoryRequestSchema = t.Object(
  {
    channelCatalogCategories: t.Array(ChannelCatalogCategoryConfigurationSchema),
    overrideSubCategoryMappings: t.Boolean({
      example: 'true',
      description:
        'Great feature! In case of mapping to parent channel category, you can ask to override the mapping of all sub channel category to this catalog category path',
    }),
  },
  {
    description:
      'The request message to make a mapping between catalog category path and a channel category path',
  },
)

export const ConsumptionAvailabilityStatusSchema = t.UnionEnum(
  ['Available', 'Degraded', 'Unavailable'],
  { description: 'The subscription consumption status', default: undefined },
)

export const ContractBillingPeriodInfoSchema = t.Object(
  {
    amountBillingPeriodDiscount: t.Optional(
      t.Number({
        format: 'double',
        example: '20.0',
        description: 'The amount discounted related to the billing period',
      }),
    ),
    billingPeriodInMonth: t.Optional(BillingPeriodInMonthSchema),
    billingPeriodPercentDiscount: t.Optional(
      t.Number({
        format: 'double',
        example: '10.0',
        description: 'The discount percent related to the billing period',
      }),
    ),
  },
  { description: 'Describe the billing period information related to the offer.' },
)

export const ContractBonusInfoSchema = t.Object(
  { bonuses: t.Array(BonusInfoSchema) },
  { description: 'Describe the bonus information related to your current contract.' },
)

export const ContractClickInfoSchema = t.Object(
  {
    additionalClickPrice: t.Optional(
      t.Number({
        format: 'double',
        example: '0.001',
        description: 'The addition click price in the offer',
      }),
    ),
    clickIncluded: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '5000',
        description: 'The click included in the offer',
      }),
    ),
    initialOfferClickIncluded: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '5000',
        description: 'The click included in your current contract',
      }),
    ),
  },
  { description: 'Describe the click information related to the offer.' },
)

export const CouponOfferCodeSchema = t.String({
  pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
  example: '04efc310-bc25-4710-a83a-faf200284fe5',
  description: 'Your special coupon offer identifier',
})

export const PaymentMethodSchema = t.UnionEnum(
  ['Transfer', 'Debit', 'Paypal', 'Check', 'CreditNote', 'Loss', 'OnlinePayment'],
  { description: 'Payment method', default: 'OnlinePayment' },
)

export const FixedAndVariableClickModelInfoSchema = t.Object(
  { clickIncludedAndAdditionalClickPrices: t.Array(ClickIncludedAndAdditionalClickPriceSchema) },
  {
    description: 'Internal usage: Old offer type. Describe the fix and variable model information',
  },
)

export const OfferIdSchema = t.Integer({
  format: 'int32',
  minimum: 1,
  maximum: 2147483647,
  example: '1',
  description: 'The offer id based on /offers. Not a free offer of course.',
})

export const VariableModelInfoSchema = t.Object(
  {
    clickIncludedAndVariablePrices: t.Array(ClickIncludedAndVariablePriceSchema, {
      description: 'Click included with variable pricing information',
    }),
    overflowClickCount: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The overflow click count',
    }),
    overflowClickPrice: t.Number({ format: 'double', description: 'The overflow click price' }),
  },
  {
    description: 'Internal usage: Old offer type. Describe the fix and variable model information',
  },
)

export const ContractCommitmentInfoSchema = t.Object(
  {
    commercialCreatorUserId: t.Optional(
      t.String({
        pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
        example: '6e07814d-26a9-494b-91b2-e5ed0b9aba8c',
        description: 'The commercial that is responsible of the creation of your account',
      }),
    ),
    commercialUserId: t.Optional(
      t.String({
        pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
        example: '0ddc2b79-10fe-4071-8161-42faa897082f',
        description: 'Your current commercial user id',
      }),
    ),
    commitmentCalculatedFinishDate: t.Optional(
      t.Date({
        example: '2017-06-02',
        description: 'The commitment end date related to the offer',
      }),
    ),
    commitmentPeriodInMonth: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: 'The commitment period in month related to the offer',
      }),
    ),
    contractType: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1234',
        description: 'Internal usage: Old offer type. Your contract type',
      }),
    ),
    couponOfferCode: t.Optional(CouponOfferCodeSchema),
    currentContractId: t.Optional(
      t.String({
        pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
        example: 'dce56457-aa23-478d-8d76-b56eb9be799f',
        description: 'Your current contract id',
      }),
    ),
    currentContractTerminationDate: t.Optional(
      t.Date({ example: '2017-06-02', description: 'The current contract termination date' }),
    ),
    currentCustomerPaymentMethod: t.Optional(PaymentMethodSchema),
    fixedAndVariableClickInfo: t.Optional(FixedAndVariableClickModelInfoSchema),
    isCustomerWantsToTerminateHisContract: t.Optional(
      t.Boolean({
        example: 'false',
        description: "If true, this means you want to leave us and that's sad... :'-(",
      }),
    ),
    isModelMustBeTransmittedInNewContract: t.Optional(
      t.Boolean({
        example: 'false',
        description:
          'Internal usage: Old offer type. Is the current contract model needs to be converted into a new contract type',
      }),
    ),
    minBillingPeriodInMonths: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: 'The minimum billing period in month authorized for this offer.',
      }),
    ),
    model: t.Optional(
      t.String({
        example: 'BLABLA',
        description: 'Interal usage: Old offer type. The model description',
      }),
    ),
    newContractStartDate: t.Optional(
      t.Date({
        example: '2017-05-01T13:02:24',
        description: 'The start date related to the offer',
      }),
    ),
    offerId: t.Optional(OfferIdSchema),
    offerName: t.Optional(t.String({ example: 'Premium', description: 'The offer Name' })),
    paymentDelayInDays: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: 'The payment delay in days related to the offer',
      }),
    ),
    paymentMethodAuthorized: t.Optional(PaymentMethodSchema),
    requestedPaymentMethod: t.Optional(PaymentMethodSchema),
    trialPeriodFinishDate: t.Optional(
      t.Date({ description: 'The trial period end date related to the offer' }),
    ),
    trialPeriodInMonth: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '0',
        description: 'The trial period in month related to the offer',
      }),
    ),
    variableModelInfo: t.Optional(VariableModelInfoSchema),
  },
  { description: 'Describe the commitment information related to the offer.' },
)

export const PromotionalCodeValiditySchema = t.UnionEnum(
  ['None', 'Valid', 'Invalid', 'ExpiredOrInactive'],
  { example: 'Valid', description: 'Indicate the validaty of the discount', default: undefined },
)

export const ContractDiscountInfoSchema = t.Object(
  {
    amountCodePromoDiscount: t.Optional(
      t.Number({ format: 'double', example: '101.42', description: 'The discount amount' }),
    ),
    amountCodePromoDiscountPerMonth: t.Optional(
      t.Number({
        format: 'double',
        example: '101.42',
        description: 'The amount discounted per month',
      }),
    ),
    couponDiscountCode: t.Optional(
      t.String({ example: 'I-LOVE-BEEZUP', description: 'The discount code' }),
    ),
    couponDiscountId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: 'Internal use: The discount id',
      }),
    ),
    customerHasActualDiscount: t.Optional(
      t.Boolean({
        example: 'true',
        description: 'Do you have currently a discount on your contract ?',
      }),
    ),
    discountDurationInMonth: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: 'Duration of the discount in month',
      }),
    ),
    isCouponDiscountLinkedToCouponOffer: t.Optional(
      t.Boolean({ example: 'true', description: 'Is this discount is related to a coupon offer' }),
    ),
    percentDiscount: t.Optional(
      t.Number({ format: 'double', example: '20.0', description: 'Percentage of the discount' }),
    ),
    promotionalCodeValidity: t.Optional(PromotionalCodeValiditySchema),
  },
  { description: 'Describe the discount information related to the offer.' },
)

export const ContractIdSchema = t.String({
  pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
  example: '7098487a-86f6-4322-b8a5-b67f7363b3e7',
  description: 'Your contract identifier',
})

export const StoreCountSchema = t.Integer({
  format: 'int32',
  minimum: 1,
  maximum: 2147483647,
  example: '1',
  description: 'The store count you want to have in your contract.',
})

export const ContractInfoSchema = t.Object(
  {
    additionalClickPrice: t.Optional(
      t.Number({ format: 'double', description: 'Additional click price' }),
    ),
    billingPeriodInMonth: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The billing period in month',
      }),
    ),
    billingPeriodPercentDiscount: t.Optional(
      t.Number({
        format: 'double',
        description: 'The percent discount related to the billing period',
      }),
    ),
    clickIncluded: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The click included',
      }),
    ),
    commitmentCalculatedFinishUtcDate: t.Optional(
      t.Date({ description: 'The calculated end date of commitment' }),
    ),
    commitmentPeriodInMonth: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The commitment period in month',
      }),
    ),
    contractId: t.Optional(ContractIdSchema),
    currencyCode: t.Optional(BeezUPCommonCurrencyCodeSchema),
    discountDurationInMonth: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The discount duration in month',
      }),
    ),
    discountEndUtcDate: t.Optional(t.Date({ description: 'The end of your discount' })),
    fixedAndVariableClickInfo: t.Optional(FixedAndVariableClickModelInfoSchema),
    fixedPrice: t.Optional(
      t.Number({ format: 'double', description: 'The fixed price of your contract' }),
    ),
    ipUserCreation: t.Optional(
      t.String({ description: 'The IP of the user who creates the contract' }),
    ),
    ipUserModification: t.Optional(
      t.String({ description: 'The IP of the user who modified the contract' }),
    ),
    isCommitmentRenewalAutomatically: t.Optional(
      t.Boolean({ description: 'Is commitment is automatically renewed' }),
    ),
    isModifiableContract: t.Optional(t.Boolean({ description: 'Is the contract is modifiable ?' })),
    offerId: t.Optional(OfferIdSchema),
    offerName: t.Optional(t.String({ description: 'The offer name based on /offers' })),
    percentDiscount: t.Optional(
      t.Number({ format: 'double', description: 'The percent of the discount' }),
    ),
    startUtcDate: t.Optional(t.Date({ description: 'The start date of your contract' })),
    storeCount: t.Optional(StoreCountSchema),
    trialPeriodInMonth: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The trial period in month',
      }),
    ),
    variableModelInfo: t.Optional(VariableModelInfoSchema),
  },
  { description: 'Describe the conditions of a contract' },
)

export const ContractMoneyInfoSchema = t.Object(
  {
    amountExcludingTaxesAndExcludingCodePromoDiscountIncludingBillingPeriodDiscount: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The amount excluding taxes and excluding code promo discount including billing period discount.',
      }),
    ),
    amountExcludingTaxesAndExcludingDiscounts: t.Optional(
      t.Number({
        format: 'double',
        description: 'The amount excluding taxes and excluding discounts.',
      }),
    ),
    amountExcludingTaxesIncludingDiscounts: t.Optional(
      t.Number({
        format: 'double',
        description: 'The amount excluding taxes including discounts.',
      }),
    ),
    amountExcludingTaxesIncludingDiscountsPerMonth: t.Optional(
      t.Number({
        format: 'double',
        description: 'The amount excluding taxes including discounts per month.',
      }),
    ),
    amountIncludingTaxesExcludingDiscountIncludingBillingPeriodDiscount: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The amount including taxes excluding discount including billing period discount.',
      }),
    ),
    amountIncludingTaxesIncludingDiscounts: t.Optional(
      t.Number({
        format: 'double',
        description: 'The amount including taxes including discounts.',
      }),
    ),
    amountTaxesExcludingDiscountIncludingBillingPeriodDiscount: t.Optional(
      t.Number({
        format: 'double',
        description: 'The taxes excluding discount including billing period discount.',
      }),
    ),
    amountTaxesIncludingDiscounts: t.Optional(
      t.Number({ format: 'double', description: 'Taxes including discounts.' }),
    ),
    currencyCode: t.Optional(BeezUPCommonCurrencyCodeSchema),
    initialOfferFixedPrice: t.Optional(
      t.Number({ format: 'double', description: 'The initial offer fixed price.' }),
    ),
    vatPercent: t.Optional(t.Number({ format: 'double', description: 'The VAT percent.' })),
  },
  { description: 'Describe the pricing information related to the offer.' },
)

export const ContractStoreInfoSchema = t.Object(
  {
    additionalStorePrice: t.Optional(
      t.Number({ format: 'double', description: 'The additional store price.' }),
    ),
    maxStoreCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum store count related to the offer.',
      }),
    ),
    minStoreCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The minimum store count related to the offer.',
      }),
    ),
    ownedStoreCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The owned store count.',
      }),
    ),
    storeCount: t.Optional(StoreCountSchema),
    storeIncluded: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The store count included in the offer.',
      }),
    ),
  },
  { description: 'Describe the store information related to the offer.' },
)

export const ContractTerminationReasonSchema = t.String({
  example: "I'm crazy, I want to leave your splendid service...",
  description: 'The termination reason, if your current contract is scheduled to be terminated.',
})

export const ContractTerminationReasonTypeSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
  example: '1',
  description:
    'The contract termination reason type identifier, if your current contract is scheduled to be terminated. The value is based on the list of values /user/lov/ContractTerminationReason',
})

export const LinksTerminateCurrentContractLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksReactivateCurrentContractLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const CurrentContractInfoLinksSchema = t.Object({
  disable: t.Optional(LinksTerminateCurrentContractLinkSchema),
  reenable: t.Optional(LinksReactivateCurrentContractLinkSchema),
})

export const CurrentContractInfoSchema = t.Intersect([
  ContractInfoSchema,
  t.Object(
    { links: CurrentContractInfoLinksSchema },
    { description: 'Get the conditions of your current contract' },
  ),
])

export const LinksCreateContractLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksGetContractsLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const ContractsLinksSchema = t.Object({
  create: t.Optional(LinksCreateContractLinkSchema),
  self: t.Optional(LinksGetContractsLinkSchema),
})

export const LinksDeleteNextContractLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const NextContractInfoLinksSchema = t.Object({
  delete: t.Optional(LinksDeleteNextContractLinkSchema),
})

export const NextContractInfoSchema = t.Intersect([
  ContractInfoSchema,
  t.Object(
    { links: NextContractInfoLinksSchema },
    { description: 'Get the conditions of your next contract' },
  ),
])

export const ContractsSchema = t.Object({
  current: t.Optional(CurrentContractInfoSchema),
  links: ContractsLinksSchema,
  next: t.Optional(NextContractInfoSchema),
})

export const CopyOptimisationRequestSchema = t.Object(
  {
    channelIdSource: BeezUPCommonChannelIdSchema,
    channelIdTarget: BeezUPCommonChannelIdSchema,
    keepExistingOptimisation: t.Boolean({
      example: 'false',
      description: 'If true the existing optimisation will be kept',
    }),
  },
  { description: 'Copy the optimisation between 2 channels' },
)

export const CopyOptimisationResponseSchema = t.Object(
  {
    catalogProductCount: t.Integer({
      maximum: 9007199254740991,
      example: '101',
      description: 'The catalog product count',
    }),
    channel: BeezUPCommonChannelBasicInfoSchema,
    enabledProductCount: t.Integer({
      maximum: 9007199254740991,
      example: '101',
      description: 'The enabled product count',
    }),
  },
  { description: 'Products optimisatisation copied' },
)

export const CouponDiscountCodeSchema = t.String({
  example: 'I-LOVE-BEEZUP',
  description: 'The coupon discount code',
})

export const OfferRequestSchema = t.Object({
  billingPeriodInMonth: BillingPeriodInMonthSchema,
  couponDiscountCode: t.Optional(CouponDiscountCodeSchema),
  couponOfferCode: t.Optional(CouponOfferCodeSchema),
  offerId: OfferIdSchema,
  storeCount: StoreCountSchema,
})

export const CreateContractSchema = OfferRequestSchema

export const CreateContractResponseLinksSchema = t.Object({
  contracts: t.Optional(LinksGetContractsLinkSchema),
  self: t.Optional(LinksCreateContractLinkSchema),
})

export const CreateContractResponseSchema = t.Object({
  info: t.Optional(BeezUPCommonInfoSummariesSchema),
  links: t.Optional(CreateContractResponseLinksSchema),
})

export const CreateCustomColumnRequestSchema = t.Object(
  {
    displayGroupName: DisplayGroupNameSchema,
    encryptedBlocklyExpression: EncryptedBlocklyExpressionSchema,
    encryptedExpression: EncryptedExpressionSchema,
    userColumnName: UserColumNameSchema,
  },
  { description: 'The request message to create a custom column' },
)

export const OptimisationActionNameSchema = t.UnionEnum(['reenable', 'disable'], {
  example: 'reenable',
  description: 'The optimisation action',
  default: undefined,
})

export const CreateRuleRequestSchema = t.Object({
  endUtcDate: t.Optional(
    t.Date({
      example: '2017-09-30T10:42:40.001Z',
      description: 'The end validity utc date of the rule',
    }),
  ),
  optimisationActionName: OptimisationActionNameSchema,
  reportFilterId: t.String({
    pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
    example: 'fb19c53c-2f63-4262-9d94-2d7faa500acd',
    description: 'The report filter to use for the rule',
  }),
  ruleName: t.String({ example: 'My rule', description: 'The name of the rule' }),
  startUtcDate: t.Optional(
    t.Date({
      example: '2016-08-29T09:12:33.001Z',
      description: 'The start validity utc date of the rule',
    }),
  ),
})

export const StoreCountryIsoCodeAlpha3Schema = t.String({
  example: 'DEU',
  description: 'The country iso code alpha 3 based on the list of values /user/lov/StoreCountry',
})

export const StoreNameSchema = t.String({
  example: 'My Store',
  description: 'The store name. Must be unique.',
})

export const StoreSectorSchema = t.String({
  example: 'ANIMALERIE',
  description: "The store's sector based on the list of values /user/lov/ParamSector",
})

export const StoreSectorsSchema = t.Array(StoreSectorSchema, {
  example: ['ANIMALERIE', 'AUTOMOTO'],
  description: "The store's sectors based on the list of values /user/lov/ParamSector",
})

export const StoreUrlSchema = t.String({
  pattern: '^(https?:\\/\\/)?([\\da-z\\.-]+)\\.([a-z\\.]{2,6})([\\/\\w \\.-]*)*\\/?$',
  example: 'http://www.mystore.com',
  description: 'The url of your store',
})

export const CreateStoreRequestSchema = t.Object(
  {
    countryIsoCodeAlpha3: StoreCountryIsoCodeAlpha3Schema,
    id: t.Optional(BeezUPCommonStoreIdSchema),
    name: StoreNameSchema,
    sectors: StoreSectorsSchema,
    url: StoreUrlSchema,
  },
  {
    description:
      'The request to create a store. The store identifier is optional, if null it will be automatically computed.',
  },
)

export const SubscriptionMerchantApplicationNameSchema = t.String({
  example: 'MyApp',
  description: 'The name of your application',
})

export const SubscriptionMerchantApplicationVersionSchema = t.String({
  example: '1.0',
  description: 'The version of your application',
  default: '1.0',
})

export const EmailSchema = t.String({
  format: 'email',
  pattern: '^(.+)@(.+)$',
  example: 'paulsimon@mysupercompany.com',
  description: 'The email',
})

export const SubscriptionNameSchema = t.String({
  example: 'MySubscriptionName',
  description: 'The subscription name you want to use',
})

export const HttpUrlSchema = t.String({
  pattern: '^(https?:\\/\\/)?([\\da-z\\.-]+)\\.([a-z\\.]{2,6})([\\/\\w \\.-]*)*\\/?$',
  example: 'http://www.mydomain.com',
  description:
    'The URL <a href="https://en.wikipedia.org/wiki/URL">https://en.wikipedia.org/wiki/URL</a>',
})

export const CreateSubscriptionRequestSchema = t.Object({
  merchantApplicationName: SubscriptionMerchantApplicationNameSchema,
  merchantApplicationVersion: SubscriptionMerchantApplicationVersionSchema,
  merchantEmailAlert: t.Optional(EmailSchema),
  name: SubscriptionNameSchema,
  targetUrl: HttpUrlSchema,
})

export const ExpirationMonthSchema = t.Integer({
  format: 'int32',
  minimum: 1,
  maximum: 12,
  example: '12',
  description: 'Expiration Month',
})

export const ExpirationYearSchema = t.Integer({
  format: 'int32',
  minimum: 2017,
  maximum: 9000,
  example: '2017',
  description: 'Expiration Year',
})

export const CreditCardInfoSchema = t.Object({
  cardNumber: CardNumberSchema,
  cardVerificationCode: CardVerificationCodeSchema,
  expirationMonth: ExpirationMonthSchema,
  expirationYear: ExpirationYearSchema,
})

export const CreditCardInfoWithCardTypeSchema = t.Object({
  cardNumber: CardNumberSchema,
  cardType: t.String({
    example: 'VISA',
    description: 'Your credit card type. Example: VISA, MasterCard, etc...',
  }),
  expirationMonth: ExpirationMonthSchema,
  expirationYear: ExpirationYearSchema,
})

export const CreditCardInfoResponseLinksSchema = t.Object(
  { saveCreditCardInfo: LinksSaveCreditCardInfoLinkSchema, self: LinksGetCreditCardInfoLinkSchema },
  { description: 'The different actions you can make on this offer' },
)

export const CreditCardInfoResponseSchema = t.Object({
  creditCardInfo: t.Optional(CreditCardInfoWithCardTypeSchema),
  currentPaymentMethod: PaymentMethodSchema,
  info: t.Optional(BeezUPCommonInfoSummariesSchema),
  links: CreditCardInfoResponseLinksSchema,
})

export const CultureNameSchema = t.String({
  example: 'en',
  description: 'If the error is translated, the culture name will be indicated',
})

export const CurrencyCodeSchema = t.String({
  pattern: '^[A-Z]{3}$',
  example: 'EUR',
  description:
    'The currency code <a href="https://en.wikipedia.org/wiki/ISO_4217">(ISO 4217)</a>\n',
})

export const LinksCatalogDeleteCustomColumnLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksCatalogGetCustomColumnExpressionLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksCatalogChangeCustomColumnUserNameLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksCatalogSaveCustomColumnLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksCatalogChangeCustomColumnExpressionLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const CustomColumnLinksSchema = t.Object({
  delete: LinksCatalogDeleteCustomColumnLinkSchema,
  expression: LinksCatalogGetCustomColumnExpressionLinkSchema,
  rename: LinksCatalogChangeCustomColumnUserNameLinkSchema,
  save: LinksCatalogSaveCustomColumnLinkSchema,
  saveExpression: LinksCatalogChangeCustomColumnExpressionLinkSchema,
})

export const CustomColumnSchema = t.Object(
  {
    catalogColumnDependencies: t.Optional(t.Array(CatalogColumnNameSchema)),
    configuration: ColumnConfigurationSchema,
    id: ColumnIdSchema,
    links: CustomColumnLinksSchema,
    userColumName: UserColumNameSchema,
  },
  { description: 'The custom column configuration' },
)

export const CustomColumnListLinksSchema = t.Object({
  add: t.Optional(LinksCatalogSaveCustomColumnLinkSchema),
  self: LinksCatalogGetCustomColumnsLinkSchema,
})

export const CustomColumnListSchema = t.Object({
  customColumns: t.Array(CustomColumnSchema),
  links: CustomColumnListLinksSchema,
})

export const LinksGetFriendInfoLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksGetOfferLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksGetInvoicesLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksLogoutLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksGetCustomerIndexLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksGetStandardOffersLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksGetStoresLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const CustomerIndexLinksSchema = t.Object(
  {
    accountInfo: LinksGetUserAccountInfoLinkSchema,
    billingPeriods: LinksGetBillingPeriodsLinkSchema,
    contracts: t.Optional(LinksGetContractsLinkSchema),
    friendInfo: LinksGetFriendInfoLinkSchema,
    getOffer: t.Optional(LinksGetOfferLinkSchema),
    invoices: t.Optional(LinksGetInvoicesLinkSchema),
    logout: t.Optional(LinksLogoutLinkSchema),
    self: LinksGetCustomerIndexLinkSchema,
    standardOffers: LinksGetStandardOffersLinkSchema,
    stores: t.Optional(LinksGetStoresLinkSchema),
  },
  { description: 'Gives you want you can do on this API' },
)

export const CustomerIndexLovLinksSchema = t.Object({
  activeOfferLov: t.Optional(BeezUPCommonLOVLink3Schema),
  beezUPTimeZoneLov: t.Optional(BeezUPCommonLOVLink3Schema),
  contractTerminationReasonLov: t.Optional(BeezUPCommonLOVLink3Schema),
  countryLov: t.Optional(BeezUPCommonLOVLink3Schema),
  customerStatusLov: t.Optional(BeezUPCommonLOVLink3Schema),
  invoicePaymentStatusLov: t.Optional(BeezUPCommonLOVLink3Schema),
  offerLov: t.Optional(BeezUPCommonLOVLink3Schema),
  storeCountryLov: t.Optional(BeezUPCommonLOVLink3Schema),
  storeSectorLov: t.Optional(BeezUPCommonLOVLink3Schema),
})

export const CustomerIndexSchema = t.Object(
  { links: CustomerIndexLinksSchema, lovLinks: CustomerIndexLovLinksSchema },
  { description: 'The index of the customer API' },
)

export const DateSearchTypeSchema = t.UnionEnum(
  ['Modification', 'Purchase', 'MarketPlaceModification'],
  { description: 'Indicates on which date you want to make the filter', default: 'Modification' },
)

export const LinksImportationConfigureCatalogColumnLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksImportationIgnoreColumnLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksImportationMapCatalogColumnLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksImportationReattendColumnLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksImportationUnmapCatalogColumnLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const DetectedCatalogColumnLinksSchema = t.Object({
  configure: t.Optional(LinksImportationConfigureCatalogColumnLinkSchema),
  ignore: t.Optional(LinksImportationIgnoreColumnLinkSchema),
  map: t.Optional(LinksImportationMapCatalogColumnLinkSchema),
  reattend: t.Optional(LinksImportationReattendColumnLinkSchema),
  unmap: t.Optional(LinksImportationUnmapCatalogColumnLinkSchema),
})

export const DetectedCatalogColumnSchema = t.Intersect([
  CatalogColumnSchema,
  t.Object(
    { links: DetectedCatalogColumnLinksSchema },
    { description: 'The catalog column detected during the first parsing step' },
  ),
])

export const LinksImportationGetDetectedCatalogColumnsLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const DetectedCatalogColumnListLinksSchema = t.Object({
  self: LinksImportationGetDetectedCatalogColumnsLinkSchema,
})

export const DetectedCatalogColumnListSchema = t.Object(
  {
    detectedCatalogColumns: t.Optional(
      t.Array(DetectedCatalogColumnSchema, { description: 'Contains all deteted catalog columns' }),
    ),
    links: DetectedCatalogColumnListLinksSchema,
  },
  { description: 'The list of detected catalog column' },
)

export const DocUrlSchema = t.String({
  format: 'uri',
  example: 'https://api-docs.imn.io/#operation/EnableChannelCatalog',
  description: 'The documentation related to this operation.',
})

export const ErrorCodeSchema = t.String({ description: 'Error Code' })

export const UserErrorMessageArgumentsSchema = t.Record(t.String(), t.Object({}), {
  description: 'a dictionary string/object',
})

export const UserErrorMessageSchema = t.Object({
  arguments: t.Optional(UserErrorMessageArgumentsSchema),
  code: ErrorCodeSchema,
  cultureName: t.Optional(CultureNameSchema),
  docUrl: t.Optional(DocUrlSchema),
  message: t.String({
    example: 'There is already an importation in progress: b24d0dd8-a561-478a-9b26-34f573f03527\n',
    description: 'The error message',
  }),
})

export const ErrorResponseMessageSchema = t.Object({
  errors: t.Array(UserErrorMessageSchema, { uniqueItems: false }),
})

export const ErrorResponseMessagePaymentRequiredLinksSchema = t.Object({
  offer: LinksGetOfferLinkSchema,
})

export const ErrorResponseMessagePaymentRequiredSchema = t.Intersect([
  BeezUPCommonErrorResponseMessageSchema,
  t.Object({ links: ErrorResponseMessagePaymentRequiredLinksSchema }),
])

export const ExceptionDetailSchema = t.Object({
  helpLink: t.Optional(t.String()),
  message: t.Optional(t.String()),
  stackTrace: t.Optional(t.String()),
  type: t.Optional(t.String()),
})

export const ErrorSummarySchema = t.Object({
  errorArguments: t.Optional(t.Record(t.String(), t.String())),
  errorCode: t.Optional(t.String()),
  errorGuid: t.Optional(t.String({ format: 'uuid' })),
  errorMessage: t.Optional(t.String()),
  exceptionDetail: t.Optional(ExceptionDetailSchema),
  objectName: t.Optional(t.String()),
  propertyName: t.Optional(t.String()),
  propertyValue: t.Optional(t.String()),
  source: t.Optional(t.String()),
  technicalErrorMessage: t.Optional(t.String()),
  utcDate: t.Optional(t.Date()),
})

export const ExchangedMessagesItemSchema = t.Object({
  operationName: t.String(),
  requestUri: t.Optional(t.String({ format: 'uri' })),
  requestUtcDate: t.Optional(t.Date()),
  responseUri: t.Optional(t.String({ format: 'uri' })),
  responseUtcDate: t.Optional(t.Date()),
})

export const LinksConfigureChannelCatalogExclusionFiltersLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const ExclusionFiltersResponseLinksSchema = t.Object({
  configure: t.Optional(LinksConfigureChannelCatalogExclusionFiltersLinkSchema),
  self: LinksGetChannelCatalogExclusionFiltersLinkSchema,
})

export const ExclusionFiltersResponseSchema = t.Object({
  exclusionFilters: t.Optional(ExclusionFiltersSchema),
  links: ExclusionFiltersResponseLinksSchema,
})

export const ExecutionIdSchema = t.String({
  pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
  example: 'bf3bc288-604c-4267-925e-66b1a15dca75',
  description: 'The execution identifier of the catalog importation',
})

export const ExportOrderListFormatSchema = t.Literal('csv', {
  example: 'csv',
  description: 'The type of the file to export',
  default: 'csv',
})

export const InvoiceAvailabilityTypeSchema = t.String({
  example: 'All',
  description: 'Indicates on which invoice availability to filter',
})

export const MarketplaceOrderIdSchema = t.String({
  example: 'AMAZON12345',
  description: 'The order marketplace identifier',
})

export const OrderMerchantInfoSynchronizationStatusSchema = t.String({
  example: 'All',
  description: 'Indicates on which order merchant info synchronization status to filter',
})

export const OrderBuyerNameSchema = t.String({ example: 'Monroe', description: 'Buyer full name' })

export const OrderMerchantOrderIdSchema = t.String({
  example: 'MyOrderMerchantId',
  description: 'The order merchant identifier',
})

export const OrderListRequestWithoutPaginationSchema = t.Object({
  accountIds: t.Optional(
    t.Array(AccountIdSchema, { example: ['12345'], description: 'Account Id list' }),
  ),
  beezUPOrderStatuses: t.Optional(t.Array(BeezUPOrderStatusSchema, { example: ['InProgress'] })),
  beginPeriodUtcDate: t.Date({
    example: '2017-03-01T13:10:01Z',
    description:
      'The begin period you want to make the search. \\\nThe period MUST not be greater than 62 days.\nThe begin period MUST be lower than the end period.\n',
  }),
  dateSearchType: t.Optional(DateSearchTypeSchema),
  endPeriodUtcDate: t.Date({
    example: '2017-04-01T13:10:01Z',
    description:
      'The end period of you search. \\\nThe period MUST not be greater than 62 days. \\\nThe end period MUST be greater than the begin period.\nThe end period MUST be lower to the current date.\n',
  }),
  invoiceAvailabilityType: t.Optional(InvoiceAvailabilityTypeSchema),
  marketplaceBusinessCodes: t.Optional(
    t.Array(BeezUPCommonMarketplaceBusinessCodeSchema, { example: ['PRICEMINISTER'] }),
  ),
  marketplaceOrderIds: t.Optional(
    t.Array(MarketplaceOrderIdSchema, { example: ['AmazonOrderId1234'] }),
  ),
  marketplaceTechnicalCodes: t.Optional(
    t.Array(BeezUPCommonMarketplaceTechnicalCodeSchema, { example: ['PriceMinister'] }),
  ),
  orderMerchantInfoSynchronizationStatus: t.Optional(OrderMerchantInfoSynchronizationStatusSchema),
  order_Buyer_Name: t.Optional(OrderBuyerNameSchema),
  order_MerchantOrderIds: t.Optional(
    t.Array(OrderMerchantOrderIdSchema, {
      example: ['MyOrderId1234'],
      description: 'Merchant order id list',
    }),
  ),
  storeIds: t.Optional(t.Array(BeezUPCommonStoreIdSchema, { description: 'Store Id list' })),
})

export const ExportOrderListRequestSchema = t.Object(
  {
    format: t.Optional(ExportOrderListFormatSchema),
    orderListRequestWithoutPagination: OrderListRequestWithoutPaginationSchema,
    storeId: BeezUPCommonStoreIdSchema,
  },
  {
    description:
      'The message request to export order list. The store identifier is requested to regroup the exportations.',
  },
)

export const FilterOperatorDataTypeSchema = t.UnionEnum(['string', 'number'], {
  example: 'string',
  description: 'Data type of the operator',
  default: 'string',
})

export const FilterOperatorSchema = t.Object(
  {
    expectedChannelColumnDataType: t.Optional(FilterOperatorDataTypeSchema),
    expectedValueDataType: t.Optional(FilterOperatorDataTypeSchema),
    name: t.Optional(FilterOperatorNameSchema),
    valueRequired: t.Optional(
      t.Boolean({ example: 'true', description: 'This operator requires a value' }),
    ),
  },
  { description: 'The filter operator' },
)

export const FooterContentHtmlSchema = t.String({
  maxLength: 1000,
  description: 'Footer Content HTML',
})

export const FriendCountryIsoCodeAlpha3Schema = t.String({
  example: 'USA',
  description: "Your friend's user country iso code alpha 3",
})

export const FriendEmailSchema = t.String({
  format: 'email',
  pattern: '^([a-zA-Z0-9_\\-\\.]+)@([a-zA-Z0-9_\\-\\.]+)\\.([a-zA-Z]{2,5})$',
  example: 'humphray.bogart@yahoo.ma',
  description: "Your friend's user email",
})

export const FriendProfilePictureUrlSchema = t.String({
  pattern: '^(https?:\\/\\/)?([\\da-z\\.-]+)\\.([a-z\\.]{2,6})([\\/\\w \\.-]*)*\\/?$',
  example:
    'https://www.biography.com/.image/c_fill,cs_srgb,dpr_1.0,g_face,h_300,q_80,w_300/MTE4MDAzNDEwNDU3MjMyOTEw/humphrey-bogart-9217486-1-402.jpg',
  description: "Your friend's user profile picture url",
})

export const FunctionalitySchema = t.Object({
  code: t.String({ example: 'MARKETMANA', description: 'The functionality code' }),
  order: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    example: '1',
    description: 'UI purpose: Indicate the position of the functionality',
  }),
})

export const FunctionalityRightInfoSchema = t.Object(
  {
    functionalityCode: t.String({ example: 'COMPAMANA', description: 'The functionality code' }),
    maxValueInterger: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: '10',
        description: 'The max value for this functionality code considering your rights',
      }),
    ),
    unlimited: t.Optional(
      t.Boolean({ example: 'true', description: 'If you can use this functionality unlimitedly' }),
    ),
  },
  { description: 'Describe the rights for a functionality' },
)

export const MarketplaceAccountIdSchema = t.Integer({
  maximum: 9007199254740991,
  example: '50',
  description: 'Marketplace Account Identifier',
})

export const InvoiceSequenceNumberSchema = t.Integer({
  minimum: 0,
  maximum: 9007199254740991,
  example: '879',
  description: 'Invoice Sequence Number',
})

export const MarketplaceTechnicalCodeSchema = t.String({
  example: 'CDISCOUNT',
  description: 'Marketplace Technical Code',
})

export const GenerateBatchOrderInvoiceRequestItemSchema = t.Object({
  accountId: MarketplaceAccountIdSchema,
  beezUPOrderUUID: BeezUPOrderUUIDSchema,
  invoiceSequenceNumber: InvoiceSequenceNumberSchema,
  marketplaceTechnicalCode: MarketplaceTechnicalCodeSchema,
})

export const GenerateBatchOrderInvoiceErrorResponseItemDetailSchema = t.Object({
  errorMessage: t.Optional(UserErrorMessageSchema),
  request: t.Optional(GenerateBatchOrderInvoiceRequestItemSchema),
})

export const GenerateBatchOrderInvoiceErrorResponseItemDetailsSchema = t.Array(
  GenerateBatchOrderInvoiceErrorResponseItemDetailSchema,
)

export const GenerateBatchOrderInvoiceErrorResponseItemSchema = t.Object({
  count: t.Integer({ maximum: 9007199254740991 }),
  errorType: t.String(),
  errors: GenerateBatchOrderInvoiceErrorResponseItemDetailsSchema,
})

export const GenerateBatchOrderInvoiceRequestSchema = t.Array(
  GenerateBatchOrderInvoiceRequestItemSchema,
)

export const InvoiceLocationSchema = t.String()

export const GenerateOrderInvoiceResponseSchema = t.Object({
  accountId: MarketplaceAccountIdSchema,
  beezUPOrderUUID: BeezUPOrderUUIDSchema,
  invoiceLocation: t.Optional(InvoiceLocationSchema),
  invoiceSequenceNumber: t.Optional(InvoiceSequenceNumberSchema),
  marketplaceTechnicalCode: MarketplaceTechnicalCodeSchema,
})

export const GenerateBatchOrderInvoiceResponseSchema = t.Array(GenerateOrderInvoiceResponseSchema)

export const GenerateOrderInvoiceRequestSchema = t.Object({
  invoiceSequenceNumber: t.Optional(InvoiceSequenceNumberSchema),
})

export const ProductSetVisibilityCriteriaLogicTypeSchema = t.UnionEnum(['funnel', 'cumulative'], {
  description:
    'Indicate how you want to combine the filters:\n* funnel: You will get the products which meet at least one of the product set criterion. The criteria are applied in the following order:\n  - categorization\n  - exclusion filters\n  - deactivations\n* cumulative: You will get the products which have all the product set criteria\n',
  default: undefined,
})

export const ProductSetVisibilityCriteriaSchema = t.Object({
  disabled: t.Optional(
    t.Boolean({
      example: 'false',
      description: 'Search disabled products. If null the filter will not be taken in account.',
    }),
  ),
  excluded: t.Optional(
    t.Boolean({
      example: 'false',
      description:
        'Search excluded products by at least an exclusion filter. If null the filter will not be taken in account.',
    }),
  ),
  exist: t.Optional(
    t.Boolean({
      example: 'true',
      description:
        'If false, search for products absent from the current catalog. If true, search for products currently in the catalog. If null the filter will not be taken in account.',
    }),
  ),
  logic: ProductSetVisibilityCriteriaLogicTypeSchema,
  uncategorized: t.Optional(
    t.Boolean({
      example: 'false',
      description:
        'Search product WITHOUT category mapped with the channel. If null the filter will not be taken in account.',
    }),
  ),
})

export const GetChannelCatalogProductInfoListRequestSchema = t.Object({
  catalogCategoryFilter: t.Optional(BeezUPCommonCatalogCategoryFilterSchema),
  channelCategoryFilter: t.Optional(BeezUPCommonChannelCategoryFilterSchema),
  criteria: ProductSetVisibilityCriteriaSchema,
  overridden: t.Optional(
    t.Boolean({
      example: 'true',
      description: 'Search overridden products. If null the filter will not be taken in account.',
    }),
  ),
  pageNumber: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, example: '1' }),
  pageSize: t.Integer({ format: 'int32', minimum: 100, maximum: 2147483647, example: '100' }),
  productFilters: t.Optional(ChannelCatalogProductFiltersSchema),
})

export const GetImportationProductsReportRequestErrorCodeSchema = t.Object(
  { errorCode: t.Optional(ErrorCodeSchema), userColumnName: t.Optional(UserColumNameSchema) },
  { description: 'Get Importation Products Report Request Error Codes' },
)

export const GetImportationProductsReportRequestErrorCodesSchema = t.Array(
  GetImportationProductsReportRequestErrorCodeSchema,
  { description: 'Get Importation Products Report Request Error Codes' },
)

export const GetImportationProductsReportRequestSchema = t.Object(
  {
    ean: t.Optional(t.String({ description: 'Filter by EAN (equals)' })),
    errorCodes: t.Optional(GetImportationProductsReportRequestErrorCodesSchema),
    mpn: t.Optional(t.String({ description: 'Filter by MPN (equals)' })),
    pageNumber: BeezUPCommonPageNumberSchema,
    pageSize: BeezUPCommonPageSizeSchema,
    sku: t.Optional(t.String({ description: 'Filter by Sku (equals)' })),
    title: t.Optional(t.String({ description: 'Filter by Title (StartsWith)' })),
  },
  { description: 'Get Importation Products Report Request' },
)

export const ProductErrorCodeSchema = t.Object({
  beezUPColumnName: t.Optional(BeezUPCommonBeezUPColumnNameSchema),
  errorCode: t.Optional(ErrorCodeSchema),
  errorMessage: t.Optional(t.String()),
  userColumName: t.Optional(UserColumNameSchema),
})

export const ProductErrorCodesSchema = t.Array(ProductErrorCodeSchema)

export const SkuSchema = t.String({
  maxLength: 50,
  description:
    'The Stock Keeping Unit (SKU), i.e. a merchant-specific identifier for a product or service, or the product to which the offer refers. http://schema.org/sku',
})

export const ProductErrorSchema = t.Object({
  ean: t.Optional(t.String()),
  errors: ProductErrorCodesSchema,
  lineNumber: t.Integer({ maximum: 9007199254740991 }),
  mpn: t.Optional(t.String()),
  sku: t.Optional(SkuSchema),
  title: t.Optional(t.String()),
})

export const ProductErrorsSchema = t.Array(ProductErrorSchema, { description: 'Product Errors' })

export const GetImportationProductsReportResponseSchema = t.Object(
  {
    paginationResult: BeezUPCommonPaginationResultSchema,
    productErrors: t.Optional(ProductErrorsSchema),
  },
  { description: 'Get Importation Products Report Response' },
)

export const GetImportationReportResponseDiffSchema = t.Object({
  createdCount: t.Integer({ maximum: 9007199254740991 }),
  deletedCount: t.Integer({ maximum: 9007199254740991 }),
  unchangedCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  updatedCount: t.Integer({ maximum: 9007199254740991 }),
})

export const GetImportationReportResponseErrorSchema = t.Object({
  beezUPColumnName: t.Optional(BeezUPCommonBeezUPColumnNameSchema),
  errorCode: ErrorCodeSchema,
  productCount: t.Integer({ maximum: 9007199254740991 }),
  userColumName: UserColumNameSchema,
})

export const GetImportationReportResponseErrorsSchema = t.Array(
  GetImportationReportResponseErrorSchema,
)

export const GetImportationReportResponseImportationInfoSchema = t.Object({
  beginUtcDate: t.Date({
    example: '2017-04-01T13:01:01Z',
    description: 'The start date of the importation',
  }),
  endUtcDate: t.Date({
    example: '2017-04-01T13:01:01Z',
    description: 'The start date of the importation',
  }),
  inputConfiguration: InputFileConfigurationSchema,
  userId: BeezUPCommonUserIdSchema,
})

export const GetImportationReportResponseProductMetricsSchema = t.Object({
  activeCount: t.Integer({ maximum: 9007199254740991 }),
  detectedCount: t.Integer({ maximum: 9007199254740991 }),
  duplicatedCount: t.Integer({ maximum: 9007199254740991 }),
  failedCount: t.Integer({ maximum: 9007199254740991 }),
})

export const GetImportationReportResponseSchema = t.Object(
  {
    categories: t.Optional(GetImportationReportResponseDiffSchema),
    columns: t.Optional(GetImportationReportResponseDiffSchema),
    errors: GetImportationReportResponseErrorsSchema,
    executionId: ExecutionIdSchema,
    importationInfo: GetImportationReportResponseImportationInfoSchema,
    productMetrics: t.Optional(GetImportationReportResponseProductMetricsSchema),
    products: t.Optional(GetImportationReportResponseDiffSchema),
  },
  { description: 'Get Importation Report Response' },
)

export const InvoiceContentHtmlSchema = t.String({ description: 'Invoice Content HTML' })

export const GetOrderInvoiceDesignPreviewResponseSchema = t.Object({
  invoiceHtmlContent: InvoiceContentHtmlSchema,
})

export const InvoicePrefixSchema = t.String({
  pattern: '^[a-zA-Z0-9#_-]{1,50}$',
  example: 'TOTO',
  description:
    'Invoice Prefix. Can contain 1 to 50 characters, with alphanumeric characters in lowercase uppercase and #, _, -',
})

export const ProductVATPercentSchema = t.Number({
  minimum: 0,
  maximum: 100,
  example: '4.0',
  description: 'Product VAT in percent',
})

export const ShippingVATPercentSchema = t.Number({
  minimum: 0,
  maximum: 100,
  example: '8.0',
  description: 'Shipping cost VAT in percent',
})

export const OrderInvoiceGeneralSettingsSchema = t.Object(
  {
    cultureName: CultureNameSchema,
    invoicePrefix: InvoicePrefixSchema,
    invoiceStartingSequenceNumber: InvoiceSequenceNumberSchema,
    productVATPercent: ProductVATPercentSchema,
    shippingVATPercent: ShippingVATPercentSchema,
  },
  { description: 'Order Invoice General Settings' },
)

export const GetOrderInvoiceGeneralSettingsResponseSchema = t.Intersect([
  OrderInvoiceGeneralSettingsSchema,
  t.Object({ lastInvoiceSequenceNumber: t.Optional(InvoiceSequenceNumberSchema) }),
])

export const OrderInvoiceUriSchema = t.String({
  pattern: '^(https?:\\/\\/)?([\\da-z\\.-]+)\\.([a-z\\.]{2,6})([\\/\\w \\.?&\\%-=])*\\/?$',
  example: 'http://www.mydomain.com',
  description: 'order invoice url',
})

export const GetOrderInvoicePdfFromHtmlInvoiceUrlRequestSchema = t.Object({
  orderInvoiceUri: OrderInvoiceUriSchema,
})

export const GetProductsRequestSchema = t.Object(
  {
    categoryPath: t.Optional(BeezUPCommonCatalogCategoryPathSchema),
    columnIdList: t.Optional(
      t.Array(BeezUPCommonCatalogColumnIdSchema, { minItems: 1, maxItems: 5 }),
    ),
    ean: t.Optional(t.String({ example: 'MySku123', description: 'Search for product by ean' })),
    exists: t.Optional(
      t.Boolean({
        example: 'true',
        description: 'Search for existing products or not. If null you will received both.',
      }),
    ),
    mpn: t.Optional(t.String({ example: 'MySku123', description: 'Search for product by mpn' })),
    orderByCatalogColumnId: t.Optional(BeezUPCommonCatalogColumnIdSchema),
    pageNumber: BeezUPCommonPageNumberSchema,
    pageSize: BeezUPCommonPageSizeSchema,
    productIdList: t.Optional(
      t.Array(BeezUPCommonProductIdSchema, {
        description: 'Filter with a list of product identifier',
      }),
    ),
    sku: t.Optional(t.String({ example: 'MySku123', description: 'Search for product by sku' })),
    title: t.Optional(
      t.String({ example: 'Frigo', description: 'Search for products containing this title' }),
    ),
    withoutSubCategories: t.Optional(
      t.Boolean({
        example: 'false',
        description: 'Do not retrieve sub categories. By default, this value is set to false',
      }),
    ),
  },
  { description: 'The request message to get products based on these filters' },
)

export const GravatarProfilePictureUrlSchema = t.String({
  pattern: '^(https?:\\/\\/)?([\\da-z\\.-]+)\\.([a-z\\.]{2,6})([\\/\\w \\.-]*)*\\/?$',
  example: 'https://www.gravatar.com/avatar/205e460b479e2e5b48aec07710c08d50?d=mm',
  description: 'Indicate the url of your picture profil based on gravatar',
})

export const HarvestOrderReportingSchema = t.Object(
  {
    beezUPForcedStatus: t.Optional(
      t.String({
        example: 'In_progress_3',
        description:
          'The marketplace order status forced by BeezUP during the order change oepration. This could happend when there is no status on the marketplace side.',
      }),
    ),
    beezUPStatus: t.Optional(BeezUPOrderStatusSchema),
    creationUtcDate: t.Optional(
      t.Date({
        example: '2017-04-01T13:10:03Z',
        description: 'The creation UTC date of the execution',
      }),
    ),
    errorMessage: t.Optional(
      t.String({
        example: 'This is an error message',
        description: 'The warning message during the execution',
      }),
    ),
    executionUUID: t.Optional(ExecutionUUIDSchema),
    lastUpdateUtcDate: t.Optional(
      t.Date({
        example: '2017-04-01T13:10:05Z',
        description: 'The last update UTC date of the execution',
      }),
    ),
    marketplaceStatus: t.Optional(
      t.String({ example: 'In_progress_3', description: 'The order marketplace status' }),
    ),
    processingStatus: t.Optional(
      t.String({ example: 'Done', description: 'The processing status of the execution' }),
    ),
    warningMessage: t.Optional(
      t.String({
        example: 'This is a warning',
        description: 'The warning message during the execution',
      }),
    ),
  },
  { description: 'The reporting related to a harvest order operation' },
)

export const HeaderContentHtmlSchema = t.String({
  maxLength: 1000,
  description: 'Header Content HTML',
})

export const HrefSchema = t.String({
  example: '/merchant/orders/v1/{marketplaceCode}/{IMNOrderId}',
  description: 'Indicate the relative uri for this link',
})

export const LinksImportationCancelLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksImportationGetImportationMonitoringLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const ImportAlreadyInProgressResponseLinksSchema = t.Object(
  {
    cancelCurrentImportation: LinksImportationCancelLinkSchema,
    currentImportation: LinksImportationGetImportationMonitoringLinkSchema,
  },
  { description: 'The action links' },
)

export const ImportAlreadyInProgressResponseSchema = t.Object({
  errors: t.Array(BeezUPCommonUserErrorMessageSchema, { description: 'The error message list' }),
  links: ImportAlreadyInProgressResponseLinksSchema,
})

export const LinksImportationMapCustomColumnLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksImportationGetProductSampleCustomColumnValueLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksImportationSaveCustomColumnLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksImportationUnmapCustomColumnLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const ImportationCustomColumnLinksSchema = t.Object({
  delete: LinksCatalogDeleteCustomColumnLinkSchema,
  expression: LinksCatalogGetCustomColumnExpressionLinkSchema,
  map: t.Optional(LinksImportationMapCustomColumnLinkSchema),
  productSampleValue: t.Optional(LinksImportationGetProductSampleCustomColumnValueLinkSchema),
  save: LinksImportationSaveCustomColumnLinkSchema,
  unmap: t.Optional(LinksImportationUnmapCustomColumnLinkSchema),
})

export const ImportationCustomColumnSchema = t.Object(
  {
    configuration: ColumnConfigurationSchema,
    id: ColumnIdSchema,
    links: ImportationCustomColumnLinksSchema,
    userColumName: UserColumNameSchema,
  },
  { description: 'The custom column configuration' },
)

export const ImportationCustomColumnListSchema = t.Object({
  customColumns: t.Array(ImportationCustomColumnSchema),
  links: CustomColumnListLinksSchema,
})

export const LinksImportationGetCustomColumnsLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const ImportationCustomColumnListLinksSchema = t.Object({
  add: t.Optional(LinksImportationSaveCustomColumnLinkSchema),
  self: LinksImportationGetCustomColumnsLinkSchema,
})

export const LinksImportationCommitLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksImportationCommitColumnsLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksImportationConfigureRemainingCatalogColumnsLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksImportationGetProductSampleLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksImportationTechnicalProgressionLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const ImportationMonitoringLinksSchema = t.Object(
  {
    activateAutoImport: t.Optional(LinksImportationActivateAutoImportLinkSchema),
    cancel: t.Optional(LinksImportationCancelLinkSchema),
    catalogColumns: t.Optional(LinksImportationGetDetectedCatalogColumnsLinkSchema),
    commit: t.Optional(LinksImportationCommitLinkSchema),
    commitColumns: t.Optional(LinksImportationCommitColumnsLinkSchema),
    configureRemainingCatalogColumns: t.Optional(
      LinksImportationConfigureRemainingCatalogColumnsLinkSchema,
    ),
    customColumns: t.Optional(LinksImportationGetCustomColumnsLinkSchema),
    productSamples: t.Optional(LinksImportationGetProductSampleLinkSchema),
    self: LinksImportationGetImportationMonitoringLinkSchema,
    technicalProgression: LinksImportationTechnicalProgressionLinkSchema,
  },
  { description: 'Applicable operations considering the state of the importation' },
)

export const ImportationMonitoringSchema = t.Object(
  {
    beginUtcDate: t.Date({
      example: '2017-04-01T13:01:01Z',
      description: 'The start date of the importation',
    }),
    errors: t.Optional(
      t.Array(BeezUPCommonUserErrorMessageSchema, {
        description: 'In case of error a description will be indicated',
      }),
    ),
    executionId: ExecutionIdSchema,
    lastUpdateUtcDate: t.Date({
      example: '2017-04-01T13:10:09Z',
      description: 'The last update of the reporting',
    }),
    links: t.Optional(ImportationMonitoringLinksSchema),
    steps: t.Record(t.String(), t.Boolean(), {
      example: {
        isCatalogImportComputeDiffCompleted: 'false',
        isCatalogImportPrepareReadCompleted: 'false',
        isCatalogUpdateCompleted: 'false',
        isSavedInDb: 'false',
      },
      description:
        'Contains all steps of the importation process with a boolean. If true the step has been passed, false the step is not complete',
    }),
    success: t.Boolean({
      example: 'true',
      description: 'Indicates if the importation was successfully completed or not',
    }),
    userId: t.Optional(BeezUPCommonUserIdSchema),
  },
  { description: 'Describe the reporting of the catalog importation' },
)

export const LinksImportationGetReportLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const ImportationReportingLinksSchema = t.Object({
  report: t.Optional(LinksImportationGetReportLinkSchema),
})

export const ImportationReportingSchema = t.Object(
  {
    autoImported: t.Optional(
      t.Boolean({
        example: 'true',
        description: 'Indicate if this importation is an auto import or not.',
      }),
    ),
    beginUtcDate: t.Date({
      example: '2017-04-01T13:01:01Z',
      description: 'Indicate the begin UTC date of this importation.',
    }),
    endUtcDate: t.Optional(
      t.Date({
        example: '2017-04-01T13:10:09Z',
        description: 'Indicate the end UTC date of this importation.',
      }),
    ),
    errors: t.Optional(
      t.Array(BeezUPCommonUserErrorMessageSchema, {
        description: 'Indicate the error message list related to this importation.',
      }),
    ),
    executionId: ExecutionIdSchema,
    inputConfigurationUrl: t.Optional(
      t.String({
        format: 'uri',
        example: 'http://blal.com/catalog.csv',
        description: 'Indicate the input url of this importation.',
      }),
    ),
    lastUpdateUtcDate: t.Date({
      example: '2017-04-01T13:10:09Z',
      description: 'Indicate the last update UTC date of the reporting.',
    }),
    links: t.Optional(ImportationReportingLinksSchema),
    stepName: t.Optional(
      t.String({
        example: 'IsSaveInDb',
        description: 'The last step name of the importation process',
      }),
    ),
    steps: t.Record(t.String(), t.Boolean(), {
      example: {
        isCatalogImportComputeDiffCompleted: 'false',
        isCatalogImportPrepareReadCompleted: 'false',
        isCatalogUpdateCompleted: 'false',
        isSavedInDb: 'false',
      },
      description: 'Indicate the steps that have been passed during the importation process',
    }),
    success: t.Optional(
      t.Boolean({ example: 'true', description: 'Indicate if the importation succeed or not.' }),
    ),
    totalProductCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '101',
        description:
          'Indicate the total product count detected in the catalog during the importation.',
      }),
    ),
    totalProductErrorCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '0',
        description:
          'Indicate the total product count in error detected in the catalog during the importation.',
      }),
    ),
    totalProductSuccessCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '101',
        description:
          'Indicate the total product count in success in the catalog during the importation.',
      }),
    ),
    userId: t.Optional(BeezUPCommonUserIdSchema),
  },
  { description: 'The catalog importation reporting' },
)

export const ImportationTechnicalProgressionSchema = t.Object({
  stepsProgression: t.Optional(
    t.Record(t.String(), t.Array(t.String()), {
      description: 'Indicate for each step of the importation the uris to look at',
    }),
  ),
})

export const ImportationsResponseLinksSchema = t.Object({
  self: t.Optional(LinksImportationGetReportingsLinkSchema),
  start: t.Optional(LinksImportationStartManualUpdateLinkSchema),
})

export const ImportationsResponseSchema = t.Object({
  importations: t.Optional(t.Array(ImportationReportingSchema)),
  links: t.Optional(ImportationsResponseLinksSchema),
})

export const ImportationsPerStoreResponseSchema = t.Record(t.String(), ImportationsResponseSchema)

export const InfoSummarySchema = t.Object({
  informationArguments: t.Optional(t.Record(t.String(), t.String())),
  informationCode: t.Optional(t.String()),
  informationMessage: t.Optional(t.String()),
  objectName: t.Optional(t.String()),
  propertyName: t.Optional(t.String()),
  propertyValue: t.Optional(t.String()),
})

export const SuccessSummarySchema = t.Object({
  objectName: t.Optional(t.String()),
  propertyName: t.Optional(t.String()),
  propertyValue: t.Optional(t.String()),
  successArguments: t.Optional(t.Record(t.String(), t.String())),
  successCode: t.Optional(t.String()),
  successMessage: t.Optional(t.String()),
})

export const WarningSummarySchema = t.Object({
  technicalErrorMessage: t.Optional(t.String()),
  warningArguments: t.Optional(t.Record(t.String(), t.String())),
  warningCode: t.Optional(t.String()),
  warningMessage: t.Optional(t.String()),
})

export const InfoSummariesSchema = t.Object({
  errors: t.Optional(t.Array(ErrorSummarySchema)),
  informations: t.Optional(t.Array(InfoSummarySchema)),
  successes: t.Optional(t.Array(SuccessSummarySchema)),
  warnings: t.Optional(t.Array(WarningSummarySchema)),
})

export const InitialsProfilePictureUrlSchema = t.String({
  pattern: '^(https?:\\/\\/)?([\\da-z\\.-]+)\\.([a-z\\.]{2,6})([\\/\\w \\.-]*)*\\/?$',
  example: 'https://dummyimage.com/50x50/000000/fff&text=AM',
  description: 'Indicate the url of your picture profil based on your initials',
})

export const InvoiceNumberSchema = t.String({
  example: 'B1234',
  description: 'Your invoice number',
})

export const InvoicePaymentStatusSchema = t.UnionEnum(
  ['Paid', 'NotPaid', 'PartiallyPaid', 'Loss'],
  { example: 'Paid', description: 'The payment status', default: undefined },
)

export const InvoiceSchema = t.Object({
  amount: t.Number({
    format: 'double',
    example: '101.42',
    description: 'The amount of your invoice',
  }),
  amountToBePaid: t.Number({
    format: 'double',
    example: '0.0',
    description: 'The remaining amount to be paid for this invoice',
  }),
  contractId: ContractIdSchema,
  currencyCode: BeezUPCommonCurrencyCodeSchema,
  dueDate: t.Date({ example: '2016-05-10' }),
  invoiceDate: t.Date({ example: '2016-05-01', description: 'The invoice date' }),
  invoiceNumber: InvoiceNumberSchema,
  invoiceUrl: t.Optional(
    t.String({
      format: 'uri',
      example:
        'https://beezupbilling.blob.core.windows.net/invoicepdf/2000/CustomerUserId_00000000-0000-0000-0000-000000000000/ContractId_00000000-0000-0000-0000-000000000000/2000-01-01_B1234.pdf',
      description: 'The url of the invoice document',
    }),
  ),
  paymentStatus: InvoicePaymentStatusSchema,
})

export const InvoiceListLinksSchema = t.Object({ self: LinksGetInvoicesLinkSchema })

export const InvoiceListSchema = t.Object({
  invoices: t.Array(InvoiceSchema, {
    example: [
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
  }),
  links: InvoiceListLinksSchema,
})

export const LastManualImportInputConfigurationSchema = t.Object(
  { input: InputConfigurationSchema },
  { description: 'Last manual import input configuration' },
)

export const LinksMigrateLegacyTrackingChannelCatalogLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksGetLegacyTrackingChannelCatalogLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LegacyTrackingChannelCatalogLinksSchema = t.Object(
  {
    migrate: t.Optional(LinksMigrateLegacyTrackingChannelCatalogLinkSchema),
    self: LinksGetLegacyTrackingChannelCatalogLinkSchema,
  },
  { description: 'Indicates the actions you can do on a channel catalog' },
)

export const LegacyTrackingChannelCatalogSchema = t.Object(
  { links: LegacyTrackingChannelCatalogLinksSchema },
  { description: 'The channel catalog' },
)

export const LinksGetLegacyTrackingChannelCatalogsLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LegacyTrackingChannelCatalogListLinksSchema = t.Object(
  { self: t.Optional(LinksGetLegacyTrackingChannelCatalogsLinkSchema) },
  {
    description:
      'Indicates how global actions you can do like how to create a channel catalog, exclusion filter operators, etc...\n',
  },
)

export const LegacyTrackingChannelCatalogListSchema = t.Object(
  {
    channelCatalogs: t.Optional(
      t.Record(t.String(), LegacyTrackingChannelCatalogSchema, {
        description: 'The channel catalog list. The key is the channel catalog identifier',
      }),
    ),
    links: t.Optional(LegacyTrackingChannelCatalogListLinksSchema),
  },
  { description: 'This is the index of the channel catalog API' },
)

export const OperationIdSchema = t.String({
  example: 'GetOrder',
  description: 'The operationId to call.',
})

export const ParameterInSchema = t.UnionEnum(['path', 'header', 'query', 'body', 'file'], {
  example: 'path',
  description:
    '* path: if the parameter must be pass in the path uri\n* header: if the parameter must be passed in http header\n* query: if the parameter must be passed in querystring\n* body: if the parameter must be passed in the body\n* file: if the parameter must be passed in a multipart/form-data (https://swagger.io/docs/specification/2-0/file-upload/)\n',
  default: undefined,
})

export const ValidationPatternSchema = t.String({
  example: '*.-api$',
  description: 'The regular expression to validate the value',
})

export const ParameterTypeSchema = t.UnionEnum(
  ['string', 'integer', 'number', 'boolean', 'object', 'array', 'date', 'date-time', 'file'],
  { example: 'string', description: 'The value type of the parameter', default: 'string' },
)

export const LinkParameterProperty3Schema = t.Object({
  description: t.Optional(
    t.String({ example: 'the store identifier', description: 'description of the parameter' }),
  ),
  label: t.Optional(
    t.String({
      example: 'The translated label',
      description:
        'The label corresponding to the link parameter property. This label is automatically translated based on the Accept-Language http header.',
    }),
  ),
  lovLink: t.Optional(LOVLink3Schema),
  lovRequired: t.Optional(
    t.Boolean({
      example: 'true',
      description:
        "If true, you MUST use indicate a value from the list of values otherwise it's a freetext",
    }),
  ),
  pattern: t.Optional(ValidationPatternSchema),
  required: t.Optional(t.Boolean({ example: 'true' })),
  schema: t.Optional(
    t.String({ example: 'orderListRequest', description: 'schema of the parameter' }),
  ),
  type: ParameterTypeSchema,
  value: t.Optional(
    t.Object(
      {},
      { description: 'The value of the parameter. It can be an integer a string or an object.' },
    ),
  ),
})

export const LinkParameter3Schema = t.Object({
  description: t.Optional(
    t.String({ example: 'the store identifier', description: 'description of the parameter' }),
  ),
  in: ParameterInSchema,
  label: t.Optional(
    t.String({
      example: 'The translated label',
      description:
        'The label corresponding to the link parameter. This label is automatically translated based on the Accept-Language http header.',
    }),
  ),
  lovLink: t.Optional(LOVLink3Schema),
  lovRequired: t.Optional(
    t.Boolean({
      example: 'true',
      description:
        "If true, you MUST indicate a value from the list of values otherwise it's a freetext",
    }),
  ),
  pattern: t.Optional(ValidationPatternSchema),
  properties: t.Optional(
    t.Record(t.String(), LinkParameterProperty3Schema, {
      description:
        'If the parameter is an object with flexible properties (additionProperties/dictionary), we will describe the properties of the object.',
    }),
  ),
  required: t.Optional(t.Boolean({ example: 'true', default: 'false' })),
  schema: t.Optional(
    t.String({ example: 'orderListRequest', description: 'schema of the parameter' }),
  ),
  value: t.Optional(
    t.Object(
      {},
      { description: 'The value of the parameter. It can be an integer a string or an object.' },
    ),
  ),
})

export const LinkParameter3TypesSchema = t.Record(t.String(), LinkParameter3Schema)

export const Link3Schema = t.Object({
  allOptionalParamsProvided: t.Optional(
    t.Boolean({ description: 'indicates whether all optionals params have been provided' }),
  ),
  allRequiredParamsProvided: t.Optional(
    t.Boolean({ description: 'indicates whether all required params have been provided' }),
  ),
  description: t.Optional(
    t.String({ example: 'This is a description link', description: 'The description of the link' }),
  ),
  docUrl: t.Optional(DocUrlSchema),
  href: HrefSchema,
  info: t.Optional(InfoSummariesSchema),
  label: t.Optional(
    t.String({
      example: 'The translated label',
      description:
        'The label corresponding to the link. This label is automatically translated based on the Accept-Language http header.',
    }),
  ),
  method: t.Optional(HttpMethodSchema),
  operationId: t.Optional(OperationIdSchema),
  parameters: t.Optional(LinkParameter3TypesSchema),
  rel: t.Optional(t.String({ description: 'Indicate the relation name related to the link' })),
  urlTemplated: t.Optional(
    t.Boolean({ description: 'indicates whether the href is templated or not' }),
  ),
})

export const LinkClickToOrderTypeSchema = t.UnionEnum(['OnPurchaseDate', 'OnClickDate'], {
  example: 'OnClickDate',
  default: 'OnPurchaseDate',
})

export const LinksChangeOrderLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Object({
    rel: t.Optional(
      t.String({ example: 'self', description: 'Indicate the relation name related to the link' }),
    ),
  }),
  t.Unknown(),
])

export const LinksChangeOrderV3LinkSchema = t.Intersect([
  Link3Schema,
  t.Object({
    rel: t.Optional(
      t.String({ example: 'self', description: 'Indicate the relation name related to the link' }),
    ),
  }),
  t.Unknown(),
])

export const LinksClearMerchantOrderInfoLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksClearMerchantOrderInfoListLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksClearMerchantOrderInfoListV3LinkSchema = t.Intersect([Link3Schema, t.Unknown()])

export const LinksClearMerchantOrderInfoV3LinkSchema = t.Intersect([Link3Schema, t.Unknown()])

export const LinksConfigureChannelCatalogExclusionFiltersCopyLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksConfigureChannelCatalogProductValueOverrideCopyLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksCreateRuleLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksDeleteReportFilterLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksDeleteRuleLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksDisableRuleLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksEnableRuleLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksExportOrdersLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksGetChannelCatalogExclusionFiltersCopyLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksGetChannelCatalogProductValueOverrideCopyLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksGetChannelsIndexLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksGetChannelsLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksGetMarketplaceAccountsSynchronizationLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksGetMarketplaceAccountsSynchronizationV3LinkSchema = t.Intersect([
  Link3Schema,
  t.Unknown(),
])

export const LinksGetMarketplaceChannelCatalogsLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksGetOrderExportationsLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksGetOrderHistoryLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksGetOrderHistoryV3LinkSchema = t.Intersect([Link3Schema, t.Unknown()])

export const LinksGetOrderIndexLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksGetOrderLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksGetOrderListFullLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksGetOrderListFullV3LinkSchema = t.Intersect([Link3Schema, t.Unknown()])

export const LinksGetOrderListLightLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksGetOrderListLightV3LinkSchema = t.Intersect([Link3Schema, t.Unknown()])

export const LinksGetOrderV3LinkSchema = t.Intersect([Link3Schema, t.Unknown()])

export const LinksGetPublicListOfValuesLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksGetPublicLovIndexLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksGetReportFilterLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksGetRuleLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksGetRulesExecutionsLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksGetUserListOfValuesLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksGetUserLovIndexLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksHarvestAllLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksHarvestAllV3LinkSchema = t.Intersect([Link3Schema, t.Unknown()])

export const LinksHarvestOrderLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksHarvestOrderV3LinkSchema = t.Intersect([Link3Schema, t.Unknown()])

export const LinksImportationDeleteCustomColumnLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksImportationGetCustomColumnExpressionLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksMoveDownRuleLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksMoveUpRuleLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksPublishCatalogToMarketplaceLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksRunRuleLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksRunRulesLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksSaveReportFilterLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksSetMerchantOrderInfoLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksSetMerchantOrderInfoListLinkSchema = t.Intersect([
  BeezUPCommonLink3Schema,
  t.Unknown(),
])

export const LinksSetMerchantOrderInfoListV3LinkSchema = t.Intersect([Link3Schema, t.Unknown()])

export const LinksSetMerchantOrderInfoV3LinkSchema = t.Intersect([Link3Schema, t.Unknown()])

export const LinksUpdateRuleLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksCreateStoreLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksDeleteStoreLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksDeleteStoreShareLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksGetStoreLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksGetStoreSharesLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksSaveStoreAlertsLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksShareStoreLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const LinksUpdateStoreLinkSchema = t.Intersect([BeezUPCommonLink3Schema, t.Unknown()])

export const ListOfValueItemSchema = t.Object(
  {
    codeIdentifier: t.String({ example: 'FRA' }),
    intIdentifier: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: '1',
    }),
    position: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: '1' }),
    ),
    translationText: t.Optional(t.String({ example: 'France' })),
  },
  { description: 'This object is used by LOV apis' },
)

export const LoginRequestSchema = t.Object({
  login: BeezUPCommonEmailSchema,
  password: t.String({ example: 'I@mW0nder$Full', description: 'Your password' }),
})

export const MapBeezUPColumnRequestSchema = t.Object({
  beezUPColumnName: BeezUPCommonBeezUPColumnNameSchema,
})

export const MarginTypeSchema = t.UnionEnum(['Tracker', 'Global'], {
  example: 'Global',
  default: 'Tracker',
})

export const PublicationStrategyKindSchema = t.UnionEnum(['Delta', 'Full'], {
  description:
    'Define the publication strategy kind, for that you have 2 choices \n* Delta - This is the recommanded publication strategy kind, this strategy will push to the marketplace only the difference between your catalog and the previous published feeds done by BeezUP. \n* Full - If you want to force the publication of all your catalog feeds to the marketplace. \n      !WARNING! Depending to the marketplace this operation will purge the existing offers on the marketplace that are not in the catalog or unknown from the publication feed referential.\n',
  default: 'Delta',
})

export const PublicationStrategySchema = t.String({ description: 'The Publication Type' })

export const MarketplaceChannelCatalogPublicationOptionSchema = t.Object({
  feedType: FeedTypeSchema,
  kind: PublicationStrategyKindSchema,
  link: LinksPublishCatalogToMarketplaceLinkSchema,
  strategy: PublicationStrategySchema,
  withUnpublish: t.Boolean(),
})

export const MarketplaceChannelCatalogLinksSchema = t.Object(
  {
    properties: LinksGetChannelCatalogMarketplacePropertiesLinkSchema,
    publications: t.Optional(LinksGetPublicationsLinkSchema),
    publishOptions: t.Optional(t.Array(MarketplaceChannelCatalogPublicationOptionSchema)),
    settings: LinksGetChannelCatalogMarketplaceSettingsLinkSchema,
  },
  {
    description:
      'Indicate the actions you can do on a channel catalog. If the settings are valid, you will be able to access to the publication history.',
  },
)

export const MarketplaceChannelCatalogLovLinksSchema = t.Object(
  {
    cancelationReasonCodeLOV: t.Optional(BeezUPCommonLOVLink3Schema),
    carrierCodeLOV: t.Optional(BeezUPCommonLOVLink3Schema),
    marketplaceStorePropertyGroupLOV: t.Optional(BeezUPCommonLOVLink3Schema),
    marketplaceStorePropertyLOV: t.Optional(BeezUPCommonLOVLink3Schema),
    refundReasonCodeLOV: t.Optional(BeezUPCommonLOVLink3Schema),
    shippingMethodLOV: t.Optional(BeezUPCommonLOVLink3Schema),
  },
  { description: 'Indicates the List Of Values related to the marketplace' },
)

export const MarketplaceChannelCatalogSchema = t.Object(
  {
    apiSettingsStatus: BeezUPCommonApiSettingsStatusSchema,
    beezUPChannelCatalogId: BeezUPCommonChannelCatalogIdSchema,
    beezUPChannelId: BeezUPCommonChannelIdSchema,
    beezUPMarketplaceName: t.Unknown(),
    beezUPStoreId: BeezUPCommonStoreIdSchema,
    beezUPStoreName: t.String({ example: 'My Store 1', description: 'The store name' }),
    enabled: t.Boolean({
      example: 'true',
      description: 'The enabled status of the Channel Catalog',
    }),
    links: MarketplaceChannelCatalogLinksSchema,
    lovLinks: MarketplaceChannelCatalogLovLinksSchema,
    marketplaceAccountId: t.Optional(BeezUPCommonMarketplaceAccountIdSchema),
    marketplaceBusinessCode: BeezUPCommonMarketplaceBusinessCodeSchema,
    marketplaceIsoCountryCodeAlpha2: t.String({
      example: 'FR',
      description:
        'The marketplace country iso code alpha 2 (see http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2#Decoding_table for more details)',
    }),
    marketplaceMarketPlaceId: t.String({
      example: '71',
      description: 'The marketplace identifier in the marketplace',
    }),
    marketplaceMerchantIdentifiers: t.Optional(
      t.Record(t.String(), t.String(), {
        example: { Ebay_PayPalEmailAddress: 'yourEbayId@paypal.com' },
        description: 'The marketplace merchant identifier list',
      }),
    ),
    marketplaceTechnicalCode: BeezUPCommonMarketplaceTechnicalCodeSchema,
  },
  {
    description:
      'This object indicates you the association between a channel catalog and a marketplace. The account identifier will be automatically defined based on your marketplace merchant identfier.',
  },
)

export const MarketplaceChannelCatalogListLinksSchema = t.Object({
  self: LinksGetMarketplaceChannelCatalogsLinkSchema,
})

export const MarketplaceChannelCatalogListSchema = t.Object(
  {
    links: MarketplaceChannelCatalogListLinksSchema,
    marketplaceChannelCatalogs: t.Array(MarketplaceChannelCatalogSchema, {
      description: 'The list of marketplace channel catalog',
    }),
  },
  { description: 'The marketplace channel catalog list' },
)

export const MarketplaceOrderStatusSchema = t.String({
  example: 'In_progress_3',
  description: 'The marketplace order state',
})

export const MessageIdSchema = t.String({
  example: 'b0d3faea-f881-439f-ba92-02b1168511ea',
  description: "The message identifier. It's a guid.",
})

export const OMReadyMarketplaceBusinessCodeResponseSchema = t.Array(ListOfValueItemSchema)

export const PreviousFixPeriodInvoiceProrataInfoSchema = t.Object(
  {
    amountAfterTax: t.Optional(
      t.Number({
        format: 'double',
        example: '101.42',
        description: 'The amout after tax of the previous invoice',
      }),
    ),
    amountToBePaid: t.Optional(
      t.Number({
        format: 'double',
        example: '0.0',
        description: 'The amount to be payed of the previous invoice',
      }),
    ),
    computedProrataToBeDeducted: t.Optional(
      t.Number({ format: 'double', example: '194.66', description: 'The prorata amount' }),
    ),
    contractId: t.Optional(
      t.String({
        pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
        example: '8a7fbdec-9e71-472e-9974-27d5c1d57cf8',
        description: 'The contract id related to the previous invoice',
      }),
    ),
    fixedPeriodEndDate: t.Optional(
      t.Date({
        example: '2017-05-01',
        description: 'The fixed end period of the previous invoice',
      }),
    ),
    fixedPeriodStartDate: t.Optional(
      t.Date({
        example: '2017-04-01',
        description: 'The fixed start period of the previous invoice',
      }),
    ),
    invoiceNumber: t.Optional(
      t.String({ example: 'B1234', description: 'The previous invoice number' }),
    ),
  },
  { description: 'Describe the prorata info based on your previous invoice' },
)

export const OfferContentSchema = t.Object({
  contractBillingPeriodInfo: ContractBillingPeriodInfoSchema,
  contractBonusInfo: ContractBonusInfoSchema,
  contractClickInfo: ContractClickInfoSchema,
  contractCommitmentInfo: ContractCommitmentInfoSchema,
  contractDiscountInfo: ContractDiscountInfoSchema,
  contractMoneyInfo: ContractMoneyInfoSchema,
  contractStoreInfo: ContractStoreInfoSchema,
  contractTerminationReason: t.Optional(ContractTerminationReasonSchema),
  contractTerminationReasonType: t.Optional(ContractTerminationReasonTypeSchema),
  notifyVatExemption: t.Boolean({
    example: 'true',
    description: 'Internal usage: Indicates if we have to notify you about VAT exemption.',
  }),
  previousFixPeriodInvoiceProrataInfo: PreviousFixPeriodInvoiceProrataInfoSchema,
})

export const OfferLinksSchema = t.Object(
  { createContract: t.Optional(LinksCreateContractLinkSchema) },
  { description: 'The different actions you can make on this offer' },
)

export const OfferSchema = t.Object({
  content: t.Optional(OfferContentSchema),
  info: t.Optional(BeezUPCommonInfoSummariesSchema),
  links: t.Optional(OfferLinksSchema),
})

export const OfferFunctionalitySchema = t.Object({
  functionalityCode: t.String({ example: 'MARKETMANA', description: 'The functionality code' }),
  maxValueInteger: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: '4',
      description: 'The max value in integer for this feature in this offer',
    }),
  ),
  text: t.Optional(
    t.String({
      example: 'Marketplace management',
      description: 'A description text of this feature',
    }),
  ),
  unlimited: t.Boolean({
    example: 'false',
    description: 'Is this feature is unlimited for this offer?',
  }),
})

export const PerformanceIndicatorFormulaParameterTypeSchema = t.UnionEnum(
  [
    'Cost',
    'TotalSales',
    'Margin',
    'TotalSalesMinusCost',
    'MarginMinusCost',
    'OrderCount',
    'ClickCount',
    'SoldProductCount',
    'One',
  ],
  {
    example: 'Cost',
    description: 'Indicate on which indicator or value you want to make your formula',
    default: undefined,
  },
)

export const PerformanceIndicatorFormulaOperatorNameSchema = t.UnionEnum(['Multiply', 'Divide'], {
  example: 'Multiply',
  default: undefined,
})

export const PerformanceIndicatorFormulaSchema = t.Object(
  {
    firstParameter: t.Optional(PerformanceIndicatorFormulaParameterTypeSchema),
    operatorName: t.Optional(PerformanceIndicatorFormulaOperatorNameSchema),
    secondParameter: t.Optional(PerformanceIndicatorFormulaParameterTypeSchema),
    thirdParameter: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: '100',
        description: 'Indicate the value of the third parameter of your formula',
        default: '100',
      }),
    ),
  },
  {
    example: {
      firstParameter: 'Cost',
      operatorName: 'Multiply',
      secondParamter: 'ROI',
      thirdParameter: '100',
    },
    description: 'The KPI formula',
  },
)

export const ReportAdvancedFiltersSchema = t.Object({
  globalMarginPercent: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 100,
      example: '10',
      description: "If the margin type is 'Global', indicate the percentage of sale price.",
    }),
  ),
  linkClickToOrderMaxDay: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 180,
      example: '5',
      description:
        'If the linkOrderType is OnClickDate, indicate the max day to search the click from the order',
      default: '30',
    }),
  ),
  linkClickToOrderType: LinkClickToOrderTypeSchema,
  marginType: MarginTypeSchema,
  onlyDirectSales: t.Boolean({
    example: 'true',
    description:
      'If true, you will get only direct sales. Otherwise the indirect sales will be included.',
    default: 'false',
  }),
  onlyPaymentValidatedOrders: t.Boolean({
    example: 'true',
    description:
      'If true, you will get the only the orders with payment validated. Otherwise, you will get all orders validated or not.',
    default: 'false',
  }),
  performanceIndicatorFormula: PerformanceIndicatorFormulaSchema,
})

export const PerformanceIndicatorFilterOperatorNameSchema = t.String({
  example: 'Equals',
  description: 'Indicates the operator you want to apply on this indicator',
})

export const PerformanceIndicatorTypeSchema = t.UnionEnum(
  [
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
  ],
  {
    example: 'Cost',
    description: 'Indicate on which indicator or value you want to make your formula',
    default: undefined,
  },
)

export const PerformanceIndicatorFilterSchema = t.Object({
  operatorName: PerformanceIndicatorFilterOperatorNameSchema,
  performanceIndicator: PerformanceIndicatorTypeSchema,
  value: t.Number({
    example: '10.42',
    description: 'Indicates the filter value to apply on this indicator',
  }),
})

export const ReportFilterPeriodTypeSchema = t.UnionEnum(
  [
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
  ],
  {
    description: 'Indicates the period type we want use for the report filter',
    default: undefined,
  },
)

export const ReportFilterCommonParametersSchema = t.Object(
  {
    advancedFilters: ReportAdvancedFiltersSchema,
    beginPeriodUtcDate: t.Optional(
      t.Date({
        example: '2006-11-20T00:00:00Z',
        description:
          "The begin date period you want to get the report. It's required only in case of custom period type !",
      }),
    ),
    categoryFilter: t.Optional(BeezUPCommonCatalogCategoryFilterSchema),
    channelId: t.Optional(BeezUPCommonChannelIdSchema),
    endPeriodUtcDate: t.Optional(
      t.Date({
        example: '2006-12-20T00:00:00Z',
        description:
          "The end date period you want to get the report. It's required only in case of custom period type !",
      }),
    ),
    performanceIndicatorFilters: t.Optional(
      t.Array(PerformanceIndicatorFilterSchema, {
        example: [{ indicator: 'Cost', operatorName: 'Equals', value: '10' }],
      }),
    ),
    periodType: ReportFilterPeriodTypeSchema,
  },
  { description: 'Contains common filter parameters' },
)

export const OrderByDirectionSchema = t.UnionEnum(['Ascending', 'Descending'], {
  example: 'Ascending',
  description: 'Indicate which direction to order results by',
  default: undefined,
})

export const OrderedReportFilterCommonParametersSchema = t.Intersect(
  [
    ReportFilterCommonParametersSchema,
    t.Object({
      orderBy: t.Optional(PerformanceIndicatorTypeSchema),
      orderByDirection: t.Optional(OrderByDirectionSchema),
    }),
  ],
  { description: 'Contains common filter parameters with Order By functionnality' },
)

export const ProductColumnsToDisplaySchema = t.Array(BeezUPCommonCatalogColumnIdSchema, {
  minItems: 0,
  maxItems: 1,
  example: ['4b460e31-3d1f-4117-922d-b159a64ec1d2'],
})

export const ProductStateFilterSchema = t.UnionEnum(['All', 'Enabled', 'Disabled'], {
  example: 'All',
  description: 'You can filter on the product state.',
  default: 'All',
})

export const ReportTypeSchema = t.UnionEnum(['ByChannel', 'ByCategory', 'ByProduct', 'ByDay'], {
  example: 'ByProduct',
  description: 'The report type',
  default: undefined,
})

export const OptimiseAllRequestSchema = t.Intersect([
  OrderedReportFilterCommonParametersSchema,
  t.Object({
    analyticsProductColumnFilters: t.Optional(AnalyticsProductColumnFiltersSchema),
    productColumnsToDisplay: t.Optional(ProductColumnsToDisplaySchema),
    productState: t.Optional(ProductStateFilterSchema),
    reportType: ReportTypeSchema,
  }),
])

export const PaginationRequestParametersSchema = t.Object({
  pageNumber: t.Optional(BeezUPCommonPageNumberSchema),
  pageSize: t.Optional(BeezUPCommonPageSizeSchema),
})

export const OptimiseRequestSchema = t.Intersect([
  OptimiseAllRequestSchema,
  PaginationRequestParametersSchema,
])

export const OrderHeaderLinksSchema = t.Object({ self: LinksGetOrderLinkSchema })

export const OrderMerchantECommerceSoftwareNameSchema = t.String({
  example: 'Prestashop',
  description: 'The e-commerce software name of the merchant',
})

export const OrderMerchantECommerceSoftwareVersionSchema = t.String({
  example: '123.0.1',
  description: 'The e-commece software version of the merchant',
})

export const ProcessingSchema = t.Boolean({
  example: 'false',
  description:
    'If true, there is currently a harvest or an order change in progress. Otherwise false.',
})

export const OrderHeaderSchema = t.Object(
  {
    accountId: AccountIdSchema,
    beezUPOrderId: BeezUPOrderIdSchema,
    beezUPOrderUrl: t.Optional(BeezUPCommonHttpUrlSchema),
    etag: EtagSchema,
    links: OrderHeaderLinksSchema,
    marketplaceBusinessCode: BeezUPCommonMarketplaceBusinessCodeSchema,
    marketplaceTechnicalCode: BeezUPCommonMarketplaceTechnicalCodeSchema,
    order_Buyer_Name: t.Optional(OrderBuyerNameSchema),
    order_CurrencyCode: t.Optional(BeezUPCommonCurrencyCodeSchema),
    order_Invoice_Number: t.Optional(t.String({ description: 'The order invoice number' })),
    order_Invoice_Uri: t.Optional(t.String({ description: 'The order invoice URI' })),
    order_LastModificationUtcDate: t.Date({
      example: '2017-04-16T10:30:23Z',
      description: 'The last modification UTC date done by BeezUP of this order',
    }),
    order_MarketplaceLastModificationUtcDate: t.Date({
      example: '2017-04-16T10:25:23Z',
      description: 'The last modification UTC date done by the marketplace on this order',
    }),
    order_MarketplaceOrderId: MarketplaceOrderIdSchema,
    order_MerchantECommerceSoftwareName: t.Optional(OrderMerchantECommerceSoftwareNameSchema),
    order_MerchantECommerceSoftwareVersion: t.Optional(OrderMerchantECommerceSoftwareVersionSchema),
    order_MerchantOrderId: t.Optional(OrderMerchantOrderIdSchema),
    order_PurchaseUtcDate: t.Date({
      example: '2017-03-31T21:30:23Z',
      description: 'The purchase date of this order',
    }),
    order_Status_BeezUPOrderStatus: BeezUPOrderStatusSchema,
    order_Status_MarketplaceOrderStatus: t.Optional(MarketplaceOrderStatusSchema),
    order_TotalPrice: t.Optional(
      t.Number({
        format: 'decimal',
        example: '101.42',
        description:
          'The total price of this order (corresponding to the amount paid by the customer)',
      }),
    ),
    processing: ProcessingSchema,
  },
  {
    description:
      'Describe the basic information related to an order. All properties with the prefix order_ are translated in the list of values /user/lov/OrderMetaInfoOrderDetails',
  },
)

export const OrderLinksSchema = t.Intersect([
  OrderHeaderLinksSchema,
  t.Object({
    clearMerchantInfo: LinksClearMerchantOrderInfoLinkSchema,
    harvest: LinksHarvestOrderLinkSchema,
    history: LinksGetOrderHistoryLinkSchema,
    setMerchantInfo: LinksSetMerchantOrderInfoLinkSchema,
  }),
])

export const OrderItemSchema = t.Object(
  {
    beezUPOrderItemId: t.String({
      example: '1',
      description: 'The BeezUP identifier of the order Item',
    }),
    orderItem_BeezUPStoreId: t.Optional(
      t.String({
        example: '00000000-cceb-4c20-b2c9-000000000000',
        description:
          'The store id in the beezup system related to the order item. This property will help you to match the order to the inventory system.',
      }),
    ),
    orderItem_Condition: t.Optional(
      t.String({ example: 'New', description: 'The merchant product condition of the order item' }),
    ),
    orderItem_ImageUrl: t.Optional(
      t.String({
        example: 'http://blabla.com//das6-45.jpg',
        description: 'The URL of the image of the order item',
      }),
    ),
    orderItem_ItemPrice: t.Optional(
      t.Number({ format: 'decimal', example: '6.86', description: 'The price of the order item' }),
    ),
    orderItem_ItemTax: t.Optional(
      t.Number({ format: 'decimal', example: '0.0', description: 'The tax of the order item' }),
    ),
    orderItem_MarketPlaceProductId: t.Optional(
      t.String({
        example: '',
        description: 'The marketplace product identifier of the order item',
      }),
    ),
    orderItem_MarketplaceImageUri: t.Optional(
      t.String({
        example: 'http://beezupblob.com/marketplaceImg.jpg',
        description: 'The marketplace image uri',
      }),
    ),
    orderItem_MarketplaceProductUri: t.Optional(
      t.String({
        example: 'http://beezupblob.com/productLink.xml',
        description: 'The merchant product uri of the order item',
      }),
    ),
    orderItem_MerchantImportedProductId: t.Optional(
      t.String({
        example: '73267',
        description:
          'The product id indicated in the catalog importation in BeezUP system for this order item. This property will help you to match the order to the inventory system.',
      }),
    ),
    orderItem_MerchantImportedProductIdColumnName: t.Optional(
      t.String({
        example: 'reference',
        description:
          'The column name for the product id indicated in the catalog importation in BeezUP system related to this order item. This property will help you to match the order to the inventory system.',
      }),
    ),
    orderItem_MerchantImportedProductUrl: t.Optional(
      t.String({
        example: 'http://blabla.com/my-folder/73267.html',
        description:
          'The product url indicated in the catalog importation in BeezUP system related to this order item',
      }),
    ),
    orderItem_MerchantProductId: t.Optional(
      t.String({
        example: 'BlaLdas6-4.5',
        description: 'The merchant product id of the order item',
      }),
    ),
    orderItem_MerchantProductIdColumnName: t.Optional(
      t.String({
        example: 'reference_produit',
        description:
          'The column name indicate in the mapping for the product id related to the order item',
      }),
    ),
    orderItem_OrderItemType: t.String({
      example: 'Product',
      description: 'The order item type of the order item',
    }),
    orderItem_Quantity: t.Optional(
      t.Number({
        format: 'decimal',
        example: '1.0',
        description: 'The quantity of the order item',
      }),
    ),
    orderItem_Shipping_Price: t.Optional(
      t.Number({
        format: 'decimal',
        example: '0.0',
        description: 'The shipping price of the order item',
      }),
    ),
    orderItem_Title: t.Optional(
      t.String({
        example: 'bLA acide-plomb 6v-4.5ah 70x48x106mm',
        description: 'The title of the order item',
      }),
    ),
    orderItem_TotalPrice: t.Optional(
      t.Number({
        format: 'decimal',
        example: '6.86',
        description: 'The total price of the order item',
      }),
    ),
    orderItem_gtin: t.Optional(
      t.String({ example: 'gtin_sample', description: 'The order item gtin' }),
    ),
  },
  {
    description:
      'Describe an order item. All properties with the prefix orderItem_ are translated in the list of values /user/lov/OrderMetaInfoOrderItems',
  },
)

export const OrderTransitionLinksSchema = t.Array(LinksChangeOrderLinkSchema, {
  example: [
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
  description: 'Contains the authorized change actions for an order',
})

export const OrderSchema = t.Intersect([
  OrderHeaderSchema,
  t.Object(
    {
      links: OrderLinksSchema,
      orderItems: t.Array(OrderItemSchema),
      order_Buyer_AddressCity: t.Optional(
        t.String({ example: 'Marseille', description: 'The Buyer address city of this order' }),
      ),
      order_Buyer_AddressCountryIsoCodeAlpha2: t.Optional(
        t.String({
          example: 'FR',
          description:
            'The Buyer address country iso code alpha 2 (see http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2#/decoding_table for more details)',
        }),
      ),
      order_Buyer_AddressCountryName: t.Optional(
        t.String({ example: 'France', description: 'The Buyer address country name' }),
      ),
      order_Buyer_AddressLine1: t.Optional(
        t.String({
          example: '5 rue amélie',
          description: 'The Buyer address line 1 of this order',
        }),
      ),
      order_Buyer_AddressLine2: t.Optional(
        t.String({ example: 'BDR', description: 'The Buyer address line 2 of this order' }),
      ),
      order_Buyer_AddressLine3: t.Optional(
        t.String({ example: 'RDC', description: 'The Buyer address line 3 of this order' }),
      ),
      order_Buyer_AddressPostalCode: t.Optional(
        t.String({ example: '13014', description: 'The Buyer address postal code of this order' }),
      ),
      order_Buyer_AddressStateOrRegion: t.Optional(
        t.String({
          example: 'BDR',
          description: 'The Buyer address state or region of this order',
        }),
      ),
      order_Buyer_Civility: t.Optional(
        t.String({ example: 'Marseille', description: 'The buyer civility for this order' }),
      ),
      order_Buyer_CompanyName: t.Optional(
        t.String({ example: 'Marsillia', description: 'The buyer company name for this order' }),
      ),
      order_Buyer_Email: t.Optional(
        t.String({
          example: 'client_000000@manomano.fr',
          description: 'The email of the buyer for this order',
        }),
      ),
      order_Buyer_FirstName: t.Optional(
        t.String({ example: 'Monroe', description: 'Order Buyer first name' }),
      ),
      order_Buyer_Identifier: t.Optional(
        t.String({ example: '1234567890', description: 'The buyer identifier for this order' }),
      ),
      order_Buyer_LastName: t.Optional(
        t.String({ example: 'Monroe', description: 'Order Buyer last name' }),
      ),
      order_Buyer_MobilePhone: t.Optional(
        t.String({
          example: '+33000000042',
          description: 'The mobile phone number of the buyer for this order',
        }),
      ),
      order_Buyer_Phone: t.Optional(
        t.String({
          example: '+33000000101',
          description: 'The phone number of the buyer for this order',
        }),
      ),
      order_Comment: t.Optional(
        t.String({
          example: 'This is a comment',
          description: 'The comment associated to this order',
        }),
      ),
      order_FulfilledBy: t.Optional(t.String({ description: 'The order FulfilledBy' })),
      order_IsBusiness: t.Optional(t.Boolean({ description: 'The order IsBusiness' })),
      order_IsPrime: t.Optional(
        t.Boolean({
          example: 'true',
          description: 'Indicates if the order is considered as Prime (only on Amazon)',
        }),
      ),
      order_MarketPlaceChannel: t.Optional(
        t.String({
          example: 'Amazon France',
          description: 'Useful to identify the origin of the order. For example in Amazon.',
        }),
      ),
      order_OrderItemsSourceUri: t.Optional(
        t.String({
          format: 'uri',
          example: 'http://beezupblob.com/orderItems.xml',
          description:
            'Technical information: The url to the source of this order items. We received this information from the marketplace.\n',
        }),
      ),
      order_OrderSourceUri: t.Optional(
        t.String({
          format: 'uri',
          example: 'http://beezupblob.com/order.xml',
          description:
            'Technical information: The url to the source of this order. We received this information from the marketplace.\n',
        }),
      ),
      order_PayingUtcDate: t.Optional(
        t.Date({
          example: '2017-04-01T13:22:01Z',
          description: 'The UTC date of the payment of this order',
        }),
      ),
      order_PaymentMethod: t.Optional(
        t.String({ example: '1 / 1X', description: 'The payment method of this order' }),
      ),
      order_Shipping_AddressCity: t.Optional(
        t.String({ example: 'Marseille', description: 'The shipping address city of this order' }),
      ),
      order_Shipping_AddressCountryIsoCodeAlpha2: t.Optional(
        t.String({
          example: 'FR',
          description:
            'The shipping address country iso code alpha 2 (see http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2#/decoding_table for more details)',
        }),
      ),
      order_Shipping_AddressCountryName: t.Optional(
        t.String({ example: 'France', description: 'The shipping address country name' }),
      ),
      order_Shipping_AddressLine1: t.Optional(
        t.String({
          example: '5 rue amélie',
          description: 'The shipping address line 1 of this order',
        }),
      ),
      order_Shipping_AddressLine2: t.Optional(
        t.String({ example: 'BDR', description: 'The shipping address line 2 of this order' }),
      ),
      order_Shipping_AddressLine3: t.Optional(
        t.String({ example: 'RDC', description: 'The shipping address line 3 of this order' }),
      ),
      order_Shipping_AddressName: t.Optional(
        t.String({
          example: 'Jacques BAUREGARD',
          description: 'The name of the person in the shipping address for this order',
        }),
      ),
      order_Shipping_AddressPostalCode: t.Optional(
        t.String({
          example: '13014',
          description: 'The shipping address postal code of this order',
        }),
      ),
      order_Shipping_AddressStateOrRegion: t.Optional(
        t.String({
          example: 'BDR',
          description: 'The shipping address state or region of this order',
        }),
      ),
      order_Shipping_Civility: t.Optional(
        t.String({
          example: 'MRS',
          description: 'The civility of the person in the shipping address for this order',
        }),
      ),
      order_Shipping_CompanyName: t.Optional(
        t.String({
          example: 'My Company',
          description: 'The company name of the shipping address for this order',
        }),
      ),
      order_Shipping_EarliestShipUtcDate: t.Optional(
        t.Date({
          example: '2017-04-02T21:30:00Z',
          description: 'The UTC date of the earliest ship for this order',
        }),
      ),
      order_Shipping_Email: t.Optional(
        t.String({
          example: 'client_000000@manomano.fr',
          description: 'The email of the person in the shipping address for this order',
        }),
      ),
      order_Shipping_FirstName: t.Optional(
        t.String({ example: 'Monroe', description: 'Order Shipping first name' }),
      ),
      order_Shipping_LastName: t.Optional(
        t.String({ example: 'Monroe', description: 'Order Shipping last name' }),
      ),
      order_Shipping_LatestShipUtcDate: t.Optional(
        t.Date({
          example: '2017-04-30T21:30:00Z',
          description: 'The UTC date of the latest ship for this order',
        }),
      ),
      order_Shipping_Method: t.Optional(
        t.String({ example: 'DPD Domicile', description: 'The shipping method of this order' }),
      ),
      order_Shipping_MobilePhone: t.Optional(
        t.String({
          example: '+33000000042',
          description:
            'The mobile phone number of the person in the shipping address for this order',
        }),
      ),
      order_Shipping_Phone: t.Optional(
        t.String({
          example: '+33000000041',
          description: 'The phone number of the person in the shipping address for this order',
        }),
      ),
      order_Shipping_Price: t.Optional(
        t.Number({
          format: 'decimal',
          example: '6.9',
          description: 'The shipping price of this order',
        }),
      ),
      order_Shipping_ShippingTax: t.Optional(
        t.Number({
          format: 'decimal',
          example: '0.0',
          description: 'The shipping tax for this order',
        }),
      ),
      order_TotalCommission: t.Optional(
        t.Number({
          format: 'decimal',
          example: '0.0',
          description: 'The total commission of this order',
        }),
      ),
      order_TotalTax: t.Optional(
        t.Number({ format: 'decimal', example: '0.0', description: 'The total tax of this order' }),
      ),
      transitionLinks: OrderTransitionLinksSchema,
    },
    {
      description:
        'Describe in details all informations related to an order. All properties with the prefix order_ are translated in the list of values /user/lov/OrderMetaInfoOrderDetails.',
    },
  ),
])

export const OrderChangeTypeSchema = t.String({
  description: 'The business operation type that can be done on an order',
})

export const OrderExportationReportingProcessingStatusSchema = t.UnionEnum(
  ['None', 'InProgress', 'Done', 'Failed', 'AlreadyInProgress', 'Aborted', 'Suspended'],
  { example: 'Done', default: undefined },
)

export const OrderExportationReportingSchema = t.Object(
  {
    abortionUtcDate: t.Optional(t.Date({ example: '2017-04-01T13:10:12Z' })),
    beginUtcDate: t.Optional(t.Date({ example: '2017-04-01T13:10:12Z' })),
    blobNameUri: t.Optional(t.String({ example: 'http://beezuporder2.blob.com/yourReport.csv' })),
    endUtcDate: t.Optional(t.Date({ example: '2017-04-01T15:10:12Z' })),
    enqueuedUtcDate: t.Date({ example: '2017-04-01T13:09:12Z' }),
    errorMessage: t.Optional(t.String({ example: 'You have an error here' })),
    executionUUID: t.String({
      format: 'uuid',
      example: '00000000000000000000000000000000000000000000000',
    }),
    expirationUtcDate: t.Optional(t.Date({ example: '2017-04-01T13:39:12Z' })),
    failureUtcDate: t.Optional(t.Date({ example: '2017-04-01T13:39:12Z' })),
    ipAddress: t.String({ example: '127.0.0.1' }),
    jsonCriteria: t.Optional(
      t.String({
        example:
          '{"StartDate:"2016-09-30T22:00:00Z","EndDate:"2016-10-30T23:00:00Z","OrderListingFilterDateSearchType:0,"MarketPlaceOrderIds:null,"BeezUPOrderStatusNames:null,"ResultByPage:20,"MerchantOrderIds:null,"PageIndex:0,"MarketPlaceTechnicalCodes:["PriceMinister","Amazon","CDiscount","Mirakl"],"MarketPlaceBusinessCodes:["PRICEMINISTER"],"AccountIds:[1234,987],"StoreIds:["00000000-0000-0000-0000-00000000007c"],"BuyerFullName:null}',
        description: 'Raw representation of the JSON',
      }),
    ),
    lastUpdateUtcDate: t.Optional(t.Date({ example: '2017-04-01T15:10:12Z' })),
    orderCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: '1024' }),
    ),
    processingStatus: OrderExportationReportingProcessingStatusSchema,
    remainingOrderCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: '0' }),
    ),
    resumedUtcDate: t.Optional(t.Date({ example: '2017-04-01T13:39:12Z' })),
    sourceType: SourceTypeSchema,
    sourceUserId: t.Optional(BeezUPCommonUserIdSchema),
    sourceUserName: t.String({ example: 'Marilyn monroe' }),
    suspendedUtcDate: t.Optional(t.Date({ example: '2017-04-01T13:39:12Z' })),
    timeoutDuration: t.Optional(t.String({ example: '00:30:00' })),
    warningMessage: t.Optional(t.String({ example: 'You have a warning here' })),
  },
  { description: 'Represent the reporting of the Order report exportations' },
)

export const OrderExportationsLinksSchema = t.Object({ self: LinksGetOrderExportationsLinkSchema })

export const OrderExportationsSchema = t.Object(
  {
    exportations: t.Array(OrderExportationReportingSchema),
    links: OrderExportationsLinksSchema,
    paginationResult: t.Optional(BeezUPCommonPaginationResultSchema),
  },
  {
    description:
      'The list of Order report exportations.\\\nThe paginationResult properties can be null if the list is empty.\n',
  },
)

export const OrderHarvestErrorValueSchema = t.Object({
  errorMessage: t.String(),
  technicalCodePropertyName: t.String(),
})

export const OrderHarvestErrorsSchema = t.Record(t.String(), OrderHarvestErrorValueSchema, {
  description: 'The key is the OrderMetaInfo.',
})

export const OrderHeaderWithLinksSchema = t.Intersect([
  OrderHeaderSchema,
  t.Object({ links: OrderHeaderLinksSchema }),
])

export const OrderHistorySchema = t.Object(
  {
    changeOrderReportings: t.Optional(
      t.Array(ChangeOrderReportingSchema, { description: 'The list of change order operation' }),
    ),
    harvestOrderReportings: t.Optional(t.Array(HarvestOrderReportingSchema)),
    lastModificationUtcDate: t.Optional(t.Date()),
  },
  { description: 'Describe the history related to an order' },
)

export const OrderIndexLinksSchema = t.Object(
  {
    autoTransitions: LinksGetAutomaticTransitionsLinkSchema,
    clearMerchantInfos: LinksClearMerchantOrderInfoListLinkSchema,
    export: LinksExportOrdersLinkSchema,
    exportations: t.Optional(LinksGetOrderExportationsLinkSchema),
    harvest: LinksHarvestAllLinkSchema,
    lightOrders: LinksGetOrderListLightLinkSchema,
    orders: LinksGetOrderListFullLinkSchema,
    self: LinksGetOrderIndexLinkSchema,
    setMerchantInfos: LinksSetMerchantOrderInfoListLinkSchema,
    status: LinksGetMarketplaceAccountsSynchronizationLinkSchema,
  },
  { description: 'Gives you all entry point operations you can do on this API' },
)

export const OrderIndexLovLinksSchema = t.Object(
  {
    orderChangeBusinessOperationType: BeezUPCommonLOVLink3Schema,
    orderProperty: BeezUPCommonLOVLink3Schema,
    orderPropertyPosted: BeezUPCommonLOVLink3Schema,
    orderState: BeezUPCommonLOVLink3Schema,
  },
  {
    description:
      'Gives you all the LOV to get the translations realated to operation name, codes, property names and statuses.',
  },
)

export const OrderIndexSchema = t.Object({
  links: OrderIndexLinksSchema,
  lovLinks: OrderIndexLovLinksSchema,
})

export const OrderInvoiceDesignSettingsSchema = t.Object({
  footerContentHtml: t.Optional(FooterContentHtmlSchema),
  headerContentHtml: t.Optional(HeaderContentHtmlSchema),
})

export const OrderListDateSearchTypeSchema = t.UnionEnum(
  ['Modification', 'Purchase', 'MarketPlaceModification'],
  { description: 'Indicates on which date you want to make the filter', default: 'Modification' },
)

export const OrderListLinksSchema = t.Object(
  {
    clearMerchantInfos: LinksClearMerchantOrderInfoListLinkSchema,
    export: LinksExportOrdersLinkSchema,
    harvest: LinksHarvestAllLinkSchema,
    setMerchantInfos: LinksSetMerchantOrderInfoListLinkSchema,
    status: LinksGetMarketplaceAccountsSynchronizationLinkSchema,
  },
  { description: 'The list of actions you can do from the order list response' },
)

export const OrderListFullLinksSchema = t.Intersect([
  OrderListLinksSchema,
  t.Object({ self: LinksGetOrderListFullLinkSchema }),
])

export const OrderListFullSchema = t.Object(
  {
    links: OrderListFullLinksSchema,
    orders: t.Array(OrderSchema),
    paginationResult: t.Optional(BeezUPCommonPaginationResultSchema),
  },
  {
    description:
      'The order list with all information we have from the orders and its items.\\\nThe paginationResult properties can be null if the list is empty.\n',
  },
)

export const OrderWithLinksSchema = t.Intersect([
  OrderSchema,
  t.Object({ links: OrderLinksSchema, transitionLinks: OrderTransitionLinksSchema }),
])

export const PaginationResultLinksSchema = t.Object(
  {
    first: Link3Schema,
    last: Link3Schema,
    next: t.Optional(Link3Schema),
    previous: t.Optional(Link3Schema),
  },
  { description: "The navigation links 'first', 'last', 'next', 'previous'" },
)

export const PaginationResultSchema = t.Object(
  {
    entryCount: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: '25',
      description: 'The entry count currently returned',
    }),
    links: PaginationResultLinksSchema,
    pageCount: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: '38',
      description: 'The page count',
    }),
    totalEntryCount: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: '943',
      description: 'The total entry count',
    }),
  },
  {
    example: {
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
  },
)

export const OrderListFullWithLinksSchema = t.Object({
  links: OrderListFullLinksSchema,
  orders: t.Array(OrderWithLinksSchema),
  paginationResult: PaginationResultSchema,
})

export const OrderListLightLinksSchema = t.Intersect([
  OrderListLinksSchema,
  t.Object({ self: LinksGetOrderListLightLinkSchema }),
])

export const OrderListLightSchema = t.Object(
  {
    links: OrderListLightLinksSchema,
    orders: t.Array(OrderHeaderSchema),
    paginationResult: t.Optional(BeezUPCommonPaginationResultSchema),
  },
  {
    description:
      'The order list with minimum information we have from the orders.\\\nThe paginationResult properties can be null if the list is empty.\n',
  },
)

export const OrderListLightWithLinksSchema = t.Object({
  links: OrderListLightLinksSchema,
  orders: t.Array(OrderHeaderWithLinksSchema),
  paginationResult: PaginationResultSchema,
})

export const PageNumberSchema = t.Integer({
  format: 'int32',
  minimum: 1,
  maximum: 2147483647,
  example: '1',
  description: 'Indicates the page number',
  default: '1',
})

export const PageSizeSchema = t.Integer({
  format: 'int32',
  minimum: 25,
  maximum: 100,
  example: '100',
  description: 'Indicate the order count per page',
  default: '100',
})

export const OrderListRequestSchema = t.Intersect([
  OrderListRequestWithoutPaginationSchema,
  t.Object({ pageNumber: PageNumberSchema, pageSize: PageSizeSchema }),
])

export const PreviewOrderInvoiceRequestSchema = t.Object({
  invoiceSequenceNumber: t.Optional(InvoiceSequenceNumberSchema),
})

export const PreviewOrderInvoiceResponseSchema = t.Object({
  invoiceHtmlContent: InvoiceContentHtmlSchema,
})

export const ProductSchema = t.Object(
  {
    categoryId: BeezUPCommonCatalogCategoryIdSchema,
    exists: t.Boolean({
      example: 'true',
      description: 'Indicates if the product exists in the current catalog',
    }),
    productId: BeezUPCommonProductIdSchema,
    values: ProductValuesSchema,
  },
  { description: 'Represent a catalog product' },
)

export const ProductListSchema = t.Object({
  paginationResult: BeezUPCommonPaginationResultSchema,
  products: t.Array(ProductSchema),
})

export const ProductOverridesSchema = t.Record(t.String(), t.String(), {
  example: {
    '0EA21509-1141-57BD-B679-371BC98B2ADA': 'http://www.blalbla.nl/images/cache/ldldld.jpg',
    '2A77749D-0AAB-5245-89B5-6A1A4E06DACA': 'http://www.blalbla.nl/images/cache/dldldl.jpg',
    '54B3B3CB-5CA5-5471-9DAE-5310C032059A': 'http://www.blalbla.nl/images/cache/dlmdl.jpg',
    '57F70E81-E4F2-5034-BC65-E1D5C48EBEDA': 'Sony bravia',
    '8a76f06a-fefc-4c0d-bcfe-b210f1482977': '3563',
    'B7B79A0B-A8DE-54DA-964C-E2704DF3738A': 'SHBELNL56',
  },
  description: 'The key is the channel column identifier',
})

export const ProductOverridesCopyResponseSchema = t.Record(t.String(), t.String(), {
  example: {
    '0EA21509-1141-57BD-B679-371BC98B2ADA': 'http://www.blalbla.nl/images/cache/ldldld.jpg',
    '2A77749D-0AAB-5245-89B5-6A1A4E06DACA': 'http://www.blalbla.nl/images/cache/dldldl.jpg',
    '54B3B3CB-5CA5-5471-9DAE-5310C032059A': 'http://www.blalbla.nl/images/cache/dlmdl.jpg',
    '57F70E81-E4F2-5034-BC65-E1D5C48EBEDA': 'Sony bravia',
    '8a76f06a-fefc-4c0d-bcfe-b210f1482977': '3563',
    'B7B79A0B-A8DE-54DA-964C-E2704DF3738A': 'SHBELNL56',
  },
  description: 'Product overrides compatibilites list',
})

export const ProductSampleSchema = t.Object(
  { productValues: t.Optional(ProductValuesSchema) },
  { description: 'Describe a product sample' },
)

export const ProfilePictureSelectedSchema = t.UnionEnum(['gravatar', 'initials', 'uploaded'], {
  example: 'initials',
  description:
    'Your profile picture choice about usage of gravatar picture, initials picture or uploaded picture.',
  default: undefined,
})

export const ProfilePictureInfoSchema = t.Object({
  profilePictureSelected: ProfilePictureSelectedSchema,
  profilePictureUrl: t.Optional(ProfilePictureUrlSchema),
})

export const ProfilePictureInfoResponseLinksSchema = t.Object({
  save: LinksSaveProfilePictureInfoLinkSchema,
  self: LinksGetProfilePictureInfoLinkSchema,
})

export const ProfilePictureInfoWithDefaultSchema = t.Intersect([
  ProfilePictureInfoSchema,
  t.Object({
    gravatarProfilePictureUrl: GravatarProfilePictureUrlSchema,
    initialsProfilePictureUrl: InitialsProfilePictureUrlSchema,
  }),
])

export const ProfilePictureInfoResponseSchema = t.Object({
  links: ProfilePictureInfoResponseLinksSchema,
  profilePictureInfo: ProfilePictureInfoWithDefaultSchema,
})

export const PublicChannelIndexSchema = t.Object({
  channels: t.Optional(
    t.Record(t.String(), LinksGetChannelsLinkSchema, {
      example: {
        DEU: { href: '/v2/public/channels/DEU', method: 'GET' },
        ESP: { href: "/v2/public/channels/ESP'", method: 'GET' },
        FRA: { href: '/v2/public/channels/FRA', method: 'GET' },
        GBR: { href: '/v2/public/channels/GBR', method: 'GET' },
        ITA: { href: '/v2/public/channels/ITA', method: 'GET' },
      },
      description: 'The key is the country iso code',
    }),
  ),
  links: t.Optional(
    t.Object(
      {
        channelCountryLov: t.Optional(LinksGetPublicListOfValuesLinkSchema),
        channelTypeLov: t.Optional(LinksGetPublicListOfValuesLinkSchema),
        sectorLov: t.Optional(LinksGetPublicListOfValuesLinkSchema),
        self: t.Optional(LinksGetChannelsIndexLinkSchema),
      },
      {
        example: {
          channelCountryLov: { href: '/v2/public/lov/www_ChannelCountry', method: 'GET' },
          channelTypeLov: { href: '/v2/public/lov/ChannelType', method: 'GET' },
          sectorLov: { href: '/v2/public/lov/ParamSector', method: 'GET' },
          self: { href: '/v2/public/channels', method: 'GET' },
        },
      },
    ),
  ),
})

export const PublicChannelInfoSchema = t.Object({
  homeUrl: t.String({
    format: 'uri',
    example: 'http://www.amazon.fr',
    description: 'The channel home url',
  }),
  logoUrl: t.String({
    format: 'uri',
    example: 'http://beezupcdn.blob.core.windows.net/comparators/Amazon%2520Direct%2520FRA.png',
    description: 'The channel logo url',
  }),
  name: t.String({ example: 'Amazon Direct FRA', description: 'The channel name' }),
  sectors: t.Optional(
    t.Array(t.String(), {
      example: ['BRICOLAGE', 'INFO', 'GENERALIST'],
      description: 'The sector list related to a channel',
    }),
  ),
  types: t.Array(t.String(), {
    example: ['Marketplace'],
    description: 'The type list related to a channel',
  }),
})

export const PublicChannelInfoListSchema = t.Object({
  channels: t.Optional(t.Array(PublicChannelInfoSchema)),
  links: t.Optional(t.Object({ self: t.Optional(LinksGetChannelsLinkSchema) })),
})

export const PublicListOfValuesResponseLinksSchema = t.Object({
  self: t.Optional(LinksGetPublicListOfValuesLinkSchema),
})

export const PublicListOfValuesResponseSchema = t.Object({
  items: t.Optional(t.Array(BeezUPCommonListOfValueItemSchema)),
  links: t.Optional(PublicListOfValuesResponseLinksSchema),
})

export const PublicLovLinksSchema = t.Record(t.String(), LinksGetPublicListOfValuesLinkSchema, {
  description: 'List of lov link. The key is the list name.',
})

export const PublicLovIndexLinksSchema = t.Object({
  lists: t.Optional(PublicLovLinksSchema),
  self: t.Optional(LinksGetPublicLovIndexLinkSchema),
})

export const PublicLovIndexSchema = t.Object({ links: t.Optional(PublicLovIndexLinksSchema) })

export const PublishCatalogToMarketplaceRequestSchema = t.Object(
  {
    feedType: FeedTypeSchema,
    publicationStrategyKind: PublicationStrategyKindSchema,
    withUnpublish: t.Boolean({
      description:
        'In full publication strategy kind, for some marktetplace, you can ask to unpublish or not your existing feeds on the markeptlace absent from your exported catalog.',
    }),
  },
  { description: 'Publish the catalog to the marketplace' },
)

export const RandomProductListSchema = t.Object({ products: t.Array(ProductSchema) })

export const RegisterRequestSchema = t.Object({
  commercialOwnerUserId: t.Optional(
    t.String({
      format: 'uuid',
      example: '47ea14ab-195d-4f9a-a24e-32c329ee40f6',
      description: 'The user id of your commercial in BeezUP.',
    }),
  ),
  cultureName: t.Optional(
    t.String({
      example: 'en-GB',
      description:
        'Can be null. Default: en-GB. The culture name you want to use. FYI. \\\nThe email activation will use this culture.\n',
    }),
  ),
  email: t.String({
    example: 'myemail@mycompany.com',
    description: 'Your email. We refuse disposable email.',
  }),
  password: t.String({
    example: 'I@mW0nder$Full',
    description:
      'The password you want to use for your new account. \\\nThe password length must be greater or equals to 6 and lower or equals to 128. \\\nThe password must contains at least one number and one special character\n',
  }),
})

export const ReportByCategoryLinksSchema = t.Object({
  disableProducts: t.Optional(LinksOptimiseByCategoryLinkSchema),
  enableProducts: t.Optional(LinksOptimiseByCategoryLinkSchema),
})

export const ReportByCategorySchema = t.Object({
  allProductCount: t.Integer({
    maximum: 9007199254740991,
    example: '101',
    description:
      'The product count for this category. This includes all the products that have been imported and can still have associated clicks and orders.',
  }),
  catalogCategoryId: BeezUPCommonCatalogCategoryIdSchema,
  catalogCategoryPath: t.Optional(BeezUPCommonCatalogCategoryPathSchema),
  catalogProductCount: t.Integer({
    maximum: 9007199254740991,
    example: '101',
    description:
      'The catalog product count for this category. This includes all products that are still present in your imported catalog.',
  }),
  clickCount: t.Integer({
    maximum: 9007199254740991,
    example: '1001',
    description: 'The click count for this category',
  }),
  cost: t.Number({ example: '12.42', description: 'The cost for this category' }),
  enabledProductCount: t.Integer({
    maximum: 9007199254740991,
    example: '101',
    description:
      'The enabled product count for this category. This includes all products that are still present in your imported catalog and have not been disabled via the optimisation feature.',
  }),
  links: ReportByCategoryLinksSchema,
  margin: t.Optional(t.Number({ example: '3.33', description: 'The margin for this category' })),
  orderCount: t.Integer({
    maximum: 9007199254740991,
    example: '25',
    description: 'The order count for this category',
  }),
  performanceIndicator: t.Number({
    example: '25.33',
    description:
      'The performance indicator based on the performance indicator formula indicated in the request for this category',
  }),
  roi: t.Optional(
    t.Number({ example: '25.33', description: 'The Return On Investment for this category' }),
  ),
  soldProductCount: t.Integer({
    maximum: 9007199254740991,
    example: '2',
    description: 'The product sold count count for this category',
  }),
  totalSales: t.Number({ example: '234.42', description: 'The total sales for this category' }),
})

export const ReportByCategoryRequestSchema = t.Intersect([
  OrderedReportFilterCommonParametersSchema,
  PaginationRequestParametersSchema,
])

export const ReportByCommonResponseLinksSchema = t.Object({
  disableAllProducts: t.Optional(LinksOptimiseAllLinkSchema),
  disableProducts: t.Optional(LinksOptimiseLinkSchema),
  enableAllProducts: t.Optional(LinksOptimiseAllLinkSchema),
  enableProducts: t.Optional(LinksOptimiseLinkSchema),
})

export const ReportByCategoryResponseLinksSchema = ReportByCommonResponseLinksSchema

export const ReportByCategoryResponseSchema = t.Object({
  categories: t.Optional(t.Array(ReportByCategorySchema)),
  currencyCode: t.Optional(BeezUPCommonCurrencyCodeSchema),
  links: t.Optional(ReportByCategoryResponseLinksSchema),
  paginationResult: t.Optional(BeezUPCommonPaginationResultSchema),
})

export const ReportByChannelLinksSchema = t.Object({
  disableProducts: t.Optional(LinksOptimiseByChannelLinkSchema),
  enableProducts: t.Optional(LinksOptimiseByChannelLinkSchema),
})

export const ReportByChannelSchema = t.Object({
  catalogProductCount: t.Integer({
    maximum: 9007199254740991,
    example: '101',
    description: 'The catalog product count',
  }),
  channel: BeezUPCommonChannelBasicInfoSchema,
  clickCount: t.Integer({
    maximum: 9007199254740991,
    example: '1024',
    description: 'The click count',
  }),
  cost: t.Number({ example: '1234.12', description: 'The cost for' }),
  enabledProductCount: t.Integer({
    maximum: 9007199254740991,
    example: '101',
    description: 'The enabled product count',
  }),
  links: ReportByChannelLinksSchema,
  margin: t.Optional(t.Number({ example: '23.1', description: 'The margin' })),
  orderCount: t.Integer({
    maximum: 9007199254740991,
    example: '42',
    description: 'The order count',
  }),
  performanceIndicator: t.Number({
    example: '12.21',
    description:
      'The performance indicator based on the performance indicator formula indicated in the request',
  }),
  roi: t.Optional(t.Number({ example: '42.42', description: 'The Return On Investment' })),
  soldProductCount: t.Integer({
    maximum: 9007199254740991,
    example: '2',
    description: 'The product sold count count',
  }),
  totalSales: t.Number({ example: '234.42', description: 'The total sales' }),
})

export const ReportByChannelRequestSchema = t.Intersect([
  OrderedReportFilterCommonParametersSchema,
  PaginationRequestParametersSchema,
])

export const ReportByChannelResponseLinksSchema = ReportByCommonResponseLinksSchema

export const ReportByChannelResponseSchema = t.Object({
  channels: t.Array(ReportByChannelSchema),
  currencyCode: BeezUPCommonCurrencyCodeSchema,
  links: ReportByChannelResponseLinksSchema,
  paginationResult: BeezUPCommonPaginationResultSchema,
})

export const ReportByDayAllChannelsSchema = t.Object({
  clickCount: t.Integer({
    maximum: 9007199254740991,
    example: '101',
    description: 'The click count',
  }),
  cost: t.Number({ example: '10.42', description: 'The cost' }),
  margin: t.Number({ example: '42.42', description: 'The margin' }),
  orderCount: t.Integer({
    maximum: 9007199254740991,
    example: '42',
    description: 'The order count',
  }),
  performanceIndicator: t.Number({
    example: '23.09',
    description:
      'The performance indicator based on the performance indicator formula indicated in the request',
  }),
  roi: t.Number({ example: '23.11', description: 'The Return On Investment' }),
  soldProductCount: t.Integer({
    maximum: 9007199254740991,
    example: '2',
    description: 'The product sold count count',
  }),
  totalSales: t.Number({ example: '234.42', description: 'The total sales' }),
})

export const ReportByDayByChannelSchema = t.Intersect([
  ReportByDayAllChannelsSchema,
  t.Object({ channel: BeezUPCommonChannelBasicInfoSchema }),
])

export const ReportByDaySchema = t.Object({
  allChannels: ReportByDayAllChannelsSchema,
  byChannels: t.Array(ReportByDayByChannelSchema),
  day: t.Date({ example: '2017-04-23T00:00:00Z' }),
})

export const ReportByDayGlobalAllChannelsSchema = t.Object({
  performanceIndicator: t.Number({
    example: '10.42',
    description: 'Indicates the global performance indicator',
  }),
})

export const ReportByDayGlobalByChannelSchema = t.Intersect([
  ReportByDayGlobalAllChannelsSchema,
  t.Object({ channel: BeezUPCommonChannelBasicInfoSchema }),
])

export const ReportByDayGlobalSchema = t.Object({
  allChannels: ReportByDayGlobalAllChannelsSchema,
  byChannels: t.Array(ReportByDayGlobalByChannelSchema),
})

export const ReportByDayResponseSchema = t.Object({
  currencyCode: BeezUPCommonCurrencyCodeSchema,
  days: t.Array(ReportByDaySchema),
  globalPerformanceIndicators: ReportByDayGlobalSchema,
})

export const ReportByDayPerStoreResponseSchema = t.Record(t.String(), ReportByDayResponseSchema, {
  description: 'The key is the StoreId.',
})

export const ReportByDayRequestSchema = t.Object({
  advancedFilters: t.Optional(ReportAdvancedFiltersSchema),
  beginPeriodUtcDate: t.Date({
    example: '2006-11-20T00:00:00Z',
    description: 'The begin date of the period for the report',
  }),
  catalogCategoryId: t.Optional(BeezUPCommonCatalogCategoryIdSchema),
  channelIds: t.Optional(
    t.Array(BeezUPCommonChannelIdSchema, {
      example: ['2dc136a7-0d3d-4cc9-a825-a28a42c53e28'],
      description: 'Indicate the channel identifier list',
    }),
  ),
  endPeriodUtcDate: t.Date({
    example: '2006-12-20T00:00:00Z',
    description: 'The end date of the period for the report',
  }),
  productId: t.Optional(BeezUPCommonProductIdSchema),
})

export const ReportByProductAllChannelsLinksSchema = t.Object({
  disableProductForAllChannels: LinksOptimiseByProductLinkSchema,
  enableProductForAllChannels: LinksOptimiseByProductLinkSchema,
})

export const ReportByProductOneChannelLinksSchema = t.Object(
  {
    disableProductForOneChannel: LinksOptimiseByProductLinkSchema,
    enableProductForOneChannel: LinksOptimiseByProductLinkSchema,
    productInfo: LinksGetChannelCatalogProductInfoLinkSchema,
  },
  {
    description:
      'If the report concerned one product for one channel the channel catalog product info will give you all you need to enable or disable the product.',
  },
)

export const ReportByProductLinksSchema = t.Object(
  {
    allChannelsLinks: t.Optional(ReportByProductAllChannelsLinksSchema),
    oneChannelLinks: t.Optional(ReportByProductOneChannelLinksSchema),
  },
  { description: 'Depending if the report concerned multiple channels or one channel.' },
)

export const ReportByProductSchema = t.Object({
  channelCount: t.Integer({
    maximum: 9007199254740991,
    example: '2',
    description: 'The channel count where this product can be enabled',
  }),
  clickCount: t.Integer({
    maximum: 9007199254740991,
    example: '1234',
    description: 'The click count for this product',
  }),
  cost: t.Number({ example: '101.42', description: 'The cost for this product' }),
  enabledOnChannelCount: t.Integer({
    maximum: 9007199254740991,
    example: '1',
    description: 'The count of channel where this product is enabled',
  }),
  links: ReportByProductLinksSchema,
  margin: t.Optional(t.Number({ example: '50.0', description: 'The margin for this product' })),
  orderCount: t.Integer({
    maximum: 9007199254740991,
    example: '234',
    description: 'The order count for this product',
  }),
  performanceIndicator: t.Number({
    example: '10.12',
    description:
      'The performance indicator based on the performance indicator formula indicated in the request for this product',
  }),
  product: BeezUPCommonProductBasicInfoSchema,
  roi: t.Optional(
    t.Number({ example: '42.01', description: 'The Return On Investment for this product' }),
  ),
  soldProductCount: t.Integer({
    maximum: 9007199254740991,
    example: '2',
    description: 'The product sold count count for this product',
  }),
  totalSales: t.Number({ example: '234.42', description: 'The total sales for this product' }),
})

export const ReportByProductRequestSchema = t.Intersect([
  OrderedReportFilterCommonParametersSchema,
  PaginationRequestParametersSchema,
  t.Object({
    analyticsProductColumnFilters: t.Optional(AnalyticsProductColumnFiltersSchema),
    productColumnsToDisplay: t.Optional(ProductColumnsToDisplaySchema),
    productState: ProductStateFilterSchema,
  }),
])

export const ReportByProductResponseLinksSchema = ReportByCommonResponseLinksSchema

export const ReportByProductResponseSchema = t.Object({
  currencyCode: BeezUPCommonCurrencyCodeSchema,
  links: ReportByProductResponseLinksSchema,
  paginationResult: BeezUPCommonPaginationResultSchema,
  products: t.Array(ReportByProductSchema),
})

export const ReportFilterLinksSchema = t.Object(
  {
    delete: t.Optional(LinksDeleteReportFilterLinkSchema),
    save: t.Optional(LinksSaveReportFilterLinkSchema),
    self: t.Optional(LinksGetReportFilterLinkSchema),
  },
  { description: 'Indicates the actions you can do on this report filter' },
)

export const ReportFilterParametersSchema = t.Intersect([
  ReportFilterCommonParametersSchema,
  t.Object({
    analyticsProductColumnFilters: t.Optional(AnalyticsProductColumnFiltersSchema),
    productColumnsToDisplay: t.Optional(ProductColumnsToDisplaySchema),
    productState: t.Optional(ProductStateFilterSchema),
    reportType: ReportTypeSchema,
  }),
])

export const ReportFilterSchema = t.Object({
  links: t.Optional(ReportFilterLinksSchema),
  parameters: ReportFilterParametersSchema,
  reportFilterId: t.String({
    pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
    example: 'fb19c53c-2f63-4262-9d94-2d7faa500acd',
    description: 'Report filter identifier',
  }),
  reportFilterName: t.String({ example: 'My report filter', description: 'Report filter name' }),
})

export const ReportFilterHeaderLinksSchema = t.Object({ self: LinksGetReportFilterLinkSchema })

export const ReportFilterHeaderSchema = t.Object({
  links: ReportFilterHeaderLinksSchema,
  reportFilterId: t.String({
    pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
    example: 'fb19c53c-2f63-4262-9d94-2d7faa500acd',
    description: 'Report filter identifier',
  }),
  reportFilterName: t.String({ example: 'My report filter', description: 'Report filter name' }),
  reportType: ReportTypeSchema,
})

export const ReportFiltersLinksSchema = t.Object({
  save: LinksSaveReportFilterLinkSchema,
  self: LinksGetReportFiltersLinkSchema,
})

export const ReportFilterListSchema = t.Object({
  links: ReportFiltersLinksSchema,
  reportFilters: t.Array(ReportFilterHeaderSchema),
})

export const RuleLastExecutionStatusSchema = t.UnionEnum(
  ['InProgress', 'Succeeded', 'Failed', 'Unknown'],
  { example: 'Succeeded', description: 'The status of the last execution', default: undefined },
)

export const RuleLinksSchema = t.Object(
  {
    delete: t.Optional(LinksDeleteRuleLinkSchema),
    disable: t.Optional(LinksDisableRuleLinkSchema),
    enable: t.Optional(LinksEnableRuleLinkSchema),
    movedown: t.Optional(LinksMoveDownRuleLinkSchema),
    moveup: t.Optional(LinksMoveUpRuleLinkSchema),
    reportFilter: t.Optional(LinksGetReportFilterLinkSchema),
    run: t.Optional(LinksRunRuleLinkSchema),
    self: LinksGetRuleLinkSchema,
    update: t.Optional(LinksUpdateRuleLinkSchema),
  },
  { description: 'Links to retrieve/action on other entities' },
)

export const RuleSchema = t.Object({
  actionName: OptimisationActionNameSchema,
  enabled: t.Boolean({ example: 'true', description: 'Is the rule enabled' }),
  lastExecutionStatus: t.Optional(RuleLastExecutionStatusSchema),
  lastExecutionUtcDate: t.Optional(
    t.Date({
      example: '2016-08-29T09:12:33.001Z',
      description: 'The utc date of the last execution',
    }),
  ),
  links: RuleLinksSchema,
  position: t.Integer({
    maximum: 9007199254740991,
    example: '1',
    description: 'Rule execution position',
  }),
  reportFilterId: t.String({
    pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
    example: 'fb19c53c-2f63-4262-9d94-2d7faa500acd',
    description: 'Report filter identifier linked to the rule',
  }),
  ruleId: t.String({
    pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
    example: 'c38006b4-29d0-4b8a-978b-701a0b12d5a8',
    description: 'The identifier of the rule',
  }),
  ruleName: t.String({ example: 'My Rule', description: 'The name of the rule' }),
  validityEndUtcDate: t.Optional(
    t.Date({ example: '3016-08-29T09:12:33.001Z', description: 'Rule validity end utc date' }),
  ),
  validityStartUtcDate: t.Optional(
    t.Date({ example: '2016-08-29T09:12:33.001Z', description: 'Rule validity start utc date' }),
  ),
})

export const RuleExecutionReportingErrorTypeSchema = t.UnionEnum(
  ['ChannelNotPresent', 'StoreIsInSystemBlockState'],
  {
    example: 'ChannelNotPresent',
    description: 'The error type for this execution if any',
    default: undefined,
  },
)

export const RuleExecutionReportingExecutionSourceSchema = t.UnionEnum(['Scheduler', 'User'], {
  example: 'User',
  description: 'The requestor type for the execution of the rule',
  default: undefined,
})

export const RuleExecutionReportingLinksSchema = t.Object(
  { rule: t.Optional(LinksGetRuleLinkSchema) },
  { description: 'Links to retrieve/action on this rule execution' },
)

export const RuleExecutionReportingStatusSchema = t.UnionEnum(
  ['InProgress', 'Succeeded', 'AlreadyInProgress', 'Aborted', 'Failed', 'Unknown'],
  {
    example: 'Succeeded',
    description: 'The status of the execution of the rule',
    default: undefined,
  },
)

export const RuleExecutionReportingSchema = t.Object({
  activeAffectedProductCount: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: '1',
      description: 'The count of affected active products',
    }),
  ),
  affectedChannelCount: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: '1',
      description: 'The count of affected Channels across all products',
    }),
  ),
  affectedProductCount: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: '1',
      description: 'The count of affected products, active or not',
    }),
  ),
  completedUtcDate: t.Optional(
    t.Date({
      example: '2016-08-29T09:12:33.001Z',
      description: 'The completed utc date of the execution of the rule',
    }),
  ),
  errorType: t.Optional(RuleExecutionReportingErrorTypeSchema),
  executionSource: RuleExecutionReportingExecutionSourceSchema,
  links: t.Optional(RuleExecutionReportingLinksSchema),
  optimisationActionName: t.Optional(OptimisationActionNameSchema),
  reportUrl: t.Optional(
    t.String({
      example: 'http://www.google.com',
      description: 'The url for the excel report for this execution',
    }),
  ),
  ruleId: t.String({
    pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
    example: 'fd9a23a1-569b-40af-af91-f7275a57bf89',
    description: 'The rule identifier',
  }),
  ruleName: t.String({ example: 'toto', description: 'The name of the rule' }),
  startedUtcDate: t.Optional(
    t.Date({
      example: '2016-08-29T09:12:33.001Z',
      description: 'The start utc date of the execution of the rule',
    }),
  ),
  status: RuleExecutionReportingStatusSchema,
  userId: t.Optional(
    t.String({
      pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
      example: 'e8289350-69f8-45a6-b0ca-b641c83e0422',
      description: 'The userId that executed the rule if any',
    }),
  ),
})

export const RuleExecutionReportingsSchema = t.Object({
  executions: t.Optional(
    t.Array(RuleExecutionReportingSchema, { description: 'The rules executions history' }),
  ),
  paginationResult: t.Optional(BeezUPCommonPaginationResultSchema),
})

export const RuleListLinksSchema = t.Object(
  {
    create: LinksCreateRuleLinkSchema,
    history: LinksGetRulesExecutionsLinkSchema,
    run: LinksRunRulesLinkSchema,
    self: LinksGetRulesLinkSchema,
  },
  { description: 'Links to know if the user can create a rule or run all rules' },
)

export const RuleListSchema = t.Object({
  links: RuleListLinksSchema,
  rules: t.Array(RuleSchema, { description: 'Rule list' }),
})

export const SaveReportFilterRequestSchema = t.Object({
  parameters: ReportFilterParametersSchema,
  reportFilterName: t.String({ example: 'My report filter', description: 'Report filter name' }),
})

export const StoreAlertPropertySchema = t.Object({
  propertyId: AlertPropertyIdSchema,
  propertyValue: AlertPropertyValueSchema,
})

export const SaveStoreAlertRequestSchema = t.Object({
  enabled: AlertEnabledSchema,
  properties: t.Optional(
    t.Array(StoreAlertPropertySchema, {
      example: [{ propertyId: '2', propertyValue: '3' }],
      description: 'Properties to configure the alert',
    }),
  ),
})

export const SaveStoreAlertsRequestSchema = t.Record(t.String(), SaveStoreAlertRequestSchema, {
  description: 'The key is the alert identifier (alertId)',
})

export const ScheduleAutoImportRequestSchema = t.Object(
  {
    localTimeZoneName: t.Optional(
      t.String({
        example: 'Romance Standard Time',
        description: 'If null the local time zone name will be "Romance Standard Time"',
        default: 'Romance Standard Time',
      }),
    ),
    schedules: t.Array(
      t.String({
        pattern:
          '(00:1[5-9])|(00:[2-5][0-9])|(0[1-9]:[0-5][0-9])|(1[0-9]:[0-5][0-9])|(2[0-3]:[0-5][0-9])',
      }),
      {
        minItems: 1,
        uniqueItems: true,
        example: ['21:00:00', '23:00:00', '08:30:00'],
        description:
          'Indicate the time span you want to import your catalog. (i.e. "21:00:00" to import your catalog at 9PM)',
      },
    ),
  },
  { description: 'The message request to schedule the auto import' },
)

export const SetChannelCatalogMarketplaceSettingsRequestSchema = t.Object(
  { settings: ChannelCatalogMarketplaceSettingArraySchema },
  { description: 'The channel catalog marketplace settings to save' },
)

export const SetMerchantOrderInfoListRequestItemSchema = t.Intersect([
  OrderIdentifierSchema,
  t.Object({ order_MerchantOrderId: OrderMerchantOrderIdSchema }),
])

export const SetMerchantOrderInfoListRequestSchema = t.Object({
  order_MerchantECommerceSoftwareName: OrderMerchantECommerceSoftwareNameSchema,
  order_MerchantECommerceSoftwareVersion: OrderMerchantECommerceSoftwareVersionSchema,
  orders: t.Array(SetMerchantOrderInfoListRequestItemSchema, {
    minItems: 1,
    maxItems: 100,
    uniqueItems: true,
    example: [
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
  }),
})

export const SetMerchantOrderInfoRequestSchema = t.Object({
  order_MerchantECommerceSoftwareName: OrderMerchantECommerceSoftwareNameSchema,
  order_MerchantECommerceSoftwareVersion: OrderMerchantECommerceSoftwareVersionSchema,
  order_MerchantOrderId: OrderMerchantOrderIdSchema,
})

export const StandardOfferLinksSchema = t.Object({ getOffer: t.Optional(LinksGetOfferLinkSchema) })

export const StandardOfferSchema = t.Object({
  additionalClickPrice: t.Optional(
    t.Number({ format: 'double', example: '0.1234', description: 'The additional click price' }),
  ),
  currencyCode: t.Optional(BeezUPCommonCurrencyCodeSchema),
  fixedPrice: t.Optional(
    t.Number({ format: 'double', example: '101.42', description: 'The fixed price of the offer' }),
  ),
  functionalities: t.Optional(
    t.Array(OfferFunctionalitySchema, {
      example: [
        {
          functionalityCode: 'MARKETMANA',
          maxValueInteger: '4',
          text: 'Marketplace management',
          unlimited: 'false',
        },
      ],
    }),
  ),
  includedClick: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: '1200',
      description: 'The included click',
    }),
  ),
  isMostPopular: t.Optional(
    t.Boolean({ example: 'true', description: 'UI purpose. Is the offer is the most popular' }),
  ),
  isOldOffer: t.Optional(t.Boolean({ example: 'false', description: 'Is an old offer' })),
  links: StandardOfferLinksSchema,
  name: t.String({ example: 'Wonder offer', description: 'The offer name' }),
  offerId: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    example: '1234',
    description: 'The offer Id',
  }),
  position: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: '1',
      description: 'UI purpose. The position of the offer',
    }),
  ),
})

export const StandardOffersLinksSchema = t.Object({ self: LinksGetStandardOffersLinkSchema })

export const StandardOffersSchema = t.Object({
  functionalities: t.Array(FunctionalitySchema, {
    example: [{ code: 'MARKETMANA', order: '1' }],
    description: 'All functionalities...',
  }),
  links: StandardOffersLinksSchema,
  offers: t.Array(StandardOfferSchema, {
    example: [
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
    description: 'All standard offers',
  }),
})

export const StartManualImportRequestSchema = t.Object(
  {
    duplicateProductSkuConfiguration: t.Optional(DuplicateProductValueConfigurationSchema),
    input: InputConfigurationSchema,
  },
  {
    description:
      'The message request start a manual importation process. Indicate the way to handle duplicate product. Can be null if you want to reuse the configuration of the previous importation succeed.',
  },
)

export const StoreLinksSchema = t.Object(
  {
    deleteStore: t.Optional(LinksDeleteStoreLinkSchema),
    self: t.Optional(LinksGetStoreLinkSchema),
    share: t.Optional(LinksShareStoreLinkSchema),
    shares: t.Optional(LinksGetStoreSharesLinkSchema),
    updateStore: t.Optional(LinksUpdateStoreLinkSchema),
  },
  { description: 'The action links for this store' },
)

export const StoreStatusSchema = t.UnionEnum(['Active', 'SystemBlocked', 'UserBlocked'], {
  example: 'Active',
  description:
    'The store status\n* Active:  When the store is active\n* SystemBlocked:  When the store is blocked by the system\n* UserBlocked: When the store is blocked on GO not on the system\n',
  default: undefined,
})

export const StoreUserRoleSchema = t.UnionEnum(['Owner', 'User'], {
  example: 'User',
  description:
    'Indicates the role can have a user on a store.\n* Owner: Indicates that you are the owner of this store\n* User: Indicates that you are a simple user on this store\n',
  default: undefined,
})

export const StoreSchema = t.Object({
  countryIsoCodeAlpha3: StoreCountryIsoCodeAlpha3Schema,
  creationUtcDate: t.Date({
    example: '2017-04-01T22:30:00Z',
    description: 'The creation date of the store',
  }),
  currencyCode: BeezUPCommonCurrencyCodeSchema,
  goVersion: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    example: '2',
    description: 'The version of GO to use',
  }),
  isTest: t.Boolean({ description: 'Is the store a test or a production store' }),
  links: StoreLinksSchema,
  name: StoreNameSchema,
  offerId: OfferIdSchema,
  offerName: t.String({ example: 'Premium', description: 'The offer Name' }),
  ownerUserId: t.String({
    pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
    example: '00000000-0000-0000-0000-000000000000',
    description: 'The user id of the owner of the store',
  }),
  sectors: StoreSectorsSchema,
  shareCount: t.Integer({
    maximum: 9007199254740991,
    example: '5',
    description: 'The share count related to this store',
  }),
  status: StoreStatusSchema,
  storeId: BeezUPCommonStoreIdSchema,
  url: StoreUrlSchema,
  userRole: StoreUserRoleSchema,
})

export const StoreAlertLinksSchema = t.Object(
  { save: t.Optional(LinksSaveStoreAlertsLinkSchema) },
  { description: 'The different actions you can make on this alert' },
)

export const StoreAlertPropertyInfoSchema = t.Intersect([
  StoreAlertPropertySchema,
  t.Object({
    propertyName: t.String({ example: 'NbDays', description: 'The property name of the alert' }),
    propertyValidationExpression: t.Optional(
      t.String({
        example: '\\b0*([1-9]|[12][0-9]|30)\\b',
        description: 'The regular expression related to the alert property',
      }),
    ),
  }),
])

export const StoreAlertSchema = t.Object({
  alertId: AlertIdSchema,
  alertName: AlertNameSchema,
  enabled: AlertEnabledSchema,
  links: StoreAlertLinksSchema,
  properties: t.Optional(
    t.Array(StoreAlertPropertyInfoSchema, {
      example: [
        {
          propertyId: '2',
          propertyValidationExpression: '\\b0*([1-9]|[12][0-9]|30)\\b',
          propertyValue: '2',
        },
      ],
      description: 'The current configuration properties of the alert',
    }),
  ),
})

export const StoreAlertsSchema = t.Object({
  alerts: t.Optional(
    t.Array(StoreAlertSchema, {
      example: [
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
    }),
  ),
})

export const StoreIdSchema = t.String({
  pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
  description: 'The store identifier',
})

export const StoreListLinksSchema = t.Object(
  {
    createStore: t.Optional(LinksCreateStoreLinkSchema),
    self: t.Optional(LinksGetStoresLinkSchema),
  },
  { description: 'The action links you can do globally on stores' },
)

export const StoreListSchema = t.Object({
  links: StoreListLinksSchema,
  stores: t.Array(StoreSchema),
})

export const StoreShareLinksSchema = t.Object(
  { deleteShare: t.Optional(LinksDeleteStoreShareLinkSchema) },
  { description: 'The different actions you can make on this store share' },
)

export const StoreShareSchema = t.Object({
  links: StoreShareLinksSchema,
  userId: BeezUPCommonUserIdSchema,
  userRole: StoreUserRoleSchema,
})

export const StoreSharesLinksSchema = t.Object({
  self: t.Optional(LinksGetStoreSharesLinkSchema),
  share: t.Optional(LinksShareStoreLinkSchema),
})

export const StoreSharesSchema = t.Object({
  links: StoreSharesLinksSchema,
  shares: t.Array(StoreShareSchema),
})

export const StoreTrackingStatusSchema = t.Object({
  clickSynchronizationUtcDate: t.Optional(
    t.Date({
      example: '2016-08-29T09:12:33.001Z',
      description: 'The utc date of the latest synchronized click',
    }),
  ),
  marketplaceOrderSynchonizationUtcDate: t.Optional(
    t.Date({
      example: '2016-08-29T09:12:33.001Z',
      description: 'The utc date of the latest synchronized marketplace order',
    }),
  ),
  orderSynchonizationUtcDate: t.Optional(
    t.Date({
      example: '2016-08-29T09:12:33.001Z',
      description: 'The utc date of the latest synchronized order',
    }),
  ),
})

export const SubscriptionIdSchema = t.String({
  pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
  description: 'The identifier of the subscription to the orders for a merchant',
})

export const SubscriptionStatusSchema = t.UnionEnum(['active', 'inactive'], {
  example: 'active',
  description: 'The status of your subscription',
  default: undefined,
})

export const SubscriptionSchema = t.Object(
  {
    consumerHealthStatus: t.Optional(ConsumptionAvailabilityStatusSchema),
    consumerLastRequestSentUri: t.Optional(HttpUrlSchema),
    consumerUnvailableSinceUtcDate: t.Optional(
      t.Date({
        description: 'This date indicates since when the subscription consumer is unavailable',
      }),
    ),
    id: SubscriptionIdSchema,
    lastErrorMessage: t.Optional(ErrorResponseMessageSchema),
    lastOrderPushedModificationUtcDate: t.Optional(
      t.Date({
        description:
          'This modification date correspond to the last order pushed by your subscription consumer',
      }),
    ),
    lastRetryUtcDate: t.Optional(t.Date({ description: 'The last date we retry to send orders' })),
    lastSuccessfulOrderPushedUtcDate: t.Optional(
      t.Date({
        description:
          'The date of the last pushed order successfully received by your subscription consumer',
      }),
    ),
    maxRetryCount: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The maximum BeezUP will retry to push orders. When we the retry count will reach maximum retry count, the subscription will be deactivated.',
      }),
    ),
    merchantApplicationName: SubscriptionMerchantApplicationNameSchema,
    merchantApplicationVersion: SubscriptionMerchantApplicationVersionSchema,
    merchantEmailAlert: t.Optional(EmailSchema),
    name: SubscriptionNameSchema,
    nextScheduledRetryUtcDate: t.Optional(
      t.Date({ description: 'The next scheduled  date we retry to send orders' }),
    ),
    recoverBeginPeriodOrderLastModificationUtcDate: t.Optional(
      t.Date({
        description:
          'Recover existing orders using the begin period order last modification date. If not set then you will receive new/updated orders in real-time.',
      }),
    ),
    recoverEndPeriodOrderLastModificationUtcDate: t.Optional(
      t.Date({
        description:
          'Recover existing orders using the begin and the end period order last modification date.\nOtherwise, you will receive new/updated orders in real-time.\n',
      }),
    ),
    retryCount: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The retry count. When we the retry count will reach maximum retry count, the subscription will be deactivated.',
      }),
    ),
    status: SubscriptionStatusSchema,
    targetUrl: HttpUrlSchema,
  },
  { description: 'The subscription definition' },
)

export const SubscriptionLinksSchema = t.Object({
  activate: t.Optional(Link3Schema),
  deactivate: t.Optional(Link3Schema),
  delete: t.Optional(Link3Schema),
  reporting: t.Optional(Link3Schema),
  retry: t.Optional(Link3Schema),
})

export const SubscriptionIndexSchema = t.Intersect([
  SubscriptionSchema,
  t.Object({ links: t.Optional(SubscriptionLinksSchema) }),
])

export const SubscriptionPushReportingSchema = t.Object(
  {
    duration: t.String({ description: 'The duration of the push operation' }),
    errorMessage: t.Optional(ErrorResponseMessageSchema),
    eventId: MessageIdSchema,
    httpStatus: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The HTTP status received from the consumer',
      }),
    ),
    lastOrderModificationUtcDate: t.Date({
      description:
        'This modification date correspond to the last order pushed by your subscription consumer',
    }),
    maxRetryCount: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The maximum BeezUP will retry to push orders. When we the retry count will reach maximum retry count, the subscription will be deactivated.',
      }),
    ),
    nextScheduledRetryUtcDate: t.Optional(
      t.Date({ description: 'The next scheduled  date we retry to send orders' }),
    ),
    orderCount: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The order count sent',
    }),
    requestUri: t.Optional(HttpUrlSchema),
    responseUri: t.Optional(HttpUrlSchema),
    retryCount: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The retry count. When we the retry count will reach maximum retry count, the subscription will be deactivated.',
      }),
    ),
    subscriptionId: SubscriptionIdSchema,
    succeed: t.Boolean({ description: 'Indicates if the push operation has succeed' }),
  },
  { description: 'The subscription push reporting' },
)

export const TerminateContractSchema = t.Object(
  {
    contractTerminationReason: t.Optional(ContractTerminationReasonSchema),
    contractTerminationReasonType: ContractTerminationReasonTypeSchema,
  },
  { description: 'The contract termination info' },
)

export const TrackedClickSchema = t.Object({
  channel: BeezUPCommonChannelBasicInfoSchema,
  ipAddress: t.String({ example: '127.0.0.1', description: 'The user IP address for the click' }),
  product: BeezUPCommonProductBasicInfoSchema,
  utcDate: t.Date({
    example: '2016-08-29T09:12:33.001Z',
    description: 'The utc date of the click',
  }),
})

export const TrackedClicksSchema = t.Object({ clicks: t.Array(TrackedClickSchema) })

export const TrackedExternalOrderProductSchema = t.Object({
  margin: t.Optional(
    t.String({
      example: '9.66',
      description:
        "The product's margin for the external order. This property is voluntarily a string because the value could be an invalid one",
    }),
  ),
  productActive: t.Optional(
    t.Boolean({
      example: 'true',
      description:
        "We tried to get the catalog product if it's still active based on the product SKU. This property can be null, if we cannot found the product. This is possible if the product is not referenced in the imported catalog.",
    }),
  ),
  productId: t.Optional(
    t.String({
      pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
      example: '6d469a54-8426-4855-abc2-9e062e2056b9',
      description:
        'We tried to get the catalog product identifier based on the product SKU. This property can be null, if we cannot found the product. This is possible if the product is not referenced in the imported catalog.',
    }),
  ),
  productImageUrl: t.Optional(
    t.String({
      format: 'uri',
      example:
        'http://cdn3.sarenza.net/static/_img/productsV4/0000010744/MD_0000010744_29411_09.jpg?201308142051',
      description:
        'We tried to get the catalog product image Url based on the product SKU. This property can be null, if we cannot found the product. This is possible if the product is not referenced in the imported catalog.',
    }),
  ),
  productSku: t.String({
    example: 'something',
    description: 'The product sku received for the external order',
  }),
  productTitle: t.Optional(
    t.String({
      example: 'Something great',
      description:
        'We tried to get the catalog product title based on the product SKU. This property can be null, if we cannot found the product. This is possible if the product is not referenced in the imported catalog.',
    }),
  ),
  quantity: t.Optional(
    t.String({
      example: '1.00',
      description:
        'The quantity of this product for the external order. This property is voluntarily a string because the value could be an invalid one',
    }),
  ),
  unitPrice: t.Optional(
    t.String({
      example: '101.42',
      description:
        "The product's unit price for the external order. This property is voluntarily a string because the value could be an invalid one.",
    }),
  ),
})

export const TrackedExternalOrderSchema = t.Object({
  currencyCode: BeezUPCommonCurrencyCodeSchema,
  merchantOrderId: t.String({
    example: 'My_Order_Merchant_Id',
    description: 'The merchant order identifier',
  }),
  paymentValidated: t.Boolean({
    example: 'false',
    description: 'Indicate if the payment of this external order has been validated or not',
  }),
  products: t.Optional(
    t.Array(TrackedExternalOrderProductSchema, {
      example: [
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
      description: 'Can be null. The product list included in the external order',
    }),
  ),
  totalAmount: t.Number({
    example: '101.42',
    description: 'The total amount of the external order',
  }),
  utcDate: t.Date({
    example: '2016-08-29T09:12:33.001Z',
    description: 'The utc date of the external order',
  }),
  visitorId: t.Optional(
    t.String({
      example: 'A_VISITOR_ID',
      description: 'Can be null. The visitor identifier of the external order',
    }),
  ),
})

export const TrackedExternalOrdersSchema = t.Object({
  externalOrders: t.Array(TrackedExternalOrderSchema),
})

export const TrackedOrderProductSchema = t.Intersect([
  BeezUPCommonProductBasicInfoSchema,
  t.Object({
    margin: t.Number({ example: '9.66', description: "The product's margin for the order" }),
    quantity: t.Number({
      example: '1.0',
      description: 'The quantity of this product for the order',
    }),
    unitPrice: t.Number({
      example: '101.42',
      description: "The product's unit price for the order",
    }),
  }),
])

export const TrackedOrderSchema = t.Object({
  channel: BeezUPCommonChannelBasicInfoSchema,
  currencyCode: BeezUPCommonCurrencyCodeSchema,
  merchantOrderId: t.String({
    example: 'My_Merchant_Order_Id',
    description: 'The merchant order identifier',
  }),
  paymentValidated: t.Boolean({
    example: 'false',
    description: 'Indicate if the payment of this order has been validated or not',
  }),
  products: t.Array(TrackedOrderProductSchema, {
    example: [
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
    description: 'The product list of this order',
  }),
  totalAmount: t.Number({ example: '101.42', description: 'The total amount of the order' }),
  utcDate: t.Date({
    example: '2016-08-29T09:12:33.001Z',
    description: 'The utc date of the order',
  }),
})

export const TrackedOrdersSchema = t.Object({ orders: t.Array(TrackedOrderSchema) })

export const TrackingStatusSchema = t.Object({
  clickSynchronizationUtcDate: t.Date({
    example: '2016-08-29T09:12:33.001Z',
    description: 'The utc date of the latest synchronized click',
  }),
  marketplaceOrderSynchonizationUtcDate: t.Date({
    example: '2016-08-29T09:12:33.001Z',
    description: 'The utc date of the latest synchronized marketplace order',
  }),
  orderSynchonizationUtcDate: t.Date({
    example: '2016-08-29T09:12:33.001Z',
    description: 'The utc date of the latest synchronized order',
  }),
})

export const UnmapCategoryRequestSchema = t.Object(
  { catalogCategoryPath: BeezUPCommonCatalogCategoryPathSchema },
  {
    description: 'The request message to unmap a catalog category path to a channel category path',
  },
)

export const UpdateRuleRequestSchema = t.Object(
  {
    endUtcDate: t.Optional(
      t.Date({
        example: '2016-08-29T09:12:33.001Z',
        description: 'Not required. The end validity utc date of the rule',
      }),
    ),
    ruleName: t.String({ example: 'My Rule Renamed', description: 'The name of the rule' }),
    startUtcDate: t.Optional(
      t.Date({
        example: '2016-08-29T09:12:33.001Z',
        description: 'Not required. The start validity utc date of the rule.',
      }),
    ),
  },
  { description: 'This update will replace the following values.' },
)

export const UpdateStoreRequestSchema = t.Object({
  name: StoreNameSchema,
  sectors: StoreSectorsSchema,
  url: StoreUrlSchema,
})

export const UpgradeOfferRequiredSchema = t.Object(
  {
    offerId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: '9',
      description: 'The offer identifier required',
    }),
  },
  { description: 'The message contains the offer identifier required to execute this operation' },
)

export const UserFriendInfoSchema = t.Object({
  company: t.String({ example: 'World company', description: "Your friend's user company name" }),
  countryIsoCodeAlpha3: FriendCountryIsoCodeAlpha3Schema,
  email: FriendEmailSchema,
  firstName: t.String({ example: 'Bogart', description: "Your friend's user first name" }),
  lastName: t.String({ example: 'Humphrey', description: "Your friend's user last name" }),
  profilePictureUrl: t.Optional(FriendProfilePictureUrlSchema),
  userId: t.String({
    pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
    example: '00c4a9d2-fc8e-4b3d-8e52-c4f276245bc1',
    description: "Your friend's user id",
  }),
  whatIDo: t.Optional(
    t.String({
      example: "I'm an actor...",
      description: "Your friend's user occupation in his company",
    }),
  ),
})

export const UserIdSchema = t.String({
  pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
  example: '8a7fbdec-9e71-472e-9974-27d5c1d57cf8',
  description: 'The user identifier',
})

export const UserListOfValuesResponseLinksSchema = t.Object({
  self: t.Optional(LinksGetUserListOfValuesLinkSchema),
})

export const UserListOfValuesResponseSchema = t.Object({
  items: t.Optional(t.Array(BeezUPCommonListOfValueItemSchema)),
  links: t.Optional(UserListOfValuesResponseLinksSchema),
})

export const UserLovLinksSchema = t.Record(t.String(), LinksGetUserListOfValuesLinkSchema, {
  description: 'List of lov link. The key is the list name.',
})

export const UserLovIndexLinksSchema = t.Object({
  lists: t.Optional(UserLovLinksSchema),
  self: t.Optional(LinksGetUserLovIndexLinkSchema),
})

export const UserLovIndexSchema = t.Object({ links: t.Optional(UserLovIndexLinksSchema) })

export const ZendeskTokenSchema = t.Object(
  {
    token: t.Optional(
      t.String({
        example:
          'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
        description: 'A JWT token build from your name and email to use on Zendesk',
      }),
    ),
  },
  { description: 'JWT token to access Zendesk restricted help center' },
)
