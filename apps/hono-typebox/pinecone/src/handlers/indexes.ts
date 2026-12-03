import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  CreateIndexRequestSchema,
  CreateIndexForModelRequestSchema,
  ConfigureIndexRequestSchema,
  CreateBackupRequestSchema,
} from '../components'

export const indexesHandler = new Hono()
  .get('/indexes', (c) => { throw new Error('Not implemented') })
  .post('/indexes', tbValidator('json', CreateIndexRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/indexes/:index_name',
    tbValidator('param', Type.Object({ index_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:index_name',
    tbValidator('param', Type.Object({ index_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/indexes/:index_name',
    tbValidator('param', Type.Object({ index_name: Type.String() })),
    tbValidator('json', ConfigureIndexRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:index_name/backups',
    tbValidator('param', Type.Object({ index_name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        paginationToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/:index_name/backups',
    tbValidator('param', Type.Object({ index_name: Type.String() })),
    tbValidator('json', CreateBackupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/create-for-model',
    tbValidator('json', CreateIndexForModelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
