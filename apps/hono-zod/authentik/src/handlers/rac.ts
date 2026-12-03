import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ConnectionTokenRequestSchema, PatchedConnectionTokenRequestSchema } from '../components'

export const racHandler = new Hono()
  .get(
    '/rac/connection_tokens/',
    sValidator(
      'query',
      z.object({
        device: z.uuid().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        provider: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        session__user: z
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
  .get(
    '/rac/connection_tokens/:connection_token_uuid/',
    sValidator('param', z.object({ connection_token_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rac/connection_tokens/:connection_token_uuid/',
    sValidator('param', z.object({ connection_token_uuid: z.uuid() })),
    sValidator('json', ConnectionTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rac/connection_tokens/:connection_token_uuid/',
    sValidator('param', z.object({ connection_token_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/rac/connection_tokens/:connection_token_uuid/',
    sValidator('param', z.object({ connection_token_uuid: z.uuid() })),
    sValidator('json', PatchedConnectionTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rac/connection_tokens/:connection_token_uuid/used_by/',
    sValidator('param', z.object({ connection_token_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rac/devices/',
    sValidator(
      'query',
      z.object({
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        provider: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
