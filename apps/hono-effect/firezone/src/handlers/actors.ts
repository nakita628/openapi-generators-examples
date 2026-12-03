import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  ClientTokenRequestSchema,
  ActorUpdateRequestSchema,
  ActorCreateRequestSchema,
} from '../components'

export const actorsHandler = new Hono()
  .get(
    '/actors/:actor_id/external_identities',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ actor_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          page_cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actors/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/actors/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ActorUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/actors/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/actors/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ActorUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actors/:actor_id/client_tokens',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ actor_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          page_cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/actors/:actor_id/client_tokens',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ actor_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ClientTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/actors/:actor_id/client_tokens',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ actor_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actors/:actor_id/client_tokens/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ actor_id: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/actors/:actor_id/client_tokens/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ actor_id: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actors/:actor_id/external_identities/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ actor_id: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/actors/:actor_id/external_identities/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ actor_id: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actors',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          page_cursor: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/actors',
    sValidator('json', Schema.toStandardSchemaV1(ActorCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
