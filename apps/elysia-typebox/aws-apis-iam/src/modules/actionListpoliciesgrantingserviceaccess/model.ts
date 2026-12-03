import { t, type UnwrapSchema } from 'elysia'

export const ActionListpoliciesgrantingserviceaccessModel = {
  GET_ListPoliciesGrantingServiceAccessQuery: t.Object({
    Marker: t.Optional(t.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1, maxLength: 320 })),
    Arn: t.String({
      minLength: 20,
      maxLength: 2048,
      description:
        '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
    }),
    ServiceNamespaces: t.Array(t.String({ pattern: '[\\w-]*', minLength: 1, maxLength: 64 }), {
      minItems: 1,
      maxItems: 200,
    }),
    Action: t.Literal('ListPoliciesGrantingServiceAccess'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_ListPoliciesGrantingServiceAccessHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ListPoliciesGrantingServiceAccessQuery: t.Object({
    Action: t.Literal('ListPoliciesGrantingServiceAccess'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_ListPoliciesGrantingServiceAccessHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionListpoliciesgrantingserviceaccessModel = {
  [k in keyof typeof ActionListpoliciesgrantingserviceaccessModel]: UnwrapSchema<
    (typeof ActionListpoliciesgrantingserviceaccessModel)[k]
  >
}
