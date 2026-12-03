import * as z from 'zod'

export const RuleSourceSchema = z
  .strictObject({
    channelFilter: z
      .string()
      .meta({
        description:
          'This field allows you to filter your rule based on a regular expression that is matched against the complete channel name. Leave this empty if you want the rule to apply to all channels.',
      }),
    type: z
      .enum(['channel.message', 'channel.presence', 'channel.lifecycle', 'channel.occupancy'])
      .meta({
        description:
          'The type `channel.message` delivers all messages published on a channel. The type `channel.presence` delivers all enter, update and leave events for members present on a channel. The type `channel.lifecycle` events for this rule type are currently not supported. Get in touch (https://ably.com/contact) if you need this feature. The type `channel.occupancy` delivers all occupancy events for the channel.',
        examples: ['channel.message'],
      }),
  })
  .meta({ ref: 'rule_source' })

export type RuleSource = z.infer<typeof RuleSourceSchema>

export const AmqpExternalRulePatchSchema = z
  .strictObject({
    requestMode: z
      .literal('single')
      .meta({
        description:
          'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
        examples: ['single'],
      })
      .exactOptional(),
    ruleType: z
      .literal('amqp/external')
      .meta({
        description:
          'The type of rule. In this case AMQP external (using Firehose). See the <a href="https://ably.com/documentation/general/firehose">Ably documentation</a> for further information.',
      })
      .exactOptional(),
    source: RuleSourceSchema.exactOptional(),
    status: z
      .enum(['enabled', 'disabled'])
      .meta({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      })
      .exactOptional(),
    target: z
      .strictObject({
        enveloped: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
          })
          .exactOptional(),
        format: z.string().exactOptional(),
        headers: z
          .array(
            z.object({
              name: z.string().meta({ description: 'The name of the header.' }).exactOptional(),
              value: z.string().meta({ description: 'The value of the header.' }).exactOptional(),
            }),
          )
          .meta({
            description:
              "If you have additional information to send, you'll need to include the relevant headers.",
          })
          .exactOptional(),
        mandatoryRoute: z
          .boolean()
          .meta({
            description:
              'Reject delivery of the message if the route does not exist, otherwise fail silently.',
          })
          .exactOptional(),
        messageTtl: z
          .int()
          .meta({
            description:
              'You can optionally override the default TTL on a queue and specify a TTL in minutes for messages to be persisted. It is unusual to change the default TTL, so if this field is left empty, the default TTL for the queue will be used.',
          })
          .exactOptional(),
        persistentMessages: z
          .boolean()
          .meta({
            description:
              'Marks the message as persistent, instructing the broker to write it to disk if it is in a durable queue.',
          })
          .exactOptional(),
        routingKey: z
          .string()
          .meta({
            description:
              'The AMQP routing key. See this <a href="https://knowledge.ably.com/what-is-the-format-of-the-routingkey-for-an-amqp-or-kinesis-reactor-rule">Ably knowledge base article</a> for details.',
          })
          .exactOptional(),
        url: z.string().exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'amqp_external_rule_patch' })

export type AmqpExternalRulePatch = z.infer<typeof AmqpExternalRulePatchSchema>

export const AmqpExternalRulePostSchema = z
  .strictObject({
    requestMode: z
      .literal('single')
      .meta({
        description:
          'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
        examples: ['single'],
      }),
    ruleType: z
      .literal('amqp/external')
      .meta({
        description:
          'The type of rule. In this case AMQP external (using Firehose). See the <a href="https://ably.com/documentation/general/firehose">documentation</a> for further information.',
      }),
    source: RuleSourceSchema,
    target: z.strictObject({
      enveloped: z
        .boolean()
        .nullable()
        .meta({
          description:
            'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
        })
        .exactOptional(),
      format: z.string().exactOptional(),
      headers: z
        .array(
          z.object({
            name: z.string().meta({ description: 'The name of the header.' }).exactOptional(),
            value: z.string().meta({ description: 'The value of the header.' }).exactOptional(),
          }),
        )
        .meta({
          description:
            "If you have additional information to send, you'll need to include the relevant headers.",
        })
        .exactOptional(),
      mandatoryRoute: z
        .boolean()
        .meta({
          description:
            'Reject delivery of the message if the route does not exist, otherwise fail silently.',
        }),
      messageTtl: z
        .int()
        .meta({
          description:
            'You can optionally override the default TTL on a queue and specify a TTL in minutes for messages to be persisted. It is unusual to change the default TTL, so if this field is left empty, the default TTL for the queue will be used.',
        })
        .exactOptional(),
      persistentMessages: z
        .boolean()
        .meta({
          description:
            'Marks the message as persistent, instructing the broker to write it to disk if it is in a durable queue.',
        }),
      routingKey: z
        .string()
        .meta({
          description:
            'The AMQP routing key. See this <a href="https://knowledge.ably.com/what-is-the-format-of-the-routingkey-for-an-amqp-or-kinesis-reactor-rule">Ably knowledge base article</a> for details.',
        }),
      url: z.string(),
    }),
  })
  .meta({ ref: 'amqp_external_rule_post' })

export type AmqpExternalRulePost = z.infer<typeof AmqpExternalRulePostSchema>

export const AmqpExternalRuleResponseSchema = z
  .strictObject({
    _links: z.object({}).nullable().exactOptional(),
    appId: z
      .string()
      .meta({ description: 'The Ably application ID.', examples: ['28GY6a'] })
      .exactOptional(),
    created: z
      .number()
      .meta({
        description: 'Unix timestamp representing the date and time of creation of the rule.',
        examples: [1602844091815],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The rule ID.', examples: ['83IzAB'] })
      .exactOptional(),
    modified: z
      .number()
      .meta({
        description:
          'Unix timestamp representing the date and time of last modification of the rule.',
        examples: [1614679682091],
      })
      .exactOptional(),
    requestMode: z
      .literal('single')
      .meta({
        description:
          'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
        examples: ['single'],
      }),
    ruleType: z
      .literal('amqp/external')
      .meta({
        description:
          'The type of rule. In this case AMQP external (using Firehose). See the <a href="https://ably.com/documentation/general/firehose">Ably documentation</a> for further information.',
      }),
    source: RuleSourceSchema,
    status: z
      .enum(['enabled', 'disabled'])
      .meta({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      })
      .exactOptional(),
    target: z.strictObject({
      enveloped: z
        .boolean()
        .nullable()
        .meta({
          description:
            'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
        })
        .exactOptional(),
      format: z.string().exactOptional(),
      headers: z
        .array(
          z.object({
            name: z.string().meta({ description: 'The name of the header.' }).exactOptional(),
            value: z.string().meta({ description: 'The value of the header.' }).exactOptional(),
          }),
        )
        .meta({
          description:
            "If you have additional information to send, you'll need to include the relevant headers.",
        })
        .exactOptional(),
      mandatoryRoute: z
        .boolean()
        .meta({
          description:
            'Reject delivery of the message if the route does not exist, otherwise fail silently.',
        }),
      messageTtl: z
        .int()
        .meta({
          description:
            'You can optionally override the default TTL on a queue and specify a TTL in minutes for messages to be persisted. It is unusual to change the default TTL, so if this field is left empty, the default TTL for the queue will be used.',
        })
        .exactOptional(),
      persistentMessages: z
        .boolean()
        .meta({
          description:
            'Marks the message as persistent, instructing the broker to write it to disk if it is in a durable queue.',
        }),
      routingKey: z
        .string()
        .meta({
          description:
            'The AMQP routing key. See this <a href="https://knowledge.ably.com/what-is-the-format-of-the-routingkey-for-an-amqp-or-kinesis-reactor-rule">Ably knowledge base article</a> for details.',
        }),
      url: z.string(),
    }),
    version: z
      .string()
      .meta({
        description:
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'amqp_external_rule_response' })

export type AmqpExternalRuleResponse = z.infer<typeof AmqpExternalRuleResponseSchema>

export const AmqpRulePatchSchema = z
  .strictObject({
    requestMode: z
      .literal('single')
      .meta({
        description:
          'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
        examples: ['single'],
      })
      .exactOptional(),
    ruleType: z
      .literal('amqp')
      .meta({
        description:
          'The type of rule. In this case AMQP. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      })
      .exactOptional(),
    source: RuleSourceSchema.exactOptional(),
    status: z
      .enum(['enabled', 'disabled'])
      .meta({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      })
      .exactOptional(),
    target: z
      .strictObject({
        enveloped: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
          })
          .exactOptional(),
        format: z.string().exactOptional(),
        headers: z
          .array(
            z.object({
              name: z.string().meta({ description: 'The name of the header.' }).exactOptional(),
              value: z.string().meta({ description: 'The value of the header.' }).exactOptional(),
            }),
          )
          .meta({
            description:
              "If you have additional information to send, you'll need to include the relevant headers.",
          })
          .exactOptional(),
        queueId: z.string().exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'amqp_rule_patch' })

export type AmqpRulePatch = z.infer<typeof AmqpRulePatchSchema>

export const AmqpRulePostSchema = z
  .strictObject({
    requestMode: z
      .literal('single')
      .meta({
        description:
          'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
        examples: ['single'],
      }),
    ruleType: z
      .literal('amqp')
      .meta({
        description:
          'The type of rule. In this case AMQP. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      }),
    source: RuleSourceSchema,
    status: z
      .enum(['enabled', 'disabled'])
      .meta({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      })
      .exactOptional(),
    target: z.strictObject({
      enveloped: z
        .boolean()
        .nullable()
        .meta({
          description:
            'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
        })
        .exactOptional(),
      format: z.string().exactOptional(),
      headers: z
        .array(
          z.object({
            name: z.string().meta({ description: 'The name of the header.' }).exactOptional(),
            value: z.string().meta({ description: 'The value of the header.' }).exactOptional(),
          }),
        )
        .meta({
          description:
            "If you have additional information to send, you'll need to include the relevant headers.",
        })
        .exactOptional(),
      queueId: z.string(),
    }),
  })
  .meta({ ref: 'amqp_rule_post' })

export type AmqpRulePost = z.infer<typeof AmqpRulePostSchema>

export const AmqpRuleResponseSchema = z
  .strictObject({
    _links: z.object({}).nullable().exactOptional(),
    appId: z
      .string()
      .meta({ description: 'The Ably application ID.', examples: ['28GY6a'] })
      .exactOptional(),
    created: z
      .number()
      .meta({
        description: 'Unix timestamp representing the date and time of creation of the rule.',
        examples: [1602844091815],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The rule ID.', examples: ['83IzAB'] })
      .exactOptional(),
    modified: z
      .number()
      .meta({
        description:
          'Unix timestamp representing the date and time of last modification of the rule.',
        examples: [1614679682091],
      })
      .exactOptional(),
    requestMode: z
      .literal('single')
      .meta({
        description:
          'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
        examples: ['single'],
      }),
    ruleType: z
      .literal('amqp')
      .meta({
        description:
          'The type of rule. In this case AMQP. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      }),
    source: RuleSourceSchema,
    status: z
      .enum(['enabled', 'disabled'])
      .meta({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      })
      .exactOptional(),
    target: z.strictObject({
      enveloped: z
        .boolean()
        .nullable()
        .meta({
          description:
            'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
        })
        .exactOptional(),
      format: z.string().exactOptional(),
      headers: z
        .array(
          z.object({
            name: z.string().meta({ description: 'The name of the header.' }).exactOptional(),
            value: z.string().meta({ description: 'The value of the header.' }).exactOptional(),
          }),
        )
        .meta({
          description:
            "If you have additional information to send, you'll need to include the relevant headers.",
        })
        .exactOptional(),
      queueId: z.string(),
    }),
    version: z
      .string()
      .meta({
        description:
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'amqp_rule_response' })

export type AmqpRuleResponse = z.infer<typeof AmqpRuleResponseSchema>

export const AppPatchSchema = z
  .strictObject({
    apnsCertificate: z
      .string()
      .nullable()
      .meta({ description: 'The Apple Push Notification service certificate.' })
      .exactOptional(),
    apnsPrivateKey: z
      .string()
      .nullable()
      .meta({ description: 'The Apple Push Notification service private key.' })
      .exactOptional(),
    apnsUseSandboxEndpoint: z
      .boolean()
      .nullable()
      .meta({ description: 'The Apple Push Notification service sandbox endpoint.' })
      .exactOptional(),
    fcmKey: z
      .string()
      .nullable()
      .meta({ description: 'The Firebase Cloud Messaging key.', examples: [false] })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'The name of the application for your reference only.',
        examples: ['My App'],
      })
      .exactOptional(),
    status: z
      .enum(['enabled', 'disabled'])
      .meta({
        description:
          'The status of the application. Can be `enabled` or `disabled`. Enabled means available to accept inbound connections and all services are available.',
        examples: ['enabled'],
      })
      .exactOptional(),
    tlsOnly: z
      .boolean()
      .nullable()
      .meta({ description: 'Enforce TLS for all connections.', examples: [true] })
      .exactOptional(),
  })
  .meta({ ref: 'app_patch' })

export type AppPatch = z.infer<typeof AppPatchSchema>

export const AppPkcs12Schema = z
  .strictObject({
    p12File: z
      .file()
      .meta({ description: "The `.p12` file containing the app's APNs information." }),
    p12Pass: z.string().meta({ description: 'The password for the corresponding `.p12` file.' }),
  })
  .meta({ ref: 'app_pkcs12' })

export type AppPkcs12 = z.infer<typeof AppPkcs12Schema>

export const AppPostSchema = z
  .strictObject({
    apnsCertificate: z
      .string()
      .nullable()
      .meta({ description: 'The Apple Push Notification service certificate.' })
      .exactOptional(),
    apnsPrivateKey: z
      .string()
      .nullable()
      .meta({ description: 'The Apple Push Notification service private key.' })
      .exactOptional(),
    apnsUseSandboxEndpoint: z
      .boolean()
      .nullable()
      .meta({ description: 'The Apple Push Notification service sandbox endpoint.' })
      .exactOptional(),
    fcmKey: z
      .string()
      .nullable()
      .meta({ description: 'The Firebase Cloud Messaging key.', examples: [false] })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'The name of the application for your reference only.',
        examples: ['My App'],
      }),
    status: z
      .enum(['enabled', 'disabled'])
      .meta({
        description:
          'The status of the application. Can be `enabled` or `disabled`. Enabled means available to accept inbound connections and all services are available.',
        examples: ['enabled'],
      })
      .exactOptional(),
    tlsOnly: z
      .boolean()
      .nullable()
      .meta({ description: 'Enforce TLS for all connections.', examples: [true] })
      .exactOptional(),
  })
  .meta({ ref: 'app_post' })

export type AppPost = z.infer<typeof AppPostSchema>

export const AppResponseSchema = z
  .strictObject({
    _links: z
      .object({})
      .nullable()
      .meta({ description: 'A link self-referencing the app that has been created.' })
      .exactOptional(),
    accountId: z
      .string()
      .meta({ description: 'The ID of your Ably account.', examples: ['WgRpOB'] })
      .exactOptional(),
    apnsUseSandboxEndpoint: z
      .boolean()
      .nullable()
      .meta({ description: 'Apple Push Notification service endpoint.', examples: [false] })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The application ID.', examples: ['28AB6x'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The application name.', examples: ['Default'] })
      .exactOptional(),
    status: z
      .enum(['enabled', 'disabled'])
      .meta({
        description:
          'The application status. Disabled applications will not accept new connections and will return an error to all clients.',
        examples: ['enabled'],
      })
      .exactOptional(),
    tlsOnly: z
      .boolean()
      .nullable()
      .meta({
        description: 'Enforce TLS for all connections. This setting overrides any channel setting.',
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({ ref: 'app_response' })

export type AppResponse = z.infer<typeof AppResponseSchema>

export const AwsAccessKeysSchema = z
  .strictObject({
    accessKeyId: z
      .string()
      .meta({
        description:
          'The AWS key ID for the AWS IAM user. See this <a href="https://knowledge.ably.com/authentication-for-reactor-rules-for-aws-reactor-events-for-lambda-functions-reactor-firehose-for-aws-sqs-and-kinesis">Ably knowledge base article</a> for details.',
      }),
    authenticationMode: z
      .literal('credentials')
      .meta({
        description: 'Authentication method is using AWS credentials (AWS key ID and secret key).',
      })
      .exactOptional(),
    secretAccessKey: z
      .string()
      .meta({
        description:
          'The AWS secret key for the AWS IAM user. See this <a href="https://knowledge.ably.com/authentication-for-reactor-rules-for-aws-reactor-events-for-lambda-functions-reactor-firehose-for-aws-sqs-and-kinesis">Ably knowledge base article</a> for details.',
      }),
  })
  .meta({ ref: 'aws_access_keys' })

export type AwsAccessKeys = z.infer<typeof AwsAccessKeysSchema>

export const AwsAccessKeysResponseSchema = z
  .strictObject({
    accessKeyId: z
      .string()
      .meta({
        description:
          'The AWS key ID for the AWS IAM user. See this <a href="https://knowledge.ably.com/authentication-for-reactor-rules-for-aws-reactor-events-for-lambda-functions-reactor-firehose-for-aws-sqs-and-kinesis">Ably knowledge base article</a> for details.',
      })
      .exactOptional(),
    authenticationMode: z
      .literal('credentials')
      .meta({
        description: 'Authentication method is using AWS credentials (AWS key ID and secret key).',
      })
      .exactOptional(),
  })
  .meta({ ref: 'aws_access_keys_response' })

export type AwsAccessKeysResponse = z.infer<typeof AwsAccessKeysResponseSchema>

export const AwsAssumeRoleSchema = z
  .strictObject({
    assumeRoleArn: z
      .string()
      .meta({
        description:
          'If you are using the "ARN of an assumable role" authentication method, this is your Assume Role ARN. See this <a href="https://knowledge.ably.com/authentication-for-reactor-rules-for-aws-reactor-events-for-lambda-functions-reactor-firehose-for-aws-sqs-and-kinesis">Ably knowledge base article</a> for details.',
      }),
    authenticationMode: z
      .literal('assumeRole')
      .meta({
        description:
          'Authentication method is using the ARN of an assumable role. See this <a href="https://knowledge.ably.com/authentication-for-reactor-rules-for-aws-reactor-events-for-lambda-functions-reactor-firehose-for-aws-sqs-and-kinesis">Ably knowledge base article</a> for details.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'aws_assume_role' })

export type AwsAssumeRole = z.infer<typeof AwsAssumeRoleSchema>

export const AwsKinesisRulePatchSchema = z
  .strictObject({
    requestMode: z
      .literal('single')
      .meta({
        description:
          'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
        examples: ['single'],
      })
      .exactOptional(),
    ruleType: z
      .literal('aws/kinesis')
      .meta({
        description:
          'The type of rule. In this case AWS Kinesis. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      })
      .exactOptional(),
    source: RuleSourceSchema.exactOptional(),
    status: z
      .enum(['enabled', 'disabled'])
      .meta({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      })
      .exactOptional(),
    target: z
      .strictObject({
        authentication: z
          .xor([
            z.intersection(
              AwsAccessKeysSchema,
              z.object({ authenticationMode: z.literal('credentials') }),
            ),
            z.intersection(
              AwsAssumeRoleSchema,
              z.object({ authenticationMode: z.literal('assumeRole') }),
            ),
          ])
          .exactOptional(),
        enveloped: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
          })
          .exactOptional(),
        format: z
          .literal('json')
          .meta({ description: 'JSON provides a text-based encoding.' })
          .exactOptional(),
        partitionKey: z
          .string()
          .meta({
            description:
              'The AWS Kinesis partition key. See this <a href="https://knowledge.ably.com/what-is-the-format-of-the-routingkey-for-an-amqp-or-kinesis-reactor-rule">Ably knowledge base article</a> for details.',
          })
          .exactOptional(),
        region: z
          .string()
          .meta({
            description:
              'The region is which AWS Kinesis is hosted. See the <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#lambda_region">AWS documentation</a> for more detail.',
            examples: ['us-west-1'],
          })
          .exactOptional(),
        streamName: z
          .string()
          .meta({ description: 'The name of your AWS Kinesis Stream.' })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'aws_kinesis_rule_patch' })

export type AwsKinesisRulePatch = z.infer<typeof AwsKinesisRulePatchSchema>

export const AwsKinesisRulePostSchema = z
  .strictObject({
    requestMode: z
      .literal('single')
      .meta({
        description:
          'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
        examples: ['single'],
      }),
    ruleType: z
      .literal('aws/kinesis')
      .meta({
        description:
          'The type of rule. In this case AWS Kinesis. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      }),
    source: RuleSourceSchema,
    status: z
      .enum(['enabled', 'disabled'])
      .meta({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      })
      .exactOptional(),
    target: z.strictObject({
      authentication: z.xor([
        z.intersection(
          AwsAccessKeysSchema,
          z.object({ authenticationMode: z.literal('credentials') }),
        ),
        z.intersection(
          AwsAssumeRoleSchema,
          z.object({ authenticationMode: z.literal('assumeRole') }),
        ),
      ]),
      enveloped: z
        .boolean()
        .nullable()
        .meta({
          description:
            'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
        })
        .exactOptional(),
      format: z.literal('json').meta({ description: 'JSON provides a text-based encoding.' }),
      partitionKey: z
        .string()
        .meta({
          description:
            'The AWS Kinesis partition key. See this <a href="https://knowledge.ably.com/what-is-the-format-of-the-routingkey-for-an-amqp-or-kinesis-reactor-rule">Ably knowledge base article</a> for details.',
        }),
      region: z
        .string()
        .meta({
          description:
            'The region is which AWS Kinesis is hosted. See the <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#lambda_region">AWS documentation</a> for more detail.',
          examples: ['us-west-1'],
        }),
      streamName: z.string().meta({ description: 'The name of your AWS Kinesis Stream.' }),
    }),
  })
  .meta({ ref: 'aws_kinesis_rule_post' })

export type AwsKinesisRulePost = z.infer<typeof AwsKinesisRulePostSchema>

export const AwsKinesisRuleResponseSchema = z
  .strictObject({
    _links: z.object({}).nullable().exactOptional(),
    appId: z
      .string()
      .meta({ description: 'The Ably application ID.', examples: ['28GY6a'] })
      .exactOptional(),
    created: z
      .number()
      .meta({
        description: 'Unix timestamp representing the date and time of creation of the rule.',
        examples: [1602844091815],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The rule ID.', examples: ['83IzAB'] })
      .exactOptional(),
    modified: z
      .number()
      .meta({
        description:
          'Unix timestamp representing the date and time of last modification of the rule.',
        examples: [1614679682091],
      })
      .exactOptional(),
    requestMode: z
      .literal('single')
      .meta({
        description:
          'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
        examples: ['single'],
      }),
    ruleType: z
      .literal('aws/kinesis')
      .meta({
        description:
          'The type of rule. In this case AWS Kinesis. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      }),
    source: RuleSourceSchema,
    status: z
      .enum(['enabled', 'disabled'])
      .meta({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      })
      .exactOptional(),
    target: z.strictObject({
      authentication: z.xor([
        z.intersection(
          AwsAccessKeysResponseSchema,
          z.object({ authenticationMode: z.literal('credentials') }),
        ),
        z.intersection(
          AwsAssumeRoleSchema,
          z.object({ authenticationMode: z.literal('assumeRole') }),
        ),
      ]),
      enveloped: z
        .boolean()
        .nullable()
        .meta({
          description:
            'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
        })
        .exactOptional(),
      format: z.literal('json').meta({ description: 'JSON provides a text-based encoding.' }),
      partitionKey: z
        .string()
        .meta({
          description:
            'The AWS Kinesis partition key. See this <a href="https://knowledge.ably.com/what-is-the-format-of-the-routingkey-for-an-amqp-or-kinesis-reactor-rule">Ably knowledge base article</a> for details.',
        }),
      region: z
        .string()
        .meta({
          description:
            'The region is which AWS Kinesis is hosted. See the <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#lambda_region">AWS documentation</a> for more detail.',
          examples: ['us-west-1'],
        }),
      streamName: z.string().meta({ description: 'The name of your AWS Kinesis Stream.' }),
    }),
    version: z
      .string()
      .meta({
        description:
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'aws_kinesis_rule_response' })

export type AwsKinesisRuleResponse = z.infer<typeof AwsKinesisRuleResponseSchema>

export const AwsLambdaRulePatchSchema = z
  .strictObject({
    requestMode: z
      .literal('single')
      .meta({
        description:
          'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
        examples: ['single'],
      }),
    ruleType: z
      .literal('aws/lambda')
      .meta({
        description:
          'The type of rule. In this case AWS Lambda. See the <a href="https://ably.com/integrations">Ably documentation</a> for further information.',
      }),
    source: RuleSourceSchema,
    status: z
      .enum(['enabled', 'disabled'])
      .meta({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      })
      .exactOptional(),
    target: z.strictObject({
      authentication: z.xor([
        z.intersection(
          AwsAccessKeysSchema,
          z.object({ authenticationMode: z.literal('credentials') }),
        ),
        z.intersection(
          AwsAssumeRoleSchema,
          z.object({ authenticationMode: z.literal('assumeRole') }),
        ),
      ]),
      enveloped: z
        .boolean()
        .nullable()
        .meta({
          description:
            'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
        })
        .exactOptional(),
      functionName: z.string().meta({ description: 'The name of your AWS Lambda Function.' }),
      region: z
        .string()
        .meta({
          description:
            'The region is which your AWS Lambda Function is hosted. See the <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#lambda_region">AWS documentation</a> for more detail.',
          examples: ['us-west-1'],
        }),
    }),
  })
  .meta({ ref: 'aws_lambda_rule_patch' })

export type AwsLambdaRulePatch = z.infer<typeof AwsLambdaRulePatchSchema>

export const AwsLambdaRulePostSchema = z
  .strictObject({
    requestMode: z
      .literal('single')
      .meta({
        description:
          'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
        examples: ['single'],
      }),
    ruleType: z
      .literal('aws/lambda')
      .meta({
        description:
          'The type of rule. In this case AWS Lambda. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      }),
    source: RuleSourceSchema,
    status: z
      .enum(['enabled', 'disabled'])
      .meta({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      })
      .exactOptional(),
    target: z.strictObject({
      authentication: z.xor([
        z.intersection(
          AwsAccessKeysSchema,
          z.object({ authenticationMode: z.literal('credentials') }),
        ),
        z.intersection(
          AwsAssumeRoleSchema,
          z.object({ authenticationMode: z.literal('assumeRole') }),
        ),
      ]),
      enveloped: z
        .boolean()
        .nullable()
        .meta({
          description:
            'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
        })
        .exactOptional(),
      functionName: z.string().meta({ description: 'The name of your AWS Lambda Function.' }),
      region: z
        .string()
        .meta({
          description:
            'The region is which your AWS Lambda Function is hosted. See the <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#lambda_region">AWS documentation</a> for more detail.',
          examples: ['us-west-1'],
        }),
    }),
  })
  .meta({ ref: 'aws_lambda_rule_post' })

export type AwsLambdaRulePost = z.infer<typeof AwsLambdaRulePostSchema>

export const AwsLambdaRuleResponseSchema = z
  .strictObject({
    _links: z.object({}).nullable().exactOptional(),
    appId: z
      .string()
      .meta({ description: 'The Ably application ID.', examples: ['28GY6a'] })
      .exactOptional(),
    created: z
      .number()
      .meta({
        description: 'Unix timestamp representing the date and time of creation of the rule.',
        examples: [1602844091815],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The rule ID.', examples: ['83IzAB'] })
      .exactOptional(),
    modified: z
      .number()
      .meta({
        description:
          'Unix timestamp representing the date and time of last modification of the rule.',
        examples: [1614679682091],
      })
      .exactOptional(),
    requestMode: z
      .literal('single')
      .meta({
        description:
          'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
        examples: ['single'],
      }),
    ruleType: z
      .literal('aws/lambda')
      .meta({
        description:
          'The type of rule. In this case AWS Lambda. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      }),
    source: RuleSourceSchema,
    status: z
      .enum(['enabled', 'disabled'])
      .meta({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      })
      .exactOptional(),
    target: z.strictObject({
      authentication: z.xor([
        z.intersection(
          AwsAccessKeysResponseSchema,
          z.object({ authenticationMode: z.literal('credentials') }),
        ),
        z.intersection(
          AwsAssumeRoleSchema,
          z.object({ authenticationMode: z.literal('assumeRole') }),
        ),
      ]),
      enveloped: z
        .boolean()
        .nullable()
        .meta({
          description:
            'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
        })
        .exactOptional(),
      format: z.string().exactOptional(),
      functionName: z.string().meta({ description: 'The name of your AWS Lambda Function.' }),
      region: z
        .string()
        .meta({
          description:
            'The region is which your AWS Lambda Function is hosted. See the <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#lambda_region">AWS documentation</a> for more detail.',
          examples: ['us-west-1'],
        }),
    }),
    version: z
      .string()
      .meta({
        description:
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'aws_lambda_rule_response' })

export type AwsLambdaRuleResponse = z.infer<typeof AwsLambdaRuleResponseSchema>

export const AwsSqsRulePatchSchema = z
  .strictObject({
    requestMode: z
      .literal('single')
      .meta({
        description:
          'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
        examples: ['single'],
      })
      .exactOptional(),
    ruleType: z
      .literal('aws/sqs')
      .meta({
        description:
          'The type of rule. In this case AWS SQS. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      })
      .exactOptional(),
    source: RuleSourceSchema.exactOptional(),
    status: z
      .enum(['enabled', 'disabled'])
      .meta({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      })
      .exactOptional(),
    target: z
      .strictObject({
        authentication: z
          .xor([
            z.intersection(
              AwsAccessKeysSchema,
              z.object({ authenticationMode: z.literal('credentials') }),
            ),
            z.intersection(
              AwsAssumeRoleSchema,
              z.object({ authenticationMode: z.literal('assumeRole') }),
            ),
          ])
          .exactOptional(),
        awsAccountId: z.string().meta({ description: 'Your AWS account ID.' }).exactOptional(),
        enveloped: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
          })
          .exactOptional(),
        format: z.string().exactOptional(),
        queueName: z.string().meta({ description: 'The AWS SQS queue name.' }).exactOptional(),
        region: z
          .string()
          .meta({
            description:
              'The region is which AWS SQS is hosted. See the <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#lambda_region">AWS documentation</a> for more detail.',
            examples: ['us-west-1'],
          })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'aws_sqs_rule_patch' })

export type AwsSqsRulePatch = z.infer<typeof AwsSqsRulePatchSchema>

export const AwsSqsRulePostSchema = z
  .strictObject({
    requestMode: z
      .literal('single')
      .meta({
        description:
          'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
        examples: ['single'],
      }),
    ruleType: z
      .literal('aws/sqs')
      .meta({
        description:
          'The type of rule. In this case AWS SQS. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      }),
    source: RuleSourceSchema,
    status: z
      .enum(['enabled', 'disabled'])
      .meta({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      })
      .exactOptional(),
    target: z.strictObject({
      authentication: z.xor([
        z.intersection(
          AwsAccessKeysSchema,
          z.object({ authenticationMode: z.literal('credentials') }),
        ),
        z.intersection(
          AwsAssumeRoleSchema,
          z.object({ authenticationMode: z.literal('assumeRole') }),
        ),
      ]),
      awsAccountId: z.string().meta({ description: 'Your AWS account ID.' }),
      enveloped: z
        .boolean()
        .nullable()
        .meta({
          description:
            'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
        })
        .exactOptional(),
      format: z.string().exactOptional(),
      queueName: z.string().meta({ description: 'The AWS SQS queue name.' }),
      region: z
        .string()
        .meta({
          description:
            'The region is which AWS SQS is hosted. See the <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#lambda_region">AWS documentation</a> for more detail.',
          examples: ['us-west-1'],
        }),
    }),
  })
  .meta({ ref: 'aws_sqs_rule_post' })

export type AwsSqsRulePost = z.infer<typeof AwsSqsRulePostSchema>

export const AwsSqsRuleResponseSchema = z
  .strictObject({
    _links: z.object({}).nullable().exactOptional(),
    appId: z
      .string()
      .meta({ description: 'The Ably application ID.', examples: ['28GY6a'] })
      .exactOptional(),
    created: z
      .number()
      .meta({
        description: 'Unix timestamp representing the date and time of creation of the rule.',
        examples: [1602844091815],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The rule ID.', examples: ['83IzAB'] })
      .exactOptional(),
    modified: z
      .number()
      .meta({
        description:
          'Unix timestamp representing the date and time of last modification of the rule.',
        examples: [1614679682091],
      })
      .exactOptional(),
    requestMode: z
      .literal('single')
      .meta({
        description:
          'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
        examples: ['single'],
      }),
    ruleType: z
      .literal('aws/sqs')
      .meta({
        description:
          'The type of rule. In this case AWS SQS. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      }),
    source: RuleSourceSchema,
    status: z
      .enum(['enabled', 'disabled'])
      .meta({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      })
      .exactOptional(),
    target: z.strictObject({
      authentication: z.xor([
        z.intersection(
          AwsAccessKeysResponseSchema,
          z.object({ authenticationMode: z.literal('credentials') }),
        ),
        z.intersection(
          AwsAssumeRoleSchema,
          z.object({ authenticationMode: z.literal('assumeRole') }),
        ),
      ]),
      awsAccountId: z.string().meta({ description: 'Your AWS account ID.' }),
      enveloped: z
        .boolean()
        .nullable()
        .meta({
          description:
            'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
        })
        .exactOptional(),
      format: z.string().exactOptional(),
      queueName: z.string().meta({ description: 'The AWS SQS queue name.' }),
      region: z
        .string()
        .meta({
          description:
            'The region is which AWS SQS is hosted. See the <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#lambda_region">AWS documentation</a> for more detail.',
          examples: ['us-west-1'],
        }),
    }),
    version: z
      .string()
      .meta({
        description:
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'aws_sqs_rule_response' })

export type AwsSqsRuleResponse = z.infer<typeof AwsSqsRuleResponseSchema>

export const AzureFunctionRulePatchSchema = z
  .strictObject({
    requestMode: z
      .enum(['single', 'batch'])
      .meta({
        description:
          'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
        examples: ['single'],
      })
      .exactOptional(),
    ruleType: z
      .literal('http/azure-function')
      .meta({
        description:
          'The type of rule. In this case Microsoft Azure Function. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      })
      .exactOptional(),
    source: RuleSourceSchema.exactOptional(),
    status: z
      .enum(['enabled', 'disabled'])
      .meta({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      })
      .exactOptional(),
    target: z
      .strictObject({
        azureAppId: z
          .string()
          .meta({
            description:
              'The Microsoft Azure Application ID. You can find your Microsoft Azure Application ID as shown in this <a href="https://dev.applicationinsights.io/documentation/Authorization/API-key-and-App-ID">article</a>.',
            examples: ['d1e9f419-c438-6032b32df979'],
          })
          .exactOptional(),
        azureFunctionName: z
          .string()
          .meta({ description: 'The name of your Microsoft Azure Function.' })
          .exactOptional(),
        enveloped: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
          })
          .exactOptional(),
        format: z
          .literal('json')
          .meta({ description: 'JSON provides a text-based encoding.' })
          .exactOptional(),
        headers: z
          .array(
            z.object({
              name: z.string().meta({ description: 'The name of the header.' }).exactOptional(),
              value: z.string().meta({ description: 'The value of the header.' }).exactOptional(),
            }),
          )
          .meta({
            description:
              "If you have additional information to send, you'll need to include the relevant headers.",
          })
          .exactOptional(),
        signingKeyId: z
          .string()
          .nullable()
          .meta({
            description:
              'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
          })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'azure_function_rule_patch' })

export type AzureFunctionRulePatch = z.infer<typeof AzureFunctionRulePatchSchema>

export const AzureFunctionRulePostSchema = z
  .strictObject({
    requestMode: z
      .enum(['single', 'batch'])
      .meta({
        description:
          'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
        examples: ['single'],
      }),
    ruleType: z
      .literal('http/azure-function')
      .meta({
        description:
          'The type of rule. In this case Microsoft Azure Function. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      }),
    source: RuleSourceSchema,
    status: z
      .enum(['enabled', 'disabled'])
      .meta({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      })
      .exactOptional(),
    target: z.strictObject({
      azureAppId: z
        .string()
        .meta({
          description:
            'The Microsoft Azure Application ID. You can find your Microsoft Azure Application ID as shown in this <a href="https://dev.applicationinsights.io/documentation/Authorization/API-key-and-App-ID">article</a>.',
          examples: ['d1e9f419-c438-6032b32df979'],
        }),
      azureFunctionName: z
        .string()
        .meta({ description: 'The name of your Microsoft Azure Function.' }),
      enveloped: z
        .boolean()
        .nullable()
        .meta({
          description:
            'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
        })
        .exactOptional(),
      format: z
        .literal('json')
        .meta({ description: 'JSON provides a text-based encoding.' })
        .exactOptional(),
      headers: z
        .array(
          z.object({
            name: z.string().meta({ description: 'The name of the header.' }).exactOptional(),
            value: z.string().meta({ description: 'The value of the header.' }).exactOptional(),
          }),
        )
        .meta({
          description:
            "If you have additional information to send, you'll need to include the relevant headers.",
        })
        .exactOptional(),
      signingKeyId: z
        .string()
        .nullable()
        .meta({
          description:
            'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
        })
        .exactOptional(),
    }),
  })
  .meta({ ref: 'azure_function_rule_post' })

export type AzureFunctionRulePost = z.infer<typeof AzureFunctionRulePostSchema>

export const AzureFunctionRuleResponseSchema = z
  .strictObject({
    _links: z.object({}).nullable().exactOptional(),
    appId: z
      .string()
      .meta({ description: 'The Ably application ID.', examples: ['28GY6a'] })
      .exactOptional(),
    created: z
      .number()
      .meta({
        description: 'Unix timestamp representing the date and time of creation of the rule.',
        examples: [1602844091815],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The rule ID.', examples: ['83IzAB'] })
      .exactOptional(),
    modified: z
      .number()
      .meta({
        description:
          'Unix timestamp representing the date and time of last modification of the rule.',
        examples: [1614679682091],
      })
      .exactOptional(),
    requestMode: z
      .enum(['single', 'batch'])
      .meta({
        description:
          'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
        examples: ['single'],
      }),
    ruleType: z
      .literal('http/azure-function')
      .meta({
        description:
          'The type of rule. In this case Microsoft Azure Function. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      }),
    source: RuleSourceSchema,
    status: z
      .enum(['enabled', 'disabled'])
      .meta({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      })
      .exactOptional(),
    target: z.strictObject({
      azureAppId: z
        .string()
        .meta({
          description:
            'The Microsoft Azure Application ID. You can find your Microsoft Azure Application ID as shown in this <a href="https://dev.applicationinsights.io/documentation/Authorization/API-key-and-App-ID">article</a>.',
          examples: ['d1e9f419-c438-6032b32df979'],
        }),
      azureFunctionName: z
        .string()
        .meta({ description: 'The name of your Microsoft Azure Function.' }),
      enveloped: z
        .boolean()
        .nullable()
        .meta({
          description:
            'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
        })
        .exactOptional(),
      format: z
        .literal('json')
        .meta({ description: 'JSON provides a text-based encoding.' })
        .exactOptional(),
      headers: z
        .array(
          z.object({
            name: z.string().meta({ description: 'The name of the header.' }).exactOptional(),
            value: z.string().meta({ description: 'The value of the header.' }).exactOptional(),
          }),
        )
        .meta({
          description:
            "If you have additional information to send, you'll need to include the relevant headers.",
        })
        .exactOptional(),
      signingKeyId: z
        .string()
        .nullable()
        .meta({
          description:
            'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
        })
        .exactOptional(),
    }),
    version: z
      .string()
      .meta({
        description:
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'azure_function_rule_response' })

export type AzureFunctionRuleResponse = z.infer<typeof AzureFunctionRuleResponseSchema>

export const CloudflareWorkerRulePatchSchema = z
  .strictObject({
    requestMode: z
      .enum(['single', 'batch'])
      .meta({
        description:
          'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
        examples: ['single'],
      })
      .exactOptional(),
    ruleType: z
      .literal('http/cloudflare-worker')
      .meta({
        description:
          'The type of rule. In this case Cloudflare Worker. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      })
      .exactOptional(),
    source: RuleSourceSchema.exactOptional(),
    status: z
      .enum(['enabled', 'disabled'])
      .meta({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      })
      .exactOptional(),
    target: z
      .strictObject({
        headers: z
          .array(
            z.object({
              name: z.string().meta({ description: 'The name of the header.' }).exactOptional(),
              value: z.string().meta({ description: 'The value of the header.' }).exactOptional(),
            }),
          )
          .meta({
            description:
              "If you have additional information to send, you'll need to include the relevant headers.",
          })
          .exactOptional(),
        signingKeyId: z
          .string()
          .nullable()
          .meta({
            description:
              'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
          })
          .exactOptional(),
        url: z.string().exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'cloudflare_worker_rule_patch' })

export type CloudflareWorkerRulePatch = z.infer<typeof CloudflareWorkerRulePatchSchema>

export const CloudflareWorkerRulePostSchema = z
  .strictObject({
    requestMode: z
      .enum(['single', 'batch'])
      .meta({
        description:
          'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
        examples: ['single'],
      }),
    ruleType: z
      .literal('http/cloudflare-worker')
      .meta({
        description:
          'The type of rule. In this case Cloudflare Worker. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      }),
    source: RuleSourceSchema,
    status: z
      .enum(['enabled', 'disabled'])
      .meta({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      })
      .exactOptional(),
    target: z.strictObject({
      headers: z
        .array(
          z.object({
            name: z.string().meta({ description: 'The name of the header.' }).exactOptional(),
            value: z.string().meta({ description: 'The value of the header.' }).exactOptional(),
          }),
        )
        .meta({
          description:
            "If you have additional information to send, you'll need to include the relevant headers.",
        })
        .exactOptional(),
      signingKeyId: z
        .string()
        .nullable()
        .meta({
          description:
            'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
        })
        .exactOptional(),
      url: z.string(),
    }),
  })
  .meta({ ref: 'cloudflare_worker_rule_post' })

export type CloudflareWorkerRulePost = z.infer<typeof CloudflareWorkerRulePostSchema>

export const CloudflareWorkerRuleResponseSchema = z
  .strictObject({
    _links: z.object({}).nullable().exactOptional(),
    appId: z
      .string()
      .meta({ description: 'The Ably application ID.', examples: ['28GY6a'] })
      .exactOptional(),
    created: z
      .number()
      .meta({
        description: 'Unix timestamp representing the date and time of creation of the rule.',
        examples: [1602844091815],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The rule ID.', examples: ['83IzAB'] })
      .exactOptional(),
    modified: z
      .number()
      .meta({
        description:
          'Unix timestamp representing the date and time of last modification of the rule.',
        examples: [1614679682091],
      })
      .exactOptional(),
    requestMode: z
      .enum(['single', 'batch'])
      .meta({
        description:
          'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
        examples: ['single'],
      }),
    ruleType: z
      .literal('http/cloudflare-worker')
      .meta({
        description:
          'The type of rule. In this case Cloudflare Worker. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
        examples: ['http/cloudflare-worker'],
      }),
    source: RuleSourceSchema,
    status: z
      .enum(['enabled', 'disabled'])
      .meta({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      })
      .exactOptional(),
    target: z.strictObject({
      headers: z
        .array(
          z.object({
            name: z.string().meta({ description: 'The name of the header.' }).exactOptional(),
            value: z.string().meta({ description: 'The value of the header.' }).exactOptional(),
          }),
        )
        .meta({
          description:
            "If you have additional information to send, you'll need to include the relevant headers.",
        })
        .exactOptional(),
      signingKeyId: z
        .string()
        .nullable()
        .meta({
          description:
            'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
        })
        .exactOptional(),
      url: z.string(),
    }),
    version: z
      .string()
      .meta({
        description:
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'cloudflare_worker_rule_response' })

export type CloudflareWorkerRuleResponse = z.infer<typeof CloudflareWorkerRuleResponseSchema>

export const ErrorSchema = z
  .strictObject({
    code: z.int().meta({ description: 'The HTTP status code returned.' }),
    details: z
      .object({})
      .nullable()
      .meta({ description: 'Any additional details about the error message.' })
      .exactOptional(),
    href: z.string().meta({ description: 'The URL to documentation about the error code.' }),
    message: z.string().meta({ description: 'The error message.' }),
    statusCode: z.int().meta({ description: 'The Ably error code.' }),
  })
  .meta({ ref: 'error' })

export type Error = z.infer<typeof ErrorSchema>

export const GoogleCloudFunctionRulePatchSchema = z
  .strictObject({
    requestMode: z
      .enum(['single', 'batch'])
      .meta({
        description:
          'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
        examples: ['single'],
      })
      .exactOptional(),
    ruleType: z
      .literal('http/google-cloud-function')
      .meta({
        description:
          'The type of rule. In this case Google Cloud Function. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      })
      .exactOptional(),
    source: RuleSourceSchema.exactOptional(),
    status: z
      .enum(['enabled', 'disabled'])
      .meta({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      })
      .exactOptional(),
    target: z
      .strictObject({
        enveloped: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
          })
          .exactOptional(),
        format: z
          .literal('json')
          .meta({ description: 'JSON provides a text-based encoding.' })
          .exactOptional(),
        functionName: z
          .string()
          .meta({ description: 'The name of your Google Cloud Function.' })
          .exactOptional(),
        headers: z
          .array(
            z.object({
              name: z.string().meta({ description: 'The name of the header.' }).exactOptional(),
              value: z.string().meta({ description: 'The value of the header.' }).exactOptional(),
            }),
          )
          .meta({
            description:
              "If you have additional information to send, you'll need to include the relevant headers.",
          })
          .exactOptional(),
        projectId: z
          .string()
          .meta({
            description:
              'The project ID for your Google Cloud Project that was generated when you created your project.',
          })
          .exactOptional(),
        region: z
          .string()
          .meta({
            description:
              'The region in which your Google Cloud Function is hosted. See the <a href="https://cloud.google.com/compute/docs/regions-zones/">Google documentation</a> for more details.',
            examples: ['us-west1'],
          })
          .exactOptional(),
        signingKeyId: z
          .string()
          .nullable()
          .meta({
            description:
              'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
          })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'google_cloud_function_rule_patch' })

export type GoogleCloudFunctionRulePatch = z.infer<typeof GoogleCloudFunctionRulePatchSchema>

export const GoogleCloudFunctionRulePostSchema = z
  .strictObject({
    requestMode: z
      .enum(['single', 'batch'])
      .meta({
        description:
          'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
        examples: ['single'],
      }),
    ruleType: z
      .literal('http/google-cloud-function')
      .meta({
        description:
          'The type of rule. In this case Google Cloud Function. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      }),
    source: RuleSourceSchema,
    target: z.strictObject({
      enveloped: z
        .boolean()
        .nullable()
        .meta({
          description:
            'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
        })
        .exactOptional(),
      format: z
        .literal('json')
        .meta({ description: 'JSON provides a text-based encoding.' })
        .exactOptional(),
      functionName: z.string().meta({ description: 'The name of your Google Cloud Function.' }),
      headers: z
        .array(
          z.object({
            name: z.string().meta({ description: 'The name of the header.' }).exactOptional(),
            value: z.string().meta({ description: 'The value of the header.' }).exactOptional(),
          }),
        )
        .meta({
          description:
            "If you have additional information to send, you'll need to include the relevant headers.",
        })
        .exactOptional(),
      projectId: z
        .string()
        .meta({
          description:
            'The project ID for your Google Cloud Project that was generated when you created your project.',
        }),
      region: z
        .string()
        .meta({
          description:
            'The region in which your Google Cloud Function is hosted. See the <a href="https://cloud.google.com/compute/docs/regions-zones/">Google documentation</a> for more details.',
          examples: ['us-west1'],
        }),
      signingKeyId: z
        .string()
        .nullable()
        .meta({
          description:
            'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
        })
        .exactOptional(),
    }),
  })
  .meta({ ref: 'google_cloud_function_rule_post' })

export type GoogleCloudFunctionRulePost = z.infer<typeof GoogleCloudFunctionRulePostSchema>

export const GoogleCloudFunctionRuleResponseSchema = z
  .strictObject({
    _links: z.object({}).nullable().exactOptional(),
    appId: z
      .string()
      .meta({ description: 'The Ably application ID.', examples: ['28GY6a'] })
      .exactOptional(),
    created: z
      .number()
      .meta({
        description: 'Unix timestamp representing the date and time of creation of the rule.',
        examples: [1602844091815],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The rule ID.', examples: ['83IzAB'] })
      .exactOptional(),
    modified: z
      .number()
      .meta({
        description:
          'Unix timestamp representing the date and time of last modification of the rule.',
        examples: [1614679682091],
      })
      .exactOptional(),
    requestMode: z
      .enum(['single', 'batch'])
      .meta({
        description:
          'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
        examples: ['single'],
      }),
    ruleType: z
      .literal('http/google-cloud-function')
      .meta({
        description:
          'The type of rule. In this case Google Cloud Function. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      }),
    source: RuleSourceSchema,
    status: z
      .enum(['enabled', 'disabled'])
      .meta({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      })
      .exactOptional(),
    target: z.strictObject({
      enveloped: z
        .boolean()
        .nullable()
        .meta({
          description:
            'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
        })
        .exactOptional(),
      format: z
        .literal('json')
        .meta({ description: 'JSON provides a text-based encoding.' })
        .exactOptional(),
      functionName: z.string().meta({ description: 'The name of your Google Cloud Function.' }),
      headers: z
        .array(
          z.object({
            name: z.string().meta({ description: 'The name of the header.' }).exactOptional(),
            value: z.string().meta({ description: 'The value of the header.' }).exactOptional(),
          }),
        )
        .meta({
          description:
            "If you have additional information to send, you'll need to include the relevant headers.",
        })
        .exactOptional(),
      projectId: z
        .string()
        .meta({
          description:
            'The project ID for your Google Cloud Project that was generated when you created your project.',
        }),
      region: z
        .string()
        .meta({
          description:
            'The region in which your Google Cloud Function is hosted. See the <a href="https://cloud.google.com/compute/docs/regions-zones/">Google documentation</a> for more details.',
          examples: ['us-west1'],
        }),
      signingKeyId: z
        .string()
        .nullable()
        .meta({
          description:
            'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
        })
        .exactOptional(),
    }),
    version: z
      .string()
      .meta({
        description:
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'google_cloud_function_rule_response' })

export type GoogleCloudFunctionRuleResponse = z.infer<typeof GoogleCloudFunctionRuleResponseSchema>

export const HttpRulePatchSchema = z
  .strictObject({
    requestMode: z
      .enum(['single', 'batch'])
      .meta({
        description:
          'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
        examples: ['single'],
      })
      .exactOptional(),
    ruleType: z
      .literal('http')
      .meta({
        description:
          'The type of rule. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      })
      .exactOptional(),
    source: RuleSourceSchema.exactOptional(),
    status: z
      .enum(['enabled', 'disabled'])
      .meta({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      })
      .exactOptional(),
    target: z
      .strictObject({
        enveloped: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
          })
          .exactOptional(),
        format: z
          .enum(['json', 'msgpack'])
          .meta({
            description:
              'JSON provides a simpler text-based encoding, whereas MsgPack provides a more efficient binary encoding.',
          })
          .exactOptional(),
        headers: z
          .array(
            z.object({
              name: z.string().meta({ description: 'The name of the header.' }).exactOptional(),
              value: z.string().meta({ description: 'The value of the header.' }).exactOptional(),
            }),
          )
          .meta({
            description:
              "If you have additional information to send, you'll need to include the relevant headers.",
          })
          .exactOptional(),
        signingKeyId: z
          .string()
          .nullable()
          .meta({
            description:
              'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
          })
          .exactOptional(),
        url: z.string().exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'http_rule_patch' })

export type HttpRulePatch = z.infer<typeof HttpRulePatchSchema>

export const HttpRulePostSchema = z
  .strictObject({
    requestMode: z
      .enum(['single', 'batch'])
      .meta({
        description:
          'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
        examples: ['single'],
      }),
    ruleType: z
      .literal('http')
      .meta({
        description:
          'The type of rule. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      }),
    source: RuleSourceSchema,
    status: z
      .enum(['enabled', 'disabled'])
      .meta({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      })
      .exactOptional(),
    target: z.strictObject({
      enveloped: z
        .boolean()
        .nullable()
        .meta({
          description:
            'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
        })
        .exactOptional(),
      format: z
        .enum(['json', 'msgpack'])
        .meta({
          description:
            'JSON provides a simpler text-based encoding, whereas MsgPack provides a more efficient binary encoding.',
        }),
      headers: z
        .array(
          z.object({
            name: z.string().meta({ description: 'The name of the header.' }).exactOptional(),
            value: z.string().meta({ description: 'The value of the header.' }).exactOptional(),
          }),
        )
        .meta({
          description:
            "If you have additional information to send, you'll need to include the relevant headers.",
        })
        .exactOptional(),
      signingKeyId: z
        .string()
        .nullable()
        .meta({
          description:
            'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
        })
        .exactOptional(),
      url: z
        .string()
        .meta({
          description: 'The URL of the endpoint that is invoked when events occur on Ably.',
        }),
    }),
  })
  .meta({ ref: 'http_rule_post' })

export type HttpRulePost = z.infer<typeof HttpRulePostSchema>

export const HttpRuleResponseSchema = z
  .strictObject({
    _links: z.object({}).nullable().exactOptional(),
    appId: z
      .string()
      .meta({ description: 'The Ably application ID.', examples: ['28GY6a'] })
      .exactOptional(),
    created: z
      .number()
      .meta({
        description: 'Unix timestamp representing the date and time of creation of the rule.',
        examples: [1602844091815],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The rule ID.', examples: ['83IzAB'] })
      .exactOptional(),
    modified: z
      .number()
      .meta({
        description:
          'Unix timestamp representing the date and time of last modification of the rule.',
        examples: [1614679682091],
      })
      .exactOptional(),
    requestMode: z
      .enum(['single', 'batch'])
      .meta({
        description:
          'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
        examples: ['single'],
      }),
    ruleType: z
      .literal('http')
      .meta({
        description:
          'The type of rule. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      }),
    source: RuleSourceSchema,
    status: z
      .enum(['enabled', 'disabled'])
      .meta({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      })
      .exactOptional(),
    target: z.strictObject({
      enveloped: z
        .boolean()
        .nullable()
        .meta({
          description:
            'Messages delivered through Reactor are wrapped in an Ably envelope by default that contains metadata about the message and its payload. The form of the envelope depends on whether it is part of a Webhook/Function or a Queue/Firehose rule. For everything besides Webhooks, you can ensure you only get the raw payload by unchecking "Enveloped" when setting up the rule.',
        })
        .exactOptional(),
      format: z
        .enum(['json', 'msgpack'])
        .meta({
          description:
            'JSON provides a simpler text-based encoding, whereas MsgPack provides a more efficient binary encoding.',
        }),
      headers: z
        .array(
          z.object({
            name: z.string().meta({ description: 'The name of the header.' }).exactOptional(),
            value: z.string().meta({ description: 'The value of the header.' }).exactOptional(),
          }),
        )
        .meta({
          description:
            "If you have additional information to send, you'll need to include the relevant headers.",
        })
        .exactOptional(),
      signingKeyId: z
        .string()
        .nullable()
        .meta({
          description:
            'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
        })
        .exactOptional(),
      url: z.string(),
    }),
    version: z
      .string()
      .meta({
        description:
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'http_rule_response' })

export type HttpRuleResponse = z.infer<typeof HttpRuleResponseSchema>

export const IftttRulePatchSchema = z.any().meta({ ref: 'ifttt_rule_patch' })

export type IftttRulePatch = z.infer<typeof IftttRulePatchSchema>

export const IftttRulePostSchema = z
  .strictObject({
    requestMode: z
      .literal('single')
      .meta({
        description:
          'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
        examples: ['single'],
      }),
    ruleType: z
      .literal('http/ifttt')
      .meta({
        description:
          'The type of rule. In this case IFTTT. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      }),
    source: RuleSourceSchema,
    status: z
      .enum(['enabled', 'disabled'])
      .meta({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      })
      .exactOptional(),
    target: z.strictObject({ eventName: z.string(), webhookKey: z.string() }),
  })
  .meta({ ref: 'ifttt_rule_post' })

export type IftttRulePost = z.infer<typeof IftttRulePostSchema>

export const IftttRuleResponseSchema = z
  .strictObject({
    _links: z.object({}).nullable().exactOptional(),
    appId: z
      .string()
      .meta({ description: 'The Ably application ID.', examples: ['28GY6a'] })
      .exactOptional(),
    created: z
      .number()
      .meta({
        description: 'Unix timestamp representing the date and time of creation of the rule.',
        examples: [1602844091815],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The rule ID.', examples: ['83IzAB'] })
      .exactOptional(),
    modified: z
      .number()
      .meta({
        description:
          'Unix timestamp representing the date and time of last modification of the rule.',
        examples: [1614679682091],
      })
      .exactOptional(),
    requestMode: z
      .literal('single')
      .meta({
        description:
          'Single request mode sends each event separately to the endpoint specified by the rule. You can read more about single request mode events in the <a href="https://ably.com/documentation/general/events#batching">Ably documentation</a>.',
        examples: ['single'],
      }),
    ruleType: z
      .literal('http/ifttt')
      .meta({
        description:
          'The type of rule. In this case IFTTT. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      }),
    source: RuleSourceSchema,
    status: z
      .enum(['enabled', 'disabled'])
      .meta({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      })
      .exactOptional(),
    target: z.strictObject({ eventName: z.string(), webhookKey: z.string() }),
    version: z
      .string()
      .meta({
        description:
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ifttt_rule_response' })

export type IftttRuleResponse = z.infer<typeof IftttRuleResponseSchema>

export const KeyPatchSchema = z
  .strictObject({
    capabilities: z
      .array(
        z.enum([
          'publish',
          'subscribe',
          'history',
          'presence',
          'channel-metadata',
          'push-admin',
          'push-subscribe',
          'statistics',
        ]),
      )
      .meta({
        description:
          'The capabilities that this key has. More information on capabilities can be found in the <a href="https://ably.com/documentation/core-features/authentication#capabilities-explained">Ably documentation</a>.',
      })
      .exactOptional(),
    channels: z
      .string()
      .meta({ description: 'Specify the channels and queues that this key can be used with.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'The name for your API key. This is a friendly name for your reference.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'key_patch' })

export type KeyPatch = z.infer<typeof KeyPatchSchema>

export const KeyPostSchema = z
  .strictObject({
    capabilities: z
      .array(
        z.enum([
          'publish',
          'subscribe',
          'history',
          'presence',
          'channel-metadata',
          'push-admin',
          'push-subscribe',
          'statistics',
        ]),
      )
      .meta({
        description:
          'The capabilities that this key has. More information on capabilities can be found in the <a href="https://ably.com/documentation/core-features/authentication#capabilities-explained">Ably documentation</a>.',
      }),
    channels: z
      .string()
      .meta({ description: 'Specify the channels and queues that this key can be used with.' }),
    name: z
      .string()
      .meta({
        description: 'The name for your API key. This is a friendly name for your reference.',
      }),
  })
  .meta({ ref: 'key_post' })

export type KeyPost = z.infer<typeof KeyPostSchema>

export const KeyResponseSchema = z
  .strictObject({
    appId: z
      .string()
      .meta({
        description: 'The Ably application ID which this key is associated with.',
        examples: ['28GY6a'],
      })
      .exactOptional(),
    capability: z
      .record(
        z.string(),
        z.array(
          z.enum([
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
      )
      .meta({
        description:
          'The capabilities that this key has. More information on capabilities can be found in the <a href="https://ably.com/documentation/core-features/authentication#capabilities-explained">Ably documentation</a>.',
      })
      .exactOptional(),
    created: z
      .int()
      .meta({
        description: 'Unix timestamp representing the date and time of creation of the key.',
        examples: [1602844091815],
      })
      .exactOptional(),
    id: z.string().meta({ description: 'The key ID.' }).exactOptional(),
    key: z
      .string()
      .meta({ description: 'The complete API key including API secret.' })
      .exactOptional(),
    modified: z
      .int()
      .meta({
        description:
          'Unix timestamp representing the date and time of the last modification of the key.',
        examples: [1614679682091],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the application this key is associated with.' })
      .exactOptional(),
  })
  .meta({ ref: 'key_response' })

export type KeyResponse = z.infer<typeof KeyResponseSchema>

export const MeSchema = z
  .strictObject({
    account: z
      .strictObject({
        id: z.string().meta({ description: 'The account ID.', examples: ['VpWaOA'] }),
        name: z
          .string()
          .meta({ description: 'The name of the account.', examples: ['Free account'] }),
      })
      .exactOptional(),
    token: z
      .strictObject({
        capabilities: z
          .array(z.string())
          .meta({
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
        id: z
          .int()
          .meta({
            description: 'The token ID. This is a UUID.',
            examples: ['C95837C9-184B-4CC2-8779-B769F960FADB'],
          }),
        name: z
          .string()
          .meta({ description: 'The friendly name for the token.', examples: ['My Token'] }),
      })
      .exactOptional(),
    user: z
      .strictObject({
        email: z
          .string()
          .meta({ description: 'Email address of the user associated with the account.' }),
        id: z
          .int()
          .meta({
            description: 'The user ID associated with the account. This is a UUID.',
            examples: ['C95837C9-184B-4CC2-8779-B769F960FADB'],
          }),
      })
      .exactOptional(),
  })
  .meta({ ref: 'me' })

export type Me = z.infer<typeof MeSchema>

export const NamespacePatchSchema = z
  .strictObject({
    authenticated: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If `true`, clients will not be permitted to use (including to attach, publish, or subscribe) any channels within this namespace unless they are identified, that is, authenticated using a client ID. See the <a href="https://knowledge.ably.com/authenticated-and-identified-clients">Ably knowledge base/a> for more details.',
        examples: [false],
      })
      .exactOptional(),
    persistLast: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If `true`, the last message published on a channel will be stored for 365 days. You can access the stored message only by using the channel rewind mechanism and attaching with rewind=1. Please note that for each message stored, an additional message is deducted from your monthly allocation.',
        examples: [false],
      })
      .exactOptional(),
    persisted: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If `true`, all messages on a channel will be stored for 24 hours. You can access stored messages via the History API. Please note that for each message stored, an additional message is deducted from your monthly allocation.',
        examples: [false],
      })
      .exactOptional(),
    pushEnabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If `true`, publishing messages with a push payload in the extras field is permitted and can trigger the delivery of a native push notification to registered devices for the channel.',
        examples: [false],
      })
      .exactOptional(),
    tlsOnly: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If `true`, only clients that are connected using TLS will be permitted to subscribe to any channels within this namespace.',
        examples: [false],
      })
      .exactOptional(),
  })
  .meta({ ref: 'namespace_patch' })

export type NamespacePatch = z.infer<typeof NamespacePatchSchema>

export const NamespacePostSchema = z
  .strictObject({
    authenticated: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If `true`, clients will not be permitted to use (including to attach, publish, or subscribe) any channels within this namespace unless they are identified, that is, authenticated using a client ID. See the <a href="https://knowledge.ably.com/authenticated-and-identified-clients">Ably Knowledge base</a> for more details.',
        examples: [false],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'The namespace or channel name that the channel rule will apply to. For example, if you specify `namespace` the namespace will be set to `namespace` and will match with channels `namespace:*` and `namespace`.',
        examples: ['namespace'],
      }),
    persistLast: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If `true`, the last message published on a channel will be stored for 365 days. You can access the stored message only by using the channel rewind mechanism and attaching with rewind=1. Please note that for each message stored, an additional message is deducted from your monthly allocation.',
        examples: [false],
      })
      .exactOptional(),
    persisted: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If `true`, all messages on a channel will be stored for 24 hours. You can access stored messages via the History API. Please note that for each message stored, an additional message is deducted from your monthly allocation.',
        examples: [false],
      })
      .exactOptional(),
    pushEnabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If `true`, publishing messages with a push payload in the extras field is permitted and can trigger the delivery of a native push notification to registered devices for the channel.',
        examples: [false],
      })
      .exactOptional(),
    tlsOnly: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If `true`, only clients that are connected using TLS will be permitted to subscribe to any channels within this namespace.',
        examples: [false],
      })
      .exactOptional(),
  })
  .meta({ ref: 'namespace_post' })

export type NamespacePost = z.infer<typeof NamespacePostSchema>

export const NamespaceResponseSchema = z
  .strictObject({
    authenticated: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If `true`, clients will not be permitted to use (including to attach, publish, or subscribe) any channels within this namespace unless they are identified, that is, authenticated using a client ID. See the <a href="https://knowledge.ably.com/authenticated-and-identified-clients">Ably knowledge base</a> for more details.',
        examples: [false],
      })
      .exactOptional(),
    created: z
      .int()
      .meta({
        description: 'Unix timestamp representing the date and time of creation of the namespace.',
        examples: [1602844091815],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'The namespace or channel name that the channel rule will apply to. For example, if you specify `namespace` the namespace will be set to `namespace` and will match with channels `namespace:*` and `namespace`.',
        examples: ['namespace'],
      })
      .exactOptional(),
    modified: z
      .int()
      .meta({
        description:
          'Unix timestamp representing the date and time of last modification of the namespace.',
        examples: [1614679682091],
      })
      .exactOptional(),
    persistLast: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If `true`, the last message published on a channel will be stored for 365 days. You can access the stored message only by using the channel rewind mechanism and attaching with rewind=1. Please note that for each message stored, an additional message is deducted from your monthly allocation.',
        examples: [false],
      })
      .exactOptional(),
    persisted: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If `true`, all messages on a channel will be stored for 24 hours. You can access stored messages via the History API. Please note that for each message stored, an additional message is deducted from your monthly allocation.',
        examples: [false],
      })
      .exactOptional(),
    pushEnabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If `true`, publishing messages with a push payload in the extras field is permitted and can trigger the delivery of a native push notification to registered devices for the channel.',
        examples: [false],
      })
      .exactOptional(),
    tlsOnly: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If `true`, only clients that are connected using TLS will be permitted to subscribe to any channels within this namespace.',
        examples: [false],
      })
      .exactOptional(),
  })
  .meta({ ref: 'namespace_response' })

export type NamespaceResponse = z.infer<typeof NamespaceResponseSchema>

export const QueueSchema = z
  .strictObject({
    maxLength: z
      .int()
      .meta({ description: 'Message limit in number of messages.', examples: [10000] }),
    name: z
      .string()
      .meta({ description: 'A friendly name for your queue.', examples: ['My queue'] }),
    region: z
      .string()
      .meta({
        description:
          'The data center region. US East (Virginia) or EU West (Ireland). Values are `us-east-1-a` or `eu-west-1-a`.',
        examples: ['us-east-1-a'],
      }),
    ttl: z.int().meta({ description: 'TTL in minutes.', examples: [60] }),
  })
  .meta({ ref: 'queue' })

export type Queue = z.infer<typeof QueueSchema>

export const QueueResponseSchema = z
  .strictObject({
    amqp: z
      .strictObject({
        queueName: z
          .string()
          .meta({ description: 'Name of the Ably queue.', examples: ['28AB6w:My queue'] })
          .exactOptional(),
        uri: z
          .string()
          .meta({
            description: 'URI for the AMQP queue interface.',
            examples: ['amqps://us-east-1-a-queue.ably.io:5671/shared'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    appId: z
      .string()
      .meta({ description: 'The Ably application ID.', examples: ['28AB6w'] })
      .exactOptional(),
    deadletter: z
      .boolean()
      .meta({
        description: 'A boolean that indicates whether this is a dead letter queue or not.',
        examples: [false],
      })
      .exactOptional(),
    deadletterId: z
      .string()
      .nullable()
      .meta({ examples: ['28AB6w:us-east-1-a:deadletter'] })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The ID of the Ably queue', examples: ['28AB6w:us-east-1-a:My queue'] })
      .exactOptional(),
    maxLength: z
      .int()
      .meta({ description: 'Message limit in number of messages.', examples: [10000] })
      .exactOptional(),
    messages: z
      .strictObject({
        ready: z
          .int()
          .nullable()
          .meta({ description: 'The number of ready messages in the queue.', examples: [0] })
          .exactOptional(),
        total: z
          .int()
          .nullable()
          .meta({ description: 'The total number of messages in the queue.', examples: [0] })
          .exactOptional(),
        unacknowledged: z
          .int()
          .nullable()
          .meta({
            description: 'The number of unacknowledged messages in the queue.',
            examples: [0],
          })
          .exactOptional(),
      })
      .meta({ description: 'Details of messages in the queue.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The friendly name of the queue.', examples: ['My queue'] })
      .exactOptional(),
    region: z
      .string()
      .meta({ description: 'The data center region for the queue.', examples: ['eu-west-1-a'] })
      .exactOptional(),
    state: z
      .string()
      .meta({ description: 'The current state of the queue.', examples: ['Running'] })
      .exactOptional(),
    stats: z
      .strictObject({
        acknowledgementRate: z
          .number()
          .nullable()
          .meta({
            description:
              'The rate at which messages are acknowledged. Rate is messages per minute.',
          })
          .exactOptional(),
        deliveryRate: z
          .number()
          .nullable()
          .meta({
            description:
              'The rate at which messages are delivered from the queue. Rate is messages per minute.',
          })
          .exactOptional(),
        publishRate: z
          .number()
          .nullable()
          .meta({
            description:
              'The rate at which messages are published to the queue. Rate is messages per minute.',
          })
          .exactOptional(),
      })
      .exactOptional(),
    stomp: z
      .strictObject({
        destination: z
          .string()
          .meta({ description: 'Destination queue.', examples: ['/amqp/queue/28AB6w:My queue'] })
          .exactOptional(),
        host: z
          .string()
          .meta({ description: 'The host type for the queue.', examples: ['shared'] })
          .exactOptional(),
        uri: z
          .string()
          .meta({
            description: 'URI for the STOMP queue interface.',
            examples: ['stomp://us-east-1-a-queue.ably.io:61614'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    ttl: z
      .int()
      .meta({ description: 'TTL in minutes.', examples: [60] })
      .exactOptional(),
  })
  .meta({ ref: 'queue_response' })

export type QueueResponse = z.infer<typeof QueueResponseSchema>

export const RuleAttributesSchema = z
  .strictObject({
    appId: z
      .string()
      .meta({ description: 'The Ably application ID.', examples: ['28GY6a'] })
      .exactOptional(),
    created: z
      .number()
      .meta({
        description: 'Unix timestamp representing the date and time of creation of the rule.',
        examples: [1602844091815],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The rule ID.', examples: ['83IzAB'] })
      .exactOptional(),
    modified: z
      .number()
      .meta({
        description:
          'Unix timestamp representing the date and time of last modification of the rule.',
        examples: [1614679682091],
      })
      .exactOptional(),
    status: z
      .enum(['enabled', 'disabled'])
      .meta({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      })
      .exactOptional(),
    version: z
      .string()
      .meta({
        description:
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'rule_attributes' })

export type RuleAttributes = z.infer<typeof RuleAttributesSchema>

export const ZapierRulePatchSchema = z
  .strictObject({
    requestMode: z
      .enum(['single', 'batch'])
      .meta({
        description:
          'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
        examples: ['single'],
      })
      .exactOptional(),
    ruleType: z
      .literal('http/zapier')
      .meta({
        description:
          'The type of rule. In this case Zapier. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      })
      .exactOptional(),
    source: RuleSourceSchema.exactOptional(),
    status: z
      .enum(['enabled', 'disabled'])
      .meta({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      })
      .exactOptional(),
    target: z
      .strictObject({
        headers: z
          .array(
            z.object({
              name: z.string().meta({ description: 'The name of the header.' }).exactOptional(),
              value: z.string().meta({ description: 'The value of the header.' }).exactOptional(),
            }),
          )
          .meta({
            description:
              "If you have additional information to send, you'll need to include the relevant headers.",
          })
          .exactOptional(),
        signingKeyId: z
          .string()
          .nullable()
          .meta({
            description:
              'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
          })
          .exactOptional(),
        url: z.string().exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'zapier_rule_patch' })

export type ZapierRulePatch = z.infer<typeof ZapierRulePatchSchema>

export const RulePatchSchema = z
  .xor([
    z.intersection(HttpRulePatchSchema, z.object({ ruleType: z.literal('http') })),
    z.intersection(IftttRulePatchSchema, z.object({ ruleType: z.literal('http/ifttt') })),
    z.intersection(ZapierRulePatchSchema, z.object({ ruleType: z.literal('http/zapier') })),
    z.intersection(
      CloudflareWorkerRulePatchSchema,
      z.object({ ruleType: z.literal('http/cloudflare-worker') }),
    ),
    z.intersection(
      AzureFunctionRulePatchSchema,
      z.object({ ruleType: z.literal('http/azure-function') }),
    ),
    z.intersection(
      GoogleCloudFunctionRulePatchSchema,
      z.object({ ruleType: z.literal('http/google-cloud-function') }),
    ),
    z.intersection(AwsLambdaRulePatchSchema, z.object({ ruleType: z.literal('aws/lambda') })),
    z.intersection(AwsKinesisRulePatchSchema, z.object({ ruleType: z.literal('aws/kinesis') })),
    z.intersection(AwsSqsRulePatchSchema, z.object({ ruleType: z.literal('aws/sqs') })),
    z.intersection(AmqpRulePatchSchema, z.object({ ruleType: z.literal('amqp') })),
    z.intersection(AmqpExternalRulePatchSchema, z.object({ ruleType: z.literal('amqp/external') })),
  ])
  .meta({ ref: 'rule_patch' })

export type RulePatch = z.infer<typeof RulePatchSchema>

export const ZapierRulePostSchema = z
  .strictObject({
    requestMode: z
      .enum(['single', 'batch'])
      .meta({
        description:
          'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
        examples: ['single'],
      }),
    ruleType: z
      .literal('http/zapier')
      .meta({
        description:
          'The type of rule. In this case Zapier. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      }),
    source: RuleSourceSchema,
    status: z
      .enum(['enabled', 'disabled'])
      .meta({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      })
      .exactOptional(),
    target: z.strictObject({
      headers: z
        .array(
          z.object({
            name: z.string().meta({ description: 'The name of the header.' }).exactOptional(),
            value: z.string().meta({ description: 'The value of the header.' }).exactOptional(),
          }),
        )
        .meta({
          description:
            "If you have additional information to send, you'll need to include the relevant headers.",
        })
        .exactOptional(),
      signingKeyId: z
        .string()
        .nullable()
        .meta({
          description:
            'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
        })
        .exactOptional(),
      url: z.string(),
    }),
  })
  .meta({ ref: 'zapier_rule_post' })

export type ZapierRulePost = z.infer<typeof ZapierRulePostSchema>

export const UnsupportedRuleResponseSchema = z
  .strictObject({
    _links: z.object({}).nullable().exactOptional(),
    appId: z
      .string()
      .meta({ description: 'The Ably application ID.', examples: ['28GY6a'] })
      .exactOptional(),
    created: z
      .number()
      .meta({
        description: 'Unix timestamp representing the date and time of creation of the rule.',
        examples: [1602844091815],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The rule ID.', examples: ['83IzAB'] })
      .exactOptional(),
    modified: z
      .number()
      .meta({
        description:
          'Unix timestamp representing the date and time of last modification of the rule.',
        examples: [1614679682091],
      })
      .exactOptional(),
    requestMode: z
      .enum(['single', 'batch'])
      .meta({
        description:
          'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
        examples: ['single'],
      }),
    ruleType: z
      .literal('unsupported')
      .meta({ description: 'This rule type is currently unsupported.' }),
    source: RuleSourceSchema,
    status: z
      .enum(['enabled', 'disabled'])
      .meta({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      })
      .exactOptional(),
    target: z.strictObject({ url: z.string() }),
    version: z
      .string()
      .meta({
        description:
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'unsupported_rule_response' })

export type UnsupportedRuleResponse = z.infer<typeof UnsupportedRuleResponseSchema>

export const RulePostSchema = z
  .xor([
    z.intersection(HttpRulePostSchema, z.object({ ruleType: z.literal('http') })),
    z.intersection(IftttRulePostSchema, z.object({ ruleType: z.literal('http/ifttt') })),
    z.intersection(ZapierRulePostSchema, z.object({ ruleType: z.literal('http/zapier') })),
    z.intersection(
      CloudflareWorkerRulePostSchema,
      z.object({ ruleType: z.literal('http/cloudflare-worker') }),
    ),
    z.intersection(
      AzureFunctionRulePostSchema,
      z.object({ ruleType: z.literal('http/azure-function') }),
    ),
    z.intersection(
      GoogleCloudFunctionRulePostSchema,
      z.object({ ruleType: z.literal('http/google-cloud-function') }),
    ),
    z.intersection(AwsLambdaRulePostSchema, z.object({ ruleType: z.literal('aws/lambda') })),
    z.intersection(AwsKinesisRulePostSchema, z.object({ ruleType: z.literal('aws/kinesis') })),
    z.intersection(AwsSqsRulePostSchema, z.object({ ruleType: z.literal('aws/sqs') })),
    z.intersection(AmqpRulePostSchema, z.object({ ruleType: z.literal('amqp') })),
    z.intersection(AmqpExternalRulePostSchema, z.object({ ruleType: z.literal('amqp/external') })),
    z.intersection(UnsupportedRuleResponseSchema, z.object({ ruleType: z.literal('unsupported') })),
  ])
  .meta({ ref: 'rule_post' })

export type RulePost = z.infer<typeof RulePostSchema>

export const ZapierRuleResponseSchema = z
  .strictObject({
    _links: z.object({}).nullable().exactOptional(),
    appId: z
      .string()
      .meta({ description: 'The Ably application ID.', examples: ['28GY6a'] })
      .exactOptional(),
    created: z
      .number()
      .meta({
        description: 'Unix timestamp representing the date and time of creation of the rule.',
        examples: [1602844091815],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The rule ID.', examples: ['83IzAB'] })
      .exactOptional(),
    modified: z
      .number()
      .meta({
        description:
          'Unix timestamp representing the date and time of last modification of the rule.',
        examples: [1614679682091],
      })
      .exactOptional(),
    requestMode: z
      .enum(['single', 'batch'])
      .meta({
        description:
          'This is Single Request mode or Batch Request mode. Single Request mode sends each event separately to the endpoint specified by the rule. Batch Request mode rolls up multiple events into the same request. You can read more about the difference between single and batched events in the Ably <a href="https://ably.com/documentation/general/events#batching">documentation</a>.',
        examples: ['single'],
      }),
    ruleType: z
      .literal('http/zapier')
      .meta({
        description:
          'The type of rule. In this case Zapier. See the <a href="https://ably.com/integrations">documentation</a> for further information.',
      }),
    source: RuleSourceSchema,
    status: z
      .enum(['enabled', 'disabled'])
      .meta({
        description: 'The status of the rule. Rules can be enabled or disabled.',
        examples: ['enabled'],
      })
      .exactOptional(),
    target: z.strictObject({
      headers: z
        .array(
          z.object({
            name: z.string().meta({ description: 'The name of the header.' }).exactOptional(),
            value: z.string().meta({ description: 'The value of the header.' }).exactOptional(),
          }),
        )
        .meta({
          description:
            "If you have additional information to send, you'll need to include the relevant headers.",
        })
        .exactOptional(),
      signingKeyId: z
        .string()
        .nullable()
        .meta({
          description:
            'The signing key ID for use in `batch` mode. Ably will optionally sign the payload using an API key ensuring your servers can validate the payload using the private API key. See the <a href="https://ably.com/documentation/general/events#security">webhook security docs</a> for more information.',
        })
        .exactOptional(),
      url: z.string(),
    }),
    version: z
      .string()
      .meta({
        description:
          'API version. Events and the format of their payloads are versioned. Please see the <a href="https://ably.com/documentation/general/events">Events documentation</a>.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'zapier_rule_response' })

export type ZapierRuleResponse = z.infer<typeof ZapierRuleResponseSchema>

export const RuleResponseSchema = z
  .xor([
    z.intersection(HttpRuleResponseSchema, z.object({ ruleType: z.literal('http') })),
    z.intersection(IftttRuleResponseSchema, z.object({ ruleType: z.literal('http/ifttt') })),
    z.intersection(ZapierRuleResponseSchema, z.object({ ruleType: z.literal('http/zapier') })),
    z.intersection(
      CloudflareWorkerRuleResponseSchema,
      z.object({ ruleType: z.literal('http/cloudflare-worker') }),
    ),
    z.intersection(
      AzureFunctionRuleResponseSchema,
      z.object({ ruleType: z.literal('http/azure-function') }),
    ),
    z.intersection(
      GoogleCloudFunctionRuleResponseSchema,
      z.object({ ruleType: z.literal('http/google-cloud-function') }),
    ),
    z.intersection(AwsLambdaRuleResponseSchema, z.object({ ruleType: z.literal('aws/lambda') })),
    z.intersection(AwsKinesisRuleResponseSchema, z.object({ ruleType: z.literal('aws/kinesis') })),
    z.intersection(AwsSqsRuleResponseSchema, z.object({ ruleType: z.literal('aws/sqs') })),
    z.intersection(AmqpRuleResponseSchema, z.object({ ruleType: z.literal('amqp') })),
    z.intersection(
      AmqpExternalRuleResponseSchema,
      z.object({ ruleType: z.literal('amqp/external') }),
    ),
  ])
  .meta({ ref: 'rule_response' })

export type RuleResponse = z.infer<typeof RuleResponseSchema>

export const RuleSourcePatchSchema = z
  .strictObject({
    channelFilter: z
      .string()
      .meta({
        description:
          'This field allows you to filter your rule based on a regular expression that is matched against the complete channel name. Leave this empty if you want the rule to apply to all channels.',
      })
      .exactOptional(),
    type: z
      .enum(['channel.message', 'channel.presence', 'channel.lifecycle', 'channel.occupancy'])
      .meta({
        description:
          'The type `channel.message` delivers all messages published on a channel. The type `channel.presence` delivers all enter, update and leave events for members present on a channel. The type `channel.lifecycle` events for this rule type are currently not supported. Get in touch (https://ably.com/contact) if you need this feature. The type `channel.occupancy` delivers all occupancy events for the channel.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'rule_source_patch' })

export type RuleSourcePatch = z.infer<typeof RuleSourcePatchSchema>

export const BearerAuthSecurityScheme = {
  description:
    'Control API uses bearer authentication. You need to generate an access token for use with this API. More details can be found in the <a href="https://ably.com/documentation/control-api/#authentication">Ably documentation</a>.',
  scheme: 'bearer',
  type: 'http',
}
