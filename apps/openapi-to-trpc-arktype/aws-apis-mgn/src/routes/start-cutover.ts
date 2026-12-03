import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SourceServerIDSchema, StartCutoverResponseSchema, TagValueSchema } from '../components'

const t = initTRPC.create()

export const StartCutoverRouter = t.router({
  postStartCutover: t.procedure
    .input(
      type({
        sourceServerIDs: type(type(SourceServerIDSchema).array())
          .and(type('1 <= unknown[] <= 200'))
          .describe('Start Cutover by Source Server IDs.'),
        'tags?': type({ '[string]': TagValueSchema }).describe('Start Cutover by Tags.'),
      }),
    )
    .output(StartCutoverResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
