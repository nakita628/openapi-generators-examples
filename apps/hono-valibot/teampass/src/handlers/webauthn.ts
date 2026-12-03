import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { WebauthnCreateBodySchema, WebauthnAssertBodySchema } from '../components'

export const webauthnHandler = new Hono()
  .post('/webauthn/create', sValidator('json', WebauthnCreateBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/webauthn/list',
    sValidator(
      'query',
      v.partial(
        v.object({
          rp_id: v.string(),
          item_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/webauthn/assert', sValidator('json', WebauthnAssertBodySchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/webauthn/delete',
    sValidator(
      'query',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
