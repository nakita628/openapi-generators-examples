import { t, type UnwrapSchema } from 'elysia'

export const V1Model = {
  GetIceServerConfigHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetIceServerConfigBody: t.Object({
    ChannelARN: t.String({
      pattern: 'arn:aws:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+/[a-zA-Z0-9_.-]+/[0-9]+',
      minLength: 1,
      maxLength: 1024,
      description:
        'The ARN of the signaling channel to be used for the peer-to-peer connection between configured peers. ',
    }),
    ClientId: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9_.-]+',
        minLength: 1,
        maxLength: 256,
        description:
          'Unique identifier for the viewer. Must be unique within the signaling channel.',
      }),
    ),
    Service: t.Optional(
      t.Literal('TURN', {
        description:
          'Specifies the desired service. Currently, <code>TURN</code> is the only valid value.',
      }),
    ),
    Username: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9_.-]+',
        minLength: 1,
        maxLength: 256,
        description: 'An optional user ID to be associated with the credentials.',
      }),
    ),
  }),
  SendAlexaOfferToMasterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  SendAlexaOfferToMasterBody: t.Object({
    ChannelARN: t.String({
      pattern: 'arn:aws:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+/[a-zA-Z0-9_.-]+/[0-9]+',
      minLength: 1,
      maxLength: 1024,
      description:
        'The ARN of the signaling channel by which Alexa and the master peer communicate.',
    }),
    SenderClientId: t.String({
      pattern: '[a-zA-Z0-9_.-]+',
      minLength: 1,
      maxLength: 256,
      description: 'The unique identifier for the sender client.',
    }),
    MessagePayload: t.String({
      pattern: '[a-zA-Z0-9+/=]+',
      minLength: 1,
      maxLength: 10000,
      description: 'The base64-encoded SDP offer content.',
    }),
  }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
