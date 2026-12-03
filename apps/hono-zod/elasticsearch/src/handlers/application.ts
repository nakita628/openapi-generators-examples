import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  TypesNameSchema,
  SearchApplicationTypesSearchApplicationParametersSchema,
  SearchApplicationTypesEventTypeSchema,
} from '../components'

export const applicationHandler = new Hono()
  .get(
    '/_application/search_application/:name',
    sValidator('param', z.object({ name: TypesNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_application/search_application/:name',
    sValidator('param', z.object({ name: TypesNameSchema })),
    sValidator('query', z.object({ create: z.stringbool().default(false).exactOptional() })),
    sValidator('json', SearchApplicationTypesSearchApplicationParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_application/search_application/:name',
    sValidator('param', z.object({ name: TypesNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_application/analytics/:name',
    sValidator(
      'param',
      z.object({
        name: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TypesNameSchema),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_application/analytics/:name',
    sValidator('param', z.object({ name: TypesNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_application/analytics/:name',
    sValidator('param', z.object({ name: TypesNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_application/analytics', (c) => { throw new Error('Not implemented') })
  .get(
    '/_application/search_application',
    sValidator(
      'query',
      z.object({
        q: z.string().exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_application/analytics/:collection_name/event/:event_type',
    sValidator(
      'param',
      z.object({
        collection_name: TypesNameSchema,
        event_type: SearchApplicationTypesEventTypeSchema,
      }),
    ),
    sValidator('query', z.object({ debug: z.stringbool().exactOptional() })),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_application/search_application/:name/_render_query',
    sValidator('param', z.object({ name: TypesNameSchema })),
    sValidator('json', z.object({ params: z.record(z.string(), z.object({})).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_application/search_application/:name/_search',
    sValidator('param', z.object({ name: TypesNameSchema })),
    sValidator('query', z.object({ typed_keys: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'json',
      z.object({
        params: z
          .record(z.string(), z.object({}))
          .meta({
            description:
              'Query parameters specific to this request, which will override any defaults specified in the template.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_application/search_application/:name/_search',
    sValidator('param', z.object({ name: TypesNameSchema })),
    sValidator('query', z.object({ typed_keys: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'json',
      z.object({
        params: z
          .record(z.string(), z.object({}))
          .meta({
            description:
              'Query parameters specific to this request, which will override any defaults specified in the template.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
