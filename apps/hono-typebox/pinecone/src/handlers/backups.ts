import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { CreateIndexFromBackupRequestSchema } from '../components'

export const backupsHandler = new Hono()
  .get(
    '/backups',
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
  .get(
    '/backups/:backup_id',
    tbValidator('param', Type.Object({ backup_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/backups/:backup_id',
    tbValidator('param', Type.Object({ backup_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backups/:backup_id/create-index',
    tbValidator('param', Type.Object({ backup_id: Type.String() })),
    tbValidator('json', CreateIndexFromBackupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
