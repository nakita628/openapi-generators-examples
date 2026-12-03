import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const modelsHandler = new Hono()
  .get('/models', (c) => { throw new Error('Not implemented') })
  .get(
    '/models/:model',
    sValidator(
      'param',
      v.object({ model: v.pipe(v.string(), v.metadata({ examples: ['text-davinci-001'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/models/:model',
    sValidator(
      'param',
      v.object({
        model: v.pipe(
          v.string(),
          v.metadata({ examples: ['curie:ft-acmeco-2021-03-03-21-44-20'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
