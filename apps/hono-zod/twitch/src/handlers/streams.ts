import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateStreamMarkerBodySchema } from '../components'

export const streamsHandler = new Hono()
  .get('/streams/key', sValidator('query', z.object({ broadcaster_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/streams',
    sValidator(
      'query',
      z.object({
        user_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        user_login: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        game_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        type: z.enum(['all', 'live']).exactOptional(),
        language: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        before: z.string().exactOptional(),
        after: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/streams/followed',
    sValidator(
      'query',
      z.object({
        user_id: z.string(),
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
    '/streams/markers',
    sValidator(
      'query',
      z.object({
        user_id: z.string().exactOptional(),
        video_id: z.string().exactOptional(),
        first: z.string().exactOptional(),
        before: z.string().exactOptional(),
        after: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/streams/markers', sValidator('json', CreateStreamMarkerBodySchema), (c) => { throw new Error('Not implemented') })
  .get('/streams/tags', sValidator('query', z.object({ broadcaster_id: z.string() })), (c) => { throw new Error('Not implemented') })
