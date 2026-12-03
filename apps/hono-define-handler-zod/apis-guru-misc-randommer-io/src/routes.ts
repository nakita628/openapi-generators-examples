import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CaseTypeSchema = z.enum(['LowerCase', 'UpperCase', 'SentenceCase', 'TitleCase'])

export type CaseType = z.infer<typeof CaseTypeSchema>

export const IdTypeSchema = z.enum(['VAT', 'SSN'])

export type IdType = z.infer<typeof IdTypeSchema>

export const LoremTypeSchema = z.enum(['normal', 'business'])

export type LoremType = z.infer<typeof LoremTypeSchema>

export const NameTypeSchema = z.enum(['firstname', 'surname', 'fullname'])

export type NameType = z.infer<typeof NameTypeSchema>

export const NumberValidationSchema = z.strictObject({
  country: z.string().min(1).max(2),
  number: z.string().min(1).max(100),
})

export type NumberValidation = z.infer<typeof NumberValidationSchema>

export const TextActionTypeSchema = z.enum(['Transform', 'Replace'])

export type TextActionType = z.infer<typeof TextActionTypeSchema>

export const TextDtoSchema = z.strictObject({ text: z.string().nullable().exactOptional() })

export type TextDto = z.infer<typeof TextDtoSchema>

export const TextTypeSchema = z.enum(['paragraphs', 'words'])

export type TextType = z.infer<typeof TextTypeSchema>

export const getApiCardHandler = defineHandler({
  query: z.object({ type: z.string().exactOptional() }),
  header: z.object({ 'x-api-key': z.string().exactOptional() }),
})

export const getApiCardTypesHandler = defineHandler({
  header: z.object({ 'x-api-key': z.string().exactOptional() }),
})

export const getApiFinanceCountriesHandler = defineHandler({
  header: z.object({ 'x-api-key': z.string().exactOptional() }),
})

export const getApiFinanceCryptoAddressHandler = defineHandler({
  query: z.object({ cryptoType: z.string().max(100).exactOptional() }),
  header: z.object({ 'x-api-key': z.string().exactOptional() }),
})

export const getApiFinanceCryptoAddressTypesHandler = defineHandler({
  header: z.object({ 'x-api-key': z.string().exactOptional() }),
})

export const getApiFinanceIbanCountryCodeHandler = defineHandler({
  param: z.object({ countryCode: z.string().max(2) }),
  header: z.object({ 'x-api-key': z.string().exactOptional() }),
})

export const postApiFinanceVatValidatorHandler = defineHandler({
  query: z.object({ country: z.string(), vat: z.string() }),
  header: z.object({ 'x-api-key': z.string().exactOptional() }),
})

export const getApiMiscCulturesHandler = defineHandler({
  header: z.object({ 'x-api-key': z.string().exactOptional() }),
})

export const getApiMiscRandomAddressHandler = defineHandler({
  query: z.object({
    number: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1).max(1000),
    ),
    culture: z.string().max(100).default('en').exactOptional(),
  }),
  header: z.object({ 'x-api-key': z.string().exactOptional() }),
})

export const getApiNameHandler = defineHandler({
  query: z.object({
    nameType: NameTypeSchema,
    quantity: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1).max(5000),
    ),
  }),
  header: z.object({ 'x-api-key': z.string().exactOptional() }),
})

export const postApiNameBrandNameHandler = defineHandler({
  query: z.object({ startingWords: z.string().max(100) }),
  header: z.object({ 'x-api-key': z.string().exactOptional() }),
})

export const postApiNameBusinessNameHandler = defineHandler({
  query: z.object({
    number: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1).max(1000),
    ),
    cultureCode: z.string().default('en_US').exactOptional(),
  }),
  header: z.object({ 'x-api-key': z.string().exactOptional() }),
})

export const getApiNameCulturesHandler = defineHandler({
  header: z.object({ 'x-api-key': z.string().exactOptional() }),
})

export const getApiNameSuggestionsHandler = defineHandler({
  query: z.object({ startingWords: z.string().max(100) }),
  header: z.object({ 'x-api-key': z.string().exactOptional() }),
})

export const getApiPhoneCountriesHandler = defineHandler({
  header: z.object({ 'x-api-key': z.string().exactOptional() }),
})

export const getApiPhoneGenerateHandler = defineHandler({
  query: z.object({
    CountryCode: z.string().max(2),
    Quantity: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1).max(1000),
    ),
  }),
  header: z.object({ 'x-api-key': z.string().exactOptional() }),
})

export const getApiPhoneIMEIHandler = defineHandler({
  query: z.object({
    Quantity: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1).max(1000),
    ),
  }),
  header: z.object({ 'x-api-key': z.string().exactOptional() }),
})

export const getApiPhoneValidateHandler = defineHandler({
  query: z.object({
    telephone: z.string().max(25),
    CountryCode: z.string().max(2).exactOptional(),
  }),
  header: z.object({ 'x-api-key': z.string().exactOptional() }),
})

export const getApiSocialNumberHandler = defineHandler({
  header: z.object({ 'x-api-key': z.string().exactOptional() }),
})

export const postApiSocialNumberHandler = defineHandler({
  query: z.object({ idType: IdTypeSchema }),
  header: z.object({ 'x-api-key': z.string().exactOptional() }),
  json: NumberValidationSchema,
})

export const postApiTextHumanizeHandler = defineHandler({
  header: z.object({ 'x-api-key': z.string().exactOptional() }),
  json: TextDtoSchema,
})

export const getApiTextLoremIpsumHandler = defineHandler({
  query: z.object({
    loremType: LoremTypeSchema,
    type: TextTypeSchema,
    number: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1).max(2147483647),
    ),
  }),
  header: z.object({ 'x-api-key': z.string().exactOptional() }),
})

export const getApiTextPasswordHandler = defineHandler({
  query: z.object({
    length: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(3).max(250),
    ),
    hasDigits: z.stringbool(),
    hasUppercase: z.stringbool(),
    hasSpecial: z.stringbool(),
  }),
  header: z.object({ 'x-api-key': z.string().exactOptional() }),
})

export const postApiTextReviewHandler = defineHandler({
  query: z.object({
    product: z.string().max(50),
    quantity: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1).max(500),
    ),
  }),
  header: z.object({ 'x-api-key': z.string().exactOptional() }),
})

export const postApiTextTransformHandler = defineHandler({
  query: z.object({
    textActionType: TextActionTypeSchema,
    caseType: CaseTypeSchema.exactOptional(),
    find: z.string().exactOptional(),
    replace: z.string().exactOptional(),
  }),
  header: z.object({ 'x-api-key': z.string().exactOptional() }),
  json: TextDtoSchema,
})
