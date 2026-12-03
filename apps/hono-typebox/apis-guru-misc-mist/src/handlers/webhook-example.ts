import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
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
  .post('/webhook_example/_alarm_', tbValidator('json', WebhookAlarmsSchema), (c) => { throw new Error('Not implemented') })
  .post('/webhook_example/_asset_raw_', tbValidator('json', WebhookAssetRawSchema), (c) => { throw new Error('Not implemented') })
  .post('/webhook_example/_audit_', tbValidator('json', WebhookAuditsSchema), (c) => { throw new Error('Not implemented') })
  .post('/webhook_example/_client_join_', tbValidator('json', WebhookClientJoinSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/webhook_example/_client_sessions_',
    tbValidator('json', WebhookClientSessionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook_example/_device_events_',
    tbValidator('json', WebhookDeviceEventsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook_example/_device_updowns_',
    tbValidator('json', WebhookDeviceUpdownsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook_example/_discovered_raw_rssi_',
    tbValidator('json', WebhookDiscoveredRawRssiSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/webhook_example/_location_', tbValidator('json', WebhookLocationSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/webhook_example/_occupancy_alerts_',
    tbValidator('json', WebhookOccupancyAlertsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/webhook_example/_ping_', tbValidator('json', WebhookPingSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/webhook_example/_sdkclient_scan_data',
    tbValidator('json', WebhookSdkclientScanDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/webhook_example/_zone_', tbValidator('json', WebhookZoneSchema), (c) => { throw new Error('Not implemented') })
