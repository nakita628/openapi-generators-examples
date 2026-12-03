import { t, type UnwrapSchema } from 'elysia'
import { ChannelRoleSchema, ListOfProtocolsSchema } from '../../components/schemas'

export const GetsignalingchannelendpointModel = {
  GetSignalingChannelEndpointHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetSignalingChannelEndpointBody: t.Object({
    ChannelARN: t.String({
      pattern: 'arn:[a-z\\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+/[a-zA-Z0-9_.-]+/[0-9]+',
      minLength: 1,
      maxLength: 1024,
      description:
        'The Amazon Resource Name (ARN) of the signalling channel for which you want to get an endpoint.',
    }),
    SingleMasterChannelEndpointConfiguration: t.Optional(
      t.Object(
        {
          Protocols: t.Optional(t.Intersect([ListOfProtocolsSchema, t.Unknown()])),
          Role: t.Optional(t.Intersect([ChannelRoleSchema, t.Unknown()])),
        },
        {
          description:
            'An object that contains the endpoint configuration for the <code>SINGLE_MASTER</code> channel type. ',
        },
      ),
    ),
  }),
} as const

export type GetsignalingchannelendpointModel = {
  [k in keyof typeof GetsignalingchannelendpointModel]: UnwrapSchema<
    (typeof GetsignalingchannelendpointModel)[k]
  >
}
