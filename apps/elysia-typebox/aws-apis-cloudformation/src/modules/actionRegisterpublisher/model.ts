import { t, type UnwrapSchema } from 'elysia'

export const ActionRegisterpublisherModel = {
  GET_RegisterPublisherQuery: t.Object({
    AcceptTermsAndConditions: t.Optional(t.Boolean()),
    ConnectionArn: t.Optional(
      t.String({ pattern: 'arn:aws(-[\\w]+)*:.+:.+:[0-9]{12}:.+', minLength: 1, maxLength: 256 }),
    ),
    Action: t.Literal('RegisterPublisher'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_RegisterPublisherHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RegisterPublisherQuery: t.Object({
    Action: t.Literal('RegisterPublisher'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_RegisterPublisherHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRegisterpublisherModel = {
  [k in keyof typeof ActionRegisterpublisherModel]: UnwrapSchema<
    (typeof ActionRegisterpublisherModel)[k]
  >
}
