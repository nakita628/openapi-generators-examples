import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const botStorageHandler = new Hono()
  .get('/bot_storage', (c) => { throw new Error('Not implemented') })
  .put(
    '/bot_storage',
    tbValidator(
      'form',
      Type.Object({
        storage: Type.Record(Type.String(), Type.String(), {
          description:
            "A JSON-encoded dictionary mapping string keys to string values\nthat will be added to the bot's storage.\n\nIf the bot's storage already has a specific key, then the value\nstored for that key will be updated for the new value.\n",
          examples: [{ foo: 'bar' }],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bot_storage',
    tbValidator(
      'form',
      Type.Object({
        keys: Type.Optional(
          Type.Array(Type.String(), {
            description:
              "A JSON-encoded list of keys to delete from the bot's storage.\n\nIf not provided, then all data that's stored for the bot is\ndeleted.\n",
            examples: [['foo']],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
