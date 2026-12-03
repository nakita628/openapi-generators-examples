import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletepolicyversionModel = {
  GET_DeletePolicyVersionQuery: t.Object({
    PolicyArn: t.String({
      minLength: 20,
      maxLength: 2048,
      description:
        '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
    }),
    VersionId: t.String({ pattern: 'v[1-9][0-9]*(\\.[A-Za-z0-9-]*)?' }),
    Action: t.Literal('DeletePolicyVersion'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_DeletePolicyVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeletePolicyVersionQuery: t.Object({
    Action: t.Literal('DeletePolicyVersion'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_DeletePolicyVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletepolicyversionModel = {
  [k in keyof typeof ActionDeletepolicyversionModel]: UnwrapSchema<
    (typeof ActionDeletepolicyversionModel)[k]
  >
}
