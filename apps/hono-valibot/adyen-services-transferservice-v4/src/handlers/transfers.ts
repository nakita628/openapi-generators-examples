import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        balancePlatform: v.optional(v.string()),
        accountHolderId: v.optional(v.string()),
        balanceAccountId: v.optional(v.string()),
        paymentInstrumentId: v.optional(v.string()),
        reference: v.optional(v.string()),
        category: v.optional(
          v.picklist([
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
          ]),
        ),
        createdSince: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        createdUntil: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        sortOrder: v.optional(v.picklist(['asc', 'desc'])),
        cursor: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfers',
    sValidator(
      'header',
      v.partial(v.object({ 'idempotency-key': v.string(), 'www-authenticate': v.string() })),
    ),
    sValidator('json', TransferInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfers/approve',
    sValidator(
      'header',
      v.partial(v.object({ 'idempotency-key': v.string(), 'www-authenticate': v.string() })),
    ),
    sValidator('json', ApproveTransfersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfers/cancel',
    sValidator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
    sValidator('json', CancelTransfersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/transfers/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/transfers/:transferId/returns',
    sValidator('param', v.object({ transferId: v.string() })),
    sValidator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
    sValidator('json', ReturnTransferRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
