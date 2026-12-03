import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        account_number: Type.Optional(Type.String()),
        transfer_type: Type.Optional(AcatsDtccTransferTypeSchema),
        transfer_direction: Type.Optional(AcatsTransferDirectionSchema),
        transfer_status: Type.Optional(AcatsTransferStatusSchema),
        dtcc_status: Type.Optional(AcatsDtccStatusSchema),
        contra_broker_number: Type.Optional(Type.String()),
        since: Type.Optional(AcatsTimestampSchema),
        until: Type.Optional(AcatsTimestampSchema),
        sort_direction: Type.Optional(AcatsSortDirectionSchema),
        sort_by: Type.Optional(
          Type.Union(
            [
              Type.Literal('account_number'),
              Type.Literal('total_transfer_value'),
              Type.Literal('created_at'),
              Type.Literal('contra_account_number'),
              Type.Literal('contra_broker_number'),
              Type.Literal('external_transfer_id'),
              Type.Literal('settled_at'),
              Type.Literal('status'),
              Type.Literal('transfer_type'),
              Type.Literal('updated_at'),
            ],
            { default: 'created_at' },
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_token: Type.Optional(AcatsPageTokenSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/acats/:account_id',
    tbValidator('param', Type.Object({ account_id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_token: Type.Optional(AcatsPageTokenSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta1/acats/:account_id',
    tbValidator('param', Type.Object({ account_id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', AcatsInitiateTransferRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/acats/:account_id/:acats_id',
    tbValidator(
      'param',
      Type.Object({
        account_id: Type.String({ format: 'uuid' }),
        acats_id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/acats/:account_id/:acats_id/assets',
    tbValidator(
      'param',
      Type.Object({
        account_id: Type.String({ format: 'uuid' }),
        acats_id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1beta1/acats/contrabrokers', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1beta1/logos/:symbol',
    tbValidator('param', Type.Object({ symbol: Type.String() })),
    tbValidator('query', Type.Object({ placeholder: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
