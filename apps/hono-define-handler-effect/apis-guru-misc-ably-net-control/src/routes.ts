import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const RuleSourceSchema = Schema.StructWithRest(
  Schema.Struct({
    channelFilter: Schema.String.annotate({
      description:
        'This field allows you to filter your rule based on a regular expression that is matched against the complete channel name. Leave this empty if you want the rule to apply to all channels.',
    }),
    type: Schema.Literals([
      'channel.message',
      'channel.presence',
      'channel.lifecycle',
      'channel.occupancy',
    ]).annotate({
      description:
        'The type `channel.message` delivers all messages published on a channel. The type `channel.presence` delivers all enter, update and leave events for members present on a channel. The type `channel.lifecycle` events for this rule type are currently not supported. Get in touch (https://ably.com/contact) if you need this feature. The type `channel.occupancy` delivers all occupancy events for the channel.',
      jsonSchemaExamples: ['channel.message'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['channelFilter', 'type'].includes(key)),
  ),
)

export type RuleSource = Schema.Schema.Type<typeof RuleSourceSchema>

export const AmqpExternalRulePatchSchema = Schema.StructWithRest(
  Schema.Struct({
    requestMode: Schema.optionalKey(
      Schema.Literal('single').annotate({
        description:
          'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
        jsonSchemaExamples: ['single'],
      }),
    ),
    ruleType: Schema.optionalKey(
      Schema.Literal('amqp/external').annotate({
        description:
          'The type of rule. In this case AMQP external (using Firehose). See the <a href="https://ably.com/documentation/general/firehose">Ably documentation</a> for further information.',
      }),
    ),
    source: Schema.optionalKey(RuleSourceSchema),
    status: Schema.optionalKey(
      Schema.Literals(['enabled', 'disabled']).annotate({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        jsonSchemaExamples: ['enabled'],
      }),
    ),
    target: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          enveloped: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
            }),
          ),
          format: Schema.optionalKey(Schema.String),
          headers: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The name of the header.' }),
                ),
                value: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The value of the header.' }),
                ),
              }),
            ).annotate({
              description:
                "If you have additional information to send, you'll need to include the relevant headers.",
            }),
          ),
          mandatoryRoute: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Reject delivery of the message if the route does not exist, otherwise fail silently.',
            }),
          ),
          messageTtl: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'You can optionally override the default TTL on a queue and specify a TTL in minutes for messages to be persisted. It is unusual to change the default TTL, so if this field is left empty, the default TTL for the queue will be used.',
            }),
          ),
          persistentMessages: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Marks the message as persistent, instructing the broker to write it to disk if it is in a durable queue.',
            }),
          ),
          routingKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The AMQP routing key. See this <a href="https://knowledge.ably.com/what-is-the-format-of-the-routingkey-for-an-amqp-or-kinesis-reactor-rule">Ably knowledge base article</a> for details.',
            }),
          ),
          url: Schema.optionalKey(Schema.String),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'enveloped',
              'format',
              'headers',
              'mandatoryRoute',
              'messageTtl',
              'persistentMessages',
              'routingKey',
              'url',
            ].includes(key),
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['requestMode', 'ruleType', 'source', 'status', 'target'].includes(key),
    ),
  ),
)

export type AmqpExternalRulePatch = Schema.Schema.Type<typeof AmqpExternalRulePatchSchema>

export const AmqpExternalRulePostSchema = Schema.StructWithRest(
  Schema.Struct({
    requestMode: Schema.Literal('single').annotate({
      description:
        'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
      jsonSchemaExamples: ['single'],
    }),
    ruleType: Schema.Literal('amqp/external').annotate({
      description:
        'The type of rule. In this case AMQP external (using Firehose). See the <a href="https://ably.com/documentation/general/firehose">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    target: Schema.StructWithRest(
      Schema.Struct({
        enveloped: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
          }),
        ),
        format: Schema.optionalKey(Schema.String),
        headers: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'The name of the header.' }),
              ),
              value: Schema.optionalKey(
                Schema.String.annotate({ description: 'The value of the header.' }),
              ),
            }),
          ).annotate({
            description:
              "If you have additional information to send, you'll need to include the relevant headers.",
          }),
        ),
        mandatoryRoute: Schema.Boolean.annotate({
          description:
            'Reject delivery of the message if the route does not exist, otherwise fail silently.',
        }),
        messageTtl: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              'You can optionally override the default TTL on a queue and specify a TTL in minutes for messages to be persisted. It is unusual to change the default TTL, so if this field is left empty, the default TTL for the queue will be used.',
          }),
        ),
        persistentMessages: Schema.Boolean.annotate({
          description:
            'Marks the message as persistent, instructing the broker to write it to disk if it is in a durable queue.',
        }),
        routingKey: Schema.String.annotate({
          description:
            'The AMQP routing key. See this <a href="https://knowledge.ably.com/what-is-the-format-of-the-routingkey-for-an-amqp-or-kinesis-reactor-rule">Ably knowledge base article</a> for details.',
        }),
        url: Schema.String,
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'enveloped',
            'format',
            'headers',
            'mandatoryRoute',
            'messageTtl',
            'persistentMessages',
            'routingKey',
            'url',
          ].includes(key),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['requestMode', 'ruleType', 'source', 'target'].includes(key),
    ),
  ),
)

export type AmqpExternalRulePost = Schema.Schema.Type<typeof AmqpExternalRulePostSchema>

export const AmqpExternalRuleResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    _links: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
    appId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The Ably application ID.',
        jsonSchemaExamples: ['28GY6a'],
      }),
    ),
    created: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Unix timestamp representing the date and time of creation of the rule.',
        jsonSchemaExamples: [1602844091815],
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The rule ID.', jsonSchemaExamples: ['83IzAB'] }),
    ),
    modified: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Unix timestamp representing the date and time of last modification of the rule.',
        jsonSchemaExamples: [1614679682091],
      }),
    ),
    requestMode: Schema.Literal('single').annotate({
      description:
        'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
      jsonSchemaExamples: ['single'],
    }),
    ruleType: Schema.Literal('amqp/external').annotate({
      description:
        'The type of rule. In this case AMQP external (using Firehose). See the <a href="https://ably.com/documentation/general/firehose">Ably documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: Schema.optionalKey(
      Schema.Literals(['enabled', 'disabled']).annotate({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        jsonSchemaExamples: ['enabled'],
      }),
    ),
    target: Schema.StructWithRest(
      Schema.Struct({
        enveloped: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
          }),
        ),
        format: Schema.optionalKey(Schema.String),
        headers: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'The name of the header.' }),
              ),
              value: Schema.optionalKey(
                Schema.String.annotate({ description: 'The value of the header.' }),
              ),
            }),
          ).annotate({
            description:
              "If you have additional information to send, you'll need to include the relevant headers.",
          }),
        ),
        mandatoryRoute: Schema.Boolean.annotate({
          description:
            'Reject delivery of the message if the route does not exist, otherwise fail silently.',
        }),
        messageTtl: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              'You can optionally override the default TTL on a queue and specify a TTL in minutes for messages to be persisted. It is unusual to change the default TTL, so if this field is left empty, the default TTL for the queue will be used.',
          }),
        ),
        persistentMessages: Schema.Boolean.annotate({
          description:
            'Marks the message as persistent, instructing the broker to write it to disk if it is in a durable queue.',
        }),
        routingKey: Schema.String.annotate({
          description:
            'The AMQP routing key. See this <a href="https://knowledge.ably.com/what-is-the-format-of-the-routingkey-for-an-amqp-or-kinesis-reactor-rule">Ably knowledge base article</a> for details.',
        }),
        url: Schema.String,
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'enveloped',
            'format',
            'headers',
            'mandatoryRoute',
            'messageTtl',
            'persistentMessages',
            'routingKey',
            'url',
          ].includes(key),
        ),
      ),
    ),
    version: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        '_links',
        'appId',
        'created',
        'id',
        'modified',
        'requestMode',
        'ruleType',
        'source',
        'status',
        'target',
        'version',
      ].includes(key),
    ),
  ),
)

export type AmqpExternalRuleResponse = Schema.Schema.Type<typeof AmqpExternalRuleResponseSchema>

export const AmqpRulePatchSchema = Schema.StructWithRest(
  Schema.Struct({
    requestMode: Schema.optionalKey(
      Schema.Literal('single').annotate({
        description:
          'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
        jsonSchemaExamples: ['single'],
      }),
    ),
    ruleType: Schema.optionalKey(
      Schema.Literal('amqp').annotate({
        description:
          'The type of rule. In this case AMQP. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      }),
    ),
    source: Schema.optionalKey(RuleSourceSchema),
    status: Schema.optionalKey(
      Schema.Literals(['enabled', 'disabled']).annotate({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        jsonSchemaExamples: ['enabled'],
      }),
    ),
    target: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          enveloped: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
            }),
          ),
          format: Schema.optionalKey(Schema.String),
          headers: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The name of the header.' }),
                ),
                value: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The value of the header.' }),
                ),
              }),
            ).annotate({
              description:
                "If you have additional information to send, you'll need to include the relevant headers.",
            }),
          ),
          queueId: Schema.optionalKey(Schema.String),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['enveloped', 'format', 'headers', 'queueId'].includes(key),
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['requestMode', 'ruleType', 'source', 'status', 'target'].includes(key),
    ),
  ),
)

export type AmqpRulePatch = Schema.Schema.Type<typeof AmqpRulePatchSchema>

export const AmqpRulePostSchema = Schema.StructWithRest(
  Schema.Struct({
    requestMode: Schema.Literal('single').annotate({
      description:
        'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
      jsonSchemaExamples: ['single'],
    }),
    ruleType: Schema.Literal('amqp').annotate({
      description:
        'The type of rule. In this case AMQP. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: Schema.optionalKey(
      Schema.Literals(['enabled', 'disabled']).annotate({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        jsonSchemaExamples: ['enabled'],
      }),
    ),
    target: Schema.StructWithRest(
      Schema.Struct({
        enveloped: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
          }),
        ),
        format: Schema.optionalKey(Schema.String),
        headers: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'The name of the header.' }),
              ),
              value: Schema.optionalKey(
                Schema.String.annotate({ description: 'The value of the header.' }),
              ),
            }),
          ).annotate({
            description:
              "If you have additional information to send, you'll need to include the relevant headers.",
          }),
        ),
        queueId: Schema.String,
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['enveloped', 'format', 'headers', 'queueId'].includes(key),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['requestMode', 'ruleType', 'source', 'status', 'target'].includes(key),
    ),
  ),
)

export type AmqpRulePost = Schema.Schema.Type<typeof AmqpRulePostSchema>

export const AmqpRuleResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    _links: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
    appId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The Ably application ID.',
        jsonSchemaExamples: ['28GY6a'],
      }),
    ),
    created: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Unix timestamp representing the date and time of creation of the rule.',
        jsonSchemaExamples: [1602844091815],
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The rule ID.', jsonSchemaExamples: ['83IzAB'] }),
    ),
    modified: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Unix timestamp representing the date and time of last modification of the rule.',
        jsonSchemaExamples: [1614679682091],
      }),
    ),
    requestMode: Schema.Literal('single').annotate({
      description:
        'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
      jsonSchemaExamples: ['single'],
    }),
    ruleType: Schema.Literal('amqp').annotate({
      description:
        'The type of rule. In this case AMQP. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: Schema.optionalKey(
      Schema.Literals(['enabled', 'disabled']).annotate({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        jsonSchemaExamples: ['enabled'],
      }),
    ),
    target: Schema.StructWithRest(
      Schema.Struct({
        enveloped: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
          }),
        ),
        format: Schema.optionalKey(Schema.String),
        headers: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'The name of the header.' }),
              ),
              value: Schema.optionalKey(
                Schema.String.annotate({ description: 'The value of the header.' }),
              ),
            }),
          ).annotate({
            description:
              "If you have additional information to send, you'll need to include the relevant headers.",
          }),
        ),
        queueId: Schema.String,
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['enveloped', 'format', 'headers', 'queueId'].includes(key),
        ),
      ),
    ),
    version: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        '_links',
        'appId',
        'created',
        'id',
        'modified',
        'requestMode',
        'ruleType',
        'source',
        'status',
        'target',
        'version',
      ].includes(key),
    ),
  ),
)

export type AmqpRuleResponse = Schema.Schema.Type<typeof AmqpRuleResponseSchema>

export const AppPatchSchema = Schema.StructWithRest(
  Schema.Struct({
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
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'apnsCertificate',
        'apnsPrivateKey',
        'apnsUseSandboxEndpoint',
        'fcmKey',
        'name',
        'status',
        'tlsOnly',
      ].includes(key),
    ),
  ),
)

export type AppPatch = Schema.Schema.Type<typeof AppPatchSchema>

export const AppPkcs12Schema = Schema.StructWithRest(
  Schema.Struct({
    p12File: Schema.instanceOf(File).annotate({
      description: "The `.p12` file containing the app's APNs information.",
    }),
    p12Pass: Schema.String.annotate({
      description: 'The password for the corresponding `.p12` file.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['p12File', 'p12Pass'].includes(key)),
  ),
)

export type AppPkcs12 = Schema.Schema.Type<typeof AppPkcs12Schema>

export const AppPostSchema = Schema.StructWithRest(
  Schema.Struct({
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
    name: Schema.String.annotate({
      description: 'The name of the application for your reference only.',
      jsonSchemaExamples: ['My App'],
    }),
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
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'apnsCertificate',
        'apnsPrivateKey',
        'apnsUseSandboxEndpoint',
        'fcmKey',
        'name',
        'status',
        'tlsOnly',
      ].includes(key),
    ),
  ),
)

export type AppPost = Schema.Schema.Type<typeof AppPostSchema>

export const AppResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    _links: Schema.optionalKey(
      Schema.NullOr(Schema.Struct({})).annotate({
        description: 'A link self-referencing the app that has been created.',
      }),
    ),
    accountId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The ID of your Ably account.',
        jsonSchemaExamples: ['WgRpOB'],
      }),
    ),
    apnsUseSandboxEndpoint: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Apple Push Notification service endpoint.',
        jsonSchemaExamples: [false],
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The application ID.',
        jsonSchemaExamples: ['28AB6x'],
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The application name.',
        jsonSchemaExamples: ['Default'],
      }),
    ),
    status: Schema.optionalKey(
      Schema.Literals(['enabled', 'disabled']).annotate({
        description:
          'The application status. Disabled applications will not accept new connections and will return an error to all clients.',
        jsonSchemaExamples: ['enabled'],
      }),
    ),
    tlsOnly: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Enforce TLS for all connections. This setting overrides any channel setting.',
        jsonSchemaExamples: [true],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['_links', 'accountId', 'apnsUseSandboxEndpoint', 'id', 'name', 'status', 'tlsOnly'].includes(
        key,
      ),
    ),
  ),
)

export type AppResponse = Schema.Schema.Type<typeof AppResponseSchema>

export const AwsAccessKeysSchema = Schema.StructWithRest(
  Schema.Struct({
    accessKeyId: Schema.String.annotate({
      description:
        'The AWS key ID for the AWS IAM user. See this <a href="https://knowledge.ably.com/authentication-for-reactor-rules-for-aws-reactor-events-for-lambda-functions-reactor-firehose-for-aws-sqs-and-kinesis">Ably knowledge base article</a> for details.',
    }),
    authenticationMode: Schema.optionalKey(
      Schema.Literal('credentials').annotate({
        description: 'Authentication method is using AWS credentials (AWS key ID and secret key).',
      }),
    ),
    secretAccessKey: Schema.String.annotate({
      description:
        'The AWS secret key for the AWS IAM user. See this <a href="https://knowledge.ably.com/authentication-for-reactor-rules-for-aws-reactor-events-for-lambda-functions-reactor-firehose-for-aws-sqs-and-kinesis">Ably knowledge base article</a> for details.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['accessKeyId', 'authenticationMode', 'secretAccessKey'].includes(key),
    ),
  ),
)

export type AwsAccessKeys = Schema.Schema.Type<typeof AwsAccessKeysSchema>

export const AwsAccessKeysResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    accessKeyId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The AWS key ID for the AWS IAM user. See this <a href="https://knowledge.ably.com/authentication-for-reactor-rules-for-aws-reactor-events-for-lambda-functions-reactor-firehose-for-aws-sqs-and-kinesis">Ably knowledge base article</a> for details.',
      }),
    ),
    authenticationMode: Schema.optionalKey(
      Schema.Literal('credentials').annotate({
        description: 'Authentication method is using AWS credentials (AWS key ID and secret key).',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['accessKeyId', 'authenticationMode'].includes(key)),
  ),
)

export type AwsAccessKeysResponse = Schema.Schema.Type<typeof AwsAccessKeysResponseSchema>

export const AwsAssumeRoleSchema = Schema.StructWithRest(
  Schema.Struct({
    assumeRoleArn: Schema.String.annotate({
      description:
        'If you are using the "ARN of an assumable role" authentication method, this is your Assume Role ARN. See this <a href="https://knowledge.ably.com/authentication-for-reactor-rules-for-aws-reactor-events-for-lambda-functions-reactor-firehose-for-aws-sqs-and-kinesis">Ably knowledge base article</a> for details.',
    }),
    authenticationMode: Schema.optionalKey(
      Schema.Literal('assumeRole').annotate({
        description:
          'Authentication method is using the ARN of an assumable role. See this <a href="https://knowledge.ably.com/authentication-for-reactor-rules-for-aws-reactor-events-for-lambda-functions-reactor-firehose-for-aws-sqs-and-kinesis">Ably knowledge base article</a> for details.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['assumeRoleArn', 'authenticationMode'].includes(key)),
  ),
)

export type AwsAssumeRole = Schema.Schema.Type<typeof AwsAssumeRoleSchema>

export const AwsKinesisRulePatchSchema = Schema.StructWithRest(
  Schema.Struct({
    requestMode: Schema.optionalKey(
      Schema.Literal('single').annotate({
        description:
          'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
        jsonSchemaExamples: ['single'],
      }),
    ),
    ruleType: Schema.optionalKey(
      Schema.Literal('aws/kinesis').annotate({
        description:
          'The type of rule. In this case AWS Kinesis. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      }),
    ),
    source: Schema.optionalKey(RuleSourceSchema),
    status: Schema.optionalKey(
      Schema.Literals(['enabled', 'disabled']).annotate({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        jsonSchemaExamples: ['enabled'],
      }),
    ),
    target: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          authentication: Schema.optionalKey(
            Schema.Union([
              (() => {
                const M0 = AwsAccessKeysSchema
                const M1 = Schema.Struct({ authenticationMode: Schema.Literal('credentials') })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
              (() => {
                const M0 = AwsAssumeRoleSchema
                const M1 = Schema.Struct({ authenticationMode: Schema.Literal('assumeRole') })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ]),
          ),
          enveloped: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
            }),
          ),
          format: Schema.optionalKey(
            Schema.Literal('json').annotate({
              description: 'JSON provides a text-based encoding.',
            }),
          ),
          partitionKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The AWS Kinesis partition key. See this <a href="https://knowledge.ably.com/what-is-the-format-of-the-routingkey-for-an-amqp-or-kinesis-reactor-rule">Ably knowledge base article</a> for details.',
            }),
          ),
          region: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The region is which AWS Kinesis is hosted. See the <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#lambda_region">AWS documentation</a> for more detail.',
              jsonSchemaExamples: ['us-west-1'],
            }),
          ),
          streamName: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of your AWS Kinesis Stream.' }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'authentication',
              'enveloped',
              'format',
              'partitionKey',
              'region',
              'streamName',
            ].includes(key),
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['requestMode', 'ruleType', 'source', 'status', 'target'].includes(key),
    ),
  ),
)

export type AwsKinesisRulePatch = Schema.Schema.Type<typeof AwsKinesisRulePatchSchema>

export const AwsKinesisRulePostSchema = Schema.StructWithRest(
  Schema.Struct({
    requestMode: Schema.Literal('single').annotate({
      description:
        'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
      jsonSchemaExamples: ['single'],
    }),
    ruleType: Schema.Literal('aws/kinesis').annotate({
      description:
        'The type of rule. In this case AWS Kinesis. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: Schema.optionalKey(
      Schema.Literals(['enabled', 'disabled']).annotate({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        jsonSchemaExamples: ['enabled'],
      }),
    ),
    target: Schema.StructWithRest(
      Schema.Struct({
        authentication: Schema.Union([
          (() => {
            const M0 = AwsAccessKeysSchema
            const M1 = Schema.Struct({ authenticationMode: Schema.Literal('credentials') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = AwsAssumeRoleSchema
            const M1 = Schema.Struct({ authenticationMode: Schema.Literal('assumeRole') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ]),
        enveloped: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
          }),
        ),
        format: Schema.Literal('json').annotate({
          description: 'JSON provides a text-based encoding.',
        }),
        partitionKey: Schema.String.annotate({
          description:
            'The AWS Kinesis partition key. See this <a href="https://knowledge.ably.com/what-is-the-format-of-the-routingkey-for-an-amqp-or-kinesis-reactor-rule">Ably knowledge base article</a> for details.',
        }),
        region: Schema.String.annotate({
          description:
            'The region is which AWS Kinesis is hosted. See the <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#lambda_region">AWS documentation</a> for more detail.',
          jsonSchemaExamples: ['us-west-1'],
        }),
        streamName: Schema.String.annotate({ description: 'The name of your AWS Kinesis Stream.' }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'authentication',
            'enveloped',
            'format',
            'partitionKey',
            'region',
            'streamName',
          ].includes(key),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['requestMode', 'ruleType', 'source', 'status', 'target'].includes(key),
    ),
  ),
)

export type AwsKinesisRulePost = Schema.Schema.Type<typeof AwsKinesisRulePostSchema>

export const AwsKinesisRuleResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    _links: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
    appId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The Ably application ID.',
        jsonSchemaExamples: ['28GY6a'],
      }),
    ),
    created: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Unix timestamp representing the date and time of creation of the rule.',
        jsonSchemaExamples: [1602844091815],
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The rule ID.', jsonSchemaExamples: ['83IzAB'] }),
    ),
    modified: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Unix timestamp representing the date and time of last modification of the rule.',
        jsonSchemaExamples: [1614679682091],
      }),
    ),
    requestMode: Schema.Literal('single').annotate({
      description:
        'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
      jsonSchemaExamples: ['single'],
    }),
    ruleType: Schema.Literal('aws/kinesis').annotate({
      description:
        'The type of rule. In this case AWS Kinesis. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: Schema.optionalKey(
      Schema.Literals(['enabled', 'disabled']).annotate({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        jsonSchemaExamples: ['enabled'],
      }),
    ),
    target: Schema.StructWithRest(
      Schema.Struct({
        authentication: Schema.Union([
          (() => {
            const M0 = AwsAccessKeysResponseSchema
            const M1 = Schema.Struct({ authenticationMode: Schema.Literal('credentials') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = AwsAssumeRoleSchema
            const M1 = Schema.Struct({ authenticationMode: Schema.Literal('assumeRole') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ]),
        enveloped: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
          }),
        ),
        format: Schema.Literal('json').annotate({
          description: 'JSON provides a text-based encoding.',
        }),
        partitionKey: Schema.String.annotate({
          description:
            'The AWS Kinesis partition key. See this <a href="https://knowledge.ably.com/what-is-the-format-of-the-routingkey-for-an-amqp-or-kinesis-reactor-rule">Ably knowledge base article</a> for details.',
        }),
        region: Schema.String.annotate({
          description:
            'The region is which AWS Kinesis is hosted. See the <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#lambda_region">AWS documentation</a> for more detail.',
          jsonSchemaExamples: ['us-west-1'],
        }),
        streamName: Schema.String.annotate({ description: 'The name of your AWS Kinesis Stream.' }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'authentication',
            'enveloped',
            'format',
            'partitionKey',
            'region',
            'streamName',
          ].includes(key),
        ),
      ),
    ),
    version: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        '_links',
        'appId',
        'created',
        'id',
        'modified',
        'requestMode',
        'ruleType',
        'source',
        'status',
        'target',
        'version',
      ].includes(key),
    ),
  ),
)

export type AwsKinesisRuleResponse = Schema.Schema.Type<typeof AwsKinesisRuleResponseSchema>

export const AwsLambdaRulePatchSchema = Schema.StructWithRest(
  Schema.Struct({
    requestMode: Schema.Literal('single').annotate({
      description:
        'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
      jsonSchemaExamples: ['single'],
    }),
    ruleType: Schema.Literal('aws/lambda').annotate({
      description:
        'The type of rule. In this case AWS Lambda. See the <a href="https://ably.com/integrations">Ably documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: Schema.optionalKey(
      Schema.Literals(['enabled', 'disabled']).annotate({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        jsonSchemaExamples: ['enabled'],
      }),
    ),
    target: Schema.StructWithRest(
      Schema.Struct({
        authentication: Schema.Union([
          (() => {
            const M0 = AwsAccessKeysSchema
            const M1 = Schema.Struct({ authenticationMode: Schema.Literal('credentials') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = AwsAssumeRoleSchema
            const M1 = Schema.Struct({ authenticationMode: Schema.Literal('assumeRole') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ]),
        enveloped: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
          }),
        ),
        functionName: Schema.String.annotate({
          description: 'The name of your AWS Lambda Function.',
        }),
        region: Schema.String.annotate({
          description:
            'The region is which your AWS Lambda Function is hosted. See the <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#lambda_region">AWS documentation</a> for more detail.',
          jsonSchemaExamples: ['us-west-1'],
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['authentication', 'enveloped', 'functionName', 'region'].includes(key),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['requestMode', 'ruleType', 'source', 'status', 'target'].includes(key),
    ),
  ),
)

export type AwsLambdaRulePatch = Schema.Schema.Type<typeof AwsLambdaRulePatchSchema>

export const AwsLambdaRulePostSchema = Schema.StructWithRest(
  Schema.Struct({
    requestMode: Schema.Literal('single').annotate({
      description:
        'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
      jsonSchemaExamples: ['single'],
    }),
    ruleType: Schema.Literal('aws/lambda').annotate({
      description:
        'The type of rule. In this case AWS Lambda. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: Schema.optionalKey(
      Schema.Literals(['enabled', 'disabled']).annotate({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        jsonSchemaExamples: ['enabled'],
      }),
    ),
    target: Schema.StructWithRest(
      Schema.Struct({
        authentication: Schema.Union([
          (() => {
            const M0 = AwsAccessKeysSchema
            const M1 = Schema.Struct({ authenticationMode: Schema.Literal('credentials') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = AwsAssumeRoleSchema
            const M1 = Schema.Struct({ authenticationMode: Schema.Literal('assumeRole') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ]),
        enveloped: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
          }),
        ),
        functionName: Schema.String.annotate({
          description: 'The name of your AWS Lambda Function.',
        }),
        region: Schema.String.annotate({
          description:
            'The region is which your AWS Lambda Function is hosted. See the <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#lambda_region">AWS documentation</a> for more detail.',
          jsonSchemaExamples: ['us-west-1'],
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['authentication', 'enveloped', 'functionName', 'region'].includes(key),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['requestMode', 'ruleType', 'source', 'status', 'target'].includes(key),
    ),
  ),
)

export type AwsLambdaRulePost = Schema.Schema.Type<typeof AwsLambdaRulePostSchema>

export const AwsLambdaRuleResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    _links: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
    appId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The Ably application ID.',
        jsonSchemaExamples: ['28GY6a'],
      }),
    ),
    created: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Unix timestamp representing the date and time of creation of the rule.',
        jsonSchemaExamples: [1602844091815],
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The rule ID.', jsonSchemaExamples: ['83IzAB'] }),
    ),
    modified: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Unix timestamp representing the date and time of last modification of the rule.',
        jsonSchemaExamples: [1614679682091],
      }),
    ),
    requestMode: Schema.Literal('single').annotate({
      description:
        'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
      jsonSchemaExamples: ['single'],
    }),
    ruleType: Schema.Literal('aws/lambda').annotate({
      description:
        'The type of rule. In this case AWS Lambda. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: Schema.optionalKey(
      Schema.Literals(['enabled', 'disabled']).annotate({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        jsonSchemaExamples: ['enabled'],
      }),
    ),
    target: Schema.StructWithRest(
      Schema.Struct({
        authentication: Schema.Union([
          (() => {
            const M0 = AwsAccessKeysResponseSchema
            const M1 = Schema.Struct({ authenticationMode: Schema.Literal('credentials') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = AwsAssumeRoleSchema
            const M1 = Schema.Struct({ authenticationMode: Schema.Literal('assumeRole') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ]),
        enveloped: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
          }),
        ),
        format: Schema.optionalKey(Schema.String),
        functionName: Schema.String.annotate({
          description: 'The name of your AWS Lambda Function.',
        }),
        region: Schema.String.annotate({
          description:
            'The region is which your AWS Lambda Function is hosted. See the <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#lambda_region">AWS documentation</a> for more detail.',
          jsonSchemaExamples: ['us-west-1'],
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['authentication', 'enveloped', 'format', 'functionName', 'region'].includes(key),
        ),
      ),
    ),
    version: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        '_links',
        'appId',
        'created',
        'id',
        'modified',
        'requestMode',
        'ruleType',
        'source',
        'status',
        'target',
        'version',
      ].includes(key),
    ),
  ),
)

export type AwsLambdaRuleResponse = Schema.Schema.Type<typeof AwsLambdaRuleResponseSchema>

export const AwsSqsRulePatchSchema = Schema.StructWithRest(
  Schema.Struct({
    requestMode: Schema.optionalKey(
      Schema.Literal('single').annotate({
        description:
          'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
        jsonSchemaExamples: ['single'],
      }),
    ),
    ruleType: Schema.optionalKey(
      Schema.Literal('aws/sqs').annotate({
        description:
          'The type of rule. In this case AWS SQS. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      }),
    ),
    source: Schema.optionalKey(RuleSourceSchema),
    status: Schema.optionalKey(
      Schema.Literals(['enabled', 'disabled']).annotate({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        jsonSchemaExamples: ['enabled'],
      }),
    ),
    target: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          authentication: Schema.optionalKey(
            Schema.Union([
              (() => {
                const M0 = AwsAccessKeysSchema
                const M1 = Schema.Struct({ authenticationMode: Schema.Literal('credentials') })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
              (() => {
                const M0 = AwsAssumeRoleSchema
                const M1 = Schema.Struct({ authenticationMode: Schema.Literal('assumeRole') })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ]),
          ),
          awsAccountId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Your AWS account ID.' }),
          ),
          enveloped: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
            }),
          ),
          format: Schema.optionalKey(Schema.String),
          queueName: Schema.optionalKey(
            Schema.String.annotate({ description: 'The AWS SQS queue name.' }),
          ),
          region: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The region is which AWS SQS is hosted. See the <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#lambda_region">AWS documentation</a> for more detail.',
              jsonSchemaExamples: ['us-west-1'],
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'authentication',
              'awsAccountId',
              'enveloped',
              'format',
              'queueName',
              'region',
            ].includes(key),
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['requestMode', 'ruleType', 'source', 'status', 'target'].includes(key),
    ),
  ),
)

export type AwsSqsRulePatch = Schema.Schema.Type<typeof AwsSqsRulePatchSchema>

export const AwsSqsRulePostSchema = Schema.StructWithRest(
  Schema.Struct({
    requestMode: Schema.Literal('single').annotate({
      description:
        'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
      jsonSchemaExamples: ['single'],
    }),
    ruleType: Schema.Literal('aws/sqs').annotate({
      description:
        'The type of rule. In this case AWS SQS. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: Schema.optionalKey(
      Schema.Literals(['enabled', 'disabled']).annotate({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        jsonSchemaExamples: ['enabled'],
      }),
    ),
    target: Schema.StructWithRest(
      Schema.Struct({
        authentication: Schema.Union([
          (() => {
            const M0 = AwsAccessKeysSchema
            const M1 = Schema.Struct({ authenticationMode: Schema.Literal('credentials') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = AwsAssumeRoleSchema
            const M1 = Schema.Struct({ authenticationMode: Schema.Literal('assumeRole') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ]),
        awsAccountId: Schema.String.annotate({ description: 'Your AWS account ID.' }),
        enveloped: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
          }),
        ),
        format: Schema.optionalKey(Schema.String),
        queueName: Schema.String.annotate({ description: 'The AWS SQS queue name.' }),
        region: Schema.String.annotate({
          description:
            'The region is which AWS SQS is hosted. See the <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#lambda_region">AWS documentation</a> for more detail.',
          jsonSchemaExamples: ['us-west-1'],
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['authentication', 'awsAccountId', 'enveloped', 'format', 'queueName', 'region'].includes(
            key,
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['requestMode', 'ruleType', 'source', 'status', 'target'].includes(key),
    ),
  ),
)

export type AwsSqsRulePost = Schema.Schema.Type<typeof AwsSqsRulePostSchema>

export const AwsSqsRuleResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    _links: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
    appId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The Ably application ID.',
        jsonSchemaExamples: ['28GY6a'],
      }),
    ),
    created: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Unix timestamp representing the date and time of creation of the rule.',
        jsonSchemaExamples: [1602844091815],
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The rule ID.', jsonSchemaExamples: ['83IzAB'] }),
    ),
    modified: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Unix timestamp representing the date and time of last modification of the rule.',
        jsonSchemaExamples: [1614679682091],
      }),
    ),
    requestMode: Schema.Literal('single').annotate({
      description:
        'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
      jsonSchemaExamples: ['single'],
    }),
    ruleType: Schema.Literal('aws/sqs').annotate({
      description:
        'The type of rule. In this case AWS SQS. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: Schema.optionalKey(
      Schema.Literals(['enabled', 'disabled']).annotate({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        jsonSchemaExamples: ['enabled'],
      }),
    ),
    target: Schema.StructWithRest(
      Schema.Struct({
        authentication: Schema.Union([
          (() => {
            const M0 = AwsAccessKeysResponseSchema
            const M1 = Schema.Struct({ authenticationMode: Schema.Literal('credentials') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = AwsAssumeRoleSchema
            const M1 = Schema.Struct({ authenticationMode: Schema.Literal('assumeRole') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ]),
        awsAccountId: Schema.String.annotate({ description: 'Your AWS account ID.' }),
        enveloped: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
          }),
        ),
        format: Schema.optionalKey(Schema.String),
        queueName: Schema.String.annotate({ description: 'The AWS SQS queue name.' }),
        region: Schema.String.annotate({
          description:
            'The region is which AWS SQS is hosted. See the <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#lambda_region">AWS documentation</a> for more detail.',
          jsonSchemaExamples: ['us-west-1'],
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['authentication', 'awsAccountId', 'enveloped', 'format', 'queueName', 'region'].includes(
            key,
          ),
        ),
      ),
    ),
    version: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        '_links',
        'appId',
        'created',
        'id',
        'modified',
        'requestMode',
        'ruleType',
        'source',
        'status',
        'target',
        'version',
      ].includes(key),
    ),
  ),
)

export type AwsSqsRuleResponse = Schema.Schema.Type<typeof AwsSqsRuleResponseSchema>

export const AzureFunctionRulePatchSchema = Schema.StructWithRest(
  Schema.Struct({
    requestMode: Schema.optionalKey(
      Schema.Literals(['single', 'batch']).annotate({
        description:
          'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
        jsonSchemaExamples: ['single'],
      }),
    ),
    ruleType: Schema.optionalKey(
      Schema.Literal('http/azure-function').annotate({
        description:
          'The type of rule. In this case Microsoft Azure Function. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      }),
    ),
    source: Schema.optionalKey(RuleSourceSchema),
    status: Schema.optionalKey(
      Schema.Literals(['enabled', 'disabled']).annotate({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        jsonSchemaExamples: ['enabled'],
      }),
    ),
    target: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          azureAppId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The Microsoft Azure Application ID. You can find your Microsoft Azure Application ID as shown in this <a href="https://dev.applicationinsights.io/documentation/Authorization/API-key-and-App-ID">article</a>.',
              jsonSchemaExamples: ['d1e9f419-c438-6032b32df979'],
            }),
          ),
          azureFunctionName: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of your Microsoft Azure Function.' }),
          ),
          enveloped: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
            }),
          ),
          format: Schema.optionalKey(
            Schema.Literal('json').annotate({
              description: 'JSON provides a text-based encoding.',
            }),
          ),
          headers: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The name of the header.' }),
                ),
                value: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The value of the header.' }),
                ),
              }),
            ).annotate({
              description:
                "If you have additional information to send, you'll need to include the relevant headers.",
            }),
          ),
          signingKeyId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'azureAppId',
              'azureFunctionName',
              'enveloped',
              'format',
              'headers',
              'signingKeyId',
            ].includes(key),
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['requestMode', 'ruleType', 'source', 'status', 'target'].includes(key),
    ),
  ),
)

export type AzureFunctionRulePatch = Schema.Schema.Type<typeof AzureFunctionRulePatchSchema>

export const AzureFunctionRulePostSchema = Schema.StructWithRest(
  Schema.Struct({
    requestMode: Schema.Literals(['single', 'batch']).annotate({
      description:
        'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
      jsonSchemaExamples: ['single'],
    }),
    ruleType: Schema.Literal('http/azure-function').annotate({
      description:
        'The type of rule. In this case Microsoft Azure Function. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: Schema.optionalKey(
      Schema.Literals(['enabled', 'disabled']).annotate({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        jsonSchemaExamples: ['enabled'],
      }),
    ),
    target: Schema.StructWithRest(
      Schema.Struct({
        azureAppId: Schema.String.annotate({
          description:
            'The Microsoft Azure Application ID. You can find your Microsoft Azure Application ID as shown in this <a href="https://dev.applicationinsights.io/documentation/Authorization/API-key-and-App-ID">article</a>.',
          jsonSchemaExamples: ['d1e9f419-c438-6032b32df979'],
        }),
        azureFunctionName: Schema.String.annotate({
          description: 'The name of your Microsoft Azure Function.',
        }),
        enveloped: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
          }),
        ),
        format: Schema.optionalKey(
          Schema.Literal('json').annotate({ description: 'JSON provides a text-based encoding.' }),
        ),
        headers: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'The name of the header.' }),
              ),
              value: Schema.optionalKey(
                Schema.String.annotate({ description: 'The value of the header.' }),
              ),
            }),
          ).annotate({
            description:
              "If you have additional information to send, you'll need to include the relevant headers.",
          }),
        ),
        signingKeyId: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'azureAppId',
            'azureFunctionName',
            'enveloped',
            'format',
            'headers',
            'signingKeyId',
          ].includes(key),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['requestMode', 'ruleType', 'source', 'status', 'target'].includes(key),
    ),
  ),
)

export type AzureFunctionRulePost = Schema.Schema.Type<typeof AzureFunctionRulePostSchema>

export const AzureFunctionRuleResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    _links: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
    appId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The Ably application ID.',
        jsonSchemaExamples: ['28GY6a'],
      }),
    ),
    created: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Unix timestamp representing the date and time of creation of the rule.',
        jsonSchemaExamples: [1602844091815],
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The rule ID.', jsonSchemaExamples: ['83IzAB'] }),
    ),
    modified: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Unix timestamp representing the date and time of last modification of the rule.',
        jsonSchemaExamples: [1614679682091],
      }),
    ),
    requestMode: Schema.Literals(['single', 'batch']).annotate({
      description:
        'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
      jsonSchemaExamples: ['single'],
    }),
    ruleType: Schema.Literal('http/azure-function').annotate({
      description:
        'The type of rule. In this case Microsoft Azure Function. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: Schema.optionalKey(
      Schema.Literals(['enabled', 'disabled']).annotate({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        jsonSchemaExamples: ['enabled'],
      }),
    ),
    target: Schema.StructWithRest(
      Schema.Struct({
        azureAppId: Schema.String.annotate({
          description:
            'The Microsoft Azure Application ID. You can find your Microsoft Azure Application ID as shown in this <a href="https://dev.applicationinsights.io/documentation/Authorization/API-key-and-App-ID">article</a>.',
          jsonSchemaExamples: ['d1e9f419-c438-6032b32df979'],
        }),
        azureFunctionName: Schema.String.annotate({
          description: 'The name of your Microsoft Azure Function.',
        }),
        enveloped: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
          }),
        ),
        format: Schema.optionalKey(
          Schema.Literal('json').annotate({ description: 'JSON provides a text-based encoding.' }),
        ),
        headers: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'The name of the header.' }),
              ),
              value: Schema.optionalKey(
                Schema.String.annotate({ description: 'The value of the header.' }),
              ),
            }),
          ).annotate({
            description:
              "If you have additional information to send, you'll need to include the relevant headers.",
          }),
        ),
        signingKeyId: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'azureAppId',
            'azureFunctionName',
            'enveloped',
            'format',
            'headers',
            'signingKeyId',
          ].includes(key),
        ),
      ),
    ),
    version: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        '_links',
        'appId',
        'created',
        'id',
        'modified',
        'requestMode',
        'ruleType',
        'source',
        'status',
        'target',
        'version',
      ].includes(key),
    ),
  ),
)

export type AzureFunctionRuleResponse = Schema.Schema.Type<typeof AzureFunctionRuleResponseSchema>

export const CloudflareWorkerRulePatchSchema = Schema.StructWithRest(
  Schema.Struct({
    requestMode: Schema.optionalKey(
      Schema.Literals(['single', 'batch']).annotate({
        description:
          'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
        jsonSchemaExamples: ['single'],
      }),
    ),
    ruleType: Schema.optionalKey(
      Schema.Literal('http/cloudflare-worker').annotate({
        description:
          'The type of rule. In this case Cloudflare Worker. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      }),
    ),
    source: Schema.optionalKey(RuleSourceSchema),
    status: Schema.optionalKey(
      Schema.Literals(['enabled', 'disabled']).annotate({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        jsonSchemaExamples: ['enabled'],
      }),
    ),
    target: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          headers: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The name of the header.' }),
                ),
                value: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The value of the header.' }),
                ),
              }),
            ).annotate({
              description:
                "If you have additional information to send, you'll need to include the relevant headers.",
            }),
          ),
          signingKeyId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
            }),
          ),
          url: Schema.optionalKey(Schema.String),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['headers', 'signingKeyId', 'url'].includes(key)),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['requestMode', 'ruleType', 'source', 'status', 'target'].includes(key),
    ),
  ),
)

export type CloudflareWorkerRulePatch = Schema.Schema.Type<typeof CloudflareWorkerRulePatchSchema>

export const CloudflareWorkerRulePostSchema = Schema.StructWithRest(
  Schema.Struct({
    requestMode: Schema.Literals(['single', 'batch']).annotate({
      description:
        'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
      jsonSchemaExamples: ['single'],
    }),
    ruleType: Schema.Literal('http/cloudflare-worker').annotate({
      description:
        'The type of rule. In this case Cloudflare Worker. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: Schema.optionalKey(
      Schema.Literals(['enabled', 'disabled']).annotate({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        jsonSchemaExamples: ['enabled'],
      }),
    ),
    target: Schema.StructWithRest(
      Schema.Struct({
        headers: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'The name of the header.' }),
              ),
              value: Schema.optionalKey(
                Schema.String.annotate({ description: 'The value of the header.' }),
              ),
            }),
          ).annotate({
            description:
              "If you have additional information to send, you'll need to include the relevant headers.",
          }),
        ),
        signingKeyId: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
          }),
        ),
        url: Schema.String,
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['headers', 'signingKeyId', 'url'].includes(key)),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['requestMode', 'ruleType', 'source', 'status', 'target'].includes(key),
    ),
  ),
)

export type CloudflareWorkerRulePost = Schema.Schema.Type<typeof CloudflareWorkerRulePostSchema>

export const CloudflareWorkerRuleResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    _links: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
    appId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The Ably application ID.',
        jsonSchemaExamples: ['28GY6a'],
      }),
    ),
    created: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Unix timestamp representing the date and time of creation of the rule.',
        jsonSchemaExamples: [1602844091815],
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The rule ID.', jsonSchemaExamples: ['83IzAB'] }),
    ),
    modified: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Unix timestamp representing the date and time of last modification of the rule.',
        jsonSchemaExamples: [1614679682091],
      }),
    ),
    requestMode: Schema.Literals(['single', 'batch']).annotate({
      description:
        'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
      jsonSchemaExamples: ['single'],
    }),
    ruleType: Schema.Literal('http/cloudflare-worker').annotate({
      description:
        'The type of rule. In this case Cloudflare Worker. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      jsonSchemaExamples: ['http/cloudflare-worker'],
    }),
    source: RuleSourceSchema,
    status: Schema.optionalKey(
      Schema.Literals(['enabled', 'disabled']).annotate({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        jsonSchemaExamples: ['enabled'],
      }),
    ),
    target: Schema.StructWithRest(
      Schema.Struct({
        headers: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'The name of the header.' }),
              ),
              value: Schema.optionalKey(
                Schema.String.annotate({ description: 'The value of the header.' }),
              ),
            }),
          ).annotate({
            description:
              "If you have additional information to send, you'll need to include the relevant headers.",
          }),
        ),
        signingKeyId: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
          }),
        ),
        url: Schema.String,
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['headers', 'signingKeyId', 'url'].includes(key)),
      ),
    ),
    version: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        '_links',
        'appId',
        'created',
        'id',
        'modified',
        'requestMode',
        'ruleType',
        'source',
        'status',
        'target',
        'version',
      ].includes(key),
    ),
  ),
)

export type CloudflareWorkerRuleResponse = Schema.Schema.Type<
  typeof CloudflareWorkerRuleResponseSchema
>

export const ErrorSchema = Schema.StructWithRest(
  Schema.Struct({
    code: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The HTTP status code returned.',
    }),
    details: Schema.optionalKey(
      Schema.NullOr(Schema.Struct({})).annotate({
        description: 'Any additional details about the error message.',
      }),
    ),
    href: Schema.String.annotate({ description: 'The URL to documentation about the error code.' }),
    message: Schema.String.annotate({ description: 'The error message.' }),
    statusCode: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The Ably error code.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['code', 'details', 'href', 'message', 'statusCode'].includes(key),
    ),
  ),
)

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const GoogleCloudFunctionRulePatchSchema = Schema.StructWithRest(
  Schema.Struct({
    requestMode: Schema.optionalKey(
      Schema.Literals(['single', 'batch']).annotate({
        description:
          'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
        jsonSchemaExamples: ['single'],
      }),
    ),
    ruleType: Schema.optionalKey(
      Schema.Literal('http/google-cloud-function').annotate({
        description:
          'The type of rule. In this case Google Cloud Function. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      }),
    ),
    source: Schema.optionalKey(RuleSourceSchema),
    status: Schema.optionalKey(
      Schema.Literals(['enabled', 'disabled']).annotate({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        jsonSchemaExamples: ['enabled'],
      }),
    ),
    target: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          enveloped: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
            }),
          ),
          format: Schema.optionalKey(
            Schema.Literal('json').annotate({
              description: 'JSON provides a text-based encoding.',
            }),
          ),
          functionName: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of your Google Cloud Function.' }),
          ),
          headers: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The name of the header.' }),
                ),
                value: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The value of the header.' }),
                ),
              }),
            ).annotate({
              description:
                "If you have additional information to send, you'll need to include the relevant headers.",
            }),
          ),
          projectId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The project ID for your Google Cloud Project that was generated when you created your project.',
            }),
          ),
          region: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The region in which your Google Cloud Function is hosted. See the <a href="https://cloud.google.com/compute/docs/regions-zones/">Google documentation</a> for more details.',
              jsonSchemaExamples: ['us-west1'],
            }),
          ),
          signingKeyId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'enveloped',
              'format',
              'functionName',
              'headers',
              'projectId',
              'region',
              'signingKeyId',
            ].includes(key),
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['requestMode', 'ruleType', 'source', 'status', 'target'].includes(key),
    ),
  ),
)

export type GoogleCloudFunctionRulePatch = Schema.Schema.Type<
  typeof GoogleCloudFunctionRulePatchSchema
>

export const GoogleCloudFunctionRulePostSchema = Schema.StructWithRest(
  Schema.Struct({
    requestMode: Schema.Literals(['single', 'batch']).annotate({
      description:
        'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
      jsonSchemaExamples: ['single'],
    }),
    ruleType: Schema.Literal('http/google-cloud-function').annotate({
      description:
        'The type of rule. In this case Google Cloud Function. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    target: Schema.StructWithRest(
      Schema.Struct({
        enveloped: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
          }),
        ),
        format: Schema.optionalKey(
          Schema.Literal('json').annotate({ description: 'JSON provides a text-based encoding.' }),
        ),
        functionName: Schema.String.annotate({
          description: 'The name of your Google Cloud Function.',
        }),
        headers: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'The name of the header.' }),
              ),
              value: Schema.optionalKey(
                Schema.String.annotate({ description: 'The value of the header.' }),
              ),
            }),
          ).annotate({
            description:
              "If you have additional information to send, you'll need to include the relevant headers.",
          }),
        ),
        projectId: Schema.String.annotate({
          description:
            'The project ID for your Google Cloud Project that was generated when you created your project.',
        }),
        region: Schema.String.annotate({
          description:
            'The region in which your Google Cloud Function is hosted. See the <a href="https://cloud.google.com/compute/docs/regions-zones/">Google documentation</a> for more details.',
          jsonSchemaExamples: ['us-west1'],
        }),
        signingKeyId: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'enveloped',
            'format',
            'functionName',
            'headers',
            'projectId',
            'region',
            'signingKeyId',
          ].includes(key),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['requestMode', 'ruleType', 'source', 'target'].includes(key),
    ),
  ),
)

export type GoogleCloudFunctionRulePost = Schema.Schema.Type<
  typeof GoogleCloudFunctionRulePostSchema
>

export const GoogleCloudFunctionRuleResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    _links: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
    appId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The Ably application ID.',
        jsonSchemaExamples: ['28GY6a'],
      }),
    ),
    created: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Unix timestamp representing the date and time of creation of the rule.',
        jsonSchemaExamples: [1602844091815],
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The rule ID.', jsonSchemaExamples: ['83IzAB'] }),
    ),
    modified: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Unix timestamp representing the date and time of last modification of the rule.',
        jsonSchemaExamples: [1614679682091],
      }),
    ),
    requestMode: Schema.Literals(['single', 'batch']).annotate({
      description:
        'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
      jsonSchemaExamples: ['single'],
    }),
    ruleType: Schema.Literal('http/google-cloud-function').annotate({
      description:
        'The type of rule. In this case Google Cloud Function. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: Schema.optionalKey(
      Schema.Literals(['enabled', 'disabled']).annotate({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        jsonSchemaExamples: ['enabled'],
      }),
    ),
    target: Schema.StructWithRest(
      Schema.Struct({
        enveloped: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
          }),
        ),
        format: Schema.optionalKey(
          Schema.Literal('json').annotate({ description: 'JSON provides a text-based encoding.' }),
        ),
        functionName: Schema.String.annotate({
          description: 'The name of your Google Cloud Function.',
        }),
        headers: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'The name of the header.' }),
              ),
              value: Schema.optionalKey(
                Schema.String.annotate({ description: 'The value of the header.' }),
              ),
            }),
          ).annotate({
            description:
              "If you have additional information to send, you'll need to include the relevant headers.",
          }),
        ),
        projectId: Schema.String.annotate({
          description:
            'The project ID for your Google Cloud Project that was generated when you created your project.',
        }),
        region: Schema.String.annotate({
          description:
            'The region in which your Google Cloud Function is hosted. See the <a href="https://cloud.google.com/compute/docs/regions-zones/">Google documentation</a> for more details.',
          jsonSchemaExamples: ['us-west1'],
        }),
        signingKeyId: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'enveloped',
            'format',
            'functionName',
            'headers',
            'projectId',
            'region',
            'signingKeyId',
          ].includes(key),
        ),
      ),
    ),
    version: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        '_links',
        'appId',
        'created',
        'id',
        'modified',
        'requestMode',
        'ruleType',
        'source',
        'status',
        'target',
        'version',
      ].includes(key),
    ),
  ),
)

export type GoogleCloudFunctionRuleResponse = Schema.Schema.Type<
  typeof GoogleCloudFunctionRuleResponseSchema
>

export const HttpRulePatchSchema = Schema.StructWithRest(
  Schema.Struct({
    requestMode: Schema.optionalKey(
      Schema.Literals(['single', 'batch']).annotate({
        description:
          'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
        jsonSchemaExamples: ['single'],
      }),
    ),
    ruleType: Schema.optionalKey(
      Schema.Literal('http').annotate({
        description:
          'The type of rule. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      }),
    ),
    source: Schema.optionalKey(RuleSourceSchema),
    status: Schema.optionalKey(
      Schema.Literals(['enabled', 'disabled']).annotate({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        jsonSchemaExamples: ['enabled'],
      }),
    ),
    target: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          enveloped: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
            }),
          ),
          format: Schema.optionalKey(
            Schema.Literals(['json', 'msgpack']).annotate({
              description:
                'JSON provides a simpler text-based encoding, whereas MsgPack provides a more efficient binary encoding.',
            }),
          ),
          headers: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The name of the header.' }),
                ),
                value: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The value of the header.' }),
                ),
              }),
            ).annotate({
              description:
                "If you have additional information to send, you'll need to include the relevant headers.",
            }),
          ),
          signingKeyId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
            }),
          ),
          url: Schema.optionalKey(Schema.String),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['enveloped', 'format', 'headers', 'signingKeyId', 'url'].includes(key),
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['requestMode', 'ruleType', 'source', 'status', 'target'].includes(key),
    ),
  ),
)

export type HttpRulePatch = Schema.Schema.Type<typeof HttpRulePatchSchema>

export const HttpRulePostSchema = Schema.StructWithRest(
  Schema.Struct({
    requestMode: Schema.Literals(['single', 'batch']).annotate({
      description:
        'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
      jsonSchemaExamples: ['single'],
    }),
    ruleType: Schema.Literal('http').annotate({
      description:
        'The type of rule. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: Schema.optionalKey(
      Schema.Literals(['enabled', 'disabled']).annotate({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        jsonSchemaExamples: ['enabled'],
      }),
    ),
    target: Schema.StructWithRest(
      Schema.Struct({
        enveloped: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
          }),
        ),
        format: Schema.Literals(['json', 'msgpack']).annotate({
          description:
            'JSON provides a simpler text-based encoding, whereas MsgPack provides a more efficient binary encoding.',
        }),
        headers: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'The name of the header.' }),
              ),
              value: Schema.optionalKey(
                Schema.String.annotate({ description: 'The value of the header.' }),
              ),
            }),
          ).annotate({
            description:
              "If you have additional information to send, you'll need to include the relevant headers.",
          }),
        ),
        signingKeyId: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
          }),
        ),
        url: Schema.String.annotate({
          description: 'The URL of the endpoint that is invoked when events occur on Ably.',
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['enveloped', 'format', 'headers', 'signingKeyId', 'url'].includes(key),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['requestMode', 'ruleType', 'source', 'status', 'target'].includes(key),
    ),
  ),
)

export type HttpRulePost = Schema.Schema.Type<typeof HttpRulePostSchema>

export const HttpRuleResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    _links: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
    appId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The Ably application ID.',
        jsonSchemaExamples: ['28GY6a'],
      }),
    ),
    created: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Unix timestamp representing the date and time of creation of the rule.',
        jsonSchemaExamples: [1602844091815],
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The rule ID.', jsonSchemaExamples: ['83IzAB'] }),
    ),
    modified: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Unix timestamp representing the date and time of last modification of the rule.',
        jsonSchemaExamples: [1614679682091],
      }),
    ),
    requestMode: Schema.Literals(['single', 'batch']).annotate({
      description:
        'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
      jsonSchemaExamples: ['single'],
    }),
    ruleType: Schema.Literal('http').annotate({
      description:
        'The type of rule. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: Schema.optionalKey(
      Schema.Literals(['enabled', 'disabled']).annotate({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        jsonSchemaExamples: ['enabled'],
      }),
    ),
    target: Schema.StructWithRest(
      Schema.Struct({
        enveloped: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
          }),
        ),
        format: Schema.Literals(['json', 'msgpack']).annotate({
          description:
            'JSON provides a simpler text-based encoding, whereas MsgPack provides a more efficient binary encoding.',
        }),
        headers: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'The name of the header.' }),
              ),
              value: Schema.optionalKey(
                Schema.String.annotate({ description: 'The value of the header.' }),
              ),
            }),
          ).annotate({
            description:
              "If you have additional information to send, you'll need to include the relevant headers.",
          }),
        ),
        signingKeyId: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
          }),
        ),
        url: Schema.String,
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['enveloped', 'format', 'headers', 'signingKeyId', 'url'].includes(key),
        ),
      ),
    ),
    version: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        '_links',
        'appId',
        'created',
        'id',
        'modified',
        'requestMode',
        'ruleType',
        'source',
        'status',
        'target',
        'version',
      ].includes(key),
    ),
  ),
)

export type HttpRuleResponse = Schema.Schema.Type<typeof HttpRuleResponseSchema>

export const IftttRulePatchSchema = Schema.Unknown

export type IftttRulePatch = Schema.Schema.Type<typeof IftttRulePatchSchema>

export const IftttRulePostSchema = Schema.StructWithRest(
  Schema.Struct({
    requestMode: Schema.Literal('single').annotate({
      description:
        'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
      jsonSchemaExamples: ['single'],
    }),
    ruleType: Schema.Literal('http/ifttt').annotate({
      description:
        'The type of rule. In this case IFTTT. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: Schema.optionalKey(
      Schema.Literals(['enabled', 'disabled']).annotate({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        jsonSchemaExamples: ['enabled'],
      }),
    ),
    target: Schema.StructWithRest(
      Schema.Struct({ eventName: Schema.String, webhookKey: Schema.String }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['eventName', 'webhookKey'].includes(key)),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['requestMode', 'ruleType', 'source', 'status', 'target'].includes(key),
    ),
  ),
)

export type IftttRulePost = Schema.Schema.Type<typeof IftttRulePostSchema>

export const IftttRuleResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    _links: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
    appId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The Ably application ID.',
        jsonSchemaExamples: ['28GY6a'],
      }),
    ),
    created: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Unix timestamp representing the date and time of creation of the rule.',
        jsonSchemaExamples: [1602844091815],
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The rule ID.', jsonSchemaExamples: ['83IzAB'] }),
    ),
    modified: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Unix timestamp representing the date and time of last modification of the rule.',
        jsonSchemaExamples: [1614679682091],
      }),
    ),
    requestMode: Schema.Literal('single').annotate({
      description:
        'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
      jsonSchemaExamples: ['single'],
    }),
    ruleType: Schema.Literal('http/ifttt').annotate({
      description:
        'The type of rule. In this case IFTTT. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: Schema.optionalKey(
      Schema.Literals(['enabled', 'disabled']).annotate({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        jsonSchemaExamples: ['enabled'],
      }),
    ),
    target: Schema.StructWithRest(
      Schema.Struct({ eventName: Schema.String, webhookKey: Schema.String }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['eventName', 'webhookKey'].includes(key)),
      ),
    ),
    version: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        '_links',
        'appId',
        'created',
        'id',
        'modified',
        'requestMode',
        'ruleType',
        'source',
        'status',
        'target',
        'version',
      ].includes(key),
    ),
  ),
)

export type IftttRuleResponse = Schema.Schema.Type<typeof IftttRuleResponseSchema>

export const KeyPatchSchema = Schema.StructWithRest(
  Schema.Struct({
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
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['capabilities', 'channels', 'name'].includes(key)),
  ),
)

export type KeyPatch = Schema.Schema.Type<typeof KeyPatchSchema>

export const KeyPostSchema = Schema.StructWithRest(
  Schema.Struct({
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
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['capabilities', 'channels', 'name'].includes(key)),
  ),
)

export type KeyPost = Schema.Schema.Type<typeof KeyPostSchema>

export const KeyResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    appId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The Ably application ID which this key is associated with.',
        jsonSchemaExamples: ['28GY6a'],
      }),
    ),
    capability: Schema.optionalKey(
      Schema.Record(
        Schema.String,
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
        ),
      ).annotate({
        description:
          'The capabilities that this key has. More information on capabilities can be found in the <a href="https://ably.com/documentation/core-features/authentication#capabilities-explained">Ably documentation</a>.',
      }),
    ),
    created: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Unix timestamp representing the date and time of creation of the key.',
        jsonSchemaExamples: [1602844091815],
      }),
    ),
    id: Schema.optionalKey(Schema.String.annotate({ description: 'The key ID.' })),
    key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The complete API key including API secret.' }),
    ),
    modified: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'Unix timestamp representing the date and time of the last modification of the key.',
        jsonSchemaExamples: [1614679682091],
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the application this key is associated with.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['appId', 'capability', 'created', 'id', 'key', 'modified', 'name'].includes(key),
    ),
  ),
)

export type KeyResponse = Schema.Schema.Type<typeof KeyResponseSchema>

export const MeSchema = Schema.StructWithRest(
  Schema.Struct({
    account: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          id: Schema.String.annotate({
            description: 'The account ID.',
            jsonSchemaExamples: ['VpWaOA'],
          }),
          name: Schema.String.annotate({
            description: 'The name of the account.',
            jsonSchemaExamples: ['Free account'],
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['id', 'name'].includes(key)),
        ),
      ),
    ),
    token: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          capabilities: Schema.Array(Schema.String).annotate({
            description:
              'An array containing the access capabilities associated with the access token.',
            jsonSchemaExamples: [
              [
                'write:namespace',
                'read:namespace',
                'write:queue',
                'read:queue',
                'write:rule',
                'read:rule',
                'write:key',
                'read:key',
                'write:app',
                'read:app',
              ],
            ],
          }),
          id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The token ID. This is a UUID.',
            jsonSchemaExamples: ['C95837C9-184B-4CC2-8779-B769F960FADB'],
          }),
          name: Schema.String.annotate({
            description: 'The friendly name for the token.',
            jsonSchemaExamples: ['My Token'],
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['capabilities', 'id', 'name'].includes(key)),
        ),
      ),
    ),
    user: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          email: Schema.String.annotate({
            description: 'Email address of the user associated with the account.',
          }),
          id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The user ID associated with the account. This is a UUID.',
            jsonSchemaExamples: ['C95837C9-184B-4CC2-8779-B769F960FADB'],
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['email', 'id'].includes(key)),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['account', 'token', 'user'].includes(key)),
  ),
)

export type Me = Schema.Schema.Type<typeof MeSchema>

export const NamespacePatchSchema = Schema.StructWithRest(
  Schema.Struct({
    authenticated: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'If `true`, clients will not be permitted to use (including to attach, publish, or subscribe) any channels within this namespace unless they are identified, that is, authenticated using a client ID. See the <a href="https://knowledge.ably.com/authenticated-and-identified-clients">Ably knowledge base/a> for more details.',
      jsonSchemaExamples: [false],
    }),
    persistLast: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'If `true`, the last message published on a channel will be stored for 365 days. You can access the stored message only by using the channel rewind mechanism and attaching with rewind=1. Please note that for each message stored, an additional message is deducted from your monthly allocation.',
      jsonSchemaExamples: [false],
    }),
    persisted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'If `true`, all messages on a channel will be stored for 24 hours. You can access stored messages via the History API. Please note that for each message stored, an additional message is deducted from your monthly allocation.',
      jsonSchemaExamples: [false],
    }),
    pushEnabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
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
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['authenticated', 'persistLast', 'persisted', 'pushEnabled', 'tlsOnly'].includes(key),
    ),
  ),
)

export type NamespacePatch = Schema.Schema.Type<typeof NamespacePatchSchema>

export const NamespacePostSchema = Schema.StructWithRest(
  Schema.Struct({
    authenticated: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'If `true`, clients will not be permitted to use (including to attach, publish, or subscribe) any channels within this namespace unless they are identified, that is, authenticated using a client ID. See the <a href="https://knowledge.ably.com/authenticated-and-identified-clients">Ably Knowledge base</a> for more details.',
      jsonSchemaExamples: [false],
    }),
    id: Schema.String.annotate({
      description:
        'The namespace or channel name that the channel rule will apply to. For example, if you specify `namespace` the namespace will be set to `namespace` and will match with channels `namespace:*` and `namespace`.',
      jsonSchemaExamples: ['namespace'],
    }),
    persistLast: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'If `true`, the last message published on a channel will be stored for 365 days. You can access the stored message only by using the channel rewind mechanism and attaching with rewind=1. Please note that for each message stored, an additional message is deducted from your monthly allocation.',
      jsonSchemaExamples: [false],
    }),
    persisted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'If `true`, all messages on a channel will be stored for 24 hours. You can access stored messages via the History API. Please note that for each message stored, an additional message is deducted from your monthly allocation.',
      jsonSchemaExamples: [false],
    }),
    pushEnabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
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
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['authenticated', 'id', 'persistLast', 'persisted', 'pushEnabled', 'tlsOnly'].includes(key),
    ),
  ),
)

export type NamespacePost = Schema.Schema.Type<typeof NamespacePostSchema>

export const NamespaceResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    authenticated: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'If `true`, clients will not be permitted to use (including to attach, publish, or subscribe) any channels within this namespace unless they are identified, that is, authenticated using a client ID. See the <a href="https://knowledge.ably.com/authenticated-and-identified-clients">Ably knowledge base</a> for more details.',
      jsonSchemaExamples: [false],
    }),
    created: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Unix timestamp representing the date and time of creation of the namespace.',
        jsonSchemaExamples: [1602844091815],
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The namespace or channel name that the channel rule will apply to. For example, if you specify `namespace` the namespace will be set to `namespace` and will match with channels `namespace:*` and `namespace`.',
        jsonSchemaExamples: ['namespace'],
      }),
    ),
    modified: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'Unix timestamp representing the date and time of last modification of the namespace.',
        jsonSchemaExamples: [1614679682091],
      }),
    ),
    persistLast: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'If `true`, the last message published on a channel will be stored for 365 days. You can access the stored message only by using the channel rewind mechanism and attaching with rewind=1. Please note that for each message stored, an additional message is deducted from your monthly allocation.',
      jsonSchemaExamples: [false],
    }),
    persisted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'If `true`, all messages on a channel will be stored for 24 hours. You can access stored messages via the History API. Please note that for each message stored, an additional message is deducted from your monthly allocation.',
      jsonSchemaExamples: [false],
    }),
    pushEnabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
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
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'authenticated',
        'created',
        'id',
        'modified',
        'persistLast',
        'persisted',
        'pushEnabled',
        'tlsOnly',
      ].includes(key),
    ),
  ),
)

export type NamespaceResponse = Schema.Schema.Type<typeof NamespaceResponseSchema>

export const QueueSchema = Schema.StructWithRest(
  Schema.Struct({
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
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['maxLength', 'name', 'region', 'ttl'].includes(key)),
  ),
)

export type Queue = Schema.Schema.Type<typeof QueueSchema>

export const QueueResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    amqp: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          queueName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name of the Ably queue.',
              jsonSchemaExamples: ['28AB6w:My queue'],
            }),
          ),
          uri: Schema.optionalKey(
            Schema.String.annotate({
              description: 'URI for the AMQP queue interface.',
              jsonSchemaExamples: ['amqps://us-east-1-a-queue.ably.io:5671/shared'],
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['queueName', 'uri'].includes(key)),
        ),
      ),
    ),
    appId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The Ably application ID.',
        jsonSchemaExamples: ['28AB6w'],
      }),
    ),
    deadletter: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'A boolean that indicates whether this is a dead letter queue or not.',
        jsonSchemaExamples: [false],
      }),
    ),
    deadletterId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        jsonSchemaExamples: ['28AB6w:us-east-1-a:deadletter'],
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The ID of the Ably queue',
        jsonSchemaExamples: ['28AB6w:us-east-1-a:My queue'],
      }),
    ),
    maxLength: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Message limit in number of messages.',
        jsonSchemaExamples: [10000],
      }),
    ),
    messages: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          ready: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description: 'The number of ready messages in the queue.',
              jsonSchemaExamples: [0],
            }),
          ),
          total: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description: 'The total number of messages in the queue.',
              jsonSchemaExamples: [0],
            }),
          ),
          unacknowledged: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description: 'The number of unacknowledged messages in the queue.',
              jsonSchemaExamples: [0],
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['ready', 'total', 'unacknowledged'].includes(key)),
          ),
        )
        .annotate({ description: 'Details of messages in the queue.' }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The friendly name of the queue.',
        jsonSchemaExamples: ['My queue'],
      }),
    ),
    region: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The data center region for the queue.',
        jsonSchemaExamples: ['eu-west-1-a'],
      }),
    ),
    state: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The current state of the queue.',
        jsonSchemaExamples: ['Running'],
      }),
    ),
    stats: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          acknowledgementRate: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description:
                'The rate at which messages are acknowledged. Rate is messages per minute.',
            }),
          ),
          deliveryRate: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description:
                'The rate at which messages are delivered from the queue. Rate is messages per minute.',
            }),
          ),
          publishRate: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description:
                'The rate at which messages are published to the queue. Rate is messages per minute.',
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['acknowledgementRate', 'deliveryRate', 'publishRate'].includes(key),
          ),
        ),
      ),
    ),
    stomp: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          destination: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Destination queue.',
              jsonSchemaExamples: ['/amqp/queue/28AB6w:My queue'],
            }),
          ),
          host: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The host type for the queue.',
              jsonSchemaExamples: ['shared'],
            }),
          ),
          uri: Schema.optionalKey(
            Schema.String.annotate({
              description: 'URI for the STOMP queue interface.',
              jsonSchemaExamples: ['stomp://us-east-1-a-queue.ably.io:61614'],
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['destination', 'host', 'uri'].includes(key)),
        ),
      ),
    ),
    ttl: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'TTL in minutes.',
        jsonSchemaExamples: [60],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'amqp',
        'appId',
        'deadletter',
        'deadletterId',
        'id',
        'maxLength',
        'messages',
        'name',
        'region',
        'state',
        'stats',
        'stomp',
        'ttl',
      ].includes(key),
    ),
  ),
)

export type QueueResponse = Schema.Schema.Type<typeof QueueResponseSchema>

export const RuleAttributesSchema = Schema.StructWithRest(
  Schema.Struct({
    appId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The Ably application ID.',
        jsonSchemaExamples: ['28GY6a'],
      }),
    ),
    created: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Unix timestamp representing the date and time of creation of the rule.',
        jsonSchemaExamples: [1602844091815],
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The rule ID.', jsonSchemaExamples: ['83IzAB'] }),
    ),
    modified: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Unix timestamp representing the date and time of last modification of the rule.',
        jsonSchemaExamples: [1614679682091],
      }),
    ),
    status: Schema.optionalKey(
      Schema.Literals(['enabled', 'disabled']).annotate({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        jsonSchemaExamples: ['enabled'],
      }),
    ),
    version: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['appId', 'created', 'id', 'modified', 'status', 'version'].includes(key),
    ),
  ),
)

export type RuleAttributes = Schema.Schema.Type<typeof RuleAttributesSchema>

export const ZapierRulePatchSchema = Schema.StructWithRest(
  Schema.Struct({
    requestMode: Schema.optionalKey(
      Schema.Literals(['single', 'batch']).annotate({
        description:
          'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
        jsonSchemaExamples: ['single'],
      }),
    ),
    ruleType: Schema.optionalKey(
      Schema.Literal('http/zapier').annotate({
        description:
          'The type of rule. In this case Zapier. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      }),
    ),
    source: Schema.optionalKey(RuleSourceSchema),
    status: Schema.optionalKey(
      Schema.Literals(['enabled', 'disabled']).annotate({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        jsonSchemaExamples: ['enabled'],
      }),
    ),
    target: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          headers: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The name of the header.' }),
                ),
                value: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The value of the header.' }),
                ),
              }),
            ).annotate({
              description:
                "If you have additional information to send, you'll need to include the relevant headers.",
            }),
          ),
          signingKeyId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
            }),
          ),
          url: Schema.optionalKey(Schema.String),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['headers', 'signingKeyId', 'url'].includes(key)),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['requestMode', 'ruleType', 'source', 'status', 'target'].includes(key),
    ),
  ),
)

export type ZapierRulePatch = Schema.Schema.Type<typeof ZapierRulePatchSchema>

export const RulePatchSchema = Schema.Union([
  (() => {
    const M0 = HttpRulePatchSchema
    const M1 = Schema.Struct({ ruleType: Schema.Literal('http') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = IftttRulePatchSchema
    const M1 = Schema.Struct({ ruleType: Schema.Literal('http/ifttt') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = ZapierRulePatchSchema
    const M1 = Schema.Struct({ ruleType: Schema.Literal('http/zapier') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = CloudflareWorkerRulePatchSchema
    const M1 = Schema.Struct({ ruleType: Schema.Literal('http/cloudflare-worker') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = AzureFunctionRulePatchSchema
    const M1 = Schema.Struct({ ruleType: Schema.Literal('http/azure-function') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = GoogleCloudFunctionRulePatchSchema
    const M1 = Schema.Struct({ ruleType: Schema.Literal('http/google-cloud-function') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = AwsLambdaRulePatchSchema
    const M1 = Schema.Struct({ ruleType: Schema.Literal('aws/lambda') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = AwsKinesisRulePatchSchema
    const M1 = Schema.Struct({ ruleType: Schema.Literal('aws/kinesis') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = AwsSqsRulePatchSchema
    const M1 = Schema.Struct({ ruleType: Schema.Literal('aws/sqs') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = AmqpRulePatchSchema
    const M1 = Schema.Struct({ ruleType: Schema.Literal('amqp') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = AmqpExternalRulePatchSchema
    const M1 = Schema.Struct({ ruleType: Schema.Literal('amqp/external') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
])

export type RulePatch = Schema.Schema.Type<typeof RulePatchSchema>

export const ZapierRulePostSchema = Schema.StructWithRest(
  Schema.Struct({
    requestMode: Schema.Literals(['single', 'batch']).annotate({
      description:
        'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
      jsonSchemaExamples: ['single'],
    }),
    ruleType: Schema.Literal('http/zapier').annotate({
      description:
        'The type of rule. In this case Zapier. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: Schema.optionalKey(
      Schema.Literals(['enabled', 'disabled']).annotate({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        jsonSchemaExamples: ['enabled'],
      }),
    ),
    target: Schema.StructWithRest(
      Schema.Struct({
        headers: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'The name of the header.' }),
              ),
              value: Schema.optionalKey(
                Schema.String.annotate({ description: 'The value of the header.' }),
              ),
            }),
          ).annotate({
            description:
              "If you have additional information to send, you'll need to include the relevant headers.",
          }),
        ),
        signingKeyId: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
          }),
        ),
        url: Schema.String,
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['headers', 'signingKeyId', 'url'].includes(key)),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['requestMode', 'ruleType', 'source', 'status', 'target'].includes(key),
    ),
  ),
)

export type ZapierRulePost = Schema.Schema.Type<typeof ZapierRulePostSchema>

export const UnsupportedRuleResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    _links: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
    appId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The Ably application ID.',
        jsonSchemaExamples: ['28GY6a'],
      }),
    ),
    created: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Unix timestamp representing the date and time of creation of the rule.',
        jsonSchemaExamples: [1602844091815],
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The rule ID.', jsonSchemaExamples: ['83IzAB'] }),
    ),
    modified: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Unix timestamp representing the date and time of last modification of the rule.',
        jsonSchemaExamples: [1614679682091],
      }),
    ),
    requestMode: Schema.Literals(['single', 'batch']).annotate({
      description:
        'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
      jsonSchemaExamples: ['single'],
    }),
    ruleType: Schema.Literal('unsupported').annotate({
      description: 'This rule type is currently unsupported.',
    }),
    source: RuleSourceSchema,
    status: Schema.optionalKey(
      Schema.Literals(['enabled', 'disabled']).annotate({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        jsonSchemaExamples: ['enabled'],
      }),
    ),
    target: Schema.StructWithRest(Schema.Struct({ url: Schema.String }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['url'].includes(key))),
    ),
    version: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        '_links',
        'appId',
        'created',
        'id',
        'modified',
        'requestMode',
        'ruleType',
        'source',
        'status',
        'target',
        'version',
      ].includes(key),
    ),
  ),
)

export type UnsupportedRuleResponse = Schema.Schema.Type<typeof UnsupportedRuleResponseSchema>

export const RulePostSchema = Schema.Union([
  (() => {
    const M0 = HttpRulePostSchema
    const M1 = Schema.Struct({ ruleType: Schema.Literal('http') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = IftttRulePostSchema
    const M1 = Schema.Struct({ ruleType: Schema.Literal('http/ifttt') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = ZapierRulePostSchema
    const M1 = Schema.Struct({ ruleType: Schema.Literal('http/zapier') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = CloudflareWorkerRulePostSchema
    const M1 = Schema.Struct({ ruleType: Schema.Literal('http/cloudflare-worker') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = AzureFunctionRulePostSchema
    const M1 = Schema.Struct({ ruleType: Schema.Literal('http/azure-function') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = GoogleCloudFunctionRulePostSchema
    const M1 = Schema.Struct({ ruleType: Schema.Literal('http/google-cloud-function') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = AwsLambdaRulePostSchema
    const M1 = Schema.Struct({ ruleType: Schema.Literal('aws/lambda') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = AwsKinesisRulePostSchema
    const M1 = Schema.Struct({ ruleType: Schema.Literal('aws/kinesis') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = AwsSqsRulePostSchema
    const M1 = Schema.Struct({ ruleType: Schema.Literal('aws/sqs') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = AmqpRulePostSchema
    const M1 = Schema.Struct({ ruleType: Schema.Literal('amqp') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = AmqpExternalRulePostSchema
    const M1 = Schema.Struct({ ruleType: Schema.Literal('amqp/external') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = UnsupportedRuleResponseSchema
    const M1 = Schema.Struct({ ruleType: Schema.Literal('unsupported') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
])

export type RulePost = Schema.Schema.Type<typeof RulePostSchema>

export const ZapierRuleResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    _links: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
    appId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The Ably application ID.',
        jsonSchemaExamples: ['28GY6a'],
      }),
    ),
    created: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Unix timestamp representing the date and time of creation of the rule.',
        jsonSchemaExamples: [1602844091815],
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The rule ID.', jsonSchemaExamples: ['83IzAB'] }),
    ),
    modified: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Unix timestamp representing the date and time of last modification of the rule.',
        jsonSchemaExamples: [1614679682091],
      }),
    ),
    requestMode: Schema.Literals(['single', 'batch']).annotate({
      description:
        'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
      jsonSchemaExamples: ['single'],
    }),
    ruleType: Schema.Literal('http/zapier').annotate({
      description:
        'The type of rule. In this case Zapier. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: Schema.optionalKey(
      Schema.Literals(['enabled', 'disabled']).annotate({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        jsonSchemaExamples: ['enabled'],
      }),
    ),
    target: Schema.StructWithRest(
      Schema.Struct({
        headers: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'The name of the header.' }),
              ),
              value: Schema.optionalKey(
                Schema.String.annotate({ description: 'The value of the header.' }),
              ),
            }),
          ).annotate({
            description:
              "If you have additional information to send, you'll need to include the relevant headers.",
          }),
        ),
        signingKeyId: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
          }),
        ),
        url: Schema.String,
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['headers', 'signingKeyId', 'url'].includes(key)),
      ),
    ),
    version: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        '_links',
        'appId',
        'created',
        'id',
        'modified',
        'requestMode',
        'ruleType',
        'source',
        'status',
        'target',
        'version',
      ].includes(key),
    ),
  ),
)

export type ZapierRuleResponse = Schema.Schema.Type<typeof ZapierRuleResponseSchema>

export const RuleResponseSchema = Schema.Union([
  (() => {
    const M0 = HttpRuleResponseSchema
    const M1 = Schema.Struct({ ruleType: Schema.Literal('http') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = IftttRuleResponseSchema
    const M1 = Schema.Struct({ ruleType: Schema.Literal('http/ifttt') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = ZapierRuleResponseSchema
    const M1 = Schema.Struct({ ruleType: Schema.Literal('http/zapier') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = CloudflareWorkerRuleResponseSchema
    const M1 = Schema.Struct({ ruleType: Schema.Literal('http/cloudflare-worker') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = AzureFunctionRuleResponseSchema
    const M1 = Schema.Struct({ ruleType: Schema.Literal('http/azure-function') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = GoogleCloudFunctionRuleResponseSchema
    const M1 = Schema.Struct({ ruleType: Schema.Literal('http/google-cloud-function') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = AwsLambdaRuleResponseSchema
    const M1 = Schema.Struct({ ruleType: Schema.Literal('aws/lambda') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = AwsKinesisRuleResponseSchema
    const M1 = Schema.Struct({ ruleType: Schema.Literal('aws/kinesis') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = AwsSqsRuleResponseSchema
    const M1 = Schema.Struct({ ruleType: Schema.Literal('aws/sqs') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = AmqpRuleResponseSchema
    const M1 = Schema.Struct({ ruleType: Schema.Literal('amqp') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = AmqpExternalRuleResponseSchema
    const M1 = Schema.Struct({ ruleType: Schema.Literal('amqp/external') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
])

export type RuleResponse = Schema.Schema.Type<typeof RuleResponseSchema>

export const RuleSourcePatchSchema = Schema.StructWithRest(
  Schema.Struct({
    channelFilter: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This field allows you to filter your rule based on a regular expression that is matched against the complete channel name. Leave this empty if you want the rule to apply to all channels.',
      }),
    ),
    type: Schema.optionalKey(
      Schema.Literals([
        'channel.message',
        'channel.presence',
        'channel.lifecycle',
        'channel.occupancy',
      ]).annotate({
        description:
          'The type `channel.message` delivers all messages published on a channel. The type `channel.presence` delivers all enter, update and leave events for members present on a channel. The type `channel.lifecycle` events for this rule type are currently not supported. Get in touch (https://ably.com/contact) if you need this feature. The type `channel.occupancy` delivers all occupancy events for the channel.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['channelFilter', 'type'].includes(key)),
  ),
)

export type RuleSourcePatch = Schema.Schema.Type<typeof RuleSourcePatchSchema>

export const BearerAuthSecurityScheme = {
  description:
    'Control API uses bearer authentication. You need to generate an access token for use with this API. More details can be found in the <a href="https://ably.com/documentation/control-api/#authentication">Ably documentation</a>.',
  scheme: 'bearer',
  type: 'http',
}

export const getAccountsAccountIdAppsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(AppResponseSchema)),
})

export const postAccountsAccountIdAppsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String })),
  json: Schema.toStandardSchemaV1(AppPostSchema),
  response: Schema.toStandardSchemaV1(AppResponseSchema),
})

export const getAppsAppIdKeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ app_id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(KeyResponseSchema)),
})

export const postAppsAppIdKeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ app_id: Schema.String })),
  json: Schema.toStandardSchemaV1(KeyPostSchema),
  response: Schema.toStandardSchemaV1(KeyResponseSchema),
})

export const patchAppsAppIdKeysKeyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ app_id: Schema.String, key_id: Schema.String })),
  json: Schema.toStandardSchemaV1(KeyPatchSchema),
  response: Schema.toStandardSchemaV1(KeyResponseSchema),
})

export const postAppsAppIdKeysKeyIdRevokeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ app_id: Schema.String, key_id: Schema.String })),
})

export const getAppsAppIdNamespacesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ app_id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(NamespaceResponseSchema)),
})

export const postAppsAppIdNamespacesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ app_id: Schema.String })),
  json: Schema.toStandardSchemaV1(NamespacePostSchema),
  response: Schema.toStandardSchemaV1(NamespaceResponseSchema),
})

export const deleteAppsAppIdNamespacesNamespaceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ app_id: Schema.String, namespace_id: Schema.String }),
  ),
})

export const patchAppsAppIdNamespacesNamespaceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ app_id: Schema.String, namespace_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(NamespacePatchSchema),
  response: Schema.toStandardSchemaV1(NamespaceResponseSchema),
})

export const getAppsAppIdQueuesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ app_id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(QueueResponseSchema)),
})

export const postAppsAppIdQueuesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ app_id: Schema.String })),
  json: Schema.toStandardSchemaV1(QueueSchema),
  response: Schema.toStandardSchemaV1(QueueResponseSchema),
})

export const deleteAppsAppIdQueuesQueueIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ app_id: Schema.String, queue_id: Schema.String }),
  ),
})

export const getAppsAppIdRulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ app_id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(RuleResponseSchema)),
})

export const postAppsAppIdRulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ app_id: Schema.String })),
  json: Schema.toStandardSchemaV1(RulePostSchema),
  response: Schema.toStandardSchemaV1(RuleResponseSchema),
})

export const getAppsAppIdRulesRuleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ app_id: Schema.String, rule_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(RuleResponseSchema),
})

export const deleteAppsAppIdRulesRuleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ app_id: Schema.String, rule_id: Schema.String }),
  ),
})

export const patchAppsAppIdRulesRuleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ app_id: Schema.String, rule_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(RulePatchSchema),
  response: Schema.toStandardSchemaV1(RuleResponseSchema),
})

export const deleteAppsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const patchAppsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(AppPatchSchema),
  response: Schema.toStandardSchemaV1(AppResponseSchema),
})

export const postAppsIdPkcs12Handler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  form: Schema.toStandardSchemaV1(AppPkcs12Schema),
  response: Schema.toStandardSchemaV1(AppResponseSchema),
})

export const getMeHandler = defineHandler({ response: Schema.toStandardSchemaV1(MeSchema) })
