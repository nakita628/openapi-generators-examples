import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const dnsHandler = new Hono()
  .get('/dns/blocking', (c) => { throw new Error('Not implemented') })
  .post(
    '/dns/blocking',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            blocking: Schema.Boolean.pipe(
              Schema.withDecodingDefault(Effect.succeed(true)),
            ).annotate({ description: 'Blocking status', jsonSchemaExamples: [true] }),
          }).fields,
          ...Schema.Struct({
            timer: Schema.optionalKey(
              Schema.NullOr(Schema.Number).annotate({
                description: 'Remaining seconds until blocking mode is automatically changed',
                jsonSchemaExamples: [15],
              }),
            ),
          }).fields,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
