import { t, type UnwrapSchema } from 'elysia'
import { DeviceCreationFileSchema, RoleSchema, TagSchema } from '../../components/schemas'

export const WirelessDeviceImportTaskModel = {
  GetWirelessDeviceImportTaskParams: t.Object({ Id: t.String({ maxLength: 256 }) }),
  GetWirelessDeviceImportTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteWirelessDeviceImportTaskParams: t.Object({ Id: t.String({ maxLength: 256 }) }),
  DeleteWirelessDeviceImportTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateWirelessDeviceImportTaskParams: t.Object({ Id: t.String({ maxLength: 256 }) }),
  UpdateWirelessDeviceImportTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateWirelessDeviceImportTaskBody: t.Object({
    Sidewalk: t.Object(
      { DeviceCreationFile: t.Optional(t.Intersect([DeviceCreationFileSchema, t.Unknown()])) },
      { description: 'Sidewalk object information for updating an import task.' },
    ),
  }),
  StartWirelessDeviceImportTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartWirelessDeviceImportTaskBody: t.Object({
    DestinationName: t.String({
      pattern: '[a-zA-Z0-9-_]+',
      maxLength: 128,
      description:
        'The name of the Sidewalk destination that describes the IoT rule to route messages from the devices in the import task that are onboarded to AWS IoT Wireless.',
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
        DeviceCreationFile: t.Optional(t.Intersect([DeviceCreationFileSchema, t.Unknown()])),
        Role: t.Optional(t.Intersect([RoleSchema, t.Unknown()])),
      },
      { description: 'Information about an import task created for bulk provisioning.' },
    ),
  }),
} as const

export type WirelessDeviceImportTaskModel = {
  [k in keyof typeof WirelessDeviceImportTaskModel]: UnwrapSchema<
    (typeof WirelessDeviceImportTaskModel)[k]
  >
}
