import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { StartCommercialBodySchema, ModifyChannelInformationBodySchema } from '../components'

export const channelsHandler = new Hono()
  .post('/channels/commercial', sValidator('json', StartCommercialBodySchema), (c) => { throw new Error('Not implemented') })
  .get('/channels/ads', sValidator('query', z.object({ broadcaster_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/channels/ads/schedule/snooze',
    sValidator('query', z.object({ broadcaster_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels',
    sValidator(
      'query',
      z.object({
        broadcaster_id: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/channels',
    sValidator('query', z.object({ broadcaster_id: z.string() })),
    sValidator('json', ModifyChannelInformationBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/editors',
    sValidator('query', z.object({ broadcaster_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/followed',
    sValidator(
      'query',
      z.object({
        user_id: z.string(),
        broadcaster_id: z.string().exactOptional(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/followers',
    sValidator(
      'query',
      z.object({
        user_id: z.string().exactOptional(),
        broadcaster_id: z.string(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/vips',
    sValidator(
      'query',
      z.object({
        user_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        broadcaster_id: z.string(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/vips',
    sValidator('query', z.object({ user_id: z.string(), broadcaster_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/vips',
    sValidator('query', z.object({ user_id: z.string(), broadcaster_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
