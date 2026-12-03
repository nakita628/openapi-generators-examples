import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { FilesSchema, QuerySchema } from '../components'

export const utilsHandler = new Hono()
  .post(
    '/utils/sort/:collection',
    sValidator('param', v.object({ collection: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          item: v.pipe(v.number(), v.description('Primary key of item to move')),
          to: v.pipe(
            v.number(),
            v.description('Primary key of item where to move the current item to'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/utils/import',
    sValidator(
      'query',
      v.object({
        mode: v.optional(v.picklist(['add', 'merge']), 'add'),
        dryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        dangerouslyAllowDelete: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          file: v.pipe(
            v.file(),
            v.description('A JSON file containing an array of `{ collection, items }` objects.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/utils/import/:collection',
    sValidator('param', v.object({ collection: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          background: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator('form', v.partial(v.object({ file: v.file() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/utils/export/:collection',
    sValidator('param', v.object({ collection: v.string() })),
    sValidator(
      'json',
      v.object({
        format: v.pipe(
          v.picklist(['csv', 'csv_utf8', 'xml', 'json', 'yaml']),
          v.description('What file format to save the export to.'),
        ),
        query: QuerySchema,
        file: v.optional(
          v.pipe(
            FilesSchema,
            v.description('Optional file metadata to apply to the created file.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/utils/cache/clear', (c) => { throw new Error('Not implemented') })
  .get(
    '/utils/random/string',
    sValidator(
      'query',
      v.partial(
        v.object({
          length: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
