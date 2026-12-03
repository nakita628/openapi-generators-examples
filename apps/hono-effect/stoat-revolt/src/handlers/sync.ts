import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { OptionsFetchSettingsSchema } from '../components'

export const syncHandler = new Hono()
  .post(
    '/sync/settings/fetch',
    sValidator('json', Schema.toStandardSchemaV1(OptionsFetchSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sync/settings/set',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                ),
              ),
            ).annotate({
              description: 'Timestamp of settings change.\n\nUsed to avoid feedback loops.',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sync/unreads', (c) => { throw new Error('Not implemented') })
