import { t, type UnwrapSchema } from 'elysia'
import { StartTimeSchema, SupportedRfRegionSchema, TagSchema } from '../../components/schemas'

export const FuotaTasksModel = {
  AssociateMulticastGroupWithFuotaTaskParams: t.Object({
    Id: t.String({ maxLength: 256, description: 'The ID of a FUOTA task.' }),
  }),
  AssociateMulticastGroupWithFuotaTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AssociateMulticastGroupWithFuotaTaskBody: t.Object({
    MulticastGroupId: t.String({ maxLength: 256, description: 'The ID of the multicast group.' }),
  }),
  AssociateWirelessDeviceWithFuotaTaskParams: t.Object({
    Id: t.String({ maxLength: 256, description: 'The ID of a FUOTA task.' }),
  }),
  AssociateWirelessDeviceWithFuotaTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AssociateWirelessDeviceWithFuotaTaskBody: t.Object({
    WirelessDeviceId: t.String({ maxLength: 256, description: 'The ID of the wireless device.' }),
  }),
  ListFuotaTasksQuery: t.Object({
    nextToken: t.Optional(t.String({ maxLength: 4096 })),
    maxResults: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 250,
        description: 'The maximum number of results to return in this operation.',
      }),
    ),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListFuotaTasksHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateFuotaTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateFuotaTaskBody: t.Object({
    Name: t.Optional(t.String({ maxLength: 256, description: 'The name of a FUOTA task.' })),
    Description: t.Optional(
      t.String({ maxLength: 2048, description: 'The description of the new resource.' }),
    ),
    ClientRequestToken: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9-_]+$',
        minLength: 1,
        maxLength: 64,
        description:
          'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
      }),
    ),
    LoRaWAN: t.Optional(
      t.Object(
        { RfRegion: t.Optional(SupportedRfRegionSchema) },
        { description: 'The LoRaWAN information used with a FUOTA task.' },
      ),
    ),
    FirmwareUpdateImage: t.String({
      minLength: 1,
      maxLength: 4096,
      description:
        'The S3 URI points to a firmware update image that is to be used with a FUOTA task.',
    }),
    FirmwareUpdateRole: t.String({
      minLength: 1,
      maxLength: 2048,
      description: 'The firmware update role that is to be used with a FUOTA task.',
    }),
    Tags: t.Optional(
      t.Array(TagSchema, {
        minItems: 0,
        maxItems: 200,
        description:
          'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
      }),
    ),
    RedundancyPercent: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 100,
        description:
          'The percentage of added redundant fragments. For example, if firmware file is 100 bytes and fragment size is 10 bytes, with <code>RedundancyPercent</code> set to 50(%), the final number of encoded fragments is (100 / 10) + (100 / 10 * 50%) = 15.',
      }),
    ),
    FragmentSizeBytes: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'The size of each fragment in bytes. Currently only supported in fuota tasks with multicast groups.',
      }),
    ),
    FragmentIntervalMS: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          "The interval of sending fragments in milliseconds. Currently the interval will be rounded to the nearest second. Note that this interval only controls the timing when the cloud sends the fragments down. The actual delay of receiving fragments at device side depends on the device's class and the communication delay with the cloud.",
      }),
    ),
  }),
  GetFuotaTaskParams: t.Object({
    Id: t.String({ maxLength: 256, description: 'The ID of a FUOTA task.' }),
  }),
  GetFuotaTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartFuotaTaskParams: t.Object({
    Id: t.String({ maxLength: 256, description: 'The ID of a FUOTA task.' }),
  }),
  StartFuotaTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartFuotaTaskBody: t.Object({
    LoRaWAN: t.Optional(
      t.Object(
        { StartTime: t.Optional(StartTimeSchema) },
        { description: 'The LoRaWAN information used to start a FUOTA task.' },
      ),
    ),
  }),
  DeleteFuotaTaskParams: t.Object({
    Id: t.String({ maxLength: 256, description: 'The ID of a FUOTA task.' }),
  }),
  DeleteFuotaTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateFuotaTaskParams: t.Object({
    Id: t.String({ maxLength: 256, description: 'The ID of a FUOTA task.' }),
  }),
  UpdateFuotaTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateFuotaTaskBody: t.Object({
    Name: t.Optional(t.String({ maxLength: 256, description: 'The name of a FUOTA task.' })),
    Description: t.Optional(
      t.String({ maxLength: 2048, description: 'The description of the new resource.' }),
    ),
    LoRaWAN: t.Optional(
      t.Object(
        { RfRegion: t.Optional(SupportedRfRegionSchema) },
        { description: 'The LoRaWAN information used with a FUOTA task.' },
      ),
    ),
    FirmwareUpdateImage: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 4096,
        description:
          'The S3 URI points to a firmware update image that is to be used with a FUOTA task.',
      }),
    ),
    FirmwareUpdateRole: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 2048,
        description: 'The firmware update role that is to be used with a FUOTA task.',
      }),
    ),
    RedundancyPercent: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 100,
        description:
          'The percentage of added redundant fragments. For example, if firmware file is 100 bytes and fragment size is 10 bytes, with <code>RedundancyPercent</code> set to 50(%), the final number of encoded fragments is (100 / 10) + (100 / 10 * 50%) = 15.',
      }),
    ),
    FragmentSizeBytes: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'The size of each fragment in bytes. Currently only supported in fuota tasks with multicast groups.',
      }),
    ),
    FragmentIntervalMS: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          "The interval of sending fragments in milliseconds. Currently the interval will be rounded to the nearest second. Note that this interval only controls the timing when the cloud sends the fragments down. The actual delay of receiving fragments at device side depends on the device's class and the communication delay with the cloud.",
      }),
    ),
  }),
  DisassociateMulticastGroupFromFuotaTaskParams: t.Object({
    Id: t.String({ maxLength: 256, description: 'The ID of a FUOTA task.' }),
    MulticastGroupId: t.String({ maxLength: 256, description: 'The ID of the multicast group.' }),
  }),
  DisassociateMulticastGroupFromFuotaTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DisassociateWirelessDeviceFromFuotaTaskParams: t.Object({
    Id: t.String({ maxLength: 256, description: 'The ID of a FUOTA task.' }),
    WirelessDeviceId: t.String({ maxLength: 256, description: 'The ID of the wireless device.' }),
  }),
  DisassociateWirelessDeviceFromFuotaTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListMulticastGroupsByFuotaTaskParams: t.Object({
    Id: t.String({ maxLength: 256, description: 'The ID of a FUOTA task.' }),
  }),
  ListMulticastGroupsByFuotaTaskQuery: t.Object({
    nextToken: t.Optional(t.String({ maxLength: 4096 })),
    maxResults: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 250,
        description: 'The maximum number of results to return in this operation.',
      }),
    ),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListMulticastGroupsByFuotaTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type FuotaTasksModel = {
  [k in keyof typeof FuotaTasksModel]: UnwrapSchema<(typeof FuotaTasksModel)[k]>
}
