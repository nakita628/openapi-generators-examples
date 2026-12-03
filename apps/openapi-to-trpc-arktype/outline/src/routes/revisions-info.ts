import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { RevisionDetailSchema } from '../components'

const t = initTRPC.create()

export const revisionsInfoRouter = t.router({
  postRevisionsInfo: t.procedure
    .input(type({ id: type('string.uuid').describe('Unique identifier for the revision.') }))
    .output(type({ 'data?': RevisionDetailSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
