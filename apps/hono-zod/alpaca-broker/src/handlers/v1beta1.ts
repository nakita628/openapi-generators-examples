import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        account_number: z.string().exactOptional(),
        transfer_type: AcatsDtccTransferTypeSchema.exactOptional(),
        transfer_direction: AcatsTransferDirectionSchema.exactOptional(),
        transfer_status: AcatsTransferStatusSchema.exactOptional(),
        dtcc_status: AcatsDtccStatusSchema.exactOptional(),
        contra_broker_number: z.string().exactOptional(),
        since: AcatsTimestampSchema.exactOptional(),
        until: AcatsTimestampSchema.exactOptional(),
        sort_direction: AcatsSortDirectionSchema.exactOptional(),
        sort_by: z
          .enum([
            'account_number',
            'total_transfer_value',
            'created_at',
            'contra_account_number',
            'contra_broker_number',
            'external_transfer_id',
            'settled_at',
            'status',
            'transfer_type',
            'updated_at',
          ])
          .default('created_at')
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        page_token: AcatsPageTokenSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/acats/:account_id',
    sValidator('param', z.object({ account_id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        page_token: AcatsPageTokenSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta1/acats/:account_id',
    sValidator('param', z.object({ account_id: z.uuid() })),
    sValidator('json', AcatsInitiateTransferRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/acats/:account_id/:acats_id',
    sValidator('param', z.object({ account_id: z.uuid(), acats_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/acats/:account_id/:acats_id/assets',
    sValidator('param', z.object({ account_id: z.uuid(), acats_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1beta1/acats/contrabrokers', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1beta1/logos/:symbol',
    sValidator('param', z.object({ symbol: z.string() })),
    sValidator('query', z.object({ placeholder: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
