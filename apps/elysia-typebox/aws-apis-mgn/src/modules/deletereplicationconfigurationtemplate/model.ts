import { t, type UnwrapSchema } from 'elysia'

export const DeletereplicationconfigurationtemplateModel = {
  DeleteReplicationConfigurationTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteReplicationConfigurationTemplateBody: t.Object({
    replicationConfigurationTemplateID: t.String({
      pattern: '^rct-[0-9a-zA-Z]{17}$',
      minLength: 21,
      maxLength: 21,
      description:
        'Request to delete Replication Configuration Template from service by Replication Configuration Template ID.',
    }),
  }),
} as const

export type DeletereplicationconfigurationtemplateModel = {
  [k in keyof typeof DeletereplicationconfigurationtemplateModel]: UnwrapSchema<
    (typeof DeletereplicationconfigurationtemplateModel)[k]
  >
}
