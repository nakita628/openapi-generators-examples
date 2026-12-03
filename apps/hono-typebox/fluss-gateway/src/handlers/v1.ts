import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator('param', Type.Object({ cluster: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        max_results: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_token: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/clusters/:cluster/databases',
    tbValidator('param', Type.Object({ cluster: Type.String() })),
    tbValidator('json', CreateDatabaseBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/clusters/:cluster/databases/:database',
    tbValidator('param', Type.Object({ cluster: Type.String(), database: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/clusters/:cluster/databases/:database/tables',
    tbValidator('param', Type.Object({ cluster: Type.String(), database: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        max_results: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_token: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/clusters/:cluster/databases/:database/tables',
    tbValidator('param', Type.Object({ cluster: Type.String(), database: Type.String() })),
    tbValidator('json', CreateTableBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/clusters/:cluster/databases/:database/tables/:table',
    tbValidator(
      'param',
      Type.Object({ cluster: Type.String(), database: Type.String(), table: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/clusters/:cluster/databases/:database/tables/:table',
    tbValidator(
      'param',
      Type.Object({ cluster: Type.String(), database: Type.String(), table: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/clusters/:cluster/databases/:database/tables/:table',
    tbValidator(
      'param',
      Type.Object({ cluster: Type.String(), database: Type.String(), table: Type.String() }),
    ),
    tbValidator('json', AlterTableBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/clusters/:cluster/databases/:database/tables/:table/partitions',
    tbValidator(
      'param',
      Type.Object({ cluster: Type.String(), database: Type.String(), table: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        max_results: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_token: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/clusters/:cluster/databases/:database/tables/:table/partitions',
    tbValidator(
      'param',
      Type.Object({ cluster: Type.String(), database: Type.String(), table: Type.String() }),
    ),
    tbValidator('json', CreatePartitionBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/clusters/:cluster/databases/:database/tables/:table/partitions/:partition',
    tbValidator(
      'param',
      Type.Object({
        cluster: Type.String(),
        database: Type.String(),
        table: Type.String(),
        partition: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/clusters/:cluster/databases/:database/tables/:table/records',
    tbValidator(
      'param',
      Type.Object({ cluster: Type.String(), database: Type.String(), table: Type.String() }),
    ),
    tbValidator('json', WriteBodyValueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/openapi.json', (c) => { throw new Error('Not implemented') })
