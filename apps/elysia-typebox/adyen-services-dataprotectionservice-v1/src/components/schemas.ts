import { t } from 'elysia'

export const ServiceErrorSchema = t.Object(
  {
    errorCode: t.Optional(t.String({ description: 'The error code mapped to the error message.' })),
    errorType: t.Optional(t.String({ description: 'The category of the error.' })),
    message: t.Optional(t.String({ description: 'A short explanation of the issue.' })),
    pspReference: t.Optional(t.String({ description: 'The PSP reference of the payment.' })),
    status: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The HTTP response status.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const SubjectErasureByPspReferenceRequestSchema = t.Object(
  {
    forceErasure: t.Optional(
      t.Boolean({
        description:
          'Set this to **true** if you want to delete shopper-related data, even if the shopper has an existing recurring transaction. This only deletes the shopper-related data for the specific payment, but does not cancel the existing recurring transaction.',
      }),
    ),
    merchantAccount: t.Optional(t.String({ description: 'Your merchant account' })),
    pspReference: t.Optional(
      t.String({
        description:
          'The PSP reference of the payment. We will delete all shopper-related data for this payment.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const SubjectErasureResponseSchema = t.Object(
  {
    result: t.Optional(
      t.UnionEnum(
        ['ACTIVE_RECURRING_TOKEN_EXISTS', 'ALREADY_PROCESSED', 'PAYMENT_NOT_FOUND', 'SUCCESS'],
        { description: 'The result of this operation.', default: undefined },
      ),
    ),
  },
  { additionalProperties: false },
)
