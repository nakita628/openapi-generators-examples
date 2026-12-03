import { t, type UnwrapSchema } from 'elysia'

export const DescribefleetModel = {
  DescribeFleetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeFleetBody: t.Object({
    fleet: t.String({
      pattern: 'arn:.*',
      minLength: 1,
      maxLength: 1224,
      description: 'The Amazon Resource Name (ARN) of the fleet.',
    }),
  }),
} as const

export type DescribefleetModel = {
  [k in keyof typeof DescribefleetModel]: UnwrapSchema<(typeof DescribefleetModel)[k]>
}
