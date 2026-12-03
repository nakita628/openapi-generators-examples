import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CreateIndexRequestSchema,
  CreateIndexForModelRequestSchema,
  ConfigureIndexRequestSchema,
  CreateBackupRequestSchema,
} from '../components'

export const indexesHandler = new Hono()
  .get('/indexes', (c) => { throw new Error('Not implemented') })
  .post('/indexes', sValidator('json', CreateIndexRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/indexes/:index_name', sValidator('param', type({ index_name: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/indexes/:index_name', sValidator('param', type({ index_name: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/indexes/:index_name',
    sValidator('param', type({ index_name: 'string' })),
    sValidator('json', ConfigureIndexRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:index_name/backups',
    sValidator('param', type({ index_name: 'string' })),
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
  .post(
    '/indexes/:index_name/backups',
    sValidator('param', type({ index_name: 'string' })),
    sValidator('json', CreateBackupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/create-for-model',
    sValidator('json', CreateIndexForModelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
