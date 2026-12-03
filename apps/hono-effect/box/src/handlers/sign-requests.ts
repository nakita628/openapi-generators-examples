import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { SignRequestCancelRequestSchema, SignRequestCreateRequestSchema } from '../components'

export const signRequestsHandler = new Hono()
  .post(
    '/sign_requests/:sign_request_id/cancel',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sign_request_id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SignRequestCancelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sign_requests/:sign_request_id/resend',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sign_request_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sign_requests/:sign_request_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sign_request_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sign_requests',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marker: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isLessThanOrEqualToBigInt(1000n),
            ),
          ),
          senders: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          shared_requests: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sign_requests',
    sValidator('json', Schema.toStandardSchemaV1(SignRequestCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
