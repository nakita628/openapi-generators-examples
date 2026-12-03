import { t, type UnwrapSchema } from 'elysia'

export const GetGroupConfigurationModel = {
  GetGroupConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetGroupConfigurationBody: t.Object({
    Group: t.Optional(
      t.String({
        pattern:
          '(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\\d{1}:[0-9]{12}:group/)?[a-zA-Z0-9_\\.-]{1,300}',
        minLength: 1,
        maxLength: 1600,
        description:
          'The name or the ARN of the resource group for which you want to retrive the service configuration.',
      }),
    ),
  }),
} as const

export type GetGroupConfigurationModel = {
  [k in keyof typeof GetGroupConfigurationModel]: UnwrapSchema<
    (typeof GetGroupConfigurationModel)[k]
  >
}
