import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  PlayerCreationPayloadSchema,
  PlayerUpdatePayloadSchema,
  PlayersUploadLogoPayloadSchema,
} from '../components'

export const playersHandler = new Hono()
  .get(
    '/players',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sortBy: Schema.optionalKey(Schema.Literals(['createdAt', 'updatedAt'])),
          sortOrder: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          currentPage: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/players',
    sValidator('json', Schema.toStandardSchemaV1(PlayerCreationPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/players/:playerId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ playerId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/players/:playerId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ playerId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/players/:playerId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ playerId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PlayerUpdatePayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/players/:playerId/logo',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ playerId: Schema.String }))),
    sValidator('form', Schema.toStandardSchemaV1(PlayersUploadLogoPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/players/:playerId/logo',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ playerId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
