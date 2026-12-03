import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DiffSchema, SchemaSchema } from '../components'

export const schemaHandler = new Hono()
  .get(
    '/schema/snapshot',
    sValidator(
      'query',
      v.partial(
        v.object({
          export: v.picklist(['csv', 'csv_utf8', 'json', 'xml', 'yaml']),
          includeCollections: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          excludeCollections: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/schema/apply',
    sValidator('json', v.partial(v.object({ data: DiffSchema }))),
    sValidator('form', v.partial(v.object({ file: v.file() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/schema/diff',
    sValidator(
      'query',
      v.object({
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        mode: v.optional(v.picklist(['merge', 'mirror']), 'mirror'),
      }),
    ),
    sValidator('json', v.partial(v.object({ data: SchemaSchema }))),
    sValidator('form', v.partial(v.object({ file: v.file() }))),
    (c) => { throw new Error('Not implemented') },
  )
