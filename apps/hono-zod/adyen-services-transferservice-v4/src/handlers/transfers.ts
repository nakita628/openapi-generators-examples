import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  ApproveTransfersRequestSchema,
  CancelTransfersRequestSchema,
  ReturnTransferRequestSchema,
  TransferInfoSchema,
} from '../components'

export const transfersHandler = new Hono()
  .get(
    '/transfers',
    sValidator(
      'query',
      z.object({
        balancePlatform: z.string().exactOptional(),
        accountHolderId: z.string().exactOptional(),
        balanceAccountId: z.string().exactOptional(),
        paymentInstrumentId: z.string().exactOptional(),
        reference: z.string().exactOptional(),
        category: z
          .enum([
            'bank',
            'card',
            'grants',
            'interest',
            'internal',
            'issuedCard',
            'migration',
            'platformPayment',
            'topUp',
            'upgrade',
          ])
          .exactOptional(),
        createdSince: z.iso.datetime({ offset: true }),
        createdUntil: z.iso.datetime({ offset: true }),
        sortOrder: z.enum(['asc', 'desc']).exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfers',
    sValidator(
      'header',
      z.object({
        'idempotency-key': z.string().exactOptional(),
        'www-authenticate': z.string().exactOptional(),
      }),
    ),
    sValidator('json', TransferInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfers/approve',
    sValidator(
      'header',
      z.object({
        'idempotency-key': z.string().exactOptional(),
        'www-authenticate': z.string().exactOptional(),
      }),
    ),
    sValidator('json', ApproveTransfersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfers/cancel',
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', CancelTransfersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/transfers/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/transfers/:transferId/returns',
    sValidator('param', z.object({ transferId: z.string() })),
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', ReturnTransferRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
