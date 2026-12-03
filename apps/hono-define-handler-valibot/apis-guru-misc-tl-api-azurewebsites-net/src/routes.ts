import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

type ExceptionType = {
  InnerException?: ExceptionType | undefined
  Message?: string | undefined
  Source?: (string | null) | undefined
  StackTrace?: (string | null) | undefined
}

export const ExceptionSchema: v.GenericSchema<ExceptionType> = v.partial(
  v.strictObject({
    InnerException: v.nullable(v.union([v.lazy(() => ExceptionSchema)])),
    Message: v.string(),
    Source: v.nullable(v.string()),
    StackTrace: v.nullable(v.string()),
  }),
)

export type Exception = v.InferOutput<typeof ExceptionSchema>

export const ValidationErrorSchema = v.partial(
  v.strictObject({ field: v.nullable(v.string()), message: v.nullable(v.string()) }),
)

export type ValidationError = v.InferOutput<typeof ValidationErrorSchema>

export const ApiExceptionSchema = v.intersect([
  ExceptionSchema,
  v.partial(
    v.strictObject({
      customError: v.nullable(v.any()),
      errors: v.nullable(v.array(ValidationErrorSchema)),
      isCustomErrorObject: v.boolean(),
      isModelValidatonError: v.boolean(),
      referenceDocumentLink: v.nullable(v.string()),
      referenceErrorCode: v.nullable(v.string()),
      statusCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
])

export type ApiException = v.InferOutput<typeof ApiExceptionSchema>

export const ApiResponseSchema = v.partial(
  v.strictObject({
    isError: v.boolean(),
    message: v.nullable(v.string()),
    responseException: v.nullable(v.any()),
    result: v.nullable(v.any()),
    statusCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    version: v.nullable(v.string()),
  }),
)

export type ApiResponse = v.InferOutput<typeof ApiResponseSchema>

export const GymDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      externalGymNumber: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      gymId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      gymName: v.nullable(v.string()),
      location: v.nullable(v.string()),
    }),
  ),
  v.description(
    "The GymDTO Class.\nContains relevant fields of Gym DTO by masking actual Gym entity's fields in application.\n            ",
  ),
)

export type GymDTO = v.InferOutput<typeof GymDTOSchema>

export const GymArticleDetailsDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      articleId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      availableQty: v.number(),
      createdUser: v.pipe(v.nullable(v.string()), v.description('Created User ')),
      employeeDiscount: v.number(),
      employeePrice: v.number(),
      gymId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Gym Id where article is related '),
      ),
      gymIdList: v.pipe(
        v.nullable(v.string()),
        v.description('GymId - Gym Id string with comma separated GymIds '),
      ),
      gymName: v.pipe(v.nullable(v.string()), v.description('Gym Name')),
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      isDefault: v.pipe(v.boolean(), v.description('Set as the default values for the article ')),
      isInventoryItem: v.boolean(),
      isObsolete: v.boolean(),
      modifiedUser: v.pipe(v.nullable(v.string()), v.description('Modified user')),
      reorderLevel: v.number(),
      revenueAccountId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Revenue account Id'),
      ),
      sellingPrice: v.number(),
    }),
  ),
  v.description(
    'The GymArticleDetailsDTO Class.\nContains fields of GymArticleDetails DTO in application.\n            ',
  ),
)

export type GymArticleDetailsDTO = v.InferOutput<typeof GymArticleDetailsDTOSchema>

export const ArticleDTOSchema = v.pipe(
  v.strictObject({
    activeStatus: v.optional(v.pipe(v.boolean(), v.description('Active Status '))),
    applyForAllGyms: v.optional(v.boolean()),
    articleId: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    availableGyms: v.array(GymDTOSchema),
    availableQty: v.optional(v.pipe(v.number(), v.description('Default AvailableQty'))),
    barcode: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100)))),
    createdDate: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    createdUser: v.optional(v.nullable(v.string())),
    cronExpression: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Access Schedule CRON Expression ')),
    ),
    description: v.optional(v.nullable(v.string())),
    discount: v.optional(v.number()),
    employeeDiscount: v.optional(v.pipe(v.number(), v.description('Default EmployeeDiscount'))),
    employeePrice: v.optional(v.pipe(v.number(), v.description('Default EmployeePrice'))),
    gymArticles: v.optional(
      v.pipe(v.nullable(v.array(GymArticleDetailsDTOSchema)), v.description('Gym Customizations ')),
    ),
    isAddOn: v.optional(v.boolean()),
    isInventoryItem: v.optional(
      v.pipe(v.boolean(), v.description('Default IsInventoryItem of the Article ')),
    ),
    isObsolete: v.optional(
      v.pipe(v.boolean(), v.description('Default IsObsolete of the Article ')),
    ),
    measureUnit: v.pipe(v.string(), v.minCodePoints(1)),
    modifiedDate: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    modifiedUser: v.optional(v.nullable(v.string())),
    name: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100)),
    number: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    price: v.number(),
    reorderLevel: v.optional(v.pipe(v.number(), v.description('Deafault ReorderLevel'))),
    revenueAccountId: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Default Revenue account'),
      ),
    ),
    sellingPrice: v.optional(v.pipe(v.number(), v.description('Default SellingPrice'))),
    tags: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200)))),
    type: v.pipe(v.string(), v.regex(/item|service|access/), v.minCodePoints(1)),
    vat: v.optional(v.number()),
    vatApplicable: v.optional(v.pipe(v.boolean(), v.description('VAT Applicable '))),
  }),
  v.description(
    "The ArticleDTO Class.\nContains relevant fields of Article DTO by masking actual Article entity's fields in application.\n            ",
  ),
)

export type ArticleDTO = v.InferOutput<typeof ArticleDTOSchema>

export const ArticleSearchDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      activeStatus: v.pipe(v.boolean(), v.description('Active Status ')),
      applyForAllGyms: v.boolean(),
      articleId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      createdDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      createdUser: v.nullable(v.string()),
      description: v.nullable(v.string()),
      measureUnit: v.pipe(v.nullable(v.string()), v.description('MeasureUnit ')),
      modifiedDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      modifiedUser: v.nullable(v.string()),
      name: v.nullable(v.string()),
      number: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      price: v.number(),
      sellingPrice: v.pipe(v.number(), v.description('Actual Selling price of the article ')),
      tags: v.nullable(v.string()),
      totalCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('total number of recode for particular search '),
      ),
      type: v.pipe(v.nullable(v.string()), v.description('article type')),
    }),
  ),
  v.description(
    "The ArticleSearchDTO Class.\nContains relevant fields of ArticleSearch DTO by masking actual Article entity's fields in application.\n            ",
  ),
)

export type ArticleSearchDTO = v.InferOutput<typeof ArticleSearchDTOSchema>

export const DefaultResponseDTOOfArticleDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      isError: v.boolean(),
      message: v.nullable(v.string()),
      responseException: v.nullable(v.any()),
      result: v.nullable(v.union([ArticleDTOSchema])),
    }),
  ),
  v.description(
    'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
  ),
)

export type DefaultResponseDTOOfArticleDTO = v.InferOutput<
  typeof DefaultResponseDTOOfArticleDTOSchema
>

export const DefaultResponseDTOOfBooleanSchema = v.pipe(
  v.partial(
    v.strictObject({
      isError: v.boolean(),
      message: v.nullable(v.string()),
      responseException: v.nullable(v.any()),
      result: v.boolean(),
    }),
  ),
  v.description(
    'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
  ),
)

export type DefaultResponseDTOOfBoolean = v.InferOutput<typeof DefaultResponseDTOOfBooleanSchema>

export const DefaultResponseDTOOfGymDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      isError: v.boolean(),
      message: v.nullable(v.string()),
      responseException: v.nullable(v.any()),
      result: v.nullable(v.union([GymDTOSchema])),
    }),
  ),
  v.description(
    'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
  ),
)

export type DefaultResponseDTOOfGymDTO = v.InferOutput<typeof DefaultResponseDTOOfGymDTOSchema>

export const DefaultResponseDTOOfIntegerSchema = v.pipe(
  v.partial(
    v.strictObject({
      isError: v.boolean(),
      message: v.nullable(v.string()),
      responseException: v.nullable(v.any()),
      result: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.description(
    'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
  ),
)

export type DefaultResponseDTOOfInteger = v.InferOutput<typeof DefaultResponseDTOOfIntegerSchema>

export const DefaultResponseDTOOfListOfArticleSearchDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      isError: v.boolean(),
      message: v.nullable(v.string()),
      responseException: v.nullable(v.any()),
      result: v.nullable(v.array(ArticleSearchDTOSchema)),
    }),
  ),
  v.description(
    'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
  ),
)

export type DefaultResponseDTOOfListOfArticleSearchDTO = v.InferOutput<
  typeof DefaultResponseDTOOfListOfArticleSearchDTOSchema
>

export const PackageSearchDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      activeStatus: v.pipe(v.boolean(), v.description('Active Status ')),
      addonFee: v.pipe(
        v.number(),
        v.description(
          'sum of addon fees.\nincoming values for this filed will ignore.\n            ',
        ),
      ),
      applyForAllGyms: v.pipe(
        v.boolean(),
        v.description(
          'Boolean value to indicate wheather package is available in all the gyms.\n            ',
        ),
      ),
      bindingPeriod: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Range of period a member is bound to the contract if he/she choose this package.\n            ',
        ),
      ),
      createdDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Package created DateTime.\n            '),
      ),
      createdUser: v.pipe(
        v.nullable(v.string()),
        v.description('Package created user.\n            '),
      ),
      description: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Common descriptions about package.If there are more instructions can be stored as comma separated values.\n            ',
        ),
      ),
      features: v.pipe(
        v.nullable(v.string()),
        v.description(
          'What are the facilities, features available for package.ex:- wifi, ACm etc.Can be stored as comma seperated values.\n            ',
        ),
      ),
      freeMonths: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('No of months gym member can come without payments.\n            '),
      ),
      memberCanRemoveAddOns: v.pipe(
        v.boolean(),
        v.description(
          'Boolean value to indicate member can remove already added addons if he choose this package.\n            ',
        ),
      ),
      modifiedDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Package last modified DateTime.\n            '),
      ),
      modifiedUser: v.pipe(
        v.nullable(v.string()),
        v.description('Package last modified user.\n            '),
      ),
      monthlyFee: v.pipe(
        v.number(),
        v.description(
          'Monthly installment fee if package is not fixed visit.\naddition of the servicefee and addon fees divided by binding period.\n            ',
        ),
      ),
      numberOfVisits: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('No of visits for fixed package '),
      ),
      packageId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      packageName: v.nullable(v.string()),
      packageNumber: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      packageType: v.pipe(
        v.nullable(v.string()),
        v.description('Package type can be either fixed visit or unlimited.\n            '),
      ),
      registrationFee: v.pipe(
        v.number(),
        v.description('Registartion fee for the package at a gym.\n            '),
      ),
      serviceFee: v.pipe(
        v.number(),
        v.description('total Service charge of the package for entire period.\n            '),
      ),
      tags: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Comma separated string values in case of need of maintain some labels kind of stuff relevant to the package.\n            ',
        ),
      ),
      totalCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('total number of recode for particular search '),
      ),
      totalPrice: v.pipe(
        v.number(),
        v.description(
          'total price for the package including Addon fees, service fee and registration fee.\nincoming values for this field will ignore.\n            ',
        ),
      ),
    }),
  ),
  v.description(
    "The PackageSearchDTO Class.\nContains relevant fields of PackageSearch DTO by masking actual Package entity's fields in application.\n               ",
  ),
)

export type PackageSearchDTO = v.InferOutput<typeof PackageSearchDTOSchema>

export const DefaultResponseDTOOfListOfPackageSearchDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      isError: v.boolean(),
      message: v.nullable(v.string()),
      responseException: v.nullable(v.any()),
      result: v.nullable(v.array(PackageSearchDTOSchema)),
    }),
  ),
  v.description(
    'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
  ),
)

export type DefaultResponseDTOOfListOfPackageSearchDTO = v.InferOutput<
  typeof DefaultResponseDTOOfListOfPackageSearchDTOSchema
>

export const PackageItemDTOSchema = v.pipe(
  v.strictObject({
    articleId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Refer to ArticleId in Article table in DB.\n            '),
    ),
    articleName: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Name of the article(Addon) in a particular package.\n             read only\n            ',
        ),
      ),
    ),
    articleNumber: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Number assigned the article(Addon) in a particular package.\n             read only\n            ',
        ),
      ),
    ),
    articlePrice: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Price of the article determined from that package.\nPrice of a same article can be varied from package to package.\n            ',
        ),
      ),
    ),
    endOrder: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of the installment this article is available to.\n            '),
      ),
    ),
    isIncludeServiceInCharge: v.optional(
      v.pipe(v.boolean(), v.description('Is Included in service charge ')),
    ),
    measureUnit: v.optional(v.nullable(v.string())),
    numberOfItems: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'How many article(Addon) is available for that package from that type.\n            ',
        ),
      ),
    ),
    startOrder: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of the installment this article is available from.\n            '),
      ),
    ),
  }),
  v.description(
    "The PackageItemDTO Class.\nContains relevant fields of PackageItem DTO by masking actual Package entity's fields in application.\n            ",
  ),
)

export type PackageItemDTO = v.InferOutput<typeof PackageItemDTOSchema>

export const PackageDTOSchema = v.pipe(
  v.strictObject({
    addOns: v.optional(
      v.pipe(
        v.nullable(v.array(PackageItemDTOSchema)),
        v.description('Extra articles list added to the given package.\n            '),
      ),
    ),
    addonFee: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'sum of addon fees.\nincoming values for this filed will ignore.\n            ',
        ),
      ),
    ),
    applyForAllGyms: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Boolean value to indicate wheather package is available in all the gyms.\n            ',
        ),
      ),
    ),
    availableGyms: v.optional(
      v.pipe(
        v.nullable(v.array(GymDTOSchema)),
        v.description('Gyms list where this package is available.\n            '),
      ),
    ),
    bindingPeriod: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Range of period a member is bound to the contract if he/she choose this package.\n            ',
        ),
      ),
    ),
    createdDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Package created DateTime.\n            '),
      ),
    ),
    createdUser: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Package created user.\n            ')),
    ),
    description: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Common descriptions about package.If there are more instructions \n             can be stored as comma separated values.\n            ',
        ),
      ),
    ),
    endDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'End date of the package.After that package is not valid for use.\n            ',
        ),
      ),
    ),
    expireInMonths: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('No of months the fixed package is valid for sale\n            '),
      ),
    ),
    features: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'What are the facilities, features available for package.ex:- wifi,\nACm etc.Can be stored as comma seperated values.\n            ',
        ),
      ),
    ),
    freeMonths: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('No of months gym member can come without payments.\n            '),
      ),
    ),
    instructionsToGymUsers: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Instruction to the gym members relevant to the package.\n             If there are more instructions can be stored as comma seperated values.\n            ',
        ),
      ),
    ),
    instructionsToWebUsers: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Instruction to the MRM members relevant to the package.\n             If there are more instructions can be stored as comma seperated values.\n            ',
        ),
      ),
    ),
    isActive: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Boolean value to indicate this package is still active or not.\n            ',
        ),
      ),
    ),
    isAtg: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Boolean value to indicate ATG transaction from bank is applicable or not.\n            ',
        ),
      ),
    ),
    isAutoRenew: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Boolean value to indicate the contract will auto renew after expiration \n             if this package would be chosen.\n            ',
        ),
      ),
    ),
    isFirstMonthFree: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Boolean value to indicate if the first month charges is free.\n            ',
        ),
      ),
    ),
    isRegistrationFee: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Boolean value to indicate this package has registration fee or not.\n            ',
        ),
      ),
    ),
    isRestAmount: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Boolean value to indicate rest amount is applicable or not.\n            '),
      ),
    ),
    isShownInMobile: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Boolean value to indicate package is visible in Mobile App or not.\n            ',
        ),
      ),
    ),
    isSponsorPackage: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Boolean value to indicate package can be sponsored or not by other party.\n            ',
        ),
      ),
    ),
    maximumGiveAwayRestAmount: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'If a member join the gym middle of a month via this package, \n             what is the maximum amount of price can be neglected from payment from the member.\n            ',
        ),
      ),
    ),
    memberCanAddAddOns: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Boolean value to indicate member can add extra addons he wish if he choose this package.\n            ',
        ),
      ),
    ),
    memberCanLeaveWithinFreePeriod: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Boolean value to indicate if member can leave from contract within \n             free period if he/she choose this package.\n            ',
        ),
      ),
    ),
    memberCanRemoveAddOns: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Boolean value to indicate member can remove already added addons if he choose this package.\n            ',
        ),
      ),
    ),
    modifiedDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Package last modified DateTime.\n            '),
      ),
    ),
    modifiedUser: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Package last modified user.\n            ')),
    ),
    monthlyFee: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Monthly installment fee if package is not fixed visit.\naddition of the servicefee and addon fees divided by binding period.\n             read only\n            ',
        ),
      ),
    ),
    nextPackageNumber: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Next Package the contract continue after the binding period of this package.\n            ',
        ),
      ),
    ),
    numberOfInstallments: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Maximum Number of installment a member can divide the package price/cost to pay.\n            ',
        ),
      ),
    ),
    numberOfVisits: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'If package is fixed visit type, then how many visits are available for this package.\n            ',
        ),
      ),
    ),
    packageId: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    packageName: v.pipe(v.string(), v.minCodePoints(1)),
    packageNumber: v.optional(v.nullable(v.string())),
    packageType: v.pipe(
      v.pipe(v.string(), v.regex(/fixedvisit|unlimited/), v.minCodePoints(1)),
      v.description('Package type can be either fixed visit or unlimited.\n            '),
    ),
    perVisitPrice: v.optional(
      v.pipe(v.number(), v.description('Cost/Price of the single visit to gym.\n            ')),
    ),
    registrationFee: v.pipe(
      v.number(),
      v.description(
        'Registartion fee for the package at a gym.\n             read only\n            ',
      ),
    ),
    serviceFee: v.pipe(
      v.number(),
      v.description('total Service charge of the package for entire period.\n            '),
    ),
    shownInWeb: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Boolean value to show this package in MRM system or not.\n            '),
      ),
    ),
    startDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Start date of the package.\n            '),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Comma separated string values in case of need of maintain some labels kind of \n             stuff relevant to the package.\n            ',
        ),
      ),
    ),
    totalPrice: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'total price for the package including Addon fees, service fee and registration fee.\nincoming values for this field will ignore.\n            ',
        ),
      ),
    ),
  }),
  v.description(
    "The PackageDTO Class.\nContains relevant fields of Package DTO by masking actual Package entity's fields in application.\n            ",
  ),
)

export type PackageDTO = v.InferOutput<typeof PackageDTOSchema>

export const DefaultResponseDTOOfPackageDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      isError: v.boolean(),
      message: v.nullable(v.string()),
      responseException: v.nullable(v.any()),
      result: v.nullable(v.union([PackageDTOSchema])),
    }),
  ),
  v.description(
    'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
  ),
)

export type DefaultResponseDTOOfPackageDTO = v.InferOutput<
  typeof DefaultResponseDTOOfPackageDTOSchema
>

export const DefaultResponseDTOOfPackageSearchDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      isError: v.boolean(),
      message: v.nullable(v.string()),
      responseException: v.nullable(v.any()),
      result: v.nullable(v.union([PackageSearchDTOSchema])),
    }),
  ),
  v.description(
    'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
  ),
)

export type DefaultResponseDTOOfPackageSearchDTO = v.InferOutput<
  typeof DefaultResponseDTOOfPackageSearchDTOSchema
>

export const StatusDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      messageId: v.pipe(
        v.nullable(v.string()),
        v.description('Reference id for status endpoint\n            '),
      ),
      statusText: v.pipe(v.nullable(v.string()), v.description('Status of API Call\n            ')),
      url: v.pipe(
        v.nullable(v.string()),
        v.description('Relative url for stauts check\n            '),
      ),
    }),
  ),
  v.description('Imideate response for long running api call.\n            '),
)

export type StatusDTO = v.InferOutput<typeof StatusDTOSchema>

export const DefaultResponseDTOOfStatusDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      isError: v.boolean(),
      message: v.nullable(v.string()),
      responseException: v.nullable(v.any()),
      result: v.nullable(v.union([StatusDTOSchema])),
    }),
  ),
  v.description(
    'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
  ),
)

export type DefaultResponseDTOOfStatusDTO = v.InferOutput<
  typeof DefaultResponseDTOOfStatusDTOSchema
>

export const DefaultResponseDTOOfStringSchema = v.pipe(
  v.partial(
    v.strictObject({
      isError: v.boolean(),
      message: v.nullable(v.string()),
      responseException: v.nullable(v.any()),
      result: v.nullable(v.string()),
    }),
  ),
  v.description(
    'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
  ),
)

export type DefaultResponseDTOOfString = v.InferOutput<typeof DefaultResponseDTOOfStringSchema>

export const LoginDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      password: v.nullable(v.string()),
      remember: v.boolean(),
      username: v.nullable(v.string()),
    }),
  ),
  v.description('The LoginDTO Class.\nContains relevant fields of Login DTO.\n            '),
)

export type LoginDTO = v.InferOutput<typeof LoginDTOSchema>

export const MeasureUnitDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Id of the table'),
      ),
      name: v.pipe(v.nullable(v.string()), v.description('Mesure Unit Type')),
      type: v.pipe(
        v.nullable(v.string()),
        v.description('Type of the article used with (all, service, item)'),
      ),
    }),
  ),
  v.description('Mesure unit to represent article mesure unit '),
)

export type MeasureUnitDTO = v.InferOutput<typeof MeasureUnitDTOSchema>

export const MemberDTOSchema = v.pipe(
  v.partial(v.strictObject({ name: v.nullable(v.string()) })),
  v.description(
    "The MemeberDTO Class.\nContains relevant fields of Member DTO by masking actual Member entity's fields in application.\n            ",
  ),
)

export type MemberDTO = v.InferOutput<typeof MemberDTOSchema>

export const MessageStatusSchema = v.partial(
  v.strictObject({
    messageId: v.nullable(v.string()),
    referenceId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    source: v.nullable(v.any()),
    statusId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    statusText: v.nullable(v.string()),
  }),
)

export type MessageStatus = v.InferOutput<typeof MessageStatusSchema>

export const ProblemDetailsSchema = v.partial(
  v.strictObject({
    detail: v.nullable(v.string()),
    extensions: v.nullable(v.record(v.string(), v.any())),
    instance: v.nullable(v.string()),
    status: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    title: v.nullable(v.string()),
    type: v.nullable(v.string()),
  }),
)

export type ProblemDetails = v.InferOutput<typeof ProblemDetailsSchema>

export const TestDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Id of the Test object\n            '),
      ),
    }),
  ),
  v.description(
    "The TestDTO Class.\nContains relevant fields of Test DTO by masking actual Test entity's fields in application.\n            ",
  ),
)

export type TestDTO = v.InferOutput<typeof TestDTOSchema>

export const UserDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      accountNumber: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Account number of the user.It can be any stakeholder of the application.even can be a gym.\n            ',
        ),
      ),
      externalEntityNumber: v.pipe(
        v.nullable(v.string()),
        v.description('Entity number that make a relationship with BOX API DB.\n            '),
      ),
      guardian: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Gaurdian of the this user if he/she is under 18 years old.\n            '),
      ),
      gymNumber: v.pipe(
        v.nullable(v.string()),
        v.description('If this user is a gym, then the gym number.\n            '),
      ),
      introduceBy: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "If Someone introduced this user to the system, then that user's UserId.\n            ",
        ),
      ),
      name: v.pipe(v.nullable(v.string()), v.description('Name of the user.\n            ')),
      number: v.pipe(
        v.nullable(v.string()),
        v.description('Unique number maintain by application to idenify user.\n            '),
      ),
      typeId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Type of the user.\n            '),
      ),
      userId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Indentity number(primary key) for user object. Generated in DB table when inserting a record.\n            ',
        ),
      ),
    }),
  ),
  v.description(
    "The UserDTO Class.\nContains relevant fields of User DTO by masking actual User entity's fields in application.\n            ",
  ),
)

export type UserDTO = v.InferOutput<typeof UserDTOSchema>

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
  json: ArticleDTOSchema,
  response: DefaultResponseDTOOfStatusDTOSchema,
})

export const postApiArticleHandler = defineHandler({
  json: ArticleDTOSchema,
  response: DefaultResponseDTOOfStatusDTOSchema,
})

export const deleteApiArticleHandler = defineHandler({
  query: v.partial(
    v.object({
      ArticleId: v.pipe(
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
  ),
  response: DefaultResponseDTOOfIntegerSchema,
})

export const putApiArticleArticleGymDetailsHandler = defineHandler({
  json: v.array(GymArticleDetailsDTOSchema),
  response: DefaultResponseDTOOfStatusDTOSchema,
})

export const getApiArticleGetAddonsHandler = defineHandler({
  query: v.object({
    searchText: v.optional(v.nullable(v.string())),
    gymIds: v.optional(v.nullable(v.string()), '-1'),
    type: v.optional(v.nullable(v.string()), 'all'),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
  response: DefaultResponseDTOOfListOfArticleSearchDTOSchema,
})

export const getApiArticleGymArticleArticleIdGymIdHandler = defineHandler({
  param: v.object({
    articleId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    gymId: v.pipe(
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
  response: GymArticleDetailsDTOSchema,
})

export const postApiArticleMeasureUnitHandler = defineHandler({
  json: v.array(MeasureUnitDTOSchema),
  response: DefaultResponseDTOOfStatusDTOSchema,
})

export const getApiArticleMeasureUnitsHandler = defineHandler({
  query: v.partial(v.object({ type: v.nullable(v.string()) })),
  response: DefaultResponseDTOOfStatusDTOSchema,
})

export const getApiArticleRevenueAccountsHandler = defineHandler({
  response: DefaultResponseDTOOfStatusDTOSchema,
})

export const getApiArticleSearchHandler = defineHandler({
  query: v.object({
    searchText: v.optional(v.nullable(v.string())),
    gymId: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '-1',
      ),
      v.metadata({ default: -1 }),
    ),
    type: v.optional(v.nullable(v.string()), 'all'),
    orderBy: v.optional(v.nullable(v.string()), '1'),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    activeStatus: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
  }),
  response: DefaultResponseDTOOfListOfArticleSearchDTOSchema,
})

export const putApiArticleUpdateStatusHandler = defineHandler({
  query: v.partial(
    v.object({
      ArticleId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      status: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      userName: v.nullable(v.string()),
    }),
  ),
  response: DefaultResponseDTOOfIntegerSchema,
})

export const getApiArticleArticleIDHandler = defineHandler({
  param: v.object({
    articleID: v.pipe(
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
  response: DefaultResponseDTOOfArticleDTOSchema,
})

export const postApiAuthLoginHandler = defineHandler({ json: LoginDTOSchema })

export const getApiGymGymIDHandler = defineHandler({
  param: v.object({
    gymID: v.pipe(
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
  response: DefaultResponseDTOOfGymDTOSchema,
})

export const getApiMembershipHandler = defineHandler({ response: v.array(MemberDTOSchema) })

export const postApiMembershipHandler = defineHandler({
  json: MemberDTOSchema,
  response: v.boolean(),
})

export const getApiPackageHandler = defineHandler({
  query: v.partial(
    v.object({
      packageId: v.pipe(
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
  ),
  response: DefaultResponseDTOOfPackageDTOSchema,
})

export const putApiPackageHandler = defineHandler({
  json: PackageDTOSchema,
  response: DefaultResponseDTOOfStatusDTOSchema,
})

export const postApiPackageHandler = defineHandler({
  json: PackageDTOSchema,
  response: DefaultResponseDTOOfStatusDTOSchema,
})

export const deleteApiPackageHandler = defineHandler({
  query: v.partial(
    v.object({
      PackageId: v.pipe(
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
  ),
  response: DefaultResponseDTOOfBooleanSchema,
})

export const getApiPackageSearchHandler = defineHandler({
  query: v.object({
    searchText: v.optional(v.nullable(v.string())),
    gymId: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '-1',
      ),
      v.metadata({ default: -1 }),
    ),
    type: v.optional(v.nullable(v.string()), 'all'),
    orderBy: v.optional(v.nullable(v.string()), '1'),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    activeStatus: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    categoryId: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '-1',
      ),
      v.metadata({ default: -1 }),
    ),
    startpPrice: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    endPrice: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '9999999',
      ),
      v.metadata({ default: 9999999 }),
    ),
    requestSource: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
  }),
  response: v.array(DefaultResponseDTOOfPackageSearchDTOSchema),
})

export const putApiPackageUpdateStatusHandler = defineHandler({
  query: v.object({
    packageId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    status: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    userName: v.optional(v.nullable(v.string()), 'system'),
  }),
  response: DefaultResponseDTOOfBooleanSchema,
})

export const getApiStatusHandler = defineHandler({
  query: v.partial(v.object({ messageId: v.nullable(v.string()) })),
  response: MessageStatusSchema,
})

export const getApiTestHandler = defineHandler({ response: TestDTOSchema })

export const getApiUserHandler = defineHandler({ response: UserDTOSchema })

export const postApiUserRegisterUserHandler = defineHandler({
  query: v.partial(
    v.object({
      UserId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      AccountNumber: v.nullable(v.string()),
      GymNumber: v.nullable(v.string()),
      ExternalEntityNumber: v.nullable(v.string()),
      Name: v.nullable(v.string()),
      Number: v.nullable(v.string()),
      IntroduceBy: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      Guardian: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      TypeId: v.pipe(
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
  ),
})

export const putApiUserUpdateuserHandler = defineHandler({
  query: v.partial(
    v.object({
      UserId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      AccountNumber: v.nullable(v.string()),
      GymNumber: v.nullable(v.string()),
      ExternalEntityNumber: v.nullable(v.string()),
      Name: v.nullable(v.string()),
      Number: v.nullable(v.string()),
      IntroduceBy: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      Guardian: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      TypeId: v.pipe(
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
  ),
})
