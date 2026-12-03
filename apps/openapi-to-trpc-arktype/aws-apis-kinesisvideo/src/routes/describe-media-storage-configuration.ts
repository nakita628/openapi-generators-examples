import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeMediaStorageConfigurationOutputSchema } from '../components'

const t = initTRPC.create()

export const describeMediaStorageConfigurationRouter = t.router({
  postDescribeMediaStorageConfiguration: t.procedure
    .input(
      type({
        'ChannelName?': type('string')
          .and(/[a-zA-Z0-9_.-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The name of the channel.'),
        'ChannelARN?': type('string')
          .and(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('The Amazon Resource Name (ARN) of the channel.'),
      }),
    )
    .output(DescribeMediaStorageConfigurationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
