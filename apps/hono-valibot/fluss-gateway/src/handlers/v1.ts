import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('param', v.object({ cluster: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          max_results: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          page_token: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/clusters/:cluster/databases',
    sValidator('param', v.object({ cluster: v.string() })),
    sValidator('json', CreateDatabaseBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/clusters/:cluster/databases/:database',
    sValidator('param', v.object({ cluster: v.string(), database: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/clusters/:cluster/databases/:database/tables',
    sValidator('param', v.object({ cluster: v.string(), database: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          max_results: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          page_token: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/clusters/:cluster/databases/:database/tables',
    sValidator('param', v.object({ cluster: v.string(), database: v.string() })),
    sValidator('json', CreateTableBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/clusters/:cluster/databases/:database/tables/:table',
    sValidator('param', v.object({ cluster: v.string(), database: v.string(), table: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/clusters/:cluster/databases/:database/tables/:table',
    sValidator('param', v.object({ cluster: v.string(), database: v.string(), table: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/clusters/:cluster/databases/:database/tables/:table',
    sValidator('param', v.object({ cluster: v.string(), database: v.string(), table: v.string() })),
    sValidator('json', AlterTableBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/clusters/:cluster/databases/:database/tables/:table/partitions',
    sValidator('param', v.object({ cluster: v.string(), database: v.string(), table: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          max_results: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          page_token: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/clusters/:cluster/databases/:database/tables/:table/partitions',
    sValidator('param', v.object({ cluster: v.string(), database: v.string(), table: v.string() })),
    sValidator('json', CreatePartitionBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/clusters/:cluster/databases/:database/tables/:table/partitions/:partition',
    sValidator(
      'param',
      v.object({
        cluster: v.string(),
        database: v.string(),
        table: v.string(),
        partition: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/clusters/:cluster/databases/:database/tables/:table/records',
    sValidator('param', v.object({ cluster: v.string(), database: v.string(), table: v.string() })),
    sValidator('json', WriteBodyValueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/openapi.json', (c) => { throw new Error('Not implemented') })
