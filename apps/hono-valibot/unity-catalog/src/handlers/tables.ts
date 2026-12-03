import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreateTableSchema, UpdateTableSchema } from '../components'

export const tablesHandler = new Hono()
  .get(
    '/tables',
    sValidator(
      'query',
      v.object({
        catalog_name: v.string(),
        schema_name: v.string(),
        max_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.maxValue(50),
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
  .post('/tables', sValidator('json', CreateTableSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/tables/:full_name',
    sValidator('param', v.object({ full_name: v.string() })),
    sValidator(
      'query',
      v.object({
        read_streaming_table_as_managed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        read_materialized_view_as_managed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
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
  .delete('/tables/:full_name', sValidator('param', v.object({ full_name: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/tables/:full_name',
    sValidator('param', v.object({ full_name: v.string() })),
    sValidator('json', UpdateTableSchema),
    (c) => { throw new Error('Not implemented') },
  )
