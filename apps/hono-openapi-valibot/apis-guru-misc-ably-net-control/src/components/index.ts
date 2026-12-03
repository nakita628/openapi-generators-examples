import * as v from 'valibot'

export const RuleSourceSchema = v.pipe(
  v.strictObject({
    channelFilter: v.pipe(
      v.string(),
      v.description(
        'This field allows you to filter your rule based on a regular expression that is matched against the complete channel name. Leave this empty if you want the rule to apply to all channels.',
      ),
    ),
    type: v.pipe(
      v.picklist(['channel.message', 'channel.presence', 'channel.lifecycle', 'channel.occupancy']),
      v.description(
        'The type `channel.message` delivers all messages published on a channel. The type `channel.presence` delivers all enter, update and leave events for members present on a channel. The type `channel.lifecycle` events for this rule type are currently not supported. Get in touch (https://ably.com/contact) if you need this feature. The type `channel.occupancy` delivers all occupancy events for the channel.',
      ),
      v.metadata({ examples: ['channel.message'] }),
    ),
  }),
  v.metadata({ ref: 'rule_source' }),
)

export type RuleSource = v.InferOutput<typeof RuleSourceSchema>

export const AmqpExternalRulePatchSchema = v.pipe(
  v.partial(
    v.strictObject({
      requestMode: v.pipe(
        v.literal('single'),
        v.description(
          'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
        ),
        v.metadata({ examples: ['single'] }),
      ),
      ruleType: v.pipe(
        v.literal('amqp/external'),
        v.description(
          'The type of rule. In this case AMQP external (using Firehose). See the <a href="https://ably.com/documentation/general/firehose">Ably documentation</a> for further information.',
        ),
      ),
      source: RuleSourceSchema,
      status: v.pipe(
        v.picklist(['enabled', 'disabled']),
        v.description('The status of the rule. Rules can be enabled or disabled.'),
        v.metadata({ examples: ['enabled'] }),
      ),
      target: v.partial(
        v.strictObject({
          enveloped: v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
            ),
          ),
          format: v.string(),
          headers: v.pipe(
            v.array(
              v.partial(
                v.object({
                  name: v.pipe(v.string(), v.description('The name of the header.')),
                  value: v.pipe(v.string(), v.description('The value of the header.')),
                }),
              ),
            ),
            v.description(
              "If you have additional information to send, you'll need to include the relevant headers.",
            ),
          ),
          mandatoryRoute: v.pipe(
            v.boolean(),
            v.description(
              'Reject delivery of the message if the route does not exist, otherwise fail silently.',
            ),
          ),
          messageTtl: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'You can optionally override the default TTL on a queue and specify a TTL in minutes for messages to be persisted. It is unusual to change the default TTL, so if this field is left empty, the default TTL for the queue will be used.',
            ),
          ),
          persistentMessages: v.pipe(
            v.boolean(),
            v.description(
              'Marks the message as persistent, instructing the broker to write it to disk if it is in a durable queue.',
            ),
          ),
          routingKey: v.pipe(
            v.string(),
            v.description(
              'The AMQP routing key. See this <a href="https://knowledge.ably.com/what-is-the-format-of-the-routingkey-for-an-amqp-or-kinesis-reactor-rule">Ably knowledge base article</a> for details.',
            ),
          ),
          url: v.string(),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'amqp_external_rule_patch' }),
)

export type AmqpExternalRulePatch = v.InferOutput<typeof AmqpExternalRulePatchSchema>

export const AmqpExternalRulePostSchema = v.pipe(
  v.strictObject({
    requestMode: v.pipe(
      v.literal('single'),
      v.description(
        'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
      ),
      v.metadata({ examples: ['single'] }),
    ),
    ruleType: v.pipe(
      v.literal('amqp/external'),
      v.description(
        'The type of rule. In this case AMQP external (using Firehose). See the <a href="https://ably.com/documentation/general/firehose">documentation</a> for further information.',
      ),
    ),
    source: RuleSourceSchema,
    target: v.strictObject({
      enveloped: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
          ),
        ),
      ),
      format: v.optional(v.string()),
      headers: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                name: v.pipe(v.string(), v.description('The name of the header.')),
                value: v.pipe(v.string(), v.description('The value of the header.')),
              }),
            ),
          ),
          v.description(
            "If you have additional information to send, you'll need to include the relevant headers.",
          ),
        ),
      ),
      mandatoryRoute: v.pipe(
        v.boolean(),
        v.description(
          'Reject delivery of the message if the route does not exist, otherwise fail silently.',
        ),
      ),
      messageTtl: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'You can optionally override the default TTL on a queue and specify a TTL in minutes for messages to be persisted. It is unusual to change the default TTL, so if this field is left empty, the default TTL for the queue will be used.',
          ),
        ),
      ),
      persistentMessages: v.pipe(
        v.boolean(),
        v.description(
          'Marks the message as persistent, instructing the broker to write it to disk if it is in a durable queue.',
        ),
      ),
      routingKey: v.pipe(
        v.string(),
        v.description(
          'The AMQP routing key. See this <a href="https://knowledge.ably.com/what-is-the-format-of-the-routingkey-for-an-amqp-or-kinesis-reactor-rule">Ably knowledge base article</a> for details.',
        ),
      ),
      url: v.string(),
    }),
  }),
  v.metadata({ ref: 'amqp_external_rule_post' }),
)

export type AmqpExternalRulePost = v.InferOutput<typeof AmqpExternalRulePostSchema>

export const AmqpExternalRuleResponseSchema = v.pipe(
  v.strictObject({
    _links: v.optional(v.nullable(v.object({}))),
    appId: v.optional(
      v.pipe(
        v.string(),
        v.description('The Ably application ID.'),
        v.metadata({ examples: ['28GY6a'] }),
      ),
    ),
    created: v.optional(
      v.pipe(
        v.number(),
        v.description('Unix timestamp representing the date and time of creation of the rule.'),
        v.metadata({ examples: [1602844091815] }),
      ),
    ),
    id: v.optional(
      v.pipe(v.string(), v.description('The rule ID.'), v.metadata({ examples: ['83IzAB'] })),
    ),
    modified: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Unix timestamp representing the date and time of last modification of the rule.',
        ),
        v.metadata({ examples: [1614679682091] }),
      ),
    ),
    requestMode: v.pipe(
      v.literal('single'),
      v.description(
        'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
      ),
      v.metadata({ examples: ['single'] }),
    ),
    ruleType: v.pipe(
      v.literal('amqp/external'),
      v.description(
        'The type of rule. In this case AMQP external (using Firehose). See the <a href="https://ably.com/documentation/general/firehose">Ably documentation</a> for further information.',
      ),
    ),
    source: RuleSourceSchema,
    status: v.optional(
      v.pipe(
        v.picklist(['enabled', 'disabled']),
        v.description('The status of the rule. Rules can be enabled or disabled.'),
        v.metadata({ examples: ['enabled'] }),
      ),
    ),
    target: v.strictObject({
      enveloped: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
          ),
        ),
      ),
      format: v.optional(v.string()),
      headers: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                name: v.pipe(v.string(), v.description('The name of the header.')),
                value: v.pipe(v.string(), v.description('The value of the header.')),
              }),
            ),
          ),
          v.description(
            "If you have additional information to send, you'll need to include the relevant headers.",
          ),
        ),
      ),
      mandatoryRoute: v.pipe(
        v.boolean(),
        v.description(
          'Reject delivery of the message if the route does not exist, otherwise fail silently.',
        ),
      ),
      messageTtl: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'You can optionally override the default TTL on a queue and specify a TTL in minutes for messages to be persisted. It is unusual to change the default TTL, so if this field is left empty, the default TTL for the queue will be used.',
          ),
        ),
      ),
      persistentMessages: v.pipe(
        v.boolean(),
        v.description(
          'Marks the message as persistent, instructing the broker to write it to disk if it is in a durable queue.',
        ),
      ),
      routingKey: v.pipe(
        v.string(),
        v.description(
          'The AMQP routing key. See this <a href="https://knowledge.ably.com/what-is-the-format-of-the-routingkey-for-an-amqp-or-kinesis-reactor-rule">Ably knowledge base article</a> for details.',
        ),
      ),
      url: v.string(),
    }),
    version: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'amqp_external_rule_response' }),
)

export type AmqpExternalRuleResponse = v.InferOutput<typeof AmqpExternalRuleResponseSchema>

export const AmqpRulePatchSchema = v.pipe(
  v.partial(
    v.strictObject({
      requestMode: v.pipe(
        v.literal('single'),
        v.description(
          'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
        ),
        v.metadata({ examples: ['single'] }),
      ),
      ruleType: v.pipe(
        v.literal('amqp'),
        v.description(
          'The type of rule. In this case AMQP. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
        ),
      ),
      source: RuleSourceSchema,
      status: v.pipe(
        v.picklist(['enabled', 'disabled']),
        v.description('The status of the rule. Rules can be enabled or disabled.'),
        v.metadata({ examples: ['enabled'] }),
      ),
      target: v.partial(
        v.strictObject({
          enveloped: v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
            ),
          ),
          format: v.string(),
          headers: v.pipe(
            v.array(
              v.partial(
                v.object({
                  name: v.pipe(v.string(), v.description('The name of the header.')),
                  value: v.pipe(v.string(), v.description('The value of the header.')),
                }),
              ),
            ),
            v.description(
              "If you have additional information to send, you'll need to include the relevant headers.",
            ),
          ),
          queueId: v.string(),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'amqp_rule_patch' }),
)

export type AmqpRulePatch = v.InferOutput<typeof AmqpRulePatchSchema>

export const AmqpRulePostSchema = v.pipe(
  v.strictObject({
    requestMode: v.pipe(
      v.literal('single'),
      v.description(
        'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
      ),
      v.metadata({ examples: ['single'] }),
    ),
    ruleType: v.pipe(
      v.literal('amqp'),
      v.description(
        'The type of rule. In this case AMQP. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      ),
    ),
    source: RuleSourceSchema,
    status: v.optional(
      v.pipe(
        v.picklist(['enabled', 'disabled']),
        v.description('The status of the rule. Rules can be enabled or disabled.'),
        v.metadata({ examples: ['enabled'] }),
      ),
    ),
    target: v.strictObject({
      enveloped: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
          ),
        ),
      ),
      format: v.optional(v.string()),
      headers: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                name: v.pipe(v.string(), v.description('The name of the header.')),
                value: v.pipe(v.string(), v.description('The value of the header.')),
              }),
            ),
          ),
          v.description(
            "If you have additional information to send, you'll need to include the relevant headers.",
          ),
        ),
      ),
      queueId: v.string(),
    }),
  }),
  v.metadata({ ref: 'amqp_rule_post' }),
)

export type AmqpRulePost = v.InferOutput<typeof AmqpRulePostSchema>

export const AmqpRuleResponseSchema = v.pipe(
  v.strictObject({
    _links: v.optional(v.nullable(v.object({}))),
    appId: v.optional(
      v.pipe(
        v.string(),
        v.description('The Ably application ID.'),
        v.metadata({ examples: ['28GY6a'] }),
      ),
    ),
    created: v.optional(
      v.pipe(
        v.number(),
        v.description('Unix timestamp representing the date and time of creation of the rule.'),
        v.metadata({ examples: [1602844091815] }),
      ),
    ),
    id: v.optional(
      v.pipe(v.string(), v.description('The rule ID.'), v.metadata({ examples: ['83IzAB'] })),
    ),
    modified: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Unix timestamp representing the date and time of last modification of the rule.',
        ),
        v.metadata({ examples: [1614679682091] }),
      ),
    ),
    requestMode: v.pipe(
      v.literal('single'),
      v.description(
        'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
      ),
      v.metadata({ examples: ['single'] }),
    ),
    ruleType: v.pipe(
      v.literal('amqp'),
      v.description(
        'The type of rule. In this case AMQP. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      ),
    ),
    source: RuleSourceSchema,
    status: v.optional(
      v.pipe(
        v.picklist(['enabled', 'disabled']),
        v.description('The status of the rule. Rules can be enabled or disabled.'),
        v.metadata({ examples: ['enabled'] }),
      ),
    ),
    target: v.strictObject({
      enveloped: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
          ),
        ),
      ),
      format: v.optional(v.string()),
      headers: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                name: v.pipe(v.string(), v.description('The name of the header.')),
                value: v.pipe(v.string(), v.description('The value of the header.')),
              }),
            ),
          ),
          v.description(
            "If you have additional information to send, you'll need to include the relevant headers.",
          ),
        ),
      ),
      queueId: v.string(),
    }),
    version: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'amqp_rule_response' }),
)

export type AmqpRuleResponse = v.InferOutput<typeof AmqpRuleResponseSchema>

export const AppPatchSchema = v.pipe(
  v.partial(
    v.strictObject({
      apnsCertificate: v.pipe(
        v.nullable(v.string()),
        v.description('The Apple Push Notification service certificate.'),
      ),
      apnsPrivateKey: v.pipe(
        v.nullable(v.string()),
        v.description('The Apple Push Notification service private key.'),
      ),
      apnsUseSandboxEndpoint: v.pipe(
        v.nullable(v.boolean()),
        v.description('The Apple Push Notification service sandbox endpoint.'),
      ),
      fcmKey: v.pipe(
        v.nullable(v.string()),
        v.description('The Firebase Cloud Messaging key.'),
        v.metadata({ examples: [false] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the application for your reference only.'),
        v.metadata({ examples: ['My App'] }),
      ),
      status: v.pipe(
        v.picklist(['enabled', 'disabled']),
        v.description(
          'The status of the application. Can be `enabled` or `disabled`. Enabled means available to accept inbound connections and all services are available.',
        ),
        v.metadata({ examples: ['enabled'] }),
      ),
      tlsOnly: v.pipe(
        v.nullable(v.boolean()),
        v.description('Enforce TLS for all connections.'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.metadata({ ref: 'app_patch' }),
)

export type AppPatch = v.InferOutput<typeof AppPatchSchema>

export const AppPkcs12Schema = v.pipe(
  v.strictObject({
    p12File: v.pipe(
      v.file(),
      v.description("The `.p12` file containing the app's APNs information."),
    ),
    p12Pass: v.pipe(v.string(), v.description('The password for the corresponding `.p12` file.')),
  }),
  v.metadata({ ref: 'app_pkcs12' }),
)

export type AppPkcs12 = v.InferOutput<typeof AppPkcs12Schema>

export const AppPostSchema = v.pipe(
  v.strictObject({
    apnsCertificate: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The Apple Push Notification service certificate.'),
      ),
    ),
    apnsPrivateKey: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The Apple Push Notification service private key.'),
      ),
    ),
    apnsUseSandboxEndpoint: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description('The Apple Push Notification service sandbox endpoint.'),
      ),
    ),
    fcmKey: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The Firebase Cloud Messaging key.'),
        v.metadata({ examples: [false] }),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the application for your reference only.'),
      v.metadata({ examples: ['My App'] }),
    ),
    status: v.optional(
      v.pipe(
        v.picklist(['enabled', 'disabled']),
        v.description(
          'The status of the application. Can be `enabled` or `disabled`. Enabled means available to accept inbound connections and all services are available.',
        ),
        v.metadata({ examples: ['enabled'] }),
      ),
    ),
    tlsOnly: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description('Enforce TLS for all connections.'),
        v.metadata({ examples: [true] }),
      ),
    ),
  }),
  v.metadata({ ref: 'app_post' }),
)

export type AppPost = v.InferOutput<typeof AppPostSchema>

export const AppResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      _links: v.pipe(
        v.nullable(v.object({})),
        v.description('A link self-referencing the app that has been created.'),
      ),
      accountId: v.pipe(
        v.string(),
        v.description('The ID of your Ably account.'),
        v.metadata({ examples: ['WgRpOB'] }),
      ),
      apnsUseSandboxEndpoint: v.pipe(
        v.nullable(v.boolean()),
        v.description('Apple Push Notification service endpoint.'),
        v.metadata({ examples: [false] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The application ID.'),
        v.metadata({ examples: ['28AB6x'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The application name.'),
        v.metadata({ examples: ['Default'] }),
      ),
      status: v.pipe(
        v.picklist(['enabled', 'disabled']),
        v.description(
          'The application status. Disabled applications will not accept new connections and will return an error to all clients.',
        ),
        v.metadata({ examples: ['enabled'] }),
      ),
      tlsOnly: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Enforce TLS for all connections. This setting overrides any channel setting.',
        ),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.metadata({ ref: 'app_response' }),
)

export type AppResponse = v.InferOutput<typeof AppResponseSchema>

export const AwsAccessKeysSchema = v.pipe(
  v.strictObject({
    accessKeyId: v.pipe(
      v.string(),
      v.description(
        'The AWS key ID for the AWS IAM user. See this <a href="https://knowledge.ably.com/authentication-for-reactor-rules-for-aws-reactor-events-for-lambda-functions-reactor-firehose-for-aws-sqs-and-kinesis">Ably knowledge base article</a> for details.',
      ),
    ),
    authenticationMode: v.optional(
      v.pipe(
        v.literal('credentials'),
        v.description(
          'Authentication method is using AWS credentials (AWS key ID and secret key).',
        ),
      ),
    ),
    secretAccessKey: v.pipe(
      v.string(),
      v.description(
        'The AWS secret key for the AWS IAM user. See this <a href="https://knowledge.ably.com/authentication-for-reactor-rules-for-aws-reactor-events-for-lambda-functions-reactor-firehose-for-aws-sqs-and-kinesis">Ably knowledge base article</a> for details.',
      ),
    ),
  }),
  v.metadata({ ref: 'aws_access_keys' }),
)

export type AwsAccessKeys = v.InferOutput<typeof AwsAccessKeysSchema>

export const AwsAccessKeysResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      accessKeyId: v.pipe(
        v.string(),
        v.description(
          'The AWS key ID for the AWS IAM user. See this <a href="https://knowledge.ably.com/authentication-for-reactor-rules-for-aws-reactor-events-for-lambda-functions-reactor-firehose-for-aws-sqs-and-kinesis">Ably knowledge base article</a> for details.',
        ),
      ),
      authenticationMode: v.pipe(
        v.literal('credentials'),
        v.description(
          'Authentication method is using AWS credentials (AWS key ID and secret key).',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'aws_access_keys_response' }),
)

export type AwsAccessKeysResponse = v.InferOutput<typeof AwsAccessKeysResponseSchema>

export const AwsAssumeRoleSchema = v.pipe(
  v.strictObject({
    assumeRoleArn: v.pipe(
      v.string(),
      v.description(
        'If you are using the "ARN of an assumable role" authentication method, this is your Assume Role ARN. See this <a href="https://knowledge.ably.com/authentication-for-reactor-rules-for-aws-reactor-events-for-lambda-functions-reactor-firehose-for-aws-sqs-and-kinesis">Ably knowledge base article</a> for details.',
      ),
    ),
    authenticationMode: v.optional(
      v.pipe(
        v.literal('assumeRole'),
        v.description(
          'Authentication method is using the ARN of an assumable role. See this <a href="https://knowledge.ably.com/authentication-for-reactor-rules-for-aws-reactor-events-for-lambda-functions-reactor-firehose-for-aws-sqs-and-kinesis">Ably knowledge base article</a> for details.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'aws_assume_role' }),
)

export type AwsAssumeRole = v.InferOutput<typeof AwsAssumeRoleSchema>

export const AwsKinesisRulePatchSchema = v.pipe(
  v.partial(
    v.strictObject({
      requestMode: v.pipe(
        v.literal('single'),
        v.description(
          'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
        ),
        v.metadata({ examples: ['single'] }),
      ),
      ruleType: v.pipe(
        v.literal('aws/kinesis'),
        v.description(
          'The type of rule. In this case AWS Kinesis. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
        ),
      ),
      source: RuleSourceSchema,
      status: v.pipe(
        v.picklist(['enabled', 'disabled']),
        v.description('The status of the rule. Rules can be enabled or disabled.'),
        v.metadata({ examples: ['enabled'] }),
      ),
      target: v.partial(
        v.strictObject({
          authentication: v.union([
            v.intersect([
              AwsAccessKeysSchema,
              v.object({ authenticationMode: v.literal('credentials') }),
            ]),
            v.intersect([
              AwsAssumeRoleSchema,
              v.object({ authenticationMode: v.literal('assumeRole') }),
            ]),
          ]),
          enveloped: v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
            ),
          ),
          format: v.pipe(v.literal('json'), v.description('JSON provides a text-based encoding.')),
          partitionKey: v.pipe(
            v.string(),
            v.description(
              'The AWS Kinesis partition key. See this <a href="https://knowledge.ably.com/what-is-the-format-of-the-routingkey-for-an-amqp-or-kinesis-reactor-rule">Ably knowledge base article</a> for details.',
            ),
          ),
          region: v.pipe(
            v.string(),
            v.description(
              'The region is which AWS Kinesis is hosted. See the <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#lambda_region">AWS documentation</a> for more detail.',
            ),
            v.metadata({ examples: ['us-west-1'] }),
          ),
          streamName: v.pipe(v.string(), v.description('The name of your AWS Kinesis Stream.')),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'aws_kinesis_rule_patch' }),
)

export type AwsKinesisRulePatch = v.InferOutput<typeof AwsKinesisRulePatchSchema>

export const AwsKinesisRulePostSchema = v.pipe(
  v.strictObject({
    requestMode: v.pipe(
      v.literal('single'),
      v.description(
        'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
      ),
      v.metadata({ examples: ['single'] }),
    ),
    ruleType: v.pipe(
      v.literal('aws/kinesis'),
      v.description(
        'The type of rule. In this case AWS Kinesis. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      ),
    ),
    source: RuleSourceSchema,
    status: v.optional(
      v.pipe(
        v.picklist(['enabled', 'disabled']),
        v.description('The status of the rule. Rules can be enabled or disabled.'),
        v.metadata({ examples: ['enabled'] }),
      ),
    ),
    target: v.strictObject({
      authentication: v.union([
        v.intersect([
          AwsAccessKeysSchema,
          v.object({ authenticationMode: v.literal('credentials') }),
        ]),
        v.intersect([
          AwsAssumeRoleSchema,
          v.object({ authenticationMode: v.literal('assumeRole') }),
        ]),
      ]),
      enveloped: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
          ),
        ),
      ),
      format: v.pipe(v.literal('json'), v.description('JSON provides a text-based encoding.')),
      partitionKey: v.pipe(
        v.string(),
        v.description(
          'The AWS Kinesis partition key. See this <a href="https://knowledge.ably.com/what-is-the-format-of-the-routingkey-for-an-amqp-or-kinesis-reactor-rule">Ably knowledge base article</a> for details.',
        ),
      ),
      region: v.pipe(
        v.string(),
        v.description(
          'The region is which AWS Kinesis is hosted. See the <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#lambda_region">AWS documentation</a> for more detail.',
        ),
        v.metadata({ examples: ['us-west-1'] }),
      ),
      streamName: v.pipe(v.string(), v.description('The name of your AWS Kinesis Stream.')),
    }),
  }),
  v.metadata({ ref: 'aws_kinesis_rule_post' }),
)

export type AwsKinesisRulePost = v.InferOutput<typeof AwsKinesisRulePostSchema>

export const AwsKinesisRuleResponseSchema = v.pipe(
  v.strictObject({
    _links: v.optional(v.nullable(v.object({}))),
    appId: v.optional(
      v.pipe(
        v.string(),
        v.description('The Ably application ID.'),
        v.metadata({ examples: ['28GY6a'] }),
      ),
    ),
    created: v.optional(
      v.pipe(
        v.number(),
        v.description('Unix timestamp representing the date and time of creation of the rule.'),
        v.metadata({ examples: [1602844091815] }),
      ),
    ),
    id: v.optional(
      v.pipe(v.string(), v.description('The rule ID.'), v.metadata({ examples: ['83IzAB'] })),
    ),
    modified: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Unix timestamp representing the date and time of last modification of the rule.',
        ),
        v.metadata({ examples: [1614679682091] }),
      ),
    ),
    requestMode: v.pipe(
      v.literal('single'),
      v.description(
        'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
      ),
      v.metadata({ examples: ['single'] }),
    ),
    ruleType: v.pipe(
      v.literal('aws/kinesis'),
      v.description(
        'The type of rule. In this case AWS Kinesis. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      ),
    ),
    source: RuleSourceSchema,
    status: v.optional(
      v.pipe(
        v.picklist(['enabled', 'disabled']),
        v.description('The status of the rule. Rules can be enabled or disabled.'),
        v.metadata({ examples: ['enabled'] }),
      ),
    ),
    target: v.strictObject({
      authentication: v.union([
        v.intersect([
          AwsAccessKeysResponseSchema,
          v.object({ authenticationMode: v.literal('credentials') }),
        ]),
        v.intersect([
          AwsAssumeRoleSchema,
          v.object({ authenticationMode: v.literal('assumeRole') }),
        ]),
      ]),
      enveloped: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
          ),
        ),
      ),
      format: v.pipe(v.literal('json'), v.description('JSON provides a text-based encoding.')),
      partitionKey: v.pipe(
        v.string(),
        v.description(
          'The AWS Kinesis partition key. See this <a href="https://knowledge.ably.com/what-is-the-format-of-the-routingkey-for-an-amqp-or-kinesis-reactor-rule">Ably knowledge base article</a> for details.',
        ),
      ),
      region: v.pipe(
        v.string(),
        v.description(
          'The region is which AWS Kinesis is hosted. See the <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#lambda_region">AWS documentation</a> for more detail.',
        ),
        v.metadata({ examples: ['us-west-1'] }),
      ),
      streamName: v.pipe(v.string(), v.description('The name of your AWS Kinesis Stream.')),
    }),
    version: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'aws_kinesis_rule_response' }),
)

export type AwsKinesisRuleResponse = v.InferOutput<typeof AwsKinesisRuleResponseSchema>

export const AwsLambdaRulePatchSchema = v.pipe(
  v.strictObject({
    requestMode: v.pipe(
      v.literal('single'),
      v.description(
        'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
      ),
      v.metadata({ examples: ['single'] }),
    ),
    ruleType: v.pipe(
      v.literal('aws/lambda'),
      v.description(
        'The type of rule. In this case AWS Lambda. See the <a href="https://ably.com/integrations">Ably documentation</a> for further information.',
      ),
    ),
    source: RuleSourceSchema,
    status: v.optional(
      v.pipe(
        v.picklist(['enabled', 'disabled']),
        v.description('The status of the rule. Rules can be enabled or disabled.'),
        v.metadata({ examples: ['enabled'] }),
      ),
    ),
    target: v.strictObject({
      authentication: v.union([
        v.intersect([
          AwsAccessKeysSchema,
          v.object({ authenticationMode: v.literal('credentials') }),
        ]),
        v.intersect([
          AwsAssumeRoleSchema,
          v.object({ authenticationMode: v.literal('assumeRole') }),
        ]),
      ]),
      enveloped: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
          ),
        ),
      ),
      functionName: v.pipe(v.string(), v.description('The name of your AWS Lambda Function.')),
      region: v.pipe(
        v.string(),
        v.description(
          'The region is which your AWS Lambda Function is hosted. See the <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#lambda_region">AWS documentation</a> for more detail.',
        ),
        v.metadata({ examples: ['us-west-1'] }),
      ),
    }),
  }),
  v.metadata({ ref: 'aws_lambda_rule_patch' }),
)

export type AwsLambdaRulePatch = v.InferOutput<typeof AwsLambdaRulePatchSchema>

export const AwsLambdaRulePostSchema = v.pipe(
  v.strictObject({
    requestMode: v.pipe(
      v.literal('single'),
      v.description(
        'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
      ),
      v.metadata({ examples: ['single'] }),
    ),
    ruleType: v.pipe(
      v.literal('aws/lambda'),
      v.description(
        'The type of rule. In this case AWS Lambda. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      ),
    ),
    source: RuleSourceSchema,
    status: v.optional(
      v.pipe(
        v.picklist(['enabled', 'disabled']),
        v.description('The status of the rule. Rules can be enabled or disabled.'),
        v.metadata({ examples: ['enabled'] }),
      ),
    ),
    target: v.strictObject({
      authentication: v.union([
        v.intersect([
          AwsAccessKeysSchema,
          v.object({ authenticationMode: v.literal('credentials') }),
        ]),
        v.intersect([
          AwsAssumeRoleSchema,
          v.object({ authenticationMode: v.literal('assumeRole') }),
        ]),
      ]),
      enveloped: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
          ),
        ),
      ),
      functionName: v.pipe(v.string(), v.description('The name of your AWS Lambda Function.')),
      region: v.pipe(
        v.string(),
        v.description(
          'The region is which your AWS Lambda Function is hosted. See the <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#lambda_region">AWS documentation</a> for more detail.',
        ),
        v.metadata({ examples: ['us-west-1'] }),
      ),
    }),
  }),
  v.metadata({ ref: 'aws_lambda_rule_post' }),
)

export type AwsLambdaRulePost = v.InferOutput<typeof AwsLambdaRulePostSchema>

export const AwsLambdaRuleResponseSchema = v.pipe(
  v.strictObject({
    _links: v.optional(v.nullable(v.object({}))),
    appId: v.optional(
      v.pipe(
        v.string(),
        v.description('The Ably application ID.'),
        v.metadata({ examples: ['28GY6a'] }),
      ),
    ),
    created: v.optional(
      v.pipe(
        v.number(),
        v.description('Unix timestamp representing the date and time of creation of the rule.'),
        v.metadata({ examples: [1602844091815] }),
      ),
    ),
    id: v.optional(
      v.pipe(v.string(), v.description('The rule ID.'), v.metadata({ examples: ['83IzAB'] })),
    ),
    modified: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Unix timestamp representing the date and time of last modification of the rule.',
        ),
        v.metadata({ examples: [1614679682091] }),
      ),
    ),
    requestMode: v.pipe(
      v.literal('single'),
      v.description(
        'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
      ),
      v.metadata({ examples: ['single'] }),
    ),
    ruleType: v.pipe(
      v.literal('aws/lambda'),
      v.description(
        'The type of rule. In this case AWS Lambda. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      ),
    ),
    source: RuleSourceSchema,
    status: v.optional(
      v.pipe(
        v.picklist(['enabled', 'disabled']),
        v.description('The status of the rule. Rules can be enabled or disabled.'),
        v.metadata({ examples: ['enabled'] }),
      ),
    ),
    target: v.strictObject({
      authentication: v.union([
        v.intersect([
          AwsAccessKeysResponseSchema,
          v.object({ authenticationMode: v.literal('credentials') }),
        ]),
        v.intersect([
          AwsAssumeRoleSchema,
          v.object({ authenticationMode: v.literal('assumeRole') }),
        ]),
      ]),
      enveloped: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
          ),
        ),
      ),
      format: v.optional(v.string()),
      functionName: v.pipe(v.string(), v.description('The name of your AWS Lambda Function.')),
      region: v.pipe(
        v.string(),
        v.description(
          'The region is which your AWS Lambda Function is hosted. See the <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#lambda_region">AWS documentation</a> for more detail.',
        ),
        v.metadata({ examples: ['us-west-1'] }),
      ),
    }),
    version: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'aws_lambda_rule_response' }),
)

export type AwsLambdaRuleResponse = v.InferOutput<typeof AwsLambdaRuleResponseSchema>

export const AwsSqsRulePatchSchema = v.pipe(
  v.partial(
    v.strictObject({
      requestMode: v.pipe(
        v.literal('single'),
        v.description(
          'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
        ),
        v.metadata({ examples: ['single'] }),
      ),
      ruleType: v.pipe(
        v.literal('aws/sqs'),
        v.description(
          'The type of rule. In this case AWS SQS. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
        ),
      ),
      source: RuleSourceSchema,
      status: v.pipe(
        v.picklist(['enabled', 'disabled']),
        v.description('The status of the rule. Rules can be enabled or disabled.'),
        v.metadata({ examples: ['enabled'] }),
      ),
      target: v.partial(
        v.strictObject({
          authentication: v.union([
            v.intersect([
              AwsAccessKeysSchema,
              v.object({ authenticationMode: v.literal('credentials') }),
            ]),
            v.intersect([
              AwsAssumeRoleSchema,
              v.object({ authenticationMode: v.literal('assumeRole') }),
            ]),
          ]),
          awsAccountId: v.pipe(v.string(), v.description('Your AWS account ID.')),
          enveloped: v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
            ),
          ),
          format: v.string(),
          queueName: v.pipe(v.string(), v.description('The AWS SQS queue name.')),
          region: v.pipe(
            v.string(),
            v.description(
              'The region is which AWS SQS is hosted. See the <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#lambda_region">AWS documentation</a> for more detail.',
            ),
            v.metadata({ examples: ['us-west-1'] }),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'aws_sqs_rule_patch' }),
)

export type AwsSqsRulePatch = v.InferOutput<typeof AwsSqsRulePatchSchema>

export const AwsSqsRulePostSchema = v.pipe(
  v.strictObject({
    requestMode: v.pipe(
      v.literal('single'),
      v.description(
        'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
      ),
      v.metadata({ examples: ['single'] }),
    ),
    ruleType: v.pipe(
      v.literal('aws/sqs'),
      v.description(
        'The type of rule. In this case AWS SQS. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      ),
    ),
    source: RuleSourceSchema,
    status: v.optional(
      v.pipe(
        v.picklist(['enabled', 'disabled']),
        v.description('The status of the rule. Rules can be enabled or disabled.'),
        v.metadata({ examples: ['enabled'] }),
      ),
    ),
    target: v.strictObject({
      authentication: v.union([
        v.intersect([
          AwsAccessKeysSchema,
          v.object({ authenticationMode: v.literal('credentials') }),
        ]),
        v.intersect([
          AwsAssumeRoleSchema,
          v.object({ authenticationMode: v.literal('assumeRole') }),
        ]),
      ]),
      awsAccountId: v.pipe(v.string(), v.description('Your AWS account ID.')),
      enveloped: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
          ),
        ),
      ),
      format: v.optional(v.string()),
      queueName: v.pipe(v.string(), v.description('The AWS SQS queue name.')),
      region: v.pipe(
        v.string(),
        v.description(
          'The region is which AWS SQS is hosted. See the <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#lambda_region">AWS documentation</a> for more detail.',
        ),
        v.metadata({ examples: ['us-west-1'] }),
      ),
    }),
  }),
  v.metadata({ ref: 'aws_sqs_rule_post' }),
)

export type AwsSqsRulePost = v.InferOutput<typeof AwsSqsRulePostSchema>

export const AwsSqsRuleResponseSchema = v.pipe(
  v.strictObject({
    _links: v.optional(v.nullable(v.object({}))),
    appId: v.optional(
      v.pipe(
        v.string(),
        v.description('The Ably application ID.'),
        v.metadata({ examples: ['28GY6a'] }),
      ),
    ),
    created: v.optional(
      v.pipe(
        v.number(),
        v.description('Unix timestamp representing the date and time of creation of the rule.'),
        v.metadata({ examples: [1602844091815] }),
      ),
    ),
    id: v.optional(
      v.pipe(v.string(), v.description('The rule ID.'), v.metadata({ examples: ['83IzAB'] })),
    ),
    modified: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Unix timestamp representing the date and time of last modification of the rule.',
        ),
        v.metadata({ examples: [1614679682091] }),
      ),
    ),
    requestMode: v.pipe(
      v.literal('single'),
      v.description(
        'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
      ),
      v.metadata({ examples: ['single'] }),
    ),
    ruleType: v.pipe(
      v.literal('aws/sqs'),
      v.description(
        'The type of rule. In this case AWS SQS. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      ),
    ),
    source: RuleSourceSchema,
    status: v.optional(
      v.pipe(
        v.picklist(['enabled', 'disabled']),
        v.description('The status of the rule. Rules can be enabled or disabled.'),
        v.metadata({ examples: ['enabled'] }),
      ),
    ),
    target: v.strictObject({
      authentication: v.union([
        v.intersect([
          AwsAccessKeysResponseSchema,
          v.object({ authenticationMode: v.literal('credentials') }),
        ]),
        v.intersect([
          AwsAssumeRoleSchema,
          v.object({ authenticationMode: v.literal('assumeRole') }),
        ]),
      ]),
      awsAccountId: v.pipe(v.string(), v.description('Your AWS account ID.')),
      enveloped: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
          ),
        ),
      ),
      format: v.optional(v.string()),
      queueName: v.pipe(v.string(), v.description('The AWS SQS queue name.')),
      region: v.pipe(
        v.string(),
        v.description(
          'The region is which AWS SQS is hosted. See the <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#lambda_region">AWS documentation</a> for more detail.',
        ),
        v.metadata({ examples: ['us-west-1'] }),
      ),
    }),
    version: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'aws_sqs_rule_response' }),
)

export type AwsSqsRuleResponse = v.InferOutput<typeof AwsSqsRuleResponseSchema>

export const AzureFunctionRulePatchSchema = v.pipe(
  v.partial(
    v.strictObject({
      requestMode: v.pipe(
        v.picklist(['single', 'batch']),
        v.description(
          'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
        ),
        v.metadata({ examples: ['single'] }),
      ),
      ruleType: v.pipe(
        v.literal('http/azure-function'),
        v.description(
          'The type of rule. In this case Microsoft Azure Function. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
        ),
      ),
      source: RuleSourceSchema,
      status: v.pipe(
        v.picklist(['enabled', 'disabled']),
        v.description('The status of the rule. Rules can be enabled or disabled.'),
        v.metadata({ examples: ['enabled'] }),
      ),
      target: v.partial(
        v.strictObject({
          azureAppId: v.pipe(
            v.string(),
            v.description(
              'The Microsoft Azure Application ID. You can find your Microsoft Azure Application ID as shown in this <a href="https://dev.applicationinsights.io/documentation/Authorization/API-key-and-App-ID">article</a>.',
            ),
            v.metadata({ examples: ['d1e9f419-c438-6032b32df979'] }),
          ),
          azureFunctionName: v.pipe(
            v.string(),
            v.description('The name of your Microsoft Azure Function.'),
          ),
          enveloped: v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
            ),
          ),
          format: v.pipe(v.literal('json'), v.description('JSON provides a text-based encoding.')),
          headers: v.pipe(
            v.array(
              v.partial(
                v.object({
                  name: v.pipe(v.string(), v.description('The name of the header.')),
                  value: v.pipe(v.string(), v.description('The value of the header.')),
                }),
              ),
            ),
            v.description(
              "If you have additional information to send, you'll need to include the relevant headers.",
            ),
          ),
          signingKeyId: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
            ),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'azure_function_rule_patch' }),
)

export type AzureFunctionRulePatch = v.InferOutput<typeof AzureFunctionRulePatchSchema>

export const AzureFunctionRulePostSchema = v.pipe(
  v.strictObject({
    requestMode: v.pipe(
      v.picklist(['single', 'batch']),
      v.description(
        'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
      ),
      v.metadata({ examples: ['single'] }),
    ),
    ruleType: v.pipe(
      v.literal('http/azure-function'),
      v.description(
        'The type of rule. In this case Microsoft Azure Function. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      ),
    ),
    source: RuleSourceSchema,
    status: v.optional(
      v.pipe(
        v.picklist(['enabled', 'disabled']),
        v.description('The status of the rule. Rules can be enabled or disabled.'),
        v.metadata({ examples: ['enabled'] }),
      ),
    ),
    target: v.strictObject({
      azureAppId: v.pipe(
        v.string(),
        v.description(
          'The Microsoft Azure Application ID. You can find your Microsoft Azure Application ID as shown in this <a href="https://dev.applicationinsights.io/documentation/Authorization/API-key-and-App-ID">article</a>.',
        ),
        v.metadata({ examples: ['d1e9f419-c438-6032b32df979'] }),
      ),
      azureFunctionName: v.pipe(
        v.string(),
        v.description('The name of your Microsoft Azure Function.'),
      ),
      enveloped: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
          ),
        ),
      ),
      format: v.optional(
        v.pipe(v.literal('json'), v.description('JSON provides a text-based encoding.')),
      ),
      headers: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                name: v.pipe(v.string(), v.description('The name of the header.')),
                value: v.pipe(v.string(), v.description('The value of the header.')),
              }),
            ),
          ),
          v.description(
            "If you have additional information to send, you'll need to include the relevant headers.",
          ),
        ),
      ),
      signingKeyId: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
          ),
        ),
      ),
    }),
  }),
  v.metadata({ ref: 'azure_function_rule_post' }),
)

export type AzureFunctionRulePost = v.InferOutput<typeof AzureFunctionRulePostSchema>

export const AzureFunctionRuleResponseSchema = v.pipe(
  v.strictObject({
    _links: v.optional(v.nullable(v.object({}))),
    appId: v.optional(
      v.pipe(
        v.string(),
        v.description('The Ably application ID.'),
        v.metadata({ examples: ['28GY6a'] }),
      ),
    ),
    created: v.optional(
      v.pipe(
        v.number(),
        v.description('Unix timestamp representing the date and time of creation of the rule.'),
        v.metadata({ examples: [1602844091815] }),
      ),
    ),
    id: v.optional(
      v.pipe(v.string(), v.description('The rule ID.'), v.metadata({ examples: ['83IzAB'] })),
    ),
    modified: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Unix timestamp representing the date and time of last modification of the rule.',
        ),
        v.metadata({ examples: [1614679682091] }),
      ),
    ),
    requestMode: v.pipe(
      v.picklist(['single', 'batch']),
      v.description(
        'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
      ),
      v.metadata({ examples: ['single'] }),
    ),
    ruleType: v.pipe(
      v.literal('http/azure-function'),
      v.description(
        'The type of rule. In this case Microsoft Azure Function. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      ),
    ),
    source: RuleSourceSchema,
    status: v.optional(
      v.pipe(
        v.picklist(['enabled', 'disabled']),
        v.description('The status of the rule. Rules can be enabled or disabled.'),
        v.metadata({ examples: ['enabled'] }),
      ),
    ),
    target: v.strictObject({
      azureAppId: v.pipe(
        v.string(),
        v.description(
          'The Microsoft Azure Application ID. You can find your Microsoft Azure Application ID as shown in this <a href="https://dev.applicationinsights.io/documentation/Authorization/API-key-and-App-ID">article</a>.',
        ),
        v.metadata({ examples: ['d1e9f419-c438-6032b32df979'] }),
      ),
      azureFunctionName: v.pipe(
        v.string(),
        v.description('The name of your Microsoft Azure Function.'),
      ),
      enveloped: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
          ),
        ),
      ),
      format: v.optional(
        v.pipe(v.literal('json'), v.description('JSON provides a text-based encoding.')),
      ),
      headers: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                name: v.pipe(v.string(), v.description('The name of the header.')),
                value: v.pipe(v.string(), v.description('The value of the header.')),
              }),
            ),
          ),
          v.description(
            "If you have additional information to send, you'll need to include the relevant headers.",
          ),
        ),
      ),
      signingKeyId: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
          ),
        ),
      ),
    }),
    version: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'azure_function_rule_response' }),
)

export type AzureFunctionRuleResponse = v.InferOutput<typeof AzureFunctionRuleResponseSchema>

export const CloudflareWorkerRulePatchSchema = v.pipe(
  v.partial(
    v.strictObject({
      requestMode: v.pipe(
        v.picklist(['single', 'batch']),
        v.description(
          'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
        ),
        v.metadata({ examples: ['single'] }),
      ),
      ruleType: v.pipe(
        v.literal('http/cloudflare-worker'),
        v.description(
          'The type of rule. In this case Cloudflare Worker. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
        ),
      ),
      source: RuleSourceSchema,
      status: v.pipe(
        v.picklist(['enabled', 'disabled']),
        v.description('The status of the rule. Rules can be enabled or disabled.'),
        v.metadata({ examples: ['enabled'] }),
      ),
      target: v.partial(
        v.strictObject({
          headers: v.pipe(
            v.array(
              v.partial(
                v.object({
                  name: v.pipe(v.string(), v.description('The name of the header.')),
                  value: v.pipe(v.string(), v.description('The value of the header.')),
                }),
              ),
            ),
            v.description(
              "If you have additional information to send, you'll need to include the relevant headers.",
            ),
          ),
          signingKeyId: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
            ),
          ),
          url: v.string(),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'cloudflare_worker_rule_patch' }),
)

export type CloudflareWorkerRulePatch = v.InferOutput<typeof CloudflareWorkerRulePatchSchema>

export const CloudflareWorkerRulePostSchema = v.pipe(
  v.strictObject({
    requestMode: v.pipe(
      v.picklist(['single', 'batch']),
      v.description(
        'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
      ),
      v.metadata({ examples: ['single'] }),
    ),
    ruleType: v.pipe(
      v.literal('http/cloudflare-worker'),
      v.description(
        'The type of rule. In this case Cloudflare Worker. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      ),
    ),
    source: RuleSourceSchema,
    status: v.optional(
      v.pipe(
        v.picklist(['enabled', 'disabled']),
        v.description('The status of the rule. Rules can be enabled or disabled.'),
        v.metadata({ examples: ['enabled'] }),
      ),
    ),
    target: v.strictObject({
      headers: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                name: v.pipe(v.string(), v.description('The name of the header.')),
                value: v.pipe(v.string(), v.description('The value of the header.')),
              }),
            ),
          ),
          v.description(
            "If you have additional information to send, you'll need to include the relevant headers.",
          ),
        ),
      ),
      signingKeyId: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
          ),
        ),
      ),
      url: v.string(),
    }),
  }),
  v.metadata({ ref: 'cloudflare_worker_rule_post' }),
)

export type CloudflareWorkerRulePost = v.InferOutput<typeof CloudflareWorkerRulePostSchema>

export const CloudflareWorkerRuleResponseSchema = v.pipe(
  v.strictObject({
    _links: v.optional(v.nullable(v.object({}))),
    appId: v.optional(
      v.pipe(
        v.string(),
        v.description('The Ably application ID.'),
        v.metadata({ examples: ['28GY6a'] }),
      ),
    ),
    created: v.optional(
      v.pipe(
        v.number(),
        v.description('Unix timestamp representing the date and time of creation of the rule.'),
        v.metadata({ examples: [1602844091815] }),
      ),
    ),
    id: v.optional(
      v.pipe(v.string(), v.description('The rule ID.'), v.metadata({ examples: ['83IzAB'] })),
    ),
    modified: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Unix timestamp representing the date and time of last modification of the rule.',
        ),
        v.metadata({ examples: [1614679682091] }),
      ),
    ),
    requestMode: v.pipe(
      v.picklist(['single', 'batch']),
      v.description(
        'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
      ),
      v.metadata({ examples: ['single'] }),
    ),
    ruleType: v.pipe(
      v.literal('http/cloudflare-worker'),
      v.description(
        'The type of rule. In this case Cloudflare Worker. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      ),
      v.metadata({ examples: ['http/cloudflare-worker'] }),
    ),
    source: RuleSourceSchema,
    status: v.optional(
      v.pipe(
        v.picklist(['enabled', 'disabled']),
        v.description('The status of the rule. Rules can be enabled or disabled.'),
        v.metadata({ examples: ['enabled'] }),
      ),
    ),
    target: v.strictObject({
      headers: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                name: v.pipe(v.string(), v.description('The name of the header.')),
                value: v.pipe(v.string(), v.description('The value of the header.')),
              }),
            ),
          ),
          v.description(
            "If you have additional information to send, you'll need to include the relevant headers.",
          ),
        ),
      ),
      signingKeyId: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
          ),
        ),
      ),
      url: v.string(),
    }),
    version: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'cloudflare_worker_rule_response' }),
)

export type CloudflareWorkerRuleResponse = v.InferOutput<typeof CloudflareWorkerRuleResponseSchema>

export const ErrorSchema = v.pipe(
  v.strictObject({
    code: v.pipe(v.pipe(v.number(), v.integer()), v.description('The HTTP status code returned.')),
    details: v.optional(
      v.pipe(
        v.nullable(v.object({})),
        v.description('Any additional details about the error message.'),
      ),
    ),
    href: v.pipe(v.string(), v.description('The URL to documentation about the error code.')),
    message: v.pipe(v.string(), v.description('The error message.')),
    statusCode: v.pipe(v.pipe(v.number(), v.integer()), v.description('The Ably error code.')),
  }),
  v.metadata({ ref: 'error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const GoogleCloudFunctionRulePatchSchema = v.pipe(
  v.partial(
    v.strictObject({
      requestMode: v.pipe(
        v.picklist(['single', 'batch']),
        v.description(
          'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
        ),
        v.metadata({ examples: ['single'] }),
      ),
      ruleType: v.pipe(
        v.literal('http/google-cloud-function'),
        v.description(
          'The type of rule. In this case Google Cloud Function. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
        ),
      ),
      source: RuleSourceSchema,
      status: v.pipe(
        v.picklist(['enabled', 'disabled']),
        v.description('The status of the rule. Rules can be enabled or disabled.'),
        v.metadata({ examples: ['enabled'] }),
      ),
      target: v.partial(
        v.strictObject({
          enveloped: v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
            ),
          ),
          format: v.pipe(v.literal('json'), v.description('JSON provides a text-based encoding.')),
          functionName: v.pipe(
            v.string(),
            v.description('The name of your Google Cloud Function.'),
          ),
          headers: v.pipe(
            v.array(
              v.partial(
                v.object({
                  name: v.pipe(v.string(), v.description('The name of the header.')),
                  value: v.pipe(v.string(), v.description('The value of the header.')),
                }),
              ),
            ),
            v.description(
              "If you have additional information to send, you'll need to include the relevant headers.",
            ),
          ),
          projectId: v.pipe(
            v.string(),
            v.description(
              'The project ID for your Google Cloud Project that was generated when you created your project.',
            ),
          ),
          region: v.pipe(
            v.string(),
            v.description(
              'The region in which your Google Cloud Function is hosted. See the <a href="https://cloud.google.com/compute/docs/regions-zones/">Google documentation</a> for more details.',
            ),
            v.metadata({ examples: ['us-west1'] }),
          ),
          signingKeyId: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
            ),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'google_cloud_function_rule_patch' }),
)

export type GoogleCloudFunctionRulePatch = v.InferOutput<typeof GoogleCloudFunctionRulePatchSchema>

export const GoogleCloudFunctionRulePostSchema = v.pipe(
  v.strictObject({
    requestMode: v.pipe(
      v.picklist(['single', 'batch']),
      v.description(
        'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
      ),
      v.metadata({ examples: ['single'] }),
    ),
    ruleType: v.pipe(
      v.literal('http/google-cloud-function'),
      v.description(
        'The type of rule. In this case Google Cloud Function. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      ),
    ),
    source: RuleSourceSchema,
    target: v.strictObject({
      enveloped: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
          ),
        ),
      ),
      format: v.optional(
        v.pipe(v.literal('json'), v.description('JSON provides a text-based encoding.')),
      ),
      functionName: v.pipe(v.string(), v.description('The name of your Google Cloud Function.')),
      headers: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                name: v.pipe(v.string(), v.description('The name of the header.')),
                value: v.pipe(v.string(), v.description('The value of the header.')),
              }),
            ),
          ),
          v.description(
            "If you have additional information to send, you'll need to include the relevant headers.",
          ),
        ),
      ),
      projectId: v.pipe(
        v.string(),
        v.description(
          'The project ID for your Google Cloud Project that was generated when you created your project.',
        ),
      ),
      region: v.pipe(
        v.string(),
        v.description(
          'The region in which your Google Cloud Function is hosted. See the <a href="https://cloud.google.com/compute/docs/regions-zones/">Google documentation</a> for more details.',
        ),
        v.metadata({ examples: ['us-west1'] }),
      ),
      signingKeyId: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
          ),
        ),
      ),
    }),
  }),
  v.metadata({ ref: 'google_cloud_function_rule_post' }),
)

export type GoogleCloudFunctionRulePost = v.InferOutput<typeof GoogleCloudFunctionRulePostSchema>

export const GoogleCloudFunctionRuleResponseSchema = v.pipe(
  v.strictObject({
    _links: v.optional(v.nullable(v.object({}))),
    appId: v.optional(
      v.pipe(
        v.string(),
        v.description('The Ably application ID.'),
        v.metadata({ examples: ['28GY6a'] }),
      ),
    ),
    created: v.optional(
      v.pipe(
        v.number(),
        v.description('Unix timestamp representing the date and time of creation of the rule.'),
        v.metadata({ examples: [1602844091815] }),
      ),
    ),
    id: v.optional(
      v.pipe(v.string(), v.description('The rule ID.'), v.metadata({ examples: ['83IzAB'] })),
    ),
    modified: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Unix timestamp representing the date and time of last modification of the rule.',
        ),
        v.metadata({ examples: [1614679682091] }),
      ),
    ),
    requestMode: v.pipe(
      v.picklist(['single', 'batch']),
      v.description(
        'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
      ),
      v.metadata({ examples: ['single'] }),
    ),
    ruleType: v.pipe(
      v.literal('http/google-cloud-function'),
      v.description(
        'The type of rule. In this case Google Cloud Function. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      ),
    ),
    source: RuleSourceSchema,
    status: v.optional(
      v.pipe(
        v.picklist(['enabled', 'disabled']),
        v.description('The status of the rule. Rules can be enabled or disabled.'),
        v.metadata({ examples: ['enabled'] }),
      ),
    ),
    target: v.strictObject({
      enveloped: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
          ),
        ),
      ),
      format: v.optional(
        v.pipe(v.literal('json'), v.description('JSON provides a text-based encoding.')),
      ),
      functionName: v.pipe(v.string(), v.description('The name of your Google Cloud Function.')),
      headers: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                name: v.pipe(v.string(), v.description('The name of the header.')),
                value: v.pipe(v.string(), v.description('The value of the header.')),
              }),
            ),
          ),
          v.description(
            "If you have additional information to send, you'll need to include the relevant headers.",
          ),
        ),
      ),
      projectId: v.pipe(
        v.string(),
        v.description(
          'The project ID for your Google Cloud Project that was generated when you created your project.',
        ),
      ),
      region: v.pipe(
        v.string(),
        v.description(
          'The region in which your Google Cloud Function is hosted. See the <a href="https://cloud.google.com/compute/docs/regions-zones/">Google documentation</a> for more details.',
        ),
        v.metadata({ examples: ['us-west1'] }),
      ),
      signingKeyId: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
          ),
        ),
      ),
    }),
    version: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'google_cloud_function_rule_response' }),
)

export type GoogleCloudFunctionRuleResponse = v.InferOutput<
  typeof GoogleCloudFunctionRuleResponseSchema
>

export const HttpRulePatchSchema = v.pipe(
  v.partial(
    v.strictObject({
      requestMode: v.pipe(
        v.picklist(['single', 'batch']),
        v.description(
          'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
        ),
        v.metadata({ examples: ['single'] }),
      ),
      ruleType: v.pipe(
        v.literal('http'),
        v.description(
          'The type of rule. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
        ),
      ),
      source: RuleSourceSchema,
      status: v.pipe(
        v.picklist(['enabled', 'disabled']),
        v.description('The status of the rule. Rules can be enabled or disabled.'),
        v.metadata({ examples: ['enabled'] }),
      ),
      target: v.partial(
        v.strictObject({
          enveloped: v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
            ),
          ),
          format: v.pipe(
            v.picklist(['json', 'msgpack']),
            v.description(
              'JSON provides a simpler text-based encoding, whereas MsgPack provides a more efficient binary encoding.',
            ),
          ),
          headers: v.pipe(
            v.array(
              v.partial(
                v.object({
                  name: v.pipe(v.string(), v.description('The name of the header.')),
                  value: v.pipe(v.string(), v.description('The value of the header.')),
                }),
              ),
            ),
            v.description(
              "If you have additional information to send, you'll need to include the relevant headers.",
            ),
          ),
          signingKeyId: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
            ),
          ),
          url: v.string(),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'http_rule_patch' }),
)

export type HttpRulePatch = v.InferOutput<typeof HttpRulePatchSchema>

export const HttpRulePostSchema = v.pipe(
  v.strictObject({
    requestMode: v.pipe(
      v.picklist(['single', 'batch']),
      v.description(
        'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
      ),
      v.metadata({ examples: ['single'] }),
    ),
    ruleType: v.pipe(
      v.literal('http'),
      v.description(
        'The type of rule. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      ),
    ),
    source: RuleSourceSchema,
    status: v.optional(
      v.pipe(
        v.picklist(['enabled', 'disabled']),
        v.description('The status of the rule. Rules can be enabled or disabled.'),
        v.metadata({ examples: ['enabled'] }),
      ),
    ),
    target: v.strictObject({
      enveloped: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
          ),
        ),
      ),
      format: v.pipe(
        v.picklist(['json', 'msgpack']),
        v.description(
          'JSON provides a simpler text-based encoding, whereas MsgPack provides a more efficient binary encoding.',
        ),
      ),
      headers: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                name: v.pipe(v.string(), v.description('The name of the header.')),
                value: v.pipe(v.string(), v.description('The value of the header.')),
              }),
            ),
          ),
          v.description(
            "If you have additional information to send, you'll need to include the relevant headers.",
          ),
        ),
      ),
      signingKeyId: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
          ),
        ),
      ),
      url: v.pipe(
        v.string(),
        v.description('The URL of the endpoint that is invoked when events occur on Ably.'),
      ),
    }),
  }),
  v.metadata({ ref: 'http_rule_post' }),
)

export type HttpRulePost = v.InferOutput<typeof HttpRulePostSchema>

export const HttpRuleResponseSchema = v.pipe(
  v.strictObject({
    _links: v.optional(v.nullable(v.object({}))),
    appId: v.optional(
      v.pipe(
        v.string(),
        v.description('The Ably application ID.'),
        v.metadata({ examples: ['28GY6a'] }),
      ),
    ),
    created: v.optional(
      v.pipe(
        v.number(),
        v.description('Unix timestamp representing the date and time of creation of the rule.'),
        v.metadata({ examples: [1602844091815] }),
      ),
    ),
    id: v.optional(
      v.pipe(v.string(), v.description('The rule ID.'), v.metadata({ examples: ['83IzAB'] })),
    ),
    modified: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Unix timestamp representing the date and time of last modification of the rule.',
        ),
        v.metadata({ examples: [1614679682091] }),
      ),
    ),
    requestMode: v.pipe(
      v.picklist(['single', 'batch']),
      v.description(
        'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
      ),
      v.metadata({ examples: ['single'] }),
    ),
    ruleType: v.pipe(
      v.literal('http'),
      v.description(
        'The type of rule. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      ),
    ),
    source: RuleSourceSchema,
    status: v.optional(
      v.pipe(
        v.picklist(['enabled', 'disabled']),
        v.description('The status of the rule. Rules can be enabled or disabled.'),
        v.metadata({ examples: ['enabled'] }),
      ),
    ),
    target: v.strictObject({
      enveloped: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
          ),
        ),
      ),
      format: v.pipe(
        v.picklist(['json', 'msgpack']),
        v.description(
          'JSON provides a simpler text-based encoding, whereas MsgPack provides a more efficient binary encoding.',
        ),
      ),
      headers: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                name: v.pipe(v.string(), v.description('The name of the header.')),
                value: v.pipe(v.string(), v.description('The value of the header.')),
              }),
            ),
          ),
          v.description(
            "If you have additional information to send, you'll need to include the relevant headers.",
          ),
        ),
      ),
      signingKeyId: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
          ),
        ),
      ),
      url: v.string(),
    }),
    version: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'http_rule_response' }),
)

export type HttpRuleResponse = v.InferOutput<typeof HttpRuleResponseSchema>

export const IftttRulePatchSchema = v.pipe(v.any(), v.metadata({ ref: 'ifttt_rule_patch' }))

export type IftttRulePatch = v.InferOutput<typeof IftttRulePatchSchema>

export const IftttRulePostSchema = v.pipe(
  v.strictObject({
    requestMode: v.pipe(
      v.literal('single'),
      v.description(
        'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
      ),
      v.metadata({ examples: ['single'] }),
    ),
    ruleType: v.pipe(
      v.literal('http/ifttt'),
      v.description(
        'The type of rule. In this case IFTTT. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      ),
    ),
    source: RuleSourceSchema,
    status: v.optional(
      v.pipe(
        v.picklist(['enabled', 'disabled']),
        v.description('The status of the rule. Rules can be enabled or disabled.'),
        v.metadata({ examples: ['enabled'] }),
      ),
    ),
    target: v.strictObject({ eventName: v.string(), webhookKey: v.string() }),
  }),
  v.metadata({ ref: 'ifttt_rule_post' }),
)

export type IftttRulePost = v.InferOutput<typeof IftttRulePostSchema>

export const IftttRuleResponseSchema = v.pipe(
  v.strictObject({
    _links: v.optional(v.nullable(v.object({}))),
    appId: v.optional(
      v.pipe(
        v.string(),
        v.description('The Ably application ID.'),
        v.metadata({ examples: ['28GY6a'] }),
      ),
    ),
    created: v.optional(
      v.pipe(
        v.number(),
        v.description('Unix timestamp representing the date and time of creation of the rule.'),
        v.metadata({ examples: [1602844091815] }),
      ),
    ),
    id: v.optional(
      v.pipe(v.string(), v.description('The rule ID.'), v.metadata({ examples: ['83IzAB'] })),
    ),
    modified: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Unix timestamp representing the date and time of last modification of the rule.',
        ),
        v.metadata({ examples: [1614679682091] }),
      ),
    ),
    requestMode: v.pipe(
      v.literal('single'),
      v.description(
        'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
      ),
      v.metadata({ examples: ['single'] }),
    ),
    ruleType: v.pipe(
      v.literal('http/ifttt'),
      v.description(
        'The type of rule. In this case IFTTT. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      ),
    ),
    source: RuleSourceSchema,
    status: v.optional(
      v.pipe(
        v.picklist(['enabled', 'disabled']),
        v.description('The status of the rule. Rules can be enabled or disabled.'),
        v.metadata({ examples: ['enabled'] }),
      ),
    ),
    target: v.strictObject({ eventName: v.string(), webhookKey: v.string() }),
    version: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'ifttt_rule_response' }),
)

export type IftttRuleResponse = v.InferOutput<typeof IftttRuleResponseSchema>

export const KeyPatchSchema = v.pipe(
  v.partial(
    v.strictObject({
      capabilities: v.pipe(
        v.array(
          v.picklist([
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
        v.description(
          'The capabilities that this key has. More information on capabilities can be found in the <a href="https://ably.com/documentation/core-features/authentication#capabilities-explained">Ably documentation</a>.',
        ),
      ),
      channels: v.pipe(
        v.string(),
        v.description('Specify the channels and queues that this key can be used with.'),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name for your API key. This is a friendly name for your reference.'),
      ),
    }),
  ),
  v.metadata({ ref: 'key_patch' }),
)

export type KeyPatch = v.InferOutput<typeof KeyPatchSchema>

export const KeyPostSchema = v.pipe(
  v.strictObject({
    capabilities: v.pipe(
      v.array(
        v.picklist([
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
      v.description(
        'The capabilities that this key has. More information on capabilities can be found in the <a href="https://ably.com/documentation/core-features/authentication#capabilities-explained">Ably documentation</a>.',
      ),
    ),
    channels: v.pipe(
      v.string(),
      v.description('Specify the channels and queues that this key can be used with.'),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name for your API key. This is a friendly name for your reference.'),
    ),
  }),
  v.metadata({ ref: 'key_post' }),
)

export type KeyPost = v.InferOutput<typeof KeyPostSchema>

export const KeyResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      appId: v.pipe(
        v.string(),
        v.description('The Ably application ID which this key is associated with.'),
        v.metadata({ examples: ['28GY6a'] }),
      ),
      capability: v.pipe(
        v.record(
          v.string(),
          v.array(
            v.picklist([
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
        ),
        v.description(
          'The capabilities that this key has. More information on capabilities can be found in the <a href="https://ably.com/documentation/core-features/authentication#capabilities-explained">Ably documentation</a>.',
        ),
      ),
      created: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Unix timestamp representing the date and time of creation of the key.'),
        v.metadata({ examples: [1602844091815] }),
      ),
      id: v.pipe(v.string(), v.description('The key ID.')),
      key: v.pipe(v.string(), v.description('The complete API key including API secret.')),
      modified: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Unix timestamp representing the date and time of the last modification of the key.',
        ),
        v.metadata({ examples: [1614679682091] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the application this key is associated with.'),
      ),
    }),
  ),
  v.metadata({ ref: 'key_response' }),
)

export type KeyResponse = v.InferOutput<typeof KeyResponseSchema>

export const MeSchema = v.pipe(
  v.partial(
    v.strictObject({
      account: v.strictObject({
        id: v.pipe(
          v.string(),
          v.description('The account ID.'),
          v.metadata({ examples: ['VpWaOA'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the account.'),
          v.metadata({ examples: ['Free account'] }),
        ),
      }),
      token: v.strictObject({
        capabilities: v.pipe(
          v.array(v.string()),
          v.description(
            'An array containing the access capabilities associated with the access token.',
          ),
          v.metadata({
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
        ),
        id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The token ID. This is a UUID.'),
          v.metadata({ examples: ['C95837C9-184B-4CC2-8779-B769F960FADB'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The friendly name for the token.'),
          v.metadata({ examples: ['My Token'] }),
        ),
      }),
      user: v.strictObject({
        email: v.pipe(
          v.string(),
          v.description('Email address of the user associated with the account.'),
        ),
        id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The user ID associated with the account. This is a UUID.'),
          v.metadata({ examples: ['C95837C9-184B-4CC2-8779-B769F960FADB'] }),
        ),
      }),
    }),
  ),
  v.metadata({ ref: 'me' }),
)

export type Me = v.InferOutput<typeof MeSchema>

export const NamespacePatchSchema = v.pipe(
  v.strictObject({
    authenticated: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'If `true`, clients will not be permitted to use (including to attach, publish, or subscribe) any channels within this namespace unless they are identified, that is, authenticated using a client ID. See the <a href="https://knowledge.ably.com/authenticated-and-identified-clients">Ably knowledge base/a> for more details.',
      ),
      v.metadata({ examples: [false] }),
    ),
    persistLast: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'If `true`, the last message published on a channel will be stored for 365 days. You can access the stored message only by using the channel rewind mechanism and attaching with rewind=1. Please note that for each message stored, an additional message is deducted from your monthly allocation.',
      ),
      v.metadata({ examples: [false] }),
    ),
    persisted: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'If `true`, all messages on a channel will be stored for 24 hours. You can access stored messages via the History API. Please note that for each message stored, an additional message is deducted from your monthly allocation.',
      ),
      v.metadata({ examples: [false] }),
    ),
    pushEnabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'If `true`, publishing messages with a push payload in the extras field is permitted and can trigger the delivery of a native push notification to registered devices for the channel.',
      ),
      v.metadata({ examples: [false] }),
    ),
    tlsOnly: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'If `true`, only clients that are connected using TLS will be permitted to subscribe to any channels within this namespace.',
      ),
      v.metadata({ examples: [false] }),
    ),
  }),
  v.metadata({ ref: 'namespace_patch' }),
)

export type NamespacePatch = v.InferOutput<typeof NamespacePatchSchema>

export const NamespacePostSchema = v.pipe(
  v.strictObject({
    authenticated: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'If `true`, clients will not be permitted to use (including to attach, publish, or subscribe) any channels within this namespace unless they are identified, that is, authenticated using a client ID. See the <a href="https://knowledge.ably.com/authenticated-and-identified-clients">Ably Knowledge base</a> for more details.',
      ),
      v.metadata({ examples: [false] }),
    ),
    id: v.pipe(
      v.string(),
      v.description(
        'The namespace or channel name that the channel rule will apply to. For example, if you specify `namespace` the namespace will be set to `namespace` and will match with channels `namespace:*` and `namespace`.',
      ),
      v.metadata({ examples: ['namespace'] }),
    ),
    persistLast: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'If `true`, the last message published on a channel will be stored for 365 days. You can access the stored message only by using the channel rewind mechanism and attaching with rewind=1. Please note that for each message stored, an additional message is deducted from your monthly allocation.',
      ),
      v.metadata({ examples: [false] }),
    ),
    persisted: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'If `true`, all messages on a channel will be stored for 24 hours. You can access stored messages via the History API. Please note that for each message stored, an additional message is deducted from your monthly allocation.',
      ),
      v.metadata({ examples: [false] }),
    ),
    pushEnabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'If `true`, publishing messages with a push payload in the extras field is permitted and can trigger the delivery of a native push notification to registered devices for the channel.',
      ),
      v.metadata({ examples: [false] }),
    ),
    tlsOnly: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'If `true`, only clients that are connected using TLS will be permitted to subscribe to any channels within this namespace.',
      ),
      v.metadata({ examples: [false] }),
    ),
  }),
  v.metadata({ ref: 'namespace_post' }),
)

export type NamespacePost = v.InferOutput<typeof NamespacePostSchema>

export const NamespaceResponseSchema = v.pipe(
  v.strictObject({
    authenticated: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'If `true`, clients will not be permitted to use (including to attach, publish, or subscribe) any channels within this namespace unless they are identified, that is, authenticated using a client ID. See the <a href="https://knowledge.ably.com/authenticated-and-identified-clients">Ably knowledge base</a> for more details.',
      ),
      v.metadata({ examples: [false] }),
    ),
    created: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Unix timestamp representing the date and time of creation of the namespace.',
        ),
        v.metadata({ examples: [1602844091815] }),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The namespace or channel name that the channel rule will apply to. For example, if you specify `namespace` the namespace will be set to `namespace` and will match with channels `namespace:*` and `namespace`.',
        ),
        v.metadata({ examples: ['namespace'] }),
      ),
    ),
    modified: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Unix timestamp representing the date and time of last modification of the namespace.',
        ),
        v.metadata({ examples: [1614679682091] }),
      ),
    ),
    persistLast: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'If `true`, the last message published on a channel will be stored for 365 days. You can access the stored message only by using the channel rewind mechanism and attaching with rewind=1. Please note that for each message stored, an additional message is deducted from your monthly allocation.',
      ),
      v.metadata({ examples: [false] }),
    ),
    persisted: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'If `true`, all messages on a channel will be stored for 24 hours. You can access stored messages via the History API. Please note that for each message stored, an additional message is deducted from your monthly allocation.',
      ),
      v.metadata({ examples: [false] }),
    ),
    pushEnabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'If `true`, publishing messages with a push payload in the extras field is permitted and can trigger the delivery of a native push notification to registered devices for the channel.',
      ),
      v.metadata({ examples: [false] }),
    ),
    tlsOnly: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'If `true`, only clients that are connected using TLS will be permitted to subscribe to any channels within this namespace.',
      ),
      v.metadata({ examples: [false] }),
    ),
  }),
  v.metadata({ ref: 'namespace_response' }),
)

export type NamespaceResponse = v.InferOutput<typeof NamespaceResponseSchema>

export const QueueSchema = v.pipe(
  v.strictObject({
    maxLength: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Message limit in number of messages.'),
      v.metadata({ examples: [10000] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('A friendly name for your queue.'),
      v.metadata({ examples: ['My queue'] }),
    ),
    region: v.pipe(
      v.string(),
      v.description(
        'The data center region. US East (Virginia) or EU West (Ireland). Values are `us-east-1-a` or `eu-west-1-a`.',
      ),
      v.metadata({ examples: ['us-east-1-a'] }),
    ),
    ttl: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('TTL in minutes.'),
      v.metadata({ examples: [60] }),
    ),
  }),
  v.metadata({ ref: 'queue' }),
)

export type Queue = v.InferOutput<typeof QueueSchema>

export const QueueResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      amqp: v.partial(
        v.strictObject({
          queueName: v.pipe(
            v.string(),
            v.description('Name of the Ably queue.'),
            v.metadata({ examples: ['28AB6w:My queue'] }),
          ),
          uri: v.pipe(
            v.string(),
            v.description('URI for the AMQP queue interface.'),
            v.metadata({ examples: ['amqps://us-east-1-a-queue.ably.io:5671/shared'] }),
          ),
        }),
      ),
      appId: v.pipe(
        v.string(),
        v.description('The Ably application ID.'),
        v.metadata({ examples: ['28AB6w'] }),
      ),
      deadletter: v.pipe(
        v.boolean(),
        v.description('A boolean that indicates whether this is a dead letter queue or not.'),
        v.metadata({ examples: [false] }),
      ),
      deadletterId: v.pipe(
        v.nullable(v.string()),
        v.metadata({ examples: ['28AB6w:us-east-1-a:deadletter'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The ID of the Ably queue'),
        v.metadata({ examples: ['28AB6w:us-east-1-a:My queue'] }),
      ),
      maxLength: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Message limit in number of messages.'),
        v.metadata({ examples: [10000] }),
      ),
      messages: v.pipe(
        v.partial(
          v.strictObject({
            ready: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description('The number of ready messages in the queue.'),
              v.metadata({ examples: [0] }),
            ),
            total: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description('The total number of messages in the queue.'),
              v.metadata({ examples: [0] }),
            ),
            unacknowledged: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description('The number of unacknowledged messages in the queue.'),
              v.metadata({ examples: [0] }),
            ),
          }),
        ),
        v.description('Details of messages in the queue.'),
      ),
      name: v.pipe(
        v.string(),
        v.description('The friendly name of the queue.'),
        v.metadata({ examples: ['My queue'] }),
      ),
      region: v.pipe(
        v.string(),
        v.description('The data center region for the queue.'),
        v.metadata({ examples: ['eu-west-1-a'] }),
      ),
      state: v.pipe(
        v.string(),
        v.description('The current state of the queue.'),
        v.metadata({ examples: ['Running'] }),
      ),
      stats: v.partial(
        v.strictObject({
          acknowledgementRate: v.pipe(
            v.nullable(v.number()),
            v.description(
              'The rate at which messages are acknowledged. Rate is messages per minute.',
            ),
          ),
          deliveryRate: v.pipe(
            v.nullable(v.number()),
            v.description(
              'The rate at which messages are delivered from the queue. Rate is messages per minute.',
            ),
          ),
          publishRate: v.pipe(
            v.nullable(v.number()),
            v.description(
              'The rate at which messages are published to the queue. Rate is messages per minute.',
            ),
          ),
        }),
      ),
      stomp: v.partial(
        v.strictObject({
          destination: v.pipe(
            v.string(),
            v.description('Destination queue.'),
            v.metadata({ examples: ['/amqp/queue/28AB6w:My queue'] }),
          ),
          host: v.pipe(
            v.string(),
            v.description('The host type for the queue.'),
            v.metadata({ examples: ['shared'] }),
          ),
          uri: v.pipe(
            v.string(),
            v.description('URI for the STOMP queue interface.'),
            v.metadata({ examples: ['stomp://us-east-1-a-queue.ably.io:61614'] }),
          ),
        }),
      ),
      ttl: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('TTL in minutes.'),
        v.metadata({ examples: [60] }),
      ),
    }),
  ),
  v.metadata({ ref: 'queue_response' }),
)

export type QueueResponse = v.InferOutput<typeof QueueResponseSchema>

export const RuleAttributesSchema = v.pipe(
  v.partial(
    v.strictObject({
      appId: v.pipe(
        v.string(),
        v.description('The Ably application ID.'),
        v.metadata({ examples: ['28GY6a'] }),
      ),
      created: v.pipe(
        v.number(),
        v.description('Unix timestamp representing the date and time of creation of the rule.'),
        v.metadata({ examples: [1602844091815] }),
      ),
      id: v.pipe(v.string(), v.description('The rule ID.'), v.metadata({ examples: ['83IzAB'] })),
      modified: v.pipe(
        v.number(),
        v.description(
          'Unix timestamp representing the date and time of last modification of the rule.',
        ),
        v.metadata({ examples: [1614679682091] }),
      ),
      status: v.pipe(
        v.picklist(['enabled', 'disabled']),
        v.description('The status of the rule. Rules can be enabled or disabled.'),
        v.metadata({ examples: ['enabled'] }),
      ),
      version: v.pipe(
        v.string(),
        v.description(
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'rule_attributes' }),
)

export type RuleAttributes = v.InferOutput<typeof RuleAttributesSchema>

export const ZapierRulePatchSchema = v.pipe(
  v.partial(
    v.strictObject({
      requestMode: v.pipe(
        v.picklist(['single', 'batch']),
        v.description(
          'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
        ),
        v.metadata({ examples: ['single'] }),
      ),
      ruleType: v.pipe(
        v.literal('http/zapier'),
        v.description(
          'The type of rule. In this case Zapier. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
        ),
      ),
      source: RuleSourceSchema,
      status: v.pipe(
        v.picklist(['enabled', 'disabled']),
        v.description('The status of the rule. Rules can be enabled or disabled.'),
        v.metadata({ examples: ['enabled'] }),
      ),
      target: v.partial(
        v.strictObject({
          headers: v.pipe(
            v.array(
              v.partial(
                v.object({
                  name: v.pipe(v.string(), v.description('The name of the header.')),
                  value: v.pipe(v.string(), v.description('The value of the header.')),
                }),
              ),
            ),
            v.description(
              "If you have additional information to send, you'll need to include the relevant headers.",
            ),
          ),
          signingKeyId: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
            ),
          ),
          url: v.string(),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'zapier_rule_patch' }),
)

export type ZapierRulePatch = v.InferOutput<typeof ZapierRulePatchSchema>

export const RulePatchSchema = v.pipe(
  v.union([
    v.intersect([HttpRulePatchSchema, v.object({ ruleType: v.literal('http') })]),
    v.intersect([IftttRulePatchSchema, v.object({ ruleType: v.literal('http/ifttt') })]),
    v.intersect([ZapierRulePatchSchema, v.object({ ruleType: v.literal('http/zapier') })]),
    v.intersect([
      CloudflareWorkerRulePatchSchema,
      v.object({ ruleType: v.literal('http/cloudflare-worker') }),
    ]),
    v.intersect([
      AzureFunctionRulePatchSchema,
      v.object({ ruleType: v.literal('http/azure-function') }),
    ]),
    v.intersect([
      GoogleCloudFunctionRulePatchSchema,
      v.object({ ruleType: v.literal('http/google-cloud-function') }),
    ]),
    v.intersect([AwsLambdaRulePatchSchema, v.object({ ruleType: v.literal('aws/lambda') })]),
    v.intersect([AwsKinesisRulePatchSchema, v.object({ ruleType: v.literal('aws/kinesis') })]),
    v.intersect([AwsSqsRulePatchSchema, v.object({ ruleType: v.literal('aws/sqs') })]),
    v.intersect([AmqpRulePatchSchema, v.object({ ruleType: v.literal('amqp') })]),
    v.intersect([AmqpExternalRulePatchSchema, v.object({ ruleType: v.literal('amqp/external') })]),
  ]),
  v.metadata({ ref: 'rule_patch' }),
)

export type RulePatch = v.InferOutput<typeof RulePatchSchema>

export const ZapierRulePostSchema = v.pipe(
  v.strictObject({
    requestMode: v.pipe(
      v.picklist(['single', 'batch']),
      v.description(
        'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
      ),
      v.metadata({ examples: ['single'] }),
    ),
    ruleType: v.pipe(
      v.literal('http/zapier'),
      v.description(
        'The type of rule. In this case Zapier. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      ),
    ),
    source: RuleSourceSchema,
    status: v.optional(
      v.pipe(
        v.picklist(['enabled', 'disabled']),
        v.description('The status of the rule. Rules can be enabled or disabled.'),
        v.metadata({ examples: ['enabled'] }),
      ),
    ),
    target: v.strictObject({
      headers: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                name: v.pipe(v.string(), v.description('The name of the header.')),
                value: v.pipe(v.string(), v.description('The value of the header.')),
              }),
            ),
          ),
          v.description(
            "If you have additional information to send, you'll need to include the relevant headers.",
          ),
        ),
      ),
      signingKeyId: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
          ),
        ),
      ),
      url: v.string(),
    }),
  }),
  v.metadata({ ref: 'zapier_rule_post' }),
)

export type ZapierRulePost = v.InferOutput<typeof ZapierRulePostSchema>

export const UnsupportedRuleResponseSchema = v.pipe(
  v.strictObject({
    _links: v.optional(v.nullable(v.object({}))),
    appId: v.optional(
      v.pipe(
        v.string(),
        v.description('The Ably application ID.'),
        v.metadata({ examples: ['28GY6a'] }),
      ),
    ),
    created: v.optional(
      v.pipe(
        v.number(),
        v.description('Unix timestamp representing the date and time of creation of the rule.'),
        v.metadata({ examples: [1602844091815] }),
      ),
    ),
    id: v.optional(
      v.pipe(v.string(), v.description('The rule ID.'), v.metadata({ examples: ['83IzAB'] })),
    ),
    modified: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Unix timestamp representing the date and time of last modification of the rule.',
        ),
        v.metadata({ examples: [1614679682091] }),
      ),
    ),
    requestMode: v.pipe(
      v.picklist(['single', 'batch']),
      v.description(
        'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
      ),
      v.metadata({ examples: ['single'] }),
    ),
    ruleType: v.pipe(
      v.literal('unsupported'),
      v.description('This rule type is currently unsupported.'),
    ),
    source: RuleSourceSchema,
    status: v.optional(
      v.pipe(
        v.picklist(['enabled', 'disabled']),
        v.description('The status of the rule. Rules can be enabled or disabled.'),
        v.metadata({ examples: ['enabled'] }),
      ),
    ),
    target: v.strictObject({ url: v.string() }),
    version: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'unsupported_rule_response' }),
)

export type UnsupportedRuleResponse = v.InferOutput<typeof UnsupportedRuleResponseSchema>

export const RulePostSchema = v.pipe(
  v.union([
    v.intersect([HttpRulePostSchema, v.object({ ruleType: v.literal('http') })]),
    v.intersect([IftttRulePostSchema, v.object({ ruleType: v.literal('http/ifttt') })]),
    v.intersect([ZapierRulePostSchema, v.object({ ruleType: v.literal('http/zapier') })]),
    v.intersect([
      CloudflareWorkerRulePostSchema,
      v.object({ ruleType: v.literal('http/cloudflare-worker') }),
    ]),
    v.intersect([
      AzureFunctionRulePostSchema,
      v.object({ ruleType: v.literal('http/azure-function') }),
    ]),
    v.intersect([
      GoogleCloudFunctionRulePostSchema,
      v.object({ ruleType: v.literal('http/google-cloud-function') }),
    ]),
    v.intersect([AwsLambdaRulePostSchema, v.object({ ruleType: v.literal('aws/lambda') })]),
    v.intersect([AwsKinesisRulePostSchema, v.object({ ruleType: v.literal('aws/kinesis') })]),
    v.intersect([AwsSqsRulePostSchema, v.object({ ruleType: v.literal('aws/sqs') })]),
    v.intersect([AmqpRulePostSchema, v.object({ ruleType: v.literal('amqp') })]),
    v.intersect([AmqpExternalRulePostSchema, v.object({ ruleType: v.literal('amqp/external') })]),
    v.intersect([UnsupportedRuleResponseSchema, v.object({ ruleType: v.literal('unsupported') })]),
  ]),
  v.metadata({ ref: 'rule_post' }),
)

export type RulePost = v.InferOutput<typeof RulePostSchema>

export const ZapierRuleResponseSchema = v.pipe(
  v.strictObject({
    _links: v.optional(v.nullable(v.object({}))),
    appId: v.optional(
      v.pipe(
        v.string(),
        v.description('The Ably application ID.'),
        v.metadata({ examples: ['28GY6a'] }),
      ),
    ),
    created: v.optional(
      v.pipe(
        v.number(),
        v.description('Unix timestamp representing the date and time of creation of the rule.'),
        v.metadata({ examples: [1602844091815] }),
      ),
    ),
    id: v.optional(
      v.pipe(v.string(), v.description('The rule ID.'), v.metadata({ examples: ['83IzAB'] })),
    ),
    modified: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Unix timestamp representing the date and time of last modification of the rule.',
        ),
        v.metadata({ examples: [1614679682091] }),
      ),
    ),
    requestMode: v.pipe(
      v.picklist(['single', 'batch']),
      v.description(
        'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
      ),
      v.metadata({ examples: ['single'] }),
    ),
    ruleType: v.pipe(
      v.literal('http/zapier'),
      v.description(
        'The type of rule. In this case Zapier. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      ),
    ),
    source: RuleSourceSchema,
    status: v.optional(
      v.pipe(
        v.picklist(['enabled', 'disabled']),
        v.description('The status of the rule. Rules can be enabled or disabled.'),
        v.metadata({ examples: ['enabled'] }),
      ),
    ),
    target: v.strictObject({
      headers: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                name: v.pipe(v.string(), v.description('The name of the header.')),
                value: v.pipe(v.string(), v.description('The value of the header.')),
              }),
            ),
          ),
          v.description(
            "If you have additional information to send, you'll need to include the relevant headers.",
          ),
        ),
      ),
      signingKeyId: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
          ),
        ),
      ),
      url: v.string(),
    }),
    version: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'zapier_rule_response' }),
)

export type ZapierRuleResponse = v.InferOutput<typeof ZapierRuleResponseSchema>

export const RuleResponseSchema = v.pipe(
  v.union([
    v.intersect([HttpRuleResponseSchema, v.object({ ruleType: v.literal('http') })]),
    v.intersect([IftttRuleResponseSchema, v.object({ ruleType: v.literal('http/ifttt') })]),
    v.intersect([ZapierRuleResponseSchema, v.object({ ruleType: v.literal('http/zapier') })]),
    v.intersect([
      CloudflareWorkerRuleResponseSchema,
      v.object({ ruleType: v.literal('http/cloudflare-worker') }),
    ]),
    v.intersect([
      AzureFunctionRuleResponseSchema,
      v.object({ ruleType: v.literal('http/azure-function') }),
    ]),
    v.intersect([
      GoogleCloudFunctionRuleResponseSchema,
      v.object({ ruleType: v.literal('http/google-cloud-function') }),
    ]),
    v.intersect([AwsLambdaRuleResponseSchema, v.object({ ruleType: v.literal('aws/lambda') })]),
    v.intersect([AwsKinesisRuleResponseSchema, v.object({ ruleType: v.literal('aws/kinesis') })]),
    v.intersect([AwsSqsRuleResponseSchema, v.object({ ruleType: v.literal('aws/sqs') })]),
    v.intersect([AmqpRuleResponseSchema, v.object({ ruleType: v.literal('amqp') })]),
    v.intersect([
      AmqpExternalRuleResponseSchema,
      v.object({ ruleType: v.literal('amqp/external') }),
    ]),
  ]),
  v.metadata({ ref: 'rule_response' }),
)

export type RuleResponse = v.InferOutput<typeof RuleResponseSchema>

export const RuleSourcePatchSchema = v.pipe(
  v.partial(
    v.strictObject({
      channelFilter: v.pipe(
        v.string(),
        v.description(
          'This field allows you to filter your rule based on a regular expression that is matched against the complete channel name. Leave this empty if you want the rule to apply to all channels.',
        ),
      ),
      type: v.pipe(
        v.picklist([
          'channel.message',
          'channel.presence',
          'channel.lifecycle',
          'channel.occupancy',
        ]),
        v.description(
          'The type `channel.message` delivers all messages published on a channel. The type `channel.presence` delivers all enter, update and leave events for members present on a channel. The type `channel.lifecycle` events for this rule type are currently not supported. Get in touch (https://ably.com/contact) if you need this feature. The type `channel.occupancy` delivers all occupancy events for the channel.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'rule_source_patch' }),
)

export type RuleSourcePatch = v.InferOutput<typeof RuleSourcePatchSchema>

export const BearerAuthSecurityScheme = {
  description:
    'Control API uses bearer authentication. You need to generate an access token for use with this API. More details can be found in the <a href="https://ably.com/documentation/control-api/#authentication">Ably documentation</a>.',
  scheme: 'bearer',
  type: 'http',
}
