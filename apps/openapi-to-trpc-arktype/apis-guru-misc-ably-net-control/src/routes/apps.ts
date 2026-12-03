import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AppResponseSchema,
  KeyResponseSchema,
  NamespaceResponseSchema,
  QueueResponseSchema,
  RulePatchSchema,
  RulePostSchema,
  RuleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const appsRouter = t.router({
  getAppsAppIdKeys: t.procedure
    .input(type({ app_id: 'string' }))
    .output(type(KeyResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdKeys: t.procedure
    .input(
      type({
        app_id: 'string',
        capabilities: type(
          "'publish' | 'subscribe' | 'history' | 'presence' | 'channel-metadata' | 'push-admin' | 'push-subscribe' | 'statistics'",
        )
          .array()
          .describe(
            'The capabilities that this key has. More information on capabilities can be found in the <a href="https://ably.com/documentation/core-features/authentication#capabilities-explained">Ably documentation</a>.',
          ),
        channels: type('string').describe(
          'Specify the channels and queues that this key can be used with.',
        ),
        name: type('string').describe(
          'The name for your API key. This is a friendly name for your reference.',
        ),
      }),
    )
    .output(KeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAppsAppIdKeysKeyId: t.procedure
    .input(
      type({
        app_id: 'string',
        key_id: 'string',
        'capabilities?': type(
          "'publish' | 'subscribe' | 'history' | 'presence' | 'channel-metadata' | 'push-admin' | 'push-subscribe' | 'statistics'",
        )
          .array()
          .describe(
            'The capabilities that this key has. More information on capabilities can be found in the <a href="https://ably.com/documentation/core-features/authentication#capabilities-explained">Ably documentation</a>.',
          ),
        'channels?': type('string').describe(
          'Specify the channels and queues that this key can be used with.',
        ),
        'name?': type('string').describe(
          'The name for your API key. This is a friendly name for your reference.',
        ),
      }),
    )
    .output(KeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdKeysKeyIdRevoke: t.procedure
    .input(type({ app_id: 'string', key_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdNamespaces: t.procedure
    .input(type({ app_id: 'string' }))
    .output(type(NamespaceResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdNamespaces: t.procedure
    .input(
      type({
        app_id: 'string',
        'authenticated?': type('boolean').describe(
          'If `true`, clients will not be permitted to use (including to attach, publish, or subscribe) any channels within this namespace unless they are identified, that is, authenticated using a client ID. See the <a href="https://knowledge.ably.com/authenticated-and-identified-clients">Ably Knowledge base</a> for more details.',
        ),
        id: type('string').describe(
          'The namespace or channel name that the channel rule will apply to. For example, if you specify `namespace` the namespace will be set to `namespace` and will match with channels `namespace:*` and `namespace`.',
        ),
        'persistLast?': type('boolean').describe(
          'If `true`, the last message published on a channel will be stored for 365 days. You can access the stored message only by using the channel rewind mechanism and attaching with rewind=1. Please note that for each message stored, an additional message is deducted from your monthly allocation.',
        ),
        'persisted?': type('boolean').describe(
          'If `true`, all messages on a channel will be stored for 24 hours. You can access stored messages via the History API. Please note that for each message stored, an additional message is deducted from your monthly allocation.',
        ),
        'pushEnabled?': type('boolean').describe(
          'If `true`, publishing messages with a push payload in the extras field is permitted and can trigger the delivery of a native push notification to registered devices for the channel.',
        ),
        'tlsOnly?': type('boolean').describe(
          'If `true`, only clients that are connected using TLS will be permitted to subscribe to any channels within this namespace.',
        ),
      }),
    )
    .output(NamespaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdNamespacesNamespaceId: t.procedure
    .input(type({ app_id: 'string', namespace_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAppsAppIdNamespacesNamespaceId: t.procedure
    .input(
      type({
        app_id: 'string',
        namespace_id: 'string',
        'authenticated?': type('boolean').describe(
          'If `true`, clients will not be permitted to use (including to attach, publish, or subscribe) any channels within this namespace unless they are identified, that is, authenticated using a client ID. See the <a href="https://knowledge.ably.com/authenticated-and-identified-clients">Ably knowledge base/a> for more details.',
        ),
        'persistLast?': type('boolean').describe(
          'If `true`, the last message published on a channel will be stored for 365 days. You can access the stored message only by using the channel rewind mechanism and attaching with rewind=1. Please note that for each message stored, an additional message is deducted from your monthly allocation.',
        ),
        'persisted?': type('boolean').describe(
          'If `true`, all messages on a channel will be stored for 24 hours. You can access stored messages via the History API. Please note that for each message stored, an additional message is deducted from your monthly allocation.',
        ),
        'pushEnabled?': type('boolean').describe(
          'If `true`, publishing messages with a push payload in the extras field is permitted and can trigger the delivery of a native push notification to registered devices for the channel.',
        ),
        'tlsOnly?': type('boolean').describe(
          'If `true`, only clients that are connected using TLS will be permitted to subscribe to any channels within this namespace.',
        ),
      }),
    )
    .output(NamespaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdQueues: t.procedure
    .input(type({ app_id: 'string' }))
    .output(type(QueueResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdQueues: t.procedure
    .input(
      type({
        app_id: 'string',
        maxLength: type('number.integer').describe('Message limit in number of messages.'),
        name: type('string').describe('A friendly name for your queue.'),
        region: type('string').describe(
          'The data center region. US East (Virginia) or EU West (Ireland). Values are `us-east-1-a` or `eu-west-1-a`.',
        ),
        ttl: type('number.integer').describe('TTL in minutes.'),
      }),
    )
    .output(QueueResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdQueuesQueueId: t.procedure
    .input(type({ app_id: 'string', queue_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdRules: t.procedure
    .input(type({ app_id: 'string' }))
    .output(type(RuleResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdRules: t.procedure
    .input(type({ app_id: 'string', body: RulePostSchema }))
    .output(RuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdRulesRuleId: t.procedure
    .input(type({ app_id: 'string', rule_id: 'string' }))
    .output(RuleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdRulesRuleId: t.procedure
    .input(type({ app_id: 'string', rule_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAppsAppIdRulesRuleId: t.procedure
    .input(type({ app_id: 'string', rule_id: 'string', body: RulePatchSchema }))
    .output(RuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAppsId: t.procedure
    .input(
      type({
        id: 'string',
        'apnsCertificate?': type('string | null').describe(
          'The Apple Push Notification service certificate.',
        ),
        'apnsPrivateKey?': type('string | null').describe(
          'The Apple Push Notification service private key.',
        ),
        'apnsUseSandboxEndpoint?': type('boolean | null').describe(
          'The Apple Push Notification service sandbox endpoint.',
        ),
        'fcmKey?': type('string | null').describe('The Firebase Cloud Messaging key.'),
        'name?': type('string').describe('The name of the application for your reference only.'),
        'status?': type("'enabled' | 'disabled'").describe(
          'The status of the application. Can be `enabled` or `disabled`. Enabled means available to accept inbound connections and all services are available.',
        ),
        'tlsOnly?': type('boolean | null').describe('Enforce TLS for all connections.'),
      }),
    )
    .output(AppResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsIdPkcs12: t.procedure
    .input(type({ id: 'string' }))
    .output(AppResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
