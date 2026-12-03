import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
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
  .post(
    '/webhook_example/_alarm_',
    sValidator('json', Schema.toStandardSchemaV1(WebhookAlarmsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook_example/_asset_raw_',
    sValidator('json', Schema.toStandardSchemaV1(WebhookAssetRawSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook_example/_audit_',
    sValidator('json', Schema.toStandardSchemaV1(WebhookAuditsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook_example/_client_join_',
    sValidator('json', Schema.toStandardSchemaV1(WebhookClientJoinSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook_example/_client_sessions_',
    sValidator('json', Schema.toStandardSchemaV1(WebhookClientSessionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook_example/_device_events_',
    sValidator('json', Schema.toStandardSchemaV1(WebhookDeviceEventsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook_example/_device_updowns_',
    sValidator('json', Schema.toStandardSchemaV1(WebhookDeviceUpdownsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook_example/_discovered_raw_rssi_',
    sValidator('json', Schema.toStandardSchemaV1(WebhookDiscoveredRawRssiSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook_example/_location_',
    sValidator('json', Schema.toStandardSchemaV1(WebhookLocationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook_example/_occupancy_alerts_',
    sValidator('json', Schema.toStandardSchemaV1(WebhookOccupancyAlertsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook_example/_ping_',
    sValidator('json', Schema.toStandardSchemaV1(WebhookPingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook_example/_sdkclient_scan_data',
    sValidator('json', Schema.toStandardSchemaV1(WebhookSdkclientScanDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook_example/_zone_',
    sValidator('json', Schema.toStandardSchemaV1(WebhookZoneSchema)),
    (c) => { throw new Error('Not implemented') },
  )
