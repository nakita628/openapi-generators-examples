import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const botStorageHandler = new Hono()
  .get('/bot_storage', (c) => { throw new Error('Not implemented') })
  .put(
    '/bot_storage',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storage: Schema.Record(Schema.String, Schema.String).annotate({
            description:
              "A JSON-encoded dictionary mapping string keys to string values\nthat will be added to the bot's storage.\n\nIf the bot's storage already has a specific key, then the value\nstored for that key will be updated for the new value.\n",
            jsonSchemaExamples: [{ foo: 'bar' }],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bot_storage',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          keys: Schema.optionalKey(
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
            ).annotate({
              description:
                "A JSON-encoded list of keys to delete from the bot's storage.\n\nIf not provided, then all data that's stored for the bot is\ndeleted.\n",
              jsonSchemaExamples: [['foo']],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
