import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { UpdateUserExtensionsBodySchema } from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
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
          login: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ description: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/blocks',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          first: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          after: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/blocks',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target_user_id: Schema.String,
          source_context: Schema.optionalKey(Schema.Literals(['chat', 'whisper'])),
          reason: Schema.optionalKey(Schema.Literals(['harassment', 'spam', 'other'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/blocks',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ target_user_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/extensions/list', (c) => { throw new Error('Not implemented') })
  .get(
    '/users/extensions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/extensions',
    sValidator('json', Schema.toStandardSchemaV1(UpdateUserExtensionsBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
