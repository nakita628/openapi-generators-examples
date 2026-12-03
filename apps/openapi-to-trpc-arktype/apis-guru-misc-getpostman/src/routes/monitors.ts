import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const monitorsRouter = t.router({
  getMonitors: t.procedure
    .output(
      type({
        'monitors?': type(
          type({ 'id?': 'string', 'name?': 'string', 'owner?': 'string', 'uid?': 'string' }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMonitors: t.procedure
    .input(
      type({
        'monitor?': type({
          'collection?': 'string',
          'environment?': 'string',
          'name?': 'string',
          'schedule?': type({ 'cron?': 'string', 'timezone?': 'string' }),
        }),
      }),
    )
    .output(type({ 'monitor?': type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMonitorsMonitorUid: t.procedure
    .input(type({ monitor_uid: 'string' }))
    .output(
      type({
        'monitor?': type({
          'collectionUid?': 'string',
          'distribution?': 'unknown[]',
          'environmentUid?': 'string',
          'id?': 'string',
          'lastRun?': type({
            'finishedAt?': 'string',
            'startedAt?': 'string',
            'stats?': type({
              'assertions?': type({ 'failed?': 'number', 'total?': 'number' }),
              'requests?': type({ 'total?': 'number' }),
            }),
            'status?': 'string',
          }),
          'name?': 'string',
          'notifications?': type({
            'onError?': type(type({ 'email?': 'string' })).array(),
            'onFailure?': type(type({ 'email?': 'string' })).array(),
          }),
          'options?': type({
            'followRedirects?': 'boolean',
            'requestDelay?': 'number',
            'requestTimeout?': 'number',
            'strictSSL?': 'boolean',
          }),
          'owner?': 'string',
          'schedule?': type({ 'cron?': 'string', 'nextRun?': 'string', 'timezone?': 'string' }),
          'uid?': 'string',
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMonitorsMonitorUid: t.procedure
    .input(
      type({
        monitor_uid: 'string',
        'monitor?': type({
          'name?': 'string',
          'schedule?': type({ 'cron?': 'string', 'timezone?': 'string' }),
        }),
      }),
    )
    .output(type({ 'monitor?': type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMonitorsMonitorUid: t.procedure
    .input(type({ monitor_uid: 'string' }))
    .output(type({ 'monitor?': type({ 'id?': 'string', 'uid?': 'string' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMonitorsMonitorUidRun: t.procedure
    .input(type({ monitor_uid: 'string' }))
    .output(
      type({
        'run?': type({
          'executions?': type(
            type({
              'id?': 'number',
              'item?': type({ 'id?': 'string', 'name?': 'string' }),
              'request?': type({
                'body?': type({ 'contentLength?': 'number', 'mode?': 'string' }),
                'headers?': type({
                  'accept?': 'string',
                  'accept-encoding?': 'string',
                  'content-length?': 'number',
                  'content-type?': 'string',
                }),
                'method?': 'string',
                'timestamp?': 'string',
                'url?': 'string',
              }),
              'response?': type({
                'body?': type({ 'contentLength?': 'number' }),
                'code?': 'number',
                'headers?': type({
                  'connection?': 'string',
                  'content-encoding?': 'string',
                  'content-type?': 'string',
                  'date?': 'string',
                  'transfer-encoding?': 'string',
                }),
                'responseSize?': 'number',
                'responseTime?': 'number',
              }),
            }),
          ).array(),
          'failures?': type(
            type({
              'assertion?': type({ 'Status code is 400?': 'boolean' }),
              'executionId?': 'number',
              'message?': 'string',
              'name?': 'string',
            }),
          ).array(),
          'info?': type({
            'collectionUid?': 'string',
            'finishedAt?': 'string',
            'jobId?': 'string',
            'monitorId?': 'string',
            'name?': 'string',
            'startedAt?': 'string',
            'status?': 'string',
          }),
          'stats?': type({
            'assertions?': type({ 'failed?': 'number', 'total?': 'number' }),
            'requests?': type({ 'failed?': 'number', 'total?': 'number' }),
          }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
