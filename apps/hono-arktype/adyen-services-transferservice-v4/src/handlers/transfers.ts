import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'balancePlatform?': 'string',
        'accountHolderId?': 'string',
        'balanceAccountId?': 'string',
        'paymentInstrumentId?': 'string',
        'reference?': 'string',
        'category?':
          "'bank' | 'card' | 'grants' | 'interest' | 'internal' | 'issuedCard' | 'migration' | 'platformPayment' | 'topUp' | 'upgrade'",
        createdSince: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        createdUntil: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'sortOrder?': "'asc' | 'desc'",
        'cursor?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfers',
    sValidator('header', type({ 'idempotency-key?': 'string', 'www-authenticate?': 'string' })),
    sValidator('json', TransferInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfers/approve',
    sValidator('header', type({ 'idempotency-key?': 'string', 'www-authenticate?': 'string' })),
    sValidator('json', ApproveTransfersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfers/cancel',
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', CancelTransfersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/transfers/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/transfers/:transferId/returns',
    sValidator('param', type({ transferId: 'string' })),
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', ReturnTransferRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
