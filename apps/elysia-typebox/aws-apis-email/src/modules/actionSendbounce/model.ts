import { t, type UnwrapSchema } from 'elysia'
import {
  ArrivalDateSchema,
  BouncedRecipientInfoSchema,
  ExtensionFieldListSchema,
  ReportingMtaSchema,
} from '../../components/schemas'

export const ActionSendbounceModel = {
  GET_SendBounceQuery: t.Object({
    OriginalMessageId: t.String(),
    BounceSender: t.String(),
    Explanation: t.Optional(t.String()),
    MessageDsn: t.Optional(
      t.ObjectString(
        {
          ReportingMta: t.Intersect([ReportingMtaSchema, t.Unknown()]),
          ArrivalDate: t.Optional(t.Intersect([ArrivalDateSchema, t.Unknown()])),
          ExtensionFields: t.Optional(t.Intersect([ExtensionFieldListSchema, t.Unknown()])),
        },
        {
          description:
            '<p>Message-related information to include in the Delivery Status Notification (DSN) when an email that Amazon SES receives on your behalf bounces.</p> <p>For information about receiving email through Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email.html">Amazon SES Developer Guide</a>.</p>',
        },
      ),
    ),
    BouncedRecipientInfoList: t.Array(BouncedRecipientInfoSchema),
    BounceSenderArn: t.Optional(t.String()),
    Action: t.Literal('SendBounce'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_SendBounceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_SendBounceQuery: t.Object({
    Action: t.Literal('SendBounce'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_SendBounceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionSendbounceModel = {
  [k in keyof typeof ActionSendbounceModel]: UnwrapSchema<(typeof ActionSendbounceModel)[k]>
}
