import { t, type UnwrapSchema } from 'elysia'

export const RegisterresourceModel = {
  RegisterResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  RegisterResourceBody: t.Object({
    ResourceArn: t.String({
      description: 'The Amazon Resource Name (ARN) of the resource that you want to register.',
    }),
    UseServiceLinkedRole: t.Optional(
      t.Boolean({
        description:
          '<p>Designates an Identity and Access Management (IAM) service-linked role by registering this role with the Data Catalog. A service-linked role is a unique type of IAM role that is linked directly to Lake Formation.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/service-linked-roles.html">Using Service-Linked Roles for Lake Formation</a>.</p>',
      }),
    ),
    RoleArn: t.Optional(
      t.String({
        pattern: 'arn:aws:iam::[0-9]*:role/.*',
        description: 'The identifier for the role that registers the resource.',
      }),
    ),
    WithFederation: t.Optional(
      t.Boolean({ description: 'Whether or not the resource is a federated resource.' }),
    ),
  }),
} as const

export type RegisterresourceModel = {
  [k in keyof typeof RegisterresourceModel]: UnwrapSchema<(typeof RegisterresourceModel)[k]>
}
