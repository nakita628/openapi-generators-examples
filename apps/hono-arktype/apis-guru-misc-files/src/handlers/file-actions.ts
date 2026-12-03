import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const fileActionsHandler = new Hono()
  .post(
    '/file_actions/begin_upload/:path',
    sValidator('param', type({ path: 'string' })),
    sValidator(
      'form',
      type({
        'mkdir_parents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Create parent directories if they do not exist?'),
        'part?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Part if uploading a part.'),
        'parts?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('How many parts to fetch?'),
        'ref?': 'string',
        'restart?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('File byte offset to restart from.'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'Total bytes of file being uploaded (include bytes being retained if appending/restarting).',
          ),
        'with_rename?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allow file rename instead of overwrite?'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/file_actions/copy/:path',
    sValidator('param', type({ path: 'string' })),
    sValidator(
      'form',
      type({
        destination: type('string').describe('Copy destination path.'),
        'structure?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Copy structure only?'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/file_actions/metadata/:path',
    sValidator('param', type({ path: 'string' })),
    sValidator(
      'query',
      type({
        'preview_size?': 'string',
        'with_previews?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'with_priority_color?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/file_actions/move/:path',
    sValidator('param', type({ path: 'string' })),
    sValidator('form', type({ destination: type('string').describe('Move destination path.') })),
    (c) => { throw new Error('Not implemented') },
  )
