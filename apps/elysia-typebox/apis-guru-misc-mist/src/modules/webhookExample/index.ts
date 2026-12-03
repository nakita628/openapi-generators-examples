import { Elysia } from 'elysia'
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
} from '../../components/schemas'
import { WebhookExampleModel } from './model'

export const webhookExample = new Elysia()
  .model({
    WebhookAlarms: WebhookAlarmsSchema,
    WebhookAssetRaw: WebhookAssetRawSchema,
    WebhookAudits: WebhookAuditsSchema,
    WebhookClientJoin: WebhookClientJoinSchema,
    WebhookClientSessions: WebhookClientSessionsSchema,
    WebhookDeviceEvents: WebhookDeviceEventsSchema,
    WebhookDeviceUpdowns: WebhookDeviceUpdownsSchema,
    WebhookDiscoveredRawRssi: WebhookDiscoveredRawRssiSchema,
    WebhookLocation: WebhookLocationSchema,
    WebhookOccupancyAlerts: WebhookOccupancyAlertsSchema,
    WebhookPing: WebhookPingSchema,
    WebhookSdkclientScanData: WebhookSdkclientScanDataSchema,
    WebhookZone: WebhookZoneSchema,
  })
  .post('/webhook_example/_alarm_', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebhookAlarms',
    response: { 200: WebhookExampleModel.alarmsResponse200 },
    detail: {
      tags: ['Webhook Samples'],
      summary: 'alarms',
      description:
        'Webhook sample for `alarm` topic\n\n**Note**: The server host will be your own server FQDN where the Mist Cloud is sending the webhook messages',
      operationId: 'alarms',
    },
  })
  .post('/webhook_example/_asset_raw_', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebhookAssetRaw',
    response: { 200: WebhookExampleModel.assetRawResponse200 },
    detail: {
      tags: ['Webhook Samples'],
      summary: 'assetRaw',
      description:
        'Webhook sample for `asset_raw` topic\n\n**Note**: The server host will be your own server FQDN where the Mist Cloud is sending the webhook messages\n',
      operationId: 'assetRaw',
    },
  })
  .post('/webhook_example/_audit_', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebhookAudits',
    response: { 200: WebhookExampleModel.auditsResponse200 },
    detail: {
      tags: ['Webhook Samples'],
      summary: 'audits',
      description:
        'Webhook sample for `audit` topic\n\n**Note**: The server host will be your own server FQDN where the Mist Cloud is sending the webhook messages\n',
      operationId: 'audits',
    },
  })
  .post('/webhook_example/_client_join_', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebhookClientJoin',
    response: { 200: WebhookExampleModel.clientJoinResponse200 },
    detail: {
      tags: ['Webhook Samples'],
      summary: 'clientJoin',
      description:
        'Webhook sample for `client_join` topic\n\n**Note**: The server host will be your own server FQDN where the Mist Cloud is sending the webhook messages\n',
      operationId: 'clientJoin',
    },
  })
  .post('/webhook_example/_client_sessions_', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebhookClientSessions',
    response: { 200: WebhookExampleModel.clientSessionsResponse200 },
    detail: {
      tags: ['Webhook Samples'],
      summary: 'clientSessions',
      description:
        'Webhook sample for `client_sessions` topic\n\n**Note**: The server host will be your own server FQDN where the Mist Cloud is sending the webhook messages\n',
      operationId: 'clientSessions',
    },
  })
  .post('/webhook_example/_device_events_', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebhookDeviceEvents',
    response: { 200: WebhookExampleModel.deviceEventsResponse200 },
    detail: {
      tags: ['Webhook Samples'],
      summary: 'deviceEvents',
      description:
        'Webhook sample for `device_events` topic\n\n**Note**: The server host will be your own server FQDN where the Mist Cloud is sending the webhook messages\n',
      operationId: 'deviceEvents',
    },
  })
  .post('/webhook_example/_device_updowns_', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebhookDeviceUpdowns',
    response: { 200: WebhookExampleModel.deviceUpDownResponse200 },
    detail: {
      tags: ['Webhook Samples'],
      summary: 'deviceUpDown',
      description:
        'Webhook sample for `device_updowns` topic\n\n**Note**: The server host will be your own server FQDN where the Mist Cloud is sending the webhook messages\n',
      operationId: 'deviceUpDown',
    },
  })
  .post('/webhook_example/_discovered_raw_rssi_', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebhookDiscoveredRawRssi',
    response: { 200: WebhookExampleModel.discoveredRawRssiResponse200 },
    detail: {
      tags: ['Webhook Samples'],
      summary: 'discovered-raw-rssi',
      description:
        'Webhook sample for `discovered-raw-rssi` topic\n\n**Note**: The server host will be your own server FQDN where the Mist Cloud is sending the webhook messages\n',
      operationId: 'discovered-raw-rssi',
    },
  })
  .post('/webhook_example/_location_', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebhookLocation',
    response: { 200: WebhookExampleModel.locationResponse200 },
    detail: {
      tags: ['Webhook Samples'],
      summary: 'location',
      description:
        'Webhook sample for `location` topic\n\n**Note**: The server host will be your own server FQDN where the Mist Cloud is sending the webhook messages\n',
      operationId: 'location',
    },
  })
  .post('/webhook_example/_occupancy_alerts_', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebhookOccupancyAlerts',
    response: { 200: WebhookExampleModel.occupancyAlertsResponse200 },
    detail: {
      tags: ['Webhook Samples'],
      summary: 'occupancyAlerts',
      description:
        'Webhook sample for `occupancy_alerts` topic\n\n**Note**: The server host will be your own server FQDN where the Mist Cloud is sending the webhook messages\n',
      operationId: 'occupancyAlerts',
    },
  })
  .post('/webhook_example/_ping_', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebhookPing',
    response: { 200: WebhookExampleModel.pingResponse200 },
    detail: {
      tags: ['Webhook Samples'],
      summary: 'ping',
      description:
        'Webhook sample for `ping` topic\n\n**Note**: The server host will be your own server FQDN where the Mist Cloud is sending the webhook messages\n',
      operationId: 'ping',
    },
  })
  .post('/webhook_example/_sdkclient_scan_data', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebhookSdkclientScanData',
    response: { 200: WebhookExampleModel.sdkclientScanDataResponse200 },
    detail: {
      tags: ['Webhook Samples'],
      summary: 'sdkclientScanData',
      description:
        'Webhook sample for `sdkclient_scan_data` topic\n\n**Note**: The server host will be your own server FQDN where the Mist Cloud is sending the webhook messages\n',
      operationId: 'sdkclientScanData',
    },
  })
  .post('/webhook_example/_zone_', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebhookZone',
    response: { 200: WebhookExampleModel.zoneResponse200 },
    detail: {
      tags: ['Webhook Samples'],
      summary: 'zone',
      description:
        'Webhook sample for `zone` topic\n\n**Note**: The server host will be your own server FQDN where the Mist Cloud is sending the webhook messages\n',
      operationId: 'zone',
    },
  })
