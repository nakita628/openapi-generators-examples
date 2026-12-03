import { t, type UnwrapSchema } from 'elysia'
import { ChannelNameSchema, ComparisonOperatorSchema } from '../../components/schemas'

export const ListsignalingchannelsModel = {
  ListSignalingChannelsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListSignalingChannelsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListSignalingChannelsBody: t.Object({
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 10000,
        description:
          'The maximum number of channels to return in the response. The default is 500.',
      }),
    ),
    NextToken: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9+/=]*',
        minLength: 0,
        maxLength: 512,
        description:
          'If you specify this parameter, when the result of a <code>ListSignalingChannels</code> operation is truncated, the call returns the <code>NextToken</code> in the response. To get another batch of channels, provide this token in your next request.',
      }),
    ),
    ChannelNameCondition: t.Optional(
      t.Object(
        {
          ComparisonOperator: t.Optional(t.Intersect([ComparisonOperatorSchema, t.Unknown()])),
          ComparisonValue: t.Optional(t.Intersect([ChannelNameSchema, t.Unknown()])),
        },
        {
          description:
            'An optional input parameter for the <code>ListSignalingChannels</code> API. When this parameter is specified while invoking <code>ListSignalingChannels</code>, the API returns only the channels that satisfy a condition specified in <code>ChannelNameCondition</code>.',
        },
      ),
    ),
  }),
} as const

export type ListsignalingchannelsModel = {
  [k in keyof typeof ListsignalingchannelsModel]: UnwrapSchema<
    (typeof ListsignalingchannelsModel)[k]
  >
}
