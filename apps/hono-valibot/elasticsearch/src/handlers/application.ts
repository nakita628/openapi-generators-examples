import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  TypesNameSchema,
  SearchApplicationTypesSearchApplicationParametersSchema,
  SearchApplicationTypesEventTypeSchema,
} from '../components'

export const applicationHandler = new Hono()
  .get(
    '/_application/search_application/:name',
    sValidator('param', v.object({ name: TypesNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_application/search_application/:name',
    sValidator('param', v.object({ name: TypesNameSchema })),
    sValidator(
      'query',
      v.object({
        create: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', SearchApplicationTypesSearchApplicationParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_application/search_application/:name',
    sValidator('param', v.object({ name: TypesNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_application/analytics/:name',
    sValidator(
      'param',
      v.object({
        name: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TypesNameSchema),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_application/analytics/:name',
    sValidator('param', v.object({ name: TypesNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_application/analytics/:name',
    sValidator('param', v.object({ name: TypesNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_application/analytics', (c) => { throw new Error('Not implemented') })
  .get(
    '/_application/search_application',
    sValidator(
      'query',
      v.object({
        q: v.optional(v.string()),
        from: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_application/analytics/:collection_name/event/:event_type',
    sValidator(
      'param',
      v.object({
        collection_name: TypesNameSchema,
        event_type: SearchApplicationTypesEventTypeSchema,
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          debug: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_application/search_application/:name/_render_query',
    sValidator('param', v.object({ name: TypesNameSchema })),
    sValidator('json', v.partial(v.object({ params: v.record(v.string(), v.object({})) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_application/search_application/:name/_search',
    sValidator('param', v.object({ name: TypesNameSchema })),
    sValidator(
      'query',
      v.object({
        typed_keys: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          params: v.pipe(
            v.record(v.string(), v.object({})),
            v.description(
              'Query parameters specific to this request, which will override any defaults specified in the template.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_application/search_application/:name/_search',
    sValidator('param', v.object({ name: TypesNameSchema })),
    sValidator(
      'query',
      v.object({
        typed_keys: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          params: v.pipe(
            v.record(v.string(), v.object({})),
            v.description(
              'Query parameters specific to this request, which will override any defaults specified in the template.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
