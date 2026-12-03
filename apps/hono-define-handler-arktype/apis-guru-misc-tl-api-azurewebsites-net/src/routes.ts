import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const ExceptionSchema = scope({
  ExceptionSchema: {
    'InnerException?': 'ExceptionSchema | null',
    'Message?': 'string',
    'Source?': 'string | null',
    'StackTrace?': 'string | null',
    '+': 'reject',
  },
}).export().ExceptionSchema

export type Exception = typeof ExceptionSchema.infer

export const ValidationErrorSchema = type({
  'field?': 'string | null',
  'message?': 'string | null',
  '+': 'reject',
})

export type ValidationError = typeof ValidationErrorSchema.infer

export const ApiExceptionSchema = type(ExceptionSchema).and(
  type({
    'customError?': 'unknown | null',
    'errors?': type(type(ValidationErrorSchema).array()).or('null'),
    'isCustomErrorObject?': 'boolean',
    'isModelValidatonError?': 'boolean',
    'referenceDocumentLink?': 'string | null',
    'referenceErrorCode?': 'string | null',
    'statusCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    '+': 'reject',
  }),
)

export type ApiException = typeof ApiExceptionSchema.infer

export const ApiResponseSchema = type({
  'isError?': 'boolean',
  'message?': 'string | null',
  'responseException?': 'unknown | null',
  'result?': 'unknown | null',
  'statusCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'version?': 'string | null',
  '+': 'reject',
})

export type ApiResponse = typeof ApiResponseSchema.infer

export const GymDTOSchema = type({
  'externalGymNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'gymId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'gymName?': 'string | null',
  'location?': 'string | null',
  '+': 'reject',
}).describe(
  "The GymDTO Class.\nContains relevant fields of Gym DTO by masking actual Gym entity's fields in application.\n            ",
)

export type GymDTO = typeof GymDTOSchema.infer

export const GymArticleDetailsDTOSchema = type({
  'articleId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'availableQty?': 'number',
  'createdUser?': type('string | null').describe('Created User '),
  'employeeDiscount?': 'number',
  'employeePrice?': 'number',
  'gymId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gym Id where article is related ',
  ),
  'gymIdList?': type('string | null').describe(
    'GymId - Gym Id string with comma separated GymIds ',
  ),
  'gymName?': type('string | null').describe('Gym Name'),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'isDefault?': type('boolean').describe('Set as the default values for the article '),
  'isInventoryItem?': 'boolean',
  'isObsolete?': 'boolean',
  'modifiedUser?': type('string | null').describe('Modified user'),
  'reorderLevel?': 'number',
  'revenueAccountId?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Revenue account Id'),
  'sellingPrice?': 'number',
  '+': 'reject',
}).describe(
  'The GymArticleDetailsDTO Class.\nContains fields of GymArticleDetails DTO in application.\n            ',
)

export type GymArticleDetailsDTO = typeof GymArticleDetailsDTOSchema.infer

export const ArticleDTOSchema = type({
  'activeStatus?': type('boolean').describe('Active Status '),
  'applyForAllGyms?': 'boolean',
  'articleId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  availableGyms: type(GymDTOSchema).array(),
  'availableQty?': type('number').describe('Default AvailableQty'),
  'barcode?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  ).or('null'),
  'createdDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'createdUser?': 'string | null',
  'cronExpression?': type('string | null').describe('Access Schedule CRON Expression '),
  'description?': 'string | null',
  'discount?': 'number',
  'employeeDiscount?': type('number').describe('Default EmployeeDiscount'),
  'employeePrice?': type('number').describe('Default EmployeePrice'),
  'gymArticles?': type(type(GymArticleDetailsDTOSchema).array())
    .or('null')
    .describe('Gym Customizations '),
  'isAddOn?': 'boolean',
  'isInventoryItem?': type('boolean').describe('Default IsInventoryItem of the Article '),
  'isObsolete?': type('boolean').describe('Default IsObsolete of the Article '),
  measureUnit: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'modifiedDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'modifiedUser?': 'string | null',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'number?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  price: 'number',
  'reorderLevel?': type('number').describe('Deafault ReorderLevel'),
  'revenueAccountId?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Default Revenue account'),
  'sellingPrice?': type('number').describe('Default SellingPrice'),
  'tags?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
  ).or('null'),
  type: type('string')
    .and(/item|service|access/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
  'vat?': 'number',
  'vatApplicable?': type('boolean').describe('VAT Applicable '),
  '+': 'reject',
}).describe(
  "The ArticleDTO Class.\nContains relevant fields of Article DTO by masking actual Article entity's fields in application.\n            ",
)

export type ArticleDTO = typeof ArticleDTOSchema.infer

export const ArticleSearchDTOSchema = type({
  'activeStatus?': type('boolean').describe('Active Status '),
  'applyForAllGyms?': 'boolean',
  'articleId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'createdDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'createdUser?': 'string | null',
  'description?': 'string | null',
  'measureUnit?': type('string | null').describe('MeasureUnit '),
  'modifiedDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'modifiedUser?': 'string | null',
  'name?': 'string | null',
  'number?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'price?': 'number',
  'sellingPrice?': type('number').describe('Actual Selling price of the article '),
  'tags?': 'string | null',
  'totalCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'total number of recode for particular search ',
  ),
  'type?': type('string | null').describe('article type'),
  '+': 'reject',
}).describe(
  "The ArticleSearchDTO Class.\nContains relevant fields of ArticleSearch DTO by masking actual Article entity's fields in application.\n            ",
)

export type ArticleSearchDTO = typeof ArticleSearchDTOSchema.infer

export const DefaultResponseDTOOfArticleDTOSchema = type({
  'isError?': 'boolean',
  'message?': 'string | null',
  'responseException?': 'unknown | null',
  'result?': type(ArticleDTOSchema).or('null'),
  '+': 'reject',
}).describe(
  'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
)

export type DefaultResponseDTOOfArticleDTO = typeof DefaultResponseDTOOfArticleDTOSchema.infer

export const DefaultResponseDTOOfBooleanSchema = type({
  'isError?': 'boolean',
  'message?': 'string | null',
  'responseException?': 'unknown | null',
  'result?': 'boolean',
  '+': 'reject',
}).describe(
  'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
)

export type DefaultResponseDTOOfBoolean = typeof DefaultResponseDTOOfBooleanSchema.infer

export const DefaultResponseDTOOfGymDTOSchema = type({
  'isError?': 'boolean',
  'message?': 'string | null',
  'responseException?': 'unknown | null',
  'result?': type(GymDTOSchema).or('null'),
  '+': 'reject',
}).describe(
  'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
)

export type DefaultResponseDTOOfGymDTO = typeof DefaultResponseDTOOfGymDTOSchema.infer

export const DefaultResponseDTOOfIntegerSchema = type({
  'isError?': 'boolean',
  'message?': 'string | null',
  'responseException?': 'unknown | null',
  'result?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).describe(
  'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
)

export type DefaultResponseDTOOfInteger = typeof DefaultResponseDTOOfIntegerSchema.infer

export const DefaultResponseDTOOfListOfArticleSearchDTOSchema = type({
  'isError?': 'boolean',
  'message?': 'string | null',
  'responseException?': 'unknown | null',
  'result?': type(type(ArticleSearchDTOSchema).array()).or('null'),
  '+': 'reject',
}).describe(
  'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
)

export type DefaultResponseDTOOfListOfArticleSearchDTO =
  typeof DefaultResponseDTOOfListOfArticleSearchDTOSchema.infer

export const PackageSearchDTOSchema = type({
  'activeStatus?': type('boolean').describe('Active Status '),
  'addonFee?': type('number').describe(
    'sum of addon fees.\nincoming values for this filed will ignore.\n            ',
  ),
  'applyForAllGyms?': type('boolean').describe(
    'Boolean value to indicate wheather package is available in all the gyms.\n            ',
  ),
  'bindingPeriod?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Range of period a member is bound to the contract if he/she choose this package.\n            ',
  ),
  'createdDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Package created DateTime.\n            '),
  'createdUser?': type('string | null').describe('Package created user.\n            '),
  'description?': type('string | null').describe(
    'Common descriptions about package.If there are more instructions can be stored as comma separated values.\n            ',
  ),
  'features?': type('string | null').describe(
    'What are the facilities, features available for package.ex:- wifi, ACm etc.Can be stored as comma seperated values.\n            ',
  ),
  'freeMonths?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'No of months gym member can come without payments.\n            ',
  ),
  'memberCanRemoveAddOns?': type('boolean').describe(
    'Boolean value to indicate member can remove already added addons if he choose this package.\n            ',
  ),
  'modifiedDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Package last modified DateTime.\n            '),
  'modifiedUser?': type('string | null').describe('Package last modified user.\n            '),
  'monthlyFee?': type('number').describe(
    'Monthly installment fee if package is not fixed visit.\naddition of the servicefee and addon fees divided by binding period.\n            ',
  ),
  'numberOfVisits?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'No of visits for fixed package ',
  ),
  'packageId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'packageName?': 'string | null',
  'packageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'packageType?': type('string | null').describe(
    'Package type can be either fixed visit or unlimited.\n            ',
  ),
  'registrationFee?': type('number').describe(
    'Registartion fee for the package at a gym.\n            ',
  ),
  'serviceFee?': type('number').describe(
    'total Service charge of the package for entire period.\n            ',
  ),
  'tags?': type('string | null').describe(
    'Comma separated string values in case of need of maintain some labels kind of stuff relevant to the package.\n            ',
  ),
  'totalCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'total number of recode for particular search ',
  ),
  'totalPrice?': type('number').describe(
    'total price for the package including Addon fees, service fee and registration fee.\nincoming values for this field will ignore.\n            ',
  ),
  '+': 'reject',
}).describe(
  "The PackageSearchDTO Class.\nContains relevant fields of PackageSearch DTO by masking actual Package entity's fields in application.\n               ",
)

export type PackageSearchDTO = typeof PackageSearchDTOSchema.infer

export const DefaultResponseDTOOfListOfPackageSearchDTOSchema = type({
  'isError?': 'boolean',
  'message?': 'string | null',
  'responseException?': 'unknown | null',
  'result?': type(type(PackageSearchDTOSchema).array()).or('null'),
  '+': 'reject',
}).describe(
  'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
)

export type DefaultResponseDTOOfListOfPackageSearchDTO =
  typeof DefaultResponseDTOOfListOfPackageSearchDTOSchema.infer

export const PackageItemDTOSchema = type({
  articleId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Refer to ArticleId in Article table in DB.\n            ',
  ),
  'articleName?': type('string | null').describe(
    'Name of the article(Addon) in a particular package.\n             read only\n            ',
  ),
  'articleNumber?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number assigned the article(Addon) in a particular package.\n             read only\n            ',
  ),
  'articlePrice?': type('number').describe(
    'Price of the article determined from that package.\nPrice of a same article can be varied from package to package.\n            ',
  ),
  'endOrder?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of the installment this article is available to.\n            ',
  ),
  'isIncludeServiceInCharge?': type('boolean').describe('Is Included in service charge '),
  'measureUnit?': 'string | null',
  'numberOfItems?': type('number').describe(
    'How many article(Addon) is available for that package from that type.\n            ',
  ),
  'startOrder?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of the installment this article is available from.\n            ',
  ),
  '+': 'reject',
}).describe(
  "The PackageItemDTO Class.\nContains relevant fields of PackageItem DTO by masking actual Package entity's fields in application.\n            ",
)

export type PackageItemDTO = typeof PackageItemDTOSchema.infer

export const PackageDTOSchema = type({
  'addOns?': type(type(PackageItemDTOSchema).array())
    .or('null')
    .describe('Extra articles list added to the given package.\n            '),
  'addonFee?': type('number').describe(
    'sum of addon fees.\nincoming values for this filed will ignore.\n            ',
  ),
  'applyForAllGyms?': type('boolean').describe(
    'Boolean value to indicate wheather package is available in all the gyms.\n            ',
  ),
  'availableGyms?': type(type(GymDTOSchema).array())
    .or('null')
    .describe('Gyms list where this package is available.\n            '),
  'bindingPeriod?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Range of period a member is bound to the contract if he/she choose this package.\n            ',
  ),
  'createdDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Package created DateTime.\n            '),
  'createdUser?': type('string | null').describe('Package created user.\n            '),
  'description?': type('string | null').describe(
    'Common descriptions about package.If there are more instructions \n             can be stored as comma separated values.\n            ',
  ),
  'endDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('End date of the package.After that package is not valid for use.\n            '),
  'expireInMonths?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'No of months the fixed package is valid for sale\n            ',
  ),
  'features?': type('string | null').describe(
    'What are the facilities, features available for package.ex:- wifi,\nACm etc.Can be stored as comma seperated values.\n            ',
  ),
  'freeMonths?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'No of months gym member can come without payments.\n            ',
  ),
  'instructionsToGymUsers?': type('string | null').describe(
    'Instruction to the gym members relevant to the package.\n             If there are more instructions can be stored as comma seperated values.\n            ',
  ),
  'instructionsToWebUsers?': type('string | null').describe(
    'Instruction to the MRM members relevant to the package.\n             If there are more instructions can be stored as comma seperated values.\n            ',
  ),
  'isActive?': type('boolean').describe(
    'Boolean value to indicate this package is still active or not.\n            ',
  ),
  'isAtg?': type('boolean').describe(
    'Boolean value to indicate ATG transaction from bank is applicable or not.\n            ',
  ),
  'isAutoRenew?': type('boolean').describe(
    'Boolean value to indicate the contract will auto renew after expiration \n             if this package would be chosen.\n            ',
  ),
  'isFirstMonthFree?': type('boolean').describe(
    'Boolean value to indicate if the first month charges is free.\n            ',
  ),
  'isRegistrationFee?': type('boolean').describe(
    'Boolean value to indicate this package has registration fee or not.\n            ',
  ),
  'isRestAmount?': type('boolean').describe(
    'Boolean value to indicate rest amount is applicable or not.\n            ',
  ),
  'isShownInMobile?': type('boolean').describe(
    'Boolean value to indicate package is visible in Mobile App or not.\n            ',
  ),
  'isSponsorPackage?': type('boolean').describe(
    'Boolean value to indicate package can be sponsored or not by other party.\n            ',
  ),
  'maximumGiveAwayRestAmount?': type('number').describe(
    'If a member join the gym middle of a month via this package, \n             what is the maximum amount of price can be neglected from payment from the member.\n            ',
  ),
  'memberCanAddAddOns?': type('boolean').describe(
    'Boolean value to indicate member can add extra addons he wish if he choose this package.\n            ',
  ),
  'memberCanLeaveWithinFreePeriod?': type('boolean').describe(
    'Boolean value to indicate if member can leave from contract within \n             free period if he/she choose this package.\n            ',
  ),
  'memberCanRemoveAddOns?': type('boolean').describe(
    'Boolean value to indicate member can remove already added addons if he choose this package.\n            ',
  ),
  'modifiedDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Package last modified DateTime.\n            '),
  'modifiedUser?': type('string | null').describe('Package last modified user.\n            '),
  'monthlyFee?': type('number').describe(
    'Monthly installment fee if package is not fixed visit.\naddition of the servicefee and addon fees divided by binding period.\n             read only\n            ',
  ),
  'nextPackageNumber?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Next Package the contract continue after the binding period of this package.\n            ',
  ),
  'numberOfInstallments?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Maximum Number of installment a member can divide the package price/cost to pay.\n            ',
  ),
  'numberOfVisits?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'If package is fixed visit type, then how many visits are available for this package.\n            ',
  ),
  'packageId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  packageName: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'packageNumber?': 'string | null',
  packageType: type('string')
    .and(/fixedvisit|unlimited/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Package type can be either fixed visit or unlimited.\n            '),
  'perVisitPrice?': type('number').describe('Cost/Price of the single visit to gym.\n            '),
  registrationFee: type('number').describe(
    'Registartion fee for the package at a gym.\n             read only\n            ',
  ),
  serviceFee: type('number').describe(
    'total Service charge of the package for entire period.\n            ',
  ),
  'shownInWeb?': type('boolean').describe(
    'Boolean value to show this package in MRM system or not.\n            ',
  ),
  'startDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Start date of the package.\n            '),
  'tags?': type('string | null').describe(
    'Comma separated string values in case of need of maintain some labels kind of \n             stuff relevant to the package.\n            ',
  ),
  'totalPrice?': type('number').describe(
    'total price for the package including Addon fees, service fee and registration fee.\nincoming values for this field will ignore.\n            ',
  ),
  '+': 'reject',
}).describe(
  "The PackageDTO Class.\nContains relevant fields of Package DTO by masking actual Package entity's fields in application.\n            ",
)

export type PackageDTO = typeof PackageDTOSchema.infer

export const DefaultResponseDTOOfPackageDTOSchema = type({
  'isError?': 'boolean',
  'message?': 'string | null',
  'responseException?': 'unknown | null',
  'result?': type(PackageDTOSchema).or('null'),
  '+': 'reject',
}).describe(
  'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
)

export type DefaultResponseDTOOfPackageDTO = typeof DefaultResponseDTOOfPackageDTOSchema.infer

export const DefaultResponseDTOOfPackageSearchDTOSchema = type({
  'isError?': 'boolean',
  'message?': 'string | null',
  'responseException?': 'unknown | null',
  'result?': type(PackageSearchDTOSchema).or('null'),
  '+': 'reject',
}).describe(
  'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
)

export type DefaultResponseDTOOfPackageSearchDTO =
  typeof DefaultResponseDTOOfPackageSearchDTOSchema.infer

export const StatusDTOSchema = type({
  'messageId?': type('string | null').describe('Reference id for status endpoint\n            '),
  'statusText?': type('string | null').describe('Status of API Call\n            '),
  'url?': type('string | null').describe('Relative url for stauts check\n            '),
  '+': 'reject',
}).describe('Imideate response for long running api call.\n            ')

export type StatusDTO = typeof StatusDTOSchema.infer

export const DefaultResponseDTOOfStatusDTOSchema = type({
  'isError?': 'boolean',
  'message?': 'string | null',
  'responseException?': 'unknown | null',
  'result?': type(StatusDTOSchema).or('null'),
  '+': 'reject',
}).describe(
  'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
)

export type DefaultResponseDTOOfStatusDTO = typeof DefaultResponseDTOOfStatusDTOSchema.infer

export const DefaultResponseDTOOfStringSchema = type({
  'isError?': 'boolean',
  'message?': 'string | null',
  'responseException?': 'unknown | null',
  'result?': 'string | null',
  '+': 'reject',
}).describe(
  'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
)

export type DefaultResponseDTOOfString = typeof DefaultResponseDTOOfStringSchema.infer

export const LoginDTOSchema = type({
  'password?': 'string | null',
  'remember?': 'boolean',
  'username?': 'string | null',
  '+': 'reject',
}).describe('The LoginDTO Class.\nContains relevant fields of Login DTO.\n            ')

export type LoginDTO = typeof LoginDTOSchema.infer

export const MeasureUnitDTOSchema = type({
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Id of the table',
  ),
  'name?': type('string | null').describe('Mesure Unit Type'),
  'type?': type('string | null').describe('Type of the article used with (all, service, item)'),
  '+': 'reject',
}).describe('Mesure unit to represent article mesure unit ')

export type MeasureUnitDTO = typeof MeasureUnitDTOSchema.infer

export const MemberDTOSchema = type({ 'name?': 'string | null', '+': 'reject' }).describe(
  "The MemeberDTO Class.\nContains relevant fields of Member DTO by masking actual Member entity's fields in application.\n            ",
)

export type MemberDTO = typeof MemberDTOSchema.infer

export const MessageStatusSchema = type({
  'messageId?': 'string | null',
  'referenceId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'source?': 'unknown | null',
  'statusId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'statusText?': 'string | null',
  '+': 'reject',
})

export type MessageStatus = typeof MessageStatusSchema.infer

export const ProblemDetailsSchema = type({
  'detail?': 'string | null',
  'extensions?': type(type({ '[string]': 'unknown' })).or('null'),
  'instance?': 'string | null',
  'status?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'title?': 'string | null',
  'type?': 'string | null',
  '+': 'reject',
})

export type ProblemDetails = typeof ProblemDetailsSchema.infer

export const TestDTOSchema = type({
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Id of the Test object\n            ',
  ),
  '+': 'reject',
}).describe(
  "The TestDTO Class.\nContains relevant fields of Test DTO by masking actual Test entity's fields in application.\n            ",
)

export type TestDTO = typeof TestDTOSchema.infer

export const UserDTOSchema = type({
  'accountNumber?': type('string | null').describe(
    'Account number of the user.It can be any stakeholder of the application.even can be a gym.\n            ',
  ),
  'externalEntityNumber?': type('string | null').describe(
    'Entity number that make a relationship with BOX API DB.\n            ',
  ),
  'guardian?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gaurdian of the this user if he/she is under 18 years old.\n            ',
  ),
  'gymNumber?': type('string | null').describe(
    'If this user is a gym, then the gym number.\n            ',
  ),
  'introduceBy?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "If Someone introduced this user to the system, then that user's UserId.\n            ",
  ),
  'name?': type('string | null').describe('Name of the user.\n            '),
  'number?': type('string | null').describe(
    'Unique number maintain by application to idenify user.\n            ',
  ),
  'typeId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Type of the user.\n            ',
  ),
  'userId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Indentity number(primary key) for user object. Generated in DB table when inserting a record.\n            ',
  ),
  '+': 'reject',
}).describe(
  "The UserDTO Class.\nContains relevant fields of User DTO by masking actual User entity's fields in application.\n            ",
)

export type UserDTO = typeof UserDTOSchema.infer

export const ApikeySecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const BearerSecurityScheme = {
  description: 'auth0 authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://tldev.eu.auth0.com/authorize',
      scopes: { 'read:tl_articles': 'read:tl_articles', 'read:tl_packages': 'read:tl_packages' },
      tokenUrl: 'https://tldev.eu.auth0.com/oauth/token',
    },
  },
  type: 'oauth2',
}

export const putApiArticleHandler = defineHandler({
  json: { '~standard': ArticleDTOSchema['~standard'] },
  response: { '~standard': DefaultResponseDTOOfStatusDTOSchema['~standard'] },
})

export const postApiArticleHandler = defineHandler({
  json: { '~standard': ArticleDTOSchema['~standard'] },
  response: { '~standard': DefaultResponseDTOOfStatusDTOSchema['~standard'] },
})

export const deleteApiArticleHandler = defineHandler({
  query: {
    '~standard': type({
      'ArticleId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': DefaultResponseDTOOfIntegerSchema['~standard'] },
})

export const putApiArticleArticleGymDetailsHandler = defineHandler({
  json: { '~standard': type(GymArticleDetailsDTOSchema).array()['~standard'] },
  response: { '~standard': DefaultResponseDTOOfStatusDTOSchema['~standard'] },
})

export const getApiArticleGetAddonsHandler = defineHandler({
  query: {
    '~standard': type({
      'searchText?': 'string | null',
      'gymIds?': 'string | null',
      'type?': 'string | null',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': DefaultResponseDTOOfListOfArticleSearchDTOSchema['~standard'] },
})

export const getApiArticleGymArticleArticleIdGymIdHandler = defineHandler({
  param: {
    '~standard': type({
      articleId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      gymId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': GymArticleDetailsDTOSchema['~standard'] },
})

export const postApiArticleMeasureUnitHandler = defineHandler({
  json: { '~standard': type(MeasureUnitDTOSchema).array()['~standard'] },
  response: { '~standard': DefaultResponseDTOOfStatusDTOSchema['~standard'] },
})

export const getApiArticleMeasureUnitsHandler = defineHandler({
  query: { '~standard': type({ 'type?': 'string | null' })['~standard'] },
  response: { '~standard': DefaultResponseDTOOfStatusDTOSchema['~standard'] },
})

export const getApiArticleRevenueAccountsHandler = defineHandler({
  response: { '~standard': DefaultResponseDTOOfStatusDTOSchema['~standard'] },
})

export const getApiArticleSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'searchText?': 'string | null',
      'gymId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'type?': 'string | null',
      'orderBy?': 'string | null',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'activeStatus?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': DefaultResponseDTOOfListOfArticleSearchDTOSchema['~standard'] },
})

export const putApiArticleUpdateStatusHandler = defineHandler({
  query: {
    '~standard': type({
      'ArticleId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'status?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'userName?': 'string | null',
    })['~standard'],
  },
  response: { '~standard': DefaultResponseDTOOfIntegerSchema['~standard'] },
})

export const getApiArticleArticleIDHandler = defineHandler({
  param: {
    '~standard': type({
      articleID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': DefaultResponseDTOOfArticleDTOSchema['~standard'] },
})

export const postApiAuthLoginHandler = defineHandler({
  json: { '~standard': LoginDTOSchema['~standard'] },
})

export const getApiGymGymIDHandler = defineHandler({
  param: {
    '~standard': type({
      gymID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': DefaultResponseDTOOfGymDTOSchema['~standard'] },
})

export const getApiMembershipHandler = defineHandler({
  response: { '~standard': type(MemberDTOSchema).array()['~standard'] },
})

export const postApiMembershipHandler = defineHandler({
  json: { '~standard': MemberDTOSchema['~standard'] },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getApiPackageHandler = defineHandler({
  query: {
    '~standard': type({
      'packageId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': DefaultResponseDTOOfPackageDTOSchema['~standard'] },
})

export const putApiPackageHandler = defineHandler({
  json: { '~standard': PackageDTOSchema['~standard'] },
  response: { '~standard': DefaultResponseDTOOfStatusDTOSchema['~standard'] },
})

export const postApiPackageHandler = defineHandler({
  json: { '~standard': PackageDTOSchema['~standard'] },
  response: { '~standard': DefaultResponseDTOOfStatusDTOSchema['~standard'] },
})

export const deleteApiPackageHandler = defineHandler({
  query: {
    '~standard': type({
      'PackageId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': DefaultResponseDTOOfBooleanSchema['~standard'] },
})

export const getApiPackageSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'searchText?': 'string | null',
      'gymId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'type?': 'string | null',
      'orderBy?': 'string | null',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'activeStatus?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'categoryId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'startpPrice?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'endPrice?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'requestSource?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(DefaultResponseDTOOfPackageSearchDTOSchema).array()['~standard'] },
})

export const putApiPackageUpdateStatusHandler = defineHandler({
  query: {
    '~standard': type({
      'packageId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'status?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'userName?': 'string | null',
    })['~standard'],
  },
  response: { '~standard': DefaultResponseDTOOfBooleanSchema['~standard'] },
})

export const getApiStatusHandler = defineHandler({
  query: { '~standard': type({ 'messageId?': 'string | null' })['~standard'] },
  response: { '~standard': MessageStatusSchema['~standard'] },
})

export const getApiTestHandler = defineHandler({
  response: { '~standard': TestDTOSchema['~standard'] },
})

export const getApiUserHandler = defineHandler({
  response: { '~standard': UserDTOSchema['~standard'] },
})

export const postApiUserRegisterUserHandler = defineHandler({
  query: {
    '~standard': type({
      'UserId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'AccountNumber?': 'string | null',
      'GymNumber?': 'string | null',
      'ExternalEntityNumber?': 'string | null',
      'Name?': 'string | null',
      'Number?': 'string | null',
      'IntroduceBy?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'Guardian?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'TypeId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const putApiUserUpdateuserHandler = defineHandler({
  query: {
    '~standard': type({
      'UserId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'AccountNumber?': 'string | null',
      'GymNumber?': 'string | null',
      'ExternalEntityNumber?': 'string | null',
      'Name?': 'string | null',
      'Number?': 'string | null',
      'IntroduceBy?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'Guardian?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'TypeId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})
