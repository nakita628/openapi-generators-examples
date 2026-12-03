import { t } from 'elysia'

export const RuleSourceSchema = t.Object(
  {
    channelFilter: t.String({
      description:
        'This field allows you to filter your rule based on a regular expression that is matched against the complete channel name. Leave this empty if you want the rule to apply to all channels.',
    }),
    type: t.UnionEnum(
      ['channel.message', 'channel.presence', 'channel.lifecycle', 'channel.occupancy'],
      {
        example: 'channel.message',
        description:
          'The type `channel.message` delivers all messages published on a channel. The type `channel.presence` delivers all enter, update and leave events for members present on a channel. The type `channel.lifecycle` events for this rule type are currently not supported. Get in touch (https://ably.com/contact) if you need this feature. The type `channel.occupancy` delivers all occupancy events for the channel.',
        default: undefined,
      },
    ),
  },
  { additionalProperties: false },
)

export const AmqpExternalRulePatchSchema = t.Object(
  {
    requestMode: t.Optional(
      t.Literal('single', {
        example: 'single',
        description:
          'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
      }),
    ),
    ruleType: t.Optional(
      t.Literal('amqp/external', {
        description:
          'The type of rule. In this case AMQP external (using Firehose). See the <a href="https://ably.com/documentation/general/firehose">Ably documentation</a> for further information.',
      }),
    ),
    source: t.Optional(RuleSourceSchema),
    status: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], {
        example: 'enabled',
        description: 'The status of the rule. Rules can be enabled or disabled.',
        default: undefined,
      }),
    ),
    target: t.Optional(
      t.Object(
        {
          enveloped: t.Optional(
            t.Union([
              t.Boolean({
                description:
                  'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
              }),
              t.Null(),
            ]),
          ),
          format: t.Optional(t.String()),
          headers: t.Optional(
            t.Array(
              t.Object({
                name: t.Optional(t.String({ description: 'The name of the header.' })),
                value: t.Optional(t.String({ description: 'The value of the header.' })),
              }),
              {
                description:
                  "If you have additional information to send, you'll need to include the relevant headers.",
              },
            ),
          ),
          mandatoryRoute: t.Optional(
            t.Boolean({
              description:
                'Reject delivery of the message if the route does not exist, otherwise fail silently.',
            }),
          ),
          messageTtl: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'You can optionally override the default TTL on a queue and specify a TTL in minutes for messages to be persisted. It is unusual to change the default TTL, so if this field is left empty, the default TTL for the queue will be used.',
            }),
          ),
          persistentMessages: t.Optional(
            t.Boolean({
              description:
                'Marks the message as persistent, instructing the broker to write it to disk if it is in a durable queue.',
            }),
          ),
          routingKey: t.Optional(
            t.String({
              description:
                'The AMQP routing key. See this <a href="https://knowledge.ably.com/what-is-the-format-of-the-routingkey-for-an-amqp-or-kinesis-reactor-rule">Ably knowledge base article</a> for details.',
            }),
          ),
          url: t.Optional(t.String()),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { additionalProperties: false },
)

export const AmqpExternalRulePostSchema = t.Object(
  {
    requestMode: t.Literal('single', {
      example: 'single',
      description:
        'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
    }),
    ruleType: t.Literal('amqp/external', {
      description:
        'The type of rule. In this case AMQP external (using Firehose). See the <a href="https://ably.com/documentation/general/firehose">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    target: t.Object(
      {
        enveloped: t.Optional(
          t.Union([
            t.Boolean({
              description:
                'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
            }),
            t.Null(),
          ]),
        ),
        format: t.Optional(t.String()),
        headers: t.Optional(
          t.Array(
            t.Object({
              name: t.Optional(t.String({ description: 'The name of the header.' })),
              value: t.Optional(t.String({ description: 'The value of the header.' })),
            }),
            {
              description:
                "If you have additional information to send, you'll need to include the relevant headers.",
            },
          ),
        ),
        mandatoryRoute: t.Boolean({
          description:
            'Reject delivery of the message if the route does not exist, otherwise fail silently.',
        }),
        messageTtl: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              'You can optionally override the default TTL on a queue and specify a TTL in minutes for messages to be persisted. It is unusual to change the default TTL, so if this field is left empty, the default TTL for the queue will be used.',
          }),
        ),
        persistentMessages: t.Boolean({
          description:
            'Marks the message as persistent, instructing the broker to write it to disk if it is in a durable queue.',
        }),
        routingKey: t.String({
          description:
            'The AMQP routing key. See this <a href="https://knowledge.ably.com/what-is-the-format-of-the-routingkey-for-an-amqp-or-kinesis-reactor-rule">Ably knowledge base article</a> for details.',
        }),
        url: t.String(),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const AmqpExternalRuleResponseSchema = t.Object(
  {
    _links: t.Optional(t.Union([t.Object({}), t.Null()])),
    appId: t.Optional(t.String({ example: '28GY6a', description: 'The Ably application ID.' })),
    created: t.Optional(
      t.Number({
        example: 1602844091815,
        description: 'Unix timestamp representing the date and time of creation of the rule.',
      }),
    ),
    id: t.Optional(t.String({ example: '83IzAB', description: 'The rule ID.' })),
    modified: t.Optional(
      t.Number({
        example: 1614679682091,
        description:
          'Unix timestamp representing the date and time of last modification of the rule.',
      }),
    ),
    requestMode: t.Literal('single', {
      example: 'single',
      description:
        'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
    }),
    ruleType: t.Literal('amqp/external', {
      description:
        'The type of rule. In this case AMQP external (using Firehose). See the <a href="https://ably.com/documentation/general/firehose">Ably documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], {
        example: 'enabled',
        description: 'The status of the rule. Rules can be enabled or disabled.',
        default: undefined,
      }),
    ),
    target: t.Object(
      {
        enveloped: t.Optional(
          t.Union([
            t.Boolean({
              description:
                'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
            }),
            t.Null(),
          ]),
        ),
        format: t.Optional(t.String()),
        headers: t.Optional(
          t.Array(
            t.Object({
              name: t.Optional(t.String({ description: 'The name of the header.' })),
              value: t.Optional(t.String({ description: 'The value of the header.' })),
            }),
            {
              description:
                "If you have additional information to send, you'll need to include the relevant headers.",
            },
          ),
        ),
        mandatoryRoute: t.Boolean({
          description:
            'Reject delivery of the message if the route does not exist, otherwise fail silently.',
        }),
        messageTtl: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              'You can optionally override the default TTL on a queue and specify a TTL in minutes for messages to be persisted. It is unusual to change the default TTL, so if this field is left empty, the default TTL for the queue will be used.',
          }),
        ),
        persistentMessages: t.Boolean({
          description:
            'Marks the message as persistent, instructing the broker to write it to disk if it is in a durable queue.',
        }),
        routingKey: t.String({
          description:
            'The AMQP routing key. See this <a href="https://knowledge.ably.com/what-is-the-format-of-the-routingkey-for-an-amqp-or-kinesis-reactor-rule">Ably knowledge base article</a> for details.',
        }),
        url: t.String(),
      },
      { additionalProperties: false },
    ),
    version: t.Optional(
      t.String({
        description:
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const AmqpRulePatchSchema = t.Object(
  {
    requestMode: t.Optional(
      t.Literal('single', {
        example: 'single',
        description:
          'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
      }),
    ),
    ruleType: t.Optional(
      t.Literal('amqp', {
        description:
          'The type of rule. In this case AMQP. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      }),
    ),
    source: t.Optional(RuleSourceSchema),
    status: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], {
        example: 'enabled',
        description: 'The status of the rule. Rules can be enabled or disabled.',
        default: undefined,
      }),
    ),
    target: t.Optional(
      t.Object(
        {
          enveloped: t.Optional(
            t.Union([
              t.Boolean({
                description:
                  'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
              }),
              t.Null(),
            ]),
          ),
          format: t.Optional(t.String()),
          headers: t.Optional(
            t.Array(
              t.Object({
                name: t.Optional(t.String({ description: 'The name of the header.' })),
                value: t.Optional(t.String({ description: 'The value of the header.' })),
              }),
              {
                description:
                  "If you have additional information to send, you'll need to include the relevant headers.",
              },
            ),
          ),
          queueId: t.Optional(t.String()),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { additionalProperties: false },
)

export const AmqpRulePostSchema = t.Object(
  {
    requestMode: t.Literal('single', {
      example: 'single',
      description:
        'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
    }),
    ruleType: t.Literal('amqp', {
      description:
        'The type of rule. In this case AMQP. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], {
        example: 'enabled',
        description: 'The status of the rule. Rules can be enabled or disabled.',
        default: undefined,
      }),
    ),
    target: t.Object(
      {
        enveloped: t.Optional(
          t.Union([
            t.Boolean({
              description:
                'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
            }),
            t.Null(),
          ]),
        ),
        format: t.Optional(t.String()),
        headers: t.Optional(
          t.Array(
            t.Object({
              name: t.Optional(t.String({ description: 'The name of the header.' })),
              value: t.Optional(t.String({ description: 'The value of the header.' })),
            }),
            {
              description:
                "If you have additional information to send, you'll need to include the relevant headers.",
            },
          ),
        ),
        queueId: t.String(),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const AmqpRuleResponseSchema = t.Object(
  {
    _links: t.Optional(t.Union([t.Object({}), t.Null()])),
    appId: t.Optional(t.String({ example: '28GY6a', description: 'The Ably application ID.' })),
    created: t.Optional(
      t.Number({
        example: 1602844091815,
        description: 'Unix timestamp representing the date and time of creation of the rule.',
      }),
    ),
    id: t.Optional(t.String({ example: '83IzAB', description: 'The rule ID.' })),
    modified: t.Optional(
      t.Number({
        example: 1614679682091,
        description:
          'Unix timestamp representing the date and time of last modification of the rule.',
      }),
    ),
    requestMode: t.Literal('single', {
      example: 'single',
      description:
        'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
    }),
    ruleType: t.Literal('amqp', {
      description:
        'The type of rule. In this case AMQP. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], {
        example: 'enabled',
        description: 'The status of the rule. Rules can be enabled or disabled.',
        default: undefined,
      }),
    ),
    target: t.Object(
      {
        enveloped: t.Optional(
          t.Union([
            t.Boolean({
              description:
                'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
            }),
            t.Null(),
          ]),
        ),
        format: t.Optional(t.String()),
        headers: t.Optional(
          t.Array(
            t.Object({
              name: t.Optional(t.String({ description: 'The name of the header.' })),
              value: t.Optional(t.String({ description: 'The value of the header.' })),
            }),
            {
              description:
                "If you have additional information to send, you'll need to include the relevant headers.",
            },
          ),
        ),
        queueId: t.String(),
      },
      { additionalProperties: false },
    ),
    version: t.Optional(
      t.String({
        description:
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const AppPatchSchema = t.Object(
  {
    apnsCertificate: t.Optional(
      t.Union([
        t.String({ description: 'The Apple Push Notification service certificate.' }),
        t.Null(),
      ]),
    ),
    apnsPrivateKey: t.Optional(
      t.Union([
        t.String({ description: 'The Apple Push Notification service private key.' }),
        t.Null(),
      ]),
    ),
    apnsUseSandboxEndpoint: t.Optional(
      t.Union([
        t.Boolean({ description: 'The Apple Push Notification service sandbox endpoint.' }),
        t.Null(),
      ]),
    ),
    fcmKey: t.Optional(
      t.Union([
        t.String({ example: false, description: 'The Firebase Cloud Messaging key.' }),
        t.Null(),
      ]),
    ),
    name: t.Optional(
      t.String({
        example: 'My App',
        description: 'The name of the application for your reference only.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], {
        example: 'enabled',
        description:
          'The status of the application. Can be `enabled` or `disabled`. Enabled means available to accept inbound connections and all services are available.',
        default: undefined,
      }),
    ),
    tlsOnly: t.Optional(
      t.Union([
        t.Boolean({ example: true, description: 'Enforce TLS for all connections.' }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const AppPkcs12Schema = t.Object(
  {
    p12File: t.File({ description: "The `.p12` file containing the app's APNs information." }),
    p12Pass: t.String({ description: 'The password for the corresponding `.p12` file.' }),
  },
  { additionalProperties: false },
)

export const AppPostSchema = t.Object(
  {
    apnsCertificate: t.Optional(
      t.Union([
        t.String({ description: 'The Apple Push Notification service certificate.' }),
        t.Null(),
      ]),
    ),
    apnsPrivateKey: t.Optional(
      t.Union([
        t.String({ description: 'The Apple Push Notification service private key.' }),
        t.Null(),
      ]),
    ),
    apnsUseSandboxEndpoint: t.Optional(
      t.Union([
        t.Boolean({ description: 'The Apple Push Notification service sandbox endpoint.' }),
        t.Null(),
      ]),
    ),
    fcmKey: t.Optional(
      t.Union([
        t.String({ example: false, description: 'The Firebase Cloud Messaging key.' }),
        t.Null(),
      ]),
    ),
    name: t.String({
      example: 'My App',
      description: 'The name of the application for your reference only.',
    }),
    status: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], {
        example: 'enabled',
        description:
          'The status of the application. Can be `enabled` or `disabled`. Enabled means available to accept inbound connections and all services are available.',
        default: undefined,
      }),
    ),
    tlsOnly: t.Optional(
      t.Union([
        t.Boolean({ example: true, description: 'Enforce TLS for all connections.' }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const AppResponseSchema = t.Object(
  {
    _links: t.Optional(
      t.Union([
        t.Object({}, { description: 'A link self-referencing the app that has been created.' }),
        t.Null(),
      ]),
    ),
    accountId: t.Optional(
      t.String({ example: 'WgRpOB', description: 'The ID of your Ably account.' }),
    ),
    apnsUseSandboxEndpoint: t.Optional(
      t.Union([
        t.Boolean({ example: false, description: 'Apple Push Notification service endpoint.' }),
        t.Null(),
      ]),
    ),
    id: t.Optional(t.String({ example: '28AB6x', description: 'The application ID.' })),
    name: t.Optional(t.String({ example: 'Default', description: 'The application name.' })),
    status: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], {
        example: 'enabled',
        description:
          'The application status. Disabled applications will not accept new connections and will return an error to all clients.',
        default: undefined,
      }),
    ),
    tlsOnly: t.Optional(
      t.Union([
        t.Boolean({
          example: true,
          description:
            'Enforce TLS for all connections. This setting overrides any channel setting.',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const AwsAccessKeysSchema = t.Object(
  {
    accessKeyId: t.String({
      description:
        'The AWS key ID for the AWS IAM user. See this <a href="https://knowledge.ably.com/authentication-for-reactor-rules-for-aws-reactor-events-for-lambda-functions-reactor-firehose-for-aws-sqs-and-kinesis">Ably knowledge base article</a> for details.',
    }),
    authenticationMode: t.Optional(
      t.Literal('credentials', {
        description: 'Authentication method is using AWS credentials (AWS key ID and secret key).',
      }),
    ),
    secretAccessKey: t.String({
      description:
        'The AWS secret key for the AWS IAM user. See this <a href="https://knowledge.ably.com/authentication-for-reactor-rules-for-aws-reactor-events-for-lambda-functions-reactor-firehose-for-aws-sqs-and-kinesis">Ably knowledge base article</a> for details.',
    }),
  },
  { additionalProperties: false },
)

export const AwsAccessKeysResponseSchema = t.Object(
  {
    accessKeyId: t.Optional(
      t.String({
        description:
          'The AWS key ID for the AWS IAM user. See this <a href="https://knowledge.ably.com/authentication-for-reactor-rules-for-aws-reactor-events-for-lambda-functions-reactor-firehose-for-aws-sqs-and-kinesis">Ably knowledge base article</a> for details.',
      }),
    ),
    authenticationMode: t.Optional(
      t.Literal('credentials', {
        description: 'Authentication method is using AWS credentials (AWS key ID and secret key).',
      }),
    ),
  },
  { additionalProperties: false },
)

export const AwsAssumeRoleSchema = t.Object(
  {
    assumeRoleArn: t.String({
      description:
        'If you are using the "ARN of an assumable role" authentication method, this is your Assume Role ARN. See this <a href="https://knowledge.ably.com/authentication-for-reactor-rules-for-aws-reactor-events-for-lambda-functions-reactor-firehose-for-aws-sqs-and-kinesis">Ably knowledge base article</a> for details.',
    }),
    authenticationMode: t.Optional(
      t.Literal('assumeRole', {
        description:
          'Authentication method is using the ARN of an assumable role. See this <a href="https://knowledge.ably.com/authentication-for-reactor-rules-for-aws-reactor-events-for-lambda-functions-reactor-firehose-for-aws-sqs-and-kinesis">Ably knowledge base article</a> for details.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const AwsKinesisRulePatchSchema = t.Object(
  {
    requestMode: t.Optional(
      t.Literal('single', {
        example: 'single',
        description:
          'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
      }),
    ),
    ruleType: t.Optional(
      t.Literal('aws/kinesis', {
        description:
          'The type of rule. In this case AWS Kinesis. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      }),
    ),
    source: t.Optional(RuleSourceSchema),
    status: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], {
        example: 'enabled',
        description: 'The status of the rule. Rules can be enabled or disabled.',
        default: undefined,
      }),
    ),
    target: t.Optional(
      t.Object(
        {
          authentication: t.Optional(t.Union([AwsAccessKeysSchema, AwsAssumeRoleSchema])),
          enveloped: t.Optional(
            t.Union([
              t.Boolean({
                description:
                  'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
              }),
              t.Null(),
            ]),
          ),
          format: t.Optional(
            t.Literal('json', { description: 'JSON provides a text-based encoding.' }),
          ),
          partitionKey: t.Optional(
            t.String({
              description:
                'The AWS Kinesis partition key. See this <a href="https://knowledge.ably.com/what-is-the-format-of-the-routingkey-for-an-amqp-or-kinesis-reactor-rule">Ably knowledge base article</a> for details.',
            }),
          ),
          region: t.Optional(
            t.String({
              example: 'us-west-1',
              description:
                'The region is which AWS Kinesis is hosted. See the <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#lambda_region">AWS documentation</a> for more detail.',
            }),
          ),
          streamName: t.Optional(t.String({ description: 'The name of your AWS Kinesis Stream.' })),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { additionalProperties: false },
)

export const AwsKinesisRulePostSchema = t.Object(
  {
    requestMode: t.Literal('single', {
      example: 'single',
      description:
        'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
    }),
    ruleType: t.Literal('aws/kinesis', {
      description:
        'The type of rule. In this case AWS Kinesis. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], {
        example: 'enabled',
        description: 'The status of the rule. Rules can be enabled or disabled.',
        default: undefined,
      }),
    ),
    target: t.Object(
      {
        authentication: t.Union([AwsAccessKeysSchema, AwsAssumeRoleSchema]),
        enveloped: t.Optional(
          t.Union([
            t.Boolean({
              description:
                'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
            }),
            t.Null(),
          ]),
        ),
        format: t.Literal('json', { description: 'JSON provides a text-based encoding.' }),
        partitionKey: t.String({
          description:
            'The AWS Kinesis partition key. See this <a href="https://knowledge.ably.com/what-is-the-format-of-the-routingkey-for-an-amqp-or-kinesis-reactor-rule">Ably knowledge base article</a> for details.',
        }),
        region: t.String({
          example: 'us-west-1',
          description:
            'The region is which AWS Kinesis is hosted. See the <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#lambda_region">AWS documentation</a> for more detail.',
        }),
        streamName: t.String({ description: 'The name of your AWS Kinesis Stream.' }),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const AwsKinesisRuleResponseSchema = t.Object(
  {
    _links: t.Optional(t.Union([t.Object({}), t.Null()])),
    appId: t.Optional(t.String({ example: '28GY6a', description: 'The Ably application ID.' })),
    created: t.Optional(
      t.Number({
        example: 1602844091815,
        description: 'Unix timestamp representing the date and time of creation of the rule.',
      }),
    ),
    id: t.Optional(t.String({ example: '83IzAB', description: 'The rule ID.' })),
    modified: t.Optional(
      t.Number({
        example: 1614679682091,
        description:
          'Unix timestamp representing the date and time of last modification of the rule.',
      }),
    ),
    requestMode: t.Literal('single', {
      example: 'single',
      description:
        'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
    }),
    ruleType: t.Literal('aws/kinesis', {
      description:
        'The type of rule. In this case AWS Kinesis. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], {
        example: 'enabled',
        description: 'The status of the rule. Rules can be enabled or disabled.',
        default: undefined,
      }),
    ),
    target: t.Object(
      {
        authentication: t.Union([AwsAccessKeysResponseSchema, AwsAssumeRoleSchema]),
        enveloped: t.Optional(
          t.Union([
            t.Boolean({
              description:
                'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
            }),
            t.Null(),
          ]),
        ),
        format: t.Literal('json', { description: 'JSON provides a text-based encoding.' }),
        partitionKey: t.String({
          description:
            'The AWS Kinesis partition key. See this <a href="https://knowledge.ably.com/what-is-the-format-of-the-routingkey-for-an-amqp-or-kinesis-reactor-rule">Ably knowledge base article</a> for details.',
        }),
        region: t.String({
          example: 'us-west-1',
          description:
            'The region is which AWS Kinesis is hosted. See the <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#lambda_region">AWS documentation</a> for more detail.',
        }),
        streamName: t.String({ description: 'The name of your AWS Kinesis Stream.' }),
      },
      { additionalProperties: false },
    ),
    version: t.Optional(
      t.String({
        description:
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const AwsLambdaRulePatchSchema = t.Object(
  {
    requestMode: t.Literal('single', {
      example: 'single',
      description:
        'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
    }),
    ruleType: t.Literal('aws/lambda', {
      description:
        'The type of rule. In this case AWS Lambda. See the <a href="https://ably.com/integrations">Ably documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], {
        example: 'enabled',
        description: 'The status of the rule. Rules can be enabled or disabled.',
        default: undefined,
      }),
    ),
    target: t.Object(
      {
        authentication: t.Union([AwsAccessKeysSchema, AwsAssumeRoleSchema]),
        enveloped: t.Optional(
          t.Union([
            t.Boolean({
              description:
                'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
            }),
            t.Null(),
          ]),
        ),
        functionName: t.String({ description: 'The name of your AWS Lambda Function.' }),
        region: t.String({
          example: 'us-west-1',
          description:
            'The region is which your AWS Lambda Function is hosted. See the <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#lambda_region">AWS documentation</a> for more detail.',
        }),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const AwsLambdaRulePostSchema = t.Object(
  {
    requestMode: t.Literal('single', {
      example: 'single',
      description:
        'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
    }),
    ruleType: t.Literal('aws/lambda', {
      description:
        'The type of rule. In this case AWS Lambda. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], {
        example: 'enabled',
        description: 'The status of the rule. Rules can be enabled or disabled.',
        default: undefined,
      }),
    ),
    target: t.Object(
      {
        authentication: t.Union([AwsAccessKeysSchema, AwsAssumeRoleSchema]),
        enveloped: t.Optional(
          t.Union([
            t.Boolean({
              description:
                'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
            }),
            t.Null(),
          ]),
        ),
        functionName: t.String({ description: 'The name of your AWS Lambda Function.' }),
        region: t.String({
          example: 'us-west-1',
          description:
            'The region is which your AWS Lambda Function is hosted. See the <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#lambda_region">AWS documentation</a> for more detail.',
        }),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const AwsLambdaRuleResponseSchema = t.Object(
  {
    _links: t.Optional(t.Union([t.Object({}), t.Null()])),
    appId: t.Optional(t.String({ example: '28GY6a', description: 'The Ably application ID.' })),
    created: t.Optional(
      t.Number({
        example: 1602844091815,
        description: 'Unix timestamp representing the date and time of creation of the rule.',
      }),
    ),
    id: t.Optional(t.String({ example: '83IzAB', description: 'The rule ID.' })),
    modified: t.Optional(
      t.Number({
        example: 1614679682091,
        description:
          'Unix timestamp representing the date and time of last modification of the rule.',
      }),
    ),
    requestMode: t.Literal('single', {
      example: 'single',
      description:
        'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
    }),
    ruleType: t.Literal('aws/lambda', {
      description:
        'The type of rule. In this case AWS Lambda. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], {
        example: 'enabled',
        description: 'The status of the rule. Rules can be enabled or disabled.',
        default: undefined,
      }),
    ),
    target: t.Object(
      {
        authentication: t.Union([AwsAccessKeysResponseSchema, AwsAssumeRoleSchema]),
        enveloped: t.Optional(
          t.Union([
            t.Boolean({
              description:
                'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
            }),
            t.Null(),
          ]),
        ),
        format: t.Optional(t.String()),
        functionName: t.String({ description: 'The name of your AWS Lambda Function.' }),
        region: t.String({
          example: 'us-west-1',
          description:
            'The region is which your AWS Lambda Function is hosted. See the <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#lambda_region">AWS documentation</a> for more detail.',
        }),
      },
      { additionalProperties: false },
    ),
    version: t.Optional(
      t.String({
        description:
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const AwsSqsRulePatchSchema = t.Object(
  {
    requestMode: t.Optional(
      t.Literal('single', {
        example: 'single',
        description:
          'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
      }),
    ),
    ruleType: t.Optional(
      t.Literal('aws/sqs', {
        description:
          'The type of rule. In this case AWS SQS. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      }),
    ),
    source: t.Optional(RuleSourceSchema),
    status: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], {
        example: 'enabled',
        description: 'The status of the rule. Rules can be enabled or disabled.',
        default: undefined,
      }),
    ),
    target: t.Optional(
      t.Object(
        {
          authentication: t.Optional(t.Union([AwsAccessKeysSchema, AwsAssumeRoleSchema])),
          awsAccountId: t.Optional(t.String({ description: 'Your AWS account ID.' })),
          enveloped: t.Optional(
            t.Union([
              t.Boolean({
                description:
                  'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
              }),
              t.Null(),
            ]),
          ),
          format: t.Optional(t.String()),
          queueName: t.Optional(t.String({ description: 'The AWS SQS queue name.' })),
          region: t.Optional(
            t.String({
              example: 'us-west-1',
              description:
                'The region is which AWS SQS is hosted. See the <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#lambda_region">AWS documentation</a> for more detail.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { additionalProperties: false },
)

export const AwsSqsRulePostSchema = t.Object(
  {
    requestMode: t.Literal('single', {
      example: 'single',
      description:
        'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
    }),
    ruleType: t.Literal('aws/sqs', {
      description:
        'The type of rule. In this case AWS SQS. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], {
        example: 'enabled',
        description: 'The status of the rule. Rules can be enabled or disabled.',
        default: undefined,
      }),
    ),
    target: t.Object(
      {
        authentication: t.Union([AwsAccessKeysSchema, AwsAssumeRoleSchema]),
        awsAccountId: t.String({ description: 'Your AWS account ID.' }),
        enveloped: t.Optional(
          t.Union([
            t.Boolean({
              description:
                'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
            }),
            t.Null(),
          ]),
        ),
        format: t.Optional(t.String()),
        queueName: t.String({ description: 'The AWS SQS queue name.' }),
        region: t.String({
          example: 'us-west-1',
          description:
            'The region is which AWS SQS is hosted. See the <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#lambda_region">AWS documentation</a> for more detail.',
        }),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const AwsSqsRuleResponseSchema = t.Object(
  {
    _links: t.Optional(t.Union([t.Object({}), t.Null()])),
    appId: t.Optional(t.String({ example: '28GY6a', description: 'The Ably application ID.' })),
    created: t.Optional(
      t.Number({
        example: 1602844091815,
        description: 'Unix timestamp representing the date and time of creation of the rule.',
      }),
    ),
    id: t.Optional(t.String({ example: '83IzAB', description: 'The rule ID.' })),
    modified: t.Optional(
      t.Number({
        example: 1614679682091,
        description:
          'Unix timestamp representing the date and time of last modification of the rule.',
      }),
    ),
    requestMode: t.Literal('single', {
      example: 'single',
      description:
        'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
    }),
    ruleType: t.Literal('aws/sqs', {
      description:
        'The type of rule. In this case AWS SQS. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], {
        example: 'enabled',
        description: 'The status of the rule. Rules can be enabled or disabled.',
        default: undefined,
      }),
    ),
    target: t.Object(
      {
        authentication: t.Union([AwsAccessKeysResponseSchema, AwsAssumeRoleSchema]),
        awsAccountId: t.String({ description: 'Your AWS account ID.' }),
        enveloped: t.Optional(
          t.Union([
            t.Boolean({
              description:
                'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
            }),
            t.Null(),
          ]),
        ),
        format: t.Optional(t.String()),
        queueName: t.String({ description: 'The AWS SQS queue name.' }),
        region: t.String({
          example: 'us-west-1',
          description:
            'The region is which AWS SQS is hosted. See the <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#lambda_region">AWS documentation</a> for more detail.',
        }),
      },
      { additionalProperties: false },
    ),
    version: t.Optional(
      t.String({
        description:
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const AzureFunctionRulePatchSchema = t.Object(
  {
    requestMode: t.Optional(
      t.UnionEnum(['single', 'batch'], {
        example: 'single',
        description:
          'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
        default: undefined,
      }),
    ),
    ruleType: t.Optional(
      t.Literal('http/azure-function', {
        description:
          'The type of rule. In this case Microsoft Azure Function. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      }),
    ),
    source: t.Optional(RuleSourceSchema),
    status: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], {
        example: 'enabled',
        description: 'The status of the rule. Rules can be enabled or disabled.',
        default: undefined,
      }),
    ),
    target: t.Optional(
      t.Object(
        {
          azureAppId: t.Optional(
            t.String({
              example: 'd1e9f419-c438-6032b32df979',
              description:
                'The Microsoft Azure Application ID. You can find your Microsoft Azure Application ID as shown in this <a href="https://dev.applicationinsights.io/documentation/Authorization/API-key-and-App-ID">article</a>.',
            }),
          ),
          azureFunctionName: t.Optional(
            t.String({ description: 'The name of your Microsoft Azure Function.' }),
          ),
          enveloped: t.Optional(
            t.Union([
              t.Boolean({
                description:
                  'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
              }),
              t.Null(),
            ]),
          ),
          format: t.Optional(
            t.Literal('json', { description: 'JSON provides a text-based encoding.' }),
          ),
          headers: t.Optional(
            t.Array(
              t.Object({
                name: t.Optional(t.String({ description: 'The name of the header.' })),
                value: t.Optional(t.String({ description: 'The value of the header.' })),
              }),
              {
                description:
                  "If you have additional information to send, you'll need to include the relevant headers.",
              },
            ),
          ),
          signingKeyId: t.Optional(
            t.Union([
              t.String({
                description:
                  'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
              }),
              t.Null(),
            ]),
          ),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { additionalProperties: false },
)

export const AzureFunctionRulePostSchema = t.Object(
  {
    requestMode: t.UnionEnum(['single', 'batch'], {
      example: 'single',
      description:
        'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
      default: undefined,
    }),
    ruleType: t.Literal('http/azure-function', {
      description:
        'The type of rule. In this case Microsoft Azure Function. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], {
        example: 'enabled',
        description: 'The status of the rule. Rules can be enabled or disabled.',
        default: undefined,
      }),
    ),
    target: t.Object(
      {
        azureAppId: t.String({
          example: 'd1e9f419-c438-6032b32df979',
          description:
            'The Microsoft Azure Application ID. You can find your Microsoft Azure Application ID as shown in this <a href="https://dev.applicationinsights.io/documentation/Authorization/API-key-and-App-ID">article</a>.',
        }),
        azureFunctionName: t.String({ description: 'The name of your Microsoft Azure Function.' }),
        enveloped: t.Optional(
          t.Union([
            t.Boolean({
              description:
                'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
            }),
            t.Null(),
          ]),
        ),
        format: t.Optional(
          t.Literal('json', { description: 'JSON provides a text-based encoding.' }),
        ),
        headers: t.Optional(
          t.Array(
            t.Object({
              name: t.Optional(t.String({ description: 'The name of the header.' })),
              value: t.Optional(t.String({ description: 'The value of the header.' })),
            }),
            {
              description:
                "If you have additional information to send, you'll need to include the relevant headers.",
            },
          ),
        ),
        signingKeyId: t.Optional(
          t.Union([
            t.String({
              description:
                'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
            }),
            t.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const AzureFunctionRuleResponseSchema = t.Object(
  {
    _links: t.Optional(t.Union([t.Object({}), t.Null()])),
    appId: t.Optional(t.String({ example: '28GY6a', description: 'The Ably application ID.' })),
    created: t.Optional(
      t.Number({
        example: 1602844091815,
        description: 'Unix timestamp representing the date and time of creation of the rule.',
      }),
    ),
    id: t.Optional(t.String({ example: '83IzAB', description: 'The rule ID.' })),
    modified: t.Optional(
      t.Number({
        example: 1614679682091,
        description:
          'Unix timestamp representing the date and time of last modification of the rule.',
      }),
    ),
    requestMode: t.UnionEnum(['single', 'batch'], {
      example: 'single',
      description:
        'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
      default: undefined,
    }),
    ruleType: t.Literal('http/azure-function', {
      description:
        'The type of rule. In this case Microsoft Azure Function. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], {
        example: 'enabled',
        description: 'The status of the rule. Rules can be enabled or disabled.',
        default: undefined,
      }),
    ),
    target: t.Object(
      {
        azureAppId: t.String({
          example: 'd1e9f419-c438-6032b32df979',
          description:
            'The Microsoft Azure Application ID. You can find your Microsoft Azure Application ID as shown in this <a href="https://dev.applicationinsights.io/documentation/Authorization/API-key-and-App-ID">article</a>.',
        }),
        azureFunctionName: t.String({ description: 'The name of your Microsoft Azure Function.' }),
        enveloped: t.Optional(
          t.Union([
            t.Boolean({
              description:
                'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
            }),
            t.Null(),
          ]),
        ),
        format: t.Optional(
          t.Literal('json', { description: 'JSON provides a text-based encoding.' }),
        ),
        headers: t.Optional(
          t.Array(
            t.Object({
              name: t.Optional(t.String({ description: 'The name of the header.' })),
              value: t.Optional(t.String({ description: 'The value of the header.' })),
            }),
            {
              description:
                "If you have additional information to send, you'll need to include the relevant headers.",
            },
          ),
        ),
        signingKeyId: t.Optional(
          t.Union([
            t.String({
              description:
                'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
            }),
            t.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
    version: t.Optional(
      t.String({
        description:
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CloudflareWorkerRulePatchSchema = t.Object(
  {
    requestMode: t.Optional(
      t.UnionEnum(['single', 'batch'], {
        example: 'single',
        description:
          'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
        default: undefined,
      }),
    ),
    ruleType: t.Optional(
      t.Literal('http/cloudflare-worker', {
        description:
          'The type of rule. In this case Cloudflare Worker. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      }),
    ),
    source: t.Optional(RuleSourceSchema),
    status: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], {
        example: 'enabled',
        description: 'The status of the rule. Rules can be enabled or disabled.',
        default: undefined,
      }),
    ),
    target: t.Optional(
      t.Object(
        {
          headers: t.Optional(
            t.Array(
              t.Object({
                name: t.Optional(t.String({ description: 'The name of the header.' })),
                value: t.Optional(t.String({ description: 'The value of the header.' })),
              }),
              {
                description:
                  "If you have additional information to send, you'll need to include the relevant headers.",
              },
            ),
          ),
          signingKeyId: t.Optional(
            t.Union([
              t.String({
                description:
                  'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
              }),
              t.Null(),
            ]),
          ),
          url: t.Optional(t.String()),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { additionalProperties: false },
)

export const CloudflareWorkerRulePostSchema = t.Object(
  {
    requestMode: t.UnionEnum(['single', 'batch'], {
      example: 'single',
      description:
        'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
      default: undefined,
    }),
    ruleType: t.Literal('http/cloudflare-worker', {
      description:
        'The type of rule. In this case Cloudflare Worker. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], {
        example: 'enabled',
        description: 'The status of the rule. Rules can be enabled or disabled.',
        default: undefined,
      }),
    ),
    target: t.Object(
      {
        headers: t.Optional(
          t.Array(
            t.Object({
              name: t.Optional(t.String({ description: 'The name of the header.' })),
              value: t.Optional(t.String({ description: 'The value of the header.' })),
            }),
            {
              description:
                "If you have additional information to send, you'll need to include the relevant headers.",
            },
          ),
        ),
        signingKeyId: t.Optional(
          t.Union([
            t.String({
              description:
                'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
            }),
            t.Null(),
          ]),
        ),
        url: t.String(),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const CloudflareWorkerRuleResponseSchema = t.Object(
  {
    _links: t.Optional(t.Union([t.Object({}), t.Null()])),
    appId: t.Optional(t.String({ example: '28GY6a', description: 'The Ably application ID.' })),
    created: t.Optional(
      t.Number({
        example: 1602844091815,
        description: 'Unix timestamp representing the date and time of creation of the rule.',
      }),
    ),
    id: t.Optional(t.String({ example: '83IzAB', description: 'The rule ID.' })),
    modified: t.Optional(
      t.Number({
        example: 1614679682091,
        description:
          'Unix timestamp representing the date and time of last modification of the rule.',
      }),
    ),
    requestMode: t.UnionEnum(['single', 'batch'], {
      example: 'single',
      description:
        'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
      default: undefined,
    }),
    ruleType: t.Literal('http/cloudflare-worker', {
      example: 'http/cloudflare-worker',
      description:
        'The type of rule. In this case Cloudflare Worker. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], {
        example: 'enabled',
        description: 'The status of the rule. Rules can be enabled or disabled.',
        default: undefined,
      }),
    ),
    target: t.Object(
      {
        headers: t.Optional(
          t.Array(
            t.Object({
              name: t.Optional(t.String({ description: 'The name of the header.' })),
              value: t.Optional(t.String({ description: 'The value of the header.' })),
            }),
            {
              description:
                "If you have additional information to send, you'll need to include the relevant headers.",
            },
          ),
        ),
        signingKeyId: t.Optional(
          t.Union([
            t.String({
              description:
                'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
            }),
            t.Null(),
          ]),
        ),
        url: t.String(),
      },
      { additionalProperties: false },
    ),
    version: t.Optional(
      t.String({
        description:
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ErrorSchema = t.Object(
  {
    code: t.Integer({ maximum: 9007199254740991, description: 'The HTTP status code returned.' }),
    details: t.Optional(
      t.Union([
        t.Object({}, { description: 'Any additional details about the error message.' }),
        t.Null(),
      ]),
    ),
    href: t.String({ description: 'The URL to documentation about the error code.' }),
    message: t.String({ description: 'The error message.' }),
    statusCode: t.Integer({ maximum: 9007199254740991, description: 'The Ably error code.' }),
  },
  { additionalProperties: false },
)

export const GoogleCloudFunctionRulePatchSchema = t.Object(
  {
    requestMode: t.Optional(
      t.UnionEnum(['single', 'batch'], {
        example: 'single',
        description:
          'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
        default: undefined,
      }),
    ),
    ruleType: t.Optional(
      t.Literal('http/google-cloud-function', {
        description:
          'The type of rule. In this case Google Cloud Function. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      }),
    ),
    source: t.Optional(RuleSourceSchema),
    status: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], {
        example: 'enabled',
        description: 'The status of the rule. Rules can be enabled or disabled.',
        default: undefined,
      }),
    ),
    target: t.Optional(
      t.Object(
        {
          enveloped: t.Optional(
            t.Union([
              t.Boolean({
                description:
                  'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
              }),
              t.Null(),
            ]),
          ),
          format: t.Optional(
            t.Literal('json', { description: 'JSON provides a text-based encoding.' }),
          ),
          functionName: t.Optional(
            t.String({ description: 'The name of your Google Cloud Function.' }),
          ),
          headers: t.Optional(
            t.Array(
              t.Object({
                name: t.Optional(t.String({ description: 'The name of the header.' })),
                value: t.Optional(t.String({ description: 'The value of the header.' })),
              }),
              {
                description:
                  "If you have additional information to send, you'll need to include the relevant headers.",
              },
            ),
          ),
          projectId: t.Optional(
            t.String({
              description:
                'The project ID for your Google Cloud Project that was generated when you created your project.',
            }),
          ),
          region: t.Optional(
            t.String({
              example: 'us-west1',
              description:
                'The region in which your Google Cloud Function is hosted. See the <a href="https://cloud.google.com/compute/docs/regions-zones/">Google documentation</a> for more details.',
            }),
          ),
          signingKeyId: t.Optional(
            t.Union([
              t.String({
                description:
                  'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
              }),
              t.Null(),
            ]),
          ),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { additionalProperties: false },
)

export const GoogleCloudFunctionRulePostSchema = t.Object(
  {
    requestMode: t.UnionEnum(['single', 'batch'], {
      example: 'single',
      description:
        'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
      default: undefined,
    }),
    ruleType: t.Literal('http/google-cloud-function', {
      description:
        'The type of rule. In this case Google Cloud Function. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    target: t.Object(
      {
        enveloped: t.Optional(
          t.Union([
            t.Boolean({
              description:
                'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
            }),
            t.Null(),
          ]),
        ),
        format: t.Optional(
          t.Literal('json', { description: 'JSON provides a text-based encoding.' }),
        ),
        functionName: t.String({ description: 'The name of your Google Cloud Function.' }),
        headers: t.Optional(
          t.Array(
            t.Object({
              name: t.Optional(t.String({ description: 'The name of the header.' })),
              value: t.Optional(t.String({ description: 'The value of the header.' })),
            }),
            {
              description:
                "If you have additional information to send, you'll need to include the relevant headers.",
            },
          ),
        ),
        projectId: t.String({
          description:
            'The project ID for your Google Cloud Project that was generated when you created your project.',
        }),
        region: t.String({
          example: 'us-west1',
          description:
            'The region in which your Google Cloud Function is hosted. See the <a href="https://cloud.google.com/compute/docs/regions-zones/">Google documentation</a> for more details.',
        }),
        signingKeyId: t.Optional(
          t.Union([
            t.String({
              description:
                'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
            }),
            t.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const GoogleCloudFunctionRuleResponseSchema = t.Object(
  {
    _links: t.Optional(t.Union([t.Object({}), t.Null()])),
    appId: t.Optional(t.String({ example: '28GY6a', description: 'The Ably application ID.' })),
    created: t.Optional(
      t.Number({
        example: 1602844091815,
        description: 'Unix timestamp representing the date and time of creation of the rule.',
      }),
    ),
    id: t.Optional(t.String({ example: '83IzAB', description: 'The rule ID.' })),
    modified: t.Optional(
      t.Number({
        example: 1614679682091,
        description:
          'Unix timestamp representing the date and time of last modification of the rule.',
      }),
    ),
    requestMode: t.UnionEnum(['single', 'batch'], {
      example: 'single',
      description:
        'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
      default: undefined,
    }),
    ruleType: t.Literal('http/google-cloud-function', {
      description:
        'The type of rule. In this case Google Cloud Function. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], {
        example: 'enabled',
        description: 'The status of the rule. Rules can be enabled or disabled.',
        default: undefined,
      }),
    ),
    target: t.Object(
      {
        enveloped: t.Optional(
          t.Union([
            t.Boolean({
              description:
                'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
            }),
            t.Null(),
          ]),
        ),
        format: t.Optional(
          t.Literal('json', { description: 'JSON provides a text-based encoding.' }),
        ),
        functionName: t.String({ description: 'The name of your Google Cloud Function.' }),
        headers: t.Optional(
          t.Array(
            t.Object({
              name: t.Optional(t.String({ description: 'The name of the header.' })),
              value: t.Optional(t.String({ description: 'The value of the header.' })),
            }),
            {
              description:
                "If you have additional information to send, you'll need to include the relevant headers.",
            },
          ),
        ),
        projectId: t.String({
          description:
            'The project ID for your Google Cloud Project that was generated when you created your project.',
        }),
        region: t.String({
          example: 'us-west1',
          description:
            'The region in which your Google Cloud Function is hosted. See the <a href="https://cloud.google.com/compute/docs/regions-zones/">Google documentation</a> for more details.',
        }),
        signingKeyId: t.Optional(
          t.Union([
            t.String({
              description:
                'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
            }),
            t.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
    version: t.Optional(
      t.String({
        description:
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const HttpRulePatchSchema = t.Object(
  {
    requestMode: t.Optional(
      t.UnionEnum(['single', 'batch'], {
        example: 'single',
        description:
          'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
        default: undefined,
      }),
    ),
    ruleType: t.Optional(
      t.Literal('http', {
        description:
          'The type of rule. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      }),
    ),
    source: t.Optional(RuleSourceSchema),
    status: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], {
        example: 'enabled',
        description: 'The status of the rule. Rules can be enabled or disabled.',
        default: undefined,
      }),
    ),
    target: t.Optional(
      t.Object(
        {
          enveloped: t.Optional(
            t.Union([
              t.Boolean({
                description:
                  'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
              }),
              t.Null(),
            ]),
          ),
          format: t.Optional(
            t.UnionEnum(['json', 'msgpack'], {
              description:
                'JSON provides a simpler text-based encoding, whereas MsgPack provides a more efficient binary encoding.',
              default: undefined,
            }),
          ),
          headers: t.Optional(
            t.Array(
              t.Object({
                name: t.Optional(t.String({ description: 'The name of the header.' })),
                value: t.Optional(t.String({ description: 'The value of the header.' })),
              }),
              {
                description:
                  "If you have additional information to send, you'll need to include the relevant headers.",
              },
            ),
          ),
          signingKeyId: t.Optional(
            t.Union([
              t.String({
                description:
                  'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
              }),
              t.Null(),
            ]),
          ),
          url: t.Optional(t.String()),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { additionalProperties: false },
)

export const HttpRulePostSchema = t.Object(
  {
    requestMode: t.UnionEnum(['single', 'batch'], {
      example: 'single',
      description:
        'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
      default: undefined,
    }),
    ruleType: t.Literal('http', {
      description:
        'The type of rule. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], {
        example: 'enabled',
        description: 'The status of the rule. Rules can be enabled or disabled.',
        default: undefined,
      }),
    ),
    target: t.Object(
      {
        enveloped: t.Optional(
          t.Union([
            t.Boolean({
              description:
                'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
            }),
            t.Null(),
          ]),
        ),
        format: t.UnionEnum(['json', 'msgpack'], {
          description:
            'JSON provides a simpler text-based encoding, whereas MsgPack provides a more efficient binary encoding.',
          default: undefined,
        }),
        headers: t.Optional(
          t.Array(
            t.Object({
              name: t.Optional(t.String({ description: 'The name of the header.' })),
              value: t.Optional(t.String({ description: 'The value of the header.' })),
            }),
            {
              description:
                "If you have additional information to send, you'll need to include the relevant headers.",
            },
          ),
        ),
        signingKeyId: t.Optional(
          t.Union([
            t.String({
              description:
                'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
            }),
            t.Null(),
          ]),
        ),
        url: t.String({
          description: 'The URL of the endpoint that is invoked when events occur on Ably.',
        }),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const HttpRuleResponseSchema = t.Object(
  {
    _links: t.Optional(t.Union([t.Object({}), t.Null()])),
    appId: t.Optional(t.String({ example: '28GY6a', description: 'The Ably application ID.' })),
    created: t.Optional(
      t.Number({
        example: 1602844091815,
        description: 'Unix timestamp representing the date and time of creation of the rule.',
      }),
    ),
    id: t.Optional(t.String({ example: '83IzAB', description: 'The rule ID.' })),
    modified: t.Optional(
      t.Number({
        example: 1614679682091,
        description:
          'Unix timestamp representing the date and time of last modification of the rule.',
      }),
    ),
    requestMode: t.UnionEnum(['single', 'batch'], {
      example: 'single',
      description:
        'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
      default: undefined,
    }),
    ruleType: t.Literal('http', {
      description:
        'The type of rule. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], {
        example: 'enabled',
        description: 'The status of the rule. Rules can be enabled or disabled.',
        default: undefined,
      }),
    ),
    target: t.Object(
      {
        enveloped: t.Optional(
          t.Union([
            t.Boolean({
              description:
                'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
            }),
            t.Null(),
          ]),
        ),
        format: t.UnionEnum(['json', 'msgpack'], {
          description:
            'JSON provides a simpler text-based encoding, whereas MsgPack provides a more efficient binary encoding.',
          default: undefined,
        }),
        headers: t.Optional(
          t.Array(
            t.Object({
              name: t.Optional(t.String({ description: 'The name of the header.' })),
              value: t.Optional(t.String({ description: 'The value of the header.' })),
            }),
            {
              description:
                "If you have additional information to send, you'll need to include the relevant headers.",
            },
          ),
        ),
        signingKeyId: t.Optional(
          t.Union([
            t.String({
              description:
                'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
            }),
            t.Null(),
          ]),
        ),
        url: t.String(),
      },
      { additionalProperties: false },
    ),
    version: t.Optional(
      t.String({
        description:
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const IftttRulePatchSchema = t.Unknown()

export const IftttRulePostSchema = t.Object(
  {
    requestMode: t.Literal('single', {
      example: 'single',
      description:
        'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
    }),
    ruleType: t.Literal('http/ifttt', {
      description:
        'The type of rule. In this case IFTTT. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], {
        example: 'enabled',
        description: 'The status of the rule. Rules can be enabled or disabled.',
        default: undefined,
      }),
    ),
    target: t.Object(
      { eventName: t.String(), webhookKey: t.String() },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const IftttRuleResponseSchema = t.Object(
  {
    _links: t.Optional(t.Union([t.Object({}), t.Null()])),
    appId: t.Optional(t.String({ example: '28GY6a', description: 'The Ably application ID.' })),
    created: t.Optional(
      t.Number({
        example: 1602844091815,
        description: 'Unix timestamp representing the date and time of creation of the rule.',
      }),
    ),
    id: t.Optional(t.String({ example: '83IzAB', description: 'The rule ID.' })),
    modified: t.Optional(
      t.Number({
        example: 1614679682091,
        description:
          'Unix timestamp representing the date and time of last modification of the rule.',
      }),
    ),
    requestMode: t.Literal('single', {
      example: 'single',
      description:
        'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
    }),
    ruleType: t.Literal('http/ifttt', {
      description:
        'The type of rule. In this case IFTTT. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], {
        example: 'enabled',
        description: 'The status of the rule. Rules can be enabled or disabled.',
        default: undefined,
      }),
    ),
    target: t.Object(
      { eventName: t.String(), webhookKey: t.String() },
      { additionalProperties: false },
    ),
    version: t.Optional(
      t.String({
        description:
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const KeyPatchSchema = t.Object(
  {
    capabilities: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'publish',
            'subscribe',
            'history',
            'presence',
            'channel-metadata',
            'push-admin',
            'push-subscribe',
            'statistics',
          ],
          { default: undefined },
        ),
        {
          description:
            'The capabilities that this key has. More information on capabilities can be found in the <a href="https://ably.com/documentation/core-features/authentication#capabilities-explained">Ably documentation</a>.',
        },
      ),
    ),
    channels: t.Optional(
      t.String({ description: 'Specify the channels and queues that this key can be used with.' }),
    ),
    name: t.Optional(
      t.String({
        description: 'The name for your API key. This is a friendly name for your reference.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const KeyPostSchema = t.Object(
  {
    capabilities: t.Array(
      t.UnionEnum(
        [
          'publish',
          'subscribe',
          'history',
          'presence',
          'channel-metadata',
          'push-admin',
          'push-subscribe',
          'statistics',
        ],
        { default: undefined },
      ),
      {
        description:
          'The capabilities that this key has. More information on capabilities can be found in the <a href="https://ably.com/documentation/core-features/authentication#capabilities-explained">Ably documentation</a>.',
      },
    ),
    channels: t.String({
      description: 'Specify the channels and queues that this key can be used with.',
    }),
    name: t.String({
      description: 'The name for your API key. This is a friendly name for your reference.',
    }),
  },
  { additionalProperties: false },
)

export const KeyResponseSchema = t.Object(
  {
    appId: t.Optional(
      t.String({
        example: '28GY6a',
        description: 'The Ably application ID which this key is associated with.',
      }),
    ),
    capability: t.Optional(
      t.Record(
        t.String(),
        t.Array(
          t.UnionEnum(
            [
              'publish',
              'subscribe',
              'history',
              'presence',
              'channel-metadata',
              'push-admin',
              'push-subscribe',
              'statistics',
            ],
            { default: undefined },
          ),
        ),
        {
          description:
            'The capabilities that this key has. More information on capabilities can be found in the <a href="https://ably.com/documentation/core-features/authentication#capabilities-explained">Ably documentation</a>.',
        },
      ),
    ),
    created: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1602844091815,
        description: 'Unix timestamp representing the date and time of creation of the key.',
      }),
    ),
    id: t.Optional(t.String({ description: 'The key ID.' })),
    key: t.Optional(t.String({ description: 'The complete API key including API secret.' })),
    modified: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1614679682091,
        description:
          'Unix timestamp representing the date and time of the last modification of the key.',
      }),
    ),
    name: t.Optional(
      t.String({ description: 'The name of the application this key is associated with.' }),
    ),
  },
  { additionalProperties: false },
)

export const MeSchema = t.Object(
  {
    account: t.Optional(
      t.Object(
        {
          id: t.String({ example: 'VpWaOA', description: 'The account ID.' }),
          name: t.String({ example: 'Free account', description: 'The name of the account.' }),
        },
        { additionalProperties: false },
      ),
    ),
    token: t.Optional(
      t.Object(
        {
          capabilities: t.Array(t.String(), {
            example: [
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
            description:
              'An array containing the access capabilities associated with the access token.',
          }),
          id: t.Integer({
            maximum: 9007199254740991,
            example: 'C95837C9-184B-4CC2-8779-B769F960FADB',
            description: 'The token ID. This is a UUID.',
          }),
          name: t.String({ example: 'My Token', description: 'The friendly name for the token.' }),
        },
        { additionalProperties: false },
      ),
    ),
    user: t.Optional(
      t.Object(
        {
          email: t.String({
            description: 'Email address of the user associated with the account.',
          }),
          id: t.Integer({
            maximum: 9007199254740991,
            example: 'C95837C9-184B-4CC2-8779-B769F960FADB',
            description: 'The user ID associated with the account. This is a UUID.',
          }),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { additionalProperties: false },
)

export const NamespacePatchSchema = t.Object(
  {
    authenticated: t.Optional(
      t.Boolean({
        example: false,
        description:
          'If `true`, clients will not be permitted to use (including to attach, publish, or subscribe) any channels within this namespace unless they are identified, that is, authenticated using a client ID. See the <a href="https://knowledge.ably.com/authenticated-and-identified-clients">Ably knowledge base/a> for more details.',
        default: false,
      }),
    ),
    persistLast: t.Optional(
      t.Boolean({
        example: false,
        description:
          'If `true`, the last message published on a channel will be stored for 365 days. You can access the stored message only by using the channel rewind mechanism and attaching with rewind=1. Please note that for each message stored, an additional message is deducted from your monthly allocation.',
        default: false,
      }),
    ),
    persisted: t.Optional(
      t.Boolean({
        example: false,
        description:
          'If `true`, all messages on a channel will be stored for 24 hours. You can access stored messages via the History API. Please note that for each message stored, an additional message is deducted from your monthly allocation.',
        default: false,
      }),
    ),
    pushEnabled: t.Optional(
      t.Boolean({
        example: false,
        description:
          'If `true`, publishing messages with a push payload in the extras field is permitted and can trigger the delivery of a native push notification to registered devices for the channel.',
        default: false,
      }),
    ),
    tlsOnly: t.Optional(
      t.Boolean({
        example: false,
        description:
          'If `true`, only clients that are connected using TLS will be permitted to subscribe to any channels within this namespace.',
        default: false,
      }),
    ),
  },
  { additionalProperties: false },
)

export const NamespacePostSchema = t.Object(
  {
    authenticated: t.Optional(
      t.Boolean({
        example: false,
        description:
          'If `true`, clients will not be permitted to use (including to attach, publish, or subscribe) any channels within this namespace unless they are identified, that is, authenticated using a client ID. See the <a href="https://knowledge.ably.com/authenticated-and-identified-clients">Ably Knowledge base</a> for more details.',
        default: false,
      }),
    ),
    id: t.String({
      example: 'namespace',
      description:
        'The namespace or channel name that the channel rule will apply to. For example, if you specify `namespace` the namespace will be set to `namespace` and will match with channels `namespace:*` and `namespace`.',
    }),
    persistLast: t.Optional(
      t.Boolean({
        example: false,
        description:
          'If `true`, the last message published on a channel will be stored for 365 days. You can access the stored message only by using the channel rewind mechanism and attaching with rewind=1. Please note that for each message stored, an additional message is deducted from your monthly allocation.',
        default: false,
      }),
    ),
    persisted: t.Optional(
      t.Boolean({
        example: false,
        description:
          'If `true`, all messages on a channel will be stored for 24 hours. You can access stored messages via the History API. Please note that for each message stored, an additional message is deducted from your monthly allocation.',
        default: false,
      }),
    ),
    pushEnabled: t.Optional(
      t.Boolean({
        example: false,
        description:
          'If `true`, publishing messages with a push payload in the extras field is permitted and can trigger the delivery of a native push notification to registered devices for the channel.',
        default: false,
      }),
    ),
    tlsOnly: t.Optional(
      t.Boolean({
        example: false,
        description:
          'If `true`, only clients that are connected using TLS will be permitted to subscribe to any channels within this namespace.',
        default: false,
      }),
    ),
  },
  { additionalProperties: false },
)

export const NamespaceResponseSchema = t.Object(
  {
    authenticated: t.Optional(
      t.Boolean({
        example: false,
        description:
          'If `true`, clients will not be permitted to use (including to attach, publish, or subscribe) any channels within this namespace unless they are identified, that is, authenticated using a client ID. See the <a href="https://knowledge.ably.com/authenticated-and-identified-clients">Ably knowledge base</a> for more details.',
        default: false,
      }),
    ),
    created: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1602844091815,
        description: 'Unix timestamp representing the date and time of creation of the namespace.',
      }),
    ),
    id: t.Optional(
      t.String({
        example: 'namespace',
        description:
          'The namespace or channel name that the channel rule will apply to. For example, if you specify `namespace` the namespace will be set to `namespace` and will match with channels `namespace:*` and `namespace`.',
      }),
    ),
    modified: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1614679682091,
        description:
          'Unix timestamp representing the date and time of last modification of the namespace.',
      }),
    ),
    persistLast: t.Optional(
      t.Boolean({
        example: false,
        description:
          'If `true`, the last message published on a channel will be stored for 365 days. You can access the stored message only by using the channel rewind mechanism and attaching with rewind=1. Please note that for each message stored, an additional message is deducted from your monthly allocation.',
        default: false,
      }),
    ),
    persisted: t.Optional(
      t.Boolean({
        example: false,
        description:
          'If `true`, all messages on a channel will be stored for 24 hours. You can access stored messages via the History API. Please note that for each message stored, an additional message is deducted from your monthly allocation.',
        default: false,
      }),
    ),
    pushEnabled: t.Optional(
      t.Boolean({
        example: false,
        description:
          'If `true`, publishing messages with a push payload in the extras field is permitted and can trigger the delivery of a native push notification to registered devices for the channel.',
        default: false,
      }),
    ),
    tlsOnly: t.Optional(
      t.Boolean({
        example: false,
        description:
          'If `true`, only clients that are connected using TLS will be permitted to subscribe to any channels within this namespace.',
        default: false,
      }),
    ),
  },
  { additionalProperties: false },
)

export const QueueSchema = t.Object(
  {
    maxLength: t.Integer({
      maximum: 9007199254740991,
      example: 10000,
      description: 'Message limit in number of messages.',
    }),
    name: t.String({ example: 'My queue', description: 'A friendly name for your queue.' }),
    region: t.String({
      example: 'us-east-1-a',
      description:
        'The data center region. US East (Virginia) or EU West (Ireland). Values are `us-east-1-a` or `eu-west-1-a`.',
    }),
    ttl: t.Integer({ maximum: 9007199254740991, example: 60, description: 'TTL in minutes.' }),
  },
  { additionalProperties: false },
)

export const QueueResponseSchema = t.Object(
  {
    amqp: t.Optional(
      t.Object(
        {
          queueName: t.Optional(
            t.String({ example: '28AB6w:My queue', description: 'Name of the Ably queue.' }),
          ),
          uri: t.Optional(
            t.String({
              example: 'amqps://us-east-1-a-queue.ably.io:5671/shared',
              description: 'URI for the AMQP queue interface.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    appId: t.Optional(t.String({ example: '28AB6w', description: 'The Ably application ID.' })),
    deadletter: t.Optional(
      t.Boolean({
        example: false,
        description: 'A boolean that indicates whether this is a dead letter queue or not.',
      }),
    ),
    deadletterId: t.Optional(
      t.Union([t.String({ example: '28AB6w:us-east-1-a:deadletter' }), t.Null()]),
    ),
    id: t.Optional(
      t.String({ example: '28AB6w:us-east-1-a:My queue', description: 'The ID of the Ably queue' }),
    ),
    maxLength: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 10000,
        description: 'Message limit in number of messages.',
      }),
    ),
    messages: t.Optional(
      t.Object(
        {
          ready: t.Optional(
            t.Union([
              t.Integer({
                maximum: 9007199254740991,
                example: 0,
                description: 'The number of ready messages in the queue.',
              }),
              t.Null(),
            ]),
          ),
          total: t.Optional(
            t.Union([
              t.Integer({
                maximum: 9007199254740991,
                example: 0,
                description: 'The total number of messages in the queue.',
              }),
              t.Null(),
            ]),
          ),
          unacknowledged: t.Optional(
            t.Union([
              t.Integer({
                maximum: 9007199254740991,
                example: 0,
                description: 'The number of unacknowledged messages in the queue.',
              }),
              t.Null(),
            ]),
          ),
        },
        { additionalProperties: false, description: 'Details of messages in the queue.' },
      ),
    ),
    name: t.Optional(
      t.String({ example: 'My queue', description: 'The friendly name of the queue.' }),
    ),
    region: t.Optional(
      t.String({ example: 'eu-west-1-a', description: 'The data center region for the queue.' }),
    ),
    state: t.Optional(
      t.String({ example: 'Running', description: 'The current state of the queue.' }),
    ),
    stats: t.Optional(
      t.Object(
        {
          acknowledgementRate: t.Optional(
            t.Union([
              t.Number({
                description:
                  'The rate at which messages are acknowledged. Rate is messages per minute.',
              }),
              t.Null(),
            ]),
          ),
          deliveryRate: t.Optional(
            t.Union([
              t.Number({
                description:
                  'The rate at which messages are delivered from the queue. Rate is messages per minute.',
              }),
              t.Null(),
            ]),
          ),
          publishRate: t.Optional(
            t.Union([
              t.Number({
                description:
                  'The rate at which messages are published to the queue. Rate is messages per minute.',
              }),
              t.Null(),
            ]),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    stomp: t.Optional(
      t.Object(
        {
          destination: t.Optional(
            t.String({ example: '/amqp/queue/28AB6w:My queue', description: 'Destination queue.' }),
          ),
          host: t.Optional(
            t.String({ example: 'shared', description: 'The host type for the queue.' }),
          ),
          uri: t.Optional(
            t.String({
              example: 'stomp://us-east-1-a-queue.ably.io:61614',
              description: 'URI for the STOMP queue interface.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    ttl: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 60, description: 'TTL in minutes.' }),
    ),
  },
  { additionalProperties: false },
)

export const RuleAttributesSchema = t.Object(
  {
    appId: t.Optional(t.String({ example: '28GY6a', description: 'The Ably application ID.' })),
    created: t.Optional(
      t.Number({
        example: 1602844091815,
        description: 'Unix timestamp representing the date and time of creation of the rule.',
      }),
    ),
    id: t.Optional(t.String({ example: '83IzAB', description: 'The rule ID.' })),
    modified: t.Optional(
      t.Number({
        example: 1614679682091,
        description:
          'Unix timestamp representing the date and time of last modification of the rule.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], {
        example: 'enabled',
        description: 'The status of the rule. Rules can be enabled or disabled.',
        default: undefined,
      }),
    ),
    version: t.Optional(
      t.String({
        description:
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ZapierRulePatchSchema = t.Object(
  {
    requestMode: t.Optional(
      t.UnionEnum(['single', 'batch'], {
        example: 'single',
        description:
          'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
        default: undefined,
      }),
    ),
    ruleType: t.Optional(
      t.Literal('http/zapier', {
        description:
          'The type of rule. In this case Zapier. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      }),
    ),
    source: t.Optional(RuleSourceSchema),
    status: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], {
        example: 'enabled',
        description: 'The status of the rule. Rules can be enabled or disabled.',
        default: undefined,
      }),
    ),
    target: t.Optional(
      t.Object(
        {
          headers: t.Optional(
            t.Array(
              t.Object({
                name: t.Optional(t.String({ description: 'The name of the header.' })),
                value: t.Optional(t.String({ description: 'The value of the header.' })),
              }),
              {
                description:
                  "If you have additional information to send, you'll need to include the relevant headers.",
              },
            ),
          ),
          signingKeyId: t.Optional(
            t.Union([
              t.String({
                description:
                  'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
              }),
              t.Null(),
            ]),
          ),
          url: t.Optional(t.String()),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { additionalProperties: false },
)

export const RulePatchSchema = t.Union([
  HttpRulePatchSchema,
  IftttRulePatchSchema,
  ZapierRulePatchSchema,
  CloudflareWorkerRulePatchSchema,
  AzureFunctionRulePatchSchema,
  GoogleCloudFunctionRulePatchSchema,
  AwsLambdaRulePatchSchema,
  AwsKinesisRulePatchSchema,
  AwsSqsRulePatchSchema,
  AmqpRulePatchSchema,
  AmqpExternalRulePatchSchema,
])

export const ZapierRulePostSchema = t.Object(
  {
    requestMode: t.UnionEnum(['single', 'batch'], {
      example: 'single',
      description:
        'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
      default: undefined,
    }),
    ruleType: t.Literal('http/zapier', {
      description:
        'The type of rule. In this case Zapier. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], {
        example: 'enabled',
        description: 'The status of the rule. Rules can be enabled or disabled.',
        default: undefined,
      }),
    ),
    target: t.Object(
      {
        headers: t.Optional(
          t.Array(
            t.Object({
              name: t.Optional(t.String({ description: 'The name of the header.' })),
              value: t.Optional(t.String({ description: 'The value of the header.' })),
            }),
            {
              description:
                "If you have additional information to send, you'll need to include the relevant headers.",
            },
          ),
        ),
        signingKeyId: t.Optional(
          t.Union([
            t.String({
              description:
                'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
            }),
            t.Null(),
          ]),
        ),
        url: t.String(),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const UnsupportedRuleResponseSchema = t.Object(
  {
    _links: t.Optional(t.Union([t.Object({}), t.Null()])),
    appId: t.Optional(t.String({ example: '28GY6a', description: 'The Ably application ID.' })),
    created: t.Optional(
      t.Number({
        example: 1602844091815,
        description: 'Unix timestamp representing the date and time of creation of the rule.',
      }),
    ),
    id: t.Optional(t.String({ example: '83IzAB', description: 'The rule ID.' })),
    modified: t.Optional(
      t.Number({
        example: 1614679682091,
        description:
          'Unix timestamp representing the date and time of last modification of the rule.',
      }),
    ),
    requestMode: t.UnionEnum(['single', 'batch'], {
      example: 'single',
      description:
        'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
      default: undefined,
    }),
    ruleType: t.Literal('unsupported', { description: 'This rule type is currently unsupported.' }),
    source: RuleSourceSchema,
    status: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], {
        example: 'enabled',
        description: 'The status of the rule. Rules can be enabled or disabled.',
        default: undefined,
      }),
    ),
    target: t.Object({ url: t.String() }, { additionalProperties: false }),
    version: t.Optional(
      t.String({
        description:
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const RulePostSchema = t.Union([
  HttpRulePostSchema,
  IftttRulePostSchema,
  ZapierRulePostSchema,
  CloudflareWorkerRulePostSchema,
  AzureFunctionRulePostSchema,
  GoogleCloudFunctionRulePostSchema,
  AwsLambdaRulePostSchema,
  AwsKinesisRulePostSchema,
  AwsSqsRulePostSchema,
  AmqpRulePostSchema,
  AmqpExternalRulePostSchema,
  UnsupportedRuleResponseSchema,
])

export const ZapierRuleResponseSchema = t.Object(
  {
    _links: t.Optional(t.Union([t.Object({}), t.Null()])),
    appId: t.Optional(t.String({ example: '28GY6a', description: 'The Ably application ID.' })),
    created: t.Optional(
      t.Number({
        example: 1602844091815,
        description: 'Unix timestamp representing the date and time of creation of the rule.',
      }),
    ),
    id: t.Optional(t.String({ example: '83IzAB', description: 'The rule ID.' })),
    modified: t.Optional(
      t.Number({
        example: 1614679682091,
        description:
          'Unix timestamp representing the date and time of last modification of the rule.',
      }),
    ),
    requestMode: t.UnionEnum(['single', 'batch'], {
      example: 'single',
      description:
        'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
      default: undefined,
    }),
    ruleType: t.Literal('http/zapier', {
      description:
        'The type of rule. In this case Zapier. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
    }),
    source: RuleSourceSchema,
    status: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], {
        example: 'enabled',
        description: 'The status of the rule. Rules can be enabled or disabled.',
        default: undefined,
      }),
    ),
    target: t.Object(
      {
        headers: t.Optional(
          t.Array(
            t.Object({
              name: t.Optional(t.String({ description: 'The name of the header.' })),
              value: t.Optional(t.String({ description: 'The value of the header.' })),
            }),
            {
              description:
                "If you have additional information to send, you'll need to include the relevant headers.",
            },
          ),
        ),
        signingKeyId: t.Optional(
          t.Union([
            t.String({
              description:
                'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
            }),
            t.Null(),
          ]),
        ),
        url: t.String(),
      },
      { additionalProperties: false },
    ),
    version: t.Optional(
      t.String({
        description:
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const RuleResponseSchema = t.Union([
  HttpRuleResponseSchema,
  IftttRuleResponseSchema,
  ZapierRuleResponseSchema,
  CloudflareWorkerRuleResponseSchema,
  AzureFunctionRuleResponseSchema,
  GoogleCloudFunctionRuleResponseSchema,
  AwsLambdaRuleResponseSchema,
  AwsKinesisRuleResponseSchema,
  AwsSqsRuleResponseSchema,
  AmqpRuleResponseSchema,
  AmqpExternalRuleResponseSchema,
])

export const RuleSourcePatchSchema = t.Object(
  {
    channelFilter: t.Optional(
      t.String({
        description:
          'This field allows you to filter your rule based on a regular expression that is matched against the complete channel name. Leave this empty if you want the rule to apply to all channels.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(
        ['channel.message', 'channel.presence', 'channel.lifecycle', 'channel.occupancy'],
        {
          description:
            'The type `channel.message` delivers all messages published on a channel. The type `channel.presence` delivers all enter, update and leave events for members present on a channel. The type `channel.lifecycle` events for this rule type are currently not supported. Get in touch (https://ably.com/contact) if you need this feature. The type `channel.occupancy` delivers all occupancy events for the channel.',
          default: undefined,
        },
      ),
    ),
  },
  { additionalProperties: false },
)
