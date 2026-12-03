import { t } from 'elysia'

export const ErrorParameterSchema = t.Object({
  name: t.Optional(t.String({ description: 'The object of the error.' })),
  value: t.Optional(t.String({ description: 'The value of the object.' })),
})

export const ErrorSchema = t.Object(
  {
    category: t.Optional(t.String({ description: 'Identifies the type of erro.' })),
    domain: t.Optional(
      t.String({
        description:
          'Name for the primary system where the error occurred. This is relevant for application errors.',
      }),
    ),
    errorId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'A unique number to identify the error.',
      }),
    ),
    inputRefIds: t.Optional(
      t.Array(t.String(), {
        description: 'An array of request elements most closely associated to the error.',
      }),
    ),
    longMessage: t.Optional(t.String({ description: 'A more detailed explanation of the error.' })),
    message: t.Optional(
      t.String({
        description:
          "Information on how to correct the problem, in the end user's terms and language where applicable.",
      }),
    ),
    outputRefIds: t.Optional(
      t.Array(t.String(), {
        description: 'An array of request elements most closely associated to the error.',
      }),
    ),
    parameters: t.Optional(
      t.Array(ErrorParameterSchema, {
        description:
          'An array of name/value pairs that describe details the error condition. These are useful when multiple errors are returned.',
      }),
    ),
    subdomain: t.Optional(
      t.String({
        description:
          'Further helps indicate which subsystem the error is coming from. System subcategories include: Initialization, Serialization, Security, Monitoring, Rate Limiting, etc.',
      }),
    ),
  },
  { description: 'This type defines the fields that can be returned in an error.' },
)

export const TranslateRequestSchema = t.Object({
  from: t.Optional(
    t.String({
      description:
        "The language of the input text. For implementation help, refer to <a href='https://developer.ebay.com/devzone/rest/api-ref/translation/types/LanguageEnum.html'>eBay API documentation</a>",
    }),
  ),
  text: t.Optional(t.Array(t.String(), { description: 'The input text.' })),
  to: t.Optional(
    t.String({
      description:
        "The language to use for the translation of th einput text. For implementation help, refer to <a href='https://developer.ebay.com/devzone/rest/api-ref/translation/types/LanguageEnum.html'>eBay API documentation</a>",
    }),
  ),
  translationContext: t.Optional(
    t.String({
      description:
        "The context of the translation. For implementation help, refer to <a href='https://developer.ebay.com/devzone/rest/api-ref/translation/types/TranslationContextEnum.html'>eBay API documentation</a>",
    }),
  ),
})

export const TranslationSchema = t.Object({
  from: t.Optional(
    t.String({
      description:
        "The language of the input text. For implementation help, refer to <a href='https://developer.ebay.com/devzone/rest/api-ref/translation/types/LanguageEnum.html'>eBay API documentation</a>",
    }),
  ),
  originalText: t.Optional(t.String({ description: 'Original text.' })),
  to: t.Optional(
    t.String({
      description:
        "The language to use for the translation of th einput text. For implementation help, refer to <a href='https://developer.ebay.com/devzone/rest/api-ref/translation/types/LanguageEnum.html'>eBay API documentation</a>",
    }),
  ),
  translatedText: t.Optional(t.String({ description: 'Translated text.' })),
})

export const TranslateResponseSchema = t.Object({
  translations: t.Optional(
    t.Array(TranslationSchema, { description: 'The list of translations.' }),
  ),
})
