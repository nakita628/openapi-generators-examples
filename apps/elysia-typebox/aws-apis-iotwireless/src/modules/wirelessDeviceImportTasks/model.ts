import { t, type UnwrapSchema } from 'elysia'

export const WirelessDeviceImportTasksModel = {
  ListWirelessDeviceImportTasksQuery: t.Object({
    maxResults: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 250,
        description: 'The maximum number of results to return in this operation.',
      }),
    ),
    nextToken: t.Optional(t.String({ maxLength: 4096 })),
  }),
  ListWirelessDeviceImportTasksHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type WirelessDeviceImportTasksModel = {
  [k in keyof typeof WirelessDeviceImportTasksModel]: UnwrapSchema<
    (typeof WirelessDeviceImportTasksModel)[k]
  >
}
