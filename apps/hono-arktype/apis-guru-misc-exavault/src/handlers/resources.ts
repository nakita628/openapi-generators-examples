import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const resourcesHandler = new Hono()
  .get(
    '/resources',
    sValidator('query', type({ resource: 'string', 'include?': 'string' })),
    sValidator('header', type({ 'ev-api-key': 'string', 'ev-access-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/resources',
    sValidator('header', type({ 'ev-api-key': 'string', 'ev-access-token': 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string').describe(
          'Name of the folder to create. Required if **path** is not used',
        ),
        'parentResource?': type('string').describe(
          'Resource identifier where to create a folder. Required if **path** is not used',
        ),
        'path?': type('string').describe(
          "Fully-qualified path to the new folder including folder's name",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/resources',
    sValidator('header', type({ 'ev-api-key': 'string', 'ev-access-token': 'string' })),
    sValidator(
      'json',
      type({ resources: type('string[]').describe('Resource identifiers of items to delete.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/resources/compress',
    sValidator('header', type({ 'ev-api-key': 'string', 'ev-access-token': 'string' })),
    sValidator(
      'json',
      type({
        'archiveName?': type('string').describe(
          'Name of the zip archive to create. If left blank, current date will be used.',
        ),
        'parentResource?': type('string').describe(
          'Resource identifier of the folder where zip archive should be created.',
        ),
        resources: type('string[]').describe(
          'Resource identifiers for file(s)/folder(s) to include in new zip file',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/resources/copy',
    sValidator('header', type({ 'ev-api-key': 'string', 'ev-access-token': 'string' })),
    sValidator(
      'json',
      type({
        parentResource: type('string').describe(
          'Resource identifier for folder where items will be copied to.',
        ),
        resources: type('string[]').describe(
          'Resource identifier(s) of items to be copied to a new location',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/download',
    sValidator(
      'query',
      type({
        'resources[]': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'downloadArchiveName?': 'string',
      }),
    ),
    sValidator('header', type({ 'ev-api-key': 'string', 'ev-access-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/resources/extract',
    sValidator('header', type({ 'ev-api-key': 'string', 'ev-access-token': 'string' })),
    sValidator(
      'json',
      type({
        parentResource: type('string').describe(
          'Resource identifier for folder files should be extracted to.',
        ),
        resource: type('string').describe('Resource identifier of zip archive to be extracted.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/list',
    sValidator(
      'query',
      type({
        resource: 'string',
        'sort?': 'string',
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'type?': 'string',
        'name?': 'string',
        'include?': 'string',
      }),
    ),
    sValidator('header', type({ 'ev-api-key': 'string', 'ev-access-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/list/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'sort?': 'string',
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'type?': 'string',
        'include?': 'string',
      }),
    ),
    sValidator('header', type({ 'ev-api-key': 'string', 'ev-access-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/resources/move',
    sValidator('header', type({ 'ev-api-key': 'string', 'ev-access-token': 'string' })),
    sValidator(
      'json',
      type({
        parentResource: type('string').describe(
          'Resource identifier of folder to move files/folders to.',
        ),
        resources: type('string[]').describe('Array containing file/folder paths to move.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/preview',
    sValidator(
      'query',
      type({
        resource: 'string',
        size: "'small' | 'medium' | 'large'",
        'width?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'height?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator('header', type({ 'ev-api-key': 'string', 'ev-access-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/resources/upload',
    sValidator(
      'query',
      type({
        path: 'string',
        fileSize: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'resume?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'allowOverwrite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'ev-api-key': 'string',
        'ev-access-token': 'string',
        'offsetbytes?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('form', type({ 'file?': 'File' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'ev-api-key': 'string', 'ev-access-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/resources/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('header', type({ 'ev-api-key': 'string', 'ev-access-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/resources/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('header', type({ 'ev-access-token': 'string', 'ev-api-key': 'string' })),
    sValidator(
      'json',
      type({ 'name?': type('string').describe('The new name for the resource (file or folder).') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
