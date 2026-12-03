import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CloneReceiptRuleSetResponseSchema = z
  .object({})
  .meta({ description: 'An empty element returned on a successful request.' })

export type CloneReceiptRuleSetResponse = z.infer<typeof CloneReceiptRuleSetResponseSchema>

export const RuleSetDoesNotExistExceptionSchema = z.any()

export type RuleSetDoesNotExistException = z.infer<typeof RuleSetDoesNotExistExceptionSchema>

export const AlreadyExistsExceptionSchema = z.any()

export type AlreadyExistsException = z.infer<typeof AlreadyExistsExceptionSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const CreateConfigurationSetResponseSchema = z
  .object({})
  .meta({ description: 'An empty element returned on a successful request.' })

export type CreateConfigurationSetResponse = z.infer<typeof CreateConfigurationSetResponseSchema>

export const ConfigurationSetNameSchema = z.string()

export type ConfigurationSetName = z.infer<typeof ConfigurationSetNameSchema>

export const ConfigurationSetAlreadyExistsExceptionSchema = z.any()

export type ConfigurationSetAlreadyExistsException = z.infer<
  typeof ConfigurationSetAlreadyExistsExceptionSchema
>

export const InvalidConfigurationSetExceptionSchema = z.any()

export type InvalidConfigurationSetException = z.infer<
  typeof InvalidConfigurationSetExceptionSchema
>

export const CreateConfigurationSetEventDestinationResponseSchema = z
  .object({})
  .meta({ description: 'An empty element returned on a successful request.' })

export type CreateConfigurationSetEventDestinationResponse = z.infer<
  typeof CreateConfigurationSetEventDestinationResponseSchema
>

export const EventDestinationNameSchema = z.string()

export type EventDestinationName = z.infer<typeof EventDestinationNameSchema>

export const EnabledSchema = z.boolean()

export type Enabled = z.infer<typeof EnabledSchema>

export const EventTypeSchema = z.enum([
  'send',
  'reject',
  'bounce',
  'complaint',
  'delivery',
  'open',
  'click',
  'renderingFailure',
])

export type EventType = z.infer<typeof EventTypeSchema>

export const EventTypesSchema = z.array(EventTypeSchema)

export type EventTypes = z.infer<typeof EventTypesSchema>

export const AmazonResourceNameSchema = z.string()

export type AmazonResourceName = z.infer<typeof AmazonResourceNameSchema>

export const KinesisFirehoseDestinationSchema = z
  .object({
    IAMRoleARN: z.intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the IAM role under which Amazon SES publishes email sending events to the Amazon Kinesis Firehose stream.',
        }),
    ),
    DeliveryStreamARN: z.intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the Amazon Kinesis Firehose stream that email sending events should be published to.',
        }),
    ),
  })
  .meta({
    description:
      '<p>Contains the delivery stream ARN and the IAM role ARN associated with an Amazon Kinesis Firehose event destination.</p> <p>Event destinations, such as Amazon Kinesis Firehose, are associated with configuration sets, which enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p>',
  })

export type KinesisFirehoseDestination = z.infer<typeof KinesisFirehoseDestinationSchema>

export const DimensionNameSchema = z.string()

export type DimensionName = z.infer<typeof DimensionNameSchema>

export const DimensionValueSourceSchema = z.enum(['messageTag', 'emailHeader', 'linkTag'])

export type DimensionValueSource = z.infer<typeof DimensionValueSourceSchema>

export const DefaultDimensionValueSchema = z.string()

export type DefaultDimensionValue = z.infer<typeof DefaultDimensionValueSchema>

export const CloudWatchDimensionConfigurationSchema = z
  .object({
    DimensionName: z.intersection(
      DimensionNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of an Amazon CloudWatch dimension associated with an email sending metric. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Contain less than 256 characters.</p> </li> </ul>',
        }),
    ),
    DimensionValueSource: z.intersection(
      DimensionValueSourceSchema,
      z
        .any()
        .meta({
          description:
            'The place where Amazon SES finds the value of a dimension to publish to Amazon CloudWatch. If you want Amazon SES to use the message tags that you specify using an <code>X-SES-MESSAGE-TAGS</code> header or a parameter to the <code>SendEmail</code>/<code>SendRawEmail</code> API, choose <code>messageTag</code>. If you want Amazon SES to use your own email headers, choose <code>emailHeader</code>.',
        }),
    ),
    DefaultDimensionValue: z.intersection(
      DefaultDimensionValueSchema,
      z
        .any()
        .meta({
          description:
            '<p>The default value of the dimension that is published to Amazon CloudWatch if you do not provide the value of the dimension when you send an email. The default value must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Contain less than 256 characters.</p> </li> </ul>',
        }),
    ),
  })
  .meta({
    description:
      '<p>Contains the dimension configuration to use when you publish email sending events to Amazon CloudWatch.</p> <p>For information about publishing email sending events to Amazon CloudWatch, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p>',
  })

export type CloudWatchDimensionConfiguration = z.infer<
  typeof CloudWatchDimensionConfigurationSchema
>

export const CloudWatchDimensionConfigurationsSchema = z.array(
  CloudWatchDimensionConfigurationSchema,
)

export type CloudWatchDimensionConfigurations = z.infer<
  typeof CloudWatchDimensionConfigurationsSchema
>

export const CloudWatchDestinationSchema = z
  .object({
    DimensionConfigurations: z.intersection(
      CloudWatchDimensionConfigurationsSchema,
      z
        .any()
        .meta({
          description:
            'A list of dimensions upon which to categorize your emails when you publish email sending events to Amazon CloudWatch.',
        }),
    ),
  })
  .meta({
    description:
      '<p>Contains information associated with an Amazon CloudWatch event destination to which email sending events are published.</p> <p>Event destinations, such as Amazon CloudWatch, are associated with configuration sets, which enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p>',
  })

export type CloudWatchDestination = z.infer<typeof CloudWatchDestinationSchema>

export const SNSDestinationSchema = z
  .object({
    TopicARN: z.intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the Amazon SNS topic that email sending events will be published to. An example of an Amazon SNS topic ARN is <code>arn:aws:sns:us-west-2:123456789012:MyTopic</code>. For more information about Amazon SNS topics, see the <a href="https://docs.aws.amazon.com/sns/latest/dg/CreateTopic.html">Amazon SNS Developer Guide</a>.',
        }),
    ),
  })
  .meta({
    description:
      '<p>Contains the topic ARN associated with an Amazon Simple Notification Service (Amazon SNS) event destination.</p> <p>Event destinations, such as Amazon SNS, are associated with configuration sets, which enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p>',
  })

export type SNSDestination = z.infer<typeof SNSDestinationSchema>

export const ConfigurationSetDoesNotExistExceptionSchema = z.any()

export type ConfigurationSetDoesNotExistException = z.infer<
  typeof ConfigurationSetDoesNotExistExceptionSchema
>

export const EventDestinationAlreadyExistsExceptionSchema = z.any()

export type EventDestinationAlreadyExistsException = z.infer<
  typeof EventDestinationAlreadyExistsExceptionSchema
>

export const InvalidCloudWatchDestinationExceptionSchema = z.any()

export type InvalidCloudWatchDestinationException = z.infer<
  typeof InvalidCloudWatchDestinationExceptionSchema
>

export const InvalidFirehoseDestinationExceptionSchema = z.any()

export type InvalidFirehoseDestinationException = z.infer<
  typeof InvalidFirehoseDestinationExceptionSchema
>

export const InvalidSNSDestinationExceptionSchema = z.any()

export type InvalidSNSDestinationException = z.infer<typeof InvalidSNSDestinationExceptionSchema>

export const CreateConfigurationSetTrackingOptionsResponseSchema = z
  .object({})
  .meta({ description: 'An empty element returned on a successful request.' })

export type CreateConfigurationSetTrackingOptionsResponse = z.infer<
  typeof CreateConfigurationSetTrackingOptionsResponseSchema
>

export const CustomRedirectDomainSchema = z.string()

export type CustomRedirectDomain = z.infer<typeof CustomRedirectDomainSchema>

export const TrackingOptionsAlreadyExistsExceptionSchema = z.any()

export type TrackingOptionsAlreadyExistsException = z.infer<
  typeof TrackingOptionsAlreadyExistsExceptionSchema
>

export const InvalidTrackingOptionsExceptionSchema = z.any()

export type InvalidTrackingOptionsException = z.infer<typeof InvalidTrackingOptionsExceptionSchema>

export const CustomVerificationEmailTemplateAlreadyExistsExceptionSchema = z.any()

export type CustomVerificationEmailTemplateAlreadyExistsException = z.infer<
  typeof CustomVerificationEmailTemplateAlreadyExistsExceptionSchema
>

export const FromEmailAddressNotVerifiedExceptionSchema = z.any()

export type FromEmailAddressNotVerifiedException = z.infer<
  typeof FromEmailAddressNotVerifiedExceptionSchema
>

export const CustomVerificationEmailInvalidContentExceptionSchema = z.any()

export type CustomVerificationEmailInvalidContentException = z.infer<
  typeof CustomVerificationEmailInvalidContentExceptionSchema
>

export const CreateReceiptFilterResponseSchema = z
  .object({})
  .meta({ description: 'An empty element returned on a successful request.' })

export type CreateReceiptFilterResponse = z.infer<typeof CreateReceiptFilterResponseSchema>

export const ReceiptFilterNameSchema = z.string()

export type ReceiptFilterName = z.infer<typeof ReceiptFilterNameSchema>

export const ReceiptFilterPolicySchema = z.enum(['Block', 'Allow'])

export type ReceiptFilterPolicy = z.infer<typeof ReceiptFilterPolicySchema>

export const CidrSchema = z.string()

export type Cidr = z.infer<typeof CidrSchema>

export const ReceiptIpFilterSchema = z
  .object({
    Policy: z.intersection(
      ReceiptFilterPolicySchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether to block or allow incoming mail from the specified IP addresses.',
        }),
    ),
    Cidr: z.intersection(
      CidrSchema,
      z
        .any()
        .meta({
          description:
            'A single IP address or a range of IP addresses that you want to block or allow, specified in Classless Inter-Domain Routing (CIDR) notation. An example of a single email address is 10.0.0.1. An example of a range of IP addresses is 10.0.0.1/24. For more information about CIDR notation, see <a href="https://tools.ietf.org/html/rfc2317">RFC 2317</a>.',
        }),
    ),
  })
  .meta({
    description:
      '<p>A receipt IP address filter enables you to specify whether to accept or reject mail originating from an IP address or range of IP addresses.</p> <p>For information about setting up IP address filters, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-ip-filters.html">Amazon SES Developer Guide</a>.</p>',
  })

export type ReceiptIpFilter = z.infer<typeof ReceiptIpFilterSchema>

export const CreateReceiptRuleResponseSchema = z
  .object({})
  .meta({ description: 'An empty element returned on a successful request.' })

export type CreateReceiptRuleResponse = z.infer<typeof CreateReceiptRuleResponseSchema>

export const ReceiptRuleNameSchema = z.string()

export type ReceiptRuleName = z.infer<typeof ReceiptRuleNameSchema>

export const TlsPolicySchema = z.enum(['Require', 'Optional'])

export type TlsPolicy = z.infer<typeof TlsPolicySchema>

export const RecipientSchema = z.string()

export type Recipient = z.infer<typeof RecipientSchema>

export const RecipientsListSchema = z.array(RecipientSchema)

export type RecipientsList = z.infer<typeof RecipientsListSchema>

export const S3BucketNameSchema = z.string()

export type S3BucketName = z.infer<typeof S3BucketNameSchema>

export const S3KeyPrefixSchema = z.string()

export type S3KeyPrefix = z.infer<typeof S3KeyPrefixSchema>

export const S3ActionSchema = z
  .object({
    TopicArn: z
      .intersection(
        AmazonResourceNameSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the Amazon SNS topic to notify when the message is saved to the Amazon S3 bucket. An example of an Amazon SNS topic ARN is <code>arn:aws:sns:us-west-2:123456789012:MyTopic</code>. For more information about Amazon SNS topics, see the <a href="https://docs.aws.amazon.com/sns/latest/dg/CreateTopic.html">Amazon SNS Developer Guide</a>.',
          }),
      )
      .exactOptional(),
    BucketName: z.intersection(
      S3BucketNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the Amazon S3 bucket that incoming email will be saved to.',
        }),
    ),
    ObjectKeyPrefix: z
      .intersection(
        S3KeyPrefixSchema,
        z
          .any()
          .meta({
            description:
              'The key prefix of the Amazon S3 bucket. The key prefix is similar to a directory name that enables you to store similar data under the same directory in a bucket.',
          }),
      )
      .exactOptional(),
    KmsKeyArn: z
      .intersection(
        AmazonResourceNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The customer master key that Amazon SES should use to encrypt your emails before saving them to the Amazon S3 bucket. You can use the default master key or a custom master key you created in AWS KMS as follows:</p> <ul> <li> <p>To use the default master key, provide an ARN in the form of <code>arn:aws:kms:REGION:ACCOUNT-ID-WITHOUT-HYPHENS:alias/aws/ses</code>. For example, if your AWS account ID is 123456789012 and you want to use the default master key in the US West (Oregon) region, the ARN of the default master key would be <code>arn:aws:kms:us-west-2:123456789012:alias/aws/ses</code>. If you use the default master key, you don\'t need to perform any extra steps to give Amazon SES permission to use the key.</p> </li> <li> <p>To use a custom master key you created in AWS KMS, provide the ARN of the master key and ensure that you add a statement to your key\'s policy to give Amazon SES permission to use it. For more information about giving permissions, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-permissions.html">Amazon SES Developer Guide</a>.</p> </li> </ul> <p>For more information about key policies, see the <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html">AWS KMS Developer Guide</a>. If you do not specify a master key, Amazon SES will not encrypt your emails.</p> <important> <p>Your mail is encrypted by Amazon SES using the Amazon S3 encryption client before the mail is submitted to Amazon S3 for storage. It is not encrypted using Amazon S3 server-side encryption. This means that you must use the Amazon S3 encryption client to decrypt the email after retrieving it from Amazon S3, as the service has no access to use your AWS KMS keys for decryption. This encryption client is currently available with the <a href="http://aws.amazon.com/sdk-for-java/">AWS SDK for Java</a> and <a href="http://aws.amazon.com/sdk-for-ruby/">AWS SDK for Ruby</a> only. For more information about client-side encryption using AWS KMS master keys, see the <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/UsingClientSideEncryption.html">Amazon S3 Developer Guide</a>.</p> </important>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>When included in a receipt rule, this action saves the received message to an Amazon Simple Storage Service (Amazon S3) bucket and, optionally, publishes a notification to Amazon Simple Notification Service (Amazon SNS).</p> <p>To enable Amazon SES to write emails to your Amazon S3 bucket, use an AWS KMS key to encrypt your emails, or publish to an Amazon SNS topic of another account, Amazon SES must have permission to access those resources. For information about giving permissions, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-permissions.html">Amazon SES Developer Guide</a>.</p> <note> <p>When you save your emails to an Amazon S3 bucket, the maximum email size (including headers) is 30 MB. Emails larger than that will bounce.</p> </note> <p>For information about specifying Amazon S3 actions in receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-action-s3.html">Amazon SES Developer Guide</a>.</p>',
  })

export type S3Action = z.infer<typeof S3ActionSchema>

export const BounceSmtpReplyCodeSchema = z.string()

export type BounceSmtpReplyCode = z.infer<typeof BounceSmtpReplyCodeSchema>

export const BounceStatusCodeSchema = z.string()

export type BounceStatusCode = z.infer<typeof BounceStatusCodeSchema>

export const BounceMessageSchema = z.string()

export type BounceMessage = z.infer<typeof BounceMessageSchema>

export const AddressSchema = z.string()

export type Address = z.infer<typeof AddressSchema>

export const BounceActionSchema = z
  .object({
    TopicArn: z
      .intersection(
        AmazonResourceNameSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Amazon SNS topic to notify when the bounce action is taken. An example of an Amazon SNS topic ARN is <code>arn:aws:sns:us-west-2:123456789012:MyTopic</code>. For more information about Amazon SNS topics, see the <a href="https://docs.aws.amazon.com/sns/latest/dg/CreateTopic.html">Amazon SNS Developer Guide</a>.',
          }),
      )
      .exactOptional(),
    SmtpReplyCode: z.intersection(
      BounceSmtpReplyCodeSchema,
      z
        .any()
        .meta({
          description:
            'The SMTP reply code, as defined by <a href="https://tools.ietf.org/html/rfc5321">RFC 5321</a>.',
        }),
    ),
    StatusCode: z
      .intersection(
        BounceStatusCodeSchema,
        z
          .any()
          .meta({
            description:
              'The SMTP enhanced status code, as defined by <a href="https://tools.ietf.org/html/rfc3463">RFC 3463</a>.',
          }),
      )
      .exactOptional(),
    Message: z.intersection(
      BounceMessageSchema,
      z.any().meta({ description: 'Human-readable text to include in the bounce message.' }),
    ),
    Sender: z.intersection(
      AddressSchema,
      z
        .any()
        .meta({
          description:
            'The email address of the sender of the bounced email. This is the address from which the bounce message will be sent.',
        }),
    ),
  })
  .meta({
    description:
      '<p>When included in a receipt rule, this action rejects the received email by returning a bounce response to the sender and, optionally, publishes a notification to Amazon Simple Notification Service (Amazon SNS).</p> <p>For information about sending a bounce message in response to a received email, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-action-bounce.html">Amazon SES Developer Guide</a>.</p>',
  })

export type BounceAction = z.infer<typeof BounceActionSchema>

export const WorkmailActionSchema = z
  .object({
    TopicArn: z
      .intersection(
        AmazonResourceNameSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Amazon SNS topic to notify when the WorkMail action is called. An example of an Amazon SNS topic ARN is <code>arn:aws:sns:us-west-2:123456789012:MyTopic</code>. For more information about Amazon SNS topics, see the <a href="https://docs.aws.amazon.com/sns/latest/dg/CreateTopic.html">Amazon SNS Developer Guide</a>.',
          }),
      )
      .exactOptional(),
    OrganizationArn: z.intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the Amazon WorkMail organization. An example of an Amazon WorkMail organization ARN is <code>arn:aws:workmail:us-west-2:123456789012:organization/m-68755160c4cb4e29a2b2f8fb58f359d7</code>. For information about Amazon WorkMail organizations, see the <a href="https://docs.aws.amazon.com/workmail/latest/adminguide/organizations_overview.html">Amazon WorkMail Administrator Guide</a>.',
        }),
    ),
  })
  .meta({
    description:
      '<p>When included in a receipt rule, this action calls Amazon WorkMail and, optionally, publishes a notification to Amazon Simple Notification Service (Amazon SNS). You will typically not use this action directly because Amazon WorkMail adds the rule automatically during its setup procedure.</p> <p>For information using a receipt rule to call Amazon WorkMail, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-action-workmail.html">Amazon SES Developer Guide</a>.</p>',
  })

export type WorkmailAction = z.infer<typeof WorkmailActionSchema>

export const InvocationTypeSchema = z.enum(['Event', 'RequestResponse'])

export type InvocationType = z.infer<typeof InvocationTypeSchema>

export const LambdaActionSchema = z
  .object({
    TopicArn: z
      .intersection(
        AmazonResourceNameSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Amazon SNS topic to notify when the Lambda action is taken. An example of an Amazon SNS topic ARN is <code>arn:aws:sns:us-west-2:123456789012:MyTopic</code>. For more information about Amazon SNS topics, see the <a href="https://docs.aws.amazon.com/sns/latest/dg/CreateTopic.html">Amazon SNS Developer Guide</a>.',
          }),
      )
      .exactOptional(),
    FunctionArn: z.intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the AWS Lambda function. An example of an AWS Lambda function ARN is <code>arn:aws:lambda:us-west-2:account-id:function:MyFunction</code>. For more information about AWS Lambda, see the <a href="https://docs.aws.amazon.com/lambda/latest/dg/welcome.html">AWS Lambda Developer Guide</a>.',
        }),
    ),
    InvocationType: z
      .intersection(
        InvocationTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The invocation type of the AWS Lambda function. An invocation type of <code>RequestResponse</code> means that the execution of the function will immediately result in a response, and a value of <code>Event</code> means that the function will be invoked asynchronously. The default value is <code>Event</code>. For information about AWS Lambda invocation types, see the <a href="https://docs.aws.amazon.com/lambda/latest/dg/API_Invoke.html">AWS Lambda Developer Guide</a>.</p> <important> <p>There is a 30-second timeout on <code>RequestResponse</code> invocations. You should use <code>Event</code> invocation in most cases. Use <code>RequestResponse</code> only when you want to make a mail flow decision, such as whether to stop the receipt rule or the receipt rule set.</p> </important>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>When included in a receipt rule, this action calls an AWS Lambda function and, optionally, publishes a notification to Amazon Simple Notification Service (Amazon SNS).</p> <p>To enable Amazon SES to call your AWS Lambda function or to publish to an Amazon SNS topic of another account, Amazon SES must have permission to access those resources. For information about giving permissions, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-permissions.html">Amazon SES Developer Guide</a>.</p> <p>For information about using AWS Lambda actions in receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-action-lambda.html">Amazon SES Developer Guide</a>.</p>',
  })

export type LambdaAction = z.infer<typeof LambdaActionSchema>

export const StopScopeSchema = z.literal('RuleSet')

export type StopScope = z.infer<typeof StopScopeSchema>

export const StopActionSchema = z
  .object({
    Scope: z.intersection(
      StopScopeSchema,
      z
        .any()
        .meta({
          description:
            'The scope of the StopAction. The only acceptable value is <code>RuleSet</code>.',
        }),
    ),
    TopicArn: z
      .intersection(
        AmazonResourceNameSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Amazon SNS topic to notify when the stop action is taken. An example of an Amazon SNS topic ARN is <code>arn:aws:sns:us-west-2:123456789012:MyTopic</code>. For more information about Amazon SNS topics, see the <a href="https://docs.aws.amazon.com/sns/latest/dg/CreateTopic.html">Amazon SNS Developer Guide</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>When included in a receipt rule, this action terminates the evaluation of the receipt rule set and, optionally, publishes a notification to Amazon Simple Notification Service (Amazon SNS).</p> <p>For information about setting a stop action in a receipt rule, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-action-stop.html">Amazon SES Developer Guide</a>.</p>',
  })

export type StopAction = z.infer<typeof StopActionSchema>

export const HeaderNameSchema = z.string()

export type HeaderName = z.infer<typeof HeaderNameSchema>

export const HeaderValueSchema = z.string()

export type HeaderValue = z.infer<typeof HeaderValueSchema>

export const AddHeaderActionSchema = z
  .object({
    HeaderName: z.intersection(
      HeaderNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the header to add. Must be between 1 and 50 characters, inclusive, and consist of alphanumeric (a-z, A-Z, 0-9) characters and dashes only.',
        }),
    ),
    HeaderValue: z.intersection(
      HeaderValueSchema,
      z
        .any()
        .meta({
          description:
            'Must be less than 2048 characters, and must not contain newline characters ("\\r" or "\\n").',
        }),
    ),
  })
  .meta({
    description:
      '<p>When included in a receipt rule, this action adds a header to the received email.</p> <p>For information about adding a header using a receipt rule, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-action-add-header.html">Amazon SES Developer Guide</a>.</p>',
  })

export type AddHeaderAction = z.infer<typeof AddHeaderActionSchema>

export const SNSActionEncodingSchema = z.enum(['UTF-8', 'Base64'])

export type SNSActionEncoding = z.infer<typeof SNSActionEncodingSchema>

export const SNSActionSchema = z
  .object({
    TopicArn: z.intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Amazon SNS topic to notify. An example of an Amazon SNS topic ARN is <code>arn:aws:sns:us-west-2:123456789012:MyTopic</code>. For more information about Amazon SNS topics, see the <a href="https://docs.aws.amazon.com/sns/latest/dg/CreateTopic.html">Amazon SNS Developer Guide</a>.',
        }),
    ),
    Encoding: z
      .intersection(
        SNSActionEncodingSchema,
        z
          .any()
          .meta({
            description:
              'The encoding to use for the email within the Amazon SNS notification. UTF-8 is easier to use, but may not preserve all special characters when a message was encoded with a different encoding format. Base64 preserves all special characters. The default value is UTF-8.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>When included in a receipt rule, this action publishes a notification to Amazon Simple Notification Service (Amazon SNS). This action includes a complete copy of the email content in the Amazon SNS notifications. Amazon SNS notifications for all other actions simply provide information about the email. They do not include the email content itself.</p> <p>If you own the Amazon SNS topic, you don\'t need to do anything to give Amazon SES permission to publish emails to it. However, if you don\'t own the Amazon SNS topic, you need to attach a policy to the topic to give Amazon SES permissions to access it. For information about giving permissions, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-permissions.html">Amazon SES Developer Guide</a>.</p> <important> <p>You can only publish emails that are 150 KB or less (including the header) to Amazon SNS. Larger emails will bounce. If you anticipate emails larger than 150 KB, use the S3 action instead.</p> </important> <p>For information about using a receipt rule to publish an Amazon SNS notification, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-action-sns.html">Amazon SES Developer Guide</a>.</p>',
  })

export type SNSAction = z.infer<typeof SNSActionSchema>

export const ReceiptActionSchema = z
  .object({
    S3Action: z
      .intersection(
        S3ActionSchema,
        z
          .any()
          .meta({
            description:
              'Saves the received message to an Amazon Simple Storage Service (Amazon S3) bucket and, optionally, publishes a notification to Amazon SNS.',
          }),
      )
      .exactOptional(),
    BounceAction: z
      .intersection(
        BounceActionSchema,
        z
          .any()
          .meta({
            description:
              'Rejects the received email by returning a bounce response to the sender and, optionally, publishes a notification to Amazon Simple Notification Service (Amazon SNS).',
          }),
      )
      .exactOptional(),
    WorkmailAction: z
      .intersection(
        WorkmailActionSchema,
        z
          .any()
          .meta({
            description:
              'Calls Amazon WorkMail and, optionally, publishes a notification to Amazon Amazon SNS.',
          }),
      )
      .exactOptional(),
    LambdaAction: z
      .intersection(
        LambdaActionSchema,
        z
          .any()
          .meta({
            description:
              'Calls an AWS Lambda function, and optionally, publishes a notification to Amazon SNS.',
          }),
      )
      .exactOptional(),
    StopAction: z
      .intersection(
        StopActionSchema,
        z
          .any()
          .meta({
            description:
              'Terminates the evaluation of the receipt rule set and optionally publishes a notification to Amazon SNS.',
          }),
      )
      .exactOptional(),
    AddHeaderAction: z
      .intersection(
        AddHeaderActionSchema,
        z.any().meta({ description: 'Adds a header to the received email.' }),
      )
      .exactOptional(),
    SNSAction: z
      .intersection(
        SNSActionSchema,
        z
          .any()
          .meta({
            description: 'Publishes the email content within a notification to Amazon SNS.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>An action that Amazon SES can take when it receives an email on behalf of one or more email addresses or domains that you own. An instance of this data type can represent only one action.</p> <p>For information about setting up receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-receipt-rules.html">Amazon SES Developer Guide</a>.</p>',
  })

export type ReceiptAction = z.infer<typeof ReceiptActionSchema>

export const ReceiptActionsListSchema = z.array(ReceiptActionSchema)

export type ReceiptActionsList = z.infer<typeof ReceiptActionsListSchema>

export const InvalidSnsTopicExceptionSchema = z.any()

export type InvalidSnsTopicException = z.infer<typeof InvalidSnsTopicExceptionSchema>

export const InvalidS3ConfigurationExceptionSchema = z.any()

export type InvalidS3ConfigurationException = z.infer<typeof InvalidS3ConfigurationExceptionSchema>

export const InvalidLambdaFunctionExceptionSchema = z.any()

export type InvalidLambdaFunctionException = z.infer<typeof InvalidLambdaFunctionExceptionSchema>

export const RuleDoesNotExistExceptionSchema = z.any()

export type RuleDoesNotExistException = z.infer<typeof RuleDoesNotExistExceptionSchema>

export const CreateReceiptRuleSetResponseSchema = z
  .object({})
  .meta({ description: 'An empty element returned on a successful request.' })

export type CreateReceiptRuleSetResponse = z.infer<typeof CreateReceiptRuleSetResponseSchema>

export const CreateTemplateResponseSchema = z.object({})

export type CreateTemplateResponse = z.infer<typeof CreateTemplateResponseSchema>

export const TemplateNameSchema = z.string()

export type TemplateName = z.infer<typeof TemplateNameSchema>

export const SubjectPartSchema = z.string()

export type SubjectPart = z.infer<typeof SubjectPartSchema>

export const TextPartSchema = z.string()

export type TextPart = z.infer<typeof TextPartSchema>

export const HtmlPartSchema = z.string()

export type HtmlPart = z.infer<typeof HtmlPartSchema>

export const InvalidTemplateExceptionSchema = z.any()

export type InvalidTemplateException = z.infer<typeof InvalidTemplateExceptionSchema>

export const DeleteConfigurationSetResponseSchema = z
  .object({})
  .meta({ description: 'An empty element returned on a successful request.' })

export type DeleteConfigurationSetResponse = z.infer<typeof DeleteConfigurationSetResponseSchema>

export const DeleteConfigurationSetEventDestinationResponseSchema = z
  .object({})
  .meta({ description: 'An empty element returned on a successful request.' })

export type DeleteConfigurationSetEventDestinationResponse = z.infer<
  typeof DeleteConfigurationSetEventDestinationResponseSchema
>

export const EventDestinationDoesNotExistExceptionSchema = z.any()

export type EventDestinationDoesNotExistException = z.infer<
  typeof EventDestinationDoesNotExistExceptionSchema
>

export const DeleteConfigurationSetTrackingOptionsResponseSchema = z
  .object({})
  .meta({ description: 'An empty element returned on a successful request.' })

export type DeleteConfigurationSetTrackingOptionsResponse = z.infer<
  typeof DeleteConfigurationSetTrackingOptionsResponseSchema
>

export const TrackingOptionsDoesNotExistExceptionSchema = z.any()

export type TrackingOptionsDoesNotExistException = z.infer<
  typeof TrackingOptionsDoesNotExistExceptionSchema
>

export const DeleteIdentityResponseSchema = z
  .object({})
  .meta({ description: 'An empty element returned on a successful request.' })

export type DeleteIdentityResponse = z.infer<typeof DeleteIdentityResponseSchema>

export const DeleteIdentityPolicyResponseSchema = z
  .object({})
  .meta({ description: 'An empty element returned on a successful request.' })

export type DeleteIdentityPolicyResponse = z.infer<typeof DeleteIdentityPolicyResponseSchema>

export const DeleteReceiptFilterResponseSchema = z
  .object({})
  .meta({ description: 'An empty element returned on a successful request.' })

export type DeleteReceiptFilterResponse = z.infer<typeof DeleteReceiptFilterResponseSchema>

export const DeleteReceiptRuleResponseSchema = z
  .object({})
  .meta({ description: 'An empty element returned on a successful request.' })

export type DeleteReceiptRuleResponse = z.infer<typeof DeleteReceiptRuleResponseSchema>

export const DeleteReceiptRuleSetResponseSchema = z
  .object({})
  .meta({ description: 'An empty element returned on a successful request.' })

export type DeleteReceiptRuleSetResponse = z.infer<typeof DeleteReceiptRuleSetResponseSchema>

export const CannotDeleteExceptionSchema = z.any()

export type CannotDeleteException = z.infer<typeof CannotDeleteExceptionSchema>

export const DeleteTemplateResponseSchema = z.object({})

export type DeleteTemplateResponse = z.infer<typeof DeleteTemplateResponseSchema>

export const ReceiptRuleSetNameSchema = z.string()

export type ReceiptRuleSetName = z.infer<typeof ReceiptRuleSetNameSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const ReceiptRuleSetMetadataSchema = z
  .object({
    Name: z
      .intersection(
        ReceiptRuleSetNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the receipt rule set. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Start and end with a letter or number.</p> </li> <li> <p>Contain less than 64 characters.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    CreatedTimestamp: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time the receipt rule set was created.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Information about a receipt rule set.</p> <p>A receipt rule set is a collection of rules that specify what Amazon SES should do with mail it receives on behalf of your account\'s verified domains.</p> <p>For information about setting up receipt rule sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-receipt-rule-set.html">Amazon SES Developer Guide</a>.</p>',
  })

export type ReceiptRuleSetMetadata = z.infer<typeof ReceiptRuleSetMetadataSchema>

export const ReceiptRuleSchema = z
  .object({
    Name: z.intersection(
      ReceiptRuleNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the receipt rule. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Start and end with a letter or number.</p> </li> <li> <p>Contain less than 64 characters.</p> </li> </ul>',
        }),
    ),
    Enabled: z
      .intersection(
        EnabledSchema,
        z
          .any()
          .meta({
            description:
              'If <code>true</code>, the receipt rule is active. The default value is <code>false</code>.',
          }),
      )
      .exactOptional(),
    TlsPolicy: z
      .intersection(
        TlsPolicySchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether Amazon SES should require that incoming email is delivered over a connection encrypted with Transport Layer Security (TLS). If this parameter is set to <code>Require</code>, Amazon SES will bounce emails that are not received over TLS. The default is <code>Optional</code>.',
          }),
      )
      .exactOptional(),
    Recipients: z
      .intersection(
        RecipientsListSchema,
        z
          .any()
          .meta({
            description:
              'The recipient domains and email addresses that the receipt rule applies to. If this field is not specified, this rule will match all recipients under all verified domains.',
          }),
      )
      .exactOptional(),
    Actions: z
      .intersection(
        ReceiptActionsListSchema,
        z
          .any()
          .meta({
            description:
              'An ordered list of actions to perform on messages that match at least one of the recipient email addresses or domains specified in the receipt rule.',
          }),
      )
      .exactOptional(),
    ScanEnabled: z
      .intersection(
        EnabledSchema,
        z
          .any()
          .meta({
            description:
              'If <code>true</code>, then messages that this receipt rule applies to are scanned for spam and viruses. The default value is <code>false</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Receipt rules enable you to specify which actions Amazon SES should take when it receives mail on behalf of one or more email addresses or domains that you own.</p> <p>Each receipt rule defines a set of email addresses or domains that it applies to. If the email addresses or domains match at least one recipient address of the message, Amazon SES executes all of the receipt rule\'s actions on the message.</p> <p>For information about setting up receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-receipt-rules.html">Amazon SES Developer Guide</a>.</p>',
  })

export type ReceiptRule = z.infer<typeof ReceiptRuleSchema>

export const ReceiptRulesListSchema = z.array(ReceiptRuleSchema)

export type ReceiptRulesList = z.infer<typeof ReceiptRulesListSchema>

export const DescribeActiveReceiptRuleSetResponseSchema = z
  .object({
    Metadata: z
      .intersection(
        ReceiptRuleSetMetadataSchema,
        z
          .any()
          .meta({
            description:
              'The metadata for the currently active receipt rule set. The metadata consists of the rule set name and a timestamp of when the rule set was created.',
          }),
      )
      .exactOptional(),
    Rules: z
      .intersection(
        ReceiptRulesListSchema,
        z.any().meta({ description: 'The receipt rules that belong to the active rule set.' }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type DescribeActiveReceiptRuleSetResponse = z.infer<
  typeof DescribeActiveReceiptRuleSetResponseSchema
>

export const ConfigurationSetSchema = z
  .object({
    Name: z.intersection(
      ConfigurationSetNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the configuration set. The name must meet the following requirements:</p> <ul> <li> <p>Contain only letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Contain 64 characters or fewer.</p> </li> </ul>',
        }),
    ),
  })
  .meta({
    description:
      '<p>The name of the configuration set.</p> <p>Configuration sets let you create groups of rules that you can apply to the emails you send using Amazon SES. For more information about using configuration sets, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/using-configuration-sets.html">Using Amazon SES Configuration Sets</a> in the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/">Amazon SES Developer Guide</a>.</p>',
  })

export type ConfigurationSet = z.infer<typeof ConfigurationSetSchema>

export const EventDestinationSchema = z
  .object({
    Name: z.intersection(
      EventDestinationNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the event destination. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Contain less than 64 characters.</p> </li> </ul>',
        }),
    ),
    Enabled: z
      .intersection(
        EnabledSchema,
        z
          .any()
          .meta({
            description:
              'Sets whether Amazon SES publishes events to this destination when you send an email with the associated configuration set. Set to <code>true</code> to enable publishing to this destination; set to <code>false</code> to prevent publishing to this destination. The default value is <code>false</code>.',
          }),
      )
      .exactOptional(),
    MatchingEventTypes: z.intersection(
      EventTypesSchema,
      z
        .any()
        .meta({
          description: 'The type of email sending events to publish to the event destination.',
        }),
    ),
    KinesisFirehoseDestination: z
      .intersection(
        KinesisFirehoseDestinationSchema,
        z
          .any()
          .meta({
            description:
              'An object that contains the delivery stream ARN and the IAM role ARN associated with an Amazon Kinesis Firehose event destination.',
          }),
      )
      .exactOptional(),
    CloudWatchDestination: z
      .intersection(
        CloudWatchDestinationSchema,
        z
          .any()
          .meta({
            description:
              'An object that contains the names, default values, and sources of the dimensions associated with an Amazon CloudWatch event destination.',
          }),
      )
      .exactOptional(),
    SNSDestination: z
      .intersection(
        SNSDestinationSchema,
        z
          .any()
          .meta({
            description:
              'An object that contains the topic ARN associated with an Amazon Simple Notification Service (Amazon SNS) event destination.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains information about the event destination that the specified email sending events will be published to.</p> <note> <p>When you create or update an event destination, you must provide one, and only one, destination. The destination can be Amazon CloudWatch, Amazon Kinesis Firehose or Amazon Simple Notification Service (Amazon SNS).</p> </note> <p>Event destinations are associated with configuration sets, which enable you to publish email sending events to Amazon CloudWatch, Amazon Kinesis Firehose, or Amazon Simple Notification Service (Amazon SNS). For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p>',
  })

export type EventDestination = z.infer<typeof EventDestinationSchema>

export const EventDestinationsSchema = z.array(EventDestinationSchema)

export type EventDestinations = z.infer<typeof EventDestinationsSchema>

export const TrackingOptionsSchema = z
  .object({
    CustomRedirectDomain: z
      .intersection(
        CustomRedirectDomainSchema,
        z
          .any()
          .meta({
            description:
              'The custom subdomain that will be used to redirect email recipients to the Amazon SES event tracking domain.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A domain that is used to redirect email recipients to an Amazon SES-operated domain. This domain captures open and click events generated by Amazon SES emails.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/configure-custom-open-click-domains.html">Configuring Custom Domains to Handle Open and Click Tracking</a> in the <i>Amazon SES Developer Guide</i>.</p>',
  })

export type TrackingOptions = z.infer<typeof TrackingOptionsSchema>

export const DeliveryOptionsSchema = z
  .object({
    TlsPolicy: z
      .intersection(
        TlsPolicySchema,
        z
          .any()
          .meta({
            description:
              "Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS). If the value is <code>Require</code>, messages are only delivered if a TLS connection can be established. If the value is <code>Optional</code>, messages can be delivered in plain text if a TLS connection can't be established.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS).',
  })

export type DeliveryOptions = z.infer<typeof DeliveryOptionsSchema>

export const LastFreshStartSchema = z.iso.datetime({ offset: true })

export type LastFreshStart = z.infer<typeof LastFreshStartSchema>

export const ReputationOptionsSchema = z
  .object({
    SendingEnabled: z
      .intersection(
        EnabledSchema,
        z
          .any()
          .meta({
            description:
              'Describes whether email sending is enabled or disabled for the configuration set. If the value is <code>true</code>, then Amazon SES will send emails that use the configuration set. If the value is <code>false</code>, Amazon SES will not send emails that use the configuration set. The default value is <code>true</code>. You can change this setting using <a>UpdateConfigurationSetSendingEnabled</a>.',
          }),
      )
      .exactOptional(),
    ReputationMetricsEnabled: z
      .intersection(
        EnabledSchema,
        z
          .any()
          .meta({
            description:
              '<p>Describes whether or not Amazon SES publishes reputation metrics for the configuration set, such as bounce and complaint rates, to Amazon CloudWatch.</p> <p>If the value is <code>true</code>, reputation metrics are published. If the value is <code>false</code>, reputation metrics are not published. The default value is <code>false</code>.</p>',
          }),
      )
      .exactOptional(),
    LastFreshStart: z
      .intersection(
        LastFreshStartSchema,
        z
          .any()
          .meta({
            description:
              '<p>The date and time at which the reputation metrics for the configuration set were last reset. Resetting these metrics is known as a <i>fresh start</i>.</p> <p>When you disable email sending for a configuration set using <a>UpdateConfigurationSetSendingEnabled</a> and later re-enable it, the reputation metrics for the configuration set (but not for the entire Amazon SES account) are reset.</p> <p>If email sending for the configuration set has never been disabled and later re-enabled, the value of this attribute is <code>null</code>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains information about the reputation settings for a configuration set.',
  })

export type ReputationOptions = z.infer<typeof ReputationOptionsSchema>

export const DescribeConfigurationSetResponseSchema = z
  .object({
    ConfigurationSet: z
      .intersection(
        ConfigurationSetSchema,
        z
          .any()
          .meta({
            description:
              'The configuration set object associated with the specified configuration set.',
          }),
      )
      .exactOptional(),
    EventDestinations: z
      .intersection(
        EventDestinationsSchema,
        z
          .any()
          .meta({
            description: 'A list of event destinations associated with the configuration set. ',
          }),
      )
      .exactOptional(),
    TrackingOptions: z
      .intersection(
        TrackingOptionsSchema,
        z
          .any()
          .meta({
            description:
              'The name of the custom open and click tracking domain associated with the configuration set.',
          }),
      )
      .exactOptional(),
    DeliveryOptions: DeliveryOptionsSchema.exactOptional(),
    ReputationOptions: z
      .intersection(
        ReputationOptionsSchema,
        z
          .any()
          .meta({
            description:
              'An object that represents the reputation settings for the configuration set. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the details of a configuration set. Configuration sets enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.',
  })

export type DescribeConfigurationSetResponse = z.infer<
  typeof DescribeConfigurationSetResponseSchema
>

export const ConfigurationSetAttributeSchema = z.enum([
  'eventDestinations',
  'trackingOptions',
  'deliveryOptions',
  'reputationOptions',
])

export type ConfigurationSetAttribute = z.infer<typeof ConfigurationSetAttributeSchema>

export const DescribeReceiptRuleResponseSchema = z
  .object({
    Rule: z
      .intersection(
        ReceiptRuleSchema,
        z
          .any()
          .meta({
            description:
              "A data structure that contains the specified receipt rule's name, actions, recipients, domains, enabled status, scan status, and Transport Layer Security (TLS) policy.",
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type DescribeReceiptRuleResponse = z.infer<typeof DescribeReceiptRuleResponseSchema>

export const DescribeReceiptRuleSetResponseSchema = z
  .object({
    Metadata: z
      .intersection(
        ReceiptRuleSetMetadataSchema,
        z
          .any()
          .meta({
            description:
              'The metadata for the receipt rule set, which consists of the rule set name and the timestamp of when the rule set was created.',
          }),
      )
      .exactOptional(),
    Rules: z
      .intersection(
        ReceiptRulesListSchema,
        z
          .any()
          .meta({
            description:
              'A list of the receipt rules that belong to the specified receipt rule set.',
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type DescribeReceiptRuleSetResponse = z.infer<typeof DescribeReceiptRuleSetResponseSchema>

export const GetAccountSendingEnabledResponseSchema = z
  .object({
    Enabled: z
      .intersection(
        EnabledSchema,
        z
          .any()
          .meta({
            description:
              'Describes whether email sending is enabled or disabled for your Amazon SES account in the current AWS Region.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a request to return the email sending status for your Amazon SES account in the current AWS Region.',
    examples: [{ Enabled: true }],
  })

export type GetAccountSendingEnabledResponse = z.infer<
  typeof GetAccountSendingEnabledResponseSchema
>

export const FromAddressSchema = z.string()

export type FromAddress = z.infer<typeof FromAddressSchema>

export const SubjectSchema = z.string()

export type Subject = z.infer<typeof SubjectSchema>

export const TemplateContentSchema = z.string()

export type TemplateContent = z.infer<typeof TemplateContentSchema>

export const SuccessRedirectionURLSchema = z.string()

export type SuccessRedirectionURL = z.infer<typeof SuccessRedirectionURLSchema>

export const FailureRedirectionURLSchema = z.string()

export type FailureRedirectionURL = z.infer<typeof FailureRedirectionURLSchema>

export const GetCustomVerificationEmailTemplateResponseSchema = z
  .object({
    TemplateName: z
      .intersection(
        TemplateNameSchema,
        z.any().meta({ description: 'The name of the custom verification email template.' }),
      )
      .exactOptional(),
    FromEmailAddress: z
      .intersection(
        FromAddressSchema,
        z
          .any()
          .meta({
            description: 'The email address that the custom verification email is sent from.',
          }),
      )
      .exactOptional(),
    TemplateSubject: z
      .intersection(
        SubjectSchema,
        z.any().meta({ description: 'The subject line of the custom verification email.' }),
      )
      .exactOptional(),
    TemplateContent: z
      .intersection(
        TemplateContentSchema,
        z.any().meta({ description: 'The content of the custom verification email.' }),
      )
      .exactOptional(),
    SuccessRedirectionURL: z
      .intersection(
        SuccessRedirectionURLSchema,
        z
          .any()
          .meta({
            description:
              'The URL that the recipient of the verification email is sent to if his or her address is successfully verified.',
          }),
      )
      .exactOptional(),
    FailureRedirectionURL: z
      .intersection(
        FailureRedirectionURLSchema,
        z
          .any()
          .meta({
            description:
              'The URL that the recipient of the verification email is sent to if his or her address is not successfully verified.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The content of the custom verification email template.' })

export type GetCustomVerificationEmailTemplateResponse = z.infer<
  typeof GetCustomVerificationEmailTemplateResponseSchema
>

export const CustomVerificationEmailTemplateDoesNotExistExceptionSchema = z.any()

export type CustomVerificationEmailTemplateDoesNotExistException = z.infer<
  typeof CustomVerificationEmailTemplateDoesNotExistExceptionSchema
>

export const VerificationStatusSchema = z.enum([
  'Pending',
  'Success',
  'Failed',
  'TemporaryFailure',
  'NotStarted',
])

export type VerificationStatus = z.infer<typeof VerificationStatusSchema>

export const VerificationTokenSchema = z.string()

export type VerificationToken = z.infer<typeof VerificationTokenSchema>

export const VerificationTokenListSchema = z.array(VerificationTokenSchema)

export type VerificationTokenList = z.infer<typeof VerificationTokenListSchema>

export const IdentityDkimAttributesSchema = z
  .object({
    DkimEnabled: z.intersection(
      EnabledSchema,
      z
        .any()
        .meta({
          description:
            "Is true if DKIM signing is enabled for email sent from the identity. It's false otherwise. The default value is true.",
        }),
    ),
    DkimVerificationStatus: z.intersection(
      VerificationStatusSchema,
      z
        .any()
        .meta({
          description:
            "Describes whether Amazon SES has successfully verified the DKIM DNS records (tokens) published in the domain name's DNS. (This only applies to domain identities, not email address identities.)",
        }),
    ),
    DkimTokens: z
      .intersection(
        VerificationTokenListSchema,
        z
          .any()
          .meta({
            description:
              '<p>A set of character strings that represent the domain\'s identity. Using these tokens, you need to create DNS CNAME records that point to DKIM public keys that are hosted by Amazon SES. Amazon Web Services eventually detects that you\'ve updated your DNS records. This detection process might take up to 72 hours. After successful detection, Amazon SES is able to DKIM-sign email originating from that domain. (This only applies to domain identities, not email address identities.)</p> <p>For more information about creating DNS records using DKIM tokens, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Amazon SES Developer Guide</a>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the DKIM attributes of a verified email address or a domain.' })

export type IdentityDkimAttributes = z.infer<typeof IdentityDkimAttributesSchema>

export const DkimAttributesSchema = z.record(z.string(), IdentityDkimAttributesSchema)

export type DkimAttributes = z.infer<typeof DkimAttributesSchema>

export const GetIdentityDkimAttributesResponseSchema = z
  .object({
    DkimAttributes: z.intersection(
      DkimAttributesSchema,
      z.any().meta({ description: 'The DKIM attributes for an email address or a domain.' }),
    ),
  })
  .meta({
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
  })

export type GetIdentityDkimAttributesResponse = z.infer<
  typeof GetIdentityDkimAttributesResponseSchema
>

export const IdentitySchema = z.string()

export type Identity = z.infer<typeof IdentitySchema>

export const MailFromDomainNameSchema = z.string()

export type MailFromDomainName = z.infer<typeof MailFromDomainNameSchema>

export const CustomMailFromStatusSchema = z.enum([
  'Pending',
  'Success',
  'Failed',
  'TemporaryFailure',
])

export type CustomMailFromStatus = z.infer<typeof CustomMailFromStatusSchema>

export const BehaviorOnMXFailureSchema = z.enum(['UseDefaultValue', 'RejectMessage'])

export type BehaviorOnMXFailure = z.infer<typeof BehaviorOnMXFailureSchema>

export const IdentityMailFromDomainAttributesSchema = z
  .object({
    MailFromDomain: z.intersection(
      MailFromDomainNameSchema,
      z
        .any()
        .meta({
          description: 'The custom MAIL FROM domain that the identity is configured to use.',
        }),
    ),
    MailFromDomainStatus: z.intersection(
      CustomMailFromStatusSchema,
      z
        .any()
        .meta({
          description:
            'The state that indicates whether Amazon SES has successfully read the MX record required for custom MAIL FROM domain setup. If the state is <code>Success</code>, Amazon SES uses the specified custom MAIL FROM domain when the verified identity sends an email. All other states indicate that Amazon SES takes the action described by <code>BehaviorOnMXFailure</code>.',
        }),
    ),
    BehaviorOnMXFailure: z.intersection(
      BehaviorOnMXFailureSchema,
      z
        .any()
        .meta({
          description:
            '<p>The action that Amazon SES takes if it cannot successfully read the required MX record when you send an email. A value of <code>UseDefaultValue</code> indicates that if Amazon SES cannot read the required MX record, it uses amazonses.com (or a subdomain of that) as the MAIL FROM domain. A value of <code>RejectMessage</code> indicates that if Amazon SES cannot read the required MX record, Amazon SES returns a <code>MailFromDomainNotVerified</code> error and does not send the email.</p> <p>The custom MAIL FROM setup states that result in this behavior are <code>Pending</code>, <code>Failed</code>, and <code>TemporaryFailure</code>.</p>',
        }),
    ),
  })
  .meta({
    description:
      'Represents the custom MAIL FROM domain attributes of a verified identity (email address or domain).',
  })

export type IdentityMailFromDomainAttributes = z.infer<
  typeof IdentityMailFromDomainAttributesSchema
>

export const MailFromDomainAttributesSchema = z.record(
  z.string(),
  IdentityMailFromDomainAttributesSchema,
)

export type MailFromDomainAttributes = z.infer<typeof MailFromDomainAttributesSchema>

export const GetIdentityMailFromDomainAttributesResponseSchema = z
  .object({
    MailFromDomainAttributes: z.intersection(
      MailFromDomainAttributesSchema,
      z.any().meta({ description: 'A map of identities to custom MAIL FROM attributes.' }),
    ),
  })
  .meta({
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
  })

export type GetIdentityMailFromDomainAttributesResponse = z.infer<
  typeof GetIdentityMailFromDomainAttributesResponseSchema
>

export const NotificationTopicSchema = z.string()

export type NotificationTopic = z.infer<typeof NotificationTopicSchema>

export const IdentityNotificationAttributesSchema = z
  .object({
    BounceTopic: z.intersection(
      NotificationTopicSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Amazon SNS topic where Amazon SES will publish bounce notifications.',
        }),
    ),
    ComplaintTopic: z.intersection(
      NotificationTopicSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Amazon SNS topic where Amazon SES will publish complaint notifications.',
        }),
    ),
    DeliveryTopic: z.intersection(
      NotificationTopicSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Amazon SNS topic where Amazon SES will publish delivery notifications.',
        }),
    ),
    ForwardingEnabled: z.intersection(
      EnabledSchema,
      z
        .any()
        .meta({
          description:
            'Describes whether Amazon SES will forward bounce and complaint notifications as email. <code>true</code> indicates that Amazon SES will forward bounce and complaint notifications as email, while <code>false</code> indicates that bounce and complaint notifications will be published only to the specified bounce and complaint Amazon SNS topics.',
        }),
    ),
    HeadersInBounceNotificationsEnabled: z
      .intersection(
        EnabledSchema,
        z
          .any()
          .meta({
            description:
              'Describes whether Amazon SES includes the original email headers in Amazon SNS notifications of type <code>Bounce</code>. A value of <code>true</code> specifies that Amazon SES will include headers in bounce notifications, and a value of <code>false</code> specifies that Amazon SES will not include headers in bounce notifications.',
          }),
      )
      .exactOptional(),
    HeadersInComplaintNotificationsEnabled: z
      .intersection(
        EnabledSchema,
        z
          .any()
          .meta({
            description:
              'Describes whether Amazon SES includes the original email headers in Amazon SNS notifications of type <code>Complaint</code>. A value of <code>true</code> specifies that Amazon SES will include headers in complaint notifications, and a value of <code>false</code> specifies that Amazon SES will not include headers in complaint notifications.',
          }),
      )
      .exactOptional(),
    HeadersInDeliveryNotificationsEnabled: z
      .intersection(
        EnabledSchema,
        z
          .any()
          .meta({
            description:
              'Describes whether Amazon SES includes the original email headers in Amazon SNS notifications of type <code>Delivery</code>. A value of <code>true</code> specifies that Amazon SES will include headers in delivery notifications, and a value of <code>false</code> specifies that Amazon SES will not include headers in delivery notifications.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the notification attributes of an identity, including whether an identity has Amazon Simple Notification Service (Amazon SNS) topics set for bounce, complaint, and/or delivery notifications, and whether feedback forwarding is enabled for bounce and complaint notifications.',
  })

export type IdentityNotificationAttributes = z.infer<typeof IdentityNotificationAttributesSchema>

export const NotificationAttributesSchema = z.record(
  z.string(),
  IdentityNotificationAttributesSchema,
)

export type NotificationAttributes = z.infer<typeof NotificationAttributesSchema>

export const GetIdentityNotificationAttributesResponseSchema = z
  .object({
    NotificationAttributes: z.intersection(
      NotificationAttributesSchema,
      z.any().meta({ description: 'A map of Identity to IdentityNotificationAttributes.' }),
    ),
  })
  .meta({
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
  })

export type GetIdentityNotificationAttributesResponse = z.infer<
  typeof GetIdentityNotificationAttributesResponseSchema
>

export const PolicySchema = z.string().min(1)

export type Policy = z.infer<typeof PolicySchema>

export const PolicyMapSchema = z.record(z.string(), PolicySchema)

export type PolicyMap = z.infer<typeof PolicyMapSchema>

export const GetIdentityPoliciesResponseSchema = z
  .object({
    Policies: z.intersection(
      PolicyMapSchema,
      z.any().meta({ description: 'A map of policy names to policies.' }),
    ),
  })
  .meta({
    description: 'Represents the requested sending authorization policies.',
    examples: [
      {
        Policies: {
          MyPolicy:
            '{"Version":"2008-10-17","Statement":[{"Sid":"stmt1469123904194","Effect":"Allow","Principal":{"AWS":"arn:aws:iam::123456789012:root"},"Action":["ses:SendEmail","ses:SendRawEmail"],"Resource":"arn:aws:ses:us-east-1:EXAMPLE65304:identity/example.com"}]}',
        },
      },
    ],
  })

export type GetIdentityPoliciesResponse = z.infer<typeof GetIdentityPoliciesResponseSchema>

export const PolicyNameSchema = z.string().min(1).max(64)

export type PolicyName = z.infer<typeof PolicyNameSchema>

export const IdentityVerificationAttributesSchema = z
  .object({
    VerificationStatus: z.intersection(
      VerificationStatusSchema,
      z
        .any()
        .meta({
          description:
            'The verification status of the identity: "Pending", "Success", "Failed", or "TemporaryFailure".',
        }),
    ),
    VerificationToken: z
      .intersection(
        VerificationTokenSchema,
        z
          .any()
          .meta({
            description:
              'The verification token for a domain identity. Null for email address identities.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the verification attributes of a single identity.' })

export type IdentityVerificationAttributes = z.infer<typeof IdentityVerificationAttributesSchema>

export const VerificationAttributesSchema = z.record(
  z.string(),
  IdentityVerificationAttributesSchema,
)

export type VerificationAttributes = z.infer<typeof VerificationAttributesSchema>

export const GetIdentityVerificationAttributesResponseSchema = z
  .object({
    VerificationAttributes: z.intersection(
      VerificationAttributesSchema,
      z
        .any()
        .meta({ description: 'A map of Identities to IdentityVerificationAttributes objects.' }),
    ),
  })
  .meta({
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
  })

export type GetIdentityVerificationAttributesResponse = z.infer<
  typeof GetIdentityVerificationAttributesResponseSchema
>

export const Max24HourSendSchema = z.number()

export type Max24HourSend = z.infer<typeof Max24HourSendSchema>

export const MaxSendRateSchema = z.number()

export type MaxSendRate = z.infer<typeof MaxSendRateSchema>

export const SentLast24HoursSchema = z.number()

export type SentLast24Hours = z.infer<typeof SentLast24HoursSchema>

export const GetSendQuotaResponseSchema = z
  .object({
    Max24HourSend: z
      .intersection(
        Max24HourSendSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of emails the user is allowed to send in a 24-hour interval. A value of -1 signifies an unlimited quota.',
          }),
      )
      .exactOptional(),
    MaxSendRate: z
      .intersection(
        MaxSendRateSchema,
        z
          .any()
          .meta({
            description:
              "<p>The maximum number of emails that Amazon SES can accept from the user's account per second.</p> <note> <p>The rate at which Amazon SES accepts the user's messages might be less than the maximum send rate.</p> </note>",
          }),
      )
      .exactOptional(),
    SentLast24Hours: z
      .intersection(
        SentLast24HoursSchema,
        z.any().meta({ description: 'The number of emails sent during the previous 24 hours.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents your Amazon SES daily sending quota, maximum send rate, and the number of emails you have sent in the last 24 hours.',
    examples: [{ Max24HourSend: 200, MaxSendRate: 1, SentLast24Hours: 1 }],
  })

export type GetSendQuotaResponse = z.infer<typeof GetSendQuotaResponseSchema>

export const CounterSchema = z.int()

export type Counter = z.infer<typeof CounterSchema>

export const SendDataPointSchema = z
  .object({
    Timestamp: z
      .intersection(TimestampSchema, z.any().meta({ description: 'Time of the data point.' }))
      .exactOptional(),
    DeliveryAttempts: z
      .intersection(
        CounterSchema,
        z.any().meta({ description: 'Number of emails that have been sent.' }),
      )
      .exactOptional(),
    Bounces: z
      .intersection(
        CounterSchema,
        z.any().meta({ description: 'Number of emails that have bounced.' }),
      )
      .exactOptional(),
    Complaints: z
      .intersection(
        CounterSchema,
        z
          .any()
          .meta({ description: 'Number of unwanted emails that were rejected by recipients.' }),
      )
      .exactOptional(),
    Rejects: z
      .intersection(
        CounterSchema,
        z.any().meta({ description: 'Number of emails rejected by Amazon SES.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents sending statistics data. Each <code>SendDataPoint</code> contains statistics for a 15-minute period of sending activity. ',
  })

export type SendDataPoint = z.infer<typeof SendDataPointSchema>

export const SendDataPointListSchema = z.array(SendDataPointSchema)

export type SendDataPointList = z.infer<typeof SendDataPointListSchema>

export const GetSendStatisticsResponseSchema = z
  .object({
    SendDataPoints: z
      .intersection(
        SendDataPointListSchema,
        z
          .any()
          .meta({
            description: 'A list of data points, each of which represents 15 minutes of activity.',
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type GetSendStatisticsResponse = z.infer<typeof GetSendStatisticsResponseSchema>

export const TemplateSchema = z
  .object({
    TemplateName: z.intersection(
      TemplateNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
        }),
    ),
    SubjectPart: z
      .intersection(
        SubjectPartSchema,
        z.any().meta({ description: 'The subject line of the email.' }),
      )
      .exactOptional(),
    TextPart: z
      .intersection(
        TextPartSchema,
        z
          .any()
          .meta({
            description:
              'The email body that will be visible to recipients whose email clients do not display HTML.',
          }),
      )
      .exactOptional(),
    HtmlPart: z
      .intersection(HtmlPartSchema, z.any().meta({ description: 'The HTML body of the email.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'The content of the email, composed of a subject line, an HTML part, and a text-only part.',
  })

export type Template = z.infer<typeof TemplateSchema>

export const GetTemplateResponseSchema = z.object({ Template: TemplateSchema.exactOptional() })

export type GetTemplateResponse = z.infer<typeof GetTemplateResponseSchema>

export const TemplateDoesNotExistExceptionSchema = z.any()

export type TemplateDoesNotExistException = z.infer<typeof TemplateDoesNotExistExceptionSchema>

export const ConfigurationSetsSchema = z.array(ConfigurationSetSchema)

export type ConfigurationSets = z.infer<typeof ConfigurationSetsSchema>

export const NextTokenSchema = z.string()

export type NextToken = z.infer<typeof NextTokenSchema>

export const ListConfigurationSetsResponseSchema = z
  .object({
    ConfigurationSets: z
      .intersection(
        ConfigurationSetsSchema,
        z.any().meta({ description: 'A list of configuration sets.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'A token indicating that there are additional configuration sets available to be listed. Pass this token to successive calls of <code>ListConfigurationSets</code>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A list of configuration sets associated with your AWS account. Configuration sets enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.',
  })

export type ListConfigurationSetsResponse = z.infer<typeof ListConfigurationSetsResponseSchema>

export const CustomVerificationEmailTemplateSchema = z
  .object({
    TemplateName: z
      .intersection(
        TemplateNameSchema,
        z.any().meta({ description: 'The name of the custom verification email template.' }),
      )
      .exactOptional(),
    FromEmailAddress: z
      .intersection(
        FromAddressSchema,
        z
          .any()
          .meta({
            description: 'The email address that the custom verification email is sent from.',
          }),
      )
      .exactOptional(),
    TemplateSubject: z
      .intersection(
        SubjectSchema,
        z.any().meta({ description: 'The subject line of the custom verification email.' }),
      )
      .exactOptional(),
    SuccessRedirectionURL: z
      .intersection(
        SuccessRedirectionURLSchema,
        z
          .any()
          .meta({
            description:
              'The URL that the recipient of the verification email is sent to if his or her address is successfully verified.',
          }),
      )
      .exactOptional(),
    FailureRedirectionURL: z
      .intersection(
        FailureRedirectionURLSchema,
        z
          .any()
          .meta({
            description:
              'The URL that the recipient of the verification email is sent to if his or her address is not successfully verified.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about a custom verification email template.' })

export type CustomVerificationEmailTemplate = z.infer<typeof CustomVerificationEmailTemplateSchema>

export const CustomVerificationEmailTemplatesSchema = z.array(CustomVerificationEmailTemplateSchema)

export type CustomVerificationEmailTemplates = z.infer<
  typeof CustomVerificationEmailTemplatesSchema
>

export const ListCustomVerificationEmailTemplatesResponseSchema = z
  .object({
    CustomVerificationEmailTemplates: z
      .intersection(
        CustomVerificationEmailTemplatesSchema,
        z
          .any()
          .meta({
            description:
              'A list of the custom verification email templates that exist in your account.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'A token indicating that there are additional custom verification email templates available to be listed. Pass this token to a subsequent call to <code>ListTemplates</code> to retrieve the next 50 custom verification email templates.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of custom verification email templates.' })

export type ListCustomVerificationEmailTemplatesResponse = z.infer<
  typeof ListCustomVerificationEmailTemplatesResponseSchema
>

export const IdentityListSchema = z.array(IdentitySchema)

export type IdentityList = z.infer<typeof IdentityListSchema>

export const ListIdentitiesResponseSchema = z
  .object({
    Identities: z.intersection(
      IdentityListSchema,
      z.any().meta({ description: 'A list of identities.' }),
    ),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z.any().meta({ description: 'The token used for pagination.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A list of all identities that you have attempted to verify under your AWS account, regardless of verification status.',
    examples: [{ Identities: ['user@example.com'], NextToken: '' }],
  })

export type ListIdentitiesResponse = z.infer<typeof ListIdentitiesResponseSchema>

export const PolicyNameListSchema = z.array(PolicyNameSchema)

export type PolicyNameList = z.infer<typeof PolicyNameListSchema>

export const ListIdentityPoliciesResponseSchema = z
  .object({
    PolicyNames: z.intersection(
      PolicyNameListSchema,
      z
        .any()
        .meta({ description: 'A list of names of policies that apply to the specified identity.' }),
    ),
  })
  .meta({
    description: 'A list of names of sending authorization policies that apply to an identity.',
    examples: [{ PolicyNames: ['MyPolicy'] }],
  })

export type ListIdentityPoliciesResponse = z.infer<typeof ListIdentityPoliciesResponseSchema>

export const ReceiptFilterSchema = z
  .object({
    Name: z.intersection(
      ReceiptFilterNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the IP address filter. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Start and end with a letter or number.</p> </li> <li> <p>Contain less than 64 characters.</p> </li> </ul>',
        }),
    ),
    IpFilter: z.intersection(
      ReceiptIpFilterSchema,
      z
        .any()
        .meta({
          description:
            'A structure that provides the IP addresses to block or allow, and whether to block or allow incoming mail from them.',
        }),
    ),
  })
  .meta({
    description:
      '<p>A receipt IP address filter enables you to specify whether to accept or reject mail originating from an IP address or range of IP addresses.</p> <p>For information about setting up IP address filters, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-ip-filters.html">Amazon SES Developer Guide</a>.</p>',
  })

export type ReceiptFilter = z.infer<typeof ReceiptFilterSchema>

export const ReceiptFilterListSchema = z.array(ReceiptFilterSchema)

export type ReceiptFilterList = z.infer<typeof ReceiptFilterListSchema>

export const ListReceiptFiltersResponseSchema = z
  .object({
    Filters: z
      .intersection(
        ReceiptFilterListSchema,
        z
          .any()
          .meta({
            description:
              'A list of IP address filter data structures, which each consist of a name, an IP address range, and whether to allow or block mail from it.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'A list of IP address filters that exist under your AWS account.',
    examples: [
      { Filters: [{ IpFilter: { Cidr: '1.2.3.4/24', Policy: 'Block' }, Name: 'MyFilter' }] },
    ],
  })

export type ListReceiptFiltersResponse = z.infer<typeof ListReceiptFiltersResponseSchema>

export const ReceiptRuleSetsListsSchema = z.array(ReceiptRuleSetMetadataSchema)

export type ReceiptRuleSetsLists = z.infer<typeof ReceiptRuleSetsListsSchema>

export const ListReceiptRuleSetsResponseSchema = z
  .object({
    RuleSets: z
      .intersection(
        ReceiptRuleSetsListsSchema,
        z
          .any()
          .meta({
            description:
              'The metadata for the currently active receipt rule set. The metadata consists of the rule set name and the timestamp of when the rule set was created.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'A token indicating that there are additional receipt rule sets available to be listed. Pass this token to successive calls of <code>ListReceiptRuleSets</code> to retrieve up to 100 receipt rule sets at a time.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'A list of receipt rule sets that exist under your AWS account.',
    examples: [
      {
        NextToken: '',
        RuleSets: [{ CreatedTimestamp: '2016-07-15T16:25:59.607Z', Name: 'MyRuleSet' }],
      },
    ],
  })

export type ListReceiptRuleSetsResponse = z.infer<typeof ListReceiptRuleSetsResponseSchema>

export const TemplateMetadataSchema = z
  .object({
    Name: z
      .intersection(TemplateNameSchema, z.any().meta({ description: 'The name of the template.' }))
      .exactOptional(),
    CreatedTimestamp: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time and date the template was created.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about an email template.' })

export type TemplateMetadata = z.infer<typeof TemplateMetadataSchema>

export const TemplateMetadataListSchema = z.array(TemplateMetadataSchema)

export type TemplateMetadataList = z.infer<typeof TemplateMetadataListSchema>

export const ListTemplatesResponseSchema = z.object({
  TemplatesMetadata: z
    .intersection(
      TemplateMetadataListSchema,
      z
        .any()
        .meta({
          description:
            'An array the contains the name and creation time stamp for each template in your Amazon SES account.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token indicating that there are additional email templates available to be listed. Pass this token to a subsequent call to <code>ListTemplates</code> to retrieve the next 50 email templates.',
        }),
    )
    .exactOptional(),
})

export type ListTemplatesResponse = z.infer<typeof ListTemplatesResponseSchema>

export const AddressListSchema = z.array(AddressSchema)

export type AddressList = z.infer<typeof AddressListSchema>

export const ListVerifiedEmailAddressesResponseSchema = z
  .object({
    VerifiedEmailAddresses: z
      .intersection(
        AddressListSchema,
        z.any().meta({ description: 'A list of email addresses that have been verified.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A list of email addresses that you have verified with Amazon SES under your AWS account.',
    examples: [{ VerifiedEmailAddresses: ['user1@example.com', 'user2@example.com'] }],
  })

export type ListVerifiedEmailAddressesResponse = z.infer<
  typeof ListVerifiedEmailAddressesResponseSchema
>

export const PutConfigurationSetDeliveryOptionsResponseSchema = z
  .object({})
  .meta({
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  })

export type PutConfigurationSetDeliveryOptionsResponse = z.infer<
  typeof PutConfigurationSetDeliveryOptionsResponseSchema
>

export const InvalidDeliveryOptionsExceptionSchema = z.any()

export type InvalidDeliveryOptionsException = z.infer<typeof InvalidDeliveryOptionsExceptionSchema>

export const PutIdentityPolicyResponseSchema = z
  .object({})
  .meta({ description: 'An empty element returned on a successful request.' })

export type PutIdentityPolicyResponse = z.infer<typeof PutIdentityPolicyResponseSchema>

export const InvalidPolicyExceptionSchema = z.any()

export type InvalidPolicyException = z.infer<typeof InvalidPolicyExceptionSchema>

export const ReorderReceiptRuleSetResponseSchema = z
  .object({})
  .meta({ description: 'An empty element returned on a successful request.' })

export type ReorderReceiptRuleSetResponse = z.infer<typeof ReorderReceiptRuleSetResponseSchema>

export const MessageIdSchema = z.string()

export type MessageId = z.infer<typeof MessageIdSchema>

export const SendBounceResponseSchema = z
  .object({
    MessageId: z
      .intersection(
        MessageIdSchema,
        z.any().meta({ description: 'The message ID of the bounce message.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a unique message ID.' })

export type SendBounceResponse = z.infer<typeof SendBounceResponseSchema>

export const ReportingMtaSchema = z.string()

export type ReportingMta = z.infer<typeof ReportingMtaSchema>

export const ArrivalDateSchema = z.iso.datetime({ offset: true })

export type ArrivalDate = z.infer<typeof ArrivalDateSchema>

export const ExtensionFieldNameSchema = z.string()

export type ExtensionFieldName = z.infer<typeof ExtensionFieldNameSchema>

export const ExtensionFieldValueSchema = z.string()

export type ExtensionFieldValue = z.infer<typeof ExtensionFieldValueSchema>

export const ExtensionFieldSchema = z
  .object({
    Name: z.intersection(
      ExtensionFieldNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the header to add. Must be between 1 and 50 characters, inclusive, and consist of alphanumeric (a-z, A-Z, 0-9) characters and dashes only.',
        }),
    ),
    Value: z.intersection(
      ExtensionFieldValueSchema,
      z
        .any()
        .meta({
          description:
            'The value of the header to add. Must be less than 2048 characters, and must not contain newline characters ("\\r" or "\\n").',
        }),
    ),
  })
  .meta({
    description:
      '<p>Additional X-headers to include in the Delivery Status Notification (DSN) when an email that Amazon SES receives on your behalf bounces.</p> <p>For information about receiving email through Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email.html">Amazon SES Developer Guide</a>.</p>',
  })

export type ExtensionField = z.infer<typeof ExtensionFieldSchema>

export const ExtensionFieldListSchema = z.array(ExtensionFieldSchema)

export type ExtensionFieldList = z.infer<typeof ExtensionFieldListSchema>

export const BounceTypeSchema = z.enum([
  'DoesNotExist',
  'MessageTooLarge',
  'ExceededQuota',
  'ContentRejected',
  'Undefined',
  'TemporaryFailure',
])

export type BounceType = z.infer<typeof BounceTypeSchema>

export const DsnActionSchema = z.enum(['failed', 'delayed', 'delivered', 'relayed', 'expanded'])

export type DsnAction = z.infer<typeof DsnActionSchema>

export const RemoteMtaSchema = z.string()

export type RemoteMta = z.infer<typeof RemoteMtaSchema>

export const DsnStatusSchema = z.string()

export type DsnStatus = z.infer<typeof DsnStatusSchema>

export const DiagnosticCodeSchema = z.string()

export type DiagnosticCode = z.infer<typeof DiagnosticCodeSchema>

export const LastAttemptDateSchema = z.iso.datetime({ offset: true })

export type LastAttemptDate = z.infer<typeof LastAttemptDateSchema>

export const RecipientDsnFieldsSchema = z
  .object({
    FinalRecipient: z
      .intersection(
        AddressSchema,
        z
          .any()
          .meta({
            description:
              '<p>The email address that the message was ultimately delivered to. This corresponds to the <code>Final-Recipient</code> in the DSN. If not specified, <code>FinalRecipient</code> will be set to the <code>Recipient</code> specified in the <code>BouncedRecipientInfo</code> structure. Either <code>FinalRecipient</code> or the recipient in <code>BouncedRecipientInfo</code> must be a recipient of the original bounced message.</p> <note> <p>Do not prepend the <code>FinalRecipient</code> email address with <code>rfc 822;</code>, as described in <a href="https://tools.ietf.org/html/rfc3798">RFC 3798</a>.</p> </note>',
          }),
      )
      .exactOptional(),
    Action: z.intersection(
      DsnActionSchema,
      z
        .any()
        .meta({
          description:
            'The action performed by the reporting mail transfer agent (MTA) as a result of its attempt to deliver the message to the recipient address. This is required by <a href="https://tools.ietf.org/html/rfc3464">RFC 3464</a>.',
        }),
    ),
    RemoteMta: z
      .intersection(
        RemoteMtaSchema,
        z
          .any()
          .meta({
            description:
              'The MTA to which the remote MTA attempted to deliver the message, formatted as specified in <a href="https://tools.ietf.org/html/rfc3464">RFC 3464</a> (<code>mta-name-type; mta-name</code>). This parameter typically applies only to propagating synchronous bounces.',
          }),
      )
      .exactOptional(),
    Status: z.intersection(
      DsnStatusSchema,
      z
        .any()
        .meta({
          description:
            'The status code that indicates what went wrong. This is required by <a href="https://tools.ietf.org/html/rfc3464">RFC 3464</a>.',
        }),
    ),
    DiagnosticCode: z
      .intersection(
        DiagnosticCodeSchema,
        z
          .any()
          .meta({
            description:
              'An extended explanation of what went wrong; this is usually an SMTP response. See <a href="https://tools.ietf.org/html/rfc3463">RFC 3463</a> for the correct formatting of this parameter.',
          }),
      )
      .exactOptional(),
    LastAttemptDate: z
      .intersection(
        LastAttemptDateSchema,
        z
          .any()
          .meta({
            description:
              'The time the final delivery attempt was made, in <a href="https://www.ietf.org/rfc/rfc0822.txt">RFC 822</a> date-time format.',
          }),
      )
      .exactOptional(),
    ExtensionFields: z
      .intersection(
        ExtensionFieldListSchema,
        z.any().meta({ description: 'Additional X-headers to include in the DSN.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Recipient-related information to include in the Delivery Status Notification (DSN) when an email that Amazon SES receives on your behalf bounces.</p> <p>For information about receiving email through Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email.html">Amazon SES Developer Guide</a>.</p>',
  })

export type RecipientDsnFields = z.infer<typeof RecipientDsnFieldsSchema>

export const BouncedRecipientInfoSchema = z
  .object({
    Recipient: z.intersection(
      AddressSchema,
      z.any().meta({ description: 'The email address of the recipient of the bounced email.' }),
    ),
    RecipientArn: z
      .intersection(
        AmazonResourceNameSchema,
        z
          .any()
          .meta({
            description:
              'This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to receive email for the recipient of the bounced email. For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.',
          }),
      )
      .exactOptional(),
    BounceType: z
      .intersection(
        BounceTypeSchema,
        z
          .any()
          .meta({
            description:
              'The reason for the bounce. You must provide either this parameter or <code>RecipientDsnFields</code>.',
          }),
      )
      .exactOptional(),
    RecipientDsnFields: z
      .intersection(
        RecipientDsnFieldsSchema,
        z
          .any()
          .meta({
            description:
              'Recipient-related DSN fields, most of which would normally be filled in automatically when provided with a <code>BounceType</code>. You must provide either this parameter or <code>BounceType</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Recipient-related information to include in the Delivery Status Notification (DSN) when an email that Amazon SES receives on your behalf bounces.</p> <p>For information about receiving email through Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email.html">Amazon SES Developer Guide</a>.</p>',
  })

export type BouncedRecipientInfo = z.infer<typeof BouncedRecipientInfoSchema>

export const MessageRejectedSchema = z.any()

export type MessageRejected = z.infer<typeof MessageRejectedSchema>

export const BulkEmailStatusSchema = z.enum([
  'Success',
  'MessageRejected',
  'MailFromDomainNotVerified',
  'ConfigurationSetDoesNotExist',
  'TemplateDoesNotExist',
  'AccountSuspended',
  'AccountThrottled',
  'AccountDailyQuotaExceeded',
  'InvalidSendingPoolName',
  'AccountSendingPaused',
  'ConfigurationSetSendingPaused',
  'InvalidParameterValue',
  'TransientFailure',
  'Failed',
])

export type BulkEmailStatus = z.infer<typeof BulkEmailStatusSchema>

export const ErrorSchema = z.string()

export type Error = z.infer<typeof ErrorSchema>

export const BulkEmailDestinationStatusSchema = z
  .object({
    Status: z
      .intersection(
        BulkEmailStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>The status of a message sent using the <code>SendBulkTemplatedEmail</code> operation.</p> <p>Possible values for this parameter include:</p> <ul> <li> <p> <code>Success</code>: Amazon SES accepted the message, and will attempt to deliver it to the recipients.</p> </li> <li> <p> <code>MessageRejected</code>: The message was rejected because it contained a virus.</p> </li> <li> <p> <code>MailFromDomainNotVerified</code>: The sender's email address or domain was not verified.</p> </li> <li> <p> <code>ConfigurationSetDoesNotExist</code>: The configuration set you specified does not exist.</p> </li> <li> <p> <code>TemplateDoesNotExist</code>: The template you specified does not exist.</p> </li> <li> <p> <code>AccountSuspended</code>: Your account has been shut down because of issues related to your email sending practices.</p> </li> <li> <p> <code>AccountThrottled</code>: The number of emails you can send has been reduced because your account has exceeded its allocated sending limit.</p> </li> <li> <p> <code>AccountDailyQuotaExceeded</code>: You have reached or exceeded the maximum number of emails you can send from your account in a 24-hour period.</p> </li> <li> <p> <code>InvalidSendingPoolName</code>: The configuration set you specified refers to an IP pool that does not exist.</p> </li> <li> <p> <code>AccountSendingPaused</code>: Email sending for the Amazon SES account was disabled using the <a>UpdateAccountSendingEnabled</a> operation.</p> </li> <li> <p> <code>ConfigurationSetSendingPaused</code>: Email sending for this configuration set was disabled using the <a>UpdateConfigurationSetSendingEnabled</a> operation.</p> </li> <li> <p> <code>InvalidParameterValue</code>: One or more of the parameters you specified when calling this operation was invalid. See the error message for additional information.</p> </li> <li> <p> <code>TransientFailure</code>: Amazon SES was unable to process your request because of a temporary issue.</p> </li> <li> <p> <code>Failed</code>: Amazon SES was unable to process your request. See the error message for additional information.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    Error: z
      .intersection(
        ErrorSchema,
        z
          .any()
          .meta({
            description:
              'A description of an error that prevented a message being sent using the <code>SendBulkTemplatedEmail</code> operation.',
          }),
      )
      .exactOptional(),
    MessageId: z
      .intersection(
        MessageIdSchema,
        z
          .any()
          .meta({
            description:
              'The unique message identifier returned from the <code>SendBulkTemplatedEmail</code> operation.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that contains the response from the <code>SendBulkTemplatedEmail</code> operation.',
  })

export type BulkEmailDestinationStatus = z.infer<typeof BulkEmailDestinationStatusSchema>

export const BulkEmailDestinationStatusListSchema = z.array(BulkEmailDestinationStatusSchema)

export type BulkEmailDestinationStatusList = z.infer<typeof BulkEmailDestinationStatusListSchema>

export const SendBulkTemplatedEmailResponseSchema = z.object({
  Status: z.intersection(
    BulkEmailDestinationStatusListSchema,
    z
      .any()
      .meta({
        description:
          'The unique message identifier returned from the <code>SendBulkTemplatedEmail</code> action.',
      }),
  ),
})

export type SendBulkTemplatedEmailResponse = z.infer<typeof SendBulkTemplatedEmailResponseSchema>

export const MessageTagNameSchema = z.string()

export type MessageTagName = z.infer<typeof MessageTagNameSchema>

export const MessageTagValueSchema = z.string()

export type MessageTagValue = z.infer<typeof MessageTagValueSchema>

export const MessageTagSchema = z
  .object({
    Name: z.intersection(
      MessageTagNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the tag. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Contain less than 256 characters.</p> </li> </ul>',
        }),
    ),
    Value: z.intersection(
      MessageTagValueSchema,
      z
        .any()
        .meta({
          description:
            '<p>The value of the tag. The value must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Contain less than 256 characters.</p> </li> </ul>',
        }),
    ),
  })
  .meta({
    description:
      '<p>Contains the name and value of a tag that you can provide to <code>SendEmail</code> or <code>SendRawEmail</code> to apply to an email.</p> <p>Message tags, which you use with configuration sets, enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p>',
  })

export type MessageTag = z.infer<typeof MessageTagSchema>

export const DestinationSchema = z
  .object({
    ToAddresses: z
      .intersection(
        AddressListSchema,
        z.any().meta({ description: 'The recipients to place on the To: line of the message.' }),
      )
      .exactOptional(),
    CcAddresses: z
      .intersection(
        AddressListSchema,
        z.any().meta({ description: 'The recipients to place on the CC: line of the message.' }),
      )
      .exactOptional(),
    BccAddresses: z
      .intersection(
        AddressListSchema,
        z.any().meta({ description: 'The recipients to place on the BCC: line of the message.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Represents the destination of the message, consisting of To:, CC:, and BCC: fields.</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in <a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the <i>local part</i> of a destination email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the <i>domain part</i> of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>.</p> </note>',
  })

export type Destination = z.infer<typeof DestinationSchema>

export const MessageTagListSchema = z.array(MessageTagSchema)

export type MessageTagList = z.infer<typeof MessageTagListSchema>

export const TemplateDataSchema = z.string().max(262144)

export type TemplateData = z.infer<typeof TemplateDataSchema>

export const BulkEmailDestinationSchema = z
  .object({
    Destination: DestinationSchema,
    ReplacementTags: z
      .intersection(
        MessageTagListSchema,
        z
          .any()
          .meta({
            description:
              'A list of tags, in the form of name/value pairs, to apply to an email that you send using <code>SendBulkTemplatedEmail</code>. Tags correspond to characteristics of the email that you define, so that you can publish email sending events.',
          }),
      )
      .exactOptional(),
    ReplacementTemplateData: z
      .intersection(
        TemplateDataSchema,
        z
          .any()
          .meta({
            description:
              'A list of replacement values to apply to the template. This parameter is a JSON object, typically consisting of key-value pairs in which the keys correspond to replacement tags in the email template.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An array that contains one or more Destinations, as well as the tags and replacement data associated with each of those Destinations.',
  })

export type BulkEmailDestination = z.infer<typeof BulkEmailDestinationSchema>

export const MailFromDomainNotVerifiedExceptionSchema = z.any()

export type MailFromDomainNotVerifiedException = z.infer<
  typeof MailFromDomainNotVerifiedExceptionSchema
>

export const ConfigurationSetSendingPausedExceptionSchema = z.any()

export type ConfigurationSetSendingPausedException = z.infer<
  typeof ConfigurationSetSendingPausedExceptionSchema
>

export const AccountSendingPausedExceptionSchema = z.any()

export type AccountSendingPausedException = z.infer<typeof AccountSendingPausedExceptionSchema>

export const SendCustomVerificationEmailResponseSchema = z
  .object({
    MessageId: z
      .intersection(
        MessageIdSchema,
        z
          .any()
          .meta({
            description:
              'The unique message identifier returned from the <code>SendCustomVerificationEmail</code> operation.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The response received when attempting to send the custom verification email.',
  })

export type SendCustomVerificationEmailResponse = z.infer<
  typeof SendCustomVerificationEmailResponseSchema
>

export const ProductionAccessNotGrantedExceptionSchema = z.any()

export type ProductionAccessNotGrantedException = z.infer<
  typeof ProductionAccessNotGrantedExceptionSchema
>

export const SendEmailResponseSchema = z
  .object({
    MessageId: z.intersection(
      MessageIdSchema,
      z
        .any()
        .meta({
          description:
            'The unique message identifier returned from the <code>SendEmail</code> action. ',
        }),
    ),
  })
  .meta({
    description: 'Represents a unique message ID.',
    examples: [{ MessageId: 'EXAMPLE78603177f-7a5433e7-8edb-42ae-af10-f0181f34d6ee-000000' }],
  })

export type SendEmailResponse = z.infer<typeof SendEmailResponseSchema>

export const MessageDataSchema = z.string()

export type MessageData = z.infer<typeof MessageDataSchema>

export const CharsetSchema = z.string()

export type Charset = z.infer<typeof CharsetSchema>

export const ContentSchema = z
  .object({
    Data: z.intersection(
      MessageDataSchema,
      z.any().meta({ description: 'The textual data of the content.' }),
    ),
    Charset: z
      .intersection(
        CharsetSchema,
        z.any().meta({ description: 'The character set of the content.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Represents textual data, plus an optional character set specification.</p> <p>By default, the text must be 7-bit ASCII, due to the constraints of the SMTP protocol. If the text must contain any other characters, then you must also specify a character set. Examples include UTF-8, ISO-8859-1, and Shift_JIS.</p>',
  })

export type Content = z.infer<typeof ContentSchema>

export const BodySchema = z
  .object({
    Text: z
      .intersection(
        ContentSchema,
        z
          .any()
          .meta({
            description:
              'The content of the message, in text format. Use this for text-based email clients, or clients on high-latency networks (such as mobile devices).',
          }),
      )
      .exactOptional(),
    Html: z
      .intersection(
        ContentSchema,
        z
          .any()
          .meta({
            description:
              'The content of the message, in HTML format. Use this for email clients that can process HTML. You can include clickable links, formatted text, and much more in an HTML message.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the body of the message. You can specify text, HTML, or both. If you use both, then the message should display correctly in the widest variety of email clients.',
  })

export type Body = z.infer<typeof BodySchema>

export const SendRawEmailResponseSchema = z
  .object({
    MessageId: z.intersection(
      MessageIdSchema,
      z
        .any()
        .meta({
          description:
            'The unique message identifier returned from the <code>SendRawEmail</code> action. ',
        }),
    ),
  })
  .meta({
    description: 'Represents a unique message ID.',
    examples: [{ MessageId: 'EXAMPLEf3f73d99b-c63fb06f-d263-41f8-a0fb-d0dc67d56c07-000000' }],
  })

export type SendRawEmailResponse = z.infer<typeof SendRawEmailResponseSchema>

export const RawMessageDataSchema = z.string()

export type RawMessageData = z.infer<typeof RawMessageDataSchema>

export const SendTemplatedEmailResponseSchema = z.object({
  MessageId: z.intersection(
    MessageIdSchema,
    z
      .any()
      .meta({
        description:
          'The unique message identifier returned from the <code>SendTemplatedEmail</code> action. ',
      }),
  ),
})

export type SendTemplatedEmailResponse = z.infer<typeof SendTemplatedEmailResponseSchema>

export const SetActiveReceiptRuleSetResponseSchema = z
  .object({})
  .meta({ description: 'An empty element returned on a successful request.' })

export type SetActiveReceiptRuleSetResponse = z.infer<typeof SetActiveReceiptRuleSetResponseSchema>

export const SetIdentityDkimEnabledResponseSchema = z
  .object({})
  .meta({ description: 'An empty element returned on a successful request.' })

export type SetIdentityDkimEnabledResponse = z.infer<typeof SetIdentityDkimEnabledResponseSchema>

export const SetIdentityFeedbackForwardingEnabledResponseSchema = z
  .object({})
  .meta({ description: 'An empty element returned on a successful request.' })

export type SetIdentityFeedbackForwardingEnabledResponse = z.infer<
  typeof SetIdentityFeedbackForwardingEnabledResponseSchema
>

export const SetIdentityHeadersInNotificationsEnabledResponseSchema = z
  .object({})
  .meta({ description: 'An empty element returned on a successful request.' })

export type SetIdentityHeadersInNotificationsEnabledResponse = z.infer<
  typeof SetIdentityHeadersInNotificationsEnabledResponseSchema
>

export const SetIdentityMailFromDomainResponseSchema = z
  .object({})
  .meta({ description: 'An empty element returned on a successful request.' })

export type SetIdentityMailFromDomainResponse = z.infer<
  typeof SetIdentityMailFromDomainResponseSchema
>

export const SetIdentityNotificationTopicResponseSchema = z
  .object({})
  .meta({ description: 'An empty element returned on a successful request.' })

export type SetIdentityNotificationTopicResponse = z.infer<
  typeof SetIdentityNotificationTopicResponseSchema
>

export const SetReceiptRulePositionResponseSchema = z
  .object({})
  .meta({ description: 'An empty element returned on a successful request.' })

export type SetReceiptRulePositionResponse = z.infer<typeof SetReceiptRulePositionResponseSchema>

export const RenderedTemplateSchema = z.string()

export type RenderedTemplate = z.infer<typeof RenderedTemplateSchema>

export const TestRenderTemplateResponseSchema = z.object({
  RenderedTemplate: z
    .intersection(
      RenderedTemplateSchema,
      z
        .any()
        .meta({
          description:
            'The complete MIME message rendered by applying the data in the TemplateData parameter to the template specified in the TemplateName parameter.',
        }),
    )
    .exactOptional(),
})

export type TestRenderTemplateResponse = z.infer<typeof TestRenderTemplateResponseSchema>

export const InvalidRenderingParameterExceptionSchema = z.any()

export type InvalidRenderingParameterException = z.infer<
  typeof InvalidRenderingParameterExceptionSchema
>

export const MissingRenderingAttributeExceptionSchema = z.any()

export type MissingRenderingAttributeException = z.infer<
  typeof MissingRenderingAttributeExceptionSchema
>

export const UpdateConfigurationSetEventDestinationResponseSchema = z
  .object({})
  .meta({ description: 'An empty element returned on a successful request.' })

export type UpdateConfigurationSetEventDestinationResponse = z.infer<
  typeof UpdateConfigurationSetEventDestinationResponseSchema
>

export const UpdateConfigurationSetTrackingOptionsResponseSchema = z
  .object({})
  .meta({ description: 'An empty element returned on a successful request.' })

export type UpdateConfigurationSetTrackingOptionsResponse = z.infer<
  typeof UpdateConfigurationSetTrackingOptionsResponseSchema
>

export const UpdateReceiptRuleResponseSchema = z
  .object({})
  .meta({ description: 'An empty element returned on a successful request.' })

export type UpdateReceiptRuleResponse = z.infer<typeof UpdateReceiptRuleResponseSchema>

export const UpdateTemplateResponseSchema = z.object({})

export type UpdateTemplateResponse = z.infer<typeof UpdateTemplateResponseSchema>

export const VerifyDomainDkimResponseSchema = z
  .object({
    DkimTokens: z.intersection(
      VerificationTokenListSchema,
      z
        .any()
        .meta({
          description:
            '<p>A set of character strings that represent the domain\'s identity. If the identity is an email address, the tokens represent the domain of that address.</p> <p>Using these tokens, you need to create DNS CNAME records that point to DKIM public keys that are hosted by Amazon SES. Amazon Web Services eventually detects that you\'ve updated your DNS records. This detection process might take up to 72 hours. After successful detection, Amazon SES is able to DKIM-sign email originating from that domain. (This only applies to domain identities, not email address identities.)</p> <p>For more information about creating DNS records using DKIM tokens, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Amazon SES Developer Guide</a>.</p>',
        }),
    ),
  })
  .meta({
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
  })

export type VerifyDomainDkimResponse = z.infer<typeof VerifyDomainDkimResponseSchema>

export const VerifyDomainIdentityResponseSchema = z
  .object({
    VerificationToken: z.intersection(
      VerificationTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>A TXT record that you must place in the DNS settings of the domain to complete domain verification with Amazon SES.</p> <p>As Amazon SES searches for the TXT record, the domain\'s verification status is "Pending". When Amazon SES detects the record, the domain\'s verification status changes to "Success". If Amazon SES is unable to detect the record within 72 hours, the domain\'s verification status changes to "Failed." In that case, if you still want to verify the domain, you must restart the verification process from the beginning.</p>',
        }),
    ),
  })
  .meta({
    description:
      'Returns a TXT record that you must publish to the DNS server of your domain to complete domain verification with Amazon SES.',
    examples: [{ VerificationToken: 'eoEmxw+YaYhb3h3iVJHuXMJXqeu1q1/wwmvjuEXAMPLE' }],
  })

export type VerifyDomainIdentityResponse = z.infer<typeof VerifyDomainIdentityResponseSchema>

export const VerifyEmailIdentityResponseSchema = z
  .object({})
  .meta({ description: 'An empty element returned on a successful request.' })

export type VerifyEmailIdentityResponse = z.infer<typeof VerifyEmailIdentityResponseSchema>

export const BouncedRecipientInfoListSchema = z.array(BouncedRecipientInfoSchema)

export type BouncedRecipientInfoList = z.infer<typeof BouncedRecipientInfoListSchema>

export const BulkEmailDestinationListSchema = z.array(BulkEmailDestinationSchema)

export type BulkEmailDestinationList = z.infer<typeof BulkEmailDestinationListSchema>

export const CloneReceiptRuleSetRequestSchema = z
  .object({
    RuleSetName: z.intersection(
      ReceiptRuleSetNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the rule set to create. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Start and end with a letter or number.</p> </li> <li> <p>Contain less than 64 characters.</p> </li> </ul>',
        }),
    ),
    OriginalRuleSetName: z.intersection(
      ReceiptRuleSetNameSchema,
      z.any().meta({ description: 'The name of the rule set to clone.' }),
    ),
  })
  .meta({
    description:
      'Represents a request to create a receipt rule set by cloning an existing one. You use receipt rule sets to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  })

export type CloneReceiptRuleSetRequest = z.infer<typeof CloneReceiptRuleSetRequestSchema>

export const ConfigurationSetAttributeListSchema = z.array(ConfigurationSetAttributeSchema)

export type ConfigurationSetAttributeList = z.infer<typeof ConfigurationSetAttributeListSchema>

export const CreateConfigurationSetEventDestinationRequestSchema = z
  .object({
    ConfigurationSetName: z.intersection(
      ConfigurationSetNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the configuration set that the event destination should be associated with.',
        }),
    ),
    EventDestination: z.intersection(
      EventDestinationSchema,
      z
        .any()
        .meta({
          description:
            'An object that describes the AWS service that email sending event information will be published to.',
        }),
    ),
  })
  .meta({
    description:
      'Represents a request to create a configuration set event destination. A configuration set event destination, which can be either Amazon CloudWatch or Amazon Kinesis Firehose, describes an AWS service in which Amazon SES publishes the email sending events associated with a configuration set. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.',
  })

export type CreateConfigurationSetEventDestinationRequest = z.infer<
  typeof CreateConfigurationSetEventDestinationRequestSchema
>

export const CreateConfigurationSetRequestSchema = z
  .object({
    ConfigurationSet: z.intersection(
      ConfigurationSetSchema,
      z
        .any()
        .meta({ description: 'A data structure that contains the name of the configuration set.' }),
    ),
  })
  .meta({
    description:
      'Represents a request to create a configuration set. Configuration sets enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.',
  })

export type CreateConfigurationSetRequest = z.infer<typeof CreateConfigurationSetRequestSchema>

export const CreateConfigurationSetTrackingOptionsRequestSchema = z
  .object({
    ConfigurationSetName: z.intersection(
      ConfigurationSetNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the configuration set that the tracking options should be associated with.',
        }),
    ),
    TrackingOptions: TrackingOptionsSchema,
  })
  .meta({
    description:
      'Represents a request to create an open and click tracking option object in a configuration set. ',
  })

export type CreateConfigurationSetTrackingOptionsRequest = z.infer<
  typeof CreateConfigurationSetTrackingOptionsRequestSchema
>

export const CreateCustomVerificationEmailTemplateRequestSchema = z
  .object({
    TemplateName: z.intersection(
      TemplateNameSchema,
      z.any().meta({ description: 'The name of the custom verification email template.' }),
    ),
    FromEmailAddress: z.intersection(
      FromAddressSchema,
      z
        .any()
        .meta({
          description: 'The email address that the custom verification email is sent from.',
        }),
    ),
    TemplateSubject: z.intersection(
      SubjectSchema,
      z.any().meta({ description: 'The subject line of the custom verification email.' }),
    ),
    TemplateContent: z.intersection(
      TemplateContentSchema,
      z
        .any()
        .meta({
          description:
            'The content of the custom verification email. The total size of the email must be less than 10 MB. The message body may contain HTML, with some limitations. For more information, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/custom-verification-emails.html#custom-verification-emails-faq">Custom Verification Email Frequently Asked Questions</a> in the <i>Amazon SES Developer Guide</i>.',
        }),
    ),
    SuccessRedirectionURL: z.intersection(
      SuccessRedirectionURLSchema,
      z
        .any()
        .meta({
          description:
            'The URL that the recipient of the verification email is sent to if his or her address is successfully verified.',
        }),
    ),
    FailureRedirectionURL: z.intersection(
      FailureRedirectionURLSchema,
      z
        .any()
        .meta({
          description:
            'The URL that the recipient of the verification email is sent to if his or her address is not successfully verified.',
        }),
    ),
  })
  .meta({ description: 'Represents a request to create a custom verification email template.' })

export type CreateCustomVerificationEmailTemplateRequest = z.infer<
  typeof CreateCustomVerificationEmailTemplateRequestSchema
>

export const CreateReceiptFilterRequestSchema = z
  .object({
    Filter: z.intersection(
      ReceiptFilterSchema,
      z
        .any()
        .meta({
          description:
            'A data structure that describes the IP address filter to create, which consists of a name, an IP address range, and whether to allow or block mail from it.',
        }),
    ),
  })
  .meta({
    description:
      'Represents a request to create a new IP address filter. You use IP address filters when you receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  })

export type CreateReceiptFilterRequest = z.infer<typeof CreateReceiptFilterRequestSchema>

export const CreateReceiptRuleRequestSchema = z
  .object({
    RuleSetName: z.intersection(
      ReceiptRuleSetNameSchema,
      z
        .any()
        .meta({ description: 'The name of the rule set that the receipt rule will be added to.' }),
    ),
    After: z
      .intersection(
        ReceiptRuleNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of an existing rule after which the new rule will be placed. If this parameter is null, the new rule will be inserted at the beginning of the rule list.',
          }),
      )
      .exactOptional(),
    Rule: z.intersection(
      ReceiptRuleSchema,
      z
        .any()
        .meta({
          description:
            "A data structure that contains the specified rule's name, actions, recipients, domains, enabled status, scan status, and TLS policy.",
        }),
    ),
  })
  .meta({
    description:
      'Represents a request to create a receipt rule. You use receipt rules to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  })

export type CreateReceiptRuleRequest = z.infer<typeof CreateReceiptRuleRequestSchema>

export const CreateReceiptRuleSetRequestSchema = z
  .object({
    RuleSetName: z.intersection(
      ReceiptRuleSetNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the rule set to create. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Start and end with a letter or number.</p> </li> <li> <p>Contain less than 64 characters.</p> </li> </ul>',
        }),
    ),
  })
  .meta({
    description:
      'Represents a request to create an empty receipt rule set. You use receipt rule sets to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  })

export type CreateReceiptRuleSetRequest = z.infer<typeof CreateReceiptRuleSetRequestSchema>

export const CreateTemplateRequestSchema = z
  .object({
    Template: z.intersection(
      TemplateSchema,
      z
        .any()
        .meta({
          description:
            'The content of the email, composed of a subject line, an HTML part, and a text-only part.',
        }),
    ),
  })
  .meta({
    description:
      'Represents a request to create an email template. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.',
  })

export type CreateTemplateRequest = z.infer<typeof CreateTemplateRequestSchema>

export const DeleteConfigurationSetEventDestinationRequestSchema = z
  .object({
    ConfigurationSetName: z.intersection(
      ConfigurationSetNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the configuration set from which to delete the event destination.',
        }),
    ),
    EventDestinationName: z.intersection(
      EventDestinationNameSchema,
      z.any().meta({ description: 'The name of the event destination to delete.' }),
    ),
  })
  .meta({
    description:
      'Represents a request to delete a configuration set event destination. Configuration set event destinations are associated with configuration sets, which enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.',
  })

export type DeleteConfigurationSetEventDestinationRequest = z.infer<
  typeof DeleteConfigurationSetEventDestinationRequestSchema
>

export const DeleteConfigurationSetRequestSchema = z
  .object({
    ConfigurationSetName: z.intersection(
      ConfigurationSetNameSchema,
      z.any().meta({ description: 'The name of the configuration set to delete.' }),
    ),
  })
  .meta({
    description:
      'Represents a request to delete a configuration set. Configuration sets enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.',
  })

export type DeleteConfigurationSetRequest = z.infer<typeof DeleteConfigurationSetRequestSchema>

export const DeleteConfigurationSetTrackingOptionsRequestSchema = z
  .object({
    ConfigurationSetName: z.intersection(
      ConfigurationSetNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the configuration set from which you want to delete the tracking options.',
        }),
    ),
  })
  .meta({
    description:
      'Represents a request to delete open and click tracking options in a configuration set. ',
  })

export type DeleteConfigurationSetTrackingOptionsRequest = z.infer<
  typeof DeleteConfigurationSetTrackingOptionsRequestSchema
>

export const DeleteCustomVerificationEmailTemplateRequestSchema = z
  .object({
    TemplateName: z.intersection(
      TemplateNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the custom verification email template that you want to delete.',
        }),
    ),
  })
  .meta({
    description: 'Represents a request to delete an existing custom verification email template.',
  })

export type DeleteCustomVerificationEmailTemplateRequest = z.infer<
  typeof DeleteCustomVerificationEmailTemplateRequestSchema
>

export const DeleteIdentityPolicyRequestSchema = z
  .object({
    Identity: z.intersection(
      IdentitySchema,
      z
        .any()
        .meta({
          description:
            '<p>The identity that is associated with the policy that you want to delete. You can specify the identity by using its name or by using its Amazon Resource Name (ARN). Examples: <code>user@example.com</code>, <code>example.com</code>, <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>.</p> <p>To successfully call this API, you must own the identity.</p>',
        }),
    ),
    PolicyName: z.intersection(
      PolicyNameSchema,
      z.any().meta({ description: 'The name of the policy to be deleted.' }),
    ),
  })
  .meta({
    description:
      'Represents a request to delete a sending authorization policy for an identity. Sending authorization is an Amazon SES feature that enables you to authorize other senders to use your identities. For information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.',
  })

export type DeleteIdentityPolicyRequest = z.infer<typeof DeleteIdentityPolicyRequestSchema>

export const DeleteIdentityRequestSchema = z
  .object({
    Identity: z.intersection(
      IdentitySchema,
      z
        .any()
        .meta({
          description:
            'The identity to be removed from the list of identities for the AWS Account.',
        }),
    ),
  })
  .meta({
    description:
      'Represents a request to delete one of your Amazon SES identities (an email address or domain).',
  })

export type DeleteIdentityRequest = z.infer<typeof DeleteIdentityRequestSchema>

export const DeleteReceiptFilterRequestSchema = z
  .object({
    FilterName: z.intersection(
      ReceiptFilterNameSchema,
      z.any().meta({ description: 'The name of the IP address filter to delete.' }),
    ),
  })
  .meta({
    description:
      'Represents a request to delete an IP address filter. You use IP address filters when you receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  })

export type DeleteReceiptFilterRequest = z.infer<typeof DeleteReceiptFilterRequestSchema>

export const DeleteReceiptRuleRequestSchema = z
  .object({
    RuleSetName: z.intersection(
      ReceiptRuleSetNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the receipt rule set that contains the receipt rule to delete.',
        }),
    ),
    RuleName: z.intersection(
      ReceiptRuleNameSchema,
      z.any().meta({ description: 'The name of the receipt rule to delete.' }),
    ),
  })
  .meta({
    description:
      'Represents a request to delete a receipt rule. You use receipt rules to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  })

export type DeleteReceiptRuleRequest = z.infer<typeof DeleteReceiptRuleRequestSchema>

export const DeleteReceiptRuleSetRequestSchema = z
  .object({
    RuleSetName: z.intersection(
      ReceiptRuleSetNameSchema,
      z.any().meta({ description: 'The name of the receipt rule set to delete.' }),
    ),
  })
  .meta({
    description:
      'Represents a request to delete a receipt rule set and all of the receipt rules it contains. You use receipt rule sets to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  })

export type DeleteReceiptRuleSetRequest = z.infer<typeof DeleteReceiptRuleSetRequestSchema>

export const DeleteTemplateRequestSchema = z
  .object({
    TemplateName: z.intersection(
      TemplateNameSchema,
      z.any().meta({ description: 'The name of the template to be deleted.' }),
    ),
  })
  .meta({
    description:
      'Represents a request to delete an email template. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.',
  })

export type DeleteTemplateRequest = z.infer<typeof DeleteTemplateRequestSchema>

export const DeleteVerifiedEmailAddressRequestSchema = z
  .object({
    EmailAddress: z.intersection(
      AddressSchema,
      z
        .any()
        .meta({
          description: 'An email address to be removed from the list of verified addresses.',
        }),
    ),
  })
  .meta({
    description:
      'Represents a request to delete an email address from the list of email addresses you have attempted to verify under your AWS account.',
  })

export type DeleteVerifiedEmailAddressRequest = z.infer<
  typeof DeleteVerifiedEmailAddressRequestSchema
>

export const DescribeActiveReceiptRuleSetRequestSchema = z
  .object({})
  .meta({
    description:
      'Represents a request to return the metadata and receipt rules for the receipt rule set that is currently active. You use receipt rule sets to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  })

export type DescribeActiveReceiptRuleSetRequest = z.infer<
  typeof DescribeActiveReceiptRuleSetRequestSchema
>

export const DescribeConfigurationSetRequestSchema = z
  .object({
    ConfigurationSetName: z.intersection(
      ConfigurationSetNameSchema,
      z.any().meta({ description: 'The name of the configuration set to describe.' }),
    ),
    ConfigurationSetAttributeNames: z
      .intersection(
        ConfigurationSetAttributeListSchema,
        z.any().meta({ description: 'A list of configuration set attributes to return.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a request to return the details of a configuration set. Configuration sets enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.',
  })

export type DescribeConfigurationSetRequest = z.infer<typeof DescribeConfigurationSetRequestSchema>

export const DescribeReceiptRuleRequestSchema = z
  .object({
    RuleSetName: z.intersection(
      ReceiptRuleSetNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the receipt rule set that the receipt rule belongs to.',
        }),
    ),
    RuleName: z.intersection(
      ReceiptRuleNameSchema,
      z.any().meta({ description: 'The name of the receipt rule.' }),
    ),
  })
  .meta({
    description:
      'Represents a request to return the details of a receipt rule. You use receipt rules to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  })

export type DescribeReceiptRuleRequest = z.infer<typeof DescribeReceiptRuleRequestSchema>

export const DescribeReceiptRuleSetRequestSchema = z
  .object({
    RuleSetName: z.intersection(
      ReceiptRuleSetNameSchema,
      z.any().meta({ description: 'The name of the receipt rule set to describe.' }),
    ),
  })
  .meta({
    description:
      'Represents a request to return the details of a receipt rule set. You use receipt rule sets to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  })

export type DescribeReceiptRuleSetRequest = z.infer<typeof DescribeReceiptRuleSetRequestSchema>

export const DomainSchema = z.string()

export type Domain = z.infer<typeof DomainSchema>

export const ExplanationSchema = z.string()

export type Explanation = z.infer<typeof ExplanationSchema>

export const GetCustomVerificationEmailTemplateRequestSchema = z
  .object({
    TemplateName: z.intersection(
      TemplateNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the custom verification email template that you want to retrieve.',
        }),
    ),
  })
  .meta({
    description: 'Represents a request to retrieve an existing custom verification email template.',
  })

export type GetCustomVerificationEmailTemplateRequest = z.infer<
  typeof GetCustomVerificationEmailTemplateRequestSchema
>

export const GetIdentityDkimAttributesRequestSchema = z
  .object({
    Identities: z.intersection(
      IdentityListSchema,
      z
        .any()
        .meta({
          description:
            'A list of one or more verified identities - email addresses, domains, or both.',
        }),
    ),
  })
  .meta({
    description:
      'Represents a request for the status of Amazon SES Easy DKIM signing for an identity. For domain identities, this request also returns the DKIM tokens that are required for Easy DKIM signing, and whether Amazon SES successfully verified that these tokens were published. For more information about Easy DKIM, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Amazon SES Developer Guide</a>.',
  })

export type GetIdentityDkimAttributesRequest = z.infer<
  typeof GetIdentityDkimAttributesRequestSchema
>

export const GetIdentityMailFromDomainAttributesRequestSchema = z
  .object({
    Identities: z.intersection(
      IdentityListSchema,
      z.any().meta({ description: 'A list of one or more identities.' }),
    ),
  })
  .meta({
    description:
      'Represents a request to return the Amazon SES custom MAIL FROM attributes for a list of identities. For information about using a custom MAIL FROM domain, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/mail-from.html">Amazon SES Developer Guide</a>.',
  })

export type GetIdentityMailFromDomainAttributesRequest = z.infer<
  typeof GetIdentityMailFromDomainAttributesRequestSchema
>

export const GetIdentityNotificationAttributesRequestSchema = z
  .object({
    Identities: z.intersection(
      IdentityListSchema,
      z
        .any()
        .meta({
          description:
            'A list of one or more identities. You can specify an identity by using its name or by using its Amazon Resource Name (ARN). Examples: <code>user@example.com</code>, <code>example.com</code>, <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>.',
        }),
    ),
  })
  .meta({
    description:
      'Represents a request to return the notification attributes for a list of identities you verified with Amazon SES. For information about Amazon SES notifications, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/notifications.html">Amazon SES Developer Guide</a>.',
  })

export type GetIdentityNotificationAttributesRequest = z.infer<
  typeof GetIdentityNotificationAttributesRequestSchema
>

export const GetIdentityPoliciesRequestSchema = z
  .object({
    Identity: z.intersection(
      IdentitySchema,
      z
        .any()
        .meta({
          description:
            '<p>The identity for which the policies will be retrieved. You can specify an identity by using its name or by using its Amazon Resource Name (ARN). Examples: <code>user@example.com</code>, <code>example.com</code>, <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>.</p> <p>To successfully call this API, you must own the identity.</p>',
        }),
    ),
    PolicyNames: z.intersection(
      PolicyNameListSchema,
      z
        .any()
        .meta({
          description:
            'A list of the names of policies to be retrieved. You can retrieve a maximum of 20 policies at a time. If you do not know the names of the policies that are attached to the identity, you can use <code>ListIdentityPolicies</code>.',
        }),
    ),
  })
  .meta({
    description:
      'Represents a request to return the requested sending authorization policies for an identity. Sending authorization is an Amazon SES feature that enables you to authorize other senders to use your identities. For information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.',
  })

export type GetIdentityPoliciesRequest = z.infer<typeof GetIdentityPoliciesRequestSchema>

export const GetIdentityVerificationAttributesRequestSchema = z
  .object({
    Identities: z.intersection(
      IdentityListSchema,
      z.any().meta({ description: 'A list of identities.' }),
    ),
  })
  .meta({
    description:
      'Represents a request to return the Amazon SES verification status of a list of identities. For domain identities, this request also returns the verification token. For information about verifying identities with Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-addresses-and-domains.html">Amazon SES Developer Guide</a>.',
  })

export type GetIdentityVerificationAttributesRequest = z.infer<
  typeof GetIdentityVerificationAttributesRequestSchema
>

export const GetTemplateRequestSchema = z.object({
  TemplateName: z.intersection(
    TemplateNameSchema,
    z.any().meta({ description: 'The name of the template you want to retrieve.' }),
  ),
})

export type GetTemplateRequest = z.infer<typeof GetTemplateRequestSchema>

export const IdentityTypeSchema = z.enum(['EmailAddress', 'Domain'])

export type IdentityType = z.infer<typeof IdentityTypeSchema>

export const MaxItemsSchema = z.int()

export type MaxItems = z.infer<typeof MaxItemsSchema>

export const ListConfigurationSetsRequestSchema = z
  .object({
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'A token returned from a previous call to <code>ListConfigurationSets</code> to indicate the position of the configuration set in the configuration set list.',
          }),
      )
      .exactOptional(),
    MaxItems: z
      .intersection(
        MaxItemsSchema,
        z.any().meta({ description: 'The number of configuration sets to return.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a request to list the configuration sets associated with your AWS account. Configuration sets enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.',
  })

export type ListConfigurationSetsRequest = z.infer<typeof ListConfigurationSetsRequestSchema>

export const MaxResultsSchema = z.int().min(1).max(50)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListCustomVerificationEmailTemplatesRequestSchema = z
  .object({
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An array the contains the name and creation time stamp for each template in your Amazon SES account.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of custom verification email templates to return. This value must be at least 1 and less than or equal to 50. If you do not specify a value, or if you specify a value less than 1 or greater than 50, the operation will return up to 50 results.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Represents a request to list the existing custom verification email templates for your account.</p> <p>For more information about custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/custom-verification-emails.html">Using Custom Verification Email Templates</a> in the <i>Amazon SES Developer Guide</i>.</p>',
  })

export type ListCustomVerificationEmailTemplatesRequest = z.infer<
  typeof ListCustomVerificationEmailTemplatesRequestSchema
>

export const ListIdentitiesRequestSchema = z
  .object({
    IdentityType: z
      .intersection(
        IdentityTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of the identities to list. Possible values are "EmailAddress" and "Domain". If this parameter is omitted, then all identities will be listed.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z.any().meta({ description: 'The token to use for pagination.' }),
      )
      .exactOptional(),
    MaxItems: z
      .intersection(
        MaxItemsSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of identities per page. Possible values are 1-1000 inclusive.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a request to return a list of all identities (email addresses and domains) that you have attempted to verify under your AWS account, regardless of verification status.',
  })

export type ListIdentitiesRequest = z.infer<typeof ListIdentitiesRequestSchema>

export const ListIdentityPoliciesRequestSchema = z
  .object({
    Identity: z.intersection(
      IdentitySchema,
      z
        .any()
        .meta({
          description:
            '<p>The identity that is associated with the policy for which the policies will be listed. You can specify an identity by using its name or by using its Amazon Resource Name (ARN). Examples: <code>user@example.com</code>, <code>example.com</code>, <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>.</p> <p>To successfully call this API, you must own the identity.</p>',
        }),
    ),
  })
  .meta({
    description:
      'Represents a request to return a list of sending authorization policies that are attached to an identity. Sending authorization is an Amazon SES feature that enables you to authorize other senders to use your identities. For information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.',
  })

export type ListIdentityPoliciesRequest = z.infer<typeof ListIdentityPoliciesRequestSchema>

export const ListReceiptFiltersRequestSchema = z
  .object({})
  .meta({
    description:
      'Represents a request to list the IP address filters that exist under your AWS account. You use IP address filters when you receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  })

export type ListReceiptFiltersRequest = z.infer<typeof ListReceiptFiltersRequestSchema>

export const ListReceiptRuleSetsRequestSchema = z
  .object({
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'A token returned from a previous call to <code>ListReceiptRuleSets</code> to indicate the position in the receipt rule set list.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a request to list the receipt rule sets that exist under your AWS account. You use receipt rule sets to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  })

export type ListReceiptRuleSetsRequest = z.infer<typeof ListReceiptRuleSetsRequestSchema>

export const ListTemplatesRequestSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token returned from a previous call to <code>ListTemplates</code> to indicate the position in the list of email templates.',
        }),
    )
    .exactOptional(),
  MaxItems: z
    .intersection(
      MaxItemsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of templates to return. This value must be at least 1 and less than or equal to 10. If you do not specify a value, or if you specify a value less than 1 or greater than 10, the operation will return up to 10 results.',
        }),
    )
    .exactOptional(),
})

export type ListTemplatesRequest = z.infer<typeof ListTemplatesRequestSchema>

export const MessageSchema = z
  .object({
    Subject: z.intersection(
      ContentSchema,
      z
        .any()
        .meta({
          description:
            "The subject of the message: A short summary of the content, which will appear in the recipient's inbox.",
        }),
    ),
    Body: z.intersection(BodySchema, z.any().meta({ description: 'The message body.' })),
  })
  .meta({ description: 'Represents the message to be sent, composed of a subject and a body.' })

export type Message = z.infer<typeof MessageSchema>

export const MessageDsnSchema = z
  .object({
    ReportingMta: z.intersection(
      ReportingMtaSchema,
      z
        .any()
        .meta({
          description:
            'The reporting MTA that attempted to deliver the message, formatted as specified in <a href="https://tools.ietf.org/html/rfc3464">RFC 3464</a> (<code>mta-name-type; mta-name</code>). The default value is <code>dns; inbound-smtp.[region].amazonaws.com</code>.',
        }),
    ),
    ArrivalDate: z
      .intersection(
        ArrivalDateSchema,
        z
          .any()
          .meta({
            description:
              'When the message was received by the reporting mail transfer agent (MTA), in <a href="https://www.ietf.org/rfc/rfc0822.txt">RFC 822</a> date-time format.',
          }),
      )
      .exactOptional(),
    ExtensionFields: z
      .intersection(
        ExtensionFieldListSchema,
        z.any().meta({ description: 'Additional X-headers to include in the DSN.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Message-related information to include in the Delivery Status Notification (DSN) when an email that Amazon SES receives on your behalf bounces.</p> <p>For information about receiving email through Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email.html">Amazon SES Developer Guide</a>.</p>',
  })

export type MessageDsn = z.infer<typeof MessageDsnSchema>

export const NotificationTypeSchema = z.enum(['Bounce', 'Complaint', 'Delivery'])

export type NotificationType = z.infer<typeof NotificationTypeSchema>

export const PutConfigurationSetDeliveryOptionsRequestSchema = z
  .object({
    ConfigurationSetName: z.intersection(
      ConfigurationSetNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the configuration set that you want to specify the delivery options for.',
        }),
    ),
    DeliveryOptions: z
      .intersection(
        DeliveryOptionsSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS).',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A request to modify the delivery options for a configuration set.' })

export type PutConfigurationSetDeliveryOptionsRequest = z.infer<
  typeof PutConfigurationSetDeliveryOptionsRequestSchema
>

export const PutIdentityPolicyRequestSchema = z
  .object({
    Identity: z.intersection(
      IdentitySchema,
      z
        .any()
        .meta({
          description:
            '<p>The identity that the policy will apply to. You can specify an identity by using its name or by using its Amazon Resource Name (ARN). Examples: <code>user@example.com</code>, <code>example.com</code>, <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>.</p> <p>To successfully call this API, you must own the identity.</p>',
        }),
    ),
    PolicyName: z.intersection(
      PolicyNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the policy.</p> <p>The policy name cannot exceed 64 characters and can only include alphanumeric characters, dashes, and underscores.</p>',
        }),
    ),
    Policy: z.intersection(
      PolicySchema,
      z
        .any()
        .meta({
          description:
            '<p>The text of the policy in JSON format. The policy cannot exceed 4 KB.</p> <p>For information about the syntax of sending authorization policies, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization-policies.html">Amazon SES Developer Guide</a>. </p>',
        }),
    ),
  })
  .meta({
    description:
      'Represents a request to add or update a sending authorization policy for an identity. Sending authorization is an Amazon SES feature that enables you to authorize other senders to use your identities. For information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.',
  })

export type PutIdentityPolicyRequest = z.infer<typeof PutIdentityPolicyRequestSchema>

export const RawMessageSchema = z
  .object({
    Data: z.intersection(
      RawMessageDataSchema,
      z
        .any()
        .meta({
          description:
            '<p>The raw data of the message. This data needs to base64-encoded if you are accessing Amazon SES directly through the HTTPS interface. If you are accessing Amazon SES using an AWS SDK, the SDK takes care of the base 64-encoding for you. In all cases, the client must ensure that the message format complies with Internet email standards regarding email header fields, MIME types, and MIME encoding.</p> <p>The To:, CC:, and BCC: headers in the raw message can contain a group list.</p> <p>If you are using <code>SendRawEmail</code> with sending authorization, you can include X-headers in the raw message to specify the "Source," "From," and "Return-Path" addresses. For more information, see the documentation for <code>SendRawEmail</code>. </p> <important> <p>Do not include these X-headers in the DKIM signature, because they are removed by Amazon SES before sending the email.</p> </important> <p>For more information, go to the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-email-raw.html">Amazon SES Developer Guide</a>.</p>',
        }),
    ),
  })
  .meta({ description: 'Represents the raw data of the message.' })

export type RawMessage = z.infer<typeof RawMessageSchema>

export const ReceiptRuleNamesListSchema = z.array(ReceiptRuleNameSchema)

export type ReceiptRuleNamesList = z.infer<typeof ReceiptRuleNamesListSchema>

export const ReorderReceiptRuleSetRequestSchema = z
  .object({
    RuleSetName: z.intersection(
      ReceiptRuleSetNameSchema,
      z.any().meta({ description: 'The name of the receipt rule set to reorder.' }),
    ),
    RuleNames: z.intersection(
      ReceiptRuleNamesListSchema,
      z
        .any()
        .meta({
          description:
            "A list of the specified receipt rule set's receipt rules in the order that you want to put them.",
        }),
    ),
  })
  .meta({
    description:
      'Represents a request to reorder the receipt rules within a receipt rule set. You use receipt rule sets to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  })

export type ReorderReceiptRuleSetRequest = z.infer<typeof ReorderReceiptRuleSetRequestSchema>

export const SendBounceRequestSchema = z
  .object({
    OriginalMessageId: z.intersection(
      MessageIdSchema,
      z.any().meta({ description: 'The message ID of the message to be bounced.' }),
    ),
    BounceSender: z.intersection(
      AddressSchema,
      z
        .any()
        .meta({
          description:
            'The address to use in the "From" header of the bounce message. This must be an identity that you have verified with Amazon SES.',
        }),
    ),
    Explanation: z
      .intersection(
        ExplanationSchema,
        z
          .any()
          .meta({
            description:
              'Human-readable text for the bounce message to explain the failure. If not specified, the text will be auto-generated based on the bounced recipient information.',
          }),
      )
      .exactOptional(),
    MessageDsn: z
      .intersection(
        MessageDsnSchema,
        z
          .any()
          .meta({
            description:
              'Message-related DSN fields. If not specified, Amazon SES will choose the values.',
          }),
      )
      .exactOptional(),
    BouncedRecipientInfoList: z.intersection(
      BouncedRecipientInfoListSchema,
      z
        .any()
        .meta({
          description:
            'A list of recipients of the bounced message, including the information required to create the Delivery Status Notifications (DSNs) for the recipients. You must specify at least one <code>BouncedRecipientInfo</code> in the list.',
        }),
    ),
    BounceSenderArn: z
      .intersection(
        AmazonResourceNameSchema,
        z
          .any()
          .meta({
            description:
              'This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the address in the "From" header of the bounce. For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a request to send a bounce message to the sender of an email you received through Amazon SES.',
  })

export type SendBounceRequest = z.infer<typeof SendBounceRequestSchema>

export const SendBulkTemplatedEmailRequestSchema = z
  .object({
    Source: z.intersection(
      AddressSchema,
      z
        .any()
        .meta({
          description:
            '<p>The email address that is sending the email. This email address must be either individually verified with Amazon SES, or from a domain that has been verified with Amazon SES. For information about verifying identities, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-addresses-and-domains.html">Amazon SES Developer Guide</a>.</p> <p>If you are sending on behalf of another user and have been permitted to do so by a sending authorization policy, then you must also specify the <code>SourceArn</code> parameter. For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in <a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the <i>local part</i> of a source email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the <i>domain part</i> of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>. The sender name (also known as the <i>friendly name</i>) may contain non-ASCII characters. These characters must be encoded using MIME encoded-word syntax, as described in <a href="https://tools.ietf.org/html/rfc2047">RFC 2047</a>. MIME encoded-word syntax uses the following form: <code>=?charset?encoding?encoded-text?=</code>.</p> </note>',
        }),
    ),
    SourceArn: z
      .intersection(
        AmazonResourceNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to send for the email address specified in the <code>Source</code> parameter.</p> <p>For example, if the owner of <code>example.com</code> (which has ARN <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>) attaches a policy to it that authorizes you to send from <code>user@example.com</code>, then you would specify the <code>SourceArn</code> to be <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>, and the <code>Source</code> to be <code>user@example.com</code>.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
          }),
      )
      .exactOptional(),
    ReplyToAddresses: z
      .intersection(
        AddressListSchema,
        z
          .any()
          .meta({
            description:
              'The reply-to email address(es) for the message. If the recipient replies to the message, each reply-to address will receive the reply.',
          }),
      )
      .exactOptional(),
    ReturnPath: z
      .intersection(
        AddressSchema,
        z
          .any()
          .meta({
            description:
              "The email address that bounces and complaints will be forwarded to when feedback forwarding is enabled. If the message cannot be delivered to the recipient, then an error message will be returned from the recipient's ISP; this message will then be forwarded to the email address specified by the <code>ReturnPath</code> parameter. The <code>ReturnPath</code> parameter is never overwritten. This email address must be either individually verified with Amazon SES, or from a domain that has been verified with Amazon SES. ",
          }),
      )
      .exactOptional(),
    ReturnPathArn: z
      .intersection(
        AmazonResourceNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>ReturnPath</code> parameter.</p> <p>For example, if the owner of <code>example.com</code> (which has ARN <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>) attaches a policy to it that authorizes you to use <code>feedback@example.com</code>, then you would specify the <code>ReturnPathArn</code> to be <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>, and the <code>ReturnPath</code> to be <code>feedback@example.com</code>.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
          }),
      )
      .exactOptional(),
    ConfigurationSetName: z
      .intersection(
        ConfigurationSetNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the configuration set to use when you send an email using <code>SendBulkTemplatedEmail</code>.',
          }),
      )
      .exactOptional(),
    DefaultTags: z
      .intersection(
        MessageTagListSchema,
        z
          .any()
          .meta({
            description:
              'A list of tags, in the form of name/value pairs, to apply to an email that you send to a destination using <code>SendBulkTemplatedEmail</code>.',
          }),
      )
      .exactOptional(),
    Template: z.intersection(
      TemplateNameSchema,
      z.any().meta({ description: 'The template to use when sending this email.' }),
    ),
    TemplateArn: z
      .intersection(
        AmazonResourceNameSchema,
        z.any().meta({ description: 'The ARN of the template to use when sending this email.' }),
      )
      .exactOptional(),
    DefaultTemplateData: z
      .intersection(
        TemplateDataSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of replacement values to apply to the template when replacement data is not specified in a Destination object. These values act as a default or fallback option when no other data is available.</p> <p>The template data is a JSON object, typically consisting of key-value pairs in which the keys correspond to replacement tags in the email template.</p>',
          }),
      )
      .exactOptional(),
    Destinations: z.intersection(
      BulkEmailDestinationListSchema,
      z
        .any()
        .meta({
          description:
            'One or more <code>Destination</code> objects. All of the recipients in a <code>Destination</code> will receive the same version of the email. You can specify up to 50 <code>Destination</code> objects within a <code>Destinations</code> array.',
        }),
    ),
  })
  .meta({
    description:
      'Represents a request to send a templated email to multiple destinations using Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.',
  })

export type SendBulkTemplatedEmailRequest = z.infer<typeof SendBulkTemplatedEmailRequestSchema>

export const SendCustomVerificationEmailRequestSchema = z
  .object({
    EmailAddress: z.intersection(
      AddressSchema,
      z.any().meta({ description: 'The email address to verify.' }),
    ),
    TemplateName: z.intersection(
      TemplateNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the custom verification email template to use when sending the verification email.',
        }),
    ),
    ConfigurationSetName: z
      .intersection(
        ConfigurationSetNameSchema,
        z
          .any()
          .meta({
            description: 'Name of a configuration set to use when sending the verification email.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a request to send a custom verification email to a specified recipient.',
  })

export type SendCustomVerificationEmailRequest = z.infer<
  typeof SendCustomVerificationEmailRequestSchema
>

export const SendEmailRequestSchema = z
  .object({
    Source: z.intersection(
      AddressSchema,
      z
        .any()
        .meta({
          description:
            '<p>The email address that is sending the email. This email address must be either individually verified with Amazon SES, or from a domain that has been verified with Amazon SES. For information about verifying identities, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-addresses-and-domains.html">Amazon SES Developer Guide</a>.</p> <p>If you are sending on behalf of another user and have been permitted to do so by a sending authorization policy, then you must also specify the <code>SourceArn</code> parameter. For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in <a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the <i>local part</i> of a source email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the <i>domain part</i> of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>. The sender name (also known as the <i>friendly name</i>) may contain non-ASCII characters. These characters must be encoded using MIME encoded-word syntax, as described in <a href="https://tools.ietf.org/html/rfc2047">RFC 2047</a>. MIME encoded-word syntax uses the following form: <code>=?charset?encoding?encoded-text?=</code>.</p> </note>',
        }),
    ),
    Destination: z.intersection(
      DestinationSchema,
      z
        .any()
        .meta({
          description: 'The destination for this email, composed of To:, CC:, and BCC: fields.',
        }),
    ),
    Message: z.intersection(
      MessageSchema,
      z.any().meta({ description: 'The message to be sent.' }),
    ),
    ReplyToAddresses: z
      .intersection(
        AddressListSchema,
        z
          .any()
          .meta({
            description:
              'The reply-to email address(es) for the message. If the recipient replies to the message, each reply-to address will receive the reply.',
          }),
      )
      .exactOptional(),
    ReturnPath: z
      .intersection(
        AddressSchema,
        z
          .any()
          .meta({
            description:
              "The email address that bounces and complaints will be forwarded to when feedback forwarding is enabled. If the message cannot be delivered to the recipient, then an error message will be returned from the recipient's ISP; this message will then be forwarded to the email address specified by the <code>ReturnPath</code> parameter. The <code>ReturnPath</code> parameter is never overwritten. This email address must be either individually verified with Amazon SES, or from a domain that has been verified with Amazon SES. ",
          }),
      )
      .exactOptional(),
    SourceArn: z
      .intersection(
        AmazonResourceNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to send for the email address specified in the <code>Source</code> parameter.</p> <p>For example, if the owner of <code>example.com</code> (which has ARN <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>) attaches a policy to it that authorizes you to send from <code>user@example.com</code>, then you would specify the <code>SourceArn</code> to be <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>, and the <code>Source</code> to be <code>user@example.com</code>.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
          }),
      )
      .exactOptional(),
    ReturnPathArn: z
      .intersection(
        AmazonResourceNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>ReturnPath</code> parameter.</p> <p>For example, if the owner of <code>example.com</code> (which has ARN <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>) attaches a policy to it that authorizes you to use <code>feedback@example.com</code>, then you would specify the <code>ReturnPathArn</code> to be <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>, and the <code>ReturnPath</code> to be <code>feedback@example.com</code>.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        MessageTagListSchema,
        z
          .any()
          .meta({
            description:
              'A list of tags, in the form of name/value pairs, to apply to an email that you send using <code>SendEmail</code>. Tags correspond to characteristics of the email that you define, so that you can publish email sending events.',
          }),
      )
      .exactOptional(),
    ConfigurationSetName: z
      .intersection(
        ConfigurationSetNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the configuration set to use when you send an email using <code>SendEmail</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a request to send a single formatted email using Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-email-formatted.html">Amazon SES Developer Guide</a>.',
  })

export type SendEmailRequest = z.infer<typeof SendEmailRequestSchema>

export const SendRawEmailRequestSchema = z
  .object({
    Source: z
      .intersection(
        AddressSchema,
        z
          .any()
          .meta({
            description:
              '<p>The identity\'s email address. If you do not provide a value for this parameter, you must specify a "From" address in the raw text of the message. (You can also specify both.)</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in<a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the <i>local part</i> of a source email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the <i>domain part</i> of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>. The sender name (also known as the <i>friendly name</i>) may contain non-ASCII characters. These characters must be encoded using MIME encoded-word syntax, as described in <a href="https://tools.ietf.org/html/rfc2047">RFC 2047</a>. MIME encoded-word syntax uses the following form: <code>=?charset?encoding?encoded-text?=</code>.</p> </note> <p>If you specify the <code>Source</code> parameter and have feedback forwarding enabled, then bounces and complaints will be sent to this email address. This takes precedence over any Return-Path header that you might include in the raw text of the message.</p>',
          }),
      )
      .exactOptional(),
    Destinations: z
      .intersection(
        AddressListSchema,
        z
          .any()
          .meta({
            description:
              'A list of destinations for the message, consisting of To:, CC:, and BCC: addresses.',
          }),
      )
      .exactOptional(),
    RawMessage: z.intersection(
      RawMessageSchema,
      z
        .any()
        .meta({
          description:
            '<p>The raw email message itself. The message has to meet the following criteria:</p> <ul> <li> <p>The message has to contain a header and a body, separated by a blank line.</p> </li> <li> <p>All of the required header fields must be present in the message.</p> </li> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>Attachments must be of a content type that Amazon SES supports. For a list on unsupported content types, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/mime-types.html">Unsupported Attachment Types</a> in the <i>Amazon SES Developer Guide</i>.</p> </li> <li> <p>The entire message must be base64-encoded.</p> </li> <li> <p>If any of the MIME parts in your message contain content that is outside of the 7-bit ASCII character range, we highly recommend that you encode that content. For more information, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-email-raw.html">Sending Raw Email</a> in the <i>Amazon SES Developer Guide</i>.</p> </li> <li> <p>Per <a href="https://tools.ietf.org/html/rfc5321#section-4.5.3.1.6">RFC 5321</a>, the maximum length of each line of text, including the &lt;CRLF&gt;, must not exceed 1,000 characters.</p> </li> </ul>',
        }),
    ),
    FromArn: z
      .intersection(
        AmazonResourceNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to specify a particular "From" address in the header of the raw email.</p> <p>Instead of using this parameter, you can use the X-header <code>X-SES-FROM-ARN</code> in the raw message of the email. If you use both the <code>FromArn</code> parameter and the corresponding X-header, Amazon SES uses the value of the <code>FromArn</code> parameter.</p> <note> <p>For information about when to use this parameter, see the description of <code>SendRawEmail</code> in this guide, or see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization-delegate-sender-tasks-email.html">Amazon SES Developer Guide</a>.</p> </note>',
          }),
      )
      .exactOptional(),
    SourceArn: z
      .intersection(
        AmazonResourceNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to send for the email address specified in the <code>Source</code> parameter.</p> <p>For example, if the owner of <code>example.com</code> (which has ARN <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>) attaches a policy to it that authorizes you to send from <code>user@example.com</code>, then you would specify the <code>SourceArn</code> to be <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>, and the <code>Source</code> to be <code>user@example.com</code>.</p> <p>Instead of using this parameter, you can use the X-header <code>X-SES-SOURCE-ARN</code> in the raw message of the email. If you use both the <code>SourceArn</code> parameter and the corresponding X-header, Amazon SES uses the value of the <code>SourceArn</code> parameter.</p> <note> <p>For information about when to use this parameter, see the description of <code>SendRawEmail</code> in this guide, or see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization-delegate-sender-tasks-email.html">Amazon SES Developer Guide</a>.</p> </note>',
          }),
      )
      .exactOptional(),
    ReturnPathArn: z
      .intersection(
        AmazonResourceNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>ReturnPath</code> parameter.</p> <p>For example, if the owner of <code>example.com</code> (which has ARN <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>) attaches a policy to it that authorizes you to use <code>feedback@example.com</code>, then you would specify the <code>ReturnPathArn</code> to be <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>, and the <code>ReturnPath</code> to be <code>feedback@example.com</code>.</p> <p>Instead of using this parameter, you can use the X-header <code>X-SES-RETURN-PATH-ARN</code> in the raw message of the email. If you use both the <code>ReturnPathArn</code> parameter and the corresponding X-header, Amazon SES uses the value of the <code>ReturnPathArn</code> parameter.</p> <note> <p>For information about when to use this parameter, see the description of <code>SendRawEmail</code> in this guide, or see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization-delegate-sender-tasks-email.html">Amazon SES Developer Guide</a>.</p> </note>',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        MessageTagListSchema,
        z
          .any()
          .meta({
            description:
              'A list of tags, in the form of name/value pairs, to apply to an email that you send using <code>SendRawEmail</code>. Tags correspond to characteristics of the email that you define, so that you can publish email sending events.',
          }),
      )
      .exactOptional(),
    ConfigurationSetName: z
      .intersection(
        ConfigurationSetNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the configuration set to use when you send an email using <code>SendRawEmail</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a request to send a single raw email using Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-email-raw.html">Amazon SES Developer Guide</a>.',
  })

export type SendRawEmailRequest = z.infer<typeof SendRawEmailRequestSchema>

export const SendTemplatedEmailRequestSchema = z
  .object({
    Source: z.intersection(
      AddressSchema,
      z
        .any()
        .meta({
          description:
            '<p>The email address that is sending the email. This email address must be either individually verified with Amazon SES, or from a domain that has been verified with Amazon SES. For information about verifying identities, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-addresses-and-domains.html">Amazon SES Developer Guide</a>.</p> <p>If you are sending on behalf of another user and have been permitted to do so by a sending authorization policy, then you must also specify the <code>SourceArn</code> parameter. For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in <a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the <i>local part</i> of a source email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the <i>domain part</i> of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>. The sender name (also known as the <i>friendly name</i>) may contain non-ASCII characters. These characters must be encoded using MIME encoded-word syntax, as described in<a href="https://tools.ietf.org/html/rfc2047">RFC 2047</a>. MIME encoded-word syntax uses the following form: <code>=?charset?encoding?encoded-text?=</code>.</p> </note>',
        }),
    ),
    Destination: z.intersection(
      DestinationSchema,
      z
        .any()
        .meta({
          description:
            'The destination for this email, composed of To:, CC:, and BCC: fields. A Destination can include up to 50 recipients across these three fields.',
        }),
    ),
    ReplyToAddresses: z
      .intersection(
        AddressListSchema,
        z
          .any()
          .meta({
            description:
              'The reply-to email address(es) for the message. If the recipient replies to the message, each reply-to address will receive the reply.',
          }),
      )
      .exactOptional(),
    ReturnPath: z
      .intersection(
        AddressSchema,
        z
          .any()
          .meta({
            description:
              "The email address that bounces and complaints will be forwarded to when feedback forwarding is enabled. If the message cannot be delivered to the recipient, then an error message will be returned from the recipient's ISP; this message will then be forwarded to the email address specified by the <code>ReturnPath</code> parameter. The <code>ReturnPath</code> parameter is never overwritten. This email address must be either individually verified with Amazon SES, or from a domain that has been verified with Amazon SES. ",
          }),
      )
      .exactOptional(),
    SourceArn: z
      .intersection(
        AmazonResourceNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to send for the email address specified in the <code>Source</code> parameter.</p> <p>For example, if the owner of <code>example.com</code> (which has ARN <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>) attaches a policy to it that authorizes you to send from <code>user@example.com</code>, then you would specify the <code>SourceArn</code> to be <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>, and the <code>Source</code> to be <code>user@example.com</code>.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
          }),
      )
      .exactOptional(),
    ReturnPathArn: z
      .intersection(
        AmazonResourceNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>ReturnPath</code> parameter.</p> <p>For example, if the owner of <code>example.com</code> (which has ARN <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>) attaches a policy to it that authorizes you to use <code>feedback@example.com</code>, then you would specify the <code>ReturnPathArn</code> to be <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>, and the <code>ReturnPath</code> to be <code>feedback@example.com</code>.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        MessageTagListSchema,
        z
          .any()
          .meta({
            description:
              'A list of tags, in the form of name/value pairs, to apply to an email that you send using <code>SendTemplatedEmail</code>. Tags correspond to characteristics of the email that you define, so that you can publish email sending events.',
          }),
      )
      .exactOptional(),
    ConfigurationSetName: z
      .intersection(
        ConfigurationSetNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the configuration set to use when you send an email using <code>SendTemplatedEmail</code>.',
          }),
      )
      .exactOptional(),
    Template: z.intersection(
      TemplateNameSchema,
      z.any().meta({ description: 'The template to use when sending this email.' }),
    ),
    TemplateArn: z
      .intersection(
        AmazonResourceNameSchema,
        z.any().meta({ description: 'The ARN of the template to use when sending this email.' }),
      )
      .exactOptional(),
    TemplateData: z.intersection(
      TemplateDataSchema,
      z
        .any()
        .meta({
          description:
            'A list of replacement values to apply to the template. This parameter is a JSON object, typically consisting of key-value pairs in which the keys correspond to replacement tags in the email template.',
        }),
    ),
  })
  .meta({
    description:
      'Represents a request to send a templated email using Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.',
  })

export type SendTemplatedEmailRequest = z.infer<typeof SendTemplatedEmailRequestSchema>

export const SetActiveReceiptRuleSetRequestSchema = z
  .object({
    RuleSetName: z
      .intersection(
        ReceiptRuleSetNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the receipt rule set to make active. Setting this value to null disables all email receiving.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a request to set a receipt rule set as the active receipt rule set. You use receipt rule sets to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  })

export type SetActiveReceiptRuleSetRequest = z.infer<typeof SetActiveReceiptRuleSetRequestSchema>

export const SetIdentityDkimEnabledRequestSchema = z
  .object({
    Identity: z.intersection(
      IdentitySchema,
      z
        .any()
        .meta({
          description: 'The identity for which DKIM signing should be enabled or disabled.',
        }),
    ),
    DkimEnabled: z.intersection(
      EnabledSchema,
      z
        .any()
        .meta({
          description:
            'Sets whether DKIM signing is enabled for an identity. Set to <code>true</code> to enable DKIM signing for this identity; <code>false</code> to disable it. ',
        }),
    ),
  })
  .meta({
    description:
      'Represents a request to enable or disable Amazon SES Easy DKIM signing for an identity. For more information about setting up Easy DKIM, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Amazon SES Developer Guide</a>.',
  })

export type SetIdentityDkimEnabledRequest = z.infer<typeof SetIdentityDkimEnabledRequestSchema>

export const SetIdentityFeedbackForwardingEnabledRequestSchema = z
  .object({
    Identity: z.intersection(
      IdentitySchema,
      z
        .any()
        .meta({
          description:
            'The identity for which to set bounce and complaint notification forwarding. Examples: <code>user@example.com</code>, <code>example.com</code>.',
        }),
    ),
    ForwardingEnabled: z.intersection(
      EnabledSchema,
      z
        .any()
        .meta({
          description:
            'Sets whether Amazon SES will forward bounce and complaint notifications as email. <code>true</code> specifies that Amazon SES will forward bounce and complaint notifications as email, in addition to any Amazon SNS topic publishing otherwise specified. <code>false</code> specifies that Amazon SES will publish bounce and complaint notifications only through Amazon SNS. This value can only be set to <code>false</code> when Amazon SNS topics are set for both <code>Bounce</code> and <code>Complaint</code> notification types.',
        }),
    ),
  })
  .meta({
    description:
      'Represents a request to enable or disable whether Amazon SES forwards you bounce and complaint notifications through email. For information about email feedback forwarding, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/notifications-via-email.html">Amazon SES Developer Guide</a>.',
  })

export type SetIdentityFeedbackForwardingEnabledRequest = z.infer<
  typeof SetIdentityFeedbackForwardingEnabledRequestSchema
>

export const SetIdentityHeadersInNotificationsEnabledRequestSchema = z
  .object({
    Identity: z.intersection(
      IdentitySchema,
      z
        .any()
        .meta({
          description:
            'The identity for which to enable or disable headers in notifications. Examples: <code>user@example.com</code>, <code>example.com</code>.',
        }),
    ),
    NotificationType: z.intersection(
      NotificationTypeSchema,
      z
        .any()
        .meta({
          description:
            'The notification type for which to enable or disable headers in notifications. ',
        }),
    ),
    Enabled: z.intersection(
      EnabledSchema,
      z
        .any()
        .meta({
          description:
            '<p>Sets whether Amazon SES includes the original email headers in Amazon SNS notifications of the specified notification type. A value of <code>true</code> specifies that Amazon SES will include headers in notifications, and a value of <code>false</code> specifies that Amazon SES will not include headers in notifications.</p> <p>This value can only be set when <code>NotificationType</code> is already set to use a particular Amazon SNS topic.</p>',
        }),
    ),
  })
  .meta({
    description:
      'Represents a request to set whether Amazon SES includes the original email headers in the Amazon SNS notifications of a specified type. For information about notifications, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/notifications-via-sns.html">Amazon SES Developer Guide</a>.',
  })

export type SetIdentityHeadersInNotificationsEnabledRequest = z.infer<
  typeof SetIdentityHeadersInNotificationsEnabledRequestSchema
>

export const SetIdentityMailFromDomainRequestSchema = z
  .object({
    Identity: z.intersection(
      IdentitySchema,
      z
        .any()
        .meta({
          description:
            'The verified identity for which you want to enable or disable the specified custom MAIL FROM domain.',
        }),
    ),
    MailFromDomain: z
      .intersection(
        MailFromDomainNameSchema,
        z
          .any()
          .meta({
            description:
              'The custom MAIL FROM domain that you want the verified identity to use. The MAIL FROM domain must 1) be a subdomain of the verified identity, 2) not be used in a "From" address if the MAIL FROM domain is the destination of email feedback forwarding (for more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/mail-from.html">Amazon SES Developer Guide</a>), and 3) not be used to receive emails. A value of <code>null</code> disables the custom MAIL FROM setting for the identity.',
          }),
      )
      .exactOptional(),
    BehaviorOnMXFailure: z
      .intersection(
        BehaviorOnMXFailureSchema,
        z
          .any()
          .meta({
            description:
              '<p>The action that you want Amazon SES to take if it cannot successfully read the required MX record when you send an email. If you choose <code>UseDefaultValue</code>, Amazon SES will use amazonses.com (or a subdomain of that) as the MAIL FROM domain. If you choose <code>RejectMessage</code>, Amazon SES will return a <code>MailFromDomainNotVerified</code> error and not send the email.</p> <p>The action specified in <code>BehaviorOnMXFailure</code> is taken when the custom MAIL FROM domain setup is in the <code>Pending</code>, <code>Failed</code>, and <code>TemporaryFailure</code> states.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a request to enable or disable the Amazon SES custom MAIL FROM domain setup for a verified identity. For information about using a custom MAIL FROM domain, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/mail-from.html">Amazon SES Developer Guide</a>.',
  })

export type SetIdentityMailFromDomainRequest = z.infer<
  typeof SetIdentityMailFromDomainRequestSchema
>

export const SetIdentityNotificationTopicRequestSchema = z
  .object({
    Identity: z.intersection(
      IdentitySchema,
      z
        .any()
        .meta({
          description:
            '<p>The identity (email address or domain) that you want to set the Amazon SNS topic for.</p> <important> <p>You can only specify a verified identity for this parameter.</p> </important> <p>You can specify an identity by using its name or by using its Amazon Resource Name (ARN). The following examples are all valid identities: <code>sender@example.com</code>, <code>example.com</code>, <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>.</p>',
        }),
    ),
    NotificationType: z.intersection(
      NotificationTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of notifications that will be published to the specified Amazon SNS topic.',
        }),
    ),
    SnsTopic: z
      .intersection(
        NotificationTopicSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Amazon SNS topic. If the parameter is omitted from the request or a null value is passed, <code>SnsTopic</code> is cleared and publishing is disabled.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a request to specify the Amazon SNS topic to which Amazon SES will publish bounce, complaint, or delivery notifications for emails sent with that identity as the Source. For information about Amazon SES notifications, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/notifications-via-sns.html">Amazon SES Developer Guide</a>.',
  })

export type SetIdentityNotificationTopicRequest = z.infer<
  typeof SetIdentityNotificationTopicRequestSchema
>

export const SetReceiptRulePositionRequestSchema = z
  .object({
    RuleSetName: z.intersection(
      ReceiptRuleSetNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the receipt rule set that contains the receipt rule to reposition.',
        }),
    ),
    RuleName: z.intersection(
      ReceiptRuleNameSchema,
      z.any().meta({ description: 'The name of the receipt rule to reposition.' }),
    ),
    After: z
      .intersection(
        ReceiptRuleNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the receipt rule after which to place the specified receipt rule.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a request to set the position of a receipt rule in a receipt rule set. You use receipt rule sets to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  })

export type SetReceiptRulePositionRequest = z.infer<typeof SetReceiptRulePositionRequestSchema>

export const TestRenderTemplateRequestSchema = z.object({
  TemplateName: z.intersection(
    TemplateNameSchema,
    z.any().meta({ description: 'The name of the template that you want to render.' }),
  ),
  TemplateData: z.intersection(
    TemplateDataSchema,
    z
      .any()
      .meta({
        description:
          'A list of replacement values to apply to the template. This parameter is a JSON object, typically consisting of key-value pairs in which the keys correspond to replacement tags in the email template.',
      }),
  ),
})

export type TestRenderTemplateRequest = z.infer<typeof TestRenderTemplateRequestSchema>

export const UpdateAccountSendingEnabledRequestSchema = z
  .object({
    Enabled: z
      .intersection(
        EnabledSchema,
        z
          .any()
          .meta({
            description:
              'Describes whether email sending is enabled or disabled for your Amazon SES account in the current AWS Region.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a request to enable or disable the email sending capabilities for your entire Amazon SES account.',
  })

export type UpdateAccountSendingEnabledRequest = z.infer<
  typeof UpdateAccountSendingEnabledRequestSchema
>

export const UpdateConfigurationSetEventDestinationRequestSchema = z
  .object({
    ConfigurationSetName: z.intersection(
      ConfigurationSetNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the configuration set that contains the event destination that you want to update.',
        }),
    ),
    EventDestination: z.intersection(
      EventDestinationSchema,
      z
        .any()
        .meta({
          description:
            'The event destination object that you want to apply to the specified configuration set.',
        }),
    ),
  })
  .meta({
    description:
      'Represents a request to update the event destination of a configuration set. Configuration sets enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.',
  })

export type UpdateConfigurationSetEventDestinationRequest = z.infer<
  typeof UpdateConfigurationSetEventDestinationRequestSchema
>

export const UpdateConfigurationSetReputationMetricsEnabledRequestSchema = z
  .object({
    ConfigurationSetName: z.intersection(
      ConfigurationSetNameSchema,
      z.any().meta({ description: 'The name of the configuration set that you want to update.' }),
    ),
    Enabled: z.intersection(
      EnabledSchema,
      z
        .any()
        .meta({
          description:
            'Describes whether or not Amazon SES will publish reputation metrics for the configuration set, such as bounce and complaint rates, to Amazon CloudWatch.',
        }),
    ),
  })
  .meta({
    description:
      'Represents a request to modify the reputation metric publishing settings for a configuration set.',
  })

export type UpdateConfigurationSetReputationMetricsEnabledRequest = z.infer<
  typeof UpdateConfigurationSetReputationMetricsEnabledRequestSchema
>

export const UpdateConfigurationSetSendingEnabledRequestSchema = z
  .object({
    ConfigurationSetName: z.intersection(
      ConfigurationSetNameSchema,
      z.any().meta({ description: 'The name of the configuration set that you want to update.' }),
    ),
    Enabled: z.intersection(
      EnabledSchema,
      z
        .any()
        .meta({
          description:
            'Describes whether email sending is enabled or disabled for the configuration set. ',
        }),
    ),
  })
  .meta({
    description:
      'Represents a request to enable or disable the email sending capabilities for a specific configuration set.',
  })

export type UpdateConfigurationSetSendingEnabledRequest = z.infer<
  typeof UpdateConfigurationSetSendingEnabledRequestSchema
>

export const UpdateConfigurationSetTrackingOptionsRequestSchema = z
  .object({
    ConfigurationSetName: z.intersection(
      ConfigurationSetNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the configuration set for which you want to update the custom tracking domain.',
        }),
    ),
    TrackingOptions: TrackingOptionsSchema,
  })
  .meta({
    description: 'Represents a request to update the tracking options for a configuration set. ',
  })

export type UpdateConfigurationSetTrackingOptionsRequest = z.infer<
  typeof UpdateConfigurationSetTrackingOptionsRequestSchema
>

export const UpdateCustomVerificationEmailTemplateRequestSchema = z
  .object({
    TemplateName: z.intersection(
      TemplateNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the custom verification email template that you want to update.',
        }),
    ),
    FromEmailAddress: z
      .intersection(
        FromAddressSchema,
        z
          .any()
          .meta({
            description: 'The email address that the custom verification email is sent from.',
          }),
      )
      .exactOptional(),
    TemplateSubject: z
      .intersection(
        SubjectSchema,
        z.any().meta({ description: 'The subject line of the custom verification email.' }),
      )
      .exactOptional(),
    TemplateContent: z
      .intersection(
        TemplateContentSchema,
        z
          .any()
          .meta({
            description:
              'The content of the custom verification email. The total size of the email must be less than 10 MB. The message body may contain HTML, with some limitations. For more information, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/custom-verification-emails.html#custom-verification-emails-faq">Custom Verification Email Frequently Asked Questions</a> in the <i>Amazon SES Developer Guide</i>.',
          }),
      )
      .exactOptional(),
    SuccessRedirectionURL: z
      .intersection(
        SuccessRedirectionURLSchema,
        z
          .any()
          .meta({
            description:
              'The URL that the recipient of the verification email is sent to if his or her address is successfully verified.',
          }),
      )
      .exactOptional(),
    FailureRedirectionURL: z
      .intersection(
        FailureRedirectionURLSchema,
        z
          .any()
          .meta({
            description:
              'The URL that the recipient of the verification email is sent to if his or her address is not successfully verified.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents a request to update an existing custom verification email template.',
  })

export type UpdateCustomVerificationEmailTemplateRequest = z.infer<
  typeof UpdateCustomVerificationEmailTemplateRequestSchema
>

export const UpdateReceiptRuleRequestSchema = z
  .object({
    RuleSetName: z.intersection(
      ReceiptRuleSetNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the receipt rule set that the receipt rule belongs to.',
        }),
    ),
    Rule: z.intersection(
      ReceiptRuleSchema,
      z
        .any()
        .meta({
          description: 'A data structure that contains the updated receipt rule information.',
        }),
    ),
  })
  .meta({
    description:
      'Represents a request to update a receipt rule. You use receipt rules to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  })

export type UpdateReceiptRuleRequest = z.infer<typeof UpdateReceiptRuleRequestSchema>

export const UpdateTemplateRequestSchema = z.object({ Template: TemplateSchema })

export type UpdateTemplateRequest = z.infer<typeof UpdateTemplateRequestSchema>

export const VerifyDomainDkimRequestSchema = z
  .object({
    Domain: z.intersection(
      DomainSchema,
      z.any().meta({ description: 'The name of the domain to be verified for Easy DKIM signing.' }),
    ),
  })
  .meta({
    description:
      'Represents a request to generate the CNAME records needed to set up Easy DKIM with Amazon SES. For more information about setting up Easy DKIM, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Amazon SES Developer Guide</a>.',
  })

export type VerifyDomainDkimRequest = z.infer<typeof VerifyDomainDkimRequestSchema>

export const VerifyDomainIdentityRequestSchema = z
  .object({
    Domain: z.intersection(
      DomainSchema,
      z.any().meta({ description: 'The domain to be verified.' }),
    ),
  })
  .meta({
    description:
      'Represents a request to begin Amazon SES domain verification and to generate the TXT records that you must publish to the DNS server of your domain to complete the verification. For information about domain verification, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-domains.html">Amazon SES Developer Guide</a>.',
  })

export type VerifyDomainIdentityRequest = z.infer<typeof VerifyDomainIdentityRequestSchema>

export const VerifyEmailAddressRequestSchema = z
  .object({
    EmailAddress: z.intersection(
      AddressSchema,
      z.any().meta({ description: 'The email address to be verified.' }),
    ),
  })
  .meta({
    description:
      'Represents a request to begin email address verification with Amazon SES. For information about email address verification, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-email-addresses.html">Amazon SES Developer Guide</a>.',
  })

export type VerifyEmailAddressRequest = z.infer<typeof VerifyEmailAddressRequestSchema>

export const VerifyEmailIdentityRequestSchema = z
  .object({
    EmailAddress: z.intersection(
      AddressSchema,
      z.any().meta({ description: 'The email address to be verified.' }),
    ),
  })
  .meta({
    description:
      'Represents a request to begin email address verification with Amazon SES. For information about email address verification, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-email-addresses.html">Amazon SES Developer Guide</a>.',
  })

export type VerifyEmailIdentityRequest = z.infer<typeof VerifyEmailIdentityRequestSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getActionCloneReceiptRuleSetHandler = defineHandler({
  query: z.object({
    RuleSetName: z.string(),
    OriginalRuleSetName: z.string(),
    Action: z.literal('CloneReceiptRuleSet'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionCloneReceiptRuleSetHandler = defineHandler({
  query: z.object({ Action: z.literal('CloneReceiptRuleSet'), Version: z.literal('2010-12-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionCreateConfigurationSetHandler = defineHandler({
  query: z.object({
    ConfigurationSet: z
      .object({
        Name: z.intersection(
          ConfigurationSetNameSchema,
          z
            .any()
            .meta({
              description:
                '<p>The name of the configuration set. The name must meet the following requirements:</p> <ul> <li> <p>Contain only letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Contain 64 characters or fewer.</p> </li> </ul>',
            }),
        ),
      })
      .meta({
        description:
          '<p>The name of the configuration set.</p> <p>Configuration sets let you create groups of rules that you can apply to the emails you send using Amazon SES. For more information about using configuration sets, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/using-configuration-sets.html">Using Amazon SES Configuration Sets</a> in the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/">Amazon SES Developer Guide</a>.</p>',
      }),
    Action: z.literal('CreateConfigurationSet'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionCreateConfigurationSetHandler = defineHandler({
  query: z.object({
    Action: z.literal('CreateConfigurationSet'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionCreateConfigurationSetEventDestinationHandler = defineHandler({
  query: z.object({
    ConfigurationSetName: z.string(),
    EventDestination: z
      .object({
        Name: z.intersection(
          EventDestinationNameSchema,
          z
            .any()
            .meta({
              description:
                '<p>The name of the event destination. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Contain less than 64 characters.</p> </li> </ul>',
            }),
        ),
        Enabled: z
          .intersection(
            z.stringbool(),
            z
              .any()
              .meta({
                description:
                  'Sets whether Amazon SES publishes events to this destination when you send an email with the associated configuration set. Set to <code>true</code> to enable publishing to this destination; set to <code>false</code> to prevent publishing to this destination. The default value is <code>false</code>.',
              }),
          )
          .exactOptional(),
        MatchingEventTypes: z.intersection(
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(EventTypeSchema),
          ),
          z
            .any()
            .meta({
              description: 'The type of email sending events to publish to the event destination.',
            }),
        ),
        KinesisFirehoseDestination: z
          .intersection(
            KinesisFirehoseDestinationSchema,
            z
              .any()
              .meta({
                description:
                  'An object that contains the delivery stream ARN and the IAM role ARN associated with an Amazon Kinesis Firehose event destination.',
              }),
          )
          .exactOptional(),
        CloudWatchDestination: z
          .intersection(
            z
              .object({
                DimensionConfigurations: z.intersection(
                  z.preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(CloudWatchDimensionConfigurationSchema),
                  ),
                  z
                    .any()
                    .meta({
                      description:
                        'A list of dimensions upon which to categorize your emails when you publish email sending events to Amazon CloudWatch.',
                    }),
                ),
              })
              .meta({
                description:
                  '<p>Contains information associated with an Amazon CloudWatch event destination to which email sending events are published.</p> <p>Event destinations, such as Amazon CloudWatch, are associated with configuration sets, which enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p>',
              }),
            z
              .any()
              .meta({
                description:
                  'An object that contains the names, default values, and sources of the dimensions associated with an Amazon CloudWatch event destination.',
              }),
          )
          .exactOptional(),
        SNSDestination: z
          .intersection(
            SNSDestinationSchema,
            z
              .any()
              .meta({
                description:
                  'An object that contains the topic ARN associated with an Amazon Simple Notification Service (Amazon SNS) event destination.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p>Contains information about the event destination that the specified email sending events will be published to.</p> <note> <p>When you create or update an event destination, you must provide one, and only one, destination. The destination can be Amazon CloudWatch, Amazon Kinesis Firehose or Amazon Simple Notification Service (Amazon SNS).</p> </note> <p>Event destinations are associated with configuration sets, which enable you to publish email sending events to Amazon CloudWatch, Amazon Kinesis Firehose, or Amazon Simple Notification Service (Amazon SNS). For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p>',
      }),
    Action: z.literal('CreateConfigurationSetEventDestination'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionCreateConfigurationSetEventDestinationHandler = defineHandler({
  query: z.object({
    Action: z.literal('CreateConfigurationSetEventDestination'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionCreateConfigurationSetTrackingOptionsHandler = defineHandler({
  query: z.object({
    ConfigurationSetName: z.string(),
    TrackingOptions: z
      .object({
        CustomRedirectDomain: z
          .intersection(
            CustomRedirectDomainSchema,
            z
              .any()
              .meta({
                description:
                  'The custom subdomain that will be used to redirect email recipients to the Amazon SES event tracking domain.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p>A domain that is used to redirect email recipients to an Amazon SES-operated domain. This domain captures open and click events generated by Amazon SES emails.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/configure-custom-open-click-domains.html">Configuring Custom Domains to Handle Open and Click Tracking</a> in the <i>Amazon SES Developer Guide</i>.</p>',
      }),
    Action: z.literal('CreateConfigurationSetTrackingOptions'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionCreateConfigurationSetTrackingOptionsHandler = defineHandler({
  query: z.object({
    Action: z.literal('CreateConfigurationSetTrackingOptions'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionCreateCustomVerificationEmailTemplateHandler = defineHandler({
  query: z.object({
    TemplateName: z.string(),
    FromEmailAddress: z.string(),
    TemplateSubject: z.string(),
    TemplateContent: z.string(),
    SuccessRedirectionURL: z.string(),
    FailureRedirectionURL: z.string(),
    Action: z.literal('CreateCustomVerificationEmailTemplate'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionCreateCustomVerificationEmailTemplateHandler = defineHandler({
  query: z.object({
    Action: z.literal('CreateCustomVerificationEmailTemplate'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionCreateReceiptFilterHandler = defineHandler({
  query: z.object({
    Filter: z
      .object({
        Name: z.intersection(
          ReceiptFilterNameSchema,
          z
            .any()
            .meta({
              description:
                '<p>The name of the IP address filter. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Start and end with a letter or number.</p> </li> <li> <p>Contain less than 64 characters.</p> </li> </ul>',
            }),
        ),
        IpFilter: z.intersection(
          ReceiptIpFilterSchema,
          z
            .any()
            .meta({
              description:
                'A structure that provides the IP addresses to block or allow, and whether to block or allow incoming mail from them.',
            }),
        ),
      })
      .meta({
        description:
          '<p>A receipt IP address filter enables you to specify whether to accept or reject mail originating from an IP address or range of IP addresses.</p> <p>For information about setting up IP address filters, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-ip-filters.html">Amazon SES Developer Guide</a>.</p>',
      }),
    Action: z.literal('CreateReceiptFilter'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionCreateReceiptFilterHandler = defineHandler({
  query: z.object({ Action: z.literal('CreateReceiptFilter'), Version: z.literal('2010-12-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionCreateReceiptRuleHandler = defineHandler({
  query: z.object({
    RuleSetName: z.string(),
    After: z.string().exactOptional(),
    Rule: z
      .object({
        Name: z.intersection(
          ReceiptRuleNameSchema,
          z
            .any()
            .meta({
              description:
                '<p>The name of the receipt rule. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Start and end with a letter or number.</p> </li> <li> <p>Contain less than 64 characters.</p> </li> </ul>',
            }),
        ),
        Enabled: z
          .intersection(
            z.stringbool(),
            z
              .any()
              .meta({
                description:
                  'If <code>true</code>, the receipt rule is active. The default value is <code>false</code>.',
              }),
          )
          .exactOptional(),
        TlsPolicy: z
          .intersection(
            TlsPolicySchema,
            z
              .any()
              .meta({
                description:
                  'Specifies whether Amazon SES should require that incoming email is delivered over a connection encrypted with Transport Layer Security (TLS). If this parameter is set to <code>Require</code>, Amazon SES will bounce emails that are not received over TLS. The default is <code>Optional</code>.',
              }),
          )
          .exactOptional(),
        Recipients: z
          .intersection(
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(RecipientSchema),
            ),
            z
              .any()
              .meta({
                description:
                  'The recipient domains and email addresses that the receipt rule applies to. If this field is not specified, this rule will match all recipients under all verified domains.',
              }),
          )
          .exactOptional(),
        Actions: z
          .intersection(
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(ReceiptActionSchema),
            ),
            z
              .any()
              .meta({
                description:
                  'An ordered list of actions to perform on messages that match at least one of the recipient email addresses or domains specified in the receipt rule.',
              }),
          )
          .exactOptional(),
        ScanEnabled: z
          .intersection(
            z.stringbool(),
            z
              .any()
              .meta({
                description:
                  'If <code>true</code>, then messages that this receipt rule applies to are scanned for spam and viruses. The default value is <code>false</code>.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p>Receipt rules enable you to specify which actions Amazon SES should take when it receives mail on behalf of one or more email addresses or domains that you own.</p> <p>Each receipt rule defines a set of email addresses or domains that it applies to. If the email addresses or domains match at least one recipient address of the message, Amazon SES executes all of the receipt rule\'s actions on the message.</p> <p>For information about setting up receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-receipt-rules.html">Amazon SES Developer Guide</a>.</p>',
      }),
    Action: z.literal('CreateReceiptRule'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionCreateReceiptRuleHandler = defineHandler({
  query: z.object({ Action: z.literal('CreateReceiptRule'), Version: z.literal('2010-12-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionCreateReceiptRuleSetHandler = defineHandler({
  query: z.object({
    RuleSetName: z.string(),
    Action: z.literal('CreateReceiptRuleSet'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionCreateReceiptRuleSetHandler = defineHandler({
  query: z.object({ Action: z.literal('CreateReceiptRuleSet'), Version: z.literal('2010-12-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionCreateTemplateHandler = defineHandler({
  query: z.object({
    Template: z
      .object({
        TemplateName: z.intersection(
          TemplateNameSchema,
          z
            .any()
            .meta({
              description:
                'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
            }),
        ),
        SubjectPart: z
          .intersection(
            SubjectPartSchema,
            z.any().meta({ description: 'The subject line of the email.' }),
          )
          .exactOptional(),
        TextPart: z
          .intersection(
            TextPartSchema,
            z
              .any()
              .meta({
                description:
                  'The email body that will be visible to recipients whose email clients do not display HTML.',
              }),
          )
          .exactOptional(),
        HtmlPart: z
          .intersection(
            HtmlPartSchema,
            z.any().meta({ description: 'The HTML body of the email.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'The content of the email, composed of a subject line, an HTML part, and a text-only part.',
      }),
    Action: z.literal('CreateTemplate'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionCreateTemplateHandler = defineHandler({
  query: z.object({ Action: z.literal('CreateTemplate'), Version: z.literal('2010-12-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDeleteConfigurationSetHandler = defineHandler({
  query: z.object({
    ConfigurationSetName: z.string(),
    Action: z.literal('DeleteConfigurationSet'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDeleteConfigurationSetHandler = defineHandler({
  query: z.object({
    Action: z.literal('DeleteConfigurationSet'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDeleteConfigurationSetEventDestinationHandler = defineHandler({
  query: z.object({
    ConfigurationSetName: z.string(),
    EventDestinationName: z.string(),
    Action: z.literal('DeleteConfigurationSetEventDestination'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDeleteConfigurationSetEventDestinationHandler = defineHandler({
  query: z.object({
    Action: z.literal('DeleteConfigurationSetEventDestination'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDeleteConfigurationSetTrackingOptionsHandler = defineHandler({
  query: z.object({
    ConfigurationSetName: z.string(),
    Action: z.literal('DeleteConfigurationSetTrackingOptions'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDeleteConfigurationSetTrackingOptionsHandler = defineHandler({
  query: z.object({
    Action: z.literal('DeleteConfigurationSetTrackingOptions'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDeleteCustomVerificationEmailTemplateHandler = defineHandler({
  query: z.object({
    TemplateName: z.string(),
    Action: z.literal('DeleteCustomVerificationEmailTemplate'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDeleteCustomVerificationEmailTemplateHandler = defineHandler({
  query: z.object({
    Action: z.literal('DeleteCustomVerificationEmailTemplate'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDeleteIdentityHandler = defineHandler({
  query: z.object({
    Identity: z.string(),
    Action: z.literal('DeleteIdentity'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDeleteIdentityHandler = defineHandler({
  query: z.object({ Action: z.literal('DeleteIdentity'), Version: z.literal('2010-12-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDeleteIdentityPolicyHandler = defineHandler({
  query: z.object({
    Identity: z.string(),
    PolicyName: z.string().min(1).max(64),
    Action: z.literal('DeleteIdentityPolicy'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDeleteIdentityPolicyHandler = defineHandler({
  query: z.object({ Action: z.literal('DeleteIdentityPolicy'), Version: z.literal('2010-12-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDeleteReceiptFilterHandler = defineHandler({
  query: z.object({
    FilterName: z.string(),
    Action: z.literal('DeleteReceiptFilter'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDeleteReceiptFilterHandler = defineHandler({
  query: z.object({ Action: z.literal('DeleteReceiptFilter'), Version: z.literal('2010-12-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDeleteReceiptRuleHandler = defineHandler({
  query: z.object({
    RuleSetName: z.string(),
    RuleName: z.string(),
    Action: z.literal('DeleteReceiptRule'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDeleteReceiptRuleHandler = defineHandler({
  query: z.object({ Action: z.literal('DeleteReceiptRule'), Version: z.literal('2010-12-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDeleteReceiptRuleSetHandler = defineHandler({
  query: z.object({
    RuleSetName: z.string(),
    Action: z.literal('DeleteReceiptRuleSet'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDeleteReceiptRuleSetHandler = defineHandler({
  query: z.object({ Action: z.literal('DeleteReceiptRuleSet'), Version: z.literal('2010-12-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDeleteTemplateHandler = defineHandler({
  query: z.object({
    TemplateName: z.string(),
    Action: z.literal('DeleteTemplate'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDeleteTemplateHandler = defineHandler({
  query: z.object({ Action: z.literal('DeleteTemplate'), Version: z.literal('2010-12-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDeleteVerifiedEmailAddressHandler = defineHandler({
  query: z.object({
    EmailAddress: z.string(),
    Action: z.literal('DeleteVerifiedEmailAddress'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDeleteVerifiedEmailAddressHandler = defineHandler({
  query: z.object({
    Action: z.literal('DeleteVerifiedEmailAddress'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeActiveReceiptRuleSetHandler = defineHandler({
  query: z.object({
    Action: z.literal('DescribeActiveReceiptRuleSet'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeActiveReceiptRuleSetHandler = defineHandler({
  query: z.object({
    Action: z.literal('DescribeActiveReceiptRuleSet'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeConfigurationSetHandler = defineHandler({
  query: z.object({
    ConfigurationSetName: z.string(),
    ConfigurationSetAttributeNames: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(ConfigurationSetAttributeSchema),
      )
      .exactOptional(),
    Action: z.literal('DescribeConfigurationSet'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeConfigurationSetHandler = defineHandler({
  query: z.object({
    Action: z.literal('DescribeConfigurationSet'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeReceiptRuleHandler = defineHandler({
  query: z.object({
    RuleSetName: z.string(),
    RuleName: z.string(),
    Action: z.literal('DescribeReceiptRule'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeReceiptRuleHandler = defineHandler({
  query: z.object({ Action: z.literal('DescribeReceiptRule'), Version: z.literal('2010-12-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeReceiptRuleSetHandler = defineHandler({
  query: z.object({
    RuleSetName: z.string(),
    Action: z.literal('DescribeReceiptRuleSet'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeReceiptRuleSetHandler = defineHandler({
  query: z.object({
    Action: z.literal('DescribeReceiptRuleSet'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionGetAccountSendingEnabledHandler = defineHandler({
  query: z.object({
    Action: z.literal('GetAccountSendingEnabled'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionGetAccountSendingEnabledHandler = defineHandler({
  query: z.object({
    Action: z.literal('GetAccountSendingEnabled'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionGetCustomVerificationEmailTemplateHandler = defineHandler({
  query: z.object({
    TemplateName: z.string(),
    Action: z.literal('GetCustomVerificationEmailTemplate'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionGetCustomVerificationEmailTemplateHandler = defineHandler({
  query: z.object({
    Action: z.literal('GetCustomVerificationEmailTemplate'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionGetIdentityDkimAttributesHandler = defineHandler({
  query: z.object({
    Identities: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(IdentitySchema),
    ),
    Action: z.literal('GetIdentityDkimAttributes'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionGetIdentityDkimAttributesHandler = defineHandler({
  query: z.object({
    Action: z.literal('GetIdentityDkimAttributes'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionGetIdentityMailFromDomainAttributesHandler = defineHandler({
  query: z.object({
    Identities: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(IdentitySchema),
    ),
    Action: z.literal('GetIdentityMailFromDomainAttributes'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionGetIdentityMailFromDomainAttributesHandler = defineHandler({
  query: z.object({
    Action: z.literal('GetIdentityMailFromDomainAttributes'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionGetIdentityNotificationAttributesHandler = defineHandler({
  query: z.object({
    Identities: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(IdentitySchema),
    ),
    Action: z.literal('GetIdentityNotificationAttributes'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionGetIdentityNotificationAttributesHandler = defineHandler({
  query: z.object({
    Action: z.literal('GetIdentityNotificationAttributes'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionGetIdentityPoliciesHandler = defineHandler({
  query: z.object({
    Identity: z.string(),
    PolicyNames: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(PolicyNameSchema),
    ),
    Action: z.literal('GetIdentityPolicies'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionGetIdentityPoliciesHandler = defineHandler({
  query: z.object({ Action: z.literal('GetIdentityPolicies'), Version: z.literal('2010-12-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionGetIdentityVerificationAttributesHandler = defineHandler({
  query: z.object({
    Identities: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(IdentitySchema),
    ),
    Action: z.literal('GetIdentityVerificationAttributes'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionGetIdentityVerificationAttributesHandler = defineHandler({
  query: z.object({
    Action: z.literal('GetIdentityVerificationAttributes'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionGetSendQuotaHandler = defineHandler({
  query: z.object({ Action: z.literal('GetSendQuota'), Version: z.literal('2010-12-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionGetSendQuotaHandler = defineHandler({
  query: z.object({ Action: z.literal('GetSendQuota'), Version: z.literal('2010-12-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionGetSendStatisticsHandler = defineHandler({
  query: z.object({ Action: z.literal('GetSendStatistics'), Version: z.literal('2010-12-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionGetSendStatisticsHandler = defineHandler({
  query: z.object({ Action: z.literal('GetSendStatistics'), Version: z.literal('2010-12-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionGetTemplateHandler = defineHandler({
  query: z.object({
    TemplateName: z.string(),
    Action: z.literal('GetTemplate'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionGetTemplateHandler = defineHandler({
  query: z.object({ Action: z.literal('GetTemplate'), Version: z.literal('2010-12-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionListConfigurationSetsHandler = defineHandler({
  query: z.object({
    NextToken: z.string().exactOptional(),
    MaxItems: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Action: z.literal('ListConfigurationSets'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionListConfigurationSetsHandler = defineHandler({
  query: z.object({ Action: z.literal('ListConfigurationSets'), Version: z.literal('2010-12-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionListCustomVerificationEmailTemplatesHandler = defineHandler({
  query: z.object({
    NextToken: z.string().exactOptional(),
    MaxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50),
      )
      .exactOptional(),
    Action: z.literal('ListCustomVerificationEmailTemplates'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionListCustomVerificationEmailTemplatesHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
    Action: z.literal('ListCustomVerificationEmailTemplates'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionListIdentitiesHandler = defineHandler({
  query: z.object({
    IdentityType: z.enum(['EmailAddress', 'Domain']).exactOptional(),
    NextToken: z.string().exactOptional(),
    MaxItems: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Action: z.literal('ListIdentities'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionListIdentitiesHandler = defineHandler({
  query: z.object({
    MaxItems: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
    Action: z.literal('ListIdentities'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionListIdentityPoliciesHandler = defineHandler({
  query: z.object({
    Identity: z.string(),
    Action: z.literal('ListIdentityPolicies'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionListIdentityPoliciesHandler = defineHandler({
  query: z.object({ Action: z.literal('ListIdentityPolicies'), Version: z.literal('2010-12-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionListReceiptFiltersHandler = defineHandler({
  query: z.object({ Action: z.literal('ListReceiptFilters'), Version: z.literal('2010-12-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionListReceiptFiltersHandler = defineHandler({
  query: z.object({ Action: z.literal('ListReceiptFilters'), Version: z.literal('2010-12-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionListReceiptRuleSetsHandler = defineHandler({
  query: z.object({
    NextToken: z.string().exactOptional(),
    Action: z.literal('ListReceiptRuleSets'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionListReceiptRuleSetsHandler = defineHandler({
  query: z.object({ Action: z.literal('ListReceiptRuleSets'), Version: z.literal('2010-12-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionListTemplatesHandler = defineHandler({
  query: z.object({
    NextToken: z.string().exactOptional(),
    MaxItems: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Action: z.literal('ListTemplates'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionListTemplatesHandler = defineHandler({
  query: z.object({ Action: z.literal('ListTemplates'), Version: z.literal('2010-12-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionListVerifiedEmailAddressesHandler = defineHandler({
  query: z.object({
    Action: z.literal('ListVerifiedEmailAddresses'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionListVerifiedEmailAddressesHandler = defineHandler({
  query: z.object({
    Action: z.literal('ListVerifiedEmailAddresses'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionPutConfigurationSetDeliveryOptionsHandler = defineHandler({
  query: z.object({
    ConfigurationSetName: z.string(),
    DeliveryOptions: z
      .object({
        TlsPolicy: z
          .intersection(
            TlsPolicySchema,
            z
              .any()
              .meta({
                description:
                  "Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS). If the value is <code>Require</code>, messages are only delivered if a TLS connection can be established. If the value is <code>Optional</code>, messages can be delivered in plain text if a TLS connection can't be established.",
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS).',
      })
      .exactOptional(),
    Action: z.literal('PutConfigurationSetDeliveryOptions'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionPutConfigurationSetDeliveryOptionsHandler = defineHandler({
  query: z.object({
    Action: z.literal('PutConfigurationSetDeliveryOptions'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionPutIdentityPolicyHandler = defineHandler({
  query: z.object({
    Identity: z.string(),
    PolicyName: z.string().min(1).max(64),
    Policy: z.string().min(1),
    Action: z.literal('PutIdentityPolicy'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionPutIdentityPolicyHandler = defineHandler({
  query: z.object({ Action: z.literal('PutIdentityPolicy'), Version: z.literal('2010-12-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionReorderReceiptRuleSetHandler = defineHandler({
  query: z.object({
    RuleSetName: z.string(),
    RuleNames: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(ReceiptRuleNameSchema),
    ),
    Action: z.literal('ReorderReceiptRuleSet'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionReorderReceiptRuleSetHandler = defineHandler({
  query: z.object({ Action: z.literal('ReorderReceiptRuleSet'), Version: z.literal('2010-12-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionSendBounceHandler = defineHandler({
  query: z.object({
    OriginalMessageId: z.string(),
    BounceSender: z.string(),
    Explanation: z.string().exactOptional(),
    MessageDsn: z
      .object({
        ReportingMta: z.intersection(
          ReportingMtaSchema,
          z
            .any()
            .meta({
              description:
                'The reporting MTA that attempted to deliver the message, formatted as specified in <a href="https://tools.ietf.org/html/rfc3464">RFC 3464</a> (<code>mta-name-type; mta-name</code>). The default value is <code>dns; inbound-smtp.[region].amazonaws.com</code>.',
            }),
        ),
        ArrivalDate: z
          .intersection(
            ArrivalDateSchema,
            z
              .any()
              .meta({
                description:
                  'When the message was received by the reporting mail transfer agent (MTA), in <a href="https://www.ietf.org/rfc/rfc0822.txt">RFC 822</a> date-time format.',
              }),
          )
          .exactOptional(),
        ExtensionFields: z
          .intersection(
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(ExtensionFieldSchema),
            ),
            z.any().meta({ description: 'Additional X-headers to include in the DSN.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p>Message-related information to include in the Delivery Status Notification (DSN) when an email that Amazon SES receives on your behalf bounces.</p> <p>For information about receiving email through Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email.html">Amazon SES Developer Guide</a>.</p>',
      })
      .exactOptional(),
    BouncedRecipientInfoList: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(
        z
          .object({
            Recipient: z.intersection(
              AddressSchema,
              z
                .any()
                .meta({ description: 'The email address of the recipient of the bounced email.' }),
            ),
            RecipientArn: z
              .intersection(
                AmazonResourceNameSchema,
                z
                  .any()
                  .meta({
                    description:
                      'This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to receive email for the recipient of the bounced email. For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.',
                  }),
              )
              .exactOptional(),
            BounceType: z
              .intersection(
                BounceTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The reason for the bounce. You must provide either this parameter or <code>RecipientDsnFields</code>.',
                  }),
              )
              .exactOptional(),
            RecipientDsnFields: z
              .intersection(
                z
                  .object({
                    FinalRecipient: z
                      .intersection(
                        AddressSchema,
                        z
                          .any()
                          .meta({
                            description:
                              '<p>The email address that the message was ultimately delivered to. This corresponds to the <code>Final-Recipient</code> in the DSN. If not specified, <code>FinalRecipient</code> will be set to the <code>Recipient</code> specified in the <code>BouncedRecipientInfo</code> structure. Either <code>FinalRecipient</code> or the recipient in <code>BouncedRecipientInfo</code> must be a recipient of the original bounced message.</p> <note> <p>Do not prepend the <code>FinalRecipient</code> email address with <code>rfc 822;</code>, as described in <a href="https://tools.ietf.org/html/rfc3798">RFC 3798</a>.</p> </note>',
                          }),
                      )
                      .exactOptional(),
                    Action: z.intersection(
                      DsnActionSchema,
                      z
                        .any()
                        .meta({
                          description:
                            'The action performed by the reporting mail transfer agent (MTA) as a result of its attempt to deliver the message to the recipient address. This is required by <a href="https://tools.ietf.org/html/rfc3464">RFC 3464</a>.',
                        }),
                    ),
                    RemoteMta: z
                      .intersection(
                        RemoteMtaSchema,
                        z
                          .any()
                          .meta({
                            description:
                              'The MTA to which the remote MTA attempted to deliver the message, formatted as specified in <a href="https://tools.ietf.org/html/rfc3464">RFC 3464</a> (<code>mta-name-type; mta-name</code>). This parameter typically applies only to propagating synchronous bounces.',
                          }),
                      )
                      .exactOptional(),
                    Status: z.intersection(
                      DsnStatusSchema,
                      z
                        .any()
                        .meta({
                          description:
                            'The status code that indicates what went wrong. This is required by <a href="https://tools.ietf.org/html/rfc3464">RFC 3464</a>.',
                        }),
                    ),
                    DiagnosticCode: z
                      .intersection(
                        DiagnosticCodeSchema,
                        z
                          .any()
                          .meta({
                            description:
                              'An extended explanation of what went wrong; this is usually an SMTP response. See <a href="https://tools.ietf.org/html/rfc3463">RFC 3463</a> for the correct formatting of this parameter.',
                          }),
                      )
                      .exactOptional(),
                    LastAttemptDate: z
                      .intersection(
                        LastAttemptDateSchema,
                        z
                          .any()
                          .meta({
                            description:
                              'The time the final delivery attempt was made, in <a href="https://www.ietf.org/rfc/rfc0822.txt">RFC 822</a> date-time format.',
                          }),
                      )
                      .exactOptional(),
                    ExtensionFields: z
                      .intersection(
                        z.preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(ExtensionFieldSchema),
                        ),
                        z
                          .any()
                          .meta({ description: 'Additional X-headers to include in the DSN.' }),
                      )
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      '<p>Recipient-related information to include in the Delivery Status Notification (DSN) when an email that Amazon SES receives on your behalf bounces.</p> <p>For information about receiving email through Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email.html">Amazon SES Developer Guide</a>.</p>',
                  }),
                z
                  .any()
                  .meta({
                    description:
                      'Recipient-related DSN fields, most of which would normally be filled in automatically when provided with a <code>BounceType</code>. You must provide either this parameter or <code>BounceType</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>Recipient-related information to include in the Delivery Status Notification (DSN) when an email that Amazon SES receives on your behalf bounces.</p> <p>For information about receiving email through Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email.html">Amazon SES Developer Guide</a>.</p>',
          }),
      ),
    ),
    BounceSenderArn: z.string().exactOptional(),
    Action: z.literal('SendBounce'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionSendBounceHandler = defineHandler({
  query: z.object({ Action: z.literal('SendBounce'), Version: z.literal('2010-12-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionSendBulkTemplatedEmailHandler = defineHandler({
  query: z.object({
    Source: z.string(),
    SourceArn: z.string().exactOptional(),
    ReplyToAddresses: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(AddressSchema),
      )
      .exactOptional(),
    ReturnPath: z.string().exactOptional(),
    ReturnPathArn: z.string().exactOptional(),
    ConfigurationSetName: z.string().exactOptional(),
    DefaultTags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(MessageTagSchema),
      )
      .exactOptional(),
    Template: z.string(),
    TemplateArn: z.string().exactOptional(),
    DefaultTemplateData: z.string().max(262144).exactOptional(),
    Destinations: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(
        z
          .object({
            Destination: z
              .object({
                ToAddresses: z
                  .intersection(
                    z.preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(AddressSchema),
                    ),
                    z
                      .any()
                      .meta({
                        description: 'The recipients to place on the To: line of the message.',
                      }),
                  )
                  .exactOptional(),
                CcAddresses: z
                  .intersection(
                    z.preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(AddressSchema),
                    ),
                    z
                      .any()
                      .meta({
                        description: 'The recipients to place on the CC: line of the message.',
                      }),
                  )
                  .exactOptional(),
                BccAddresses: z
                  .intersection(
                    z.preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(AddressSchema),
                    ),
                    z
                      .any()
                      .meta({
                        description: 'The recipients to place on the BCC: line of the message.',
                      }),
                  )
                  .exactOptional(),
              })
              .meta({
                description:
                  '<p>Represents the destination of the message, consisting of To:, CC:, and BCC: fields.</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in <a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the <i>local part</i> of a destination email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the <i>domain part</i> of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>.</p> </note>',
              }),
            ReplacementTags: z
              .intersection(
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(MessageTagSchema),
                ),
                z
                  .any()
                  .meta({
                    description:
                      'A list of tags, in the form of name/value pairs, to apply to an email that you send using <code>SendBulkTemplatedEmail</code>. Tags correspond to characteristics of the email that you define, so that you can publish email sending events.',
                  }),
              )
              .exactOptional(),
            ReplacementTemplateData: z
              .intersection(
                TemplateDataSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A list of replacement values to apply to the template. This parameter is a JSON object, typically consisting of key-value pairs in which the keys correspond to replacement tags in the email template.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'An array that contains one or more Destinations, as well as the tags and replacement data associated with each of those Destinations.',
          }),
      ),
    ),
    Action: z.literal('SendBulkTemplatedEmail'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionSendBulkTemplatedEmailHandler = defineHandler({
  query: z.object({
    Action: z.literal('SendBulkTemplatedEmail'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionSendCustomVerificationEmailHandler = defineHandler({
  query: z.object({
    EmailAddress: z.string(),
    TemplateName: z.string(),
    ConfigurationSetName: z.string().exactOptional(),
    Action: z.literal('SendCustomVerificationEmail'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionSendCustomVerificationEmailHandler = defineHandler({
  query: z.object({
    Action: z.literal('SendCustomVerificationEmail'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionSendEmailHandler = defineHandler({
  query: z.object({
    Source: z.string(),
    Destination: z
      .object({
        ToAddresses: z
          .intersection(
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(AddressSchema),
            ),
            z
              .any()
              .meta({ description: 'The recipients to place on the To: line of the message.' }),
          )
          .exactOptional(),
        CcAddresses: z
          .intersection(
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(AddressSchema),
            ),
            z
              .any()
              .meta({ description: 'The recipients to place on the CC: line of the message.' }),
          )
          .exactOptional(),
        BccAddresses: z
          .intersection(
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(AddressSchema),
            ),
            z
              .any()
              .meta({ description: 'The recipients to place on the BCC: line of the message.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p>Represents the destination of the message, consisting of To:, CC:, and BCC: fields.</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in <a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the <i>local part</i> of a destination email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the <i>domain part</i> of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>.</p> </note>',
      }),
    Message: z
      .object({
        Subject: z.intersection(
          ContentSchema,
          z
            .any()
            .meta({
              description:
                "The subject of the message: A short summary of the content, which will appear in the recipient's inbox.",
            }),
        ),
        Body: z.intersection(BodySchema, z.any().meta({ description: 'The message body.' })),
      })
      .meta({
        description: 'Represents the message to be sent, composed of a subject and a body.',
      }),
    ReplyToAddresses: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(AddressSchema),
      )
      .exactOptional(),
    ReturnPath: z.string().exactOptional(),
    SourceArn: z.string().exactOptional(),
    ReturnPathArn: z.string().exactOptional(),
    Tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(MessageTagSchema),
      )
      .exactOptional(),
    ConfigurationSetName: z.string().exactOptional(),
    Action: z.literal('SendEmail'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionSendEmailHandler = defineHandler({
  query: z.object({ Action: z.literal('SendEmail'), Version: z.literal('2010-12-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionSendRawEmailHandler = defineHandler({
  query: z.object({
    Source: z.string().exactOptional(),
    Destinations: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(AddressSchema),
      )
      .exactOptional(),
    RawMessage: z
      .object({
        Data: z.intersection(
          RawMessageDataSchema,
          z
            .any()
            .meta({
              description:
                '<p>The raw data of the message. This data needs to base64-encoded if you are accessing Amazon SES directly through the HTTPS interface. If you are accessing Amazon SES using an AWS SDK, the SDK takes care of the base 64-encoding for you. In all cases, the client must ensure that the message format complies with Internet email standards regarding email header fields, MIME types, and MIME encoding.</p> <p>The To:, CC:, and BCC: headers in the raw message can contain a group list.</p> <p>If you are using <code>SendRawEmail</code> with sending authorization, you can include X-headers in the raw message to specify the "Source," "From," and "Return-Path" addresses. For more information, see the documentation for <code>SendRawEmail</code>. </p> <important> <p>Do not include these X-headers in the DKIM signature, because they are removed by Amazon SES before sending the email.</p> </important> <p>For more information, go to the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-email-raw.html">Amazon SES Developer Guide</a>.</p>',
            }),
        ),
      })
      .meta({ description: 'Represents the raw data of the message.' }),
    FromArn: z.string().exactOptional(),
    SourceArn: z.string().exactOptional(),
    ReturnPathArn: z.string().exactOptional(),
    Tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(MessageTagSchema),
      )
      .exactOptional(),
    ConfigurationSetName: z.string().exactOptional(),
    Action: z.literal('SendRawEmail'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionSendRawEmailHandler = defineHandler({
  query: z.object({ Action: z.literal('SendRawEmail'), Version: z.literal('2010-12-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionSendTemplatedEmailHandler = defineHandler({
  query: z.object({
    Source: z.string(),
    Destination: z
      .object({
        ToAddresses: z
          .intersection(
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(AddressSchema),
            ),
            z
              .any()
              .meta({ description: 'The recipients to place on the To: line of the message.' }),
          )
          .exactOptional(),
        CcAddresses: z
          .intersection(
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(AddressSchema),
            ),
            z
              .any()
              .meta({ description: 'The recipients to place on the CC: line of the message.' }),
          )
          .exactOptional(),
        BccAddresses: z
          .intersection(
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(AddressSchema),
            ),
            z
              .any()
              .meta({ description: 'The recipients to place on the BCC: line of the message.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p>Represents the destination of the message, consisting of To:, CC:, and BCC: fields.</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in <a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the <i>local part</i> of a destination email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the <i>domain part</i> of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>.</p> </note>',
      }),
    ReplyToAddresses: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(AddressSchema),
      )
      .exactOptional(),
    ReturnPath: z.string().exactOptional(),
    SourceArn: z.string().exactOptional(),
    ReturnPathArn: z.string().exactOptional(),
    Tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(MessageTagSchema),
      )
      .exactOptional(),
    ConfigurationSetName: z.string().exactOptional(),
    Template: z.string(),
    TemplateArn: z.string().exactOptional(),
    TemplateData: z.string().max(262144),
    Action: z.literal('SendTemplatedEmail'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionSendTemplatedEmailHandler = defineHandler({
  query: z.object({ Action: z.literal('SendTemplatedEmail'), Version: z.literal('2010-12-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionSetActiveReceiptRuleSetHandler = defineHandler({
  query: z.object({
    RuleSetName: z.string().exactOptional(),
    Action: z.literal('SetActiveReceiptRuleSet'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionSetActiveReceiptRuleSetHandler = defineHandler({
  query: z.object({
    Action: z.literal('SetActiveReceiptRuleSet'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionSetIdentityDkimEnabledHandler = defineHandler({
  query: z.object({
    Identity: z.string(),
    DkimEnabled: z.stringbool(),
    Action: z.literal('SetIdentityDkimEnabled'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionSetIdentityDkimEnabledHandler = defineHandler({
  query: z.object({
    Action: z.literal('SetIdentityDkimEnabled'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionSetIdentityFeedbackForwardingEnabledHandler = defineHandler({
  query: z.object({
    Identity: z.string(),
    ForwardingEnabled: z.stringbool(),
    Action: z.literal('SetIdentityFeedbackForwardingEnabled'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionSetIdentityFeedbackForwardingEnabledHandler = defineHandler({
  query: z.object({
    Action: z.literal('SetIdentityFeedbackForwardingEnabled'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionSetIdentityHeadersInNotificationsEnabledHandler = defineHandler({
  query: z.object({
    Identity: z.string(),
    NotificationType: z.enum(['Bounce', 'Complaint', 'Delivery']),
    Enabled: z.stringbool(),
    Action: z.literal('SetIdentityHeadersInNotificationsEnabled'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionSetIdentityHeadersInNotificationsEnabledHandler = defineHandler({
  query: z.object({
    Action: z.literal('SetIdentityHeadersInNotificationsEnabled'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionSetIdentityMailFromDomainHandler = defineHandler({
  query: z.object({
    Identity: z.string(),
    MailFromDomain: z.string().exactOptional(),
    BehaviorOnMXFailure: z.enum(['UseDefaultValue', 'RejectMessage']).exactOptional(),
    Action: z.literal('SetIdentityMailFromDomain'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionSetIdentityMailFromDomainHandler = defineHandler({
  query: z.object({
    Action: z.literal('SetIdentityMailFromDomain'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionSetIdentityNotificationTopicHandler = defineHandler({
  query: z.object({
    Identity: z.string(),
    NotificationType: z.enum(['Bounce', 'Complaint', 'Delivery']),
    SnsTopic: z.string().exactOptional(),
    Action: z.literal('SetIdentityNotificationTopic'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionSetIdentityNotificationTopicHandler = defineHandler({
  query: z.object({
    Action: z.literal('SetIdentityNotificationTopic'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionSetReceiptRulePositionHandler = defineHandler({
  query: z.object({
    RuleSetName: z.string(),
    RuleName: z.string(),
    After: z.string().exactOptional(),
    Action: z.literal('SetReceiptRulePosition'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionSetReceiptRulePositionHandler = defineHandler({
  query: z.object({
    Action: z.literal('SetReceiptRulePosition'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionTestRenderTemplateHandler = defineHandler({
  query: z.object({
    TemplateName: z.string(),
    TemplateData: z.string().max(262144),
    Action: z.literal('TestRenderTemplate'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionTestRenderTemplateHandler = defineHandler({
  query: z.object({ Action: z.literal('TestRenderTemplate'), Version: z.literal('2010-12-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionUpdateAccountSendingEnabledHandler = defineHandler({
  query: z.object({
    Enabled: z.stringbool().exactOptional(),
    Action: z.literal('UpdateAccountSendingEnabled'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionUpdateAccountSendingEnabledHandler = defineHandler({
  query: z.object({
    Action: z.literal('UpdateAccountSendingEnabled'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionUpdateConfigurationSetEventDestinationHandler = defineHandler({
  query: z.object({
    ConfigurationSetName: z.string(),
    EventDestination: z
      .object({
        Name: z.intersection(
          EventDestinationNameSchema,
          z
            .any()
            .meta({
              description:
                '<p>The name of the event destination. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Contain less than 64 characters.</p> </li> </ul>',
            }),
        ),
        Enabled: z
          .intersection(
            z.stringbool(),
            z
              .any()
              .meta({
                description:
                  'Sets whether Amazon SES publishes events to this destination when you send an email with the associated configuration set. Set to <code>true</code> to enable publishing to this destination; set to <code>false</code> to prevent publishing to this destination. The default value is <code>false</code>.',
              }),
          )
          .exactOptional(),
        MatchingEventTypes: z.intersection(
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(EventTypeSchema),
          ),
          z
            .any()
            .meta({
              description: 'The type of email sending events to publish to the event destination.',
            }),
        ),
        KinesisFirehoseDestination: z
          .intersection(
            KinesisFirehoseDestinationSchema,
            z
              .any()
              .meta({
                description:
                  'An object that contains the delivery stream ARN and the IAM role ARN associated with an Amazon Kinesis Firehose event destination.',
              }),
          )
          .exactOptional(),
        CloudWatchDestination: z
          .intersection(
            z
              .object({
                DimensionConfigurations: z.intersection(
                  z.preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(CloudWatchDimensionConfigurationSchema),
                  ),
                  z
                    .any()
                    .meta({
                      description:
                        'A list of dimensions upon which to categorize your emails when you publish email sending events to Amazon CloudWatch.',
                    }),
                ),
              })
              .meta({
                description:
                  '<p>Contains information associated with an Amazon CloudWatch event destination to which email sending events are published.</p> <p>Event destinations, such as Amazon CloudWatch, are associated with configuration sets, which enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p>',
              }),
            z
              .any()
              .meta({
                description:
                  'An object that contains the names, default values, and sources of the dimensions associated with an Amazon CloudWatch event destination.',
              }),
          )
          .exactOptional(),
        SNSDestination: z
          .intersection(
            SNSDestinationSchema,
            z
              .any()
              .meta({
                description:
                  'An object that contains the topic ARN associated with an Amazon Simple Notification Service (Amazon SNS) event destination.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p>Contains information about the event destination that the specified email sending events will be published to.</p> <note> <p>When you create or update an event destination, you must provide one, and only one, destination. The destination can be Amazon CloudWatch, Amazon Kinesis Firehose or Amazon Simple Notification Service (Amazon SNS).</p> </note> <p>Event destinations are associated with configuration sets, which enable you to publish email sending events to Amazon CloudWatch, Amazon Kinesis Firehose, or Amazon Simple Notification Service (Amazon SNS). For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p>',
      }),
    Action: z.literal('UpdateConfigurationSetEventDestination'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionUpdateConfigurationSetEventDestinationHandler = defineHandler({
  query: z.object({
    Action: z.literal('UpdateConfigurationSetEventDestination'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionUpdateConfigurationSetReputationMetricsEnabledHandler = defineHandler({
  query: z.object({
    ConfigurationSetName: z.string(),
    Enabled: z.stringbool(),
    Action: z.literal('UpdateConfigurationSetReputationMetricsEnabled'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionUpdateConfigurationSetReputationMetricsEnabledHandler = defineHandler({
  query: z.object({
    Action: z.literal('UpdateConfigurationSetReputationMetricsEnabled'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionUpdateConfigurationSetSendingEnabledHandler = defineHandler({
  query: z.object({
    ConfigurationSetName: z.string(),
    Enabled: z.stringbool(),
    Action: z.literal('UpdateConfigurationSetSendingEnabled'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionUpdateConfigurationSetSendingEnabledHandler = defineHandler({
  query: z.object({
    Action: z.literal('UpdateConfigurationSetSendingEnabled'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionUpdateConfigurationSetTrackingOptionsHandler = defineHandler({
  query: z.object({
    ConfigurationSetName: z.string(),
    TrackingOptions: z
      .object({
        CustomRedirectDomain: z
          .intersection(
            CustomRedirectDomainSchema,
            z
              .any()
              .meta({
                description:
                  'The custom subdomain that will be used to redirect email recipients to the Amazon SES event tracking domain.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p>A domain that is used to redirect email recipients to an Amazon SES-operated domain. This domain captures open and click events generated by Amazon SES emails.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/configure-custom-open-click-domains.html">Configuring Custom Domains to Handle Open and Click Tracking</a> in the <i>Amazon SES Developer Guide</i>.</p>',
      }),
    Action: z.literal('UpdateConfigurationSetTrackingOptions'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionUpdateConfigurationSetTrackingOptionsHandler = defineHandler({
  query: z.object({
    Action: z.literal('UpdateConfigurationSetTrackingOptions'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionUpdateCustomVerificationEmailTemplateHandler = defineHandler({
  query: z.object({
    TemplateName: z.string(),
    FromEmailAddress: z.string().exactOptional(),
    TemplateSubject: z.string().exactOptional(),
    TemplateContent: z.string().exactOptional(),
    SuccessRedirectionURL: z.string().exactOptional(),
    FailureRedirectionURL: z.string().exactOptional(),
    Action: z.literal('UpdateCustomVerificationEmailTemplate'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionUpdateCustomVerificationEmailTemplateHandler = defineHandler({
  query: z.object({
    Action: z.literal('UpdateCustomVerificationEmailTemplate'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionUpdateReceiptRuleHandler = defineHandler({
  query: z.object({
    RuleSetName: z.string(),
    Rule: z
      .object({
        Name: z.intersection(
          ReceiptRuleNameSchema,
          z
            .any()
            .meta({
              description:
                '<p>The name of the receipt rule. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Start and end with a letter or number.</p> </li> <li> <p>Contain less than 64 characters.</p> </li> </ul>',
            }),
        ),
        Enabled: z
          .intersection(
            z.stringbool(),
            z
              .any()
              .meta({
                description:
                  'If <code>true</code>, the receipt rule is active. The default value is <code>false</code>.',
              }),
          )
          .exactOptional(),
        TlsPolicy: z
          .intersection(
            TlsPolicySchema,
            z
              .any()
              .meta({
                description:
                  'Specifies whether Amazon SES should require that incoming email is delivered over a connection encrypted with Transport Layer Security (TLS). If this parameter is set to <code>Require</code>, Amazon SES will bounce emails that are not received over TLS. The default is <code>Optional</code>.',
              }),
          )
          .exactOptional(),
        Recipients: z
          .intersection(
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(RecipientSchema),
            ),
            z
              .any()
              .meta({
                description:
                  'The recipient domains and email addresses that the receipt rule applies to. If this field is not specified, this rule will match all recipients under all verified domains.',
              }),
          )
          .exactOptional(),
        Actions: z
          .intersection(
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(ReceiptActionSchema),
            ),
            z
              .any()
              .meta({
                description:
                  'An ordered list of actions to perform on messages that match at least one of the recipient email addresses or domains specified in the receipt rule.',
              }),
          )
          .exactOptional(),
        ScanEnabled: z
          .intersection(
            z.stringbool(),
            z
              .any()
              .meta({
                description:
                  'If <code>true</code>, then messages that this receipt rule applies to are scanned for spam and viruses. The default value is <code>false</code>.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p>Receipt rules enable you to specify which actions Amazon SES should take when it receives mail on behalf of one or more email addresses or domains that you own.</p> <p>Each receipt rule defines a set of email addresses or domains that it applies to. If the email addresses or domains match at least one recipient address of the message, Amazon SES executes all of the receipt rule\'s actions on the message.</p> <p>For information about setting up receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-receipt-rules.html">Amazon SES Developer Guide</a>.</p>',
      }),
    Action: z.literal('UpdateReceiptRule'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionUpdateReceiptRuleHandler = defineHandler({
  query: z.object({ Action: z.literal('UpdateReceiptRule'), Version: z.literal('2010-12-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionUpdateTemplateHandler = defineHandler({
  query: z.object({
    Template: z
      .object({
        TemplateName: z.intersection(
          TemplateNameSchema,
          z
            .any()
            .meta({
              description:
                'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
            }),
        ),
        SubjectPart: z
          .intersection(
            SubjectPartSchema,
            z.any().meta({ description: 'The subject line of the email.' }),
          )
          .exactOptional(),
        TextPart: z
          .intersection(
            TextPartSchema,
            z
              .any()
              .meta({
                description:
                  'The email body that will be visible to recipients whose email clients do not display HTML.',
              }),
          )
          .exactOptional(),
        HtmlPart: z
          .intersection(
            HtmlPartSchema,
            z.any().meta({ description: 'The HTML body of the email.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'The content of the email, composed of a subject line, an HTML part, and a text-only part.',
      }),
    Action: z.literal('UpdateTemplate'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionUpdateTemplateHandler = defineHandler({
  query: z.object({ Action: z.literal('UpdateTemplate'), Version: z.literal('2010-12-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionVerifyDomainDkimHandler = defineHandler({
  query: z.object({
    Domain: z.string(),
    Action: z.literal('VerifyDomainDkim'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionVerifyDomainDkimHandler = defineHandler({
  query: z.object({ Action: z.literal('VerifyDomainDkim'), Version: z.literal('2010-12-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionVerifyDomainIdentityHandler = defineHandler({
  query: z.object({
    Domain: z.string(),
    Action: z.literal('VerifyDomainIdentity'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionVerifyDomainIdentityHandler = defineHandler({
  query: z.object({ Action: z.literal('VerifyDomainIdentity'), Version: z.literal('2010-12-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionVerifyEmailAddressHandler = defineHandler({
  query: z.object({
    EmailAddress: z.string(),
    Action: z.literal('VerifyEmailAddress'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionVerifyEmailAddressHandler = defineHandler({
  query: z.object({ Action: z.literal('VerifyEmailAddress'), Version: z.literal('2010-12-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionVerifyEmailIdentityHandler = defineHandler({
  query: z.object({
    EmailAddress: z.string(),
    Action: z.literal('VerifyEmailIdentity'),
    Version: z.literal('2010-12-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionVerifyEmailIdentityHandler = defineHandler({
  query: z.object({ Action: z.literal('VerifyEmailIdentity'), Version: z.literal('2010-12-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})
