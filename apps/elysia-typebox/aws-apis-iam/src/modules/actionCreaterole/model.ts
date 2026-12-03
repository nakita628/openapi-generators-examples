import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const ActionCreateroleModel = {
  GET_CreateRoleQuery: t.Object({
    Path: t.Optional(
      t.String({
        pattern: '(\\u002F)|(\\u002F[\\u0021-\\u007E]+\\u002F)',
        minLength: 1,
        maxLength: 512,
      }),
    ),
    RoleName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 64 }),
    AssumeRolePolicyDocument: t.String({
      pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
      minLength: 1,
      maxLength: 131072,
    }),
    Description: t.Optional(
      t.String({
        pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]*',
        maxLength: 1000,
      }),
    ),
    MaxSessionDuration: t.Optional(t.Integer({ minimum: 3600, maximum: 43200 })),
    PermissionsBoundary: t.Optional(
      t.String({
        minLength: 20,
        maxLength: 2048,
        description:
          '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
      }),
    ),
    Tags: t.Optional(t.Array(TagSchema, { maxItems: 50 })),
    Action: t.Literal('CreateRole'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_CreateRoleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateRoleQuery: t.Object({
    Action: t.Literal('CreateRole'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_CreateRoleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreateroleModel = {
  [k in keyof typeof ActionCreateroleModel]: UnwrapSchema<(typeof ActionCreateroleModel)[k]>
}
