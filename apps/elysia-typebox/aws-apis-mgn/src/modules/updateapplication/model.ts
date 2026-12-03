import { t, type UnwrapSchema } from 'elysia'

export const UpdateapplicationModel = {
  UpdateApplicationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateApplicationBody: t.Object({
    applicationID: t.String({
      pattern: '^app-[0-9a-zA-Z]{17}$',
      minLength: 21,
      maxLength: 21,
      description: 'Application ID.',
    }),
    description: t.Optional(
      t.String({
        pattern: '^[^\\x00]*$',
        minLength: 0,
        maxLength: 600,
        description: 'Application description.',
      }),
    ),
    name: t.Optional(
      t.String({
        pattern: '^[^\\s\\x00]( *[^\\s\\x00])*$',
        minLength: 1,
        maxLength: 256,
        description: 'Application name.',
      }),
    ),
  }),
} as const

export type UpdateapplicationModel = {
  [k in keyof typeof UpdateapplicationModel]: UnwrapSchema<(typeof UpdateapplicationModel)[k]>
}
