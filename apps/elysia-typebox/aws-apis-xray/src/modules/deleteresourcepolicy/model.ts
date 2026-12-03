import { t, type UnwrapSchema } from 'elysia'

export const DeleteresourcepolicyModel = {
  DeleteResourcePolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteResourcePolicyBody: t.Object({
    PolicyName: t.String({
      pattern: '[\\w+=,.@-]+',
      minLength: 1,
      maxLength: 128,
      description: 'The name of the resource policy to delete.',
    }),
    PolicyRevisionId: t.Optional(
      t.String({
        description:
          'Specifies a specific policy revision to delete. Provide a <code>PolicyRevisionId</code> to ensure an atomic delete operation. If the provided revision id does not match the latest policy revision id, an <code>InvalidPolicyRevisionIdException</code> exception is returned. ',
      }),
    ),
  }),
} as const

export type DeleteresourcepolicyModel = {
  [k in keyof typeof DeleteresourcepolicyModel]: UnwrapSchema<(typeof DeleteresourcepolicyModel)[k]>
}
