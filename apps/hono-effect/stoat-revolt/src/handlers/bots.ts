import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  IdSchema,
  DataCreateBotSchema,
  InviteBotDestinationSchema,
  DataEditBotSchema,
} from '../components'

export const botsHandler = new Hono()
  .post(
    '/bots/create',
    sValidator('json', Schema.toStandardSchemaV1(DataCreateBotSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bots/:target/invite',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bots/:target/invite',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          permissions: Schema.optionalKey(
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
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(InviteBotDestinationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bots/:bot_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ bot_id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bots/:bot_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ bot_id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/bots/:bot_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ bot_id: IdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(DataEditBotSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/bots/@me', (c) => { throw new Error('Not implemented') })
  .get(
    '/bots/:bot_id/discover',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ bot_id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bots/:bot_id/discover',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ bot_id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bots/:bot_id/discover',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ bot_id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
