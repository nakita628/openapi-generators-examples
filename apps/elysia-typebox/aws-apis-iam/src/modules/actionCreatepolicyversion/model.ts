import { t, type UnwrapSchema } from 'elysia'

export const ActionCreatepolicyversionModel = {
  GET_CreatePolicyVersionQuery: t.Object({
    PolicyArn: t.String({
      minLength: 20,
      maxLength: 2048,
      description:
        '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
    }),
    PolicyDocument: t.String({
      pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
      minLength: 1,
      maxLength: 131072,
    }),
    SetAsDefault: t.Optional(t.Boolean()),
    Action: t.Literal('CreatePolicyVersion'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_CreatePolicyVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreatePolicyVersionQuery: t.Object({
    Action: t.Literal('CreatePolicyVersion'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_CreatePolicyVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatepolicyversionModel = {
  [k in keyof typeof ActionCreatepolicyversionModel]: UnwrapSchema<
    (typeof ActionCreatepolicyversionModel)[k]
  >
}
