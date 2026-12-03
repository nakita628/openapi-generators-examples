import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const changesRouter = t.router({
  getChanges: t.procedure
    .input(type({ 'limit?': 'number', 'since?': 'number' }))
    .output(
      type({
        'Changes?': type(type({})).array().describe('The individual changes'),
        'Done?': type('boolean').describe(
          'Whether the last reported change is the last of the full history',
        ),
        'Last?': type('number').describe(
          'The index of the last reported change, can be used for the `since` argument in subsequent calls to this route',
        ),
      }).describe('The list of changes'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChanges: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
