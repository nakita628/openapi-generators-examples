import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { RevisionSchema } from '../components'

const t = initTRPC.create()

export const revisionsUpdateRouter = t.router({
  postRevisionsUpdate: t.procedure
    .input(
      type({
        id: type('string.uuid').describe('Unique identifier for the revision.'),
        name: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the revision, or `null` to remove an existing name.'),
      }),
    )
    .output(type({ 'data?': RevisionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
