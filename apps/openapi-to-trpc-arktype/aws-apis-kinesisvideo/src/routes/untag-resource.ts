import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagKeySchema, UntagResourceOutputSchema } from '../components'

const t = initTRPC.create()

export const UntagResourceRouter = t.router({
  postUntagResource: t.procedure
    .input(
      type({
        ResourceARN: type('string')
          .and(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe(
            'The Amazon Resource Name (ARN) of the signaling channel from which you want to remove tags.',
          ),
        TagKeyList: type(type(TagKeySchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe('A list of the keys of the tags that you want to remove.'),
      }),
    )
    .output(UntagResourceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
