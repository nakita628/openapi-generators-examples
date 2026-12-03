import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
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

const t = initTRPC.create()

export const webhookExampleRouter = t.router({
  postWebhookExampleAlarm: t.procedure
    .input(WebhookAlarmsSchema)
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookExampleAssetRaw: t.procedure
    .input(WebhookAssetRawSchema)
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookExampleAudit: t.procedure
    .input(WebhookAuditsSchema)
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookExampleClientJoin: t.procedure
    .input(WebhookClientJoinSchema)
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookExampleClientSessions: t.procedure
    .input(WebhookClientSessionsSchema)
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookExampleDeviceEvents: t.procedure
    .input(WebhookDeviceEventsSchema)
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookExampleDeviceUpdowns: t.procedure
    .input(WebhookDeviceUpdownsSchema)
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookExampleDiscoveredRawRssi: t.procedure
    .input(WebhookDiscoveredRawRssiSchema)
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookExampleLocation: t.procedure
    .input(WebhookLocationSchema)
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookExampleOccupancyAlerts: t.procedure
    .input(WebhookOccupancyAlertsSchema)
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookExamplePing: t.procedure
    .input(WebhookPingSchema)
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookExampleSdkclientScanData: t.procedure
    .input(WebhookSdkclientScanDataSchema)
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookExampleZone: t.procedure
    .input(WebhookZoneSchema)
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
