import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const ErrorParameterSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The object of the error.' })),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'The value of the object.' })),
})

export type ErrorParameter = Schema.Schema.Type<typeof ErrorParameterSchema>

export const ErrorSchema = Schema.Struct({
  category: Schema.optionalKey(
    Schema.String.annotate({ description: 'Identifies the type of erro.' }),
  ),
  domain: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name for the primary system where the error occurred. This is relevant for application errors.',
    }),
  ),
  errorId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'A unique number to identify the error.',
    }),
  ),
  inputRefIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'An array of request elements most closely associated to the error.',
    }),
  ),
  longMessage: Schema.optionalKey(
    Schema.String.annotate({ description: 'A more detailed explanation of the error.' }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Information on how to correct the problem, in the end user's terms and language where applicable.",
    }),
  ),
  outputRefIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'An array of request elements most closely associated to the error.',
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Array(ErrorParameterSchema).annotate({
      description:
        'An array of name/value pairs that describe details the error condition. These are useful when multiple errors are returned.',
    }),
  ),
  subdomain: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Further helps indicate which subsystem the error is coming from. System subcategories include: Initialization, Serialization, Security, Monitoring, Rate Limiting, etc.',
    }),
  ),
}).annotate({ description: 'This type defines the fields that can be returned in an error.' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const TranslateRequestSchema = Schema.Struct({
  from: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The language of the input text. For implementation help, refer to <a href='https://developer.ebay.com/devzone/rest/api-ref/translation/types/LanguageEnum.html'>eBay API documentation</a>",
    }),
  ),
  text: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The input text.' }),
  ),
  to: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The language to use for the translation of th einput text. For implementation help, refer to <a href='https://developer.ebay.com/devzone/rest/api-ref/translation/types/LanguageEnum.html'>eBay API documentation</a>",
    }),
  ),
  translationContext: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The context of the translation. For implementation help, refer to <a href='https://developer.ebay.com/devzone/rest/api-ref/translation/types/TranslationContextEnum.html'>eBay API documentation</a>",
    }),
  ),
})

export type TranslateRequest = Schema.Schema.Type<typeof TranslateRequestSchema>

export const TranslationSchema = Schema.Struct({
  from: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The language of the input text. For implementation help, refer to <a href='https://developer.ebay.com/devzone/rest/api-ref/translation/types/LanguageEnum.html'>eBay API documentation</a>",
    }),
  ),
  originalText: Schema.optionalKey(Schema.String.annotate({ description: 'Original text.' })),
  to: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The language to use for the translation of th einput text. For implementation help, refer to <a href='https://developer.ebay.com/devzone/rest/api-ref/translation/types/LanguageEnum.html'>eBay API documentation</a>",
    }),
  ),
  translatedText: Schema.optionalKey(Schema.String.annotate({ description: 'Translated text.' })),
})

export type Translation = Schema.Schema.Type<typeof TranslationSchema>

export const TranslateResponseSchema = Schema.Struct({
  translations: Schema.optionalKey(
    Schema.Array(TranslationSchema).annotate({ description: 'The list of translations.' }),
  ),
})

export type TranslateResponse = Schema.Schema.Type<typeof TranslateResponseSchema>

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

export const postTranslateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TranslateRequestSchema),
  response: Schema.toStandardSchemaV1(TranslateResponseSchema),
})
