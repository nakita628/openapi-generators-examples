import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { JsonObjectSchema } from '../components'

export const entitiesHandler = new Hono()
  .get(
    '/entities',
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        filter: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        after: z.string().min(1).exactOptional(),
        order: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/entities/by-uid/:uid', sValidator('param', z.object({ uid: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/entities/by-uid/:uid', sValidator('param', z.object({ uid: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/entities/by-name/:kind/:namespace/:name',
    sValidator('param', z.object({ kind: z.string(), namespace: z.string(), name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entities/by-name/:kind/:namespace/:name/ancestry',
    sValidator('param', z.object({ kind: z.string(), namespace: z.string(), name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/entities/by-refs',
    sValidator(
      'query',
      z.object({
        filter: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        entityRefs: z.array(z.string()),
        fields: z.array(z.string()).exactOptional(),
        query: JsonObjectSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entities/by-query',
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        orderField: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ description: 'A two-item tuple of [field, order].' })),
          )
          .exactOptional(),
        cursor: z.string().min(1).exactOptional(),
        filter: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        totalItems: z.enum(['include', 'exclude']).exactOptional(),
        fullTextFilterTerm: z.string().exactOptional(),
        fullTextFilterFields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/entities/by-query',
    sValidator(
      'json',
      z.object({
        cursor: z.string().exactOptional(),
        limit: z.number().exactOptional(),
        offset: z.number().exactOptional(),
        orderBy: z
          .array(z.object({ field: z.string(), order: z.enum(['asc', 'desc']) }))
          .exactOptional(),
        fullTextFilter: z
          .object({ term: z.string().exactOptional(), fields: z.array(z.string()).exactOptional() })
          .exactOptional(),
        fields: z.array(z.string()).exactOptional(),
        totalItems: z
          .enum(['include', 'exclude'])
          .meta({
            description:
              "Controls whether the response's `totalItems` field is\ncomputed. Pass `exclude` to skip the count when the caller\ndoesn't need it. Defaults to `include`.\n",
          })
          .exactOptional(),
        query: JsonObjectSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
