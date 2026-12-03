import { t, type UnwrapSchema } from 'elysia'

export const RestartsimulationjobModel = {
  RestartSimulationJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  RestartSimulationJobBody: t.Object({
    job: t.String({
      pattern: 'arn:.*',
      minLength: 1,
      maxLength: 1224,
      description: 'The Amazon Resource Name (ARN) of the simulation job.',
    }),
  }),
} as const

export type RestartsimulationjobModel = {
  [k in keyof typeof RestartsimulationjobModel]: UnwrapSchema<(typeof RestartsimulationjobModel)[k]>
}
