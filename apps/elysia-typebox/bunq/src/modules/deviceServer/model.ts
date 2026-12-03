import { t, type UnwrapSchema } from 'elysia'
import { DeviceServerListingSchema, ErrorSchema } from '../../components/schemas'

export const DeviceServerModel = {
  List_all_DeviceServerHeaders: t.Object({
    'cache-control': t.Optional(t.String()),
    'user-agent': t.String(),
    'x-bunq-language': t.Optional(t.String()),
    'x-bunq-region': t.Optional(t.String()),
    'x-bunq-client-request-id': t.Optional(t.String()),
    'x-bunq-geolocation': t.Optional(t.String()),
    'x-bunq-client-authentication': t.String(),
  }),
  List_all_DeviceServerResponse200: t.Array(DeviceServerListingSchema),
  List_all_DeviceServerResponse400: t.Object({ Error: t.Optional(ErrorSchema) }),
  CREATE_DeviceServerHeaders: t.Object({
    'cache-control': t.Optional(t.String()),
    'user-agent': t.String(),
    'x-bunq-language': t.Optional(t.String()),
    'x-bunq-region': t.Optional(t.String()),
    'x-bunq-client-request-id': t.Optional(t.String()),
    'x-bunq-geolocation': t.Optional(t.String()),
    'x-bunq-client-authentication': t.String(),
  }),
  CREATE_DeviceServerResponse400: t.Object({ Error: t.Optional(ErrorSchema) }),
  READ_DeviceServerParams: t.Object({ itemId: t.Integer({ maximum: 9007199254740991 }) }),
  READ_DeviceServerHeaders: t.Object({
    'cache-control': t.Optional(t.String()),
    'user-agent': t.String(),
    'x-bunq-language': t.Optional(t.String()),
    'x-bunq-region': t.Optional(t.String()),
    'x-bunq-client-request-id': t.Optional(t.String()),
    'x-bunq-geolocation': t.Optional(t.String()),
    'x-bunq-client-authentication': t.String(),
  }),
  READ_DeviceServerResponse400: t.Object({ Error: t.Optional(ErrorSchema) }),
} as const

export type DeviceServerModel = {
  [k in keyof typeof DeviceServerModel]: UnwrapSchema<(typeof DeviceServerModel)[k]>
}
