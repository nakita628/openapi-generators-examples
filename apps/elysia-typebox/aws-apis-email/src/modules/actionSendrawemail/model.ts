import { t, type UnwrapSchema } from 'elysia'
import { MessageTagSchema, RawMessageDataSchema } from '../../components/schemas'

export const ActionSendrawemailModel = {
  GET_SendRawEmailQuery: t.Object({
    Source: t.Optional(t.String()),
    Destinations: t.Optional(t.Array(t.String())),
    RawMessage: t.ObjectString(
      { Data: t.Intersect([RawMessageDataSchema, t.Unknown()]) },
      { description: 'Represents the raw data of the message.' },
    ),
    FromArn: t.Optional(t.String()),
    SourceArn: t.Optional(t.String()),
    ReturnPathArn: t.Optional(t.String()),
    Tags: t.Optional(t.Array(MessageTagSchema)),
    ConfigurationSetName: t.Optional(t.String()),
    Action: t.Literal('SendRawEmail'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_SendRawEmailHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_SendRawEmailQuery: t.Object({
    Action: t.Literal('SendRawEmail'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_SendRawEmailHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionSendrawemailModel = {
  [k in keyof typeof ActionSendrawemailModel]: UnwrapSchema<(typeof ActionSendrawemailModel)[k]>
}
