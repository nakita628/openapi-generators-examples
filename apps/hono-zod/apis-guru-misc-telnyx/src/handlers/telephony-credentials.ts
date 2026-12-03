import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  TelephonyCredentialCreateRequestSchema,
  TelephonyCredentialUpdateRequestSchema,
} from '../components'

export const telephonyCredentialsHandler = new Hono()
  .get(
    '/telephony_credentials',
    sValidator(
      'query',
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        'filter[tag]': z.string().exactOptional(),
        'filter[name]': z.string().exactOptional(),
        'filter[status]': z.string().exactOptional(),
        'filter[resource_id]': z.string().exactOptional(),
        'filter[sip_username]': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/telephony_credentials',
    sValidator('json', TelephonyCredentialCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/telephony_credentials/tags',
    sValidator(
      'query',
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/telephony_credentials/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/telephony_credentials/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/telephony_credentials/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', TelephonyCredentialUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/telephony_credentials/:id/actions/:action',
    sValidator('param', z.object({ id: z.string(), action: z.enum(['activate', 'deactivate']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/telephony_credentials/:id/token',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
