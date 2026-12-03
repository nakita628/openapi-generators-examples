import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SourceServerIDSchema, StartTestResponseSchema, TagValueSchema } from '../components'

const t = initTRPC.create()

export const StartTestRouter = t.router({
  postStartTest: t.procedure
    .input(
      type({
        sourceServerIDs: type(type(SourceServerIDSchema).array())
          .and(type('1 <= unknown[] <= 200'))
          .describe('Start Test for Source Server IDs.'),
        'tags?': type({ '[string]': TagValueSchema }).describe('Start Test by Tags.'),
      }),
    )
    .output(StartTestResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
