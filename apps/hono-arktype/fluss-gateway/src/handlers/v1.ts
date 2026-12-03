import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('param', type({ cluster: 'string' })),
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'page_token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/clusters/:cluster/databases',
    sValidator('param', type({ cluster: 'string' })),
    sValidator('json', CreateDatabaseBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/clusters/:cluster/databases/:database',
    sValidator('param', type({ cluster: 'string', database: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/clusters/:cluster/databases/:database/tables',
    sValidator('param', type({ cluster: 'string', database: 'string' })),
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'page_token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/clusters/:cluster/databases/:database/tables',
    sValidator('param', type({ cluster: 'string', database: 'string' })),
    sValidator('json', CreateTableBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/clusters/:cluster/databases/:database/tables/:table',
    sValidator('param', type({ cluster: 'string', database: 'string', table: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/clusters/:cluster/databases/:database/tables/:table',
    sValidator('param', type({ cluster: 'string', database: 'string', table: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/clusters/:cluster/databases/:database/tables/:table',
    sValidator('param', type({ cluster: 'string', database: 'string', table: 'string' })),
    sValidator('json', AlterTableBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/clusters/:cluster/databases/:database/tables/:table/partitions',
    sValidator('param', type({ cluster: 'string', database: 'string', table: 'string' })),
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'page_token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/clusters/:cluster/databases/:database/tables/:table/partitions',
    sValidator('param', type({ cluster: 'string', database: 'string', table: 'string' })),
    sValidator('json', CreatePartitionBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/clusters/:cluster/databases/:database/tables/:table/partitions/:partition',
    sValidator(
      'param',
      type({ cluster: 'string', database: 'string', table: 'string', partition: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/clusters/:cluster/databases/:database/tables/:table/records',
    sValidator('param', type({ cluster: 'string', database: 'string', table: 'string' })),
    sValidator('json', WriteBodyValueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/openapi.json', (c) => { throw new Error('Not implemented') })
