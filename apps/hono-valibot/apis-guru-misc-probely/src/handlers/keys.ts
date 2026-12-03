import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { APIKeySchema, IdSchema } from '../components'

export const keysHandler = new Hono()
  .get(
    '/keys/',
    sValidator(
      'query',
      v.object({
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        length: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        ordering: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-changed'] }))),
        search: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/keys/', sValidator('json', APIKeySchema), (c) => { throw new Error('Not implemented') })
  .get('/keys/:id/', sValidator('param', v.object({ id: IdSchema })), (c) => { throw new Error('Not implemented') })
  .delete('/keys/:id/', sValidator('param', v.object({ id: IdSchema })), (c) => { throw new Error('Not implemented') })
