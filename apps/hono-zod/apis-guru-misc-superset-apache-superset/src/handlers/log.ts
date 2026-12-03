import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { LogRestApiPostSchema } from '../components'

export const logHandler = new Hono()
  .get('/log/', (c) => { throw new Error('Not implemented') })
  .post('/log/', sValidator('json', LogRestApiPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/log/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
