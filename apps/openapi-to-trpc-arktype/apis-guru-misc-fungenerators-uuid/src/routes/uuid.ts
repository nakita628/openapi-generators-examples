import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const uuidRouter = t.router({
  getUuid: t.procedure.input(type({ 'count?': 'number.integer' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUuid: t.procedure.input(type({ uuidstr: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUuidVersionVersion: t.procedure
    .input(
      type({
        'count?': 'number.integer',
        version: 'number.integer',
        'type?': 'string',
        'text?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
