import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CreatePayeesCSVRequestV4Schema,
  CreatePayeesRequestV4Schema,
  InvitationStatusV4Schema,
  InvitePayeeRequestV4Schema,
  OfacStatusV4Schema,
  OnboardedStatusV4Schema,
  PayeeType2Schema,
  UpdatePayeeDetailsRequestV4Schema,
  UpdateRemoteIdRequestV4Schema,
  WatchlistStatusV3Schema,
} from '../components'

export const v4Handler = new Hono()
  .get(
    '/v4/payees',
    sValidator(
      'query',
      z.object({
        payorId: z.uuid(),
        watchlistStatus: WatchlistStatusV3Schema.exactOptional(),
        disabled: z.stringbool().exactOptional(),
        onboardedStatus: OnboardedStatusV4Schema.exactOptional(),
        email: z
          .email()
          .meta({ examples: ['bob@example.com'] })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ examples: ['Bob Smith'] })
          .exactOptional(),
        remoteId: z
          .string()
          .meta({ examples: ['remoteId123'] })
          .exactOptional(),
        payeeType: PayeeType2Schema.exactOptional(),
        payeeCountry: z
          .string()
          .meta({ examples: ['US'] })
          .exactOptional(),
        ofacStatus: OfacStatusV4Schema.exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(25)
          .meta({ examples: [25] })
          .exactOptional(),
        sort: z
          .string()
          .regex(/[a-zA-Z]+[:desc|:asc]/)
          .default('displayName:asc')
          .meta({ examples: ['displayName:asc'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/payees',
    sValidator('json', CreatePayeesRequestV4Schema),
    sValidator(
      'form',
      z.object({
        file: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CreatePayeesCSVRequestV4Schema),
          )
          .meta({ description: 'CSV File of payee data' })
          .exactOptional(),
        payorId: z.uuid().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v4/payees/batch/:batchId', sValidator('param', z.object({ batchId: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v4/payees/deltas',
    sValidator(
      'query',
      z.object({
        payorId: z.uuid(),
        updatedSince: z.iso.datetime({ offset: true }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .meta({ examples: [100] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/payees/payors/:payorId/invitationStatus',
    sValidator(
      'param',
      z.object({ payorId: z.uuid().meta({ examples: ['9ac75325-5dcd-42d5-b992-175d7e0a035e'] }) }),
    ),
    sValidator(
      'query',
      z.object({
        payeeId: z
          .uuid()
          .meta({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] })
          .exactOptional(),
        invitationStatus: InvitationStatusV4Schema.exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(25)
          .meta({ examples: [25] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/payees/:payeeId',
    sValidator(
      'param',
      z.object({ payeeId: z.uuid().meta({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }) }),
    ),
    sValidator('query', z.object({ sensitive: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/payees/:payeeId',
    sValidator(
      'param',
      z.object({ payeeId: z.uuid().meta({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/payees/:payeeId/invite',
    sValidator(
      'param',
      z.object({ payeeId: z.uuid().meta({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }) }),
    ),
    sValidator('json', InvitePayeeRequestV4Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/payees/:payeeId/payeeDetailsUpdate',
    sValidator(
      'param',
      z.object({ payeeId: z.uuid().meta({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }) }),
    ),
    sValidator('json', UpdatePayeeDetailsRequestV4Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/payees/:payeeId/remoteIdUpdate',
    sValidator(
      'param',
      z.object({ payeeId: z.uuid().meta({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }) }),
    ),
    sValidator('json', UpdateRemoteIdRequestV4Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/paymentaudit/fundings',
    sValidator(
      'query',
      z.object({
        payorId: z.uuid(),
        sourceAccountName: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/paymentaudit/payments',
    sValidator(
      'query',
      z.object({
        payeeId: z.uuid().exactOptional(),
        payorId: z.uuid().exactOptional(),
        payorName: z.string().exactOptional(),
        remoteId: z.string().exactOptional(),
        remoteSystemId: z.string().exactOptional(),
        status: z
          .enum([
            'ACCEPTED',
            'AWAITING_FUNDS',
            'FUNDED',
            'UNFUNDED',
            'BANK_PAYMENT_REQUESTED',
            'REJECTED',
            'ACCEPTED_BY_RAILS',
            'CONFIRMED',
            'FAILED',
            'RETURNED',
            'WITHDRAWN',
          ])
          .exactOptional(),
        transmissionType: z.enum(['ACH', 'SAME_DAY_ACH', 'WIRE', 'LOCAL', 'GACHO']).exactOptional(),
        sourceAccountName: z.string().exactOptional(),
        sourceAmountFrom: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sourceAmountTo: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sourceCurrency: z.string().exactOptional(),
        paymentAmountFrom: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        paymentAmountTo: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        paymentCurrency: z.string().exactOptional(),
        submittedDateFrom: z.iso.date().exactOptional(),
        submittedDateTo: z.iso.date().exactOptional(),
        paymentMemo: z.string().exactOptional(),
        railsId: z.string().exactOptional(),
        scheduledForDateFrom: z.iso.date().exactOptional(),
        scheduledForDateTo: z.iso.date().exactOptional(),
        scheduleStatus: z.enum(['ANY', 'SCHEDULED', 'EXECUTED', 'FAILED']).exactOptional(),
        postInstructFxStatus: z
          .enum([
            'ANY',
            'INITIATED',
            'CANCELLED',
            'EXECUTED',
            'COMPLETED',
            'RETURNED',
            'RESUBMITTED',
            'REFUNDED',
          ])
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        sort: z.string().exactOptional(),
        sensitive: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/paymentaudit/payments/:paymentId',
    sValidator('param', z.object({ paymentId: z.uuid() })),
    sValidator('query', z.object({ sensitive: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/paymentaudit/payoutStatistics',
    sValidator('query', z.object({ payorId: z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/paymentaudit/payouts',
    sValidator(
      'query',
      z.object({
        payorId: z.uuid().exactOptional(),
        payoutMemo: z.string().exactOptional(),
        status: z
          .enum([
            'ACCEPTED',
            'REJECTED',
            'SUBMITTED',
            'QUOTED',
            'INSTRUCTED',
            'COMPLETED',
            'INCOMPLETE',
            'CONFIRMED',
            'WITHDRAWN',
          ])
          .exactOptional(),
        submittedDateFrom: z.iso.date().exactOptional(),
        submittedDateTo: z.iso.date().exactOptional(),
        fromPayorName: z.string().exactOptional(),
        scheduledForDateFrom: z.iso.date().exactOptional(),
        scheduledForDateTo: z.iso.date().exactOptional(),
        scheduleStatus: z.enum(['ANY', 'SCHEDULED', 'EXECUTED', 'FAILED']).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/paymentaudit/payouts/:payoutId',
    sValidator('param', z.object({ payoutId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        remoteId: z.string().exactOptional(),
        remoteSystemId: z.string().exactOptional(),
        status: z
          .enum([
            'ACCEPTED',
            'AWAITING_FUNDS',
            'FUNDED',
            'UNFUNDED',
            'BANK_PAYMENT_REQUESTED',
            'REJECTED',
            'ACCEPTED_BY_RAILS',
            'CONFIRMED',
            'FAILED',
            'RETURNED',
            'WITHDRAWN',
          ])
          .exactOptional(),
        sourceAmountFrom: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sourceAmountTo: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        paymentAmountFrom: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        paymentAmountTo: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        submittedDateFrom: z.iso.date().exactOptional(),
        submittedDateTo: z.iso.date().exactOptional(),
        transmissionType: z.enum(['ACH', 'SAME_DAY_ACH', 'WIRE', 'LOCAL', 'GACHO']).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        sort: z.string().exactOptional(),
        sensitive: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/paymentaudit/transactions',
    sValidator(
      'query',
      z.object({
        payorId: z.uuid().exactOptional(),
        startDate: z.iso.date().exactOptional(),
        endDate: z.iso.date().exactOptional(),
        include: z.enum(['payorOnly', 'payorAndDescendants']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/payments/deltas',
    sValidator(
      'query',
      z.object({
        payorId: z.uuid(),
        updatedSince: z.iso.datetime({ offset: true }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
