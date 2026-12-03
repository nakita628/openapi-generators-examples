import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MethodsSchema } from '../components'

const t = initTRPC.create()

export const methodsRouter = t.router({
  getMethods: t.procedure
    .output(
      type({
        action: type("'listTechniques'").describe('The id of the action'),
        data: type({ methods: MethodsSchema }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMethodsReload: t.procedure
    .output(
      type({
        action: type("'listTechniques'").describe('The id of the action'),
        data: type({ methods: MethodsSchema }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
