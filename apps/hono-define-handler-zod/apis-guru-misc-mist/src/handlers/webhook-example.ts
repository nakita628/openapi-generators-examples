import { Hono } from 'hono'
import {
  postWebhookExampleAlarmHandler,
  postWebhookExampleAssetRawHandler,
  postWebhookExampleAuditHandler,
  postWebhookExampleClientJoinHandler,
  postWebhookExampleClientSessionsHandler,
  postWebhookExampleDeviceEventsHandler,
  postWebhookExampleDeviceUpdownsHandler,
  postWebhookExampleDiscoveredRawRssiHandler,
  postWebhookExampleLocationHandler,
  postWebhookExampleOccupancyAlertsHandler,
  postWebhookExamplePingHandler,
  postWebhookExampleSdkclientScanDataHandler,
  postWebhookExampleZoneHandler,
} from '../routes'

export const webhookExampleHandler = new Hono()
  .post(
    '/webhook_example/_alarm_',
    postWebhookExampleAlarmHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhook_example/_asset_raw_',
    postWebhookExampleAssetRawHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhook_example/_audit_',
    postWebhookExampleAuditHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhook_example/_client_join_',
    postWebhookExampleClientJoinHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhook_example/_client_sessions_',
    postWebhookExampleClientSessionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhook_example/_device_events_',
    postWebhookExampleDeviceEventsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhook_example/_device_updowns_',
    postWebhookExampleDeviceUpdownsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhook_example/_discovered_raw_rssi_',
    postWebhookExampleDiscoveredRawRssiHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhook_example/_location_',
    postWebhookExampleLocationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhook_example/_occupancy_alerts_',
    postWebhookExampleOccupancyAlertsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhook_example/_ping_',
    postWebhookExamplePingHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhook_example/_sdkclient_scan_data',
    postWebhookExampleSdkclientScanDataHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhook_example/_zone_',
    postWebhookExampleZoneHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
