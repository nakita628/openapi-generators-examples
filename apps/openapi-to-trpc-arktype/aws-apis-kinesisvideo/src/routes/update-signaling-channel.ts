import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MessageTtlSecondsSchema, UpdateSignalingChannelOutputSchema } from '../components'

const t = initTRPC.create()

export const updateSignalingChannelRouter = t.router({
  postUpdateSignalingChannel: t.procedure
    .input(
      type({
        ChannelARN: type('string')
          .and(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe(
            'The Amazon Resource Name (ARN) of the signaling channel that you want to update.',
          ),
        CurrentVersion: type('string')
          .and(/[a-zA-Z0-9]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The current version of the signaling channel that you want to update.'),
        'SingleMasterConfiguration?': type({
          'MessageTtlSeconds?': type(MessageTtlSecondsSchema).and(
            type('unknown').describe(
              'The period of time a signaling channel retains undelivered messages before they are discarded.',
            ),
          ),
        }).describe(
          'A structure that contains the configuration for the <code>SINGLE_MASTER</code> channel type.',
        ),
      }),
    )
    .output(UpdateSignalingChannelOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
