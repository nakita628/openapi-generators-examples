import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DiffSchema, SchemaSchema } from '../components'

export const schemaHandler = new Hono()
  .get(
    '/schema/snapshot',
    sValidator(
      'query',
      type({
        'export?': "'csv' | 'csv_utf8' | 'json' | 'xml' | 'yaml'",
        'includeCollections?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'excludeCollections?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/schema/apply',
    sValidator('json', type({ 'data?': DiffSchema })),
    sValidator('form', type({ 'file?': 'File' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/schema/diff',
    sValidator(
      'query',
      type({
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'mode?': "'merge' | 'mirror'",
      }),
    ),
    sValidator('json', type({ 'data?': SchemaSchema })),
    sValidator('form', type({ 'file?': 'File' })),
    (c) => { throw new Error('Not implemented') },
  )
