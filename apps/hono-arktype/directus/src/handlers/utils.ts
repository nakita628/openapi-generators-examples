import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { FilesSchema, QuerySchema } from '../components'

export const utilsHandler = new Hono()
  .post(
    '/utils/sort/:collection',
    sValidator('param', type({ collection: 'string' })),
    sValidator(
      'json',
      type({
        'item?': type('number').describe('Primary key of item to move'),
        'to?': type('number').describe('Primary key of item where to move the current item to'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/utils/import',
    sValidator(
      'query',
      type({
        'mode?': "'add' | 'merge'",
        'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'dangerouslyAllowDelete?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    sValidator(
      'form',
      type({
        'file?': type('File').describe(
          'A JSON file containing an array of `{ collection, items }` objects.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/utils/import/:collection',
    sValidator('param', type({ collection: 'string' })),
    sValidator(
      'query',
      type({
        'background?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('form', type({ 'file?': 'File' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/utils/export/:collection',
    sValidator('param', type({ collection: 'string' })),
    sValidator(
      'json',
      type({
        format: type("'csv' | 'csv_utf8' | 'xml' | 'json' | 'yaml'").describe(
          'What file format to save the export to.',
        ),
        query: QuerySchema,
        'file?': FilesSchema.describe('Optional file metadata to apply to the created file.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/utils/cache/clear', (c) => { throw new Error('Not implemented') })
  .get(
    '/utils/random/string',
    sValidator(
      'query',
      type({
        'length?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
