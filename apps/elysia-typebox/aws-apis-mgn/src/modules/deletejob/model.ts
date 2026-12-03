import { t, type UnwrapSchema } from 'elysia'

export const DeletejobModel = {
  DeleteJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteJobBody: t.Object({
    jobID: t.String({
      pattern: '^mgnjob-[0-9a-zA-Z]{17}$',
      minLength: 24,
      maxLength: 24,
      description: 'Request to delete Job from service by Job ID.',
    }),
  }),
} as const

export type DeletejobModel = {
  [k in keyof typeof DeletejobModel]: UnwrapSchema<(typeof DeletejobModel)[k]>
}
