import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StatusOKSchema } from '../components'

const t = initTRPC.create()

export const configRouter = t.router({
  getConfig: t.procedure
    .input(type({ 'pid?': 'string' }))
    .output(
      type(type({ 'status?': StatusOKSchema, 'path?': 'string' })).or(
        type({ 'status?': "'NOT_ALLOWED'" }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
