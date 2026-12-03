import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const CaseTypeSchema = v.picklist(['LowerCase', 'UpperCase', 'SentenceCase', 'TitleCase'])

export type CaseType = v.InferOutput<typeof CaseTypeSchema>

export const IdTypeSchema = v.picklist(['VAT', 'SSN'])

export type IdType = v.InferOutput<typeof IdTypeSchema>

export const LoremTypeSchema = v.picklist(['normal', 'business'])

export type LoremType = v.InferOutput<typeof LoremTypeSchema>

export const NameTypeSchema = v.picklist(['firstname', 'surname', 'fullname'])

export type NameType = v.InferOutput<typeof NameTypeSchema>

export const NumberValidationSchema = v.strictObject({
  country: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2)),
  number: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
})

export type NumberValidation = v.InferOutput<typeof NumberValidationSchema>

export const TextActionTypeSchema = v.picklist(['Transform', 'Replace'])

export type TextActionType = v.InferOutput<typeof TextActionTypeSchema>

export const TextDtoSchema = v.partial(v.strictObject({ text: v.nullable(v.string()) }))

export type TextDto = v.InferOutput<typeof TextDtoSchema>

export const TextTypeSchema = v.picklist(['paragraphs', 'words'])

export type TextType = v.InferOutput<typeof TextTypeSchema>

export const getApiCardHandler = defineHandler({
  query: v.partial(v.object({ type: v.string() })),
  header: v.partial(v.object({ 'x-api-key': v.string() })),
})

export const getApiCardTypesHandler = defineHandler({
  header: v.partial(v.object({ 'x-api-key': v.string() })),
})

export const getApiFinanceCountriesHandler = defineHandler({
  header: v.partial(v.object({ 'x-api-key': v.string() })),
})

export const getApiFinanceCryptoAddressHandler = defineHandler({
  query: v.partial(v.object({ cryptoType: v.pipe(v.string(), v.maxCodePoints(100)) })),
  header: v.partial(v.object({ 'x-api-key': v.string() })),
})

export const getApiFinanceCryptoAddressTypesHandler = defineHandler({
  header: v.partial(v.object({ 'x-api-key': v.string() })),
})

export const getApiFinanceIbanCountryCodeHandler = defineHandler({
  param: v.object({ countryCode: v.pipe(v.string(), v.maxCodePoints(2)) }),
  header: v.partial(v.object({ 'x-api-key': v.string() })),
})

export const postApiFinanceVatValidatorHandler = defineHandler({
  query: v.object({ country: v.string(), vat: v.string() }),
  header: v.partial(v.object({ 'x-api-key': v.string() })),
})

export const getApiMiscCulturesHandler = defineHandler({
  header: v.partial(v.object({ 'x-api-key': v.string() })),
})

export const getApiMiscRandomAddressHandler = defineHandler({
  query: v.object({
    number: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(1000),
    ),
    culture: v.optional(v.pipe(v.string(), v.maxCodePoints(100)), 'en'),
  }),
  header: v.partial(v.object({ 'x-api-key': v.string() })),
})

export const getApiNameHandler = defineHandler({
  query: v.object({
    nameType: NameTypeSchema,
    quantity: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 5000 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(5000),
    ),
  }),
  header: v.partial(v.object({ 'x-api-key': v.string() })),
})

export const postApiNameBrandNameHandler = defineHandler({
  query: v.object({ startingWords: v.pipe(v.string(), v.maxCodePoints(100)) }),
  header: v.partial(v.object({ 'x-api-key': v.string() })),
})

export const postApiNameBusinessNameHandler = defineHandler({
  query: v.object({
    number: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(1000),
    ),
    cultureCode: v.optional(v.string(), 'en_US'),
  }),
  header: v.partial(v.object({ 'x-api-key': v.string() })),
})

export const getApiNameCulturesHandler = defineHandler({
  header: v.partial(v.object({ 'x-api-key': v.string() })),
})

export const getApiNameSuggestionsHandler = defineHandler({
  query: v.object({ startingWords: v.pipe(v.string(), v.maxCodePoints(100)) }),
  header: v.partial(v.object({ 'x-api-key': v.string() })),
})

export const getApiPhoneCountriesHandler = defineHandler({
  header: v.partial(v.object({ 'x-api-key': v.string() })),
})

export const getApiPhoneGenerateHandler = defineHandler({
  query: v.object({
    CountryCode: v.pipe(v.string(), v.maxCodePoints(2)),
    Quantity: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(1000),
    ),
  }),
  header: v.partial(v.object({ 'x-api-key': v.string() })),
})

export const getApiPhoneIMEIHandler = defineHandler({
  query: v.object({
    Quantity: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(1000),
    ),
  }),
  header: v.partial(v.object({ 'x-api-key': v.string() })),
})

export const getApiPhoneValidateHandler = defineHandler({
  query: v.object({
    telephone: v.pipe(v.string(), v.maxCodePoints(25)),
    CountryCode: v.optional(v.pipe(v.string(), v.maxCodePoints(2))),
  }),
  header: v.partial(v.object({ 'x-api-key': v.string() })),
})

export const getApiSocialNumberHandler = defineHandler({
  header: v.partial(v.object({ 'x-api-key': v.string() })),
})

export const postApiSocialNumberHandler = defineHandler({
  query: v.object({ idType: IdTypeSchema }),
  header: v.partial(v.object({ 'x-api-key': v.string() })),
  json: NumberValidationSchema,
})

export const postApiTextHumanizeHandler = defineHandler({
  header: v.partial(v.object({ 'x-api-key': v.string() })),
  json: TextDtoSchema,
})

export const getApiTextLoremIpsumHandler = defineHandler({
  query: v.object({
    loremType: LoremTypeSchema,
    type: TextTypeSchema,
    number: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  header: v.partial(v.object({ 'x-api-key': v.string() })),
})

export const getApiTextPasswordHandler = defineHandler({
  query: v.object({
    length: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 3, maximum: 250 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(3),
      v.maxValue(250),
    ),
    hasDigits: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    hasUppercase: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    hasSpecial: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
  }),
  header: v.partial(v.object({ 'x-api-key': v.string() })),
})

export const postApiTextReviewHandler = defineHandler({
  query: v.object({
    product: v.pipe(v.string(), v.maxCodePoints(50)),
    quantity: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(500),
    ),
  }),
  header: v.partial(v.object({ 'x-api-key': v.string() })),
})

export const postApiTextTransformHandler = defineHandler({
  query: v.object({
    textActionType: TextActionTypeSchema,
    caseType: v.optional(CaseTypeSchema),
    find: v.optional(v.string()),
    replace: v.optional(v.string()),
  }),
  header: v.partial(v.object({ 'x-api-key': v.string() })),
  json: TextDtoSchema,
})
