import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { JsonObjectSchema } from '../components'

export const entitiesHandler = new Hono()
  .get(
    '/entities',
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          filter: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          after: v.pipe(v.string(), v.minCodePoints(1)),
          order: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/entities/by-uid/:uid', sValidator('param', v.object({ uid: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/entities/by-uid/:uid', sValidator('param', v.object({ uid: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/entities/by-name/:kind/:namespace/:name',
    sValidator('param', v.object({ kind: v.string(), namespace: v.string(), name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entities/by-name/:kind/:namespace/:name/ancestry',
    sValidator('param', v.object({ kind: v.string(), namespace: v.string(), name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/entities/by-refs',
    sValidator(
      'query',
      v.partial(
        v.object({
          filter: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        entityRefs: v.array(v.string()),
        fields: v.optional(v.array(v.string())),
        query: v.optional(JsonObjectSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entities/by-query',
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          orderField: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.description('A two-item tuple of [field, order].'))),
          ),
          cursor: v.pipe(v.string(), v.minCodePoints(1)),
          filter: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          totalItems: v.picklist(['include', 'exclude']),
          fullTextFilterTerm: v.string(),
          fullTextFilterFields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/entities/by-query',
    sValidator(
      'json',
      v.partial(
        v.object({
          cursor: v.string(),
          limit: v.number(),
          offset: v.number(),
          orderBy: v.array(v.object({ field: v.string(), order: v.picklist(['asc', 'desc']) })),
          fullTextFilter: v.partial(v.object({ term: v.string(), fields: v.array(v.string()) })),
          fields: v.array(v.string()),
          totalItems: v.pipe(
            v.picklist(['include', 'exclude']),
            v.description(
              "Controls whether the response's `totalItems` field is\ncomputed. Pass `exclude` to skip the count when the caller\ndoesn't need it. Defaults to `include`.\n",
            ),
          ),
          query: JsonObjectSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
