import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ErrorParameterSchema = type({
  'name?': type('string').describe('The object of the error.'),
  'value?': type('string').describe('The value of the object.'),
}).configure({ ref: 'ErrorParameter' })

export type ErrorParameter = typeof ErrorParameterSchema.infer

export const ErrorSchema = type({
  'category?': type('string').describe('Identifies the type of erro.'),
  'domain?': type('string').describe(
    'Name for the primary system where the error occurred. This is relevant for application errors.',
  ),
  'errorId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'A unique number to identify the error.',
  ),
  'inputRefIds?': type('string[]').describe(
    'An array of request elements most closely associated to the error.',
  ),
  'longMessage?': type('string').describe('A more detailed explanation of the error.'),
  'message?': type('string').describe(
    "Information on how to correct the problem, in the end user's terms and language where applicable.",
  ),
  'outputRefIds?': type('string[]').describe(
    'An array of request elements most closely associated to the error.',
  ),
  'parameters?': type(ErrorParameterSchema)
    .array()
    .describe(
      'An array of name/value pairs that describe details the error condition. These are useful when multiple errors are returned.',
    ),
  'subdomain?': type('string').describe(
    'Further helps indicate which subsystem the error is coming from. System subcategories include: Initialization, Serialization, Security, Monitoring, Rate Limiting, etc.',
  ),
})
  .describe('This type defines the fields that can be returned in an error.')
  .configure({ ref: 'Error' })

export type Error = typeof ErrorSchema.infer

export const TranslateRequestSchema = type({
  'from?': type('string').describe(
    "The language of the input text. For implementation help, refer to <a href='https://developer.ebay.com/devzone/rest/api-ref/translation/types/LanguageEnum.html'>eBay API documentation</a>",
  ),
  'text?': type('string[]').describe('The input text.'),
  'to?': type('string').describe(
    "The language to use for the translation of th einput text. For implementation help, refer to <a href='https://developer.ebay.com/devzone/rest/api-ref/translation/types/LanguageEnum.html'>eBay API documentation</a>",
  ),
  'translationContext?': type('string').describe(
    "The context of the translation. For implementation help, refer to <a href='https://developer.ebay.com/devzone/rest/api-ref/translation/types/TranslationContextEnum.html'>eBay API documentation</a>",
  ),
}).configure({ ref: 'TranslateRequest' })

export type TranslateRequest = typeof TranslateRequestSchema.infer

export const TranslationSchema = type({
  'from?': type('string').describe(
    "The language of the input text. For implementation help, refer to <a href='https://developer.ebay.com/devzone/rest/api-ref/translation/types/LanguageEnum.html'>eBay API documentation</a>",
  ),
  'originalText?': type('string').describe('Original text.'),
  'to?': type('string').describe(
    "The language to use for the translation of th einput text. For implementation help, refer to <a href='https://developer.ebay.com/devzone/rest/api-ref/translation/types/LanguageEnum.html'>eBay API documentation</a>",
  ),
  'translatedText?': type('string').describe('Translated text.'),
}).configure({ ref: 'Translation' })

export type Translation = typeof TranslationSchema.infer

export const TranslateResponseSchema = type({
  'translations?': type(TranslationSchema).array().describe('The list of translations.'),
}).configure({ ref: 'TranslateResponse' })

export type TranslateResponse = typeof TranslateResponseSchema.infer

export const ApiAuthSecurityScheme = {
  description:
    'The security definitions for this API. Please check individual operations for applicable scopes.',
  flows: {
    clientCredentials: {
      scopes: { 'https://api.ebay.com/oauth/api_scope': 'View public data from eBay' },
      tokenUrl: 'https://api.ebay.com/identity/v1/oauth2/token',
    },
  },
  type: 'oauth2',
}
