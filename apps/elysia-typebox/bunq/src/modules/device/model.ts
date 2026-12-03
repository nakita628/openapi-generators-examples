import { t, type UnwrapSchema } from 'elysia'
import { DeviceListingSchema, ErrorSchema } from '../../components/schemas'

export const DeviceModel = {
  READ_DeviceParams: t.Object({ itemId: t.Integer({ maximum: 9007199254740991 }) }),
  READ_DeviceHeaders: t.Object({
    'cache-control': t.Optional(t.String()),
    'user-agent': t.String(),
    'x-bunq-language': t.Optional(t.String()),
    'x-bunq-region': t.Optional(t.String()),
    'x-bunq-client-request-id': t.Optional(t.String()),
    'x-bunq-geolocation': t.Optional(t.String()),
    'x-bunq-client-authentication': t.String(),
  }),
  READ_DeviceResponse400: t.Object({ Error: t.Optional(ErrorSchema) }),
  List_all_DeviceHeaders: t.Object({
    'cache-control': t.Optional(t.String()),
    'user-agent': t.String(),
    'x-bunq-language': t.Optional(t.String()),
    'x-bunq-region': t.Optional(t.String()),
    'x-bunq-client-request-id': t.Optional(t.String()),
    'x-bunq-geolocation': t.Optional(t.String()),
    'x-bunq-client-authentication': t.String(),
  }),
  List_all_DeviceResponse200: t.Array(DeviceListingSchema),
  List_all_DeviceResponse400: t.Object({ Error: t.Optional(ErrorSchema) }),
} as const

export type DeviceModel = { [k in keyof typeof DeviceModel]: UnwrapSchema<(typeof DeviceModel)[k]> }
