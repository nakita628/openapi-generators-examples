import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateTableSchema, UpdateTableSchema } from '../components'

export const tablesHandler = new Hono()
  .get(
    '/tables',
    sValidator(
      'query',
      type({
        catalog_name: 'string',
        schema_name: 'string',
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 50',
          ),
        'page_token?': 'string',
        'include_browse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/tables', sValidator('json', CreateTableSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/tables/:full_name',
    sValidator('param', type({ full_name: 'string' })),
    sValidator(
      'query',
      type({
        'read_streaming_table_as_managed?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'read_materialized_view_as_managed?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_browse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/tables/:full_name', sValidator('param', type({ full_name: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/tables/:full_name',
    sValidator('param', type({ full_name: 'string' })),
    sValidator('json', UpdateTableSchema),
    (c) => { throw new Error('Not implemented') },
  )
