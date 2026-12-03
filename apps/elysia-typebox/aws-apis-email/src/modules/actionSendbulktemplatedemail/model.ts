import { t, type UnwrapSchema } from 'elysia'
import { BulkEmailDestinationSchema, MessageTagSchema } from '../../components/schemas'

export const ActionSendbulktemplatedemailModel = {
  GET_SendBulkTemplatedEmailQuery: t.Object({
    Source: t.String(),
    SourceArn: t.Optional(t.String()),
    ReplyToAddresses: t.Optional(t.Array(t.String())),
    ReturnPath: t.Optional(t.String()),
    ReturnPathArn: t.Optional(t.String()),
    ConfigurationSetName: t.Optional(t.String()),
    DefaultTags: t.Optional(t.Array(MessageTagSchema)),
    Template: t.String(),
    TemplateArn: t.Optional(t.String()),
    DefaultTemplateData: t.Optional(t.String({ maxLength: 262144 })),
    Destinations: t.Array(BulkEmailDestinationSchema),
    Action: t.Literal('SendBulkTemplatedEmail'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_SendBulkTemplatedEmailHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_SendBulkTemplatedEmailQuery: t.Object({
    Action: t.Literal('SendBulkTemplatedEmail'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_SendBulkTemplatedEmailHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionSendbulktemplatedemailModel = {
  [k in keyof typeof ActionSendbulktemplatedemailModel]: UnwrapSchema<
    (typeof ActionSendbulktemplatedemailModel)[k]
  >
}
