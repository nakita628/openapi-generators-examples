import { t, type UnwrapSchema } from 'elysia'
import { ErrorSchema, HealthCheckListingSchema } from '../../components/schemas'

export const HealthCheckModel = {
  List_all_HealthCheckHeaders: t.Object({
    'cache-control': t.Optional(t.String()),
    'user-agent': t.String(),
    'x-bunq-language': t.Optional(t.String()),
    'x-bunq-region': t.Optional(t.String()),
    'x-bunq-client-request-id': t.Optional(t.String()),
    'x-bunq-geolocation': t.Optional(t.String()),
    'x-bunq-client-authentication': t.String(),
  }),
  List_all_HealthCheckResponse200: t.Array(HealthCheckListingSchema),
  List_all_HealthCheckResponse400: t.Object({ Error: t.Optional(ErrorSchema) }),
} as const

export type HealthCheckModel = {
  [k in keyof typeof HealthCheckModel]: UnwrapSchema<(typeof HealthCheckModel)[k]>
}
