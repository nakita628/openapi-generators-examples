import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const CaseTypeSchema = type("'LowerCase' | 'UpperCase' | 'SentenceCase' | 'TitleCase'")

export type CaseType = typeof CaseTypeSchema.infer

export const IdTypeSchema = type("'VAT' | 'SSN'")

export type IdType = typeof IdTypeSchema.infer

export const LoremTypeSchema = type("'normal' | 'business'")

export type LoremType = typeof LoremTypeSchema.infer

export const NameTypeSchema = type("'firstname' | 'surname' | 'fullname'")

export type NameType = typeof NameTypeSchema.infer

export const NumberValidationSchema = type({
  country: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters')),
  number: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  '+': 'reject',
})

export type NumberValidation = typeof NumberValidationSchema.infer

export const TextActionTypeSchema = type("'Transform' | 'Replace'")

export type TextActionType = typeof TextActionTypeSchema.infer

export const TextDtoSchema = type({ 'text?': 'string | null', '+': 'reject' })

export type TextDto = typeof TextDtoSchema.infer

export const TextTypeSchema = type("'paragraphs' | 'words'")

export type TextType = typeof TextTypeSchema.infer

export const getApiCardHandler = defineHandler({
  query: { '~standard': type({ 'type?': 'string' })['~standard'] },
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
})

export const getApiCardTypesHandler = defineHandler({
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
})

export const getApiFinanceCountriesHandler = defineHandler({
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
})

export const getApiFinanceCryptoAddressHandler = defineHandler({
  query: {
    '~standard': type({
      'cryptoType?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
})

export const getApiFinanceCryptoAddressTypesHandler = defineHandler({
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
})

export const getApiFinanceIbanCountryCodeHandler = defineHandler({
  param: {
    '~standard': type({
      countryCode: type('string').narrow(
        (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
})

export const postApiFinanceVatValidatorHandler = defineHandler({
  query: { '~standard': type({ country: 'string', vat: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
})

export const getApiMiscCulturesHandler = defineHandler({
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
})

export const getApiMiscRandomAddressHandler = defineHandler({
  query: {
    '~standard': type({
      number: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
      'culture?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
})

export const getApiNameHandler = defineHandler({
  query: {
    '~standard': type({
      nameType: NameTypeSchema,
      quantity: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 5000',
        ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
})

export const postApiNameBrandNameHandler = defineHandler({
  query: {
    '~standard': type({
      startingWords: type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
})

export const postApiNameBusinessNameHandler = defineHandler({
  query: {
    '~standard': type({
      number: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
      'cultureCode?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
})

export const getApiNameCulturesHandler = defineHandler({
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
})

export const getApiNameSuggestionsHandler = defineHandler({
  query: {
    '~standard': type({
      startingWords: type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
})

export const getApiPhoneCountriesHandler = defineHandler({
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
})

export const getApiPhoneGenerateHandler = defineHandler({
  query: {
    '~standard': type({
      CountryCode: type('string').narrow(
        (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
      ),
      Quantity: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
})

export const getApiPhoneIMEIHandler = defineHandler({
  query: {
    '~standard': type({
      Quantity: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
})

export const getApiPhoneValidateHandler = defineHandler({
  query: {
    '~standard': type({
      telephone: type('string').narrow(
        (data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'),
      ),
      'CountryCode?': type('string').narrow(
        (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
})

export const getApiSocialNumberHandler = defineHandler({
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
})

export const postApiSocialNumberHandler = defineHandler({
  query: { '~standard': type({ idType: IdTypeSchema })['~standard'] },
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
  json: { '~standard': NumberValidationSchema['~standard'] },
})

export const postApiTextHumanizeHandler = defineHandler({
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
  json: { '~standard': TextDtoSchema['~standard'] },
})

export const getApiTextLoremIpsumHandler = defineHandler({
  query: {
    '~standard': type({
      loremType: LoremTypeSchema,
      type: TextTypeSchema,
      number: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
        ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
})

export const getApiTextPasswordHandler = defineHandler({
  query: {
    '~standard': type({
      length: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 3 & number.integer <= 250',
        ),
      hasDigits: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      hasUppercase: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      hasSpecial: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
})

export const postApiTextReviewHandler = defineHandler({
  query: {
    '~standard': type({
      product: type('string').narrow(
        (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
      ),
      quantity: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 500',
        ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
})

export const postApiTextTransformHandler = defineHandler({
  query: {
    '~standard': type({
      textActionType: TextActionTypeSchema,
      'caseType?': CaseTypeSchema,
      'find?': 'string',
      'replace?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
  json: { '~standard': TextDtoSchema['~standard'] },
})
