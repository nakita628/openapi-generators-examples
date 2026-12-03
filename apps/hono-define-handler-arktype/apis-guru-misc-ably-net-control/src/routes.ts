import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const RuleSourceSchema = type({
  channelFilter: type('string').describe(
    'This field allows you to filter your rule based on a regular expression that is matched against the complete channel name. Leave this empty if you want the rule to apply to all channels.',
  ),
  type: type(
    "'channel.message' | 'channel.presence' | 'channel.lifecycle' | 'channel.occupancy'",
  ).describe(
    'The type `channel.message` delivers all messages published on a channel. The type `channel.presence` delivers all enter, update and leave events for members present on a channel. The type `channel.lifecycle` events for this rule type are currently not supported. Get in touch (https://ably.com/contact) if you need this feature. The type `channel.occupancy` delivers all occupancy events for the channel.',
  ),
  '+': 'reject',
})

export type RuleSource = typeof RuleSourceSchema.infer

export const AmqpExternalRulePatchSchema = type({
  'requestMode?': type("'single'").describe(
    'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
  ),
  'ruleType?': type("'amqp/external'").describe(
    'The type of rule. In this case AMQP external (using Firehose). See the <a href="https://ably.com/documentation/general/firehose">Ably documentation</a> for further information.',
  ),
  'source?': RuleSourceSchema,
  'status?': type("'enabled' | 'disabled'").describe(
    'The status of the rule. Rules can be enabled or disabled.',
  ),
  'target?': type({
    'enveloped?': type('boolean | null').describe(
      'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
    ),
    'format?': 'string',
    'headers?': type(
      type({
        'name?': type('string').describe('The name of the header.'),
        'value?': type('string').describe('The value of the header.'),
      }),
    )
      .array()
      .describe(
        "If you have additional information to send, you'll need to include the relevant headers.",
      ),
    'mandatoryRoute?': type('boolean').describe(
      'Reject delivery of the message if the route does not exist, otherwise fail silently.',
    ),
    'messageTtl?': type('number.integer').describe(
      'You can optionally override the default TTL on a queue and specify a TTL in minutes for messages to be persisted. It is unusual to change the default TTL, so if this field is left empty, the default TTL for the queue will be used.',
    ),
    'persistentMessages?': type('boolean').describe(
      'Marks the message as persistent, instructing the broker to write it to disk if it is in a durable queue.',
    ),
    'routingKey?': type('string').describe(
      'The AMQP routing key. See this <a href="https://knowledge.ably.com/what-is-the-format-of-the-routingkey-for-an-amqp-or-kinesis-reactor-rule">Ably knowledge base article</a> for details.',
    ),
    'url?': 'string',
    '+': 'reject',
  }),
  '+': 'reject',
})

export type AmqpExternalRulePatch = typeof AmqpExternalRulePatchSchema.infer

export const AmqpExternalRulePostSchema = type({
  requestMode: type("'single'").describe(
    'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
  ),
  ruleType: type("'amqp/external'").describe(
    'The type of rule. In this case AMQP external (using Firehose). See the <a href="https://ably.com/documentation/general/firehose">documentation</a> for further information.',
  ),
  source: RuleSourceSchema,
  target: type({
    'enveloped?': type('boolean | null').describe(
      'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
    ),
    'format?': 'string',
    'headers?': type(
      type({
        'name?': type('string').describe('The name of the header.'),
        'value?': type('string').describe('The value of the header.'),
      }),
    )
      .array()
      .describe(
        "If you have additional information to send, you'll need to include the relevant headers.",
      ),
    mandatoryRoute: type('boolean').describe(
      'Reject delivery of the message if the route does not exist, otherwise fail silently.',
    ),
    'messageTtl?': type('number.integer').describe(
      'You can optionally override the default TTL on a queue and specify a TTL in minutes for messages to be persisted. It is unusual to change the default TTL, so if this field is left empty, the default TTL for the queue will be used.',
    ),
    persistentMessages: type('boolean').describe(
      'Marks the message as persistent, instructing the broker to write it to disk if it is in a durable queue.',
    ),
    routingKey: type('string').describe(
      'The AMQP routing key. See this <a href="https://knowledge.ably.com/what-is-the-format-of-the-routingkey-for-an-amqp-or-kinesis-reactor-rule">Ably knowledge base article</a> for details.',
    ),
    url: 'string',
    '+': 'reject',
  }),
  '+': 'reject',
})

export type AmqpExternalRulePost = typeof AmqpExternalRulePostSchema.infer

export const AmqpExternalRuleResponseSchema = type({
  '_links?': type(type({})).or('null'),
  'appId?': type('string').describe('The Ably application ID.'),
  'created?': type('number').describe(
    'Unix timestamp representing the date and time of creation of the rule.',
  ),
  'id?': type('string').describe('The rule ID.'),
  'modified?': type('number').describe(
    'Unix timestamp representing the date and time of last modification of the rule.',
  ),
  requestMode: type("'single'").describe(
    'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
  ),
  ruleType: type("'amqp/external'").describe(
    'The type of rule. In this case AMQP external (using Firehose). See the <a href="https://ably.com/documentation/general/firehose">Ably documentation</a> for further information.',
  ),
  source: RuleSourceSchema,
  'status?': type("'enabled' | 'disabled'").describe(
    'The status of the rule. Rules can be enabled or disabled.',
  ),
  target: type({
    'enveloped?': type('boolean | null').describe(
      'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
    ),
    'format?': 'string',
    'headers?': type(
      type({
        'name?': type('string').describe('The name of the header.'),
        'value?': type('string').describe('The value of the header.'),
      }),
    )
      .array()
      .describe(
        "If you have additional information to send, you'll need to include the relevant headers.",
      ),
    mandatoryRoute: type('boolean').describe(
      'Reject delivery of the message if the route does not exist, otherwise fail silently.',
    ),
    'messageTtl?': type('number.integer').describe(
      'You can optionally override the default TTL on a queue and specify a TTL in minutes for messages to be persisted. It is unusual to change the default TTL, so if this field is left empty, the default TTL for the queue will be used.',
    ),
    persistentMessages: type('boolean').describe(
      'Marks the message as persistent, instructing the broker to write it to disk if it is in a durable queue.',
    ),
    routingKey: type('string').describe(
      'The AMQP routing key. See this <a href="https://knowledge.ably.com/what-is-the-format-of-the-routingkey-for-an-amqp-or-kinesis-reactor-rule">Ably knowledge base article</a> for details.',
    ),
    url: 'string',
    '+': 'reject',
  }),
  'version?': type('string').describe(
    'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
  ),
  '+': 'reject',
})

export type AmqpExternalRuleResponse = typeof AmqpExternalRuleResponseSchema.infer

export const AmqpRulePatchSchema = type({
  'requestMode?': type("'single'").describe(
    'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
  ),
  'ruleType?': type("'amqp'").describe(
    'The type of rule. In this case AMQP. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
  ),
  'source?': RuleSourceSchema,
  'status?': type("'enabled' | 'disabled'").describe(
    'The status of the rule. Rules can be enabled or disabled.',
  ),
  'target?': type({
    'enveloped?': type('boolean | null').describe(
      'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
    ),
    'format?': 'string',
    'headers?': type(
      type({
        'name?': type('string').describe('The name of the header.'),
        'value?': type('string').describe('The value of the header.'),
      }),
    )
      .array()
      .describe(
        "If you have additional information to send, you'll need to include the relevant headers.",
      ),
    'queueId?': 'string',
    '+': 'reject',
  }),
  '+': 'reject',
})

export type AmqpRulePatch = typeof AmqpRulePatchSchema.infer

export const AmqpRulePostSchema = type({
  requestMode: type("'single'").describe(
    'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
  ),
  ruleType: type("'amqp'").describe(
    'The type of rule. In this case AMQP. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
  ),
  source: RuleSourceSchema,
  'status?': type("'enabled' | 'disabled'").describe(
    'The status of the rule. Rules can be enabled or disabled.',
  ),
  target: type({
    'enveloped?': type('boolean | null').describe(
      'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
    ),
    'format?': 'string',
    'headers?': type(
      type({
        'name?': type('string').describe('The name of the header.'),
        'value?': type('string').describe('The value of the header.'),
      }),
    )
      .array()
      .describe(
        "If you have additional information to send, you'll need to include the relevant headers.",
      ),
    queueId: 'string',
    '+': 'reject',
  }),
  '+': 'reject',
})

export type AmqpRulePost = typeof AmqpRulePostSchema.infer

export const AmqpRuleResponseSchema = type({
  '_links?': type(type({})).or('null'),
  'appId?': type('string').describe('The Ably application ID.'),
  'created?': type('number').describe(
    'Unix timestamp representing the date and time of creation of the rule.',
  ),
  'id?': type('string').describe('The rule ID.'),
  'modified?': type('number').describe(
    'Unix timestamp representing the date and time of last modification of the rule.',
  ),
  requestMode: type("'single'").describe(
    'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
  ),
  ruleType: type("'amqp'").describe(
    'The type of rule. In this case AMQP. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
  ),
  source: RuleSourceSchema,
  'status?': type("'enabled' | 'disabled'").describe(
    'The status of the rule. Rules can be enabled or disabled.',
  ),
  target: type({
    'enveloped?': type('boolean | null').describe(
      'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
    ),
    'format?': 'string',
    'headers?': type(
      type({
        'name?': type('string').describe('The name of the header.'),
        'value?': type('string').describe('The value of the header.'),
      }),
    )
      .array()
      .describe(
        "If you have additional information to send, you'll need to include the relevant headers.",
      ),
    queueId: 'string',
    '+': 'reject',
  }),
  'version?': type('string').describe(
    'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
  ),
  '+': 'reject',
})

export type AmqpRuleResponse = typeof AmqpRuleResponseSchema.infer

export const AppPatchSchema = type({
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
  '+': 'reject',
})

export type AppPatch = typeof AppPatchSchema.infer

export const AppPkcs12Schema = type({
  p12File: type('File').describe("The `.p12` file containing the app's APNs information."),
  p12Pass: type('string').describe('The password for the corresponding `.p12` file.'),
  '+': 'reject',
})

export type AppPkcs12 = typeof AppPkcs12Schema.infer

export const AppPostSchema = type({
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
  name: type('string').describe('The name of the application for your reference only.'),
  'status?': type("'enabled' | 'disabled'").describe(
    'The status of the application. Can be `enabled` or `disabled`. Enabled means available to accept inbound connections and all services are available.',
  ),
  'tlsOnly?': type('boolean | null').describe('Enforce TLS for all connections.'),
  '+': 'reject',
})

export type AppPost = typeof AppPostSchema.infer

export const AppResponseSchema = type({
  '_links?': type(type({}))
    .or('null')
    .describe('A link self-referencing the app that has been created.'),
  'accountId?': type('string').describe('The ID of your Ably account.'),
  'apnsUseSandboxEndpoint?': type('boolean | null').describe(
    'Apple Push Notification service endpoint.',
  ),
  'id?': type('string').describe('The application ID.'),
  'name?': type('string').describe('The application name.'),
  'status?': type("'enabled' | 'disabled'").describe(
    'The application status. Disabled applications will not accept new connections and will return an error to all clients.',
  ),
  'tlsOnly?': type('boolean | null').describe(
    'Enforce TLS for all connections. This setting overrides any channel setting.',
  ),
  '+': 'reject',
})

export type AppResponse = typeof AppResponseSchema.infer

export const AwsAccessKeysSchema = type({
  accessKeyId: type('string').describe(
    'The AWS key ID for the AWS IAM user. See this <a href="https://knowledge.ably.com/authentication-for-reactor-rules-for-aws-reactor-events-for-lambda-functions-reactor-firehose-for-aws-sqs-and-kinesis">Ably knowledge base article</a> for details.',
  ),
  'authenticationMode?': type("'credentials'").describe(
    'Authentication method is using AWS credentials (AWS key ID and secret key).',
  ),
  secretAccessKey: type('string').describe(
    'The AWS secret key for the AWS IAM user. See this <a href="https://knowledge.ably.com/authentication-for-reactor-rules-for-aws-reactor-events-for-lambda-functions-reactor-firehose-for-aws-sqs-and-kinesis">Ably knowledge base article</a> for details.',
  ),
  '+': 'reject',
})

export type AwsAccessKeys = typeof AwsAccessKeysSchema.infer

export const AwsAccessKeysResponseSchema = type({
  'accessKeyId?': type('string').describe(
    'The AWS key ID for the AWS IAM user. See this <a href="https://knowledge.ably.com/authentication-for-reactor-rules-for-aws-reactor-events-for-lambda-functions-reactor-firehose-for-aws-sqs-and-kinesis">Ably knowledge base article</a> for details.',
  ),
  'authenticationMode?': type("'credentials'").describe(
    'Authentication method is using AWS credentials (AWS key ID and secret key).',
  ),
  '+': 'reject',
})

export type AwsAccessKeysResponse = typeof AwsAccessKeysResponseSchema.infer

export const AwsAssumeRoleSchema = type({
  assumeRoleArn: type('string').describe(
    'If you are using the "ARN of an assumable role" authentication method, this is your Assume Role ARN. See this <a href="https://knowledge.ably.com/authentication-for-reactor-rules-for-aws-reactor-events-for-lambda-functions-reactor-firehose-for-aws-sqs-and-kinesis">Ably knowledge base article</a> for details.',
  ),
  'authenticationMode?': type("'assumeRole'").describe(
    'Authentication method is using the ARN of an assumable role. See this <a href="https://knowledge.ably.com/authentication-for-reactor-rules-for-aws-reactor-events-for-lambda-functions-reactor-firehose-for-aws-sqs-and-kinesis">Ably knowledge base article</a> for details.',
  ),
  '+': 'reject',
})

export type AwsAssumeRole = typeof AwsAssumeRoleSchema.infer

export const AwsKinesisRulePatchSchema = type({
  'requestMode?': type("'single'").describe(
    'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
  ),
  'ruleType?': type("'aws/kinesis'").describe(
    'The type of rule. In this case AWS Kinesis. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
  ),
  'source?': RuleSourceSchema,
  'status?': type("'enabled' | 'disabled'").describe(
    'The status of the rule. Rules can be enabled or disabled.',
  ),
  'target?': type({
    'authentication?': type(
      type(AwsAccessKeysSchema).and({ authenticationMode: "'credentials'" }),
    ).or(type(AwsAssumeRoleSchema).and({ authenticationMode: "'assumeRole'" })),
    'enveloped?': type('boolean | null').describe(
      'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
    ),
    'format?': type("'json'").describe('JSON provides a text-based encoding.'),
    'partitionKey?': type('string').describe(
      'The AWS Kinesis partition key. See this <a href="https://knowledge.ably.com/what-is-the-format-of-the-routingkey-for-an-amqp-or-kinesis-reactor-rule">Ably knowledge base article</a> for details.',
    ),
    'region?': type('string').describe(
      'The region is which AWS Kinesis is hosted. See the <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#lambda_region">AWS documentation</a> for more detail.',
    ),
    'streamName?': type('string').describe('The name of your AWS Kinesis Stream.'),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type AwsKinesisRulePatch = typeof AwsKinesisRulePatchSchema.infer

export const AwsKinesisRulePostSchema = type({
  requestMode: type("'single'").describe(
    'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
  ),
  ruleType: type("'aws/kinesis'").describe(
    'The type of rule. In this case AWS Kinesis. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
  ),
  source: RuleSourceSchema,
  'status?': type("'enabled' | 'disabled'").describe(
    'The status of the rule. Rules can be enabled or disabled.',
  ),
  target: type({
    authentication: type(type(AwsAccessKeysSchema).and({ authenticationMode: "'credentials'" })).or(
      type(AwsAssumeRoleSchema).and({ authenticationMode: "'assumeRole'" }),
    ),
    'enveloped?': type('boolean | null').describe(
      'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
    ),
    format: type("'json'").describe('JSON provides a text-based encoding.'),
    partitionKey: type('string').describe(
      'The AWS Kinesis partition key. See this <a href="https://knowledge.ably.com/what-is-the-format-of-the-routingkey-for-an-amqp-or-kinesis-reactor-rule">Ably knowledge base article</a> for details.',
    ),
    region: type('string').describe(
      'The region is which AWS Kinesis is hosted. See the <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#lambda_region">AWS documentation</a> for more detail.',
    ),
    streamName: type('string').describe('The name of your AWS Kinesis Stream.'),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type AwsKinesisRulePost = typeof AwsKinesisRulePostSchema.infer

export const AwsKinesisRuleResponseSchema = type({
  '_links?': type(type({})).or('null'),
  'appId?': type('string').describe('The Ably application ID.'),
  'created?': type('number').describe(
    'Unix timestamp representing the date and time of creation of the rule.',
  ),
  'id?': type('string').describe('The rule ID.'),
  'modified?': type('number').describe(
    'Unix timestamp representing the date and time of last modification of the rule.',
  ),
  requestMode: type("'single'").describe(
    'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
  ),
  ruleType: type("'aws/kinesis'").describe(
    'The type of rule. In this case AWS Kinesis. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
  ),
  source: RuleSourceSchema,
  'status?': type("'enabled' | 'disabled'").describe(
    'The status of the rule. Rules can be enabled or disabled.',
  ),
  target: type({
    authentication: type(
      type(AwsAccessKeysResponseSchema).and({ authenticationMode: "'credentials'" }),
    ).or(type(AwsAssumeRoleSchema).and({ authenticationMode: "'assumeRole'" })),
    'enveloped?': type('boolean | null').describe(
      'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
    ),
    format: type("'json'").describe('JSON provides a text-based encoding.'),
    partitionKey: type('string').describe(
      'The AWS Kinesis partition key. See this <a href="https://knowledge.ably.com/what-is-the-format-of-the-routingkey-for-an-amqp-or-kinesis-reactor-rule">Ably knowledge base article</a> for details.',
    ),
    region: type('string').describe(
      'The region is which AWS Kinesis is hosted. See the <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#lambda_region">AWS documentation</a> for more detail.',
    ),
    streamName: type('string').describe('The name of your AWS Kinesis Stream.'),
    '+': 'reject',
  }),
  'version?': type('string').describe(
    'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
  ),
  '+': 'reject',
})

export type AwsKinesisRuleResponse = typeof AwsKinesisRuleResponseSchema.infer

export const AwsLambdaRulePatchSchema = type({
  requestMode: type("'single'").describe(
    'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
  ),
  ruleType: type("'aws/lambda'").describe(
    'The type of rule. In this case AWS Lambda. See the <a href="https://ably.com/integrations">Ably documentation</a> for further information.',
  ),
  source: RuleSourceSchema,
  'status?': type("'enabled' | 'disabled'").describe(
    'The status of the rule. Rules can be enabled or disabled.',
  ),
  target: type({
    authentication: type(type(AwsAccessKeysSchema).and({ authenticationMode: "'credentials'" })).or(
      type(AwsAssumeRoleSchema).and({ authenticationMode: "'assumeRole'" }),
    ),
    'enveloped?': type('boolean | null').describe(
      'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
    ),
    functionName: type('string').describe('The name of your AWS Lambda Function.'),
    region: type('string').describe(
      'The region is which your AWS Lambda Function is hosted. See the <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#lambda_region">AWS documentation</a> for more detail.',
    ),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type AwsLambdaRulePatch = typeof AwsLambdaRulePatchSchema.infer

export const AwsLambdaRulePostSchema = type({
  requestMode: type("'single'").describe(
    'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
  ),
  ruleType: type("'aws/lambda'").describe(
    'The type of rule. In this case AWS Lambda. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
  ),
  source: RuleSourceSchema,
  'status?': type("'enabled' | 'disabled'").describe(
    'The status of the rule. Rules can be enabled or disabled.',
  ),
  target: type({
    authentication: type(type(AwsAccessKeysSchema).and({ authenticationMode: "'credentials'" })).or(
      type(AwsAssumeRoleSchema).and({ authenticationMode: "'assumeRole'" }),
    ),
    'enveloped?': type('boolean | null').describe(
      'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
    ),
    functionName: type('string').describe('The name of your AWS Lambda Function.'),
    region: type('string').describe(
      'The region is which your AWS Lambda Function is hosted. See the <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#lambda_region">AWS documentation</a> for more detail.',
    ),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type AwsLambdaRulePost = typeof AwsLambdaRulePostSchema.infer

export const AwsLambdaRuleResponseSchema = type({
  '_links?': type(type({})).or('null'),
  'appId?': type('string').describe('The Ably application ID.'),
  'created?': type('number').describe(
    'Unix timestamp representing the date and time of creation of the rule.',
  ),
  'id?': type('string').describe('The rule ID.'),
  'modified?': type('number').describe(
    'Unix timestamp representing the date and time of last modification of the rule.',
  ),
  requestMode: type("'single'").describe(
    'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
  ),
  ruleType: type("'aws/lambda'").describe(
    'The type of rule. In this case AWS Lambda. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
  ),
  source: RuleSourceSchema,
  'status?': type("'enabled' | 'disabled'").describe(
    'The status of the rule. Rules can be enabled or disabled.',
  ),
  target: type({
    authentication: type(
      type(AwsAccessKeysResponseSchema).and({ authenticationMode: "'credentials'" }),
    ).or(type(AwsAssumeRoleSchema).and({ authenticationMode: "'assumeRole'" })),
    'enveloped?': type('boolean | null').describe(
      'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
    ),
    'format?': 'string',
    functionName: type('string').describe('The name of your AWS Lambda Function.'),
    region: type('string').describe(
      'The region is which your AWS Lambda Function is hosted. See the <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#lambda_region">AWS documentation</a> for more detail.',
    ),
    '+': 'reject',
  }),
  'version?': type('string').describe(
    'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
  ),
  '+': 'reject',
})

export type AwsLambdaRuleResponse = typeof AwsLambdaRuleResponseSchema.infer

export const AwsSqsRulePatchSchema = type({
  'requestMode?': type("'single'").describe(
    'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
  ),
  'ruleType?': type("'aws/sqs'").describe(
    'The type of rule. In this case AWS SQS. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
  ),
  'source?': RuleSourceSchema,
  'status?': type("'enabled' | 'disabled'").describe(
    'The status of the rule. Rules can be enabled or disabled.',
  ),
  'target?': type({
    'authentication?': type(
      type(AwsAccessKeysSchema).and({ authenticationMode: "'credentials'" }),
    ).or(type(AwsAssumeRoleSchema).and({ authenticationMode: "'assumeRole'" })),
    'awsAccountId?': type('string').describe('Your AWS account ID.'),
    'enveloped?': type('boolean | null').describe(
      'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
    ),
    'format?': 'string',
    'queueName?': type('string').describe('The AWS SQS queue name.'),
    'region?': type('string').describe(
      'The region is which AWS SQS is hosted. See the <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#lambda_region">AWS documentation</a> for more detail.',
    ),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type AwsSqsRulePatch = typeof AwsSqsRulePatchSchema.infer

export const AwsSqsRulePostSchema = type({
  requestMode: type("'single'").describe(
    'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
  ),
  ruleType: type("'aws/sqs'").describe(
    'The type of rule. In this case AWS SQS. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
  ),
  source: RuleSourceSchema,
  'status?': type("'enabled' | 'disabled'").describe(
    'The status of the rule. Rules can be enabled or disabled.',
  ),
  target: type({
    authentication: type(type(AwsAccessKeysSchema).and({ authenticationMode: "'credentials'" })).or(
      type(AwsAssumeRoleSchema).and({ authenticationMode: "'assumeRole'" }),
    ),
    awsAccountId: type('string').describe('Your AWS account ID.'),
    'enveloped?': type('boolean | null').describe(
      'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
    ),
    'format?': 'string',
    queueName: type('string').describe('The AWS SQS queue name.'),
    region: type('string').describe(
      'The region is which AWS SQS is hosted. See the <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#lambda_region">AWS documentation</a> for more detail.',
    ),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type AwsSqsRulePost = typeof AwsSqsRulePostSchema.infer

export const AwsSqsRuleResponseSchema = type({
  '_links?': type(type({})).or('null'),
  'appId?': type('string').describe('The Ably application ID.'),
  'created?': type('number').describe(
    'Unix timestamp representing the date and time of creation of the rule.',
  ),
  'id?': type('string').describe('The rule ID.'),
  'modified?': type('number').describe(
    'Unix timestamp representing the date and time of last modification of the rule.',
  ),
  requestMode: type("'single'").describe(
    'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
  ),
  ruleType: type("'aws/sqs'").describe(
    'The type of rule. In this case AWS SQS. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
  ),
  source: RuleSourceSchema,
  'status?': type("'enabled' | 'disabled'").describe(
    'The status of the rule. Rules can be enabled or disabled.',
  ),
  target: type({
    authentication: type(
      type(AwsAccessKeysResponseSchema).and({ authenticationMode: "'credentials'" }),
    ).or(type(AwsAssumeRoleSchema).and({ authenticationMode: "'assumeRole'" })),
    awsAccountId: type('string').describe('Your AWS account ID.'),
    'enveloped?': type('boolean | null').describe(
      'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
    ),
    'format?': 'string',
    queueName: type('string').describe('The AWS SQS queue name.'),
    region: type('string').describe(
      'The region is which AWS SQS is hosted. See the <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#lambda_region">AWS documentation</a> for more detail.',
    ),
    '+': 'reject',
  }),
  'version?': type('string').describe(
    'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
  ),
  '+': 'reject',
})

export type AwsSqsRuleResponse = typeof AwsSqsRuleResponseSchema.infer

export const AzureFunctionRulePatchSchema = type({
  'requestMode?': type("'single' | 'batch'").describe(
    'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
  ),
  'ruleType?': type("'http/azure-function'").describe(
    'The type of rule. In this case Microsoft Azure Function. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
  ),
  'source?': RuleSourceSchema,
  'status?': type("'enabled' | 'disabled'").describe(
    'The status of the rule. Rules can be enabled or disabled.',
  ),
  'target?': type({
    'azureAppId?': type('string').describe(
      'The Microsoft Azure Application ID. You can find your Microsoft Azure Application ID as shown in this <a href="https://dev.applicationinsights.io/documentation/Authorization/API-key-and-App-ID">article</a>.',
    ),
    'azureFunctionName?': type('string').describe('The name of your Microsoft Azure Function.'),
    'enveloped?': type('boolean | null').describe(
      'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
    ),
    'format?': type("'json'").describe('JSON provides a text-based encoding.'),
    'headers?': type(
      type({
        'name?': type('string').describe('The name of the header.'),
        'value?': type('string').describe('The value of the header.'),
      }),
    )
      .array()
      .describe(
        "If you have additional information to send, you'll need to include the relevant headers.",
      ),
    'signingKeyId?': type('string | null').describe(
      'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
    ),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type AzureFunctionRulePatch = typeof AzureFunctionRulePatchSchema.infer

export const AzureFunctionRulePostSchema = type({
  requestMode: type("'single' | 'batch'").describe(
    'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
  ),
  ruleType: type("'http/azure-function'").describe(
    'The type of rule. In this case Microsoft Azure Function. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
  ),
  source: RuleSourceSchema,
  'status?': type("'enabled' | 'disabled'").describe(
    'The status of the rule. Rules can be enabled or disabled.',
  ),
  target: type({
    azureAppId: type('string').describe(
      'The Microsoft Azure Application ID. You can find your Microsoft Azure Application ID as shown in this <a href="https://dev.applicationinsights.io/documentation/Authorization/API-key-and-App-ID">article</a>.',
    ),
    azureFunctionName: type('string').describe('The name of your Microsoft Azure Function.'),
    'enveloped?': type('boolean | null').describe(
      'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
    ),
    'format?': type("'json'").describe('JSON provides a text-based encoding.'),
    'headers?': type(
      type({
        'name?': type('string').describe('The name of the header.'),
        'value?': type('string').describe('The value of the header.'),
      }),
    )
      .array()
      .describe(
        "If you have additional information to send, you'll need to include the relevant headers.",
      ),
    'signingKeyId?': type('string | null').describe(
      'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
    ),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type AzureFunctionRulePost = typeof AzureFunctionRulePostSchema.infer

export const AzureFunctionRuleResponseSchema = type({
  '_links?': type(type({})).or('null'),
  'appId?': type('string').describe('The Ably application ID.'),
  'created?': type('number').describe(
    'Unix timestamp representing the date and time of creation of the rule.',
  ),
  'id?': type('string').describe('The rule ID.'),
  'modified?': type('number').describe(
    'Unix timestamp representing the date and time of last modification of the rule.',
  ),
  requestMode: type("'single' | 'batch'").describe(
    'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
  ),
  ruleType: type("'http/azure-function'").describe(
    'The type of rule. In this case Microsoft Azure Function. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
  ),
  source: RuleSourceSchema,
  'status?': type("'enabled' | 'disabled'").describe(
    'The status of the rule. Rules can be enabled or disabled.',
  ),
  target: type({
    azureAppId: type('string').describe(
      'The Microsoft Azure Application ID. You can find your Microsoft Azure Application ID as shown in this <a href="https://dev.applicationinsights.io/documentation/Authorization/API-key-and-App-ID">article</a>.',
    ),
    azureFunctionName: type('string').describe('The name of your Microsoft Azure Function.'),
    'enveloped?': type('boolean | null').describe(
      'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
    ),
    'format?': type("'json'").describe('JSON provides a text-based encoding.'),
    'headers?': type(
      type({
        'name?': type('string').describe('The name of the header.'),
        'value?': type('string').describe('The value of the header.'),
      }),
    )
      .array()
      .describe(
        "If you have additional information to send, you'll need to include the relevant headers.",
      ),
    'signingKeyId?': type('string | null').describe(
      'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
    ),
    '+': 'reject',
  }),
  'version?': type('string').describe(
    'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
  ),
  '+': 'reject',
})

export type AzureFunctionRuleResponse = typeof AzureFunctionRuleResponseSchema.infer

export const CloudflareWorkerRulePatchSchema = type({
  'requestMode?': type("'single' | 'batch'").describe(
    'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
  ),
  'ruleType?': type("'http/cloudflare-worker'").describe(
    'The type of rule. In this case Cloudflare Worker. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
  ),
  'source?': RuleSourceSchema,
  'status?': type("'enabled' | 'disabled'").describe(
    'The status of the rule. Rules can be enabled or disabled.',
  ),
  'target?': type({
    'headers?': type(
      type({
        'name?': type('string').describe('The name of the header.'),
        'value?': type('string').describe('The value of the header.'),
      }),
    )
      .array()
      .describe(
        "If you have additional information to send, you'll need to include the relevant headers.",
      ),
    'signingKeyId?': type('string | null').describe(
      'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
    ),
    'url?': 'string',
    '+': 'reject',
  }),
  '+': 'reject',
})

export type CloudflareWorkerRulePatch = typeof CloudflareWorkerRulePatchSchema.infer

export const CloudflareWorkerRulePostSchema = type({
  requestMode: type("'single' | 'batch'").describe(
    'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
  ),
  ruleType: type("'http/cloudflare-worker'").describe(
    'The type of rule. In this case Cloudflare Worker. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
  ),
  source: RuleSourceSchema,
  'status?': type("'enabled' | 'disabled'").describe(
    'The status of the rule. Rules can be enabled or disabled.',
  ),
  target: type({
    'headers?': type(
      type({
        'name?': type('string').describe('The name of the header.'),
        'value?': type('string').describe('The value of the header.'),
      }),
    )
      .array()
      .describe(
        "If you have additional information to send, you'll need to include the relevant headers.",
      ),
    'signingKeyId?': type('string | null').describe(
      'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
    ),
    url: 'string',
    '+': 'reject',
  }),
  '+': 'reject',
})

export type CloudflareWorkerRulePost = typeof CloudflareWorkerRulePostSchema.infer

export const CloudflareWorkerRuleResponseSchema = type({
  '_links?': type(type({})).or('null'),
  'appId?': type('string').describe('The Ably application ID.'),
  'created?': type('number').describe(
    'Unix timestamp representing the date and time of creation of the rule.',
  ),
  'id?': type('string').describe('The rule ID.'),
  'modified?': type('number').describe(
    'Unix timestamp representing the date and time of last modification of the rule.',
  ),
  requestMode: type("'single' | 'batch'").describe(
    'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
  ),
  ruleType: type("'http/cloudflare-worker'").describe(
    'The type of rule. In this case Cloudflare Worker. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
  ),
  source: RuleSourceSchema,
  'status?': type("'enabled' | 'disabled'").describe(
    'The status of the rule. Rules can be enabled or disabled.',
  ),
  target: type({
    'headers?': type(
      type({
        'name?': type('string').describe('The name of the header.'),
        'value?': type('string').describe('The value of the header.'),
      }),
    )
      .array()
      .describe(
        "If you have additional information to send, you'll need to include the relevant headers.",
      ),
    'signingKeyId?': type('string | null').describe(
      'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
    ),
    url: 'string',
    '+': 'reject',
  }),
  'version?': type('string').describe(
    'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
  ),
  '+': 'reject',
})

export type CloudflareWorkerRuleResponse = typeof CloudflareWorkerRuleResponseSchema.infer

export const ErrorSchema = type({
  code: type('number.integer').describe('The HTTP status code returned.'),
  'details?': type(type({})).or('null').describe('Any additional details about the error message.'),
  href: type('string').describe('The URL to documentation about the error code.'),
  message: type('string').describe('The error message.'),
  statusCode: type('number.integer').describe('The Ably error code.'),
  '+': 'reject',
})

export type Error = typeof ErrorSchema.infer

export const GoogleCloudFunctionRulePatchSchema = type({
  'requestMode?': type("'single' | 'batch'").describe(
    'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
  ),
  'ruleType?': type("'http/google-cloud-function'").describe(
    'The type of rule. In this case Google Cloud Function. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
  ),
  'source?': RuleSourceSchema,
  'status?': type("'enabled' | 'disabled'").describe(
    'The status of the rule. Rules can be enabled or disabled.',
  ),
  'target?': type({
    'enveloped?': type('boolean | null').describe(
      'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
    ),
    'format?': type("'json'").describe('JSON provides a text-based encoding.'),
    'functionName?': type('string').describe('The name of your Google Cloud Function.'),
    'headers?': type(
      type({
        'name?': type('string').describe('The name of the header.'),
        'value?': type('string').describe('The value of the header.'),
      }),
    )
      .array()
      .describe(
        "If you have additional information to send, you'll need to include the relevant headers.",
      ),
    'projectId?': type('string').describe(
      'The project ID for your Google Cloud Project that was generated when you created your project.',
    ),
    'region?': type('string').describe(
      'The region in which your Google Cloud Function is hosted. See the <a href="https://cloud.google.com/compute/docs/regions-zones/">Google documentation</a> for more details.',
    ),
    'signingKeyId?': type('string | null').describe(
      'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
    ),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type GoogleCloudFunctionRulePatch = typeof GoogleCloudFunctionRulePatchSchema.infer

export const GoogleCloudFunctionRulePostSchema = type({
  requestMode: type("'single' | 'batch'").describe(
    'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
  ),
  ruleType: type("'http/google-cloud-function'").describe(
    'The type of rule. In this case Google Cloud Function. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
  ),
  source: RuleSourceSchema,
  target: type({
    'enveloped?': type('boolean | null').describe(
      'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
    ),
    'format?': type("'json'").describe('JSON provides a text-based encoding.'),
    functionName: type('string').describe('The name of your Google Cloud Function.'),
    'headers?': type(
      type({
        'name?': type('string').describe('The name of the header.'),
        'value?': type('string').describe('The value of the header.'),
      }),
    )
      .array()
      .describe(
        "If you have additional information to send, you'll need to include the relevant headers.",
      ),
    projectId: type('string').describe(
      'The project ID for your Google Cloud Project that was generated when you created your project.',
    ),
    region: type('string').describe(
      'The region in which your Google Cloud Function is hosted. See the <a href="https://cloud.google.com/compute/docs/regions-zones/">Google documentation</a> for more details.',
    ),
    'signingKeyId?': type('string | null').describe(
      'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
    ),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type GoogleCloudFunctionRulePost = typeof GoogleCloudFunctionRulePostSchema.infer

export const GoogleCloudFunctionRuleResponseSchema = type({
  '_links?': type(type({})).or('null'),
  'appId?': type('string').describe('The Ably application ID.'),
  'created?': type('number').describe(
    'Unix timestamp representing the date and time of creation of the rule.',
  ),
  'id?': type('string').describe('The rule ID.'),
  'modified?': type('number').describe(
    'Unix timestamp representing the date and time of last modification of the rule.',
  ),
  requestMode: type("'single' | 'batch'").describe(
    'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
  ),
  ruleType: type("'http/google-cloud-function'").describe(
    'The type of rule. In this case Google Cloud Function. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
  ),
  source: RuleSourceSchema,
  'status?': type("'enabled' | 'disabled'").describe(
    'The status of the rule. Rules can be enabled or disabled.',
  ),
  target: type({
    'enveloped?': type('boolean | null').describe(
      'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
    ),
    'format?': type("'json'").describe('JSON provides a text-based encoding.'),
    functionName: type('string').describe('The name of your Google Cloud Function.'),
    'headers?': type(
      type({
        'name?': type('string').describe('The name of the header.'),
        'value?': type('string').describe('The value of the header.'),
      }),
    )
      .array()
      .describe(
        "If you have additional information to send, you'll need to include the relevant headers.",
      ),
    projectId: type('string').describe(
      'The project ID for your Google Cloud Project that was generated when you created your project.',
    ),
    region: type('string').describe(
      'The region in which your Google Cloud Function is hosted. See the <a href="https://cloud.google.com/compute/docs/regions-zones/">Google documentation</a> for more details.',
    ),
    'signingKeyId?': type('string | null').describe(
      'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
    ),
    '+': 'reject',
  }),
  'version?': type('string').describe(
    'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
  ),
  '+': 'reject',
})

export type GoogleCloudFunctionRuleResponse = typeof GoogleCloudFunctionRuleResponseSchema.infer

export const HttpRulePatchSchema = type({
  'requestMode?': type("'single' | 'batch'").describe(
    'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
  ),
  'ruleType?': type("'http'").describe(
    'The type of rule. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
  ),
  'source?': RuleSourceSchema,
  'status?': type("'enabled' | 'disabled'").describe(
    'The status of the rule. Rules can be enabled or disabled.',
  ),
  'target?': type({
    'enveloped?': type('boolean | null').describe(
      'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
    ),
    'format?': type("'json' | 'msgpack'").describe(
      'JSON provides a simpler text-based encoding, whereas MsgPack provides a more efficient binary encoding.',
    ),
    'headers?': type(
      type({
        'name?': type('string').describe('The name of the header.'),
        'value?': type('string').describe('The value of the header.'),
      }),
    )
      .array()
      .describe(
        "If you have additional information to send, you'll need to include the relevant headers.",
      ),
    'signingKeyId?': type('string | null').describe(
      'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
    ),
    'url?': 'string',
    '+': 'reject',
  }),
  '+': 'reject',
})

export type HttpRulePatch = typeof HttpRulePatchSchema.infer

export const HttpRulePostSchema = type({
  requestMode: type("'single' | 'batch'").describe(
    'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
  ),
  ruleType: type("'http'").describe(
    'The type of rule. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
  ),
  source: RuleSourceSchema,
  'status?': type("'enabled' | 'disabled'").describe(
    'The status of the rule. Rules can be enabled or disabled.',
  ),
  target: type({
    'enveloped?': type('boolean | null').describe(
      'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
    ),
    format: type("'json' | 'msgpack'").describe(
      'JSON provides a simpler text-based encoding, whereas MsgPack provides a more efficient binary encoding.',
    ),
    'headers?': type(
      type({
        'name?': type('string').describe('The name of the header.'),
        'value?': type('string').describe('The value of the header.'),
      }),
    )
      .array()
      .describe(
        "If you have additional information to send, you'll need to include the relevant headers.",
      ),
    'signingKeyId?': type('string | null').describe(
      'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
    ),
    url: type('string').describe(
      'The URL of the endpoint that is invoked when events occur on Ably.',
    ),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type HttpRulePost = typeof HttpRulePostSchema.infer

export const HttpRuleResponseSchema = type({
  '_links?': type(type({})).or('null'),
  'appId?': type('string').describe('The Ably application ID.'),
  'created?': type('number').describe(
    'Unix timestamp representing the date and time of creation of the rule.',
  ),
  'id?': type('string').describe('The rule ID.'),
  'modified?': type('number').describe(
    'Unix timestamp representing the date and time of last modification of the rule.',
  ),
  requestMode: type("'single' | 'batch'").describe(
    'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
  ),
  ruleType: type("'http'").describe(
    'The type of rule. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
  ),
  source: RuleSourceSchema,
  'status?': type("'enabled' | 'disabled'").describe(
    'The status of the rule. Rules can be enabled or disabled.',
  ),
  target: type({
    'enveloped?': type('boolean | null').describe(
      'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
    ),
    format: type("'json' | 'msgpack'").describe(
      'JSON provides a simpler text-based encoding, whereas MsgPack provides a more efficient binary encoding.',
    ),
    'headers?': type(
      type({
        'name?': type('string').describe('The name of the header.'),
        'value?': type('string').describe('The value of the header.'),
      }),
    )
      .array()
      .describe(
        "If you have additional information to send, you'll need to include the relevant headers.",
      ),
    'signingKeyId?': type('string | null').describe(
      'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
    ),
    url: 'string',
    '+': 'reject',
  }),
  'version?': type('string').describe(
    'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
  ),
  '+': 'reject',
})

export type HttpRuleResponse = typeof HttpRuleResponseSchema.infer

export const IftttRulePatchSchema = type('unknown')

export type IftttRulePatch = typeof IftttRulePatchSchema.infer

export const IftttRulePostSchema = type({
  requestMode: type("'single'").describe(
    'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
  ),
  ruleType: type("'http/ifttt'").describe(
    'The type of rule. In this case IFTTT. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
  ),
  source: RuleSourceSchema,
  'status?': type("'enabled' | 'disabled'").describe(
    'The status of the rule. Rules can be enabled or disabled.',
  ),
  target: type({ eventName: 'string', webhookKey: 'string', '+': 'reject' }),
  '+': 'reject',
})

export type IftttRulePost = typeof IftttRulePostSchema.infer

export const IftttRuleResponseSchema = type({
  '_links?': type(type({})).or('null'),
  'appId?': type('string').describe('The Ably application ID.'),
  'created?': type('number').describe(
    'Unix timestamp representing the date and time of creation of the rule.',
  ),
  'id?': type('string').describe('The rule ID.'),
  'modified?': type('number').describe(
    'Unix timestamp representing the date and time of last modification of the rule.',
  ),
  requestMode: type("'single'").describe(
    'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
  ),
  ruleType: type("'http/ifttt'").describe(
    'The type of rule. In this case IFTTT. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
  ),
  source: RuleSourceSchema,
  'status?': type("'enabled' | 'disabled'").describe(
    'The status of the rule. Rules can be enabled or disabled.',
  ),
  target: type({ eventName: 'string', webhookKey: 'string', '+': 'reject' }),
  'version?': type('string').describe(
    'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
  ),
  '+': 'reject',
})

export type IftttRuleResponse = typeof IftttRuleResponseSchema.infer

export const KeyPatchSchema = type({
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
  '+': 'reject',
})

export type KeyPatch = typeof KeyPatchSchema.infer

export const KeyPostSchema = type({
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
  '+': 'reject',
})

export type KeyPost = typeof KeyPostSchema.infer

export const KeyResponseSchema = type({
  'appId?': type('string').describe('The Ably application ID which this key is associated with.'),
  'capability?': type({
    '[string]': type(
      "'publish' | 'subscribe' | 'history' | 'presence' | 'channel-metadata' | 'push-admin' | 'push-subscribe' | 'statistics'",
    ).array(),
  }).describe(
    'The capabilities that this key has. More information on capabilities can be found in the <a href="https://ably.com/documentation/core-features/authentication#capabilities-explained">Ably documentation</a>.',
  ),
  'created?': type('number.integer').describe(
    'Unix timestamp representing the date and time of creation of the key.',
  ),
  'id?': type('string').describe('The key ID.'),
  'key?': type('string').describe('The complete API key including API secret.'),
  'modified?': type('number.integer').describe(
    'Unix timestamp representing the date and time of the last modification of the key.',
  ),
  'name?': type('string').describe('The name of the application this key is associated with.'),
  '+': 'reject',
})

export type KeyResponse = typeof KeyResponseSchema.infer

export const MeSchema = type({
  'account?': type({
    id: type('string').describe('The account ID.'),
    name: type('string').describe('The name of the account.'),
    '+': 'reject',
  }),
  'token?': type({
    capabilities: type('string[]').describe(
      'An array containing the access capabilities associated with the access token.',
    ),
    id: type('number.integer').describe('The token ID. This is a UUID.'),
    name: type('string').describe('The friendly name for the token.'),
    '+': 'reject',
  }),
  'user?': type({
    email: type('string').describe('Email address of the user associated with the account.'),
    id: type('number.integer').describe('The user ID associated with the account. This is a UUID.'),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type Me = typeof MeSchema.infer

export const NamespacePatchSchema = type({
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
  '+': 'reject',
})

export type NamespacePatch = typeof NamespacePatchSchema.infer

export const NamespacePostSchema = type({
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
  '+': 'reject',
})

export type NamespacePost = typeof NamespacePostSchema.infer

export const NamespaceResponseSchema = type({
  'authenticated?': type('boolean').describe(
    'If `true`, clients will not be permitted to use (including to attach, publish, or subscribe) any channels within this namespace unless they are identified, that is, authenticated using a client ID. See the <a href="https://knowledge.ably.com/authenticated-and-identified-clients">Ably knowledge base</a> for more details.',
  ),
  'created?': type('number.integer').describe(
    'Unix timestamp representing the date and time of creation of the namespace.',
  ),
  'id?': type('string').describe(
    'The namespace or channel name that the channel rule will apply to. For example, if you specify `namespace` the namespace will be set to `namespace` and will match with channels `namespace:*` and `namespace`.',
  ),
  'modified?': type('number.integer').describe(
    'Unix timestamp representing the date and time of last modification of the namespace.',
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
  '+': 'reject',
})

export type NamespaceResponse = typeof NamespaceResponseSchema.infer

export const QueueSchema = type({
  maxLength: type('number.integer').describe('Message limit in number of messages.'),
  name: type('string').describe('A friendly name for your queue.'),
  region: type('string').describe(
    'The data center region. US East (Virginia) or EU West (Ireland). Values are `us-east-1-a` or `eu-west-1-a`.',
  ),
  ttl: type('number.integer').describe('TTL in minutes.'),
  '+': 'reject',
})

export type Queue = typeof QueueSchema.infer

export const QueueResponseSchema = type({
  'amqp?': type({
    'queueName?': type('string').describe('Name of the Ably queue.'),
    'uri?': type('string').describe('URI for the AMQP queue interface.'),
    '+': 'reject',
  }),
  'appId?': type('string').describe('The Ably application ID.'),
  'deadletter?': type('boolean').describe(
    'A boolean that indicates whether this is a dead letter queue or not.',
  ),
  'deadletterId?': 'string | null',
  'id?': type('string').describe('The ID of the Ably queue'),
  'maxLength?': type('number.integer').describe('Message limit in number of messages.'),
  'messages?': type({
    'ready?': type('number.integer | null').describe('The number of ready messages in the queue.'),
    'total?': type('number.integer | null').describe('The total number of messages in the queue.'),
    'unacknowledged?': type('number.integer | null').describe(
      'The number of unacknowledged messages in the queue.',
    ),
    '+': 'reject',
  }).describe('Details of messages in the queue.'),
  'name?': type('string').describe('The friendly name of the queue.'),
  'region?': type('string').describe('The data center region for the queue.'),
  'state?': type('string').describe('The current state of the queue.'),
  'stats?': type({
    'acknowledgementRate?': type('number | null').describe(
      'The rate at which messages are acknowledged. Rate is messages per minute.',
    ),
    'deliveryRate?': type('number | null').describe(
      'The rate at which messages are delivered from the queue. Rate is messages per minute.',
    ),
    'publishRate?': type('number | null').describe(
      'The rate at which messages are published to the queue. Rate is messages per minute.',
    ),
    '+': 'reject',
  }),
  'stomp?': type({
    'destination?': type('string').describe('Destination queue.'),
    'host?': type('string').describe('The host type for the queue.'),
    'uri?': type('string').describe('URI for the STOMP queue interface.'),
    '+': 'reject',
  }),
  'ttl?': type('number.integer').describe('TTL in minutes.'),
  '+': 'reject',
})

export type QueueResponse = typeof QueueResponseSchema.infer

export const RuleAttributesSchema = type({
  'appId?': type('string').describe('The Ably application ID.'),
  'created?': type('number').describe(
    'Unix timestamp representing the date and time of creation of the rule.',
  ),
  'id?': type('string').describe('The rule ID.'),
  'modified?': type('number').describe(
    'Unix timestamp representing the date and time of last modification of the rule.',
  ),
  'status?': type("'enabled' | 'disabled'").describe(
    'The status of the rule. Rules can be enabled or disabled.',
  ),
  'version?': type('string').describe(
    'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
  ),
  '+': 'reject',
})

export type RuleAttributes = typeof RuleAttributesSchema.infer

export const ZapierRulePatchSchema = type({
  'requestMode?': type("'single' | 'batch'").describe(
    'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
  ),
  'ruleType?': type("'http/zapier'").describe(
    'The type of rule. In this case Zapier. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
  ),
  'source?': RuleSourceSchema,
  'status?': type("'enabled' | 'disabled'").describe(
    'The status of the rule. Rules can be enabled or disabled.',
  ),
  'target?': type({
    'headers?': type(
      type({
        'name?': type('string').describe('The name of the header.'),
        'value?': type('string').describe('The value of the header.'),
      }),
    )
      .array()
      .describe(
        "If you have additional information to send, you'll need to include the relevant headers.",
      ),
    'signingKeyId?': type('string | null').describe(
      'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
    ),
    'url?': 'string',
    '+': 'reject',
  }),
  '+': 'reject',
})

export type ZapierRulePatch = typeof ZapierRulePatchSchema.infer

export const RulePatchSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(type(HttpRulePatchSchema).and({ ruleType: "'http'" })).or(
                    type(IftttRulePatchSchema).and({ ruleType: "'http/ifttt'" }),
                  ),
                ).or(type(ZapierRulePatchSchema).and({ ruleType: "'http/zapier'" })),
              ).or(
                type(CloudflareWorkerRulePatchSchema).and({ ruleType: "'http/cloudflare-worker'" }),
              ),
            ).or(type(AzureFunctionRulePatchSchema).and({ ruleType: "'http/azure-function'" })),
          ).or(
            type(GoogleCloudFunctionRulePatchSchema).and({
              ruleType: "'http/google-cloud-function'",
            }),
          ),
        ).or(type(AwsLambdaRulePatchSchema).and({ ruleType: "'aws/lambda'" })),
      ).or(type(AwsKinesisRulePatchSchema).and({ ruleType: "'aws/kinesis'" })),
    ).or(type(AwsSqsRulePatchSchema).and({ ruleType: "'aws/sqs'" })),
  ).or(type(AmqpRulePatchSchema).and({ ruleType: "'amqp'" })),
).or(type(AmqpExternalRulePatchSchema).and({ ruleType: "'amqp/external'" }))

export type RulePatch = typeof RulePatchSchema.infer

export const ZapierRulePostSchema = type({
  requestMode: type("'single' | 'batch'").describe(
    'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
  ),
  ruleType: type("'http/zapier'").describe(
    'The type of rule. In this case Zapier. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
  ),
  source: RuleSourceSchema,
  'status?': type("'enabled' | 'disabled'").describe(
    'The status of the rule. Rules can be enabled or disabled.',
  ),
  target: type({
    'headers?': type(
      type({
        'name?': type('string').describe('The name of the header.'),
        'value?': type('string').describe('The value of the header.'),
      }),
    )
      .array()
      .describe(
        "If you have additional information to send, you'll need to include the relevant headers.",
      ),
    'signingKeyId?': type('string | null').describe(
      'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
    ),
    url: 'string',
    '+': 'reject',
  }),
  '+': 'reject',
})

export type ZapierRulePost = typeof ZapierRulePostSchema.infer

export const UnsupportedRuleResponseSchema = type({
  '_links?': type(type({})).or('null'),
  'appId?': type('string').describe('The Ably application ID.'),
  'created?': type('number').describe(
    'Unix timestamp representing the date and time of creation of the rule.',
  ),
  'id?': type('string').describe('The rule ID.'),
  'modified?': type('number').describe(
    'Unix timestamp representing the date and time of last modification of the rule.',
  ),
  requestMode: type("'single' | 'batch'").describe(
    'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
  ),
  ruleType: type("'unsupported'").describe('This rule type is currently unsupported.'),
  source: RuleSourceSchema,
  'status?': type("'enabled' | 'disabled'").describe(
    'The status of the rule. Rules can be enabled or disabled.',
  ),
  target: type({ url: 'string', '+': 'reject' }),
  'version?': type('string').describe(
    'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
  ),
  '+': 'reject',
})

export type UnsupportedRuleResponse = typeof UnsupportedRuleResponseSchema.infer

export const RulePostSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(type(HttpRulePostSchema).and({ ruleType: "'http'" })).or(
                      type(IftttRulePostSchema).and({ ruleType: "'http/ifttt'" }),
                    ),
                  ).or(type(ZapierRulePostSchema).and({ ruleType: "'http/zapier'" })),
                ).or(
                  type(CloudflareWorkerRulePostSchema).and({
                    ruleType: "'http/cloudflare-worker'",
                  }),
                ),
              ).or(type(AzureFunctionRulePostSchema).and({ ruleType: "'http/azure-function'" })),
            ).or(
              type(GoogleCloudFunctionRulePostSchema).and({
                ruleType: "'http/google-cloud-function'",
              }),
            ),
          ).or(type(AwsLambdaRulePostSchema).and({ ruleType: "'aws/lambda'" })),
        ).or(type(AwsKinesisRulePostSchema).and({ ruleType: "'aws/kinesis'" })),
      ).or(type(AwsSqsRulePostSchema).and({ ruleType: "'aws/sqs'" })),
    ).or(type(AmqpRulePostSchema).and({ ruleType: "'amqp'" })),
  ).or(type(AmqpExternalRulePostSchema).and({ ruleType: "'amqp/external'" })),
).or(type(UnsupportedRuleResponseSchema).and({ ruleType: "'unsupported'" }))

export type RulePost = typeof RulePostSchema.infer

export const ZapierRuleResponseSchema = type({
  '_links?': type(type({})).or('null'),
  'appId?': type('string').describe('The Ably application ID.'),
  'created?': type('number').describe(
    'Unix timestamp representing the date and time of creation of the rule.',
  ),
  'id?': type('string').describe('The rule ID.'),
  'modified?': type('number').describe(
    'Unix timestamp representing the date and time of last modification of the rule.',
  ),
  requestMode: type("'single' | 'batch'").describe(
    'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
  ),
  ruleType: type("'http/zapier'").describe(
    'The type of rule. In this case Zapier. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
  ),
  source: RuleSourceSchema,
  'status?': type("'enabled' | 'disabled'").describe(
    'The status of the rule. Rules can be enabled or disabled.',
  ),
  target: type({
    'headers?': type(
      type({
        'name?': type('string').describe('The name of the header.'),
        'value?': type('string').describe('The value of the header.'),
      }),
    )
      .array()
      .describe(
        "If you have additional information to send, you'll need to include the relevant headers.",
      ),
    'signingKeyId?': type('string | null').describe(
      'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
    ),
    url: 'string',
    '+': 'reject',
  }),
  'version?': type('string').describe(
    'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
  ),
  '+': 'reject',
})

export type ZapierRuleResponse = typeof ZapierRuleResponseSchema.infer

export const RuleResponseSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(type(HttpRuleResponseSchema).and({ ruleType: "'http'" })).or(
                    type(IftttRuleResponseSchema).and({ ruleType: "'http/ifttt'" }),
                  ),
                ).or(type(ZapierRuleResponseSchema).and({ ruleType: "'http/zapier'" })),
              ).or(
                type(CloudflareWorkerRuleResponseSchema).and({
                  ruleType: "'http/cloudflare-worker'",
                }),
              ),
            ).or(type(AzureFunctionRuleResponseSchema).and({ ruleType: "'http/azure-function'" })),
          ).or(
            type(GoogleCloudFunctionRuleResponseSchema).and({
              ruleType: "'http/google-cloud-function'",
            }),
          ),
        ).or(type(AwsLambdaRuleResponseSchema).and({ ruleType: "'aws/lambda'" })),
      ).or(type(AwsKinesisRuleResponseSchema).and({ ruleType: "'aws/kinesis'" })),
    ).or(type(AwsSqsRuleResponseSchema).and({ ruleType: "'aws/sqs'" })),
  ).or(type(AmqpRuleResponseSchema).and({ ruleType: "'amqp'" })),
).or(type(AmqpExternalRuleResponseSchema).and({ ruleType: "'amqp/external'" }))

export type RuleResponse = typeof RuleResponseSchema.infer

export const RuleSourcePatchSchema = type({
  'channelFilter?': type('string').describe(
    'This field allows you to filter your rule based on a regular expression that is matched against the complete channel name. Leave this empty if you want the rule to apply to all channels.',
  ),
  'type?': type(
    "'channel.message' | 'channel.presence' | 'channel.lifecycle' | 'channel.occupancy'",
  ).describe(
    'The type `channel.message` delivers all messages published on a channel. The type `channel.presence` delivers all enter, update and leave events for members present on a channel. The type `channel.lifecycle` events for this rule type are currently not supported. Get in touch (https://ably.com/contact) if you need this feature. The type `channel.occupancy` delivers all occupancy events for the channel.',
  ),
  '+': 'reject',
})

export type RuleSourcePatch = typeof RuleSourcePatchSchema.infer

export const BearerAuthSecurityScheme = {
  description:
    'Control API uses bearer authentication. You need to generate an access token for use with this API. More details can be found in the <a href="https://ably.com/documentation/control-api/#authentication">Ably documentation</a>.',
  scheme: 'bearer',
  type: 'http',
}

export const getAccountsAccountIdAppsHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string' })['~standard'] },
  response: { '~standard': type(AppResponseSchema).array()['~standard'] },
})

export const postAccountsAccountIdAppsHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string' })['~standard'] },
  json: { '~standard': AppPostSchema['~standard'] },
  response: { '~standard': AppResponseSchema['~standard'] },
})

export const getAppsAppIdKeysHandler = defineHandler({
  param: { '~standard': type({ app_id: 'string' })['~standard'] },
  response: { '~standard': type(KeyResponseSchema).array()['~standard'] },
})

export const postAppsAppIdKeysHandler = defineHandler({
  param: { '~standard': type({ app_id: 'string' })['~standard'] },
  json: { '~standard': KeyPostSchema['~standard'] },
  response: { '~standard': KeyResponseSchema['~standard'] },
})

export const patchAppsAppIdKeysKeyIdHandler = defineHandler({
  param: { '~standard': type({ app_id: 'string', key_id: 'string' })['~standard'] },
  json: { '~standard': KeyPatchSchema['~standard'] },
  response: { '~standard': KeyResponseSchema['~standard'] },
})

export const postAppsAppIdKeysKeyIdRevokeHandler = defineHandler({
  param: { '~standard': type({ app_id: 'string', key_id: 'string' })['~standard'] },
})

export const getAppsAppIdNamespacesHandler = defineHandler({
  param: { '~standard': type({ app_id: 'string' })['~standard'] },
  response: { '~standard': type(NamespaceResponseSchema).array()['~standard'] },
})

export const postAppsAppIdNamespacesHandler = defineHandler({
  param: { '~standard': type({ app_id: 'string' })['~standard'] },
  json: { '~standard': NamespacePostSchema['~standard'] },
  response: { '~standard': NamespaceResponseSchema['~standard'] },
})

export const deleteAppsAppIdNamespacesNamespaceIdHandler = defineHandler({
  param: { '~standard': type({ app_id: 'string', namespace_id: 'string' })['~standard'] },
})

export const patchAppsAppIdNamespacesNamespaceIdHandler = defineHandler({
  param: { '~standard': type({ app_id: 'string', namespace_id: 'string' })['~standard'] },
  json: { '~standard': NamespacePatchSchema['~standard'] },
  response: { '~standard': NamespaceResponseSchema['~standard'] },
})

export const getAppsAppIdQueuesHandler = defineHandler({
  param: { '~standard': type({ app_id: 'string' })['~standard'] },
  response: { '~standard': type(QueueResponseSchema).array()['~standard'] },
})

export const postAppsAppIdQueuesHandler = defineHandler({
  param: { '~standard': type({ app_id: 'string' })['~standard'] },
  json: { '~standard': QueueSchema['~standard'] },
  response: { '~standard': QueueResponseSchema['~standard'] },
})

export const deleteAppsAppIdQueuesQueueIdHandler = defineHandler({
  param: { '~standard': type({ app_id: 'string', queue_id: 'string' })['~standard'] },
})

export const getAppsAppIdRulesHandler = defineHandler({
  param: { '~standard': type({ app_id: 'string' })['~standard'] },
  response: { '~standard': type(RuleResponseSchema).array()['~standard'] },
})

export const postAppsAppIdRulesHandler = defineHandler({
  param: { '~standard': type({ app_id: 'string' })['~standard'] },
  json: { '~standard': RulePostSchema['~standard'] },
  response: { '~standard': RuleResponseSchema['~standard'] },
})

export const getAppsAppIdRulesRuleIdHandler = defineHandler({
  param: { '~standard': type({ app_id: 'string', rule_id: 'string' })['~standard'] },
  response: { '~standard': RuleResponseSchema['~standard'] },
})

export const deleteAppsAppIdRulesRuleIdHandler = defineHandler({
  param: { '~standard': type({ app_id: 'string', rule_id: 'string' })['~standard'] },
})

export const patchAppsAppIdRulesRuleIdHandler = defineHandler({
  param: { '~standard': type({ app_id: 'string', rule_id: 'string' })['~standard'] },
  json: { '~standard': RulePatchSchema['~standard'] },
  response: { '~standard': RuleResponseSchema['~standard'] },
})

export const deleteAppsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const patchAppsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': AppPatchSchema['~standard'] },
  response: { '~standard': AppResponseSchema['~standard'] },
})

export const postAppsIdPkcs12Handler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  form: { '~standard': AppPkcs12Schema['~standard'] },
  response: { '~standard': AppResponseSchema['~standard'] },
})

export const getMeHandler = defineHandler({ response: { '~standard': MeSchema['~standard'] } })
