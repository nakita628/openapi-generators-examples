import { Type, type Static } from 'typebox'

export const CodeSchema = Type.String({
  ref: 'code',
  description: 'The standardized product code in UPC/EAN format.',
})

export type Code = Static<typeof CodeSchema>

export const ErrorSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({ description: 'The provided code.', examples: ['329576019311'] }),
    ),
    codeType: Type.Optional(
      Type.Any({ description: 'The type of code provided.', examples: [null] }),
    ),
    error: Type.String({
      description: 'A human readable error message.',
      examples: ['The provided code is not in a recognized format.'],
    }),
  },
  { ref: 'error' },
)

export type Error = Static<typeof ErrorSchema>

export const ApiKeyAuthSecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }
