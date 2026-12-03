import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateIndexFromBackupRequestSchema } from '../components'

export const backupsHandler = new Hono()
  .get(
    '/backups',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'paginationToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/backups/:backup_id', sValidator('param', type({ backup_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/backups/:backup_id', sValidator('param', type({ backup_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/backups/:backup_id/create-index',
    sValidator('param', type({ backup_id: 'string' })),
    sValidator('json', CreateIndexFromBackupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
