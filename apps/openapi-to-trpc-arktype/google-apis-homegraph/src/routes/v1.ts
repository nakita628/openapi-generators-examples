import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EmptySchema,
  QueryRequestInputSchema,
  QueryResponseSchema,
  ReportStateAndNotificationResponseSchema,
  RequestSyncDevicesResponseSchema,
  StateAndNotificationPayloadSchema,
  SyncResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1DevicesQuery: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'agentUserId?': type('string').describe('Required. Third-party user ID.'),
        'inputs?': type(QueryRequestInputSchema)
          .array()
          .describe(
            'Required. Inputs containing third-party device IDs for which to get the device states.',
          ),
        'requestId?': type('string').describe('Request ID used for debugging.'),
      }),
    )
    .output(QueryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DevicesReportStateAndNotification: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'agentUserId?': type('string').describe('Required. Third-party user ID.'),
        'eventId?': type('string').describe(
          'Unique identifier per event (for example, a doorbell press).',
        ),
        'followUpToken?': type('string').describe('Deprecated.'),
        'payload?': StateAndNotificationPayloadSchema.describe(
          'Required. State of devices to update and notification metadata for devices.',
        ),
        'requestId?': type('string').describe('Request ID used for debugging.'),
      }),
    )
    .output(ReportStateAndNotificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DevicesRequestSync: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'agentUserId?': type('string').describe('Required. Third-party user ID.'),
        'async?': type('boolean').describe(
          'Optional. If set, the request will be added to a queue and a response will be returned immediately. This enables concurrent requests for the given `agent_user_id`, but the caller will not receive any error responses.',
        ),
      }),
    )
    .output(RequestSyncDevicesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DevicesSync: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'agentUserId?': type('string').describe('Required. Third-party user ID.'),
        'requestId?': type('string').describe('Request ID used for debugging.'),
      }),
    )
    .output(SyncResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AgentUserId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        agentUserId: 'string',
        'requestId?': 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
