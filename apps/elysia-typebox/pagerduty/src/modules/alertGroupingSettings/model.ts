import { t, type UnwrapSchema } from 'elysia'
import { AlertGroupingSettingSchema } from '../../components/schemas'

export const AlertGroupingSettingsModel = {
  listAlertGroupingSettingsQuery: t.Object({
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
    total: t.Optional(t.Boolean({ default: false })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'service_ids[]': t.Optional(t.Array(t.String())),
  }),
  listAlertGroupingSettingsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  listAlertGroupingSettingsResponse200: t.Object({
    alert_grouping_settings: t.Array(AlertGroupingSettingSchema, {
      description: 'The list of alert grouping settings your account has.',
    }),
  }),
  listAlertGroupingSettingsResponse401: t.Unknown(),
  postAlertGroupingSettingsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  postAlertGroupingSettingsBody: t.Object({ alert_grouping_setting: AlertGroupingSettingSchema }),
  postAlertGroupingSettingsResponse201: t.Object({
    alert_grouping_setting: AlertGroupingSettingSchema,
  }),
  postAlertGroupingSettingsResponse400: t.Unknown(),
  postAlertGroupingSettingsResponse401: t.Unknown(),
  postAlertGroupingSettingsResponse403: t.Unknown(),
  getAlertGroupingSettingParams: t.Object({ id: t.String() }),
  getAlertGroupingSettingHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getAlertGroupingSettingResponse200: t.Object({
    alert_grouping_setting: AlertGroupingSettingSchema,
  }),
  getAlertGroupingSettingResponse401: t.Unknown(),
  getAlertGroupingSettingResponse404: t.Unknown(),
  putAlertGroupingSettingParams: t.Object({ id: t.String() }),
  putAlertGroupingSettingHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  putAlertGroupingSettingBody: t.Object({ alert_grouping_setting: AlertGroupingSettingSchema }),
  putAlertGroupingSettingResponse200: t.Object({
    alert_grouping_setting: AlertGroupingSettingSchema,
  }),
  putAlertGroupingSettingResponse400: t.Unknown(),
  putAlertGroupingSettingResponse401: t.Unknown(),
  putAlertGroupingSettingResponse404: t.Unknown(),
  deleteAlertGroupingSettingParams: t.Object({ id: t.String() }),
  deleteAlertGroupingSettingHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  deleteAlertGroupingSettingResponse401: t.Unknown(),
  deleteAlertGroupingSettingResponse404: t.Unknown(),
} as const

export type AlertGroupingSettingsModel = {
  [k in keyof typeof AlertGroupingSettingsModel]: UnwrapSchema<
    (typeof AlertGroupingSettingsModel)[k]
  >
}
