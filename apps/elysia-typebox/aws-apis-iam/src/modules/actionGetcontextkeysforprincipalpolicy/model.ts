import { t, type UnwrapSchema } from 'elysia'

export const ActionGetcontextkeysforprincipalpolicyModel = {
  GET_GetContextKeysForPrincipalPolicyQuery: t.Object({
    PolicySourceArn: t.String({
      minLength: 20,
      maxLength: 2048,
      description:
        '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
    }),
    PolicyInputList: t.Optional(
      t.Array(
        t.String({
          pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
          minLength: 1,
          maxLength: 131072,
        }),
      ),
    ),
    Action: t.Literal('GetContextKeysForPrincipalPolicy'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_GetContextKeysForPrincipalPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetContextKeysForPrincipalPolicyQuery: t.Object({
    Action: t.Literal('GetContextKeysForPrincipalPolicy'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_GetContextKeysForPrincipalPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetcontextkeysforprincipalpolicyModel = {
  [k in keyof typeof ActionGetcontextkeysforprincipalpolicyModel]: UnwrapSchema<
    (typeof ActionGetcontextkeysforprincipalpolicyModel)[k]
  >
}
