import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AddrecurrenceitemRequestSchema,
  ReindexrecurrenceRequestSchema,
  UpdaterecurrenceRequestSchema,
  UpdaterecurrencesettingsRequestSchema,
} from '../components'

const t = initTRPC.create()

export const subscriptionsRouter = t.router({
  getSubscriptions: t.procedure
    .input(type({ 'email?': 'string', 'cycleStatus?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscriptions: t.procedure.input(UpdaterecurrenceRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSubscriptionsMe: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSubscriptionsSettings: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSubscriptionsSettings: t.procedure
    .input(UpdaterecurrencesettingsRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsRecurrenceId: t.procedure.input(type({ recurrenceId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchSubscriptionsRecurrenceId: t.procedure
    .input(
      type({
        recurrenceId: 'string',
        deliveryDay: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        deliveryWeekday: 'string',
        status: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsRecurrenceIdAddresses: t.procedure
    .input(type({ recurrenceId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsRecurrenceIdItems: t.procedure
    .input(
      type({
        recurrenceId: 'string',
        body: type(AddrecurrenceitemRequestSchema).array().describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSubscriptionsRecurrenceIdReindex: t.procedure
    .input(
      type({
        recurrenceId: 'string',
        body: type(ReindexrecurrenceRequestSchema).array().describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsRecurrenceidAccounts: t.procedure
    .input(type({ recurrenceid: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
