import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const stromkontoHandler = new Hono()
  .get(
    '/stromkonto/balances',
    sValidator('query', z.object({ account: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stromkonto/choices',
    sValidator('query', z.object({ account: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stromkonto/login',
    sValidator('json', z.object({ email: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stromkonto/prepareTransaction',
    sValidator(
      'json',
      z.object({
        account: z
          .string()
          .meta({ description: 'Stromkonto account address of sender' })
          .exactOptional(),
        signature: z
          .string()
          .meta({
            description:
              'Signature per Stromkonto setting (might be simple email confirmation link)',
          })
          .exactOptional(),
        to: z
          .string()
          .meta({ description: 'Stromkonto account address of reciever' })
          .exactOptional(),
        value: z
          .int()
          .meta({
            description: 'Amount to transfer (in Watthours for electricity, or pcs for trees)',
          })
          .exactOptional(),
        variation: z.enum(['gsb', 'erzeugung', 'eigenstrom', 'co2', 'baeume']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stromkonto/register',
    sValidator(
      'json',
      z.object({
        email: z.string().exactOptional(),
        first_name: z.string().exactOptional(),
        last_name: z.string().exactOptional(),
        zipcode: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
