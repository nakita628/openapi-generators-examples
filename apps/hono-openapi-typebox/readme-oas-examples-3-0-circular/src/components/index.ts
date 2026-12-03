import { Type, type Static } from 'typebox'

export const ErrorMessageSchema = Type.Cyclic(
  {
    ErrorMessageSchema: Type.Object(
      {
        statusCode: Type.Optional(Type.Integer()),
        error: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        inner: Type.Optional(Type.Ref('ErrorMessageSchema')),
        canBeRetried: Type.Optional(
          Type.Union([Type.Literal('Unknown'), Type.Literal('Yes'), Type.Literal('No')]),
        ),
        detailedErrorCode: Type.Optional(Type.Integer()),
      },
      { additionalProperties: false },
    ),
  },
  'ErrorMessageSchema',
  { ref: 'ErrorMessage' },
)

export type ErrorMessage = Static<typeof ErrorMessageSchema>
