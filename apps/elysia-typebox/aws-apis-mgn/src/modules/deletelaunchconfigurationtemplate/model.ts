import { t, type UnwrapSchema } from 'elysia'

export const DeletelaunchconfigurationtemplateModel = {
  DeleteLaunchConfigurationTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteLaunchConfigurationTemplateBody: t.Object({
    launchConfigurationTemplateID: t.String({
      pattern: '^lct-[0-9a-zA-Z]{17}$',
      minLength: 21,
      maxLength: 21,
      description: 'ID of resource to be deleted.',
    }),
  }),
} as const

export type DeletelaunchconfigurationtemplateModel = {
  [k in keyof typeof DeletelaunchconfigurationtemplateModel]: UnwrapSchema<
    (typeof DeletelaunchconfigurationtemplateModel)[k]
  >
}
