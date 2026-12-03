import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const customTypesHandler = new Hono()
  .get(
    '/custom_types',
    sValidator(
      'query',
      type({
        'project?': 'string',
        'workspace?': 'string',
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'offset?': 'string',
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'asana_created_type_identifier' | 'name' | 'offset' | 'path' | 'status_options' | 'status_options.color' | 'status_options.completion_state' | 'status_options.enabled' | 'status_options.name' | 'uri'",
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/custom_types/:custom_type_gid',
    sValidator('param', type({ custom_type_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'asana_created_type_identifier' | 'name' | 'status_options' | 'status_options.color' | 'status_options.completion_state' | 'status_options.enabled' | 'status_options.name'",
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
