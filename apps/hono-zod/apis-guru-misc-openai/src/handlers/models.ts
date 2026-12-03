import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const modelsHandler = new Hono()
  .get('/models', (c) => { throw new Error('Not implemented') })
  .get(
    '/models/:model',
    sValidator('param', z.object({ model: z.string().meta({ examples: ['text-davinci-001'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/models/:model',
    sValidator(
      'param',
      z.object({ model: z.string().meta({ examples: ['curie:ft-acmeco-2021-03-03-21-44-20'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
