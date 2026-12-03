import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { LogRestApiPostSchema } from '../components'

export const logHandler = new Hono()
  .get('/log/', (c) => { throw new Error('Not implemented') })
  .post('/log/', sValidator('json', LogRestApiPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/log/:pk',
    sValidator(
      'param',
      v.object({
        pk: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
