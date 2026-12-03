import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagKeySchema, UntagStreamOutputSchema } from '../components'

const t = initTRPC.create()

export const untagStreamRouter = t.router({
  postUntagStream: t.procedure
    .input(
      type({
        'StreamARN?': type('string')
          .and(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe(
            'The Amazon Resource Name (ARN) of the stream that you want to remove tags from.',
          ),
        'StreamName?': type('string')
          .and(/[a-zA-Z0-9_.-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The name of the stream that you want to remove tags from.'),
        TagKeyList: type(type(TagKeySchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe('A list of the keys of the tags that you want to remove.'),
      }),
    )
    .output(UntagStreamOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
