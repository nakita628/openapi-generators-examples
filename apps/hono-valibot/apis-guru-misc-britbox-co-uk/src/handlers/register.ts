import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { RegistrationRequestSchema } from '../components'

export const registerHandler = new Hono().post(
  '/register',
  sValidator(
    'query',
    v.partial(
      v.object({
        ff: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
        ),
        lang: v.string(),
      }),
    ),
  ),
  sValidator('json', RegistrationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
