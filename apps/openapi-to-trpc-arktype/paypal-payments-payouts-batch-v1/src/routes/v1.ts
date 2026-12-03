import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreatePayoutRequestSchema,
  PayoutBatchSchema,
  PayoutItemSchema,
  PayoutSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1PaymentsPayouts: t.procedure
    .input(CreatePayoutRequestSchema)
    .output(PayoutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentsPayoutsId: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
        'fields?': type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
        'page?': 'number.integer >= 0 & number.integer <= 1000',
        'page_size?': 'number.integer >= 0 & number.integer <= 1000',
        'total_required?': 'boolean',
      }),
    )
    .output(PayoutBatchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentsPayoutsItemPayoutItemId: t.procedure
    .input(
      type({
        payout_item_id: type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      }),
    )
    .output(PayoutItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentsPayoutsItemPayoutItemIdCancel: t.procedure
    .input(
      type({
        payout_item_id: type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      }),
    )
    .output(PayoutItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
