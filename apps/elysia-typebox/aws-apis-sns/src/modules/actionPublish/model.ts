import { t, type UnwrapSchema } from 'elysia'
import { MessageAttributeValueSchema } from '../../components/schemas'

export const ActionPublishModel = {
  GET_PublishQuery: t.Object({
    TopicArn: t.Optional(t.String()),
    TargetArn: t.Optional(t.String()),
    PhoneNumber: t.Optional(t.String()),
    Message: t.String(),
    Subject: t.Optional(t.String()),
    MessageStructure: t.Optional(t.String()),
    MessageAttributes: t.Optional(t.Record(t.String(), MessageAttributeValueSchema)),
    MessageDeduplicationId: t.Optional(t.String()),
    MessageGroupId: t.Optional(t.String()),
    Action: t.Literal('Publish'),
    Version: t.Literal('2010-03-31'),
  }),
  GET_PublishHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_PublishQuery: t.Object({ Action: t.Literal('Publish'), Version: t.Literal('2010-03-31') }),
  POST_PublishHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionPublishModel = {
  [k in keyof typeof ActionPublishModel]: UnwrapSchema<(typeof ActionPublishModel)[k]>
}
