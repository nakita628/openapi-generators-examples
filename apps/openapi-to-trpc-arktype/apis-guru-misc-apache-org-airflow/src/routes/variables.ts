import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { VariableCollectionSchema, VariableSchema } from '../components'

const t = initTRPC.create()

export const variablesRouter = t.router({
  getVariables: t.procedure
    .input(
      type({ 'limit?': 'number.integer', 'offset?': 'number.integer >= 0', 'order_by?': 'string' }),
    )
    .output(VariableCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVariables: t.procedure
    .input(VariableSchema)
    .output(VariableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVariablesVariableKey: t.procedure
    .input(type({ variable_key: 'string' }))
    .output(VariableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVariablesVariableKey: t.procedure.input(type({ variable_key: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchVariablesVariableKey: t.procedure
    .input(type({ variable_key: 'string', 'update_mask?': 'string[]', body: VariableSchema }))
    .output(VariableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
