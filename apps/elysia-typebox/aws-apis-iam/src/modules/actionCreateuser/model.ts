import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const ActionCreateuserModel = {
  GET_CreateUserQuery: t.Object({
    Path: t.Optional(
      t.String({
        pattern: '(\\u002F)|(\\u002F[\\u0021-\\u007E]+\\u002F)',
        minLength: 1,
        maxLength: 512,
      }),
    ),
    UserName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 64 }),
    PermissionsBoundary: t.Optional(
      t.String({
        minLength: 20,
        maxLength: 2048,
        description:
          '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
      }),
    ),
    Tags: t.Optional(t.Array(TagSchema, { maxItems: 50 })),
    Action: t.Literal('CreateUser'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_CreateUserHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateUserQuery: t.Object({
    Action: t.Literal('CreateUser'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_CreateUserHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreateuserModel = {
  [k in keyof typeof ActionCreateuserModel]: UnwrapSchema<(typeof ActionCreateuserModel)[k]>
}
