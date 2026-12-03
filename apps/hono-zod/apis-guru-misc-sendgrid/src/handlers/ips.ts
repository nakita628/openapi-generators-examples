import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const ipsHandler = new Hono()
  .get(
    '/ips',
    sValidator(
      'query',
      z.object({
        ip: z.string().exactOptional(),
        exclude_whitelabels: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        subuser: z.string().exactOptional(),
        sort_by_direction: z.enum(['desc', 'asc']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ips',
    sValidator(
      'json',
      z
        .object({
          count: z.int().meta({ description: 'The amount of IPs to add to the account.' }),
          subusers: z
            .array(z.string())
            .meta({ description: 'Array of usernames to be assigned a send IP.' })
            .exactOptional(),
          warmup: z
            .boolean()
            .default(false)
            .meta({ description: 'Whether or not to warmup the IPs being added.' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              count: 90323478,
              subusers: ['subuser1', 'subuser2'],
              user_can_send: true,
              warmup: true,
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ips/assigned', (c) => { throw new Error('Not implemented') })
  .get('/ips/pools', (c) => { throw new Error('Not implemented') })
  .post(
    '/ips/pools',
    sValidator(
      'json',
      z
        .object({ name: z.string().max(64).meta({ description: 'The name of your new IP pool.' }) })
        .meta({ examples: [{ name: 'marketing' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ips/pools/:pool_name', sValidator('param', z.object({ pool_name: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/ips/pools/:pool_name',
    sValidator('param', z.object({ pool_name: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z
            .string()
            .max(64)
            .meta({ description: 'The new name for your IP pool.' })
            .exactOptional(),
        })
        .meta({ examples: [{ name: 'new_pool_name' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ips/pools/:pool_name',
    sValidator('param', z.object({ pool_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ips/pools/:pool_name/ips',
    sValidator('param', z.object({ pool_name: z.string() })),
    sValidator(
      'json',
      z
        .object({
          ip: z
            .string()
            .meta({ description: 'The IP address that you want to add to the named pool.' })
            .exactOptional(),
        })
        .meta({ examples: [{ ip: '0.0.0.0' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ips/pools/:pool_name/ips/:ip',
    sValidator('param', z.object({ pool_name: z.string(), ip: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ips/remaining', (c) => { throw new Error('Not implemented') })
  .get('/ips/warmup', (c) => { throw new Error('Not implemented') })
  .post(
    '/ips/warmup',
    sValidator(
      'json',
      z
        .object({
          ip: z
            .string()
            .meta({ description: 'The IP address that you want to begin warming up.' })
            .exactOptional(),
        })
        .meta({ examples: [{ ip: '0.0.0.0' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ips/warmup/:ip_address',
    sValidator('param', z.object({ ip_address: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ips/warmup/:ip_address',
    sValidator('param', z.object({ ip_address: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ips/:ip_address', sValidator('param', z.object({ ip_address: z.string() })), (c) => { throw new Error('Not implemented') })
