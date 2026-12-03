import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { OperationStatusSchema } from '../components'

export const resendEmailConfirmationHandler = new Hono().post(
  '/resend-email-confirmation',
  describeRoute({
    operationId: 'sendEmailConfirmation',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                (() => {
                  const M0 = OperationStatusSchema
                  const M1 = Schema.Struct({
                    status: Schema.Literals(['success', 'already_confirmed']).pipe(
                      Schema.withDecodingDefault(Effect.succeed('success')),
                    ),
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            ),
          },
        },
        description:
          'When confirmation email is sent, status is `success`, or `already_confirmed` when user has already confirmed their email address.',
      },
    },
    summary: 'Sends email confirmation email for current user',
    tags: ['User'],
  }),
  (c) => { throw new Error('Not implemented') },
)
