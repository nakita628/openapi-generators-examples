import { t, type UnwrapSchema } from 'elysia'

export const CancelworldgenerationjobModel = {
  CancelWorldGenerationJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CancelWorldGenerationJobBody: t.Object({
    job: t.String({
      pattern: 'arn:.*',
      minLength: 1,
      maxLength: 1224,
      description: 'The Amazon Resource Name (arn) of the world generator job to cancel.',
    }),
  }),
} as const

export type CancelworldgenerationjobModel = {
  [k in keyof typeof CancelworldgenerationjobModel]: UnwrapSchema<
    (typeof CancelworldgenerationjobModel)[k]
  >
}
