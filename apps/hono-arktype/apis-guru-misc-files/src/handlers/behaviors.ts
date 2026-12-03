import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const behaviorsHandler = new Hono()
  .get(
    '/behaviors',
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
        'sort_by?': type({}),
        'filter?': type({}),
        'filter_gt?': type({}),
        'filter_gteq?': type({}),
        'filter_like?': type({}),
        'filter_lt?': type({}),
        'filter_lteq?': type({}),
        'behavior?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/behaviors',
    sValidator(
      'form',
      type({
        'attachment_file?': type('File').describe(
          'Certain behaviors may require a file, for instance, the "watermark" behavior requires a watermark image',
        ),
        behavior: type('string').describe('Behavior type.'),
        'description?': type('string').describe('Description for this behavior.'),
        'name?': type('string').describe('Name for this behavior.'),
        path: type('string').describe('Folder behaviors path.'),
        'value?': type('string').describe(
          'The value of the folder behavior.  Can be a integer, array, or hash depending on the type of folder behavior. See The Behavior Types section for example values for each type of behavior.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/behaviors/folders/:path',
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
        'sort_by?': type({}),
        'filter?': type({}),
        'filter_gt?': type({}),
        'filter_gteq?': type({}),
        'filter_like?': type({}),
        'filter_lt?': type({}),
        'filter_lteq?': type({}),
        'recursive?': 'string',
        'behavior?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/behaviors/webhook/test',
    sValidator(
      'form',
      type({
        'action?': type('string').describe('action for test body'),
        'body?': type({}).describe('Additional body parameters.'),
        'encoding?': type('string').describe(
          'HTTP encoding method.  Can be JSON, XML, or RAW (form data).',
        ),
        'headers?': type({}).describe('Additional request headers.'),
        'method?': type('string').describe('HTTP method(GET or POST).'),
        url: type('string').describe('URL for testing the webhook.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/behaviors/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/behaviors/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/behaviors/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'form',
      type({
        'attachment_delete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('If true, will delete the file stored in attachment'),
        'attachment_file?': type('File').describe(
          'Certain behaviors may require a file, for instance, the "watermark" behavior requires a watermark image',
        ),
        'behavior?': type('string').describe('Behavior type.'),
        'description?': type('string').describe('Description for this behavior.'),
        'name?': type('string').describe('Name for this behavior.'),
        'path?': type('string').describe('Folder behaviors path.'),
        'value?': type('string').describe(
          'The value of the folder behavior.  Can be a integer, array, or hash depending on the type of folder behavior. See The Behavior Types section for example values for each type of behavior.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
