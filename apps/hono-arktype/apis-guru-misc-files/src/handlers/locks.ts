import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const locksHandler = new Hono()
  .get(
    '/locks/:path',
    sValidator('param', type({ path: 'string' })),
    sValidator(
      'query',
      type({
        'cursor?': 'string',
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'include_children?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/locks/:path',
    sValidator('param', type({ path: 'string' })),
    sValidator(
      'form',
      type({
        'allow_access_by_any_user?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allow lock to be updated by any user?'),
        'exclusive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Is lock exclusive?'),
        'recursive?': type('string').describe('Does lock apply to subfolders?'),
        'timeout?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Lock timeout length'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/locks/:path',
    sValidator('param', type({ path: 'string' })),
    sValidator('query', type({ token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
