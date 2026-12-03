import { t, type UnwrapSchema } from 'elysia'

export const DescribesimulationapplicationModel = {
  DescribeSimulationApplicationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeSimulationApplicationBody: t.Object({
    application: t.String({
      pattern: 'arn:.*',
      minLength: 1,
      maxLength: 1224,
      description: 'The application information for the simulation application.',
    }),
    applicationVersion: t.Optional(
      t.String({
        pattern: '(\\$LATEST)|[0-9]*',
        minLength: 1,
        maxLength: 255,
        description: 'The version of the simulation application to describe.',
      }),
    ),
  }),
} as const

export type DescribesimulationapplicationModel = {
  [k in keyof typeof DescribesimulationapplicationModel]: UnwrapSchema<
    (typeof DescribesimulationapplicationModel)[k]
  >
}
