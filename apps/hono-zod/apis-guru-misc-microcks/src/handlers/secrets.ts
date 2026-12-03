import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SecretSchema } from '../components'

export const secretsHandler = new Hono()
  .get(
    '/secrets',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/secrets', sValidator('json', SecretSchema), (c) => { throw new Error('Not implemented') })
  .get('/secrets/count', (c) => { throw new Error('Not implemented') })
  .get('/secrets/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put('/secrets/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/secrets/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
