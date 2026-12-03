import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
  OKResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const webhookExampleHandler = new Hono()
  .post(
    '/webhook_example/_alarm_',
    describeRoute({
      description:
        'Webhook sample for `alarm` topic\n\n**Note**: The server host will be your own server FQDN where the Mist Cloud is sending the webhook messages',
      operationId: 'alarms',
      responses: { '200': OKResponse },
      summary: 'alarms',
      tags: ['Webhook Samples'],
    }),
    validator('json', toStandardSchemaV1(WebhookAlarmsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook_example/_asset_raw_',
    describeRoute({
      description:
        'Webhook sample for `asset_raw` topic\n\n**Note**: The server host will be your own server FQDN where the Mist Cloud is sending the webhook messages\n',
      operationId: 'assetRaw',
      responses: { '200': OKResponse },
      summary: 'assetRaw',
      tags: ['Webhook Samples'],
    }),
    validator('json', toStandardSchemaV1(WebhookAssetRawSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook_example/_audit_',
    describeRoute({
      description:
        'Webhook sample for `audit` topic\n\n**Note**: The server host will be your own server FQDN where the Mist Cloud is sending the webhook messages\n',
      operationId: 'audits',
      responses: { '200': OKResponse },
      summary: 'audits',
      tags: ['Webhook Samples'],
    }),
    validator('json', toStandardSchemaV1(WebhookAuditsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook_example/_client_join_',
    describeRoute({
      description:
        'Webhook sample for `client_join` topic\n\n**Note**: The server host will be your own server FQDN where the Mist Cloud is sending the webhook messages\n',
      operationId: 'clientJoin',
      responses: { '200': OKResponse },
      summary: 'clientJoin',
      tags: ['Webhook Samples'],
    }),
    validator('json', toStandardSchemaV1(WebhookClientJoinSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook_example/_client_sessions_',
    describeRoute({
      description:
        'Webhook sample for `client_sessions` topic\n\n**Note**: The server host will be your own server FQDN where the Mist Cloud is sending the webhook messages\n',
      operationId: 'clientSessions',
      responses: { '200': OKResponse },
      summary: 'clientSessions',
      tags: ['Webhook Samples'],
    }),
    validator('json', toStandardSchemaV1(WebhookClientSessionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook_example/_device_events_',
    describeRoute({
      description:
        'Webhook sample for `device_events` topic\n\n**Note**: The server host will be your own server FQDN where the Mist Cloud is sending the webhook messages\n',
      operationId: 'deviceEvents',
      responses: { '200': OKResponse },
      summary: 'deviceEvents',
      tags: ['Webhook Samples'],
    }),
    validator('json', toStandardSchemaV1(WebhookDeviceEventsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook_example/_device_updowns_',
    describeRoute({
      description:
        'Webhook sample for `device_updowns` topic\n\n**Note**: The server host will be your own server FQDN where the Mist Cloud is sending the webhook messages\n',
      operationId: 'deviceUpDown',
      responses: { '200': OKResponse },
      summary: 'deviceUpDown',
      tags: ['Webhook Samples'],
    }),
    validator('json', toStandardSchemaV1(WebhookDeviceUpdownsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook_example/_discovered_raw_rssi_',
    describeRoute({
      description:
        'Webhook sample for `discovered-raw-rssi` topic\n\n**Note**: The server host will be your own server FQDN where the Mist Cloud is sending the webhook messages\n',
      operationId: 'discovered-raw-rssi',
      responses: { '200': OKResponse },
      summary: 'discovered-raw-rssi',
      tags: ['Webhook Samples'],
    }),
    validator('json', toStandardSchemaV1(WebhookDiscoveredRawRssiSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook_example/_location_',
    describeRoute({
      description:
        'Webhook sample for `location` topic\n\n**Note**: The server host will be your own server FQDN where the Mist Cloud is sending the webhook messages\n',
      operationId: 'location',
      responses: { '200': OKResponse },
      summary: 'location',
      tags: ['Webhook Samples'],
    }),
    validator('json', toStandardSchemaV1(WebhookLocationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook_example/_occupancy_alerts_',
    describeRoute({
      description:
        'Webhook sample for `occupancy_alerts` topic\n\n**Note**: The server host will be your own server FQDN where the Mist Cloud is sending the webhook messages\n',
      operationId: 'occupancyAlerts',
      responses: { '200': OKResponse },
      summary: 'occupancyAlerts',
      tags: ['Webhook Samples'],
    }),
    validator('json', toStandardSchemaV1(WebhookOccupancyAlertsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook_example/_ping_',
    describeRoute({
      description:
        'Webhook sample for `ping` topic\n\n**Note**: The server host will be your own server FQDN where the Mist Cloud is sending the webhook messages\n',
      operationId: 'ping',
      responses: { '200': OKResponse },
      summary: 'ping',
      tags: ['Webhook Samples'],
    }),
    validator('json', toStandardSchemaV1(WebhookPingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook_example/_sdkclient_scan_data',
    describeRoute({
      description:
        'Webhook sample for `sdkclient_scan_data` topic\n\n**Note**: The server host will be your own server FQDN where the Mist Cloud is sending the webhook messages\n',
      operationId: 'sdkclientScanData',
      responses: { '200': OKResponse },
      summary: 'sdkclientScanData',
      tags: ['Webhook Samples'],
    }),
    validator('json', toStandardSchemaV1(WebhookSdkclientScanDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook_example/_zone_',
    describeRoute({
      description:
        'Webhook sample for `zone` topic\n\n**Note**: The server host will be your own server FQDN where the Mist Cloud is sending the webhook messages\n',
      operationId: 'zone',
      responses: { '200': OKResponse },
      summary: 'zone',
      tags: ['Webhook Samples'],
    }),
    validator('json', toStandardSchemaV1(WebhookZoneSchema)),
    (c) => { throw new Error('Not implemented') },
  )
