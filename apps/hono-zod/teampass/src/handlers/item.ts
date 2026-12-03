import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ItemCreateBodySchema, ItemUpdateBodySchema } from '../components'

export const itemHandler = new Hono()
  .get(
    '/item/get',
    sValidator(
      'query',
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        label: z.string().exactOptional(),
        description: z.string().exactOptional(),
        like: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(500),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/item/inFolders',
    sValidator(
      'query',
      z.object({
        folders: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(500),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/item/findByUrl', sValidator('query', z.object({ url: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/item/getOtp',
    sValidator(
      'query',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/item/changes',
    sValidator(
      'query',
      z.object({
        since: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        ),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(200)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/item/allTags', (c) => { throw new Error('Not implemented') })
  .post(
    '/item/create',
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .regex(/^[!-~]+$/)
          .min(1)
          .max(128)
          .exactOptional(),
      }),
    ),
    sValidator('json', ItemCreateBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/item/update', sValidator('json', ItemUpdateBodySchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/item/delete',
    sValidator(
      'query',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        ),
        revision: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(4294967295),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .regex(/^[!-~]+$/)
          .min(1)
          .max(128)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
