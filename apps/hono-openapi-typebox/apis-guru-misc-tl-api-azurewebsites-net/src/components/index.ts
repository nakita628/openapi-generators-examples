import { Type, type Static } from 'typebox'

export const ExceptionSchema = Type.Cyclic(
  {
    ExceptionSchema: Type.Object(
      {
        InnerException: Type.Optional(
          Type.Union([Type.Union([Type.Ref('ExceptionSchema')]), Type.Null()]),
        ),
        Message: Type.Optional(Type.String()),
        Source: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        StackTrace: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      },
      { additionalProperties: false },
    ),
  },
  'ExceptionSchema',
  { ref: 'Exception' },
)

export type Exception = Static<typeof ExceptionSchema>

export const ValidationErrorSchema = Type.Object(
  {
    field: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ValidationError', additionalProperties: false },
)

export type ValidationError = Static<typeof ValidationErrorSchema>

export const ApiExceptionSchema = Type.Intersect(
  [
    ExceptionSchema,
    Type.Object(
      {
        customError: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
        errors: Type.Optional(Type.Union([Type.Array(ValidationErrorSchema), Type.Null()])),
        isCustomErrorObject: Type.Optional(Type.Boolean()),
        isModelValidatonError: Type.Optional(Type.Boolean()),
        referenceDocumentLink: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        referenceErrorCode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        statusCode: Type.Optional(Type.Integer()),
      },
      { additionalProperties: false },
    ),
  ],
  { ref: 'ApiException' },
)

export type ApiException = Static<typeof ApiExceptionSchema>

export const ApiResponseSchema = Type.Object(
  {
    isError: Type.Optional(Type.Boolean()),
    message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    responseException: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    result: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    statusCode: Type.Optional(Type.Integer()),
    version: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ApiResponse', additionalProperties: false },
)

export type ApiResponse = Static<typeof ApiResponseSchema>

export const GymDTOSchema = Type.Object(
  {
    externalGymNumber: Type.Optional(Type.Integer()),
    gymId: Type.Optional(Type.Integer()),
    gymName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    location: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  {
    ref: 'GymDTO',
    additionalProperties: false,
    description:
      "The GymDTO Class.\nContains relevant fields of Gym DTO by masking actual Gym entity's fields in application.\n            ",
  },
)

export type GymDTO = Static<typeof GymDTOSchema>

export const GymArticleDetailsDTOSchema = Type.Object(
  {
    articleId: Type.Optional(Type.Integer()),
    availableQty: Type.Optional(Type.Number()),
    createdUser: Type.Optional(
      Type.Union([Type.String({ description: 'Created User ' }), Type.Null()]),
    ),
    employeeDiscount: Type.Optional(Type.Number()),
    employeePrice: Type.Optional(Type.Number()),
    gymId: Type.Optional(Type.Integer({ description: 'Gym Id where article is related ' })),
    gymIdList: Type.Optional(
      Type.Union([
        Type.String({ description: 'GymId - Gym Id string with comma separated GymIds ' }),
        Type.Null(),
      ]),
    ),
    gymName: Type.Optional(Type.Union([Type.String({ description: 'Gym Name' }), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    isDefault: Type.Optional(
      Type.Boolean({ description: 'Set as the default values for the article ' }),
    ),
    isInventoryItem: Type.Optional(Type.Boolean()),
    isObsolete: Type.Optional(Type.Boolean()),
    modifiedUser: Type.Optional(
      Type.Union([Type.String({ description: 'Modified user' }), Type.Null()]),
    ),
    reorderLevel: Type.Optional(Type.Number()),
    revenueAccountId: Type.Optional(Type.Integer({ description: 'Revenue account Id' })),
    sellingPrice: Type.Optional(Type.Number()),
  },
  {
    ref: 'GymArticleDetailsDTO',
    additionalProperties: false,
    description:
      'The GymArticleDetailsDTO Class.\nContains fields of GymArticleDetails DTO in application.\n            ',
  },
)

export type GymArticleDetailsDTO = Static<typeof GymArticleDetailsDTOSchema>

export const ArticleDTOSchema = Type.Object(
  {
    activeStatus: Type.Optional(Type.Boolean({ description: 'Active Status ' })),
    applyForAllGyms: Type.Optional(Type.Boolean()),
    articleId: Type.Optional(Type.Integer()),
    availableGyms: Type.Array(GymDTOSchema),
    availableQty: Type.Optional(Type.Number({ description: 'Default AvailableQty' })),
    barcode: Type.Optional(
      Type.Union([Type.String({ minLength: 0, maxLength: 100 }), Type.Null()]),
    ),
    createdDate: Type.Optional(Type.String({ format: 'date-time' })),
    createdUser: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    cronExpression: Type.Optional(
      Type.Union([Type.String({ description: 'Access Schedule CRON Expression ' }), Type.Null()]),
    ),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    discount: Type.Optional(Type.Number()),
    employeeDiscount: Type.Optional(Type.Number({ description: 'Default EmployeeDiscount' })),
    employeePrice: Type.Optional(Type.Number({ description: 'Default EmployeePrice' })),
    gymArticles: Type.Optional(
      Type.Union([
        Type.Array(GymArticleDetailsDTOSchema, { description: 'Gym Customizations ' }),
        Type.Null(),
      ]),
    ),
    isAddOn: Type.Optional(Type.Boolean()),
    isInventoryItem: Type.Optional(
      Type.Boolean({ description: 'Default IsInventoryItem of the Article ' }),
    ),
    isObsolete: Type.Optional(Type.Boolean({ description: 'Default IsObsolete of the Article ' })),
    measureUnit: Type.String({ minLength: 1 }),
    modifiedDate: Type.Optional(Type.String({ format: 'date-time' })),
    modifiedUser: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.String({ minLength: 0, maxLength: 100 }),
    number: Type.Optional(Type.Integer()),
    price: Type.Number(),
    reorderLevel: Type.Optional(Type.Number({ description: 'Deafault ReorderLevel' })),
    revenueAccountId: Type.Optional(Type.Integer({ description: 'Default Revenue account' })),
    sellingPrice: Type.Optional(Type.Number({ description: 'Default SellingPrice' })),
    tags: Type.Optional(Type.Union([Type.String({ minLength: 0, maxLength: 200 }), Type.Null()])),
    type: Type.String({ pattern: 'item|service|access', minLength: 1 }),
    vat: Type.Optional(Type.Number()),
    vatApplicable: Type.Optional(Type.Boolean({ description: 'VAT Applicable ' })),
  },
  {
    ref: 'ArticleDTO',
    additionalProperties: false,
    description:
      "The ArticleDTO Class.\nContains relevant fields of Article DTO by masking actual Article entity's fields in application.\n            ",
  },
)

export type ArticleDTO = Static<typeof ArticleDTOSchema>

export const ArticleSearchDTOSchema = Type.Object(
  {
    activeStatus: Type.Optional(Type.Boolean({ description: 'Active Status ' })),
    applyForAllGyms: Type.Optional(Type.Boolean()),
    articleId: Type.Optional(Type.Integer()),
    createdDate: Type.Optional(Type.String({ format: 'date-time' })),
    createdUser: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    measureUnit: Type.Optional(
      Type.Union([Type.String({ description: 'MeasureUnit ' }), Type.Null()]),
    ),
    modifiedDate: Type.Optional(Type.String({ format: 'date-time' })),
    modifiedUser: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    number: Type.Optional(Type.Integer()),
    price: Type.Optional(Type.Number()),
    sellingPrice: Type.Optional(
      Type.Number({ description: 'Actual Selling price of the article ' }),
    ),
    tags: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    totalCount: Type.Optional(
      Type.Integer({ description: 'total number of recode for particular search ' }),
    ),
    type: Type.Optional(Type.Union([Type.String({ description: 'article type' }), Type.Null()])),
  },
  {
    ref: 'ArticleSearchDTO',
    additionalProperties: false,
    description:
      "The ArticleSearchDTO Class.\nContains relevant fields of ArticleSearch DTO by masking actual Article entity's fields in application.\n            ",
  },
)

export type ArticleSearchDTO = Static<typeof ArticleSearchDTOSchema>

export const DefaultResponseDTOOfArticleDTOSchema = Type.Object(
  {
    isError: Type.Optional(Type.Boolean()),
    message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    responseException: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    result: Type.Optional(Type.Union([Type.Union([ArticleDTOSchema]), Type.Null()])),
  },
  {
    ref: 'DefaultResponseDTOOfArticleDTO',
    additionalProperties: false,
    description:
      'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
  },
)

export type DefaultResponseDTOOfArticleDTO = Static<typeof DefaultResponseDTOOfArticleDTOSchema>

export const DefaultResponseDTOOfBooleanSchema = Type.Object(
  {
    isError: Type.Optional(Type.Boolean()),
    message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    responseException: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    result: Type.Optional(Type.Boolean()),
  },
  {
    ref: 'DefaultResponseDTOOfBoolean',
    additionalProperties: false,
    description:
      'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
  },
)

export type DefaultResponseDTOOfBoolean = Static<typeof DefaultResponseDTOOfBooleanSchema>

export const DefaultResponseDTOOfGymDTOSchema = Type.Object(
  {
    isError: Type.Optional(Type.Boolean()),
    message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    responseException: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    result: Type.Optional(Type.Union([Type.Union([GymDTOSchema]), Type.Null()])),
  },
  {
    ref: 'DefaultResponseDTOOfGymDTO',
    additionalProperties: false,
    description:
      'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
  },
)

export type DefaultResponseDTOOfGymDTO = Static<typeof DefaultResponseDTOOfGymDTOSchema>

export const DefaultResponseDTOOfIntegerSchema = Type.Object(
  {
    isError: Type.Optional(Type.Boolean()),
    message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    responseException: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    result: Type.Optional(Type.Integer()),
  },
  {
    ref: 'DefaultResponseDTOOfInteger',
    additionalProperties: false,
    description:
      'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
  },
)

export type DefaultResponseDTOOfInteger = Static<typeof DefaultResponseDTOOfIntegerSchema>

export const DefaultResponseDTOOfListOfArticleSearchDTOSchema = Type.Object(
  {
    isError: Type.Optional(Type.Boolean()),
    message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    responseException: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    result: Type.Optional(Type.Union([Type.Array(ArticleSearchDTOSchema), Type.Null()])),
  },
  {
    ref: 'DefaultResponseDTOOfListOfArticleSearchDTO',
    additionalProperties: false,
    description:
      'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
  },
)

export type DefaultResponseDTOOfListOfArticleSearchDTO = Static<
  typeof DefaultResponseDTOOfListOfArticleSearchDTOSchema
>

export const PackageSearchDTOSchema = Type.Object(
  {
    activeStatus: Type.Optional(Type.Boolean({ description: 'Active Status ' })),
    addonFee: Type.Optional(
      Type.Number({
        description:
          'sum of addon fees.\nincoming values for this filed will ignore.\n            ',
      }),
    ),
    applyForAllGyms: Type.Optional(
      Type.Boolean({
        description:
          'Boolean value to indicate wheather package is available in all the gyms.\n            ',
      }),
    ),
    bindingPeriod: Type.Optional(
      Type.Integer({
        description:
          'Range of period a member is bound to the contract if he/she choose this package.\n            ',
      }),
    ),
    createdDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'Package created DateTime.\n            ' }),
    ),
    createdUser: Type.Optional(
      Type.Union([
        Type.String({ description: 'Package created user.\n            ' }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Common descriptions about package.If there are more instructions can be stored as comma separated values.\n            ',
        }),
        Type.Null(),
      ]),
    ),
    features: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'What are the facilities, features available for package.ex:- wifi, ACm etc.Can be stored as comma seperated values.\n            ',
        }),
        Type.Null(),
      ]),
    ),
    freeMonths: Type.Optional(
      Type.Integer({
        description: 'No of months gym member can come without payments.\n            ',
      }),
    ),
    memberCanRemoveAddOns: Type.Optional(
      Type.Boolean({
        description:
          'Boolean value to indicate member can remove already added addons if he choose this package.\n            ',
      }),
    ),
    modifiedDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Package last modified DateTime.\n            ',
      }),
    ),
    modifiedUser: Type.Optional(
      Type.Union([
        Type.String({ description: 'Package last modified user.\n            ' }),
        Type.Null(),
      ]),
    ),
    monthlyFee: Type.Optional(
      Type.Number({
        description:
          'Monthly installment fee if package is not fixed visit.\naddition of the servicefee and addon fees divided by binding period.\n            ',
      }),
    ),
    numberOfVisits: Type.Optional(Type.Integer({ description: 'No of visits for fixed package ' })),
    packageId: Type.Optional(Type.Integer()),
    packageName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    packageNumber: Type.Optional(Type.Integer()),
    packageType: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Package type can be either fixed visit or unlimited.\n            ',
        }),
        Type.Null(),
      ]),
    ),
    registrationFee: Type.Optional(
      Type.Number({ description: 'Registartion fee for the package at a gym.\n            ' }),
    ),
    serviceFee: Type.Optional(
      Type.Number({
        description: 'total Service charge of the package for entire period.\n            ',
      }),
    ),
    tags: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Comma separated string values in case of need of maintain some labels kind of stuff relevant to the package.\n            ',
        }),
        Type.Null(),
      ]),
    ),
    totalCount: Type.Optional(
      Type.Integer({ description: 'total number of recode for particular search ' }),
    ),
    totalPrice: Type.Optional(
      Type.Number({
        description:
          'total price for the package including Addon fees, service fee and registration fee.\nincoming values for this field will ignore.\n            ',
      }),
    ),
  },
  {
    ref: 'PackageSearchDTO',
    additionalProperties: false,
    description:
      "The PackageSearchDTO Class.\nContains relevant fields of PackageSearch DTO by masking actual Package entity's fields in application.\n               ",
  },
)

export type PackageSearchDTO = Static<typeof PackageSearchDTOSchema>

export const DefaultResponseDTOOfListOfPackageSearchDTOSchema = Type.Object(
  {
    isError: Type.Optional(Type.Boolean()),
    message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    responseException: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    result: Type.Optional(Type.Union([Type.Array(PackageSearchDTOSchema), Type.Null()])),
  },
  {
    ref: 'DefaultResponseDTOOfListOfPackageSearchDTO',
    additionalProperties: false,
    description:
      'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
  },
)

export type DefaultResponseDTOOfListOfPackageSearchDTO = Static<
  typeof DefaultResponseDTOOfListOfPackageSearchDTOSchema
>

export const PackageItemDTOSchema = Type.Object(
  {
    articleId: Type.Integer({
      description: 'Refer to ArticleId in Article table in DB.\n            ',
    }),
    articleName: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Name of the article(Addon) in a particular package.\n             read only\n            ',
        }),
        Type.Null(),
      ]),
    ),
    articleNumber: Type.Optional(
      Type.Integer({
        description:
          'Number assigned the article(Addon) in a particular package.\n             read only\n            ',
      }),
    ),
    articlePrice: Type.Optional(
      Type.Number({
        description:
          'Price of the article determined from that package.\nPrice of a same article can be varied from package to package.\n            ',
      }),
    ),
    endOrder: Type.Optional(
      Type.Integer({
        description: 'Number of the installment this article is available to.\n            ',
      }),
    ),
    isIncludeServiceInCharge: Type.Optional(
      Type.Boolean({ description: 'Is Included in service charge ' }),
    ),
    measureUnit: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    numberOfItems: Type.Optional(
      Type.Number({
        description:
          'How many article(Addon) is available for that package from that type.\n            ',
      }),
    ),
    startOrder: Type.Optional(
      Type.Integer({
        description: 'Number of the installment this article is available from.\n            ',
      }),
    ),
  },
  {
    ref: 'PackageItemDTO',
    additionalProperties: false,
    description:
      "The PackageItemDTO Class.\nContains relevant fields of PackageItem DTO by masking actual Package entity's fields in application.\n            ",
  },
)

export type PackageItemDTO = Static<typeof PackageItemDTOSchema>

export const PackageDTOSchema = Type.Object(
  {
    addOns: Type.Optional(
      Type.Union([
        Type.Array(PackageItemDTOSchema, {
          description: 'Extra articles list added to the given package.\n            ',
        }),
        Type.Null(),
      ]),
    ),
    addonFee: Type.Optional(
      Type.Number({
        description:
          'sum of addon fees.\nincoming values for this filed will ignore.\n            ',
      }),
    ),
    applyForAllGyms: Type.Optional(
      Type.Boolean({
        description:
          'Boolean value to indicate wheather package is available in all the gyms.\n            ',
      }),
    ),
    availableGyms: Type.Optional(
      Type.Union([
        Type.Array(GymDTOSchema, {
          description: 'Gyms list where this package is available.\n            ',
        }),
        Type.Null(),
      ]),
    ),
    bindingPeriod: Type.Optional(
      Type.Integer({
        description:
          'Range of period a member is bound to the contract if he/she choose this package.\n            ',
      }),
    ),
    createdDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'Package created DateTime.\n            ' }),
    ),
    createdUser: Type.Optional(
      Type.Union([
        Type.String({ description: 'Package created user.\n            ' }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Common descriptions about package.If there are more instructions \n             can be stored as comma separated values.\n            ',
        }),
        Type.Null(),
      ]),
    ),
    endDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'End date of the package.After that package is not valid for use.\n            ',
      }),
    ),
    expireInMonths: Type.Optional(
      Type.Integer({
        description: 'No of months the fixed package is valid for sale\n            ',
      }),
    ),
    features: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'What are the facilities, features available for package.ex:- wifi,\nACm etc.Can be stored as comma seperated values.\n            ',
        }),
        Type.Null(),
      ]),
    ),
    freeMonths: Type.Optional(
      Type.Integer({
        description: 'No of months gym member can come without payments.\n            ',
      }),
    ),
    instructionsToGymUsers: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Instruction to the gym members relevant to the package.\n             If there are more instructions can be stored as comma seperated values.\n            ',
        }),
        Type.Null(),
      ]),
    ),
    instructionsToWebUsers: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Instruction to the MRM members relevant to the package.\n             If there are more instructions can be stored as comma seperated values.\n            ',
        }),
        Type.Null(),
      ]),
    ),
    isActive: Type.Optional(
      Type.Boolean({
        description: 'Boolean value to indicate this package is still active or not.\n            ',
      }),
    ),
    isAtg: Type.Optional(
      Type.Boolean({
        description:
          'Boolean value to indicate ATG transaction from bank is applicable or not.\n            ',
      }),
    ),
    isAutoRenew: Type.Optional(
      Type.Boolean({
        description:
          'Boolean value to indicate the contract will auto renew after expiration \n             if this package would be chosen.\n            ',
      }),
    ),
    isFirstMonthFree: Type.Optional(
      Type.Boolean({
        description: 'Boolean value to indicate if the first month charges is free.\n            ',
      }),
    ),
    isRegistrationFee: Type.Optional(
      Type.Boolean({
        description:
          'Boolean value to indicate this package has registration fee or not.\n            ',
      }),
    ),
    isRestAmount: Type.Optional(
      Type.Boolean({
        description: 'Boolean value to indicate rest amount is applicable or not.\n            ',
      }),
    ),
    isShownInMobile: Type.Optional(
      Type.Boolean({
        description:
          'Boolean value to indicate package is visible in Mobile App or not.\n            ',
      }),
    ),
    isSponsorPackage: Type.Optional(
      Type.Boolean({
        description:
          'Boolean value to indicate package can be sponsored or not by other party.\n            ',
      }),
    ),
    maximumGiveAwayRestAmount: Type.Optional(
      Type.Number({
        description:
          'If a member join the gym middle of a month via this package, \n             what is the maximum amount of price can be neglected from payment from the member.\n            ',
      }),
    ),
    memberCanAddAddOns: Type.Optional(
      Type.Boolean({
        description:
          'Boolean value to indicate member can add extra addons he wish if he choose this package.\n            ',
      }),
    ),
    memberCanLeaveWithinFreePeriod: Type.Optional(
      Type.Boolean({
        description:
          'Boolean value to indicate if member can leave from contract within \n             free period if he/she choose this package.\n            ',
      }),
    ),
    memberCanRemoveAddOns: Type.Optional(
      Type.Boolean({
        description:
          'Boolean value to indicate member can remove already added addons if he choose this package.\n            ',
      }),
    ),
    modifiedDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Package last modified DateTime.\n            ',
      }),
    ),
    modifiedUser: Type.Optional(
      Type.Union([
        Type.String({ description: 'Package last modified user.\n            ' }),
        Type.Null(),
      ]),
    ),
    monthlyFee: Type.Optional(
      Type.Number({
        description:
          'Monthly installment fee if package is not fixed visit.\naddition of the servicefee and addon fees divided by binding period.\n             read only\n            ',
      }),
    ),
    nextPackageNumber: Type.Optional(
      Type.Integer({
        description:
          'Next Package the contract continue after the binding period of this package.\n            ',
      }),
    ),
    numberOfInstallments: Type.Optional(
      Type.Integer({
        description:
          'Maximum Number of installment a member can divide the package price/cost to pay.\n            ',
      }),
    ),
    numberOfVisits: Type.Optional(
      Type.Integer({
        description:
          'If package is fixed visit type, then how many visits are available for this package.\n            ',
      }),
    ),
    packageId: Type.Optional(Type.Integer()),
    packageName: Type.String({ minLength: 1 }),
    packageNumber: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    packageType: Type.String({
      pattern: 'fixedvisit|unlimited',
      minLength: 1,
      description: 'Package type can be either fixed visit or unlimited.\n            ',
    }),
    perVisitPrice: Type.Optional(
      Type.Number({ description: 'Cost/Price of the single visit to gym.\n            ' }),
    ),
    registrationFee: Type.Number({
      description:
        'Registartion fee for the package at a gym.\n             read only\n            ',
    }),
    serviceFee: Type.Number({
      description: 'total Service charge of the package for entire period.\n            ',
    }),
    shownInWeb: Type.Optional(
      Type.Boolean({
        description: 'Boolean value to show this package in MRM system or not.\n            ',
      }),
    ),
    startDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'Start date of the package.\n            ' }),
    ),
    tags: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Comma separated string values in case of need of maintain some labels kind of \n             stuff relevant to the package.\n            ',
        }),
        Type.Null(),
      ]),
    ),
    totalPrice: Type.Optional(
      Type.Number({
        description:
          'total price for the package including Addon fees, service fee and registration fee.\nincoming values for this field will ignore.\n            ',
      }),
    ),
  },
  {
    ref: 'PackageDTO',
    additionalProperties: false,
    description:
      "The PackageDTO Class.\nContains relevant fields of Package DTO by masking actual Package entity's fields in application.\n            ",
  },
)

export type PackageDTO = Static<typeof PackageDTOSchema>

export const DefaultResponseDTOOfPackageDTOSchema = Type.Object(
  {
    isError: Type.Optional(Type.Boolean()),
    message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    responseException: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    result: Type.Optional(Type.Union([Type.Union([PackageDTOSchema]), Type.Null()])),
  },
  {
    ref: 'DefaultResponseDTOOfPackageDTO',
    additionalProperties: false,
    description:
      'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
  },
)

export type DefaultResponseDTOOfPackageDTO = Static<typeof DefaultResponseDTOOfPackageDTOSchema>

export const DefaultResponseDTOOfPackageSearchDTOSchema = Type.Object(
  {
    isError: Type.Optional(Type.Boolean()),
    message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    responseException: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    result: Type.Optional(Type.Union([Type.Union([PackageSearchDTOSchema]), Type.Null()])),
  },
  {
    ref: 'DefaultResponseDTOOfPackageSearchDTO',
    additionalProperties: false,
    description:
      'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
  },
)

export type DefaultResponseDTOOfPackageSearchDTO = Static<
  typeof DefaultResponseDTOOfPackageSearchDTOSchema
>

export const StatusDTOSchema = Type.Object(
  {
    messageId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Reference id for status endpoint\n            ' }),
        Type.Null(),
      ]),
    ),
    statusText: Type.Optional(
      Type.Union([Type.String({ description: 'Status of API Call\n            ' }), Type.Null()]),
    ),
    url: Type.Optional(
      Type.Union([
        Type.String({ description: 'Relative url for stauts check\n            ' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'StatusDTO',
    additionalProperties: false,
    description: 'Imideate response for long running api call.\n            ',
  },
)

export type StatusDTO = Static<typeof StatusDTOSchema>

export const DefaultResponseDTOOfStatusDTOSchema = Type.Object(
  {
    isError: Type.Optional(Type.Boolean()),
    message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    responseException: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    result: Type.Optional(Type.Union([Type.Union([StatusDTOSchema]), Type.Null()])),
  },
  {
    ref: 'DefaultResponseDTOOfStatusDTO',
    additionalProperties: false,
    description:
      'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
  },
)

export type DefaultResponseDTOOfStatusDTO = Static<typeof DefaultResponseDTOOfStatusDTOSchema>

export const DefaultResponseDTOOfStringSchema = Type.Object(
  {
    isError: Type.Optional(Type.Boolean()),
    message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    responseException: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    result: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  {
    ref: 'DefaultResponseDTOOfString',
    additionalProperties: false,
    description:
      'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
  },
)

export type DefaultResponseDTOOfString = Static<typeof DefaultResponseDTOOfStringSchema>

export const LoginDTOSchema = Type.Object(
  {
    password: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    remember: Type.Optional(Type.Boolean()),
    username: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  {
    ref: 'LoginDTO',
    additionalProperties: false,
    description: 'The LoginDTO Class.\nContains relevant fields of Login DTO.\n            ',
  },
)

export type LoginDTO = Static<typeof LoginDTOSchema>

export const MeasureUnitDTOSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'Id of the table' })),
    name: Type.Optional(
      Type.Union([Type.String({ description: 'Mesure Unit Type' }), Type.Null()]),
    ),
    type: Type.Optional(
      Type.Union([
        Type.String({ description: 'Type of the article used with (all, service, item)' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'MeasureUnitDTO',
    additionalProperties: false,
    description: 'Mesure unit to represent article mesure unit ',
  },
)

export type MeasureUnitDTO = Static<typeof MeasureUnitDTOSchema>

export const MemberDTOSchema = Type.Object(
  { name: Type.Optional(Type.Union([Type.String(), Type.Null()])) },
  {
    ref: 'MemberDTO',
    additionalProperties: false,
    description:
      "The MemeberDTO Class.\nContains relevant fields of Member DTO by masking actual Member entity's fields in application.\n            ",
  },
)

export type MemberDTO = Static<typeof MemberDTOSchema>

export const MessageStatusSchema = Type.Object(
  {
    messageId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    referenceId: Type.Optional(Type.Integer()),
    source: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    statusId: Type.Optional(Type.Integer()),
    statusText: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'MessageStatus', additionalProperties: false },
)

export type MessageStatus = Static<typeof MessageStatusSchema>

export const ProblemDetailsSchema = Type.Object(
  {
    detail: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    extensions: Type.Optional(Type.Union([Type.Record(Type.String(), Type.Any()), Type.Null()])),
    instance: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    status: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ProblemDetails', additionalProperties: false },
)

export type ProblemDetails = Static<typeof ProblemDetailsSchema>

export const TestDTOSchema = Type.Object(
  { id: Type.Optional(Type.Integer({ description: 'Id of the Test object\n            ' })) },
  {
    ref: 'TestDTO',
    additionalProperties: false,
    description:
      "The TestDTO Class.\nContains relevant fields of Test DTO by masking actual Test entity's fields in application.\n            ",
  },
)

export type TestDTO = Static<typeof TestDTOSchema>

export const UserDTOSchema = Type.Object(
  {
    accountNumber: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Account number of the user.It can be any stakeholder of the application.even can be a gym.\n            ',
        }),
        Type.Null(),
      ]),
    ),
    externalEntityNumber: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Entity number that make a relationship with BOX API DB.\n            ',
        }),
        Type.Null(),
      ]),
    ),
    guardian: Type.Optional(
      Type.Integer({
        description: 'Gaurdian of the this user if he/she is under 18 years old.\n            ',
      }),
    ),
    gymNumber: Type.Optional(
      Type.Union([
        Type.String({ description: 'If this user is a gym, then the gym number.\n            ' }),
        Type.Null(),
      ]),
    ),
    introduceBy: Type.Optional(
      Type.Integer({
        description:
          "If Someone introduced this user to the system, then that user's UserId.\n            ",
      }),
    ),
    name: Type.Optional(
      Type.Union([Type.String({ description: 'Name of the user.\n            ' }), Type.Null()]),
    ),
    number: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Unique number maintain by application to idenify user.\n            ',
        }),
        Type.Null(),
      ]),
    ),
    typeId: Type.Optional(Type.Integer({ description: 'Type of the user.\n            ' })),
    userId: Type.Optional(
      Type.Integer({
        description:
          'Indentity number(primary key) for user object. Generated in DB table when inserting a record.\n            ',
      }),
    ),
  },
  {
    ref: 'UserDTO',
    additionalProperties: false,
    description:
      "The UserDTO Class.\nContains relevant fields of User DTO by masking actual User entity's fields in application.\n            ",
  },
)

export type UserDTO = Static<typeof UserDTOSchema>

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
