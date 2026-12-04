import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ApiResponseSchema, EventRuleMinimalSchema, EventRuleSchema } from '../components'

const t = initTRPC.create()

export const eventrulesRouter = t.router({
  getEventrules: t.procedure
    .input(
      type({
        'offset?': 'number.integer >= 0',
        'limit?': 'number.integer >= 1 & number.integer <= 500',
        'order?': "'ASC' | 'DESC'",
      }),
    )
    .output(type(EventRuleSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventrules: t.procedure
    .input(type({ 'confidential_data?': 'number.integer', body: EventRuleMinimalSchema }))
    .output(EventRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventrulesName: t.procedure
    .input(type({ name: 'string', 'confidential_data?': 'number.integer' }))
    .output(EventRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventrulesName: t.procedure
    .input(type({ name: 'string', body: EventRuleMinimalSchema }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventrulesName: t.procedure
    .input(type({ name: 'string' }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventrulesRunName: t.procedure
    .input(type({ name: 'string' }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
