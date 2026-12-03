import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const as2PartnersHandler = new Hono()
  .get(
    '/as2_partners',
    sValidator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/as2_partners',
    sValidator(
      'form',
      z.object({
        as2_station_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Id of As2Station for this partner' }),
        name: z.string().meta({ description: 'AS2 Name' }),
        public_certificate: z.string(),
        server_certificate: z
          .string()
          .meta({ description: 'Remote server certificate security setting' })
          .exactOptional(),
        uri: z.string().meta({ description: 'URL base for AS2 responses' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/as2_partners/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/as2_partners/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/as2_partners/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'form',
      z.object({
        name: z.string().meta({ description: 'AS2 Name' }).exactOptional(),
        public_certificate: z.string().exactOptional(),
        server_certificate: z
          .string()
          .meta({ description: 'Remote server certificate security setting' })
          .exactOptional(),
        uri: z.string().meta({ description: 'URL base for AS2 responses' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
