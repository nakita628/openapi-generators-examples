import { t, type UnwrapSchema } from 'elysia'

export const WebhookExampleModel = {
  alarmsResponse200: t.Object({}),
  assetRawResponse200: t.Object({}),
  auditsResponse200: t.Object({}),
  clientJoinResponse200: t.Object({}),
  clientSessionsResponse200: t.Object({}),
  deviceEventsResponse200: t.Object({}),
  deviceUpDownResponse200: t.Object({}),
  discoveredRawRssiResponse200: t.Object({}),
  locationResponse200: t.Object({}),
  occupancyAlertsResponse200: t.Object({}),
  pingResponse200: t.Object({}),
  sdkclientScanDataResponse200: t.Object({}),
  zoneResponse200: t.Object({}),
} as const

export type WebhookExampleModel = {
  [k in keyof typeof WebhookExampleModel]: UnwrapSchema<(typeof WebhookExampleModel)[k]>
}
