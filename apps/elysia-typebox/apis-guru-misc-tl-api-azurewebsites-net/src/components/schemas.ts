import { t } from 'elysia'

export const ExceptionSchema = t.Recursive((Self) =>
  t.Object(
    {
      InnerException: t.Optional(t.Union([Self, t.Null()])),
      Message: t.Optional(t.String()),
      Source: t.Optional(t.Union([t.String(), t.Null()])),
      StackTrace: t.Optional(t.Union([t.String(), t.Null()])),
    },
    { additionalProperties: false },
  ),
)

export const ValidationErrorSchema = t.Object(
  {
    field: t.Optional(t.Union([t.String(), t.Null()])),
    message: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ApiExceptionSchema = t.Intersect([
  ExceptionSchema,
  t.Object(
    {
      customError: t.Optional(t.Unknown()),
      errors: t.Optional(t.Union([t.Array(ValidationErrorSchema), t.Null()])),
      isCustomErrorObject: t.Optional(t.Boolean()),
      isModelValidatonError: t.Optional(t.Boolean()),
      referenceDocumentLink: t.Optional(t.Union([t.String(), t.Null()])),
      referenceErrorCode: t.Optional(t.Union([t.String(), t.Null()])),
      statusCode: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      ),
    },
    { additionalProperties: false },
  ),
])

export const ApiResponseSchema = t.Object(
  {
    isError: t.Optional(t.Boolean()),
    message: t.Optional(t.Union([t.String(), t.Null()])),
    responseException: t.Optional(t.Unknown()),
    result: t.Optional(t.Unknown()),
    statusCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    version: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const GymDTOSchema = t.Object(
  {
    externalGymNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    gymId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    gymName: t.Optional(t.Union([t.String(), t.Null()])),
    location: t.Optional(t.Union([t.String(), t.Null()])),
  },
  {
    additionalProperties: false,
    description:
      "The GymDTO Class.\nContains relevant fields of Gym DTO by masking actual Gym entity's fields in application.\n            ",
  },
)

export const GymArticleDetailsDTOSchema = t.Object(
  {
    articleId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    availableQty: t.Optional(t.Number({ format: 'decimal' })),
    createdUser: t.Optional(t.Union([t.String({ description: 'Created User ' }), t.Null()])),
    employeeDiscount: t.Optional(t.Number({ format: 'decimal' })),
    employeePrice: t.Optional(t.Number({ format: 'decimal' })),
    gymId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gym Id where article is related ',
      }),
    ),
    gymIdList: t.Optional(
      t.Union([
        t.String({ description: 'GymId - Gym Id string with comma separated GymIds ' }),
        t.Null(),
      ]),
    ),
    gymName: t.Optional(t.Union([t.String({ description: 'Gym Name' }), t.Null()])),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    isDefault: t.Optional(t.Boolean({ description: 'Set as the default values for the article ' })),
    isInventoryItem: t.Optional(t.Boolean()),
    isObsolete: t.Optional(t.Boolean()),
    modifiedUser: t.Optional(t.Union([t.String({ description: 'Modified user' }), t.Null()])),
    reorderLevel: t.Optional(t.Number({ format: 'decimal' })),
    revenueAccountId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Revenue account Id',
      }),
    ),
    sellingPrice: t.Optional(t.Number({ format: 'decimal' })),
  },
  {
    additionalProperties: false,
    description:
      'The GymArticleDetailsDTO Class.\nContains fields of GymArticleDetails DTO in application.\n            ',
  },
)

export const ArticleDTOSchema = t.Object(
  {
    activeStatus: t.Optional(t.Boolean({ description: 'Active Status ' })),
    applyForAllGyms: t.Optional(t.Boolean()),
    articleId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    availableGyms: t.Array(GymDTOSchema),
    availableQty: t.Optional(t.Number({ format: 'decimal', description: 'Default AvailableQty' })),
    barcode: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 100 }), t.Null()])),
    createdDate: t.Optional(t.Date()),
    createdUser: t.Optional(t.Union([t.String(), t.Null()])),
    cronExpression: t.Optional(
      t.Union([t.String({ description: 'Access Schedule CRON Expression ' }), t.Null()]),
    ),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    discount: t.Optional(t.Number({ format: 'decimal' })),
    employeeDiscount: t.Optional(
      t.Number({ format: 'decimal', description: 'Default EmployeeDiscount' }),
    ),
    employeePrice: t.Optional(
      t.Number({ format: 'decimal', description: 'Default EmployeePrice' }),
    ),
    gymArticles: t.Optional(
      t.Union([
        t.Array(GymArticleDetailsDTOSchema, { description: 'Gym Customizations ' }),
        t.Null(),
      ]),
    ),
    isAddOn: t.Optional(t.Boolean()),
    isInventoryItem: t.Optional(
      t.Boolean({ description: 'Default IsInventoryItem of the Article ' }),
    ),
    isObsolete: t.Optional(t.Boolean({ description: 'Default IsObsolete of the Article ' })),
    measureUnit: t.String({ minLength: 1 }),
    modifiedDate: t.Optional(t.Date()),
    modifiedUser: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.String({ minLength: 0, maxLength: 100 }),
    number: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    price: t.Number({ format: 'decimal' }),
    reorderLevel: t.Optional(t.Number({ format: 'decimal', description: 'Deafault ReorderLevel' })),
    revenueAccountId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Default Revenue account',
      }),
    ),
    sellingPrice: t.Optional(t.Number({ format: 'decimal', description: 'Default SellingPrice' })),
    tags: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 200 }), t.Null()])),
    type: t.String({ pattern: 'item|service|access', minLength: 1 }),
    vat: t.Optional(t.Number({ format: 'decimal' })),
    vatApplicable: t.Optional(t.Boolean({ description: 'VAT Applicable ' })),
  },
  {
    additionalProperties: false,
    description:
      "The ArticleDTO Class.\nContains relevant fields of Article DTO by masking actual Article entity's fields in application.\n            ",
  },
)

export const ArticleSearchDTOSchema = t.Object(
  {
    activeStatus: t.Optional(t.Boolean({ description: 'Active Status ' })),
    applyForAllGyms: t.Optional(t.Boolean()),
    articleId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    createdDate: t.Optional(t.Date()),
    createdUser: t.Optional(t.Union([t.String(), t.Null()])),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    measureUnit: t.Optional(t.Union([t.String({ description: 'MeasureUnit ' }), t.Null()])),
    modifiedDate: t.Optional(t.Date()),
    modifiedUser: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    number: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    price: t.Optional(t.Number({ format: 'decimal' })),
    sellingPrice: t.Optional(
      t.Number({ format: 'decimal', description: 'Actual Selling price of the article ' }),
    ),
    tags: t.Optional(t.Union([t.String(), t.Null()])),
    totalCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'total number of recode for particular search ',
      }),
    ),
    type: t.Optional(t.Union([t.String({ description: 'article type' }), t.Null()])),
  },
  {
    additionalProperties: false,
    description:
      "The ArticleSearchDTO Class.\nContains relevant fields of ArticleSearch DTO by masking actual Article entity's fields in application.\n            ",
  },
)

export const DefaultResponseDTOOfArticleDTOSchema = t.Object(
  {
    isError: t.Optional(t.Boolean()),
    message: t.Optional(t.Union([t.String(), t.Null()])),
    responseException: t.Optional(t.Unknown()),
    result: t.Optional(t.Union([ArticleDTOSchema, t.Null()])),
  },
  {
    additionalProperties: false,
    description:
      'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
  },
)

export const DefaultResponseDTOOfBooleanSchema = t.Object(
  {
    isError: t.Optional(t.Boolean()),
    message: t.Optional(t.Union([t.String(), t.Null()])),
    responseException: t.Optional(t.Unknown()),
    result: t.Optional(t.Boolean()),
  },
  {
    additionalProperties: false,
    description:
      'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
  },
)

export const DefaultResponseDTOOfGymDTOSchema = t.Object(
  {
    isError: t.Optional(t.Boolean()),
    message: t.Optional(t.Union([t.String(), t.Null()])),
    responseException: t.Optional(t.Unknown()),
    result: t.Optional(t.Union([GymDTOSchema, t.Null()])),
  },
  {
    additionalProperties: false,
    description:
      'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
  },
)

export const DefaultResponseDTOOfIntegerSchema = t.Object(
  {
    isError: t.Optional(t.Boolean()),
    message: t.Optional(t.Union([t.String(), t.Null()])),
    responseException: t.Optional(t.Unknown()),
    result: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  {
    additionalProperties: false,
    description:
      'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
  },
)

export const DefaultResponseDTOOfListOfArticleSearchDTOSchema = t.Object(
  {
    isError: t.Optional(t.Boolean()),
    message: t.Optional(t.Union([t.String(), t.Null()])),
    responseException: t.Optional(t.Unknown()),
    result: t.Optional(t.Union([t.Array(ArticleSearchDTOSchema), t.Null()])),
  },
  {
    additionalProperties: false,
    description:
      'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
  },
)

export const PackageSearchDTOSchema = t.Object(
  {
    activeStatus: t.Optional(t.Boolean({ description: 'Active Status ' })),
    addonFee: t.Optional(
      t.Number({
        format: 'decimal',
        description:
          'sum of addon fees.\nincoming values for this filed will ignore.\n            ',
      }),
    ),
    applyForAllGyms: t.Optional(
      t.Boolean({
        description:
          'Boolean value to indicate wheather package is available in all the gyms.\n            ',
      }),
    ),
    bindingPeriod: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Range of period a member is bound to the contract if he/she choose this package.\n            ',
      }),
    ),
    createdDate: t.Optional(t.Date({ description: 'Package created DateTime.\n            ' })),
    createdUser: t.Optional(
      t.Union([t.String({ description: 'Package created user.\n            ' }), t.Null()]),
    ),
    description: t.Optional(
      t.Union([
        t.String({
          description:
            'Common descriptions about package.If there are more instructions can be stored as comma separated values.\n            ',
        }),
        t.Null(),
      ]),
    ),
    features: t.Optional(
      t.Union([
        t.String({
          description:
            'What are the facilities, features available for package.ex:- wifi, ACm etc.Can be stored as comma seperated values.\n            ',
        }),
        t.Null(),
      ]),
    ),
    freeMonths: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'No of months gym member can come without payments.\n            ',
      }),
    ),
    memberCanRemoveAddOns: t.Optional(
      t.Boolean({
        description:
          'Boolean value to indicate member can remove already added addons if he choose this package.\n            ',
      }),
    ),
    modifiedDate: t.Optional(
      t.Date({ description: 'Package last modified DateTime.\n            ' }),
    ),
    modifiedUser: t.Optional(
      t.Union([t.String({ description: 'Package last modified user.\n            ' }), t.Null()]),
    ),
    monthlyFee: t.Optional(
      t.Number({
        format: 'decimal',
        description:
          'Monthly installment fee if package is not fixed visit.\naddition of the servicefee and addon fees divided by binding period.\n            ',
      }),
    ),
    numberOfVisits: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'No of visits for fixed package ',
      }),
    ),
    packageId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    packageName: t.Optional(t.Union([t.String(), t.Null()])),
    packageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    packageType: t.Optional(
      t.Union([
        t.String({
          description: 'Package type can be either fixed visit or unlimited.\n            ',
        }),
        t.Null(),
      ]),
    ),
    registrationFee: t.Optional(
      t.Number({
        format: 'decimal',
        description: 'Registartion fee for the package at a gym.\n            ',
      }),
    ),
    serviceFee: t.Optional(
      t.Number({
        format: 'decimal',
        description: 'total Service charge of the package for entire period.\n            ',
      }),
    ),
    tags: t.Optional(
      t.Union([
        t.String({
          description:
            'Comma separated string values in case of need of maintain some labels kind of stuff relevant to the package.\n            ',
        }),
        t.Null(),
      ]),
    ),
    totalCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'total number of recode for particular search ',
      }),
    ),
    totalPrice: t.Optional(
      t.Number({
        format: 'decimal',
        description:
          'total price for the package including Addon fees, service fee and registration fee.\nincoming values for this field will ignore.\n            ',
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      "The PackageSearchDTO Class.\nContains relevant fields of PackageSearch DTO by masking actual Package entity's fields in application.\n               ",
  },
)

export const DefaultResponseDTOOfListOfPackageSearchDTOSchema = t.Object(
  {
    isError: t.Optional(t.Boolean()),
    message: t.Optional(t.Union([t.String(), t.Null()])),
    responseException: t.Optional(t.Unknown()),
    result: t.Optional(t.Union([t.Array(PackageSearchDTOSchema), t.Null()])),
  },
  {
    additionalProperties: false,
    description:
      'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
  },
)

export const PackageItemDTOSchema = t.Object(
  {
    articleId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Refer to ArticleId in Article table in DB.\n            ',
    }),
    articleName: t.Optional(
      t.Union([
        t.String({
          description:
            'Name of the article(Addon) in a particular package.\n             read only\n            ',
        }),
        t.Null(),
      ]),
    ),
    articleNumber: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number assigned the article(Addon) in a particular package.\n             read only\n            ',
      }),
    ),
    articlePrice: t.Optional(
      t.Number({
        format: 'decimal',
        description:
          'Price of the article determined from that package.\nPrice of a same article can be varied from package to package.\n            ',
      }),
    ),
    endOrder: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of the installment this article is available to.\n            ',
      }),
    ),
    isIncludeServiceInCharge: t.Optional(
      t.Boolean({ description: 'Is Included in service charge ' }),
    ),
    measureUnit: t.Optional(t.Union([t.String(), t.Null()])),
    numberOfItems: t.Optional(
      t.Number({
        format: 'decimal',
        description:
          'How many article(Addon) is available for that package from that type.\n            ',
      }),
    ),
    startOrder: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of the installment this article is available from.\n            ',
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      "The PackageItemDTO Class.\nContains relevant fields of PackageItem DTO by masking actual Package entity's fields in application.\n            ",
  },
)

export const PackageDTOSchema = t.Object(
  {
    addOns: t.Optional(
      t.Union([
        t.Array(PackageItemDTOSchema, {
          description: 'Extra articles list added to the given package.\n            ',
        }),
        t.Null(),
      ]),
    ),
    addonFee: t.Optional(
      t.Number({
        format: 'decimal',
        description:
          'sum of addon fees.\nincoming values for this filed will ignore.\n            ',
      }),
    ),
    applyForAllGyms: t.Optional(
      t.Boolean({
        description:
          'Boolean value to indicate wheather package is available in all the gyms.\n            ',
      }),
    ),
    availableGyms: t.Optional(
      t.Union([
        t.Array(GymDTOSchema, {
          description: 'Gyms list where this package is available.\n            ',
        }),
        t.Null(),
      ]),
    ),
    bindingPeriod: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Range of period a member is bound to the contract if he/she choose this package.\n            ',
      }),
    ),
    createdDate: t.Optional(t.Date({ description: 'Package created DateTime.\n            ' })),
    createdUser: t.Optional(
      t.Union([t.String({ description: 'Package created user.\n            ' }), t.Null()]),
    ),
    description: t.Optional(
      t.Union([
        t.String({
          description:
            'Common descriptions about package.If there are more instructions \n             can be stored as comma separated values.\n            ',
        }),
        t.Null(),
      ]),
    ),
    endDate: t.Optional(
      t.Date({
        description:
          'End date of the package.After that package is not valid for use.\n            ',
      }),
    ),
    expireInMonths: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'No of months the fixed package is valid for sale\n            ',
      }),
    ),
    features: t.Optional(
      t.Union([
        t.String({
          description:
            'What are the facilities, features available for package.ex:- wifi,\nACm etc.Can be stored as comma seperated values.\n            ',
        }),
        t.Null(),
      ]),
    ),
    freeMonths: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'No of months gym member can come without payments.\n            ',
      }),
    ),
    instructionsToGymUsers: t.Optional(
      t.Union([
        t.String({
          description:
            'Instruction to the gym members relevant to the package.\n             If there are more instructions can be stored as comma seperated values.\n            ',
        }),
        t.Null(),
      ]),
    ),
    instructionsToWebUsers: t.Optional(
      t.Union([
        t.String({
          description:
            'Instruction to the MRM members relevant to the package.\n             If there are more instructions can be stored as comma seperated values.\n            ',
        }),
        t.Null(),
      ]),
    ),
    isActive: t.Optional(
      t.Boolean({
        description: 'Boolean value to indicate this package is still active or not.\n            ',
      }),
    ),
    isAtg: t.Optional(
      t.Boolean({
        description:
          'Boolean value to indicate ATG transaction from bank is applicable or not.\n            ',
      }),
    ),
    isAutoRenew: t.Optional(
      t.Boolean({
        description:
          'Boolean value to indicate the contract will auto renew after expiration \n             if this package would be chosen.\n            ',
      }),
    ),
    isFirstMonthFree: t.Optional(
      t.Boolean({
        description: 'Boolean value to indicate if the first month charges is free.\n            ',
      }),
    ),
    isRegistrationFee: t.Optional(
      t.Boolean({
        description:
          'Boolean value to indicate this package has registration fee or not.\n            ',
      }),
    ),
    isRestAmount: t.Optional(
      t.Boolean({
        description: 'Boolean value to indicate rest amount is applicable or not.\n            ',
      }),
    ),
    isShownInMobile: t.Optional(
      t.Boolean({
        description:
          'Boolean value to indicate package is visible in Mobile App or not.\n            ',
      }),
    ),
    isSponsorPackage: t.Optional(
      t.Boolean({
        description:
          'Boolean value to indicate package can be sponsored or not by other party.\n            ',
      }),
    ),
    maximumGiveAwayRestAmount: t.Optional(
      t.Number({
        format: 'decimal',
        description:
          'If a member join the gym middle of a month via this package, \n             what is the maximum amount of price can be neglected from payment from the member.\n            ',
      }),
    ),
    memberCanAddAddOns: t.Optional(
      t.Boolean({
        description:
          'Boolean value to indicate member can add extra addons he wish if he choose this package.\n            ',
      }),
    ),
    memberCanLeaveWithinFreePeriod: t.Optional(
      t.Boolean({
        description:
          'Boolean value to indicate if member can leave from contract within \n             free period if he/she choose this package.\n            ',
      }),
    ),
    memberCanRemoveAddOns: t.Optional(
      t.Boolean({
        description:
          'Boolean value to indicate member can remove already added addons if he choose this package.\n            ',
      }),
    ),
    modifiedDate: t.Optional(
      t.Date({ description: 'Package last modified DateTime.\n            ' }),
    ),
    modifiedUser: t.Optional(
      t.Union([t.String({ description: 'Package last modified user.\n            ' }), t.Null()]),
    ),
    monthlyFee: t.Optional(
      t.Number({
        format: 'decimal',
        description:
          'Monthly installment fee if package is not fixed visit.\naddition of the servicefee and addon fees divided by binding period.\n             read only\n            ',
      }),
    ),
    nextPackageNumber: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Next Package the contract continue after the binding period of this package.\n            ',
      }),
    ),
    numberOfInstallments: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Maximum Number of installment a member can divide the package price/cost to pay.\n            ',
      }),
    ),
    numberOfVisits: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'If package is fixed visit type, then how many visits are available for this package.\n            ',
      }),
    ),
    packageId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    packageName: t.String({ minLength: 1 }),
    packageNumber: t.Optional(t.Union([t.String(), t.Null()])),
    packageType: t.String({
      pattern: 'fixedvisit|unlimited',
      minLength: 1,
      description: 'Package type can be either fixed visit or unlimited.\n            ',
    }),
    perVisitPrice: t.Optional(
      t.Number({
        format: 'decimal',
        description: 'Cost/Price of the single visit to gym.\n            ',
      }),
    ),
    registrationFee: t.Number({
      format: 'decimal',
      description:
        'Registartion fee for the package at a gym.\n             read only\n            ',
    }),
    serviceFee: t.Number({
      format: 'decimal',
      description: 'total Service charge of the package for entire period.\n            ',
    }),
    shownInWeb: t.Optional(
      t.Boolean({
        description: 'Boolean value to show this package in MRM system or not.\n            ',
      }),
    ),
    startDate: t.Optional(t.Date({ description: 'Start date of the package.\n            ' })),
    tags: t.Optional(
      t.Union([
        t.String({
          description:
            'Comma separated string values in case of need of maintain some labels kind of \n             stuff relevant to the package.\n            ',
        }),
        t.Null(),
      ]),
    ),
    totalPrice: t.Optional(
      t.Number({
        format: 'decimal',
        description:
          'total price for the package including Addon fees, service fee and registration fee.\nincoming values for this field will ignore.\n            ',
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      "The PackageDTO Class.\nContains relevant fields of Package DTO by masking actual Package entity's fields in application.\n            ",
  },
)

export const DefaultResponseDTOOfPackageDTOSchema = t.Object(
  {
    isError: t.Optional(t.Boolean()),
    message: t.Optional(t.Union([t.String(), t.Null()])),
    responseException: t.Optional(t.Unknown()),
    result: t.Optional(t.Union([PackageDTOSchema, t.Null()])),
  },
  {
    additionalProperties: false,
    description:
      'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
  },
)

export const DefaultResponseDTOOfPackageSearchDTOSchema = t.Object(
  {
    isError: t.Optional(t.Boolean()),
    message: t.Optional(t.Union([t.String(), t.Null()])),
    responseException: t.Optional(t.Unknown()),
    result: t.Optional(t.Union([PackageSearchDTOSchema, t.Null()])),
  },
  {
    additionalProperties: false,
    description:
      'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
  },
)

export const StatusDTOSchema = t.Object(
  {
    messageId: t.Optional(
      t.Union([
        t.String({ description: 'Reference id for status endpoint\n            ' }),
        t.Null(),
      ]),
    ),
    statusText: t.Optional(
      t.Union([t.String({ description: 'Status of API Call\n            ' }), t.Null()]),
    ),
    url: t.Optional(
      t.Union([t.String({ description: 'Relative url for stauts check\n            ' }), t.Null()]),
    ),
  },
  {
    additionalProperties: false,
    description: 'Imideate response for long running api call.\n            ',
  },
)

export const DefaultResponseDTOOfStatusDTOSchema = t.Object(
  {
    isError: t.Optional(t.Boolean()),
    message: t.Optional(t.Union([t.String(), t.Null()])),
    responseException: t.Optional(t.Unknown()),
    result: t.Optional(t.Union([StatusDTOSchema, t.Null()])),
  },
  {
    additionalProperties: false,
    description:
      'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
  },
)

export const DefaultResponseDTOOfStringSchema = t.Object(
  {
    isError: t.Optional(t.Boolean()),
    message: t.Optional(t.Union([t.String(), t.Null()])),
    responseException: t.Optional(t.Unknown()),
    result: t.Optional(t.Union([t.String(), t.Null()])),
  },
  {
    additionalProperties: false,
    description:
      'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
  },
)

export const LoginDTOSchema = t.Object(
  {
    password: t.Optional(t.Union([t.String(), t.Null()])),
    remember: t.Optional(t.Boolean()),
    username: t.Optional(t.Union([t.String(), t.Null()])),
  },
  {
    additionalProperties: false,
    description: 'The LoginDTO Class.\nContains relevant fields of Login DTO.\n            ',
  },
)

export const MeasureUnitDTOSchema = t.Object(
  {
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Id of the table',
      }),
    ),
    name: t.Optional(t.Union([t.String({ description: 'Mesure Unit Type' }), t.Null()])),
    type: t.Optional(
      t.Union([
        t.String({ description: 'Type of the article used with (all, service, item)' }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'Mesure unit to represent article mesure unit ' },
)

export const MemberDTOSchema = t.Object(
  { name: t.Optional(t.Union([t.String(), t.Null()])) },
  {
    additionalProperties: false,
    description:
      "The MemeberDTO Class.\nContains relevant fields of Member DTO by masking actual Member entity's fields in application.\n            ",
  },
)

export const MessageStatusSchema = t.Object(
  {
    messageId: t.Optional(t.Union([t.String(), t.Null()])),
    referenceId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    source: t.Optional(t.Unknown()),
    statusId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    statusText: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ProblemDetailsSchema = t.Object(
  {
    detail: t.Optional(t.Union([t.String(), t.Null()])),
    extensions: t.Optional(t.Union([t.Record(t.String(), t.Unknown()), t.Null()])),
    instance: t.Optional(t.Union([t.String(), t.Null()])),
    status: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    type: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const TestDTOSchema = t.Object(
  {
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Id of the Test object\n            ',
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      "The TestDTO Class.\nContains relevant fields of Test DTO by masking actual Test entity's fields in application.\n            ",
  },
)

export const UserDTOSchema = t.Object(
  {
    accountNumber: t.Optional(
      t.Union([
        t.String({
          description:
            'Account number of the user.It can be any stakeholder of the application.even can be a gym.\n            ',
        }),
        t.Null(),
      ]),
    ),
    externalEntityNumber: t.Optional(
      t.Union([
        t.String({
          description: 'Entity number that make a relationship with BOX API DB.\n            ',
        }),
        t.Null(),
      ]),
    ),
    guardian: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gaurdian of the this user if he/she is under 18 years old.\n            ',
      }),
    ),
    gymNumber: t.Optional(
      t.Union([
        t.String({ description: 'If this user is a gym, then the gym number.\n            ' }),
        t.Null(),
      ]),
    ),
    introduceBy: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "If Someone introduced this user to the system, then that user's UserId.\n            ",
      }),
    ),
    name: t.Optional(
      t.Union([t.String({ description: 'Name of the user.\n            ' }), t.Null()]),
    ),
    number: t.Optional(
      t.Union([
        t.String({
          description: 'Unique number maintain by application to idenify user.\n            ',
        }),
        t.Null(),
      ]),
    ),
    typeId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Type of the user.\n            ',
      }),
    ),
    userId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Indentity number(primary key) for user object. Generated in DB table when inserting a record.\n            ',
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      "The UserDTO Class.\nContains relevant fields of User DTO by masking actual User entity's fields in application.\n            ",
  },
)
