import { t, type UnwrapSchema } from 'elysia'
import { Value } from '@sinclair/typebox/value'
import { LogsFilterSchema } from '../../components/schemas'

export const VaultModel = {
  connectionsAuthorizeParams: t.Object({ service_id: t.String(), application_id: t.String() }),
  connectionsAuthorizeQuery: t.Object({
    state: t.String(),
    redirect_uri: t.String(),
    scope: t.Optional(
      t
        .Transform(t.Union([t.String(), t.Array(t.String())]))
        .Decode((v) =>
          Value.Decode(
            t.Array(t.String()),
            (Array.isArray(v) ? v : [v]).flatMap((s) => s.split(' ')),
          ),
        )
        .Encode((v) => v.join(' ')),
    ),
  }),
  connectionsCallbackQuery: t.Object({ state: t.String(), code: t.String() }),
  connectionsAllQuery: t.Object({
    api: t.Optional(t.String()),
    configured: t.Optional(t.Boolean()),
  }),
  connectionsAllHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
  }),
  connectionsOneParams: t.Object({ service_id: t.String(), unified_api: t.String() }),
  connectionsOneHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
  }),
  connectionsAddParams: t.Object({ service_id: t.String(), unified_api: t.String() }),
  connectionsAddHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
  }),
  connectionsDeleteParams: t.Object({ service_id: t.String(), unified_api: t.String() }),
  connectionsDeleteHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
  }),
  connectionsUpdateParams: t.Object({ service_id: t.String(), unified_api: t.String() }),
  connectionsUpdateHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
  }),
  connectionsImportParams: t.Object({ service_id: t.String(), unified_api: t.String() }),
  connectionsImportHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
  }),
  connectionsTokenParams: t.Object({ service_id: t.String(), unified_api: t.String() }),
  connectionsTokenHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
  }),
  connectionsTokenBody: t.Object({}, { additionalProperties: false }),
  connectionSettingsAllParams: t.Object({
    unified_api: t.String(),
    service_id: t.String(),
    resource: t.String(),
  }),
  connectionSettingsAllHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
  }),
  connectionSettingsUpdateParams: t.Object({
    service_id: t.String(),
    unified_api: t.String(),
    resource: t.String(),
  }),
  connectionSettingsUpdateHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
  }),
  consumersAllQuery: t.Object({
    cursor: t.Optional(t.Union([t.String(), t.Null()])),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 20 })),
  }),
  consumersAllHeaders: t.Object({ 'x-apideck-app-id': t.String() }),
  consumersAddHeaders: t.Object({ 'x-apideck-app-id': t.String() }),
  consumersOneParams: t.Object({ consumer_id: t.String() }),
  consumersOneHeaders: t.Object({ 'x-apideck-app-id': t.String() }),
  consumersDeleteParams: t.Object({ consumer_id: t.String() }),
  consumersDeleteHeaders: t.Object({ 'x-apideck-app-id': t.String() }),
  consumersUpdateParams: t.Object({ consumer_id: t.String() }),
  consumersUpdateHeaders: t.Object({ 'x-apideck-app-id': t.String() }),
  consumerRequestCountsAllParams: t.Object({ consumer_id: t.String() }),
  consumerRequestCountsAllQuery: t.Object({ start_datetime: t.String(), end_datetime: t.String() }),
  consumerRequestCountsAllHeaders: t.Object({ 'x-apideck-app-id': t.String() }),
  logsAllQuery: t.Object({
    filter: t.Optional(LogsFilterSchema),
    cursor: t.Optional(t.Union([t.String(), t.Null()])),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 20 })),
  }),
  logsAllHeaders: t.Object({ 'x-apideck-app-id': t.String(), 'x-apideck-consumer-id': t.String() }),
  connectionsRevokeParams: t.Object({ service_id: t.String(), application_id: t.String() }),
  connectionsRevokeQuery: t.Object({ state: t.String(), redirect_uri: t.String() }),
  sessionsCreateHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
  }),
} as const

export type VaultModel = { [k in keyof typeof VaultModel]: UnwrapSchema<(typeof VaultModel)[k]> }
