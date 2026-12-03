import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GetIceServerConfigResponseSchema,
  SendAlexaOfferToMasterResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1GetIceServerConfig: t.procedure
    .input(
      type({
        ChannelARN: type('string')
          .and(/arn:aws:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe(
            'The ARN of the signaling channel to be used for the peer-to-peer connection between configured peers. ',
          ),
        'ClientId?': type('string')
          .and(/[a-zA-Z0-9_.-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'Unique identifier for the viewer. Must be unique within the signaling channel.',
          ),
        'Service?': type("'TURN'").describe(
          'Specifies the desired service. Currently, <code>TURN</code> is the only valid value.',
        ),
        'Username?': type('string')
          .and(/[a-zA-Z0-9_.-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('An optional user ID to be associated with the credentials.'),
      }),
    )
    .output(GetIceServerConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SendAlexaOfferToMaster: t.procedure
    .input(
      type({
        ChannelARN: type('string')
          .and(/arn:aws:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe(
            'The ARN of the signaling channel by which Alexa and the master peer communicate.',
          ),
        SenderClientId: type('string')
          .and(/[a-zA-Z0-9_.-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The unique identifier for the sender client.'),
        MessagePayload: type('string')
          .and(/[a-zA-Z0-9+\/=]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          )
          .describe('The base64-encoded SDP offer content.'),
      }),
    )
    .output(SendAlexaOfferToMasterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
