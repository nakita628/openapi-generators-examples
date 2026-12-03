import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  WebhookAlarmsSchema,
  WebhookAssetRawSchema,
  WebhookAuditsSchema,
  WebhookClientJoinSchema,
  WebhookClientSessionsSchema,
  WebhookDeviceEventsSchema,
  WebhookDeviceUpdownsSchema,
  WebhookDiscoveredRawRssiSchema,
  WebhookLocationSchema,
  WebhookOccupancyAlertsSchema,
  WebhookPingSchema,
  WebhookSdkclientScanDataSchema,
  WebhookZoneSchema,
} from '../components'

export const webhookExampleHandler = new Hono()
  .post('/webhook_example/_alarm_', sValidator('json', WebhookAlarmsSchema), (c) => { throw new Error('Not implemented') })
  .post('/webhook_example/_asset_raw_', sValidator('json', WebhookAssetRawSchema), (c) => { throw new Error('Not implemented') })
  .post('/webhook_example/_audit_', sValidator('json', WebhookAuditsSchema), (c) => { throw new Error('Not implemented') })
  .post('/webhook_example/_client_join_', sValidator('json', WebhookClientJoinSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/webhook_example/_client_sessions_',
    sValidator('json', WebhookClientSessionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook_example/_device_events_',
    sValidator('json', WebhookDeviceEventsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook_example/_device_updowns_',
    sValidator('json', WebhookDeviceUpdownsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook_example/_discovered_raw_rssi_',
    sValidator('json', WebhookDiscoveredRawRssiSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/webhook_example/_location_', sValidator('json', WebhookLocationSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/webhook_example/_occupancy_alerts_',
    sValidator('json', WebhookOccupancyAlertsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/webhook_example/_ping_', sValidator('json', WebhookPingSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/webhook_example/_sdkclient_scan_data',
    sValidator('json', WebhookSdkclientScanDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/webhook_example/_zone_', sValidator('json', WebhookZoneSchema), (c) => { throw new Error('Not implemented') })
