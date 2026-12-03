import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListChannelsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListChannelsRouter = t.router({
  postListChannels: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'filterByName?': type('string')
          .and(/^[a-zA-Z0-9-_]*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Filters the channel list to match the specified name.'),
        'filterByRecordingConfigurationArn?': type('string')
          .and(/^$|^arn:aws:ivs:[a-z0-9-]+:[0-9]+:recording-configuration\/[a-zA-Z0-9-]+$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Filters the channel list to match the specified recording-configuration ARN.'),
      }),
    )
    .output(ListChannelsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
