import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateIndexFromBackupRequestSchema } from '../components'

export const backupsHandler = new Hono()
  .get(
    '/backups',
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
  .get('/backups/:backup_id', sValidator('param', z.object({ backup_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/backups/:backup_id',
    sValidator('param', z.object({ backup_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backups/:backup_id/create-index',
    sValidator('param', z.object({ backup_id: z.string() })),
    sValidator('json', CreateIndexFromBackupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
