import { t, type UnwrapSchema } from 'elysia'

export const ActionListchangesetsModel = {
  GET_ListChangeSetsQuery: t.Object({
    StackName: t.String({
      pattern: '([a-zA-Z][-a-zA-Z0-9]*)|(arn:\\b(aws|aws-us-gov|aws-cn)\\b:[-a-zA-Z0-9:/._+]*)',
      minLength: 1,
    }),
    NextToken: t.Optional(t.String({ minLength: 1, maxLength: 1024 })),
    Action: t.Literal('ListChangeSets'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_ListChangeSetsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ListChangeSetsQuery: t.Object({
    NextToken: t.Optional(t.String()),
    Action: t.Literal('ListChangeSets'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_ListChangeSetsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionListchangesetsModel = {
  [k in keyof typeof ActionListchangesetsModel]: UnwrapSchema<(typeof ActionListchangesetsModel)[k]>
}
