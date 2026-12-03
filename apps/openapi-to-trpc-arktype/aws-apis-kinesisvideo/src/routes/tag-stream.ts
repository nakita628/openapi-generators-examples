import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagStreamOutputSchema, TagValueSchema } from '../components'

const t = initTRPC.create()

export const tagStreamRouter = t.router({
  postTagStream: t.procedure
    .input(
      type({
        'StreamARN?': type('string')
          .and(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe(
            'The Amazon Resource Name (ARN) of the resource that you want to add the tag or tags to.',
          ),
        'StreamName?': type('string')
          .and(/[a-zA-Z0-9_.-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The name of the stream that you want to add the tag or tags to.'),
        Tags: type({ '[string]': TagValueSchema }).describe(
          'A list of tags to associate with the specified stream. Each tag is a key-value pair (the value is optional).',
        ),
      }),
    )
    .output(TagStreamOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
