import { t, type UnwrapSchema } from 'elysia'

export const UpdateresourceshareModel = {
  UpdateResourceShareHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateResourceShareBody: t.Object({
    resourceShareArn: t.String({
      description:
        'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to modify.',
    }),
    name: t.Optional(
      t.String({
        description: 'If specified, the new name that you want to attach to the resource share.',
      }),
    ),
    allowExternalPrincipals: t.Optional(
      t.Boolean({
        description:
          'Specifies whether principals outside your organization in Organizations can be associated with a resource share.',
      }),
    ),
    clientToken: t.Optional(
      t.String({
        description:
          '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
      }),
    ),
  }),
} as const

export type UpdateresourceshareModel = {
  [k in keyof typeof UpdateresourceshareModel]: UnwrapSchema<(typeof UpdateresourceshareModel)[k]>
}
