import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  ApproveTransfersRequestSchema,
  CancelTransfersRequestSchema,
  ReturnTransferRequestSchema,
  TransferInfoSchema,
} from '../components'

export const transfersHandler = new Hono()
  .get(
    '/transfers',
    tbValidator(
      'query',
      Type.Object({
        balancePlatform: Type.Optional(Type.String()),
        accountHolderId: Type.Optional(Type.String()),
        balanceAccountId: Type.Optional(Type.String()),
        paymentInstrumentId: Type.Optional(Type.String()),
        reference: Type.Optional(Type.String()),
        category: Type.Optional(
          Type.Union([
            Type.Literal('bank'),
            Type.Literal('card'),
            Type.Literal('grants'),
            Type.Literal('interest'),
            Type.Literal('internal'),
            Type.Literal('issuedCard'),
            Type.Literal('migration'),
            Type.Literal('platformPayment'),
            Type.Literal('topUp'),
            Type.Literal('upgrade'),
          ]),
        ),
        createdSince: Type.String({ format: 'date-time' }),
        createdUntil: Type.String({ format: 'date-time' }),
        sortOrder: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
        cursor: Type.Optional(Type.String()),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfers',
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(Type.String()),
        'www-authenticate': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', TransferInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfers/approve',
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(Type.String()),
        'www-authenticate': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', ApproveTransfersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfers/cancel',
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', CancelTransfersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/transfers/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/transfers/:transferId/returns',
    tbValidator('param', Type.Object({ transferId: Type.String() })),
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', ReturnTransferRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
