import { Type, type Static } from 'typebox'

export const ServiceErrorSchema = Type.Object(
  {
    errorCode: Type.Optional(
      Type.String({ description: 'The error code mapped to the error message.' }),
    ),
    errorType: Type.Optional(Type.String({ description: 'The category of the error.' })),
    message: Type.Optional(Type.String({ description: 'A short explanation of the issue.' })),
    pspReference: Type.Optional(Type.String({ description: 'The PSP reference of the payment.' })),
    status: Type.Optional(Type.Integer({ description: 'The HTTP response status.' })),
  },
  { ref: 'ServiceError', additionalProperties: false },
)

export type ServiceError = Static<typeof ServiceErrorSchema>

export const SubjectErasureByPspReferenceRequestSchema = Type.Object(
  {
    forceErasure: Type.Optional(
      Type.Boolean({
        description:
          'Set this to **true** if you want to delete shopper-related data, even if the shopper has an existing recurring transaction. This only deletes the shopper-related data for the specific payment, but does not cancel the existing recurring transaction.',
      }),
    ),
    merchantAccount: Type.Optional(Type.String({ description: 'Your merchant account' })),
    pspReference: Type.Optional(
      Type.String({
        description:
          'The PSP reference of the payment. We will delete all shopper-related data for this payment.',
      }),
    ),
  },
  { ref: 'SubjectErasureByPspReferenceRequest', additionalProperties: false },
)

export type SubjectErasureByPspReferenceRequest = Static<
  typeof SubjectErasureByPspReferenceRequestSchema
>

export const SubjectErasureResponseSchema = Type.Object(
  {
    result: Type.Optional(
      Type.Union(
        [
          Type.Literal('ACTIVE_RECURRING_TOKEN_EXISTS'),
          Type.Literal('ALREADY_PROCESSED'),
          Type.Literal('PAYMENT_NOT_FOUND'),
          Type.Literal('SUCCESS'),
        ],
        { description: 'The result of this operation.' },
      ),
    ),
  },
  { ref: 'SubjectErasureResponse', additionalProperties: false },
)

export type SubjectErasureResponse = Static<typeof SubjectErasureResponseSchema>

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
