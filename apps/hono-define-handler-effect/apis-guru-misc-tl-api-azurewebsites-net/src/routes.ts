import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

type ExceptionType = {
  InnerException?: ExceptionType
  Message?: string
  Source?: string | null
  StackTrace?: string | null
}

export const ExceptionSchema: Schema.Codec<ExceptionType, unknown> = Schema.StructWithRest(
  Schema.Struct({
    InnerException: Schema.optionalKey(
      Schema.NullOr(Schema.Union([Schema.suspend(() => ExceptionSchema)])),
    ),
    Message: Schema.optionalKey(Schema.String),
    Source: Schema.optionalKey(Schema.NullOr(Schema.String)),
    StackTrace: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['InnerException', 'Message', 'Source', 'StackTrace'].includes(key),
    ),
  ),
)

export type Exception = Schema.Schema.Type<typeof ExceptionSchema>

export const ValidationErrorSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.optionalKey(Schema.NullOr(Schema.String)),
    message: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['field', 'message'].includes(key)),
  ),
)

export type ValidationError = Schema.Schema.Type<typeof ValidationErrorSchema>

export const ApiExceptionSchema = (() => {
  const M0 = ExceptionSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      customError: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
      errors: Schema.optionalKey(Schema.NullOr(Schema.Array(ValidationErrorSchema))),
      isCustomErrorObject: Schema.optionalKey(Schema.Boolean),
      isModelValidatonError: Schema.optionalKey(Schema.Boolean),
      referenceDocumentLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
      referenceErrorCode: Schema.optionalKey(Schema.NullOr(Schema.String)),
      statusCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'customError',
          'errors',
          'isCustomErrorObject',
          'isModelValidatonError',
          'referenceDocumentLink',
          'referenceErrorCode',
          'statusCode',
        ].includes(key),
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

export type ApiException = Schema.Schema.Type<typeof ApiExceptionSchema>

export const ApiResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    isError: Schema.optionalKey(Schema.Boolean),
    message: Schema.optionalKey(Schema.NullOr(Schema.String)),
    responseException: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
    result: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
    statusCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    version: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['isError', 'message', 'responseException', 'result', 'statusCode', 'version'].includes(key),
    ),
  ),
)

export type ApiResponse = Schema.Schema.Type<typeof ApiResponseSchema>

export const GymDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    externalGymNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    gymId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    gymName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    location: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['externalGymNumber', 'gymId', 'gymName', 'location'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      "The GymDTO Class.\nContains relevant fields of Gym DTO by masking actual Gym entity's fields in application.\n            ",
  })

export type GymDTO = Schema.Schema.Type<typeof GymDTOSchema>

export const GymArticleDetailsDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    articleId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    availableQty: Schema.optionalKey(Schema.Number),
    createdUser: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Created User ' }),
    ),
    employeeDiscount: Schema.optionalKey(Schema.Number),
    employeePrice: Schema.optionalKey(Schema.Number),
    gymId: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gym Id where article is related ',
      }),
    ),
    gymIdList: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'GymId - Gym Id string with comma separated GymIds ',
      }),
    ),
    gymName: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'Gym Name' })),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    isDefault: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Set as the default values for the article ' }),
    ),
    isInventoryItem: Schema.optionalKey(Schema.Boolean),
    isObsolete: Schema.optionalKey(Schema.Boolean),
    modifiedUser: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Modified user' }),
    ),
    reorderLevel: Schema.optionalKey(Schema.Number),
    revenueAccountId: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'Revenue account Id' }),
    ),
    sellingPrice: Schema.optionalKey(Schema.Number),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'articleId',
          'availableQty',
          'createdUser',
          'employeeDiscount',
          'employeePrice',
          'gymId',
          'gymIdList',
          'gymName',
          'id',
          'isDefault',
          'isInventoryItem',
          'isObsolete',
          'modifiedUser',
          'reorderLevel',
          'revenueAccountId',
          'sellingPrice',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'The GymArticleDetailsDTO Class.\nContains fields of GymArticleDetails DTO in application.\n            ',
  })

export type GymArticleDetailsDTO = Schema.Schema.Type<typeof GymArticleDetailsDTOSchema>

export const ArticleDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    activeStatus: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Active Status ' })),
    applyForAllGyms: Schema.optionalKey(Schema.Boolean),
    articleId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    availableGyms: Schema.Array(GymDTOSchema),
    availableQty: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Default AvailableQty' }),
    ),
    barcode: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ),
    ),
    createdDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    createdUser: Schema.optionalKey(Schema.NullOr(Schema.String)),
    cronExpression: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Access Schedule CRON Expression ' }),
    ),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    discount: Schema.optionalKey(Schema.Number),
    employeeDiscount: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Default EmployeeDiscount' }),
    ),
    employeePrice: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Default EmployeePrice' }),
    ),
    gymArticles: Schema.optionalKey(
      Schema.NullOr(Schema.Array(GymArticleDetailsDTOSchema)).annotate({
        description: 'Gym Customizations ',
      }),
    ),
    isAddOn: Schema.optionalKey(Schema.Boolean),
    isInventoryItem: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Default IsInventoryItem of the Article ' }),
    ),
    isObsolete: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Default IsObsolete of the Article ' }),
    ),
    measureUnit: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    modifiedDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    modifiedUser: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
    number: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    price: Schema.Number,
    reorderLevel: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Deafault ReorderLevel' }),
    ),
    revenueAccountId: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'Default Revenue account' }),
    ),
    sellingPrice: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Default SellingPrice' }),
    ),
    tags: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 200, {
            expected: 'a string of at most 200 characters',
          }),
        ),
      ),
    ),
    type: Schema.String.check(
      Schema.isPattern(/item|service|access/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    vat: Schema.optionalKey(Schema.Number),
    vatApplicable: Schema.optionalKey(Schema.Boolean.annotate({ description: 'VAT Applicable ' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'activeStatus',
          'applyForAllGyms',
          'articleId',
          'availableGyms',
          'availableQty',
          'barcode',
          'createdDate',
          'createdUser',
          'cronExpression',
          'description',
          'discount',
          'employeeDiscount',
          'employeePrice',
          'gymArticles',
          'isAddOn',
          'isInventoryItem',
          'isObsolete',
          'measureUnit',
          'modifiedDate',
          'modifiedUser',
          'name',
          'number',
          'price',
          'reorderLevel',
          'revenueAccountId',
          'sellingPrice',
          'tags',
          'type',
          'vat',
          'vatApplicable',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      "The ArticleDTO Class.\nContains relevant fields of Article DTO by masking actual Article entity's fields in application.\n            ",
  })

export type ArticleDTO = Schema.Schema.Type<typeof ArticleDTOSchema>

export const ArticleSearchDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    activeStatus: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Active Status ' })),
    applyForAllGyms: Schema.optionalKey(Schema.Boolean),
    articleId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    createdDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    createdUser: Schema.optionalKey(Schema.NullOr(Schema.String)),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    measureUnit: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'MeasureUnit ' }),
    ),
    modifiedDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    modifiedUser: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    number: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    price: Schema.optionalKey(Schema.Number),
    sellingPrice: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Actual Selling price of the article ' }),
    ),
    tags: Schema.optionalKey(Schema.NullOr(Schema.String)),
    totalCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'total number of recode for particular search ',
      }),
    ),
    type: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'article type' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'activeStatus',
          'applyForAllGyms',
          'articleId',
          'createdDate',
          'createdUser',
          'description',
          'measureUnit',
          'modifiedDate',
          'modifiedUser',
          'name',
          'number',
          'price',
          'sellingPrice',
          'tags',
          'totalCount',
          'type',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      "The ArticleSearchDTO Class.\nContains relevant fields of ArticleSearch DTO by masking actual Article entity's fields in application.\n            ",
  })

export type ArticleSearchDTO = Schema.Schema.Type<typeof ArticleSearchDTOSchema>

export const DefaultResponseDTOOfArticleDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    isError: Schema.optionalKey(Schema.Boolean),
    message: Schema.optionalKey(Schema.NullOr(Schema.String)),
    responseException: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
    result: Schema.optionalKey(Schema.NullOr(Schema.Union([ArticleDTOSchema]))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isError', 'message', 'responseException', 'result'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
  })

export type DefaultResponseDTOOfArticleDTO = Schema.Schema.Type<
  typeof DefaultResponseDTOOfArticleDTOSchema
>

export const DefaultResponseDTOOfBooleanSchema = Schema.StructWithRest(
  Schema.Struct({
    isError: Schema.optionalKey(Schema.Boolean),
    message: Schema.optionalKey(Schema.NullOr(Schema.String)),
    responseException: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
    result: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isError', 'message', 'responseException', 'result'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
  })

export type DefaultResponseDTOOfBoolean = Schema.Schema.Type<
  typeof DefaultResponseDTOOfBooleanSchema
>

export const DefaultResponseDTOOfGymDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    isError: Schema.optionalKey(Schema.Boolean),
    message: Schema.optionalKey(Schema.NullOr(Schema.String)),
    responseException: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
    result: Schema.optionalKey(Schema.NullOr(Schema.Union([GymDTOSchema]))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isError', 'message', 'responseException', 'result'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
  })

export type DefaultResponseDTOOfGymDTO = Schema.Schema.Type<typeof DefaultResponseDTOOfGymDTOSchema>

export const DefaultResponseDTOOfIntegerSchema = Schema.StructWithRest(
  Schema.Struct({
    isError: Schema.optionalKey(Schema.Boolean),
    message: Schema.optionalKey(Schema.NullOr(Schema.String)),
    responseException: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
    result: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isError', 'message', 'responseException', 'result'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
  })

export type DefaultResponseDTOOfInteger = Schema.Schema.Type<
  typeof DefaultResponseDTOOfIntegerSchema
>

export const DefaultResponseDTOOfListOfArticleSearchDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    isError: Schema.optionalKey(Schema.Boolean),
    message: Schema.optionalKey(Schema.NullOr(Schema.String)),
    responseException: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
    result: Schema.optionalKey(Schema.NullOr(Schema.Array(ArticleSearchDTOSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isError', 'message', 'responseException', 'result'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
  })

export type DefaultResponseDTOOfListOfArticleSearchDTO = Schema.Schema.Type<
  typeof DefaultResponseDTOOfListOfArticleSearchDTOSchema
>

export const PackageSearchDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    activeStatus: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Active Status ' })),
    addonFee: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'sum of addon fees.\nincoming values for this filed will ignore.\n            ',
      }),
    ),
    applyForAllGyms: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Boolean value to indicate wheather package is available in all the gyms.\n            ',
      }),
    ),
    bindingPeriod: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Range of period a member is bound to the contract if he/she choose this package.\n            ',
      }),
    ),
    createdDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Package created DateTime.\n            ' }),
    ),
    createdUser: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Package created user.\n            ' }),
    ),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Common descriptions about package.If there are more instructions can be stored as comma separated values.\n            ',
      }),
    ),
    features: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'What are the facilities, features available for package.ex:- wifi, ACm etc.Can be stored as comma seperated values.\n            ',
      }),
    ),
    freeMonths: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'No of months gym member can come without payments.\n            ',
      }),
    ),
    memberCanRemoveAddOns: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Boolean value to indicate member can remove already added addons if he choose this package.\n            ',
      }),
    ),
    modifiedDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Package last modified DateTime.\n            ' }),
    ),
    modifiedUser: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Package last modified user.\n            ',
      }),
    ),
    monthlyFee: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Monthly installment fee if package is not fixed visit.\naddition of the servicefee and addon fees divided by binding period.\n            ',
      }),
    ),
    numberOfVisits: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'No of visits for fixed package ',
      }),
    ),
    packageId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    packageName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    packageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    packageType: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Package type can be either fixed visit or unlimited.\n            ',
      }),
    ),
    registrationFee: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Registartion fee for the package at a gym.\n            ',
      }),
    ),
    serviceFee: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'total Service charge of the package for entire period.\n            ',
      }),
    ),
    tags: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Comma separated string values in case of need of maintain some labels kind of stuff relevant to the package.\n            ',
      }),
    ),
    totalCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'total number of recode for particular search ',
      }),
    ),
    totalPrice: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'total price for the package including Addon fees, service fee and registration fee.\nincoming values for this field will ignore.\n            ',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'activeStatus',
          'addonFee',
          'applyForAllGyms',
          'bindingPeriod',
          'createdDate',
          'createdUser',
          'description',
          'features',
          'freeMonths',
          'memberCanRemoveAddOns',
          'modifiedDate',
          'modifiedUser',
          'monthlyFee',
          'numberOfVisits',
          'packageId',
          'packageName',
          'packageNumber',
          'packageType',
          'registrationFee',
          'serviceFee',
          'tags',
          'totalCount',
          'totalPrice',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      "The PackageSearchDTO Class.\nContains relevant fields of PackageSearch DTO by masking actual Package entity's fields in application.\n               ",
  })

export type PackageSearchDTO = Schema.Schema.Type<typeof PackageSearchDTOSchema>

export const DefaultResponseDTOOfListOfPackageSearchDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    isError: Schema.optionalKey(Schema.Boolean),
    message: Schema.optionalKey(Schema.NullOr(Schema.String)),
    responseException: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
    result: Schema.optionalKey(Schema.NullOr(Schema.Array(PackageSearchDTOSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isError', 'message', 'responseException', 'result'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
  })

export type DefaultResponseDTOOfListOfPackageSearchDTO = Schema.Schema.Type<
  typeof DefaultResponseDTOOfListOfPackageSearchDTOSchema
>

export const PackageItemDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    articleId: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Refer to ArticleId in Article table in DB.\n            ',
    }),
    articleName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Name of the article(Addon) in a particular package.\n             read only\n            ',
      }),
    ),
    articleNumber: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Number assigned the article(Addon) in a particular package.\n             read only\n            ',
      }),
    ),
    articlePrice: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Price of the article determined from that package.\nPrice of a same article can be varied from package to package.\n            ',
      }),
    ),
    endOrder: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Number of the installment this article is available to.\n            ',
      }),
    ),
    isIncludeServiceInCharge: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Is Included in service charge ' }),
    ),
    measureUnit: Schema.optionalKey(Schema.NullOr(Schema.String)),
    numberOfItems: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'How many article(Addon) is available for that package from that type.\n            ',
      }),
    ),
    startOrder: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Number of the installment this article is available from.\n            ',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'articleId',
          'articleName',
          'articleNumber',
          'articlePrice',
          'endOrder',
          'isIncludeServiceInCharge',
          'measureUnit',
          'numberOfItems',
          'startOrder',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      "The PackageItemDTO Class.\nContains relevant fields of PackageItem DTO by masking actual Package entity's fields in application.\n            ",
  })

export type PackageItemDTO = Schema.Schema.Type<typeof PackageItemDTOSchema>

export const PackageDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    addOns: Schema.optionalKey(
      Schema.NullOr(Schema.Array(PackageItemDTOSchema)).annotate({
        description: 'Extra articles list added to the given package.\n            ',
      }),
    ),
    addonFee: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'sum of addon fees.\nincoming values for this filed will ignore.\n            ',
      }),
    ),
    applyForAllGyms: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Boolean value to indicate wheather package is available in all the gyms.\n            ',
      }),
    ),
    availableGyms: Schema.optionalKey(
      Schema.NullOr(Schema.Array(GymDTOSchema)).annotate({
        description: 'Gyms list where this package is available.\n            ',
      }),
    ),
    bindingPeriod: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Range of period a member is bound to the contract if he/she choose this package.\n            ',
      }),
    ),
    createdDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Package created DateTime.\n            ' }),
    ),
    createdUser: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Package created user.\n            ' }),
    ),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Common descriptions about package.If there are more instructions \n             can be stored as comma separated values.\n            ',
      }),
    ),
    endDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'End date of the package.After that package is not valid for use.\n            ',
      }),
    ),
    expireInMonths: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'No of months the fixed package is valid for sale\n            ',
      }),
    ),
    features: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'What are the facilities, features available for package.ex:- wifi,\nACm etc.Can be stored as comma seperated values.\n            ',
      }),
    ),
    freeMonths: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'No of months gym member can come without payments.\n            ',
      }),
    ),
    instructionsToGymUsers: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Instruction to the gym members relevant to the package.\n             If there are more instructions can be stored as comma seperated values.\n            ',
      }),
    ),
    instructionsToWebUsers: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Instruction to the MRM members relevant to the package.\n             If there are more instructions can be stored as comma seperated values.\n            ',
      }),
    ),
    isActive: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Boolean value to indicate this package is still active or not.\n            ',
      }),
    ),
    isAtg: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Boolean value to indicate ATG transaction from bank is applicable or not.\n            ',
      }),
    ),
    isAutoRenew: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Boolean value to indicate the contract will auto renew after expiration \n             if this package would be chosen.\n            ',
      }),
    ),
    isFirstMonthFree: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Boolean value to indicate if the first month charges is free.\n            ',
      }),
    ),
    isRegistrationFee: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Boolean value to indicate this package has registration fee or not.\n            ',
      }),
    ),
    isRestAmount: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Boolean value to indicate rest amount is applicable or not.\n            ',
      }),
    ),
    isShownInMobile: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Boolean value to indicate package is visible in Mobile App or not.\n            ',
      }),
    ),
    isSponsorPackage: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Boolean value to indicate package can be sponsored or not by other party.\n            ',
      }),
    ),
    maximumGiveAwayRestAmount: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'If a member join the gym middle of a month via this package, \n             what is the maximum amount of price can be neglected from payment from the member.\n            ',
      }),
    ),
    memberCanAddAddOns: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Boolean value to indicate member can add extra addons he wish if he choose this package.\n            ',
      }),
    ),
    memberCanLeaveWithinFreePeriod: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Boolean value to indicate if member can leave from contract within \n             free period if he/she choose this package.\n            ',
      }),
    ),
    memberCanRemoveAddOns: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Boolean value to indicate member can remove already added addons if he choose this package.\n            ',
      }),
    ),
    modifiedDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Package last modified DateTime.\n            ' }),
    ),
    modifiedUser: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Package last modified user.\n            ',
      }),
    ),
    monthlyFee: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Monthly installment fee if package is not fixed visit.\naddition of the servicefee and addon fees divided by binding period.\n             read only\n            ',
      }),
    ),
    nextPackageNumber: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Next Package the contract continue after the binding period of this package.\n            ',
      }),
    ),
    numberOfInstallments: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Maximum Number of installment a member can divide the package price/cost to pay.\n            ',
      }),
    ),
    numberOfVisits: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'If package is fixed visit type, then how many visits are available for this package.\n            ',
      }),
    ),
    packageId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    packageName: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    packageNumber: Schema.optionalKey(Schema.NullOr(Schema.String)),
    packageType: Schema.String.check(
      Schema.isPattern(/fixedvisit|unlimited/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description: 'Package type can be either fixed visit or unlimited.\n            ',
    }),
    perVisitPrice: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Cost/Price of the single visit to gym.\n            ',
      }),
    ),
    registrationFee: Schema.Number.annotate({
      description:
        'Registartion fee for the package at a gym.\n             read only\n            ',
    }),
    serviceFee: Schema.Number.annotate({
      description: 'total Service charge of the package for entire period.\n            ',
    }),
    shownInWeb: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Boolean value to show this package in MRM system or not.\n            ',
      }),
    ),
    startDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Start date of the package.\n            ' }),
    ),
    tags: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Comma separated string values in case of need of maintain some labels kind of \n             stuff relevant to the package.\n            ',
      }),
    ),
    totalPrice: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'total price for the package including Addon fees, service fee and registration fee.\nincoming values for this field will ignore.\n            ',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'addOns',
          'addonFee',
          'applyForAllGyms',
          'availableGyms',
          'bindingPeriod',
          'createdDate',
          'createdUser',
          'description',
          'endDate',
          'expireInMonths',
          'features',
          'freeMonths',
          'instructionsToGymUsers',
          'instructionsToWebUsers',
          'isActive',
          'isAtg',
          'isAutoRenew',
          'isFirstMonthFree',
          'isRegistrationFee',
          'isRestAmount',
          'isShownInMobile',
          'isSponsorPackage',
          'maximumGiveAwayRestAmount',
          'memberCanAddAddOns',
          'memberCanLeaveWithinFreePeriod',
          'memberCanRemoveAddOns',
          'modifiedDate',
          'modifiedUser',
          'monthlyFee',
          'nextPackageNumber',
          'numberOfInstallments',
          'numberOfVisits',
          'packageId',
          'packageName',
          'packageNumber',
          'packageType',
          'perVisitPrice',
          'registrationFee',
          'serviceFee',
          'shownInWeb',
          'startDate',
          'tags',
          'totalPrice',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      "The PackageDTO Class.\nContains relevant fields of Package DTO by masking actual Package entity's fields in application.\n            ",
  })

export type PackageDTO = Schema.Schema.Type<typeof PackageDTOSchema>

export const DefaultResponseDTOOfPackageDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    isError: Schema.optionalKey(Schema.Boolean),
    message: Schema.optionalKey(Schema.NullOr(Schema.String)),
    responseException: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
    result: Schema.optionalKey(Schema.NullOr(Schema.Union([PackageDTOSchema]))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isError', 'message', 'responseException', 'result'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
  })

export type DefaultResponseDTOOfPackageDTO = Schema.Schema.Type<
  typeof DefaultResponseDTOOfPackageDTOSchema
>

export const DefaultResponseDTOOfPackageSearchDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    isError: Schema.optionalKey(Schema.Boolean),
    message: Schema.optionalKey(Schema.NullOr(Schema.String)),
    responseException: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
    result: Schema.optionalKey(Schema.NullOr(Schema.Union([PackageSearchDTOSchema]))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isError', 'message', 'responseException', 'result'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
  })

export type DefaultResponseDTOOfPackageSearchDTO = Schema.Schema.Type<
  typeof DefaultResponseDTOOfPackageSearchDTOSchema
>

export const StatusDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    messageId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Reference id for status endpoint\n            ',
      }),
    ),
    statusText: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Status of API Call\n            ' }),
    ),
    url: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Relative url for stauts check\n            ',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['messageId', 'statusText', 'url'].includes(key)),
    ),
  )
  .annotate({ description: 'Imideate response for long running api call.\n            ' })

export type StatusDTO = Schema.Schema.Type<typeof StatusDTOSchema>

export const DefaultResponseDTOOfStatusDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    isError: Schema.optionalKey(Schema.Boolean),
    message: Schema.optionalKey(Schema.NullOr(Schema.String)),
    responseException: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
    result: Schema.optionalKey(Schema.NullOr(Schema.Union([StatusDTOSchema]))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isError', 'message', 'responseException', 'result'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
  })

export type DefaultResponseDTOOfStatusDTO = Schema.Schema.Type<
  typeof DefaultResponseDTOOfStatusDTOSchema
>

export const DefaultResponseDTOOfStringSchema = Schema.StructWithRest(
  Schema.Struct({
    isError: Schema.optionalKey(Schema.Boolean),
    message: Schema.optionalKey(Schema.NullOr(Schema.String)),
    responseException: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
    result: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isError', 'message', 'responseException', 'result'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'The DefaultResponseDTO Class.\nContains fields of DefaultResponse DTO in application.\n            ',
  })

export type DefaultResponseDTOOfString = Schema.Schema.Type<typeof DefaultResponseDTOOfStringSchema>

export const LoginDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    password: Schema.optionalKey(Schema.NullOr(Schema.String)),
    remember: Schema.optionalKey(Schema.Boolean),
    username: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['password', 'remember', 'username'].includes(key)),
    ),
  )
  .annotate({
    description: 'The LoginDTO Class.\nContains relevant fields of Login DTO.\n            ',
  })

export type LoginDTO = Schema.Schema.Type<typeof LoginDTOSchema>

export const MeasureUnitDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'Id of the table' }),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Mesure Unit Type' }),
    ),
    type: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Type of the article used with (all, service, item)',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'name', 'type'].includes(key)),
    ),
  )
  .annotate({ description: 'Mesure unit to represent article mesure unit ' })

export type MeasureUnitDTO = Schema.Schema.Type<typeof MeasureUnitDTOSchema>

export const MemberDTOSchema = Schema.StructWithRest(
  Schema.Struct({ name: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['name'].includes(key))))
  .annotate({
    description:
      "The MemeberDTO Class.\nContains relevant fields of Member DTO by masking actual Member entity's fields in application.\n            ",
  })

export type MemberDTO = Schema.Schema.Type<typeof MemberDTOSchema>

export const MessageStatusSchema = Schema.StructWithRest(
  Schema.Struct({
    messageId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    referenceId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    source: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
    statusId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    statusText: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['messageId', 'referenceId', 'source', 'statusId', 'statusText'].includes(key),
    ),
  ),
)

export type MessageStatus = Schema.Schema.Type<typeof MessageStatusSchema>

export const ProblemDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    detail: Schema.optionalKey(Schema.NullOr(Schema.String)),
    extensions: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.Unknown))),
    instance: Schema.optionalKey(Schema.NullOr(Schema.String)),
    status: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['detail', 'extensions', 'instance', 'status', 'title', 'type'].includes(key),
    ),
  ),
)

export type ProblemDetails = Schema.Schema.Type<typeof ProblemDetailsSchema>

export const TestDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Id of the Test object\n            ',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['id'].includes(key))))
  .annotate({
    description:
      "The TestDTO Class.\nContains relevant fields of Test DTO by masking actual Test entity's fields in application.\n            ",
  })

export type TestDTO = Schema.Schema.Type<typeof TestDTOSchema>

export const UserDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    accountNumber: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Account number of the user.It can be any stakeholder of the application.even can be a gym.\n            ',
      }),
    ),
    externalEntityNumber: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Entity number that make a relationship with BOX API DB.\n            ',
      }),
    ),
    guardian: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gaurdian of the this user if he/she is under 18 years old.\n            ',
      }),
    ),
    gymNumber: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'If this user is a gym, then the gym number.\n            ',
      }),
    ),
    introduceBy: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          "If Someone introduced this user to the system, then that user's UserId.\n            ",
      }),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Name of the user.\n            ' }),
    ),
    number: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Unique number maintain by application to idenify user.\n            ',
      }),
    ),
    typeId: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Type of the user.\n            ',
      }),
    ),
    userId: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Indentity number(primary key) for user object. Generated in DB table when inserting a record.\n            ',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'accountNumber',
          'externalEntityNumber',
          'guardian',
          'gymNumber',
          'introduceBy',
          'name',
          'number',
          'typeId',
          'userId',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      "The UserDTO Class.\nContains relevant fields of User DTO by masking actual User entity's fields in application.\n            ",
  })

export type UserDTO = Schema.Schema.Type<typeof UserDTOSchema>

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
  json: Schema.toStandardSchemaV1(ArticleDTOSchema),
  response: Schema.toStandardSchemaV1(DefaultResponseDTOOfStatusDTOSchema),
})

export const postApiArticleHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ArticleDTOSchema),
  response: Schema.toStandardSchemaV1(DefaultResponseDTOOfStatusDTOSchema),
})

export const deleteApiArticleHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ArticleId: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DefaultResponseDTOOfIntegerSchema),
})

export const putApiArticleArticleGymDetailsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Array(GymArticleDetailsDTOSchema)),
  response: Schema.toStandardSchemaV1(DefaultResponseDTOOfStatusDTOSchema),
})

export const getApiArticleGetAddonsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      searchText: Schema.optionalKey(Schema.NullOr(Schema.String)),
      gymIds: Schema.NullOr(Schema.String).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('-1')),
      ),
      type: Schema.NullOr(Schema.String).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('all')),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
  response: Schema.toStandardSchemaV1(DefaultResponseDTOOfListOfArticleSearchDTOSchema),
})

export const getApiArticleGymArticleArticleIdGymIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      articleId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      gymId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  response: Schema.toStandardSchemaV1(GymArticleDetailsDTOSchema),
})

export const postApiArticleMeasureUnitHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Array(MeasureUnitDTOSchema)),
  response: Schema.toStandardSchemaV1(DefaultResponseDTOOfStatusDTOSchema),
})

export const getApiArticleMeasureUnitsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ type: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  ),
  response: Schema.toStandardSchemaV1(DefaultResponseDTOOfStatusDTOSchema),
})

export const getApiArticleRevenueAccountsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(DefaultResponseDTOOfStatusDTOSchema),
})

export const getApiArticleSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      searchText: Schema.optionalKey(Schema.NullOr(Schema.String)),
      gymId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(-1))),
      type: Schema.NullOr(Schema.String).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('all')),
      ),
      orderBy: Schema.NullOr(Schema.String).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('1')),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      activeStatus: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
  response: Schema.toStandardSchemaV1(DefaultResponseDTOOfListOfArticleSearchDTOSchema),
})

export const putApiArticleUpdateStatusHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ArticleId: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      status: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      userName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
  ),
  response: Schema.toStandardSchemaV1(DefaultResponseDTOOfIntegerSchema),
})

export const getApiArticleArticleIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      articleID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  response: Schema.toStandardSchemaV1(DefaultResponseDTOOfArticleDTOSchema),
})

export const postApiAuthLoginHandler = defineHandler({
  json: Schema.toStandardSchemaV1(LoginDTOSchema),
})

export const getApiGymGymIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      gymID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  response: Schema.toStandardSchemaV1(DefaultResponseDTOOfGymDTOSchema),
})

export const getApiMembershipHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(MemberDTOSchema)),
})

export const postApiMembershipHandler = defineHandler({
  json: Schema.toStandardSchemaV1(MemberDTOSchema),
  response: Schema.toStandardSchemaV1(Schema.Boolean),
})

export const getApiPackageHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      packageId: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DefaultResponseDTOOfPackageDTOSchema),
})

export const putApiPackageHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PackageDTOSchema),
  response: Schema.toStandardSchemaV1(DefaultResponseDTOOfStatusDTOSchema),
})

export const postApiPackageHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PackageDTOSchema),
  response: Schema.toStandardSchemaV1(DefaultResponseDTOOfStatusDTOSchema),
})

export const deleteApiPackageHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      PackageId: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DefaultResponseDTOOfBooleanSchema),
})

export const getApiPackageSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      searchText: Schema.optionalKey(Schema.NullOr(Schema.String)),
      gymId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(-1))),
      type: Schema.NullOr(Schema.String).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('all')),
      ),
      orderBy: Schema.NullOr(Schema.String).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('1')),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      activeStatus: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      categoryId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(-1))),
      startpPrice: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      endPrice: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(9999999))),
      requestSource: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(DefaultResponseDTOOfPackageSearchDTOSchema)),
})

export const putApiPackageUpdateStatusHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      packageId: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      status: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      userName: Schema.NullOr(Schema.String).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('system')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DefaultResponseDTOOfBooleanSchema),
})

export const getApiStatusHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ messageId: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  ),
  response: Schema.toStandardSchemaV1(MessageStatusSchema),
})

export const getApiTestHandler = defineHandler({
  response: Schema.toStandardSchemaV1(TestDTOSchema),
})

export const getApiUserHandler = defineHandler({
  response: Schema.toStandardSchemaV1(UserDTOSchema),
})

export const postApiUserRegisterUserHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      UserId: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      AccountNumber: Schema.optionalKey(Schema.NullOr(Schema.String)),
      GymNumber: Schema.optionalKey(Schema.NullOr(Schema.String)),
      ExternalEntityNumber: Schema.optionalKey(Schema.NullOr(Schema.String)),
      Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
      Number: Schema.optionalKey(Schema.NullOr(Schema.String)),
      IntroduceBy: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      Guardian: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      TypeId: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
    }),
  ),
})

export const putApiUserUpdateuserHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      UserId: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      AccountNumber: Schema.optionalKey(Schema.NullOr(Schema.String)),
      GymNumber: Schema.optionalKey(Schema.NullOr(Schema.String)),
      ExternalEntityNumber: Schema.optionalKey(Schema.NullOr(Schema.String)),
      Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
      Number: Schema.optionalKey(Schema.NullOr(Schema.String)),
      IntroduceBy: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      Guardian: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      TypeId: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
    }),
  ),
})
