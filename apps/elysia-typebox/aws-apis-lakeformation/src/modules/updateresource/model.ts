import { t, type UnwrapSchema } from 'elysia'

export const UpdateresourceModel = {
  UpdateResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateResourceBody: t.Object({
    RoleArn: t.String({
      pattern: 'arn:aws:iam::[0-9]*:role/.*',
      description: 'The new role to use for the given resource registered in Lake Formation.',
    }),
    ResourceArn: t.String({ description: 'The resource ARN.' }),
    WithFederation: t.Optional(
      t.Boolean({ description: 'Whether or not the resource is a federated resource.' }),
    ),
  }),
} as const

export type UpdateresourceModel = {
  [k in keyof typeof UpdateresourceModel]: UnwrapSchema<(typeof UpdateresourceModel)[k]>
}
