import { t, type UnwrapSchema } from 'elysia'

export const PutresourcepolicyModel = {
  PutResourcePolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutResourcePolicyBody: t.Object({
    PolicyName: t.String({
      pattern: '[\\w+=,.@-]+',
      minLength: 1,
      maxLength: 128,
      description:
        'The name of the resource policy. Must be unique within a specific Amazon Web Services account.',
    }),
    PolicyDocument: t.String({
      description: 'The resource policy document, which can be up to 5kb in size.',
    }),
    PolicyRevisionId: t.Optional(
      t.String({
        description:
          '<p>Specifies a specific policy revision, to ensure an atomic create operation. By default the resource policy is created if it does not exist, or updated with an incremented revision id. The revision id is unique to each policy in the account.</p> <p>If the policy revision id does not match the latest revision id, the operation will fail with an <code>InvalidPolicyRevisionIdException</code> exception. You can also provide a <code>PolicyRevisionId</code> of 0. In this case, the operation will fail with an <code>InvalidPolicyRevisionIdException</code> exception if a resource policy with the same name already exists. </p>',
      }),
    ),
    BypassPolicyLockoutCheck: t.Optional(
      t.Boolean({
        description:
          '<p>A flag to indicate whether to bypass the resource policy lockout safety check.</p> <important> <p>Setting this value to true increases the risk that the policy becomes unmanageable. Do not set this value to true indiscriminately.</p> </important> <p>Use this parameter only when you include a policy in the request and you intend to prevent the principal that is making the request from making a subsequent <code>PutResourcePolicy</code> request.</p> <p>The default value is false.</p>',
      }),
    ),
  }),
} as const

export type PutresourcepolicyModel = {
  [k in keyof typeof PutresourcepolicyModel]: UnwrapSchema<(typeof PutresourcepolicyModel)[k]>
}
