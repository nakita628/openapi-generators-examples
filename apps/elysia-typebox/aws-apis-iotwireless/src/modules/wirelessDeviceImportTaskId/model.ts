import { t, type UnwrapSchema } from 'elysia'

export const WirelessDeviceImportTaskIdModel = {
  ListDevicesForWirelessDeviceImportTaskQuery: t.Object({
    id: t.String({ maxLength: 256 }),
    maxResults: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 250,
        description: 'The maximum number of results to return in this operation.',
      }),
    ),
    nextToken: t.Optional(t.String({ maxLength: 4096 })),
    status: t.Optional(
      t.UnionEnum(['INITIALIZED', 'PENDING', 'ONBOARDED', 'FAILED'], { default: undefined }),
    ),
  }),
  ListDevicesForWirelessDeviceImportTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type WirelessDeviceImportTaskIdModel = {
  [k in keyof typeof WirelessDeviceImportTaskIdModel]: UnwrapSchema<
    (typeof WirelessDeviceImportTaskIdModel)[k]
  >
}
