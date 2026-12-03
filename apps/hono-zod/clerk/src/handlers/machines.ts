import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const machinesHandler = new Hono()
  .get(
    '/machines',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(10)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        query: z.string().exactOptional(),
        order_by: z.string().default('-created_at').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/machines',
    sValidator(
      'json',
      z.object({
        name: z.string().min(1).max(255).meta({ description: 'The name of the machine' }),
        scoped_machines: z
          .array(z.string())
          .max(150)
          .meta({
            description:
              'Array of machine IDs that this machine will have access to. Maximum of 150 scopes per machine.',
          })
          .exactOptional(),
        default_token_ttl: z
          .int()
          .min(1)
          .max(315360000)
          .default(3600)
          .meta({
            description:
              'The default time-to-live (TTL) in seconds for tokens created by this machine. Must be at least 1 second.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/machines/:machine_id',
    sValidator('param', z.object({ machine_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/machines/:machine_id',
    sValidator('param', z.object({ machine_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/machines/:machine_id',
    sValidator('param', z.object({ machine_id: z.string() })),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'The name of the machine' })
          .exactOptional(),
        default_token_ttl: z
          .int()
          .min(1)
          .max(315360000)
          .meta({
            description:
              'The default time-to-live (TTL) in seconds for tokens created by this machine. Must be at least 1 second.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/machines/:machine_id/secret_key',
    sValidator('param', z.object({ machine_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/machines/:machine_id/secret_key/rotate',
    sValidator('param', z.object({ machine_id: z.string() })),
    sValidator(
      'json',
      z.object({
        previous_token_ttl: z
          .int()
          .min(0)
          .max(28800)
          .meta({
            description:
              'The time in seconds that the previous secret key will remain valid after rotation.\nThis ensures a graceful transition period for updating applications with the new secret key.\nSet to 0 to immediately expire the previous key. Maximum value is 8 hours (28800 seconds).',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/machines/:machine_id/scopes',
    sValidator('param', z.object({ machine_id: z.string() })),
    sValidator(
      'json',
      z.object({
        to_machine_id: z
          .string()
          .meta({
            description: 'The ID of the machine that will be scoped to the current machine',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/machines/:machine_id/scopes/:other_machine_id',
    sValidator('param', z.object({ machine_id: z.string(), other_machine_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
