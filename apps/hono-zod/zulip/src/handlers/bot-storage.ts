import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const botStorageHandler = new Hono()
  .get('/bot_storage', (c) => { throw new Error('Not implemented') })
  .put(
    '/bot_storage',
    sValidator(
      'form',
      z.object({
        storage: z
          .record(z.string(), z.string())
          .meta({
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
    sValidator(
      'form',
      z.object({
        keys: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              "A JSON-encoded list of keys to delete from the bot's storage.\n\nIf not provided, then all data that's stored for the bot is\ndeleted.\n",
            examples: [['foo']],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
