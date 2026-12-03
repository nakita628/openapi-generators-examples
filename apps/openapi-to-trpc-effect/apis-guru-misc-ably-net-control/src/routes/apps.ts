import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ app_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(KeyResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String,
          capabilities: Schema.Array(
            Schema.Literals([
              'publish',
              'subscribe',
              'history',
              'presence',
              'channel-metadata',
              'push-admin',
              'push-subscribe',
              'statistics',
            ]),
          ).annotate({
            description:
              'The capabilities that this key has. More information on capabilities can be found in the <a href="https://ably.com/documentation/core-features/authentication#capabilities-explained">Ably documentation</a>.',
          }),
          channels: Schema.String.annotate({
            description: 'Specify the channels and queues that this key can be used with.',
          }),
          name: Schema.String.annotate({
            description: 'The name for your API key. This is a friendly name for your reference.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAppsAppIdKeysKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String,
          key_id: Schema.String,
          capabilities: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'publish',
                'subscribe',
                'history',
                'presence',
                'channel-metadata',
                'push-admin',
                'push-subscribe',
                'statistics',
              ]),
            ).annotate({
              description:
                'The capabilities that this key has. More information on capabilities can be found in the <a href="https://ably.com/documentation/core-features/authentication#capabilities-explained">Ably documentation</a>.',
            }),
          ),
          channels: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Specify the channels and queues that this key can be used with.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name for your API key. This is a friendly name for your reference.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdKeysKeyIdRevoke: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ app_id: Schema.String, key_id: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdNamespaces: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ app_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(NamespaceResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdNamespaces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String,
          authenticated: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If `true`, clients will not be permitted to use (including to attach, publish, or subscribe) any channels within this namespace unless they are identified, that is, authenticated using a client ID. See the <a href="https://knowledge.ably.com/authenticated-and-identified-clients">Ably Knowledge base</a> for more details.',
            jsonSchemaExamples: [false],
          }),
          id: Schema.String.annotate({
            description:
              'The namespace or channel name that the channel rule will apply to. For example, if you specify `namespace` the namespace will be set to `namespace` and will match with channels `namespace:*` and `namespace`.',
            jsonSchemaExamples: ['namespace'],
          }),
          persistLast: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If `true`, the last message published on a channel will be stored for 365 days. You can access the stored message only by using the channel rewind mechanism and attaching with rewind=1. Please note that for each message stored, an additional message is deducted from your monthly allocation.',
            jsonSchemaExamples: [false],
          }),
          persisted: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If `true`, all messages on a channel will be stored for 24 hours. You can access stored messages via the History API. Please note that for each message stored, an additional message is deducted from your monthly allocation.',
            jsonSchemaExamples: [false],
          }),
          pushEnabled: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If `true`, publishing messages with a push payload in the extras field is permitted and can trigger the delivery of a native push notification to registered devices for the channel.',
            jsonSchemaExamples: [false],
          }),
          tlsOnly: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'If `true`, only clients that are connected using TLS will be permitted to subscribe to any channels within this namespace.',
            jsonSchemaExamples: [false],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NamespaceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdNamespacesNamespaceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_id: Schema.String, namespace_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAppsAppIdNamespacesNamespaceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String,
          namespace_id: Schema.String,
          authenticated: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If `true`, clients will not be permitted to use (including to attach, publish, or subscribe) any channels within this namespace unless they are identified, that is, authenticated using a client ID. See the <a href="https://knowledge.ably.com/authenticated-and-identified-clients">Ably knowledge base/a> for more details.',
            jsonSchemaExamples: [false],
          }),
          persistLast: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If `true`, the last message published on a channel will be stored for 365 days. You can access the stored message only by using the channel rewind mechanism and attaching with rewind=1. Please note that for each message stored, an additional message is deducted from your monthly allocation.',
            jsonSchemaExamples: [false],
          }),
          persisted: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If `true`, all messages on a channel will be stored for 24 hours. You can access stored messages via the History API. Please note that for each message stored, an additional message is deducted from your monthly allocation.',
            jsonSchemaExamples: [false],
          }),
          pushEnabled: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If `true`, publishing messages with a push payload in the extras field is permitted and can trigger the delivery of a native push notification to registered devices for the channel.',
            jsonSchemaExamples: [false],
          }),
          tlsOnly: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'If `true`, only clients that are connected using TLS will be permitted to subscribe to any channels within this namespace.',
            jsonSchemaExamples: [false],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NamespaceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdQueues: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ app_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(QueueResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdQueues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String,
          maxLength: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Message limit in number of messages.',
            jsonSchemaExamples: [10000],
          }),
          name: Schema.String.annotate({
            description: 'A friendly name for your queue.',
            jsonSchemaExamples: ['My queue'],
          }),
          region: Schema.String.annotate({
            description:
              'The data center region. US East (Virginia) or EU West (Ireland). Values are `us-east-1-a` or `eu-west-1-a`.',
            jsonSchemaExamples: ['us-east-1-a'],
          }),
          ttl: Schema.Number.check(Schema.isInt()).annotate({
            description: 'TTL in minutes.',
            jsonSchemaExamples: [60],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QueueResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdQueuesQueueId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ app_id: Schema.String, queue_id: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdRules: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ app_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(RuleResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ app_id: Schema.String, body: RulePostSchema })),
    )
    .output(Schema.toStandardSchemaV1(RuleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdRulesRuleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ app_id: Schema.String, rule_id: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(RuleResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdRulesRuleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ app_id: Schema.String, rule_id: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAppsAppIdRulesRuleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_id: Schema.String, rule_id: Schema.String, body: RulePatchSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RuleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAppsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          apnsCertificate: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The Apple Push Notification service certificate.',
            }),
          ),
          apnsPrivateKey: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The Apple Push Notification service private key.',
            }),
          ),
          apnsUseSandboxEndpoint: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'The Apple Push Notification service sandbox endpoint.',
            }),
          ),
          fcmKey: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The Firebase Cloud Messaging key.',
              jsonSchemaExamples: [false],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the application for your reference only.',
              jsonSchemaExamples: ['My App'],
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['enabled', 'disabled']).annotate({
              description:
                'The status of the application. Can be `enabled` or `disabled`. Enabled means available to accept inbound connections and all services are available.',
              jsonSchemaExamples: ['enabled'],
            }),
          ),
          tlsOnly: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Enforce TLS for all connections.',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsIdPkcs12: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(AppResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
