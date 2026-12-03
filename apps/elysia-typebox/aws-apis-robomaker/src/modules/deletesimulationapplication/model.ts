import { t, type UnwrapSchema } from 'elysia'

export const DeletesimulationapplicationModel = {
  DeleteSimulationApplicationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteSimulationApplicationBody: t.Object({
    application: t.String({
      pattern: 'arn:.*',
      minLength: 1,
      maxLength: 1224,
      description: 'The application information for the simulation application to delete.',
    }),
    applicationVersion: t.Optional(
      t.String({
        pattern: '(\\$LATEST)|[0-9]*',
        minLength: 1,
        maxLength: 255,
        description: 'The version of the simulation application to delete.',
      }),
    ),
  }),
} as const

export type DeletesimulationapplicationModel = {
  [k in keyof typeof DeletesimulationapplicationModel]: UnwrapSchema<
    (typeof DeletesimulationapplicationModel)[k]
  >
}
