import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { WebauthnCreateBodySchema, WebauthnAssertBodySchema } from '../components'

export const webauthnHandler = new Hono()
  .post('/webauthn/create', sValidator('json', WebauthnCreateBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/webauthn/list',
    sValidator(
      'query',
      z.object({
        rp_id: z.string().exactOptional(),
        item_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/webauthn/assert', sValidator('json', WebauthnAssertBodySchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/webauthn/delete',
    sValidator(
      'query',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
