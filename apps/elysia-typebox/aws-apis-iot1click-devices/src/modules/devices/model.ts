import { t, type UnwrapSchema } from 'elysia'
import { StringSchema } from '../../components/schemas'

export const DevicesModel = {
  DescribeDeviceParams: t.Object({ deviceId: t.String() }),
  DescribeDeviceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  FinalizeDeviceClaimParams: t.Object({ deviceId: t.String() }),
  FinalizeDeviceClaimHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  FinalizeDeviceClaimBody: t.Object({
    tags: t.Optional(
      t.Record(t.String(), StringSchema, {
        description:
          '<p>A collection of key/value pairs defining the resource tags. For example, {\n "tags": {"key1": "value1", "key2": "value2"} }. For more information, see <a href="https://aws.amazon.com/answers/account-management/aws-tagging-strategies/">AWS\n Tagging Strategies</a>.</p><p>\n \n </p>',
      }),
    ),
  }),
  GetDeviceMethodsParams: t.Object({ deviceId: t.String() }),
  GetDeviceMethodsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  InvokeDeviceMethodParams: t.Object({ deviceId: t.String() }),
  InvokeDeviceMethodHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  InvokeDeviceMethodBody: t.Object({
    deviceMethod: t.Optional(
      t.Object(
        {
          DeviceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          MethodName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        },
        { description: 'The device method to invoke.' },
      ),
    ),
    deviceMethodParameters: t.Optional(
      t.String({
        description: 'A JSON encoded string containing the device method request parameters.',
      }),
    ),
  }),
  InitiateDeviceClaimParams: t.Object({ deviceId: t.String() }),
  InitiateDeviceClaimHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListDeviceEventsParams: t.Object({ deviceId: t.String() }),
  ListDeviceEventsQuery: t.Object({
    fromTimeStamp: t.Date(),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
    nextToken: t.Optional(t.String()),
    toTimeStamp: t.Date(),
  }),
  ListDeviceEventsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListDevicesQuery: t.Object({
    deviceType: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
    nextToken: t.Optional(t.String()),
  }),
  ListDevicesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UnclaimDeviceParams: t.Object({ deviceId: t.String() }),
  UnclaimDeviceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDeviceStateParams: t.Object({ deviceId: t.String() }),
  UpdateDeviceStateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDeviceStateBody: t.Object({
    enabled: t.Optional(
      t.Boolean({
        description: 'If true, the device is enabled. If false, the device is\n disabled.',
      }),
    ),
  }),
} as const

export type DevicesModel = {
  [k in keyof typeof DevicesModel]: UnwrapSchema<(typeof DevicesModel)[k]>
}
