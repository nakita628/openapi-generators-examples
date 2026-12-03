import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  AcatsDtccStatusSchema,
  AcatsDtccTransferTypeSchema,
  AcatsInitiateTransferRequestSchema,
  AcatsPageTokenSchema,
  AcatsSortDirectionSchema,
  AcatsTimestampSchema,
  AcatsTransferDirectionSchema,
  AcatsTransferStatusSchema,
} from '../components'

export const v1beta1Handler = new Hono()
  .get(
    '/v1beta1/acats',
    sValidator(
      'query',
      type({
        'account_number?': 'string',
        'transfer_type?': AcatsDtccTransferTypeSchema,
        'transfer_direction?': AcatsTransferDirectionSchema,
        'transfer_status?': AcatsTransferStatusSchema,
        'dtcc_status?': AcatsDtccStatusSchema,
        'contra_broker_number?': 'string',
        'since?': AcatsTimestampSchema,
        'until?': AcatsTimestampSchema,
        'sort_direction?': AcatsSortDirectionSchema,
        'sort_by?':
          "'account_number' | 'total_transfer_value' | 'created_at' | 'contra_account_number' | 'contra_broker_number' | 'external_transfer_id' | 'settled_at' | 'status' | 'transfer_type' | 'updated_at'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'page_token?': AcatsPageTokenSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/acats/:account_id',
    sValidator('param', type({ account_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'page_token?': AcatsPageTokenSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta1/acats/:account_id',
    sValidator('param', type({ account_id: 'string.uuid' })),
    sValidator('json', AcatsInitiateTransferRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/acats/:account_id/:acats_id',
    sValidator('param', type({ account_id: 'string.uuid', acats_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/acats/:account_id/:acats_id/assets',
    sValidator('param', type({ account_id: 'string.uuid', acats_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1beta1/acats/contrabrokers', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1beta1/logos/:symbol',
    sValidator('param', type({ symbol: 'string' })),
    sValidator('query', type({ 'placeholder?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
