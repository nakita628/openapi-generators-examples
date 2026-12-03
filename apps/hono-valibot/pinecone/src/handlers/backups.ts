import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreateIndexFromBackupRequestSchema } from '../components'

export const backupsHandler = new Hono()
  .get(
    '/backups',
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
  .get('/backups/:backup_id', sValidator('param', v.object({ backup_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/backups/:backup_id',
    sValidator('param', v.object({ backup_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backups/:backup_id/create-index',
    sValidator('param', v.object({ backup_id: v.string() })),
    sValidator('json', CreateIndexFromBackupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
