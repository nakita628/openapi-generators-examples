import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { MonitorSchema } from '../components'

export const subusersHandler = new Hono()
  .get(
    '/subusers',
    sValidator(
      'query',
      z.object({
        username: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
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
  .post(
    '/subusers',
    sValidator(
      'json',
      z
        .object({
          email: z.email().meta({ description: 'The email address of the subuser.' }),
          ips: z
            .array(z.ipv4())
            .meta({ description: 'The IP addresses that should be assigned to this subuser.' }),
          password: z
            .string()
            .meta({
              description: 'The password this subuser will use when logging into SendGrid.',
            }),
          username: z.string().meta({ description: 'The username for this subuser.' }),
        })
        .meta({
          examples: [
            {
              email: 'John@example.com',
              ips: ['1.1.1.1', '2.2.2.2'],
              password: 'johns_password',
              username: 'John@example.com',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subusers/reputations',
    sValidator('query', z.object({ usernames: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subusers/stats',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        aggregated_by: z.enum(['day', 'week', 'month']).exactOptional(),
        subusers: z.string(),
        start_date: z.string(),
        end_date: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subusers/stats/monthly',
    sValidator(
      'query',
      z.object({
        date: z.string(),
        subuser: z.string().exactOptional(),
        sort_by_metric: z
          .enum([
            'blocks',
            'bounces',
            'clicks',
            'delivered',
            'opens',
            'requests',
            'unique_clicks',
            'unique_opens',
            'unsubscribes',
          ])
          .default('delivered')
          .exactOptional(),
        sort_by_direction: z.enum(['desc', 'asc']).default('desc').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(5)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subusers/stats/sums',
    sValidator(
      'query',
      z.object({
        sort_by_direction: z.enum(['desc', 'asc']).default('desc').exactOptional(),
        start_date: z.string(),
        end_date: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(5)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        aggregated_by: z.string().exactOptional(),
        sort_by_metric: z.string().default('delivered').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subusers/:subuser_name',
    sValidator('param', z.object({ subuser_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/subusers/:subuser_name',
    sValidator('param', z.object({ subuser_name: z.string() })),
    sValidator(
      'json',
      z
        .object({
          disabled: z
            .boolean()
            .meta({
              description:
                'Whether or not this subuser is disabled. True means disabled, False means enabled.',
            })
            .exactOptional(),
        })
        .meta({ examples: [{ disabled: false }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subusers/:subuser_name/ips',
    sValidator('param', z.object({ subuser_name: z.string() })),
    sValidator(
      'json',
      z
        .array(z.ipv4())
        .meta({
          description: 'The IP addresses you would like to assign to the subuser.',
          examples: [['127.0.0.1']],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subusers/:subuser_name/monitor',
    sValidator('param', z.object({ subuser_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subusers/:subuser_name/monitor',
    sValidator('param', z.object({ subuser_name: z.string() })),
    sValidator('json', MonitorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subusers/:subuser_name/monitor',
    sValidator('param', z.object({ subuser_name: z.string() })),
    sValidator('json', MonitorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subusers/:subuser_name/monitor',
    sValidator('param', z.object({ subuser_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subusers/:subuser_name/stats/monthly',
    sValidator('param', z.object({ subuser_name: z.string() })),
    sValidator(
      'query',
      z.object({
        date: z.string(),
        sort_by_metric: z.string().default('delivered').exactOptional(),
        sort_by_direction: z.enum(['desc', 'asc']).default('desc').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(5)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
