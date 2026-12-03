import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SigninSchema } from '../components'

export const signinHandler = new Hono()
  .post('/signin', sValidator('json', SigninSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/signin/:signinId',
    sValidator(
      'param',
      z.object({
        signinId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/signin/:signinId',
    sValidator(
      'param',
      z.object({
        signinId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator('json', SigninSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/signin/:signinId',
    sValidator(
      'param',
      z.object({
        signinId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
