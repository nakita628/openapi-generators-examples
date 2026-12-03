import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ActionCollectionSchema } from '../components'

const t = initTRPC.create()

export const permissionsRouter = t.router({
  getPermissions: t.procedure
    .input(type({ 'limit?': 'number.integer', 'offset?': 'number.integer >= 0' }))
    .output(ActionCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
