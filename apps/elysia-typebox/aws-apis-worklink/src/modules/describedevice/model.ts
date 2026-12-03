import { t, type UnwrapSchema } from 'elysia'

export const DescribedeviceModel = {
  DescribeDeviceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeDeviceBody: t.Object({
    FleetArn: t.String({ minLength: 20, maxLength: 2048, description: 'The ARN of the fleet.' }),
    DeviceId: t.String({
      minLength: 1,
      maxLength: 256,
      description: "A unique identifier for a registered user's device.",
    }),
  }),
} as const

export type DescribedeviceModel = {
  [k in keyof typeof DescribedeviceModel]: UnwrapSchema<(typeof DescribedeviceModel)[k]>
}
