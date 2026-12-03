import { defineHandler } from 'hono/factory'
import * as z from 'zod'

type ExceptionType = {
  InnerException?: ExceptionType
  Message?: string
  Source?: string | null
  StackTrace?: string | null
}

export const ExceptionSchema: z.ZodType<ExceptionType> = z.strictObject({
  InnerException: z
    .xor([z.lazy(() => ExceptionSchema)])
    .nullable()
    .exactOptional(),
  Message: z.string().exactOptional(),
  Source: z.string().nullable().exactOptional(),
  StackTrace: z.string().nullable().exactOptional(),
})

export type Exception = z.infer<typeof ExceptionSchema>

export const ValidationErrorSchema = z.strictObject({
  field: z.string().nullable().exactOptional(),
  message: z.string().nullable().exactOptional(),
})

export type ValidationError = z.infer<typeof ValidationErrorSchema>

export const ApiExceptionSchema = z.intersection(
  ExceptionSchema,
  z.strictObject({
    customError: z.any().nullable().exactOptional(),
    errors: z.array(ValidationErrorSchema).nullable().exactOptional(),
    isCustomErrorObject: z.boolean().exactOptional(),
    isModelValidatonError: z.boolean().exactOptional(),
    referenceDocumentLink: z.string().nullable().exactOptional(),
    referenceErrorCode: z.string().nullable().exactOptional(),
    statusCode: z.int32().exactOptional(),
  }),
)

export type ApiException = z.infer<typeof ApiExceptionSchema>

export const ApiResponseSchema = z.strictObject({
  isError: z.boolean().exactOptional(),
  message: z.string().nullable().exactOptional(),
  responseException: z.any().nullable().exactOptional(),
  result: z.any().nullable().exactOptional(),
  statusCode: z.int32().exactOptional(),
  version: z.string().nullable().exactOptional(),
})

export type ApiResponse = z.infer<typeof ApiResponseSchema>

export const GymDTOSchema = z
  .strictObject({
    externalGymNumber: z.int32().exactOptional(),
    gymId: z.int32().exactOptional(),
    gymName: z.string().nullable().exactOptional(),
    location: z.string().nullable().exactOptional(),
  })
  .meta({
    description:
      "The GymDTO Class.\nContains relevant fields of Gym DTO by masking actual Gym entity's fields in application.\n            ",
  })

export type GymDTO = z.infer<typeof GymDTOSchema>

export const GymArticleDetailsDTOSchema = z
  .strictObject({
    articleId: z.int32().exactOptional(),
    availableQty: z.number().exactOptional(),
    createdUser: z.string().nullable().meta({ description: 'Created User ' }).exactOptional(),
    employeeDiscount: z.number().exactOptional(),
    employeePrice: z.number().exactOptional(),
    gymId: z.int32().meta({ description: 'Gym Id where article is related ' }).exactOptional(),
    gymIdList: z
      .string()
      .nullable()
      .meta({ description: 'GymId - Gym Id string with comma separated GymIds ' })
      .exactOptional(),
    gymName: z.string().nullable().meta({ description: 'Gym Name' }).exactOptional(),
    id: z.int32().exactOptional(),
    isDefault: z
      .boolean()
      .meta({ description: 'Set as the default values for the article ' })
      .exactOptional(),
    isInventoryItem: z.boolean().exactOptional(),
    isObsolete: z.boolean().exactOptional(),
    modifiedUser: z.string().nullable().meta({ description: 'Modified user' }).exactOptional(),
    reorderLevel: z.number().exactOptional(),
    revenueAccountId: z.int32().meta({ description: 'Revenue account Id' }).exactOptional(),
    sellingPrice: z.number().exactOptional(),
  })
  .meta({
    description:
      'The GymArticleDetailsDTO Class.\nContains fields of GymArticleDetails DTO in application.\n            ',
  })

export type GymArticleDetailsDTO = z.infer<typeof GymArticleDetailsDTOSchema>

export const ArticleDTOSchema = z
  .strictObject({
    activeStatus: z.boolean().meta({ description: 'Active Status ' }).exactOptional(),
    applyForAllGyms: z.boolean().exactOptional(),
    articleId: z.int32().exactOptional(),
    availableGyms: z.array(GymDTOSchema),
    availableQty: z.number().meta({ description: 'Default AvailableQty' }).exactOptional(),
    barcode: z.string().min(0).max(100).nullable().exactOptional(),
    createdDate: z.iso.datetime({ offset: true }).exactOptional(),
    createdUser: z.string().nullable().exactOptional(),
    cronExpression: z
      .string()
      .nullable()
      .meta({ description: 'Access Schedule CRON Expression ' })
      .exactOptional(),
    description: z.string().nullable().exactOptional(),
    discount: z.number().exactOptional(),
    employeeDiscount: z.number().meta({ description: 'Default EmployeeDiscount' }).exactOptional(),
    employeePrice: z.number().meta({ description: 'Default EmployeePrice' }).exactOptional(),
    gymArticles: z
      .array(GymArticleDetailsDTOSchema)
      .nullable()
      .meta({ description: 'Gym Customizations ' })
      .exactOptional(),
    isAddOn: z.boolean().exactOptional(),
    isInventoryItem: z
      .boolean()
      .meta({ description: 'Default IsInventoryItem of the Article ' })
      .exactOptional(),
    isObsolete: z
      .boolean()
      .meta({ description: 'Default IsObsolete of the Article ' })
      .exactOptional(),
    measureUnit: z.string().min(1),
    modifiedDate: z.iso.datetime({ offset: true }).exactOptional(),
    modifiedUser: z.string().nullable().exactOptional(),
    name: z.string().min(0).max(100),
    number: z.int32().exactOptional(),
    price: z.number(),
    reorderLevel: z.number().meta({ description: 'Deafault ReorderLevel' }).exactOptional(),
    revenueAccountId: z.int32().meta({ description: 'Default Revenue account' }).exactOptional(),
    sellingPrice: z.number().meta({ description: 'Default SellingPrice' }).exactOptional(),
    tags: z.string().min(0).max(200).nullable().exactOptional(),
    type: z
      .string()
      .regex(/item|service|access/)
      .min(1),
    vat: z.number().exactOptional(),
    vatApplicable: z.boolean().meta({ description: 'VAT Applicable ' }).exactOptional(),
  })
  .meta({
    description:
      "The ArticleDTO Class.\nContains relevant fields of Article DTO by masking actual Article entity's fields in application.\n            ",
  })

export type ArticleDTO = z.infer<typeof ArticleDTOSchema>

export const ArticleSearchDTOSchema = z
  .strictObject({
    activeStatus: z.boolean().meta({ description: 'Active Status ' }).exactOptional(),
    applyForAllGyms: z.boolean().exactOptional(),
    articleId: z.int32().exactOptional(),
    createdDate: z.iso.datetime({ offset: true }).exactOptional(),
    createdUser: z.string().nullable().exactOptional(),
    description: z.string().nullable().exactOptional(),
    measureUnit: z.string().nullable().meta({ description: 'MeasureUnit ' }).exactOptional(),
    modifiedDate: z.iso.datetime({ offset: true }).exactOptional(),
    modifiedUser: z.string().nullable().exactOptional(),
    name: z.string().nullable().exactOptional(),
    number: z.int32().exactOptional(),
    price: z.number().exactOptional(),
    sellingPrice: z
      .number()
      .meta({ description: 'Actual Selling price of the article ' })
      .exactOptional(),
    tags: z.string().nullable().exactOptional(),
    totalCount: z
      .int32()
      .meta({ description: 'total number of recode for particular search ' })
      .exactOptional(),
    type: z.string().nullable().meta({ description: 'article type' }).exactOptional(),
  })
  .meta({
    description:
      "The ArticleSearchDTO Class.\nContains relevant fields of ArticleSearch DTO by masking actual Article entity's fields in application.\n            ",
  })

export type ArticleSearchDTO = z.infer<typeof ArticleSearchDTOSchema>

export const DefaultResponseDTOOfArticleDTOSchema = z
  .strictObject({
    isError: z.boolean().exactOptional(),
    message: z.string().nullable().exactOptional(),
    responseException: z.any().nullable().exactOptional(),
    result: z.xor([ArticleDTOSchema]).nullable().exactOptional(),
  })
  .meta({
    description:
      'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
  })

export type DefaultResponseDTOOfArticleDTO = z.infer<typeof DefaultResponseDTOOfArticleDTOSchema>

export const DefaultResponseDTOOfBooleanSchema = z
  .strictObject({
    isError: z.boolean().exactOptional(),
    message: z.string().nullable().exactOptional(),
    responseException: z.any().nullable().exactOptional(),
    result: z.boolean().exactOptional(),
  })
  .meta({
    description:
      'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
  })

export type DefaultResponseDTOOfBoolean = z.infer<typeof DefaultResponseDTOOfBooleanSchema>

export const DefaultResponseDTOOfGymDTOSchema = z
  .strictObject({
    isError: z.boolean().exactOptional(),
    message: z.string().nullable().exactOptional(),
    responseException: z.any().nullable().exactOptional(),
    result: z.xor([GymDTOSchema]).nullable().exactOptional(),
  })
  .meta({
    description:
      'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
  })

export type DefaultResponseDTOOfGymDTO = z.infer<typeof DefaultResponseDTOOfGymDTOSchema>

export const DefaultResponseDTOOfIntegerSchema = z
  .strictObject({
    isError: z.boolean().exactOptional(),
    message: z.string().nullable().exactOptional(),
    responseException: z.any().nullable().exactOptional(),
    result: z.int32().exactOptional(),
  })
  .meta({
    description:
      'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
  })

export type DefaultResponseDTOOfInteger = z.infer<typeof DefaultResponseDTOOfIntegerSchema>

export const DefaultResponseDTOOfListOfArticleSearchDTOSchema = z
  .strictObject({
    isError: z.boolean().exactOptional(),
    message: z.string().nullable().exactOptional(),
    responseException: z.any().nullable().exactOptional(),
    result: z.array(ArticleSearchDTOSchema).nullable().exactOptional(),
  })
  .meta({
    description:
      'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
  })

export type DefaultResponseDTOOfListOfArticleSearchDTO = z.infer<
  typeof DefaultResponseDTOOfListOfArticleSearchDTOSchema
>

export const PackageSearchDTOSchema = z
  .strictObject({
    activeStatus: z.boolean().meta({ description: 'Active Status ' }).exactOptional(),
    addonFee: z
      .number()
      .meta({
        description:
          'sum of addon fees.\nincoming values for this filed will ignore.\n            ',
      })
      .exactOptional(),
    applyForAllGyms: z
      .boolean()
      .meta({
        description:
          'Boolean value to indicate wheather package is available in all the gyms.\n            ',
      })
      .exactOptional(),
    bindingPeriod: z
      .int32()
      .meta({
        description:
          'Range of period a member is bound to the contract if he/she choose this package.\n            ',
      })
      .exactOptional(),
    createdDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Package created DateTime.\n            ' })
      .exactOptional(),
    createdUser: z
      .string()
      .nullable()
      .meta({ description: 'Package created user.\n            ' })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({
        description:
          'Common descriptions about package.If there are more instructions can be stored as comma separated values.\n            ',
      })
      .exactOptional(),
    features: z
      .string()
      .nullable()
      .meta({
        description:
          'What are the facilities, features available for package.ex:- wifi, ACm etc.Can be stored as comma seperated values.\n            ',
      })
      .exactOptional(),
    freeMonths: z
      .int32()
      .meta({ description: 'No of months gym member can come without payments.\n            ' })
      .exactOptional(),
    memberCanRemoveAddOns: z
      .boolean()
      .meta({
        description:
          'Boolean value to indicate member can remove already added addons if he choose this package.\n            ',
      })
      .exactOptional(),
    modifiedDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Package last modified DateTime.\n            ' })
      .exactOptional(),
    modifiedUser: z
      .string()
      .nullable()
      .meta({ description: 'Package last modified user.\n            ' })
      .exactOptional(),
    monthlyFee: z
      .number()
      .meta({
        description:
          'Monthly installment fee if package is not fixed visit.\naddition of the servicefee and addon fees divided by binding period.\n            ',
      })
      .exactOptional(),
    numberOfVisits: z
      .int32()
      .meta({ description: 'No of visits for fixed package ' })
      .exactOptional(),
    packageId: z.int32().exactOptional(),
    packageName: z.string().nullable().exactOptional(),
    packageNumber: z.int32().exactOptional(),
    packageType: z
      .string()
      .nullable()
      .meta({ description: 'Package type can be either fixed visit or unlimited.\n            ' })
      .exactOptional(),
    registrationFee: z
      .number()
      .meta({ description: 'Registartion fee for the package at a gym.\n            ' })
      .exactOptional(),
    serviceFee: z
      .number()
      .meta({ description: 'total Service charge of the package for entire period.\n            ' })
      .exactOptional(),
    tags: z
      .string()
      .nullable()
      .meta({
        description:
          'Comma separated string values in case of need of maintain some labels kind of stuff relevant to the package.\n            ',
      })
      .exactOptional(),
    totalCount: z
      .int32()
      .meta({ description: 'total number of recode for particular search ' })
      .exactOptional(),
    totalPrice: z
      .number()
      .meta({
        description:
          'total price for the package including Addon fees, service fee and registration fee.\nincoming values for this field will ignore.\n            ',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "The PackageSearchDTO Class.\nContains relevant fields of PackageSearch DTO by masking actual Package entity's fields in application.\n               ",
  })

export type PackageSearchDTO = z.infer<typeof PackageSearchDTOSchema>

export const DefaultResponseDTOOfListOfPackageSearchDTOSchema = z
  .strictObject({
    isError: z.boolean().exactOptional(),
    message: z.string().nullable().exactOptional(),
    responseException: z.any().nullable().exactOptional(),
    result: z.array(PackageSearchDTOSchema).nullable().exactOptional(),
  })
  .meta({
    description:
      'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
  })

export type DefaultResponseDTOOfListOfPackageSearchDTO = z.infer<
  typeof DefaultResponseDTOOfListOfPackageSearchDTOSchema
>

export const PackageItemDTOSchema = z
  .strictObject({
    articleId: z
      .int32()
      .meta({ description: 'Refer to ArticleId in Article table in DB.\n            ' }),
    articleName: z
      .string()
      .nullable()
      .meta({
        description:
          'Name of the article(Addon) in a particular package.\n             read only\n            ',
      })
      .exactOptional(),
    articleNumber: z
      .int32()
      .meta({
        description:
          'Number assigned the article(Addon) in a particular package.\n             read only\n            ',
      })
      .exactOptional(),
    articlePrice: z
      .number()
      .meta({
        description:
          'Price of the article determined from that package.\nPrice of a same article can be varied from package to package.\n            ',
      })
      .exactOptional(),
    endOrder: z
      .int32()
      .meta({
        description: 'Number of the installment this article is available to.\n            ',
      })
      .exactOptional(),
    isIncludeServiceInCharge: z
      .boolean()
      .meta({ description: 'Is Included in service charge ' })
      .exactOptional(),
    measureUnit: z.string().nullable().exactOptional(),
    numberOfItems: z
      .number()
      .meta({
        description:
          'How many article(Addon) is available for that package from that type.\n            ',
      })
      .exactOptional(),
    startOrder: z
      .int32()
      .meta({
        description: 'Number of the installment this article is available from.\n            ',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "The PackageItemDTO Class.\nContains relevant fields of PackageItem DTO by masking actual Package entity's fields in application.\n            ",
  })

export type PackageItemDTO = z.infer<typeof PackageItemDTOSchema>

export const PackageDTOSchema = z
  .strictObject({
    addOns: z
      .array(PackageItemDTOSchema)
      .nullable()
      .meta({ description: 'Extra articles list added to the given package.\n            ' })
      .exactOptional(),
    addonFee: z
      .number()
      .meta({
        description:
          'sum of addon fees.\nincoming values for this filed will ignore.\n            ',
      })
      .exactOptional(),
    applyForAllGyms: z
      .boolean()
      .meta({
        description:
          'Boolean value to indicate wheather package is available in all the gyms.\n            ',
      })
      .exactOptional(),
    availableGyms: z
      .array(GymDTOSchema)
      .nullable()
      .meta({ description: 'Gyms list where this package is available.\n            ' })
      .exactOptional(),
    bindingPeriod: z
      .int32()
      .meta({
        description:
          'Range of period a member is bound to the contract if he/she choose this package.\n            ',
      })
      .exactOptional(),
    createdDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Package created DateTime.\n            ' })
      .exactOptional(),
    createdUser: z
      .string()
      .nullable()
      .meta({ description: 'Package created user.\n            ' })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({
        description:
          'Common descriptions about package.If there are more instructions \n             can be stored as comma separated values.\n            ',
      })
      .exactOptional(),
    endDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'End date of the package.After that package is not valid for use.\n            ',
      })
      .exactOptional(),
    expireInMonths: z
      .int32()
      .meta({ description: 'No of months the fixed package is valid for sale\n            ' })
      .exactOptional(),
    features: z
      .string()
      .nullable()
      .meta({
        description:
          'What are the facilities, features available for package.ex:- wifi,\nACm etc.Can be stored as comma seperated values.\n            ',
      })
      .exactOptional(),
    freeMonths: z
      .int32()
      .meta({ description: 'No of months gym member can come without payments.\n            ' })
      .exactOptional(),
    instructionsToGymUsers: z
      .string()
      .nullable()
      .meta({
        description:
          'Instruction to the gym members relevant to the package.\n             If there are more instructions can be stored as comma seperated values.\n            ',
      })
      .exactOptional(),
    instructionsToWebUsers: z
      .string()
      .nullable()
      .meta({
        description:
          'Instruction to the MRM members relevant to the package.\n             If there are more instructions can be stored as comma seperated values.\n            ',
      })
      .exactOptional(),
    isActive: z
      .boolean()
      .meta({
        description: 'Boolean value to indicate this package is still active or not.\n            ',
      })
      .exactOptional(),
    isAtg: z
      .boolean()
      .meta({
        description:
          'Boolean value to indicate ATG transaction from bank is applicable or not.\n            ',
      })
      .exactOptional(),
    isAutoRenew: z
      .boolean()
      .meta({
        description:
          'Boolean value to indicate the contract will auto renew after expiration \n             if this package would be chosen.\n            ',
      })
      .exactOptional(),
    isFirstMonthFree: z
      .boolean()
      .meta({
        description: 'Boolean value to indicate if the first month charges is free.\n            ',
      })
      .exactOptional(),
    isRegistrationFee: z
      .boolean()
      .meta({
        description:
          'Boolean value to indicate this package has registration fee or not.\n            ',
      })
      .exactOptional(),
    isRestAmount: z
      .boolean()
      .meta({
        description: 'Boolean value to indicate rest amount is applicable or not.\n            ',
      })
      .exactOptional(),
    isShownInMobile: z
      .boolean()
      .meta({
        description:
          'Boolean value to indicate package is visible in Mobile App or not.\n            ',
      })
      .exactOptional(),
    isSponsorPackage: z
      .boolean()
      .meta({
        description:
          'Boolean value to indicate package can be sponsored or not by other party.\n            ',
      })
      .exactOptional(),
    maximumGiveAwayRestAmount: z
      .number()
      .meta({
        description:
          'If a member join the gym middle of a month via this package, \n             what is the maximum amount of price can be neglected from payment from the member.\n            ',
      })
      .exactOptional(),
    memberCanAddAddOns: z
      .boolean()
      .meta({
        description:
          'Boolean value to indicate member can add extra addons he wish if he choose this package.\n            ',
      })
      .exactOptional(),
    memberCanLeaveWithinFreePeriod: z
      .boolean()
      .meta({
        description:
          'Boolean value to indicate if member can leave from contract within \n             free period if he/she choose this package.\n            ',
      })
      .exactOptional(),
    memberCanRemoveAddOns: z
      .boolean()
      .meta({
        description:
          'Boolean value to indicate member can remove already added addons if he choose this package.\n            ',
      })
      .exactOptional(),
    modifiedDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Package last modified DateTime.\n            ' })
      .exactOptional(),
    modifiedUser: z
      .string()
      .nullable()
      .meta({ description: 'Package last modified user.\n            ' })
      .exactOptional(),
    monthlyFee: z
      .number()
      .meta({
        description:
          'Monthly installment fee if package is not fixed visit.\naddition of the servicefee and addon fees divided by binding period.\n             read only\n            ',
      })
      .exactOptional(),
    nextPackageNumber: z
      .int32()
      .meta({
        description:
          'Next Package the contract continue after the binding period of this package.\n            ',
      })
      .exactOptional(),
    numberOfInstallments: z
      .int32()
      .meta({
        description:
          'Maximum Number of installment a member can divide the package price/cost to pay.\n            ',
      })
      .exactOptional(),
    numberOfVisits: z
      .int32()
      .meta({
        description:
          'If package is fixed visit type, then how many visits are available for this package.\n            ',
      })
      .exactOptional(),
    packageId: z.int32().exactOptional(),
    packageName: z.string().min(1),
    packageNumber: z.string().nullable().exactOptional(),
    packageType: z
      .string()
      .regex(/fixedvisit|unlimited/)
      .min(1)
      .meta({ description: 'Package type can be either fixed visit or unlimited.\n            ' }),
    perVisitPrice: z
      .number()
      .meta({ description: 'Cost/Price of the single visit to gym.\n            ' })
      .exactOptional(),
    registrationFee: z
      .number()
      .meta({
        description:
          'Registartion fee for the package at a gym.\n             read only\n            ',
      }),
    serviceFee: z
      .number()
      .meta({
        description: 'total Service charge of the package for entire period.\n            ',
      }),
    shownInWeb: z
      .boolean()
      .meta({
        description: 'Boolean value to show this package in MRM system or not.\n            ',
      })
      .exactOptional(),
    startDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Start date of the package.\n            ' })
      .exactOptional(),
    tags: z
      .string()
      .nullable()
      .meta({
        description:
          'Comma separated string values in case of need of maintain some labels kind of \n             stuff relevant to the package.\n            ',
      })
      .exactOptional(),
    totalPrice: z
      .number()
      .meta({
        description:
          'total price for the package including Addon fees, service fee and registration fee.\nincoming values for this field will ignore.\n            ',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "The PackageDTO Class.\nContains relevant fields of Package DTO by masking actual Package entity's fields in application.\n            ",
  })

export type PackageDTO = z.infer<typeof PackageDTOSchema>

export const DefaultResponseDTOOfPackageDTOSchema = z
  .strictObject({
    isError: z.boolean().exactOptional(),
    message: z.string().nullable().exactOptional(),
    responseException: z.any().nullable().exactOptional(),
    result: z.xor([PackageDTOSchema]).nullable().exactOptional(),
  })
  .meta({
    description:
      'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
  })

export type DefaultResponseDTOOfPackageDTO = z.infer<typeof DefaultResponseDTOOfPackageDTOSchema>

export const DefaultResponseDTOOfPackageSearchDTOSchema = z
  .strictObject({
    isError: z.boolean().exactOptional(),
    message: z.string().nullable().exactOptional(),
    responseException: z.any().nullable().exactOptional(),
    result: z.xor([PackageSearchDTOSchema]).nullable().exactOptional(),
  })
  .meta({
    description:
      'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
  })

export type DefaultResponseDTOOfPackageSearchDTO = z.infer<
  typeof DefaultResponseDTOOfPackageSearchDTOSchema
>

export const StatusDTOSchema = z
  .strictObject({
    messageId: z
      .string()
      .nullable()
      .meta({ description: 'Reference id for status endpoint\n            ' })
      .exactOptional(),
    statusText: z
      .string()
      .nullable()
      .meta({ description: 'Status of API Call\n            ' })
      .exactOptional(),
    url: z
      .string()
      .nullable()
      .meta({ description: 'Relative url for stauts check\n            ' })
      .exactOptional(),
  })
  .meta({ description: 'Imideate response for long running api call.\n            ' })

export type StatusDTO = z.infer<typeof StatusDTOSchema>

export const DefaultResponseDTOOfStatusDTOSchema = z
  .strictObject({
    isError: z.boolean().exactOptional(),
    message: z.string().nullable().exactOptional(),
    responseException: z.any().nullable().exactOptional(),
    result: z.xor([StatusDTOSchema]).nullable().exactOptional(),
  })
  .meta({
    description:
      'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
  })

export type DefaultResponseDTOOfStatusDTO = z.infer<typeof DefaultResponseDTOOfStatusDTOSchema>

export const DefaultResponseDTOOfStringSchema = z
  .strictObject({
    isError: z.boolean().exactOptional(),
    message: z.string().nullable().exactOptional(),
    responseException: z.any().nullable().exactOptional(),
    result: z.string().nullable().exactOptional(),
  })
  .meta({
    description:
      'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
  })

export type DefaultResponseDTOOfString = z.infer<typeof DefaultResponseDTOOfStringSchema>

export const LoginDTOSchema = z
  .strictObject({
    password: z.string().nullable().exactOptional(),
    remember: z.boolean().exactOptional(),
    username: z.string().nullable().exactOptional(),
  })
  .meta({
    description: 'The LoginDTO Class.\nContains relevant fields of Login DTO.\n            ',
  })

export type LoginDTO = z.infer<typeof LoginDTOSchema>

export const MeasureUnitDTOSchema = z
  .strictObject({
    id: z.int32().meta({ description: 'Id of the table' }).exactOptional(),
    name: z.string().nullable().meta({ description: 'Mesure Unit Type' }).exactOptional(),
    type: z
      .string()
      .nullable()
      .meta({ description: 'Type of the article used with (all, service, item)' })
      .exactOptional(),
  })
  .meta({ description: 'Mesure unit to represent article mesure unit ' })

export type MeasureUnitDTO = z.infer<typeof MeasureUnitDTOSchema>

export const MemberDTOSchema = z
  .strictObject({ name: z.string().nullable().exactOptional() })
  .meta({
    description:
      "The MemeberDTO Class.\nContains relevant fields of Member DTO by masking actual Member entity's fields in application.\n            ",
  })

export type MemberDTO = z.infer<typeof MemberDTOSchema>

export const MessageStatusSchema = z.strictObject({
  messageId: z.string().nullable().exactOptional(),
  referenceId: z.int32().exactOptional(),
  source: z.any().nullable().exactOptional(),
  statusId: z.int32().exactOptional(),
  statusText: z.string().nullable().exactOptional(),
})

export type MessageStatus = z.infer<typeof MessageStatusSchema>

export const ProblemDetailsSchema = z.strictObject({
  detail: z.string().nullable().exactOptional(),
  extensions: z.record(z.string(), z.any()).nullable().exactOptional(),
  instance: z.string().nullable().exactOptional(),
  status: z.int32().nullable().exactOptional(),
  title: z.string().nullable().exactOptional(),
  type: z.string().nullable().exactOptional(),
})

export type ProblemDetails = z.infer<typeof ProblemDetailsSchema>

export const TestDTOSchema = z
  .strictObject({
    id: z.int32().meta({ description: 'Id of the Test object\n            ' }).exactOptional(),
  })
  .meta({
    description:
      "The TestDTO Class.\nContains relevant fields of Test DTO by masking actual Test entity's fields in application.\n            ",
  })

export type TestDTO = z.infer<typeof TestDTOSchema>

export const UserDTOSchema = z
  .strictObject({
    accountNumber: z
      .string()
      .nullable()
      .meta({
        description:
          'Account number of the user.It can be any stakeholder of the application.even can be a gym.\n            ',
      })
      .exactOptional(),
    externalEntityNumber: z
      .string()
      .nullable()
      .meta({
        description: 'Entity number that make a relationship with BOX API DB.\n            ',
      })
      .exactOptional(),
    guardian: z
      .int32()
      .meta({
        description: 'Gaurdian of the this user if he/she is under 18 years old.\n            ',
      })
      .exactOptional(),
    gymNumber: z
      .string()
      .nullable()
      .meta({ description: 'If this user is a gym, then the gym number.\n            ' })
      .exactOptional(),
    introduceBy: z
      .int32()
      .meta({
        description:
          "If Someone introduced this user to the system, then that user's UserId.\n            ",
      })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({ description: 'Name of the user.\n            ' })
      .exactOptional(),
    number: z
      .string()
      .nullable()
      .meta({ description: 'Unique number maintain by application to idenify user.\n            ' })
      .exactOptional(),
    typeId: z.int32().meta({ description: 'Type of the user.\n            ' }).exactOptional(),
    userId: z
      .int32()
      .meta({
        description:
          'Indentity number(primary key) for user object. Generated in DB table when inserting a record.\n            ',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "The UserDTO Class.\nContains relevant fields of User DTO by masking actual User entity's fields in application.\n            ",
  })

export type UserDTO = z.infer<typeof UserDTOSchema>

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
  query: z.object({
    ArticleId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: DefaultResponseDTOOfIntegerSchema,
})

export const putApiArticleArticleGymDetailsHandler = defineHandler({
  json: z.array(GymArticleDetailsDTOSchema),
  response: DefaultResponseDTOOfStatusDTOSchema,
})

export const getApiArticleGetAddonsHandler = defineHandler({
  query: z.object({
    searchText: z.string().nullable().exactOptional(),
    gymIds: z.string().nullable().default('-1').exactOptional(),
    type: z.string().nullable().default('all').exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
  }),
  response: DefaultResponseDTOOfListOfArticleSearchDTOSchema,
})

export const getApiArticleGymArticleArticleIdGymIdHandler = defineHandler({
  param: z.object({
    articleId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    gymId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: GymArticleDetailsDTOSchema,
})

export const postApiArticleMeasureUnitHandler = defineHandler({
  json: z.array(MeasureUnitDTOSchema),
  response: DefaultResponseDTOOfStatusDTOSchema,
})

export const getApiArticleMeasureUnitsHandler = defineHandler({
  query: z.object({ type: z.string().nullable().exactOptional() }),
  response: DefaultResponseDTOOfStatusDTOSchema,
})

export const getApiArticleRevenueAccountsHandler = defineHandler({
  response: DefaultResponseDTOOfStatusDTOSchema,
})

export const getApiArticleSearchHandler = defineHandler({
  query: z.object({
    searchText: z.string().nullable().exactOptional(),
    gymId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(-1)
      .exactOptional(),
    type: z.string().nullable().default('all').exactOptional(),
    orderBy: z.string().nullable().default('1').exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    activeStatus: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
  }),
  response: DefaultResponseDTOOfListOfArticleSearchDTOSchema,
})

export const putApiArticleUpdateStatusHandler = defineHandler({
  query: z.object({
    ArticleId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    status: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    userName: z.string().nullable().exactOptional(),
  }),
  response: DefaultResponseDTOOfIntegerSchema,
})

export const getApiArticleArticleIDHandler = defineHandler({
  param: z.object({
    articleID: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: DefaultResponseDTOOfArticleDTOSchema,
})

export const postApiAuthLoginHandler = defineHandler({ json: LoginDTOSchema })

export const getApiGymGymIDHandler = defineHandler({
  param: z.object({
    gymID: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: DefaultResponseDTOOfGymDTOSchema,
})

export const getApiMembershipHandler = defineHandler({ response: z.array(MemberDTOSchema) })

export const postApiMembershipHandler = defineHandler({
  json: MemberDTOSchema,
  response: z.boolean(),
})

export const getApiPackageHandler = defineHandler({
  query: z.object({
    packageId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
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
  query: z.object({
    PackageId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: DefaultResponseDTOOfBooleanSchema,
})

export const getApiPackageSearchHandler = defineHandler({
  query: z.object({
    searchText: z.string().nullable().exactOptional(),
    gymId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(-1)
      .exactOptional(),
    type: z.string().nullable().default('all').exactOptional(),
    orderBy: z.string().nullable().default('1').exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    activeStatus: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    categoryId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(-1)
      .exactOptional(),
    startpPrice: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(0)
      .exactOptional(),
    endPrice: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(9999999)
      .exactOptional(),
    requestSource: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
  }),
  response: z.array(DefaultResponseDTOOfPackageSearchDTOSchema),
})

export const putApiPackageUpdateStatusHandler = defineHandler({
  query: z.object({
    packageId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    status: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    userName: z.string().nullable().default('system').exactOptional(),
  }),
  response: DefaultResponseDTOOfBooleanSchema,
})

export const getApiStatusHandler = defineHandler({
  query: z.object({ messageId: z.string().nullable().exactOptional() }),
  response: MessageStatusSchema,
})

export const getApiTestHandler = defineHandler({ response: TestDTOSchema })

export const getApiUserHandler = defineHandler({ response: UserDTOSchema })

export const postApiUserRegisterUserHandler = defineHandler({
  query: z.object({
    UserId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    AccountNumber: z.string().nullable().exactOptional(),
    GymNumber: z.string().nullable().exactOptional(),
    ExternalEntityNumber: z.string().nullable().exactOptional(),
    Name: z.string().nullable().exactOptional(),
    Number: z.string().nullable().exactOptional(),
    IntroduceBy: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    Guardian: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    TypeId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
})

export const putApiUserUpdateuserHandler = defineHandler({
  query: z.object({
    UserId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    AccountNumber: z.string().nullable().exactOptional(),
    GymNumber: z.string().nullable().exactOptional(),
    ExternalEntityNumber: z.string().nullable().exactOptional(),
    Name: z.string().nullable().exactOptional(),
    Number: z.string().nullable().exactOptional(),
    IntroduceBy: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    Guardian: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    TypeId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
})
