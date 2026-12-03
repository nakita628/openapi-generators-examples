import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  MediaStorageConfigurationStatusSchema,
  ResourceARNSchema,
  UpdateMediaStorageConfigurationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const updateMediaStorageConfigurationRouter = t.router({
  postUpdateMediaStorageConfiguration: t.procedure
    .input(
      type({
        ChannelARN: type('string')
          .and(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('The Amazon Resource Name (ARN) of the channel.'),
        MediaStorageConfiguration: type({
          'StreamARN?': type(ResourceARNSchema).and(
            type('unknown').describe('The Amazon Resource Name (ARN) of the stream '),
          ),
          'Status?': type(MediaStorageConfigurationStatusSchema).and(
            type('unknown').describe('The status of the media storage configuration.'),
          ),
        }).describe(
          'A structure that encapsulates, or contains, the media storage configuration properties.',
        ),
      }),
    )
    .output(UpdateMediaStorageConfigurationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
