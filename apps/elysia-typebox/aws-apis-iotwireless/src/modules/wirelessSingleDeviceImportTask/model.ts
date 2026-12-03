import { t, type UnwrapSchema } from 'elysia'
import { SidewalkManufacturingSnSchema, TagSchema } from '../../components/schemas'

export const WirelessSingleDeviceImportTaskModel = {
  StartSingleWirelessDeviceImportTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartSingleWirelessDeviceImportTaskBody: t.Object({
    DestinationName: t.String({
      pattern: '[a-zA-Z0-9-_]+',
      maxLength: 128,
      description:
        'The name of the Sidewalk destination that describes the IoT rule to route messages from the device in the import task that will be onboarded to AWS IoT Wireless.',
    }),
    ClientRequestToken: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9-_]+$',
        minLength: 1,
        maxLength: 64,
        description:
          'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
      }),
    ),
    DeviceName: t.Optional(
      t.String({
        description: 'The name of the wireless device for which an import task is being started.',
      }),
    ),
    Tags: t.Optional(
      t.Array(TagSchema, {
        minItems: 0,
        maxItems: 200,
        description:
          'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
      }),
    ),
    Sidewalk: t.Object(
      {
        SidewalkManufacturingSn: t.Optional(
          t.Intersect([SidewalkManufacturingSnSchema, t.Unknown()]),
        ),
      },
      {
        description: 'Information about an import task created for an individual Sidewalk device.',
      },
    ),
  }),
} as const

export type WirelessSingleDeviceImportTaskModel = {
  [k in keyof typeof WirelessSingleDeviceImportTaskModel]: UnwrapSchema<
    (typeof WirelessSingleDeviceImportTaskModel)[k]
  >
}
