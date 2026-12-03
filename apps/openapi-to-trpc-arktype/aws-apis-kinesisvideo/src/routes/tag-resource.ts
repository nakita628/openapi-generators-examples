import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagResourceOutputSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const TagResourceRouter = t.router({
  postTagResource: t.procedure
    .input(
      type({
        ResourceARN: type('string')
          .and(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe(
            'The Amazon Resource Name (ARN) of the signaling channel to which you want to add tags.',
          ),
        Tags: type(type(TagSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe(
            'A list of tags to associate with the specified signaling channel. Each tag is a key-value pair.',
          ),
      }),
    )
    .output(TagResourceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
