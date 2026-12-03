import { t, type UnwrapSchema } from 'elysia'

export const DescribefleetmetadataModel = {
  DescribeFleetMetadataHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeFleetMetadataBody: t.Object({
    FleetArn: t.String({
      minLength: 20,
      maxLength: 2048,
      description: 'The Amazon Resource Name (ARN) of the fleet.',
    }),
  }),
} as const

export type DescribefleetmetadataModel = {
  [k in keyof typeof DescribefleetmetadataModel]: UnwrapSchema<
    (typeof DescribefleetmetadataModel)[k]
  >
}
