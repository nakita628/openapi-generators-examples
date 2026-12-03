import { t, type UnwrapSchema } from 'elysia'
import { TagSchema, AttributeValueSchema } from '../../components/schemas'

export const ActionCreatetopicModel = {
  GET_CreateTopicQuery: t.Object({
    Name: t.String(),
    Attributes: t.Optional(t.Record(t.String(), AttributeValueSchema)),
    Tags: t.Optional(t.Array(TagSchema)),
    DataProtectionPolicy: t.Optional(t.String()),
    Action: t.Literal('CreateTopic'),
    Version: t.Literal('2010-03-31'),
  }),
  GET_CreateTopicHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateTopicQuery: t.Object({
    Action: t.Literal('CreateTopic'),
    Version: t.Literal('2010-03-31'),
  }),
  POST_CreateTopicHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatetopicModel = {
  [k in keyof typeof ActionCreatetopicModel]: UnwrapSchema<(typeof ActionCreatetopicModel)[k]>
}
