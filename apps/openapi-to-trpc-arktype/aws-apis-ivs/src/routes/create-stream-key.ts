import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CreateStreamKeyResponseSchema, TagValueSchema } from '../components'

const t = initTRPC.create()

export const CreateStreamKeyRouter = t.router({
  postCreateStreamKey: t.procedure
    .input(
      type({
        channelArn: type('string')
          .and(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('ARN of the channel for which to create the stream key.'),
        'tags?': type({ '[string]': TagValueSchema }).describe(
          'Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
        ),
      }),
    )
    .output(CreateStreamKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
