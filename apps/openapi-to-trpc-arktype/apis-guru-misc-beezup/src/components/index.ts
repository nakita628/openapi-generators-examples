import { type } from 'arktype'

export const BeezUPCommonProductColumnFilterOperatorNameSchema = type('string').describe(
  'Indicate the operator you want to make on the columnId',
)

export type BeezUPCommonProductColumnFilterOperatorNameSchema =
  typeof BeezUPCommonProductColumnFilterOperatorNameSchema.infer

export const BeezUPCommonAdditionalProductFiltersValueSchema = type({
  'operatorName?': BeezUPCommonProductColumnFilterOperatorNameSchema,
  'values?': type('string[]').describe(
    'Must be null if the operator is "IsNull" or "IsNotNull".\nCan contains multiple value in case of "InList" operator. Otherwise a single value is expected.\n',
  ),
})

export type BeezUPCommonAdditionalProductFiltersValueSchema =
  typeof BeezUPCommonAdditionalProductFiltersValueSchema.infer

export const BeezUPCommonAdditionalProductFiltersSchema = type({
  '[string]': BeezUPCommonAdditionalProductFiltersValueSchema,
}).describe(
  "Describe a filter on a product's column.\nThe key is the column identifier of your catalog or a custom column.\n",
)

export type BeezUPCommonAdditionalProductFiltersSchema =
  typeof BeezUPCommonAdditionalProductFiltersSchema.infer

export const BeezUPCommonApiSettingsStatusSchema = type("'warning' | 'success' | 'failed'")

export type BeezUPCommonApiSettingsStatusSchema = typeof BeezUPCommonApiSettingsStatusSchema.infer

export const BeezUPCommonBeezUPColumnNameSchema = type('string').describe('The BeezUP column name')

export type BeezUPCommonBeezUPColumnNameSchema = typeof BeezUPCommonBeezUPColumnNameSchema.infer

export const BeezUPCommonCatalogCategoryFilterSchema = type({
  'categoryPath?': type('string[]').describe(
    'Indicates on which catalog category path you want to make the filter',
  ),
})

export type BeezUPCommonCatalogCategoryFilterSchema =
  typeof BeezUPCommonCatalogCategoryFilterSchema.infer

export const BeezUPCommonCatalogCategoryIdSchema = type(
  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
).describe('The catalog category identifier')

export type BeezUPCommonCatalogCategoryIdSchema = typeof BeezUPCommonCatalogCategoryIdSchema.infer

export const BeezUPCommonCatalogCategoryPathSchema = type('string[]').describe(
  'The catalog category path',
)

export type BeezUPCommonCatalogCategoryPathSchema =
  typeof BeezUPCommonCatalogCategoryPathSchema.infer

export const BeezUPCommonCatalogColumnIdSchema = type(
  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
).describe('The catalog column identifier (catalog or custom column)')

export type BeezUPCommonCatalogColumnIdSchema = typeof BeezUPCommonCatalogColumnIdSchema.infer

export const BeezUPCommonCatalogColumnUserNameSchema = type('string').describe(
  'The catalog column named by the user (catalog or custom column)',
)

export type BeezUPCommonCatalogColumnUserNameSchema =
  typeof BeezUPCommonCatalogColumnUserNameSchema.infer

export const BeezUPCommonChannelIdSchema = type(
  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
).describe('The channel identifier')

export type BeezUPCommonChannelIdSchema = typeof BeezUPCommonChannelIdSchema.infer

export const BeezUPCommonHttpUrlSchema = type('string')
  .and(/^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/)
  .describe(
    'The URL <a href="https://en.wikipedia.org/wiki/URL">https://en.wikipedia.org/wiki/URL</a>',
  )

export type BeezUPCommonHttpUrlSchema = typeof BeezUPCommonHttpUrlSchema.infer

export const BeezUPCommonChannelNameSchema = type('string').describe('The channel name')

export type BeezUPCommonChannelNameSchema = typeof BeezUPCommonChannelNameSchema.infer

export const BeezUPCommonChannelBasicInfoSchema = type({
  channelId: BeezUPCommonChannelIdSchema,
  channelImageUrl: BeezUPCommonHttpUrlSchema,
  channelName: BeezUPCommonChannelNameSchema,
}).describe('The basic info related to a channel')

export type BeezUPCommonChannelBasicInfoSchema = typeof BeezUPCommonChannelBasicInfoSchema.infer

export const BeezUPCommonChannelCatalogIdSchema = type(
  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
).describe('The channel catalog identifier')

export type BeezUPCommonChannelCatalogIdSchema = typeof BeezUPCommonChannelCatalogIdSchema.infer

export const BeezUPCommonChannelCategoryFilterSchema = type({
  'categoryPath?': type('string[]').describe(
    'Indicates on which channel category path you want to make the filter',
  ),
})

export type BeezUPCommonChannelCategoryFilterSchema =
  typeof BeezUPCommonChannelCategoryFilterSchema.infer

export const BeezUPCommonChannelCategoryIdSchema = type(
  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
)

export type BeezUPCommonChannelCategoryIdSchema = typeof BeezUPCommonChannelCategoryIdSchema.infer

export const BeezUPCommonChannelCategoryPathSchema = type('string[]').describe(
  'The channel category path',
)

export type BeezUPCommonChannelCategoryPathSchema =
  typeof BeezUPCommonChannelCategoryPathSchema.infer

export const BeezUPCommonChannelColumnIdSchema = type(
  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
).describe('The channel column identifier')

export type BeezUPCommonChannelColumnIdSchema = typeof BeezUPCommonChannelColumnIdSchema.infer

export const BeezUPCommonChannelColumnNameSchema =
  type('string').describe('The channel column name')

export type BeezUPCommonChannelColumnNameSchema = typeof BeezUPCommonChannelColumnNameSchema.infer

export const BeezUPCommonColumnDataTypeSchema = type(
  "'String' | 'Url' | 'Text' | 'Decimal' | 'DateTime' | 'Int' | 'SpecialInt' | 'InStock' | 'Unknown' | 'ImageUrl'",
).describe('Data type of the column, will be used for parsing and for consolidation proces')

export type BeezUPCommonColumnDataTypeSchema = typeof BeezUPCommonColumnDataTypeSchema.infer

export const BeezUPCommonColumnImportanceSchema = type(
  "'Required' | 'Recommended' | 'Optional'",
).describe('Importance of the column')

export type BeezUPCommonColumnImportanceSchema = typeof BeezUPCommonColumnImportanceSchema.infer

export const BeezUPCommonCountryIsoCodeAlpha3Schema = type('string').describe(
  'The country iso code alpha 3 <a href="https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3">(ISO 3166-1_alpha-3)</a>',
)

export type BeezUPCommonCountryIsoCodeAlpha3Schema =
  typeof BeezUPCommonCountryIsoCodeAlpha3Schema.infer

export const BeezUPCommonCurrencyCodeSchema = type('string').describe(
  'The currency code <a href="https://en.wikipedia.org/wiki/ISO_4217">(ISO 4217)</a>\n',
)

export type BeezUPCommonCurrencyCodeSchema = typeof BeezUPCommonCurrencyCodeSchema.infer

export const BeezUPCommonDocUrlSchema = type('string.url').describe(
  'The documentation related to this operation.',
)

export type BeezUPCommonDocUrlSchema = typeof BeezUPCommonDocUrlSchema.infer

export const BeezUPCommonEmailSchema = type('string.email')
  .and(/^([a-zA-Z0-9_\-\.]+)@([a-zA-Z0-9_\-\.]+)\.([a-zA-Z]{2,5})$/)
  .describe('The email')

export type BeezUPCommonEmailSchema = typeof BeezUPCommonEmailSchema.infer

export const BeezUPCommonUserErrorMessageSchema = type({
  'arguments?': type(
    type({
      name: type('string').describe('The key of the parameter'),
      value: type({}).describe('The value of the parameter. Depending to the type.'),
    }),
  )
    .array()
    .describe('a dictionary string/object'),
  code: type('string').describe(
    "the error code. The error code can be a pattern containing the argument's name",
  ),
  'cultureName?': type('string').describe(
    'If the error is translated, the culture name will be indicated',
  ),
  'docUrl?': BeezUPCommonDocUrlSchema,
  message: type('string').describe('The error message'),
})

export type BeezUPCommonUserErrorMessageSchema = typeof BeezUPCommonUserErrorMessageSchema.infer

export const BeezUPCommonErrorResponseMessageSchema = type({
  errors: type(BeezUPCommonUserErrorMessageSchema).array(),
})

export type BeezUPCommonErrorResponseMessageSchema =
  typeof BeezUPCommonErrorResponseMessageSchema.infer

export const BeezUPCommonExceptionDetailSchema = type({
  'helpLink?': 'string',
  'message?': 'string',
  'stackTrace?': 'string',
  'type?': 'string',
})

export type BeezUPCommonExceptionDetailSchema = typeof BeezUPCommonExceptionDetailSchema.infer

export const BeezUPCommonErrorSummarySchema = type({
  'errorArguments?': type({ '[string]': 'string' }),
  'errorCode?': 'string',
  'errorGuid?': 'string.uuid',
  'errorMessage?': 'string',
  'exceptionDetail?': BeezUPCommonExceptionDetailSchema,
  'objectName?': 'string',
  'propertyName?': 'string',
  'propertyValue?': 'string',
  'source?': 'string',
  'technicalErrorMessage?': 'string',
  'utcDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type BeezUPCommonErrorSummarySchema = typeof BeezUPCommonErrorSummarySchema.infer

export const BeezUPCommonHrefSchema = type('string').describe(
  'Indicate the relative uri for this link',
)

export type BeezUPCommonHrefSchema = typeof BeezUPCommonHrefSchema.infer

export const BeezUPCommonHttpMethodSchema = type(
  "'GET' | 'POST' | 'PATCH' | 'DELETE' | 'PUT' | 'HEAD'",
).describe('Indicate the http method to use on this link')

export type BeezUPCommonHttpMethodSchema = typeof BeezUPCommonHttpMethodSchema.infer

export const BeezUPCommonInfoSummarySchema = type({
  'informationArguments?': type({ '[string]': 'string' }),
  'informationCode?': 'string',
  'informationMessage?': 'string',
  'objectName?': 'string',
  'propertyName?': 'string',
  'propertyValue?': 'string',
})

export type BeezUPCommonInfoSummarySchema = typeof BeezUPCommonInfoSummarySchema.infer

export const BeezUPCommonSuccessSummarySchema = type({
  'objectName?': 'string',
  'propertyName?': 'string',
  'propertyValue?': 'string',
  'successArguments?': type({ '[string]': 'string' }),
  'successCode?': 'string',
  'successMessage?': 'string',
})

export type BeezUPCommonSuccessSummarySchema = typeof BeezUPCommonSuccessSummarySchema.infer

export const BeezUPCommonWarningSummarySchema = type({
  'technicalErrorMessage?': 'string',
  'warningArguments?': type({ '[string]': 'string' }),
  'warningCode?': 'string',
  'warningMessage?': 'string',
})

export type BeezUPCommonWarningSummarySchema = typeof BeezUPCommonWarningSummarySchema.infer

export const BeezUPCommonInfoSummariesSchema = type({
  'errors?': type(BeezUPCommonErrorSummarySchema).array(),
  'informations?': type(BeezUPCommonInfoSummarySchema).array(),
  'successes?': type(BeezUPCommonSuccessSummarySchema).array(),
  'warnings?': type(BeezUPCommonWarningSummarySchema).array(),
})

export type BeezUPCommonInfoSummariesSchema = typeof BeezUPCommonInfoSummariesSchema.infer

export const BeezUPCommonLOVLink3Schema = type({
  href: type('string.url').describe('Indicate the uri to the list of value'),
  'method?': BeezUPCommonHttpMethodSchema,
}).describe('Describe the way you have to follow to get access to the LOV')

export type BeezUPCommonLOVLink3Schema = typeof BeezUPCommonLOVLink3Schema.infer

export const BeezUPCommonOperationIdSchema = type('string').describe('The operationId to call.')

export type BeezUPCommonOperationIdSchema = typeof BeezUPCommonOperationIdSchema.infer

export const BeezUPCommonParameterInSchema = type("'path' | 'header' | 'query' | 'body'").describe(
  '* path: if the parameter must be pass in the path uri\n* header: if the parameter must be passed in http header\n* query: if the parameter must be passed in querystring\n* body: if the paramter must be passed in the body\n',
)

export type BeezUPCommonParameterInSchema = typeof BeezUPCommonParameterInSchema.infer

export const BeezUPCommonParameterTypeSchema = type(
  "'string' | 'integer' | 'number' | 'boolean' | 'object' | 'array' | 'date' | 'date-time'",
).describe('The value type of the parameter')

export type BeezUPCommonParameterTypeSchema = typeof BeezUPCommonParameterTypeSchema.infer

export const BeezUPCommonLinkParameterProperty3Schema = type({
  'description?': type('string').describe('description of the parameter'),
  'label?': type('string').describe(
    'The label corresponding to the link parameter property. This label is automatically translated based on the Accept-Language http header.',
  ),
  'lovLink?': BeezUPCommonLOVLink3Schema,
  'lovRequired?': type('boolean').describe(
    "If true, you MUST use indicate a value from the list of values otherwise it's a freetext",
  ),
  'required?': 'boolean',
  'schema?': type('string').describe('schema of the parameter'),
  type: BeezUPCommonParameterTypeSchema,
  'value?': type({}).describe(
    'The value of the parameter. It can be an integer a string or an object.',
  ),
})

export type BeezUPCommonLinkParameterProperty3Schema =
  typeof BeezUPCommonLinkParameterProperty3Schema.infer

export const BeezUPCommonLinkParameter3Schema = type({
  'description?': type('string').describe('description of the parameter'),
  in: BeezUPCommonParameterInSchema,
  'label?': type('string').describe(
    'The label corresponding to the link parameter. This label is automatically translated based on the Accept-Language http header.',
  ),
  'lovLink?': BeezUPCommonLOVLink3Schema,
  'lovRequired?': type('boolean').describe(
    "If true, you MUST indicate a value from the list of values otherwise it's a freetext",
  ),
  'properties?': type({ '[string]': BeezUPCommonLinkParameterProperty3Schema }).describe(
    'If the parameter is an object with flexible properties (additionProperties/dictionary), we will describe the properties of the object.',
  ),
  'required?': 'boolean',
  'schema?': type('string').describe('schema of the parameter'),
  'type?': BeezUPCommonParameterTypeSchema,
  'value?': type({}).describe(
    'The value of the parameter. It can be an integer a string or an object.',
  ),
})

export type BeezUPCommonLinkParameter3Schema = typeof BeezUPCommonLinkParameter3Schema.infer

export const BeezUPCommonLink3Schema = type({
  'allOptionalParamsProvided?': type('boolean').describe(
    'indicates whether all optionals params have been provided',
  ),
  'allRequiredParamsProvided?': type('boolean').describe(
    'indicates whether all required params have been provided',
  ),
  'description?': type('string').describe('The description of the link'),
  'docUrl?': BeezUPCommonDocUrlSchema,
  href: BeezUPCommonHrefSchema,
  'info?': BeezUPCommonInfoSummariesSchema,
  'label?': type('string').describe(
    'The label corresponding to the link. This label is automatically translated based on the Accept-Language http header.',
  ),
  'method?': BeezUPCommonHttpMethodSchema,
  'operationId?': BeezUPCommonOperationIdSchema,
  'parameters?': type({ '[string]': BeezUPCommonLinkParameter3Schema }),
  'urlTemplated?': type('boolean').describe('indicates whether the href is templated or not'),
})

export type BeezUPCommonLink3Schema = typeof BeezUPCommonLink3Schema.infer

export const BeezUPCommonListOfValueItemSchema = type({
  codeIdentifier: 'string',
  intIdentifier: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'position?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'translationText?': 'string',
}).describe('This object is used by LOV apis')

export type BeezUPCommonListOfValueItemSchema = typeof BeezUPCommonListOfValueItemSchema.infer

export const BeezUPCommonMarketplaceAccountIdSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647',
).describe(
  'The marketplace account identifier in BeezUP. This account identifier is based on your api settings.',
)

export type BeezUPCommonMarketplaceAccountIdSchema =
  typeof BeezUPCommonMarketplaceAccountIdSchema.infer

export const BeezUPCommonMarketplaceBusinessCodeSchema = type('string').describe(
  'In an marketplace technical code like CDiscount you can have several marketplaces like GO SPORT, etc. We identify them by a business code.',
)

export type BeezUPCommonMarketplaceBusinessCodeSchema =
  typeof BeezUPCommonMarketplaceBusinessCodeSchema.infer

export const BeezUPCommonMarketplaceTechnicalCodeSchema = type('string').describe(
  'The technical code of the marketplace.',
)

export type BeezUPCommonMarketplaceTechnicalCodeSchema =
  typeof BeezUPCommonMarketplaceTechnicalCodeSchema.infer

export const BeezUPCommonPageNumberSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
).describe('Indicates the page number')

export type BeezUPCommonPageNumberSchema = typeof BeezUPCommonPageNumberSchema.infer

export const BeezUPCommonPageSizeSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 25 & number.integer <= 100',
).describe('Indicate the item count per page')

export type BeezUPCommonPageSizeSchema = typeof BeezUPCommonPageSizeSchema.infer

export const BeezUPCommonPaginationResultLinksSchema = type({
  first: BeezUPCommonLink3Schema,
  last: BeezUPCommonLink3Schema,
  'next?': BeezUPCommonLink3Schema,
  'previous?': BeezUPCommonLink3Schema,
}).describe("The navigation links 'first', 'last', 'next', 'previous'")

export type BeezUPCommonPaginationResultLinksSchema =
  typeof BeezUPCommonPaginationResultLinksSchema.infer

export const BeezUPCommonPaginationResultSchema = type({
  entryCount: type('number.integer >= 0').describe('The entry count currently returned'),
  links: BeezUPCommonPaginationResultLinksSchema,
  pageCount: type('number.integer >= 0').describe('The page count'),
  totalEntryCount: type('number.integer >= 0').describe('The total entry count'),
})

export type BeezUPCommonPaginationResultSchema = typeof BeezUPCommonPaginationResultSchema.infer

export const BeezUPCommonProductBasicInfoSchema = type({
  productExists: type('boolean').describe('Indicates if the product still exists in your catalog'),
  productId: type(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  ).describe('The product identifier'),
  'productImageUrl?': type('string.url').describe('The product image Url'),
  productSku: type('string').describe('The product SKU'),
  productTitle: type('string').describe('The product tile'),
}).describe('The basic information related to a product')

export type BeezUPCommonProductBasicInfoSchema = typeof BeezUPCommonProductBasicInfoSchema.infer

export const BeezUPCommonProductIdSchema = type(
  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
).describe('The product identifier')

export type BeezUPCommonProductIdSchema = typeof BeezUPCommonProductIdSchema.infer

export const BeezUPCommonStoreIdSchema = type(
  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
).describe('The store identifier')

export type BeezUPCommonStoreIdSchema = typeof BeezUPCommonStoreIdSchema.infer

export const BeezUPCommonUserIdSchema = type(
  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
).describe('The user identifier')

export type BeezUPCommonUserIdSchema = typeof BeezUPCommonUserIdSchema.infer

export const HttpMethodSchema = type(
  "'GET' | 'POST' | 'PATCH' | 'DELETE' | 'PUT' | 'HEAD'",
).describe('Indicate the http method to use on this link')

export type HttpMethodSchema = typeof HttpMethodSchema.infer

export const LOVLink3Schema = type({
  href: type('string.url').describe('Indicate the uri to the list of value'),
  'method?': HttpMethodSchema,
}).describe('Describe the way you have to follow to get access to the LOV')

export type LOVLink3Schema = typeof LOVLink3Schema.infer

export const AccountIdSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647',
).describe(
  'The marketplace account identifier in BeezUP. This account identifier is based on your api settings.',
)

export type AccountIdSchema = typeof AccountIdSchema.infer

export const AccountingEmailsSchema = type(BeezUPCommonEmailSchema)
  .array()
  .describe('Your company accounting emails')

export type AccountingEmailsSchema = typeof AccountingEmailsSchema.infer

export const AddressSchema = type('string').describe('Your address')

export type AddressSchema = typeof AddressSchema.infer

export const CitySchema = type('string').describe('Your address city')

export type CitySchema = typeof CitySchema.infer

export const CompanySchema = type('string').describe('Your company name')

export type CompanySchema = typeof CompanySchema.infer

export const PostalCodeSchema = type('string').describe('Your address postal code')

export type PostalCodeSchema = typeof PostalCodeSchema.infer

export const VatNumberSchema = type('string').describe(
  'Your company VATNumber. Used for french company. This number is checked with official web service before being saved.',
)

export type VatNumberSchema = typeof VatNumberSchema.infer

export const CompanyInfoSchema = type({
  'accountingEmails?': AccountingEmailsSchema,
  address: AddressSchema,
  city: CitySchema,
  company: CompanySchema,
  countryIsoCodeAlpha3: BeezUPCommonCountryIsoCodeAlpha3Schema,
  postalCode: PostalCodeSchema,
  'vatNumber?': VatNumberSchema,
})

export type CompanyInfoSchema = typeof CompanyInfoSchema.infer

export const LinksActivateUserAccountLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksActivateUserAccountLinkSchema = typeof LinksActivateUserAccountLinkSchema.infer

export const LinksChangeEmailLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksChangeEmailLinkSchema = typeof LinksChangeEmailLinkSchema.infer

export const LinksChangePasswordLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksChangePasswordLinkSchema = typeof LinksChangePasswordLinkSchema.infer

export const LinksGetCreditCardInfoLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetCreditCardInfoLinkSchema = typeof LinksGetCreditCardInfoLinkSchema.infer

export const LinksGetProfilePictureInfoLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetProfilePictureInfoLinkSchema = typeof LinksGetProfilePictureInfoLinkSchema.infer

export const LinksSaveCompanyInfoLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksSaveCompanyInfoLinkSchema = typeof LinksSaveCompanyInfoLinkSchema.infer

export const LinksSaveCreditCardInfoLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksSaveCreditCardInfoLinkSchema = typeof LinksSaveCreditCardInfoLinkSchema.infer

export const LinksSavePersonalInfoLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksSavePersonalInfoLinkSchema = typeof LinksSavePersonalInfoLinkSchema.infer

export const LinksSaveProfilePictureInfoLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksSaveProfilePictureInfoLinkSchema =
  typeof LinksSaveProfilePictureInfoLinkSchema.infer

export const LinksGetUserAccountInfoLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetUserAccountInfoLinkSchema = typeof LinksGetUserAccountInfoLinkSchema.infer

export const AccountInfoLinksSchema = type({
  'activateUserAccount?': LinksActivateUserAccountLinkSchema,
  changeEmail: LinksChangeEmailLinkSchema,
  changePassword: LinksChangePasswordLinkSchema,
  getCreditCardInfo: LinksGetCreditCardInfoLinkSchema,
  getProfilePictureInfo: LinksGetProfilePictureInfoLinkSchema,
  saveCompanyInfo: LinksSaveCompanyInfoLinkSchema,
  saveCreditCardInfo: LinksSaveCreditCardInfoLinkSchema,
  savePersonalInfo: LinksSavePersonalInfoLinkSchema,
  saveProfilePictureInfo: LinksSaveProfilePictureInfoLinkSchema,
  self: LinksGetUserAccountInfoLinkSchema,
}).describe('The different actions you can make on this account')

export type AccountInfoLinksSchema = typeof AccountInfoLinksSchema.infer

export const BeezUPTimeZoneIdSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647',
).describe('The time zone identifier based on the list of values /v2/user/lov/BeezUPTimeZone')

export type BeezUPTimeZoneIdSchema = typeof BeezUPTimeZoneIdSchema.infer

export const FirstNameSchema = type('string').describe('Your first name')

export type FirstNameSchema = typeof FirstNameSchema.infer

export const LastNameSchema = type('string').describe('Your last name')

export type LastNameSchema = typeof LastNameSchema.infer

export const PhoneNumberSchema = type('string').describe('Your phone number')

export type PhoneNumberSchema = typeof PhoneNumberSchema.infer

export const WhatIDoSchema = type('string').describe('Your role in your company')

export type WhatIDoSchema = typeof WhatIDoSchema.infer

export const PersonalInfoSchema = type({
  beezUPTimeZoneId: BeezUPTimeZoneIdSchema,
  firstName: FirstNameSchema,
  lastName: LastNameSchema,
  phoneNumber: PhoneNumberSchema,
  'whatIDo?': WhatIDoSchema,
})

export type PersonalInfoSchema = typeof PersonalInfoSchema.infer

export const ProfilePictureUrlSchema = type('string')
  .and(/^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/)
  .describe('Indicate the url of your picture profil')

export type ProfilePictureUrlSchema = typeof ProfilePictureUrlSchema.infer

export const AccountStatusSchema = type(
  "'Active' | 'SystemBlocked' | 'UserBlocked' | 'NotActivated'",
).describe(
  'The account status\n* Active:  When the account is active\n* SystemBlocked:  When all stores on the account are blocked by the system\n* UserBlocked: When all stores on the account are blocked on GO not on the system\n* NotActivated: When the email is not verified\n',
)

export type AccountStatusSchema = typeof AccountStatusSchema.infer

export const AccountInfoSchema = type({
  'commercialOwnerEmail?': BeezUPCommonEmailSchema,
  'companyInfo?': CompanyInfoSchema,
  email: BeezUPCommonEmailSchema,
  'info?': BeezUPCommonInfoSummariesSchema,
  links: AccountInfoLinksSchema,
  'personalInfo?': PersonalInfoSchema,
  'profilePictureUrl?': ProfilePictureUrlSchema,
  status: AccountStatusSchema,
  userId: BeezUPCommonUserIdSchema,
})

export type AccountInfoSchema = typeof AccountInfoSchema.infer

export const LinksGetPublicationsLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetPublicationsLinkSchema = typeof LinksGetPublicationsLinkSchema.infer

export const AccountPublicationsLinksSchema = type({ self: LinksGetPublicationsLinkSchema })

export type AccountPublicationsLinksSchema = typeof AccountPublicationsLinksSchema.infer

export const FeedTypeSchema = type(
  "'Products' | 'Inventory' | 'Pricing' | 'Images' | 'Relationships' | 'Unpublish' | 'Offers'",
).describe('The Feed Type')

export type FeedTypeSchema = typeof FeedTypeSchema.infer

export const PublicationFeedReportingSchema = type({
  'completed?': type('boolean').describe('Indicates if the publication is completed or not'),
  'endUtcDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The feed publication end time (UTC timezone)'),
  'errorMessage?': type('string').describe('The error message'),
  'exportedProducts?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The product count downloaded from BeezUP Export'),
  'failedItems?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The item count (products or offers) the marketplace flagged as failed',
  ),
  feedType: FeedTypeSchema,
  'htmlReportGenerationErrorMessage?': type('string').describe(
    'The error message if the Html Report generation failed',
  ),
  'htmlReportUrl?': type('string.url').describe('The Url for the Html Report generated'),
  processingStatus: type('string').describe('The processing status'),
  'publishedItems?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The item count (products or offers) the marketplace flagged as successful',
  ),
  'publishedItemsWithWarning?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The item count (products or offers) the marketplace flagged as successful with warnings',
  ),
  startUtcDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The feed publication start time (UTC timezone)'),
  'transmittedItems?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The item count (products or offers) sent to the marketplace'),
}).describe('Publication feed reporting')

export type PublicationFeedReportingSchema = typeof PublicationFeedReportingSchema.infer

export const PublicationTypeSchema = type(
  "'PublishProducts' | 'PublishOffers' | 'Unpublish'",
).describe('The Publication Type')

export type PublicationTypeSchema = typeof PublicationTypeSchema.infer

export const PublicationReportingSchema = type({
  feeds: type(PublicationFeedReportingSchema).array().describe('The feeds that were published'),
  publicationType: PublicationTypeSchema,
}).describe('Model for a publication reporting, can have multiple feeds')

export type PublicationReportingSchema = typeof PublicationReportingSchema.infer

export const AccountPublicationsSchema = type({
  links: AccountPublicationsLinksSchema,
  publications: type(PublicationReportingSchema)
    .array()
    .describe('The recent publications for the requested account'),
}).describe('The publication history for an account')

export type AccountPublicationsSchema = typeof AccountPublicationsSchema.infer

export const AccountSynchronizationSchema = type({
  accountId: AccountIdSchema,
  'completedHarvestSynchroUtcDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  marketplaceBusinessCode: BeezUPCommonMarketplaceBusinessCodeSchema,
  marketplaceTechnicalCode: BeezUPCommonMarketplaceTechnicalCodeSchema,
})

export type AccountSynchronizationSchema = typeof AccountSynchronizationSchema.infer

export const AccountSynchronizationListSchema = type({
  'accountSynchronizations?': type(AccountSynchronizationSchema).array(),
})

export type AccountSynchronizationListSchema = typeof AccountSynchronizationListSchema.infer

export const ActivateSubscriptionRequestSchema = type({
  'recoverBeginPeriodOrderLastModificationUtcDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'If set, the date must be in the past the subscription will recover existing orders using the begin period order last modification date. If not set then you will receive new/updated orders in real-time.',
  ),
  'recoverEndPeriodOrderLastModificationUtcDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'If end period set, first the date must be in the past, the subscription will recover existing orders using the begin and the end period order last modification date. \nIf end period is not set and the begin period is set, then you will recover existing orders from the past using the begin period last modification date and after than you will continue to receive new/updated orders in real-time.\nIf begin/end period are not set then you will receive new/updated orders in real-time.\nREMARK: The begin period is required if the end period is fulfilled.\nREMARK: If the end period is order last modification date is indicated then once we have push all orders to your target url the subscription will be desactivated.',
  ),
})

export type ActivateSubscriptionRequestSchema = typeof ActivateSubscriptionRequestSchema.infer

export const AddChannelCatalogRequestSchema = type({
  channelId: BeezUPCommonChannelIdSchema,
  storeId: BeezUPCommonStoreIdSchema,
})

export type AddChannelCatalogRequestSchema = typeof AddChannelCatalogRequestSchema.infer

export const AnalyticsProductColumnFilterOperatorNameSchema = type('string').describe(
  'Indicate the operator you want to apply on the columnId',
)

export type AnalyticsProductColumnFilterOperatorNameSchema =
  typeof AnalyticsProductColumnFilterOperatorNameSchema.infer

export const AnalyticsProductColumnFilterSchema = type({
  operatorName: AnalyticsProductColumnFilterOperatorNameSchema,
  'values?': type('string[]').describe(
    'Must be null if the operator is "IsNull" or "IsNotNull".\nCan contains multiple value in case of "InList" operator. Otherwise a single value is expected.\n',
  ),
})

export type AnalyticsProductColumnFilterSchema = typeof AnalyticsProductColumnFilterSchema.infer

export const AdditionalAnalyticsProductColumnFiltersSchema = type({
  '[string]': AnalyticsProductColumnFilterSchema,
}).describe(
  "Describes a filter on a product's column.\nThe key is the column identifier of your catalog or a custom column.\n",
)

export type AdditionalAnalyticsProductColumnFiltersSchema =
  typeof AdditionalAnalyticsProductColumnFiltersSchema.infer

export const AlertEnabledSchema = type('boolean').describe('Is the alert enable ?')

export type AlertEnabledSchema = typeof AlertEnabledSchema.infer

export const AlertIdSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647',
).describe('Alert identifier')

export type AlertIdSchema = typeof AlertIdSchema.infer

export const AlertNameSchema = type('string').describe('The alert name')

export type AlertNameSchema = typeof AlertNameSchema.infer

export const AlertPropertyIdSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647',
).describe('The property identifier of the alert')

export type AlertPropertyIdSchema = typeof AlertPropertyIdSchema.infer

export const AlertPropertyValueSchema = type('string').describe('The property value')

export type AlertPropertyValueSchema = typeof AlertPropertyValueSchema.infer

export const LinksAnalyticsIndexLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksAnalyticsIndexLinkSchema = typeof LinksAnalyticsIndexLinkSchema.infer

export const LinksGetTrackingStatusLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetTrackingStatusLinkSchema = typeof LinksGetTrackingStatusLinkSchema.infer

export const AnalyticsIndexLinksSchema = type({
  self: LinksAnalyticsIndexLinkSchema,
  'trackingStatus?': LinksGetTrackingStatusLinkSchema,
})

export type AnalyticsIndexLinksSchema = typeof AnalyticsIndexLinksSchema.infer

export const AnalyticsIndexLovLinksSchema = type({
  'analyticsNumericalProductColumnFilterOperatorNameLov?': BeezUPCommonLOVLink3Schema,
  'analyticsProductColumnFilterOperatorNameLov?': BeezUPCommonLOVLink3Schema,
  'analyticsStringProductColumnFilterOperatorNameLov?': BeezUPCommonLOVLink3Schema,
  'performanceIndicatorFilterOperatorNameLov?': BeezUPCommonLOVLink3Schema,
  'performanceIndicatorFormulaOperatorNameLov?': BeezUPCommonLOVLink3Schema,
  'performanceIndicatorFormulaParameterTypeLov?': BeezUPCommonLOVLink3Schema,
  'performanceIndicatorTypeForReportsByCategoryLov?': BeezUPCommonLOVLink3Schema,
  'performanceIndicatorTypeForReportsByChannelLov?': BeezUPCommonLOVLink3Schema,
  'performanceIndicatorTypeForReportsByProductLov?': BeezUPCommonLOVLink3Schema,
  'performanceIndicatorTypeLov?': BeezUPCommonLOVLink3Schema,
  'storeOptimisationRuleExecutionStatusLov?': BeezUPCommonLOVLink3Schema,
})

export type AnalyticsIndexLovLinksSchema = typeof AnalyticsIndexLovLinksSchema.infer

export const LinksOptimiseLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksOptimiseLinkSchema = typeof LinksOptimiseLinkSchema.infer

export const LinksOptimiseAllLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksOptimiseAllLinkSchema = typeof LinksOptimiseAllLinkSchema.infer

export const LinksOptimiseByCategoryLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksOptimiseByCategoryLinkSchema = typeof LinksOptimiseByCategoryLinkSchema.infer

export const LinksOptimiseByChannelLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksOptimiseByChannelLinkSchema = typeof LinksOptimiseByChannelLinkSchema.infer

export const LinksOptimiseByProductLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksOptimiseByProductLinkSchema = typeof LinksOptimiseByProductLinkSchema.infer

export const LinksGetStoreReportByCategoryLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetStoreReportByCategoryLinkSchema =
  typeof LinksGetStoreReportByCategoryLinkSchema.infer

export const LinksGetStoreReportByChannelLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetStoreReportByChannelLinkSchema =
  typeof LinksGetStoreReportByChannelLinkSchema.infer

export const LinksGetStoreReportByDayLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetStoreReportByDayLinkSchema = typeof LinksGetStoreReportByDayLinkSchema.infer

export const LinksGetStoreReportByProductLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetStoreReportByProductLinkSchema =
  typeof LinksGetStoreReportByProductLinkSchema.infer

export const LinksGetReportFiltersLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetReportFiltersLinkSchema = typeof LinksGetReportFiltersLinkSchema.infer

export const LinksGetRulesLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetRulesLinkSchema = typeof LinksGetRulesLinkSchema.infer

export const LinksGetStoreTrackedClicksLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetStoreTrackedClicksLinkSchema = typeof LinksGetStoreTrackedClicksLinkSchema.infer

export const LinksGetStoreTrackedExternalOrdersLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetStoreTrackedExternalOrdersLinkSchema =
  typeof LinksGetStoreTrackedExternalOrdersLinkSchema.infer

export const LinksGetStoreTrackedOrdersLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetStoreTrackedOrdersLinkSchema = typeof LinksGetStoreTrackedOrdersLinkSchema.infer

export const LinksGetStoreTrackingStatusLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetStoreTrackingStatusLinkSchema =
  typeof LinksGetStoreTrackingStatusLinkSchema.infer

export const AnalyticsStoreIndexLinksSchema = type({
  'optimise?': LinksOptimiseLinkSchema,
  'optimiseAll?': LinksOptimiseAllLinkSchema,
  'optimiseByCategory?': LinksOptimiseByCategoryLinkSchema,
  'optimiseByChannel?': LinksOptimiseByChannelLinkSchema,
  'optimiseByProduct?': LinksOptimiseByProductLinkSchema,
  'reportByCategory?': LinksGetStoreReportByCategoryLinkSchema,
  'reportByChannel?': LinksGetStoreReportByChannelLinkSchema,
  'reportByDay?': LinksGetStoreReportByDayLinkSchema,
  'reportByProduct?': LinksGetStoreReportByProductLinkSchema,
  reportFilters: LinksGetReportFiltersLinkSchema,
  'rules?': LinksGetRulesLinkSchema,
  self: LinksAnalyticsIndexLinkSchema,
  trackedClicks: LinksGetStoreTrackedClicksLinkSchema,
  'trackedExternalOrders?': LinksGetStoreTrackedExternalOrdersLinkSchema,
  trackedOrders: LinksGetStoreTrackedOrdersLinkSchema,
  trackingStatus: LinksGetStoreTrackingStatusLinkSchema,
})

export type AnalyticsStoreIndexLinksSchema = typeof AnalyticsStoreIndexLinksSchema.infer

export const AnalyticsStoreIndexSchema = type({ links: AnalyticsStoreIndexLinksSchema })

export type AnalyticsStoreIndexSchema = typeof AnalyticsStoreIndexSchema.infer

export const AnalyticsIndexSchema = type({
  links: AnalyticsIndexLinksSchema,
  'lovLinks?': AnalyticsIndexLovLinksSchema,
  stores: type(AnalyticsStoreIndexSchema).array(),
}).describe('The Analytics API operation index.')

export type AnalyticsIndexSchema = typeof AnalyticsIndexSchema.infer

export const AnalyticsProductColumnFiltersSchema = type({
  'additionalAnalyticsProductColumnFilters?': AdditionalAnalyticsProductColumnFiltersSchema,
  'sku?': type('string').describe('The product sku filter'),
  'title?': type('string').describe('The product title filter'),
})

export type AnalyticsProductColumnFiltersSchema = typeof AnalyticsProductColumnFiltersSchema.infer

export const ApiCredentialSchema = type({
  'primaryToken?': type('string').describe(
    'The primary token to be used in the next call in the user scope API',
  ),
  'productName?': type('string').describe('The product name related to this credential'),
  'secondaryToken?': type('string').describe(
    'The secondary token. Could be usefull if you want to share your access with someone else.',
  ),
}).describe('Your api credential')

export type ApiCredentialSchema = typeof ApiCredentialSchema.infer

export const ApiCredentialsSchema = type({
  'credentials?': type(ApiCredentialSchema).array().describe('Your API credential list'),
})

export type ApiCredentialsSchema = typeof ApiCredentialsSchema.infer

export const CompareOptionsSchema = type(
  "'None' | 'IgnoreCase' | 'IgnoreNonSpace' | 'IgnoreSymbols' | 'OrdinalIgnoreCase' | 'StringSort' | 'Ordinal'",
).describe('Indicate how the product sku are compared for the duplication check.')

export type CompareOptionsSchema = typeof CompareOptionsSchema.infer

export const DuplicateProductValueStrategySchema = type(
  "'None' | 'SkipAllDuplicateProducts' | 'KeepFirstDuplicateProductOnly' | 'FailImportationIfAnyDuplicateProduct'",
).describe('Indicate the duplicate product sku strategy.')

export type DuplicateProductValueStrategySchema = typeof DuplicateProductValueStrategySchema.infer

export const DuplicateProductValueConfigurationSchema = type({
  compareOptions: CompareOptionsSchema,
  strategy: DuplicateProductValueStrategySchema,
}).describe('Describe how you want to manage the duplication of the product value')

export type DuplicateProductValueConfigurationSchema =
  typeof DuplicateProductValueConfigurationSchema.infer

export const CompressionFormatStrategySchema = type(
  "'None' | 'Zip' | 'TarGz' | 'Gzip' | 'Bzip2' | 'Rar'",
).describe('Indicate the compression type')

export type CompressionFormatStrategySchema = typeof CompressionFormatStrategySchema.infer

export const CredentialSchema = type({
  'password?': type('string').describe('The password'),
  userName: type('string').describe('The user name'),
}).describe('Provides the credentials')

export type CredentialSchema = typeof CredentialSchema.infer

export const DownloadCatalogStrategySchema = type(
  "'SimpleUri' | 'FtpLatest' | 'Sftp' | 'SftpLatest' | 'Ftps' | 'FtpsLatest' | 'Local'",
).describe('Indicate the download strategy (simple uri, ftps, ftplatest file, etc...)')

export type DownloadCatalogStrategySchema = typeof DownloadCatalogStrategySchema.infer

export const InputFileFetchConfigurationSchema = type({
  'compressedRelativePath?': type('string').describe(
    'Indicate the relative path in the compressed file',
  ),
  'compressionFormatStrategy?': CompressionFormatStrategySchema,
  'credential?': CredentialSchema,
  downloadCatalogStrategy: DownloadCatalogStrategySchema,
  'downloadTimeout?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Indicate the download time out in second',
  ),
  uri: type('string').describe(
    'Indicate the Uri of the file. (http, https, ftp, ftps, sftp are allowed)',
  ),
}).describe('Describe the way to download the file')

export type InputFileFetchConfigurationSchema = typeof InputFileFetchConfigurationSchema.infer

export const CsvSeparatorSchema = type('string').describe(
  'Indicate the separator of the values in the CSV file. Generally ";"',
)

export type CsvSeparatorSchema = typeof CsvSeparatorSchema.infer

export const InputFileReadCsvConfigurationSchema = type({
  csvSeparator: CsvSeparatorSchema,
  'csvTextQualifier?': type('string').describe(
    'Indicate the text qualifier of the CSV file. Generally the value is "',
  ),
  hasHeaderRecord: type('boolean').describe(
    'Indicate if the csv file contains the column name at the first row',
  ),
  ignoreHeaderRecord: type('boolean').describe(
    'Indicate if the importation should not use the csv column name from the file',
  ),
}).describe('The CSV file description')

export type InputFileReadCsvConfigurationSchema = typeof InputFileReadCsvConfigurationSchema.infer

export const FileFormatStrategySchema = type("'Unknown' | 'Csv' | 'Xml' | 'Json'").describe(
  'CSV or XML',
)

export type FileFormatStrategySchema = typeof FileFormatStrategySchema.infer

export const InputFileReadXmlConfigurationSchema = type({
  flattenXmlChildElements: type('boolean').describe(
    'Indicate if the children xml nodes should be flatten with there parent to take in account the sub node values.',
  ),
  useXmlAttributes: type('boolean').describe(
    'Indicate if the importation should take in account the attribute in the xml nodes.',
  ),
}).describe('The XML file description')

export type InputFileReadXmlConfigurationSchema = typeof InputFileReadXmlConfigurationSchema.infer

export const InputFileReadConfigurationSchema = type({
  'csvFileReadProperties?': InputFileReadCsvConfigurationSchema,
  'cultureName?': type('string').describe(
    'The culture name of the file.  (i.e. fr-FR). If null then Invariant culture will be used.',
  ),
  'encodingTypeName?': type('string').describe('The encoding type. UTF-8 by default.'),
  format: FileFormatStrategySchema,
  'xmlFileReadProperties?': InputFileReadXmlConfigurationSchema,
}).describe(
  'Describe how to read the file. If FileFormatStrategy is CSV, csvFileReadProperties is required. Otherwise the xmlFileReadProperties is required.\n',
)

export type InputFileReadConfigurationSchema = typeof InputFileReadConfigurationSchema.infer

export const InputFileConfigurationSchema = type({
  fetch: InputFileFetchConfigurationSchema,
  fileNumber: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  ).describe('The file number starting by 1'),
  read: InputFileReadConfigurationSchema,
}).describe('Describe how to get and read a file')

export type InputFileConfigurationSchema = typeof InputFileConfigurationSchema.infer

export const InputConfigurationSchema = type({
  files: type(type(InputFileConfigurationSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('The list of files to get and read'),
  'transformFileUrl?': type('string.url').describe(
    'Can be null. Use to transform multiple files with an XSLT file.',
  ),
}).describe('Describe the input configuration')

export type InputConfigurationSchema = typeof InputConfigurationSchema.infer

export const SchedulingTypeSchema = type("'Schedule' | 'Interval'").describe(
  'Indicate the scheduling type. Schedule or Interval. We recommand you to use interval for a better reporting.',
)

export type SchedulingTypeSchema = typeof SchedulingTypeSchema.infer

export const AutoImportConfigurationSchema = type({
  duplicateProductConfiguration: DuplicateProductValueConfigurationSchema,
  input: InputConfigurationSchema,
  inputConfiguredByUserId: BeezUPCommonUserIdSchema,
  'pauseStatusChangedByUserId?': BeezUPCommonUserIdSchema,
  'pauseStatusChangedUtcDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Indicate when the pause status has changed in UTC date.'),
  paused: type('boolean').describe('Indicate if the auto import is in pause or not.'),
  'scheduledByUserId?': BeezUPCommonUserIdSchema,
  'schedulingLocalTimeZoneName?': type('string').describe(
    'Indicate the time zone name of the scheduling. If the scheduling type is "Schedule"',
  ),
  schedulingType: SchedulingTypeSchema,
  schedulingValue: type('string[]')
    .and(type('unknown[] >= 1'))
    .describe(
      'Indicate the scheduling value. If the scheduling type is Interval then the value will be a duration otherwise the values will be the time.',
    ),
})

export type AutoImportConfigurationSchema = typeof AutoImportConfigurationSchema.infer

export const LinksImportationActivateAutoImportLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksImportationActivateAutoImportLinkSchema =
  typeof LinksImportationActivateAutoImportLinkSchema.infer

export const LinksAutoPauseAutoImportLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksAutoPauseAutoImportLinkSchema = typeof LinksAutoPauseAutoImportLinkSchema.infer

export const LinksAutoResumeAutoImportLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksAutoResumeAutoImportLinkSchema = typeof LinksAutoResumeAutoImportLinkSchema.infer

export const LinksAutoScheduleAutoImportLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksAutoScheduleAutoImportLinkSchema =
  typeof LinksAutoScheduleAutoImportLinkSchema.infer

export const LinksAutoConfigureAutoImportIntervalLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksAutoConfigureAutoImportIntervalLinkSchema =
  typeof LinksAutoConfigureAutoImportIntervalLinkSchema.infer

export const LinksAutoGetAutoImportConfigurationLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksAutoGetAutoImportConfigurationLinkSchema =
  typeof LinksAutoGetAutoImportConfigurationLinkSchema.infer

export const LinksAutoStartAutoImportLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksAutoStartAutoImportLinkSchema = typeof LinksAutoStartAutoImportLinkSchema.infer

export const AutoImportConfigurationLinksSchema = type({
  'activate?': LinksImportationActivateAutoImportLinkSchema,
  'pause?': LinksAutoPauseAutoImportLinkSchema,
  'resume?': LinksAutoResumeAutoImportLinkSchema,
  'schedule?': LinksAutoScheduleAutoImportLinkSchema,
  'scheduleInterval?': LinksAutoConfigureAutoImportIntervalLinkSchema,
  self: LinksAutoGetAutoImportConfigurationLinkSchema,
  'start?': LinksAutoStartAutoImportLinkSchema,
})

export type AutoImportConfigurationLinksSchema = typeof AutoImportConfigurationLinksSchema.infer

export const AutomaticTransitionSchema = type({
  accountId: AccountIdSchema,
  enabled: 'boolean',
  marketplaceTechnicalCode: BeezUPCommonMarketplaceTechnicalCodeSchema,
  orderStatusTransitionId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type AutomaticTransitionSchema = typeof AutomaticTransitionSchema.infer

export const BeezUPOrderStatusSchema = type('string').describe(
  'BeezUP order status. Unified for all marketplaces.',
)

export type BeezUPOrderStatusSchema = typeof BeezUPOrderStatusSchema.infer

export const BusinessOperationTypeSchema = type('string')

export type BusinessOperationTypeSchema = typeof BusinessOperationTypeSchema.infer

export const LinksConfigureAutomaticTransitionsLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksConfigureAutomaticTransitionsLinkSchema =
  typeof LinksConfigureAutomaticTransitionsLinkSchema.infer

export const AutomaticTransitionInfoLinksSchema = type({
  configure: LinksConfigureAutomaticTransitionsLinkSchema,
})

export type AutomaticTransitionInfoLinksSchema = typeof AutomaticTransitionInfoLinksSchema.infer

export const AutomaticTransitionInfoSchema = type(AutomaticTransitionSchema).and(
  type({
    beezUPOrderStatus: BeezUPOrderStatusSchema,
    businessOperationType: BusinessOperationTypeSchema,
    'links?': AutomaticTransitionInfoLinksSchema,
    marketplaceBusinessCode: BeezUPCommonMarketplaceBusinessCodeSchema,
    marketplaceTechnicalCode: 'unknown',
    accountId: 'unknown',
    orderStatusTransitionId: 'unknown',
    enabled: 'unknown',
  }),
)

export type AutomaticTransitionInfoSchema = typeof AutomaticTransitionInfoSchema.infer

export const LinksGetAutomaticTransitionsLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetAutomaticTransitionsLinkSchema =
  typeof LinksGetAutomaticTransitionsLinkSchema.infer

export const AutomaticTransitionInfoListLinksSchema = type({
  configure: LinksConfigureAutomaticTransitionsLinkSchema,
  self: LinksGetAutomaticTransitionsLinkSchema,
})

export type AutomaticTransitionInfoListLinksSchema =
  typeof AutomaticTransitionInfoListLinksSchema.infer

export const AutomaticTransitionInfoListSchema = type({
  'automaticTransitionInfos?': type(AutomaticTransitionInfoSchema).array(),
  links: AutomaticTransitionInfoListLinksSchema,
})

export type AutomaticTransitionInfoListSchema = typeof AutomaticTransitionInfoListSchema.infer

export const BeezUPOrderIdSchema = type('string.uuid').describe('The BeezUP Order identifier')

export type BeezUPOrderIdSchema = typeof BeezUPOrderIdSchema.infer

export const OrderIdentifierSchema = type({
  accountId: AccountIdSchema,
  beezUPOrderId: BeezUPOrderIdSchema,
  marketplaceTechnicalCode: BeezUPCommonMarketplaceTechnicalCodeSchema,
})

export type OrderIdentifierSchema = typeof OrderIdentifierSchema.infer

export const OrderOperationResponseSchema = type({
  'errors?': type(BeezUPCommonUserErrorMessageSchema).array().describe('The error list'),
  order: OrderIdentifierSchema,
  status: type('number.integer').describe(
    'Indicates the http status corresponding to the individual operation',
  ),
  success: type('boolean').describe('Indicates if the operation succeed or not'),
}).describe('The response given by the batch operation for an order')

export type OrderOperationResponseSchema = typeof OrderOperationResponseSchema.infer

export const BatchOrderOperationResponseSchema = type({
  operations: type(OrderOperationResponseSchema).array(),
}).describe('The response given by the batch operation')

export type BatchOrderOperationResponseSchema = typeof BatchOrderOperationResponseSchema.infer

export const CanBeTruncatedSchema = type('boolean').describe(
  'If the size of the value is greater than the limit we can truncate the value instead of failing...',
)

export type CanBeTruncatedSchema = typeof CanBeTruncatedSchema.infer

export const DisplayGroupNameSchema = type('string').describe(
  'Indicate the display group name where the column must be putted',
)

export type DisplayGroupNameSchema = typeof DisplayGroupNameSchema.infer

export const BeezUPColumnConfigurationSchema = type({
  beezUPColumnName: BeezUPCommonBeezUPColumnNameSchema,
  'canBeTruncated?': CanBeTruncatedSchema,
  'columnDataType?': BeezUPCommonColumnDataTypeSchema,
  columnImportance: BeezUPCommonColumnImportanceSchema,
  'description?': type('string').describe('Describe the BeezUP column'),
  displayGroupName: DisplayGroupNameSchema,
  'unique?': type('boolean').describe(
    '/!\\ ONLY AVAILABLE ON CATALOG COLUMN NOT ON CUSTOM COLUMNS!!\r\nIf true, an error happen at the second occurence of the same value for this column\r\nThis information will be used during the importation process and later for mapping proposal',
  ),
}).describe('Describe a BeezUP column')

export type BeezUPColumnConfigurationSchema = typeof BeezUPColumnConfigurationSchema.infer

export const BeezUPMarketplaceAccountIdSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647',
).describe(
  'The marketplace account identifier in BeezUP. This account identifier is based on your api settings.',
)

export type BeezUPMarketplaceAccountIdSchema = typeof BeezUPMarketplaceAccountIdSchema.infer

export const BeezUPMarketplaceBusinessCodeSchema = type('string').describe(
  'In an marketplace technical code like CDiscount you can have several marketplaces like GO SPORT, etc. We identify them by a business code.',
)

export type BeezUPMarketplaceBusinessCodeSchema = typeof BeezUPMarketplaceBusinessCodeSchema.infer

export const BeezUPMarketplaceTechnicalCodeSchema = type('string').describe(
  'The technical code of the marketplace.',
)

export type BeezUPMarketplaceTechnicalCodeSchema = typeof BeezUPMarketplaceTechnicalCodeSchema.infer

export const BeezUPOrderUUIDSchema = type('string').describe('beezUPOrderUUID')

export type BeezUPOrderUUIDSchema = typeof BeezUPOrderUUIDSchema.infer

export const BillingPeriodSchema = type({
  billingPeriodInMonth: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The billing period in month'),
  discountPercentage: type('number').describe(
    'The discount percentage related to this billing period',
  ),
})

export type BillingPeriodSchema = typeof BillingPeriodSchema.infer

export const BillingPeriodInMonthSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
).describe('Can be null. The billing period in month based on /billingPeriods')

export type BillingPeriodInMonthSchema = typeof BillingPeriodInMonthSchema.infer

export const LinksGetBillingPeriodsLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetBillingPeriodsLinkSchema = typeof LinksGetBillingPeriodsLinkSchema.infer

export const BillingPeriodListLinksSchema = type({ 'self?': LinksGetBillingPeriodsLinkSchema })

export type BillingPeriodListLinksSchema = typeof BillingPeriodListLinksSchema.infer

export const BillingPeriodListSchema = type({
  billingPeriods: type(BillingPeriodSchema).array().describe('The billing period list'),
  links: BillingPeriodListLinksSchema,
})

export type BillingPeriodListSchema = typeof BillingPeriodListSchema.infer

export const BonusTypeSchema = type(
  "'OnlinePaymentMethodBonus' | 'PreviousInvoiceProrataBonus' | 'PreviousContractBonus'",
)

export type BonusTypeSchema = typeof BonusTypeSchema.infer

export const BonusInfoSchema = type({ amount: 'number', bonusType: BonusTypeSchema })

export type BonusInfoSchema = typeof BonusInfoSchema.infer

export const CardNumberSchema = type('string').describe('Card number')

export type CardNumberSchema = typeof CardNumberSchema.infer

export const CardVerificationCodeSchema = type('string').describe('Card Verification Code')

export type CardVerificationCodeSchema = typeof CardVerificationCodeSchema.infer

export const CatalogColumnNameSchema = type('string').describe('The catalog column name')

export type CatalogColumnNameSchema = typeof CatalogColumnNameSchema.infer

export const ColumnCultureNameSchema = type('string').describe(
  'If non null, culture used to parse the value to the storage type of this column\\r\\n will be used for parsing and for consolidation proces',
)

export type ColumnCultureNameSchema = typeof ColumnCultureNameSchema.infer

export const ColumnFormatSchema = type('string').describe(
  'If non null, format used to parse the value to the storage type of this column\\r\\n will be used for parsing and for consolidation proces',
)

export type ColumnFormatSchema = typeof ColumnFormatSchema.infer

export const ColumnConfigurationSchema = type({
  'beezUPColumnName?': BeezUPCommonBeezUPColumnNameSchema,
  'canBeTruncated?': CanBeTruncatedSchema,
  'columnCultureName?': ColumnCultureNameSchema,
  columnDataType: BeezUPCommonColumnDataTypeSchema,
  'columnFormat?': ColumnFormatSchema,
  columnImportance: BeezUPCommonColumnImportanceSchema,
  'displayGroupName?': DisplayGroupNameSchema,
}).describe(
  'Indicates the configuration applied on the column (catalog or custom) during the importation process.',
)

export type ColumnConfigurationSchema = typeof ColumnConfigurationSchema.infer

export const ColumnIdSchema = type(
  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
).describe('The catalog column identifier')

export type ColumnIdSchema = typeof ColumnIdSchema.infer

export const LinksCatalogChangeCatalogColumnUserNameLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksCatalogChangeCatalogColumnUserNameLinkSchema =
  typeof LinksCatalogChangeCatalogColumnUserNameLinkSchema.infer

export const CatalogColumnLinksSchema = type({
  'rename?': LinksCatalogChangeCatalogColumnUserNameLinkSchema,
})

export type CatalogColumnLinksSchema = typeof CatalogColumnLinksSchema.infer

export const UserColumNameSchema = type('string').describe('Column named by the user')

export type UserColumNameSchema = typeof UserColumNameSchema.infer

export const CatalogColumnSchema = type({
  catalogColumnName: CatalogColumnNameSchema,
  configuration: ColumnConfigurationSchema,
  'duplicateProductValueConfiguration?': DuplicateProductValueConfigurationSchema,
  id: ColumnIdSchema,
  'ignored?': type('boolean').describe(
    'IF true, the product values of this column will be not taken in account during the importation process',
  ),
  links: CatalogColumnLinksSchema,
  userColumName: UserColumNameSchema,
}).describe('The catalog column configuration')

export type CatalogColumnSchema = typeof CatalogColumnSchema.infer

export const CatalogColumnListSchema = type({ catalogColumns: type(CatalogColumnSchema).array() })

export type CatalogColumnListSchema = typeof CatalogColumnListSchema.infer

export const LinksCatalogGetBeezUPColumnsLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksCatalogGetBeezUPColumnsLinkSchema =
  typeof LinksCatalogGetBeezUPColumnsLinkSchema.infer

export const LinksCatalogIndexLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksCatalogIndexLinkSchema = typeof LinksCatalogIndexLinkSchema.infer

export const CatalogIndexLinksSchema = type({
  beezUPColumns: LinksCatalogGetBeezUPColumnsLinkSchema,
  self: LinksCatalogIndexLinkSchema,
})

export type CatalogIndexLinksSchema = typeof CatalogIndexLinksSchema.infer

export const CatalogIndexLOVLinksSchema = type({
  beezUPColumnDataTypeLov: BeezUPCommonLOVLink3Schema,
  beezUPColumnDisplayGroupLov: BeezUPCommonLOVLink3Schema,
  beezUPColumnImportanceLov: BeezUPCommonLOVLink3Schema,
  beezUPColumnLov: BeezUPCommonLOVLink3Schema,
  compareOptionLov: BeezUPCommonLOVLink3Schema,
  duplicateProductValueStrategyLov: BeezUPCommonLOVLink3Schema,
})

export type CatalogIndexLOVLinksSchema = typeof CatalogIndexLOVLinksSchema.infer

export const LinksCatalogGetCatalogColumnsLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksCatalogGetCatalogColumnsLinkSchema =
  typeof LinksCatalogGetCatalogColumnsLinkSchema.infer

export const LinksCatalogGetCategoriesLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksCatalogGetCategoriesLinkSchema = typeof LinksCatalogGetCategoriesLinkSchema.infer

export const LinksCatalogComputeExpressionLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksCatalogComputeExpressionLinkSchema =
  typeof LinksCatalogComputeExpressionLinkSchema.infer

export const LinksCatalogGetCustomColumnsLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksCatalogGetCustomColumnsLinkSchema =
  typeof LinksCatalogGetCustomColumnsLinkSchema.infer

export const LinksImportationGetReportingsLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksImportationGetReportingsLinkSchema =
  typeof LinksImportationGetReportingsLinkSchema.infer

export const LinksImportationGetManualUpdateLastInputConfigLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksImportationGetManualUpdateLastInputConfigLinkSchema =
  typeof LinksImportationGetManualUpdateLastInputConfigLinkSchema.infer

export const LinksCatalogGetProductsLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksCatalogGetProductsLinkSchema = typeof LinksCatalogGetProductsLinkSchema.infer

export const LinksCatalogGetRandomProductsLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksCatalogGetRandomProductsLinkSchema =
  typeof LinksCatalogGetRandomProductsLinkSchema.infer

export const LinksCatalogStoreIndexLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksCatalogStoreIndexLinkSchema = typeof LinksCatalogStoreIndexLinkSchema.infer

export const LinksImportationStartManualUpdateLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksImportationStartManualUpdateLinkSchema =
  typeof LinksImportationStartManualUpdateLinkSchema.infer

export const CatalogStoreIndexLinksSchema = type({
  'autoImportInfo?': LinksAutoGetAutoImportConfigurationLinkSchema,
  'catalogColumns?': LinksCatalogGetCatalogColumnsLinkSchema,
  'categories?': LinksCatalogGetCategoriesLinkSchema,
  'computeExpression?': LinksCatalogComputeExpressionLinkSchema,
  'customColumns?': LinksCatalogGetCustomColumnsLinkSchema,
  'importations?': LinksImportationGetReportingsLinkSchema,
  'inputConfiguration?': LinksImportationGetManualUpdateLastInputConfigLinkSchema,
  'products?': LinksCatalogGetProductsLinkSchema,
  'randomProducts?': LinksCatalogGetRandomProductsLinkSchema,
  self: LinksCatalogStoreIndexLinkSchema,
  'startImportation?': LinksImportationStartManualUpdateLinkSchema,
})

export type CatalogStoreIndexLinksSchema = typeof CatalogStoreIndexLinksSchema.infer

export const CatalogStoreStatusSchema = type("'OK' | 'Failed' | 'Outdated'").describe(
  'Indicates the status of the catalog store.\n* OK: If the latest importation is a success!\n* Failed: If the latest importation has failed !\n* Outdated: If the latest succeed importation is later than 1 day.\n',
)

export type CatalogStoreStatusSchema = typeof CatalogStoreStatusSchema.infer

export const CatalogStoreIndexSchema = type({
  links: CatalogStoreIndexLinksSchema,
  status: CatalogStoreStatusSchema,
})

export type CatalogStoreIndexSchema = typeof CatalogStoreIndexSchema.infer

export const CatalogStoreIndexListSchema = type({
  'links?': type({ '[string]': CatalogStoreIndexSchema }).describe(
    'The key is the store identifier.',
  ),
})

export type CatalogStoreIndexListSchema = typeof CatalogStoreIndexListSchema.infer

export const CatalogIndexSchema = type({
  links: CatalogIndexLinksSchema,
  lovLinks: CatalogIndexLOVLinksSchema,
  'storeLinks?': CatalogStoreIndexListSchema,
})

export type CatalogIndexSchema = typeof CatalogIndexSchema.infer

export const CategorySchema = type({
  'categoryId?': BeezUPCommonCatalogCategoryIdSchema,
  categoryPath: BeezUPCommonCatalogCategoryPathSchema,
  selfProductCount: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The product count related to this category',
  ),
  totalProductCount: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total product count related to this category and his sub categories',
  ),
}).describe('The catalog category')

export type CategorySchema = typeof CategorySchema.infer

export const CategoryListSchema = type({
  categories: type(CategorySchema).array().describe('The category list'),
}).describe('The object which contains the category list')

export type CategoryListSchema = typeof CategoryListSchema.infer

export const CategoryMappingStatusSchema = type("'warning' | 'success' | 'failed'")

export type CategoryMappingStatusSchema = typeof CategoryMappingStatusSchema.infer

export const CategoryMappingStateSchema = type({
  'status?': CategoryMappingStatusSchema,
  'uncategorizedProductCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Indicates the uncategorized product count'),
  'withoutCategoryCostProductCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Indicates the count of products without cost defined'),
}).describe('The category mapping state of the channel catalog')

export type CategoryMappingStateSchema = typeof CategoryMappingStateSchema.infer

export const EncryptedBlocklyExpressionSchema = type('string').describe(
  'The encrypted XML Blockly representation of the expression',
)

export type EncryptedBlocklyExpressionSchema = typeof EncryptedBlocklyExpressionSchema.infer

export const EncryptedExpressionSchema = type('string').describe(
  'The encrypted excel expression of the column',
)

export type EncryptedExpressionSchema = typeof EncryptedExpressionSchema.infer

export const ChangeCustomColumnExpressionRequestSchema = type({
  encryptedBlocklyExpression: EncryptedBlocklyExpressionSchema,
  encryptedExpression: EncryptedExpressionSchema,
}).describe('The request message to change the custom column expression')

export type ChangeCustomColumnExpressionRequestSchema =
  typeof ChangeCustomColumnExpressionRequestSchema.infer

export const ChangeCustomColumnRequestSchema = type({
  encryptedBlocklyExpression: EncryptedBlocklyExpressionSchema,
  encryptedExpression: EncryptedExpressionSchema,
  userColumName: UserColumNameSchema,
}).describe('The message request to change a custom column expression an user name')

export type ChangeCustomColumnRequestSchema = typeof ChangeCustomColumnRequestSchema.infer

export const ChangeEmailRequestSchema = type({ newEmail: BeezUPCommonEmailSchema })

export type ChangeEmailRequestSchema = typeof ChangeEmailRequestSchema.infer

export const ChangeOrderRequestSchema = type({ '[string]': 'string' }).describe(
  'All properties with the prefix order_ are translated in the list of values /user/lov#OrderMetaInfoPosted',
)

export type ChangeOrderRequestSchema = typeof ChangeOrderRequestSchema.infer

export const EtagSchema = type('string').describe(
  'ETag value to identify the order.\\\nThis information is required for the operation GetOrder and ChangeOrder.\\\nFor more details go to this link: http://tools.ietf.org/html/rfc7232#section-2.3\n',
)

export type EtagSchema = typeof EtagSchema.infer

export const OrderIdentifierWithETagSchema = type(OrderIdentifierSchema).and(
  type({
    etag: EtagSchema,
    marketplaceTechnicalCode: 'unknown',
    accountId: 'unknown',
    beezUPOrderId: 'unknown',
  }),
)

export type OrderIdentifierWithETagSchema = typeof OrderIdentifierWithETagSchema.infer

export const ChangeOrderListRequestItemSchema = type({
  'changeOrderRequest?': ChangeOrderRequestSchema,
  order: OrderIdentifierWithETagSchema,
}).describe('Contains the order identifier and the change order request')

export type ChangeOrderListRequestItemSchema = typeof ChangeOrderListRequestItemSchema.infer

export const ChangeOrderListRequestSchema = type({
  changeOrders: type(ChangeOrderListRequestItemSchema)
    .array()
    .describe('The change order operations'),
}).describe('Contains all change order operations you want to make.  (max 100 items per call)')

export type ChangeOrderListRequestSchema = typeof ChangeOrderListRequestSchema.infer

export const ChangeOrderListRequestItemV2Schema = type({
  'changeOrderRequest?': ChangeOrderRequestSchema,
  order: OrderIdentifierSchema,
}).describe('Contains the order identifier and the change order request')

export type ChangeOrderListRequestItemV2Schema = typeof ChangeOrderListRequestItemV2Schema.infer

export const ChangeOrderListRequestV2Schema = type({
  changeOrders: type(ChangeOrderListRequestItemV2Schema)
    .array()
    .describe('The change order operations'),
}).describe('Contains all change order operations you want to make.  (max 100 items per call)')

export type ChangeOrderListRequestV2Schema = typeof ChangeOrderListRequestV2Schema.infer

export const ExecutionUUIDSchema = type('string.uuid').describe('The execution identifier')

export type ExecutionUUIDSchema = typeof ExecutionUUIDSchema.infer

export const SourceTypeSchema = type("'Api' | 'Go'").describe(
  'Indicates the origin of the operation',
)

export type SourceTypeSchema = typeof SourceTypeSchema.infer

export const ChangeOrderReportingSchema = type({
  'changeOrderType?': BusinessOperationTypeSchema,
  'creationUtcDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The creation UTC date of the execution'),
  'details?': type({ '[string]': type({}) }),
  'errorMessage?': type('string').describe('The error message during the execution'),
  'executionUUID?': ExecutionUUIDSchema,
  'ipAddress?': type('string').describe('The IP address who request this operation'),
  'lastUpdateUtcDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The last update UTC date of the execution'),
  'processingStatus?': type('string').describe('The processing status of the execution'),
  'sourceType?': SourceTypeSchema,
  'sourceUserId?': BeezUPCommonUserIdSchema,
  'sourceUserName?': 'string',
  'testMode?': type('boolean').describe('This operation was a test'),
}).describe('The reporting related to a change order operation')

export type ChangeOrderReportingSchema = typeof ChangeOrderReportingSchema.infer

export const ChangePasswordRequestSchema = type({
  newPassword: type('string').describe(
    'Your new password. Which must respect the same constraints as the user registeration',
  ),
  oldPassword: type('string').describe('Your current password'),
})

export type ChangePasswordRequestSchema = typeof ChangePasswordRequestSchema.infer

export const ChangeUserColumnNameRequestSchema = type({
  userColumName: UserColumNameSchema,
}).describe('The message request for the change user column name')

export type ChangeUserColumnNameRequestSchema = typeof ChangeUserColumnNameRequestSchema.infer

export const ChannelCatalogCategoryMappingSettingsSchema = type({
  'categoryMappingDisabledByMerchant?': type('boolean').describe(
    "Optional parameter. Indicates that you have decided to do not map your categories with the channel's categories.",
  ),
})

export type ChannelCatalogCategoryMappingSettingsSchema =
  typeof ChannelCatalogCategoryMappingSettingsSchema.infer

export const ChannelCategorySettingsSchema = type({
  'mappingLeafRequired?': type('boolean').describe(
    'Indicates if the category mapping is required on category path leaf or not',
  ),
  'mappingRequired?': type('boolean').describe(
    'Indicates if the category mapping is required, otherwise you can map the categories but it will not block the publication of your catalog',
  ),
})

export type ChannelCategorySettingsSchema = typeof ChannelCategorySettingsSchema.infer

export const CostTypeSchema = type(
  "'CPC_Global' | 'CPA_Global' | 'CPC_ByCategory' | 'CPA_ByCategory' | 'Fixed_Global'",
).describe(
  'CPC means cost per click.\nCPA means cost per action.\nYou can have CPC/CPA with a global cost value.\nYou can have CPC/CPA by category the cost value MUST be null\nYou can have global fixed price.\n',
)

export type CostTypeSchema = typeof CostTypeSchema.infer

export const ChannelCostSettingsSchema = type({
  costType: CostTypeSchema,
  'globalCostValue?': type('number').describe(
    'In case of global cost type, you have to indicate the cost value.',
  ),
}).describe('Indicate the default configuration of the cost on this channel.')

export type ChannelCostSettingsSchema = typeof ChannelCostSettingsSchema.infer

export const ChannelCatalogColumnMappingSchema = type({
  'catalogColumnId?': BeezUPCommonCatalogColumnIdSchema,
  'channelCategoryPath?': BeezUPCommonChannelCategoryPathSchema,
  channelColumnId: BeezUPCommonChannelColumnIdSchema,
}).describe(
  'Represent a mapping between a channel column (considering channel category mapping) and a catalog column',
)

export type ChannelCatalogColumnMappingSchema = typeof ChannelCatalogColumnMappingSchema.infer

export const ChannelCatalogColumnMappingWithNameSchema = type(
  ChannelCatalogColumnMappingSchema,
).and(
  type({
    'catalogBeezUPColumnName?': BeezUPCommonBeezUPColumnNameSchema,
    'catalogColumnName?': BeezUPCommonCatalogColumnUserNameSchema,
    'channelBeezUPColumnName?': BeezUPCommonBeezUPColumnNameSchema,
    channelColumnName: BeezUPCommonChannelColumnNameSchema,
    channelColumnId: 'unknown',
  }),
)

export type ChannelCatalogColumnMappingWithNameSchema =
  typeof ChannelCatalogColumnMappingWithNameSchema.infer

export const ChannelCatalogColumnMappingListWithNameSchema = type(
  ChannelCatalogColumnMappingWithNameSchema,
)
  .array()
  .describe('The column mapping list between a channel and a catalog')

export type ChannelCatalogColumnMappingListWithNameSchema =
  typeof ChannelCatalogColumnMappingListWithNameSchema.infer

export const CostSettingsSchema = type({
  costType: CostTypeSchema,
  'globalCostValue?': type('number').describe(
    'In case of global cost type, you have to indicate the cost value.',
  ),
}).describe(
  'If this property is not indicated please force the user to configure the cost settings.\nDefines the cost type you have on this channel with the cost value.\n',
)

export type CostSettingsSchema = typeof CostSettingsSchema.infer

export const ExclusionFilterNameSchema = type('string').describe('The exclusion filter name')

export type ExclusionFilterNameSchema = typeof ExclusionFilterNameSchema.infer

export const FilterOperatorNameSchema = type('string').describe(
  'The exclusion filter operator name',
)

export type FilterOperatorNameSchema = typeof FilterOperatorNameSchema.infer

export const ExclusionFilterSchema = type({
  channelColumnId: BeezUPCommonChannelColumnIdSchema,
  enabled: type('boolean').describe('indicates if the filter is currently enable.'),
  groupId: type(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  ).describe(
    'Indicate the filter\'s group. All filters in the same group means an "AND" operation in the filter group',
  ),
  name: ExclusionFilterNameSchema,
  operatorName: FilterOperatorNameSchema,
  position: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  ).describe('The position of the exclusion filter'),
  positionInGroup: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  ).describe(
    'Indicate the filter group position. This information is used for the UI purpose and must be unique in the filter group.',
  ),
  'value?': type('string')
    .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
    .describe('The value indicate by the user when the filter operation requires it.'),
}).describe('The exclusion filter')

export type ExclusionFilterSchema = typeof ExclusionFilterSchema.infer

export const ExclusionFiltersSchema = type(ExclusionFilterSchema)
  .array()
  .describe('The exclusion filter list')

export type ExclusionFiltersSchema = typeof ExclusionFiltersSchema.infer

export const GeneralSettingsSchema = type({
  acceptToPublishInfo: type('boolean').describe(
    'If true then you authorize disclosure of my statistics generated from clicks and sales',
  ),
  activeBeezUPTracking: type('boolean').describe(
    'Activate BeezUP tracking for my statistics (checked by default)',
  ),
  doNotExportOutOfStockProducts: type('boolean').describe(
    'Do not export "out of stock" products. Note: this option is not taken into account by the counter.\n',
  ),
}).describe('Represents the general settings of your channel catalog')

export type GeneralSettingsSchema = typeof GeneralSettingsSchema.infer

export const LinksGetChannelCatalogCategoriesLinkSchema = type(
  type(BeezUPCommonLink3Schema).and(
    type('unknown').describe(
      'If you did not configure the cost settings this link will not be displayed.',
    ),
  ),
).and('unknown')

export type LinksGetChannelCatalogCategoriesLinkSchema =
  typeof LinksGetChannelCatalogCategoriesLinkSchema.infer

export const ExternalLinksGetChannelInfoLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type ExternalLinksGetChannelInfoLinkSchema =
  typeof ExternalLinksGetChannelInfoLinkSchema.infer

export const LinksConfigureChannelCatalogColumnMappingsLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksConfigureChannelCatalogColumnMappingsLinkSchema =
  typeof LinksConfigureChannelCatalogColumnMappingsLinkSchema.infer

export const LinksConfigureChannelCatalogCostSettingsLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksConfigureChannelCatalogCostSettingsLinkSchema =
  typeof LinksConfigureChannelCatalogCostSettingsLinkSchema.infer

export const LinksConfigureChannelCatalogGeneralSettingsLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksConfigureChannelCatalogGeneralSettingsLinkSchema =
  typeof LinksConfigureChannelCatalogGeneralSettingsLinkSchema.infer

export const LinksDeleteChannelCatalogLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksDeleteChannelCatalogLinkSchema = typeof LinksDeleteChannelCatalogLinkSchema.infer

export const LinksDisableChannelCatalogLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksDisableChannelCatalogLinkSchema = typeof LinksDisableChannelCatalogLinkSchema.infer

export const LinksDisableChannelCatalogCategoryMappingLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksDisableChannelCatalogCategoryMappingLinkSchema =
  typeof LinksDisableChannelCatalogCategoryMappingLinkSchema.infer

export const LinksEnableChannelCatalogLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksEnableChannelCatalogLinkSchema = typeof LinksEnableChannelCatalogLinkSchema.infer

export const LinksGetChannelCatalogExclusionFiltersLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetChannelCatalogExclusionFiltersLinkSchema =
  typeof LinksGetChannelCatalogExclusionFiltersLinkSchema.infer

export const LinksGetChannelCatalogExportationCacheInfoLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetChannelCatalogExportationCacheInfoLinkSchema =
  typeof LinksGetChannelCatalogExportationCacheInfoLinkSchema.infer

export const ExternalLinksGetChannelCatalogMarketplaceSettingsLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type ExternalLinksGetChannelCatalogMarketplaceSettingsLinkSchema =
  typeof ExternalLinksGetChannelCatalogMarketplaceSettingsLinkSchema.infer

export const LinksGetChannelCatalogProductInfoListLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetChannelCatalogProductInfoListLinkSchema =
  typeof LinksGetChannelCatalogProductInfoListLinkSchema.infer

export const LinksReenableChannelCatalogCategoryMappingLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksReenableChannelCatalogCategoryMappingLinkSchema =
  typeof LinksReenableChannelCatalogCategoryMappingLinkSchema.infer

export const LinksGetChannelCatalogLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetChannelCatalogLinkSchema = typeof LinksGetChannelCatalogLinkSchema.infer

export const ChannelCatalogLinksSchema = type({
  'categoryMappings?': LinksGetChannelCatalogCategoriesLinkSchema,
  'channelInfo?': ExternalLinksGetChannelInfoLinkSchema,
  'configureColumnMappings?': LinksConfigureChannelCatalogColumnMappingsLinkSchema,
  'configureCostSettings?': LinksConfigureChannelCatalogCostSettingsLinkSchema,
  'configureGeneralSettings?': LinksConfigureChannelCatalogGeneralSettingsLinkSchema,
  'delete?': LinksDeleteChannelCatalogLinkSchema,
  'disable?': LinksDisableChannelCatalogLinkSchema,
  'disableCategoryMappings?': LinksDisableChannelCatalogCategoryMappingLinkSchema,
  'enable?': LinksEnableChannelCatalogLinkSchema,
  'exclusionFilters?': LinksGetChannelCatalogExclusionFiltersLinkSchema,
  'exportationCacheInfo?': LinksGetChannelCatalogExportationCacheInfoLinkSchema,
  'marketplaceSettings?': ExternalLinksGetChannelCatalogMarketplaceSettingsLinkSchema,
  'products?': LinksGetChannelCatalogProductInfoListLinkSchema,
  'reenableCategoryMappings?': LinksReenableChannelCatalogCategoryMappingLinkSchema,
  self: LinksGetChannelCatalogLinkSchema,
}).describe('Indicates the actions you can do on a channel catalog')

export type ChannelCatalogLinksSchema = typeof ChannelCatalogLinksSchema.infer

export const ColumnMappingStatusSchema = type("'warning' | 'success' | 'failed'")

export type ColumnMappingStatusSchema = typeof ColumnMappingStatusSchema.infer

export const ChannelCatalogStateSchema = type({
  'apiSettingsStatus?': BeezUPCommonApiSettingsStatusSchema,
  categoryMappingState: CategoryMappingStateSchema,
  columnMappingStatus: ColumnMappingStatusSchema,
  exportedProductCount: 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).describe('Channel Catalog State')

export type ChannelCatalogStateSchema = typeof ChannelCatalogStateSchema.infer

export const ChannelCatalogSchema = type(BeezUPCommonChannelBasicInfoSchema).and(
  type({
    'categoryMappingSettings?': ChannelCatalogCategoryMappingSettingsSchema,
    channelCatalogId: BeezUPCommonChannelCatalogIdSchema,
    channelCategorySettings: ChannelCategorySettingsSchema,
    channelCostSettings: ChannelCostSettingsSchema,
    'columnMappings?': ChannelCatalogColumnMappingListWithNameSchema,
    'costSettings?': CostSettingsSchema,
    enabled: type('boolean').describe('Indicates if the channel catalog is enable'),
    'exclusionFilters?': ExclusionFiltersSchema,
    'exportUrl?': BeezUPCommonHttpUrlSchema,
    generalSettings: GeneralSettingsSchema,
    isMarketplace: type('boolean').describe(
      'Indicates if this channel catalog is related to a marketplace',
    ),
    links: ChannelCatalogLinksSchema,
    state: ChannelCatalogStateSchema,
    storeId: BeezUPCommonStoreIdSchema,
    types: type('string[]').describe('The channel type list related to the channel'),
    channelId: 'unknown',
    channelName: 'unknown',
    channelImageUrl: 'unknown',
  }).describe('The channel catalog'),
)

export type ChannelCatalogSchema = typeof ChannelCatalogSchema.infer

export const ChannelCatalogCategoryCostValueSchema = type('number').describe(
  'In case of CPC_ByCategory or CPA_ByCategory cost type, you have to indicate the cost value.',
)

export type ChannelCatalogCategoryCostValueSchema =
  typeof ChannelCatalogCategoryCostValueSchema.infer

export const ChannelCatalogCategoryConfigurationSchema = type({
  autoMapNewSubCategories: type('boolean').describe(
    'Great feature! In case of mapping to parent catalog category, you can ask to automatically map new sub catalog category in the next importation to this channel category path.',
  ),
  catalogCategoryPath: BeezUPCommonCatalogCategoryPathSchema,
  'channelCategoryPath?': BeezUPCommonChannelCategoryPathSchema,
  'costValue?': ChannelCatalogCategoryCostValueSchema,
}).describe(
  'Represent a mapping between a catalog category path and a channel category path.\nThe cost on this mapping can be applied.\n',
)

export type ChannelCatalogCategoryConfigurationSchema =
  typeof ChannelCatalogCategoryConfigurationSchema.infer

export const LinksConfigureChannelCatalogCategoryLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksConfigureChannelCatalogCategoryLinkSchema =
  typeof LinksConfigureChannelCatalogCategoryLinkSchema.infer

export const ChannelCatalogCategoryMappingInfoLinksSchema = type({
  'configureCategories?': LinksConfigureChannelCatalogCategoryLinkSchema,
})

export type ChannelCatalogCategoryMappingInfoLinksSchema =
  typeof ChannelCatalogCategoryMappingInfoLinksSchema.infer

export const ChannelCatalogCategoryConfigurationInfoSchema = type({
  catalogCategoryPath: BeezUPCommonCatalogCategoryPathSchema,
  'channelCategoryPath?': BeezUPCommonChannelCategoryPathSchema,
  'costValue?': ChannelCatalogCategoryCostValueSchema,
  links: ChannelCatalogCategoryMappingInfoLinksSchema,
}).describe('For all catalog categories the current mapping applied')

export type ChannelCatalogCategoryConfigurationInfoSchema =
  typeof ChannelCatalogCategoryConfigurationInfoSchema.infer

export const CostStatusSchema = type("'required' | 'optional' | 'notConfigurable'")

export type CostStatusSchema = typeof CostStatusSchema.infer

export const ChannelCatalogCategoryMappingsLinksSchema = type({
  'disable?': LinksDisableChannelCatalogCategoryMappingLinkSchema,
  'reenable?': LinksReenableChannelCatalogCategoryMappingLinkSchema,
  self: LinksGetChannelCatalogCategoriesLinkSchema,
}).describe('The action you can do on the category mappings')

export type ChannelCatalogCategoryMappingsLinksSchema =
  typeof ChannelCatalogCategoryMappingsLinksSchema.infer

export const MappingStatusSchema = type("'required' | 'optional' | 'notConfigurable'")

export type MappingStatusSchema = typeof MappingStatusSchema.infer

export const ChannelCatalogCategoryConfigurationListSchema = type({
  channelCatalogCategoryConfigurations: type(ChannelCatalogCategoryConfigurationInfoSchema).array(),
  costStatus: CostStatusSchema,
  links: ChannelCatalogCategoryMappingsLinksSchema,
  mappingStatus: MappingStatusSchema,
})

export type ChannelCatalogCategoryConfigurationListSchema =
  typeof ChannelCatalogCategoryConfigurationListSchema.infer

export const ChannelCatalogColumnMappingListSchema = type(ChannelCatalogColumnMappingSchema)
  .array()
  .describe('The column mapping list between a channel and a catalog')

export type ChannelCatalogColumnMappingListSchema =
  typeof ChannelCatalogColumnMappingListSchema.infer

export const ChannelCatalogExportCacheInfoSchema = type({
  cacheStatus: type('string').describe('The cache status'),
  'expirationUtcDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The expiration UTC date of the cache'),
  'feedUrl?': type('string').describe('The feed url'),
  'lastContentChangeUtcDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The last content change UTC date'),
  'lastUpdateUtcDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The last update UTC date of the cache'),
})

export type ChannelCatalogExportCacheInfoSchema = typeof ChannelCatalogExportCacheInfoSchema.infer

export const LinksClearChannelCatalogExportationCacheLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksClearChannelCatalogExportationCacheLinkSchema =
  typeof LinksClearChannelCatalogExportationCacheLinkSchema.infer

export const ChannelCatalogExportCacheInfoResponseLinksSchema = type({
  'clear?': LinksClearChannelCatalogExportationCacheLinkSchema,
  self: LinksGetChannelCatalogExportationCacheInfoLinkSchema,
})

export type ChannelCatalogExportCacheInfoResponseLinksSchema =
  typeof ChannelCatalogExportCacheInfoResponseLinksSchema.infer

export const ChannelCatalogExportCacheInfoResponseSchema = type({
  cacheInfo: ChannelCatalogExportCacheInfoSchema,
  links: ChannelCatalogExportCacheInfoResponseLinksSchema,
})

export type ChannelCatalogExportCacheInfoResponseSchema =
  typeof ChannelCatalogExportCacheInfoResponseSchema.infer

export const ChannelCatalogExportationReportingSchema = type({
  'cacheStatus?': type('string').describe('The cache status during the exportation'),
  clientIpAddress: type('string').describe(
    'The IP address of the client who requests this exportation',
  ),
  clientUserAgent: type('string').describe(
    'The http header User-Agent sent by the client who requests this operation',
  ),
  'exportationDuration?': type('string')
    .and(/(00:1[5-9])|(00:[2-5][0-9])|(0[1-9]:[0-5][0-9])|(1[0-9]:[0-5][0-9])|(2[0-3]:[0-5][0-9])/)
    .describe("The exportation duration. \\\n'00:01:00' measn 1 minute.\n"),
  exportationUtcDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The exportation UTC date'),
  'exportedProductCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The exportated product count during this exportation'),
})

export type ChannelCatalogExportationReportingSchema =
  typeof ChannelCatalogExportationReportingSchema.infer

export const LinksGetChannelCatalogExportationHistoryLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetChannelCatalogExportationHistoryLinkSchema =
  typeof LinksGetChannelCatalogExportationHistoryLinkSchema.infer

export const ChannelCatalogExportationHistoryLinksSchema = type({
  'self?': LinksGetChannelCatalogExportationHistoryLinkSchema,
})

export type ChannelCatalogExportationHistoryLinksSchema =
  typeof ChannelCatalogExportationHistoryLinksSchema.infer

export const ChannelCatalogExportationHistorySchema = type({
  exportations: type(ChannelCatalogExportationReportingSchema).array(),
  links: ChannelCatalogExportationHistoryLinksSchema,
  'paginationResult?': BeezUPCommonPaginationResultSchema,
})

export type ChannelCatalogExportationHistorySchema =
  typeof ChannelCatalogExportationHistorySchema.infer

export const LinksAddChannelCatalogLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksAddChannelCatalogLinkSchema = typeof LinksAddChannelCatalogLinkSchema.infer

export const ExternalLinksCatalogGetBeezUPColumnsLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type ExternalLinksCatalogGetBeezUPColumnsLinkSchema =
  typeof ExternalLinksCatalogGetBeezUPColumnsLinkSchema.infer

export const LinksGetChannelCatalogFilterOperatorsLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetChannelCatalogFilterOperatorsLinkSchema =
  typeof LinksGetChannelCatalogFilterOperatorsLinkSchema.infer

export const LinksGetChannelCatalogsLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetChannelCatalogsLinkSchema = typeof LinksGetChannelCatalogsLinkSchema.infer

export const ChannelCatalogListLinksSchema = type({
  'add?': LinksAddChannelCatalogLinkSchema,
  'beezUPColumns?': ExternalLinksCatalogGetBeezUPColumnsLinkSchema,
  'filterOperators?': LinksGetChannelCatalogFilterOperatorsLinkSchema,
  'self?': LinksGetChannelCatalogsLinkSchema,
}).describe(
  'Indicates how global actions you can do like how to create a channel catalog, exclusion filter operators, etc...\n',
)

export type ChannelCatalogListLinksSchema = typeof ChannelCatalogListLinksSchema.infer

export const ChannelCatalogListLovLinksSchema = type({
  'channelCatalogExclusionFilterOperatorLov?': BeezUPCommonLOVLink3Schema,
  'channelCatalogExportCacheStatusLov?': BeezUPCommonLOVLink3Schema,
})

export type ChannelCatalogListLovLinksSchema = typeof ChannelCatalogListLovLinksSchema.infer

export const ChannelCatalogListSchema = type({
  'channelCatalogs?': type({ '[string]': ChannelCatalogSchema }).describe(
    'The channel catalog list. The key is the channel catalog identifier',
  ),
  'links?': ChannelCatalogListLinksSchema,
  'lovLinks?': ChannelCatalogListLovLinksSchema,
}).describe('This is the index of the channel catalog API')

export type ChannelCatalogListSchema = typeof ChannelCatalogListSchema.infer

export const ChannelCatalogMarketplacePropertyDiscriminatorTypeSchema = type(
  "'channelCatalogMarketplaceStringProperty' | 'channelCatalogMarketplaceIntegerProperty' | 'channelCatalogMarketplaceBooleanProperty' | 'channelCatalogMarketplaceNumberProperty'",
)

export type ChannelCatalogMarketplacePropertyDiscriminatorTypeSchema =
  typeof ChannelCatalogMarketplacePropertyDiscriminatorTypeSchema.infer

export const ChannelCatalogMarketplacePropertyNameSchema = type('string').describe(
  'Channel catalog marketplace property name',
)

export type ChannelCatalogMarketplacePropertyNameSchema =
  typeof ChannelCatalogMarketplacePropertyNameSchema.infer

export const TypeSchema = type("'string' | 'integer' | 'boolean' | 'number'").describe(
  'The Data Type',
)

export type TypeSchema = typeof TypeSchema.infer

export const ChannelCatalogMarketplacePropertySchema = type({
  'description?': type('string').describe('Indicate the description of the property'),
  discriminatorType: ChannelCatalogMarketplacePropertyDiscriminatorTypeSchema,
  'info?': BeezUPCommonInfoSummariesSchema,
  'lovLink?': BeezUPCommonLOVLink3Schema,
  'lovRequired?': type('boolean').describe(
    'Indicates if the property value must be in the list of value.',
  ),
  'maxItems?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  ).describe('Indicates the maximum item count of the property value'),
  'maxLength?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  ).describe('Indicates the maximum size of the property value'),
  'minItems?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  ).describe('Indicates the minimum item count of the property value.'),
  'minLength?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  ).describe('Indicates the minimum size of the property value'),
  name: ChannelCatalogMarketplacePropertyNameSchema,
  'offerIdRequired?': type('number.integer').describe(
    'Indicates the offer identifier required to configure this property.',
  ),
  'pattern?': type('string').describe(
    'Channel catalog marketplace setting value format validation regular expression',
  ),
  position: type('number.integer >= 1').describe(
    'Indicate the position of the property in the display group',
  ),
  readOnly: type('boolean').describe(
    'Indicate if the value cannot be changed. This is used for example for ebay token that should not be changed.',
  ),
  required: type('boolean').describe('Indicate if the property is required or not'),
  type: TypeSchema,
  visible: type('boolean').describe(
    'Indicates if this property should be displayed in the configuration page.',
  ),
}).describe('Model for fetching a channel catalog marketplace property')

export type ChannelCatalogMarketplacePropertySchema =
  typeof ChannelCatalogMarketplacePropertySchema.infer

export const ChannelCatalogMarketplaceBooleanPropertySchema = type(
  ChannelCatalogMarketplacePropertySchema,
).and(type({ 'default?': type('boolean').describe('Indicate the default values of the property') }))

export type ChannelCatalogMarketplaceBooleanPropertySchema =
  typeof ChannelCatalogMarketplaceBooleanPropertySchema.infer

export const ChannelCatalogMarketplaceSettingDiscriminatorTypeSchema = type(
  "'channelCatalogMarketplaceStringSetting' | 'channelCatalogMarketplaceIntegerSetting' | 'channelCatalogMarketplaceBooleanSetting' | 'channelCatalogMarketplaceNumberSetting'",
)

export type ChannelCatalogMarketplaceSettingDiscriminatorTypeSchema =
  typeof ChannelCatalogMarketplaceSettingDiscriminatorTypeSchema.infer

export const ChannelCatalogMarketplaceSettingSchema = type({
  discriminatorType: ChannelCatalogMarketplaceSettingDiscriminatorTypeSchema,
  name: ChannelCatalogMarketplacePropertyNameSchema,
}).describe('Model for fetching a channel catalog marketplace setting')

export type ChannelCatalogMarketplaceSettingSchema =
  typeof ChannelCatalogMarketplaceSettingSchema.infer

export const ChannelCatalogMarketplaceBooleanSettingSchema = type(
  ChannelCatalogMarketplaceSettingSchema,
).and(type({ 'value?': type('boolean').describe('Channel catalog marketplace property values') }))

export type ChannelCatalogMarketplaceBooleanSettingSchema =
  typeof ChannelCatalogMarketplaceBooleanSettingSchema.infer

export const ChannelCatalogMarketplaceIntegerPropertySchema = type(
  ChannelCatalogMarketplacePropertySchema,
).and(
  type({
    'default?': type('number.integer[]').describe('Indicate the default values of the property'),
  }),
)

export type ChannelCatalogMarketplaceIntegerPropertySchema =
  typeof ChannelCatalogMarketplaceIntegerPropertySchema.infer

export const ChannelCatalogMarketplaceIntegerSettingSchema = type(
  ChannelCatalogMarketplaceSettingSchema,
).and(
  type({
    'values?': type('number.integer[]').describe('Channel catalog marketplace property values'),
  }),
)

export type ChannelCatalogMarketplaceIntegerSettingSchema =
  typeof ChannelCatalogMarketplaceIntegerSettingSchema.infer

export const ChannelCatalogMarketplaceNumberPropertySchema = type(
  ChannelCatalogMarketplacePropertySchema,
).and(
  type({ 'default?': type('number[]').describe('Indicate the default values of the property') }),
)

export type ChannelCatalogMarketplaceNumberPropertySchema =
  typeof ChannelCatalogMarketplaceNumberPropertySchema.infer

export const ChannelCatalogMarketplaceNumberSettingSchema = type(
  ChannelCatalogMarketplaceSettingSchema,
).and(type({ 'values?': type('number[]').describe('Channel catalog marketplace property values') }))

export type ChannelCatalogMarketplaceNumberSettingSchema =
  typeof ChannelCatalogMarketplaceNumberSettingSchema.infer

export const ExternalLinksGetExternalConfigurationPageLinkSchema = BeezUPCommonLink3Schema

export type ExternalLinksGetExternalConfigurationPageLinkSchema =
  typeof ExternalLinksGetExternalConfigurationPageLinkSchema.infer

export const LinksGetChannelCatalogMarketplacePropertiesLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetChannelCatalogMarketplacePropertiesLinkSchema =
  typeof LinksGetChannelCatalogMarketplacePropertiesLinkSchema.infer

export const LinksGetChannelCatalogMarketplaceSettingsLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetChannelCatalogMarketplaceSettingsLinkSchema =
  typeof LinksGetChannelCatalogMarketplaceSettingsLinkSchema.infer

export const ChannelCatalogMarketplacePropertiesLinksSchema = type({
  'externalConfigurationPage?': ExternalLinksGetExternalConfigurationPageLinkSchema,
  self: LinksGetChannelCatalogMarketplacePropertiesLinkSchema,
  'settings?': LinksGetChannelCatalogMarketplaceSettingsLinkSchema,
})

export type ChannelCatalogMarketplacePropertiesLinksSchema =
  typeof ChannelCatalogMarketplacePropertiesLinksSchema.infer

export const ChannelCatalogMarketplacePropertyGroupSchema = type({
  name: type('string').describe('Indicate the code identifier of the group'),
  position: type('number.integer >= 1').describe('Indicate the position of the group'),
  properties: type(ChannelCatalogMarketplacePropertySchema).array(),
})

export type ChannelCatalogMarketplacePropertyGroupSchema =
  typeof ChannelCatalogMarketplacePropertyGroupSchema.infer

export const ChannelCatalogMarketplacePropertiesSchema = type({
  'info?': BeezUPCommonInfoSummariesSchema,
  links: ChannelCatalogMarketplacePropertiesLinksSchema,
  propertyGroups: type(ChannelCatalogMarketplacePropertyGroupSchema)
    .array()
    .describe('The groups settings with constraints'),
})

export type ChannelCatalogMarketplacePropertiesSchema =
  typeof ChannelCatalogMarketplacePropertiesSchema.infer

export const ChannelCatalogMarketplaceSettingArraySchema = type(
  ChannelCatalogMarketplaceSettingSchema,
).array()

export type ChannelCatalogMarketplaceSettingArraySchema =
  typeof ChannelCatalogMarketplaceSettingArraySchema.infer

export const LinksSetChannelCatalogMarketplaceSettingsLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksSetChannelCatalogMarketplaceSettingsLinkSchema =
  typeof LinksSetChannelCatalogMarketplaceSettingsLinkSchema.infer

export const ChannelCatalogMarketplaceSettingsLinksSchema = type({
  save: LinksSetChannelCatalogMarketplaceSettingsLinkSchema,
  self: LinksGetChannelCatalogMarketplaceSettingsLinkSchema,
})

export type ChannelCatalogMarketplaceSettingsLinksSchema =
  typeof ChannelCatalogMarketplaceSettingsLinksSchema.infer

export const ChannelCatalogMarketplaceSettingsSchema = type({
  links: ChannelCatalogMarketplaceSettingsLinksSchema,
  settings: type(ChannelCatalogMarketplaceSettingSchema).array(),
}).describe('The channel catalog marketplace settings')

export type ChannelCatalogMarketplaceSettingsSchema =
  typeof ChannelCatalogMarketplaceSettingsSchema.infer

export const ChannelCatalogMarketplaceStringPropertySchema = type(
  ChannelCatalogMarketplacePropertySchema,
).and(
  type({ 'default?': type('string[]').describe('Indicate the default values of the property') }),
)

export type ChannelCatalogMarketplaceStringPropertySchema =
  typeof ChannelCatalogMarketplaceStringPropertySchema.infer

export const ChannelCatalogMarketplaceStringSettingSchema = type(
  ChannelCatalogMarketplaceSettingSchema,
).and(type({ 'values?': type('string[]').describe('Channel catalog marketplace property values') }))

export type ChannelCatalogMarketplaceStringSettingSchema =
  typeof ChannelCatalogMarketplaceStringSettingSchema.infer

export const ChannelCatalogProductByChannelCatalogRequestSchema = type({
  channelCatalogIds: type(BeezUPCommonChannelCatalogIdSchema)
    .array()
    .describe('The list of channel catalog identifier'),
  productId: BeezUPCommonProductIdSchema,
  storeId: BeezUPCommonStoreIdSchema,
})

export type ChannelCatalogProductByChannelCatalogRequestSchema =
  typeof ChannelCatalogProductByChannelCatalogRequestSchema.infer

export const LinksDisableChannelCatalogProductLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksDisableChannelCatalogProductLinkSchema =
  typeof LinksDisableChannelCatalogProductLinkSchema.infer

export const LinksOverrideChannelCatalogProductValuesLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksOverrideChannelCatalogProductValuesLinkSchema =
  typeof LinksOverrideChannelCatalogProductValuesLinkSchema.infer

export const LinksReenableChannelCatalogProductLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksReenableChannelCatalogProductLinkSchema =
  typeof LinksReenableChannelCatalogProductLinkSchema.infer

export const LinksGetChannelCatalogProductInfoLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetChannelCatalogProductInfoLinkSchema =
  typeof LinksGetChannelCatalogProductInfoLinkSchema.infer

export const ChannelCatalogProductInfoLinksSchema = type({
  'disable?': LinksDisableChannelCatalogProductLinkSchema,
  override: LinksOverrideChannelCatalogProductValuesLinkSchema,
  'reenable?': LinksReenableChannelCatalogProductLinkSchema,
  self: LinksGetChannelCatalogProductInfoLinkSchema,
}).describe('Indicates the differents actions you can do on a channel product')

export type ChannelCatalogProductInfoLinksSchema = typeof ChannelCatalogProductInfoLinksSchema.infer

export const ProductOverrideWithCatalogValueSchema = type({
  'catalogValue?': type('string').describe('The catalog product value'),
  override: type('string').describe('The overridden product value'),
})

export type ProductOverrideWithCatalogValueSchema =
  typeof ProductOverrideWithCatalogValueSchema.infer

export const ProductOverridesWithCatalogValuesSchema = type({
  '[string]': ProductOverrideWithCatalogValueSchema,
}).describe('The key is the channel column identifier')

export type ProductOverridesWithCatalogValuesSchema =
  typeof ProductOverridesWithCatalogValuesSchema.infer

export const ChannelCatalogProductInfoSchema = type(BeezUPCommonProductBasicInfoSchema).and(
  type({
    disabled: type('boolean').describe('Indicates if the product has been disabled or not'),
    excluded: type('boolean').describe(
      'Indicates if the product has been excluded by a exclusion filter',
    ),
    'excludedBy?': type(ExclusionFilterNameSchema).array(),
    links: ChannelCatalogProductInfoLinksSchema,
    overrides: ProductOverridesWithCatalogValuesSchema,
    uncategorized: type('boolean').describe(
      "Indicates if the product's category has been NOT mapped to a channel category",
    ),
    productId: 'unknown',
    productExists: 'unknown',
  }).describe('The channel catalog product information'),
)

export type ChannelCatalogProductInfoSchema = typeof ChannelCatalogProductInfoSchema.infer

export const ChannelCatalogProductByChannelCatalogResponseSchema = type({
  'channelCatalogs?': type({ '[string]': ChannelCatalogProductInfoSchema }).describe(
    'The channel catalog product by channel catalog. The key is the channel catalog identifier',
  ),
})

export type ChannelCatalogProductByChannelCatalogResponseSchema =
  typeof ChannelCatalogProductByChannelCatalogResponseSchema.infer

export const ChannelCatalogProductFiltersSchema = type({
  'additionalProductFilters?': BeezUPCommonAdditionalProductFiltersSchema,
  'catalogEans?': type('string[]').describe('The catalog product EAN filter (multiple values)'),
  'catalogMpns?': type('string[]').describe('The catalog product MPN filter (multiple values)'),
  'catalogSkus?': type('string[]').describe('The catalog product SKU filter (multiple values)'),
  'channelEans?': type('string[]').describe('The channel product EAN filter (multiple values)'),
  'channelMpns?': type('string[]').describe('The channel product MPN filter (multiple values)'),
  'channelSkus?': type('string[]').describe('The channel product SKU filter (multiple values)'),
  'title?': type('string').describe('The product title filter'),
})

export type ChannelCatalogProductFiltersSchema = typeof ChannelCatalogProductFiltersSchema.infer

export const LinksExportChannelCatalogProductInfoListLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksExportChannelCatalogProductInfoListLinkSchema =
  typeof LinksExportChannelCatalogProductInfoListLinkSchema.infer

export const ChannelCatalogProductInfoListLinksSchema = type({
  'export?': LinksExportChannelCatalogProductInfoListLinkSchema,
  self: LinksGetChannelCatalogProductInfoListLinkSchema,
})

export type ChannelCatalogProductInfoListLinksSchema =
  typeof ChannelCatalogProductInfoListLinksSchema.infer

export const ChannelCatalogProductInfoListSchema = type({
  links: ChannelCatalogProductInfoListLinksSchema,
  paginationResult: BeezUPCommonPaginationResultSchema,
  productInfos: type(ChannelCatalogProductInfoSchema).array(),
}).describe('The channel catalog product info list')

export type ChannelCatalogProductInfoListSchema = typeof ChannelCatalogProductInfoListSchema.infer

export const ChannelCatalogProductsCountersSchema = type({
  'disabledProductCountExcludingUncategorized?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Disabled product count EXCLUDING uncategorized products on existing products.'),
  'disabledProductCountIncludingUncategorized?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Disabled product count INCLUDING uncategorized products on existing products.'),
  'excludedProductCountExcludingUncategorizedAndDisabled?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Excluded product count EXCLUDING uncategorized products AND disabled products on existing products.',
  ),
  'excludedProductCountIncludingUncategorizedAndDisabled?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Excluded product count INCLUDING uncategorized products AND disabled products on existing products.',
  ),
  'existingProductCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Imported product count currently in your catalog.'),
  'uncategorizedProductCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Product count WITHOUT category mapped on existing products.'),
}).describe('The channel catalog products counters. For each counter you will have a count.')

export type ChannelCatalogProductsCountersSchema = typeof ChannelCatalogProductsCountersSchema.infer

export const ChannelCategoryChannelCodeSchema = type('string').describe(
  'The channel category channel code identifier',
)

export type ChannelCategoryChannelCodeSchema = typeof ChannelCategoryChannelCodeSchema.infer

export const ChannelColumnDescriptionSchema = type('string').describe(
  'The channel column description',
)

export type ChannelColumnDescriptionSchema = typeof ChannelColumnDescriptionSchema.infer

export const ChannelColumnConfigurationSchema = type({
  'beezUPColumnName?': BeezUPCommonBeezUPColumnNameSchema,
  columnDataType: BeezUPCommonColumnDataTypeSchema,
  columnImportance: BeezUPCommonColumnImportanceSchema,
}).describe(
  'The channel column configuration. The BeezUP Column Name is optional. If the BeezUP column is mapped we will indicate the data type and column importance of the BeezUP column.',
)

export type ChannelColumnConfigurationSchema = typeof ChannelColumnConfigurationSchema.infer

export const ChannelColumnRestrictedValuesSchema = type({ '[string]': 'string' }).describe(
  'The restricted values. The key will be the restricted value identifier (format:guid) and the value will be the restriced value\n',
)

export type ChannelColumnRestrictedValuesSchema = typeof ChannelColumnRestrictedValuesSchema.infer

export const ChannelColumnShowInMappingSchema = type('boolean').describe(
  'Indicates if this column must shown in the mapping page or not',
)

export type ChannelColumnShowInMappingSchema = typeof ChannelColumnShowInMappingSchema.infer

export const ChannelCategoryColumnOverrideSchema = type({
  'channelColumnDescription?': ChannelColumnDescriptionSchema,
  channelColumnId: BeezUPCommonChannelColumnIdSchema,
  channelColumnName: BeezUPCommonChannelColumnNameSchema,
  configuration: ChannelColumnConfigurationSchema,
  'restrictedValues?': ChannelColumnRestrictedValuesSchema,
  showInMapping: ChannelColumnShowInMappingSchema,
})

export type ChannelCategoryColumnOverrideSchema = typeof ChannelCategoryColumnOverrideSchema.infer

export const ChannelCategoryColumnOverridesSchema = type({
  '[string]': ChannelCategoryColumnOverrideSchema,
}).describe('The channel category column overrides')

export type ChannelCategoryColumnOverridesSchema = typeof ChannelCategoryColumnOverridesSchema.infer

export const ChannelCategoryDefaultCostSchema = type('number').describe(
  'The default cost on this channel category',
)

export type ChannelCategoryDefaultCostSchema = typeof ChannelCategoryDefaultCostSchema.infer

export const ChannelCategoryLevelSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 9',
).describe('The channel category level starting from 1')

export type ChannelCategoryLevelSchema = typeof ChannelCategoryLevelSchema.infer

export const ChannelCategorySchema = type({
  'channelCategoryChannelCode?': ChannelCategoryChannelCodeSchema,
  'channelCategoryColumnOverrides?': ChannelCategoryColumnOverridesSchema,
  'channelCategoryDefaultCost?': ChannelCategoryDefaultCostSchema,
  channelCategoryId: BeezUPCommonChannelCategoryIdSchema,
  channelCategoryLevel: ChannelCategoryLevelSchema,
  channelCategoryPath: BeezUPCommonChannelCategoryPathSchema,
}).describe('The channel category')

export type ChannelCategorySchema = typeof ChannelCategorySchema.infer

export const ChannelColumnSchema = type({
  'channelColumnDescription?': ChannelColumnDescriptionSchema,
  channelColumnId: BeezUPCommonChannelColumnIdSchema,
  channelColumnName: BeezUPCommonChannelColumnNameSchema,
  configuration: ChannelColumnConfigurationSchema,
  position: type('number.integer').describe('The position of the column starting from 1'),
  'restrictedValues?': ChannelColumnRestrictedValuesSchema,
  showInMapping: ChannelColumnShowInMappingSchema,
}).describe('The channel column')

export type ChannelColumnSchema = typeof ChannelColumnSchema.infer

export const ChannelFirstLevelCategorySchema = type({
  'channelCategoryChannelCode?': ChannelCategoryChannelCodeSchema,
  'channelCategoryColumnOverrides?': ChannelCategoryColumnOverridesSchema,
  'channelCategoryDefaultCost?': ChannelCategoryDefaultCostSchema,
  channelCategoryId: BeezUPCommonChannelCategoryIdSchema,
  channelCategoryLevel: ChannelCategoryLevelSchema,
  channelCategoryName: type('string').describe('The channel category name'),
  'subCategories?': type(ChannelCategorySchema).array(),
}).describe('The first level category with his sub categories')

export type ChannelFirstLevelCategorySchema = typeof ChannelFirstLevelCategorySchema.infer

export const LinksGetChannelInfoLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetChannelInfoLinkSchema = typeof LinksGetChannelInfoLinkSchema.infer

export const ChannelHeaderLinksSchema = type({ 'self?': LinksGetChannelInfoLinkSchema }).describe(
  'The links related to an available channel',
)

export type ChannelHeaderLinksSchema = typeof ChannelHeaderLinksSchema.infer

export const ChannelHeaderSchema = type({
  channelId: BeezUPCommonChannelIdSchema,
  channelLogoUrl: BeezUPCommonHttpUrlSchema,
  channelName: BeezUPCommonChannelNameSchema,
  links: ChannelHeaderLinksSchema,
  types: type('string[]').describe('The type list related to a channel'),
}).describe('The available channel')

export type ChannelHeaderSchema = typeof ChannelHeaderSchema.infer

export const ChannelInfoSchema = type({
  'beezUPOffer?': type('string').describe('Indicate the BeezUP offer'),
  'channelDescription?': type('string').describe('Indicae a description to the channel'),
  channelId: BeezUPCommonChannelIdSchema,
  'channelLogoUrl?': BeezUPCommonHttpUrlSchema,
  channelName: BeezUPCommonChannelNameSchema,
  'details?': type({
    'businessModel?': type('string').describe('The business model of the channel'),
    'category?': type('string').describe('The channel category'),
    'channelType?': type('string').describe('The channel type'),
    'costs?': type('string').describe("The cost's description of the channel"),
    'homeUrl?': type('string.url').describe('The home url of the channel'),
    'subscriptionLink?': type('string').describe('The subscription link to the channel'),
    'trackingType?': type('string').describe('The tracking type'),
  }),
  'keyNumbers?': type({
    'categories?': type('string').describe('The estimated category count of the channel'),
    'products?': type('string').describe('The estimated product count of the channel'),
    'stores?': type('string').describe('The estimated store count of the channel'),
    'viewsPerMonth?': type('string').describe('The estimated view count per month of the channel'),
  }),
  'salesContact?': type({
    'email?': type('string.email').describe('Indicate the sales contact email'),
    'name?': type('string').describe('Indicate the BeezUP offer'),
    'phoneNumber?': type('string').describe('The sales contact phone number'),
  }),
  'technicalContact?': type({
    'email?': type('string').describe('The technical contact email'),
    'name?': type('string').describe('The technical contact name'),
    'phoneNumber?': type('string').describe('The technical contact phone number'),
  }),
})

export type ChannelInfoSchema = typeof ChannelInfoSchema.infer

export const ChannelRootCategorySchema = type({
  firstLevelCategories: type(ChannelFirstLevelCategorySchema).array(),
}).describe('Get channel first level category list')

export type ChannelRootCategorySchema = typeof ChannelRootCategorySchema.infer

export const ClearMerchantOrderInfoListRequestSchema = type({
  orders: type(type(OrderIdentifierSchema).array())
    .and(type('1 <= unknown[] <= 100'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
})

export type ClearMerchantOrderInfoListRequestSchema =
  typeof ClearMerchantOrderInfoListRequestSchema.infer

export const ClickIncludedAndAdditionalClickPriceSchema = type({
  'additionalClickPrice?': type('number').describe('The additional click price'),
  'clickIncluded?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The click included',
  ),
})

export type ClickIncludedAndAdditionalClickPriceSchema =
  typeof ClickIncludedAndAdditionalClickPriceSchema.infer

export const ClickIncludedAndVariablePriceSchema = type({
  'clickIncluded?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Click included',
  ),
  'variablePrice?': type('number').describe('The pricing applied for this range'),
})

export type ClickIncludedAndVariablePriceSchema = typeof ClickIncludedAndVariablePriceSchema.infer

export const ProductValuesSchema = type({ '[string]': 'string' }).describe(
  'The key is the column identifier',
)

export type ProductValuesSchema = typeof ProductValuesSchema.infer

export const ComputeExpressionRequestSchema = type({
  encryptedExpression: EncryptedExpressionSchema,
  productValues: ProductValuesSchema,
}).describe('The request message to compute an expression based on the provided product values')

export type ComputeExpressionRequestSchema = typeof ComputeExpressionRequestSchema.infer

export const ConfigureAutoImportIntervalRequestSchema = type({
  interval: type('string')
    .and(/(00:1[5-9])|(00:[2-5][0-9])|(0[1-9]:[0-5][0-9])|(1[0-9]:[0-5][0-9])|(2[0-3]:[0-5][0-9])/)
    .describe('Indicate the interval in time span. (i.e. "04:00:00" for every 4 hours)'),
}).describe('The message request to configure the auto import interval')

export type ConfigureAutoImportIntervalRequestSchema =
  typeof ConfigureAutoImportIntervalRequestSchema.infer

export const ConfigureAutomaticTransitionRequestSchema = type({
  automaticTransitions: type(AutomaticTransitionSchema).array(),
})

export type ConfigureAutomaticTransitionRequestSchema =
  typeof ConfigureAutomaticTransitionRequestSchema.infer

export const ConfigureCatalogColumnCatalogRequestSchema = type({
  catalogColumn: CatalogColumnSchema,
}).describe('The request to configure a catalog column')

export type ConfigureCatalogColumnCatalogRequestSchema =
  typeof ConfigureCatalogColumnCatalogRequestSchema.infer

export const ConfigureCategoryRequestSchema = type({
  channelCatalogCategories: type(ChannelCatalogCategoryConfigurationSchema).array(),
  overrideSubCategoryMappings: type('boolean').describe(
    'Great feature! In case of mapping to parent channel category, you can ask to override the mapping of all sub channel category to this catalog category path',
  ),
}).describe(
  'The request message to make a mapping between catalog category path and a channel category path',
)

export type ConfigureCategoryRequestSchema = typeof ConfigureCategoryRequestSchema.infer

export const ConsumptionAvailabilityStatusSchema = type(
  "'Available' | 'Degraded' | 'Unavailable'",
).describe('The subscription consumption status')

export type ConsumptionAvailabilityStatusSchema = typeof ConsumptionAvailabilityStatusSchema.infer

export const ContractBillingPeriodInfoSchema = type({
  'amountBillingPeriodDiscount?': type('number').describe(
    'The amount discounted related to the billing period',
  ),
  'billingPeriodInMonth?': BillingPeriodInMonthSchema,
  'billingPeriodPercentDiscount?': type('number').describe(
    'The discount percent related to the billing period',
  ),
}).describe('Describe the billing period information related to the offer.')

export type ContractBillingPeriodInfoSchema = typeof ContractBillingPeriodInfoSchema.infer

export const ContractBonusInfoSchema = type({ bonuses: type(BonusInfoSchema).array() }).describe(
  'Describe the bonus information related to your current contract.',
)

export type ContractBonusInfoSchema = typeof ContractBonusInfoSchema.infer

export const ContractClickInfoSchema = type({
  'additionalClickPrice?': type('number').describe('The addition click price in the offer'),
  'clickIncluded?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The click included in the offer',
  ),
  'initialOfferClickIncluded?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The click included in your current contract'),
}).describe('Describe the click information related to the offer.')

export type ContractClickInfoSchema = typeof ContractClickInfoSchema.infer

export const CouponOfferCodeSchema = type(
  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
).describe('Your special coupon offer identifier')

export type CouponOfferCodeSchema = typeof CouponOfferCodeSchema.infer

export const PaymentMethodSchema = type(
  "'Transfer' | 'Debit' | 'Paypal' | 'Check' | 'CreditNote' | 'Loss' | 'OnlinePayment'",
).describe('Payment method')

export type PaymentMethodSchema = typeof PaymentMethodSchema.infer

export const FixedAndVariableClickModelInfoSchema = type({
  clickIncludedAndAdditionalClickPrices: type(ClickIncludedAndAdditionalClickPriceSchema).array(),
}).describe('Internal usage: Old offer type. Describe the fix and variable model information')

export type FixedAndVariableClickModelInfoSchema = typeof FixedAndVariableClickModelInfoSchema.infer

export const OfferIdSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
).describe('The offer id based on /offers. Not a free offer of course.')

export type OfferIdSchema = typeof OfferIdSchema.infer

export const VariableModelInfoSchema = type({
  clickIncludedAndVariablePrices: type(ClickIncludedAndVariablePriceSchema)
    .array()
    .describe('Click included with variable pricing information'),
  overflowClickCount: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The overflow click count',
  ),
  overflowClickPrice: type('number').describe('The overflow click price'),
}).describe('Internal usage: Old offer type. Describe the fix and variable model information')

export type VariableModelInfoSchema = typeof VariableModelInfoSchema.infer

export const ContractCommitmentInfoSchema = type({
  'commercialCreatorUserId?': type(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  ).describe('The commercial that is responsible of the creation of your account'),
  'commercialUserId?': type(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  ).describe('Your current commercial user id'),
  'commitmentCalculatedFinishDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The commitment end date related to the offer'),
  'commitmentPeriodInMonth?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The commitment period in month related to the offer'),
  'contractType?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Internal usage: Old offer type. Your contract type',
  ),
  'couponOfferCode?': CouponOfferCodeSchema,
  'currentContractId?': type(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  ).describe('Your current contract id'),
  'currentContractTerminationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The current contract termination date'),
  'currentCustomerPaymentMethod?': PaymentMethodSchema,
  'fixedAndVariableClickInfo?': FixedAndVariableClickModelInfoSchema,
  'isCustomerWantsToTerminateHisContract?': type('boolean').describe(
    "If true, this means you want to leave us and that's sad... :'-(",
  ),
  'isModelMustBeTransmittedInNewContract?': type('boolean').describe(
    'Internal usage: Old offer type. Is the current contract model needs to be converted into a new contract type',
  ),
  'minBillingPeriodInMonths?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The minimum billing period in month authorized for this offer.'),
  'model?': type('string').describe('Interal usage: Old offer type. The model description'),
  'newContractStartDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start date related to the offer'),
  'offerId?': OfferIdSchema,
  'offerName?': type('string').describe('The offer Name'),
  'paymentDelayInDays?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The payment delay in days related to the offer'),
  'paymentMethodAuthorized?': PaymentMethodSchema,
  'requestedPaymentMethod?': PaymentMethodSchema,
  'trialPeriodFinishDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The trial period end date related to the offer'),
  'trialPeriodInMonth?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The trial period in month related to the offer'),
  'variableModelInfo?': VariableModelInfoSchema,
}).describe('Describe the commitment information related to the offer.')

export type ContractCommitmentInfoSchema = typeof ContractCommitmentInfoSchema.infer

export const PromotionalCodeValiditySchema = type(
  "'None' | 'Valid' | 'Invalid' | 'ExpiredOrInactive'",
).describe('Indicate the validaty of the discount')

export type PromotionalCodeValiditySchema = typeof PromotionalCodeValiditySchema.infer

export const ContractDiscountInfoSchema = type({
  'amountCodePromoDiscount?': type('number').describe('The discount amount'),
  'amountCodePromoDiscountPerMonth?': type('number').describe('The amount discounted per month'),
  'couponDiscountCode?': type('string').describe('The discount code'),
  'couponDiscountId?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Internal use: The discount id'),
  'customerHasActualDiscount?': type('boolean').describe(
    'Do you have currently a discount on your contract ?',
  ),
  'discountDurationInMonth?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Duration of the discount in month'),
  'isCouponDiscountLinkedToCouponOffer?': type('boolean').describe(
    'Is this discount is related to a coupon offer',
  ),
  'percentDiscount?': type('number').describe('Percentage of the discount'),
  'promotionalCodeValidity?': PromotionalCodeValiditySchema,
}).describe('Describe the discount information related to the offer.')

export type ContractDiscountInfoSchema = typeof ContractDiscountInfoSchema.infer

export const ContractIdSchema = type(
  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
).describe('Your contract identifier')

export type ContractIdSchema = typeof ContractIdSchema.infer

export const StoreCountSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
).describe('The store count you want to have in your contract.')

export type StoreCountSchema = typeof StoreCountSchema.infer

export const ContractInfoSchema = type({
  'additionalClickPrice?': type('number').describe('Additional click price'),
  'billingPeriodInMonth?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The billing period in month'),
  'billingPeriodPercentDiscount?': type('number').describe(
    'The percent discount related to the billing period',
  ),
  'clickIncluded?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The click included',
  ),
  'commitmentCalculatedFinishUtcDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The calculated end date of commitment'),
  'commitmentPeriodInMonth?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The commitment period in month'),
  'contractId?': ContractIdSchema,
  'currencyCode?': BeezUPCommonCurrencyCodeSchema,
  'discountDurationInMonth?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The discount duration in month'),
  'discountEndUtcDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The end of your discount'),
  'fixedAndVariableClickInfo?': FixedAndVariableClickModelInfoSchema,
  'fixedPrice?': type('number').describe('The fixed price of your contract'),
  'ipUserCreation?': type('string').describe('The IP of the user who creates the contract'),
  'ipUserModification?': type('string').describe('The IP of the user who modified the contract'),
  'isCommitmentRenewalAutomatically?': type('boolean').describe(
    'Is commitment is automatically renewed',
  ),
  'isModifiableContract?': type('boolean').describe('Is the contract is modifiable ?'),
  'offerId?': OfferIdSchema,
  'offerName?': type('string').describe('The offer name based on /offers'),
  'percentDiscount?': type('number').describe('The percent of the discount'),
  'startUtcDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start date of your contract'),
  'storeCount?': StoreCountSchema,
  'trialPeriodInMonth?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The trial period in month'),
  'variableModelInfo?': VariableModelInfoSchema,
}).describe('Describe the conditions of a contract')

export type ContractInfoSchema = typeof ContractInfoSchema.infer

export const ContractMoneyInfoSchema = type({
  'amountExcludingTaxesAndExcludingCodePromoDiscountIncludingBillingPeriodDiscount?': type(
    'number',
  ).describe(
    'The amount excluding taxes and excluding code promo discount including billing period discount.',
  ),
  'amountExcludingTaxesAndExcludingDiscounts?': type('number').describe(
    'The amount excluding taxes and excluding discounts.',
  ),
  'amountExcludingTaxesIncludingDiscounts?': type('number').describe(
    'The amount excluding taxes including discounts.',
  ),
  'amountExcludingTaxesIncludingDiscountsPerMonth?': type('number').describe(
    'The amount excluding taxes including discounts per month.',
  ),
  'amountIncludingTaxesExcludingDiscountIncludingBillingPeriodDiscount?': type('number').describe(
    'The amount including taxes excluding discount including billing period discount.',
  ),
  'amountIncludingTaxesIncludingDiscounts?': type('number').describe(
    'The amount including taxes including discounts.',
  ),
  'amountTaxesExcludingDiscountIncludingBillingPeriodDiscount?': type('number').describe(
    'The taxes excluding discount including billing period discount.',
  ),
  'amountTaxesIncludingDiscounts?': type('number').describe('Taxes including discounts.'),
  'currencyCode?': BeezUPCommonCurrencyCodeSchema,
  'initialOfferFixedPrice?': type('number').describe('The initial offer fixed price.'),
  'vatPercent?': type('number').describe('The VAT percent.'),
}).describe('Describe the pricing information related to the offer.')

export type ContractMoneyInfoSchema = typeof ContractMoneyInfoSchema.infer

export const ContractStoreInfoSchema = type({
  'additionalStorePrice?': type('number').describe('The additional store price.'),
  'maxStoreCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum store count related to the offer.',
  ),
  'minStoreCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The minimum store count related to the offer.',
  ),
  'ownedStoreCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The owned store count.',
  ),
  'storeCount?': StoreCountSchema,
  'storeIncluded?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The store count included in the offer.',
  ),
}).describe('Describe the store information related to the offer.')

export type ContractStoreInfoSchema = typeof ContractStoreInfoSchema.infer

export const ContractTerminationReasonSchema = type('string').describe(
  'The termination reason, if your current contract is scheduled to be terminated.',
)

export type ContractTerminationReasonSchema = typeof ContractTerminationReasonSchema.infer

export const ContractTerminationReasonTypeSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647',
).describe(
  'The contract termination reason type identifier, if your current contract is scheduled to be terminated. The value is based on the list of values /user/lov/ContractTerminationReason',
)

export type ContractTerminationReasonTypeSchema = typeof ContractTerminationReasonTypeSchema.infer

export const LinksTerminateCurrentContractLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksTerminateCurrentContractLinkSchema =
  typeof LinksTerminateCurrentContractLinkSchema.infer

export const LinksReactivateCurrentContractLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksReactivateCurrentContractLinkSchema =
  typeof LinksReactivateCurrentContractLinkSchema.infer

export const CurrentContractInfoLinksSchema = type({
  'disable?': LinksTerminateCurrentContractLinkSchema,
  'reenable?': LinksReactivateCurrentContractLinkSchema,
})

export type CurrentContractInfoLinksSchema = typeof CurrentContractInfoLinksSchema.infer

export const CurrentContractInfoSchema = type(ContractInfoSchema).and(
  type({ links: CurrentContractInfoLinksSchema }).describe(
    'Get the conditions of your current contract',
  ),
)

export type CurrentContractInfoSchema = typeof CurrentContractInfoSchema.infer

export const LinksCreateContractLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksCreateContractLinkSchema = typeof LinksCreateContractLinkSchema.infer

export const LinksGetContractsLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetContractsLinkSchema = typeof LinksGetContractsLinkSchema.infer

export const ContractsLinksSchema = type({
  'create?': LinksCreateContractLinkSchema,
  'self?': LinksGetContractsLinkSchema,
})

export type ContractsLinksSchema = typeof ContractsLinksSchema.infer

export const LinksDeleteNextContractLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksDeleteNextContractLinkSchema = typeof LinksDeleteNextContractLinkSchema.infer

export const NextContractInfoLinksSchema = type({ 'delete?': LinksDeleteNextContractLinkSchema })

export type NextContractInfoLinksSchema = typeof NextContractInfoLinksSchema.infer

export const NextContractInfoSchema = type(ContractInfoSchema).and(
  type({ links: NextContractInfoLinksSchema }).describe('Get the conditions of your next contract'),
)

export type NextContractInfoSchema = typeof NextContractInfoSchema.infer

export const ContractsSchema = type({
  'current?': CurrentContractInfoSchema,
  links: ContractsLinksSchema,
  'next?': NextContractInfoSchema,
})

export type ContractsSchema = typeof ContractsSchema.infer

export const CopyOptimisationRequestSchema = type({
  channelIdSource: BeezUPCommonChannelIdSchema,
  channelIdTarget: BeezUPCommonChannelIdSchema,
  keepExistingOptimisation: type('boolean').describe(
    'If true the existing optimisation will be kept',
  ),
}).describe('Copy the optimisation between 2 channels')

export type CopyOptimisationRequestSchema = typeof CopyOptimisationRequestSchema.infer

export const CopyOptimisationResponseSchema = type({
  catalogProductCount: type('number.integer').describe('The catalog product count'),
  channel: BeezUPCommonChannelBasicInfoSchema,
  enabledProductCount: type('number.integer').describe('The enabled product count'),
}).describe('Products optimisatisation copied')

export type CopyOptimisationResponseSchema = typeof CopyOptimisationResponseSchema.infer

export const CouponDiscountCodeSchema = type('string').describe('The coupon discount code')

export type CouponDiscountCodeSchema = typeof CouponDiscountCodeSchema.infer

export const OfferRequestSchema = type({
  billingPeriodInMonth: BillingPeriodInMonthSchema,
  'couponDiscountCode?': CouponDiscountCodeSchema,
  'couponOfferCode?': CouponOfferCodeSchema,
  offerId: OfferIdSchema,
  storeCount: StoreCountSchema,
})

export type OfferRequestSchema = typeof OfferRequestSchema.infer

export const CreateContractSchema = OfferRequestSchema

export type CreateContractSchema = typeof CreateContractSchema.infer

export const CreateContractResponseLinksSchema = type({
  'contracts?': LinksGetContractsLinkSchema,
  'self?': LinksCreateContractLinkSchema,
})

export type CreateContractResponseLinksSchema = typeof CreateContractResponseLinksSchema.infer

export const CreateContractResponseSchema = type({
  'info?': BeezUPCommonInfoSummariesSchema,
  'links?': CreateContractResponseLinksSchema,
})

export type CreateContractResponseSchema = typeof CreateContractResponseSchema.infer

export const CreateCustomColumnRequestSchema = type({
  displayGroupName: DisplayGroupNameSchema,
  encryptedBlocklyExpression: EncryptedBlocklyExpressionSchema,
  encryptedExpression: EncryptedExpressionSchema,
  userColumnName: UserColumNameSchema,
}).describe('The request message to create a custom column')

export type CreateCustomColumnRequestSchema = typeof CreateCustomColumnRequestSchema.infer

export const OptimisationActionNameSchema =
  type("'reenable' | 'disable'").describe('The optimisation action')

export type OptimisationActionNameSchema = typeof OptimisationActionNameSchema.infer

export const CreateRuleRequestSchema = type({
  'endUtcDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The end validity utc date of the rule'),
  optimisationActionName: OptimisationActionNameSchema,
  reportFilterId: type(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  ).describe('The report filter to use for the rule'),
  ruleName: type('string').describe('The name of the rule'),
  'startUtcDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start validity utc date of the rule'),
})

export type CreateRuleRequestSchema = typeof CreateRuleRequestSchema.infer

export const StoreCountryIsoCodeAlpha3Schema = type('string').describe(
  'The country iso code alpha 3 based on the list of values /user/lov/StoreCountry',
)

export type StoreCountryIsoCodeAlpha3Schema = typeof StoreCountryIsoCodeAlpha3Schema.infer

export const StoreNameSchema = type('string').describe('The store name. Must be unique.')

export type StoreNameSchema = typeof StoreNameSchema.infer

export const StoreSectorSchema = type('string').describe(
  "The store's sector based on the list of values /user/lov/ParamSector",
)

export type StoreSectorSchema = typeof StoreSectorSchema.infer

export const StoreSectorsSchema = type(StoreSectorSchema)
  .array()
  .describe("The store's sectors based on the list of values /user/lov/ParamSector")

export type StoreSectorsSchema = typeof StoreSectorsSchema.infer

export const StoreUrlSchema = type('string')
  .and(/^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/)
  .describe('The url of your store')

export type StoreUrlSchema = typeof StoreUrlSchema.infer

export const CreateStoreRequestSchema = type({
  countryIsoCodeAlpha3: StoreCountryIsoCodeAlpha3Schema,
  'id?': BeezUPCommonStoreIdSchema,
  name: StoreNameSchema,
  sectors: StoreSectorsSchema,
  url: StoreUrlSchema,
}).describe(
  'The request to create a store. The store identifier is optional, if null it will be automatically computed.',
)

export type CreateStoreRequestSchema = typeof CreateStoreRequestSchema.infer

export const SubscriptionMerchantApplicationNameSchema = type('string').describe(
  'The name of your application',
)

export type SubscriptionMerchantApplicationNameSchema =
  typeof SubscriptionMerchantApplicationNameSchema.infer

export const SubscriptionMerchantApplicationVersionSchema = type('string').describe(
  'The version of your application',
)

export type SubscriptionMerchantApplicationVersionSchema =
  typeof SubscriptionMerchantApplicationVersionSchema.infer

export const EmailSchema = type('string.email')
  .and(/^(.+)@(.+)$/)
  .describe('The email')

export type EmailSchema = typeof EmailSchema.infer

export const SubscriptionNameSchema = type('string').describe(
  'The subscription name you want to use',
)

export type SubscriptionNameSchema = typeof SubscriptionNameSchema.infer

export const HttpUrlSchema = type('string')
  .and(/^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/)
  .describe(
    'The URL <a href="https://en.wikipedia.org/wiki/URL">https://en.wikipedia.org/wiki/URL</a>',
  )

export type HttpUrlSchema = typeof HttpUrlSchema.infer

export const CreateSubscriptionRequestSchema = type({
  merchantApplicationName: SubscriptionMerchantApplicationNameSchema,
  merchantApplicationVersion: SubscriptionMerchantApplicationVersionSchema,
  'merchantEmailAlert?': EmailSchema,
  name: SubscriptionNameSchema,
  targetUrl: HttpUrlSchema,
})

export type CreateSubscriptionRequestSchema = typeof CreateSubscriptionRequestSchema.infer

export const ExpirationMonthSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 12',
).describe('Expiration Month')

export type ExpirationMonthSchema = typeof ExpirationMonthSchema.infer

export const ExpirationYearSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 2017 & number.integer <= 9000',
).describe('Expiration Year')

export type ExpirationYearSchema = typeof ExpirationYearSchema.infer

export const CreditCardInfoSchema = type({
  cardNumber: CardNumberSchema,
  cardVerificationCode: CardVerificationCodeSchema,
  expirationMonth: ExpirationMonthSchema,
  expirationYear: ExpirationYearSchema,
})

export type CreditCardInfoSchema = typeof CreditCardInfoSchema.infer

export const CreditCardInfoWithCardTypeSchema = type({
  cardNumber: CardNumberSchema,
  cardType: type('string').describe('Your credit card type. Example: VISA, MasterCard, etc...'),
  expirationMonth: ExpirationMonthSchema,
  expirationYear: ExpirationYearSchema,
})

export type CreditCardInfoWithCardTypeSchema = typeof CreditCardInfoWithCardTypeSchema.infer

export const CreditCardInfoResponseLinksSchema = type({
  saveCreditCardInfo: LinksSaveCreditCardInfoLinkSchema,
  self: LinksGetCreditCardInfoLinkSchema,
}).describe('The different actions you can make on this offer')

export type CreditCardInfoResponseLinksSchema = typeof CreditCardInfoResponseLinksSchema.infer

export const CreditCardInfoResponseSchema = type({
  'creditCardInfo?': CreditCardInfoWithCardTypeSchema,
  currentPaymentMethod: PaymentMethodSchema,
  'info?': BeezUPCommonInfoSummariesSchema,
  links: CreditCardInfoResponseLinksSchema,
})

export type CreditCardInfoResponseSchema = typeof CreditCardInfoResponseSchema.infer

export const CultureNameSchema = type('string').describe(
  'If the error is translated, the culture name will be indicated',
)

export type CultureNameSchema = typeof CultureNameSchema.infer

export const CurrencyCodeSchema = type('string')
  .and(/^[A-Z]{3}$/)
  .describe('The currency code <a href="https://en.wikipedia.org/wiki/ISO_4217">(ISO 4217)</a>\n')

export type CurrencyCodeSchema = typeof CurrencyCodeSchema.infer

export const LinksCatalogDeleteCustomColumnLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksCatalogDeleteCustomColumnLinkSchema =
  typeof LinksCatalogDeleteCustomColumnLinkSchema.infer

export const LinksCatalogGetCustomColumnExpressionLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksCatalogGetCustomColumnExpressionLinkSchema =
  typeof LinksCatalogGetCustomColumnExpressionLinkSchema.infer

export const LinksCatalogChangeCustomColumnUserNameLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksCatalogChangeCustomColumnUserNameLinkSchema =
  typeof LinksCatalogChangeCustomColumnUserNameLinkSchema.infer

export const LinksCatalogSaveCustomColumnLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksCatalogSaveCustomColumnLinkSchema =
  typeof LinksCatalogSaveCustomColumnLinkSchema.infer

export const LinksCatalogChangeCustomColumnExpressionLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksCatalogChangeCustomColumnExpressionLinkSchema =
  typeof LinksCatalogChangeCustomColumnExpressionLinkSchema.infer

export const CustomColumnLinksSchema = type({
  delete: LinksCatalogDeleteCustomColumnLinkSchema,
  expression: LinksCatalogGetCustomColumnExpressionLinkSchema,
  rename: LinksCatalogChangeCustomColumnUserNameLinkSchema,
  save: LinksCatalogSaveCustomColumnLinkSchema,
  saveExpression: LinksCatalogChangeCustomColumnExpressionLinkSchema,
})

export type CustomColumnLinksSchema = typeof CustomColumnLinksSchema.infer

export const CustomColumnSchema = type({
  'catalogColumnDependencies?': type(CatalogColumnNameSchema).array(),
  configuration: ColumnConfigurationSchema,
  id: ColumnIdSchema,
  links: CustomColumnLinksSchema,
  userColumName: UserColumNameSchema,
}).describe('The custom column configuration')

export type CustomColumnSchema = typeof CustomColumnSchema.infer

export const CustomColumnListLinksSchema = type({
  'add?': LinksCatalogSaveCustomColumnLinkSchema,
  self: LinksCatalogGetCustomColumnsLinkSchema,
})

export type CustomColumnListLinksSchema = typeof CustomColumnListLinksSchema.infer

export const CustomColumnListSchema = type({
  customColumns: type(CustomColumnSchema).array(),
  links: CustomColumnListLinksSchema,
})

export type CustomColumnListSchema = typeof CustomColumnListSchema.infer

export const LinksGetFriendInfoLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetFriendInfoLinkSchema = typeof LinksGetFriendInfoLinkSchema.infer

export const LinksGetOfferLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetOfferLinkSchema = typeof LinksGetOfferLinkSchema.infer

export const LinksGetInvoicesLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetInvoicesLinkSchema = typeof LinksGetInvoicesLinkSchema.infer

export const LinksLogoutLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksLogoutLinkSchema = typeof LinksLogoutLinkSchema.infer

export const LinksGetCustomerIndexLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetCustomerIndexLinkSchema = typeof LinksGetCustomerIndexLinkSchema.infer

export const LinksGetStandardOffersLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetStandardOffersLinkSchema = typeof LinksGetStandardOffersLinkSchema.infer

export const LinksGetStoresLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetStoresLinkSchema = typeof LinksGetStoresLinkSchema.infer

export const CustomerIndexLinksSchema = type({
  accountInfo: LinksGetUserAccountInfoLinkSchema,
  billingPeriods: LinksGetBillingPeriodsLinkSchema,
  'contracts?': LinksGetContractsLinkSchema,
  friendInfo: LinksGetFriendInfoLinkSchema,
  'getOffer?': LinksGetOfferLinkSchema,
  'invoices?': LinksGetInvoicesLinkSchema,
  'logout?': LinksLogoutLinkSchema,
  self: LinksGetCustomerIndexLinkSchema,
  standardOffers: LinksGetStandardOffersLinkSchema,
  'stores?': LinksGetStoresLinkSchema,
}).describe('Gives you want you can do on this API')

export type CustomerIndexLinksSchema = typeof CustomerIndexLinksSchema.infer

export const CustomerIndexLovLinksSchema = type({
  'activeOfferLov?': BeezUPCommonLOVLink3Schema,
  'beezUPTimeZoneLov?': BeezUPCommonLOVLink3Schema,
  'contractTerminationReasonLov?': BeezUPCommonLOVLink3Schema,
  'countryLov?': BeezUPCommonLOVLink3Schema,
  'customerStatusLov?': BeezUPCommonLOVLink3Schema,
  'invoicePaymentStatusLov?': BeezUPCommonLOVLink3Schema,
  'offerLov?': BeezUPCommonLOVLink3Schema,
  'storeCountryLov?': BeezUPCommonLOVLink3Schema,
  'storeSectorLov?': BeezUPCommonLOVLink3Schema,
})

export type CustomerIndexLovLinksSchema = typeof CustomerIndexLovLinksSchema.infer

export const CustomerIndexSchema = type({
  links: CustomerIndexLinksSchema,
  lovLinks: CustomerIndexLovLinksSchema,
}).describe('The index of the customer API')

export type CustomerIndexSchema = typeof CustomerIndexSchema.infer

export const DateSearchTypeSchema = type(
  "'Modification' | 'Purchase' | 'MarketPlaceModification'",
).describe('Indicates on which date you want to make the filter')

export type DateSearchTypeSchema = typeof DateSearchTypeSchema.infer

export const LinksImportationConfigureCatalogColumnLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksImportationConfigureCatalogColumnLinkSchema =
  typeof LinksImportationConfigureCatalogColumnLinkSchema.infer

export const LinksImportationIgnoreColumnLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksImportationIgnoreColumnLinkSchema =
  typeof LinksImportationIgnoreColumnLinkSchema.infer

export const LinksImportationMapCatalogColumnLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksImportationMapCatalogColumnLinkSchema =
  typeof LinksImportationMapCatalogColumnLinkSchema.infer

export const LinksImportationReattendColumnLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksImportationReattendColumnLinkSchema =
  typeof LinksImportationReattendColumnLinkSchema.infer

export const LinksImportationUnmapCatalogColumnLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksImportationUnmapCatalogColumnLinkSchema =
  typeof LinksImportationUnmapCatalogColumnLinkSchema.infer

export const DetectedCatalogColumnLinksSchema = type({
  'configure?': LinksImportationConfigureCatalogColumnLinkSchema,
  'ignore?': LinksImportationIgnoreColumnLinkSchema,
  'map?': LinksImportationMapCatalogColumnLinkSchema,
  'reattend?': LinksImportationReattendColumnLinkSchema,
  'unmap?': LinksImportationUnmapCatalogColumnLinkSchema,
})

export type DetectedCatalogColumnLinksSchema = typeof DetectedCatalogColumnLinksSchema.infer

export const DetectedCatalogColumnSchema = type(CatalogColumnSchema).and(
  type({
    links: DetectedCatalogColumnLinksSchema,
    id: 'unknown',
    catalogColumnName: 'unknown',
  }).describe('The catalog column detected during the first parsing step'),
)

export type DetectedCatalogColumnSchema = typeof DetectedCatalogColumnSchema.infer

export const LinksImportationGetDetectedCatalogColumnsLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksImportationGetDetectedCatalogColumnsLinkSchema =
  typeof LinksImportationGetDetectedCatalogColumnsLinkSchema.infer

export const DetectedCatalogColumnListLinksSchema = type({
  self: LinksImportationGetDetectedCatalogColumnsLinkSchema,
})

export type DetectedCatalogColumnListLinksSchema = typeof DetectedCatalogColumnListLinksSchema.infer

export const DetectedCatalogColumnListSchema = type({
  'detectedCatalogColumns?': type(DetectedCatalogColumnSchema)
    .array()
    .describe('Contains all deteted catalog columns'),
  links: DetectedCatalogColumnListLinksSchema,
}).describe('The list of detected catalog column')

export type DetectedCatalogColumnListSchema = typeof DetectedCatalogColumnListSchema.infer

export const DocUrlSchema = type('string.url').describe(
  'The documentation related to this operation.',
)

export type DocUrlSchema = typeof DocUrlSchema.infer

export const ErrorCodeSchema = type('string').describe('Error Code')

export type ErrorCodeSchema = typeof ErrorCodeSchema.infer

export const UserErrorMessageArgumentsSchema = type({ '[string]': type({}) }).describe(
  'a dictionary string/object',
)

export type UserErrorMessageArgumentsSchema = typeof UserErrorMessageArgumentsSchema.infer

export const UserErrorMessageSchema = type({
  'arguments?': UserErrorMessageArgumentsSchema,
  code: ErrorCodeSchema,
  'cultureName?': CultureNameSchema,
  'docUrl?': DocUrlSchema,
  message: type('string').describe('The error message'),
})

export type UserErrorMessageSchema = typeof UserErrorMessageSchema.infer

export const ErrorResponseMessageSchema = type({ errors: type(UserErrorMessageSchema).array() })

export type ErrorResponseMessageSchema = typeof ErrorResponseMessageSchema.infer

export const ErrorResponseMessagePaymentRequiredLinksSchema = type({
  offer: LinksGetOfferLinkSchema,
})

export type ErrorResponseMessagePaymentRequiredLinksSchema =
  typeof ErrorResponseMessagePaymentRequiredLinksSchema.infer

export const ErrorResponseMessagePaymentRequiredSchema = type(
  BeezUPCommonErrorResponseMessageSchema,
).and(type({ links: ErrorResponseMessagePaymentRequiredLinksSchema, errors: 'unknown' }))

export type ErrorResponseMessagePaymentRequiredSchema =
  typeof ErrorResponseMessagePaymentRequiredSchema.infer

export const ExceptionDetailSchema = type({
  'helpLink?': 'string',
  'message?': 'string',
  'stackTrace?': 'string',
  'type?': 'string',
})

export type ExceptionDetailSchema = typeof ExceptionDetailSchema.infer

export const ErrorSummarySchema = type({
  'errorArguments?': type({ '[string]': 'string' }),
  'errorCode?': 'string',
  'errorGuid?': 'string.uuid',
  'errorMessage?': 'string',
  'exceptionDetail?': ExceptionDetailSchema,
  'objectName?': 'string',
  'propertyName?': 'string',
  'propertyValue?': 'string',
  'source?': 'string',
  'technicalErrorMessage?': 'string',
  'utcDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type ErrorSummarySchema = typeof ErrorSummarySchema.infer

export const ExchangedMessagesItemSchema = type({
  operationName: 'string',
  'requestUri?': 'string.url',
  'requestUtcDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'responseUri?': 'string.url',
  'responseUtcDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type ExchangedMessagesItemSchema = typeof ExchangedMessagesItemSchema.infer

export const LinksConfigureChannelCatalogExclusionFiltersLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksConfigureChannelCatalogExclusionFiltersLinkSchema =
  typeof LinksConfigureChannelCatalogExclusionFiltersLinkSchema.infer

export const ExclusionFiltersResponseLinksSchema = type({
  'configure?': LinksConfigureChannelCatalogExclusionFiltersLinkSchema,
  self: LinksGetChannelCatalogExclusionFiltersLinkSchema,
})

export type ExclusionFiltersResponseLinksSchema = typeof ExclusionFiltersResponseLinksSchema.infer

export const ExclusionFiltersResponseSchema = type({
  'exclusionFilters?': ExclusionFiltersSchema,
  links: ExclusionFiltersResponseLinksSchema,
})

export type ExclusionFiltersResponseSchema = typeof ExclusionFiltersResponseSchema.infer

export const ExecutionIdSchema = type(
  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
).describe('The execution identifier of the catalog importation')

export type ExecutionIdSchema = typeof ExecutionIdSchema.infer

export const ExportOrderListFormatSchema = type("'csv'").describe('The type of the file to export')

export type ExportOrderListFormatSchema = typeof ExportOrderListFormatSchema.infer

export const InvoiceAvailabilityTypeSchema = type('string').describe(
  'Indicates on which invoice availability to filter',
)

export type InvoiceAvailabilityTypeSchema = typeof InvoiceAvailabilityTypeSchema.infer

export const MarketplaceOrderIdSchema = type('string').describe('The order marketplace identifier')

export type MarketplaceOrderIdSchema = typeof MarketplaceOrderIdSchema.infer

export const OrderMerchantInfoSynchronizationStatusSchema = type('string').describe(
  'Indicates on which order merchant info synchronization status to filter',
)

export type OrderMerchantInfoSynchronizationStatusSchema =
  typeof OrderMerchantInfoSynchronizationStatusSchema.infer

export const OrderBuyerNameSchema = type('string').describe('Buyer full name')

export type OrderBuyerNameSchema = typeof OrderBuyerNameSchema.infer

export const OrderMerchantOrderIdSchema = type('string').describe('The order merchant identifier')

export type OrderMerchantOrderIdSchema = typeof OrderMerchantOrderIdSchema.infer

export const OrderListRequestWithoutPaginationSchema = type({
  'accountIds?': type(AccountIdSchema).array().describe('Account Id list'),
  'beezUPOrderStatuses?': type(BeezUPOrderStatusSchema).array(),
  beginPeriodUtcDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The begin period you want to make the search. \\\nThe period MUST not be greater than 62 days.\nThe begin period MUST be lower than the end period.\n',
  ),
  'dateSearchType?': DateSearchTypeSchema,
  endPeriodUtcDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The end period of you search. \\\nThe period MUST not be greater than 62 days. \\\nThe end period MUST be greater than the begin period.\nThe end period MUST be lower to the current date.\n',
  ),
  'invoiceAvailabilityType?': InvoiceAvailabilityTypeSchema,
  'marketplaceBusinessCodes?': type(BeezUPCommonMarketplaceBusinessCodeSchema).array(),
  'marketplaceOrderIds?': type(MarketplaceOrderIdSchema).array(),
  'marketplaceTechnicalCodes?': type(BeezUPCommonMarketplaceTechnicalCodeSchema).array(),
  'orderMerchantInfoSynchronizationStatus?': OrderMerchantInfoSynchronizationStatusSchema,
  'order_Buyer_Name?': OrderBuyerNameSchema,
  'order_MerchantOrderIds?': type(OrderMerchantOrderIdSchema)
    .array()
    .describe('Merchant order id list'),
  'storeIds?': type(BeezUPCommonStoreIdSchema).array().describe('Store Id list'),
})

export type OrderListRequestWithoutPaginationSchema =
  typeof OrderListRequestWithoutPaginationSchema.infer

export const ExportOrderListRequestSchema = type({
  'format?': ExportOrderListFormatSchema,
  orderListRequestWithoutPagination: OrderListRequestWithoutPaginationSchema,
  storeId: BeezUPCommonStoreIdSchema,
}).describe(
  'The message request to export order list. The store identifier is requested to regroup the exportations.',
)

export type ExportOrderListRequestSchema = typeof ExportOrderListRequestSchema.infer

export const FilterOperatorDataTypeSchema = type("'string' | 'number'").describe(
  'Data type of the operator',
)

export type FilterOperatorDataTypeSchema = typeof FilterOperatorDataTypeSchema.infer

export const FilterOperatorSchema = type({
  'expectedChannelColumnDataType?': FilterOperatorDataTypeSchema,
  'expectedValueDataType?': FilterOperatorDataTypeSchema,
  'name?': FilterOperatorNameSchema,
  'valueRequired?': type('boolean').describe('This operator requires a value'),
}).describe('The filter operator')

export type FilterOperatorSchema = typeof FilterOperatorSchema.infer

export const FooterContentHtmlSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
  .describe('Footer Content HTML')

export type FooterContentHtmlSchema = typeof FooterContentHtmlSchema.infer

export const FriendCountryIsoCodeAlpha3Schema = type('string').describe(
  "Your friend's user country iso code alpha 3",
)

export type FriendCountryIsoCodeAlpha3Schema = typeof FriendCountryIsoCodeAlpha3Schema.infer

export const FriendEmailSchema = type('string.email')
  .and(/^([a-zA-Z0-9_\-\.]+)@([a-zA-Z0-9_\-\.]+)\.([a-zA-Z]{2,5})$/)
  .describe("Your friend's user email")

export type FriendEmailSchema = typeof FriendEmailSchema.infer

export const FriendProfilePictureUrlSchema = type('string')
  .and(/^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/)
  .describe("Your friend's user profile picture url")

export type FriendProfilePictureUrlSchema = typeof FriendProfilePictureUrlSchema.infer

export const FunctionalitySchema = type({
  code: type('string').describe('The functionality code'),
  order: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'UI purpose: Indicate the position of the functionality',
  ),
})

export type FunctionalitySchema = typeof FunctionalitySchema.infer

export const FunctionalityRightInfoSchema = type({
  functionalityCode: type('string').describe('The functionality code'),
  'maxValueInterger?': type('number.integer').describe(
    'The max value for this functionality code considering your rights',
  ),
  'unlimited?': type('boolean').describe('If you can use this functionality unlimitedly'),
}).describe('Describe the rights for a functionality')

export type FunctionalityRightInfoSchema = typeof FunctionalityRightInfoSchema.infer

export const MarketplaceAccountIdSchema = type('number.integer').describe(
  'Marketplace Account Identifier',
)

export type MarketplaceAccountIdSchema = typeof MarketplaceAccountIdSchema.infer

export const InvoiceSequenceNumberSchema =
  type('number.integer >= 0').describe('Invoice Sequence Number')

export type InvoiceSequenceNumberSchema = typeof InvoiceSequenceNumberSchema.infer

export const MarketplaceTechnicalCodeSchema = type('string').describe('Marketplace Technical Code')

export type MarketplaceTechnicalCodeSchema = typeof MarketplaceTechnicalCodeSchema.infer

export const GenerateBatchOrderInvoiceRequestItemSchema = type({
  accountId: MarketplaceAccountIdSchema,
  beezUPOrderUUID: BeezUPOrderUUIDSchema,
  invoiceSequenceNumber: InvoiceSequenceNumberSchema,
  marketplaceTechnicalCode: MarketplaceTechnicalCodeSchema,
})

export type GenerateBatchOrderInvoiceRequestItemSchema =
  typeof GenerateBatchOrderInvoiceRequestItemSchema.infer

export const GenerateBatchOrderInvoiceErrorResponseItemDetailSchema = type({
  'errorMessage?': UserErrorMessageSchema,
  'request?': GenerateBatchOrderInvoiceRequestItemSchema,
})

export type GenerateBatchOrderInvoiceErrorResponseItemDetailSchema =
  typeof GenerateBatchOrderInvoiceErrorResponseItemDetailSchema.infer

export const GenerateBatchOrderInvoiceErrorResponseItemDetailsSchema = type(
  GenerateBatchOrderInvoiceErrorResponseItemDetailSchema,
).array()

export type GenerateBatchOrderInvoiceErrorResponseItemDetailsSchema =
  typeof GenerateBatchOrderInvoiceErrorResponseItemDetailsSchema.infer

export const GenerateBatchOrderInvoiceErrorResponseItemSchema = type({
  count: 'number.integer',
  errorType: 'string',
  errors: GenerateBatchOrderInvoiceErrorResponseItemDetailsSchema,
})

export type GenerateBatchOrderInvoiceErrorResponseItemSchema =
  typeof GenerateBatchOrderInvoiceErrorResponseItemSchema.infer

export const GenerateBatchOrderInvoiceRequestSchema = type(
  GenerateBatchOrderInvoiceRequestItemSchema,
).array()

export type GenerateBatchOrderInvoiceRequestSchema =
  typeof GenerateBatchOrderInvoiceRequestSchema.infer

export const InvoiceLocationSchema = type('string')

export type InvoiceLocationSchema = typeof InvoiceLocationSchema.infer

export const GenerateOrderInvoiceResponseSchema = type({
  accountId: MarketplaceAccountIdSchema,
  beezUPOrderUUID: BeezUPOrderUUIDSchema,
  'invoiceLocation?': InvoiceLocationSchema,
  'invoiceSequenceNumber?': InvoiceSequenceNumberSchema,
  marketplaceTechnicalCode: MarketplaceTechnicalCodeSchema,
})

export type GenerateOrderInvoiceResponseSchema = typeof GenerateOrderInvoiceResponseSchema.infer

export const GenerateBatchOrderInvoiceResponseSchema = type(
  GenerateOrderInvoiceResponseSchema,
).array()

export type GenerateBatchOrderInvoiceResponseSchema =
  typeof GenerateBatchOrderInvoiceResponseSchema.infer

export const GenerateOrderInvoiceRequestSchema = type({
  'invoiceSequenceNumber?': InvoiceSequenceNumberSchema,
})

export type GenerateOrderInvoiceRequestSchema = typeof GenerateOrderInvoiceRequestSchema.infer

export const ProductSetVisibilityCriteriaLogicTypeSchema = type("'funnel' | 'cumulative'").describe(
  'Indicate how you want to combine the filters:\n* funnel: You will get the products which meet at least one of the product set criterion. The criteria are applied in the following order:\n  - categorization\n  - exclusion filters\n  - deactivations\n* cumulative: You will get the products which have all the product set criteria\n',
)

export type ProductSetVisibilityCriteriaLogicTypeSchema =
  typeof ProductSetVisibilityCriteriaLogicTypeSchema.infer

export const ProductSetVisibilityCriteriaSchema = type({
  'disabled?': type('boolean').describe(
    'Search disabled products. If null the filter will not be taken in account.',
  ),
  'excluded?': type('boolean').describe(
    'Search excluded products by at least an exclusion filter. If null the filter will not be taken in account.',
  ),
  'exist?': type('boolean').describe(
    'If false, search for products absent from the current catalog. If true, search for products currently in the catalog. If null the filter will not be taken in account.',
  ),
  logic: ProductSetVisibilityCriteriaLogicTypeSchema,
  'uncategorized?': type('boolean').describe(
    'Search product WITHOUT category mapped with the channel. If null the filter will not be taken in account.',
  ),
})

export type ProductSetVisibilityCriteriaSchema = typeof ProductSetVisibilityCriteriaSchema.infer

export const GetChannelCatalogProductInfoListRequestSchema = type({
  'catalogCategoryFilter?': BeezUPCommonCatalogCategoryFilterSchema,
  'channelCategoryFilter?': BeezUPCommonChannelCategoryFilterSchema,
  criteria: ProductSetVisibilityCriteriaSchema,
  'overridden?': type('boolean').describe(
    'Search overridden products. If null the filter will not be taken in account.',
  ),
  pageNumber: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  pageSize: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 100',
  'productFilters?': ChannelCatalogProductFiltersSchema,
})

export type GetChannelCatalogProductInfoListRequestSchema =
  typeof GetChannelCatalogProductInfoListRequestSchema.infer

export const GetImportationProductsReportRequestErrorCodeSchema = type({
  'errorCode?': ErrorCodeSchema,
  'userColumnName?': UserColumNameSchema,
}).describe('Get Importation Products Report Request Error Codes')

export type GetImportationProductsReportRequestErrorCodeSchema =
  typeof GetImportationProductsReportRequestErrorCodeSchema.infer

export const GetImportationProductsReportRequestErrorCodesSchema = type(
  GetImportationProductsReportRequestErrorCodeSchema,
)
  .array()
  .describe('Get Importation Products Report Request Error Codes')

export type GetImportationProductsReportRequestErrorCodesSchema =
  typeof GetImportationProductsReportRequestErrorCodesSchema.infer

export const GetImportationProductsReportRequestSchema = type({
  'ean?': type('string').describe('Filter by EAN (equals)'),
  'errorCodes?': GetImportationProductsReportRequestErrorCodesSchema,
  'mpn?': type('string').describe('Filter by MPN (equals)'),
  pageNumber: BeezUPCommonPageNumberSchema,
  pageSize: BeezUPCommonPageSizeSchema,
  'sku?': type('string').describe('Filter by Sku (equals)'),
  'title?': type('string').describe('Filter by Title (StartsWith)'),
}).describe('Get Importation Products Report Request')

export type GetImportationProductsReportRequestSchema =
  typeof GetImportationProductsReportRequestSchema.infer

export const ProductErrorCodeSchema = type({
  'beezUPColumnName?': BeezUPCommonBeezUPColumnNameSchema,
  'errorCode?': ErrorCodeSchema,
  'errorMessage?': 'string',
  'userColumName?': UserColumNameSchema,
})

export type ProductErrorCodeSchema = typeof ProductErrorCodeSchema.infer

export const ProductErrorCodesSchema = type(ProductErrorCodeSchema).array()

export type ProductErrorCodesSchema = typeof ProductErrorCodesSchema.infer

export const SkuSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .describe(
    'The Stock Keeping Unit (SKU), i.e. a merchant-specific identifier for a product or service, or the product to which the offer refers. http://schema.org/sku',
  )

export type SkuSchema = typeof SkuSchema.infer

export const ProductErrorSchema = type({
  'ean?': 'string',
  errors: ProductErrorCodesSchema,
  lineNumber: 'number.integer',
  'mpn?': 'string',
  'sku?': SkuSchema,
  'title?': 'string',
})

export type ProductErrorSchema = typeof ProductErrorSchema.infer

export const ProductErrorsSchema = type(ProductErrorSchema).array().describe('Product Errors')

export type ProductErrorsSchema = typeof ProductErrorsSchema.infer

export const GetImportationProductsReportResponseSchema = type({
  paginationResult: BeezUPCommonPaginationResultSchema,
  'productErrors?': ProductErrorsSchema,
}).describe('Get Importation Products Report Response')

export type GetImportationProductsReportResponseSchema =
  typeof GetImportationProductsReportResponseSchema.infer

export const GetImportationReportResponseDiffSchema = type({
  createdCount: 'number.integer',
  deletedCount: 'number.integer',
  'unchangedCount?': 'number.integer',
  updatedCount: 'number.integer',
})

export type GetImportationReportResponseDiffSchema =
  typeof GetImportationReportResponseDiffSchema.infer

export const GetImportationReportResponseErrorSchema = type({
  'beezUPColumnName?': BeezUPCommonBeezUPColumnNameSchema,
  errorCode: ErrorCodeSchema,
  productCount: 'number.integer',
  userColumName: UserColumNameSchema,
})

export type GetImportationReportResponseErrorSchema =
  typeof GetImportationReportResponseErrorSchema.infer

export const GetImportationReportResponseErrorsSchema = type(
  GetImportationReportResponseErrorSchema,
).array()

export type GetImportationReportResponseErrorsSchema =
  typeof GetImportationReportResponseErrorsSchema.infer

export const GetImportationReportResponseImportationInfoSchema = type({
  beginUtcDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start date of the importation'),
  endUtcDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start date of the importation'),
  inputConfiguration: InputFileConfigurationSchema,
  userId: BeezUPCommonUserIdSchema,
})

export type GetImportationReportResponseImportationInfoSchema =
  typeof GetImportationReportResponseImportationInfoSchema.infer

export const GetImportationReportResponseProductMetricsSchema = type({
  activeCount: 'number.integer',
  detectedCount: 'number.integer',
  duplicatedCount: 'number.integer',
  failedCount: 'number.integer',
})

export type GetImportationReportResponseProductMetricsSchema =
  typeof GetImportationReportResponseProductMetricsSchema.infer

export const GetImportationReportResponseSchema = type({
  'categories?': GetImportationReportResponseDiffSchema,
  'columns?': GetImportationReportResponseDiffSchema,
  errors: GetImportationReportResponseErrorsSchema,
  executionId: ExecutionIdSchema,
  importationInfo: GetImportationReportResponseImportationInfoSchema,
  'productMetrics?': GetImportationReportResponseProductMetricsSchema,
  'products?': GetImportationReportResponseDiffSchema,
}).describe('Get Importation Report Response')

export type GetImportationReportResponseSchema = typeof GetImportationReportResponseSchema.infer

export const InvoiceContentHtmlSchema = type('string').describe('Invoice Content HTML')

export type InvoiceContentHtmlSchema = typeof InvoiceContentHtmlSchema.infer

export const GetOrderInvoiceDesignPreviewResponseSchema = type({
  invoiceHtmlContent: InvoiceContentHtmlSchema,
})

export type GetOrderInvoiceDesignPreviewResponseSchema =
  typeof GetOrderInvoiceDesignPreviewResponseSchema.infer

export const InvoicePrefixSchema = type('string')
  .and(/^[a-zA-Z0-9#_-]{1,50}$/)
  .describe(
    'Invoice Prefix. Can contain 1 to 50 characters, with alphanumeric characters in lowercase uppercase and #, _, -',
  )

export type InvoicePrefixSchema = typeof InvoicePrefixSchema.infer

export const ProductVATPercentSchema = type('number >= 0 & number <= 100').describe(
  'Product VAT in percent',
)

export type ProductVATPercentSchema = typeof ProductVATPercentSchema.infer

export const ShippingVATPercentSchema = type('number >= 0 & number <= 100').describe(
  'Shipping cost VAT in percent',
)

export type ShippingVATPercentSchema = typeof ShippingVATPercentSchema.infer

export const OrderInvoiceGeneralSettingsSchema = type({
  cultureName: CultureNameSchema,
  invoicePrefix: InvoicePrefixSchema,
  invoiceStartingSequenceNumber: InvoiceSequenceNumberSchema,
  productVATPercent: ProductVATPercentSchema,
  shippingVATPercent: ShippingVATPercentSchema,
}).describe('Order Invoice General Settings')

export type OrderInvoiceGeneralSettingsSchema = typeof OrderInvoiceGeneralSettingsSchema.infer

export const GetOrderInvoiceGeneralSettingsResponseSchema = type(
  OrderInvoiceGeneralSettingsSchema,
).and(type({ 'lastInvoiceSequenceNumber?': InvoiceSequenceNumberSchema }))

export type GetOrderInvoiceGeneralSettingsResponseSchema =
  typeof GetOrderInvoiceGeneralSettingsResponseSchema.infer

export const OrderInvoiceUriSchema = type('string')
  .and(/^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.?&\%-=])*\/?$/)
  .describe('order invoice url')

export type OrderInvoiceUriSchema = typeof OrderInvoiceUriSchema.infer

export const GetOrderInvoicePdfFromHtmlInvoiceUrlRequestSchema = type({
  orderInvoiceUri: OrderInvoiceUriSchema,
})

export type GetOrderInvoicePdfFromHtmlInvoiceUrlRequestSchema =
  typeof GetOrderInvoicePdfFromHtmlInvoiceUrlRequestSchema.infer

export const GetProductsRequestSchema = type({
  'categoryPath?': BeezUPCommonCatalogCategoryPathSchema,
  'columnIdList?': type(type(BeezUPCommonCatalogColumnIdSchema).array()).and(
    type('1 <= unknown[] <= 5'),
  ),
  'ean?': type('string').describe('Search for product by ean'),
  'exists?': type('boolean').describe(
    'Search for existing products or not. If null you will received both.',
  ),
  'mpn?': type('string').describe('Search for product by mpn'),
  'orderByCatalogColumnId?': BeezUPCommonCatalogColumnIdSchema,
  pageNumber: BeezUPCommonPageNumberSchema,
  pageSize: BeezUPCommonPageSizeSchema,
  'productIdList?': type(BeezUPCommonProductIdSchema)
    .array()
    .describe('Filter with a list of product identifier'),
  'sku?': type('string').describe('Search for product by sku'),
  'title?': type('string').describe('Search for products containing this title'),
  'withoutSubCategories?': type('boolean').describe(
    'Do not retrieve sub categories. By default, this value is set to false',
  ),
}).describe('The request message to get products based on these filters')

export type GetProductsRequestSchema = typeof GetProductsRequestSchema.infer

export const GravatarProfilePictureUrlSchema = type('string')
  .and(/^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/)
  .describe('Indicate the url of your picture profil based on gravatar')

export type GravatarProfilePictureUrlSchema = typeof GravatarProfilePictureUrlSchema.infer

export const HarvestOrderReportingSchema = type({
  'beezUPForcedStatus?': type('string').describe(
    'The marketplace order status forced by BeezUP during the order change oepration. This could happend when there is no status on the marketplace side.',
  ),
  'beezUPStatus?': BeezUPOrderStatusSchema,
  'creationUtcDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The creation UTC date of the execution'),
  'errorMessage?': type('string').describe('The warning message during the execution'),
  'executionUUID?': ExecutionUUIDSchema,
  'lastUpdateUtcDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The last update UTC date of the execution'),
  'marketplaceStatus?': type('string').describe('The order marketplace status'),
  'processingStatus?': type('string').describe('The processing status of the execution'),
  'warningMessage?': type('string').describe('The warning message during the execution'),
}).describe('The reporting related to a harvest order operation')

export type HarvestOrderReportingSchema = typeof HarvestOrderReportingSchema.infer

export const HeaderContentHtmlSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
  .describe('Header Content HTML')

export type HeaderContentHtmlSchema = typeof HeaderContentHtmlSchema.infer

export const HrefSchema = type('string').describe('Indicate the relative uri for this link')

export type HrefSchema = typeof HrefSchema.infer

export const LinksImportationCancelLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksImportationCancelLinkSchema = typeof LinksImportationCancelLinkSchema.infer

export const LinksImportationGetImportationMonitoringLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksImportationGetImportationMonitoringLinkSchema =
  typeof LinksImportationGetImportationMonitoringLinkSchema.infer

export const ImportAlreadyInProgressResponseLinksSchema = type({
  cancelCurrentImportation: LinksImportationCancelLinkSchema,
  currentImportation: LinksImportationGetImportationMonitoringLinkSchema,
}).describe('The action links')

export type ImportAlreadyInProgressResponseLinksSchema =
  typeof ImportAlreadyInProgressResponseLinksSchema.infer

export const ImportAlreadyInProgressResponseSchema = type({
  errors: type(BeezUPCommonUserErrorMessageSchema).array().describe('The error message list'),
  links: ImportAlreadyInProgressResponseLinksSchema,
})

export type ImportAlreadyInProgressResponseSchema =
  typeof ImportAlreadyInProgressResponseSchema.infer

export const LinksImportationMapCustomColumnLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksImportationMapCustomColumnLinkSchema =
  typeof LinksImportationMapCustomColumnLinkSchema.infer

export const LinksImportationGetProductSampleCustomColumnValueLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksImportationGetProductSampleCustomColumnValueLinkSchema =
  typeof LinksImportationGetProductSampleCustomColumnValueLinkSchema.infer

export const LinksImportationSaveCustomColumnLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksImportationSaveCustomColumnLinkSchema =
  typeof LinksImportationSaveCustomColumnLinkSchema.infer

export const LinksImportationUnmapCustomColumnLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksImportationUnmapCustomColumnLinkSchema =
  typeof LinksImportationUnmapCustomColumnLinkSchema.infer

export const ImportationCustomColumnLinksSchema = type({
  delete: LinksCatalogDeleteCustomColumnLinkSchema,
  expression: LinksCatalogGetCustomColumnExpressionLinkSchema,
  'map?': LinksImportationMapCustomColumnLinkSchema,
  'productSampleValue?': LinksImportationGetProductSampleCustomColumnValueLinkSchema,
  save: LinksImportationSaveCustomColumnLinkSchema,
  'unmap?': LinksImportationUnmapCustomColumnLinkSchema,
})

export type ImportationCustomColumnLinksSchema = typeof ImportationCustomColumnLinksSchema.infer

export const ImportationCustomColumnSchema = type({
  configuration: ColumnConfigurationSchema,
  id: ColumnIdSchema,
  links: ImportationCustomColumnLinksSchema,
  userColumName: UserColumNameSchema,
}).describe('The custom column configuration')

export type ImportationCustomColumnSchema = typeof ImportationCustomColumnSchema.infer

export const ImportationCustomColumnListSchema = type({
  customColumns: type(ImportationCustomColumnSchema).array(),
  links: CustomColumnListLinksSchema,
})

export type ImportationCustomColumnListSchema = typeof ImportationCustomColumnListSchema.infer

export const LinksImportationGetCustomColumnsLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksImportationGetCustomColumnsLinkSchema =
  typeof LinksImportationGetCustomColumnsLinkSchema.infer

export const ImportationCustomColumnListLinksSchema = type({
  'add?': LinksImportationSaveCustomColumnLinkSchema,
  self: LinksImportationGetCustomColumnsLinkSchema,
})

export type ImportationCustomColumnListLinksSchema =
  typeof ImportationCustomColumnListLinksSchema.infer

export const LinksImportationCommitLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksImportationCommitLinkSchema = typeof LinksImportationCommitLinkSchema.infer

export const LinksImportationCommitColumnsLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksImportationCommitColumnsLinkSchema =
  typeof LinksImportationCommitColumnsLinkSchema.infer

export const LinksImportationConfigureRemainingCatalogColumnsLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksImportationConfigureRemainingCatalogColumnsLinkSchema =
  typeof LinksImportationConfigureRemainingCatalogColumnsLinkSchema.infer

export const LinksImportationGetProductSampleLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksImportationGetProductSampleLinkSchema =
  typeof LinksImportationGetProductSampleLinkSchema.infer

export const LinksImportationTechnicalProgressionLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksImportationTechnicalProgressionLinkSchema =
  typeof LinksImportationTechnicalProgressionLinkSchema.infer

export const ImportationMonitoringLinksSchema = type({
  'activateAutoImport?': LinksImportationActivateAutoImportLinkSchema,
  'cancel?': LinksImportationCancelLinkSchema,
  'catalogColumns?': LinksImportationGetDetectedCatalogColumnsLinkSchema,
  'commit?': LinksImportationCommitLinkSchema,
  'commitColumns?': LinksImportationCommitColumnsLinkSchema,
  'configureRemainingCatalogColumns?': LinksImportationConfigureRemainingCatalogColumnsLinkSchema,
  'customColumns?': LinksImportationGetCustomColumnsLinkSchema,
  'productSamples?': LinksImportationGetProductSampleLinkSchema,
  self: LinksImportationGetImportationMonitoringLinkSchema,
  technicalProgression: LinksImportationTechnicalProgressionLinkSchema,
}).describe('Applicable operations considering the state of the importation')

export type ImportationMonitoringLinksSchema = typeof ImportationMonitoringLinksSchema.infer

export const ImportationMonitoringSchema = type({
  beginUtcDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start date of the importation'),
  'errors?': type(BeezUPCommonUserErrorMessageSchema)
    .array()
    .describe('In case of error a description will be indicated'),
  executionId: ExecutionIdSchema,
  lastUpdateUtcDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The last update of the reporting'),
  'links?': ImportationMonitoringLinksSchema,
  steps: type({ '[string]': 'boolean' }).describe(
    'Contains all steps of the importation process with a boolean. If true the step has been passed, false the step is not complete',
  ),
  success: type('boolean').describe(
    'Indicates if the importation was successfully completed or not',
  ),
  'userId?': BeezUPCommonUserIdSchema,
}).describe('Describe the reporting of the catalog importation')

export type ImportationMonitoringSchema = typeof ImportationMonitoringSchema.infer

export const LinksImportationGetReportLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksImportationGetReportLinkSchema = typeof LinksImportationGetReportLinkSchema.infer

export const ImportationReportingLinksSchema = type({
  'report?': LinksImportationGetReportLinkSchema,
})

export type ImportationReportingLinksSchema = typeof ImportationReportingLinksSchema.infer

export const ImportationReportingSchema = type({
  'autoImported?': type('boolean').describe(
    'Indicate if this importation is an auto import or not.',
  ),
  beginUtcDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Indicate the begin UTC date of this importation.'),
  'endUtcDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Indicate the end UTC date of this importation.'),
  'errors?': type(BeezUPCommonUserErrorMessageSchema)
    .array()
    .describe('Indicate the error message list related to this importation.'),
  executionId: ExecutionIdSchema,
  'inputConfigurationUrl?': type('string.url').describe(
    'Indicate the input url of this importation.',
  ),
  lastUpdateUtcDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Indicate the last update UTC date of the reporting.'),
  'links?': ImportationReportingLinksSchema,
  'stepName?': type('string').describe('The last step name of the importation process'),
  steps: type({ '[string]': 'boolean' }).describe(
    'Indicate the steps that have been passed during the importation process',
  ),
  'success?': type('boolean').describe('Indicate if the importation succeed or not.'),
  'totalProductCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Indicate the total product count detected in the catalog during the importation.'),
  'totalProductErrorCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Indicate the total product count in error detected in the catalog during the importation.',
  ),
  'totalProductSuccessCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Indicate the total product count in success in the catalog during the importation.'),
  'userId?': BeezUPCommonUserIdSchema,
}).describe('The catalog importation reporting')

export type ImportationReportingSchema = typeof ImportationReportingSchema.infer

export const ImportationTechnicalProgressionSchema = type({
  'stepsProgression?': type({ '[string]': 'string[]' }).describe(
    'Indicate for each step of the importation the uris to look at',
  ),
})

export type ImportationTechnicalProgressionSchema =
  typeof ImportationTechnicalProgressionSchema.infer

export const ImportationsResponseLinksSchema = type({
  'self?': LinksImportationGetReportingsLinkSchema,
  'start?': LinksImportationStartManualUpdateLinkSchema,
})

export type ImportationsResponseLinksSchema = typeof ImportationsResponseLinksSchema.infer

export const ImportationsResponseSchema = type({
  'importations?': type(ImportationReportingSchema).array(),
  'links?': ImportationsResponseLinksSchema,
})

export type ImportationsResponseSchema = typeof ImportationsResponseSchema.infer

export const ImportationsPerStoreResponseSchema = type({ '[string]': ImportationsResponseSchema })

export type ImportationsPerStoreResponseSchema = typeof ImportationsPerStoreResponseSchema.infer

export const InfoSummarySchema = type({
  'informationArguments?': type({ '[string]': 'string' }),
  'informationCode?': 'string',
  'informationMessage?': 'string',
  'objectName?': 'string',
  'propertyName?': 'string',
  'propertyValue?': 'string',
})

export type InfoSummarySchema = typeof InfoSummarySchema.infer

export const SuccessSummarySchema = type({
  'objectName?': 'string',
  'propertyName?': 'string',
  'propertyValue?': 'string',
  'successArguments?': type({ '[string]': 'string' }),
  'successCode?': 'string',
  'successMessage?': 'string',
})

export type SuccessSummarySchema = typeof SuccessSummarySchema.infer

export const WarningSummarySchema = type({
  'technicalErrorMessage?': 'string',
  'warningArguments?': type({ '[string]': 'string' }),
  'warningCode?': 'string',
  'warningMessage?': 'string',
})

export type WarningSummarySchema = typeof WarningSummarySchema.infer

export const InfoSummariesSchema = type({
  'errors?': type(ErrorSummarySchema).array(),
  'informations?': type(InfoSummarySchema).array(),
  'successes?': type(SuccessSummarySchema).array(),
  'warnings?': type(WarningSummarySchema).array(),
})

export type InfoSummariesSchema = typeof InfoSummariesSchema.infer

export const InitialsProfilePictureUrlSchema = type('string')
  .and(/^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/)
  .describe('Indicate the url of your picture profil based on your initials')

export type InitialsProfilePictureUrlSchema = typeof InitialsProfilePictureUrlSchema.infer

export const InvoiceNumberSchema = type('string').describe('Your invoice number')

export type InvoiceNumberSchema = typeof InvoiceNumberSchema.infer

export const InvoicePaymentStatusSchema = type(
  "'Paid' | 'NotPaid' | 'PartiallyPaid' | 'Loss'",
).describe('The payment status')

export type InvoicePaymentStatusSchema = typeof InvoicePaymentStatusSchema.infer

export const InvoiceSchema = type({
  amount: type('number').describe('The amount of your invoice'),
  amountToBePaid: type('number').describe('The remaining amount to be paid for this invoice'),
  contractId: ContractIdSchema,
  currencyCode: BeezUPCommonCurrencyCodeSchema,
  dueDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  invoiceDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The invoice date'),
  invoiceNumber: InvoiceNumberSchema,
  'invoiceUrl?': type('string.url').describe('The url of the invoice document'),
  paymentStatus: InvoicePaymentStatusSchema,
})

export type InvoiceSchema = typeof InvoiceSchema.infer

export const InvoiceListLinksSchema = type({ self: LinksGetInvoicesLinkSchema })

export type InvoiceListLinksSchema = typeof InvoiceListLinksSchema.infer

export const InvoiceListSchema = type({
  invoices: type(InvoiceSchema).array(),
  links: InvoiceListLinksSchema,
})

export type InvoiceListSchema = typeof InvoiceListSchema.infer

export const LastManualImportInputConfigurationSchema = type({
  input: InputConfigurationSchema,
}).describe('Last manual import input configuration')

export type LastManualImportInputConfigurationSchema =
  typeof LastManualImportInputConfigurationSchema.infer

export const LinksMigrateLegacyTrackingChannelCatalogLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksMigrateLegacyTrackingChannelCatalogLinkSchema =
  typeof LinksMigrateLegacyTrackingChannelCatalogLinkSchema.infer

export const LinksGetLegacyTrackingChannelCatalogLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetLegacyTrackingChannelCatalogLinkSchema =
  typeof LinksGetLegacyTrackingChannelCatalogLinkSchema.infer

export const LegacyTrackingChannelCatalogLinksSchema = type({
  'migrate?': LinksMigrateLegacyTrackingChannelCatalogLinkSchema,
  self: LinksGetLegacyTrackingChannelCatalogLinkSchema,
}).describe('Indicates the actions you can do on a channel catalog')

export type LegacyTrackingChannelCatalogLinksSchema =
  typeof LegacyTrackingChannelCatalogLinksSchema.infer

export const LegacyTrackingChannelCatalogSchema = type({
  links: LegacyTrackingChannelCatalogLinksSchema,
}).describe('The channel catalog')

export type LegacyTrackingChannelCatalogSchema = typeof LegacyTrackingChannelCatalogSchema.infer

export const LinksGetLegacyTrackingChannelCatalogsLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetLegacyTrackingChannelCatalogsLinkSchema =
  typeof LinksGetLegacyTrackingChannelCatalogsLinkSchema.infer

export const LegacyTrackingChannelCatalogListLinksSchema = type({
  'self?': LinksGetLegacyTrackingChannelCatalogsLinkSchema,
}).describe(
  'Indicates how global actions you can do like how to create a channel catalog, exclusion filter operators, etc...\n',
)

export type LegacyTrackingChannelCatalogListLinksSchema =
  typeof LegacyTrackingChannelCatalogListLinksSchema.infer

export const LegacyTrackingChannelCatalogListSchema = type({
  'channelCatalogs?': type({ '[string]': LegacyTrackingChannelCatalogSchema }).describe(
    'The channel catalog list. The key is the channel catalog identifier',
  ),
  'links?': LegacyTrackingChannelCatalogListLinksSchema,
}).describe('This is the index of the channel catalog API')

export type LegacyTrackingChannelCatalogListSchema =
  typeof LegacyTrackingChannelCatalogListSchema.infer

export const OperationIdSchema = type('string').describe('The operationId to call.')

export type OperationIdSchema = typeof OperationIdSchema.infer

export const ParameterInSchema = type("'path' | 'header' | 'query' | 'body' | 'file'").describe(
  '* path: if the parameter must be pass in the path uri\n* header: if the parameter must be passed in http header\n* query: if the parameter must be passed in querystring\n* body: if the parameter must be passed in the body\n* file: if the parameter must be passed in a multipart/form-data (https://swagger.io/docs/specification/2-0/file-upload/)\n',
)

export type ParameterInSchema = typeof ParameterInSchema.infer

export const ValidationPatternSchema = type('string').describe(
  'The regular expression to validate the value',
)

export type ValidationPatternSchema = typeof ValidationPatternSchema.infer

export const ParameterTypeSchema = type(
  "'string' | 'integer' | 'number' | 'boolean' | 'object' | 'array' | 'date' | 'date-time' | 'file'",
).describe('The value type of the parameter')

export type ParameterTypeSchema = typeof ParameterTypeSchema.infer

export const LinkParameterProperty3Schema = type({
  'description?': type('string').describe('description of the parameter'),
  'label?': type('string').describe(
    'The label corresponding to the link parameter property. This label is automatically translated based on the Accept-Language http header.',
  ),
  'lovLink?': LOVLink3Schema,
  'lovRequired?': type('boolean').describe(
    "If true, you MUST use indicate a value from the list of values otherwise it's a freetext",
  ),
  'pattern?': ValidationPatternSchema,
  'required?': 'boolean',
  'schema?': type('string').describe('schema of the parameter'),
  type: ParameterTypeSchema,
  'value?': type({}).describe(
    'The value of the parameter. It can be an integer a string or an object.',
  ),
})

export type LinkParameterProperty3Schema = typeof LinkParameterProperty3Schema.infer

export const LinkParameter3Schema = type({
  'description?': type('string').describe('description of the parameter'),
  in: ParameterInSchema,
  'label?': type('string').describe(
    'The label corresponding to the link parameter. This label is automatically translated based on the Accept-Language http header.',
  ),
  'lovLink?': LOVLink3Schema,
  'lovRequired?': type('boolean').describe(
    "If true, you MUST indicate a value from the list of values otherwise it's a freetext",
  ),
  'pattern?': ValidationPatternSchema,
  'properties?': type({ '[string]': LinkParameterProperty3Schema }).describe(
    'If the parameter is an object with flexible properties (additionProperties/dictionary), we will describe the properties of the object.',
  ),
  'required?': 'boolean',
  'schema?': type('string').describe('schema of the parameter'),
  'value?': type({}).describe(
    'The value of the parameter. It can be an integer a string or an object.',
  ),
})

export type LinkParameter3Schema = typeof LinkParameter3Schema.infer

export const LinkParameter3TypesSchema = type({ '[string]': LinkParameter3Schema })

export type LinkParameter3TypesSchema = typeof LinkParameter3TypesSchema.infer

export const Link3Schema = type({
  'allOptionalParamsProvided?': type('boolean').describe(
    'indicates whether all optionals params have been provided',
  ),
  'allRequiredParamsProvided?': type('boolean').describe(
    'indicates whether all required params have been provided',
  ),
  'description?': type('string').describe('The description of the link'),
  'docUrl?': DocUrlSchema,
  href: HrefSchema,
  'info?': InfoSummariesSchema,
  'label?': type('string').describe(
    'The label corresponding to the link. This label is automatically translated based on the Accept-Language http header.',
  ),
  'method?': HttpMethodSchema,
  'operationId?': OperationIdSchema,
  'parameters?': LinkParameter3TypesSchema,
  'rel?': type('string').describe('Indicate the relation name related to the link'),
  'urlTemplated?': type('boolean').describe('indicates whether the href is templated or not'),
})

export type Link3Schema = typeof Link3Schema.infer

export const LinkClickToOrderTypeSchema = type("'OnPurchaseDate' | 'OnClickDate'")

export type LinkClickToOrderTypeSchema = typeof LinkClickToOrderTypeSchema.infer

export const LinksChangeOrderLinkSchema = type(
  type(BeezUPCommonLink3Schema).and(
    type({ 'rel?': type('string').describe('Indicate the relation name related to the link') }),
  ),
).and('unknown')

export type LinksChangeOrderLinkSchema = typeof LinksChangeOrderLinkSchema.infer

export const LinksChangeOrderV3LinkSchema = type(
  type(Link3Schema).and(
    type({ 'rel?': type('string').describe('Indicate the relation name related to the link') }),
  ),
).and('unknown')

export type LinksChangeOrderV3LinkSchema = typeof LinksChangeOrderV3LinkSchema.infer

export const LinksClearMerchantOrderInfoLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksClearMerchantOrderInfoLinkSchema =
  typeof LinksClearMerchantOrderInfoLinkSchema.infer

export const LinksClearMerchantOrderInfoListLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksClearMerchantOrderInfoListLinkSchema =
  typeof LinksClearMerchantOrderInfoListLinkSchema.infer

export const LinksClearMerchantOrderInfoListV3LinkSchema = type(Link3Schema).and('unknown')

export type LinksClearMerchantOrderInfoListV3LinkSchema =
  typeof LinksClearMerchantOrderInfoListV3LinkSchema.infer

export const LinksClearMerchantOrderInfoV3LinkSchema = type(Link3Schema).and('unknown')

export type LinksClearMerchantOrderInfoV3LinkSchema =
  typeof LinksClearMerchantOrderInfoV3LinkSchema.infer

export const LinksConfigureChannelCatalogExclusionFiltersCopyLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksConfigureChannelCatalogExclusionFiltersCopyLinkSchema =
  typeof LinksConfigureChannelCatalogExclusionFiltersCopyLinkSchema.infer

export const LinksConfigureChannelCatalogProductValueOverrideCopyLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksConfigureChannelCatalogProductValueOverrideCopyLinkSchema =
  typeof LinksConfigureChannelCatalogProductValueOverrideCopyLinkSchema.infer

export const LinksCreateRuleLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksCreateRuleLinkSchema = typeof LinksCreateRuleLinkSchema.infer

export const LinksDeleteReportFilterLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksDeleteReportFilterLinkSchema = typeof LinksDeleteReportFilterLinkSchema.infer

export const LinksDeleteRuleLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksDeleteRuleLinkSchema = typeof LinksDeleteRuleLinkSchema.infer

export const LinksDisableRuleLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksDisableRuleLinkSchema = typeof LinksDisableRuleLinkSchema.infer

export const LinksEnableRuleLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksEnableRuleLinkSchema = typeof LinksEnableRuleLinkSchema.infer

export const LinksExportOrdersLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksExportOrdersLinkSchema = typeof LinksExportOrdersLinkSchema.infer

export const LinksGetChannelCatalogExclusionFiltersCopyLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetChannelCatalogExclusionFiltersCopyLinkSchema =
  typeof LinksGetChannelCatalogExclusionFiltersCopyLinkSchema.infer

export const LinksGetChannelCatalogProductValueOverrideCopyLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetChannelCatalogProductValueOverrideCopyLinkSchema =
  typeof LinksGetChannelCatalogProductValueOverrideCopyLinkSchema.infer

export const LinksGetChannelsIndexLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetChannelsIndexLinkSchema = typeof LinksGetChannelsIndexLinkSchema.infer

export const LinksGetChannelsLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetChannelsLinkSchema = typeof LinksGetChannelsLinkSchema.infer

export const LinksGetMarketplaceAccountsSynchronizationLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetMarketplaceAccountsSynchronizationLinkSchema =
  typeof LinksGetMarketplaceAccountsSynchronizationLinkSchema.infer

export const LinksGetMarketplaceAccountsSynchronizationV3LinkSchema =
  type(Link3Schema).and('unknown')

export type LinksGetMarketplaceAccountsSynchronizationV3LinkSchema =
  typeof LinksGetMarketplaceAccountsSynchronizationV3LinkSchema.infer

export const LinksGetMarketplaceChannelCatalogsLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetMarketplaceChannelCatalogsLinkSchema =
  typeof LinksGetMarketplaceChannelCatalogsLinkSchema.infer

export const LinksGetOrderExportationsLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetOrderExportationsLinkSchema = typeof LinksGetOrderExportationsLinkSchema.infer

export const LinksGetOrderHistoryLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetOrderHistoryLinkSchema = typeof LinksGetOrderHistoryLinkSchema.infer

export const LinksGetOrderHistoryV3LinkSchema = type(Link3Schema).and('unknown')

export type LinksGetOrderHistoryV3LinkSchema = typeof LinksGetOrderHistoryV3LinkSchema.infer

export const LinksGetOrderIndexLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetOrderIndexLinkSchema = typeof LinksGetOrderIndexLinkSchema.infer

export const LinksGetOrderLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetOrderLinkSchema = typeof LinksGetOrderLinkSchema.infer

export const LinksGetOrderListFullLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetOrderListFullLinkSchema = typeof LinksGetOrderListFullLinkSchema.infer

export const LinksGetOrderListFullV3LinkSchema = type(Link3Schema).and('unknown')

export type LinksGetOrderListFullV3LinkSchema = typeof LinksGetOrderListFullV3LinkSchema.infer

export const LinksGetOrderListLightLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetOrderListLightLinkSchema = typeof LinksGetOrderListLightLinkSchema.infer

export const LinksGetOrderListLightV3LinkSchema = type(Link3Schema).and('unknown')

export type LinksGetOrderListLightV3LinkSchema = typeof LinksGetOrderListLightV3LinkSchema.infer

export const LinksGetOrderV3LinkSchema = type(Link3Schema).and('unknown')

export type LinksGetOrderV3LinkSchema = typeof LinksGetOrderV3LinkSchema.infer

export const LinksGetPublicListOfValuesLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetPublicListOfValuesLinkSchema = typeof LinksGetPublicListOfValuesLinkSchema.infer

export const LinksGetPublicLovIndexLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetPublicLovIndexLinkSchema = typeof LinksGetPublicLovIndexLinkSchema.infer

export const LinksGetReportFilterLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetReportFilterLinkSchema = typeof LinksGetReportFilterLinkSchema.infer

export const LinksGetRuleLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetRuleLinkSchema = typeof LinksGetRuleLinkSchema.infer

export const LinksGetRulesExecutionsLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetRulesExecutionsLinkSchema = typeof LinksGetRulesExecutionsLinkSchema.infer

export const LinksGetUserListOfValuesLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetUserListOfValuesLinkSchema = typeof LinksGetUserListOfValuesLinkSchema.infer

export const LinksGetUserLovIndexLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetUserLovIndexLinkSchema = typeof LinksGetUserLovIndexLinkSchema.infer

export const LinksHarvestAllLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksHarvestAllLinkSchema = typeof LinksHarvestAllLinkSchema.infer

export const LinksHarvestAllV3LinkSchema = type(Link3Schema).and('unknown')

export type LinksHarvestAllV3LinkSchema = typeof LinksHarvestAllV3LinkSchema.infer

export const LinksHarvestOrderLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksHarvestOrderLinkSchema = typeof LinksHarvestOrderLinkSchema.infer

export const LinksHarvestOrderV3LinkSchema = type(Link3Schema).and('unknown')

export type LinksHarvestOrderV3LinkSchema = typeof LinksHarvestOrderV3LinkSchema.infer

export const LinksImportationDeleteCustomColumnLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksImportationDeleteCustomColumnLinkSchema =
  typeof LinksImportationDeleteCustomColumnLinkSchema.infer

export const LinksImportationGetCustomColumnExpressionLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksImportationGetCustomColumnExpressionLinkSchema =
  typeof LinksImportationGetCustomColumnExpressionLinkSchema.infer

export const LinksMoveDownRuleLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksMoveDownRuleLinkSchema = typeof LinksMoveDownRuleLinkSchema.infer

export const LinksMoveUpRuleLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksMoveUpRuleLinkSchema = typeof LinksMoveUpRuleLinkSchema.infer

export const LinksPublishCatalogToMarketplaceLinkSchema =
  type(BeezUPCommonLink3Schema).and('unknown')

export type LinksPublishCatalogToMarketplaceLinkSchema =
  typeof LinksPublishCatalogToMarketplaceLinkSchema.infer

export const LinksRunRuleLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksRunRuleLinkSchema = typeof LinksRunRuleLinkSchema.infer

export const LinksRunRulesLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksRunRulesLinkSchema = typeof LinksRunRulesLinkSchema.infer

export const LinksSaveReportFilterLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksSaveReportFilterLinkSchema = typeof LinksSaveReportFilterLinkSchema.infer

export const LinksSetMerchantOrderInfoLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksSetMerchantOrderInfoLinkSchema = typeof LinksSetMerchantOrderInfoLinkSchema.infer

export const LinksSetMerchantOrderInfoListLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksSetMerchantOrderInfoListLinkSchema =
  typeof LinksSetMerchantOrderInfoListLinkSchema.infer

export const LinksSetMerchantOrderInfoListV3LinkSchema = type(Link3Schema).and('unknown')

export type LinksSetMerchantOrderInfoListV3LinkSchema =
  typeof LinksSetMerchantOrderInfoListV3LinkSchema.infer

export const LinksSetMerchantOrderInfoV3LinkSchema = type(Link3Schema).and('unknown')

export type LinksSetMerchantOrderInfoV3LinkSchema =
  typeof LinksSetMerchantOrderInfoV3LinkSchema.infer

export const LinksUpdateRuleLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksUpdateRuleLinkSchema = typeof LinksUpdateRuleLinkSchema.infer

export const LinksCreateStoreLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksCreateStoreLinkSchema = typeof LinksCreateStoreLinkSchema.infer

export const LinksDeleteStoreLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksDeleteStoreLinkSchema = typeof LinksDeleteStoreLinkSchema.infer

export const LinksDeleteStoreShareLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksDeleteStoreShareLinkSchema = typeof LinksDeleteStoreShareLinkSchema.infer

export const LinksGetStoreLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetStoreLinkSchema = typeof LinksGetStoreLinkSchema.infer

export const LinksGetStoreSharesLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksGetStoreSharesLinkSchema = typeof LinksGetStoreSharesLinkSchema.infer

export const LinksSaveStoreAlertsLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksSaveStoreAlertsLinkSchema = typeof LinksSaveStoreAlertsLinkSchema.infer

export const LinksShareStoreLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksShareStoreLinkSchema = typeof LinksShareStoreLinkSchema.infer

export const LinksUpdateStoreLinkSchema = type(BeezUPCommonLink3Schema).and('unknown')

export type LinksUpdateStoreLinkSchema = typeof LinksUpdateStoreLinkSchema.infer

export const ListOfValueItemSchema = type({
  codeIdentifier: 'string',
  intIdentifier: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'position?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'translationText?': 'string',
}).describe('This object is used by LOV apis')

export type ListOfValueItemSchema = typeof ListOfValueItemSchema.infer

export const LoginRequestSchema = type({
  login: BeezUPCommonEmailSchema,
  password: type('string').describe('Your password'),
})

export type LoginRequestSchema = typeof LoginRequestSchema.infer

export const MapBeezUPColumnRequestSchema = type({
  beezUPColumnName: BeezUPCommonBeezUPColumnNameSchema,
})

export type MapBeezUPColumnRequestSchema = typeof MapBeezUPColumnRequestSchema.infer

export const MarginTypeSchema = type("'Tracker' | 'Global'")

export type MarginTypeSchema = typeof MarginTypeSchema.infer

export const PublicationStrategyKindSchema = type("'Delta' | 'Full'").describe(
  'Define the publication strategy kind, for that you have 2 choices \n* Delta - This is the recommanded publication strategy kind, this strategy will push to the marketplace only the difference between your catalog and the previous published feeds done by BeezUP. \n* Full - If you want to force the publication of all your catalog feeds to the marketplace. \n      !WARNING! Depending to the marketplace this operation will purge the existing offers on the marketplace that are not in the catalog or unknown from the publication feed referential.\n',
)

export type PublicationStrategyKindSchema = typeof PublicationStrategyKindSchema.infer

export const PublicationStrategySchema = type('string').describe('The Publication Type')

export type PublicationStrategySchema = typeof PublicationStrategySchema.infer

export const MarketplaceChannelCatalogPublicationOptionSchema = type({
  feedType: FeedTypeSchema,
  kind: PublicationStrategyKindSchema,
  link: LinksPublishCatalogToMarketplaceLinkSchema,
  strategy: PublicationStrategySchema,
  withUnpublish: 'boolean',
})

export type MarketplaceChannelCatalogPublicationOptionSchema =
  typeof MarketplaceChannelCatalogPublicationOptionSchema.infer

export const MarketplaceChannelCatalogLinksSchema = type({
  properties: LinksGetChannelCatalogMarketplacePropertiesLinkSchema,
  'publications?': LinksGetPublicationsLinkSchema,
  'publishOptions?': type(MarketplaceChannelCatalogPublicationOptionSchema).array(),
  settings: LinksGetChannelCatalogMarketplaceSettingsLinkSchema,
}).describe(
  'Indicate the actions you can do on a channel catalog. If the settings are valid, you will be able to access to the publication history.',
)

export type MarketplaceChannelCatalogLinksSchema = typeof MarketplaceChannelCatalogLinksSchema.infer

export const MarketplaceChannelCatalogLovLinksSchema = type({
  'cancelationReasonCodeLOV?': BeezUPCommonLOVLink3Schema,
  'carrierCodeLOV?': BeezUPCommonLOVLink3Schema,
  'marketplaceStorePropertyGroupLOV?': BeezUPCommonLOVLink3Schema,
  'marketplaceStorePropertyLOV?': BeezUPCommonLOVLink3Schema,
  'refundReasonCodeLOV?': BeezUPCommonLOVLink3Schema,
  'shippingMethodLOV?': BeezUPCommonLOVLink3Schema,
}).describe('Indicates the List Of Values related to the marketplace')

export type MarketplaceChannelCatalogLovLinksSchema =
  typeof MarketplaceChannelCatalogLovLinksSchema.infer

export const MarketplaceChannelCatalogSchema = type({
  apiSettingsStatus: BeezUPCommonApiSettingsStatusSchema,
  beezUPChannelCatalogId: BeezUPCommonChannelCatalogIdSchema,
  beezUPChannelId: BeezUPCommonChannelIdSchema,
  beezUPMarketplaceName: type('unknown').describe('The marketplace name'),
  beezUPStoreId: BeezUPCommonStoreIdSchema,
  beezUPStoreName: type('string').describe('The store name'),
  enabled: type('boolean').describe('The enabled status of the Channel Catalog'),
  links: MarketplaceChannelCatalogLinksSchema,
  lovLinks: MarketplaceChannelCatalogLovLinksSchema,
  'marketplaceAccountId?': BeezUPCommonMarketplaceAccountIdSchema,
  marketplaceBusinessCode: BeezUPCommonMarketplaceBusinessCodeSchema,
  marketplaceIsoCountryCodeAlpha2: type('string').describe(
    'The marketplace country iso code alpha 2 (see http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2#Decoding_table for more details)',
  ),
  marketplaceMarketPlaceId: type('string').describe(
    'The marketplace identifier in the marketplace',
  ),
  'marketplaceMerchantIdentifiers?': type({ '[string]': 'string' }).describe(
    'The marketplace merchant identifier list',
  ),
  marketplaceTechnicalCode: BeezUPCommonMarketplaceTechnicalCodeSchema,
}).describe(
  'This object indicates you the association between a channel catalog and a marketplace. The account identifier will be automatically defined based on your marketplace merchant identfier.',
)

export type MarketplaceChannelCatalogSchema = typeof MarketplaceChannelCatalogSchema.infer

export const MarketplaceChannelCatalogListLinksSchema = type({
  self: LinksGetMarketplaceChannelCatalogsLinkSchema,
})

export type MarketplaceChannelCatalogListLinksSchema =
  typeof MarketplaceChannelCatalogListLinksSchema.infer

export const MarketplaceChannelCatalogListSchema = type({
  links: MarketplaceChannelCatalogListLinksSchema,
  marketplaceChannelCatalogs: type(MarketplaceChannelCatalogSchema)
    .array()
    .describe('The list of marketplace channel catalog'),
}).describe('The marketplace channel catalog list')

export type MarketplaceChannelCatalogListSchema = typeof MarketplaceChannelCatalogListSchema.infer

export const MarketplaceOrderStatusSchema = type('string').describe('The marketplace order state')

export type MarketplaceOrderStatusSchema = typeof MarketplaceOrderStatusSchema.infer

export const MessageIdSchema = type('string').describe("The message identifier. It's a guid.")

export type MessageIdSchema = typeof MessageIdSchema.infer

export const OMReadyMarketplaceBusinessCodeResponseSchema = type(ListOfValueItemSchema).array()

export type OMReadyMarketplaceBusinessCodeResponseSchema =
  typeof OMReadyMarketplaceBusinessCodeResponseSchema.infer

export const PreviousFixPeriodInvoiceProrataInfoSchema = type({
  'amountAfterTax?': type('number').describe('The amout after tax of the previous invoice'),
  'amountToBePaid?': type('number').describe('The amount to be payed of the previous invoice'),
  'computedProrataToBeDeducted?': type('number').describe('The prorata amount'),
  'contractId?': type(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  ).describe('The contract id related to the previous invoice'),
  'fixedPeriodEndDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The fixed end period of the previous invoice'),
  'fixedPeriodStartDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The fixed start period of the previous invoice'),
  'invoiceNumber?': type('string').describe('The previous invoice number'),
}).describe('Describe the prorata info based on your previous invoice')

export type PreviousFixPeriodInvoiceProrataInfoSchema =
  typeof PreviousFixPeriodInvoiceProrataInfoSchema.infer

export const OfferContentSchema = type({
  contractBillingPeriodInfo: ContractBillingPeriodInfoSchema,
  contractBonusInfo: ContractBonusInfoSchema,
  contractClickInfo: ContractClickInfoSchema,
  contractCommitmentInfo: ContractCommitmentInfoSchema,
  contractDiscountInfo: ContractDiscountInfoSchema,
  contractMoneyInfo: ContractMoneyInfoSchema,
  contractStoreInfo: ContractStoreInfoSchema,
  'contractTerminationReason?': ContractTerminationReasonSchema,
  'contractTerminationReasonType?': ContractTerminationReasonTypeSchema,
  notifyVatExemption: type('boolean').describe(
    'Internal usage: Indicates if we have to notify you about VAT exemption.',
  ),
  previousFixPeriodInvoiceProrataInfo: PreviousFixPeriodInvoiceProrataInfoSchema,
})

export type OfferContentSchema = typeof OfferContentSchema.infer

export const OfferLinksSchema = type({ 'createContract?': LinksCreateContractLinkSchema }).describe(
  'The different actions you can make on this offer',
)

export type OfferLinksSchema = typeof OfferLinksSchema.infer

export const OfferSchema = type({
  'content?': OfferContentSchema,
  'info?': BeezUPCommonInfoSummariesSchema,
  'links?': OfferLinksSchema,
})

export type OfferSchema = typeof OfferSchema.infer

export const OfferFunctionalitySchema = type({
  functionalityCode: type('string').describe('The functionality code'),
  'maxValueInteger?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The max value in integer for this feature in this offer',
  ),
  'text?': type('string').describe('A description text of this feature'),
  unlimited: type('boolean').describe('Is this feature is unlimited for this offer?'),
})

export type OfferFunctionalitySchema = typeof OfferFunctionalitySchema.infer

export const PerformanceIndicatorFormulaParameterTypeSchema = type(
  "'Cost' | 'TotalSales' | 'Margin' | 'TotalSalesMinusCost' | 'MarginMinusCost' | 'OrderCount' | 'ClickCount' | 'SoldProductCount' | 'One'",
).describe('Indicate on which indicator or value you want to make your formula')

export type PerformanceIndicatorFormulaParameterTypeSchema =
  typeof PerformanceIndicatorFormulaParameterTypeSchema.infer

export const PerformanceIndicatorFormulaOperatorNameSchema = type("'Multiply' | 'Divide'")

export type PerformanceIndicatorFormulaOperatorNameSchema =
  typeof PerformanceIndicatorFormulaOperatorNameSchema.infer

export const PerformanceIndicatorFormulaSchema = type({
  'firstParameter?': PerformanceIndicatorFormulaParameterTypeSchema,
  'operatorName?': PerformanceIndicatorFormulaOperatorNameSchema,
  'secondParameter?': PerformanceIndicatorFormulaParameterTypeSchema,
  'thirdParameter?': type('number.integer').describe(
    'Indicate the value of the third parameter of your formula',
  ),
}).describe('The KPI formula')

export type PerformanceIndicatorFormulaSchema = typeof PerformanceIndicatorFormulaSchema.infer

export const ReportAdvancedFiltersSchema = type({
  'globalMarginPercent?': type('number.integer >= 0 & number.integer <= 100').describe(
    "If the margin type is 'Global', indicate the percentage of sale price.",
  ),
  'linkClickToOrderMaxDay?': type('number.integer >= 0 & number.integer <= 180').describe(
    'If the linkOrderType is OnClickDate, indicate the max day to search the click from the order',
  ),
  linkClickToOrderType: LinkClickToOrderTypeSchema,
  marginType: MarginTypeSchema,
  onlyDirectSales: type('boolean').describe(
    'If true, you will get only direct sales. Otherwise the indirect sales will be included.',
  ),
  onlyPaymentValidatedOrders: type('boolean').describe(
    'If true, you will get the only the orders with payment validated. Otherwise, you will get all orders validated or not.',
  ),
  performanceIndicatorFormula: PerformanceIndicatorFormulaSchema,
})

export type ReportAdvancedFiltersSchema = typeof ReportAdvancedFiltersSchema.infer

export const PerformanceIndicatorFilterOperatorNameSchema = type('string').describe(
  'Indicates the operator you want to apply on this indicator',
)

export type PerformanceIndicatorFilterOperatorNameSchema =
  typeof PerformanceIndicatorFilterOperatorNameSchema.infer

export const PerformanceIndicatorTypeSchema = type(
  "'ClickCount' | 'Cost' | 'OrderCount' | 'ProductCount' | 'SoldProductCount' | 'DisabledProductCount' | 'EnabledProductCount' | 'TotalSales' | 'Margin' | 'ROI' | 'PerformanceIndicator'",
).describe('Indicate on which indicator or value you want to make your formula')

export type PerformanceIndicatorTypeSchema = typeof PerformanceIndicatorTypeSchema.infer

export const PerformanceIndicatorFilterSchema = type({
  operatorName: PerformanceIndicatorFilterOperatorNameSchema,
  performanceIndicator: PerformanceIndicatorTypeSchema,
  value: type('number').describe('Indicates the filter value to apply on this indicator'),
})

export type PerformanceIndicatorFilterSchema = typeof PerformanceIndicatorFilterSchema.infer

export const ReportFilterPeriodTypeSchema = type(
  "'Custom' | 'Yesterday' | 'Last7Days' | 'LastWeek' | 'ThisMonth' | 'Last30Days' | 'LastMonth' | 'Last60Days' | 'Last90Days' | 'Last3Months'",
).describe('Indicates the period type we want use for the report filter')

export type ReportFilterPeriodTypeSchema = typeof ReportFilterPeriodTypeSchema.infer

export const ReportFilterCommonParametersSchema = type({
  advancedFilters: ReportAdvancedFiltersSchema,
  'beginPeriodUtcDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "The begin date period you want to get the report. It's required only in case of custom period type !",
  ),
  'categoryFilter?': BeezUPCommonCatalogCategoryFilterSchema,
  'channelId?': BeezUPCommonChannelIdSchema,
  'endPeriodUtcDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "The end date period you want to get the report. It's required only in case of custom period type !",
  ),
  'performanceIndicatorFilters?': type(PerformanceIndicatorFilterSchema).array(),
  periodType: ReportFilterPeriodTypeSchema,
}).describe('Contains common filter parameters')

export type ReportFilterCommonParametersSchema = typeof ReportFilterCommonParametersSchema.infer

export const OrderByDirectionSchema = type("'Ascending' | 'Descending'").describe(
  'Indicate which direction to order results by',
)

export type OrderByDirectionSchema = typeof OrderByDirectionSchema.infer

export const OrderedReportFilterCommonParametersSchema = type(ReportFilterCommonParametersSchema)
  .and(
    type({
      'orderBy?': PerformanceIndicatorTypeSchema,
      'orderByDirection?': OrderByDirectionSchema,
    }),
  )
  .describe('Contains common filter parameters with Order By functionnality')

export type OrderedReportFilterCommonParametersSchema =
  typeof OrderedReportFilterCommonParametersSchema.infer

export const ProductColumnsToDisplaySchema = type(
  type(BeezUPCommonCatalogColumnIdSchema).array(),
).and(type('0 <= unknown[] <= 1'))

export type ProductColumnsToDisplaySchema = typeof ProductColumnsToDisplaySchema.infer

export const ProductStateFilterSchema = type("'All' | 'Enabled' | 'Disabled'").describe(
  'You can filter on the product state.',
)

export type ProductStateFilterSchema = typeof ProductStateFilterSchema.infer

export const ReportTypeSchema = type("'ByChannel' | 'ByCategory' | 'ByProduct' | 'ByDay'").describe(
  'The report type',
)

export type ReportTypeSchema = typeof ReportTypeSchema.infer

export const OptimiseAllRequestSchema = type(OrderedReportFilterCommonParametersSchema).and(
  type({
    'analyticsProductColumnFilters?': AnalyticsProductColumnFiltersSchema,
    'productColumnsToDisplay?': ProductColumnsToDisplaySchema,
    'productState?': ProductStateFilterSchema,
    reportType: ReportTypeSchema,
    beginPeriodUtcDate: 'unknown',
    endPeriodUtcDate: 'unknown',
    advancedFilters: 'unknown',
  }),
)

export type OptimiseAllRequestSchema = typeof OptimiseAllRequestSchema.infer

export const PaginationRequestParametersSchema = type({
  'pageNumber?': BeezUPCommonPageNumberSchema,
  'pageSize?': BeezUPCommonPageSizeSchema,
})

export type PaginationRequestParametersSchema = typeof PaginationRequestParametersSchema.infer

export const OptimiseRequestSchema = type(OptimiseAllRequestSchema).and(
  PaginationRequestParametersSchema,
)

export type OptimiseRequestSchema = typeof OptimiseRequestSchema.infer

export const OrderHeaderLinksSchema = type({ self: LinksGetOrderLinkSchema })

export type OrderHeaderLinksSchema = typeof OrderHeaderLinksSchema.infer

export const OrderMerchantECommerceSoftwareNameSchema = type('string').describe(
  'The e-commerce software name of the merchant',
)

export type OrderMerchantECommerceSoftwareNameSchema =
  typeof OrderMerchantECommerceSoftwareNameSchema.infer

export const OrderMerchantECommerceSoftwareVersionSchema = type('string').describe(
  'The e-commece software version of the merchant',
)

export type OrderMerchantECommerceSoftwareVersionSchema =
  typeof OrderMerchantECommerceSoftwareVersionSchema.infer

export const ProcessingSchema = type('boolean').describe(
  'If true, there is currently a harvest or an order change in progress. Otherwise false.',
)

export type ProcessingSchema = typeof ProcessingSchema.infer

export const OrderHeaderSchema = type({
  accountId: AccountIdSchema,
  beezUPOrderId: BeezUPOrderIdSchema,
  'beezUPOrderUrl?': BeezUPCommonHttpUrlSchema,
  etag: EtagSchema,
  links: OrderHeaderLinksSchema,
  marketplaceBusinessCode: BeezUPCommonMarketplaceBusinessCodeSchema,
  marketplaceTechnicalCode: BeezUPCommonMarketplaceTechnicalCodeSchema,
  'order_Buyer_Name?': OrderBuyerNameSchema,
  'order_CurrencyCode?': BeezUPCommonCurrencyCodeSchema,
  'order_Invoice_Number?': type('string').describe('The order invoice number'),
  'order_Invoice_Uri?': type('string').describe('The order invoice URI'),
  order_LastModificationUtcDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The last modification UTC date done by BeezUP of this order'),
  order_MarketplaceLastModificationUtcDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The last modification UTC date done by the marketplace on this order'),
  order_MarketplaceOrderId: MarketplaceOrderIdSchema,
  'order_MerchantECommerceSoftwareName?': OrderMerchantECommerceSoftwareNameSchema,
  'order_MerchantECommerceSoftwareVersion?': OrderMerchantECommerceSoftwareVersionSchema,
  'order_MerchantOrderId?': OrderMerchantOrderIdSchema,
  order_PurchaseUtcDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The purchase date of this order'),
  order_Status_BeezUPOrderStatus: BeezUPOrderStatusSchema,
  'order_Status_MarketplaceOrderStatus?': MarketplaceOrderStatusSchema,
  'order_TotalPrice?': type('number').describe(
    'The total price of this order (corresponding to the amount paid by the customer)',
  ),
  processing: ProcessingSchema,
}).describe(
  'Describe the basic information related to an order. All properties with the prefix order_ are translated in the list of values /user/lov/OrderMetaInfoOrderDetails',
)

export type OrderHeaderSchema = typeof OrderHeaderSchema.infer

export const OrderLinksSchema = type(OrderHeaderLinksSchema).and(
  type({
    clearMerchantInfo: LinksClearMerchantOrderInfoLinkSchema,
    harvest: LinksHarvestOrderLinkSchema,
    history: LinksGetOrderHistoryLinkSchema,
    setMerchantInfo: LinksSetMerchantOrderInfoLinkSchema,
    self: 'unknown',
  }),
)

export type OrderLinksSchema = typeof OrderLinksSchema.infer

export const OrderItemSchema = type({
  beezUPOrderItemId: type('string').describe('The BeezUP identifier of the order Item'),
  'orderItem_BeezUPStoreId?': type('string').describe(
    'The store id in the beezup system related to the order item. This property will help you to match the order to the inventory system.',
  ),
  'orderItem_Condition?': type('string').describe(
    'The merchant product condition of the order item',
  ),
  'orderItem_ImageUrl?': type('string').describe('The URL of the image of the order item'),
  'orderItem_ItemPrice?': type('number').describe('The price of the order item'),
  'orderItem_ItemTax?': type('number').describe('The tax of the order item'),
  'orderItem_MarketPlaceProductId?': type('string').describe(
    'The marketplace product identifier of the order item',
  ),
  'orderItem_MarketplaceImageUri?': type('string').describe('The marketplace image uri'),
  'orderItem_MarketplaceProductUri?': type('string').describe(
    'The merchant product uri of the order item',
  ),
  'orderItem_MerchantImportedProductId?': type('string').describe(
    'The product id indicated in the catalog importation in BeezUP system for this order item. This property will help you to match the order to the inventory system.',
  ),
  'orderItem_MerchantImportedProductIdColumnName?': type('string').describe(
    'The column name for the product id indicated in the catalog importation in BeezUP system related to this order item. This property will help you to match the order to the inventory system.',
  ),
  'orderItem_MerchantImportedProductUrl?': type('string').describe(
    'The product url indicated in the catalog importation in BeezUP system related to this order item',
  ),
  'orderItem_MerchantProductId?': type('string').describe(
    'The merchant product id of the order item',
  ),
  'orderItem_MerchantProductIdColumnName?': type('string').describe(
    'The column name indicate in the mapping for the product id related to the order item',
  ),
  orderItem_OrderItemType: type('string').describe('The order item type of the order item'),
  'orderItem_Quantity?': type('number').describe('The quantity of the order item'),
  'orderItem_Shipping_Price?': type('number').describe('The shipping price of the order item'),
  'orderItem_Title?': type('string').describe('The title of the order item'),
  'orderItem_TotalPrice?': type('number').describe('The total price of the order item'),
  'orderItem_gtin?': type('string').describe('The order item gtin'),
}).describe(
  'Describe an order item. All properties with the prefix orderItem_ are translated in the list of values /user/lov/OrderMetaInfoOrderItems',
)

export type OrderItemSchema = typeof OrderItemSchema.infer

export const OrderTransitionLinksSchema = type(LinksChangeOrderLinkSchema)
  .array()
  .describe('Contains the authorized change actions for an order')

export type OrderTransitionLinksSchema = typeof OrderTransitionLinksSchema.infer

export const OrderSchema = type(OrderHeaderSchema).and(
  type({
    links: OrderLinksSchema,
    orderItems: type(OrderItemSchema).array(),
    'order_Buyer_AddressCity?': type('string').describe('The Buyer address city of this order'),
    'order_Buyer_AddressCountryIsoCodeAlpha2?': type('string').describe(
      'The Buyer address country iso code alpha 2 (see http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2#/decoding_table for more details)',
    ),
    'order_Buyer_AddressCountryName?': type('string').describe('The Buyer address country name'),
    'order_Buyer_AddressLine1?': type('string').describe('The Buyer address line 1 of this order'),
    'order_Buyer_AddressLine2?': type('string').describe('The Buyer address line 2 of this order'),
    'order_Buyer_AddressLine3?': type('string').describe('The Buyer address line 3 of this order'),
    'order_Buyer_AddressPostalCode?': type('string').describe(
      'The Buyer address postal code of this order',
    ),
    'order_Buyer_AddressStateOrRegion?': type('string').describe(
      'The Buyer address state or region of this order',
    ),
    'order_Buyer_Civility?': type('string').describe('The buyer civility for this order'),
    'order_Buyer_CompanyName?': type('string').describe('The buyer company name for this order'),
    'order_Buyer_Email?': type('string').describe('The email of the buyer for this order'),
    'order_Buyer_FirstName?': type('string').describe('Order Buyer first name'),
    'order_Buyer_Identifier?': type('string').describe('The buyer identifier for this order'),
    'order_Buyer_LastName?': type('string').describe('Order Buyer last name'),
    'order_Buyer_MobilePhone?': type('string').describe(
      'The mobile phone number of the buyer for this order',
    ),
    'order_Buyer_Phone?': type('string').describe('The phone number of the buyer for this order'),
    'order_Comment?': type('string').describe('The comment associated to this order'),
    'order_FulfilledBy?': type('string').describe('The order FulfilledBy'),
    'order_IsBusiness?': type('boolean').describe('The order IsBusiness'),
    'order_IsPrime?': type('boolean').describe(
      'Indicates if the order is considered as Prime (only on Amazon)',
    ),
    'order_MarketPlaceChannel?': type('string').describe(
      'Useful to identify the origin of the order. For example in Amazon.',
    ),
    'order_OrderItemsSourceUri?': type('string.url').describe(
      'Technical information: The url to the source of this order items. We received this information from the marketplace.\n',
    ),
    'order_OrderSourceUri?': type('string.url').describe(
      'Technical information: The url to the source of this order. We received this information from the marketplace.\n',
    ),
    'order_PayingUtcDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The UTC date of the payment of this order'),
    'order_PaymentMethod?': type('string').describe('The payment method of this order'),
    'order_Shipping_AddressCity?': type('string').describe(
      'The shipping address city of this order',
    ),
    'order_Shipping_AddressCountryIsoCodeAlpha2?': type('string').describe(
      'The shipping address country iso code alpha 2 (see http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2#/decoding_table for more details)',
    ),
    'order_Shipping_AddressCountryName?': type('string').describe(
      'The shipping address country name',
    ),
    'order_Shipping_AddressLine1?': type('string').describe(
      'The shipping address line 1 of this order',
    ),
    'order_Shipping_AddressLine2?': type('string').describe(
      'The shipping address line 2 of this order',
    ),
    'order_Shipping_AddressLine3?': type('string').describe(
      'The shipping address line 3 of this order',
    ),
    'order_Shipping_AddressName?': type('string').describe(
      'The name of the person in the shipping address for this order',
    ),
    'order_Shipping_AddressPostalCode?': type('string').describe(
      'The shipping address postal code of this order',
    ),
    'order_Shipping_AddressStateOrRegion?': type('string').describe(
      'The shipping address state or region of this order',
    ),
    'order_Shipping_Civility?': type('string').describe(
      'The civility of the person in the shipping address for this order',
    ),
    'order_Shipping_CompanyName?': type('string').describe(
      'The company name of the shipping address for this order',
    ),
    'order_Shipping_EarliestShipUtcDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The UTC date of the earliest ship for this order'),
    'order_Shipping_Email?': type('string').describe(
      'The email of the person in the shipping address for this order',
    ),
    'order_Shipping_FirstName?': type('string').describe('Order Shipping first name'),
    'order_Shipping_LastName?': type('string').describe('Order Shipping last name'),
    'order_Shipping_LatestShipUtcDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The UTC date of the latest ship for this order'),
    'order_Shipping_Method?': type('string').describe('The shipping method of this order'),
    'order_Shipping_MobilePhone?': type('string').describe(
      'The mobile phone number of the person in the shipping address for this order',
    ),
    'order_Shipping_Phone?': type('string').describe(
      'The phone number of the person in the shipping address for this order',
    ),
    'order_Shipping_Price?': type('number').describe('The shipping price of this order'),
    'order_Shipping_ShippingTax?': type('number').describe('The shipping tax for this order'),
    'order_TotalCommission?': type('number').describe('The total commission of this order'),
    'order_TotalTax?': type('number').describe('The total tax of this order'),
    transitionLinks: OrderTransitionLinksSchema,
    marketplaceTechnicalCode: 'unknown',
    accountId: 'unknown',
    beezUPOrderId: 'unknown',
    marketplaceBusinessCode: 'unknown',
    order_MarketplaceOrderId: 'unknown',
    order_Status_BeezUPOrderStatus: 'unknown',
    order_PurchaseUtcDate: 'unknown',
    order_LastModificationUtcDate: 'unknown',
    order_MarketplaceLastModificationUtcDate: 'unknown',
    processing: 'unknown',
    etag: 'unknown',
  }).describe(
    'Describe in details all informations related to an order. All properties with the prefix order_ are translated in the list of values /user/lov/OrderMetaInfoOrderDetails.',
  ),
)

export type OrderSchema = typeof OrderSchema.infer

export const OrderChangeTypeSchema = type('string').describe(
  'The business operation type that can be done on an order',
)

export type OrderChangeTypeSchema = typeof OrderChangeTypeSchema.infer

export const OrderExportationReportingProcessingStatusSchema = type(
  "'None' | 'InProgress' | 'Done' | 'Failed' | 'AlreadyInProgress' | 'Aborted' | 'Suspended'",
)

export type OrderExportationReportingProcessingStatusSchema =
  typeof OrderExportationReportingProcessingStatusSchema.infer

export const OrderExportationReportingSchema = type({
  'abortionUtcDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'beginUtcDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'blobNameUri?': 'string',
  'endUtcDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  enqueuedUtcDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'errorMessage?': 'string',
  executionUUID: 'string.uuid',
  'expirationUtcDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'failureUtcDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  ipAddress: 'string',
  'jsonCriteria?': type('string').describe('Raw representation of the JSON'),
  'lastUpdateUtcDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'orderCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  processingStatus: OrderExportationReportingProcessingStatusSchema,
  'remainingOrderCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'resumedUtcDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  sourceType: SourceTypeSchema,
  'sourceUserId?': BeezUPCommonUserIdSchema,
  sourceUserName: 'string',
  'suspendedUtcDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'timeoutDuration?': 'string',
  'warningMessage?': 'string',
}).describe('Represent the reporting of the Order report exportations')

export type OrderExportationReportingSchema = typeof OrderExportationReportingSchema.infer

export const OrderExportationsLinksSchema = type({ self: LinksGetOrderExportationsLinkSchema })

export type OrderExportationsLinksSchema = typeof OrderExportationsLinksSchema.infer

export const OrderExportationsSchema = type({
  exportations: type(OrderExportationReportingSchema).array(),
  links: OrderExportationsLinksSchema,
  'paginationResult?': BeezUPCommonPaginationResultSchema,
}).describe(
  'The list of Order report exportations.\\\nThe paginationResult properties can be null if the list is empty.\n',
)

export type OrderExportationsSchema = typeof OrderExportationsSchema.infer

export const OrderHarvestErrorValueSchema = type({
  errorMessage: 'string',
  technicalCodePropertyName: 'string',
})

export type OrderHarvestErrorValueSchema = typeof OrderHarvestErrorValueSchema.infer

export const OrderHarvestErrorsSchema = type({ '[string]': OrderHarvestErrorValueSchema }).describe(
  'The key is the OrderMetaInfo.',
)

export type OrderHarvestErrorsSchema = typeof OrderHarvestErrorsSchema.infer

export const OrderHeaderWithLinksSchema = type(OrderHeaderSchema).and(
  type({ links: OrderHeaderLinksSchema }),
)

export type OrderHeaderWithLinksSchema = typeof OrderHeaderWithLinksSchema.infer

export const OrderHistorySchema = type({
  'changeOrderReportings?': type(ChangeOrderReportingSchema)
    .array()
    .describe('The list of change order operation'),
  'harvestOrderReportings?': type(HarvestOrderReportingSchema).array(),
  'lastModificationUtcDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe('Describe the history related to an order')

export type OrderHistorySchema = typeof OrderHistorySchema.infer

export const OrderIndexLinksSchema = type({
  autoTransitions: LinksGetAutomaticTransitionsLinkSchema,
  clearMerchantInfos: LinksClearMerchantOrderInfoListLinkSchema,
  export: LinksExportOrdersLinkSchema,
  'exportations?': LinksGetOrderExportationsLinkSchema,
  harvest: LinksHarvestAllLinkSchema,
  lightOrders: LinksGetOrderListLightLinkSchema,
  orders: LinksGetOrderListFullLinkSchema,
  self: LinksGetOrderIndexLinkSchema,
  setMerchantInfos: LinksSetMerchantOrderInfoListLinkSchema,
  status: LinksGetMarketplaceAccountsSynchronizationLinkSchema,
}).describe('Gives you all entry point operations you can do on this API')

export type OrderIndexLinksSchema = typeof OrderIndexLinksSchema.infer

export const OrderIndexLovLinksSchema = type({
  orderChangeBusinessOperationType: BeezUPCommonLOVLink3Schema,
  orderProperty: BeezUPCommonLOVLink3Schema,
  orderPropertyPosted: BeezUPCommonLOVLink3Schema,
  orderState: BeezUPCommonLOVLink3Schema,
}).describe(
  'Gives you all the LOV to get the translations realated to operation name, codes, property names and statuses.',
)

export type OrderIndexLovLinksSchema = typeof OrderIndexLovLinksSchema.infer

export const OrderIndexSchema = type({
  links: OrderIndexLinksSchema,
  lovLinks: OrderIndexLovLinksSchema,
})

export type OrderIndexSchema = typeof OrderIndexSchema.infer

export const OrderInvoiceDesignSettingsSchema = type({
  'footerContentHtml?': FooterContentHtmlSchema,
  'headerContentHtml?': HeaderContentHtmlSchema,
})

export type OrderInvoiceDesignSettingsSchema = typeof OrderInvoiceDesignSettingsSchema.infer

export const OrderListDateSearchTypeSchema = type(
  "'Modification' | 'Purchase' | 'MarketPlaceModification'",
).describe('Indicates on which date you want to make the filter')

export type OrderListDateSearchTypeSchema = typeof OrderListDateSearchTypeSchema.infer

export const OrderListLinksSchema = type({
  clearMerchantInfos: LinksClearMerchantOrderInfoListLinkSchema,
  export: LinksExportOrdersLinkSchema,
  harvest: LinksHarvestAllLinkSchema,
  setMerchantInfos: LinksSetMerchantOrderInfoListLinkSchema,
  status: LinksGetMarketplaceAccountsSynchronizationLinkSchema,
}).describe('The list of actions you can do from the order list response')

export type OrderListLinksSchema = typeof OrderListLinksSchema.infer

export const OrderListFullLinksSchema = type(OrderListLinksSchema).and(
  type({
    self: LinksGetOrderListFullLinkSchema,
    harvest: 'unknown',
    setMerchantInfos: 'unknown',
    clearMerchantInfos: 'unknown',
    export: 'unknown',
    status: 'unknown',
  }),
)

export type OrderListFullLinksSchema = typeof OrderListFullLinksSchema.infer

export const OrderListFullSchema = type({
  links: OrderListFullLinksSchema,
  orders: type(OrderSchema).array(),
  'paginationResult?': BeezUPCommonPaginationResultSchema,
}).describe(
  'The order list with all information we have from the orders and its items.\\\nThe paginationResult properties can be null if the list is empty.\n',
)

export type OrderListFullSchema = typeof OrderListFullSchema.infer

export const OrderWithLinksSchema = type(OrderSchema).and(
  type({ links: OrderLinksSchema, transitionLinks: OrderTransitionLinksSchema }),
)

export type OrderWithLinksSchema = typeof OrderWithLinksSchema.infer

export const PaginationResultLinksSchema = type({
  first: Link3Schema,
  last: Link3Schema,
  'next?': Link3Schema,
  'previous?': Link3Schema,
}).describe("The navigation links 'first', 'last', 'next', 'previous'")

export type PaginationResultLinksSchema = typeof PaginationResultLinksSchema.infer

export const PaginationResultSchema = type({
  entryCount: type('number.integer >= 0').describe('The entry count currently returned'),
  links: PaginationResultLinksSchema,
  pageCount: type('number.integer >= 0').describe('The page count'),
  totalEntryCount: type('number.integer >= 0').describe('The total entry count'),
})

export type PaginationResultSchema = typeof PaginationResultSchema.infer

export const OrderListFullWithLinksSchema = type({
  links: OrderListFullLinksSchema,
  orders: type(OrderWithLinksSchema).array(),
  paginationResult: PaginationResultSchema,
})

export type OrderListFullWithLinksSchema = typeof OrderListFullWithLinksSchema.infer

export const OrderListLightLinksSchema = type(OrderListLinksSchema).and(
  type({
    self: LinksGetOrderListLightLinkSchema,
    harvest: 'unknown',
    setMerchantInfos: 'unknown',
    clearMerchantInfos: 'unknown',
    export: 'unknown',
    status: 'unknown',
  }),
)

export type OrderListLightLinksSchema = typeof OrderListLightLinksSchema.infer

export const OrderListLightSchema = type({
  links: OrderListLightLinksSchema,
  orders: type(OrderHeaderSchema).array(),
  'paginationResult?': BeezUPCommonPaginationResultSchema,
}).describe(
  'The order list with minimum information we have from the orders.\\\nThe paginationResult properties can be null if the list is empty.\n',
)

export type OrderListLightSchema = typeof OrderListLightSchema.infer

export const OrderListLightWithLinksSchema = type({
  links: OrderListLightLinksSchema,
  orders: type(OrderHeaderWithLinksSchema).array(),
  paginationResult: PaginationResultSchema,
})

export type OrderListLightWithLinksSchema = typeof OrderListLightWithLinksSchema.infer

export const PageNumberSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
).describe('Indicates the page number')

export type PageNumberSchema = typeof PageNumberSchema.infer

export const PageSizeSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 25 & number.integer <= 100',
).describe('Indicate the order count per page')

export type PageSizeSchema = typeof PageSizeSchema.infer

export const OrderListRequestSchema = type(OrderListRequestWithoutPaginationSchema).and(
  type({
    pageNumber: PageNumberSchema,
    pageSize: PageSizeSchema,
    beginPeriodUtcDate: 'unknown',
    endPeriodUtcDate: 'unknown',
  }),
)

export type OrderListRequestSchema = typeof OrderListRequestSchema.infer

export const PreviewOrderInvoiceRequestSchema = type({
  'invoiceSequenceNumber?': InvoiceSequenceNumberSchema,
})

export type PreviewOrderInvoiceRequestSchema = typeof PreviewOrderInvoiceRequestSchema.infer

export const PreviewOrderInvoiceResponseSchema = type({
  invoiceHtmlContent: InvoiceContentHtmlSchema,
})

export type PreviewOrderInvoiceResponseSchema = typeof PreviewOrderInvoiceResponseSchema.infer

export const ProductSchema = type({
  categoryId: BeezUPCommonCatalogCategoryIdSchema,
  exists: type('boolean').describe('Indicates if the product exists in the current catalog'),
  productId: BeezUPCommonProductIdSchema,
  values: ProductValuesSchema,
}).describe('Represent a catalog product')

export type ProductSchema = typeof ProductSchema.infer

export const ProductListSchema = type({
  paginationResult: BeezUPCommonPaginationResultSchema,
  products: type(ProductSchema).array(),
})

export type ProductListSchema = typeof ProductListSchema.infer

export const ProductOverridesSchema = type({ '[string]': 'string' }).describe(
  'The key is the channel column identifier',
)

export type ProductOverridesSchema = typeof ProductOverridesSchema.infer

export const ProductOverridesCopyResponseSchema = type({ '[string]': 'string' }).describe(
  'Product overrides compatibilites list',
)

export type ProductOverridesCopyResponseSchema = typeof ProductOverridesCopyResponseSchema.infer

export const ProductSampleSchema = type({ 'productValues?': ProductValuesSchema }).describe(
  'Describe a product sample',
)

export type ProductSampleSchema = typeof ProductSampleSchema.infer

export const ProfilePictureSelectedSchema = type("'gravatar' | 'initials' | 'uploaded'").describe(
  'Your profile picture choice about usage of gravatar picture, initials picture or uploaded picture.',
)

export type ProfilePictureSelectedSchema = typeof ProfilePictureSelectedSchema.infer

export const ProfilePictureInfoSchema = type({
  profilePictureSelected: ProfilePictureSelectedSchema,
  'profilePictureUrl?': ProfilePictureUrlSchema,
})

export type ProfilePictureInfoSchema = typeof ProfilePictureInfoSchema.infer

export const ProfilePictureInfoResponseLinksSchema = type({
  save: LinksSaveProfilePictureInfoLinkSchema,
  self: LinksGetProfilePictureInfoLinkSchema,
})

export type ProfilePictureInfoResponseLinksSchema =
  typeof ProfilePictureInfoResponseLinksSchema.infer

export const ProfilePictureInfoWithDefaultSchema = type(ProfilePictureInfoSchema).and(
  type({
    gravatarProfilePictureUrl: GravatarProfilePictureUrlSchema,
    initialsProfilePictureUrl: InitialsProfilePictureUrlSchema,
    profilePictureSelected: 'unknown',
  }),
)

export type ProfilePictureInfoWithDefaultSchema = typeof ProfilePictureInfoWithDefaultSchema.infer

export const ProfilePictureInfoResponseSchema = type({
  links: ProfilePictureInfoResponseLinksSchema,
  profilePictureInfo: ProfilePictureInfoWithDefaultSchema,
})

export type ProfilePictureInfoResponseSchema = typeof ProfilePictureInfoResponseSchema.infer

export const PublicChannelIndexSchema = type({
  'channels?': type({ '[string]': LinksGetChannelsLinkSchema }).describe(
    'The key is the country iso code',
  ),
  'links?': type({
    'channelCountryLov?': LinksGetPublicListOfValuesLinkSchema,
    'channelTypeLov?': LinksGetPublicListOfValuesLinkSchema,
    'sectorLov?': LinksGetPublicListOfValuesLinkSchema,
    'self?': LinksGetChannelsIndexLinkSchema,
  }),
})

export type PublicChannelIndexSchema = typeof PublicChannelIndexSchema.infer

export const PublicChannelInfoSchema = type({
  homeUrl: type('string.url').describe('The channel home url'),
  logoUrl: type('string.url').describe('The channel logo url'),
  name: type('string').describe('The channel name'),
  'sectors?': type('string[]').describe('The sector list related to a channel'),
  types: type('string[]').describe('The type list related to a channel'),
})

export type PublicChannelInfoSchema = typeof PublicChannelInfoSchema.infer

export const PublicChannelInfoListSchema = type({
  'channels?': type(PublicChannelInfoSchema).array(),
  'links?': type({ 'self?': LinksGetChannelsLinkSchema }),
})

export type PublicChannelInfoListSchema = typeof PublicChannelInfoListSchema.infer

export const PublicListOfValuesResponseLinksSchema = type({
  'self?': LinksGetPublicListOfValuesLinkSchema,
})

export type PublicListOfValuesResponseLinksSchema =
  typeof PublicListOfValuesResponseLinksSchema.infer

export const PublicListOfValuesResponseSchema = type({
  'items?': type(BeezUPCommonListOfValueItemSchema).array(),
  'links?': PublicListOfValuesResponseLinksSchema,
})

export type PublicListOfValuesResponseSchema = typeof PublicListOfValuesResponseSchema.infer

export const PublicLovLinksSchema = type({
  '[string]': LinksGetPublicListOfValuesLinkSchema,
}).describe('List of lov link. The key is the list name.')

export type PublicLovLinksSchema = typeof PublicLovLinksSchema.infer

export const PublicLovIndexLinksSchema = type({
  'lists?': PublicLovLinksSchema,
  'self?': LinksGetPublicLovIndexLinkSchema,
})

export type PublicLovIndexLinksSchema = typeof PublicLovIndexLinksSchema.infer

export const PublicLovIndexSchema = type({ 'links?': PublicLovIndexLinksSchema })

export type PublicLovIndexSchema = typeof PublicLovIndexSchema.infer

export const PublishCatalogToMarketplaceRequestSchema = type({
  feedType: FeedTypeSchema,
  publicationStrategyKind: PublicationStrategyKindSchema,
  withUnpublish: type('boolean').describe(
    'In full publication strategy kind, for some marktetplace, you can ask to unpublish or not your existing feeds on the markeptlace absent from your exported catalog.',
  ),
}).describe('Publish the catalog to the marketplace')

export type PublishCatalogToMarketplaceRequestSchema =
  typeof PublishCatalogToMarketplaceRequestSchema.infer

export const RandomProductListSchema = type({ products: type(ProductSchema).array() })

export type RandomProductListSchema = typeof RandomProductListSchema.infer

export const RegisterRequestSchema = type({
  'commercialOwnerUserId?': type('string.uuid').describe(
    'The user id of your commercial in BeezUP.',
  ),
  'cultureName?': type('string').describe(
    'Can be null. Default: en-GB. The culture name you want to use. FYI. \\\nThe email activation will use this culture.\n',
  ),
  email: type('string').describe('Your email. We refuse disposable email.'),
  password: type('string').describe(
    'The password you want to use for your new account. \\\nThe password length must be greater or equals to 6 and lower or equals to 128. \\\nThe password must contains at least one number and one special character\n',
  ),
})

export type RegisterRequestSchema = typeof RegisterRequestSchema.infer

export const ReportByCategoryLinksSchema = type({
  'disableProducts?': LinksOptimiseByCategoryLinkSchema,
  'enableProducts?': LinksOptimiseByCategoryLinkSchema,
})

export type ReportByCategoryLinksSchema = typeof ReportByCategoryLinksSchema.infer

export const ReportByCategorySchema = type({
  allProductCount: type('number.integer').describe(
    'The product count for this category. This includes all the products that have been imported and can still have associated clicks and orders.',
  ),
  catalogCategoryId: BeezUPCommonCatalogCategoryIdSchema,
  'catalogCategoryPath?': BeezUPCommonCatalogCategoryPathSchema,
  catalogProductCount: type('number.integer').describe(
    'The catalog product count for this category. This includes all products that are still present in your imported catalog.',
  ),
  clickCount: type('number.integer').describe('The click count for this category'),
  cost: type('number').describe('The cost for this category'),
  enabledProductCount: type('number.integer').describe(
    'The enabled product count for this category. This includes all products that are still present in your imported catalog and have not been disabled via the optimisation feature.',
  ),
  links: ReportByCategoryLinksSchema,
  'margin?': type('number').describe('The margin for this category'),
  orderCount: type('number.integer').describe('The order count for this category'),
  performanceIndicator: type('number').describe(
    'The performance indicator based on the performance indicator formula indicated in the request for this category',
  ),
  'roi?': type('number').describe('The Return On Investment for this category'),
  soldProductCount: type('number.integer').describe(
    'The product sold count count for this category',
  ),
  totalSales: type('number').describe('The total sales for this category'),
})

export type ReportByCategorySchema = typeof ReportByCategorySchema.infer

export const ReportByCategoryRequestSchema = type(OrderedReportFilterCommonParametersSchema).and(
  PaginationRequestParametersSchema,
)

export type ReportByCategoryRequestSchema = typeof ReportByCategoryRequestSchema.infer

export const ReportByCommonResponseLinksSchema = type({
  'disableAllProducts?': LinksOptimiseAllLinkSchema,
  'disableProducts?': LinksOptimiseLinkSchema,
  'enableAllProducts?': LinksOptimiseAllLinkSchema,
  'enableProducts?': LinksOptimiseLinkSchema,
})

export type ReportByCommonResponseLinksSchema = typeof ReportByCommonResponseLinksSchema.infer

export const ReportByCategoryResponseLinksSchema = ReportByCommonResponseLinksSchema

export type ReportByCategoryResponseLinksSchema = typeof ReportByCategoryResponseLinksSchema.infer

export const ReportByCategoryResponseSchema = type({
  'categories?': type(ReportByCategorySchema).array(),
  'currencyCode?': BeezUPCommonCurrencyCodeSchema,
  'links?': ReportByCategoryResponseLinksSchema,
  'paginationResult?': BeezUPCommonPaginationResultSchema,
})

export type ReportByCategoryResponseSchema = typeof ReportByCategoryResponseSchema.infer

export const ReportByChannelLinksSchema = type({
  'disableProducts?': LinksOptimiseByChannelLinkSchema,
  'enableProducts?': LinksOptimiseByChannelLinkSchema,
})

export type ReportByChannelLinksSchema = typeof ReportByChannelLinksSchema.infer

export const ReportByChannelSchema = type({
  catalogProductCount: type('number.integer').describe('The catalog product count'),
  channel: BeezUPCommonChannelBasicInfoSchema,
  clickCount: type('number.integer').describe('The click count'),
  cost: type('number').describe('The cost for'),
  enabledProductCount: type('number.integer').describe('The enabled product count'),
  links: ReportByChannelLinksSchema,
  'margin?': type('number').describe('The margin'),
  orderCount: type('number.integer').describe('The order count'),
  performanceIndicator: type('number').describe(
    'The performance indicator based on the performance indicator formula indicated in the request',
  ),
  'roi?': type('number').describe('The Return On Investment'),
  soldProductCount: type('number.integer').describe('The product sold count count'),
  totalSales: type('number').describe('The total sales'),
})

export type ReportByChannelSchema = typeof ReportByChannelSchema.infer

export const ReportByChannelRequestSchema = type(OrderedReportFilterCommonParametersSchema).and(
  PaginationRequestParametersSchema,
)

export type ReportByChannelRequestSchema = typeof ReportByChannelRequestSchema.infer

export const ReportByChannelResponseLinksSchema = ReportByCommonResponseLinksSchema

export type ReportByChannelResponseLinksSchema = typeof ReportByChannelResponseLinksSchema.infer

export const ReportByChannelResponseSchema = type({
  channels: type(ReportByChannelSchema).array(),
  currencyCode: BeezUPCommonCurrencyCodeSchema,
  links: ReportByChannelResponseLinksSchema,
  paginationResult: BeezUPCommonPaginationResultSchema,
})

export type ReportByChannelResponseSchema = typeof ReportByChannelResponseSchema.infer

export const ReportByDayAllChannelsSchema = type({
  clickCount: type('number.integer').describe('The click count'),
  cost: type('number').describe('The cost'),
  margin: type('number').describe('The margin'),
  orderCount: type('number.integer').describe('The order count'),
  performanceIndicator: type('number').describe(
    'The performance indicator based on the performance indicator formula indicated in the request',
  ),
  roi: type('number').describe('The Return On Investment'),
  soldProductCount: type('number.integer').describe('The product sold count count'),
  totalSales: type('number').describe('The total sales'),
})

export type ReportByDayAllChannelsSchema = typeof ReportByDayAllChannelsSchema.infer

export const ReportByDayByChannelSchema = type(ReportByDayAllChannelsSchema).and(
  type({ channel: BeezUPCommonChannelBasicInfoSchema }),
)

export type ReportByDayByChannelSchema = typeof ReportByDayByChannelSchema.infer

export const ReportByDaySchema = type({
  allChannels: ReportByDayAllChannelsSchema,
  byChannels: type(ReportByDayByChannelSchema).array(),
  day: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
})

export type ReportByDaySchema = typeof ReportByDaySchema.infer

export const ReportByDayGlobalAllChannelsSchema = type({
  performanceIndicator: type('number').describe('Indicates the global performance indicator'),
})

export type ReportByDayGlobalAllChannelsSchema = typeof ReportByDayGlobalAllChannelsSchema.infer

export const ReportByDayGlobalByChannelSchema = type(ReportByDayGlobalAllChannelsSchema).and(
  type({ channel: BeezUPCommonChannelBasicInfoSchema }),
)

export type ReportByDayGlobalByChannelSchema = typeof ReportByDayGlobalByChannelSchema.infer

export const ReportByDayGlobalSchema = type({
  allChannels: ReportByDayGlobalAllChannelsSchema,
  byChannels: type(ReportByDayGlobalByChannelSchema).array(),
})

export type ReportByDayGlobalSchema = typeof ReportByDayGlobalSchema.infer

export const ReportByDayResponseSchema = type({
  currencyCode: BeezUPCommonCurrencyCodeSchema,
  days: type(ReportByDaySchema).array(),
  globalPerformanceIndicators: ReportByDayGlobalSchema,
})

export type ReportByDayResponseSchema = typeof ReportByDayResponseSchema.infer

export const ReportByDayPerStoreResponseSchema = type({
  '[string]': ReportByDayResponseSchema,
}).describe('The key is the StoreId.')

export type ReportByDayPerStoreResponseSchema = typeof ReportByDayPerStoreResponseSchema.infer

export const ReportByDayRequestSchema = type({
  'advancedFilters?': ReportAdvancedFiltersSchema,
  beginPeriodUtcDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The begin date of the period for the report'),
  'catalogCategoryId?': BeezUPCommonCatalogCategoryIdSchema,
  'channelIds?': type(BeezUPCommonChannelIdSchema)
    .array()
    .describe('Indicate the channel identifier list'),
  endPeriodUtcDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The end date of the period for the report'),
  'productId?': BeezUPCommonProductIdSchema,
})

export type ReportByDayRequestSchema = typeof ReportByDayRequestSchema.infer

export const ReportByProductAllChannelsLinksSchema = type({
  disableProductForAllChannels: LinksOptimiseByProductLinkSchema,
  enableProductForAllChannels: LinksOptimiseByProductLinkSchema,
})

export type ReportByProductAllChannelsLinksSchema =
  typeof ReportByProductAllChannelsLinksSchema.infer

export const ReportByProductOneChannelLinksSchema = type({
  disableProductForOneChannel: LinksOptimiseByProductLinkSchema,
  enableProductForOneChannel: LinksOptimiseByProductLinkSchema,
  productInfo: LinksGetChannelCatalogProductInfoLinkSchema,
}).describe(
  'If the report concerned one product for one channel the channel catalog product info will give you all you need to enable or disable the product.',
)

export type ReportByProductOneChannelLinksSchema = typeof ReportByProductOneChannelLinksSchema.infer

export const ReportByProductLinksSchema = type({
  'allChannelsLinks?': ReportByProductAllChannelsLinksSchema,
  'oneChannelLinks?': ReportByProductOneChannelLinksSchema,
}).describe('Depending if the report concerned multiple channels or one channel.')

export type ReportByProductLinksSchema = typeof ReportByProductLinksSchema.infer

export const ReportByProductSchema = type({
  channelCount: type('number.integer').describe(
    'The channel count where this product can be enabled',
  ),
  clickCount: type('number.integer').describe('The click count for this product'),
  cost: type('number').describe('The cost for this product'),
  enabledOnChannelCount: type('number.integer').describe(
    'The count of channel where this product is enabled',
  ),
  links: ReportByProductLinksSchema,
  'margin?': type('number').describe('The margin for this product'),
  orderCount: type('number.integer').describe('The order count for this product'),
  performanceIndicator: type('number').describe(
    'The performance indicator based on the performance indicator formula indicated in the request for this product',
  ),
  product: BeezUPCommonProductBasicInfoSchema,
  'roi?': type('number').describe('The Return On Investment for this product'),
  soldProductCount: type('number.integer').describe(
    'The product sold count count for this product',
  ),
  totalSales: type('number').describe('The total sales for this product'),
})

export type ReportByProductSchema = typeof ReportByProductSchema.infer

export const ReportByProductRequestSchema = type(
  type(OrderedReportFilterCommonParametersSchema).and(PaginationRequestParametersSchema),
).and(
  type({
    'analyticsProductColumnFilters?': AnalyticsProductColumnFiltersSchema,
    'productColumnsToDisplay?': ProductColumnsToDisplaySchema,
    productState: ProductStateFilterSchema,
    beginPeriodUtcDate: 'unknown',
    endPeriodUtcDate: 'unknown',
    advancedFilters: 'unknown',
  }),
)

export type ReportByProductRequestSchema = typeof ReportByProductRequestSchema.infer

export const ReportByProductResponseLinksSchema = ReportByCommonResponseLinksSchema

export type ReportByProductResponseLinksSchema = typeof ReportByProductResponseLinksSchema.infer

export const ReportByProductResponseSchema = type({
  currencyCode: BeezUPCommonCurrencyCodeSchema,
  links: ReportByProductResponseLinksSchema,
  paginationResult: BeezUPCommonPaginationResultSchema,
  products: type(ReportByProductSchema).array(),
})

export type ReportByProductResponseSchema = typeof ReportByProductResponseSchema.infer

export const ReportFilterLinksSchema = type({
  'delete?': LinksDeleteReportFilterLinkSchema,
  'save?': LinksSaveReportFilterLinkSchema,
  'self?': LinksGetReportFilterLinkSchema,
}).describe('Indicates the actions you can do on this report filter')

export type ReportFilterLinksSchema = typeof ReportFilterLinksSchema.infer

export const ReportFilterParametersSchema = type(ReportFilterCommonParametersSchema).and(
  type({
    'analyticsProductColumnFilters?': AnalyticsProductColumnFiltersSchema,
    'productColumnsToDisplay?': ProductColumnsToDisplaySchema,
    'productState?': ProductStateFilterSchema,
    reportType: ReportTypeSchema,
    beginPeriodUtcDate: 'unknown',
    endPeriodUtcDate: 'unknown',
    advancedFilters: 'unknown',
  }),
)

export type ReportFilterParametersSchema = typeof ReportFilterParametersSchema.infer

export const ReportFilterSchema = type({
  'links?': ReportFilterLinksSchema,
  parameters: ReportFilterParametersSchema,
  reportFilterId: type(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  ).describe('Report filter identifier'),
  reportFilterName: type('string').describe('Report filter name'),
})

export type ReportFilterSchema = typeof ReportFilterSchema.infer

export const ReportFilterHeaderLinksSchema = type({ self: LinksGetReportFilterLinkSchema })

export type ReportFilterHeaderLinksSchema = typeof ReportFilterHeaderLinksSchema.infer

export const ReportFilterHeaderSchema = type({
  links: ReportFilterHeaderLinksSchema,
  reportFilterId: type(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  ).describe('Report filter identifier'),
  reportFilterName: type('string').describe('Report filter name'),
  reportType: ReportTypeSchema,
})

export type ReportFilterHeaderSchema = typeof ReportFilterHeaderSchema.infer

export const ReportFiltersLinksSchema = type({
  save: LinksSaveReportFilterLinkSchema,
  self: LinksGetReportFiltersLinkSchema,
})

export type ReportFiltersLinksSchema = typeof ReportFiltersLinksSchema.infer

export const ReportFilterListSchema = type({
  links: ReportFiltersLinksSchema,
  reportFilters: type(ReportFilterHeaderSchema).array(),
})

export type ReportFilterListSchema = typeof ReportFilterListSchema.infer

export const RuleLastExecutionStatusSchema = type(
  "'InProgress' | 'Succeeded' | 'Failed' | 'Unknown'",
).describe('The status of the last execution')

export type RuleLastExecutionStatusSchema = typeof RuleLastExecutionStatusSchema.infer

export const RuleLinksSchema = type({
  'delete?': LinksDeleteRuleLinkSchema,
  'disable?': LinksDisableRuleLinkSchema,
  'enable?': LinksEnableRuleLinkSchema,
  'movedown?': LinksMoveDownRuleLinkSchema,
  'moveup?': LinksMoveUpRuleLinkSchema,
  'reportFilter?': LinksGetReportFilterLinkSchema,
  'run?': LinksRunRuleLinkSchema,
  self: LinksGetRuleLinkSchema,
  'update?': LinksUpdateRuleLinkSchema,
}).describe('Links to retrieve/action on other entities')

export type RuleLinksSchema = typeof RuleLinksSchema.infer

export const RuleSchema = type({
  actionName: OptimisationActionNameSchema,
  enabled: type('boolean').describe('Is the rule enabled'),
  'lastExecutionStatus?': RuleLastExecutionStatusSchema,
  'lastExecutionUtcDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The utc date of the last execution'),
  links: RuleLinksSchema,
  position: type('number.integer').describe('Rule execution position'),
  reportFilterId: type(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  ).describe('Report filter identifier linked to the rule'),
  ruleId: type(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  ).describe('The identifier of the rule'),
  ruleName: type('string').describe('The name of the rule'),
  'validityEndUtcDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Rule validity end utc date'),
  'validityStartUtcDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Rule validity start utc date'),
})

export type RuleSchema = typeof RuleSchema.infer

export const RuleExecutionReportingErrorTypeSchema = type(
  "'ChannelNotPresent' | 'StoreIsInSystemBlockState'",
).describe('The error type for this execution if any')

export type RuleExecutionReportingErrorTypeSchema =
  typeof RuleExecutionReportingErrorTypeSchema.infer

export const RuleExecutionReportingExecutionSourceSchema = type("'Scheduler' | 'User'").describe(
  'The requestor type for the execution of the rule',
)

export type RuleExecutionReportingExecutionSourceSchema =
  typeof RuleExecutionReportingExecutionSourceSchema.infer

export const RuleExecutionReportingLinksSchema = type({ 'rule?': LinksGetRuleLinkSchema }).describe(
  'Links to retrieve/action on this rule execution',
)

export type RuleExecutionReportingLinksSchema = typeof RuleExecutionReportingLinksSchema.infer

export const RuleExecutionReportingStatusSchema = type(
  "'InProgress' | 'Succeeded' | 'AlreadyInProgress' | 'Aborted' | 'Failed' | 'Unknown'",
).describe('The status of the execution of the rule')

export type RuleExecutionReportingStatusSchema = typeof RuleExecutionReportingStatusSchema.infer

export const RuleExecutionReportingSchema = type({
  'activeAffectedProductCount?': type('number.integer').describe(
    'The count of affected active products',
  ),
  'affectedChannelCount?': type('number.integer').describe(
    'The count of affected Channels across all products',
  ),
  'affectedProductCount?': type('number.integer').describe(
    'The count of affected products, active or not',
  ),
  'completedUtcDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The completed utc date of the execution of the rule'),
  'errorType?': RuleExecutionReportingErrorTypeSchema,
  executionSource: RuleExecutionReportingExecutionSourceSchema,
  'links?': RuleExecutionReportingLinksSchema,
  'optimisationActionName?': OptimisationActionNameSchema,
  'reportUrl?': type('string').describe('The url for the excel report for this execution'),
  ruleId: type(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  ).describe('The rule identifier'),
  ruleName: type('string').describe('The name of the rule'),
  'startedUtcDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start utc date of the execution of the rule'),
  status: RuleExecutionReportingStatusSchema,
  'userId?': type(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  ).describe('The userId that executed the rule if any'),
})

export type RuleExecutionReportingSchema = typeof RuleExecutionReportingSchema.infer

export const RuleExecutionReportingsSchema = type({
  'executions?': type(RuleExecutionReportingSchema)
    .array()
    .describe('The rules executions history'),
  'paginationResult?': BeezUPCommonPaginationResultSchema,
})

export type RuleExecutionReportingsSchema = typeof RuleExecutionReportingsSchema.infer

export const RuleListLinksSchema = type({
  create: LinksCreateRuleLinkSchema,
  history: LinksGetRulesExecutionsLinkSchema,
  run: LinksRunRulesLinkSchema,
  self: LinksGetRulesLinkSchema,
}).describe('Links to know if the user can create a rule or run all rules')

export type RuleListLinksSchema = typeof RuleListLinksSchema.infer

export const RuleListSchema = type({
  links: RuleListLinksSchema,
  rules: type(RuleSchema).array().describe('Rule list'),
})

export type RuleListSchema = typeof RuleListSchema.infer

export const SaveReportFilterRequestSchema = type({
  parameters: ReportFilterParametersSchema,
  reportFilterName: type('string').describe('Report filter name'),
})

export type SaveReportFilterRequestSchema = typeof SaveReportFilterRequestSchema.infer

export const StoreAlertPropertySchema = type({
  propertyId: AlertPropertyIdSchema,
  propertyValue: AlertPropertyValueSchema,
})

export type StoreAlertPropertySchema = typeof StoreAlertPropertySchema.infer

export const SaveStoreAlertRequestSchema = type({
  enabled: AlertEnabledSchema,
  'properties?': type(StoreAlertPropertySchema)
    .array()
    .describe('Properties to configure the alert'),
})

export type SaveStoreAlertRequestSchema = typeof SaveStoreAlertRequestSchema.infer

export const SaveStoreAlertsRequestSchema = type({
  '[string]': SaveStoreAlertRequestSchema,
}).describe('The key is the alert identifier (alertId)')

export type SaveStoreAlertsRequestSchema = typeof SaveStoreAlertsRequestSchema.infer

export const ScheduleAutoImportRequestSchema = type({
  'localTimeZoneName?': type('string').describe(
    'If null the local time zone name will be "Romance Standard Time"',
  ),
  schedules: type(
    type(
      type('string').and(
        /(00:1[5-9])|(00:[2-5][0-9])|(0[1-9]:[0-5][0-9])|(1[0-9]:[0-5][0-9])|(2[0-3]:[0-5][0-9])/,
      ),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'Indicate the time span you want to import your catalog. (i.e. "21:00:00" to import your catalog at 9PM)',
    ),
}).describe('The message request to schedule the auto import')

export type ScheduleAutoImportRequestSchema = typeof ScheduleAutoImportRequestSchema.infer

export const SetChannelCatalogMarketplaceSettingsRequestSchema = type({
  settings: ChannelCatalogMarketplaceSettingArraySchema,
}).describe('The channel catalog marketplace settings to save')

export type SetChannelCatalogMarketplaceSettingsRequestSchema =
  typeof SetChannelCatalogMarketplaceSettingsRequestSchema.infer

export const SetMerchantOrderInfoListRequestItemSchema = type(OrderIdentifierSchema).and(
  type({
    order_MerchantOrderId: OrderMerchantOrderIdSchema,
    marketplaceTechnicalCode: 'unknown',
    accountId: 'unknown',
    beezUPOrderId: 'unknown',
  }),
)

export type SetMerchantOrderInfoListRequestItemSchema =
  typeof SetMerchantOrderInfoListRequestItemSchema.infer

export const SetMerchantOrderInfoListRequestSchema = type({
  order_MerchantECommerceSoftwareName: OrderMerchantECommerceSoftwareNameSchema,
  order_MerchantECommerceSoftwareVersion: OrderMerchantECommerceSoftwareVersionSchema,
  orders: type(type(SetMerchantOrderInfoListRequestItemSchema).array())
    .and(type('1 <= unknown[] <= 100'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
})

export type SetMerchantOrderInfoListRequestSchema =
  typeof SetMerchantOrderInfoListRequestSchema.infer

export const SetMerchantOrderInfoRequestSchema = type({
  order_MerchantECommerceSoftwareName: OrderMerchantECommerceSoftwareNameSchema,
  order_MerchantECommerceSoftwareVersion: OrderMerchantECommerceSoftwareVersionSchema,
  order_MerchantOrderId: OrderMerchantOrderIdSchema,
})

export type SetMerchantOrderInfoRequestSchema = typeof SetMerchantOrderInfoRequestSchema.infer

export const StandardOfferLinksSchema = type({ 'getOffer?': LinksGetOfferLinkSchema })

export type StandardOfferLinksSchema = typeof StandardOfferLinksSchema.infer

export const StandardOfferSchema = type({
  'additionalClickPrice?': type('number').describe('The additional click price'),
  'currencyCode?': BeezUPCommonCurrencyCodeSchema,
  'fixedPrice?': type('number').describe('The fixed price of the offer'),
  'functionalities?': type(OfferFunctionalitySchema).array(),
  'includedClick?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The included click',
  ),
  'isMostPopular?': type('boolean').describe('UI purpose. Is the offer is the most popular'),
  'isOldOffer?': type('boolean').describe('Is an old offer'),
  links: StandardOfferLinksSchema,
  name: type('string').describe('The offer name'),
  offerId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The offer Id',
  ),
  'position?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'UI purpose. The position of the offer',
  ),
})

export type StandardOfferSchema = typeof StandardOfferSchema.infer

export const StandardOffersLinksSchema = type({ self: LinksGetStandardOffersLinkSchema })

export type StandardOffersLinksSchema = typeof StandardOffersLinksSchema.infer

export const StandardOffersSchema = type({
  functionalities: type(FunctionalitySchema).array().describe('All functionalities...'),
  links: StandardOffersLinksSchema,
  offers: type(StandardOfferSchema).array().describe('All standard offers'),
})

export type StandardOffersSchema = typeof StandardOffersSchema.infer

export const StartManualImportRequestSchema = type({
  'duplicateProductSkuConfiguration?': DuplicateProductValueConfigurationSchema,
  input: InputConfigurationSchema,
}).describe(
  'The message request start a manual importation process. Indicate the way to handle duplicate product. Can be null if you want to reuse the configuration of the previous importation succeed.',
)

export type StartManualImportRequestSchema = typeof StartManualImportRequestSchema.infer

export const StoreLinksSchema = type({
  'deleteStore?': LinksDeleteStoreLinkSchema,
  'self?': LinksGetStoreLinkSchema,
  'share?': LinksShareStoreLinkSchema,
  'shares?': LinksGetStoreSharesLinkSchema,
  'updateStore?': LinksUpdateStoreLinkSchema,
}).describe('The action links for this store')

export type StoreLinksSchema = typeof StoreLinksSchema.infer

export const StoreStatusSchema = type("'Active' | 'SystemBlocked' | 'UserBlocked'").describe(
  'The store status\n* Active:  When the store is active\n* SystemBlocked:  When the store is blocked by the system\n* UserBlocked: When the store is blocked on GO not on the system\n',
)

export type StoreStatusSchema = typeof StoreStatusSchema.infer

export const StoreUserRoleSchema = type("'Owner' | 'User'").describe(
  'Indicates the role can have a user on a store.\n* Owner: Indicates that you are the owner of this store\n* User: Indicates that you are a simple user on this store\n',
)

export type StoreUserRoleSchema = typeof StoreUserRoleSchema.infer

export const StoreSchema = type({
  countryIsoCodeAlpha3: StoreCountryIsoCodeAlpha3Schema,
  creationUtcDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The creation date of the store'),
  currencyCode: BeezUPCommonCurrencyCodeSchema,
  goVersion: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The version of GO to use',
  ),
  isTest: type('boolean').describe('Is the store a test or a production store'),
  links: StoreLinksSchema,
  name: StoreNameSchema,
  offerId: OfferIdSchema,
  offerName: type('string').describe('The offer Name'),
  ownerUserId: type(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  ).describe('The user id of the owner of the store'),
  sectors: StoreSectorsSchema,
  shareCount: type('number.integer').describe('The share count related to this store'),
  status: StoreStatusSchema,
  storeId: BeezUPCommonStoreIdSchema,
  url: StoreUrlSchema,
  userRole: StoreUserRoleSchema,
})

export type StoreSchema = typeof StoreSchema.infer

export const StoreAlertLinksSchema = type({ 'save?': LinksSaveStoreAlertsLinkSchema }).describe(
  'The different actions you can make on this alert',
)

export type StoreAlertLinksSchema = typeof StoreAlertLinksSchema.infer

export const StoreAlertPropertyInfoSchema = type(StoreAlertPropertySchema).and(
  type({
    propertyName: type('string').describe('The property name of the alert'),
    'propertyValidationExpression?': type('string').describe(
      'The regular expression related to the alert property',
    ),
    propertyId: 'unknown',
    propertyValue: 'unknown',
  }),
)

export type StoreAlertPropertyInfoSchema = typeof StoreAlertPropertyInfoSchema.infer

export const StoreAlertSchema = type({
  alertId: AlertIdSchema,
  alertName: AlertNameSchema,
  enabled: AlertEnabledSchema,
  links: StoreAlertLinksSchema,
  'properties?': type(StoreAlertPropertyInfoSchema)
    .array()
    .describe('The current configuration properties of the alert'),
})

export type StoreAlertSchema = typeof StoreAlertSchema.infer

export const StoreAlertsSchema = type({ 'alerts?': type(StoreAlertSchema).array() })

export type StoreAlertsSchema = typeof StoreAlertsSchema.infer

export const StoreIdSchema = type(
  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
).describe('The store identifier')

export type StoreIdSchema = typeof StoreIdSchema.infer

export const StoreListLinksSchema = type({
  'createStore?': LinksCreateStoreLinkSchema,
  'self?': LinksGetStoresLinkSchema,
}).describe('The action links you can do globally on stores')

export type StoreListLinksSchema = typeof StoreListLinksSchema.infer

export const StoreListSchema = type({
  links: StoreListLinksSchema,
  stores: type(StoreSchema).array(),
})

export type StoreListSchema = typeof StoreListSchema.infer

export const StoreShareLinksSchema = type({
  'deleteShare?': LinksDeleteStoreShareLinkSchema,
}).describe('The different actions you can make on this store share')

export type StoreShareLinksSchema = typeof StoreShareLinksSchema.infer

export const StoreShareSchema = type({
  links: StoreShareLinksSchema,
  userId: BeezUPCommonUserIdSchema,
  userRole: StoreUserRoleSchema,
})

export type StoreShareSchema = typeof StoreShareSchema.infer

export const StoreSharesLinksSchema = type({
  'self?': LinksGetStoreSharesLinkSchema,
  'share?': LinksShareStoreLinkSchema,
})

export type StoreSharesLinksSchema = typeof StoreSharesLinksSchema.infer

export const StoreSharesSchema = type({
  links: StoreSharesLinksSchema,
  shares: type(StoreShareSchema).array(),
})

export type StoreSharesSchema = typeof StoreSharesSchema.infer

export const StoreTrackingStatusSchema = type({
  'clickSynchronizationUtcDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The utc date of the latest synchronized click'),
  'marketplaceOrderSynchonizationUtcDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The utc date of the latest synchronized marketplace order'),
  'orderSynchonizationUtcDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The utc date of the latest synchronized order'),
})

export type StoreTrackingStatusSchema = typeof StoreTrackingStatusSchema.infer

export const SubscriptionIdSchema = type(
  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
).describe('The identifier of the subscription to the orders for a merchant')

export type SubscriptionIdSchema = typeof SubscriptionIdSchema.infer

export const SubscriptionStatusSchema = type("'active' | 'inactive'").describe(
  'The status of your subscription',
)

export type SubscriptionStatusSchema = typeof SubscriptionStatusSchema.infer

export const SubscriptionSchema = type({
  'consumerHealthStatus?': ConsumptionAvailabilityStatusSchema,
  'consumerLastRequestSentUri?': HttpUrlSchema,
  'consumerUnvailableSinceUtcDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('This date indicates since when the subscription consumer is unavailable'),
  id: SubscriptionIdSchema,
  'lastErrorMessage?': ErrorResponseMessageSchema,
  'lastOrderPushedModificationUtcDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'This modification date correspond to the last order pushed by your subscription consumer',
  ),
  'lastRetryUtcDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The last date we retry to send orders'),
  'lastSuccessfulOrderPushedUtcDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date of the last pushed order successfully received by your subscription consumer',
  ),
  'maxRetryCount?': type('number.integer').describe(
    'The maximum BeezUP will retry to push orders. When we the retry count will reach maximum retry count, the subscription will be deactivated.',
  ),
  merchantApplicationName: SubscriptionMerchantApplicationNameSchema,
  merchantApplicationVersion: SubscriptionMerchantApplicationVersionSchema,
  'merchantEmailAlert?': EmailSchema,
  name: SubscriptionNameSchema,
  'nextScheduledRetryUtcDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The next scheduled  date we retry to send orders'),
  'recoverBeginPeriodOrderLastModificationUtcDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Recover existing orders using the begin period order last modification date. If not set then you will receive new/updated orders in real-time.',
  ),
  'recoverEndPeriodOrderLastModificationUtcDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Recover existing orders using the begin and the end period order last modification date.\nOtherwise, you will receive new/updated orders in real-time.\n',
  ),
  'retryCount?': type('number.integer').describe(
    'The retry count. When we the retry count will reach maximum retry count, the subscription will be deactivated.',
  ),
  status: SubscriptionStatusSchema,
  targetUrl: HttpUrlSchema,
}).describe('The subscription definition')

export type SubscriptionSchema = typeof SubscriptionSchema.infer

export const SubscriptionLinksSchema = type({
  'activate?': Link3Schema,
  'deactivate?': Link3Schema,
  'delete?': Link3Schema,
  'reporting?': Link3Schema,
  'retry?': Link3Schema,
})

export type SubscriptionLinksSchema = typeof SubscriptionLinksSchema.infer

export const SubscriptionIndexSchema = type(SubscriptionSchema).and(
  type({ 'links?': SubscriptionLinksSchema }),
)

export type SubscriptionIndexSchema = typeof SubscriptionIndexSchema.infer

export const SubscriptionPushReportingSchema = type({
  duration: type('string').describe('The duration of the push operation'),
  'errorMessage?': ErrorResponseMessageSchema,
  eventId: MessageIdSchema,
  'httpStatus?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The HTTP status received from the consumer',
  ),
  lastOrderModificationUtcDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'This modification date correspond to the last order pushed by your subscription consumer',
  ),
  'maxRetryCount?': type('number.integer').describe(
    'The maximum BeezUP will retry to push orders. When we the retry count will reach maximum retry count, the subscription will be deactivated.',
  ),
  'nextScheduledRetryUtcDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The next scheduled  date we retry to send orders'),
  orderCount: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The order count sent',
  ),
  'requestUri?': HttpUrlSchema,
  'responseUri?': HttpUrlSchema,
  'retryCount?': type('number.integer').describe(
    'The retry count. When we the retry count will reach maximum retry count, the subscription will be deactivated.',
  ),
  subscriptionId: SubscriptionIdSchema,
  succeed: type('boolean').describe('Indicates if the push operation has succeed'),
}).describe('The subscription push reporting')

export type SubscriptionPushReportingSchema = typeof SubscriptionPushReportingSchema.infer

export const TerminateContractSchema = type({
  'contractTerminationReason?': ContractTerminationReasonSchema,
  contractTerminationReasonType: ContractTerminationReasonTypeSchema,
}).describe('The contract termination info')

export type TerminateContractSchema = typeof TerminateContractSchema.infer

export const TrackedClickSchema = type({
  channel: BeezUPCommonChannelBasicInfoSchema,
  ipAddress: type('string').describe('The user IP address for the click'),
  product: BeezUPCommonProductBasicInfoSchema,
  utcDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The utc date of the click'),
})

export type TrackedClickSchema = typeof TrackedClickSchema.infer

export const TrackedClicksSchema = type({ clicks: type(TrackedClickSchema).array() })

export type TrackedClicksSchema = typeof TrackedClicksSchema.infer

export const TrackedExternalOrderProductSchema = type({
  'margin?': type('string').describe(
    "The product's margin for the external order. This property is voluntarily a string because the value could be an invalid one",
  ),
  'productActive?': type('boolean').describe(
    "We tried to get the catalog product if it's still active based on the product SKU. This property can be null, if we cannot found the product. This is possible if the product is not referenced in the imported catalog.",
  ),
  'productId?': type(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  ).describe(
    'We tried to get the catalog product identifier based on the product SKU. This property can be null, if we cannot found the product. This is possible if the product is not referenced in the imported catalog.',
  ),
  'productImageUrl?': type('string.url').describe(
    'We tried to get the catalog product image Url based on the product SKU. This property can be null, if we cannot found the product. This is possible if the product is not referenced in the imported catalog.',
  ),
  productSku: type('string').describe('The product sku received for the external order'),
  'productTitle?': type('string').describe(
    'We tried to get the catalog product title based on the product SKU. This property can be null, if we cannot found the product. This is possible if the product is not referenced in the imported catalog.',
  ),
  'quantity?': type('string').describe(
    'The quantity of this product for the external order. This property is voluntarily a string because the value could be an invalid one',
  ),
  'unitPrice?': type('string').describe(
    "The product's unit price for the external order. This property is voluntarily a string because the value could be an invalid one.",
  ),
})

export type TrackedExternalOrderProductSchema = typeof TrackedExternalOrderProductSchema.infer

export const TrackedExternalOrderSchema = type({
  currencyCode: BeezUPCommonCurrencyCodeSchema,
  merchantOrderId: type('string').describe('The merchant order identifier'),
  paymentValidated: type('boolean').describe(
    'Indicate if the payment of this external order has been validated or not',
  ),
  'products?': type(TrackedExternalOrderProductSchema)
    .array()
    .describe('Can be null. The product list included in the external order'),
  totalAmount: type('number').describe('The total amount of the external order'),
  utcDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The utc date of the external order'),
  'visitorId?': type('string').describe(
    'Can be null. The visitor identifier of the external order',
  ),
})

export type TrackedExternalOrderSchema = typeof TrackedExternalOrderSchema.infer

export const TrackedExternalOrdersSchema = type({
  externalOrders: type(TrackedExternalOrderSchema).array(),
})

export type TrackedExternalOrdersSchema = typeof TrackedExternalOrdersSchema.infer

export const TrackedOrderProductSchema = type(BeezUPCommonProductBasicInfoSchema).and(
  type({
    margin: type('number').describe("The product's margin for the order"),
    quantity: type('number').describe('The quantity of this product for the order'),
    unitPrice: type('number').describe("The product's unit price for the order"),
    productId: 'unknown',
    productSku: 'unknown',
    productTitle: 'unknown',
    productImageUrl: 'unknown',
    productExists: 'unknown',
  }),
)

export type TrackedOrderProductSchema = typeof TrackedOrderProductSchema.infer

export const TrackedOrderSchema = type({
  channel: BeezUPCommonChannelBasicInfoSchema,
  currencyCode: BeezUPCommonCurrencyCodeSchema,
  merchantOrderId: type('string').describe('The merchant order identifier'),
  paymentValidated: type('boolean').describe(
    'Indicate if the payment of this order has been validated or not',
  ),
  products: type(TrackedOrderProductSchema).array().describe('The product list of this order'),
  totalAmount: type('number').describe('The total amount of the order'),
  utcDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The utc date of the order'),
})

export type TrackedOrderSchema = typeof TrackedOrderSchema.infer

export const TrackedOrdersSchema = type({ orders: type(TrackedOrderSchema).array() })

export type TrackedOrdersSchema = typeof TrackedOrdersSchema.infer

export const TrackingStatusSchema = type({
  clickSynchronizationUtcDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The utc date of the latest synchronized click'),
  marketplaceOrderSynchonizationUtcDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The utc date of the latest synchronized marketplace order'),
  orderSynchonizationUtcDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The utc date of the latest synchronized order'),
})

export type TrackingStatusSchema = typeof TrackingStatusSchema.infer

export const UnmapCategoryRequestSchema = type({
  catalogCategoryPath: BeezUPCommonCatalogCategoryPathSchema,
}).describe('The request message to unmap a catalog category path to a channel category path')

export type UnmapCategoryRequestSchema = typeof UnmapCategoryRequestSchema.infer

export const UpdateRuleRequestSchema = type({
  'endUtcDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Not required. The end validity utc date of the rule'),
  ruleName: type('string').describe('The name of the rule'),
  'startUtcDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Not required. The start validity utc date of the rule.'),
}).describe('This update will replace the following values.')

export type UpdateRuleRequestSchema = typeof UpdateRuleRequestSchema.infer

export const UpdateStoreRequestSchema = type({
  name: StoreNameSchema,
  sectors: StoreSectorsSchema,
  url: StoreUrlSchema,
})

export type UpdateStoreRequestSchema = typeof UpdateStoreRequestSchema.infer

export const UpgradeOfferRequiredSchema = type({
  offerId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The offer identifier required',
  ),
}).describe('The message contains the offer identifier required to execute this operation')

export type UpgradeOfferRequiredSchema = typeof UpgradeOfferRequiredSchema.infer

export const UserFriendInfoSchema = type({
  company: type('string').describe("Your friend's user company name"),
  countryIsoCodeAlpha3: FriendCountryIsoCodeAlpha3Schema,
  email: FriendEmailSchema,
  firstName: type('string').describe("Your friend's user first name"),
  lastName: type('string').describe("Your friend's user last name"),
  'profilePictureUrl?': FriendProfilePictureUrlSchema,
  userId: type(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  ).describe("Your friend's user id"),
  'whatIDo?': type('string').describe("Your friend's user occupation in his company"),
})

export type UserFriendInfoSchema = typeof UserFriendInfoSchema.infer

export const UserIdSchema = type(
  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
).describe('The user identifier')

export type UserIdSchema = typeof UserIdSchema.infer

export const UserListOfValuesResponseLinksSchema = type({
  'self?': LinksGetUserListOfValuesLinkSchema,
})

export type UserListOfValuesResponseLinksSchema = typeof UserListOfValuesResponseLinksSchema.infer

export const UserListOfValuesResponseSchema = type({
  'items?': type(BeezUPCommonListOfValueItemSchema).array(),
  'links?': UserListOfValuesResponseLinksSchema,
})

export type UserListOfValuesResponseSchema = typeof UserListOfValuesResponseSchema.infer

export const UserLovLinksSchema = type({ '[string]': LinksGetUserListOfValuesLinkSchema }).describe(
  'List of lov link. The key is the list name.',
)

export type UserLovLinksSchema = typeof UserLovLinksSchema.infer

export const UserLovIndexLinksSchema = type({
  'lists?': UserLovLinksSchema,
  'self?': LinksGetUserLovIndexLinkSchema,
})

export type UserLovIndexLinksSchema = typeof UserLovIndexLinksSchema.infer

export const UserLovIndexSchema = type({ 'links?': UserLovIndexLinksSchema })

export type UserLovIndexSchema = typeof UserLovIndexSchema.infer

export const ZendeskTokenSchema = type({
  'token?': type('string').describe('A JWT token build from your name and email to use on Zendesk'),
}).describe('JWT token to access Zendesk restricted help center')

export type ZendeskTokenSchema = typeof ZendeskTokenSchema.infer
