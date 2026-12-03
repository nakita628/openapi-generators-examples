import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const ServiceErrorSchema = Schema.StructWithRest(
  Schema.Struct({
    errorCode: Schema.optionalKey(
      Schema.String.annotate({ description: 'The error code mapped to the error message.' }),
    ),
    errorType: Schema.optionalKey(
      Schema.String.annotate({ description: 'The category of the error.' }),
    ),
    message: Schema.optionalKey(
      Schema.String.annotate({ description: 'A short explanation of the issue.' }),
    ),
    pspReference: Schema.optionalKey(
      Schema.String.annotate({ description: 'The PSP reference of the payment.' }),
    ),
    status: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'The HTTP response status.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['errorCode', 'errorType', 'message', 'pspReference', 'status'].includes(key),
    ),
  ),
)

export type ServiceError = Schema.Schema.Type<typeof ServiceErrorSchema>

export const SubjectErasureByPspReferenceRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    forceErasure: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Set this to **true** if you want to delete shopper-related data, even if the shopper has an existing recurring transaction. This only deletes the shopper-related data for the specific payment, but does not cancel the existing recurring transaction.',
      }),
    ),
    merchantAccount: Schema.optionalKey(
      Schema.String.annotate({ description: 'Your merchant account' }),
    ),
    pspReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The PSP reference of the payment. We will delete all shopper-related data for this payment.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['forceErasure', 'merchantAccount', 'pspReference'].includes(key),
    ),
  ),
)

export type SubjectErasureByPspReferenceRequest = Schema.Schema.Type<
  typeof SubjectErasureByPspReferenceRequestSchema
>

export const SubjectErasureResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    result: Schema.optionalKey(
      Schema.Literals([
        'ACTIVE_RECURRING_TOKEN_EXISTS',
        'ALREADY_PROCESSED',
        'PAYMENT_NOT_FOUND',
        'SUCCESS',
      ]).annotate({ description: 'The result of this operation.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['result'].includes(key))))

export type SubjectErasureResponse = Schema.Schema.Type<typeof SubjectErasureResponseSchema>

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }

export const postRequestSubjectErasureHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SubjectErasureByPspReferenceRequestSchema),
  response: Schema.toStandardSchemaV1(SubjectErasureResponseSchema),
})
