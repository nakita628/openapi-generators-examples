import * as z from 'zod'

export const ErrorParameterSchema = z
  .object({
    name: z.string().meta({ description: 'The object of the error.' }).exactOptional(),
    value: z.string().meta({ description: 'The value of the object.' }).exactOptional(),
  })
  .meta({ ref: 'ErrorParameter' })

export type ErrorParameter = z.infer<typeof ErrorParameterSchema>

export const ErrorSchema = z
  .object({
    category: z.string().meta({ description: 'Identifies the type of erro.' }).exactOptional(),
    domain: z
      .string()
      .meta({
        description:
          'Name for the primary system where the error occurred. This is relevant for application errors.',
      })
      .exactOptional(),
    errorId: z
      .int32()
      .meta({ description: 'A unique number to identify the error.' })
      .exactOptional(),
    inputRefIds: z
      .array(z.string())
      .meta({ description: 'An array of request elements most closely associated to the error.' })
      .exactOptional(),
    longMessage: z
      .string()
      .meta({ description: 'A more detailed explanation of the error.' })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          "Information on how to correct the problem, in the end user's terms and language where applicable.",
      })
      .exactOptional(),
    outputRefIds: z
      .array(z.string())
      .meta({ description: 'An array of request elements most closely associated to the error.' })
      .exactOptional(),
    parameters: z
      .array(ErrorParameterSchema)
      .meta({
        description:
          'An array of name/value pairs that describe details the error condition. These are useful when multiple errors are returned.',
      })
      .exactOptional(),
    subdomain: z
      .string()
      .meta({
        description:
          'Further helps indicate which subsystem the error is coming from. System subcategories include: Initialization, Serialization, Security, Monitoring, Rate Limiting, etc.',
      })
      .exactOptional(),
  })
  .meta({ description: 'This type defines the fields that can be returned in an error.' })
  .meta({ ref: 'Error' })

export type Error = z.infer<typeof ErrorSchema>

export const TranslateRequestSchema = z
  .object({
    from: z
      .string()
      .meta({
        description:
          "The language of the input text. For implementation help, refer to <a href='https://developer.ebay.com/devzone/rest/api-ref/translation/types/LanguageEnum.html'>eBay API documentation</a>",
      })
      .exactOptional(),
    text: z.array(z.string()).meta({ description: 'The input text.' }).exactOptional(),
    to: z
      .string()
      .meta({
        description:
          "The language to use for the translation of th einput text. For implementation help, refer to <a href='https://developer.ebay.com/devzone/rest/api-ref/translation/types/LanguageEnum.html'>eBay API documentation</a>",
      })
      .exactOptional(),
    translationContext: z
      .string()
      .meta({
        description:
          "The context of the translation. For implementation help, refer to <a href='https://developer.ebay.com/devzone/rest/api-ref/translation/types/TranslationContextEnum.html'>eBay API documentation</a>",
      })
      .exactOptional(),
  })
  .meta({ ref: 'TranslateRequest' })

export type TranslateRequest = z.infer<typeof TranslateRequestSchema>

export const TranslationSchema = z
  .object({
    from: z
      .string()
      .meta({
        description:
          "The language of the input text. For implementation help, refer to <a href='https://developer.ebay.com/devzone/rest/api-ref/translation/types/LanguageEnum.html'>eBay API documentation</a>",
      })
      .exactOptional(),
    originalText: z.string().meta({ description: 'Original text.' }).exactOptional(),
    to: z
      .string()
      .meta({
        description:
          "The language to use for the translation of th einput text. For implementation help, refer to <a href='https://developer.ebay.com/devzone/rest/api-ref/translation/types/LanguageEnum.html'>eBay API documentation</a>",
      })
      .exactOptional(),
    translatedText: z.string().meta({ description: 'Translated text.' }).exactOptional(),
  })
  .meta({ ref: 'Translation' })

export type Translation = z.infer<typeof TranslationSchema>

export const TranslateResponseSchema = z
  .object({
    translations: z
      .array(TranslationSchema)
      .meta({ description: 'The list of translations.' })
      .exactOptional(),
  })
  .meta({ ref: 'TranslateResponse' })

export type TranslateResponse = z.infer<typeof TranslateResponseSchema>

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
