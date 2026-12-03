import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AddTriggerRequestSchema,
  AddTriggerResponseSchema,
  CriteriaOperandSchema,
  CriteriaSchema,
  GetAllTriggersResponseSchema,
} from '../components'

const t = initTRPC.create()

export const triggersRouter = t.router({
  getTriggers: t.procedure.output(GetAllTriggersResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postTriggers: t.procedure
    .input(AddTriggerRequestSchema)
    .output(AddTriggerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTriggersTrigger: t.procedure
    .input(
      type({
        trigger: 'string',
        criteria: type(CriteriaSchema).or(CriteriaOperandSchema),
        name: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTriggersTrigger: t.procedure.input(type({ trigger: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
