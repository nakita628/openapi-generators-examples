import { t, type UnwrapSchema } from 'elysia'

export const ReplacepermissionassociationsModel = {
  ReplacePermissionAssociationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ReplacePermissionAssociationsBody: t.Object({
    fromPermissionArn: t.String({
      description:
        'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission that you want to replace.',
    }),
    fromPermissionVersion: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Specifies that you want to updated the permissions for only those resource shares that use the specified version of the managed permission.',
      }),
    ),
    toPermissionArn: t.String({
      description:
        '<p>Specifies the ARN of the managed permission that you want to associate with resource shares in place of the one specified by <code>fromPerssionArn</code> and <code>fromPermissionVersion</code>.</p> <p>The operation always associates the version that is currently the default for the specified managed permission.</p>',
    }),
    clientToken: t.Optional(
      t.String({
        description:
          '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
      }),
    ),
  }),
} as const

export type ReplacepermissionassociationsModel = {
  [k in keyof typeof ReplacepermissionassociationsModel]: UnwrapSchema<
    (typeof ReplacepermissionassociationsModel)[k]
  >
}
