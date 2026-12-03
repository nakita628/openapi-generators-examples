import { t, type UnwrapSchema } from 'elysia'

export const DeleteapplicationModel = {
  DeleteApplicationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteApplicationBody: t.Object({
    applicationID: t.String({
      pattern: '^app-[0-9a-zA-Z]{17}$',
      minLength: 21,
      maxLength: 21,
      description: 'Application ID.',
    }),
  }),
} as const

export type DeleteapplicationModel = {
  [k in keyof typeof DeleteapplicationModel]: UnwrapSchema<(typeof DeleteapplicationModel)[k]>
}
