import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  CreateIndexRequestSchema,
  CreateIndexForModelRequestSchema,
  ConfigureIndexRequestSchema,
  CreateBackupRequestSchema,
} from '../components'

export const indexesHandler = new Hono()
  .get('/indexes', (c) => { throw new Error('Not implemented') })
  .post('/indexes', sValidator('json', CreateIndexRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/indexes/:index_name', sValidator('param', v.object({ index_name: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/indexes/:index_name',
    sValidator('param', v.object({ index_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/indexes/:index_name',
    sValidator('param', v.object({ index_name: v.string() })),
    sValidator('json', ConfigureIndexRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:index_name/backups',
    sValidator('param', v.object({ index_name: v.string() })),
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        paginationToken: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/:index_name/backups',
    sValidator('param', v.object({ index_name: v.string() })),
    sValidator('json', CreateBackupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/create-for-model',
    sValidator('json', CreateIndexForModelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
