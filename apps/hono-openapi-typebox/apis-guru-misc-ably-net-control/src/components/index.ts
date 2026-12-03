import { Type, type Static } from 'typebox'

export const RuleSourceSchema = Type.Object(
  {
    channelFilter: Type.String({
      description:
        'This field allows you to filter your rule based on a regular expression that is matched against the complete channel name. Leave this empty if you want the rule to apply to all channels.',
    }),
    type: Type.Union(
      [
        Type.Literal('channel.message'),
        Type.Literal('channel.presence'),
        Type.Literal('channel.lifecycle'),
        Type.Literal('channel.occupancy'),
      ],
      {
        description:
          'The type `channel.message` delivers all messages published on a channel. The type `channel.presence` delivers all enter, update and leave events for members present on a channel. The type `channel.lifecycle` events for this rule type are currently not supported. Get in touch (https://ably.com/contact) if you need this feature. The type `channel.occupancy` delivers all occupancy events for the channel.',
        examples: ['channel.message'],
      },
    ),
  },
  { ref: 'rule_source', additionalProperties: false },
)

export type RuleSource = Static<typeof RuleSourceSchema>

export const AmqpExternalRulePatchSchema = Type.Object(
  {
    requestMode: Type.Optional(
      Type.Literal('single', {
        description:
          'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
        examples: ['single'],
      }),
    ),
    ruleType: Type.Optional(
      Type.Literal('amqp/external', {
        description:
          'The type of rule. In this case AMQP external (using Firehose). See the <a href="https://ably.com/documentation/general/firehose">Ably documentation</a> for further information.',
      }),
    ),
    source: Type.Optional(RuleSourceSchema),
    status: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      }),
    ),
    target: Type.Optional(
      Type.Object(
        {
          enveloped: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
              }),
              Type.Null(),
            ]),
          ),
          format: Type.Optional(Type.String()),
          headers: Type.Optional(
            Type.Array(
              Type.Object({
                name: Type.Optional(Type.String({ description: 'The name of the header.' })),
                value: Type.Optional(Type.String({ description: 'The value of the header.' })),
              }),
              {
                description:
                  "If you have additional information to send, you'll need to include the relevant headers.",
              },
            ),
          ),
          mandatoryRoute: Type.Optional(
            Type.Boolean({
              description:
                'Reject delivery of the message if the route does not exist, otherwise fail silently.',
            }),
          ),
          messageTtl: Type.Optional(
            Type.Integer({
              description:
                'You can optionally override the default TTL on a queue and specify a TTL in minutes for messages to be persisted. It is unusual to change the default TTL, so if this field is left empty, the default TTL for the queue will be used.',
            }),
          ),
          persistentMessages: Type.Optional(
            Type.Boolean({
              description:
                'Marks the message as persistent, instructing the broker to write it to disk if it is in a durable queue.',
            }),
          ),
          routingKey: Type.Optional(
            Type.String({
              description:
                'The AMQP routing key. See this <a href="https://knowledge.ably.com/what-is-the-format-of-the-routingkey-for-an-amqp-or-kinesis-reactor-rule">Ably knowledge base article</a> for details.',
            }),
          ),
          url: Type.Optional(Type.String()),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { ref: 'amqp_external_rule_patch', additionalProperties: false },
)

export type AmqpExternalRulePatch = Static<typeof AmqpExternalRulePatchSchema>

export const AmqpExternalRulePostSchema = Type.Object(
  {
    requestMode: Type.Literal('single', {
      description:
        'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
      examples: ['single'],
    }),
    ruleType: Type.Literal('amqp/external', {
      description:
        'The type of rule. In this case AMQP external (using Firehose). See the <a href="https://ably.com/documentation/general/firehose">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    target: Type.Object(
      {
        enveloped: Type.Optional(
          Type.Union([
            Type.Boolean({
              description:
                'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
            }),
            Type.Null(),
          ]),
        ),
        format: Type.Optional(Type.String()),
        headers: Type.Optional(
          Type.Array(
            Type.Object({
              name: Type.Optional(Type.String({ description: 'The name of the header.' })),
              value: Type.Optional(Type.String({ description: 'The value of the header.' })),
            }),
            {
              description:
                "If you have additional information to send, you'll need to include the relevant headers.",
            },
          ),
        ),
        mandatoryRoute: Type.Boolean({
          description:
            'Reject delivery of the message if the route does not exist, otherwise fail silently.',
        }),
        messageTtl: Type.Optional(
          Type.Integer({
            description:
              'You can optionally override the default TTL on a queue and specify a TTL in minutes for messages to be persisted. It is unusual to change the default TTL, so if this field is left empty, the default TTL for the queue will be used.',
          }),
        ),
        persistentMessages: Type.Boolean({
          description:
            'Marks the message as persistent, instructing the broker to write it to disk if it is in a durable queue.',
        }),
        routingKey: Type.String({
          description:
            'The AMQP routing key. See this <a href="https://knowledge.ably.com/what-is-the-format-of-the-routingkey-for-an-amqp-or-kinesis-reactor-rule">Ably knowledge base article</a> for details.',
        }),
        url: Type.String(),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'amqp_external_rule_post', additionalProperties: false },
)

export type AmqpExternalRulePost = Static<typeof AmqpExternalRulePostSchema>

export const AmqpExternalRuleResponseSchema = Type.Object(
  {
    _links: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    appId: Type.Optional(
      Type.String({ description: 'The Ably application ID.', examples: ['28GY6a'] }),
    ),
    created: Type.Optional(
      Type.Number({
        description: 'Unix timestamp representing the date and time of creation of the rule.',
        examples: [1602844091815],
      }),
    ),
    id: Type.Optional(Type.String({ description: 'The rule ID.', examples: ['83IzAB'] })),
    modified: Type.Optional(
      Type.Number({
        description:
          'Unix timestamp representing the date and time of last modification of the rule.',
        examples: [1614679682091],
      }),
    ),
    requestMode: Type.Literal('single', {
      description:
        'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
      examples: ['single'],
    }),
    ruleType: Type.Literal('amqp/external', {
      description:
        'The type of rule. In this case AMQP external (using Firehose). See the <a href="https://ably.com/documentation/general/firehose">Ably documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      }),
    ),
    target: Type.Object(
      {
        enveloped: Type.Optional(
          Type.Union([
            Type.Boolean({
              description:
                'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
            }),
            Type.Null(),
          ]),
        ),
        format: Type.Optional(Type.String()),
        headers: Type.Optional(
          Type.Array(
            Type.Object({
              name: Type.Optional(Type.String({ description: 'The name of the header.' })),
              value: Type.Optional(Type.String({ description: 'The value of the header.' })),
            }),
            {
              description:
                "If you have additional information to send, you'll need to include the relevant headers.",
            },
          ),
        ),
        mandatoryRoute: Type.Boolean({
          description:
            'Reject delivery of the message if the route does not exist, otherwise fail silently.',
        }),
        messageTtl: Type.Optional(
          Type.Integer({
            description:
              'You can optionally override the default TTL on a queue and specify a TTL in minutes for messages to be persisted. It is unusual to change the default TTL, so if this field is left empty, the default TTL for the queue will be used.',
          }),
        ),
        persistentMessages: Type.Boolean({
          description:
            'Marks the message as persistent, instructing the broker to write it to disk if it is in a durable queue.',
        }),
        routingKey: Type.String({
          description:
            'The AMQP routing key. See this <a href="https://knowledge.ably.com/what-is-the-format-of-the-routingkey-for-an-amqp-or-kinesis-reactor-rule">Ably knowledge base article</a> for details.',
        }),
        url: Type.String(),
      },
      { additionalProperties: false },
    ),
    version: Type.Optional(
      Type.String({
        description:
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
      }),
    ),
  },
  { ref: 'amqp_external_rule_response', additionalProperties: false },
)

export type AmqpExternalRuleResponse = Static<typeof AmqpExternalRuleResponseSchema>

export const AmqpRulePatchSchema = Type.Object(
  {
    requestMode: Type.Optional(
      Type.Literal('single', {
        description:
          'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
        examples: ['single'],
      }),
    ),
    ruleType: Type.Optional(
      Type.Literal('amqp', {
        description:
          'The type of rule. In this case AMQP. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      }),
    ),
    source: Type.Optional(RuleSourceSchema),
    status: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      }),
    ),
    target: Type.Optional(
      Type.Object(
        {
          enveloped: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
              }),
              Type.Null(),
            ]),
          ),
          format: Type.Optional(Type.String()),
          headers: Type.Optional(
            Type.Array(
              Type.Object({
                name: Type.Optional(Type.String({ description: 'The name of the header.' })),
                value: Type.Optional(Type.String({ description: 'The value of the header.' })),
              }),
              {
                description:
                  "If you have additional information to send, you'll need to include the relevant headers.",
              },
            ),
          ),
          queueId: Type.Optional(Type.String()),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { ref: 'amqp_rule_patch', additionalProperties: false },
)

export type AmqpRulePatch = Static<typeof AmqpRulePatchSchema>

export const AmqpRulePostSchema = Type.Object(
  {
    requestMode: Type.Literal('single', {
      description:
        'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
      examples: ['single'],
    }),
    ruleType: Type.Literal('amqp', {
      description:
        'The type of rule. In this case AMQP. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      }),
    ),
    target: Type.Object(
      {
        enveloped: Type.Optional(
          Type.Union([
            Type.Boolean({
              description:
                'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
            }),
            Type.Null(),
          ]),
        ),
        format: Type.Optional(Type.String()),
        headers: Type.Optional(
          Type.Array(
            Type.Object({
              name: Type.Optional(Type.String({ description: 'The name of the header.' })),
              value: Type.Optional(Type.String({ description: 'The value of the header.' })),
            }),
            {
              description:
                "If you have additional information to send, you'll need to include the relevant headers.",
            },
          ),
        ),
        queueId: Type.String(),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'amqp_rule_post', additionalProperties: false },
)

export type AmqpRulePost = Static<typeof AmqpRulePostSchema>

export const AmqpRuleResponseSchema = Type.Object(
  {
    _links: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    appId: Type.Optional(
      Type.String({ description: 'The Ably application ID.', examples: ['28GY6a'] }),
    ),
    created: Type.Optional(
      Type.Number({
        description: 'Unix timestamp representing the date and time of creation of the rule.',
        examples: [1602844091815],
      }),
    ),
    id: Type.Optional(Type.String({ description: 'The rule ID.', examples: ['83IzAB'] })),
    modified: Type.Optional(
      Type.Number({
        description:
          'Unix timestamp representing the date and time of last modification of the rule.',
        examples: [1614679682091],
      }),
    ),
    requestMode: Type.Literal('single', {
      description:
        'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
      examples: ['single'],
    }),
    ruleType: Type.Literal('amqp', {
      description:
        'The type of rule. In this case AMQP. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      }),
    ),
    target: Type.Object(
      {
        enveloped: Type.Optional(
          Type.Union([
            Type.Boolean({
              description:
                'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
            }),
            Type.Null(),
          ]),
        ),
        format: Type.Optional(Type.String()),
        headers: Type.Optional(
          Type.Array(
            Type.Object({
              name: Type.Optional(Type.String({ description: 'The name of the header.' })),
              value: Type.Optional(Type.String({ description: 'The value of the header.' })),
            }),
            {
              description:
                "If you have additional information to send, you'll need to include the relevant headers.",
            },
          ),
        ),
        queueId: Type.String(),
      },
      { additionalProperties: false },
    ),
    version: Type.Optional(
      Type.String({
        description:
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
      }),
    ),
  },
  { ref: 'amqp_rule_response', additionalProperties: false },
)

export type AmqpRuleResponse = Static<typeof AmqpRuleResponseSchema>

export const AppPatchSchema = Type.Object(
  {
    apnsCertificate: Type.Optional(
      Type.Union([
        Type.String({ description: 'The Apple Push Notification service certificate.' }),
        Type.Null(),
      ]),
    ),
    apnsPrivateKey: Type.Optional(
      Type.Union([
        Type.String({ description: 'The Apple Push Notification service private key.' }),
        Type.Null(),
      ]),
    ),
    apnsUseSandboxEndpoint: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'The Apple Push Notification service sandbox endpoint.' }),
        Type.Null(),
      ]),
    ),
    fcmKey: Type.Optional(
      Type.Union([
        Type.String({ description: 'The Firebase Cloud Messaging key.', examples: [false] }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name of the application for your reference only.',
        examples: ['My App'],
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description:
          'The status of the application. Can be `enabled` or `disabled`. Enabled means available to accept inbound connections and all services are available.',
        examples: ['enabled'],
      }),
    ),
    tlsOnly: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Enforce TLS for all connections.', examples: [true] }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'app_patch', additionalProperties: false },
)

export type AppPatch = Static<typeof AppPatchSchema>

export const AppPkcs12Schema = Type.Object(
  {
    p12File: Type.String({ description: "The `.p12` file containing the app's APNs information." }),
    p12Pass: Type.String({ description: 'The password for the corresponding `.p12` file.' }),
  },
  { ref: 'app_pkcs12', additionalProperties: false },
)

export type AppPkcs12 = Static<typeof AppPkcs12Schema>

export const AppPostSchema = Type.Object(
  {
    apnsCertificate: Type.Optional(
      Type.Union([
        Type.String({ description: 'The Apple Push Notification service certificate.' }),
        Type.Null(),
      ]),
    ),
    apnsPrivateKey: Type.Optional(
      Type.Union([
        Type.String({ description: 'The Apple Push Notification service private key.' }),
        Type.Null(),
      ]),
    ),
    apnsUseSandboxEndpoint: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'The Apple Push Notification service sandbox endpoint.' }),
        Type.Null(),
      ]),
    ),
    fcmKey: Type.Optional(
      Type.Union([
        Type.String({ description: 'The Firebase Cloud Messaging key.', examples: [false] }),
        Type.Null(),
      ]),
    ),
    name: Type.String({
      description: 'The name of the application for your reference only.',
      examples: ['My App'],
    }),
    status: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description:
          'The status of the application. Can be `enabled` or `disabled`. Enabled means available to accept inbound connections and all services are available.',
        examples: ['enabled'],
      }),
    ),
    tlsOnly: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Enforce TLS for all connections.', examples: [true] }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'app_post', additionalProperties: false },
)

export type AppPost = Static<typeof AppPostSchema>

export const AppResponseSchema = Type.Object(
  {
    _links: Type.Optional(
      Type.Union([
        Type.Object({}, { description: 'A link self-referencing the app that has been created.' }),
        Type.Null(),
      ]),
    ),
    accountId: Type.Optional(
      Type.String({ description: 'The ID of your Ably account.', examples: ['WgRpOB'] }),
    ),
    apnsUseSandboxEndpoint: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Apple Push Notification service endpoint.',
          examples: [false],
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(Type.String({ description: 'The application ID.', examples: ['28AB6x'] })),
    name: Type.Optional(
      Type.String({ description: 'The application name.', examples: ['Default'] }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description:
          'The application status. Disabled applications will not accept new connections and will return an error to all clients.',
        examples: ['enabled'],
      }),
    ),
    tlsOnly: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Enforce TLS for all connections. This setting overrides any channel setting.',
          examples: [true],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'app_response', additionalProperties: false },
)

export type AppResponse = Static<typeof AppResponseSchema>

export const AwsAccessKeysSchema = Type.Object(
  {
    accessKeyId: Type.String({
      description:
        'The AWS key ID for the AWS IAM user. See this <a href="https://knowledge.ably.com/authentication-for-reactor-rules-for-aws-reactor-events-for-lambda-functions-reactor-firehose-for-aws-sqs-and-kinesis">Ably knowledge base article</a> for details.',
    }),
    authenticationMode: Type.Optional(
      Type.Literal('credentials', {
        description: 'Authentication method is using AWS credentials (AWS key ID and secret key).',
      }),
    ),
    secretAccessKey: Type.String({
      description:
        'The AWS secret key for the AWS IAM user. See this <a href="https://knowledge.ably.com/authentication-for-reactor-rules-for-aws-reactor-events-for-lambda-functions-reactor-firehose-for-aws-sqs-and-kinesis">Ably knowledge base article</a> for details.',
    }),
  },
  { ref: 'aws_access_keys', additionalProperties: false },
)

export type AwsAccessKeys = Static<typeof AwsAccessKeysSchema>

export const AwsAccessKeysResponseSchema = Type.Object(
  {
    accessKeyId: Type.Optional(
      Type.String({
        description:
          'The AWS key ID for the AWS IAM user. See this <a href="https://knowledge.ably.com/authentication-for-reactor-rules-for-aws-reactor-events-for-lambda-functions-reactor-firehose-for-aws-sqs-and-kinesis">Ably knowledge base article</a> for details.',
      }),
    ),
    authenticationMode: Type.Optional(
      Type.Literal('credentials', {
        description: 'Authentication method is using AWS credentials (AWS key ID and secret key).',
      }),
    ),
  },
  { ref: 'aws_access_keys_response', additionalProperties: false },
)

export type AwsAccessKeysResponse = Static<typeof AwsAccessKeysResponseSchema>

export const AwsAssumeRoleSchema = Type.Object(
  {
    assumeRoleArn: Type.String({
      description:
        'If you are using the "ARN of an assumable role" authentication method, this is your Assume Role ARN. See this <a href="https://knowledge.ably.com/authentication-for-reactor-rules-for-aws-reactor-events-for-lambda-functions-reactor-firehose-for-aws-sqs-and-kinesis">Ably knowledge base article</a> for details.',
    }),
    authenticationMode: Type.Optional(
      Type.Literal('assumeRole', {
        description:
          'Authentication method is using the ARN of an assumable role. See this <a href="https://knowledge.ably.com/authentication-for-reactor-rules-for-aws-reactor-events-for-lambda-functions-reactor-firehose-for-aws-sqs-and-kinesis">Ably knowledge base article</a> for details.',
      }),
    ),
  },
  { ref: 'aws_assume_role', additionalProperties: false },
)

export type AwsAssumeRole = Static<typeof AwsAssumeRoleSchema>

export const AwsKinesisRulePatchSchema = Type.Object(
  {
    requestMode: Type.Optional(
      Type.Literal('single', {
        description:
          'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
        examples: ['single'],
      }),
    ),
    ruleType: Type.Optional(
      Type.Literal('aws/kinesis', {
        description:
          'The type of rule. In this case AWS Kinesis. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      }),
    ),
    source: Type.Optional(RuleSourceSchema),
    status: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      }),
    ),
    target: Type.Optional(
      Type.Object(
        {
          authentication: Type.Optional(
            Type.Union([
              Type.Intersect([
                AwsAccessKeysSchema,
                Type.Object({ authenticationMode: Type.Literal('credentials') }),
              ]),
              Type.Intersect([
                AwsAssumeRoleSchema,
                Type.Object({ authenticationMode: Type.Literal('assumeRole') }),
              ]),
            ]),
          ),
          enveloped: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
              }),
              Type.Null(),
            ]),
          ),
          format: Type.Optional(
            Type.Literal('json', { description: 'JSON provides a text-based encoding.' }),
          ),
          partitionKey: Type.Optional(
            Type.String({
              description:
                'The AWS Kinesis partition key. See this <a href="https://knowledge.ably.com/what-is-the-format-of-the-routingkey-for-an-amqp-or-kinesis-reactor-rule">Ably knowledge base article</a> for details.',
            }),
          ),
          region: Type.Optional(
            Type.String({
              description:
                'The region is which AWS Kinesis is hosted. See the <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#lambda_region">AWS documentation</a> for more detail.',
              examples: ['us-west-1'],
            }),
          ),
          streamName: Type.Optional(
            Type.String({ description: 'The name of your AWS Kinesis Stream.' }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { ref: 'aws_kinesis_rule_patch', additionalProperties: false },
)

export type AwsKinesisRulePatch = Static<typeof AwsKinesisRulePatchSchema>

export const AwsKinesisRulePostSchema = Type.Object(
  {
    requestMode: Type.Literal('single', {
      description:
        'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
      examples: ['single'],
    }),
    ruleType: Type.Literal('aws/kinesis', {
      description:
        'The type of rule. In this case AWS Kinesis. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      }),
    ),
    target: Type.Object(
      {
        authentication: Type.Union([
          Type.Intersect([
            AwsAccessKeysSchema,
            Type.Object({ authenticationMode: Type.Literal('credentials') }),
          ]),
          Type.Intersect([
            AwsAssumeRoleSchema,
            Type.Object({ authenticationMode: Type.Literal('assumeRole') }),
          ]),
        ]),
        enveloped: Type.Optional(
          Type.Union([
            Type.Boolean({
              description:
                'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
            }),
            Type.Null(),
          ]),
        ),
        format: Type.Literal('json', { description: 'JSON provides a text-based encoding.' }),
        partitionKey: Type.String({
          description:
            'The AWS Kinesis partition key. See this <a href="https://knowledge.ably.com/what-is-the-format-of-the-routingkey-for-an-amqp-or-kinesis-reactor-rule">Ably knowledge base article</a> for details.',
        }),
        region: Type.String({
          description:
            'The region is which AWS Kinesis is hosted. See the <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#lambda_region">AWS documentation</a> for more detail.',
          examples: ['us-west-1'],
        }),
        streamName: Type.String({ description: 'The name of your AWS Kinesis Stream.' }),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'aws_kinesis_rule_post', additionalProperties: false },
)

export type AwsKinesisRulePost = Static<typeof AwsKinesisRulePostSchema>

export const AwsKinesisRuleResponseSchema = Type.Object(
  {
    _links: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    appId: Type.Optional(
      Type.String({ description: 'The Ably application ID.', examples: ['28GY6a'] }),
    ),
    created: Type.Optional(
      Type.Number({
        description: 'Unix timestamp representing the date and time of creation of the rule.',
        examples: [1602844091815],
      }),
    ),
    id: Type.Optional(Type.String({ description: 'The rule ID.', examples: ['83IzAB'] })),
    modified: Type.Optional(
      Type.Number({
        description:
          'Unix timestamp representing the date and time of last modification of the rule.',
        examples: [1614679682091],
      }),
    ),
    requestMode: Type.Literal('single', {
      description:
        'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
      examples: ['single'],
    }),
    ruleType: Type.Literal('aws/kinesis', {
      description:
        'The type of rule. In this case AWS Kinesis. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      }),
    ),
    target: Type.Object(
      {
        authentication: Type.Union([
          Type.Intersect([
            AwsAccessKeysResponseSchema,
            Type.Object({ authenticationMode: Type.Literal('credentials') }),
          ]),
          Type.Intersect([
            AwsAssumeRoleSchema,
            Type.Object({ authenticationMode: Type.Literal('assumeRole') }),
          ]),
        ]),
        enveloped: Type.Optional(
          Type.Union([
            Type.Boolean({
              description:
                'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
            }),
            Type.Null(),
          ]),
        ),
        format: Type.Literal('json', { description: 'JSON provides a text-based encoding.' }),
        partitionKey: Type.String({
          description:
            'The AWS Kinesis partition key. See this <a href="https://knowledge.ably.com/what-is-the-format-of-the-routingkey-for-an-amqp-or-kinesis-reactor-rule">Ably knowledge base article</a> for details.',
        }),
        region: Type.String({
          description:
            'The region is which AWS Kinesis is hosted. See the <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#lambda_region">AWS documentation</a> for more detail.',
          examples: ['us-west-1'],
        }),
        streamName: Type.String({ description: 'The name of your AWS Kinesis Stream.' }),
      },
      { additionalProperties: false },
    ),
    version: Type.Optional(
      Type.String({
        description:
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
      }),
    ),
  },
  { ref: 'aws_kinesis_rule_response', additionalProperties: false },
)

export type AwsKinesisRuleResponse = Static<typeof AwsKinesisRuleResponseSchema>

export const AwsLambdaRulePatchSchema = Type.Object(
  {
    requestMode: Type.Literal('single', {
      description:
        'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
      examples: ['single'],
    }),
    ruleType: Type.Literal('aws/lambda', {
      description:
        'The type of rule. In this case AWS Lambda. See the <a href="https://ably.com/integrations">Ably documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      }),
    ),
    target: Type.Object(
      {
        authentication: Type.Union([
          Type.Intersect([
            AwsAccessKeysSchema,
            Type.Object({ authenticationMode: Type.Literal('credentials') }),
          ]),
          Type.Intersect([
            AwsAssumeRoleSchema,
            Type.Object({ authenticationMode: Type.Literal('assumeRole') }),
          ]),
        ]),
        enveloped: Type.Optional(
          Type.Union([
            Type.Boolean({
              description:
                'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
            }),
            Type.Null(),
          ]),
        ),
        functionName: Type.String({ description: 'The name of your AWS Lambda Function.' }),
        region: Type.String({
          description:
            'The region is which your AWS Lambda Function is hosted. See the <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#lambda_region">AWS documentation</a> for more detail.',
          examples: ['us-west-1'],
        }),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'aws_lambda_rule_patch', additionalProperties: false },
)

export type AwsLambdaRulePatch = Static<typeof AwsLambdaRulePatchSchema>

export const AwsLambdaRulePostSchema = Type.Object(
  {
    requestMode: Type.Literal('single', {
      description:
        'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
      examples: ['single'],
    }),
    ruleType: Type.Literal('aws/lambda', {
      description:
        'The type of rule. In this case AWS Lambda. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      }),
    ),
    target: Type.Object(
      {
        authentication: Type.Union([
          Type.Intersect([
            AwsAccessKeysSchema,
            Type.Object({ authenticationMode: Type.Literal('credentials') }),
          ]),
          Type.Intersect([
            AwsAssumeRoleSchema,
            Type.Object({ authenticationMode: Type.Literal('assumeRole') }),
          ]),
        ]),
        enveloped: Type.Optional(
          Type.Union([
            Type.Boolean({
              description:
                'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
            }),
            Type.Null(),
          ]),
        ),
        functionName: Type.String({ description: 'The name of your AWS Lambda Function.' }),
        region: Type.String({
          description:
            'The region is which your AWS Lambda Function is hosted. See the <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#lambda_region">AWS documentation</a> for more detail.',
          examples: ['us-west-1'],
        }),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'aws_lambda_rule_post', additionalProperties: false },
)

export type AwsLambdaRulePost = Static<typeof AwsLambdaRulePostSchema>

export const AwsLambdaRuleResponseSchema = Type.Object(
  {
    _links: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    appId: Type.Optional(
      Type.String({ description: 'The Ably application ID.', examples: ['28GY6a'] }),
    ),
    created: Type.Optional(
      Type.Number({
        description: 'Unix timestamp representing the date and time of creation of the rule.',
        examples: [1602844091815],
      }),
    ),
    id: Type.Optional(Type.String({ description: 'The rule ID.', examples: ['83IzAB'] })),
    modified: Type.Optional(
      Type.Number({
        description:
          'Unix timestamp representing the date and time of last modification of the rule.',
        examples: [1614679682091],
      }),
    ),
    requestMode: Type.Literal('single', {
      description:
        'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
      examples: ['single'],
    }),
    ruleType: Type.Literal('aws/lambda', {
      description:
        'The type of rule. In this case AWS Lambda. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      }),
    ),
    target: Type.Object(
      {
        authentication: Type.Union([
          Type.Intersect([
            AwsAccessKeysResponseSchema,
            Type.Object({ authenticationMode: Type.Literal('credentials') }),
          ]),
          Type.Intersect([
            AwsAssumeRoleSchema,
            Type.Object({ authenticationMode: Type.Literal('assumeRole') }),
          ]),
        ]),
        enveloped: Type.Optional(
          Type.Union([
            Type.Boolean({
              description:
                'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
            }),
            Type.Null(),
          ]),
        ),
        format: Type.Optional(Type.String()),
        functionName: Type.String({ description: 'The name of your AWS Lambda Function.' }),
        region: Type.String({
          description:
            'The region is which your AWS Lambda Function is hosted. See the <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#lambda_region">AWS documentation</a> for more detail.',
          examples: ['us-west-1'],
        }),
      },
      { additionalProperties: false },
    ),
    version: Type.Optional(
      Type.String({
        description:
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
      }),
    ),
  },
  { ref: 'aws_lambda_rule_response', additionalProperties: false },
)

export type AwsLambdaRuleResponse = Static<typeof AwsLambdaRuleResponseSchema>

export const AwsSqsRulePatchSchema = Type.Object(
  {
    requestMode: Type.Optional(
      Type.Literal('single', {
        description:
          'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
        examples: ['single'],
      }),
    ),
    ruleType: Type.Optional(
      Type.Literal('aws/sqs', {
        description:
          'The type of rule. In this case AWS SQS. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      }),
    ),
    source: Type.Optional(RuleSourceSchema),
    status: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      }),
    ),
    target: Type.Optional(
      Type.Object(
        {
          authentication: Type.Optional(
            Type.Union([
              Type.Intersect([
                AwsAccessKeysSchema,
                Type.Object({ authenticationMode: Type.Literal('credentials') }),
              ]),
              Type.Intersect([
                AwsAssumeRoleSchema,
                Type.Object({ authenticationMode: Type.Literal('assumeRole') }),
              ]),
            ]),
          ),
          awsAccountId: Type.Optional(Type.String({ description: 'Your AWS account ID.' })),
          enveloped: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
              }),
              Type.Null(),
            ]),
          ),
          format: Type.Optional(Type.String()),
          queueName: Type.Optional(Type.String({ description: 'The AWS SQS queue name.' })),
          region: Type.Optional(
            Type.String({
              description:
                'The region is which AWS SQS is hosted. See the <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#lambda_region">AWS documentation</a> for more detail.',
              examples: ['us-west-1'],
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { ref: 'aws_sqs_rule_patch', additionalProperties: false },
)

export type AwsSqsRulePatch = Static<typeof AwsSqsRulePatchSchema>

export const AwsSqsRulePostSchema = Type.Object(
  {
    requestMode: Type.Literal('single', {
      description:
        'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
      examples: ['single'],
    }),
    ruleType: Type.Literal('aws/sqs', {
      description:
        'The type of rule. In this case AWS SQS. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      }),
    ),
    target: Type.Object(
      {
        authentication: Type.Union([
          Type.Intersect([
            AwsAccessKeysSchema,
            Type.Object({ authenticationMode: Type.Literal('credentials') }),
          ]),
          Type.Intersect([
            AwsAssumeRoleSchema,
            Type.Object({ authenticationMode: Type.Literal('assumeRole') }),
          ]),
        ]),
        awsAccountId: Type.String({ description: 'Your AWS account ID.' }),
        enveloped: Type.Optional(
          Type.Union([
            Type.Boolean({
              description:
                'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
            }),
            Type.Null(),
          ]),
        ),
        format: Type.Optional(Type.String()),
        queueName: Type.String({ description: 'The AWS SQS queue name.' }),
        region: Type.String({
          description:
            'The region is which AWS SQS is hosted. See the <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#lambda_region">AWS documentation</a> for more detail.',
          examples: ['us-west-1'],
        }),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'aws_sqs_rule_post', additionalProperties: false },
)

export type AwsSqsRulePost = Static<typeof AwsSqsRulePostSchema>

export const AwsSqsRuleResponseSchema = Type.Object(
  {
    _links: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    appId: Type.Optional(
      Type.String({ description: 'The Ably application ID.', examples: ['28GY6a'] }),
    ),
    created: Type.Optional(
      Type.Number({
        description: 'Unix timestamp representing the date and time of creation of the rule.',
        examples: [1602844091815],
      }),
    ),
    id: Type.Optional(Type.String({ description: 'The rule ID.', examples: ['83IzAB'] })),
    modified: Type.Optional(
      Type.Number({
        description:
          'Unix timestamp representing the date and time of last modification of the rule.',
        examples: [1614679682091],
      }),
    ),
    requestMode: Type.Literal('single', {
      description:
        'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
      examples: ['single'],
    }),
    ruleType: Type.Literal('aws/sqs', {
      description:
        'The type of rule. In this case AWS SQS. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      }),
    ),
    target: Type.Object(
      {
        authentication: Type.Union([
          Type.Intersect([
            AwsAccessKeysResponseSchema,
            Type.Object({ authenticationMode: Type.Literal('credentials') }),
          ]),
          Type.Intersect([
            AwsAssumeRoleSchema,
            Type.Object({ authenticationMode: Type.Literal('assumeRole') }),
          ]),
        ]),
        awsAccountId: Type.String({ description: 'Your AWS account ID.' }),
        enveloped: Type.Optional(
          Type.Union([
            Type.Boolean({
              description:
                'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
            }),
            Type.Null(),
          ]),
        ),
        format: Type.Optional(Type.String()),
        queueName: Type.String({ description: 'The AWS SQS queue name.' }),
        region: Type.String({
          description:
            'The region is which AWS SQS is hosted. See the <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#lambda_region">AWS documentation</a> for more detail.',
          examples: ['us-west-1'],
        }),
      },
      { additionalProperties: false },
    ),
    version: Type.Optional(
      Type.String({
        description:
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
      }),
    ),
  },
  { ref: 'aws_sqs_rule_response', additionalProperties: false },
)

export type AwsSqsRuleResponse = Static<typeof AwsSqsRuleResponseSchema>

export const AzureFunctionRulePatchSchema = Type.Object(
  {
    requestMode: Type.Optional(
      Type.Union([Type.Literal('single'), Type.Literal('batch')], {
        description:
          'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
        examples: ['single'],
      }),
    ),
    ruleType: Type.Optional(
      Type.Literal('http/azure-function', {
        description:
          'The type of rule. In this case Microsoft Azure Function. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      }),
    ),
    source: Type.Optional(RuleSourceSchema),
    status: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      }),
    ),
    target: Type.Optional(
      Type.Object(
        {
          azureAppId: Type.Optional(
            Type.String({
              description:
                'The Microsoft Azure Application ID. You can find your Microsoft Azure Application ID as shown in this <a href="https://dev.applicationinsights.io/documentation/Authorization/API-key-and-App-ID">article</a>.',
              examples: ['d1e9f419-c438-6032b32df979'],
            }),
          ),
          azureFunctionName: Type.Optional(
            Type.String({ description: 'The name of your Microsoft Azure Function.' }),
          ),
          enveloped: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
              }),
              Type.Null(),
            ]),
          ),
          format: Type.Optional(
            Type.Literal('json', { description: 'JSON provides a text-based encoding.' }),
          ),
          headers: Type.Optional(
            Type.Array(
              Type.Object({
                name: Type.Optional(Type.String({ description: 'The name of the header.' })),
                value: Type.Optional(Type.String({ description: 'The value of the header.' })),
              }),
              {
                description:
                  "If you have additional information to send, you'll need to include the relevant headers.",
              },
            ),
          ),
          signingKeyId: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
              }),
              Type.Null(),
            ]),
          ),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { ref: 'azure_function_rule_patch', additionalProperties: false },
)

export type AzureFunctionRulePatch = Static<typeof AzureFunctionRulePatchSchema>

export const AzureFunctionRulePostSchema = Type.Object(
  {
    requestMode: Type.Union([Type.Literal('single'), Type.Literal('batch')], {
      description:
        'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
      examples: ['single'],
    }),
    ruleType: Type.Literal('http/azure-function', {
      description:
        'The type of rule. In this case Microsoft Azure Function. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      }),
    ),
    target: Type.Object(
      {
        azureAppId: Type.String({
          description:
            'The Microsoft Azure Application ID. You can find your Microsoft Azure Application ID as shown in this <a href="https://dev.applicationinsights.io/documentation/Authorization/API-key-and-App-ID">article</a>.',
          examples: ['d1e9f419-c438-6032b32df979'],
        }),
        azureFunctionName: Type.String({
          description: 'The name of your Microsoft Azure Function.',
        }),
        enveloped: Type.Optional(
          Type.Union([
            Type.Boolean({
              description:
                'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
            }),
            Type.Null(),
          ]),
        ),
        format: Type.Optional(
          Type.Literal('json', { description: 'JSON provides a text-based encoding.' }),
        ),
        headers: Type.Optional(
          Type.Array(
            Type.Object({
              name: Type.Optional(Type.String({ description: 'The name of the header.' })),
              value: Type.Optional(Type.String({ description: 'The value of the header.' })),
            }),
            {
              description:
                "If you have additional information to send, you'll need to include the relevant headers.",
            },
          ),
        ),
        signingKeyId: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
            }),
            Type.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'azure_function_rule_post', additionalProperties: false },
)

export type AzureFunctionRulePost = Static<typeof AzureFunctionRulePostSchema>

export const AzureFunctionRuleResponseSchema = Type.Object(
  {
    _links: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    appId: Type.Optional(
      Type.String({ description: 'The Ably application ID.', examples: ['28GY6a'] }),
    ),
    created: Type.Optional(
      Type.Number({
        description: 'Unix timestamp representing the date and time of creation of the rule.',
        examples: [1602844091815],
      }),
    ),
    id: Type.Optional(Type.String({ description: 'The rule ID.', examples: ['83IzAB'] })),
    modified: Type.Optional(
      Type.Number({
        description:
          'Unix timestamp representing the date and time of last modification of the rule.',
        examples: [1614679682091],
      }),
    ),
    requestMode: Type.Union([Type.Literal('single'), Type.Literal('batch')], {
      description:
        'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
      examples: ['single'],
    }),
    ruleType: Type.Literal('http/azure-function', {
      description:
        'The type of rule. In this case Microsoft Azure Function. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      }),
    ),
    target: Type.Object(
      {
        azureAppId: Type.String({
          description:
            'The Microsoft Azure Application ID. You can find your Microsoft Azure Application ID as shown in this <a href="https://dev.applicationinsights.io/documentation/Authorization/API-key-and-App-ID">article</a>.',
          examples: ['d1e9f419-c438-6032b32df979'],
        }),
        azureFunctionName: Type.String({
          description: 'The name of your Microsoft Azure Function.',
        }),
        enveloped: Type.Optional(
          Type.Union([
            Type.Boolean({
              description:
                'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
            }),
            Type.Null(),
          ]),
        ),
        format: Type.Optional(
          Type.Literal('json', { description: 'JSON provides a text-based encoding.' }),
        ),
        headers: Type.Optional(
          Type.Array(
            Type.Object({
              name: Type.Optional(Type.String({ description: 'The name of the header.' })),
              value: Type.Optional(Type.String({ description: 'The value of the header.' })),
            }),
            {
              description:
                "If you have additional information to send, you'll need to include the relevant headers.",
            },
          ),
        ),
        signingKeyId: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
            }),
            Type.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
    version: Type.Optional(
      Type.String({
        description:
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
      }),
    ),
  },
  { ref: 'azure_function_rule_response', additionalProperties: false },
)

export type AzureFunctionRuleResponse = Static<typeof AzureFunctionRuleResponseSchema>

export const CloudflareWorkerRulePatchSchema = Type.Object(
  {
    requestMode: Type.Optional(
      Type.Union([Type.Literal('single'), Type.Literal('batch')], {
        description:
          'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
        examples: ['single'],
      }),
    ),
    ruleType: Type.Optional(
      Type.Literal('http/cloudflare-worker', {
        description:
          'The type of rule. In this case Cloudflare Worker. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      }),
    ),
    source: Type.Optional(RuleSourceSchema),
    status: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      }),
    ),
    target: Type.Optional(
      Type.Object(
        {
          headers: Type.Optional(
            Type.Array(
              Type.Object({
                name: Type.Optional(Type.String({ description: 'The name of the header.' })),
                value: Type.Optional(Type.String({ description: 'The value of the header.' })),
              }),
              {
                description:
                  "If you have additional information to send, you'll need to include the relevant headers.",
              },
            ),
          ),
          signingKeyId: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
              }),
              Type.Null(),
            ]),
          ),
          url: Type.Optional(Type.String()),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { ref: 'cloudflare_worker_rule_patch', additionalProperties: false },
)

export type CloudflareWorkerRulePatch = Static<typeof CloudflareWorkerRulePatchSchema>

export const CloudflareWorkerRulePostSchema = Type.Object(
  {
    requestMode: Type.Union([Type.Literal('single'), Type.Literal('batch')], {
      description:
        'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
      examples: ['single'],
    }),
    ruleType: Type.Literal('http/cloudflare-worker', {
      description:
        'The type of rule. In this case Cloudflare Worker. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      }),
    ),
    target: Type.Object(
      {
        headers: Type.Optional(
          Type.Array(
            Type.Object({
              name: Type.Optional(Type.String({ description: 'The name of the header.' })),
              value: Type.Optional(Type.String({ description: 'The value of the header.' })),
            }),
            {
              description:
                "If you have additional information to send, you'll need to include the relevant headers.",
            },
          ),
        ),
        signingKeyId: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
            }),
            Type.Null(),
          ]),
        ),
        url: Type.String(),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'cloudflare_worker_rule_post', additionalProperties: false },
)

export type CloudflareWorkerRulePost = Static<typeof CloudflareWorkerRulePostSchema>

export const CloudflareWorkerRuleResponseSchema = Type.Object(
  {
    _links: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    appId: Type.Optional(
      Type.String({ description: 'The Ably application ID.', examples: ['28GY6a'] }),
    ),
    created: Type.Optional(
      Type.Number({
        description: 'Unix timestamp representing the date and time of creation of the rule.',
        examples: [1602844091815],
      }),
    ),
    id: Type.Optional(Type.String({ description: 'The rule ID.', examples: ['83IzAB'] })),
    modified: Type.Optional(
      Type.Number({
        description:
          'Unix timestamp representing the date and time of last modification of the rule.',
        examples: [1614679682091],
      }),
    ),
    requestMode: Type.Union([Type.Literal('single'), Type.Literal('batch')], {
      description:
        'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
      examples: ['single'],
    }),
    ruleType: Type.Literal('http/cloudflare-worker', {
      description:
        'The type of rule. In this case Cloudflare Worker. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      examples: ['http/cloudflare-worker'],
    }),
    source: RuleSourceSchema,
    status: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      }),
    ),
    target: Type.Object(
      {
        headers: Type.Optional(
          Type.Array(
            Type.Object({
              name: Type.Optional(Type.String({ description: 'The name of the header.' })),
              value: Type.Optional(Type.String({ description: 'The value of the header.' })),
            }),
            {
              description:
                "If you have additional information to send, you'll need to include the relevant headers.",
            },
          ),
        ),
        signingKeyId: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
            }),
            Type.Null(),
          ]),
        ),
        url: Type.String(),
      },
      { additionalProperties: false },
    ),
    version: Type.Optional(
      Type.String({
        description:
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
      }),
    ),
  },
  { ref: 'cloudflare_worker_rule_response', additionalProperties: false },
)

export type CloudflareWorkerRuleResponse = Static<typeof CloudflareWorkerRuleResponseSchema>

export const ErrorSchema = Type.Object(
  {
    code: Type.Integer({ description: 'The HTTP status code returned.' }),
    details: Type.Optional(
      Type.Union([
        Type.Object({}, { description: 'Any additional details about the error message.' }),
        Type.Null(),
      ]),
    ),
    href: Type.String({ description: 'The URL to documentation about the error code.' }),
    message: Type.String({ description: 'The error message.' }),
    statusCode: Type.Integer({ description: 'The Ably error code.' }),
  },
  { ref: 'error', additionalProperties: false },
)

export type Error = Static<typeof ErrorSchema>

export const GoogleCloudFunctionRulePatchSchema = Type.Object(
  {
    requestMode: Type.Optional(
      Type.Union([Type.Literal('single'), Type.Literal('batch')], {
        description:
          'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
        examples: ['single'],
      }),
    ),
    ruleType: Type.Optional(
      Type.Literal('http/google-cloud-function', {
        description:
          'The type of rule. In this case Google Cloud Function. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      }),
    ),
    source: Type.Optional(RuleSourceSchema),
    status: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      }),
    ),
    target: Type.Optional(
      Type.Object(
        {
          enveloped: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
              }),
              Type.Null(),
            ]),
          ),
          format: Type.Optional(
            Type.Literal('json', { description: 'JSON provides a text-based encoding.' }),
          ),
          functionName: Type.Optional(
            Type.String({ description: 'The name of your Google Cloud Function.' }),
          ),
          headers: Type.Optional(
            Type.Array(
              Type.Object({
                name: Type.Optional(Type.String({ description: 'The name of the header.' })),
                value: Type.Optional(Type.String({ description: 'The value of the header.' })),
              }),
              {
                description:
                  "If you have additional information to send, you'll need to include the relevant headers.",
              },
            ),
          ),
          projectId: Type.Optional(
            Type.String({
              description:
                'The project ID for your Google Cloud Project that was generated when you created your project.',
            }),
          ),
          region: Type.Optional(
            Type.String({
              description:
                'The region in which your Google Cloud Function is hosted. See the <a href="https://cloud.google.com/compute/docs/regions-zones/">Google documentation</a> for more details.',
              examples: ['us-west1'],
            }),
          ),
          signingKeyId: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
              }),
              Type.Null(),
            ]),
          ),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { ref: 'google_cloud_function_rule_patch', additionalProperties: false },
)

export type GoogleCloudFunctionRulePatch = Static<typeof GoogleCloudFunctionRulePatchSchema>

export const GoogleCloudFunctionRulePostSchema = Type.Object(
  {
    requestMode: Type.Union([Type.Literal('single'), Type.Literal('batch')], {
      description:
        'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
      examples: ['single'],
    }),
    ruleType: Type.Literal('http/google-cloud-function', {
      description:
        'The type of rule. In this case Google Cloud Function. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    target: Type.Object(
      {
        enveloped: Type.Optional(
          Type.Union([
            Type.Boolean({
              description:
                'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
            }),
            Type.Null(),
          ]),
        ),
        format: Type.Optional(
          Type.Literal('json', { description: 'JSON provides a text-based encoding.' }),
        ),
        functionName: Type.String({ description: 'The name of your Google Cloud Function.' }),
        headers: Type.Optional(
          Type.Array(
            Type.Object({
              name: Type.Optional(Type.String({ description: 'The name of the header.' })),
              value: Type.Optional(Type.String({ description: 'The value of the header.' })),
            }),
            {
              description:
                "If you have additional information to send, you'll need to include the relevant headers.",
            },
          ),
        ),
        projectId: Type.String({
          description:
            'The project ID for your Google Cloud Project that was generated when you created your project.',
        }),
        region: Type.String({
          description:
            'The region in which your Google Cloud Function is hosted. See the <a href="https://cloud.google.com/compute/docs/regions-zones/">Google documentation</a> for more details.',
          examples: ['us-west1'],
        }),
        signingKeyId: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
            }),
            Type.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'google_cloud_function_rule_post', additionalProperties: false },
)

export type GoogleCloudFunctionRulePost = Static<typeof GoogleCloudFunctionRulePostSchema>

export const GoogleCloudFunctionRuleResponseSchema = Type.Object(
  {
    _links: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    appId: Type.Optional(
      Type.String({ description: 'The Ably application ID.', examples: ['28GY6a'] }),
    ),
    created: Type.Optional(
      Type.Number({
        description: 'Unix timestamp representing the date and time of creation of the rule.',
        examples: [1602844091815],
      }),
    ),
    id: Type.Optional(Type.String({ description: 'The rule ID.', examples: ['83IzAB'] })),
    modified: Type.Optional(
      Type.Number({
        description:
          'Unix timestamp representing the date and time of last modification of the rule.',
        examples: [1614679682091],
      }),
    ),
    requestMode: Type.Union([Type.Literal('single'), Type.Literal('batch')], {
      description:
        'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
      examples: ['single'],
    }),
    ruleType: Type.Literal('http/google-cloud-function', {
      description:
        'The type of rule. In this case Google Cloud Function. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      }),
    ),
    target: Type.Object(
      {
        enveloped: Type.Optional(
          Type.Union([
            Type.Boolean({
              description:
                'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
            }),
            Type.Null(),
          ]),
        ),
        format: Type.Optional(
          Type.Literal('json', { description: 'JSON provides a text-based encoding.' }),
        ),
        functionName: Type.String({ description: 'The name of your Google Cloud Function.' }),
        headers: Type.Optional(
          Type.Array(
            Type.Object({
              name: Type.Optional(Type.String({ description: 'The name of the header.' })),
              value: Type.Optional(Type.String({ description: 'The value of the header.' })),
            }),
            {
              description:
                "If you have additional information to send, you'll need to include the relevant headers.",
            },
          ),
        ),
        projectId: Type.String({
          description:
            'The project ID for your Google Cloud Project that was generated when you created your project.',
        }),
        region: Type.String({
          description:
            'The region in which your Google Cloud Function is hosted. See the <a href="https://cloud.google.com/compute/docs/regions-zones/">Google documentation</a> for more details.',
          examples: ['us-west1'],
        }),
        signingKeyId: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
            }),
            Type.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
    version: Type.Optional(
      Type.String({
        description:
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
      }),
    ),
  },
  { ref: 'google_cloud_function_rule_response', additionalProperties: false },
)

export type GoogleCloudFunctionRuleResponse = Static<typeof GoogleCloudFunctionRuleResponseSchema>

export const HttpRulePatchSchema = Type.Object(
  {
    requestMode: Type.Optional(
      Type.Union([Type.Literal('single'), Type.Literal('batch')], {
        description:
          'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
        examples: ['single'],
      }),
    ),
    ruleType: Type.Optional(
      Type.Literal('http', {
        description:
          'The type of rule. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      }),
    ),
    source: Type.Optional(RuleSourceSchema),
    status: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      }),
    ),
    target: Type.Optional(
      Type.Object(
        {
          enveloped: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
              }),
              Type.Null(),
            ]),
          ),
          format: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('msgpack')], {
              description:
                'JSON provides a simpler text-based encoding, whereas MsgPack provides a more efficient binary encoding.',
            }),
          ),
          headers: Type.Optional(
            Type.Array(
              Type.Object({
                name: Type.Optional(Type.String({ description: 'The name of the header.' })),
                value: Type.Optional(Type.String({ description: 'The value of the header.' })),
              }),
              {
                description:
                  "If you have additional information to send, you'll need to include the relevant headers.",
              },
            ),
          ),
          signingKeyId: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
              }),
              Type.Null(),
            ]),
          ),
          url: Type.Optional(Type.String()),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { ref: 'http_rule_patch', additionalProperties: false },
)

export type HttpRulePatch = Static<typeof HttpRulePatchSchema>

export const HttpRulePostSchema = Type.Object(
  {
    requestMode: Type.Union([Type.Literal('single'), Type.Literal('batch')], {
      description:
        'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
      examples: ['single'],
    }),
    ruleType: Type.Literal('http', {
      description:
        'The type of rule. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      }),
    ),
    target: Type.Object(
      {
        enveloped: Type.Optional(
          Type.Union([
            Type.Boolean({
              description:
                'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
            }),
            Type.Null(),
          ]),
        ),
        format: Type.Union([Type.Literal('json'), Type.Literal('msgpack')], {
          description:
            'JSON provides a simpler text-based encoding, whereas MsgPack provides a more efficient binary encoding.',
        }),
        headers: Type.Optional(
          Type.Array(
            Type.Object({
              name: Type.Optional(Type.String({ description: 'The name of the header.' })),
              value: Type.Optional(Type.String({ description: 'The value of the header.' })),
            }),
            {
              description:
                "If you have additional information to send, you'll need to include the relevant headers.",
            },
          ),
        ),
        signingKeyId: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
            }),
            Type.Null(),
          ]),
        ),
        url: Type.String({
          description: 'The URL of the endpoint that is invoked when events occur on Ably.',
        }),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'http_rule_post', additionalProperties: false },
)

export type HttpRulePost = Static<typeof HttpRulePostSchema>

export const HttpRuleResponseSchema = Type.Object(
  {
    _links: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    appId: Type.Optional(
      Type.String({ description: 'The Ably application ID.', examples: ['28GY6a'] }),
    ),
    created: Type.Optional(
      Type.Number({
        description: 'Unix timestamp representing the date and time of creation of the rule.',
        examples: [1602844091815],
      }),
    ),
    id: Type.Optional(Type.String({ description: 'The rule ID.', examples: ['83IzAB'] })),
    modified: Type.Optional(
      Type.Number({
        description:
          'Unix timestamp representing the date and time of last modification of the rule.',
        examples: [1614679682091],
      }),
    ),
    requestMode: Type.Union([Type.Literal('single'), Type.Literal('batch')], {
      description:
        'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
      examples: ['single'],
    }),
    ruleType: Type.Literal('http', {
      description:
        'The type of rule. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      }),
    ),
    target: Type.Object(
      {
        enveloped: Type.Optional(
          Type.Union([
            Type.Boolean({
              description:
                'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
            }),
            Type.Null(),
          ]),
        ),
        format: Type.Union([Type.Literal('json'), Type.Literal('msgpack')], {
          description:
            'JSON provides a simpler text-based encoding, whereas MsgPack provides a more efficient binary encoding.',
        }),
        headers: Type.Optional(
          Type.Array(
            Type.Object({
              name: Type.Optional(Type.String({ description: 'The name of the header.' })),
              value: Type.Optional(Type.String({ description: 'The value of the header.' })),
            }),
            {
              description:
                "If you have additional information to send, you'll need to include the relevant headers.",
            },
          ),
        ),
        signingKeyId: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
            }),
            Type.Null(),
          ]),
        ),
        url: Type.String(),
      },
      { additionalProperties: false },
    ),
    version: Type.Optional(
      Type.String({
        description:
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
      }),
    ),
  },
  { ref: 'http_rule_response', additionalProperties: false },
)

export type HttpRuleResponse = Static<typeof HttpRuleResponseSchema>

export const IftttRulePatchSchema = Type.Any({ ref: 'ifttt_rule_patch' })

export type IftttRulePatch = Static<typeof IftttRulePatchSchema>

export const IftttRulePostSchema = Type.Object(
  {
    requestMode: Type.Literal('single', {
      description:
        'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
      examples: ['single'],
    }),
    ruleType: Type.Literal('http/ifttt', {
      description:
        'The type of rule. In this case IFTTT. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      }),
    ),
    target: Type.Object(
      { eventName: Type.String(), webhookKey: Type.String() },
      { additionalProperties: false },
    ),
  },
  { ref: 'ifttt_rule_post', additionalProperties: false },
)

export type IftttRulePost = Static<typeof IftttRulePostSchema>

export const IftttRuleResponseSchema = Type.Object(
  {
    _links: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    appId: Type.Optional(
      Type.String({ description: 'The Ably application ID.', examples: ['28GY6a'] }),
    ),
    created: Type.Optional(
      Type.Number({
        description: 'Unix timestamp representing the date and time of creation of the rule.',
        examples: [1602844091815],
      }),
    ),
    id: Type.Optional(Type.String({ description: 'The rule ID.', examples: ['83IzAB'] })),
    modified: Type.Optional(
      Type.Number({
        description:
          'Unix timestamp representing the date and time of last modification of the rule.',
        examples: [1614679682091],
      }),
    ),
    requestMode: Type.Literal('single', {
      description:
        'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
      examples: ['single'],
    }),
    ruleType: Type.Literal('http/ifttt', {
      description:
        'The type of rule. In this case IFTTT. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      }),
    ),
    target: Type.Object(
      { eventName: Type.String(), webhookKey: Type.String() },
      { additionalProperties: false },
    ),
    version: Type.Optional(
      Type.String({
        description:
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
      }),
    ),
  },
  { ref: 'ifttt_rule_response', additionalProperties: false },
)

export type IftttRuleResponse = Static<typeof IftttRuleResponseSchema>

export const KeyPatchSchema = Type.Object(
  {
    capabilities: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('publish'),
          Type.Literal('subscribe'),
          Type.Literal('history'),
          Type.Literal('presence'),
          Type.Literal('channel-metadata'),
          Type.Literal('push-admin'),
          Type.Literal('push-subscribe'),
          Type.Literal('statistics'),
        ]),
        {
          description:
            'The capabilities that this key has. More information on capabilities can be found in the <a href="https://ably.com/documentation/core-features/authentication#capabilities-explained">Ably documentation</a>.',
        },
      ),
    ),
    channels: Type.Optional(
      Type.String({
        description: 'Specify the channels and queues that this key can be used with.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name for your API key. This is a friendly name for your reference.',
      }),
    ),
  },
  { ref: 'key_patch', additionalProperties: false },
)

export type KeyPatch = Static<typeof KeyPatchSchema>

export const KeyPostSchema = Type.Object(
  {
    capabilities: Type.Array(
      Type.Union([
        Type.Literal('publish'),
        Type.Literal('subscribe'),
        Type.Literal('history'),
        Type.Literal('presence'),
        Type.Literal('channel-metadata'),
        Type.Literal('push-admin'),
        Type.Literal('push-subscribe'),
        Type.Literal('statistics'),
      ]),
      {
        description:
          'The capabilities that this key has. More information on capabilities can be found in the <a href="https://ably.com/documentation/core-features/authentication#capabilities-explained">Ably documentation</a>.',
      },
    ),
    channels: Type.String({
      description: 'Specify the channels and queues that this key can be used with.',
    }),
    name: Type.String({
      description: 'The name for your API key. This is a friendly name for your reference.',
    }),
  },
  { ref: 'key_post', additionalProperties: false },
)

export type KeyPost = Static<typeof KeyPostSchema>

export const KeyResponseSchema = Type.Object(
  {
    appId: Type.Optional(
      Type.String({
        description: 'The Ably application ID which this key is associated with.',
        examples: ['28GY6a'],
      }),
    ),
    capability: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(
          Type.Union([
            Type.Literal('publish'),
            Type.Literal('subscribe'),
            Type.Literal('history'),
            Type.Literal('presence'),
            Type.Literal('channel-metadata'),
            Type.Literal('push-admin'),
            Type.Literal('push-subscribe'),
            Type.Literal('statistics'),
          ]),
        ),
        {
          description:
            'The capabilities that this key has. More information on capabilities can be found in the <a href="https://ably.com/documentation/core-features/authentication#capabilities-explained">Ably documentation</a>.',
        },
      ),
    ),
    created: Type.Optional(
      Type.Integer({
        description: 'Unix timestamp representing the date and time of creation of the key.',
        examples: [1602844091815],
      }),
    ),
    id: Type.Optional(Type.String({ description: 'The key ID.' })),
    key: Type.Optional(Type.String({ description: 'The complete API key including API secret.' })),
    modified: Type.Optional(
      Type.Integer({
        description:
          'Unix timestamp representing the date and time of the last modification of the key.',
        examples: [1614679682091],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the application this key is associated with.' }),
    ),
  },
  { ref: 'key_response', additionalProperties: false },
)

export type KeyResponse = Static<typeof KeyResponseSchema>

export const MeSchema = Type.Object(
  {
    account: Type.Optional(
      Type.Object(
        {
          id: Type.String({ description: 'The account ID.', examples: ['VpWaOA'] }),
          name: Type.String({
            description: 'The name of the account.',
            examples: ['Free account'],
          }),
        },
        { additionalProperties: false },
      ),
    ),
    token: Type.Optional(
      Type.Object(
        {
          capabilities: Type.Array(Type.String(), {
            description:
              'An array containing the access capabilities associated with the access token.',
            examples: [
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
          id: Type.Integer({
            description: 'The token ID. This is a UUID.',
            examples: ['C95837C9-184B-4CC2-8779-B769F960FADB'],
          }),
          name: Type.String({
            description: 'The friendly name for the token.',
            examples: ['My Token'],
          }),
        },
        { additionalProperties: false },
      ),
    ),
    user: Type.Optional(
      Type.Object(
        {
          email: Type.String({
            description: 'Email address of the user associated with the account.',
          }),
          id: Type.Integer({
            description: 'The user ID associated with the account. This is a UUID.',
            examples: ['C95837C9-184B-4CC2-8779-B769F960FADB'],
          }),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { ref: 'me', additionalProperties: false },
)

export type Me = Static<typeof MeSchema>

export const NamespacePatchSchema = Type.Object(
  {
    authenticated: Type.Optional(
      Type.Boolean({
        description:
          'If `true`, clients will not be permitted to use (including to attach, publish, or subscribe) any channels within this namespace unless they are identified, that is, authenticated using a client ID. See the <a href="https://knowledge.ably.com/authenticated-and-identified-clients">Ably knowledge base/a> for more details.',
        examples: [false],
        default: false,
      }),
    ),
    persistLast: Type.Optional(
      Type.Boolean({
        description:
          'If `true`, the last message published on a channel will be stored for 365 days. You can access the stored message only by using the channel rewind mechanism and attaching with rewind=1. Please note that for each message stored, an additional message is deducted from your monthly allocation.',
        examples: [false],
        default: false,
      }),
    ),
    persisted: Type.Optional(
      Type.Boolean({
        description:
          'If `true`, all messages on a channel will be stored for 24 hours. You can access stored messages via the History API. Please note that for each message stored, an additional message is deducted from your monthly allocation.',
        examples: [false],
        default: false,
      }),
    ),
    pushEnabled: Type.Optional(
      Type.Boolean({
        description:
          'If `true`, publishing messages with a push payload in the extras field is permitted and can trigger the delivery of a native push notification to registered devices for the channel.',
        examples: [false],
        default: false,
      }),
    ),
    tlsOnly: Type.Optional(
      Type.Boolean({
        description:
          'If `true`, only clients that are connected using TLS will be permitted to subscribe to any channels within this namespace.',
        examples: [false],
        default: false,
      }),
    ),
  },
  { ref: 'namespace_patch', additionalProperties: false },
)

export type NamespacePatch = Static<typeof NamespacePatchSchema>

export const NamespacePostSchema = Type.Object(
  {
    authenticated: Type.Optional(
      Type.Boolean({
        description:
          'If `true`, clients will not be permitted to use (including to attach, publish, or subscribe) any channels within this namespace unless they are identified, that is, authenticated using a client ID. See the <a href="https://knowledge.ably.com/authenticated-and-identified-clients">Ably Knowledge base</a> for more details.',
        examples: [false],
        default: false,
      }),
    ),
    id: Type.String({
      description:
        'The namespace or channel name that the channel rule will apply to. For example, if you specify `namespace` the namespace will be set to `namespace` and will match with channels `namespace:*` and `namespace`.',
      examples: ['namespace'],
    }),
    persistLast: Type.Optional(
      Type.Boolean({
        description:
          'If `true`, the last message published on a channel will be stored for 365 days. You can access the stored message only by using the channel rewind mechanism and attaching with rewind=1. Please note that for each message stored, an additional message is deducted from your monthly allocation.',
        examples: [false],
        default: false,
      }),
    ),
    persisted: Type.Optional(
      Type.Boolean({
        description:
          'If `true`, all messages on a channel will be stored for 24 hours. You can access stored messages via the History API. Please note that for each message stored, an additional message is deducted from your monthly allocation.',
        examples: [false],
        default: false,
      }),
    ),
    pushEnabled: Type.Optional(
      Type.Boolean({
        description:
          'If `true`, publishing messages with a push payload in the extras field is permitted and can trigger the delivery of a native push notification to registered devices for the channel.',
        examples: [false],
        default: false,
      }),
    ),
    tlsOnly: Type.Optional(
      Type.Boolean({
        description:
          'If `true`, only clients that are connected using TLS will be permitted to subscribe to any channels within this namespace.',
        examples: [false],
        default: false,
      }),
    ),
  },
  { ref: 'namespace_post', additionalProperties: false },
)

export type NamespacePost = Static<typeof NamespacePostSchema>

export const NamespaceResponseSchema = Type.Object(
  {
    authenticated: Type.Optional(
      Type.Boolean({
        description:
          'If `true`, clients will not be permitted to use (including to attach, publish, or subscribe) any channels within this namespace unless they are identified, that is, authenticated using a client ID. See the <a href="https://knowledge.ably.com/authenticated-and-identified-clients">Ably knowledge base</a> for more details.',
        examples: [false],
        default: false,
      }),
    ),
    created: Type.Optional(
      Type.Integer({
        description: 'Unix timestamp representing the date and time of creation of the namespace.',
        examples: [1602844091815],
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'The namespace or channel name that the channel rule will apply to. For example, if you specify `namespace` the namespace will be set to `namespace` and will match with channels `namespace:*` and `namespace`.',
        examples: ['namespace'],
      }),
    ),
    modified: Type.Optional(
      Type.Integer({
        description:
          'Unix timestamp representing the date and time of last modification of the namespace.',
        examples: [1614679682091],
      }),
    ),
    persistLast: Type.Optional(
      Type.Boolean({
        description:
          'If `true`, the last message published on a channel will be stored for 365 days. You can access the stored message only by using the channel rewind mechanism and attaching with rewind=1. Please note that for each message stored, an additional message is deducted from your monthly allocation.',
        examples: [false],
        default: false,
      }),
    ),
    persisted: Type.Optional(
      Type.Boolean({
        description:
          'If `true`, all messages on a channel will be stored for 24 hours. You can access stored messages via the History API. Please note that for each message stored, an additional message is deducted from your monthly allocation.',
        examples: [false],
        default: false,
      }),
    ),
    pushEnabled: Type.Optional(
      Type.Boolean({
        description:
          'If `true`, publishing messages with a push payload in the extras field is permitted and can trigger the delivery of a native push notification to registered devices for the channel.',
        examples: [false],
        default: false,
      }),
    ),
    tlsOnly: Type.Optional(
      Type.Boolean({
        description:
          'If `true`, only clients that are connected using TLS will be permitted to subscribe to any channels within this namespace.',
        examples: [false],
        default: false,
      }),
    ),
  },
  { ref: 'namespace_response', additionalProperties: false },
)

export type NamespaceResponse = Static<typeof NamespaceResponseSchema>

export const QueueSchema = Type.Object(
  {
    maxLength: Type.Integer({
      description: 'Message limit in number of messages.',
      examples: [10000],
    }),
    name: Type.String({ description: 'A friendly name for your queue.', examples: ['My queue'] }),
    region: Type.String({
      description:
        'The data center region. US East (Virginia) or EU West (Ireland). Values are `us-east-1-a` or `eu-west-1-a`.',
      examples: ['us-east-1-a'],
    }),
    ttl: Type.Integer({ description: 'TTL in minutes.', examples: [60] }),
  },
  { ref: 'queue', additionalProperties: false },
)

export type Queue = Static<typeof QueueSchema>

export const QueueResponseSchema = Type.Object(
  {
    amqp: Type.Optional(
      Type.Object(
        {
          queueName: Type.Optional(
            Type.String({ description: 'Name of the Ably queue.', examples: ['28AB6w:My queue'] }),
          ),
          uri: Type.Optional(
            Type.String({
              description: 'URI for the AMQP queue interface.',
              examples: ['amqps://us-east-1-a-queue.ably.io:5671/shared'],
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    appId: Type.Optional(
      Type.String({ description: 'The Ably application ID.', examples: ['28AB6w'] }),
    ),
    deadletter: Type.Optional(
      Type.Boolean({
        description: 'A boolean that indicates whether this is a dead letter queue or not.',
        examples: [false],
      }),
    ),
    deadletterId: Type.Optional(
      Type.Union([Type.String({ examples: ['28AB6w:us-east-1-a:deadletter'] }), Type.Null()]),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The ID of the Ably queue',
        examples: ['28AB6w:us-east-1-a:My queue'],
      }),
    ),
    maxLength: Type.Optional(
      Type.Integer({ description: 'Message limit in number of messages.', examples: [10000] }),
    ),
    messages: Type.Optional(
      Type.Object(
        {
          ready: Type.Optional(
            Type.Union([
              Type.Integer({
                description: 'The number of ready messages in the queue.',
                examples: [0],
              }),
              Type.Null(),
            ]),
          ),
          total: Type.Optional(
            Type.Union([
              Type.Integer({
                description: 'The total number of messages in the queue.',
                examples: [0],
              }),
              Type.Null(),
            ]),
          ),
          unacknowledged: Type.Optional(
            Type.Union([
              Type.Integer({
                description: 'The number of unacknowledged messages in the queue.',
                examples: [0],
              }),
              Type.Null(),
            ]),
          ),
        },
        { additionalProperties: false, description: 'Details of messages in the queue.' },
      ),
    ),
    name: Type.Optional(
      Type.String({ description: 'The friendly name of the queue.', examples: ['My queue'] }),
    ),
    region: Type.Optional(
      Type.String({
        description: 'The data center region for the queue.',
        examples: ['eu-west-1-a'],
      }),
    ),
    state: Type.Optional(
      Type.String({ description: 'The current state of the queue.', examples: ['Running'] }),
    ),
    stats: Type.Optional(
      Type.Object(
        {
          acknowledgementRate: Type.Optional(
            Type.Union([
              Type.Number({
                description:
                  'The rate at which messages are acknowledged. Rate is messages per minute.',
              }),
              Type.Null(),
            ]),
          ),
          deliveryRate: Type.Optional(
            Type.Union([
              Type.Number({
                description:
                  'The rate at which messages are delivered from the queue. Rate is messages per minute.',
              }),
              Type.Null(),
            ]),
          ),
          publishRate: Type.Optional(
            Type.Union([
              Type.Number({
                description:
                  'The rate at which messages are published to the queue. Rate is messages per minute.',
              }),
              Type.Null(),
            ]),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    stomp: Type.Optional(
      Type.Object(
        {
          destination: Type.Optional(
            Type.String({
              description: 'Destination queue.',
              examples: ['/amqp/queue/28AB6w:My queue'],
            }),
          ),
          host: Type.Optional(
            Type.String({ description: 'The host type for the queue.', examples: ['shared'] }),
          ),
          uri: Type.Optional(
            Type.String({
              description: 'URI for the STOMP queue interface.',
              examples: ['stomp://us-east-1-a-queue.ably.io:61614'],
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    ttl: Type.Optional(Type.Integer({ description: 'TTL in minutes.', examples: [60] })),
  },
  { ref: 'queue_response', additionalProperties: false },
)

export type QueueResponse = Static<typeof QueueResponseSchema>

export const RuleAttributesSchema = Type.Object(
  {
    appId: Type.Optional(
      Type.String({ description: 'The Ably application ID.', examples: ['28GY6a'] }),
    ),
    created: Type.Optional(
      Type.Number({
        description: 'Unix timestamp representing the date and time of creation of the rule.',
        examples: [1602844091815],
      }),
    ),
    id: Type.Optional(Type.String({ description: 'The rule ID.', examples: ['83IzAB'] })),
    modified: Type.Optional(
      Type.Number({
        description:
          'Unix timestamp representing the date and time of last modification of the rule.',
        examples: [1614679682091],
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      }),
    ),
    version: Type.Optional(
      Type.String({
        description:
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
      }),
    ),
  },
  { ref: 'rule_attributes', additionalProperties: false },
)

export type RuleAttributes = Static<typeof RuleAttributesSchema>

export const ZapierRulePatchSchema = Type.Object(
  {
    requestMode: Type.Optional(
      Type.Union([Type.Literal('single'), Type.Literal('batch')], {
        description:
          'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
        examples: ['single'],
      }),
    ),
    ruleType: Type.Optional(
      Type.Literal('http/zapier', {
        description:
          'The type of rule. In this case Zapier. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      }),
    ),
    source: Type.Optional(RuleSourceSchema),
    status: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      }),
    ),
    target: Type.Optional(
      Type.Object(
        {
          headers: Type.Optional(
            Type.Array(
              Type.Object({
                name: Type.Optional(Type.String({ description: 'The name of the header.' })),
                value: Type.Optional(Type.String({ description: 'The value of the header.' })),
              }),
              {
                description:
                  "If you have additional information to send, you'll need to include the relevant headers.",
              },
            ),
          ),
          signingKeyId: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
              }),
              Type.Null(),
            ]),
          ),
          url: Type.Optional(Type.String()),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { ref: 'zapier_rule_patch', additionalProperties: false },
)

export type ZapierRulePatch = Static<typeof ZapierRulePatchSchema>

export const RulePatchSchema = Type.Union(
  [
    Type.Intersect([HttpRulePatchSchema, Type.Object({ ruleType: Type.Literal('http') })]),
    Type.Intersect([IftttRulePatchSchema, Type.Object({ ruleType: Type.Literal('http/ifttt') })]),
    Type.Intersect([ZapierRulePatchSchema, Type.Object({ ruleType: Type.Literal('http/zapier') })]),
    Type.Intersect([
      CloudflareWorkerRulePatchSchema,
      Type.Object({ ruleType: Type.Literal('http/cloudflare-worker') }),
    ]),
    Type.Intersect([
      AzureFunctionRulePatchSchema,
      Type.Object({ ruleType: Type.Literal('http/azure-function') }),
    ]),
    Type.Intersect([
      GoogleCloudFunctionRulePatchSchema,
      Type.Object({ ruleType: Type.Literal('http/google-cloud-function') }),
    ]),
    Type.Intersect([
      AwsLambdaRulePatchSchema,
      Type.Object({ ruleType: Type.Literal('aws/lambda') }),
    ]),
    Type.Intersect([
      AwsKinesisRulePatchSchema,
      Type.Object({ ruleType: Type.Literal('aws/kinesis') }),
    ]),
    Type.Intersect([AwsSqsRulePatchSchema, Type.Object({ ruleType: Type.Literal('aws/sqs') })]),
    Type.Intersect([AmqpRulePatchSchema, Type.Object({ ruleType: Type.Literal('amqp') })]),
    Type.Intersect([
      AmqpExternalRulePatchSchema,
      Type.Object({ ruleType: Type.Literal('amqp/external') }),
    ]),
  ],
  { ref: 'rule_patch' },
)

export type RulePatch = Static<typeof RulePatchSchema>

export const ZapierRulePostSchema = Type.Object(
  {
    requestMode: Type.Union([Type.Literal('single'), Type.Literal('batch')], {
      description:
        'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
      examples: ['single'],
    }),
    ruleType: Type.Literal('http/zapier', {
      description:
        'The type of rule. In this case Zapier. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      }),
    ),
    target: Type.Object(
      {
        headers: Type.Optional(
          Type.Array(
            Type.Object({
              name: Type.Optional(Type.String({ description: 'The name of the header.' })),
              value: Type.Optional(Type.String({ description: 'The value of the header.' })),
            }),
            {
              description:
                "If you have additional information to send, you'll need to include the relevant headers.",
            },
          ),
        ),
        signingKeyId: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
            }),
            Type.Null(),
          ]),
        ),
        url: Type.String(),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'zapier_rule_post', additionalProperties: false },
)

export type ZapierRulePost = Static<typeof ZapierRulePostSchema>

export const UnsupportedRuleResponseSchema = Type.Object(
  {
    _links: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    appId: Type.Optional(
      Type.String({ description: 'The Ably application ID.', examples: ['28GY6a'] }),
    ),
    created: Type.Optional(
      Type.Number({
        description: 'Unix timestamp representing the date and time of creation of the rule.',
        examples: [1602844091815],
      }),
    ),
    id: Type.Optional(Type.String({ description: 'The rule ID.', examples: ['83IzAB'] })),
    modified: Type.Optional(
      Type.Number({
        description:
          'Unix timestamp representing the date and time of last modification of the rule.',
        examples: [1614679682091],
      }),
    ),
    requestMode: Type.Union([Type.Literal('single'), Type.Literal('batch')], {
      description:
        'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
      examples: ['single'],
    }),
    ruleType: Type.Literal('unsupported', {
      description: 'This rule type is currently unsupported.',
    }),
    source: RuleSourceSchema,
    status: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      }),
    ),
    target: Type.Object({ url: Type.String() }, { additionalProperties: false }),
    version: Type.Optional(
      Type.String({
        description:
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
      }),
    ),
  },
  { ref: 'unsupported_rule_response', additionalProperties: false },
)

export type UnsupportedRuleResponse = Static<typeof UnsupportedRuleResponseSchema>

export const RulePostSchema = Type.Union(
  [
    Type.Intersect([HttpRulePostSchema, Type.Object({ ruleType: Type.Literal('http') })]),
    Type.Intersect([IftttRulePostSchema, Type.Object({ ruleType: Type.Literal('http/ifttt') })]),
    Type.Intersect([ZapierRulePostSchema, Type.Object({ ruleType: Type.Literal('http/zapier') })]),
    Type.Intersect([
      CloudflareWorkerRulePostSchema,
      Type.Object({ ruleType: Type.Literal('http/cloudflare-worker') }),
    ]),
    Type.Intersect([
      AzureFunctionRulePostSchema,
      Type.Object({ ruleType: Type.Literal('http/azure-function') }),
    ]),
    Type.Intersect([
      GoogleCloudFunctionRulePostSchema,
      Type.Object({ ruleType: Type.Literal('http/google-cloud-function') }),
    ]),
    Type.Intersect([
      AwsLambdaRulePostSchema,
      Type.Object({ ruleType: Type.Literal('aws/lambda') }),
    ]),
    Type.Intersect([
      AwsKinesisRulePostSchema,
      Type.Object({ ruleType: Type.Literal('aws/kinesis') }),
    ]),
    Type.Intersect([AwsSqsRulePostSchema, Type.Object({ ruleType: Type.Literal('aws/sqs') })]),
    Type.Intersect([AmqpRulePostSchema, Type.Object({ ruleType: Type.Literal('amqp') })]),
    Type.Intersect([
      AmqpExternalRulePostSchema,
      Type.Object({ ruleType: Type.Literal('amqp/external') }),
    ]),
    Type.Intersect([
      UnsupportedRuleResponseSchema,
      Type.Object({ ruleType: Type.Literal('unsupported') }),
    ]),
  ],
  { ref: 'rule_post' },
)

export type RulePost = Static<typeof RulePostSchema>

export const ZapierRuleResponseSchema = Type.Object(
  {
    _links: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    appId: Type.Optional(
      Type.String({ description: 'The Ably application ID.', examples: ['28GY6a'] }),
    ),
    created: Type.Optional(
      Type.Number({
        description: 'Unix timestamp representing the date and time of creation of the rule.',
        examples: [1602844091815],
      }),
    ),
    id: Type.Optional(Type.String({ description: 'The rule ID.', examples: ['83IzAB'] })),
    modified: Type.Optional(
      Type.Number({
        description:
          'Unix timestamp representing the date and time of last modification of the rule.',
        examples: [1614679682091],
      }),
    ),
    requestMode: Type.Union([Type.Literal('single'), Type.Literal('batch')], {
      description:
        'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
      examples: ['single'],
    }),
    ruleType: Type.Literal('http/zapier', {
      description:
        'The type of rule. In this case Zapier. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      }),
    ),
    target: Type.Object(
      {
        headers: Type.Optional(
          Type.Array(
            Type.Object({
              name: Type.Optional(Type.String({ description: 'The name of the header.' })),
              value: Type.Optional(Type.String({ description: 'The value of the header.' })),
            }),
            {
              description:
                "If you have additional information to send, you'll need to include the relevant headers.",
            },
          ),
        ),
        signingKeyId: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
            }),
            Type.Null(),
          ]),
        ),
        url: Type.String(),
      },
      { additionalProperties: false },
    ),
    version: Type.Optional(
      Type.String({
        description:
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
      }),
    ),
  },
  { ref: 'zapier_rule_response', additionalProperties: false },
)

export type ZapierRuleResponse = Static<typeof ZapierRuleResponseSchema>

export const RuleResponseSchema = Type.Union(
  [
    Type.Intersect([HttpRuleResponseSchema, Type.Object({ ruleType: Type.Literal('http') })]),
    Type.Intersect([
      IftttRuleResponseSchema,
      Type.Object({ ruleType: Type.Literal('http/ifttt') }),
    ]),
    Type.Intersect([
      ZapierRuleResponseSchema,
      Type.Object({ ruleType: Type.Literal('http/zapier') }),
    ]),
    Type.Intersect([
      CloudflareWorkerRuleResponseSchema,
      Type.Object({ ruleType: Type.Literal('http/cloudflare-worker') }),
    ]),
    Type.Intersect([
      AzureFunctionRuleResponseSchema,
      Type.Object({ ruleType: Type.Literal('http/azure-function') }),
    ]),
    Type.Intersect([
      GoogleCloudFunctionRuleResponseSchema,
      Type.Object({ ruleType: Type.Literal('http/google-cloud-function') }),
    ]),
    Type.Intersect([
      AwsLambdaRuleResponseSchema,
      Type.Object({ ruleType: Type.Literal('aws/lambda') }),
    ]),
    Type.Intersect([
      AwsKinesisRuleResponseSchema,
      Type.Object({ ruleType: Type.Literal('aws/kinesis') }),
    ]),
    Type.Intersect([AwsSqsRuleResponseSchema, Type.Object({ ruleType: Type.Literal('aws/sqs') })]),
    Type.Intersect([AmqpRuleResponseSchema, Type.Object({ ruleType: Type.Literal('amqp') })]),
    Type.Intersect([
      AmqpExternalRuleResponseSchema,
      Type.Object({ ruleType: Type.Literal('amqp/external') }),
    ]),
  ],
  { ref: 'rule_response' },
)

export type RuleResponse = Static<typeof RuleResponseSchema>

export const RuleSourcePatchSchema = Type.Object(
  {
    channelFilter: Type.Optional(
      Type.String({
        description:
          'This field allows you to filter your rule based on a regular expression that is matched against the complete channel name. Leave this empty if you want the rule to apply to all channels.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('channel.message'),
          Type.Literal('channel.presence'),
          Type.Literal('channel.lifecycle'),
          Type.Literal('channel.occupancy'),
        ],
        {
          description:
            'The type `channel.message` delivers all messages published on a channel. The type `channel.presence` delivers all enter, update and leave events for members present on a channel. The type `channel.lifecycle` events for this rule type are currently not supported. Get in touch (https://ably.com/contact) if you need this feature. The type `channel.occupancy` delivers all occupancy events for the channel.',
        },
      ),
    ),
  },
  { ref: 'rule_source_patch', additionalProperties: false },
)

export type RuleSourcePatch = Static<typeof RuleSourcePatchSchema>

export const BearerAuthSecurityScheme = {
  description:
    'Control API uses bearer authentication. You need to generate an access token for use with this API. More details can be found in the <a href="https://ably.com/documentation/control-api/#authentication">Ably documentation</a>.',
  scheme: 'bearer',
  type: 'http',
}
