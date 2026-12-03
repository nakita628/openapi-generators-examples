import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { AbuseTicketCreateSchema } from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/abuse/tickets',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(
            Schema.Literals([
              'A_RECORD',
              'CHILD_ABUSE',
              'CONTENT',
              'FRAUD_WIRE',
              'IP_BLOCK',
              'MALWARE',
              'NETWORK_ABUSE',
              'PHISHING',
              'SPAM',
            ]),
          ),
          closed: Schema.String.check(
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
          sourceDomainOrIp: Schema.optionalKey(Schema.String),
          target: Schema.optionalKey(Schema.String),
          createdStart: Schema.optionalKey(Schema.String),
          createdEnd: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/abuse/tickets',
    sValidator('json', Schema.toStandardSchemaV1(AbuseTicketCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/abuse/tickets/:ticketId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ ticketId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
