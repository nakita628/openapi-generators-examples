import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AlterTableBodySchema,
  CreateDatabaseBodySchema,
  CreatePartitionBodySchema,
  CreateTableBodySchema,
  WriteBodyValueSchema,
} from '../components'

export const v1Handler = new Hono()
  .get('/v1/clusters', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/clusters/:cluster/databases',
    sValidator('param', z.object({ cluster: z.string() })),
    sValidator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/clusters/:cluster/databases',
    sValidator('param', z.object({ cluster: z.string() })),
    sValidator('json', CreateDatabaseBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/clusters/:cluster/databases/:database',
    sValidator('param', z.object({ cluster: z.string(), database: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/clusters/:cluster/databases/:database/tables',
    sValidator('param', z.object({ cluster: z.string(), database: z.string() })),
    sValidator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/clusters/:cluster/databases/:database/tables',
    sValidator('param', z.object({ cluster: z.string(), database: z.string() })),
    sValidator('json', CreateTableBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/clusters/:cluster/databases/:database/tables/:table',
    sValidator('param', z.object({ cluster: z.string(), database: z.string(), table: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/clusters/:cluster/databases/:database/tables/:table',
    sValidator('param', z.object({ cluster: z.string(), database: z.string(), table: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/clusters/:cluster/databases/:database/tables/:table',
    sValidator('param', z.object({ cluster: z.string(), database: z.string(), table: z.string() })),
    sValidator('json', AlterTableBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/clusters/:cluster/databases/:database/tables/:table/partitions',
    sValidator('param', z.object({ cluster: z.string(), database: z.string(), table: z.string() })),
    sValidator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/clusters/:cluster/databases/:database/tables/:table/partitions',
    sValidator('param', z.object({ cluster: z.string(), database: z.string(), table: z.string() })),
    sValidator('json', CreatePartitionBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/clusters/:cluster/databases/:database/tables/:table/partitions/:partition',
    sValidator(
      'param',
      z.object({
        cluster: z.string(),
        database: z.string(),
        table: z.string(),
        partition: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/clusters/:cluster/databases/:database/tables/:table/records',
    sValidator('param', z.object({ cluster: z.string(), database: z.string(), table: z.string() })),
    sValidator('json', WriteBodyValueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/openapi.json', (c) => { throw new Error('Not implemented') })
