import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CreateIndexRequestSchema,
  CreateIndexForModelRequestSchema,
  ConfigureIndexRequestSchema,
  CreateBackupRequestSchema,
} from '../components'

export const indexesHandler = new Hono()
  .get('/indexes', (c) => { throw new Error('Not implemented') })
  .post('/indexes', sValidator('json', CreateIndexRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/indexes/:index_name', sValidator('param', z.object({ index_name: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/indexes/:index_name',
    sValidator('param', z.object({ index_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/indexes/:index_name',
    sValidator('param', z.object({ index_name: z.string() })),
    sValidator('json', ConfigureIndexRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:index_name/backups',
    sValidator('param', z.object({ index_name: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .exactOptional(),
        paginationToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/:index_name/backups',
    sValidator('param', z.object({ index_name: z.string() })),
    sValidator('json', CreateBackupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/create-for-model',
    sValidator('json', CreateIndexForModelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
