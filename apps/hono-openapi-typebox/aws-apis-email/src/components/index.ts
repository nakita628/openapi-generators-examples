import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const CloneReceiptRuleSetResponseSchema = Type.Object(
  {},
  {
    ref: 'CloneReceiptRuleSetResponse',
    description: 'An empty element returned on a successful request.',
  },
)

export type CloneReceiptRuleSetResponse = Static<typeof CloneReceiptRuleSetResponseSchema>

export const RuleSetDoesNotExistExceptionSchema = Type.Any({ ref: 'RuleSetDoesNotExistException' })

export type RuleSetDoesNotExistException = Static<typeof RuleSetDoesNotExistExceptionSchema>

export const AlreadyExistsExceptionSchema = Type.Any({ ref: 'AlreadyExistsException' })

export type AlreadyExistsException = Static<typeof AlreadyExistsExceptionSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const CreateConfigurationSetResponseSchema = Type.Object(
  {},
  {
    ref: 'CreateConfigurationSetResponse',
    description: 'An empty element returned on a successful request.',
  },
)

export type CreateConfigurationSetResponse = Static<typeof CreateConfigurationSetResponseSchema>

export const ConfigurationSetNameSchema = Type.String({ ref: 'ConfigurationSetName' })

export type ConfigurationSetName = Static<typeof ConfigurationSetNameSchema>

export const ConfigurationSetAlreadyExistsExceptionSchema = Type.Any({
  ref: 'ConfigurationSetAlreadyExistsException',
})

export type ConfigurationSetAlreadyExistsException = Static<
  typeof ConfigurationSetAlreadyExistsExceptionSchema
>

export const InvalidConfigurationSetExceptionSchema = Type.Any({
  ref: 'InvalidConfigurationSetException',
})

export type InvalidConfigurationSetException = Static<typeof InvalidConfigurationSetExceptionSchema>

export const CreateConfigurationSetEventDestinationResponseSchema = Type.Object(
  {},
  {
    ref: 'CreateConfigurationSetEventDestinationResponse',
    description: 'An empty element returned on a successful request.',
  },
)

export type CreateConfigurationSetEventDestinationResponse = Static<
  typeof CreateConfigurationSetEventDestinationResponseSchema
>

export const EventDestinationNameSchema = Type.String({ ref: 'EventDestinationName' })

export type EventDestinationName = Static<typeof EventDestinationNameSchema>

export const EnabledSchema = Type.Boolean({ ref: 'Enabled' })

export type Enabled = Static<typeof EnabledSchema>

export const EventTypeSchema = Type.Union(
  [
    Type.Literal('send'),
    Type.Literal('reject'),
    Type.Literal('bounce'),
    Type.Literal('complaint'),
    Type.Literal('delivery'),
    Type.Literal('open'),
    Type.Literal('click'),
    Type.Literal('renderingFailure'),
  ],
  { ref: 'EventType' },
)

export type EventType = Static<typeof EventTypeSchema>

export const EventTypesSchema = Type.Array(EventTypeSchema, { ref: 'EventTypes' })

export type EventTypes = Static<typeof EventTypesSchema>

export const AmazonResourceNameSchema = Type.String({ ref: 'AmazonResourceName' })

export type AmazonResourceName = Static<typeof AmazonResourceNameSchema>

export const KinesisFirehoseDestinationSchema = Type.Object(
  {
    IAMRoleARN: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          'The ARN of the IAM role under which Amazon SES publishes email sending events to the Amazon Kinesis Firehose stream.',
      }),
    ]),
    DeliveryStreamARN: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          'The ARN of the Amazon Kinesis Firehose stream that email sending events should be published to.',
      }),
    ]),
  },
  {
    ref: 'KinesisFirehoseDestination',
    description:
      '<p>Contains the delivery stream ARN and the IAM role ARN associated with an Amazon Kinesis Firehose event destination.</p> <p>Event destinations, such as Amazon Kinesis Firehose, are associated with configuration sets, which enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p>',
  },
)

export type KinesisFirehoseDestination = Static<typeof KinesisFirehoseDestinationSchema>

export const DimensionNameSchema = Type.String({ ref: 'DimensionName' })

export type DimensionName = Static<typeof DimensionNameSchema>

export const DimensionValueSourceSchema = Type.Union(
  [Type.Literal('messageTag'), Type.Literal('emailHeader'), Type.Literal('linkTag')],
  { ref: 'DimensionValueSource' },
)

export type DimensionValueSource = Static<typeof DimensionValueSourceSchema>

export const DefaultDimensionValueSchema = Type.String({ ref: 'DefaultDimensionValue' })

export type DefaultDimensionValue = Static<typeof DefaultDimensionValueSchema>

export const CloudWatchDimensionConfigurationSchema = Type.Object(
  {
    DimensionName: Type.Intersect([
      DimensionNameSchema,
      Type.Any({
        description:
          '<p>The name of an Amazon CloudWatch dimension associated with an email sending metric. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Contain less than 256 characters.</p> </li> </ul>',
      }),
    ]),
    DimensionValueSource: Type.Intersect([
      DimensionValueSourceSchema,
      Type.Any({
        description:
          'The place where Amazon SES finds the value of a dimension to publish to Amazon CloudWatch. If you want Amazon SES to use the message tags that you specify using an <code>X-SES-MESSAGE-TAGS</code> header or a parameter to the <code>SendEmail</code>/<code>SendRawEmail</code> API, choose <code>messageTag</code>. If you want Amazon SES to use your own email headers, choose <code>emailHeader</code>.',
      }),
    ]),
    DefaultDimensionValue: Type.Intersect([
      DefaultDimensionValueSchema,
      Type.Any({
        description:
          '<p>The default value of the dimension that is published to Amazon CloudWatch if you do not provide the value of the dimension when you send an email. The default value must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Contain less than 256 characters.</p> </li> </ul>',
      }),
    ]),
  },
  {
    ref: 'CloudWatchDimensionConfiguration',
    description:
      '<p>Contains the dimension configuration to use when you publish email sending events to Amazon CloudWatch.</p> <p>For information about publishing email sending events to Amazon CloudWatch, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p>',
  },
)

export type CloudWatchDimensionConfiguration = Static<typeof CloudWatchDimensionConfigurationSchema>

export const CloudWatchDimensionConfigurationsSchema = Type.Array(
  CloudWatchDimensionConfigurationSchema,
  { ref: 'CloudWatchDimensionConfigurations' },
)

export type CloudWatchDimensionConfigurations = Static<
  typeof CloudWatchDimensionConfigurationsSchema
>

export const CloudWatchDestinationSchema = Type.Object(
  {
    DimensionConfigurations: Type.Intersect([
      CloudWatchDimensionConfigurationsSchema,
      Type.Any({
        description:
          'A list of dimensions upon which to categorize your emails when you publish email sending events to Amazon CloudWatch.',
      }),
    ]),
  },
  {
    ref: 'CloudWatchDestination',
    description:
      '<p>Contains information associated with an Amazon CloudWatch event destination to which email sending events are published.</p> <p>Event destinations, such as Amazon CloudWatch, are associated with configuration sets, which enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p>',
  },
)

export type CloudWatchDestination = Static<typeof CloudWatchDestinationSchema>

export const SNSDestinationSchema = Type.Object(
  {
    TopicARN: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          'The ARN of the Amazon SNS topic that email sending events will be published to. An example of an Amazon SNS topic ARN is <code>arn:aws:sns:us-west-2:123456789012:MyTopic</code>. For more information about Amazon SNS topics, see the <a href="https://docs.aws.amazon.com/sns/latest/dg/CreateTopic.html">Amazon SNS Developer Guide</a>.',
      }),
    ]),
  },
  {
    ref: 'SNSDestination',
    description:
      '<p>Contains the topic ARN associated with an Amazon Simple Notification Service (Amazon SNS) event destination.</p> <p>Event destinations, such as Amazon SNS, are associated with configuration sets, which enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p>',
  },
)

export type SNSDestination = Static<typeof SNSDestinationSchema>

export const ConfigurationSetDoesNotExistExceptionSchema = Type.Any({
  ref: 'ConfigurationSetDoesNotExistException',
})

export type ConfigurationSetDoesNotExistException = Static<
  typeof ConfigurationSetDoesNotExistExceptionSchema
>

export const EventDestinationAlreadyExistsExceptionSchema = Type.Any({
  ref: 'EventDestinationAlreadyExistsException',
})

export type EventDestinationAlreadyExistsException = Static<
  typeof EventDestinationAlreadyExistsExceptionSchema
>

export const InvalidCloudWatchDestinationExceptionSchema = Type.Any({
  ref: 'InvalidCloudWatchDestinationException',
})

export type InvalidCloudWatchDestinationException = Static<
  typeof InvalidCloudWatchDestinationExceptionSchema
>

export const InvalidFirehoseDestinationExceptionSchema = Type.Any({
  ref: 'InvalidFirehoseDestinationException',
})

export type InvalidFirehoseDestinationException = Static<
  typeof InvalidFirehoseDestinationExceptionSchema
>

export const InvalidSNSDestinationExceptionSchema = Type.Any({
  ref: 'InvalidSNSDestinationException',
})

export type InvalidSNSDestinationException = Static<typeof InvalidSNSDestinationExceptionSchema>

export const CreateConfigurationSetTrackingOptionsResponseSchema = Type.Object(
  {},
  {
    ref: 'CreateConfigurationSetTrackingOptionsResponse',
    description: 'An empty element returned on a successful request.',
  },
)

export type CreateConfigurationSetTrackingOptionsResponse = Static<
  typeof CreateConfigurationSetTrackingOptionsResponseSchema
>

export const CustomRedirectDomainSchema = Type.String({ ref: 'CustomRedirectDomain' })

export type CustomRedirectDomain = Static<typeof CustomRedirectDomainSchema>

export const TrackingOptionsAlreadyExistsExceptionSchema = Type.Any({
  ref: 'TrackingOptionsAlreadyExistsException',
})

export type TrackingOptionsAlreadyExistsException = Static<
  typeof TrackingOptionsAlreadyExistsExceptionSchema
>

export const InvalidTrackingOptionsExceptionSchema = Type.Any({
  ref: 'InvalidTrackingOptionsException',
})

export type InvalidTrackingOptionsException = Static<typeof InvalidTrackingOptionsExceptionSchema>

export const CustomVerificationEmailTemplateAlreadyExistsExceptionSchema = Type.Any({
  ref: 'CustomVerificationEmailTemplateAlreadyExistsException',
})

export type CustomVerificationEmailTemplateAlreadyExistsException = Static<
  typeof CustomVerificationEmailTemplateAlreadyExistsExceptionSchema
>

export const FromEmailAddressNotVerifiedExceptionSchema = Type.Any({
  ref: 'FromEmailAddressNotVerifiedException',
})

export type FromEmailAddressNotVerifiedException = Static<
  typeof FromEmailAddressNotVerifiedExceptionSchema
>

export const CustomVerificationEmailInvalidContentExceptionSchema = Type.Any({
  ref: 'CustomVerificationEmailInvalidContentException',
})

export type CustomVerificationEmailInvalidContentException = Static<
  typeof CustomVerificationEmailInvalidContentExceptionSchema
>

export const CreateReceiptFilterResponseSchema = Type.Object(
  {},
  {
    ref: 'CreateReceiptFilterResponse',
    description: 'An empty element returned on a successful request.',
  },
)

export type CreateReceiptFilterResponse = Static<typeof CreateReceiptFilterResponseSchema>

export const ReceiptFilterNameSchema = Type.String({ ref: 'ReceiptFilterName' })

export type ReceiptFilterName = Static<typeof ReceiptFilterNameSchema>

export const ReceiptFilterPolicySchema = Type.Union(
  [Type.Literal('Block'), Type.Literal('Allow')],
  { ref: 'ReceiptFilterPolicy' },
)

export type ReceiptFilterPolicy = Static<typeof ReceiptFilterPolicySchema>

export const CidrSchema = Type.String({ ref: 'Cidr' })

export type Cidr = Static<typeof CidrSchema>

export const ReceiptIpFilterSchema = Type.Object(
  {
    Policy: Type.Intersect([
      ReceiptFilterPolicySchema,
      Type.Any({
        description:
          'Indicates whether to block or allow incoming mail from the specified IP addresses.',
      }),
    ]),
    Cidr: Type.Intersect([
      CidrSchema,
      Type.Any({
        description:
          'A single IP address or a range of IP addresses that you want to block or allow, specified in Classless Inter-Domain Routing (CIDR) notation. An example of a single email address is 10.0.0.1. An example of a range of IP addresses is 10.0.0.1/24. For more information about CIDR notation, see <a href="https://tools.ietf.org/html/rfc2317">RFC 2317</a>.',
      }),
    ]),
  },
  {
    ref: 'ReceiptIpFilter',
    description:
      '<p>A receipt IP address filter enables you to specify whether to accept or reject mail originating from an IP address or range of IP addresses.</p> <p>For information about setting up IP address filters, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-ip-filters.html">Amazon SES Developer Guide</a>.</p>',
  },
)

export type ReceiptIpFilter = Static<typeof ReceiptIpFilterSchema>

export const CreateReceiptRuleResponseSchema = Type.Object(
  {},
  {
    ref: 'CreateReceiptRuleResponse',
    description: 'An empty element returned on a successful request.',
  },
)

export type CreateReceiptRuleResponse = Static<typeof CreateReceiptRuleResponseSchema>

export const ReceiptRuleNameSchema = Type.String({ ref: 'ReceiptRuleName' })

export type ReceiptRuleName = Static<typeof ReceiptRuleNameSchema>

export const TlsPolicySchema = Type.Union([Type.Literal('Require'), Type.Literal('Optional')], {
  ref: 'TlsPolicy',
})

export type TlsPolicy = Static<typeof TlsPolicySchema>

export const RecipientSchema = Type.String({ ref: 'Recipient' })

export type Recipient = Static<typeof RecipientSchema>

export const RecipientsListSchema = Type.Array(RecipientSchema, { ref: 'RecipientsList' })

export type RecipientsList = Static<typeof RecipientsListSchema>

export const S3BucketNameSchema = Type.String({ ref: 'S3BucketName' })

export type S3BucketName = Static<typeof S3BucketNameSchema>

export const S3KeyPrefixSchema = Type.String({ ref: 'S3KeyPrefix' })

export type S3KeyPrefix = Static<typeof S3KeyPrefixSchema>

export const S3ActionSchema = Type.Object(
  {
    TopicArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({
          description:
            'The ARN of the Amazon SNS topic to notify when the message is saved to the Amazon S3 bucket. An example of an Amazon SNS topic ARN is <code>arn:aws:sns:us-west-2:123456789012:MyTopic</code>. For more information about Amazon SNS topics, see the <a href="https://docs.aws.amazon.com/sns/latest/dg/CreateTopic.html">Amazon SNS Developer Guide</a>.',
        }),
      ]),
    ),
    BucketName: Type.Intersect([
      S3BucketNameSchema,
      Type.Any({
        description: 'The name of the Amazon S3 bucket that incoming email will be saved to.',
      }),
    ]),
    ObjectKeyPrefix: Type.Optional(
      Type.Intersect([
        S3KeyPrefixSchema,
        Type.Any({
          description:
            'The key prefix of the Amazon S3 bucket. The key prefix is similar to a directory name that enables you to store similar data under the same directory in a bucket.',
        }),
      ]),
    ),
    KmsKeyArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({
          description:
            '<p>The customer master key that Amazon SES should use to encrypt your emails before saving them to the Amazon S3 bucket. You can use the default master key or a custom master key you created in AWS KMS as follows:</p> <ul> <li> <p>To use the default master key, provide an ARN in the form of <code>arn:aws:kms:REGION:ACCOUNT-ID-WITHOUT-HYPHENS:alias/aws/ses</code>. For example, if your AWS account ID is 123456789012 and you want to use the default master key in the US West (Oregon) region, the ARN of the default master key would be <code>arn:aws:kms:us-west-2:123456789012:alias/aws/ses</code>. If you use the default master key, you don\'t need to perform any extra steps to give Amazon SES permission to use the key.</p> </li> <li> <p>To use a custom master key you created in AWS KMS, provide the ARN of the master key and ensure that you add a statement to your key\'s policy to give Amazon SES permission to use it. For more information about giving permissions, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-permissions.html">Amazon SES Developer Guide</a>.</p> </li> </ul> <p>For more information about key policies, see the <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html">AWS KMS Developer Guide</a>. If you do not specify a master key, Amazon SES will not encrypt your emails.</p> <important> <p>Your mail is encrypted by Amazon SES using the Amazon S3 encryption client before the mail is submitted to Amazon S3 for storage. It is not encrypted using Amazon S3 server-side encryption. This means that you must use the Amazon S3 encryption client to decrypt the email after retrieving it from Amazon S3, as the service has no access to use your AWS KMS keys for decryption. This encryption client is currently available with the <a href="http://aws.amazon.com/sdk-for-java/">AWS SDK for Java</a> and <a href="http://aws.amazon.com/sdk-for-ruby/">AWS SDK for Ruby</a> only. For more information about client-side encryption using AWS KMS master keys, see the <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/UsingClientSideEncryption.html">Amazon S3 Developer Guide</a>.</p> </important>',
        }),
      ]),
    ),
  },
  {
    ref: 'S3Action',
    description:
      '<p>When included in a receipt rule, this action saves the received message to an Amazon Simple Storage Service (Amazon S3) bucket and, optionally, publishes a notification to Amazon Simple Notification Service (Amazon SNS).</p> <p>To enable Amazon SES to write emails to your Amazon S3 bucket, use an AWS KMS key to encrypt your emails, or publish to an Amazon SNS topic of another account, Amazon SES must have permission to access those resources. For information about giving permissions, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-permissions.html">Amazon SES Developer Guide</a>.</p> <note> <p>When you save your emails to an Amazon S3 bucket, the maximum email size (including headers) is 30 MB. Emails larger than that will bounce.</p> </note> <p>For information about specifying Amazon S3 actions in receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-action-s3.html">Amazon SES Developer Guide</a>.</p>',
  },
)

export type S3Action = Static<typeof S3ActionSchema>

export const BounceSmtpReplyCodeSchema = Type.String({ ref: 'BounceSmtpReplyCode' })

export type BounceSmtpReplyCode = Static<typeof BounceSmtpReplyCodeSchema>

export const BounceStatusCodeSchema = Type.String({ ref: 'BounceStatusCode' })

export type BounceStatusCode = Static<typeof BounceStatusCodeSchema>

export const BounceMessageSchema = Type.String({ ref: 'BounceMessage' })

export type BounceMessage = Static<typeof BounceMessageSchema>

export const AddressSchema = Type.String({ ref: 'Address' })

export type Address = Static<typeof AddressSchema>

export const BounceActionSchema = Type.Object(
  {
    TopicArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Amazon SNS topic to notify when the bounce action is taken. An example of an Amazon SNS topic ARN is <code>arn:aws:sns:us-west-2:123456789012:MyTopic</code>. For more information about Amazon SNS topics, see the <a href="https://docs.aws.amazon.com/sns/latest/dg/CreateTopic.html">Amazon SNS Developer Guide</a>.',
        }),
      ]),
    ),
    SmtpReplyCode: Type.Intersect([
      BounceSmtpReplyCodeSchema,
      Type.Any({
        description:
          'The SMTP reply code, as defined by <a href="https://tools.ietf.org/html/rfc5321">RFC 5321</a>.',
      }),
    ]),
    StatusCode: Type.Optional(
      Type.Intersect([
        BounceStatusCodeSchema,
        Type.Any({
          description:
            'The SMTP enhanced status code, as defined by <a href="https://tools.ietf.org/html/rfc3463">RFC 3463</a>.',
        }),
      ]),
    ),
    Message: Type.Intersect([
      BounceMessageSchema,
      Type.Any({ description: 'Human-readable text to include in the bounce message.' }),
    ]),
    Sender: Type.Intersect([
      AddressSchema,
      Type.Any({
        description:
          'The email address of the sender of the bounced email. This is the address from which the bounce message will be sent.',
      }),
    ]),
  },
  {
    ref: 'BounceAction',
    description:
      '<p>When included in a receipt rule, this action rejects the received email by returning a bounce response to the sender and, optionally, publishes a notification to Amazon Simple Notification Service (Amazon SNS).</p> <p>For information about sending a bounce message in response to a received email, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-action-bounce.html">Amazon SES Developer Guide</a>.</p>',
  },
)

export type BounceAction = Static<typeof BounceActionSchema>

export const WorkmailActionSchema = Type.Object(
  {
    TopicArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Amazon SNS topic to notify when the WorkMail action is called. An example of an Amazon SNS topic ARN is <code>arn:aws:sns:us-west-2:123456789012:MyTopic</code>. For more information about Amazon SNS topics, see the <a href="https://docs.aws.amazon.com/sns/latest/dg/CreateTopic.html">Amazon SNS Developer Guide</a>.',
        }),
      ]),
    ),
    OrganizationArn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          'The ARN of the Amazon WorkMail organization. An example of an Amazon WorkMail organization ARN is <code>arn:aws:workmail:us-west-2:123456789012:organization/m-68755160c4cb4e29a2b2f8fb58f359d7</code>. For information about Amazon WorkMail organizations, see the <a href="https://docs.aws.amazon.com/workmail/latest/adminguide/organizations_overview.html">Amazon WorkMail Administrator Guide</a>.',
      }),
    ]),
  },
  {
    ref: 'WorkmailAction',
    description:
      '<p>When included in a receipt rule, this action calls Amazon WorkMail and, optionally, publishes a notification to Amazon Simple Notification Service (Amazon SNS). You will typically not use this action directly because Amazon WorkMail adds the rule automatically during its setup procedure.</p> <p>For information using a receipt rule to call Amazon WorkMail, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-action-workmail.html">Amazon SES Developer Guide</a>.</p>',
  },
)

export type WorkmailAction = Static<typeof WorkmailActionSchema>

export const InvocationTypeSchema = Type.Union(
  [Type.Literal('Event'), Type.Literal('RequestResponse')],
  { ref: 'InvocationType' },
)

export type InvocationType = Static<typeof InvocationTypeSchema>

export const LambdaActionSchema = Type.Object(
  {
    TopicArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Amazon SNS topic to notify when the Lambda action is taken. An example of an Amazon SNS topic ARN is <code>arn:aws:sns:us-west-2:123456789012:MyTopic</code>. For more information about Amazon SNS topics, see the <a href="https://docs.aws.amazon.com/sns/latest/dg/CreateTopic.html">Amazon SNS Developer Guide</a>.',
        }),
      ]),
    ),
    FunctionArn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the AWS Lambda function. An example of an AWS Lambda function ARN is <code>arn:aws:lambda:us-west-2:account-id:function:MyFunction</code>. For more information about AWS Lambda, see the <a href="https://docs.aws.amazon.com/lambda/latest/dg/welcome.html">AWS Lambda Developer Guide</a>.',
      }),
    ]),
    InvocationType: Type.Optional(
      Type.Intersect([
        InvocationTypeSchema,
        Type.Any({
          description:
            '<p>The invocation type of the AWS Lambda function. An invocation type of <code>RequestResponse</code> means that the execution of the function will immediately result in a response, and a value of <code>Event</code> means that the function will be invoked asynchronously. The default value is <code>Event</code>. For information about AWS Lambda invocation types, see the <a href="https://docs.aws.amazon.com/lambda/latest/dg/API_Invoke.html">AWS Lambda Developer Guide</a>.</p> <important> <p>There is a 30-second timeout on <code>RequestResponse</code> invocations. You should use <code>Event</code> invocation in most cases. Use <code>RequestResponse</code> only when you want to make a mail flow decision, such as whether to stop the receipt rule or the receipt rule set.</p> </important>',
        }),
      ]),
    ),
  },
  {
    ref: 'LambdaAction',
    description:
      '<p>When included in a receipt rule, this action calls an AWS Lambda function and, optionally, publishes a notification to Amazon Simple Notification Service (Amazon SNS).</p> <p>To enable Amazon SES to call your AWS Lambda function or to publish to an Amazon SNS topic of another account, Amazon SES must have permission to access those resources. For information about giving permissions, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-permissions.html">Amazon SES Developer Guide</a>.</p> <p>For information about using AWS Lambda actions in receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-action-lambda.html">Amazon SES Developer Guide</a>.</p>',
  },
)

export type LambdaAction = Static<typeof LambdaActionSchema>

export const StopScopeSchema = Type.Literal('RuleSet', { ref: 'StopScope' })

export type StopScope = Static<typeof StopScopeSchema>

export const StopActionSchema = Type.Object(
  {
    Scope: Type.Intersect([
      StopScopeSchema,
      Type.Any({
        description:
          'The scope of the StopAction. The only acceptable value is <code>RuleSet</code>.',
      }),
    ]),
    TopicArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Amazon SNS topic to notify when the stop action is taken. An example of an Amazon SNS topic ARN is <code>arn:aws:sns:us-west-2:123456789012:MyTopic</code>. For more information about Amazon SNS topics, see the <a href="https://docs.aws.amazon.com/sns/latest/dg/CreateTopic.html">Amazon SNS Developer Guide</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'StopAction',
    description:
      '<p>When included in a receipt rule, this action terminates the evaluation of the receipt rule set and, optionally, publishes a notification to Amazon Simple Notification Service (Amazon SNS).</p> <p>For information about setting a stop action in a receipt rule, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-action-stop.html">Amazon SES Developer Guide</a>.</p>',
  },
)

export type StopAction = Static<typeof StopActionSchema>

export const HeaderNameSchema = Type.String({ ref: 'HeaderName' })

export type HeaderName = Static<typeof HeaderNameSchema>

export const HeaderValueSchema = Type.String({ ref: 'HeaderValue' })

export type HeaderValue = Static<typeof HeaderValueSchema>

export const AddHeaderActionSchema = Type.Object(
  {
    HeaderName: Type.Intersect([
      HeaderNameSchema,
      Type.Any({
        description:
          'The name of the header to add. Must be between 1 and 50 characters, inclusive, and consist of alphanumeric (a-z, A-Z, 0-9) characters and dashes only.',
      }),
    ]),
    HeaderValue: Type.Intersect([
      HeaderValueSchema,
      Type.Any({
        description:
          'Must be less than 2048 characters, and must not contain newline characters ("\\r" or "\\n").',
      }),
    ]),
  },
  {
    ref: 'AddHeaderAction',
    description:
      '<p>When included in a receipt rule, this action adds a header to the received email.</p> <p>For information about adding a header using a receipt rule, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-action-add-header.html">Amazon SES Developer Guide</a>.</p>',
  },
)

export type AddHeaderAction = Static<typeof AddHeaderActionSchema>

export const SNSActionEncodingSchema = Type.Union([Type.Literal('UTF-8'), Type.Literal('Base64')], {
  ref: 'SNSActionEncoding',
})

export type SNSActionEncoding = Static<typeof SNSActionEncodingSchema>

export const SNSActionSchema = Type.Object(
  {
    TopicArn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the Amazon SNS topic to notify. An example of an Amazon SNS topic ARN is <code>arn:aws:sns:us-west-2:123456789012:MyTopic</code>. For more information about Amazon SNS topics, see the <a href="https://docs.aws.amazon.com/sns/latest/dg/CreateTopic.html">Amazon SNS Developer Guide</a>.',
      }),
    ]),
    Encoding: Type.Optional(
      Type.Intersect([
        SNSActionEncodingSchema,
        Type.Any({
          description:
            'The encoding to use for the email within the Amazon SNS notification. UTF-8 is easier to use, but may not preserve all special characters when a message was encoded with a different encoding format. Base64 preserves all special characters. The default value is UTF-8.',
        }),
      ]),
    ),
  },
  {
    ref: 'SNSAction',
    description:
      '<p>When included in a receipt rule, this action publishes a notification to Amazon Simple Notification Service (Amazon SNS). This action includes a complete copy of the email content in the Amazon SNS notifications. Amazon SNS notifications for all other actions simply provide information about the email. They do not include the email content itself.</p> <p>If you own the Amazon SNS topic, you don\'t need to do anything to give Amazon SES permission to publish emails to it. However, if you don\'t own the Amazon SNS topic, you need to attach a policy to the topic to give Amazon SES permissions to access it. For information about giving permissions, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-permissions.html">Amazon SES Developer Guide</a>.</p> <important> <p>You can only publish emails that are 150 KB or less (including the header) to Amazon SNS. Larger emails will bounce. If you anticipate emails larger than 150 KB, use the S3 action instead.</p> </important> <p>For information about using a receipt rule to publish an Amazon SNS notification, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-action-sns.html">Amazon SES Developer Guide</a>.</p>',
  },
)

export type SNSAction = Static<typeof SNSActionSchema>

export const ReceiptActionSchema = Type.Object(
  {
    S3Action: Type.Optional(
      Type.Intersect([
        S3ActionSchema,
        Type.Any({
          description:
            'Saves the received message to an Amazon Simple Storage Service (Amazon S3) bucket and, optionally, publishes a notification to Amazon SNS.',
        }),
      ]),
    ),
    BounceAction: Type.Optional(
      Type.Intersect([
        BounceActionSchema,
        Type.Any({
          description:
            'Rejects the received email by returning a bounce response to the sender and, optionally, publishes a notification to Amazon Simple Notification Service (Amazon SNS).',
        }),
      ]),
    ),
    WorkmailAction: Type.Optional(
      Type.Intersect([
        WorkmailActionSchema,
        Type.Any({
          description:
            'Calls Amazon WorkMail and, optionally, publishes a notification to Amazon Amazon SNS.',
        }),
      ]),
    ),
    LambdaAction: Type.Optional(
      Type.Intersect([
        LambdaActionSchema,
        Type.Any({
          description:
            'Calls an AWS Lambda function, and optionally, publishes a notification to Amazon SNS.',
        }),
      ]),
    ),
    StopAction: Type.Optional(
      Type.Intersect([
        StopActionSchema,
        Type.Any({
          description:
            'Terminates the evaluation of the receipt rule set and optionally publishes a notification to Amazon SNS.',
        }),
      ]),
    ),
    AddHeaderAction: Type.Optional(
      Type.Intersect([
        AddHeaderActionSchema,
        Type.Any({ description: 'Adds a header to the received email.' }),
      ]),
    ),
    SNSAction: Type.Optional(
      Type.Intersect([
        SNSActionSchema,
        Type.Any({
          description: 'Publishes the email content within a notification to Amazon SNS.',
        }),
      ]),
    ),
  },
  {
    ref: 'ReceiptAction',
    description:
      '<p>An action that Amazon SES can take when it receives an email on behalf of one or more email addresses or domains that you own. An instance of this data type can represent only one action.</p> <p>For information about setting up receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-receipt-rules.html">Amazon SES Developer Guide</a>.</p>',
  },
)

export type ReceiptAction = Static<typeof ReceiptActionSchema>

export const ReceiptActionsListSchema = Type.Array(ReceiptActionSchema, {
  ref: 'ReceiptActionsList',
})

export type ReceiptActionsList = Static<typeof ReceiptActionsListSchema>

export const InvalidSnsTopicExceptionSchema = Type.Any({ ref: 'InvalidSnsTopicException' })

export type InvalidSnsTopicException = Static<typeof InvalidSnsTopicExceptionSchema>

export const InvalidS3ConfigurationExceptionSchema = Type.Any({
  ref: 'InvalidS3ConfigurationException',
})

export type InvalidS3ConfigurationException = Static<typeof InvalidS3ConfigurationExceptionSchema>

export const InvalidLambdaFunctionExceptionSchema = Type.Any({
  ref: 'InvalidLambdaFunctionException',
})

export type InvalidLambdaFunctionException = Static<typeof InvalidLambdaFunctionExceptionSchema>

export const RuleDoesNotExistExceptionSchema = Type.Any({ ref: 'RuleDoesNotExistException' })

export type RuleDoesNotExistException = Static<typeof RuleDoesNotExistExceptionSchema>

export const CreateReceiptRuleSetResponseSchema = Type.Object(
  {},
  {
    ref: 'CreateReceiptRuleSetResponse',
    description: 'An empty element returned on a successful request.',
  },
)

export type CreateReceiptRuleSetResponse = Static<typeof CreateReceiptRuleSetResponseSchema>

export const CreateTemplateResponseSchema = Type.Object({}, { ref: 'CreateTemplateResponse' })

export type CreateTemplateResponse = Static<typeof CreateTemplateResponseSchema>

export const TemplateNameSchema = Type.String({ ref: 'TemplateName' })

export type TemplateName = Static<typeof TemplateNameSchema>

export const SubjectPartSchema = Type.String({ ref: 'SubjectPart' })

export type SubjectPart = Static<typeof SubjectPartSchema>

export const TextPartSchema = Type.String({ ref: 'TextPart' })

export type TextPart = Static<typeof TextPartSchema>

export const HtmlPartSchema = Type.String({ ref: 'HtmlPart' })

export type HtmlPart = Static<typeof HtmlPartSchema>

export const InvalidTemplateExceptionSchema = Type.Any({ ref: 'InvalidTemplateException' })

export type InvalidTemplateException = Static<typeof InvalidTemplateExceptionSchema>

export const DeleteConfigurationSetResponseSchema = Type.Object(
  {},
  {
    ref: 'DeleteConfigurationSetResponse',
    description: 'An empty element returned on a successful request.',
  },
)

export type DeleteConfigurationSetResponse = Static<typeof DeleteConfigurationSetResponseSchema>

export const DeleteConfigurationSetEventDestinationResponseSchema = Type.Object(
  {},
  {
    ref: 'DeleteConfigurationSetEventDestinationResponse',
    description: 'An empty element returned on a successful request.',
  },
)

export type DeleteConfigurationSetEventDestinationResponse = Static<
  typeof DeleteConfigurationSetEventDestinationResponseSchema
>

export const EventDestinationDoesNotExistExceptionSchema = Type.Any({
  ref: 'EventDestinationDoesNotExistException',
})

export type EventDestinationDoesNotExistException = Static<
  typeof EventDestinationDoesNotExistExceptionSchema
>

export const DeleteConfigurationSetTrackingOptionsResponseSchema = Type.Object(
  {},
  {
    ref: 'DeleteConfigurationSetTrackingOptionsResponse',
    description: 'An empty element returned on a successful request.',
  },
)

export type DeleteConfigurationSetTrackingOptionsResponse = Static<
  typeof DeleteConfigurationSetTrackingOptionsResponseSchema
>

export const TrackingOptionsDoesNotExistExceptionSchema = Type.Any({
  ref: 'TrackingOptionsDoesNotExistException',
})

export type TrackingOptionsDoesNotExistException = Static<
  typeof TrackingOptionsDoesNotExistExceptionSchema
>

export const DeleteIdentityResponseSchema = Type.Object(
  {},
  {
    ref: 'DeleteIdentityResponse',
    description: 'An empty element returned on a successful request.',
  },
)

export type DeleteIdentityResponse = Static<typeof DeleteIdentityResponseSchema>

export const DeleteIdentityPolicyResponseSchema = Type.Object(
  {},
  {
    ref: 'DeleteIdentityPolicyResponse',
    description: 'An empty element returned on a successful request.',
  },
)

export type DeleteIdentityPolicyResponse = Static<typeof DeleteIdentityPolicyResponseSchema>

export const DeleteReceiptFilterResponseSchema = Type.Object(
  {},
  {
    ref: 'DeleteReceiptFilterResponse',
    description: 'An empty element returned on a successful request.',
  },
)

export type DeleteReceiptFilterResponse = Static<typeof DeleteReceiptFilterResponseSchema>

export const DeleteReceiptRuleResponseSchema = Type.Object(
  {},
  {
    ref: 'DeleteReceiptRuleResponse',
    description: 'An empty element returned on a successful request.',
  },
)

export type DeleteReceiptRuleResponse = Static<typeof DeleteReceiptRuleResponseSchema>

export const DeleteReceiptRuleSetResponseSchema = Type.Object(
  {},
  {
    ref: 'DeleteReceiptRuleSetResponse',
    description: 'An empty element returned on a successful request.',
  },
)

export type DeleteReceiptRuleSetResponse = Static<typeof DeleteReceiptRuleSetResponseSchema>

export const CannotDeleteExceptionSchema = Type.Any({ ref: 'CannotDeleteException' })

export type CannotDeleteException = Static<typeof CannotDeleteExceptionSchema>

export const DeleteTemplateResponseSchema = Type.Object({}, { ref: 'DeleteTemplateResponse' })

export type DeleteTemplateResponse = Static<typeof DeleteTemplateResponseSchema>

export const ReceiptRuleSetNameSchema = Type.String({ ref: 'ReceiptRuleSetName' })

export type ReceiptRuleSetName = Static<typeof ReceiptRuleSetNameSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const ReceiptRuleSetMetadataSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        ReceiptRuleSetNameSchema,
        Type.Any({
          description:
            '<p>The name of the receipt rule set. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Start and end with a letter or number.</p> </li> <li> <p>Contain less than 64 characters.</p> </li> </ul>',
        }),
      ]),
    ),
    CreatedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time the receipt rule set was created.' }),
      ]),
    ),
  },
  {
    ref: 'ReceiptRuleSetMetadata',
    description:
      '<p>Information about a receipt rule set.</p> <p>A receipt rule set is a collection of rules that specify what Amazon SES should do with mail it receives on behalf of your account\'s verified domains.</p> <p>For information about setting up receipt rule sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-receipt-rule-set.html">Amazon SES Developer Guide</a>.</p>',
  },
)

export type ReceiptRuleSetMetadata = Static<typeof ReceiptRuleSetMetadataSchema>

export const ReceiptRuleSchema = Type.Object(
  {
    Name: Type.Intersect([
      ReceiptRuleNameSchema,
      Type.Any({
        description:
          '<p>The name of the receipt rule. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Start and end with a letter or number.</p> </li> <li> <p>Contain less than 64 characters.</p> </li> </ul>',
      }),
    ]),
    Enabled: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({
          description:
            'If <code>true</code>, the receipt rule is active. The default value is <code>false</code>.',
        }),
      ]),
    ),
    TlsPolicy: Type.Optional(
      Type.Intersect([
        TlsPolicySchema,
        Type.Any({
          description:
            'Specifies whether Amazon SES should require that incoming email is delivered over a connection encrypted with Transport Layer Security (TLS). If this parameter is set to <code>Require</code>, Amazon SES will bounce emails that are not received over TLS. The default is <code>Optional</code>.',
        }),
      ]),
    ),
    Recipients: Type.Optional(
      Type.Intersect([
        RecipientsListSchema,
        Type.Any({
          description:
            'The recipient domains and email addresses that the receipt rule applies to. If this field is not specified, this rule will match all recipients under all verified domains.',
        }),
      ]),
    ),
    Actions: Type.Optional(
      Type.Intersect([
        ReceiptActionsListSchema,
        Type.Any({
          description:
            'An ordered list of actions to perform on messages that match at least one of the recipient email addresses or domains specified in the receipt rule.',
        }),
      ]),
    ),
    ScanEnabled: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({
          description:
            'If <code>true</code>, then messages that this receipt rule applies to are scanned for spam and viruses. The default value is <code>false</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ReceiptRule',
    description:
      '<p>Receipt rules enable you to specify which actions Amazon SES should take when it receives mail on behalf of one or more email addresses or domains that you own.</p> <p>Each receipt rule defines a set of email addresses or domains that it applies to. If the email addresses or domains match at least one recipient address of the message, Amazon SES executes all of the receipt rule\'s actions on the message.</p> <p>For information about setting up receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-receipt-rules.html">Amazon SES Developer Guide</a>.</p>',
  },
)

export type ReceiptRule = Static<typeof ReceiptRuleSchema>

export const ReceiptRulesListSchema = Type.Array(ReceiptRuleSchema, { ref: 'ReceiptRulesList' })

export type ReceiptRulesList = Static<typeof ReceiptRulesListSchema>

export const DescribeActiveReceiptRuleSetResponseSchema = Type.Object(
  {
    Metadata: Type.Optional(
      Type.Intersect([
        ReceiptRuleSetMetadataSchema,
        Type.Any({
          description:
            'The metadata for the currently active receipt rule set. The metadata consists of the rule set name and a timestamp of when the rule set was created.',
        }),
      ]),
    ),
    Rules: Type.Optional(
      Type.Intersect([
        ReceiptRulesListSchema,
        Type.Any({ description: 'The receipt rules that belong to the active rule set.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeActiveReceiptRuleSetResponse',
    description:
      'Represents the metadata and receipt rules for the receipt rule set that is currently active.',
    examples: [
      {
        Metadata: { CreatedTimestamp: '2016-07-15T16:25:59.607Z', Name: 'default-rule-set' },
        Rules: [
          {
            Actions: [{ S3Action: { BucketName: 'MyBucket', ObjectKeyPrefix: 'email' } }],
            Enabled: true,
            Name: 'MyRule',
            ScanEnabled: true,
            TlsPolicy: 'Optional',
          },
        ],
      },
    ],
  },
)

export type DescribeActiveReceiptRuleSetResponse = Static<
  typeof DescribeActiveReceiptRuleSetResponseSchema
>

export const ConfigurationSetSchema = Type.Object(
  {
    Name: Type.Intersect([
      ConfigurationSetNameSchema,
      Type.Any({
        description:
          '<p>The name of the configuration set. The name must meet the following requirements:</p> <ul> <li> <p>Contain only letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Contain 64 characters or fewer.</p> </li> </ul>',
      }),
    ]),
  },
  {
    ref: 'ConfigurationSet',
    description:
      '<p>The name of the configuration set.</p> <p>Configuration sets let you create groups of rules that you can apply to the emails you send using Amazon SES. For more information about using configuration sets, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/using-configuration-sets.html">Using Amazon SES Configuration Sets</a> in the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/">Amazon SES Developer Guide</a>.</p>',
  },
)

export type ConfigurationSet = Static<typeof ConfigurationSetSchema>

export const EventDestinationSchema = Type.Object(
  {
    Name: Type.Intersect([
      EventDestinationNameSchema,
      Type.Any({
        description:
          '<p>The name of the event destination. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Contain less than 64 characters.</p> </li> </ul>',
      }),
    ]),
    Enabled: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({
          description:
            'Sets whether Amazon SES publishes events to this destination when you send an email with the associated configuration set. Set to <code>true</code> to enable publishing to this destination; set to <code>false</code> to prevent publishing to this destination. The default value is <code>false</code>.',
        }),
      ]),
    ),
    MatchingEventTypes: Type.Intersect([
      EventTypesSchema,
      Type.Any({
        description: 'The type of email sending events to publish to the event destination.',
      }),
    ]),
    KinesisFirehoseDestination: Type.Optional(
      Type.Intersect([
        KinesisFirehoseDestinationSchema,
        Type.Any({
          description:
            'An object that contains the delivery stream ARN and the IAM role ARN associated with an Amazon Kinesis Firehose event destination.',
        }),
      ]),
    ),
    CloudWatchDestination: Type.Optional(
      Type.Intersect([
        CloudWatchDestinationSchema,
        Type.Any({
          description:
            'An object that contains the names, default values, and sources of the dimensions associated with an Amazon CloudWatch event destination.',
        }),
      ]),
    ),
    SNSDestination: Type.Optional(
      Type.Intersect([
        SNSDestinationSchema,
        Type.Any({
          description:
            'An object that contains the topic ARN associated with an Amazon Simple Notification Service (Amazon SNS) event destination.',
        }),
      ]),
    ),
  },
  {
    ref: 'EventDestination',
    description:
      '<p>Contains information about the event destination that the specified email sending events will be published to.</p> <note> <p>When you create or update an event destination, you must provide one, and only one, destination. The destination can be Amazon CloudWatch, Amazon Kinesis Firehose or Amazon Simple Notification Service (Amazon SNS).</p> </note> <p>Event destinations are associated with configuration sets, which enable you to publish email sending events to Amazon CloudWatch, Amazon Kinesis Firehose, or Amazon Simple Notification Service (Amazon SNS). For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p>',
  },
)

export type EventDestination = Static<typeof EventDestinationSchema>

export const EventDestinationsSchema = Type.Array(EventDestinationSchema, {
  ref: 'EventDestinations',
})

export type EventDestinations = Static<typeof EventDestinationsSchema>

export const TrackingOptionsSchema = Type.Object(
  {
    CustomRedirectDomain: Type.Optional(
      Type.Intersect([
        CustomRedirectDomainSchema,
        Type.Any({
          description:
            'The custom subdomain that will be used to redirect email recipients to the Amazon SES event tracking domain.',
        }),
      ]),
    ),
  },
  {
    ref: 'TrackingOptions',
    description:
      '<p>A domain that is used to redirect email recipients to an Amazon SES-operated domain. This domain captures open and click events generated by Amazon SES emails.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/configure-custom-open-click-domains.html">Configuring Custom Domains to Handle Open and Click Tracking</a> in the <i>Amazon SES Developer Guide</i>.</p>',
  },
)

export type TrackingOptions = Static<typeof TrackingOptionsSchema>

export const DeliveryOptionsSchema = Type.Object(
  {
    TlsPolicy: Type.Optional(
      Type.Intersect([
        TlsPolicySchema,
        Type.Any({
          description:
            "Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS). If the value is <code>Require</code>, messages are only delivered if a TLS connection can be established. If the value is <code>Optional</code>, messages can be delivered in plain text if a TLS connection can't be established.",
        }),
      ]),
    ),
  },
  {
    ref: 'DeliveryOptions',
    description:
      'Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS).',
  },
)

export type DeliveryOptions = Static<typeof DeliveryOptionsSchema>

export const LastFreshStartSchema = Type.String({ ref: 'LastFreshStart', format: 'date-time' })

export type LastFreshStart = Static<typeof LastFreshStartSchema>

export const ReputationOptionsSchema = Type.Object(
  {
    SendingEnabled: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({
          description:
            'Describes whether email sending is enabled or disabled for the configuration set. If the value is <code>true</code>, then Amazon SES will send emails that use the configuration set. If the value is <code>false</code>, Amazon SES will not send emails that use the configuration set. The default value is <code>true</code>. You can change this setting using <a>UpdateConfigurationSetSendingEnabled</a>.',
        }),
      ]),
    ),
    ReputationMetricsEnabled: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({
          description:
            '<p>Describes whether or not Amazon SES publishes reputation metrics for the configuration set, such as bounce and complaint rates, to Amazon CloudWatch.</p> <p>If the value is <code>true</code>, reputation metrics are published. If the value is <code>false</code>, reputation metrics are not published. The default value is <code>false</code>.</p>',
        }),
      ]),
    ),
    LastFreshStart: Type.Optional(
      Type.Intersect([
        LastFreshStartSchema,
        Type.Any({
          description:
            '<p>The date and time at which the reputation metrics for the configuration set were last reset. Resetting these metrics is known as a <i>fresh start</i>.</p> <p>When you disable email sending for a configuration set using <a>UpdateConfigurationSetSendingEnabled</a> and later re-enable it, the reputation metrics for the configuration set (but not for the entire Amazon SES account) are reset.</p> <p>If email sending for the configuration set has never been disabled and later re-enabled, the value of this attribute is <code>null</code>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ReputationOptions',
    description: 'Contains information about the reputation settings for a configuration set.',
  },
)

export type ReputationOptions = Static<typeof ReputationOptionsSchema>

export const DescribeConfigurationSetResponseSchema = Type.Object(
  {
    ConfigurationSet: Type.Optional(
      Type.Intersect([
        ConfigurationSetSchema,
        Type.Any({
          description:
            'The configuration set object associated with the specified configuration set.',
        }),
      ]),
    ),
    EventDestinations: Type.Optional(
      Type.Intersect([
        EventDestinationsSchema,
        Type.Any({
          description: 'A list of event destinations associated with the configuration set. ',
        }),
      ]),
    ),
    TrackingOptions: Type.Optional(
      Type.Intersect([
        TrackingOptionsSchema,
        Type.Any({
          description:
            'The name of the custom open and click tracking domain associated with the configuration set.',
        }),
      ]),
    ),
    DeliveryOptions: Type.Optional(DeliveryOptionsSchema),
    ReputationOptions: Type.Optional(
      Type.Intersect([
        ReputationOptionsSchema,
        Type.Any({
          description:
            'An object that represents the reputation settings for the configuration set. ',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeConfigurationSetResponse',
    description:
      'Represents the details of a configuration set. Configuration sets enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.',
  },
)

export type DescribeConfigurationSetResponse = Static<typeof DescribeConfigurationSetResponseSchema>

export const ConfigurationSetAttributeSchema = Type.Union(
  [
    Type.Literal('eventDestinations'),
    Type.Literal('trackingOptions'),
    Type.Literal('deliveryOptions'),
    Type.Literal('reputationOptions'),
  ],
  { ref: 'ConfigurationSetAttribute' },
)

export type ConfigurationSetAttribute = Static<typeof ConfigurationSetAttributeSchema>

export const DescribeReceiptRuleResponseSchema = Type.Object(
  {
    Rule: Type.Optional(
      Type.Intersect([
        ReceiptRuleSchema,
        Type.Any({
          description:
            "A data structure that contains the specified receipt rule's name, actions, recipients, domains, enabled status, scan status, and Transport Layer Security (TLS) policy.",
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeReceiptRuleResponse',
    description: 'Represents the details of a receipt rule.',
    examples: [
      {
        Rule: {
          Actions: [{ S3Action: { BucketName: 'MyBucket', ObjectKeyPrefix: 'email' } }],
          Enabled: true,
          Name: 'MyRule',
          ScanEnabled: true,
          TlsPolicy: 'Optional',
        },
      },
    ],
  },
)

export type DescribeReceiptRuleResponse = Static<typeof DescribeReceiptRuleResponseSchema>

export const DescribeReceiptRuleSetResponseSchema = Type.Object(
  {
    Metadata: Type.Optional(
      Type.Intersect([
        ReceiptRuleSetMetadataSchema,
        Type.Any({
          description:
            'The metadata for the receipt rule set, which consists of the rule set name and the timestamp of when the rule set was created.',
        }),
      ]),
    ),
    Rules: Type.Optional(
      Type.Intersect([
        ReceiptRulesListSchema,
        Type.Any({
          description: 'A list of the receipt rules that belong to the specified receipt rule set.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeReceiptRuleSetResponse',
    description: 'Represents the details of the specified receipt rule set.',
    examples: [
      {
        Metadata: { CreatedTimestamp: '2016-07-15T16:25:59.607Z', Name: 'MyRuleSet' },
        Rules: [
          {
            Actions: [{ S3Action: { BucketName: 'MyBucket', ObjectKeyPrefix: 'email' } }],
            Enabled: true,
            Name: 'MyRule',
            ScanEnabled: true,
            TlsPolicy: 'Optional',
          },
        ],
      },
    ],
  },
)

export type DescribeReceiptRuleSetResponse = Static<typeof DescribeReceiptRuleSetResponseSchema>

export const GetAccountSendingEnabledResponseSchema = Type.Object(
  {
    Enabled: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({
          description:
            'Describes whether email sending is enabled or disabled for your Amazon SES account in the current AWS Region.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetAccountSendingEnabledResponse',
    description:
      'Represents a request to return the email sending status for your Amazon SES account in the current AWS Region.',
    examples: [{ Enabled: true }],
  },
)

export type GetAccountSendingEnabledResponse = Static<typeof GetAccountSendingEnabledResponseSchema>

export const FromAddressSchema = Type.String({ ref: 'FromAddress' })

export type FromAddress = Static<typeof FromAddressSchema>

export const SubjectSchema = Type.String({ ref: 'Subject' })

export type Subject = Static<typeof SubjectSchema>

export const TemplateContentSchema = Type.String({ ref: 'TemplateContent' })

export type TemplateContent = Static<typeof TemplateContentSchema>

export const SuccessRedirectionURLSchema = Type.String({ ref: 'SuccessRedirectionURL' })

export type SuccessRedirectionURL = Static<typeof SuccessRedirectionURLSchema>

export const FailureRedirectionURLSchema = Type.String({ ref: 'FailureRedirectionURL' })

export type FailureRedirectionURL = Static<typeof FailureRedirectionURLSchema>

export const GetCustomVerificationEmailTemplateResponseSchema = Type.Object(
  {
    TemplateName: Type.Optional(
      Type.Intersect([
        TemplateNameSchema,
        Type.Any({ description: 'The name of the custom verification email template.' }),
      ]),
    ),
    FromEmailAddress: Type.Optional(
      Type.Intersect([
        FromAddressSchema,
        Type.Any({
          description: 'The email address that the custom verification email is sent from.',
        }),
      ]),
    ),
    TemplateSubject: Type.Optional(
      Type.Intersect([
        SubjectSchema,
        Type.Any({ description: 'The subject line of the custom verification email.' }),
      ]),
    ),
    TemplateContent: Type.Optional(
      Type.Intersect([
        TemplateContentSchema,
        Type.Any({ description: 'The content of the custom verification email.' }),
      ]),
    ),
    SuccessRedirectionURL: Type.Optional(
      Type.Intersect([
        SuccessRedirectionURLSchema,
        Type.Any({
          description:
            'The URL that the recipient of the verification email is sent to if his or her address is successfully verified.',
        }),
      ]),
    ),
    FailureRedirectionURL: Type.Optional(
      Type.Intersect([
        FailureRedirectionURLSchema,
        Type.Any({
          description:
            'The URL that the recipient of the verification email is sent to if his or her address is not successfully verified.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetCustomVerificationEmailTemplateResponse',
    description: 'The content of the custom verification email template.',
  },
)

export type GetCustomVerificationEmailTemplateResponse = Static<
  typeof GetCustomVerificationEmailTemplateResponseSchema
>

export const CustomVerificationEmailTemplateDoesNotExistExceptionSchema = Type.Any({
  ref: 'CustomVerificationEmailTemplateDoesNotExistException',
})

export type CustomVerificationEmailTemplateDoesNotExistException = Static<
  typeof CustomVerificationEmailTemplateDoesNotExistExceptionSchema
>

export const VerificationStatusSchema = Type.Union(
  [
    Type.Literal('Pending'),
    Type.Literal('Success'),
    Type.Literal('Failed'),
    Type.Literal('TemporaryFailure'),
    Type.Literal('NotStarted'),
  ],
  { ref: 'VerificationStatus' },
)

export type VerificationStatus = Static<typeof VerificationStatusSchema>

export const VerificationTokenSchema = Type.String({ ref: 'VerificationToken' })

export type VerificationToken = Static<typeof VerificationTokenSchema>

export const VerificationTokenListSchema = Type.Array(VerificationTokenSchema, {
  ref: 'VerificationTokenList',
})

export type VerificationTokenList = Static<typeof VerificationTokenListSchema>

export const IdentityDkimAttributesSchema = Type.Object(
  {
    DkimEnabled: Type.Intersect([
      EnabledSchema,
      Type.Any({
        description:
          "Is true if DKIM signing is enabled for email sent from the identity. It's false otherwise. The default value is true.",
      }),
    ]),
    DkimVerificationStatus: Type.Intersect([
      VerificationStatusSchema,
      Type.Any({
        description:
          "Describes whether Amazon SES has successfully verified the DKIM DNS records (tokens) published in the domain name's DNS. (This only applies to domain identities, not email address identities.)",
      }),
    ]),
    DkimTokens: Type.Optional(
      Type.Intersect([
        VerificationTokenListSchema,
        Type.Any({
          description:
            '<p>A set of character strings that represent the domain\'s identity. Using these tokens, you need to create DNS CNAME records that point to DKIM public keys that are hosted by Amazon SES. Amazon Web Services eventually detects that you\'ve updated your DNS records. This detection process might take up to 72 hours. After successful detection, Amazon SES is able to DKIM-sign email originating from that domain. (This only applies to domain identities, not email address identities.)</p> <p>For more information about creating DNS records using DKIM tokens, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Amazon SES Developer Guide</a>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'IdentityDkimAttributes',
    description: 'Represents the DKIM attributes of a verified email address or a domain.',
  },
)

export type IdentityDkimAttributes = Static<typeof IdentityDkimAttributesSchema>

export const DkimAttributesSchema = Type.Record(Type.String(), IdentityDkimAttributesSchema, {
  ref: 'DkimAttributes',
})

export type DkimAttributes = Static<typeof DkimAttributesSchema>

export const GetIdentityDkimAttributesResponseSchema = Type.Object(
  {
    DkimAttributes: Type.Intersect([
      DkimAttributesSchema,
      Type.Any({ description: 'The DKIM attributes for an email address or a domain.' }),
    ]),
  },
  {
    ref: 'GetIdentityDkimAttributesResponse',
    description:
      'Represents the status of Amazon SES Easy DKIM signing for an identity. For domain identities, this response also contains the DKIM tokens that are required for Easy DKIM signing, and whether Amazon SES successfully verified that these tokens were published.',
    examples: [
      {
        DkimAttributes: {
          'example.com': {
            DkimEnabled: true,
            DkimTokens: [
              'EXAMPLEjcs5xoyqytjsotsijas7236gr',
              'EXAMPLEjr76cvoc6mysspnioorxsn6ep',
              'EXAMPLEkbmkqkhlm2lyz77ppkulerm4k',
            ],
            DkimVerificationStatus: 'Success',
          },
          'user@example.com': { DkimEnabled: false, DkimVerificationStatus: 'NotStarted' },
        },
      },
    ],
  },
)

export type GetIdentityDkimAttributesResponse = Static<
  typeof GetIdentityDkimAttributesResponseSchema
>

export const IdentitySchema = Type.String({ ref: 'Identity' })

export type Identity = Static<typeof IdentitySchema>

export const MailFromDomainNameSchema = Type.String({ ref: 'MailFromDomainName' })

export type MailFromDomainName = Static<typeof MailFromDomainNameSchema>

export const CustomMailFromStatusSchema = Type.Union(
  [
    Type.Literal('Pending'),
    Type.Literal('Success'),
    Type.Literal('Failed'),
    Type.Literal('TemporaryFailure'),
  ],
  { ref: 'CustomMailFromStatus' },
)

export type CustomMailFromStatus = Static<typeof CustomMailFromStatusSchema>

export const BehaviorOnMXFailureSchema = Type.Union(
  [Type.Literal('UseDefaultValue'), Type.Literal('RejectMessage')],
  { ref: 'BehaviorOnMXFailure' },
)

export type BehaviorOnMXFailure = Static<typeof BehaviorOnMXFailureSchema>

export const IdentityMailFromDomainAttributesSchema = Type.Object(
  {
    MailFromDomain: Type.Intersect([
      MailFromDomainNameSchema,
      Type.Any({
        description: 'The custom MAIL FROM domain that the identity is configured to use.',
      }),
    ]),
    MailFromDomainStatus: Type.Intersect([
      CustomMailFromStatusSchema,
      Type.Any({
        description:
          'The state that indicates whether Amazon SES has successfully read the MX record required for custom MAIL FROM domain setup. If the state is <code>Success</code>, Amazon SES uses the specified custom MAIL FROM domain when the verified identity sends an email. All other states indicate that Amazon SES takes the action described by <code>BehaviorOnMXFailure</code>.',
      }),
    ]),
    BehaviorOnMXFailure: Type.Intersect([
      BehaviorOnMXFailureSchema,
      Type.Any({
        description:
          '<p>The action that Amazon SES takes if it cannot successfully read the required MX record when you send an email. A value of <code>UseDefaultValue</code> indicates that if Amazon SES cannot read the required MX record, it uses amazonses.com (or a subdomain of that) as the MAIL FROM domain. A value of <code>RejectMessage</code> indicates that if Amazon SES cannot read the required MX record, Amazon SES returns a <code>MailFromDomainNotVerified</code> error and does not send the email.</p> <p>The custom MAIL FROM setup states that result in this behavior are <code>Pending</code>, <code>Failed</code>, and <code>TemporaryFailure</code>.</p>',
      }),
    ]),
  },
  {
    ref: 'IdentityMailFromDomainAttributes',
    description:
      'Represents the custom MAIL FROM domain attributes of a verified identity (email address or domain).',
  },
)

export type IdentityMailFromDomainAttributes = Static<typeof IdentityMailFromDomainAttributesSchema>

export const MailFromDomainAttributesSchema = Type.Record(
  Type.String(),
  IdentityMailFromDomainAttributesSchema,
  { ref: 'MailFromDomainAttributes' },
)

export type MailFromDomainAttributes = Static<typeof MailFromDomainAttributesSchema>

export const GetIdentityMailFromDomainAttributesResponseSchema = Type.Object(
  {
    MailFromDomainAttributes: Type.Intersect([
      MailFromDomainAttributesSchema,
      Type.Any({ description: 'A map of identities to custom MAIL FROM attributes.' }),
    ]),
  },
  {
    ref: 'GetIdentityMailFromDomainAttributesResponse',
    description: 'Represents the custom MAIL FROM attributes for a list of identities.',
    examples: [
      {
        MailFromDomainAttributes: {
          'example.com': {
            BehaviorOnMXFailure: 'UseDefaultValue',
            MailFromDomain: 'bounces.example.com',
            MailFromDomainStatus: 'Success',
          },
        },
      },
    ],
  },
)

export type GetIdentityMailFromDomainAttributesResponse = Static<
  typeof GetIdentityMailFromDomainAttributesResponseSchema
>

export const NotificationTopicSchema = Type.String({ ref: 'NotificationTopic' })

export type NotificationTopic = Static<typeof NotificationTopicSchema>

export const IdentityNotificationAttributesSchema = Type.Object(
  {
    BounceTopic: Type.Intersect([
      NotificationTopicSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the Amazon SNS topic where Amazon SES will publish bounce notifications.',
      }),
    ]),
    ComplaintTopic: Type.Intersect([
      NotificationTopicSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the Amazon SNS topic where Amazon SES will publish complaint notifications.',
      }),
    ]),
    DeliveryTopic: Type.Intersect([
      NotificationTopicSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the Amazon SNS topic where Amazon SES will publish delivery notifications.',
      }),
    ]),
    ForwardingEnabled: Type.Intersect([
      EnabledSchema,
      Type.Any({
        description:
          'Describes whether Amazon SES will forward bounce and complaint notifications as email. <code>true</code> indicates that Amazon SES will forward bounce and complaint notifications as email, while <code>false</code> indicates that bounce and complaint notifications will be published only to the specified bounce and complaint Amazon SNS topics.',
      }),
    ]),
    HeadersInBounceNotificationsEnabled: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({
          description:
            'Describes whether Amazon SES includes the original email headers in Amazon SNS notifications of type <code>Bounce</code>. A value of <code>true</code> specifies that Amazon SES will include headers in bounce notifications, and a value of <code>false</code> specifies that Amazon SES will not include headers in bounce notifications.',
        }),
      ]),
    ),
    HeadersInComplaintNotificationsEnabled: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({
          description:
            'Describes whether Amazon SES includes the original email headers in Amazon SNS notifications of type <code>Complaint</code>. A value of <code>true</code> specifies that Amazon SES will include headers in complaint notifications, and a value of <code>false</code> specifies that Amazon SES will not include headers in complaint notifications.',
        }),
      ]),
    ),
    HeadersInDeliveryNotificationsEnabled: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({
          description:
            'Describes whether Amazon SES includes the original email headers in Amazon SNS notifications of type <code>Delivery</code>. A value of <code>true</code> specifies that Amazon SES will include headers in delivery notifications, and a value of <code>false</code> specifies that Amazon SES will not include headers in delivery notifications.',
        }),
      ]),
    ),
  },
  {
    ref: 'IdentityNotificationAttributes',
    description:
      'Represents the notification attributes of an identity, including whether an identity has Amazon Simple Notification Service (Amazon SNS) topics set for bounce, complaint, and/or delivery notifications, and whether feedback forwarding is enabled for bounce and complaint notifications.',
  },
)

export type IdentityNotificationAttributes = Static<typeof IdentityNotificationAttributesSchema>

export const NotificationAttributesSchema = Type.Record(
  Type.String(),
  IdentityNotificationAttributesSchema,
  { ref: 'NotificationAttributes' },
)

export type NotificationAttributes = Static<typeof NotificationAttributesSchema>

export const GetIdentityNotificationAttributesResponseSchema = Type.Object(
  {
    NotificationAttributes: Type.Intersect([
      NotificationAttributesSchema,
      Type.Any({ description: 'A map of Identity to IdentityNotificationAttributes.' }),
    ]),
  },
  {
    ref: 'GetIdentityNotificationAttributesResponse',
    description: 'Represents the notification attributes for a list of identities.',
    examples: [
      {
        NotificationAttributes: {
          'example.com': {
            BounceTopic: 'arn:aws:sns:us-east-1:EXAMPLE65304:ExampleTopic',
            ComplaintTopic: 'arn:aws:sns:us-east-1:EXAMPLE65304:ExampleTopic',
            DeliveryTopic: 'arn:aws:sns:us-east-1:EXAMPLE65304:ExampleTopic',
            ForwardingEnabled: true,
            HeadersInBounceNotificationsEnabled: false,
            HeadersInComplaintNotificationsEnabled: false,
            HeadersInDeliveryNotificationsEnabled: false,
          },
        },
      },
    ],
  },
)

export type GetIdentityNotificationAttributesResponse = Static<
  typeof GetIdentityNotificationAttributesResponseSchema
>

export const PolicySchema = Type.String({ ref: 'Policy', minLength: 1 })

export type Policy = Static<typeof PolicySchema>

export const PolicyMapSchema = Type.Record(Type.String(), PolicySchema, { ref: 'PolicyMap' })

export type PolicyMap = Static<typeof PolicyMapSchema>

export const GetIdentityPoliciesResponseSchema = Type.Object(
  {
    Policies: Type.Intersect([
      PolicyMapSchema,
      Type.Any({ description: 'A map of policy names to policies.' }),
    ]),
  },
  {
    ref: 'GetIdentityPoliciesResponse',
    description: 'Represents the requested sending authorization policies.',
    examples: [
      {
        Policies: {
          MyPolicy:
            '{"Version":"2008-10-17","Statement":[{"Sid":"stmt1469123904194","Effect":"Allow","Principal":{"AWS":"arn:aws:iam::123456789012:root"},"Action":["ses:SendEmail","ses:SendRawEmail"],"Resource":"arn:aws:ses:us-east-1:EXAMPLE65304:identity/example.com"}]}',
        },
      },
    ],
  },
)

export type GetIdentityPoliciesResponse = Static<typeof GetIdentityPoliciesResponseSchema>

export const PolicyNameSchema = Type.String({ ref: 'PolicyName', minLength: 1, maxLength: 64 })

export type PolicyName = Static<typeof PolicyNameSchema>

export const IdentityVerificationAttributesSchema = Type.Object(
  {
    VerificationStatus: Type.Intersect([
      VerificationStatusSchema,
      Type.Any({
        description:
          'The verification status of the identity: "Pending", "Success", "Failed", or "TemporaryFailure".',
      }),
    ]),
    VerificationToken: Type.Optional(
      Type.Intersect([
        VerificationTokenSchema,
        Type.Any({
          description:
            'The verification token for a domain identity. Null for email address identities.',
        }),
      ]),
    ),
  },
  {
    ref: 'IdentityVerificationAttributes',
    description: 'Represents the verification attributes of a single identity.',
  },
)

export type IdentityVerificationAttributes = Static<typeof IdentityVerificationAttributesSchema>

export const VerificationAttributesSchema = Type.Record(
  Type.String(),
  IdentityVerificationAttributesSchema,
  { ref: 'VerificationAttributes' },
)

export type VerificationAttributes = Static<typeof VerificationAttributesSchema>

export const GetIdentityVerificationAttributesResponseSchema = Type.Object(
  {
    VerificationAttributes: Type.Intersect([
      VerificationAttributesSchema,
      Type.Any({ description: 'A map of Identities to IdentityVerificationAttributes objects.' }),
    ]),
  },
  {
    ref: 'GetIdentityVerificationAttributesResponse',
    description:
      'The Amazon SES verification status of a list of identities. For domain identities, this response also contains the verification token.',
    examples: [
      {
        VerificationAttributes: {
          'example.com': {
            VerificationStatus: 'Success',
            VerificationToken: 'EXAMPLE3VYb9EDI2nTOQRi/Tf6MI/6bD6THIGiP1MVY=',
          },
        },
      },
    ],
  },
)

export type GetIdentityVerificationAttributesResponse = Static<
  typeof GetIdentityVerificationAttributesResponseSchema
>

export const Max24HourSendSchema = Type.Number({ ref: 'Max24HourSend' })

export type Max24HourSend = Static<typeof Max24HourSendSchema>

export const MaxSendRateSchema = Type.Number({ ref: 'MaxSendRate' })

export type MaxSendRate = Static<typeof MaxSendRateSchema>

export const SentLast24HoursSchema = Type.Number({ ref: 'SentLast24Hours' })

export type SentLast24Hours = Static<typeof SentLast24HoursSchema>

export const GetSendQuotaResponseSchema = Type.Object(
  {
    Max24HourSend: Type.Optional(
      Type.Intersect([
        Max24HourSendSchema,
        Type.Any({
          description:
            'The maximum number of emails the user is allowed to send in a 24-hour interval. A value of -1 signifies an unlimited quota.',
        }),
      ]),
    ),
    MaxSendRate: Type.Optional(
      Type.Intersect([
        MaxSendRateSchema,
        Type.Any({
          description:
            "<p>The maximum number of emails that Amazon SES can accept from the user's account per second.</p> <note> <p>The rate at which Amazon SES accepts the user's messages might be less than the maximum send rate.</p> </note>",
        }),
      ]),
    ),
    SentLast24Hours: Type.Optional(
      Type.Intersect([
        SentLast24HoursSchema,
        Type.Any({ description: 'The number of emails sent during the previous 24 hours.' }),
      ]),
    ),
  },
  {
    ref: 'GetSendQuotaResponse',
    description:
      'Represents your Amazon SES daily sending quota, maximum send rate, and the number of emails you have sent in the last 24 hours.',
    examples: [{ Max24HourSend: 200, MaxSendRate: 1, SentLast24Hours: 1 }],
  },
)

export type GetSendQuotaResponse = Static<typeof GetSendQuotaResponseSchema>

export const CounterSchema = Type.Integer({ ref: 'Counter' })

export type Counter = Static<typeof CounterSchema>

export const SendDataPointSchema = Type.Object(
  {
    Timestamp: Type.Optional(
      Type.Intersect([TimestampSchema, Type.Any({ description: 'Time of the data point.' })]),
    ),
    DeliveryAttempts: Type.Optional(
      Type.Intersect([
        CounterSchema,
        Type.Any({ description: 'Number of emails that have been sent.' }),
      ]),
    ),
    Bounces: Type.Optional(
      Type.Intersect([
        CounterSchema,
        Type.Any({ description: 'Number of emails that have bounced.' }),
      ]),
    ),
    Complaints: Type.Optional(
      Type.Intersect([
        CounterSchema,
        Type.Any({ description: 'Number of unwanted emails that were rejected by recipients.' }),
      ]),
    ),
    Rejects: Type.Optional(
      Type.Intersect([
        CounterSchema,
        Type.Any({ description: 'Number of emails rejected by Amazon SES.' }),
      ]),
    ),
  },
  {
    ref: 'SendDataPoint',
    description:
      'Represents sending statistics data. Each <code>SendDataPoint</code> contains statistics for a 15-minute period of sending activity. ',
  },
)

export type SendDataPoint = Static<typeof SendDataPointSchema>

export const SendDataPointListSchema = Type.Array(SendDataPointSchema, { ref: 'SendDataPointList' })

export type SendDataPointList = Static<typeof SendDataPointListSchema>

export const GetSendStatisticsResponseSchema = Type.Object(
  {
    SendDataPoints: Type.Optional(
      Type.Intersect([
        SendDataPointListSchema,
        Type.Any({
          description: 'A list of data points, each of which represents 15 minutes of activity.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetSendStatisticsResponse',
    description:
      'Represents a list of data points. This list contains aggregated data from the previous two weeks of your sending activity with Amazon SES.',
    examples: [
      {
        SendDataPoints: [
          {
            Bounces: 0,
            Complaints: 0,
            DeliveryAttempts: 5,
            Rejects: 0,
            Timestamp: '2016-07-13T22:43:00Z',
          },
          {
            Bounces: 0,
            Complaints: 0,
            DeliveryAttempts: 3,
            Rejects: 0,
            Timestamp: '2016-07-13T23:13:00Z',
          },
          {
            Bounces: 0,
            Complaints: 0,
            DeliveryAttempts: 1,
            Rejects: 0,
            Timestamp: '2016-07-13T21:13:00Z',
          },
        ],
      },
    ],
  },
)

export type GetSendStatisticsResponse = Static<typeof GetSendStatisticsResponseSchema>

export const TemplateSchema = Type.Object(
  {
    TemplateName: Type.Intersect([
      TemplateNameSchema,
      Type.Any({
        description:
          'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
      }),
    ]),
    SubjectPart: Type.Optional(
      Type.Intersect([
        SubjectPartSchema,
        Type.Any({ description: 'The subject line of the email.' }),
      ]),
    ),
    TextPart: Type.Optional(
      Type.Intersect([
        TextPartSchema,
        Type.Any({
          description:
            'The email body that will be visible to recipients whose email clients do not display HTML.',
        }),
      ]),
    ),
    HtmlPart: Type.Optional(
      Type.Intersect([HtmlPartSchema, Type.Any({ description: 'The HTML body of the email.' })]),
    ),
  },
  {
    ref: 'Template',
    description:
      'The content of the email, composed of a subject line, an HTML part, and a text-only part.',
  },
)

export type Template = Static<typeof TemplateSchema>

export const GetTemplateResponseSchema = Type.Object(
  { Template: Type.Optional(TemplateSchema) },
  { ref: 'GetTemplateResponse' },
)

export type GetTemplateResponse = Static<typeof GetTemplateResponseSchema>

export const TemplateDoesNotExistExceptionSchema = Type.Any({
  ref: 'TemplateDoesNotExistException',
})

export type TemplateDoesNotExistException = Static<typeof TemplateDoesNotExistExceptionSchema>

export const ConfigurationSetsSchema = Type.Array(ConfigurationSetSchema, {
  ref: 'ConfigurationSets',
})

export type ConfigurationSets = Static<typeof ConfigurationSetsSchema>

export const NextTokenSchema = Type.String({ ref: 'NextToken' })

export type NextToken = Static<typeof NextTokenSchema>

export const ListConfigurationSetsResponseSchema = Type.Object(
  {
    ConfigurationSets: Type.Optional(
      Type.Intersect([
        ConfigurationSetsSchema,
        Type.Any({ description: 'A list of configuration sets.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token indicating that there are additional configuration sets available to be listed. Pass this token to successive calls of <code>ListConfigurationSets</code>. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ListConfigurationSetsResponse',
    description:
      'A list of configuration sets associated with your AWS account. Configuration sets enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.',
  },
)

export type ListConfigurationSetsResponse = Static<typeof ListConfigurationSetsResponseSchema>

export const CustomVerificationEmailTemplateSchema = Type.Object(
  {
    TemplateName: Type.Optional(
      Type.Intersect([
        TemplateNameSchema,
        Type.Any({ description: 'The name of the custom verification email template.' }),
      ]),
    ),
    FromEmailAddress: Type.Optional(
      Type.Intersect([
        FromAddressSchema,
        Type.Any({
          description: 'The email address that the custom verification email is sent from.',
        }),
      ]),
    ),
    TemplateSubject: Type.Optional(
      Type.Intersect([
        SubjectSchema,
        Type.Any({ description: 'The subject line of the custom verification email.' }),
      ]),
    ),
    SuccessRedirectionURL: Type.Optional(
      Type.Intersect([
        SuccessRedirectionURLSchema,
        Type.Any({
          description:
            'The URL that the recipient of the verification email is sent to if his or her address is successfully verified.',
        }),
      ]),
    ),
    FailureRedirectionURL: Type.Optional(
      Type.Intersect([
        FailureRedirectionURLSchema,
        Type.Any({
          description:
            'The URL that the recipient of the verification email is sent to if his or her address is not successfully verified.',
        }),
      ]),
    ),
  },
  {
    ref: 'CustomVerificationEmailTemplate',
    description: 'Contains information about a custom verification email template.',
  },
)

export type CustomVerificationEmailTemplate = Static<typeof CustomVerificationEmailTemplateSchema>

export const CustomVerificationEmailTemplatesSchema = Type.Array(
  CustomVerificationEmailTemplateSchema,
  { ref: 'CustomVerificationEmailTemplates' },
)

export type CustomVerificationEmailTemplates = Static<typeof CustomVerificationEmailTemplatesSchema>

export const ListCustomVerificationEmailTemplatesResponseSchema = Type.Object(
  {
    CustomVerificationEmailTemplates: Type.Optional(
      Type.Intersect([
        CustomVerificationEmailTemplatesSchema,
        Type.Any({
          description:
            'A list of the custom verification email templates that exist in your account.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token indicating that there are additional custom verification email templates available to be listed. Pass this token to a subsequent call to <code>ListTemplates</code> to retrieve the next 50 custom verification email templates.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListCustomVerificationEmailTemplatesResponse',
    description: 'A paginated list of custom verification email templates.',
  },
)

export type ListCustomVerificationEmailTemplatesResponse = Static<
  typeof ListCustomVerificationEmailTemplatesResponseSchema
>

export const IdentityListSchema = Type.Array(IdentitySchema, { ref: 'IdentityList' })

export type IdentityList = Static<typeof IdentityListSchema>

export const ListIdentitiesResponseSchema = Type.Object(
  {
    Identities: Type.Intersect([
      IdentityListSchema,
      Type.Any({ description: 'A list of identities.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token used for pagination.' }),
      ]),
    ),
  },
  {
    ref: 'ListIdentitiesResponse',
    description:
      'A list of all identities that you have attempted to verify under your AWS account, regardless of verification status.',
    examples: [{ Identities: ['user@example.com'], NextToken: '' }],
  },
)

export type ListIdentitiesResponse = Static<typeof ListIdentitiesResponseSchema>

export const PolicyNameListSchema = Type.Array(PolicyNameSchema, { ref: 'PolicyNameList' })

export type PolicyNameList = Static<typeof PolicyNameListSchema>

export const ListIdentityPoliciesResponseSchema = Type.Object(
  {
    PolicyNames: Type.Intersect([
      PolicyNameListSchema,
      Type.Any({
        description: 'A list of names of policies that apply to the specified identity.',
      }),
    ]),
  },
  {
    ref: 'ListIdentityPoliciesResponse',
    description: 'A list of names of sending authorization policies that apply to an identity.',
    examples: [{ PolicyNames: ['MyPolicy'] }],
  },
)

export type ListIdentityPoliciesResponse = Static<typeof ListIdentityPoliciesResponseSchema>

export const ReceiptFilterSchema = Type.Object(
  {
    Name: Type.Intersect([
      ReceiptFilterNameSchema,
      Type.Any({
        description:
          '<p>The name of the IP address filter. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Start and end with a letter or number.</p> </li> <li> <p>Contain less than 64 characters.</p> </li> </ul>',
      }),
    ]),
    IpFilter: Type.Intersect([
      ReceiptIpFilterSchema,
      Type.Any({
        description:
          'A structure that provides the IP addresses to block or allow, and whether to block or allow incoming mail from them.',
      }),
    ]),
  },
  {
    ref: 'ReceiptFilter',
    description:
      '<p>A receipt IP address filter enables you to specify whether to accept or reject mail originating from an IP address or range of IP addresses.</p> <p>For information about setting up IP address filters, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-ip-filters.html">Amazon SES Developer Guide</a>.</p>',
  },
)

export type ReceiptFilter = Static<typeof ReceiptFilterSchema>

export const ReceiptFilterListSchema = Type.Array(ReceiptFilterSchema, { ref: 'ReceiptFilterList' })

export type ReceiptFilterList = Static<typeof ReceiptFilterListSchema>

export const ListReceiptFiltersResponseSchema = Type.Object(
  {
    Filters: Type.Optional(
      Type.Intersect([
        ReceiptFilterListSchema,
        Type.Any({
          description:
            'A list of IP address filter data structures, which each consist of a name, an IP address range, and whether to allow or block mail from it.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListReceiptFiltersResponse',
    description: 'A list of IP address filters that exist under your AWS account.',
    examples: [
      { Filters: [{ IpFilter: { Cidr: '1.2.3.4/24', Policy: 'Block' }, Name: 'MyFilter' }] },
    ],
  },
)

export type ListReceiptFiltersResponse = Static<typeof ListReceiptFiltersResponseSchema>

export const ReceiptRuleSetsListsSchema = Type.Array(ReceiptRuleSetMetadataSchema, {
  ref: 'ReceiptRuleSetsLists',
})

export type ReceiptRuleSetsLists = Static<typeof ReceiptRuleSetsListsSchema>

export const ListReceiptRuleSetsResponseSchema = Type.Object(
  {
    RuleSets: Type.Optional(
      Type.Intersect([
        ReceiptRuleSetsListsSchema,
        Type.Any({
          description:
            'The metadata for the currently active receipt rule set. The metadata consists of the rule set name and the timestamp of when the rule set was created.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token indicating that there are additional receipt rule sets available to be listed. Pass this token to successive calls of <code>ListReceiptRuleSets</code> to retrieve up to 100 receipt rule sets at a time.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListReceiptRuleSetsResponse',
    description: 'A list of receipt rule sets that exist under your AWS account.',
    examples: [
      {
        NextToken: '',
        RuleSets: [{ CreatedTimestamp: '2016-07-15T16:25:59.607Z', Name: 'MyRuleSet' }],
      },
    ],
  },
)

export type ListReceiptRuleSetsResponse = Static<typeof ListReceiptRuleSetsResponseSchema>

export const TemplateMetadataSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([TemplateNameSchema, Type.Any({ description: 'The name of the template.' })]),
    ),
    CreatedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time and date the template was created.' }),
      ]),
    ),
  },
  { ref: 'TemplateMetadata', description: 'Contains information about an email template.' },
)

export type TemplateMetadata = Static<typeof TemplateMetadataSchema>

export const TemplateMetadataListSchema = Type.Array(TemplateMetadataSchema, {
  ref: 'TemplateMetadataList',
})

export type TemplateMetadataList = Static<typeof TemplateMetadataListSchema>

export const ListTemplatesResponseSchema = Type.Object(
  {
    TemplatesMetadata: Type.Optional(
      Type.Intersect([
        TemplateMetadataListSchema,
        Type.Any({
          description:
            'An array the contains the name and creation time stamp for each template in your Amazon SES account.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token indicating that there are additional email templates available to be listed. Pass this token to a subsequent call to <code>ListTemplates</code> to retrieve the next 50 email templates.',
        }),
      ]),
    ),
  },
  { ref: 'ListTemplatesResponse' },
)

export type ListTemplatesResponse = Static<typeof ListTemplatesResponseSchema>

export const AddressListSchema = Type.Array(AddressSchema, { ref: 'AddressList' })

export type AddressList = Static<typeof AddressListSchema>

export const ListVerifiedEmailAddressesResponseSchema = Type.Object(
  {
    VerifiedEmailAddresses: Type.Optional(
      Type.Intersect([
        AddressListSchema,
        Type.Any({ description: 'A list of email addresses that have been verified.' }),
      ]),
    ),
  },
  {
    ref: 'ListVerifiedEmailAddressesResponse',
    description:
      'A list of email addresses that you have verified with Amazon SES under your AWS account.',
    examples: [{ VerifiedEmailAddresses: ['user1@example.com', 'user2@example.com'] }],
  },
)

export type ListVerifiedEmailAddressesResponse = Static<
  typeof ListVerifiedEmailAddressesResponseSchema
>

export const PutConfigurationSetDeliveryOptionsResponseSchema = Type.Object(
  {},
  {
    ref: 'PutConfigurationSetDeliveryOptionsResponse',
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export type PutConfigurationSetDeliveryOptionsResponse = Static<
  typeof PutConfigurationSetDeliveryOptionsResponseSchema
>

export const InvalidDeliveryOptionsExceptionSchema = Type.Any({
  ref: 'InvalidDeliveryOptionsException',
})

export type InvalidDeliveryOptionsException = Static<typeof InvalidDeliveryOptionsExceptionSchema>

export const PutIdentityPolicyResponseSchema = Type.Object(
  {},
  {
    ref: 'PutIdentityPolicyResponse',
    description: 'An empty element returned on a successful request.',
  },
)

export type PutIdentityPolicyResponse = Static<typeof PutIdentityPolicyResponseSchema>

export const InvalidPolicyExceptionSchema = Type.Any({ ref: 'InvalidPolicyException' })

export type InvalidPolicyException = Static<typeof InvalidPolicyExceptionSchema>

export const ReorderReceiptRuleSetResponseSchema = Type.Object(
  {},
  {
    ref: 'ReorderReceiptRuleSetResponse',
    description: 'An empty element returned on a successful request.',
  },
)

export type ReorderReceiptRuleSetResponse = Static<typeof ReorderReceiptRuleSetResponseSchema>

export const MessageIdSchema = Type.String({ ref: 'MessageId' })

export type MessageId = Static<typeof MessageIdSchema>

export const SendBounceResponseSchema = Type.Object(
  {
    MessageId: Type.Optional(
      Type.Intersect([
        MessageIdSchema,
        Type.Any({ description: 'The message ID of the bounce message.' }),
      ]),
    ),
  },
  { ref: 'SendBounceResponse', description: 'Represents a unique message ID.' },
)

export type SendBounceResponse = Static<typeof SendBounceResponseSchema>

export const ReportingMtaSchema = Type.String({ ref: 'ReportingMta' })

export type ReportingMta = Static<typeof ReportingMtaSchema>

export const ArrivalDateSchema = Type.String({ ref: 'ArrivalDate', format: 'date-time' })

export type ArrivalDate = Static<typeof ArrivalDateSchema>

export const ExtensionFieldNameSchema = Type.String({ ref: 'ExtensionFieldName' })

export type ExtensionFieldName = Static<typeof ExtensionFieldNameSchema>

export const ExtensionFieldValueSchema = Type.String({ ref: 'ExtensionFieldValue' })

export type ExtensionFieldValue = Static<typeof ExtensionFieldValueSchema>

export const ExtensionFieldSchema = Type.Object(
  {
    Name: Type.Intersect([
      ExtensionFieldNameSchema,
      Type.Any({
        description:
          'The name of the header to add. Must be between 1 and 50 characters, inclusive, and consist of alphanumeric (a-z, A-Z, 0-9) characters and dashes only.',
      }),
    ]),
    Value: Type.Intersect([
      ExtensionFieldValueSchema,
      Type.Any({
        description:
          'The value of the header to add. Must be less than 2048 characters, and must not contain newline characters ("\\r" or "\\n").',
      }),
    ]),
  },
  {
    ref: 'ExtensionField',
    description:
      '<p>Additional X-headers to include in the Delivery Status Notification (DSN) when an email that Amazon SES receives on your behalf bounces.</p> <p>For information about receiving email through Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email.html">Amazon SES Developer Guide</a>.</p>',
  },
)

export type ExtensionField = Static<typeof ExtensionFieldSchema>

export const ExtensionFieldListSchema = Type.Array(ExtensionFieldSchema, {
  ref: 'ExtensionFieldList',
})

export type ExtensionFieldList = Static<typeof ExtensionFieldListSchema>

export const BounceTypeSchema = Type.Union(
  [
    Type.Literal('DoesNotExist'),
    Type.Literal('MessageTooLarge'),
    Type.Literal('ExceededQuota'),
    Type.Literal('ContentRejected'),
    Type.Literal('Undefined'),
    Type.Literal('TemporaryFailure'),
  ],
  { ref: 'BounceType' },
)

export type BounceType = Static<typeof BounceTypeSchema>

export const DsnActionSchema = Type.Union(
  [
    Type.Literal('failed'),
    Type.Literal('delayed'),
    Type.Literal('delivered'),
    Type.Literal('relayed'),
    Type.Literal('expanded'),
  ],
  { ref: 'DsnAction' },
)

export type DsnAction = Static<typeof DsnActionSchema>

export const RemoteMtaSchema = Type.String({ ref: 'RemoteMta' })

export type RemoteMta = Static<typeof RemoteMtaSchema>

export const DsnStatusSchema = Type.String({ ref: 'DsnStatus' })

export type DsnStatus = Static<typeof DsnStatusSchema>

export const DiagnosticCodeSchema = Type.String({ ref: 'DiagnosticCode' })

export type DiagnosticCode = Static<typeof DiagnosticCodeSchema>

export const LastAttemptDateSchema = Type.String({ ref: 'LastAttemptDate', format: 'date-time' })

export type LastAttemptDate = Static<typeof LastAttemptDateSchema>

export const RecipientDsnFieldsSchema = Type.Object(
  {
    FinalRecipient: Type.Optional(
      Type.Intersect([
        AddressSchema,
        Type.Any({
          description:
            '<p>The email address that the message was ultimately delivered to. This corresponds to the <code>Final-Recipient</code> in the DSN. If not specified, <code>FinalRecipient</code> will be set to the <code>Recipient</code> specified in the <code>BouncedRecipientInfo</code> structure. Either <code>FinalRecipient</code> or the recipient in <code>BouncedRecipientInfo</code> must be a recipient of the original bounced message.</p> <note> <p>Do not prepend the <code>FinalRecipient</code> email address with <code>rfc 822;</code>, as described in <a href="https://tools.ietf.org/html/rfc3798">RFC 3798</a>.</p> </note>',
        }),
      ]),
    ),
    Action: Type.Intersect([
      DsnActionSchema,
      Type.Any({
        description:
          'The action performed by the reporting mail transfer agent (MTA) as a result of its attempt to deliver the message to the recipient address. This is required by <a href="https://tools.ietf.org/html/rfc3464">RFC 3464</a>.',
      }),
    ]),
    RemoteMta: Type.Optional(
      Type.Intersect([
        RemoteMtaSchema,
        Type.Any({
          description:
            'The MTA to which the remote MTA attempted to deliver the message, formatted as specified in <a href="https://tools.ietf.org/html/rfc3464">RFC 3464</a> (<code>mta-name-type; mta-name</code>). This parameter typically applies only to propagating synchronous bounces.',
        }),
      ]),
    ),
    Status: Type.Intersect([
      DsnStatusSchema,
      Type.Any({
        description:
          'The status code that indicates what went wrong. This is required by <a href="https://tools.ietf.org/html/rfc3464">RFC 3464</a>.',
      }),
    ]),
    DiagnosticCode: Type.Optional(
      Type.Intersect([
        DiagnosticCodeSchema,
        Type.Any({
          description:
            'An extended explanation of what went wrong; this is usually an SMTP response. See <a href="https://tools.ietf.org/html/rfc3463">RFC 3463</a> for the correct formatting of this parameter.',
        }),
      ]),
    ),
    LastAttemptDate: Type.Optional(
      Type.Intersect([
        LastAttemptDateSchema,
        Type.Any({
          description:
            'The time the final delivery attempt was made, in <a href="https://www.ietf.org/rfc/rfc0822.txt">RFC 822</a> date-time format.',
        }),
      ]),
    ),
    ExtensionFields: Type.Optional(
      Type.Intersect([
        ExtensionFieldListSchema,
        Type.Any({ description: 'Additional X-headers to include in the DSN.' }),
      ]),
    ),
  },
  {
    ref: 'RecipientDsnFields',
    description:
      '<p>Recipient-related information to include in the Delivery Status Notification (DSN) when an email that Amazon SES receives on your behalf bounces.</p> <p>For information about receiving email through Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email.html">Amazon SES Developer Guide</a>.</p>',
  },
)

export type RecipientDsnFields = Static<typeof RecipientDsnFieldsSchema>

export const BouncedRecipientInfoSchema = Type.Object(
  {
    Recipient: Type.Intersect([
      AddressSchema,
      Type.Any({ description: 'The email address of the recipient of the bounced email.' }),
    ]),
    RecipientArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({
          description:
            'This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to receive email for the recipient of the bounced email. For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.',
        }),
      ]),
    ),
    BounceType: Type.Optional(
      Type.Intersect([
        BounceTypeSchema,
        Type.Any({
          description:
            'The reason for the bounce. You must provide either this parameter or <code>RecipientDsnFields</code>.',
        }),
      ]),
    ),
    RecipientDsnFields: Type.Optional(
      Type.Intersect([
        RecipientDsnFieldsSchema,
        Type.Any({
          description:
            'Recipient-related DSN fields, most of which would normally be filled in automatically when provided with a <code>BounceType</code>. You must provide either this parameter or <code>BounceType</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'BouncedRecipientInfo',
    description:
      '<p>Recipient-related information to include in the Delivery Status Notification (DSN) when an email that Amazon SES receives on your behalf bounces.</p> <p>For information about receiving email through Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email.html">Amazon SES Developer Guide</a>.</p>',
  },
)

export type BouncedRecipientInfo = Static<typeof BouncedRecipientInfoSchema>

export const MessageRejectedSchema = Type.Any({ ref: 'MessageRejected' })

export type MessageRejected = Static<typeof MessageRejectedSchema>

export const BulkEmailStatusSchema = Type.Union(
  [
    Type.Literal('Success'),
    Type.Literal('MessageRejected'),
    Type.Literal('MailFromDomainNotVerified'),
    Type.Literal('ConfigurationSetDoesNotExist'),
    Type.Literal('TemplateDoesNotExist'),
    Type.Literal('AccountSuspended'),
    Type.Literal('AccountThrottled'),
    Type.Literal('AccountDailyQuotaExceeded'),
    Type.Literal('InvalidSendingPoolName'),
    Type.Literal('AccountSendingPaused'),
    Type.Literal('ConfigurationSetSendingPaused'),
    Type.Literal('InvalidParameterValue'),
    Type.Literal('TransientFailure'),
    Type.Literal('Failed'),
  ],
  { ref: 'BulkEmailStatus' },
)

export type BulkEmailStatus = Static<typeof BulkEmailStatusSchema>

export const ErrorSchema = Type.String({ ref: 'Error' })

export type Error = Static<typeof ErrorSchema>

export const BulkEmailDestinationStatusSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        BulkEmailStatusSchema,
        Type.Any({
          description:
            "<p>The status of a message sent using the <code>SendBulkTemplatedEmail</code> operation.</p> <p>Possible values for this parameter include:</p> <ul> <li> <p> <code>Success</code>: Amazon SES accepted the message, and will attempt to deliver it to the recipients.</p> </li> <li> <p> <code>MessageRejected</code>: The message was rejected because it contained a virus.</p> </li> <li> <p> <code>MailFromDomainNotVerified</code>: The sender's email address or domain was not verified.</p> </li> <li> <p> <code>ConfigurationSetDoesNotExist</code>: The configuration set you specified does not exist.</p> </li> <li> <p> <code>TemplateDoesNotExist</code>: The template you specified does not exist.</p> </li> <li> <p> <code>AccountSuspended</code>: Your account has been shut down because of issues related to your email sending practices.</p> </li> <li> <p> <code>AccountThrottled</code>: The number of emails you can send has been reduced because your account has exceeded its allocated sending limit.</p> </li> <li> <p> <code>AccountDailyQuotaExceeded</code>: You have reached or exceeded the maximum number of emails you can send from your account in a 24-hour period.</p> </li> <li> <p> <code>InvalidSendingPoolName</code>: The configuration set you specified refers to an IP pool that does not exist.</p> </li> <li> <p> <code>AccountSendingPaused</code>: Email sending for the Amazon SES account was disabled using the <a>UpdateAccountSendingEnabled</a> operation.</p> </li> <li> <p> <code>ConfigurationSetSendingPaused</code>: Email sending for this configuration set was disabled using the <a>UpdateConfigurationSetSendingEnabled</a> operation.</p> </li> <li> <p> <code>InvalidParameterValue</code>: One or more of the parameters you specified when calling this operation was invalid. See the error message for additional information.</p> </li> <li> <p> <code>TransientFailure</code>: Amazon SES was unable to process your request because of a temporary issue.</p> </li> <li> <p> <code>Failed</code>: Amazon SES was unable to process your request. See the error message for additional information.</p> </li> </ul>",
        }),
      ]),
    ),
    Error: Type.Optional(
      Type.Intersect([
        ErrorSchema,
        Type.Any({
          description:
            'A description of an error that prevented a message being sent using the <code>SendBulkTemplatedEmail</code> operation.',
        }),
      ]),
    ),
    MessageId: Type.Optional(
      Type.Intersect([
        MessageIdSchema,
        Type.Any({
          description:
            'The unique message identifier returned from the <code>SendBulkTemplatedEmail</code> operation.',
        }),
      ]),
    ),
  },
  {
    ref: 'BulkEmailDestinationStatus',
    description:
      'An object that contains the response from the <code>SendBulkTemplatedEmail</code> operation.',
  },
)

export type BulkEmailDestinationStatus = Static<typeof BulkEmailDestinationStatusSchema>

export const BulkEmailDestinationStatusListSchema = Type.Array(BulkEmailDestinationStatusSchema, {
  ref: 'BulkEmailDestinationStatusList',
})

export type BulkEmailDestinationStatusList = Static<typeof BulkEmailDestinationStatusListSchema>

export const SendBulkTemplatedEmailResponseSchema = Type.Object(
  {
    Status: Type.Intersect([
      BulkEmailDestinationStatusListSchema,
      Type.Any({
        description:
          'The unique message identifier returned from the <code>SendBulkTemplatedEmail</code> action.',
      }),
    ]),
  },
  { ref: 'SendBulkTemplatedEmailResponse' },
)

export type SendBulkTemplatedEmailResponse = Static<typeof SendBulkTemplatedEmailResponseSchema>

export const MessageTagNameSchema = Type.String({ ref: 'MessageTagName' })

export type MessageTagName = Static<typeof MessageTagNameSchema>

export const MessageTagValueSchema = Type.String({ ref: 'MessageTagValue' })

export type MessageTagValue = Static<typeof MessageTagValueSchema>

export const MessageTagSchema = Type.Object(
  {
    Name: Type.Intersect([
      MessageTagNameSchema,
      Type.Any({
        description:
          '<p>The name of the tag. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Contain less than 256 characters.</p> </li> </ul>',
      }),
    ]),
    Value: Type.Intersect([
      MessageTagValueSchema,
      Type.Any({
        description:
          '<p>The value of the tag. The value must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Contain less than 256 characters.</p> </li> </ul>',
      }),
    ]),
  },
  {
    ref: 'MessageTag',
    description:
      '<p>Contains the name and value of a tag that you can provide to <code>SendEmail</code> or <code>SendRawEmail</code> to apply to an email.</p> <p>Message tags, which you use with configuration sets, enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p>',
  },
)

export type MessageTag = Static<typeof MessageTagSchema>

export const DestinationSchema = Type.Object(
  {
    ToAddresses: Type.Optional(
      Type.Intersect([
        AddressListSchema,
        Type.Any({ description: 'The recipients to place on the To: line of the message.' }),
      ]),
    ),
    CcAddresses: Type.Optional(
      Type.Intersect([
        AddressListSchema,
        Type.Any({ description: 'The recipients to place on the CC: line of the message.' }),
      ]),
    ),
    BccAddresses: Type.Optional(
      Type.Intersect([
        AddressListSchema,
        Type.Any({ description: 'The recipients to place on the BCC: line of the message.' }),
      ]),
    ),
  },
  {
    ref: 'Destination',
    description:
      '<p>Represents the destination of the message, consisting of To:, CC:, and BCC: fields.</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in <a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the <i>local part</i> of a destination email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the <i>domain part</i> of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>.</p> </note>',
  },
)

export type Destination = Static<typeof DestinationSchema>

export const MessageTagListSchema = Type.Array(MessageTagSchema, { ref: 'MessageTagList' })

export type MessageTagList = Static<typeof MessageTagListSchema>

export const TemplateDataSchema = Type.String({ ref: 'TemplateData', maxLength: 262144 })

export type TemplateData = Static<typeof TemplateDataSchema>

export const BulkEmailDestinationSchema = Type.Object(
  {
    Destination: DestinationSchema,
    ReplacementTags: Type.Optional(
      Type.Intersect([
        MessageTagListSchema,
        Type.Any({
          description:
            'A list of tags, in the form of name/value pairs, to apply to an email that you send using <code>SendBulkTemplatedEmail</code>. Tags correspond to characteristics of the email that you define, so that you can publish email sending events.',
        }),
      ]),
    ),
    ReplacementTemplateData: Type.Optional(
      Type.Intersect([
        TemplateDataSchema,
        Type.Any({
          description:
            'A list of replacement values to apply to the template. This parameter is a JSON object, typically consisting of key-value pairs in which the keys correspond to replacement tags in the email template.',
        }),
      ]),
    ),
  },
  {
    ref: 'BulkEmailDestination',
    description:
      'An array that contains one or more Destinations, as well as the tags and replacement data associated with each of those Destinations.',
  },
)

export type BulkEmailDestination = Static<typeof BulkEmailDestinationSchema>

export const MailFromDomainNotVerifiedExceptionSchema = Type.Any({
  ref: 'MailFromDomainNotVerifiedException',
})

export type MailFromDomainNotVerifiedException = Static<
  typeof MailFromDomainNotVerifiedExceptionSchema
>

export const ConfigurationSetSendingPausedExceptionSchema = Type.Any({
  ref: 'ConfigurationSetSendingPausedException',
})

export type ConfigurationSetSendingPausedException = Static<
  typeof ConfigurationSetSendingPausedExceptionSchema
>

export const AccountSendingPausedExceptionSchema = Type.Any({
  ref: 'AccountSendingPausedException',
})

export type AccountSendingPausedException = Static<typeof AccountSendingPausedExceptionSchema>

export const SendCustomVerificationEmailResponseSchema = Type.Object(
  {
    MessageId: Type.Optional(
      Type.Intersect([
        MessageIdSchema,
        Type.Any({
          description:
            'The unique message identifier returned from the <code>SendCustomVerificationEmail</code> operation.',
        }),
      ]),
    ),
  },
  {
    ref: 'SendCustomVerificationEmailResponse',
    description: 'The response received when attempting to send the custom verification email.',
  },
)

export type SendCustomVerificationEmailResponse = Static<
  typeof SendCustomVerificationEmailResponseSchema
>

export const ProductionAccessNotGrantedExceptionSchema = Type.Any({
  ref: 'ProductionAccessNotGrantedException',
})

export type ProductionAccessNotGrantedException = Static<
  typeof ProductionAccessNotGrantedExceptionSchema
>

export const SendEmailResponseSchema = Type.Object(
  {
    MessageId: Type.Intersect([
      MessageIdSchema,
      Type.Any({
        description:
          'The unique message identifier returned from the <code>SendEmail</code> action. ',
      }),
    ]),
  },
  {
    ref: 'SendEmailResponse',
    description: 'Represents a unique message ID.',
    examples: [{ MessageId: 'EXAMPLE78603177f-7a5433e7-8edb-42ae-af10-f0181f34d6ee-000000' }],
  },
)

export type SendEmailResponse = Static<typeof SendEmailResponseSchema>

export const MessageDataSchema = Type.String({ ref: 'MessageData' })

export type MessageData = Static<typeof MessageDataSchema>

export const CharsetSchema = Type.String({ ref: 'Charset' })

export type Charset = Static<typeof CharsetSchema>

export const ContentSchema = Type.Object(
  {
    Data: Type.Intersect([
      MessageDataSchema,
      Type.Any({ description: 'The textual data of the content.' }),
    ]),
    Charset: Type.Optional(
      Type.Intersect([
        CharsetSchema,
        Type.Any({ description: 'The character set of the content.' }),
      ]),
    ),
  },
  {
    ref: 'Content',
    description:
      '<p>Represents textual data, plus an optional character set specification.</p> <p>By default, the text must be 7-bit ASCII, due to the constraints of the SMTP protocol. If the text must contain any other characters, then you must also specify a character set. Examples include UTF-8, ISO-8859-1, and Shift_JIS.</p>',
  },
)

export type Content = Static<typeof ContentSchema>

export const BodySchema = Type.Object(
  {
    Text: Type.Optional(
      Type.Intersect([
        ContentSchema,
        Type.Any({
          description:
            'The content of the message, in text format. Use this for text-based email clients, or clients on high-latency networks (such as mobile devices).',
        }),
      ]),
    ),
    Html: Type.Optional(
      Type.Intersect([
        ContentSchema,
        Type.Any({
          description:
            'The content of the message, in HTML format. Use this for email clients that can process HTML. You can include clickable links, formatted text, and much more in an HTML message.',
        }),
      ]),
    ),
  },
  {
    ref: 'Body',
    description:
      'Represents the body of the message. You can specify text, HTML, or both. If you use both, then the message should display correctly in the widest variety of email clients.',
  },
)

export type Body = Static<typeof BodySchema>

export const SendRawEmailResponseSchema = Type.Object(
  {
    MessageId: Type.Intersect([
      MessageIdSchema,
      Type.Any({
        description:
          'The unique message identifier returned from the <code>SendRawEmail</code> action. ',
      }),
    ]),
  },
  {
    ref: 'SendRawEmailResponse',
    description: 'Represents a unique message ID.',
    examples: [{ MessageId: 'EXAMPLEf3f73d99b-c63fb06f-d263-41f8-a0fb-d0dc67d56c07-000000' }],
  },
)

export type SendRawEmailResponse = Static<typeof SendRawEmailResponseSchema>

export const RawMessageDataSchema = Type.String({ ref: 'RawMessageData' })

export type RawMessageData = Static<typeof RawMessageDataSchema>

export const SendTemplatedEmailResponseSchema = Type.Object(
  {
    MessageId: Type.Intersect([
      MessageIdSchema,
      Type.Any({
        description:
          'The unique message identifier returned from the <code>SendTemplatedEmail</code> action. ',
      }),
    ]),
  },
  { ref: 'SendTemplatedEmailResponse' },
)

export type SendTemplatedEmailResponse = Static<typeof SendTemplatedEmailResponseSchema>

export const SetActiveReceiptRuleSetResponseSchema = Type.Object(
  {},
  {
    ref: 'SetActiveReceiptRuleSetResponse',
    description: 'An empty element returned on a successful request.',
  },
)

export type SetActiveReceiptRuleSetResponse = Static<typeof SetActiveReceiptRuleSetResponseSchema>

export const SetIdentityDkimEnabledResponseSchema = Type.Object(
  {},
  {
    ref: 'SetIdentityDkimEnabledResponse',
    description: 'An empty element returned on a successful request.',
  },
)

export type SetIdentityDkimEnabledResponse = Static<typeof SetIdentityDkimEnabledResponseSchema>

export const SetIdentityFeedbackForwardingEnabledResponseSchema = Type.Object(
  {},
  {
    ref: 'SetIdentityFeedbackForwardingEnabledResponse',
    description: 'An empty element returned on a successful request.',
  },
)

export type SetIdentityFeedbackForwardingEnabledResponse = Static<
  typeof SetIdentityFeedbackForwardingEnabledResponseSchema
>

export const SetIdentityHeadersInNotificationsEnabledResponseSchema = Type.Object(
  {},
  {
    ref: 'SetIdentityHeadersInNotificationsEnabledResponse',
    description: 'An empty element returned on a successful request.',
  },
)

export type SetIdentityHeadersInNotificationsEnabledResponse = Static<
  typeof SetIdentityHeadersInNotificationsEnabledResponseSchema
>

export const SetIdentityMailFromDomainResponseSchema = Type.Object(
  {},
  {
    ref: 'SetIdentityMailFromDomainResponse',
    description: 'An empty element returned on a successful request.',
  },
)

export type SetIdentityMailFromDomainResponse = Static<
  typeof SetIdentityMailFromDomainResponseSchema
>

export const SetIdentityNotificationTopicResponseSchema = Type.Object(
  {},
  {
    ref: 'SetIdentityNotificationTopicResponse',
    description: 'An empty element returned on a successful request.',
  },
)

export type SetIdentityNotificationTopicResponse = Static<
  typeof SetIdentityNotificationTopicResponseSchema
>

export const SetReceiptRulePositionResponseSchema = Type.Object(
  {},
  {
    ref: 'SetReceiptRulePositionResponse',
    description: 'An empty element returned on a successful request.',
  },
)

export type SetReceiptRulePositionResponse = Static<typeof SetReceiptRulePositionResponseSchema>

export const RenderedTemplateSchema = Type.String({ ref: 'RenderedTemplate' })

export type RenderedTemplate = Static<typeof RenderedTemplateSchema>

export const TestRenderTemplateResponseSchema = Type.Object(
  {
    RenderedTemplate: Type.Optional(
      Type.Intersect([
        RenderedTemplateSchema,
        Type.Any({
          description:
            'The complete MIME message rendered by applying the data in the TemplateData parameter to the template specified in the TemplateName parameter.',
        }),
      ]),
    ),
  },
  { ref: 'TestRenderTemplateResponse' },
)

export type TestRenderTemplateResponse = Static<typeof TestRenderTemplateResponseSchema>

export const InvalidRenderingParameterExceptionSchema = Type.Any({
  ref: 'InvalidRenderingParameterException',
})

export type InvalidRenderingParameterException = Static<
  typeof InvalidRenderingParameterExceptionSchema
>

export const MissingRenderingAttributeExceptionSchema = Type.Any({
  ref: 'MissingRenderingAttributeException',
})

export type MissingRenderingAttributeException = Static<
  typeof MissingRenderingAttributeExceptionSchema
>

export const UpdateConfigurationSetEventDestinationResponseSchema = Type.Object(
  {},
  {
    ref: 'UpdateConfigurationSetEventDestinationResponse',
    description: 'An empty element returned on a successful request.',
  },
)

export type UpdateConfigurationSetEventDestinationResponse = Static<
  typeof UpdateConfigurationSetEventDestinationResponseSchema
>

export const UpdateConfigurationSetTrackingOptionsResponseSchema = Type.Object(
  {},
  {
    ref: 'UpdateConfigurationSetTrackingOptionsResponse',
    description: 'An empty element returned on a successful request.',
  },
)

export type UpdateConfigurationSetTrackingOptionsResponse = Static<
  typeof UpdateConfigurationSetTrackingOptionsResponseSchema
>

export const UpdateReceiptRuleResponseSchema = Type.Object(
  {},
  {
    ref: 'UpdateReceiptRuleResponse',
    description: 'An empty element returned on a successful request.',
  },
)

export type UpdateReceiptRuleResponse = Static<typeof UpdateReceiptRuleResponseSchema>

export const UpdateTemplateResponseSchema = Type.Object({}, { ref: 'UpdateTemplateResponse' })

export type UpdateTemplateResponse = Static<typeof UpdateTemplateResponseSchema>

export const VerifyDomainDkimResponseSchema = Type.Object(
  {
    DkimTokens: Type.Intersect([
      VerificationTokenListSchema,
      Type.Any({
        description:
          '<p>A set of character strings that represent the domain\'s identity. If the identity is an email address, the tokens represent the domain of that address.</p> <p>Using these tokens, you need to create DNS CNAME records that point to DKIM public keys that are hosted by Amazon SES. Amazon Web Services eventually detects that you\'ve updated your DNS records. This detection process might take up to 72 hours. After successful detection, Amazon SES is able to DKIM-sign email originating from that domain. (This only applies to domain identities, not email address identities.)</p> <p>For more information about creating DNS records using DKIM tokens, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Amazon SES Developer Guide</a>.</p>',
      }),
    ]),
  },
  {
    ref: 'VerifyDomainDkimResponse',
    description:
      'Returns CNAME records that you must publish to the DNS server of your domain to set up Easy DKIM with Amazon SES.',
    examples: [
      {
        DkimTokens: [
          'EXAMPLEq76owjnks3lnluwg65scbemvw',
          'EXAMPLEi3dnsj67hstzaj673klariwx2',
          'EXAMPLEwfbtcukvimehexktmdtaz6naj',
        ],
      },
    ],
  },
)

export type VerifyDomainDkimResponse = Static<typeof VerifyDomainDkimResponseSchema>

export const VerifyDomainIdentityResponseSchema = Type.Object(
  {
    VerificationToken: Type.Intersect([
      VerificationTokenSchema,
      Type.Any({
        description:
          '<p>A TXT record that you must place in the DNS settings of the domain to complete domain verification with Amazon SES.</p> <p>As Amazon SES searches for the TXT record, the domain\'s verification status is "Pending". When Amazon SES detects the record, the domain\'s verification status changes to "Success". If Amazon SES is unable to detect the record within 72 hours, the domain\'s verification status changes to "Failed." In that case, if you still want to verify the domain, you must restart the verification process from the beginning.</p>',
      }),
    ]),
  },
  {
    ref: 'VerifyDomainIdentityResponse',
    description:
      'Returns a TXT record that you must publish to the DNS server of your domain to complete domain verification with Amazon SES.',
    examples: [{ VerificationToken: 'eoEmxw+YaYhb3h3iVJHuXMJXqeu1q1/wwmvjuEXAMPLE' }],
  },
)

export type VerifyDomainIdentityResponse = Static<typeof VerifyDomainIdentityResponseSchema>

export const VerifyEmailIdentityResponseSchema = Type.Object(
  {},
  {
    ref: 'VerifyEmailIdentityResponse',
    description: 'An empty element returned on a successful request.',
  },
)

export type VerifyEmailIdentityResponse = Static<typeof VerifyEmailIdentityResponseSchema>

export const BouncedRecipientInfoListSchema = Type.Array(BouncedRecipientInfoSchema, {
  ref: 'BouncedRecipientInfoList',
})

export type BouncedRecipientInfoList = Static<typeof BouncedRecipientInfoListSchema>

export const BulkEmailDestinationListSchema = Type.Array(BulkEmailDestinationSchema, {
  ref: 'BulkEmailDestinationList',
})

export type BulkEmailDestinationList = Static<typeof BulkEmailDestinationListSchema>

export const CloneReceiptRuleSetRequestSchema = Type.Object(
  {
    RuleSetName: Type.Intersect([
      ReceiptRuleSetNameSchema,
      Type.Any({
        description:
          '<p>The name of the rule set to create. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Start and end with a letter or number.</p> </li> <li> <p>Contain less than 64 characters.</p> </li> </ul>',
      }),
    ]),
    OriginalRuleSetName: Type.Intersect([
      ReceiptRuleSetNameSchema,
      Type.Any({ description: 'The name of the rule set to clone.' }),
    ]),
  },
  {
    ref: 'CloneReceiptRuleSetRequest',
    description:
      'Represents a request to create a receipt rule set by cloning an existing one. You use receipt rule sets to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  },
)

export type CloneReceiptRuleSetRequest = Static<typeof CloneReceiptRuleSetRequestSchema>

export const ConfigurationSetAttributeListSchema = Type.Array(ConfigurationSetAttributeSchema, {
  ref: 'ConfigurationSetAttributeList',
})

export type ConfigurationSetAttributeList = Static<typeof ConfigurationSetAttributeListSchema>

export const CreateConfigurationSetEventDestinationRequestSchema = Type.Object(
  {
    ConfigurationSetName: Type.Intersect([
      ConfigurationSetNameSchema,
      Type.Any({
        description:
          'The name of the configuration set that the event destination should be associated with.',
      }),
    ]),
    EventDestination: Type.Intersect([
      EventDestinationSchema,
      Type.Any({
        description:
          'An object that describes the AWS service that email sending event information will be published to.',
      }),
    ]),
  },
  {
    ref: 'CreateConfigurationSetEventDestinationRequest',
    description:
      'Represents a request to create a configuration set event destination. A configuration set event destination, which can be either Amazon CloudWatch or Amazon Kinesis Firehose, describes an AWS service in which Amazon SES publishes the email sending events associated with a configuration set. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.',
  },
)

export type CreateConfigurationSetEventDestinationRequest = Static<
  typeof CreateConfigurationSetEventDestinationRequestSchema
>

export const CreateConfigurationSetRequestSchema = Type.Object(
  {
    ConfigurationSet: Type.Intersect([
      ConfigurationSetSchema,
      Type.Any({
        description: 'A data structure that contains the name of the configuration set.',
      }),
    ]),
  },
  {
    ref: 'CreateConfigurationSetRequest',
    description:
      'Represents a request to create a configuration set. Configuration sets enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.',
  },
)

export type CreateConfigurationSetRequest = Static<typeof CreateConfigurationSetRequestSchema>

export const CreateConfigurationSetTrackingOptionsRequestSchema = Type.Object(
  {
    ConfigurationSetName: Type.Intersect([
      ConfigurationSetNameSchema,
      Type.Any({
        description:
          'The name of the configuration set that the tracking options should be associated with.',
      }),
    ]),
    TrackingOptions: TrackingOptionsSchema,
  },
  {
    ref: 'CreateConfigurationSetTrackingOptionsRequest',
    description:
      'Represents a request to create an open and click tracking option object in a configuration set. ',
  },
)

export type CreateConfigurationSetTrackingOptionsRequest = Static<
  typeof CreateConfigurationSetTrackingOptionsRequestSchema
>

export const CreateCustomVerificationEmailTemplateRequestSchema = Type.Object(
  {
    TemplateName: Type.Intersect([
      TemplateNameSchema,
      Type.Any({ description: 'The name of the custom verification email template.' }),
    ]),
    FromEmailAddress: Type.Intersect([
      FromAddressSchema,
      Type.Any({
        description: 'The email address that the custom verification email is sent from.',
      }),
    ]),
    TemplateSubject: Type.Intersect([
      SubjectSchema,
      Type.Any({ description: 'The subject line of the custom verification email.' }),
    ]),
    TemplateContent: Type.Intersect([
      TemplateContentSchema,
      Type.Any({
        description:
          'The content of the custom verification email. The total size of the email must be less than 10 MB. The message body may contain HTML, with some limitations. For more information, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/custom-verification-emails.html#custom-verification-emails-faq">Custom Verification Email Frequently Asked Questions</a> in the <i>Amazon SES Developer Guide</i>.',
      }),
    ]),
    SuccessRedirectionURL: Type.Intersect([
      SuccessRedirectionURLSchema,
      Type.Any({
        description:
          'The URL that the recipient of the verification email is sent to if his or her address is successfully verified.',
      }),
    ]),
    FailureRedirectionURL: Type.Intersect([
      FailureRedirectionURLSchema,
      Type.Any({
        description:
          'The URL that the recipient of the verification email is sent to if his or her address is not successfully verified.',
      }),
    ]),
  },
  {
    ref: 'CreateCustomVerificationEmailTemplateRequest',
    description: 'Represents a request to create a custom verification email template.',
  },
)

export type CreateCustomVerificationEmailTemplateRequest = Static<
  typeof CreateCustomVerificationEmailTemplateRequestSchema
>

export const CreateReceiptFilterRequestSchema = Type.Object(
  {
    Filter: Type.Intersect([
      ReceiptFilterSchema,
      Type.Any({
        description:
          'A data structure that describes the IP address filter to create, which consists of a name, an IP address range, and whether to allow or block mail from it.',
      }),
    ]),
  },
  {
    ref: 'CreateReceiptFilterRequest',
    description:
      'Represents a request to create a new IP address filter. You use IP address filters when you receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  },
)

export type CreateReceiptFilterRequest = Static<typeof CreateReceiptFilterRequestSchema>

export const CreateReceiptRuleRequestSchema = Type.Object(
  {
    RuleSetName: Type.Intersect([
      ReceiptRuleSetNameSchema,
      Type.Any({ description: 'The name of the rule set that the receipt rule will be added to.' }),
    ]),
    After: Type.Optional(
      Type.Intersect([
        ReceiptRuleNameSchema,
        Type.Any({
          description:
            'The name of an existing rule after which the new rule will be placed. If this parameter is null, the new rule will be inserted at the beginning of the rule list.',
        }),
      ]),
    ),
    Rule: Type.Intersect([
      ReceiptRuleSchema,
      Type.Any({
        description:
          "A data structure that contains the specified rule's name, actions, recipients, domains, enabled status, scan status, and TLS policy.",
      }),
    ]),
  },
  {
    ref: 'CreateReceiptRuleRequest',
    description:
      'Represents a request to create a receipt rule. You use receipt rules to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  },
)

export type CreateReceiptRuleRequest = Static<typeof CreateReceiptRuleRequestSchema>

export const CreateReceiptRuleSetRequestSchema = Type.Object(
  {
    RuleSetName: Type.Intersect([
      ReceiptRuleSetNameSchema,
      Type.Any({
        description:
          '<p>The name of the rule set to create. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Start and end with a letter or number.</p> </li> <li> <p>Contain less than 64 characters.</p> </li> </ul>',
      }),
    ]),
  },
  {
    ref: 'CreateReceiptRuleSetRequest',
    description:
      'Represents a request to create an empty receipt rule set. You use receipt rule sets to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  },
)

export type CreateReceiptRuleSetRequest = Static<typeof CreateReceiptRuleSetRequestSchema>

export const CreateTemplateRequestSchema = Type.Object(
  {
    Template: Type.Intersect([
      TemplateSchema,
      Type.Any({
        description:
          'The content of the email, composed of a subject line, an HTML part, and a text-only part.',
      }),
    ]),
  },
  {
    ref: 'CreateTemplateRequest',
    description:
      'Represents a request to create an email template. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.',
  },
)

export type CreateTemplateRequest = Static<typeof CreateTemplateRequestSchema>

export const DeleteConfigurationSetEventDestinationRequestSchema = Type.Object(
  {
    ConfigurationSetName: Type.Intersect([
      ConfigurationSetNameSchema,
      Type.Any({
        description:
          'The name of the configuration set from which to delete the event destination.',
      }),
    ]),
    EventDestinationName: Type.Intersect([
      EventDestinationNameSchema,
      Type.Any({ description: 'The name of the event destination to delete.' }),
    ]),
  },
  {
    ref: 'DeleteConfigurationSetEventDestinationRequest',
    description:
      'Represents a request to delete a configuration set event destination. Configuration set event destinations are associated with configuration sets, which enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.',
  },
)

export type DeleteConfigurationSetEventDestinationRequest = Static<
  typeof DeleteConfigurationSetEventDestinationRequestSchema
>

export const DeleteConfigurationSetRequestSchema = Type.Object(
  {
    ConfigurationSetName: Type.Intersect([
      ConfigurationSetNameSchema,
      Type.Any({ description: 'The name of the configuration set to delete.' }),
    ]),
  },
  {
    ref: 'DeleteConfigurationSetRequest',
    description:
      'Represents a request to delete a configuration set. Configuration sets enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.',
  },
)

export type DeleteConfigurationSetRequest = Static<typeof DeleteConfigurationSetRequestSchema>

export const DeleteConfigurationSetTrackingOptionsRequestSchema = Type.Object(
  {
    ConfigurationSetName: Type.Intersect([
      ConfigurationSetNameSchema,
      Type.Any({
        description:
          'The name of the configuration set from which you want to delete the tracking options.',
      }),
    ]),
  },
  {
    ref: 'DeleteConfigurationSetTrackingOptionsRequest',
    description:
      'Represents a request to delete open and click tracking options in a configuration set. ',
  },
)

export type DeleteConfigurationSetTrackingOptionsRequest = Static<
  typeof DeleteConfigurationSetTrackingOptionsRequestSchema
>

export const DeleteCustomVerificationEmailTemplateRequestSchema = Type.Object(
  {
    TemplateName: Type.Intersect([
      TemplateNameSchema,
      Type.Any({
        description: 'The name of the custom verification email template that you want to delete.',
      }),
    ]),
  },
  {
    ref: 'DeleteCustomVerificationEmailTemplateRequest',
    description: 'Represents a request to delete an existing custom verification email template.',
  },
)

export type DeleteCustomVerificationEmailTemplateRequest = Static<
  typeof DeleteCustomVerificationEmailTemplateRequestSchema
>

export const DeleteIdentityPolicyRequestSchema = Type.Object(
  {
    Identity: Type.Intersect([
      IdentitySchema,
      Type.Any({
        description:
          '<p>The identity that is associated with the policy that you want to delete. You can specify the identity by using its name or by using its Amazon Resource Name (ARN). Examples: <code>user@example.com</code>, <code>example.com</code>, <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>.</p> <p>To successfully call this API, you must own the identity.</p>',
      }),
    ]),
    PolicyName: Type.Intersect([
      PolicyNameSchema,
      Type.Any({ description: 'The name of the policy to be deleted.' }),
    ]),
  },
  {
    ref: 'DeleteIdentityPolicyRequest',
    description:
      'Represents a request to delete a sending authorization policy for an identity. Sending authorization is an Amazon SES feature that enables you to authorize other senders to use your identities. For information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.',
  },
)

export type DeleteIdentityPolicyRequest = Static<typeof DeleteIdentityPolicyRequestSchema>

export const DeleteIdentityRequestSchema = Type.Object(
  {
    Identity: Type.Intersect([
      IdentitySchema,
      Type.Any({
        description: 'The identity to be removed from the list of identities for the AWS Account.',
      }),
    ]),
  },
  {
    ref: 'DeleteIdentityRequest',
    description:
      'Represents a request to delete one of your Amazon SES identities (an email address or domain).',
  },
)

export type DeleteIdentityRequest = Static<typeof DeleteIdentityRequestSchema>

export const DeleteReceiptFilterRequestSchema = Type.Object(
  {
    FilterName: Type.Intersect([
      ReceiptFilterNameSchema,
      Type.Any({ description: 'The name of the IP address filter to delete.' }),
    ]),
  },
  {
    ref: 'DeleteReceiptFilterRequest',
    description:
      'Represents a request to delete an IP address filter. You use IP address filters when you receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  },
)

export type DeleteReceiptFilterRequest = Static<typeof DeleteReceiptFilterRequestSchema>

export const DeleteReceiptRuleRequestSchema = Type.Object(
  {
    RuleSetName: Type.Intersect([
      ReceiptRuleSetNameSchema,
      Type.Any({
        description: 'The name of the receipt rule set that contains the receipt rule to delete.',
      }),
    ]),
    RuleName: Type.Intersect([
      ReceiptRuleNameSchema,
      Type.Any({ description: 'The name of the receipt rule to delete.' }),
    ]),
  },
  {
    ref: 'DeleteReceiptRuleRequest',
    description:
      'Represents a request to delete a receipt rule. You use receipt rules to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  },
)

export type DeleteReceiptRuleRequest = Static<typeof DeleteReceiptRuleRequestSchema>

export const DeleteReceiptRuleSetRequestSchema = Type.Object(
  {
    RuleSetName: Type.Intersect([
      ReceiptRuleSetNameSchema,
      Type.Any({ description: 'The name of the receipt rule set to delete.' }),
    ]),
  },
  {
    ref: 'DeleteReceiptRuleSetRequest',
    description:
      'Represents a request to delete a receipt rule set and all of the receipt rules it contains. You use receipt rule sets to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  },
)

export type DeleteReceiptRuleSetRequest = Static<typeof DeleteReceiptRuleSetRequestSchema>

export const DeleteTemplateRequestSchema = Type.Object(
  {
    TemplateName: Type.Intersect([
      TemplateNameSchema,
      Type.Any({ description: 'The name of the template to be deleted.' }),
    ]),
  },
  {
    ref: 'DeleteTemplateRequest',
    description:
      'Represents a request to delete an email template. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.',
  },
)

export type DeleteTemplateRequest = Static<typeof DeleteTemplateRequestSchema>

export const DeleteVerifiedEmailAddressRequestSchema = Type.Object(
  {
    EmailAddress: Type.Intersect([
      AddressSchema,
      Type.Any({
        description: 'An email address to be removed from the list of verified addresses.',
      }),
    ]),
  },
  {
    ref: 'DeleteVerifiedEmailAddressRequest',
    description:
      'Represents a request to delete an email address from the list of email addresses you have attempted to verify under your AWS account.',
  },
)

export type DeleteVerifiedEmailAddressRequest = Static<
  typeof DeleteVerifiedEmailAddressRequestSchema
>

export const DescribeActiveReceiptRuleSetRequestSchema = Type.Object(
  {},
  {
    ref: 'DescribeActiveReceiptRuleSetRequest',
    description:
      'Represents a request to return the metadata and receipt rules for the receipt rule set that is currently active. You use receipt rule sets to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  },
)

export type DescribeActiveReceiptRuleSetRequest = Static<
  typeof DescribeActiveReceiptRuleSetRequestSchema
>

export const DescribeConfigurationSetRequestSchema = Type.Object(
  {
    ConfigurationSetName: Type.Intersect([
      ConfigurationSetNameSchema,
      Type.Any({ description: 'The name of the configuration set to describe.' }),
    ]),
    ConfigurationSetAttributeNames: Type.Optional(
      Type.Intersect([
        ConfigurationSetAttributeListSchema,
        Type.Any({ description: 'A list of configuration set attributes to return.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeConfigurationSetRequest',
    description:
      'Represents a request to return the details of a configuration set. Configuration sets enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.',
  },
)

export type DescribeConfigurationSetRequest = Static<typeof DescribeConfigurationSetRequestSchema>

export const DescribeReceiptRuleRequestSchema = Type.Object(
  {
    RuleSetName: Type.Intersect([
      ReceiptRuleSetNameSchema,
      Type.Any({
        description: 'The name of the receipt rule set that the receipt rule belongs to.',
      }),
    ]),
    RuleName: Type.Intersect([
      ReceiptRuleNameSchema,
      Type.Any({ description: 'The name of the receipt rule.' }),
    ]),
  },
  {
    ref: 'DescribeReceiptRuleRequest',
    description:
      'Represents a request to return the details of a receipt rule. You use receipt rules to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  },
)

export type DescribeReceiptRuleRequest = Static<typeof DescribeReceiptRuleRequestSchema>

export const DescribeReceiptRuleSetRequestSchema = Type.Object(
  {
    RuleSetName: Type.Intersect([
      ReceiptRuleSetNameSchema,
      Type.Any({ description: 'The name of the receipt rule set to describe.' }),
    ]),
  },
  {
    ref: 'DescribeReceiptRuleSetRequest',
    description:
      'Represents a request to return the details of a receipt rule set. You use receipt rule sets to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  },
)

export type DescribeReceiptRuleSetRequest = Static<typeof DescribeReceiptRuleSetRequestSchema>

export const DomainSchema = Type.String({ ref: 'Domain' })

export type Domain = Static<typeof DomainSchema>

export const ExplanationSchema = Type.String({ ref: 'Explanation' })

export type Explanation = Static<typeof ExplanationSchema>

export const GetCustomVerificationEmailTemplateRequestSchema = Type.Object(
  {
    TemplateName: Type.Intersect([
      TemplateNameSchema,
      Type.Any({
        description:
          'The name of the custom verification email template that you want to retrieve.',
      }),
    ]),
  },
  {
    ref: 'GetCustomVerificationEmailTemplateRequest',
    description: 'Represents a request to retrieve an existing custom verification email template.',
  },
)

export type GetCustomVerificationEmailTemplateRequest = Static<
  typeof GetCustomVerificationEmailTemplateRequestSchema
>

export const GetIdentityDkimAttributesRequestSchema = Type.Object(
  {
    Identities: Type.Intersect([
      IdentityListSchema,
      Type.Any({
        description:
          'A list of one or more verified identities - email addresses, domains, or both.',
      }),
    ]),
  },
  {
    ref: 'GetIdentityDkimAttributesRequest',
    description:
      'Represents a request for the status of Amazon SES Easy DKIM signing for an identity. For domain identities, this request also returns the DKIM tokens that are required for Easy DKIM signing, and whether Amazon SES successfully verified that these tokens were published. For more information about Easy DKIM, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Amazon SES Developer Guide</a>.',
  },
)

export type GetIdentityDkimAttributesRequest = Static<typeof GetIdentityDkimAttributesRequestSchema>

export const GetIdentityMailFromDomainAttributesRequestSchema = Type.Object(
  {
    Identities: Type.Intersect([
      IdentityListSchema,
      Type.Any({ description: 'A list of one or more identities.' }),
    ]),
  },
  {
    ref: 'GetIdentityMailFromDomainAttributesRequest',
    description:
      'Represents a request to return the Amazon SES custom MAIL FROM attributes for a list of identities. For information about using a custom MAIL FROM domain, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/mail-from.html">Amazon SES Developer Guide</a>.',
  },
)

export type GetIdentityMailFromDomainAttributesRequest = Static<
  typeof GetIdentityMailFromDomainAttributesRequestSchema
>

export const GetIdentityNotificationAttributesRequestSchema = Type.Object(
  {
    Identities: Type.Intersect([
      IdentityListSchema,
      Type.Any({
        description:
          'A list of one or more identities. You can specify an identity by using its name or by using its Amazon Resource Name (ARN). Examples: <code>user@example.com</code>, <code>example.com</code>, <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>.',
      }),
    ]),
  },
  {
    ref: 'GetIdentityNotificationAttributesRequest',
    description:
      'Represents a request to return the notification attributes for a list of identities you verified with Amazon SES. For information about Amazon SES notifications, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/notifications.html">Amazon SES Developer Guide</a>.',
  },
)

export type GetIdentityNotificationAttributesRequest = Static<
  typeof GetIdentityNotificationAttributesRequestSchema
>

export const GetIdentityPoliciesRequestSchema = Type.Object(
  {
    Identity: Type.Intersect([
      IdentitySchema,
      Type.Any({
        description:
          '<p>The identity for which the policies will be retrieved. You can specify an identity by using its name or by using its Amazon Resource Name (ARN). Examples: <code>user@example.com</code>, <code>example.com</code>, <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>.</p> <p>To successfully call this API, you must own the identity.</p>',
      }),
    ]),
    PolicyNames: Type.Intersect([
      PolicyNameListSchema,
      Type.Any({
        description:
          'A list of the names of policies to be retrieved. You can retrieve a maximum of 20 policies at a time. If you do not know the names of the policies that are attached to the identity, you can use <code>ListIdentityPolicies</code>.',
      }),
    ]),
  },
  {
    ref: 'GetIdentityPoliciesRequest',
    description:
      'Represents a request to return the requested sending authorization policies for an identity. Sending authorization is an Amazon SES feature that enables you to authorize other senders to use your identities. For information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.',
  },
)

export type GetIdentityPoliciesRequest = Static<typeof GetIdentityPoliciesRequestSchema>

export const GetIdentityVerificationAttributesRequestSchema = Type.Object(
  {
    Identities: Type.Intersect([
      IdentityListSchema,
      Type.Any({ description: 'A list of identities.' }),
    ]),
  },
  {
    ref: 'GetIdentityVerificationAttributesRequest',
    description:
      'Represents a request to return the Amazon SES verification status of a list of identities. For domain identities, this request also returns the verification token. For information about verifying identities with Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-addresses-and-domains.html">Amazon SES Developer Guide</a>.',
  },
)

export type GetIdentityVerificationAttributesRequest = Static<
  typeof GetIdentityVerificationAttributesRequestSchema
>

export const GetTemplateRequestSchema = Type.Object(
  {
    TemplateName: Type.Intersect([
      TemplateNameSchema,
      Type.Any({ description: 'The name of the template you want to retrieve.' }),
    ]),
  },
  { ref: 'GetTemplateRequest' },
)

export type GetTemplateRequest = Static<typeof GetTemplateRequestSchema>

export const IdentityTypeSchema = Type.Union(
  [Type.Literal('EmailAddress'), Type.Literal('Domain')],
  { ref: 'IdentityType' },
)

export type IdentityType = Static<typeof IdentityTypeSchema>

export const MaxItemsSchema = Type.Integer({ ref: 'MaxItems' })

export type MaxItems = Static<typeof MaxItemsSchema>

export const ListConfigurationSetsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token returned from a previous call to <code>ListConfigurationSets</code> to indicate the position of the configuration set in the configuration set list.',
        }),
      ]),
    ),
    MaxItems: Type.Optional(
      Type.Intersect([
        MaxItemsSchema,
        Type.Any({ description: 'The number of configuration sets to return.' }),
      ]),
    ),
  },
  {
    ref: 'ListConfigurationSetsRequest',
    description:
      'Represents a request to list the configuration sets associated with your AWS account. Configuration sets enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.',
  },
)

export type ListConfigurationSetsRequest = Static<typeof ListConfigurationSetsRequestSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 50 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListCustomVerificationEmailTemplatesRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'An array the contains the name and creation time stamp for each template in your Amazon SES account.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of custom verification email templates to return. This value must be at least 1 and less than or equal to 50. If you do not specify a value, or if you specify a value less than 1 or greater than 50, the operation will return up to 50 results.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListCustomVerificationEmailTemplatesRequest',
    description:
      '<p>Represents a request to list the existing custom verification email templates for your account.</p> <p>For more information about custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/custom-verification-emails.html">Using Custom Verification Email Templates</a> in the <i>Amazon SES Developer Guide</i>.</p>',
  },
)

export type ListCustomVerificationEmailTemplatesRequest = Static<
  typeof ListCustomVerificationEmailTemplatesRequestSchema
>

export const ListIdentitiesRequestSchema = Type.Object(
  {
    IdentityType: Type.Optional(
      Type.Intersect([
        IdentityTypeSchema,
        Type.Any({
          description:
            'The type of the identities to list. Possible values are "EmailAddress" and "Domain". If this parameter is omitted, then all identities will be listed.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token to use for pagination.' }),
      ]),
    ),
    MaxItems: Type.Optional(
      Type.Intersect([
        MaxItemsSchema,
        Type.Any({
          description:
            'The maximum number of identities per page. Possible values are 1-1000 inclusive.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListIdentitiesRequest',
    description:
      'Represents a request to return a list of all identities (email addresses and domains) that you have attempted to verify under your AWS account, regardless of verification status.',
  },
)

export type ListIdentitiesRequest = Static<typeof ListIdentitiesRequestSchema>

export const ListIdentityPoliciesRequestSchema = Type.Object(
  {
    Identity: Type.Intersect([
      IdentitySchema,
      Type.Any({
        description:
          '<p>The identity that is associated with the policy for which the policies will be listed. You can specify an identity by using its name or by using its Amazon Resource Name (ARN). Examples: <code>user@example.com</code>, <code>example.com</code>, <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>.</p> <p>To successfully call this API, you must own the identity.</p>',
      }),
    ]),
  },
  {
    ref: 'ListIdentityPoliciesRequest',
    description:
      'Represents a request to return a list of sending authorization policies that are attached to an identity. Sending authorization is an Amazon SES feature that enables you to authorize other senders to use your identities. For information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.',
  },
)

export type ListIdentityPoliciesRequest = Static<typeof ListIdentityPoliciesRequestSchema>

export const ListReceiptFiltersRequestSchema = Type.Object(
  {},
  {
    ref: 'ListReceiptFiltersRequest',
    description:
      'Represents a request to list the IP address filters that exist under your AWS account. You use IP address filters when you receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  },
)

export type ListReceiptFiltersRequest = Static<typeof ListReceiptFiltersRequestSchema>

export const ListReceiptRuleSetsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token returned from a previous call to <code>ListReceiptRuleSets</code> to indicate the position in the receipt rule set list.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListReceiptRuleSetsRequest',
    description:
      'Represents a request to list the receipt rule sets that exist under your AWS account. You use receipt rule sets to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  },
)

export type ListReceiptRuleSetsRequest = Static<typeof ListReceiptRuleSetsRequestSchema>

export const ListTemplatesRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token returned from a previous call to <code>ListTemplates</code> to indicate the position in the list of email templates.',
        }),
      ]),
    ),
    MaxItems: Type.Optional(
      Type.Intersect([
        MaxItemsSchema,
        Type.Any({
          description:
            'The maximum number of templates to return. This value must be at least 1 and less than or equal to 10. If you do not specify a value, or if you specify a value less than 1 or greater than 10, the operation will return up to 10 results.',
        }),
      ]),
    ),
  },
  { ref: 'ListTemplatesRequest' },
)

export type ListTemplatesRequest = Static<typeof ListTemplatesRequestSchema>

export const MessageSchema = Type.Object(
  {
    Subject: Type.Intersect([
      ContentSchema,
      Type.Any({
        description:
          "The subject of the message: A short summary of the content, which will appear in the recipient's inbox.",
      }),
    ]),
    Body: Type.Intersect([BodySchema, Type.Any({ description: 'The message body.' })]),
  },
  {
    ref: 'Message',
    description: 'Represents the message to be sent, composed of a subject and a body.',
  },
)

export type Message = Static<typeof MessageSchema>

export const MessageDsnSchema = Type.Object(
  {
    ReportingMta: Type.Intersect([
      ReportingMtaSchema,
      Type.Any({
        description:
          'The reporting MTA that attempted to deliver the message, formatted as specified in <a href="https://tools.ietf.org/html/rfc3464">RFC 3464</a> (<code>mta-name-type; mta-name</code>). The default value is <code>dns; inbound-smtp.[region].amazonaws.com</code>.',
      }),
    ]),
    ArrivalDate: Type.Optional(
      Type.Intersect([
        ArrivalDateSchema,
        Type.Any({
          description:
            'When the message was received by the reporting mail transfer agent (MTA), in <a href="https://www.ietf.org/rfc/rfc0822.txt">RFC 822</a> date-time format.',
        }),
      ]),
    ),
    ExtensionFields: Type.Optional(
      Type.Intersect([
        ExtensionFieldListSchema,
        Type.Any({ description: 'Additional X-headers to include in the DSN.' }),
      ]),
    ),
  },
  {
    ref: 'MessageDsn',
    description:
      '<p>Message-related information to include in the Delivery Status Notification (DSN) when an email that Amazon SES receives on your behalf bounces.</p> <p>For information about receiving email through Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email.html">Amazon SES Developer Guide</a>.</p>',
  },
)

export type MessageDsn = Static<typeof MessageDsnSchema>

export const NotificationTypeSchema = Type.Union(
  [Type.Literal('Bounce'), Type.Literal('Complaint'), Type.Literal('Delivery')],
  { ref: 'NotificationType' },
)

export type NotificationType = Static<typeof NotificationTypeSchema>

export const PutConfigurationSetDeliveryOptionsRequestSchema = Type.Object(
  {
    ConfigurationSetName: Type.Intersect([
      ConfigurationSetNameSchema,
      Type.Any({
        description:
          'The name of the configuration set that you want to specify the delivery options for.',
      }),
    ]),
    DeliveryOptions: Type.Optional(
      Type.Intersect([
        DeliveryOptionsSchema,
        Type.Any({
          description:
            'Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS).',
        }),
      ]),
    ),
  },
  {
    ref: 'PutConfigurationSetDeliveryOptionsRequest',
    description: 'A request to modify the delivery options for a configuration set.',
  },
)

export type PutConfigurationSetDeliveryOptionsRequest = Static<
  typeof PutConfigurationSetDeliveryOptionsRequestSchema
>

export const PutIdentityPolicyRequestSchema = Type.Object(
  {
    Identity: Type.Intersect([
      IdentitySchema,
      Type.Any({
        description:
          '<p>The identity that the policy will apply to. You can specify an identity by using its name or by using its Amazon Resource Name (ARN). Examples: <code>user@example.com</code>, <code>example.com</code>, <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>.</p> <p>To successfully call this API, you must own the identity.</p>',
      }),
    ]),
    PolicyName: Type.Intersect([
      PolicyNameSchema,
      Type.Any({
        description:
          '<p>The name of the policy.</p> <p>The policy name cannot exceed 64 characters and can only include alphanumeric characters, dashes, and underscores.</p>',
      }),
    ]),
    Policy: Type.Intersect([
      PolicySchema,
      Type.Any({
        description:
          '<p>The text of the policy in JSON format. The policy cannot exceed 4 KB.</p> <p>For information about the syntax of sending authorization policies, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization-policies.html">Amazon SES Developer Guide</a>. </p>',
      }),
    ]),
  },
  {
    ref: 'PutIdentityPolicyRequest',
    description:
      'Represents a request to add or update a sending authorization policy for an identity. Sending authorization is an Amazon SES feature that enables you to authorize other senders to use your identities. For information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.',
  },
)

export type PutIdentityPolicyRequest = Static<typeof PutIdentityPolicyRequestSchema>

export const RawMessageSchema = Type.Object(
  {
    Data: Type.Intersect([
      RawMessageDataSchema,
      Type.Any({
        description:
          '<p>The raw data of the message. This data needs to base64-encoded if you are accessing Amazon SES directly through the HTTPS interface. If you are accessing Amazon SES using an AWS SDK, the SDK takes care of the base 64-encoding for you. In all cases, the client must ensure that the message format complies with Internet email standards regarding email header fields, MIME types, and MIME encoding.</p> <p>The To:, CC:, and BCC: headers in the raw message can contain a group list.</p> <p>If you are using <code>SendRawEmail</code> with sending authorization, you can include X-headers in the raw message to specify the "Source," "From," and "Return-Path" addresses. For more information, see the documentation for <code>SendRawEmail</code>. </p> <important> <p>Do not include these X-headers in the DKIM signature, because they are removed by Amazon SES before sending the email.</p> </important> <p>For more information, go to the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-email-raw.html">Amazon SES Developer Guide</a>.</p>',
      }),
    ]),
  },
  { ref: 'RawMessage', description: 'Represents the raw data of the message.' },
)

export type RawMessage = Static<typeof RawMessageSchema>

export const ReceiptRuleNamesListSchema = Type.Array(ReceiptRuleNameSchema, {
  ref: 'ReceiptRuleNamesList',
})

export type ReceiptRuleNamesList = Static<typeof ReceiptRuleNamesListSchema>

export const ReorderReceiptRuleSetRequestSchema = Type.Object(
  {
    RuleSetName: Type.Intersect([
      ReceiptRuleSetNameSchema,
      Type.Any({ description: 'The name of the receipt rule set to reorder.' }),
    ]),
    RuleNames: Type.Intersect([
      ReceiptRuleNamesListSchema,
      Type.Any({
        description:
          "A list of the specified receipt rule set's receipt rules in the order that you want to put them.",
      }),
    ]),
  },
  {
    ref: 'ReorderReceiptRuleSetRequest',
    description:
      'Represents a request to reorder the receipt rules within a receipt rule set. You use receipt rule sets to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  },
)

export type ReorderReceiptRuleSetRequest = Static<typeof ReorderReceiptRuleSetRequestSchema>

export const SendBounceRequestSchema = Type.Object(
  {
    OriginalMessageId: Type.Intersect([
      MessageIdSchema,
      Type.Any({ description: 'The message ID of the message to be bounced.' }),
    ]),
    BounceSender: Type.Intersect([
      AddressSchema,
      Type.Any({
        description:
          'The address to use in the "From" header of the bounce message. This must be an identity that you have verified with Amazon SES.',
      }),
    ]),
    Explanation: Type.Optional(
      Type.Intersect([
        ExplanationSchema,
        Type.Any({
          description:
            'Human-readable text for the bounce message to explain the failure. If not specified, the text will be auto-generated based on the bounced recipient information.',
        }),
      ]),
    ),
    MessageDsn: Type.Optional(
      Type.Intersect([
        MessageDsnSchema,
        Type.Any({
          description:
            'Message-related DSN fields. If not specified, Amazon SES will choose the values.',
        }),
      ]),
    ),
    BouncedRecipientInfoList: Type.Intersect([
      BouncedRecipientInfoListSchema,
      Type.Any({
        description:
          'A list of recipients of the bounced message, including the information required to create the Delivery Status Notifications (DSNs) for the recipients. You must specify at least one <code>BouncedRecipientInfo</code> in the list.',
      }),
    ]),
    BounceSenderArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({
          description:
            'This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the address in the "From" header of the bounce. For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'SendBounceRequest',
    description:
      'Represents a request to send a bounce message to the sender of an email you received through Amazon SES.',
  },
)

export type SendBounceRequest = Static<typeof SendBounceRequestSchema>

export const SendBulkTemplatedEmailRequestSchema = Type.Object(
  {
    Source: Type.Intersect([
      AddressSchema,
      Type.Any({
        description:
          '<p>The email address that is sending the email. This email address must be either individually verified with Amazon SES, or from a domain that has been verified with Amazon SES. For information about verifying identities, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-addresses-and-domains.html">Amazon SES Developer Guide</a>.</p> <p>If you are sending on behalf of another user and have been permitted to do so by a sending authorization policy, then you must also specify the <code>SourceArn</code> parameter. For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in <a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the <i>local part</i> of a source email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the <i>domain part</i> of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>. The sender name (also known as the <i>friendly name</i>) may contain non-ASCII characters. These characters must be encoded using MIME encoded-word syntax, as described in <a href="https://tools.ietf.org/html/rfc2047">RFC 2047</a>. MIME encoded-word syntax uses the following form: <code>=?charset?encoding?encoded-text?=</code>.</p> </note>',
      }),
    ]),
    SourceArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({
          description:
            '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to send for the email address specified in the <code>Source</code> parameter.</p> <p>For example, if the owner of <code>example.com</code> (which has ARN <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>) attaches a policy to it that authorizes you to send from <code>user@example.com</code>, then you would specify the <code>SourceArn</code> to be <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>, and the <code>Source</code> to be <code>user@example.com</code>.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
        }),
      ]),
    ),
    ReplyToAddresses: Type.Optional(
      Type.Intersect([
        AddressListSchema,
        Type.Any({
          description:
            'The reply-to email address(es) for the message. If the recipient replies to the message, each reply-to address will receive the reply.',
        }),
      ]),
    ),
    ReturnPath: Type.Optional(
      Type.Intersect([
        AddressSchema,
        Type.Any({
          description:
            "The email address that bounces and complaints will be forwarded to when feedback forwarding is enabled. If the message cannot be delivered to the recipient, then an error message will be returned from the recipient's ISP; this message will then be forwarded to the email address specified by the <code>ReturnPath</code> parameter. The <code>ReturnPath</code> parameter is never overwritten. This email address must be either individually verified with Amazon SES, or from a domain that has been verified with Amazon SES. ",
        }),
      ]),
    ),
    ReturnPathArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({
          description:
            '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>ReturnPath</code> parameter.</p> <p>For example, if the owner of <code>example.com</code> (which has ARN <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>) attaches a policy to it that authorizes you to use <code>feedback@example.com</code>, then you would specify the <code>ReturnPathArn</code> to be <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>, and the <code>ReturnPath</code> to be <code>feedback@example.com</code>.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
        }),
      ]),
    ),
    ConfigurationSetName: Type.Optional(
      Type.Intersect([
        ConfigurationSetNameSchema,
        Type.Any({
          description:
            'The name of the configuration set to use when you send an email using <code>SendBulkTemplatedEmail</code>.',
        }),
      ]),
    ),
    DefaultTags: Type.Optional(
      Type.Intersect([
        MessageTagListSchema,
        Type.Any({
          description:
            'A list of tags, in the form of name/value pairs, to apply to an email that you send to a destination using <code>SendBulkTemplatedEmail</code>.',
        }),
      ]),
    ),
    Template: Type.Intersect([
      TemplateNameSchema,
      Type.Any({ description: 'The template to use when sending this email.' }),
    ]),
    TemplateArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({ description: 'The ARN of the template to use when sending this email.' }),
      ]),
    ),
    DefaultTemplateData: Type.Optional(
      Type.Intersect([
        TemplateDataSchema,
        Type.Any({
          description:
            '<p>A list of replacement values to apply to the template when replacement data is not specified in a Destination object. These values act as a default or fallback option when no other data is available.</p> <p>The template data is a JSON object, typically consisting of key-value pairs in which the keys correspond to replacement tags in the email template.</p>',
        }),
      ]),
    ),
    Destinations: Type.Intersect([
      BulkEmailDestinationListSchema,
      Type.Any({
        description:
          'One or more <code>Destination</code> objects. All of the recipients in a <code>Destination</code> will receive the same version of the email. You can specify up to 50 <code>Destination</code> objects within a <code>Destinations</code> array.',
      }),
    ]),
  },
  {
    ref: 'SendBulkTemplatedEmailRequest',
    description:
      'Represents a request to send a templated email to multiple destinations using Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.',
  },
)

export type SendBulkTemplatedEmailRequest = Static<typeof SendBulkTemplatedEmailRequestSchema>

export const SendCustomVerificationEmailRequestSchema = Type.Object(
  {
    EmailAddress: Type.Intersect([
      AddressSchema,
      Type.Any({ description: 'The email address to verify.' }),
    ]),
    TemplateName: Type.Intersect([
      TemplateNameSchema,
      Type.Any({
        description:
          'The name of the custom verification email template to use when sending the verification email.',
      }),
    ]),
    ConfigurationSetName: Type.Optional(
      Type.Intersect([
        ConfigurationSetNameSchema,
        Type.Any({
          description: 'Name of a configuration set to use when sending the verification email.',
        }),
      ]),
    ),
  },
  {
    ref: 'SendCustomVerificationEmailRequest',
    description:
      'Represents a request to send a custom verification email to a specified recipient.',
  },
)

export type SendCustomVerificationEmailRequest = Static<
  typeof SendCustomVerificationEmailRequestSchema
>

export const SendEmailRequestSchema = Type.Object(
  {
    Source: Type.Intersect([
      AddressSchema,
      Type.Any({
        description:
          '<p>The email address that is sending the email. This email address must be either individually verified with Amazon SES, or from a domain that has been verified with Amazon SES. For information about verifying identities, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-addresses-and-domains.html">Amazon SES Developer Guide</a>.</p> <p>If you are sending on behalf of another user and have been permitted to do so by a sending authorization policy, then you must also specify the <code>SourceArn</code> parameter. For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in <a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the <i>local part</i> of a source email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the <i>domain part</i> of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>. The sender name (also known as the <i>friendly name</i>) may contain non-ASCII characters. These characters must be encoded using MIME encoded-word syntax, as described in <a href="https://tools.ietf.org/html/rfc2047">RFC 2047</a>. MIME encoded-word syntax uses the following form: <code>=?charset?encoding?encoded-text?=</code>.</p> </note>',
      }),
    ]),
    Destination: Type.Intersect([
      DestinationSchema,
      Type.Any({
        description: 'The destination for this email, composed of To:, CC:, and BCC: fields.',
      }),
    ]),
    Message: Type.Intersect([MessageSchema, Type.Any({ description: 'The message to be sent.' })]),
    ReplyToAddresses: Type.Optional(
      Type.Intersect([
        AddressListSchema,
        Type.Any({
          description:
            'The reply-to email address(es) for the message. If the recipient replies to the message, each reply-to address will receive the reply.',
        }),
      ]),
    ),
    ReturnPath: Type.Optional(
      Type.Intersect([
        AddressSchema,
        Type.Any({
          description:
            "The email address that bounces and complaints will be forwarded to when feedback forwarding is enabled. If the message cannot be delivered to the recipient, then an error message will be returned from the recipient's ISP; this message will then be forwarded to the email address specified by the <code>ReturnPath</code> parameter. The <code>ReturnPath</code> parameter is never overwritten. This email address must be either individually verified with Amazon SES, or from a domain that has been verified with Amazon SES. ",
        }),
      ]),
    ),
    SourceArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({
          description:
            '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to send for the email address specified in the <code>Source</code> parameter.</p> <p>For example, if the owner of <code>example.com</code> (which has ARN <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>) attaches a policy to it that authorizes you to send from <code>user@example.com</code>, then you would specify the <code>SourceArn</code> to be <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>, and the <code>Source</code> to be <code>user@example.com</code>.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
        }),
      ]),
    ),
    ReturnPathArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({
          description:
            '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>ReturnPath</code> parameter.</p> <p>For example, if the owner of <code>example.com</code> (which has ARN <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>) attaches a policy to it that authorizes you to use <code>feedback@example.com</code>, then you would specify the <code>ReturnPathArn</code> to be <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>, and the <code>ReturnPath</code> to be <code>feedback@example.com</code>.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        MessageTagListSchema,
        Type.Any({
          description:
            'A list of tags, in the form of name/value pairs, to apply to an email that you send using <code>SendEmail</code>. Tags correspond to characteristics of the email that you define, so that you can publish email sending events.',
        }),
      ]),
    ),
    ConfigurationSetName: Type.Optional(
      Type.Intersect([
        ConfigurationSetNameSchema,
        Type.Any({
          description:
            'The name of the configuration set to use when you send an email using <code>SendEmail</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'SendEmailRequest',
    description:
      'Represents a request to send a single formatted email using Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-email-formatted.html">Amazon SES Developer Guide</a>.',
  },
)

export type SendEmailRequest = Static<typeof SendEmailRequestSchema>

export const SendRawEmailRequestSchema = Type.Object(
  {
    Source: Type.Optional(
      Type.Intersect([
        AddressSchema,
        Type.Any({
          description:
            '<p>The identity\'s email address. If you do not provide a value for this parameter, you must specify a "From" address in the raw text of the message. (You can also specify both.)</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in<a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the <i>local part</i> of a source email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the <i>domain part</i> of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>. The sender name (also known as the <i>friendly name</i>) may contain non-ASCII characters. These characters must be encoded using MIME encoded-word syntax, as described in <a href="https://tools.ietf.org/html/rfc2047">RFC 2047</a>. MIME encoded-word syntax uses the following form: <code>=?charset?encoding?encoded-text?=</code>.</p> </note> <p>If you specify the <code>Source</code> parameter and have feedback forwarding enabled, then bounces and complaints will be sent to this email address. This takes precedence over any Return-Path header that you might include in the raw text of the message.</p>',
        }),
      ]),
    ),
    Destinations: Type.Optional(
      Type.Intersect([
        AddressListSchema,
        Type.Any({
          description:
            'A list of destinations for the message, consisting of To:, CC:, and BCC: addresses.',
        }),
      ]),
    ),
    RawMessage: Type.Intersect([
      RawMessageSchema,
      Type.Any({
        description:
          '<p>The raw email message itself. The message has to meet the following criteria:</p> <ul> <li> <p>The message has to contain a header and a body, separated by a blank line.</p> </li> <li> <p>All of the required header fields must be present in the message.</p> </li> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>Attachments must be of a content type that Amazon SES supports. For a list on unsupported content types, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/mime-types.html">Unsupported Attachment Types</a> in the <i>Amazon SES Developer Guide</i>.</p> </li> <li> <p>The entire message must be base64-encoded.</p> </li> <li> <p>If any of the MIME parts in your message contain content that is outside of the 7-bit ASCII character range, we highly recommend that you encode that content. For more information, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-email-raw.html">Sending Raw Email</a> in the <i>Amazon SES Developer Guide</i>.</p> </li> <li> <p>Per <a href="https://tools.ietf.org/html/rfc5321#section-4.5.3.1.6">RFC 5321</a>, the maximum length of each line of text, including the &lt;CRLF&gt;, must not exceed 1,000 characters.</p> </li> </ul>',
      }),
    ]),
    FromArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({
          description:
            '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to specify a particular "From" address in the header of the raw email.</p> <p>Instead of using this parameter, you can use the X-header <code>X-SES-FROM-ARN</code> in the raw message of the email. If you use both the <code>FromArn</code> parameter and the corresponding X-header, Amazon SES uses the value of the <code>FromArn</code> parameter.</p> <note> <p>For information about when to use this parameter, see the description of <code>SendRawEmail</code> in this guide, or see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization-delegate-sender-tasks-email.html">Amazon SES Developer Guide</a>.</p> </note>',
        }),
      ]),
    ),
    SourceArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({
          description:
            '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to send for the email address specified in the <code>Source</code> parameter.</p> <p>For example, if the owner of <code>example.com</code> (which has ARN <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>) attaches a policy to it that authorizes you to send from <code>user@example.com</code>, then you would specify the <code>SourceArn</code> to be <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>, and the <code>Source</code> to be <code>user@example.com</code>.</p> <p>Instead of using this parameter, you can use the X-header <code>X-SES-SOURCE-ARN</code> in the raw message of the email. If you use both the <code>SourceArn</code> parameter and the corresponding X-header, Amazon SES uses the value of the <code>SourceArn</code> parameter.</p> <note> <p>For information about when to use this parameter, see the description of <code>SendRawEmail</code> in this guide, or see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization-delegate-sender-tasks-email.html">Amazon SES Developer Guide</a>.</p> </note>',
        }),
      ]),
    ),
    ReturnPathArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({
          description:
            '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>ReturnPath</code> parameter.</p> <p>For example, if the owner of <code>example.com</code> (which has ARN <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>) attaches a policy to it that authorizes you to use <code>feedback@example.com</code>, then you would specify the <code>ReturnPathArn</code> to be <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>, and the <code>ReturnPath</code> to be <code>feedback@example.com</code>.</p> <p>Instead of using this parameter, you can use the X-header <code>X-SES-RETURN-PATH-ARN</code> in the raw message of the email. If you use both the <code>ReturnPathArn</code> parameter and the corresponding X-header, Amazon SES uses the value of the <code>ReturnPathArn</code> parameter.</p> <note> <p>For information about when to use this parameter, see the description of <code>SendRawEmail</code> in this guide, or see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization-delegate-sender-tasks-email.html">Amazon SES Developer Guide</a>.</p> </note>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        MessageTagListSchema,
        Type.Any({
          description:
            'A list of tags, in the form of name/value pairs, to apply to an email that you send using <code>SendRawEmail</code>. Tags correspond to characteristics of the email that you define, so that you can publish email sending events.',
        }),
      ]),
    ),
    ConfigurationSetName: Type.Optional(
      Type.Intersect([
        ConfigurationSetNameSchema,
        Type.Any({
          description:
            'The name of the configuration set to use when you send an email using <code>SendRawEmail</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'SendRawEmailRequest',
    description:
      'Represents a request to send a single raw email using Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-email-raw.html">Amazon SES Developer Guide</a>.',
  },
)

export type SendRawEmailRequest = Static<typeof SendRawEmailRequestSchema>

export const SendTemplatedEmailRequestSchema = Type.Object(
  {
    Source: Type.Intersect([
      AddressSchema,
      Type.Any({
        description:
          '<p>The email address that is sending the email. This email address must be either individually verified with Amazon SES, or from a domain that has been verified with Amazon SES. For information about verifying identities, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-addresses-and-domains.html">Amazon SES Developer Guide</a>.</p> <p>If you are sending on behalf of another user and have been permitted to do so by a sending authorization policy, then you must also specify the <code>SourceArn</code> parameter. For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in <a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the <i>local part</i> of a source email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the <i>domain part</i> of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>. The sender name (also known as the <i>friendly name</i>) may contain non-ASCII characters. These characters must be encoded using MIME encoded-word syntax, as described in<a href="https://tools.ietf.org/html/rfc2047">RFC 2047</a>. MIME encoded-word syntax uses the following form: <code>=?charset?encoding?encoded-text?=</code>.</p> </note>',
      }),
    ]),
    Destination: Type.Intersect([
      DestinationSchema,
      Type.Any({
        description:
          'The destination for this email, composed of To:, CC:, and BCC: fields. A Destination can include up to 50 recipients across these three fields.',
      }),
    ]),
    ReplyToAddresses: Type.Optional(
      Type.Intersect([
        AddressListSchema,
        Type.Any({
          description:
            'The reply-to email address(es) for the message. If the recipient replies to the message, each reply-to address will receive the reply.',
        }),
      ]),
    ),
    ReturnPath: Type.Optional(
      Type.Intersect([
        AddressSchema,
        Type.Any({
          description:
            "The email address that bounces and complaints will be forwarded to when feedback forwarding is enabled. If the message cannot be delivered to the recipient, then an error message will be returned from the recipient's ISP; this message will then be forwarded to the email address specified by the <code>ReturnPath</code> parameter. The <code>ReturnPath</code> parameter is never overwritten. This email address must be either individually verified with Amazon SES, or from a domain that has been verified with Amazon SES. ",
        }),
      ]),
    ),
    SourceArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({
          description:
            '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to send for the email address specified in the <code>Source</code> parameter.</p> <p>For example, if the owner of <code>example.com</code> (which has ARN <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>) attaches a policy to it that authorizes you to send from <code>user@example.com</code>, then you would specify the <code>SourceArn</code> to be <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>, and the <code>Source</code> to be <code>user@example.com</code>.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
        }),
      ]),
    ),
    ReturnPathArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({
          description:
            '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>ReturnPath</code> parameter.</p> <p>For example, if the owner of <code>example.com</code> (which has ARN <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>) attaches a policy to it that authorizes you to use <code>feedback@example.com</code>, then you would specify the <code>ReturnPathArn</code> to be <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>, and the <code>ReturnPath</code> to be <code>feedback@example.com</code>.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        MessageTagListSchema,
        Type.Any({
          description:
            'A list of tags, in the form of name/value pairs, to apply to an email that you send using <code>SendTemplatedEmail</code>. Tags correspond to characteristics of the email that you define, so that you can publish email sending events.',
        }),
      ]),
    ),
    ConfigurationSetName: Type.Optional(
      Type.Intersect([
        ConfigurationSetNameSchema,
        Type.Any({
          description:
            'The name of the configuration set to use when you send an email using <code>SendTemplatedEmail</code>.',
        }),
      ]),
    ),
    Template: Type.Intersect([
      TemplateNameSchema,
      Type.Any({ description: 'The template to use when sending this email.' }),
    ]),
    TemplateArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({ description: 'The ARN of the template to use when sending this email.' }),
      ]),
    ),
    TemplateData: Type.Intersect([
      TemplateDataSchema,
      Type.Any({
        description:
          'A list of replacement values to apply to the template. This parameter is a JSON object, typically consisting of key-value pairs in which the keys correspond to replacement tags in the email template.',
      }),
    ]),
  },
  {
    ref: 'SendTemplatedEmailRequest',
    description:
      'Represents a request to send a templated email using Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.',
  },
)

export type SendTemplatedEmailRequest = Static<typeof SendTemplatedEmailRequestSchema>

export const SetActiveReceiptRuleSetRequestSchema = Type.Object(
  {
    RuleSetName: Type.Optional(
      Type.Intersect([
        ReceiptRuleSetNameSchema,
        Type.Any({
          description:
            'The name of the receipt rule set to make active. Setting this value to null disables all email receiving.',
        }),
      ]),
    ),
  },
  {
    ref: 'SetActiveReceiptRuleSetRequest',
    description:
      'Represents a request to set a receipt rule set as the active receipt rule set. You use receipt rule sets to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  },
)

export type SetActiveReceiptRuleSetRequest = Static<typeof SetActiveReceiptRuleSetRequestSchema>

export const SetIdentityDkimEnabledRequestSchema = Type.Object(
  {
    Identity: Type.Intersect([
      IdentitySchema,
      Type.Any({
        description: 'The identity for which DKIM signing should be enabled or disabled.',
      }),
    ]),
    DkimEnabled: Type.Intersect([
      EnabledSchema,
      Type.Any({
        description:
          'Sets whether DKIM signing is enabled for an identity. Set to <code>true</code> to enable DKIM signing for this identity; <code>false</code> to disable it. ',
      }),
    ]),
  },
  {
    ref: 'SetIdentityDkimEnabledRequest',
    description:
      'Represents a request to enable or disable Amazon SES Easy DKIM signing for an identity. For more information about setting up Easy DKIM, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Amazon SES Developer Guide</a>.',
  },
)

export type SetIdentityDkimEnabledRequest = Static<typeof SetIdentityDkimEnabledRequestSchema>

export const SetIdentityFeedbackForwardingEnabledRequestSchema = Type.Object(
  {
    Identity: Type.Intersect([
      IdentitySchema,
      Type.Any({
        description:
          'The identity for which to set bounce and complaint notification forwarding. Examples: <code>user@example.com</code>, <code>example.com</code>.',
      }),
    ]),
    ForwardingEnabled: Type.Intersect([
      EnabledSchema,
      Type.Any({
        description:
          'Sets whether Amazon SES will forward bounce and complaint notifications as email. <code>true</code> specifies that Amazon SES will forward bounce and complaint notifications as email, in addition to any Amazon SNS topic publishing otherwise specified. <code>false</code> specifies that Amazon SES will publish bounce and complaint notifications only through Amazon SNS. This value can only be set to <code>false</code> when Amazon SNS topics are set for both <code>Bounce</code> and <code>Complaint</code> notification types.',
      }),
    ]),
  },
  {
    ref: 'SetIdentityFeedbackForwardingEnabledRequest',
    description:
      'Represents a request to enable or disable whether Amazon SES forwards you bounce and complaint notifications through email. For information about email feedback forwarding, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/notifications-via-email.html">Amazon SES Developer Guide</a>.',
  },
)

export type SetIdentityFeedbackForwardingEnabledRequest = Static<
  typeof SetIdentityFeedbackForwardingEnabledRequestSchema
>

export const SetIdentityHeadersInNotificationsEnabledRequestSchema = Type.Object(
  {
    Identity: Type.Intersect([
      IdentitySchema,
      Type.Any({
        description:
          'The identity for which to enable or disable headers in notifications. Examples: <code>user@example.com</code>, <code>example.com</code>.',
      }),
    ]),
    NotificationType: Type.Intersect([
      NotificationTypeSchema,
      Type.Any({
        description:
          'The notification type for which to enable or disable headers in notifications. ',
      }),
    ]),
    Enabled: Type.Intersect([
      EnabledSchema,
      Type.Any({
        description:
          '<p>Sets whether Amazon SES includes the original email headers in Amazon SNS notifications of the specified notification type. A value of <code>true</code> specifies that Amazon SES will include headers in notifications, and a value of <code>false</code> specifies that Amazon SES will not include headers in notifications.</p> <p>This value can only be set when <code>NotificationType</code> is already set to use a particular Amazon SNS topic.</p>',
      }),
    ]),
  },
  {
    ref: 'SetIdentityHeadersInNotificationsEnabledRequest',
    description:
      'Represents a request to set whether Amazon SES includes the original email headers in the Amazon SNS notifications of a specified type. For information about notifications, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/notifications-via-sns.html">Amazon SES Developer Guide</a>.',
  },
)

export type SetIdentityHeadersInNotificationsEnabledRequest = Static<
  typeof SetIdentityHeadersInNotificationsEnabledRequestSchema
>

export const SetIdentityMailFromDomainRequestSchema = Type.Object(
  {
    Identity: Type.Intersect([
      IdentitySchema,
      Type.Any({
        description:
          'The verified identity for which you want to enable or disable the specified custom MAIL FROM domain.',
      }),
    ]),
    MailFromDomain: Type.Optional(
      Type.Intersect([
        MailFromDomainNameSchema,
        Type.Any({
          description:
            'The custom MAIL FROM domain that you want the verified identity to use. The MAIL FROM domain must 1) be a subdomain of the verified identity, 2) not be used in a "From" address if the MAIL FROM domain is the destination of email feedback forwarding (for more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/mail-from.html">Amazon SES Developer Guide</a>), and 3) not be used to receive emails. A value of <code>null</code> disables the custom MAIL FROM setting for the identity.',
        }),
      ]),
    ),
    BehaviorOnMXFailure: Type.Optional(
      Type.Intersect([
        BehaviorOnMXFailureSchema,
        Type.Any({
          description:
            '<p>The action that you want Amazon SES to take if it cannot successfully read the required MX record when you send an email. If you choose <code>UseDefaultValue</code>, Amazon SES will use amazonses.com (or a subdomain of that) as the MAIL FROM domain. If you choose <code>RejectMessage</code>, Amazon SES will return a <code>MailFromDomainNotVerified</code> error and not send the email.</p> <p>The action specified in <code>BehaviorOnMXFailure</code> is taken when the custom MAIL FROM domain setup is in the <code>Pending</code>, <code>Failed</code>, and <code>TemporaryFailure</code> states.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'SetIdentityMailFromDomainRequest',
    description:
      'Represents a request to enable or disable the Amazon SES custom MAIL FROM domain setup for a verified identity. For information about using a custom MAIL FROM domain, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/mail-from.html">Amazon SES Developer Guide</a>.',
  },
)

export type SetIdentityMailFromDomainRequest = Static<typeof SetIdentityMailFromDomainRequestSchema>

export const SetIdentityNotificationTopicRequestSchema = Type.Object(
  {
    Identity: Type.Intersect([
      IdentitySchema,
      Type.Any({
        description:
          '<p>The identity (email address or domain) that you want to set the Amazon SNS topic for.</p> <important> <p>You can only specify a verified identity for this parameter.</p> </important> <p>You can specify an identity by using its name or by using its Amazon Resource Name (ARN). The following examples are all valid identities: <code>sender@example.com</code>, <code>example.com</code>, <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>.</p>',
      }),
    ]),
    NotificationType: Type.Intersect([
      NotificationTypeSchema,
      Type.Any({
        description:
          'The type of notifications that will be published to the specified Amazon SNS topic.',
      }),
    ]),
    SnsTopic: Type.Optional(
      Type.Intersect([
        NotificationTopicSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Amazon SNS topic. If the parameter is omitted from the request or a null value is passed, <code>SnsTopic</code> is cleared and publishing is disabled.',
        }),
      ]),
    ),
  },
  {
    ref: 'SetIdentityNotificationTopicRequest',
    description:
      'Represents a request to specify the Amazon SNS topic to which Amazon SES will publish bounce, complaint, or delivery notifications for emails sent with that identity as the Source. For information about Amazon SES notifications, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/notifications-via-sns.html">Amazon SES Developer Guide</a>.',
  },
)

export type SetIdentityNotificationTopicRequest = Static<
  typeof SetIdentityNotificationTopicRequestSchema
>

export const SetReceiptRulePositionRequestSchema = Type.Object(
  {
    RuleSetName: Type.Intersect([
      ReceiptRuleSetNameSchema,
      Type.Any({
        description:
          'The name of the receipt rule set that contains the receipt rule to reposition.',
      }),
    ]),
    RuleName: Type.Intersect([
      ReceiptRuleNameSchema,
      Type.Any({ description: 'The name of the receipt rule to reposition.' }),
    ]),
    After: Type.Optional(
      Type.Intersect([
        ReceiptRuleNameSchema,
        Type.Any({
          description:
            'The name of the receipt rule after which to place the specified receipt rule.',
        }),
      ]),
    ),
  },
  {
    ref: 'SetReceiptRulePositionRequest',
    description:
      'Represents a request to set the position of a receipt rule in a receipt rule set. You use receipt rule sets to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  },
)

export type SetReceiptRulePositionRequest = Static<typeof SetReceiptRulePositionRequestSchema>

export const TestRenderTemplateRequestSchema = Type.Object(
  {
    TemplateName: Type.Intersect([
      TemplateNameSchema,
      Type.Any({ description: 'The name of the template that you want to render.' }),
    ]),
    TemplateData: Type.Intersect([
      TemplateDataSchema,
      Type.Any({
        description:
          'A list of replacement values to apply to the template. This parameter is a JSON object, typically consisting of key-value pairs in which the keys correspond to replacement tags in the email template.',
      }),
    ]),
  },
  { ref: 'TestRenderTemplateRequest' },
)

export type TestRenderTemplateRequest = Static<typeof TestRenderTemplateRequestSchema>

export const UpdateAccountSendingEnabledRequestSchema = Type.Object(
  {
    Enabled: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({
          description:
            'Describes whether email sending is enabled or disabled for your Amazon SES account in the current AWS Region.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateAccountSendingEnabledRequest',
    description:
      'Represents a request to enable or disable the email sending capabilities for your entire Amazon SES account.',
  },
)

export type UpdateAccountSendingEnabledRequest = Static<
  typeof UpdateAccountSendingEnabledRequestSchema
>

export const UpdateConfigurationSetEventDestinationRequestSchema = Type.Object(
  {
    ConfigurationSetName: Type.Intersect([
      ConfigurationSetNameSchema,
      Type.Any({
        description:
          'The name of the configuration set that contains the event destination that you want to update.',
      }),
    ]),
    EventDestination: Type.Intersect([
      EventDestinationSchema,
      Type.Any({
        description:
          'The event destination object that you want to apply to the specified configuration set.',
      }),
    ]),
  },
  {
    ref: 'UpdateConfigurationSetEventDestinationRequest',
    description:
      'Represents a request to update the event destination of a configuration set. Configuration sets enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.',
  },
)

export type UpdateConfigurationSetEventDestinationRequest = Static<
  typeof UpdateConfigurationSetEventDestinationRequestSchema
>

export const UpdateConfigurationSetReputationMetricsEnabledRequestSchema = Type.Object(
  {
    ConfigurationSetName: Type.Intersect([
      ConfigurationSetNameSchema,
      Type.Any({ description: 'The name of the configuration set that you want to update.' }),
    ]),
    Enabled: Type.Intersect([
      EnabledSchema,
      Type.Any({
        description:
          'Describes whether or not Amazon SES will publish reputation metrics for the configuration set, such as bounce and complaint rates, to Amazon CloudWatch.',
      }),
    ]),
  },
  {
    ref: 'UpdateConfigurationSetReputationMetricsEnabledRequest',
    description:
      'Represents a request to modify the reputation metric publishing settings for a configuration set.',
  },
)

export type UpdateConfigurationSetReputationMetricsEnabledRequest = Static<
  typeof UpdateConfigurationSetReputationMetricsEnabledRequestSchema
>

export const UpdateConfigurationSetSendingEnabledRequestSchema = Type.Object(
  {
    ConfigurationSetName: Type.Intersect([
      ConfigurationSetNameSchema,
      Type.Any({ description: 'The name of the configuration set that you want to update.' }),
    ]),
    Enabled: Type.Intersect([
      EnabledSchema,
      Type.Any({
        description:
          'Describes whether email sending is enabled or disabled for the configuration set. ',
      }),
    ]),
  },
  {
    ref: 'UpdateConfigurationSetSendingEnabledRequest',
    description:
      'Represents a request to enable or disable the email sending capabilities for a specific configuration set.',
  },
)

export type UpdateConfigurationSetSendingEnabledRequest = Static<
  typeof UpdateConfigurationSetSendingEnabledRequestSchema
>

export const UpdateConfigurationSetTrackingOptionsRequestSchema = Type.Object(
  {
    ConfigurationSetName: Type.Intersect([
      ConfigurationSetNameSchema,
      Type.Any({
        description:
          'The name of the configuration set for which you want to update the custom tracking domain.',
      }),
    ]),
    TrackingOptions: TrackingOptionsSchema,
  },
  {
    ref: 'UpdateConfigurationSetTrackingOptionsRequest',
    description: 'Represents a request to update the tracking options for a configuration set. ',
  },
)

export type UpdateConfigurationSetTrackingOptionsRequest = Static<
  typeof UpdateConfigurationSetTrackingOptionsRequestSchema
>

export const UpdateCustomVerificationEmailTemplateRequestSchema = Type.Object(
  {
    TemplateName: Type.Intersect([
      TemplateNameSchema,
      Type.Any({
        description: 'The name of the custom verification email template that you want to update.',
      }),
    ]),
    FromEmailAddress: Type.Optional(
      Type.Intersect([
        FromAddressSchema,
        Type.Any({
          description: 'The email address that the custom verification email is sent from.',
        }),
      ]),
    ),
    TemplateSubject: Type.Optional(
      Type.Intersect([
        SubjectSchema,
        Type.Any({ description: 'The subject line of the custom verification email.' }),
      ]),
    ),
    TemplateContent: Type.Optional(
      Type.Intersect([
        TemplateContentSchema,
        Type.Any({
          description:
            'The content of the custom verification email. The total size of the email must be less than 10 MB. The message body may contain HTML, with some limitations. For more information, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/custom-verification-emails.html#custom-verification-emails-faq">Custom Verification Email Frequently Asked Questions</a> in the <i>Amazon SES Developer Guide</i>.',
        }),
      ]),
    ),
    SuccessRedirectionURL: Type.Optional(
      Type.Intersect([
        SuccessRedirectionURLSchema,
        Type.Any({
          description:
            'The URL that the recipient of the verification email is sent to if his or her address is successfully verified.',
        }),
      ]),
    ),
    FailureRedirectionURL: Type.Optional(
      Type.Intersect([
        FailureRedirectionURLSchema,
        Type.Any({
          description:
            'The URL that the recipient of the verification email is sent to if his or her address is not successfully verified.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateCustomVerificationEmailTemplateRequest',
    description: 'Represents a request to update an existing custom verification email template.',
  },
)

export type UpdateCustomVerificationEmailTemplateRequest = Static<
  typeof UpdateCustomVerificationEmailTemplateRequestSchema
>

export const UpdateReceiptRuleRequestSchema = Type.Object(
  {
    RuleSetName: Type.Intersect([
      ReceiptRuleSetNameSchema,
      Type.Any({
        description: 'The name of the receipt rule set that the receipt rule belongs to.',
      }),
    ]),
    Rule: Type.Intersect([
      ReceiptRuleSchema,
      Type.Any({
        description: 'A data structure that contains the updated receipt rule information.',
      }),
    ]),
  },
  {
    ref: 'UpdateReceiptRuleRequest',
    description:
      'Represents a request to update a receipt rule. You use receipt rules to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  },
)

export type UpdateReceiptRuleRequest = Static<typeof UpdateReceiptRuleRequestSchema>

export const UpdateTemplateRequestSchema = Type.Object(
  { Template: TemplateSchema },
  { ref: 'UpdateTemplateRequest' },
)

export type UpdateTemplateRequest = Static<typeof UpdateTemplateRequestSchema>

export const VerifyDomainDkimRequestSchema = Type.Object(
  {
    Domain: Type.Intersect([
      DomainSchema,
      Type.Any({ description: 'The name of the domain to be verified for Easy DKIM signing.' }),
    ]),
  },
  {
    ref: 'VerifyDomainDkimRequest',
    description:
      'Represents a request to generate the CNAME records needed to set up Easy DKIM with Amazon SES. For more information about setting up Easy DKIM, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Amazon SES Developer Guide</a>.',
  },
)

export type VerifyDomainDkimRequest = Static<typeof VerifyDomainDkimRequestSchema>

export const VerifyDomainIdentityRequestSchema = Type.Object(
  {
    Domain: Type.Intersect([DomainSchema, Type.Any({ description: 'The domain to be verified.' })]),
  },
  {
    ref: 'VerifyDomainIdentityRequest',
    description:
      'Represents a request to begin Amazon SES domain verification and to generate the TXT records that you must publish to the DNS server of your domain to complete the verification. For information about domain verification, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-domains.html">Amazon SES Developer Guide</a>.',
  },
)

export type VerifyDomainIdentityRequest = Static<typeof VerifyDomainIdentityRequestSchema>

export const VerifyEmailAddressRequestSchema = Type.Object(
  {
    EmailAddress: Type.Intersect([
      AddressSchema,
      Type.Any({ description: 'The email address to be verified.' }),
    ]),
  },
  {
    ref: 'VerifyEmailAddressRequest',
    description:
      'Represents a request to begin email address verification with Amazon SES. For information about email address verification, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-email-addresses.html">Amazon SES Developer Guide</a>.',
  },
)

export type VerifyEmailAddressRequest = Static<typeof VerifyEmailAddressRequestSchema>

export const VerifyEmailIdentityRequestSchema = Type.Object(
  {
    EmailAddress: Type.Intersect([
      AddressSchema,
      Type.Any({ description: 'The email address to be verified.' }),
    ]),
  },
  {
    ref: 'VerifyEmailIdentityRequest',
    description:
      'Represents a request to begin email address verification with Amazon SES. For information about email address verification, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-email-addresses.html">Amazon SES Developer Guide</a>.',
  },
)

export type VerifyEmailIdentityRequest = Static<typeof VerifyEmailIdentityRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
