import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreateVolumeRequestContentSchema, UpdateVolumeRequestContentSchema } from '../components'

export const volumesHandler = new Hono()
  .get(
    '/volumes',
    sValidator(
      'query',
      v.object({
        catalog_name: v.string(),
        schema_name: v.string(),
        max_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 10000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.maxValue(10000),
          ),
        ),
        page_token: v.optional(v.string()),
        include_browse: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/volumes', sValidator('json', CreateVolumeRequestContentSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/volumes/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        include_browse: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/volumes/:name', sValidator('param', v.object({ name: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/volumes/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator('json', UpdateVolumeRequestContentSchema),
    (c) => { throw new Error('Not implemented') },
  )
