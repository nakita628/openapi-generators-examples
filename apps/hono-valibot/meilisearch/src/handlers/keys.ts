import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreateApiKeySchema, PatchApiKeySchema } from '../components'

export const keysHandler = new Hono()
  .get(
    '/keys',
    sValidator(
      'query',
      v.object({
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/keys', sValidator('json', CreateApiKeySchema), (c) => { throw new Error('Not implemented') })
  .get('/keys/:uidOrKey', sValidator('param', v.object({ uidOrKey: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/keys/:uidOrKey', sValidator('param', v.object({ uidOrKey: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/keys/:uidOrKey',
    sValidator('param', v.object({ uidOrKey: v.string() })),
    sValidator('json', PatchApiKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
