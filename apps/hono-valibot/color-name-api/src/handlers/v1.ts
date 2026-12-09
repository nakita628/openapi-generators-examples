import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PossibleListsSchema } from '../components'

export const v1Handler = new Hono()
  .get('/v1/docs/', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/',
    sValidator(
      'query',
      v.partial(
        v.object({
          list: PossibleListsSchema,
          values: v.string(),
          noduplicates: v.pipe(
            v.string(),
            v.metadata({ type: 'boolean' }),
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
          goodnamesonly: v.pipe(
            v.string(),
            v.metadata({ type: 'boolean' }),
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
          description: v.pipe(
            v.string(),
            v.metadata({ type: 'boolean' }),
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'x-referrer': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/names/',
    sValidator(
      'query',
      v.partial(
        v.object({ name: v.pipe(v.string(), v.minCodePoints(3)), list: PossibleListsSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/lists/',
    sValidator('query', v.partial(v.object({ list: PossibleListsSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/swatch/',
    sValidator(
      'query',
      v.object({
        color: v.pipe(v.string(), v.regex(/^([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/)),
        name: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
