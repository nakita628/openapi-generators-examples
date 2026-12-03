import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const groupsHandler = new Hono()
  .get(
    '/groups',
    sValidator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        latitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        longitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        distance: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(150),
          )
          .default(100)
          .exactOptional(),
        country: z.string().exactOptional(),
        region: z.string().exactOptional(),
        postal_code: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/groups/multiple', sValidator('query', z.object({ group_ids: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/groups/subscribe',
    sValidator(
      'form',
      z.object({
        group_ids: z
          .string()
          .meta({ description: 'A comma separated list of the IDs of the groups to join.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/groups/:group_id', sValidator('param', z.object({ group_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/groups/:group_id/answers',
    sValidator('param', z.object({ group_id: z.string() })),
    sValidator('json', z.record(z.string(), z.string())),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/:group_id/contact',
    sValidator('param', z.object({ group_id: z.string() })),
    sValidator(
      'form',
      z.object({
        message: z.string().meta({ description: 'The body of the message.' }),
        subject: z.string().meta({ description: 'The subject of the message.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/:group_id/unsubscribe',
    sValidator('param', z.object({ group_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
