import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const CloneReceiptRuleSetResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('An empty element returned on a successful request.'),
)

export type CloneReceiptRuleSetResponse = v.InferOutput<typeof CloneReceiptRuleSetResponseSchema>

export const RuleSetDoesNotExistExceptionSchema = v.any()

export type RuleSetDoesNotExistException = v.InferOutput<typeof RuleSetDoesNotExistExceptionSchema>

export const AlreadyExistsExceptionSchema = v.any()

export type AlreadyExistsException = v.InferOutput<typeof AlreadyExistsExceptionSchema>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const CreateConfigurationSetResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('An empty element returned on a successful request.'),
)

export type CreateConfigurationSetResponse = v.InferOutput<
  typeof CreateConfigurationSetResponseSchema
>

export const ConfigurationSetNameSchema = v.string()

export type ConfigurationSetName = v.InferOutput<typeof ConfigurationSetNameSchema>

export const ConfigurationSetAlreadyExistsExceptionSchema = v.any()

export type ConfigurationSetAlreadyExistsException = v.InferOutput<
  typeof ConfigurationSetAlreadyExistsExceptionSchema
>

export const InvalidConfigurationSetExceptionSchema = v.any()

export type InvalidConfigurationSetException = v.InferOutput<
  typeof InvalidConfigurationSetExceptionSchema
>

export const CreateConfigurationSetEventDestinationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('An empty element returned on a successful request.'),
)

export type CreateConfigurationSetEventDestinationResponse = v.InferOutput<
  typeof CreateConfigurationSetEventDestinationResponseSchema
>

export const EventDestinationNameSchema = v.string()

export type EventDestinationName = v.InferOutput<typeof EventDestinationNameSchema>

export const EnabledSchema = v.boolean()

export type Enabled = v.InferOutput<typeof EnabledSchema>

export const EventTypeSchema = v.picklist([
  'send',
  'reject',
  'bounce',
  'complaint',
  'delivery',
  'open',
  'click',
  'renderingFailure',
])

export type EventType = v.InferOutput<typeof EventTypeSchema>

export const EventTypesSchema = v.array(EventTypeSchema)

export type EventTypes = v.InferOutput<typeof EventTypesSchema>

export const AmazonResourceNameSchema = v.string()

export type AmazonResourceName = v.InferOutput<typeof AmazonResourceNameSchema>

export const KinesisFirehoseDestinationSchema = v.pipe(
  v.object({
    IAMRoleARN: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the IAM role under which Amazon SES publishes email sending events to the Amazon Kinesis Firehose stream.',
        ),
      ),
    ]),
    DeliveryStreamARN: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the Amazon Kinesis Firehose stream that email sending events should be published to.',
        ),
      ),
    ]),
  }),
  v.description(
    '<p>Contains the delivery stream ARN and the IAM role ARN associated with an Amazon Kinesis Firehose event destination.</p> <p>Event destinations, such as Amazon Kinesis Firehose, are associated with configuration sets, which enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p>',
  ),
)

export type KinesisFirehoseDestination = v.InferOutput<typeof KinesisFirehoseDestinationSchema>

export const DimensionNameSchema = v.string()

export type DimensionName = v.InferOutput<typeof DimensionNameSchema>

export const DimensionValueSourceSchema = v.picklist(['messageTag', 'emailHeader', 'linkTag'])

export type DimensionValueSource = v.InferOutput<typeof DimensionValueSourceSchema>

export const DefaultDimensionValueSchema = v.string()

export type DefaultDimensionValue = v.InferOutput<typeof DefaultDimensionValueSchema>

export const CloudWatchDimensionConfigurationSchema = v.pipe(
  v.object({
    DimensionName: v.intersect([
      DimensionNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of an Amazon CloudWatch dimension associated with an email sending metric. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Contain less than 256 characters.</p> </li> </ul>',
        ),
      ),
    ]),
    DimensionValueSource: v.intersect([
      DimensionValueSourceSchema,
      v.pipe(
        v.any(),
        v.description(
          'The place where Amazon SES finds the value of a dimension to publish to Amazon CloudWatch. If you want Amazon SES to use the message tags that you specify using an <code>X-SES-MESSAGE-TAGS</code> header or a parameter to the <code>SendEmail</code>/<code>SendRawEmail</code> API, choose <code>messageTag</code>. If you want Amazon SES to use your own email headers, choose <code>emailHeader</code>.',
        ),
      ),
    ]),
    DefaultDimensionValue: v.intersect([
      DefaultDimensionValueSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The default value of the dimension that is published to Amazon CloudWatch if you do not provide the value of the dimension when you send an email. The default value must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Contain less than 256 characters.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.description(
    '<p>Contains the dimension configuration to use when you publish email sending events to Amazon CloudWatch.</p> <p>For information about publishing email sending events to Amazon CloudWatch, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p>',
  ),
)

export type CloudWatchDimensionConfiguration = v.InferOutput<
  typeof CloudWatchDimensionConfigurationSchema
>

export const CloudWatchDimensionConfigurationsSchema = v.array(
  CloudWatchDimensionConfigurationSchema,
)

export type CloudWatchDimensionConfigurations = v.InferOutput<
  typeof CloudWatchDimensionConfigurationsSchema
>

export const CloudWatchDestinationSchema = v.pipe(
  v.object({
    DimensionConfigurations: v.intersect([
      CloudWatchDimensionConfigurationsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of dimensions upon which to categorize your emails when you publish email sending events to Amazon CloudWatch.',
        ),
      ),
    ]),
  }),
  v.description(
    '<p>Contains information associated with an Amazon CloudWatch event destination to which email sending events are published.</p> <p>Event destinations, such as Amazon CloudWatch, are associated with configuration sets, which enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p>',
  ),
)

export type CloudWatchDestination = v.InferOutput<typeof CloudWatchDestinationSchema>

export const SNSDestinationSchema = v.pipe(
  v.object({
    TopicARN: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the Amazon SNS topic that email sending events will be published to. An example of an Amazon SNS topic ARN is <code>arn:aws:sns:us-west-2:123456789012:MyTopic</code>. For more information about Amazon SNS topics, see the <a href="https://docs.aws.amazon.com/sns/latest/dg/CreateTopic.html">Amazon SNS Developer Guide</a>.',
        ),
      ),
    ]),
  }),
  v.description(
    '<p>Contains the topic ARN associated with an Amazon Simple Notification Service (Amazon SNS) event destination.</p> <p>Event destinations, such as Amazon SNS, are associated with configuration sets, which enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p>',
  ),
)

export type SNSDestination = v.InferOutput<typeof SNSDestinationSchema>

export const ConfigurationSetDoesNotExistExceptionSchema = v.any()

export type ConfigurationSetDoesNotExistException = v.InferOutput<
  typeof ConfigurationSetDoesNotExistExceptionSchema
>

export const EventDestinationAlreadyExistsExceptionSchema = v.any()

export type EventDestinationAlreadyExistsException = v.InferOutput<
  typeof EventDestinationAlreadyExistsExceptionSchema
>

export const InvalidCloudWatchDestinationExceptionSchema = v.any()

export type InvalidCloudWatchDestinationException = v.InferOutput<
  typeof InvalidCloudWatchDestinationExceptionSchema
>

export const InvalidFirehoseDestinationExceptionSchema = v.any()

export type InvalidFirehoseDestinationException = v.InferOutput<
  typeof InvalidFirehoseDestinationExceptionSchema
>

export const InvalidSNSDestinationExceptionSchema = v.any()

export type InvalidSNSDestinationException = v.InferOutput<
  typeof InvalidSNSDestinationExceptionSchema
>

export const CreateConfigurationSetTrackingOptionsResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('An empty element returned on a successful request.'),
)

export type CreateConfigurationSetTrackingOptionsResponse = v.InferOutput<
  typeof CreateConfigurationSetTrackingOptionsResponseSchema
>

export const CustomRedirectDomainSchema = v.string()

export type CustomRedirectDomain = v.InferOutput<typeof CustomRedirectDomainSchema>

export const TrackingOptionsAlreadyExistsExceptionSchema = v.any()

export type TrackingOptionsAlreadyExistsException = v.InferOutput<
  typeof TrackingOptionsAlreadyExistsExceptionSchema
>

export const InvalidTrackingOptionsExceptionSchema = v.any()

export type InvalidTrackingOptionsException = v.InferOutput<
  typeof InvalidTrackingOptionsExceptionSchema
>

export const CustomVerificationEmailTemplateAlreadyExistsExceptionSchema = v.any()

export type CustomVerificationEmailTemplateAlreadyExistsException = v.InferOutput<
  typeof CustomVerificationEmailTemplateAlreadyExistsExceptionSchema
>

export const FromEmailAddressNotVerifiedExceptionSchema = v.any()

export type FromEmailAddressNotVerifiedException = v.InferOutput<
  typeof FromEmailAddressNotVerifiedExceptionSchema
>

export const CustomVerificationEmailInvalidContentExceptionSchema = v.any()

export type CustomVerificationEmailInvalidContentException = v.InferOutput<
  typeof CustomVerificationEmailInvalidContentExceptionSchema
>

export const CreateReceiptFilterResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('An empty element returned on a successful request.'),
)

export type CreateReceiptFilterResponse = v.InferOutput<typeof CreateReceiptFilterResponseSchema>

export const ReceiptFilterNameSchema = v.string()

export type ReceiptFilterName = v.InferOutput<typeof ReceiptFilterNameSchema>

export const ReceiptFilterPolicySchema = v.picklist(['Block', 'Allow'])

export type ReceiptFilterPolicy = v.InferOutput<typeof ReceiptFilterPolicySchema>

export const CidrSchema = v.string()

export type Cidr = v.InferOutput<typeof CidrSchema>

export const ReceiptIpFilterSchema = v.pipe(
  v.object({
    Policy: v.intersect([
      ReceiptFilterPolicySchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether to block or allow incoming mail from the specified IP addresses.',
        ),
      ),
    ]),
    Cidr: v.intersect([
      CidrSchema,
      v.pipe(
        v.any(),
        v.description(
          'A single IP address or a range of IP addresses that you want to block or allow, specified in Classless Inter-Domain Routing (CIDR) notation. An example of a single email address is 10.0.0.1. An example of a range of IP addresses is 10.0.0.1/24. For more information about CIDR notation, see <a href="https://tools.ietf.org/html/rfc2317">RFC 2317</a>.',
        ),
      ),
    ]),
  }),
  v.description(
    '<p>A receipt IP address filter enables you to specify whether to accept or reject mail originating from an IP address or range of IP addresses.</p> <p>For information about setting up IP address filters, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-ip-filters.html">Amazon SES Developer Guide</a>.</p>',
  ),
)

export type ReceiptIpFilter = v.InferOutput<typeof ReceiptIpFilterSchema>

export const CreateReceiptRuleResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('An empty element returned on a successful request.'),
)

export type CreateReceiptRuleResponse = v.InferOutput<typeof CreateReceiptRuleResponseSchema>

export const ReceiptRuleNameSchema = v.string()

export type ReceiptRuleName = v.InferOutput<typeof ReceiptRuleNameSchema>

export const TlsPolicySchema = v.picklist(['Require', 'Optional'])

export type TlsPolicy = v.InferOutput<typeof TlsPolicySchema>

export const RecipientSchema = v.string()

export type Recipient = v.InferOutput<typeof RecipientSchema>

export const RecipientsListSchema = v.array(RecipientSchema)

export type RecipientsList = v.InferOutput<typeof RecipientsListSchema>

export const S3BucketNameSchema = v.string()

export type S3BucketName = v.InferOutput<typeof S3BucketNameSchema>

export const S3KeyPrefixSchema = v.string()

export type S3KeyPrefix = v.InferOutput<typeof S3KeyPrefixSchema>

export const S3ActionSchema = v.pipe(
  v.object({
    TopicArn: v.optional(
      v.intersect([
        AmazonResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the Amazon SNS topic to notify when the message is saved to the Amazon S3 bucket. An example of an Amazon SNS topic ARN is <code>arn:aws:sns:us-west-2:123456789012:MyTopic</code>. For more information about Amazon SNS topics, see the <a href="https://docs.aws.amazon.com/sns/latest/dg/CreateTopic.html">Amazon SNS Developer Guide</a>.',
          ),
        ),
      ]),
    ),
    BucketName: v.intersect([
      S3BucketNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the Amazon S3 bucket that incoming email will be saved to.'),
      ),
    ]),
    ObjectKeyPrefix: v.optional(
      v.intersect([
        S3KeyPrefixSchema,
        v.pipe(
          v.any(),
          v.description(
            'The key prefix of the Amazon S3 bucket. The key prefix is similar to a directory name that enables you to store similar data under the same directory in a bucket.',
          ),
        ),
      ]),
    ),
    KmsKeyArn: v.optional(
      v.intersect([
        AmazonResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The customer master key that Amazon SES should use to encrypt your emails before saving them to the Amazon S3 bucket. You can use the default master key or a custom master key you created in AWS KMS as follows:</p> <ul> <li> <p>To use the default master key, provide an ARN in the form of <code>arn:aws:kms:REGION:ACCOUNT-ID-WITHOUT-HYPHENS:alias/aws/ses</code>. For example, if your AWS account ID is 123456789012 and you want to use the default master key in the US West (Oregon) region, the ARN of the default master key would be <code>arn:aws:kms:us-west-2:123456789012:alias/aws/ses</code>. If you use the default master key, you don\'t need to perform any extra steps to give Amazon SES permission to use the key.</p> </li> <li> <p>To use a custom master key you created in AWS KMS, provide the ARN of the master key and ensure that you add a statement to your key\'s policy to give Amazon SES permission to use it. For more information about giving permissions, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-permissions.html">Amazon SES Developer Guide</a>.</p> </li> </ul> <p>For more information about key policies, see the <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html">AWS KMS Developer Guide</a>. If you do not specify a master key, Amazon SES will not encrypt your emails.</p> <important> <p>Your mail is encrypted by Amazon SES using the Amazon S3 encryption client before the mail is submitted to Amazon S3 for storage. It is not encrypted using Amazon S3 server-side encryption. This means that you must use the Amazon S3 encryption client to decrypt the email after retrieving it from Amazon S3, as the service has no access to use your AWS KMS keys for decryption. This encryption client is currently available with the <a href="http://aws.amazon.com/sdk-for-java/">AWS SDK for Java</a> and <a href="http://aws.amazon.com/sdk-for-ruby/">AWS SDK for Ruby</a> only. For more information about client-side encryption using AWS KMS master keys, see the <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/UsingClientSideEncryption.html">Amazon S3 Developer Guide</a>.</p> </important>',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>When included in a receipt rule, this action saves the received message to an Amazon Simple Storage Service (Amazon S3) bucket and, optionally, publishes a notification to Amazon Simple Notification Service (Amazon SNS).</p> <p>To enable Amazon SES to write emails to your Amazon S3 bucket, use an AWS KMS key to encrypt your emails, or publish to an Amazon SNS topic of another account, Amazon SES must have permission to access those resources. For information about giving permissions, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-permissions.html">Amazon SES Developer Guide</a>.</p> <note> <p>When you save your emails to an Amazon S3 bucket, the maximum email size (including headers) is 30 MB. Emails larger than that will bounce.</p> </note> <p>For information about specifying Amazon S3 actions in receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-action-s3.html">Amazon SES Developer Guide</a>.</p>',
  ),
)

export type S3Action = v.InferOutput<typeof S3ActionSchema>

export const BounceSmtpReplyCodeSchema = v.string()

export type BounceSmtpReplyCode = v.InferOutput<typeof BounceSmtpReplyCodeSchema>

export const BounceStatusCodeSchema = v.string()

export type BounceStatusCode = v.InferOutput<typeof BounceStatusCodeSchema>

export const BounceMessageSchema = v.string()

export type BounceMessage = v.InferOutput<typeof BounceMessageSchema>

export const AddressSchema = v.string()

export type Address = v.InferOutput<typeof AddressSchema>

export const BounceActionSchema = v.pipe(
  v.object({
    TopicArn: v.optional(
      v.intersect([
        AmazonResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the Amazon SNS topic to notify when the bounce action is taken. An example of an Amazon SNS topic ARN is <code>arn:aws:sns:us-west-2:123456789012:MyTopic</code>. For more information about Amazon SNS topics, see the <a href="https://docs.aws.amazon.com/sns/latest/dg/CreateTopic.html">Amazon SNS Developer Guide</a>.',
          ),
        ),
      ]),
    ),
    SmtpReplyCode: v.intersect([
      BounceSmtpReplyCodeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The SMTP reply code, as defined by <a href="https://tools.ietf.org/html/rfc5321">RFC 5321</a>.',
        ),
      ),
    ]),
    StatusCode: v.optional(
      v.intersect([
        BounceStatusCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The SMTP enhanced status code, as defined by <a href="https://tools.ietf.org/html/rfc3463">RFC 3463</a>.',
          ),
        ),
      ]),
    ),
    Message: v.intersect([
      BounceMessageSchema,
      v.pipe(v.any(), v.description('Human-readable text to include in the bounce message.')),
    ]),
    Sender: v.intersect([
      AddressSchema,
      v.pipe(
        v.any(),
        v.description(
          'The email address of the sender of the bounced email. This is the address from which the bounce message will be sent.',
        ),
      ),
    ]),
  }),
  v.description(
    '<p>When included in a receipt rule, this action rejects the received email by returning a bounce response to the sender and, optionally, publishes a notification to Amazon Simple Notification Service (Amazon SNS).</p> <p>For information about sending a bounce message in response to a received email, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-action-bounce.html">Amazon SES Developer Guide</a>.</p>',
  ),
)

export type BounceAction = v.InferOutput<typeof BounceActionSchema>

export const WorkmailActionSchema = v.pipe(
  v.object({
    TopicArn: v.optional(
      v.intersect([
        AmazonResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the Amazon SNS topic to notify when the WorkMail action is called. An example of an Amazon SNS topic ARN is <code>arn:aws:sns:us-west-2:123456789012:MyTopic</code>. For more information about Amazon SNS topics, see the <a href="https://docs.aws.amazon.com/sns/latest/dg/CreateTopic.html">Amazon SNS Developer Guide</a>.',
          ),
        ),
      ]),
    ),
    OrganizationArn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the Amazon WorkMail organization. An example of an Amazon WorkMail organization ARN is <code>arn:aws:workmail:us-west-2:123456789012:organization/m-68755160c4cb4e29a2b2f8fb58f359d7</code>. For information about Amazon WorkMail organizations, see the <a href="https://docs.aws.amazon.com/workmail/latest/adminguide/organizations_overview.html">Amazon WorkMail Administrator Guide</a>.',
        ),
      ),
    ]),
  }),
  v.description(
    '<p>When included in a receipt rule, this action calls Amazon WorkMail and, optionally, publishes a notification to Amazon Simple Notification Service (Amazon SNS). You will typically not use this action directly because Amazon WorkMail adds the rule automatically during its setup procedure.</p> <p>For information using a receipt rule to call Amazon WorkMail, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-action-workmail.html">Amazon SES Developer Guide</a>.</p>',
  ),
)

export type WorkmailAction = v.InferOutput<typeof WorkmailActionSchema>

export const InvocationTypeSchema = v.picklist(['Event', 'RequestResponse'])

export type InvocationType = v.InferOutput<typeof InvocationTypeSchema>

export const LambdaActionSchema = v.pipe(
  v.object({
    TopicArn: v.optional(
      v.intersect([
        AmazonResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the Amazon SNS topic to notify when the Lambda action is taken. An example of an Amazon SNS topic ARN is <code>arn:aws:sns:us-west-2:123456789012:MyTopic</code>. For more information about Amazon SNS topics, see the <a href="https://docs.aws.amazon.com/sns/latest/dg/CreateTopic.html">Amazon SNS Developer Guide</a>.',
          ),
        ),
      ]),
    ),
    FunctionArn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the AWS Lambda function. An example of an AWS Lambda function ARN is <code>arn:aws:lambda:us-west-2:account-id:function:MyFunction</code>. For more information about AWS Lambda, see the <a href="https://docs.aws.amazon.com/lambda/latest/dg/welcome.html">AWS Lambda Developer Guide</a>.',
        ),
      ),
    ]),
    InvocationType: v.optional(
      v.intersect([
        InvocationTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The invocation type of the AWS Lambda function. An invocation type of <code>RequestResponse</code> means that the execution of the function will immediately result in a response, and a value of <code>Event</code> means that the function will be invoked asynchronously. The default value is <code>Event</code>. For information about AWS Lambda invocation types, see the <a href="https://docs.aws.amazon.com/lambda/latest/dg/API_Invoke.html">AWS Lambda Developer Guide</a>.</p> <important> <p>There is a 30-second timeout on <code>RequestResponse</code> invocations. You should use <code>Event</code> invocation in most cases. Use <code>RequestResponse</code> only when you want to make a mail flow decision, such as whether to stop the receipt rule or the receipt rule set.</p> </important>',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>When included in a receipt rule, this action calls an AWS Lambda function and, optionally, publishes a notification to Amazon Simple Notification Service (Amazon SNS).</p> <p>To enable Amazon SES to call your AWS Lambda function or to publish to an Amazon SNS topic of another account, Amazon SES must have permission to access those resources. For information about giving permissions, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-permissions.html">Amazon SES Developer Guide</a>.</p> <p>For information about using AWS Lambda actions in receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-action-lambda.html">Amazon SES Developer Guide</a>.</p>',
  ),
)

export type LambdaAction = v.InferOutput<typeof LambdaActionSchema>

export const StopScopeSchema = v.literal('RuleSet')

export type StopScope = v.InferOutput<typeof StopScopeSchema>

export const StopActionSchema = v.pipe(
  v.object({
    Scope: v.intersect([
      StopScopeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The scope of the StopAction. The only acceptable value is <code>RuleSet</code>.',
        ),
      ),
    ]),
    TopicArn: v.optional(
      v.intersect([
        AmazonResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the Amazon SNS topic to notify when the stop action is taken. An example of an Amazon SNS topic ARN is <code>arn:aws:sns:us-west-2:123456789012:MyTopic</code>. For more information about Amazon SNS topics, see the <a href="https://docs.aws.amazon.com/sns/latest/dg/CreateTopic.html">Amazon SNS Developer Guide</a>.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>When included in a receipt rule, this action terminates the evaluation of the receipt rule set and, optionally, publishes a notification to Amazon Simple Notification Service (Amazon SNS).</p> <p>For information about setting a stop action in a receipt rule, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-action-stop.html">Amazon SES Developer Guide</a>.</p>',
  ),
)

export type StopAction = v.InferOutput<typeof StopActionSchema>

export const HeaderNameSchema = v.string()

export type HeaderName = v.InferOutput<typeof HeaderNameSchema>

export const HeaderValueSchema = v.string()

export type HeaderValue = v.InferOutput<typeof HeaderValueSchema>

export const AddHeaderActionSchema = v.pipe(
  v.object({
    HeaderName: v.intersect([
      HeaderNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the header to add. Must be between 1 and 50 characters, inclusive, and consist of alphanumeric (a-z, A-Z, 0-9) characters and dashes only.',
        ),
      ),
    ]),
    HeaderValue: v.intersect([
      HeaderValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'Must be less than 2048 characters, and must not contain newline characters ("\\r" or "\\n").',
        ),
      ),
    ]),
  }),
  v.description(
    '<p>When included in a receipt rule, this action adds a header to the received email.</p> <p>For information about adding a header using a receipt rule, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-action-add-header.html">Amazon SES Developer Guide</a>.</p>',
  ),
)

export type AddHeaderAction = v.InferOutput<typeof AddHeaderActionSchema>

export const SNSActionEncodingSchema = v.picklist(['UTF-8', 'Base64'])

export type SNSActionEncoding = v.InferOutput<typeof SNSActionEncodingSchema>

export const SNSActionSchema = v.pipe(
  v.object({
    TopicArn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the Amazon SNS topic to notify. An example of an Amazon SNS topic ARN is <code>arn:aws:sns:us-west-2:123456789012:MyTopic</code>. For more information about Amazon SNS topics, see the <a href="https://docs.aws.amazon.com/sns/latest/dg/CreateTopic.html">Amazon SNS Developer Guide</a>.',
        ),
      ),
    ]),
    Encoding: v.optional(
      v.intersect([
        SNSActionEncodingSchema,
        v.pipe(
          v.any(),
          v.description(
            'The encoding to use for the email within the Amazon SNS notification. UTF-8 is easier to use, but may not preserve all special characters when a message was encoded with a different encoding format. Base64 preserves all special characters. The default value is UTF-8.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>When included in a receipt rule, this action publishes a notification to Amazon Simple Notification Service (Amazon SNS). This action includes a complete copy of the email content in the Amazon SNS notifications. Amazon SNS notifications for all other actions simply provide information about the email. They do not include the email content itself.</p> <p>If you own the Amazon SNS topic, you don\'t need to do anything to give Amazon SES permission to publish emails to it. However, if you don\'t own the Amazon SNS topic, you need to attach a policy to the topic to give Amazon SES permissions to access it. For information about giving permissions, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-permissions.html">Amazon SES Developer Guide</a>.</p> <important> <p>You can only publish emails that are 150 KB or less (including the header) to Amazon SNS. Larger emails will bounce. If you anticipate emails larger than 150 KB, use the S3 action instead.</p> </important> <p>For information about using a receipt rule to publish an Amazon SNS notification, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-action-sns.html">Amazon SES Developer Guide</a>.</p>',
  ),
)

export type SNSAction = v.InferOutput<typeof SNSActionSchema>

export const ReceiptActionSchema = v.pipe(
  v.partial(
    v.object({
      S3Action: v.intersect([
        S3ActionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Saves the received message to an Amazon Simple Storage Service (Amazon S3) bucket and, optionally, publishes a notification to Amazon SNS.',
          ),
        ),
      ]),
      BounceAction: v.intersect([
        BounceActionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Rejects the received email by returning a bounce response to the sender and, optionally, publishes a notification to Amazon Simple Notification Service (Amazon SNS).',
          ),
        ),
      ]),
      WorkmailAction: v.intersect([
        WorkmailActionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Calls Amazon WorkMail and, optionally, publishes a notification to Amazon Amazon SNS.',
          ),
        ),
      ]),
      LambdaAction: v.intersect([
        LambdaActionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Calls an AWS Lambda function, and optionally, publishes a notification to Amazon SNS.',
          ),
        ),
      ]),
      StopAction: v.intersect([
        StopActionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Terminates the evaluation of the receipt rule set and optionally publishes a notification to Amazon SNS.',
          ),
        ),
      ]),
      AddHeaderAction: v.intersect([
        AddHeaderActionSchema,
        v.pipe(v.any(), v.description('Adds a header to the received email.')),
      ]),
      SNSAction: v.intersect([
        SNSActionSchema,
        v.pipe(
          v.any(),
          v.description('Publishes the email content within a notification to Amazon SNS.'),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>An action that Amazon SES can take when it receives an email on behalf of one or more email addresses or domains that you own. An instance of this data type can represent only one action.</p> <p>For information about setting up receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-receipt-rules.html">Amazon SES Developer Guide</a>.</p>',
  ),
)

export type ReceiptAction = v.InferOutput<typeof ReceiptActionSchema>

export const ReceiptActionsListSchema = v.array(ReceiptActionSchema)

export type ReceiptActionsList = v.InferOutput<typeof ReceiptActionsListSchema>

export const InvalidSnsTopicExceptionSchema = v.any()

export type InvalidSnsTopicException = v.InferOutput<typeof InvalidSnsTopicExceptionSchema>

export const InvalidS3ConfigurationExceptionSchema = v.any()

export type InvalidS3ConfigurationException = v.InferOutput<
  typeof InvalidS3ConfigurationExceptionSchema
>

export const InvalidLambdaFunctionExceptionSchema = v.any()

export type InvalidLambdaFunctionException = v.InferOutput<
  typeof InvalidLambdaFunctionExceptionSchema
>

export const RuleDoesNotExistExceptionSchema = v.any()

export type RuleDoesNotExistException = v.InferOutput<typeof RuleDoesNotExistExceptionSchema>

export const CreateReceiptRuleSetResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('An empty element returned on a successful request.'),
)

export type CreateReceiptRuleSetResponse = v.InferOutput<typeof CreateReceiptRuleSetResponseSchema>

export const CreateTemplateResponseSchema = v.partial(v.object({}))

export type CreateTemplateResponse = v.InferOutput<typeof CreateTemplateResponseSchema>

export const TemplateNameSchema = v.string()

export type TemplateName = v.InferOutput<typeof TemplateNameSchema>

export const SubjectPartSchema = v.string()

export type SubjectPart = v.InferOutput<typeof SubjectPartSchema>

export const TextPartSchema = v.string()

export type TextPart = v.InferOutput<typeof TextPartSchema>

export const HtmlPartSchema = v.string()

export type HtmlPart = v.InferOutput<typeof HtmlPartSchema>

export const InvalidTemplateExceptionSchema = v.any()

export type InvalidTemplateException = v.InferOutput<typeof InvalidTemplateExceptionSchema>

export const DeleteConfigurationSetResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('An empty element returned on a successful request.'),
)

export type DeleteConfigurationSetResponse = v.InferOutput<
  typeof DeleteConfigurationSetResponseSchema
>

export const DeleteConfigurationSetEventDestinationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('An empty element returned on a successful request.'),
)

export type DeleteConfigurationSetEventDestinationResponse = v.InferOutput<
  typeof DeleteConfigurationSetEventDestinationResponseSchema
>

export const EventDestinationDoesNotExistExceptionSchema = v.any()

export type EventDestinationDoesNotExistException = v.InferOutput<
  typeof EventDestinationDoesNotExistExceptionSchema
>

export const DeleteConfigurationSetTrackingOptionsResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('An empty element returned on a successful request.'),
)

export type DeleteConfigurationSetTrackingOptionsResponse = v.InferOutput<
  typeof DeleteConfigurationSetTrackingOptionsResponseSchema
>

export const TrackingOptionsDoesNotExistExceptionSchema = v.any()

export type TrackingOptionsDoesNotExistException = v.InferOutput<
  typeof TrackingOptionsDoesNotExistExceptionSchema
>

export const DeleteIdentityResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('An empty element returned on a successful request.'),
)

export type DeleteIdentityResponse = v.InferOutput<typeof DeleteIdentityResponseSchema>

export const DeleteIdentityPolicyResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('An empty element returned on a successful request.'),
)

export type DeleteIdentityPolicyResponse = v.InferOutput<typeof DeleteIdentityPolicyResponseSchema>

export const DeleteReceiptFilterResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('An empty element returned on a successful request.'),
)

export type DeleteReceiptFilterResponse = v.InferOutput<typeof DeleteReceiptFilterResponseSchema>

export const DeleteReceiptRuleResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('An empty element returned on a successful request.'),
)

export type DeleteReceiptRuleResponse = v.InferOutput<typeof DeleteReceiptRuleResponseSchema>

export const DeleteReceiptRuleSetResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('An empty element returned on a successful request.'),
)

export type DeleteReceiptRuleSetResponse = v.InferOutput<typeof DeleteReceiptRuleSetResponseSchema>

export const CannotDeleteExceptionSchema = v.any()

export type CannotDeleteException = v.InferOutput<typeof CannotDeleteExceptionSchema>

export const DeleteTemplateResponseSchema = v.partial(v.object({}))

export type DeleteTemplateResponse = v.InferOutput<typeof DeleteTemplateResponseSchema>

export const ReceiptRuleSetNameSchema = v.string()

export type ReceiptRuleSetName = v.InferOutput<typeof ReceiptRuleSetNameSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const ReceiptRuleSetMetadataSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        ReceiptRuleSetNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the receipt rule set. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Start and end with a letter or number.</p> </li> <li> <p>Contain less than 64 characters.</p> </li> </ul>',
          ),
        ),
      ]),
      CreatedTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time the receipt rule set was created.')),
      ]),
    }),
  ),
  v.description(
    '<p>Information about a receipt rule set.</p> <p>A receipt rule set is a collection of rules that specify what Amazon SES should do with mail it receives on behalf of your account\'s verified domains.</p> <p>For information about setting up receipt rule sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-receipt-rule-set.html">Amazon SES Developer Guide</a>.</p>',
  ),
)

export type ReceiptRuleSetMetadata = v.InferOutput<typeof ReceiptRuleSetMetadataSchema>

export const ReceiptRuleSchema = v.pipe(
  v.object({
    Name: v.intersect([
      ReceiptRuleNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the receipt rule. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Start and end with a letter or number.</p> </li> <li> <p>Contain less than 64 characters.</p> </li> </ul>',
        ),
      ),
    ]),
    Enabled: v.optional(
      v.intersect([
        EnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            'If <code>true</code>, the receipt rule is active. The default value is <code>false</code>.',
          ),
        ),
      ]),
    ),
    TlsPolicy: v.optional(
      v.intersect([
        TlsPolicySchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether Amazon SES should require that incoming email is delivered over a connection encrypted with Transport Layer Security (TLS). If this parameter is set to <code>Require</code>, Amazon SES will bounce emails that are not received over TLS. The default is <code>Optional</code>.',
          ),
        ),
      ]),
    ),
    Recipients: v.optional(
      v.intersect([
        RecipientsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The recipient domains and email addresses that the receipt rule applies to. If this field is not specified, this rule will match all recipients under all verified domains.',
          ),
        ),
      ]),
    ),
    Actions: v.optional(
      v.intersect([
        ReceiptActionsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An ordered list of actions to perform on messages that match at least one of the recipient email addresses or domains specified in the receipt rule.',
          ),
        ),
      ]),
    ),
    ScanEnabled: v.optional(
      v.intersect([
        EnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            'If <code>true</code>, then messages that this receipt rule applies to are scanned for spam and viruses. The default value is <code>false</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>Receipt rules enable you to specify which actions Amazon SES should take when it receives mail on behalf of one or more email addresses or domains that you own.</p> <p>Each receipt rule defines a set of email addresses or domains that it applies to. If the email addresses or domains match at least one recipient address of the message, Amazon SES executes all of the receipt rule\'s actions on the message.</p> <p>For information about setting up receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-receipt-rules.html">Amazon SES Developer Guide</a>.</p>',
  ),
)

export type ReceiptRule = v.InferOutput<typeof ReceiptRuleSchema>

export const ReceiptRulesListSchema = v.array(ReceiptRuleSchema)

export type ReceiptRulesList = v.InferOutput<typeof ReceiptRulesListSchema>

export const DescribeActiveReceiptRuleSetResponseSchema = v.pipe(
  v.partial(
    v.object({
      Metadata: v.intersect([
        ReceiptRuleSetMetadataSchema,
        v.pipe(
          v.any(),
          v.description(
            'The metadata for the currently active receipt rule set. The metadata consists of the rule set name and a timestamp of when the rule set was created.',
          ),
        ),
      ]),
      Rules: v.intersect([
        ReceiptRulesListSchema,
        v.pipe(v.any(), v.description('The receipt rules that belong to the active rule set.')),
      ]),
    }),
  ),
  v.description(
    'Represents the metadata and receipt rules for the receipt rule set that is currently active.',
  ),
  v.metadata({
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
  }),
)

export type DescribeActiveReceiptRuleSetResponse = v.InferOutput<
  typeof DescribeActiveReceiptRuleSetResponseSchema
>

export const ConfigurationSetSchema = v.pipe(
  v.object({
    Name: v.intersect([
      ConfigurationSetNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the configuration set. The name must meet the following requirements:</p> <ul> <li> <p>Contain only letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Contain 64 characters or fewer.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.description(
    '<p>The name of the configuration set.</p> <p>Configuration sets let you create groups of rules that you can apply to the emails you send using Amazon SES. For more information about using configuration sets, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/using-configuration-sets.html">Using Amazon SES Configuration Sets</a> in the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/">Amazon SES Developer Guide</a>.</p>',
  ),
)

export type ConfigurationSet = v.InferOutput<typeof ConfigurationSetSchema>

export const EventDestinationSchema = v.pipe(
  v.object({
    Name: v.intersect([
      EventDestinationNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the event destination. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Contain less than 64 characters.</p> </li> </ul>',
        ),
      ),
    ]),
    Enabled: v.optional(
      v.intersect([
        EnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            'Sets whether Amazon SES publishes events to this destination when you send an email with the associated configuration set. Set to <code>true</code> to enable publishing to this destination; set to <code>false</code> to prevent publishing to this destination. The default value is <code>false</code>.',
          ),
        ),
      ]),
    ),
    MatchingEventTypes: v.intersect([
      EventTypesSchema,
      v.pipe(
        v.any(),
        v.description('The type of email sending events to publish to the event destination.'),
      ),
    ]),
    KinesisFirehoseDestination: v.optional(
      v.intersect([
        KinesisFirehoseDestinationSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that contains the delivery stream ARN and the IAM role ARN associated with an Amazon Kinesis Firehose event destination.',
          ),
        ),
      ]),
    ),
    CloudWatchDestination: v.optional(
      v.intersect([
        CloudWatchDestinationSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that contains the names, default values, and sources of the dimensions associated with an Amazon CloudWatch event destination.',
          ),
        ),
      ]),
    ),
    SNSDestination: v.optional(
      v.intersect([
        SNSDestinationSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that contains the topic ARN associated with an Amazon Simple Notification Service (Amazon SNS) event destination.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>Contains information about the event destination that the specified email sending events will be published to.</p> <note> <p>When you create or update an event destination, you must provide one, and only one, destination. The destination can be Amazon CloudWatch, Amazon Kinesis Firehose or Amazon Simple Notification Service (Amazon SNS).</p> </note> <p>Event destinations are associated with configuration sets, which enable you to publish email sending events to Amazon CloudWatch, Amazon Kinesis Firehose, or Amazon Simple Notification Service (Amazon SNS). For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p>',
  ),
)

export type EventDestination = v.InferOutput<typeof EventDestinationSchema>

export const EventDestinationsSchema = v.array(EventDestinationSchema)

export type EventDestinations = v.InferOutput<typeof EventDestinationsSchema>

export const TrackingOptionsSchema = v.pipe(
  v.partial(
    v.object({
      CustomRedirectDomain: v.intersect([
        CustomRedirectDomainSchema,
        v.pipe(
          v.any(),
          v.description(
            'The custom subdomain that will be used to redirect email recipients to the Amazon SES event tracking domain.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>A domain that is used to redirect email recipients to an Amazon SES-operated domain. This domain captures open and click events generated by Amazon SES emails.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/configure-custom-open-click-domains.html">Configuring Custom Domains to Handle Open and Click Tracking</a> in the <i>Amazon SES Developer Guide</i>.</p>',
  ),
)

export type TrackingOptions = v.InferOutput<typeof TrackingOptionsSchema>

export const DeliveryOptionsSchema = v.pipe(
  v.partial(
    v.object({
      TlsPolicy: v.intersect([
        TlsPolicySchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS). If the value is <code>Require</code>, messages are only delivered if a TLS connection can be established. If the value is <code>Optional</code>, messages can be delivered in plain text if a TLS connection can't be established.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS).',
  ),
)

export type DeliveryOptions = v.InferOutput<typeof DeliveryOptionsSchema>

export const LastFreshStartSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type LastFreshStart = v.InferOutput<typeof LastFreshStartSchema>

export const ReputationOptionsSchema = v.pipe(
  v.partial(
    v.object({
      SendingEnabled: v.intersect([
        EnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes whether email sending is enabled or disabled for the configuration set. If the value is <code>true</code>, then Amazon SES will send emails that use the configuration set. If the value is <code>false</code>, Amazon SES will not send emails that use the configuration set. The default value is <code>true</code>. You can change this setting using <a>UpdateConfigurationSetSendingEnabled</a>.',
          ),
        ),
      ]),
      ReputationMetricsEnabled: v.intersect([
        EnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Describes whether or not Amazon SES publishes reputation metrics for the configuration set, such as bounce and complaint rates, to Amazon CloudWatch.</p> <p>If the value is <code>true</code>, reputation metrics are published. If the value is <code>false</code>, reputation metrics are not published. The default value is <code>false</code>.</p>',
          ),
        ),
      ]),
      LastFreshStart: v.intersect([
        LastFreshStartSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The date and time at which the reputation metrics for the configuration set were last reset. Resetting these metrics is known as a <i>fresh start</i>.</p> <p>When you disable email sending for a configuration set using <a>UpdateConfigurationSetSendingEnabled</a> and later re-enable it, the reputation metrics for the configuration set (but not for the entire Amazon SES account) are reset.</p> <p>If email sending for the configuration set has never been disabled and later re-enabled, the value of this attribute is <code>null</code>.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains information about the reputation settings for a configuration set.'),
)

export type ReputationOptions = v.InferOutput<typeof ReputationOptionsSchema>

export const DescribeConfigurationSetResponseSchema = v.pipe(
  v.partial(
    v.object({
      ConfigurationSet: v.intersect([
        ConfigurationSetSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configuration set object associated with the specified configuration set.',
          ),
        ),
      ]),
      EventDestinations: v.intersect([
        EventDestinationsSchema,
        v.pipe(
          v.any(),
          v.description('A list of event destinations associated with the configuration set. '),
        ),
      ]),
      TrackingOptions: v.intersect([
        TrackingOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the custom open and click tracking domain associated with the configuration set.',
          ),
        ),
      ]),
      DeliveryOptions: DeliveryOptionsSchema,
      ReputationOptions: v.intersect([
        ReputationOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that represents the reputation settings for the configuration set. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents the details of a configuration set. Configuration sets enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.',
  ),
)

export type DescribeConfigurationSetResponse = v.InferOutput<
  typeof DescribeConfigurationSetResponseSchema
>

export const ConfigurationSetAttributeSchema = v.picklist([
  'eventDestinations',
  'trackingOptions',
  'deliveryOptions',
  'reputationOptions',
])

export type ConfigurationSetAttribute = v.InferOutput<typeof ConfigurationSetAttributeSchema>

export const DescribeReceiptRuleResponseSchema = v.pipe(
  v.partial(
    v.object({
      Rule: v.intersect([
        ReceiptRuleSchema,
        v.pipe(
          v.any(),
          v.description(
            "A data structure that contains the specified receipt rule's name, actions, recipients, domains, enabled status, scan status, and Transport Layer Security (TLS) policy.",
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents the details of a receipt rule.'),
  v.metadata({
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
  }),
)

export type DescribeReceiptRuleResponse = v.InferOutput<typeof DescribeReceiptRuleResponseSchema>

export const DescribeReceiptRuleSetResponseSchema = v.pipe(
  v.partial(
    v.object({
      Metadata: v.intersect([
        ReceiptRuleSetMetadataSchema,
        v.pipe(
          v.any(),
          v.description(
            'The metadata for the receipt rule set, which consists of the rule set name and the timestamp of when the rule set was created.',
          ),
        ),
      ]),
      Rules: v.intersect([
        ReceiptRulesListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of the receipt rules that belong to the specified receipt rule set.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents the details of the specified receipt rule set.'),
  v.metadata({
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
  }),
)

export type DescribeReceiptRuleSetResponse = v.InferOutput<
  typeof DescribeReceiptRuleSetResponseSchema
>

export const GetAccountSendingEnabledResponseSchema = v.pipe(
  v.partial(
    v.object({
      Enabled: v.intersect([
        EnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes whether email sending is enabled or disabled for your Amazon SES account in the current AWS Region.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents a request to return the email sending status for your Amazon SES account in the current AWS Region.',
  ),
  v.metadata({ examples: [{ Enabled: true }] }),
)

export type GetAccountSendingEnabledResponse = v.InferOutput<
  typeof GetAccountSendingEnabledResponseSchema
>

export const FromAddressSchema = v.string()

export type FromAddress = v.InferOutput<typeof FromAddressSchema>

export const SubjectSchema = v.string()

export type Subject = v.InferOutput<typeof SubjectSchema>

export const TemplateContentSchema = v.string()

export type TemplateContent = v.InferOutput<typeof TemplateContentSchema>

export const SuccessRedirectionURLSchema = v.string()

export type SuccessRedirectionURL = v.InferOutput<typeof SuccessRedirectionURLSchema>

export const FailureRedirectionURLSchema = v.string()

export type FailureRedirectionURL = v.InferOutput<typeof FailureRedirectionURLSchema>

export const GetCustomVerificationEmailTemplateResponseSchema = v.pipe(
  v.partial(
    v.object({
      TemplateName: v.intersect([
        TemplateNameSchema,
        v.pipe(v.any(), v.description('The name of the custom verification email template.')),
      ]),
      FromEmailAddress: v.intersect([
        FromAddressSchema,
        v.pipe(
          v.any(),
          v.description('The email address that the custom verification email is sent from.'),
        ),
      ]),
      TemplateSubject: v.intersect([
        SubjectSchema,
        v.pipe(v.any(), v.description('The subject line of the custom verification email.')),
      ]),
      TemplateContent: v.intersect([
        TemplateContentSchema,
        v.pipe(v.any(), v.description('The content of the custom verification email.')),
      ]),
      SuccessRedirectionURL: v.intersect([
        SuccessRedirectionURLSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL that the recipient of the verification email is sent to if his or her address is successfully verified.',
          ),
        ),
      ]),
      FailureRedirectionURL: v.intersect([
        FailureRedirectionURLSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL that the recipient of the verification email is sent to if his or her address is not successfully verified.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The content of the custom verification email template.'),
)

export type GetCustomVerificationEmailTemplateResponse = v.InferOutput<
  typeof GetCustomVerificationEmailTemplateResponseSchema
>

export const CustomVerificationEmailTemplateDoesNotExistExceptionSchema = v.any()

export type CustomVerificationEmailTemplateDoesNotExistException = v.InferOutput<
  typeof CustomVerificationEmailTemplateDoesNotExistExceptionSchema
>

export const VerificationStatusSchema = v.picklist([
  'Pending',
  'Success',
  'Failed',
  'TemporaryFailure',
  'NotStarted',
])

export type VerificationStatus = v.InferOutput<typeof VerificationStatusSchema>

export const VerificationTokenSchema = v.string()

export type VerificationToken = v.InferOutput<typeof VerificationTokenSchema>

export const VerificationTokenListSchema = v.array(VerificationTokenSchema)

export type VerificationTokenList = v.InferOutput<typeof VerificationTokenListSchema>

export const IdentityDkimAttributesSchema = v.pipe(
  v.object({
    DkimEnabled: v.intersect([
      EnabledSchema,
      v.pipe(
        v.any(),
        v.description(
          "Is true if DKIM signing is enabled for email sent from the identity. It's false otherwise. The default value is true.",
        ),
      ),
    ]),
    DkimVerificationStatus: v.intersect([
      VerificationStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          "Describes whether Amazon SES has successfully verified the DKIM DNS records (tokens) published in the domain name's DNS. (This only applies to domain identities, not email address identities.)",
        ),
      ),
    ]),
    DkimTokens: v.optional(
      v.intersect([
        VerificationTokenListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A set of character strings that represent the domain\'s identity. Using these tokens, you need to create DNS CNAME records that point to DKIM public keys that are hosted by Amazon SES. Amazon Web Services eventually detects that you\'ve updated your DNS records. This detection process might take up to 72 hours. After successful detection, Amazon SES is able to DKIM-sign email originating from that domain. (This only applies to domain identities, not email address identities.)</p> <p>For more information about creating DNS records using DKIM tokens, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Amazon SES Developer Guide</a>.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents the DKIM attributes of a verified email address or a domain.'),
)

export type IdentityDkimAttributes = v.InferOutput<typeof IdentityDkimAttributesSchema>

export const DkimAttributesSchema = v.record(v.string(), IdentityDkimAttributesSchema)

export type DkimAttributes = v.InferOutput<typeof DkimAttributesSchema>

export const GetIdentityDkimAttributesResponseSchema = v.pipe(
  v.object({
    DkimAttributes: v.intersect([
      DkimAttributesSchema,
      v.pipe(v.any(), v.description('The DKIM attributes for an email address or a domain.')),
    ]),
  }),
  v.description(
    'Represents the status of Amazon SES Easy DKIM signing for an identity. For domain identities, this response also contains the DKIM tokens that are required for Easy DKIM signing, and whether Amazon SES successfully verified that these tokens were published.',
  ),
  v.metadata({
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
  }),
)

export type GetIdentityDkimAttributesResponse = v.InferOutput<
  typeof GetIdentityDkimAttributesResponseSchema
>

export const IdentitySchema = v.string()

export type Identity = v.InferOutput<typeof IdentitySchema>

export const MailFromDomainNameSchema = v.string()

export type MailFromDomainName = v.InferOutput<typeof MailFromDomainNameSchema>

export const CustomMailFromStatusSchema = v.picklist([
  'Pending',
  'Success',
  'Failed',
  'TemporaryFailure',
])

export type CustomMailFromStatus = v.InferOutput<typeof CustomMailFromStatusSchema>

export const BehaviorOnMXFailureSchema = v.picklist(['UseDefaultValue', 'RejectMessage'])

export type BehaviorOnMXFailure = v.InferOutput<typeof BehaviorOnMXFailureSchema>

export const IdentityMailFromDomainAttributesSchema = v.pipe(
  v.object({
    MailFromDomain: v.intersect([
      MailFromDomainNameSchema,
      v.pipe(
        v.any(),
        v.description('The custom MAIL FROM domain that the identity is configured to use.'),
      ),
    ]),
    MailFromDomainStatus: v.intersect([
      CustomMailFromStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'The state that indicates whether Amazon SES has successfully read the MX record required for custom MAIL FROM domain setup. If the state is <code>Success</code>, Amazon SES uses the specified custom MAIL FROM domain when the verified identity sends an email. All other states indicate that Amazon SES takes the action described by <code>BehaviorOnMXFailure</code>.',
        ),
      ),
    ]),
    BehaviorOnMXFailure: v.intersect([
      BehaviorOnMXFailureSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The action that Amazon SES takes if it cannot successfully read the required MX record when you send an email. A value of <code>UseDefaultValue</code> indicates that if Amazon SES cannot read the required MX record, it uses amazonses.com (or a subdomain of that) as the MAIL FROM domain. A value of <code>RejectMessage</code> indicates that if Amazon SES cannot read the required MX record, Amazon SES returns a <code>MailFromDomainNotVerified</code> error and does not send the email.</p> <p>The custom MAIL FROM setup states that result in this behavior are <code>Pending</code>, <code>Failed</code>, and <code>TemporaryFailure</code>.</p>',
        ),
      ),
    ]),
  }),
  v.description(
    'Represents the custom MAIL FROM domain attributes of a verified identity (email address or domain).',
  ),
)

export type IdentityMailFromDomainAttributes = v.InferOutput<
  typeof IdentityMailFromDomainAttributesSchema
>

export const MailFromDomainAttributesSchema = v.record(
  v.string(),
  IdentityMailFromDomainAttributesSchema,
)

export type MailFromDomainAttributes = v.InferOutput<typeof MailFromDomainAttributesSchema>

export const GetIdentityMailFromDomainAttributesResponseSchema = v.pipe(
  v.object({
    MailFromDomainAttributes: v.intersect([
      MailFromDomainAttributesSchema,
      v.pipe(v.any(), v.description('A map of identities to custom MAIL FROM attributes.')),
    ]),
  }),
  v.description('Represents the custom MAIL FROM attributes for a list of identities.'),
  v.metadata({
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
  }),
)

export type GetIdentityMailFromDomainAttributesResponse = v.InferOutput<
  typeof GetIdentityMailFromDomainAttributesResponseSchema
>

export const NotificationTopicSchema = v.string()

export type NotificationTopic = v.InferOutput<typeof NotificationTopicSchema>

export const IdentityNotificationAttributesSchema = v.pipe(
  v.object({
    BounceTopic: v.intersect([
      NotificationTopicSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the Amazon SNS topic where Amazon SES will publish bounce notifications.',
        ),
      ),
    ]),
    ComplaintTopic: v.intersect([
      NotificationTopicSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the Amazon SNS topic where Amazon SES will publish complaint notifications.',
        ),
      ),
    ]),
    DeliveryTopic: v.intersect([
      NotificationTopicSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the Amazon SNS topic where Amazon SES will publish delivery notifications.',
        ),
      ),
    ]),
    ForwardingEnabled: v.intersect([
      EnabledSchema,
      v.pipe(
        v.any(),
        v.description(
          'Describes whether Amazon SES will forward bounce and complaint notifications as email. <code>true</code> indicates that Amazon SES will forward bounce and complaint notifications as email, while <code>false</code> indicates that bounce and complaint notifications will be published only to the specified bounce and complaint Amazon SNS topics.',
        ),
      ),
    ]),
    HeadersInBounceNotificationsEnabled: v.optional(
      v.intersect([
        EnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes whether Amazon SES includes the original email headers in Amazon SNS notifications of type <code>Bounce</code>. A value of <code>true</code> specifies that Amazon SES will include headers in bounce notifications, and a value of <code>false</code> specifies that Amazon SES will not include headers in bounce notifications.',
          ),
        ),
      ]),
    ),
    HeadersInComplaintNotificationsEnabled: v.optional(
      v.intersect([
        EnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes whether Amazon SES includes the original email headers in Amazon SNS notifications of type <code>Complaint</code>. A value of <code>true</code> specifies that Amazon SES will include headers in complaint notifications, and a value of <code>false</code> specifies that Amazon SES will not include headers in complaint notifications.',
          ),
        ),
      ]),
    ),
    HeadersInDeliveryNotificationsEnabled: v.optional(
      v.intersect([
        EnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes whether Amazon SES includes the original email headers in Amazon SNS notifications of type <code>Delivery</code>. A value of <code>true</code> specifies that Amazon SES will include headers in delivery notifications, and a value of <code>false</code> specifies that Amazon SES will not include headers in delivery notifications.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Represents the notification attributes of an identity, including whether an identity has Amazon Simple Notification Service (Amazon SNS) topics set for bounce, complaint, and/or delivery notifications, and whether feedback forwarding is enabled for bounce and complaint notifications.',
  ),
)

export type IdentityNotificationAttributes = v.InferOutput<
  typeof IdentityNotificationAttributesSchema
>

export const NotificationAttributesSchema = v.record(
  v.string(),
  IdentityNotificationAttributesSchema,
)

export type NotificationAttributes = v.InferOutput<typeof NotificationAttributesSchema>

export const GetIdentityNotificationAttributesResponseSchema = v.pipe(
  v.object({
    NotificationAttributes: v.intersect([
      NotificationAttributesSchema,
      v.pipe(v.any(), v.description('A map of Identity to IdentityNotificationAttributes.')),
    ]),
  }),
  v.description('Represents the notification attributes for a list of identities.'),
  v.metadata({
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
  }),
)

export type GetIdentityNotificationAttributesResponse = v.InferOutput<
  typeof GetIdentityNotificationAttributesResponseSchema
>

export const PolicySchema = v.pipe(v.string(), v.minCodePoints(1))

export type Policy = v.InferOutput<typeof PolicySchema>

export const PolicyMapSchema = v.record(v.string(), PolicySchema)

export type PolicyMap = v.InferOutput<typeof PolicyMapSchema>

export const GetIdentityPoliciesResponseSchema = v.pipe(
  v.object({
    Policies: v.intersect([
      PolicyMapSchema,
      v.pipe(v.any(), v.description('A map of policy names to policies.')),
    ]),
  }),
  v.description('Represents the requested sending authorization policies.'),
  v.metadata({
    examples: [
      {
        Policies: {
          MyPolicy:
            '{"Version":"2008-10-17","Statement":[{"Sid":"stmt1469123904194","Effect":"Allow","Principal":{"AWS":"arn:aws:iam::123456789012:root"},"Action":["ses:SendEmail","ses:SendRawEmail"],"Resource":"arn:aws:ses:us-east-1:EXAMPLE65304:identity/example.com"}]}',
        },
      },
    ],
  }),
)

export type GetIdentityPoliciesResponse = v.InferOutput<typeof GetIdentityPoliciesResponseSchema>

export const PolicyNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))

export type PolicyName = v.InferOutput<typeof PolicyNameSchema>

export const IdentityVerificationAttributesSchema = v.pipe(
  v.object({
    VerificationStatus: v.intersect([
      VerificationStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'The verification status of the identity: "Pending", "Success", "Failed", or "TemporaryFailure".',
        ),
      ),
    ]),
    VerificationToken: v.optional(
      v.intersect([
        VerificationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The verification token for a domain identity. Null for email address identities.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents the verification attributes of a single identity.'),
)

export type IdentityVerificationAttributes = v.InferOutput<
  typeof IdentityVerificationAttributesSchema
>

export const VerificationAttributesSchema = v.record(
  v.string(),
  IdentityVerificationAttributesSchema,
)

export type VerificationAttributes = v.InferOutput<typeof VerificationAttributesSchema>

export const GetIdentityVerificationAttributesResponseSchema = v.pipe(
  v.object({
    VerificationAttributes: v.intersect([
      VerificationAttributesSchema,
      v.pipe(
        v.any(),
        v.description('A map of Identities to IdentityVerificationAttributes objects.'),
      ),
    ]),
  }),
  v.description(
    'The Amazon SES verification status of a list of identities. For domain identities, this response also contains the verification token.',
  ),
  v.metadata({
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
  }),
)

export type GetIdentityVerificationAttributesResponse = v.InferOutput<
  typeof GetIdentityVerificationAttributesResponseSchema
>

export const Max24HourSendSchema = v.number()

export type Max24HourSend = v.InferOutput<typeof Max24HourSendSchema>

export const MaxSendRateSchema = v.number()

export type MaxSendRate = v.InferOutput<typeof MaxSendRateSchema>

export const SentLast24HoursSchema = v.number()

export type SentLast24Hours = v.InferOutput<typeof SentLast24HoursSchema>

export const GetSendQuotaResponseSchema = v.pipe(
  v.partial(
    v.object({
      Max24HourSend: v.intersect([
        Max24HourSendSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of emails the user is allowed to send in a 24-hour interval. A value of -1 signifies an unlimited quota.',
          ),
        ),
      ]),
      MaxSendRate: v.intersect([
        MaxSendRateSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The maximum number of emails that Amazon SES can accept from the user's account per second.</p> <note> <p>The rate at which Amazon SES accepts the user's messages might be less than the maximum send rate.</p> </note>",
          ),
        ),
      ]),
      SentLast24Hours: v.intersect([
        SentLast24HoursSchema,
        v.pipe(v.any(), v.description('The number of emails sent during the previous 24 hours.')),
      ]),
    }),
  ),
  v.description(
    'Represents your Amazon SES daily sending quota, maximum send rate, and the number of emails you have sent in the last 24 hours.',
  ),
  v.metadata({ examples: [{ Max24HourSend: 200, MaxSendRate: 1, SentLast24Hours: 1 }] }),
)

export type GetSendQuotaResponse = v.InferOutput<typeof GetSendQuotaResponseSchema>

export const CounterSchema = v.pipe(v.number(), v.integer())

export type Counter = v.InferOutput<typeof CounterSchema>

export const SendDataPointSchema = v.pipe(
  v.partial(
    v.object({
      Timestamp: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('Time of the data point.')),
      ]),
      DeliveryAttempts: v.intersect([
        CounterSchema,
        v.pipe(v.any(), v.description('Number of emails that have been sent.')),
      ]),
      Bounces: v.intersect([
        CounterSchema,
        v.pipe(v.any(), v.description('Number of emails that have bounced.')),
      ]),
      Complaints: v.intersect([
        CounterSchema,
        v.pipe(
          v.any(),
          v.description('Number of unwanted emails that were rejected by recipients.'),
        ),
      ]),
      Rejects: v.intersect([
        CounterSchema,
        v.pipe(v.any(), v.description('Number of emails rejected by Amazon SES.')),
      ]),
    }),
  ),
  v.description(
    'Represents sending statistics data. Each <code>SendDataPoint</code> contains statistics for a 15-minute period of sending activity. ',
  ),
)

export type SendDataPoint = v.InferOutput<typeof SendDataPointSchema>

export const SendDataPointListSchema = v.array(SendDataPointSchema)

export type SendDataPointList = v.InferOutput<typeof SendDataPointListSchema>

export const GetSendStatisticsResponseSchema = v.pipe(
  v.partial(
    v.object({
      SendDataPoints: v.intersect([
        SendDataPointListSchema,
        v.pipe(
          v.any(),
          v.description('A list of data points, each of which represents 15 minutes of activity.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents a list of data points. This list contains aggregated data from the previous two weeks of your sending activity with Amazon SES.',
  ),
  v.metadata({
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
  }),
)

export type GetSendStatisticsResponse = v.InferOutput<typeof GetSendStatisticsResponseSchema>

export const TemplateSchema = v.pipe(
  v.object({
    TemplateName: v.intersect([
      TemplateNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
        ),
      ),
    ]),
    SubjectPart: v.optional(
      v.intersect([
        SubjectPartSchema,
        v.pipe(v.any(), v.description('The subject line of the email.')),
      ]),
    ),
    TextPart: v.optional(
      v.intersect([
        TextPartSchema,
        v.pipe(
          v.any(),
          v.description(
            'The email body that will be visible to recipients whose email clients do not display HTML.',
          ),
        ),
      ]),
    ),
    HtmlPart: v.optional(
      v.intersect([HtmlPartSchema, v.pipe(v.any(), v.description('The HTML body of the email.'))]),
    ),
  }),
  v.description(
    'The content of the email, composed of a subject line, an HTML part, and a text-only part.',
  ),
)

export type Template = v.InferOutput<typeof TemplateSchema>

export const GetTemplateResponseSchema = v.partial(v.object({ Template: TemplateSchema }))

export type GetTemplateResponse = v.InferOutput<typeof GetTemplateResponseSchema>

export const TemplateDoesNotExistExceptionSchema = v.any()

export type TemplateDoesNotExistException = v.InferOutput<
  typeof TemplateDoesNotExistExceptionSchema
>

export const ConfigurationSetsSchema = v.array(ConfigurationSetSchema)

export type ConfigurationSets = v.InferOutput<typeof ConfigurationSetsSchema>

export const NextTokenSchema = v.string()

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ListConfigurationSetsResponseSchema = v.pipe(
  v.partial(
    v.object({
      ConfigurationSets: v.intersect([
        ConfigurationSetsSchema,
        v.pipe(v.any(), v.description('A list of configuration sets.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token indicating that there are additional configuration sets available to be listed. Pass this token to successive calls of <code>ListConfigurationSets</code>. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A list of configuration sets associated with your AWS account. Configuration sets enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.',
  ),
)

export type ListConfigurationSetsResponse = v.InferOutput<
  typeof ListConfigurationSetsResponseSchema
>

export const CustomVerificationEmailTemplateSchema = v.pipe(
  v.partial(
    v.object({
      TemplateName: v.intersect([
        TemplateNameSchema,
        v.pipe(v.any(), v.description('The name of the custom verification email template.')),
      ]),
      FromEmailAddress: v.intersect([
        FromAddressSchema,
        v.pipe(
          v.any(),
          v.description('The email address that the custom verification email is sent from.'),
        ),
      ]),
      TemplateSubject: v.intersect([
        SubjectSchema,
        v.pipe(v.any(), v.description('The subject line of the custom verification email.')),
      ]),
      SuccessRedirectionURL: v.intersect([
        SuccessRedirectionURLSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL that the recipient of the verification email is sent to if his or her address is successfully verified.',
          ),
        ),
      ]),
      FailureRedirectionURL: v.intersect([
        FailureRedirectionURLSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL that the recipient of the verification email is sent to if his or her address is not successfully verified.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains information about a custom verification email template.'),
)

export type CustomVerificationEmailTemplate = v.InferOutput<
  typeof CustomVerificationEmailTemplateSchema
>

export const CustomVerificationEmailTemplatesSchema = v.array(CustomVerificationEmailTemplateSchema)

export type CustomVerificationEmailTemplates = v.InferOutput<
  typeof CustomVerificationEmailTemplatesSchema
>

export const ListCustomVerificationEmailTemplatesResponseSchema = v.pipe(
  v.partial(
    v.object({
      CustomVerificationEmailTemplates: v.intersect([
        CustomVerificationEmailTemplatesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of the custom verification email templates that exist in your account.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token indicating that there are additional custom verification email templates available to be listed. Pass this token to a subsequent call to <code>ListTemplates</code> to retrieve the next 50 custom verification email templates.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A paginated list of custom verification email templates.'),
)

export type ListCustomVerificationEmailTemplatesResponse = v.InferOutput<
  typeof ListCustomVerificationEmailTemplatesResponseSchema
>

export const IdentityListSchema = v.array(IdentitySchema)

export type IdentityList = v.InferOutput<typeof IdentityListSchema>

export const ListIdentitiesResponseSchema = v.pipe(
  v.object({
    Identities: v.intersect([
      IdentityListSchema,
      v.pipe(v.any(), v.description('A list of identities.')),
    ]),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('The token used for pagination.')),
      ]),
    ),
  }),
  v.description(
    'A list of all identities that you have attempted to verify under your AWS account, regardless of verification status.',
  ),
  v.metadata({ examples: [{ Identities: ['user@example.com'], NextToken: '' }] }),
)

export type ListIdentitiesResponse = v.InferOutput<typeof ListIdentitiesResponseSchema>

export const PolicyNameListSchema = v.array(PolicyNameSchema)

export type PolicyNameList = v.InferOutput<typeof PolicyNameListSchema>

export const ListIdentityPoliciesResponseSchema = v.pipe(
  v.object({
    PolicyNames: v.intersect([
      PolicyNameListSchema,
      v.pipe(
        v.any(),
        v.description('A list of names of policies that apply to the specified identity.'),
      ),
    ]),
  }),
  v.description('A list of names of sending authorization policies that apply to an identity.'),
  v.metadata({ examples: [{ PolicyNames: ['MyPolicy'] }] }),
)

export type ListIdentityPoliciesResponse = v.InferOutput<typeof ListIdentityPoliciesResponseSchema>

export const ReceiptFilterSchema = v.pipe(
  v.object({
    Name: v.intersect([
      ReceiptFilterNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the IP address filter. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Start and end with a letter or number.</p> </li> <li> <p>Contain less than 64 characters.</p> </li> </ul>',
        ),
      ),
    ]),
    IpFilter: v.intersect([
      ReceiptIpFilterSchema,
      v.pipe(
        v.any(),
        v.description(
          'A structure that provides the IP addresses to block or allow, and whether to block or allow incoming mail from them.',
        ),
      ),
    ]),
  }),
  v.description(
    '<p>A receipt IP address filter enables you to specify whether to accept or reject mail originating from an IP address or range of IP addresses.</p> <p>For information about setting up IP address filters, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-ip-filters.html">Amazon SES Developer Guide</a>.</p>',
  ),
)

export type ReceiptFilter = v.InferOutput<typeof ReceiptFilterSchema>

export const ReceiptFilterListSchema = v.array(ReceiptFilterSchema)

export type ReceiptFilterList = v.InferOutput<typeof ReceiptFilterListSchema>

export const ListReceiptFiltersResponseSchema = v.pipe(
  v.partial(
    v.object({
      Filters: v.intersect([
        ReceiptFilterListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of IP address filter data structures, which each consist of a name, an IP address range, and whether to allow or block mail from it.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A list of IP address filters that exist under your AWS account.'),
  v.metadata({
    examples: [
      { Filters: [{ IpFilter: { Cidr: '1.2.3.4/24', Policy: 'Block' }, Name: 'MyFilter' }] },
    ],
  }),
)

export type ListReceiptFiltersResponse = v.InferOutput<typeof ListReceiptFiltersResponseSchema>

export const ReceiptRuleSetsListsSchema = v.array(ReceiptRuleSetMetadataSchema)

export type ReceiptRuleSetsLists = v.InferOutput<typeof ReceiptRuleSetsListsSchema>

export const ListReceiptRuleSetsResponseSchema = v.pipe(
  v.partial(
    v.object({
      RuleSets: v.intersect([
        ReceiptRuleSetsListsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The metadata for the currently active receipt rule set. The metadata consists of the rule set name and the timestamp of when the rule set was created.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token indicating that there are additional receipt rule sets available to be listed. Pass this token to successive calls of <code>ListReceiptRuleSets</code> to retrieve up to 100 receipt rule sets at a time.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A list of receipt rule sets that exist under your AWS account.'),
  v.metadata({
    examples: [
      {
        NextToken: '',
        RuleSets: [{ CreatedTimestamp: '2016-07-15T16:25:59.607Z', Name: 'MyRuleSet' }],
      },
    ],
  }),
)

export type ListReceiptRuleSetsResponse = v.InferOutput<typeof ListReceiptRuleSetsResponseSchema>

export const TemplateMetadataSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        TemplateNameSchema,
        v.pipe(v.any(), v.description('The name of the template.')),
      ]),
      CreatedTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time and date the template was created.')),
      ]),
    }),
  ),
  v.description('Contains information about an email template.'),
)

export type TemplateMetadata = v.InferOutput<typeof TemplateMetadataSchema>

export const TemplateMetadataListSchema = v.array(TemplateMetadataSchema)

export type TemplateMetadataList = v.InferOutput<typeof TemplateMetadataListSchema>

export const ListTemplatesResponseSchema = v.partial(
  v.object({
    TemplatesMetadata: v.intersect([
      TemplateMetadataListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array the contains the name and creation time stamp for each template in your Amazon SES account.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token indicating that there are additional email templates available to be listed. Pass this token to a subsequent call to <code>ListTemplates</code> to retrieve the next 50 email templates.',
        ),
      ),
    ]),
  }),
)

export type ListTemplatesResponse = v.InferOutput<typeof ListTemplatesResponseSchema>

export const AddressListSchema = v.array(AddressSchema)

export type AddressList = v.InferOutput<typeof AddressListSchema>

export const ListVerifiedEmailAddressesResponseSchema = v.pipe(
  v.partial(
    v.object({
      VerifiedEmailAddresses: v.intersect([
        AddressListSchema,
        v.pipe(v.any(), v.description('A list of email addresses that have been verified.')),
      ]),
    }),
  ),
  v.description(
    'A list of email addresses that you have verified with Amazon SES under your AWS account.',
  ),
  v.metadata({
    examples: [{ VerifiedEmailAddresses: ['user1@example.com', 'user2@example.com'] }],
  }),
)

export type ListVerifiedEmailAddressesResponse = v.InferOutput<
  typeof ListVerifiedEmailAddressesResponseSchema
>

export const PutConfigurationSetDeliveryOptionsResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  ),
)

export type PutConfigurationSetDeliveryOptionsResponse = v.InferOutput<
  typeof PutConfigurationSetDeliveryOptionsResponseSchema
>

export const InvalidDeliveryOptionsExceptionSchema = v.any()

export type InvalidDeliveryOptionsException = v.InferOutput<
  typeof InvalidDeliveryOptionsExceptionSchema
>

export const PutIdentityPolicyResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('An empty element returned on a successful request.'),
)

export type PutIdentityPolicyResponse = v.InferOutput<typeof PutIdentityPolicyResponseSchema>

export const InvalidPolicyExceptionSchema = v.any()

export type InvalidPolicyException = v.InferOutput<typeof InvalidPolicyExceptionSchema>

export const ReorderReceiptRuleSetResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('An empty element returned on a successful request.'),
)

export type ReorderReceiptRuleSetResponse = v.InferOutput<
  typeof ReorderReceiptRuleSetResponseSchema
>

export const MessageIdSchema = v.string()

export type MessageId = v.InferOutput<typeof MessageIdSchema>

export const SendBounceResponseSchema = v.pipe(
  v.partial(
    v.object({
      MessageId: v.intersect([
        MessageIdSchema,
        v.pipe(v.any(), v.description('The message ID of the bounce message.')),
      ]),
    }),
  ),
  v.description('Represents a unique message ID.'),
)

export type SendBounceResponse = v.InferOutput<typeof SendBounceResponseSchema>

export const ReportingMtaSchema = v.string()

export type ReportingMta = v.InferOutput<typeof ReportingMtaSchema>

export const ArrivalDateSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type ArrivalDate = v.InferOutput<typeof ArrivalDateSchema>

export const ExtensionFieldNameSchema = v.string()

export type ExtensionFieldName = v.InferOutput<typeof ExtensionFieldNameSchema>

export const ExtensionFieldValueSchema = v.string()

export type ExtensionFieldValue = v.InferOutput<typeof ExtensionFieldValueSchema>

export const ExtensionFieldSchema = v.pipe(
  v.object({
    Name: v.intersect([
      ExtensionFieldNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the header to add. Must be between 1 and 50 characters, inclusive, and consist of alphanumeric (a-z, A-Z, 0-9) characters and dashes only.',
        ),
      ),
    ]),
    Value: v.intersect([
      ExtensionFieldValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'The value of the header to add. Must be less than 2048 characters, and must not contain newline characters ("\\r" or "\\n").',
        ),
      ),
    ]),
  }),
  v.description(
    '<p>Additional X-headers to include in the Delivery Status Notification (DSN) when an email that Amazon SES receives on your behalf bounces.</p> <p>For information about receiving email through Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email.html">Amazon SES Developer Guide</a>.</p>',
  ),
)

export type ExtensionField = v.InferOutput<typeof ExtensionFieldSchema>

export const ExtensionFieldListSchema = v.array(ExtensionFieldSchema)

export type ExtensionFieldList = v.InferOutput<typeof ExtensionFieldListSchema>

export const BounceTypeSchema = v.picklist([
  'DoesNotExist',
  'MessageTooLarge',
  'ExceededQuota',
  'ContentRejected',
  'Undefined',
  'TemporaryFailure',
])

export type BounceType = v.InferOutput<typeof BounceTypeSchema>

export const DsnActionSchema = v.picklist(['failed', 'delayed', 'delivered', 'relayed', 'expanded'])

export type DsnAction = v.InferOutput<typeof DsnActionSchema>

export const RemoteMtaSchema = v.string()

export type RemoteMta = v.InferOutput<typeof RemoteMtaSchema>

export const DsnStatusSchema = v.string()

export type DsnStatus = v.InferOutput<typeof DsnStatusSchema>

export const DiagnosticCodeSchema = v.string()

export type DiagnosticCode = v.InferOutput<typeof DiagnosticCodeSchema>

export const LastAttemptDateSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type LastAttemptDate = v.InferOutput<typeof LastAttemptDateSchema>

export const RecipientDsnFieldsSchema = v.pipe(
  v.object({
    FinalRecipient: v.optional(
      v.intersect([
        AddressSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The email address that the message was ultimately delivered to. This corresponds to the <code>Final-Recipient</code> in the DSN. If not specified, <code>FinalRecipient</code> will be set to the <code>Recipient</code> specified in the <code>BouncedRecipientInfo</code> structure. Either <code>FinalRecipient</code> or the recipient in <code>BouncedRecipientInfo</code> must be a recipient of the original bounced message.</p> <note> <p>Do not prepend the <code>FinalRecipient</code> email address with <code>rfc 822;</code>, as described in <a href="https://tools.ietf.org/html/rfc3798">RFC 3798</a>.</p> </note>',
          ),
        ),
      ]),
    ),
    Action: v.intersect([
      DsnActionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The action performed by the reporting mail transfer agent (MTA) as a result of its attempt to deliver the message to the recipient address. This is required by <a href="https://tools.ietf.org/html/rfc3464">RFC 3464</a>.',
        ),
      ),
    ]),
    RemoteMta: v.optional(
      v.intersect([
        RemoteMtaSchema,
        v.pipe(
          v.any(),
          v.description(
            'The MTA to which the remote MTA attempted to deliver the message, formatted as specified in <a href="https://tools.ietf.org/html/rfc3464">RFC 3464</a> (<code>mta-name-type; mta-name</code>). This parameter typically applies only to propagating synchronous bounces.',
          ),
        ),
      ]),
    ),
    Status: v.intersect([
      DsnStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'The status code that indicates what went wrong. This is required by <a href="https://tools.ietf.org/html/rfc3464">RFC 3464</a>.',
        ),
      ),
    ]),
    DiagnosticCode: v.optional(
      v.intersect([
        DiagnosticCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'An extended explanation of what went wrong; this is usually an SMTP response. See <a href="https://tools.ietf.org/html/rfc3463">RFC 3463</a> for the correct formatting of this parameter.',
          ),
        ),
      ]),
    ),
    LastAttemptDate: v.optional(
      v.intersect([
        LastAttemptDateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time the final delivery attempt was made, in <a href="https://www.ietf.org/rfc/rfc0822.txt">RFC 822</a> date-time format.',
          ),
        ),
      ]),
    ),
    ExtensionFields: v.optional(
      v.intersect([
        ExtensionFieldListSchema,
        v.pipe(v.any(), v.description('Additional X-headers to include in the DSN.')),
      ]),
    ),
  }),
  v.description(
    '<p>Recipient-related information to include in the Delivery Status Notification (DSN) when an email that Amazon SES receives on your behalf bounces.</p> <p>For information about receiving email through Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email.html">Amazon SES Developer Guide</a>.</p>',
  ),
)

export type RecipientDsnFields = v.InferOutput<typeof RecipientDsnFieldsSchema>

export const BouncedRecipientInfoSchema = v.pipe(
  v.object({
    Recipient: v.intersect([
      AddressSchema,
      v.pipe(v.any(), v.description('The email address of the recipient of the bounced email.')),
    ]),
    RecipientArn: v.optional(
      v.intersect([
        AmazonResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to receive email for the recipient of the bounced email. For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.',
          ),
        ),
      ]),
    ),
    BounceType: v.optional(
      v.intersect([
        BounceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The reason for the bounce. You must provide either this parameter or <code>RecipientDsnFields</code>.',
          ),
        ),
      ]),
    ),
    RecipientDsnFields: v.optional(
      v.intersect([
        RecipientDsnFieldsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Recipient-related DSN fields, most of which would normally be filled in automatically when provided with a <code>BounceType</code>. You must provide either this parameter or <code>BounceType</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>Recipient-related information to include in the Delivery Status Notification (DSN) when an email that Amazon SES receives on your behalf bounces.</p> <p>For information about receiving email through Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email.html">Amazon SES Developer Guide</a>.</p>',
  ),
)

export type BouncedRecipientInfo = v.InferOutput<typeof BouncedRecipientInfoSchema>

export const MessageRejectedSchema = v.any()

export type MessageRejected = v.InferOutput<typeof MessageRejectedSchema>

export const BulkEmailStatusSchema = v.picklist([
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

export type BulkEmailStatus = v.InferOutput<typeof BulkEmailStatusSchema>

export const ErrorSchema = v.string()

export type Error = v.InferOutput<typeof ErrorSchema>

export const BulkEmailDestinationStatusSchema = v.pipe(
  v.partial(
    v.object({
      Status: v.intersect([
        BulkEmailStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The status of a message sent using the <code>SendBulkTemplatedEmail</code> operation.</p> <p>Possible values for this parameter include:</p> <ul> <li> <p> <code>Success</code>: Amazon SES accepted the message, and will attempt to deliver it to the recipients.</p> </li> <li> <p> <code>MessageRejected</code>: The message was rejected because it contained a virus.</p> </li> <li> <p> <code>MailFromDomainNotVerified</code>: The sender's email address or domain was not verified.</p> </li> <li> <p> <code>ConfigurationSetDoesNotExist</code>: The configuration set you specified does not exist.</p> </li> <li> <p> <code>TemplateDoesNotExist</code>: The template you specified does not exist.</p> </li> <li> <p> <code>AccountSuspended</code>: Your account has been shut down because of issues related to your email sending practices.</p> </li> <li> <p> <code>AccountThrottled</code>: The number of emails you can send has been reduced because your account has exceeded its allocated sending limit.</p> </li> <li> <p> <code>AccountDailyQuotaExceeded</code>: You have reached or exceeded the maximum number of emails you can send from your account in a 24-hour period.</p> </li> <li> <p> <code>InvalidSendingPoolName</code>: The configuration set you specified refers to an IP pool that does not exist.</p> </li> <li> <p> <code>AccountSendingPaused</code>: Email sending for the Amazon SES account was disabled using the <a>UpdateAccountSendingEnabled</a> operation.</p> </li> <li> <p> <code>ConfigurationSetSendingPaused</code>: Email sending for this configuration set was disabled using the <a>UpdateConfigurationSetSendingEnabled</a> operation.</p> </li> <li> <p> <code>InvalidParameterValue</code>: One or more of the parameters you specified when calling this operation was invalid. See the error message for additional information.</p> </li> <li> <p> <code>TransientFailure</code>: Amazon SES was unable to process your request because of a temporary issue.</p> </li> <li> <p> <code>Failed</code>: Amazon SES was unable to process your request. See the error message for additional information.</p> </li> </ul>",
          ),
        ),
      ]),
      Error: v.intersect([
        ErrorSchema,
        v.pipe(
          v.any(),
          v.description(
            'A description of an error that prevented a message being sent using the <code>SendBulkTemplatedEmail</code> operation.',
          ),
        ),
      ]),
      MessageId: v.intersect([
        MessageIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique message identifier returned from the <code>SendBulkTemplatedEmail</code> operation.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An object that contains the response from the <code>SendBulkTemplatedEmail</code> operation.',
  ),
)

export type BulkEmailDestinationStatus = v.InferOutput<typeof BulkEmailDestinationStatusSchema>

export const BulkEmailDestinationStatusListSchema = v.array(BulkEmailDestinationStatusSchema)

export type BulkEmailDestinationStatusList = v.InferOutput<
  typeof BulkEmailDestinationStatusListSchema
>

export const SendBulkTemplatedEmailResponseSchema = v.object({
  Status: v.intersect([
    BulkEmailDestinationStatusListSchema,
    v.pipe(
      v.any(),
      v.description(
        'The unique message identifier returned from the <code>SendBulkTemplatedEmail</code> action.',
      ),
    ),
  ]),
})

export type SendBulkTemplatedEmailResponse = v.InferOutput<
  typeof SendBulkTemplatedEmailResponseSchema
>

export const MessageTagNameSchema = v.string()

export type MessageTagName = v.InferOutput<typeof MessageTagNameSchema>

export const MessageTagValueSchema = v.string()

export type MessageTagValue = v.InferOutput<typeof MessageTagValueSchema>

export const MessageTagSchema = v.pipe(
  v.object({
    Name: v.intersect([
      MessageTagNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the tag. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Contain less than 256 characters.</p> </li> </ul>',
        ),
      ),
    ]),
    Value: v.intersect([
      MessageTagValueSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The value of the tag. The value must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Contain less than 256 characters.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.description(
    '<p>Contains the name and value of a tag that you can provide to <code>SendEmail</code> or <code>SendRawEmail</code> to apply to an email.</p> <p>Message tags, which you use with configuration sets, enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p>',
  ),
)

export type MessageTag = v.InferOutput<typeof MessageTagSchema>

export const DestinationSchema = v.pipe(
  v.partial(
    v.object({
      ToAddresses: v.intersect([
        AddressListSchema,
        v.pipe(v.any(), v.description('The recipients to place on the To: line of the message.')),
      ]),
      CcAddresses: v.intersect([
        AddressListSchema,
        v.pipe(v.any(), v.description('The recipients to place on the CC: line of the message.')),
      ]),
      BccAddresses: v.intersect([
        AddressListSchema,
        v.pipe(v.any(), v.description('The recipients to place on the BCC: line of the message.')),
      ]),
    }),
  ),
  v.description(
    '<p>Represents the destination of the message, consisting of To:, CC:, and BCC: fields.</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in <a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the <i>local part</i> of a destination email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the <i>domain part</i> of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>.</p> </note>',
  ),
)

export type Destination = v.InferOutput<typeof DestinationSchema>

export const MessageTagListSchema = v.array(MessageTagSchema)

export type MessageTagList = v.InferOutput<typeof MessageTagListSchema>

export const TemplateDataSchema = v.pipe(v.string(), v.maxCodePoints(262144))

export type TemplateData = v.InferOutput<typeof TemplateDataSchema>

export const BulkEmailDestinationSchema = v.pipe(
  v.object({
    Destination: DestinationSchema,
    ReplacementTags: v.optional(
      v.intersect([
        MessageTagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of tags, in the form of name/value pairs, to apply to an email that you send using <code>SendBulkTemplatedEmail</code>. Tags correspond to characteristics of the email that you define, so that you can publish email sending events.',
          ),
        ),
      ]),
    ),
    ReplacementTemplateData: v.optional(
      v.intersect([
        TemplateDataSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of replacement values to apply to the template. This parameter is a JSON object, typically consisting of key-value pairs in which the keys correspond to replacement tags in the email template.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'An array that contains one or more Destinations, as well as the tags and replacement data associated with each of those Destinations.',
  ),
)

export type BulkEmailDestination = v.InferOutput<typeof BulkEmailDestinationSchema>

export const MailFromDomainNotVerifiedExceptionSchema = v.any()

export type MailFromDomainNotVerifiedException = v.InferOutput<
  typeof MailFromDomainNotVerifiedExceptionSchema
>

export const ConfigurationSetSendingPausedExceptionSchema = v.any()

export type ConfigurationSetSendingPausedException = v.InferOutput<
  typeof ConfigurationSetSendingPausedExceptionSchema
>

export const AccountSendingPausedExceptionSchema = v.any()

export type AccountSendingPausedException = v.InferOutput<
  typeof AccountSendingPausedExceptionSchema
>

export const SendCustomVerificationEmailResponseSchema = v.pipe(
  v.partial(
    v.object({
      MessageId: v.intersect([
        MessageIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique message identifier returned from the <code>SendCustomVerificationEmail</code> operation.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The response received when attempting to send the custom verification email.'),
)

export type SendCustomVerificationEmailResponse = v.InferOutput<
  typeof SendCustomVerificationEmailResponseSchema
>

export const ProductionAccessNotGrantedExceptionSchema = v.any()

export type ProductionAccessNotGrantedException = v.InferOutput<
  typeof ProductionAccessNotGrantedExceptionSchema
>

export const SendEmailResponseSchema = v.pipe(
  v.object({
    MessageId: v.intersect([
      MessageIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique message identifier returned from the <code>SendEmail</code> action. ',
        ),
      ),
    ]),
  }),
  v.description('Represents a unique message ID.'),
  v.metadata({
    examples: [{ MessageId: 'EXAMPLE78603177f-7a5433e7-8edb-42ae-af10-f0181f34d6ee-000000' }],
  }),
)

export type SendEmailResponse = v.InferOutput<typeof SendEmailResponseSchema>

export const MessageDataSchema = v.string()

export type MessageData = v.InferOutput<typeof MessageDataSchema>

export const CharsetSchema = v.string()

export type Charset = v.InferOutput<typeof CharsetSchema>

export const ContentSchema = v.pipe(
  v.object({
    Data: v.intersect([
      MessageDataSchema,
      v.pipe(v.any(), v.description('The textual data of the content.')),
    ]),
    Charset: v.optional(
      v.intersect([
        CharsetSchema,
        v.pipe(v.any(), v.description('The character set of the content.')),
      ]),
    ),
  }),
  v.description(
    '<p>Represents textual data, plus an optional character set specification.</p> <p>By default, the text must be 7-bit ASCII, due to the constraints of the SMTP protocol. If the text must contain any other characters, then you must also specify a character set. Examples include UTF-8, ISO-8859-1, and Shift_JIS.</p>',
  ),
)

export type Content = v.InferOutput<typeof ContentSchema>

export const BodySchema = v.pipe(
  v.partial(
    v.object({
      Text: v.intersect([
        ContentSchema,
        v.pipe(
          v.any(),
          v.description(
            'The content of the message, in text format. Use this for text-based email clients, or clients on high-latency networks (such as mobile devices).',
          ),
        ),
      ]),
      Html: v.intersect([
        ContentSchema,
        v.pipe(
          v.any(),
          v.description(
            'The content of the message, in HTML format. Use this for email clients that can process HTML. You can include clickable links, formatted text, and much more in an HTML message.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents the body of the message. You can specify text, HTML, or both. If you use both, then the message should display correctly in the widest variety of email clients.',
  ),
)

export type Body = v.InferOutput<typeof BodySchema>

export const SendRawEmailResponseSchema = v.pipe(
  v.object({
    MessageId: v.intersect([
      MessageIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique message identifier returned from the <code>SendRawEmail</code> action. ',
        ),
      ),
    ]),
  }),
  v.description('Represents a unique message ID.'),
  v.metadata({
    examples: [{ MessageId: 'EXAMPLEf3f73d99b-c63fb06f-d263-41f8-a0fb-d0dc67d56c07-000000' }],
  }),
)

export type SendRawEmailResponse = v.InferOutput<typeof SendRawEmailResponseSchema>

export const RawMessageDataSchema = v.string()

export type RawMessageData = v.InferOutput<typeof RawMessageDataSchema>

export const SendTemplatedEmailResponseSchema = v.object({
  MessageId: v.intersect([
    MessageIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The unique message identifier returned from the <code>SendTemplatedEmail</code> action. ',
      ),
    ),
  ]),
})

export type SendTemplatedEmailResponse = v.InferOutput<typeof SendTemplatedEmailResponseSchema>

export const SetActiveReceiptRuleSetResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('An empty element returned on a successful request.'),
)

export type SetActiveReceiptRuleSetResponse = v.InferOutput<
  typeof SetActiveReceiptRuleSetResponseSchema
>

export const SetIdentityDkimEnabledResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('An empty element returned on a successful request.'),
)

export type SetIdentityDkimEnabledResponse = v.InferOutput<
  typeof SetIdentityDkimEnabledResponseSchema
>

export const SetIdentityFeedbackForwardingEnabledResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('An empty element returned on a successful request.'),
)

export type SetIdentityFeedbackForwardingEnabledResponse = v.InferOutput<
  typeof SetIdentityFeedbackForwardingEnabledResponseSchema
>

export const SetIdentityHeadersInNotificationsEnabledResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('An empty element returned on a successful request.'),
)

export type SetIdentityHeadersInNotificationsEnabledResponse = v.InferOutput<
  typeof SetIdentityHeadersInNotificationsEnabledResponseSchema
>

export const SetIdentityMailFromDomainResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('An empty element returned on a successful request.'),
)

export type SetIdentityMailFromDomainResponse = v.InferOutput<
  typeof SetIdentityMailFromDomainResponseSchema
>

export const SetIdentityNotificationTopicResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('An empty element returned on a successful request.'),
)

export type SetIdentityNotificationTopicResponse = v.InferOutput<
  typeof SetIdentityNotificationTopicResponseSchema
>

export const SetReceiptRulePositionResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('An empty element returned on a successful request.'),
)

export type SetReceiptRulePositionResponse = v.InferOutput<
  typeof SetReceiptRulePositionResponseSchema
>

export const RenderedTemplateSchema = v.string()

export type RenderedTemplate = v.InferOutput<typeof RenderedTemplateSchema>

export const TestRenderTemplateResponseSchema = v.partial(
  v.object({
    RenderedTemplate: v.intersect([
      RenderedTemplateSchema,
      v.pipe(
        v.any(),
        v.description(
          'The complete MIME message rendered by applying the data in the TemplateData parameter to the template specified in the TemplateName parameter.',
        ),
      ),
    ]),
  }),
)

export type TestRenderTemplateResponse = v.InferOutput<typeof TestRenderTemplateResponseSchema>

export const InvalidRenderingParameterExceptionSchema = v.any()

export type InvalidRenderingParameterException = v.InferOutput<
  typeof InvalidRenderingParameterExceptionSchema
>

export const MissingRenderingAttributeExceptionSchema = v.any()

export type MissingRenderingAttributeException = v.InferOutput<
  typeof MissingRenderingAttributeExceptionSchema
>

export const UpdateConfigurationSetEventDestinationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('An empty element returned on a successful request.'),
)

export type UpdateConfigurationSetEventDestinationResponse = v.InferOutput<
  typeof UpdateConfigurationSetEventDestinationResponseSchema
>

export const UpdateConfigurationSetTrackingOptionsResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('An empty element returned on a successful request.'),
)

export type UpdateConfigurationSetTrackingOptionsResponse = v.InferOutput<
  typeof UpdateConfigurationSetTrackingOptionsResponseSchema
>

export const UpdateReceiptRuleResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('An empty element returned on a successful request.'),
)

export type UpdateReceiptRuleResponse = v.InferOutput<typeof UpdateReceiptRuleResponseSchema>

export const UpdateTemplateResponseSchema = v.partial(v.object({}))

export type UpdateTemplateResponse = v.InferOutput<typeof UpdateTemplateResponseSchema>

export const VerifyDomainDkimResponseSchema = v.pipe(
  v.object({
    DkimTokens: v.intersect([
      VerificationTokenListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A set of character strings that represent the domain\'s identity. If the identity is an email address, the tokens represent the domain of that address.</p> <p>Using these tokens, you need to create DNS CNAME records that point to DKIM public keys that are hosted by Amazon SES. Amazon Web Services eventually detects that you\'ve updated your DNS records. This detection process might take up to 72 hours. After successful detection, Amazon SES is able to DKIM-sign email originating from that domain. (This only applies to domain identities, not email address identities.)</p> <p>For more information about creating DNS records using DKIM tokens, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Amazon SES Developer Guide</a>.</p>',
        ),
      ),
    ]),
  }),
  v.description(
    'Returns CNAME records that you must publish to the DNS server of your domain to set up Easy DKIM with Amazon SES.',
  ),
  v.metadata({
    examples: [
      {
        DkimTokens: [
          'EXAMPLEq76owjnks3lnluwg65scbemvw',
          'EXAMPLEi3dnsj67hstzaj673klariwx2',
          'EXAMPLEwfbtcukvimehexktmdtaz6naj',
        ],
      },
    ],
  }),
)

export type VerifyDomainDkimResponse = v.InferOutput<typeof VerifyDomainDkimResponseSchema>

export const VerifyDomainIdentityResponseSchema = v.pipe(
  v.object({
    VerificationToken: v.intersect([
      VerificationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A TXT record that you must place in the DNS settings of the domain to complete domain verification with Amazon SES.</p> <p>As Amazon SES searches for the TXT record, the domain\'s verification status is "Pending". When Amazon SES detects the record, the domain\'s verification status changes to "Success". If Amazon SES is unable to detect the record within 72 hours, the domain\'s verification status changes to "Failed." In that case, if you still want to verify the domain, you must restart the verification process from the beginning.</p>',
        ),
      ),
    ]),
  }),
  v.description(
    'Returns a TXT record that you must publish to the DNS server of your domain to complete domain verification with Amazon SES.',
  ),
  v.metadata({ examples: [{ VerificationToken: 'eoEmxw+YaYhb3h3iVJHuXMJXqeu1q1/wwmvjuEXAMPLE' }] }),
)

export type VerifyDomainIdentityResponse = v.InferOutput<typeof VerifyDomainIdentityResponseSchema>

export const VerifyEmailIdentityResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('An empty element returned on a successful request.'),
)

export type VerifyEmailIdentityResponse = v.InferOutput<typeof VerifyEmailIdentityResponseSchema>

export const BouncedRecipientInfoListSchema = v.array(BouncedRecipientInfoSchema)

export type BouncedRecipientInfoList = v.InferOutput<typeof BouncedRecipientInfoListSchema>

export const BulkEmailDestinationListSchema = v.array(BulkEmailDestinationSchema)

export type BulkEmailDestinationList = v.InferOutput<typeof BulkEmailDestinationListSchema>

export const CloneReceiptRuleSetRequestSchema = v.pipe(
  v.object({
    RuleSetName: v.intersect([
      ReceiptRuleSetNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the rule set to create. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Start and end with a letter or number.</p> </li> <li> <p>Contain less than 64 characters.</p> </li> </ul>',
        ),
      ),
    ]),
    OriginalRuleSetName: v.intersect([
      ReceiptRuleSetNameSchema,
      v.pipe(v.any(), v.description('The name of the rule set to clone.')),
    ]),
  }),
  v.description(
    'Represents a request to create a receipt rule set by cloning an existing one. You use receipt rule sets to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  ),
)

export type CloneReceiptRuleSetRequest = v.InferOutput<typeof CloneReceiptRuleSetRequestSchema>

export const ConfigurationSetAttributeListSchema = v.array(ConfigurationSetAttributeSchema)

export type ConfigurationSetAttributeList = v.InferOutput<
  typeof ConfigurationSetAttributeListSchema
>

export const CreateConfigurationSetEventDestinationRequestSchema = v.pipe(
  v.object({
    ConfigurationSetName: v.intersect([
      ConfigurationSetNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the configuration set that the event destination should be associated with.',
        ),
      ),
    ]),
    EventDestination: v.intersect([
      EventDestinationSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object that describes the AWS service that email sending event information will be published to.',
        ),
      ),
    ]),
  }),
  v.description(
    'Represents a request to create a configuration set event destination. A configuration set event destination, which can be either Amazon CloudWatch or Amazon Kinesis Firehose, describes an AWS service in which Amazon SES publishes the email sending events associated with a configuration set. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.',
  ),
)

export type CreateConfigurationSetEventDestinationRequest = v.InferOutput<
  typeof CreateConfigurationSetEventDestinationRequestSchema
>

export const CreateConfigurationSetRequestSchema = v.pipe(
  v.object({
    ConfigurationSet: v.intersect([
      ConfigurationSetSchema,
      v.pipe(
        v.any(),
        v.description('A data structure that contains the name of the configuration set.'),
      ),
    ]),
  }),
  v.description(
    'Represents a request to create a configuration set. Configuration sets enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.',
  ),
)

export type CreateConfigurationSetRequest = v.InferOutput<
  typeof CreateConfigurationSetRequestSchema
>

export const CreateConfigurationSetTrackingOptionsRequestSchema = v.pipe(
  v.object({
    ConfigurationSetName: v.intersect([
      ConfigurationSetNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the configuration set that the tracking options should be associated with.',
        ),
      ),
    ]),
    TrackingOptions: TrackingOptionsSchema,
  }),
  v.description(
    'Represents a request to create an open and click tracking option object in a configuration set. ',
  ),
)

export type CreateConfigurationSetTrackingOptionsRequest = v.InferOutput<
  typeof CreateConfigurationSetTrackingOptionsRequestSchema
>

export const CreateCustomVerificationEmailTemplateRequestSchema = v.pipe(
  v.object({
    TemplateName: v.intersect([
      TemplateNameSchema,
      v.pipe(v.any(), v.description('The name of the custom verification email template.')),
    ]),
    FromEmailAddress: v.intersect([
      FromAddressSchema,
      v.pipe(
        v.any(),
        v.description('The email address that the custom verification email is sent from.'),
      ),
    ]),
    TemplateSubject: v.intersect([
      SubjectSchema,
      v.pipe(v.any(), v.description('The subject line of the custom verification email.')),
    ]),
    TemplateContent: v.intersect([
      TemplateContentSchema,
      v.pipe(
        v.any(),
        v.description(
          'The content of the custom verification email. The total size of the email must be less than 10 MB. The message body may contain HTML, with some limitations. For more information, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/custom-verification-emails.html#custom-verification-emails-faq">Custom Verification Email Frequently Asked Questions</a> in the <i>Amazon SES Developer Guide</i>.',
        ),
      ),
    ]),
    SuccessRedirectionURL: v.intersect([
      SuccessRedirectionURLSchema,
      v.pipe(
        v.any(),
        v.description(
          'The URL that the recipient of the verification email is sent to if his or her address is successfully verified.',
        ),
      ),
    ]),
    FailureRedirectionURL: v.intersect([
      FailureRedirectionURLSchema,
      v.pipe(
        v.any(),
        v.description(
          'The URL that the recipient of the verification email is sent to if his or her address is not successfully verified.',
        ),
      ),
    ]),
  }),
  v.description('Represents a request to create a custom verification email template.'),
)

export type CreateCustomVerificationEmailTemplateRequest = v.InferOutput<
  typeof CreateCustomVerificationEmailTemplateRequestSchema
>

export const CreateReceiptFilterRequestSchema = v.pipe(
  v.object({
    Filter: v.intersect([
      ReceiptFilterSchema,
      v.pipe(
        v.any(),
        v.description(
          'A data structure that describes the IP address filter to create, which consists of a name, an IP address range, and whether to allow or block mail from it.',
        ),
      ),
    ]),
  }),
  v.description(
    'Represents a request to create a new IP address filter. You use IP address filters when you receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  ),
)

export type CreateReceiptFilterRequest = v.InferOutput<typeof CreateReceiptFilterRequestSchema>

export const CreateReceiptRuleRequestSchema = v.pipe(
  v.object({
    RuleSetName: v.intersect([
      ReceiptRuleSetNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the rule set that the receipt rule will be added to.'),
      ),
    ]),
    After: v.optional(
      v.intersect([
        ReceiptRuleNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of an existing rule after which the new rule will be placed. If this parameter is null, the new rule will be inserted at the beginning of the rule list.',
          ),
        ),
      ]),
    ),
    Rule: v.intersect([
      ReceiptRuleSchema,
      v.pipe(
        v.any(),
        v.description(
          "A data structure that contains the specified rule's name, actions, recipients, domains, enabled status, scan status, and TLS policy.",
        ),
      ),
    ]),
  }),
  v.description(
    'Represents a request to create a receipt rule. You use receipt rules to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  ),
)

export type CreateReceiptRuleRequest = v.InferOutput<typeof CreateReceiptRuleRequestSchema>

export const CreateReceiptRuleSetRequestSchema = v.pipe(
  v.object({
    RuleSetName: v.intersect([
      ReceiptRuleSetNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the rule set to create. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Start and end with a letter or number.</p> </li> <li> <p>Contain less than 64 characters.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.description(
    'Represents a request to create an empty receipt rule set. You use receipt rule sets to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  ),
)

export type CreateReceiptRuleSetRequest = v.InferOutput<typeof CreateReceiptRuleSetRequestSchema>

export const CreateTemplateRequestSchema = v.pipe(
  v.object({
    Template: v.intersect([
      TemplateSchema,
      v.pipe(
        v.any(),
        v.description(
          'The content of the email, composed of a subject line, an HTML part, and a text-only part.',
        ),
      ),
    ]),
  }),
  v.description(
    'Represents a request to create an email template. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.',
  ),
)

export type CreateTemplateRequest = v.InferOutput<typeof CreateTemplateRequestSchema>

export const DeleteConfigurationSetEventDestinationRequestSchema = v.pipe(
  v.object({
    ConfigurationSetName: v.intersect([
      ConfigurationSetNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the configuration set from which to delete the event destination.',
        ),
      ),
    ]),
    EventDestinationName: v.intersect([
      EventDestinationNameSchema,
      v.pipe(v.any(), v.description('The name of the event destination to delete.')),
    ]),
  }),
  v.description(
    'Represents a request to delete a configuration set event destination. Configuration set event destinations are associated with configuration sets, which enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.',
  ),
)

export type DeleteConfigurationSetEventDestinationRequest = v.InferOutput<
  typeof DeleteConfigurationSetEventDestinationRequestSchema
>

export const DeleteConfigurationSetRequestSchema = v.pipe(
  v.object({
    ConfigurationSetName: v.intersect([
      ConfigurationSetNameSchema,
      v.pipe(v.any(), v.description('The name of the configuration set to delete.')),
    ]),
  }),
  v.description(
    'Represents a request to delete a configuration set. Configuration sets enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.',
  ),
)

export type DeleteConfigurationSetRequest = v.InferOutput<
  typeof DeleteConfigurationSetRequestSchema
>

export const DeleteConfigurationSetTrackingOptionsRequestSchema = v.pipe(
  v.object({
    ConfigurationSetName: v.intersect([
      ConfigurationSetNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the configuration set from which you want to delete the tracking options.',
        ),
      ),
    ]),
  }),
  v.description(
    'Represents a request to delete open and click tracking options in a configuration set. ',
  ),
)

export type DeleteConfigurationSetTrackingOptionsRequest = v.InferOutput<
  typeof DeleteConfigurationSetTrackingOptionsRequestSchema
>

export const DeleteCustomVerificationEmailTemplateRequestSchema = v.pipe(
  v.object({
    TemplateName: v.intersect([
      TemplateNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the custom verification email template that you want to delete.',
        ),
      ),
    ]),
  }),
  v.description('Represents a request to delete an existing custom verification email template.'),
)

export type DeleteCustomVerificationEmailTemplateRequest = v.InferOutput<
  typeof DeleteCustomVerificationEmailTemplateRequestSchema
>

export const DeleteIdentityPolicyRequestSchema = v.pipe(
  v.object({
    Identity: v.intersect([
      IdentitySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The identity that is associated with the policy that you want to delete. You can specify the identity by using its name or by using its Amazon Resource Name (ARN). Examples: <code>user@example.com</code>, <code>example.com</code>, <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>.</p> <p>To successfully call this API, you must own the identity.</p>',
        ),
      ),
    ]),
    PolicyName: v.intersect([
      PolicyNameSchema,
      v.pipe(v.any(), v.description('The name of the policy to be deleted.')),
    ]),
  }),
  v.description(
    'Represents a request to delete a sending authorization policy for an identity. Sending authorization is an Amazon SES feature that enables you to authorize other senders to use your identities. For information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.',
  ),
)

export type DeleteIdentityPolicyRequest = v.InferOutput<typeof DeleteIdentityPolicyRequestSchema>

export const DeleteIdentityRequestSchema = v.pipe(
  v.object({
    Identity: v.intersect([
      IdentitySchema,
      v.pipe(
        v.any(),
        v.description(
          'The identity to be removed from the list of identities for the AWS Account.',
        ),
      ),
    ]),
  }),
  v.description(
    'Represents a request to delete one of your Amazon SES identities (an email address or domain).',
  ),
)

export type DeleteIdentityRequest = v.InferOutput<typeof DeleteIdentityRequestSchema>

export const DeleteReceiptFilterRequestSchema = v.pipe(
  v.object({
    FilterName: v.intersect([
      ReceiptFilterNameSchema,
      v.pipe(v.any(), v.description('The name of the IP address filter to delete.')),
    ]),
  }),
  v.description(
    'Represents a request to delete an IP address filter. You use IP address filters when you receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  ),
)

export type DeleteReceiptFilterRequest = v.InferOutput<typeof DeleteReceiptFilterRequestSchema>

export const DeleteReceiptRuleRequestSchema = v.pipe(
  v.object({
    RuleSetName: v.intersect([
      ReceiptRuleSetNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the receipt rule set that contains the receipt rule to delete.'),
      ),
    ]),
    RuleName: v.intersect([
      ReceiptRuleNameSchema,
      v.pipe(v.any(), v.description('The name of the receipt rule to delete.')),
    ]),
  }),
  v.description(
    'Represents a request to delete a receipt rule. You use receipt rules to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  ),
)

export type DeleteReceiptRuleRequest = v.InferOutput<typeof DeleteReceiptRuleRequestSchema>

export const DeleteReceiptRuleSetRequestSchema = v.pipe(
  v.object({
    RuleSetName: v.intersect([
      ReceiptRuleSetNameSchema,
      v.pipe(v.any(), v.description('The name of the receipt rule set to delete.')),
    ]),
  }),
  v.description(
    'Represents a request to delete a receipt rule set and all of the receipt rules it contains. You use receipt rule sets to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  ),
)

export type DeleteReceiptRuleSetRequest = v.InferOutput<typeof DeleteReceiptRuleSetRequestSchema>

export const DeleteTemplateRequestSchema = v.pipe(
  v.object({
    TemplateName: v.intersect([
      TemplateNameSchema,
      v.pipe(v.any(), v.description('The name of the template to be deleted.')),
    ]),
  }),
  v.description(
    'Represents a request to delete an email template. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.',
  ),
)

export type DeleteTemplateRequest = v.InferOutput<typeof DeleteTemplateRequestSchema>

export const DeleteVerifiedEmailAddressRequestSchema = v.pipe(
  v.object({
    EmailAddress: v.intersect([
      AddressSchema,
      v.pipe(
        v.any(),
        v.description('An email address to be removed from the list of verified addresses.'),
      ),
    ]),
  }),
  v.description(
    'Represents a request to delete an email address from the list of email addresses you have attempted to verify under your AWS account.',
  ),
)

export type DeleteVerifiedEmailAddressRequest = v.InferOutput<
  typeof DeleteVerifiedEmailAddressRequestSchema
>

export const DescribeActiveReceiptRuleSetRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Represents a request to return the metadata and receipt rules for the receipt rule set that is currently active. You use receipt rule sets to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  ),
)

export type DescribeActiveReceiptRuleSetRequest = v.InferOutput<
  typeof DescribeActiveReceiptRuleSetRequestSchema
>

export const DescribeConfigurationSetRequestSchema = v.pipe(
  v.object({
    ConfigurationSetName: v.intersect([
      ConfigurationSetNameSchema,
      v.pipe(v.any(), v.description('The name of the configuration set to describe.')),
    ]),
    ConfigurationSetAttributeNames: v.optional(
      v.intersect([
        ConfigurationSetAttributeListSchema,
        v.pipe(v.any(), v.description('A list of configuration set attributes to return.')),
      ]),
    ),
  }),
  v.description(
    'Represents a request to return the details of a configuration set. Configuration sets enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.',
  ),
)

export type DescribeConfigurationSetRequest = v.InferOutput<
  typeof DescribeConfigurationSetRequestSchema
>

export const DescribeReceiptRuleRequestSchema = v.pipe(
  v.object({
    RuleSetName: v.intersect([
      ReceiptRuleSetNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the receipt rule set that the receipt rule belongs to.'),
      ),
    ]),
    RuleName: v.intersect([
      ReceiptRuleNameSchema,
      v.pipe(v.any(), v.description('The name of the receipt rule.')),
    ]),
  }),
  v.description(
    'Represents a request to return the details of a receipt rule. You use receipt rules to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  ),
)

export type DescribeReceiptRuleRequest = v.InferOutput<typeof DescribeReceiptRuleRequestSchema>

export const DescribeReceiptRuleSetRequestSchema = v.pipe(
  v.object({
    RuleSetName: v.intersect([
      ReceiptRuleSetNameSchema,
      v.pipe(v.any(), v.description('The name of the receipt rule set to describe.')),
    ]),
  }),
  v.description(
    'Represents a request to return the details of a receipt rule set. You use receipt rule sets to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  ),
)

export type DescribeReceiptRuleSetRequest = v.InferOutput<
  typeof DescribeReceiptRuleSetRequestSchema
>

export const DomainSchema = v.string()

export type Domain = v.InferOutput<typeof DomainSchema>

export const ExplanationSchema = v.string()

export type Explanation = v.InferOutput<typeof ExplanationSchema>

export const GetCustomVerificationEmailTemplateRequestSchema = v.pipe(
  v.object({
    TemplateName: v.intersect([
      TemplateNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the custom verification email template that you want to retrieve.',
        ),
      ),
    ]),
  }),
  v.description('Represents a request to retrieve an existing custom verification email template.'),
)

export type GetCustomVerificationEmailTemplateRequest = v.InferOutput<
  typeof GetCustomVerificationEmailTemplateRequestSchema
>

export const GetIdentityDkimAttributesRequestSchema = v.pipe(
  v.object({
    Identities: v.intersect([
      IdentityListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of one or more verified identities - email addresses, domains, or both.',
        ),
      ),
    ]),
  }),
  v.description(
    'Represents a request for the status of Amazon SES Easy DKIM signing for an identity. For domain identities, this request also returns the DKIM tokens that are required for Easy DKIM signing, and whether Amazon SES successfully verified that these tokens were published. For more information about Easy DKIM, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Amazon SES Developer Guide</a>.',
  ),
)

export type GetIdentityDkimAttributesRequest = v.InferOutput<
  typeof GetIdentityDkimAttributesRequestSchema
>

export const GetIdentityMailFromDomainAttributesRequestSchema = v.pipe(
  v.object({
    Identities: v.intersect([
      IdentityListSchema,
      v.pipe(v.any(), v.description('A list of one or more identities.')),
    ]),
  }),
  v.description(
    'Represents a request to return the Amazon SES custom MAIL FROM attributes for a list of identities. For information about using a custom MAIL FROM domain, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/mail-from.html">Amazon SES Developer Guide</a>.',
  ),
)

export type GetIdentityMailFromDomainAttributesRequest = v.InferOutput<
  typeof GetIdentityMailFromDomainAttributesRequestSchema
>

export const GetIdentityNotificationAttributesRequestSchema = v.pipe(
  v.object({
    Identities: v.intersect([
      IdentityListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of one or more identities. You can specify an identity by using its name or by using its Amazon Resource Name (ARN). Examples: <code>user@example.com</code>, <code>example.com</code>, <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>.',
        ),
      ),
    ]),
  }),
  v.description(
    'Represents a request to return the notification attributes for a list of identities you verified with Amazon SES. For information about Amazon SES notifications, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/notifications.html">Amazon SES Developer Guide</a>.',
  ),
)

export type GetIdentityNotificationAttributesRequest = v.InferOutput<
  typeof GetIdentityNotificationAttributesRequestSchema
>

export const GetIdentityPoliciesRequestSchema = v.pipe(
  v.object({
    Identity: v.intersect([
      IdentitySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The identity for which the policies will be retrieved. You can specify an identity by using its name or by using its Amazon Resource Name (ARN). Examples: <code>user@example.com</code>, <code>example.com</code>, <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>.</p> <p>To successfully call this API, you must own the identity.</p>',
        ),
      ),
    ]),
    PolicyNames: v.intersect([
      PolicyNameListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of the names of policies to be retrieved. You can retrieve a maximum of 20 policies at a time. If you do not know the names of the policies that are attached to the identity, you can use <code>ListIdentityPolicies</code>.',
        ),
      ),
    ]),
  }),
  v.description(
    'Represents a request to return the requested sending authorization policies for an identity. Sending authorization is an Amazon SES feature that enables you to authorize other senders to use your identities. For information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.',
  ),
)

export type GetIdentityPoliciesRequest = v.InferOutput<typeof GetIdentityPoliciesRequestSchema>

export const GetIdentityVerificationAttributesRequestSchema = v.pipe(
  v.object({
    Identities: v.intersect([
      IdentityListSchema,
      v.pipe(v.any(), v.description('A list of identities.')),
    ]),
  }),
  v.description(
    'Represents a request to return the Amazon SES verification status of a list of identities. For domain identities, this request also returns the verification token. For information about verifying identities with Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-addresses-and-domains.html">Amazon SES Developer Guide</a>.',
  ),
)

export type GetIdentityVerificationAttributesRequest = v.InferOutput<
  typeof GetIdentityVerificationAttributesRequestSchema
>

export const GetTemplateRequestSchema = v.object({
  TemplateName: v.intersect([
    TemplateNameSchema,
    v.pipe(v.any(), v.description('The name of the template you want to retrieve.')),
  ]),
})

export type GetTemplateRequest = v.InferOutput<typeof GetTemplateRequestSchema>

export const IdentityTypeSchema = v.picklist(['EmailAddress', 'Domain'])

export type IdentityType = v.InferOutput<typeof IdentityTypeSchema>

export const MaxItemsSchema = v.pipe(v.number(), v.integer())

export type MaxItems = v.InferOutput<typeof MaxItemsSchema>

export const ListConfigurationSetsRequestSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token returned from a previous call to <code>ListConfigurationSets</code> to indicate the position of the configuration set in the configuration set list.',
          ),
        ),
      ]),
      MaxItems: v.intersect([
        MaxItemsSchema,
        v.pipe(v.any(), v.description('The number of configuration sets to return.')),
      ]),
    }),
  ),
  v.description(
    'Represents a request to list the configuration sets associated with your AWS account. Configuration sets enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.',
  ),
)

export type ListConfigurationSetsRequest = v.InferOutput<typeof ListConfigurationSetsRequestSchema>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50))

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListCustomVerificationEmailTemplatesRequestSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array the contains the name and creation time stamp for each template in your Amazon SES account.',
          ),
        ),
      ]),
      MaxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of custom verification email templates to return. This value must be at least 1 and less than or equal to 50. If you do not specify a value, or if you specify a value less than 1 or greater than 50, the operation will return up to 50 results.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Represents a request to list the existing custom verification email templates for your account.</p> <p>For more information about custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/custom-verification-emails.html">Using Custom Verification Email Templates</a> in the <i>Amazon SES Developer Guide</i>.</p>',
  ),
)

export type ListCustomVerificationEmailTemplatesRequest = v.InferOutput<
  typeof ListCustomVerificationEmailTemplatesRequestSchema
>

export const ListIdentitiesRequestSchema = v.pipe(
  v.partial(
    v.object({
      IdentityType: v.intersect([
        IdentityTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of the identities to list. Possible values are "EmailAddress" and "Domain". If this parameter is omitted, then all identities will be listed.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('The token to use for pagination.')),
      ]),
      MaxItems: v.intersect([
        MaxItemsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of identities per page. Possible values are 1-1000 inclusive.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents a request to return a list of all identities (email addresses and domains) that you have attempted to verify under your AWS account, regardless of verification status.',
  ),
)

export type ListIdentitiesRequest = v.InferOutput<typeof ListIdentitiesRequestSchema>

export const ListIdentityPoliciesRequestSchema = v.pipe(
  v.object({
    Identity: v.intersect([
      IdentitySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The identity that is associated with the policy for which the policies will be listed. You can specify an identity by using its name or by using its Amazon Resource Name (ARN). Examples: <code>user@example.com</code>, <code>example.com</code>, <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>.</p> <p>To successfully call this API, you must own the identity.</p>',
        ),
      ),
    ]),
  }),
  v.description(
    'Represents a request to return a list of sending authorization policies that are attached to an identity. Sending authorization is an Amazon SES feature that enables you to authorize other senders to use your identities. For information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.',
  ),
)

export type ListIdentityPoliciesRequest = v.InferOutput<typeof ListIdentityPoliciesRequestSchema>

export const ListReceiptFiltersRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Represents a request to list the IP address filters that exist under your AWS account. You use IP address filters when you receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  ),
)

export type ListReceiptFiltersRequest = v.InferOutput<typeof ListReceiptFiltersRequestSchema>

export const ListReceiptRuleSetsRequestSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token returned from a previous call to <code>ListReceiptRuleSets</code> to indicate the position in the receipt rule set list.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents a request to list the receipt rule sets that exist under your AWS account. You use receipt rule sets to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  ),
)

export type ListReceiptRuleSetsRequest = v.InferOutput<typeof ListReceiptRuleSetsRequestSchema>

export const ListTemplatesRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token returned from a previous call to <code>ListTemplates</code> to indicate the position in the list of email templates.',
        ),
      ),
    ]),
    MaxItems: v.intersect([
      MaxItemsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of templates to return. This value must be at least 1 and less than or equal to 10. If you do not specify a value, or if you specify a value less than 1 or greater than 10, the operation will return up to 10 results.',
        ),
      ),
    ]),
  }),
)

export type ListTemplatesRequest = v.InferOutput<typeof ListTemplatesRequestSchema>

export const MessageSchema = v.pipe(
  v.object({
    Subject: v.intersect([
      ContentSchema,
      v.pipe(
        v.any(),
        v.description(
          "The subject of the message: A short summary of the content, which will appear in the recipient's inbox.",
        ),
      ),
    ]),
    Body: v.intersect([BodySchema, v.pipe(v.any(), v.description('The message body.'))]),
  }),
  v.description('Represents the message to be sent, composed of a subject and a body.'),
)

export type Message = v.InferOutput<typeof MessageSchema>

export const MessageDsnSchema = v.pipe(
  v.object({
    ReportingMta: v.intersect([
      ReportingMtaSchema,
      v.pipe(
        v.any(),
        v.description(
          'The reporting MTA that attempted to deliver the message, formatted as specified in <a href="https://tools.ietf.org/html/rfc3464">RFC 3464</a> (<code>mta-name-type; mta-name</code>). The default value is <code>dns; inbound-smtp.[region].amazonaws.com</code>.',
        ),
      ),
    ]),
    ArrivalDate: v.optional(
      v.intersect([
        ArrivalDateSchema,
        v.pipe(
          v.any(),
          v.description(
            'When the message was received by the reporting mail transfer agent (MTA), in <a href="https://www.ietf.org/rfc/rfc0822.txt">RFC 822</a> date-time format.',
          ),
        ),
      ]),
    ),
    ExtensionFields: v.optional(
      v.intersect([
        ExtensionFieldListSchema,
        v.pipe(v.any(), v.description('Additional X-headers to include in the DSN.')),
      ]),
    ),
  }),
  v.description(
    '<p>Message-related information to include in the Delivery Status Notification (DSN) when an email that Amazon SES receives on your behalf bounces.</p> <p>For information about receiving email through Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email.html">Amazon SES Developer Guide</a>.</p>',
  ),
)

export type MessageDsn = v.InferOutput<typeof MessageDsnSchema>

export const NotificationTypeSchema = v.picklist(['Bounce', 'Complaint', 'Delivery'])

export type NotificationType = v.InferOutput<typeof NotificationTypeSchema>

export const PutConfigurationSetDeliveryOptionsRequestSchema = v.pipe(
  v.object({
    ConfigurationSetName: v.intersect([
      ConfigurationSetNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the configuration set that you want to specify the delivery options for.',
        ),
      ),
    ]),
    DeliveryOptions: v.optional(
      v.intersect([
        DeliveryOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS).',
          ),
        ),
      ]),
    ),
  }),
  v.description('A request to modify the delivery options for a configuration set.'),
)

export type PutConfigurationSetDeliveryOptionsRequest = v.InferOutput<
  typeof PutConfigurationSetDeliveryOptionsRequestSchema
>

export const PutIdentityPolicyRequestSchema = v.pipe(
  v.object({
    Identity: v.intersect([
      IdentitySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The identity that the policy will apply to. You can specify an identity by using its name or by using its Amazon Resource Name (ARN). Examples: <code>user@example.com</code>, <code>example.com</code>, <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>.</p> <p>To successfully call this API, you must own the identity.</p>',
        ),
      ),
    ]),
    PolicyName: v.intersect([
      PolicyNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the policy.</p> <p>The policy name cannot exceed 64 characters and can only include alphanumeric characters, dashes, and underscores.</p>',
        ),
      ),
    ]),
    Policy: v.intersect([
      PolicySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The text of the policy in JSON format. The policy cannot exceed 4 KB.</p> <p>For information about the syntax of sending authorization policies, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization-policies.html">Amazon SES Developer Guide</a>. </p>',
        ),
      ),
    ]),
  }),
  v.description(
    'Represents a request to add or update a sending authorization policy for an identity. Sending authorization is an Amazon SES feature that enables you to authorize other senders to use your identities. For information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.',
  ),
)

export type PutIdentityPolicyRequest = v.InferOutput<typeof PutIdentityPolicyRequestSchema>

export const RawMessageSchema = v.pipe(
  v.object({
    Data: v.intersect([
      RawMessageDataSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The raw data of the message. This data needs to base64-encoded if you are accessing Amazon SES directly through the HTTPS interface. If you are accessing Amazon SES using an AWS SDK, the SDK takes care of the base 64-encoding for you. In all cases, the client must ensure that the message format complies with Internet email standards regarding email header fields, MIME types, and MIME encoding.</p> <p>The To:, CC:, and BCC: headers in the raw message can contain a group list.</p> <p>If you are using <code>SendRawEmail</code> with sending authorization, you can include X-headers in the raw message to specify the "Source," "From," and "Return-Path" addresses. For more information, see the documentation for <code>SendRawEmail</code>. </p> <important> <p>Do not include these X-headers in the DKIM signature, because they are removed by Amazon SES before sending the email.</p> </important> <p>For more information, go to the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-email-raw.html">Amazon SES Developer Guide</a>.</p>',
        ),
      ),
    ]),
  }),
  v.description('Represents the raw data of the message.'),
)

export type RawMessage = v.InferOutput<typeof RawMessageSchema>

export const ReceiptRuleNamesListSchema = v.array(ReceiptRuleNameSchema)

export type ReceiptRuleNamesList = v.InferOutput<typeof ReceiptRuleNamesListSchema>

export const ReorderReceiptRuleSetRequestSchema = v.pipe(
  v.object({
    RuleSetName: v.intersect([
      ReceiptRuleSetNameSchema,
      v.pipe(v.any(), v.description('The name of the receipt rule set to reorder.')),
    ]),
    RuleNames: v.intersect([
      ReceiptRuleNamesListSchema,
      v.pipe(
        v.any(),
        v.description(
          "A list of the specified receipt rule set's receipt rules in the order that you want to put them.",
        ),
      ),
    ]),
  }),
  v.description(
    'Represents a request to reorder the receipt rules within a receipt rule set. You use receipt rule sets to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  ),
)

export type ReorderReceiptRuleSetRequest = v.InferOutput<typeof ReorderReceiptRuleSetRequestSchema>

export const SendBounceRequestSchema = v.pipe(
  v.object({
    OriginalMessageId: v.intersect([
      MessageIdSchema,
      v.pipe(v.any(), v.description('The message ID of the message to be bounced.')),
    ]),
    BounceSender: v.intersect([
      AddressSchema,
      v.pipe(
        v.any(),
        v.description(
          'The address to use in the "From" header of the bounce message. This must be an identity that you have verified with Amazon SES.',
        ),
      ),
    ]),
    Explanation: v.optional(
      v.intersect([
        ExplanationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Human-readable text for the bounce message to explain the failure. If not specified, the text will be auto-generated based on the bounced recipient information.',
          ),
        ),
      ]),
    ),
    MessageDsn: v.optional(
      v.intersect([
        MessageDsnSchema,
        v.pipe(
          v.any(),
          v.description(
            'Message-related DSN fields. If not specified, Amazon SES will choose the values.',
          ),
        ),
      ]),
    ),
    BouncedRecipientInfoList: v.intersect([
      BouncedRecipientInfoListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of recipients of the bounced message, including the information required to create the Delivery Status Notifications (DSNs) for the recipients. You must specify at least one <code>BouncedRecipientInfo</code> in the list.',
        ),
      ),
    ]),
    BounceSenderArn: v.optional(
      v.intersect([
        AmazonResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the address in the "From" header of the bounce. For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Represents a request to send a bounce message to the sender of an email you received through Amazon SES.',
  ),
)

export type SendBounceRequest = v.InferOutput<typeof SendBounceRequestSchema>

export const SendBulkTemplatedEmailRequestSchema = v.pipe(
  v.object({
    Source: v.intersect([
      AddressSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The email address that is sending the email. This email address must be either individually verified with Amazon SES, or from a domain that has been verified with Amazon SES. For information about verifying identities, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-addresses-and-domains.html">Amazon SES Developer Guide</a>.</p> <p>If you are sending on behalf of another user and have been permitted to do so by a sending authorization policy, then you must also specify the <code>SourceArn</code> parameter. For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in <a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the <i>local part</i> of a source email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the <i>domain part</i> of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>. The sender name (also known as the <i>friendly name</i>) may contain non-ASCII characters. These characters must be encoded using MIME encoded-word syntax, as described in <a href="https://tools.ietf.org/html/rfc2047">RFC 2047</a>. MIME encoded-word syntax uses the following form: <code>=?charset?encoding?encoded-text?=</code>.</p> </note>',
        ),
      ),
    ]),
    SourceArn: v.optional(
      v.intersect([
        AmazonResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to send for the email address specified in the <code>Source</code> parameter.</p> <p>For example, if the owner of <code>example.com</code> (which has ARN <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>) attaches a policy to it that authorizes you to send from <code>user@example.com</code>, then you would specify the <code>SourceArn</code> to be <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>, and the <code>Source</code> to be <code>user@example.com</code>.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
          ),
        ),
      ]),
    ),
    ReplyToAddresses: v.optional(
      v.intersect([
        AddressListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The reply-to email address(es) for the message. If the recipient replies to the message, each reply-to address will receive the reply.',
          ),
        ),
      ]),
    ),
    ReturnPath: v.optional(
      v.intersect([
        AddressSchema,
        v.pipe(
          v.any(),
          v.description(
            "The email address that bounces and complaints will be forwarded to when feedback forwarding is enabled. If the message cannot be delivered to the recipient, then an error message will be returned from the recipient's ISP; this message will then be forwarded to the email address specified by the <code>ReturnPath</code> parameter. The <code>ReturnPath</code> parameter is never overwritten. This email address must be either individually verified with Amazon SES, or from a domain that has been verified with Amazon SES. ",
          ),
        ),
      ]),
    ),
    ReturnPathArn: v.optional(
      v.intersect([
        AmazonResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>ReturnPath</code> parameter.</p> <p>For example, if the owner of <code>example.com</code> (which has ARN <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>) attaches a policy to it that authorizes you to use <code>feedback@example.com</code>, then you would specify the <code>ReturnPathArn</code> to be <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>, and the <code>ReturnPath</code> to be <code>feedback@example.com</code>.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
          ),
        ),
      ]),
    ),
    ConfigurationSetName: v.optional(
      v.intersect([
        ConfigurationSetNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the configuration set to use when you send an email using <code>SendBulkTemplatedEmail</code>.',
          ),
        ),
      ]),
    ),
    DefaultTags: v.optional(
      v.intersect([
        MessageTagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of tags, in the form of name/value pairs, to apply to an email that you send to a destination using <code>SendBulkTemplatedEmail</code>.',
          ),
        ),
      ]),
    ),
    Template: v.intersect([
      TemplateNameSchema,
      v.pipe(v.any(), v.description('The template to use when sending this email.')),
    ]),
    TemplateArn: v.optional(
      v.intersect([
        AmazonResourceNameSchema,
        v.pipe(v.any(), v.description('The ARN of the template to use when sending this email.')),
      ]),
    ),
    DefaultTemplateData: v.optional(
      v.intersect([
        TemplateDataSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of replacement values to apply to the template when replacement data is not specified in a Destination object. These values act as a default or fallback option when no other data is available.</p> <p>The template data is a JSON object, typically consisting of key-value pairs in which the keys correspond to replacement tags in the email template.</p>',
          ),
        ),
      ]),
    ),
    Destinations: v.intersect([
      BulkEmailDestinationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'One or more <code>Destination</code> objects. All of the recipients in a <code>Destination</code> will receive the same version of the email. You can specify up to 50 <code>Destination</code> objects within a <code>Destinations</code> array.',
        ),
      ),
    ]),
  }),
  v.description(
    'Represents a request to send a templated email to multiple destinations using Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.',
  ),
)

export type SendBulkTemplatedEmailRequest = v.InferOutput<
  typeof SendBulkTemplatedEmailRequestSchema
>

export const SendCustomVerificationEmailRequestSchema = v.pipe(
  v.object({
    EmailAddress: v.intersect([
      AddressSchema,
      v.pipe(v.any(), v.description('The email address to verify.')),
    ]),
    TemplateName: v.intersect([
      TemplateNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the custom verification email template to use when sending the verification email.',
        ),
      ),
    ]),
    ConfigurationSetName: v.optional(
      v.intersect([
        ConfigurationSetNameSchema,
        v.pipe(
          v.any(),
          v.description('Name of a configuration set to use when sending the verification email.'),
        ),
      ]),
    ),
  }),
  v.description(
    'Represents a request to send a custom verification email to a specified recipient.',
  ),
)

export type SendCustomVerificationEmailRequest = v.InferOutput<
  typeof SendCustomVerificationEmailRequestSchema
>

export const SendEmailRequestSchema = v.pipe(
  v.object({
    Source: v.intersect([
      AddressSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The email address that is sending the email. This email address must be either individually verified with Amazon SES, or from a domain that has been verified with Amazon SES. For information about verifying identities, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-addresses-and-domains.html">Amazon SES Developer Guide</a>.</p> <p>If you are sending on behalf of another user and have been permitted to do so by a sending authorization policy, then you must also specify the <code>SourceArn</code> parameter. For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in <a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the <i>local part</i> of a source email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the <i>domain part</i> of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>. The sender name (also known as the <i>friendly name</i>) may contain non-ASCII characters. These characters must be encoded using MIME encoded-word syntax, as described in <a href="https://tools.ietf.org/html/rfc2047">RFC 2047</a>. MIME encoded-word syntax uses the following form: <code>=?charset?encoding?encoded-text?=</code>.</p> </note>',
        ),
      ),
    ]),
    Destination: v.intersect([
      DestinationSchema,
      v.pipe(
        v.any(),
        v.description('The destination for this email, composed of To:, CC:, and BCC: fields.'),
      ),
    ]),
    Message: v.intersect([
      MessageSchema,
      v.pipe(v.any(), v.description('The message to be sent.')),
    ]),
    ReplyToAddresses: v.optional(
      v.intersect([
        AddressListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The reply-to email address(es) for the message. If the recipient replies to the message, each reply-to address will receive the reply.',
          ),
        ),
      ]),
    ),
    ReturnPath: v.optional(
      v.intersect([
        AddressSchema,
        v.pipe(
          v.any(),
          v.description(
            "The email address that bounces and complaints will be forwarded to when feedback forwarding is enabled. If the message cannot be delivered to the recipient, then an error message will be returned from the recipient's ISP; this message will then be forwarded to the email address specified by the <code>ReturnPath</code> parameter. The <code>ReturnPath</code> parameter is never overwritten. This email address must be either individually verified with Amazon SES, or from a domain that has been verified with Amazon SES. ",
          ),
        ),
      ]),
    ),
    SourceArn: v.optional(
      v.intersect([
        AmazonResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to send for the email address specified in the <code>Source</code> parameter.</p> <p>For example, if the owner of <code>example.com</code> (which has ARN <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>) attaches a policy to it that authorizes you to send from <code>user@example.com</code>, then you would specify the <code>SourceArn</code> to be <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>, and the <code>Source</code> to be <code>user@example.com</code>.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
          ),
        ),
      ]),
    ),
    ReturnPathArn: v.optional(
      v.intersect([
        AmazonResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>ReturnPath</code> parameter.</p> <p>For example, if the owner of <code>example.com</code> (which has ARN <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>) attaches a policy to it that authorizes you to use <code>feedback@example.com</code>, then you would specify the <code>ReturnPathArn</code> to be <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>, and the <code>ReturnPath</code> to be <code>feedback@example.com</code>.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        MessageTagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of tags, in the form of name/value pairs, to apply to an email that you send using <code>SendEmail</code>. Tags correspond to characteristics of the email that you define, so that you can publish email sending events.',
          ),
        ),
      ]),
    ),
    ConfigurationSetName: v.optional(
      v.intersect([
        ConfigurationSetNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the configuration set to use when you send an email using <code>SendEmail</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Represents a request to send a single formatted email using Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-email-formatted.html">Amazon SES Developer Guide</a>.',
  ),
)

export type SendEmailRequest = v.InferOutput<typeof SendEmailRequestSchema>

export const SendRawEmailRequestSchema = v.pipe(
  v.object({
    Source: v.optional(
      v.intersect([
        AddressSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The identity\'s email address. If you do not provide a value for this parameter, you must specify a "From" address in the raw text of the message. (You can also specify both.)</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in<a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the <i>local part</i> of a source email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the <i>domain part</i> of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>. The sender name (also known as the <i>friendly name</i>) may contain non-ASCII characters. These characters must be encoded using MIME encoded-word syntax, as described in <a href="https://tools.ietf.org/html/rfc2047">RFC 2047</a>. MIME encoded-word syntax uses the following form: <code>=?charset?encoding?encoded-text?=</code>.</p> </note> <p>If you specify the <code>Source</code> parameter and have feedback forwarding enabled, then bounces and complaints will be sent to this email address. This takes precedence over any Return-Path header that you might include in the raw text of the message.</p>',
          ),
        ),
      ]),
    ),
    Destinations: v.optional(
      v.intersect([
        AddressListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of destinations for the message, consisting of To:, CC:, and BCC: addresses.',
          ),
        ),
      ]),
    ),
    RawMessage: v.intersect([
      RawMessageSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The raw email message itself. The message has to meet the following criteria:</p> <ul> <li> <p>The message has to contain a header and a body, separated by a blank line.</p> </li> <li> <p>All of the required header fields must be present in the message.</p> </li> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>Attachments must be of a content type that Amazon SES supports. For a list on unsupported content types, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/mime-types.html">Unsupported Attachment Types</a> in the <i>Amazon SES Developer Guide</i>.</p> </li> <li> <p>The entire message must be base64-encoded.</p> </li> <li> <p>If any of the MIME parts in your message contain content that is outside of the 7-bit ASCII character range, we highly recommend that you encode that content. For more information, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-email-raw.html">Sending Raw Email</a> in the <i>Amazon SES Developer Guide</i>.</p> </li> <li> <p>Per <a href="https://tools.ietf.org/html/rfc5321#section-4.5.3.1.6">RFC 5321</a>, the maximum length of each line of text, including the &lt;CRLF&gt;, must not exceed 1,000 characters.</p> </li> </ul>',
        ),
      ),
    ]),
    FromArn: v.optional(
      v.intersect([
        AmazonResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to specify a particular "From" address in the header of the raw email.</p> <p>Instead of using this parameter, you can use the X-header <code>X-SES-FROM-ARN</code> in the raw message of the email. If you use both the <code>FromArn</code> parameter and the corresponding X-header, Amazon SES uses the value of the <code>FromArn</code> parameter.</p> <note> <p>For information about when to use this parameter, see the description of <code>SendRawEmail</code> in this guide, or see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization-delegate-sender-tasks-email.html">Amazon SES Developer Guide</a>.</p> </note>',
          ),
        ),
      ]),
    ),
    SourceArn: v.optional(
      v.intersect([
        AmazonResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to send for the email address specified in the <code>Source</code> parameter.</p> <p>For example, if the owner of <code>example.com</code> (which has ARN <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>) attaches a policy to it that authorizes you to send from <code>user@example.com</code>, then you would specify the <code>SourceArn</code> to be <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>, and the <code>Source</code> to be <code>user@example.com</code>.</p> <p>Instead of using this parameter, you can use the X-header <code>X-SES-SOURCE-ARN</code> in the raw message of the email. If you use both the <code>SourceArn</code> parameter and the corresponding X-header, Amazon SES uses the value of the <code>SourceArn</code> parameter.</p> <note> <p>For information about when to use this parameter, see the description of <code>SendRawEmail</code> in this guide, or see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization-delegate-sender-tasks-email.html">Amazon SES Developer Guide</a>.</p> </note>',
          ),
        ),
      ]),
    ),
    ReturnPathArn: v.optional(
      v.intersect([
        AmazonResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>ReturnPath</code> parameter.</p> <p>For example, if the owner of <code>example.com</code> (which has ARN <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>) attaches a policy to it that authorizes you to use <code>feedback@example.com</code>, then you would specify the <code>ReturnPathArn</code> to be <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>, and the <code>ReturnPath</code> to be <code>feedback@example.com</code>.</p> <p>Instead of using this parameter, you can use the X-header <code>X-SES-RETURN-PATH-ARN</code> in the raw message of the email. If you use both the <code>ReturnPathArn</code> parameter and the corresponding X-header, Amazon SES uses the value of the <code>ReturnPathArn</code> parameter.</p> <note> <p>For information about when to use this parameter, see the description of <code>SendRawEmail</code> in this guide, or see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization-delegate-sender-tasks-email.html">Amazon SES Developer Guide</a>.</p> </note>',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        MessageTagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of tags, in the form of name/value pairs, to apply to an email that you send using <code>SendRawEmail</code>. Tags correspond to characteristics of the email that you define, so that you can publish email sending events.',
          ),
        ),
      ]),
    ),
    ConfigurationSetName: v.optional(
      v.intersect([
        ConfigurationSetNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the configuration set to use when you send an email using <code>SendRawEmail</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Represents a request to send a single raw email using Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-email-raw.html">Amazon SES Developer Guide</a>.',
  ),
)

export type SendRawEmailRequest = v.InferOutput<typeof SendRawEmailRequestSchema>

export const SendTemplatedEmailRequestSchema = v.pipe(
  v.object({
    Source: v.intersect([
      AddressSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The email address that is sending the email. This email address must be either individually verified with Amazon SES, or from a domain that has been verified with Amazon SES. For information about verifying identities, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-addresses-and-domains.html">Amazon SES Developer Guide</a>.</p> <p>If you are sending on behalf of another user and have been permitted to do so by a sending authorization policy, then you must also specify the <code>SourceArn</code> parameter. For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in <a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the <i>local part</i> of a source email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the <i>domain part</i> of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>. The sender name (also known as the <i>friendly name</i>) may contain non-ASCII characters. These characters must be encoded using MIME encoded-word syntax, as described in<a href="https://tools.ietf.org/html/rfc2047">RFC 2047</a>. MIME encoded-word syntax uses the following form: <code>=?charset?encoding?encoded-text?=</code>.</p> </note>',
        ),
      ),
    ]),
    Destination: v.intersect([
      DestinationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The destination for this email, composed of To:, CC:, and BCC: fields. A Destination can include up to 50 recipients across these three fields.',
        ),
      ),
    ]),
    ReplyToAddresses: v.optional(
      v.intersect([
        AddressListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The reply-to email address(es) for the message. If the recipient replies to the message, each reply-to address will receive the reply.',
          ),
        ),
      ]),
    ),
    ReturnPath: v.optional(
      v.intersect([
        AddressSchema,
        v.pipe(
          v.any(),
          v.description(
            "The email address that bounces and complaints will be forwarded to when feedback forwarding is enabled. If the message cannot be delivered to the recipient, then an error message will be returned from the recipient's ISP; this message will then be forwarded to the email address specified by the <code>ReturnPath</code> parameter. The <code>ReturnPath</code> parameter is never overwritten. This email address must be either individually verified with Amazon SES, or from a domain that has been verified with Amazon SES. ",
          ),
        ),
      ]),
    ),
    SourceArn: v.optional(
      v.intersect([
        AmazonResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to send for the email address specified in the <code>Source</code> parameter.</p> <p>For example, if the owner of <code>example.com</code> (which has ARN <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>) attaches a policy to it that authorizes you to send from <code>user@example.com</code>, then you would specify the <code>SourceArn</code> to be <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>, and the <code>Source</code> to be <code>user@example.com</code>.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
          ),
        ),
      ]),
    ),
    ReturnPathArn: v.optional(
      v.intersect([
        AmazonResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>ReturnPath</code> parameter.</p> <p>For example, if the owner of <code>example.com</code> (which has ARN <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>) attaches a policy to it that authorizes you to use <code>feedback@example.com</code>, then you would specify the <code>ReturnPathArn</code> to be <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>, and the <code>ReturnPath</code> to be <code>feedback@example.com</code>.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        MessageTagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of tags, in the form of name/value pairs, to apply to an email that you send using <code>SendTemplatedEmail</code>. Tags correspond to characteristics of the email that you define, so that you can publish email sending events.',
          ),
        ),
      ]),
    ),
    ConfigurationSetName: v.optional(
      v.intersect([
        ConfigurationSetNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the configuration set to use when you send an email using <code>SendTemplatedEmail</code>.',
          ),
        ),
      ]),
    ),
    Template: v.intersect([
      TemplateNameSchema,
      v.pipe(v.any(), v.description('The template to use when sending this email.')),
    ]),
    TemplateArn: v.optional(
      v.intersect([
        AmazonResourceNameSchema,
        v.pipe(v.any(), v.description('The ARN of the template to use when sending this email.')),
      ]),
    ),
    TemplateData: v.intersect([
      TemplateDataSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of replacement values to apply to the template. This parameter is a JSON object, typically consisting of key-value pairs in which the keys correspond to replacement tags in the email template.',
        ),
      ),
    ]),
  }),
  v.description(
    'Represents a request to send a templated email using Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.',
  ),
)

export type SendTemplatedEmailRequest = v.InferOutput<typeof SendTemplatedEmailRequestSchema>

export const SetActiveReceiptRuleSetRequestSchema = v.pipe(
  v.partial(
    v.object({
      RuleSetName: v.intersect([
        ReceiptRuleSetNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the receipt rule set to make active. Setting this value to null disables all email receiving.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents a request to set a receipt rule set as the active receipt rule set. You use receipt rule sets to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  ),
)

export type SetActiveReceiptRuleSetRequest = v.InferOutput<
  typeof SetActiveReceiptRuleSetRequestSchema
>

export const SetIdentityDkimEnabledRequestSchema = v.pipe(
  v.object({
    Identity: v.intersect([
      IdentitySchema,
      v.pipe(
        v.any(),
        v.description('The identity for which DKIM signing should be enabled or disabled.'),
      ),
    ]),
    DkimEnabled: v.intersect([
      EnabledSchema,
      v.pipe(
        v.any(),
        v.description(
          'Sets whether DKIM signing is enabled for an identity. Set to <code>true</code> to enable DKIM signing for this identity; <code>false</code> to disable it. ',
        ),
      ),
    ]),
  }),
  v.description(
    'Represents a request to enable or disable Amazon SES Easy DKIM signing for an identity. For more information about setting up Easy DKIM, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Amazon SES Developer Guide</a>.',
  ),
)

export type SetIdentityDkimEnabledRequest = v.InferOutput<
  typeof SetIdentityDkimEnabledRequestSchema
>

export const SetIdentityFeedbackForwardingEnabledRequestSchema = v.pipe(
  v.object({
    Identity: v.intersect([
      IdentitySchema,
      v.pipe(
        v.any(),
        v.description(
          'The identity for which to set bounce and complaint notification forwarding. Examples: <code>user@example.com</code>, <code>example.com</code>.',
        ),
      ),
    ]),
    ForwardingEnabled: v.intersect([
      EnabledSchema,
      v.pipe(
        v.any(),
        v.description(
          'Sets whether Amazon SES will forward bounce and complaint notifications as email. <code>true</code> specifies that Amazon SES will forward bounce and complaint notifications as email, in addition to any Amazon SNS topic publishing otherwise specified. <code>false</code> specifies that Amazon SES will publish bounce and complaint notifications only through Amazon SNS. This value can only be set to <code>false</code> when Amazon SNS topics are set for both <code>Bounce</code> and <code>Complaint</code> notification types.',
        ),
      ),
    ]),
  }),
  v.description(
    'Represents a request to enable or disable whether Amazon SES forwards you bounce and complaint notifications through email. For information about email feedback forwarding, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/notifications-via-email.html">Amazon SES Developer Guide</a>.',
  ),
)

export type SetIdentityFeedbackForwardingEnabledRequest = v.InferOutput<
  typeof SetIdentityFeedbackForwardingEnabledRequestSchema
>

export const SetIdentityHeadersInNotificationsEnabledRequestSchema = v.pipe(
  v.object({
    Identity: v.intersect([
      IdentitySchema,
      v.pipe(
        v.any(),
        v.description(
          'The identity for which to enable or disable headers in notifications. Examples: <code>user@example.com</code>, <code>example.com</code>.',
        ),
      ),
    ]),
    NotificationType: v.intersect([
      NotificationTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The notification type for which to enable or disable headers in notifications. ',
        ),
      ),
    ]),
    Enabled: v.intersect([
      EnabledSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Sets whether Amazon SES includes the original email headers in Amazon SNS notifications of the specified notification type. A value of <code>true</code> specifies that Amazon SES will include headers in notifications, and a value of <code>false</code> specifies that Amazon SES will not include headers in notifications.</p> <p>This value can only be set when <code>NotificationType</code> is already set to use a particular Amazon SNS topic.</p>',
        ),
      ),
    ]),
  }),
  v.description(
    'Represents a request to set whether Amazon SES includes the original email headers in the Amazon SNS notifications of a specified type. For information about notifications, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/notifications-via-sns.html">Amazon SES Developer Guide</a>.',
  ),
)

export type SetIdentityHeadersInNotificationsEnabledRequest = v.InferOutput<
  typeof SetIdentityHeadersInNotificationsEnabledRequestSchema
>

export const SetIdentityMailFromDomainRequestSchema = v.pipe(
  v.object({
    Identity: v.intersect([
      IdentitySchema,
      v.pipe(
        v.any(),
        v.description(
          'The verified identity for which you want to enable or disable the specified custom MAIL FROM domain.',
        ),
      ),
    ]),
    MailFromDomain: v.optional(
      v.intersect([
        MailFromDomainNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The custom MAIL FROM domain that you want the verified identity to use. The MAIL FROM domain must 1) be a subdomain of the verified identity, 2) not be used in a "From" address if the MAIL FROM domain is the destination of email feedback forwarding (for more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/mail-from.html">Amazon SES Developer Guide</a>), and 3) not be used to receive emails. A value of <code>null</code> disables the custom MAIL FROM setting for the identity.',
          ),
        ),
      ]),
    ),
    BehaviorOnMXFailure: v.optional(
      v.intersect([
        BehaviorOnMXFailureSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The action that you want Amazon SES to take if it cannot successfully read the required MX record when you send an email. If you choose <code>UseDefaultValue</code>, Amazon SES will use amazonses.com (or a subdomain of that) as the MAIL FROM domain. If you choose <code>RejectMessage</code>, Amazon SES will return a <code>MailFromDomainNotVerified</code> error and not send the email.</p> <p>The action specified in <code>BehaviorOnMXFailure</code> is taken when the custom MAIL FROM domain setup is in the <code>Pending</code>, <code>Failed</code>, and <code>TemporaryFailure</code> states.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Represents a request to enable or disable the Amazon SES custom MAIL FROM domain setup for a verified identity. For information about using a custom MAIL FROM domain, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/mail-from.html">Amazon SES Developer Guide</a>.',
  ),
)

export type SetIdentityMailFromDomainRequest = v.InferOutput<
  typeof SetIdentityMailFromDomainRequestSchema
>

export const SetIdentityNotificationTopicRequestSchema = v.pipe(
  v.object({
    Identity: v.intersect([
      IdentitySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The identity (email address or domain) that you want to set the Amazon SNS topic for.</p> <important> <p>You can only specify a verified identity for this parameter.</p> </important> <p>You can specify an identity by using its name or by using its Amazon Resource Name (ARN). The following examples are all valid identities: <code>sender@example.com</code>, <code>example.com</code>, <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>.</p>',
        ),
      ),
    ]),
    NotificationType: v.intersect([
      NotificationTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of notifications that will be published to the specified Amazon SNS topic.',
        ),
      ),
    ]),
    SnsTopic: v.optional(
      v.intersect([
        NotificationTopicSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the Amazon SNS topic. If the parameter is omitted from the request or a null value is passed, <code>SnsTopic</code> is cleared and publishing is disabled.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Represents a request to specify the Amazon SNS topic to which Amazon SES will publish bounce, complaint, or delivery notifications for emails sent with that identity as the Source. For information about Amazon SES notifications, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/notifications-via-sns.html">Amazon SES Developer Guide</a>.',
  ),
)

export type SetIdentityNotificationTopicRequest = v.InferOutput<
  typeof SetIdentityNotificationTopicRequestSchema
>

export const SetReceiptRulePositionRequestSchema = v.pipe(
  v.object({
    RuleSetName: v.intersect([
      ReceiptRuleSetNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the receipt rule set that contains the receipt rule to reposition.',
        ),
      ),
    ]),
    RuleName: v.intersect([
      ReceiptRuleNameSchema,
      v.pipe(v.any(), v.description('The name of the receipt rule to reposition.')),
    ]),
    After: v.optional(
      v.intersect([
        ReceiptRuleNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the receipt rule after which to place the specified receipt rule.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Represents a request to set the position of a receipt rule in a receipt rule set. You use receipt rule sets to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  ),
)

export type SetReceiptRulePositionRequest = v.InferOutput<
  typeof SetReceiptRulePositionRequestSchema
>

export const TestRenderTemplateRequestSchema = v.object({
  TemplateName: v.intersect([
    TemplateNameSchema,
    v.pipe(v.any(), v.description('The name of the template that you want to render.')),
  ]),
  TemplateData: v.intersect([
    TemplateDataSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of replacement values to apply to the template. This parameter is a JSON object, typically consisting of key-value pairs in which the keys correspond to replacement tags in the email template.',
      ),
    ),
  ]),
})

export type TestRenderTemplateRequest = v.InferOutput<typeof TestRenderTemplateRequestSchema>

export const UpdateAccountSendingEnabledRequestSchema = v.pipe(
  v.partial(
    v.object({
      Enabled: v.intersect([
        EnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes whether email sending is enabled or disabled for your Amazon SES account in the current AWS Region.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents a request to enable or disable the email sending capabilities for your entire Amazon SES account.',
  ),
)

export type UpdateAccountSendingEnabledRequest = v.InferOutput<
  typeof UpdateAccountSendingEnabledRequestSchema
>

export const UpdateConfigurationSetEventDestinationRequestSchema = v.pipe(
  v.object({
    ConfigurationSetName: v.intersect([
      ConfigurationSetNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the configuration set that contains the event destination that you want to update.',
        ),
      ),
    ]),
    EventDestination: v.intersect([
      EventDestinationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The event destination object that you want to apply to the specified configuration set.',
        ),
      ),
    ]),
  }),
  v.description(
    'Represents a request to update the event destination of a configuration set. Configuration sets enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.',
  ),
)

export type UpdateConfigurationSetEventDestinationRequest = v.InferOutput<
  typeof UpdateConfigurationSetEventDestinationRequestSchema
>

export const UpdateConfigurationSetReputationMetricsEnabledRequestSchema = v.pipe(
  v.object({
    ConfigurationSetName: v.intersect([
      ConfigurationSetNameSchema,
      v.pipe(v.any(), v.description('The name of the configuration set that you want to update.')),
    ]),
    Enabled: v.intersect([
      EnabledSchema,
      v.pipe(
        v.any(),
        v.description(
          'Describes whether or not Amazon SES will publish reputation metrics for the configuration set, such as bounce and complaint rates, to Amazon CloudWatch.',
        ),
      ),
    ]),
  }),
  v.description(
    'Represents a request to modify the reputation metric publishing settings for a configuration set.',
  ),
)

export type UpdateConfigurationSetReputationMetricsEnabledRequest = v.InferOutput<
  typeof UpdateConfigurationSetReputationMetricsEnabledRequestSchema
>

export const UpdateConfigurationSetSendingEnabledRequestSchema = v.pipe(
  v.object({
    ConfigurationSetName: v.intersect([
      ConfigurationSetNameSchema,
      v.pipe(v.any(), v.description('The name of the configuration set that you want to update.')),
    ]),
    Enabled: v.intersect([
      EnabledSchema,
      v.pipe(
        v.any(),
        v.description(
          'Describes whether email sending is enabled or disabled for the configuration set. ',
        ),
      ),
    ]),
  }),
  v.description(
    'Represents a request to enable or disable the email sending capabilities for a specific configuration set.',
  ),
)

export type UpdateConfigurationSetSendingEnabledRequest = v.InferOutput<
  typeof UpdateConfigurationSetSendingEnabledRequestSchema
>

export const UpdateConfigurationSetTrackingOptionsRequestSchema = v.pipe(
  v.object({
    ConfigurationSetName: v.intersect([
      ConfigurationSetNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the configuration set for which you want to update the custom tracking domain.',
        ),
      ),
    ]),
    TrackingOptions: TrackingOptionsSchema,
  }),
  v.description('Represents a request to update the tracking options for a configuration set. '),
)

export type UpdateConfigurationSetTrackingOptionsRequest = v.InferOutput<
  typeof UpdateConfigurationSetTrackingOptionsRequestSchema
>

export const UpdateCustomVerificationEmailTemplateRequestSchema = v.pipe(
  v.object({
    TemplateName: v.intersect([
      TemplateNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the custom verification email template that you want to update.',
        ),
      ),
    ]),
    FromEmailAddress: v.optional(
      v.intersect([
        FromAddressSchema,
        v.pipe(
          v.any(),
          v.description('The email address that the custom verification email is sent from.'),
        ),
      ]),
    ),
    TemplateSubject: v.optional(
      v.intersect([
        SubjectSchema,
        v.pipe(v.any(), v.description('The subject line of the custom verification email.')),
      ]),
    ),
    TemplateContent: v.optional(
      v.intersect([
        TemplateContentSchema,
        v.pipe(
          v.any(),
          v.description(
            'The content of the custom verification email. The total size of the email must be less than 10 MB. The message body may contain HTML, with some limitations. For more information, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/custom-verification-emails.html#custom-verification-emails-faq">Custom Verification Email Frequently Asked Questions</a> in the <i>Amazon SES Developer Guide</i>.',
          ),
        ),
      ]),
    ),
    SuccessRedirectionURL: v.optional(
      v.intersect([
        SuccessRedirectionURLSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL that the recipient of the verification email is sent to if his or her address is successfully verified.',
          ),
        ),
      ]),
    ),
    FailureRedirectionURL: v.optional(
      v.intersect([
        FailureRedirectionURLSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL that the recipient of the verification email is sent to if his or her address is not successfully verified.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents a request to update an existing custom verification email template.'),
)

export type UpdateCustomVerificationEmailTemplateRequest = v.InferOutput<
  typeof UpdateCustomVerificationEmailTemplateRequestSchema
>

export const UpdateReceiptRuleRequestSchema = v.pipe(
  v.object({
    RuleSetName: v.intersect([
      ReceiptRuleSetNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the receipt rule set that the receipt rule belongs to.'),
      ),
    ]),
    Rule: v.intersect([
      ReceiptRuleSchema,
      v.pipe(
        v.any(),
        v.description('A data structure that contains the updated receipt rule information.'),
      ),
    ]),
  }),
  v.description(
    'Represents a request to update a receipt rule. You use receipt rules to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  ),
)

export type UpdateReceiptRuleRequest = v.InferOutput<typeof UpdateReceiptRuleRequestSchema>

export const UpdateTemplateRequestSchema = v.object({ Template: TemplateSchema })

export type UpdateTemplateRequest = v.InferOutput<typeof UpdateTemplateRequestSchema>

export const VerifyDomainDkimRequestSchema = v.pipe(
  v.object({
    Domain: v.intersect([
      DomainSchema,
      v.pipe(
        v.any(),
        v.description('The name of the domain to be verified for Easy DKIM signing.'),
      ),
    ]),
  }),
  v.description(
    'Represents a request to generate the CNAME records needed to set up Easy DKIM with Amazon SES. For more information about setting up Easy DKIM, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Amazon SES Developer Guide</a>.',
  ),
)

export type VerifyDomainDkimRequest = v.InferOutput<typeof VerifyDomainDkimRequestSchema>

export const VerifyDomainIdentityRequestSchema = v.pipe(
  v.object({
    Domain: v.intersect([
      DomainSchema,
      v.pipe(v.any(), v.description('The domain to be verified.')),
    ]),
  }),
  v.description(
    'Represents a request to begin Amazon SES domain verification and to generate the TXT records that you must publish to the DNS server of your domain to complete the verification. For information about domain verification, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-domains.html">Amazon SES Developer Guide</a>.',
  ),
)

export type VerifyDomainIdentityRequest = v.InferOutput<typeof VerifyDomainIdentityRequestSchema>

export const VerifyEmailAddressRequestSchema = v.pipe(
  v.object({
    EmailAddress: v.intersect([
      AddressSchema,
      v.pipe(v.any(), v.description('The email address to be verified.')),
    ]),
  }),
  v.description(
    'Represents a request to begin email address verification with Amazon SES. For information about email address verification, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-email-addresses.html">Amazon SES Developer Guide</a>.',
  ),
)

export type VerifyEmailAddressRequest = v.InferOutput<typeof VerifyEmailAddressRequestSchema>

export const VerifyEmailIdentityRequestSchema = v.pipe(
  v.object({
    EmailAddress: v.intersect([
      AddressSchema,
      v.pipe(v.any(), v.description('The email address to be verified.')),
    ]),
  }),
  v.description(
    'Represents a request to begin email address verification with Amazon SES. For information about email address verification, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-email-addresses.html">Amazon SES Developer Guide</a>.',
  ),
)

export type VerifyEmailIdentityRequest = v.InferOutput<typeof VerifyEmailIdentityRequestSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getActionCloneReceiptRuleSetHandler = defineHandler({
  query: v.object({
    RuleSetName: v.string(),
    OriginalRuleSetName: v.string(),
    Action: v.literal('CloneReceiptRuleSet'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionCloneReceiptRuleSetHandler = defineHandler({
  query: v.object({ Action: v.literal('CloneReceiptRuleSet'), Version: v.literal('2010-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionCreateConfigurationSetHandler = defineHandler({
  query: v.object({
    ConfigurationSet: v.pipe(
      v.object({
        Name: v.intersect([
          ConfigurationSetNameSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The name of the configuration set. The name must meet the following requirements:</p> <ul> <li> <p>Contain only letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Contain 64 characters or fewer.</p> </li> </ul>',
            ),
          ),
        ]),
      }),
      v.description(
        '<p>The name of the configuration set.</p> <p>Configuration sets let you create groups of rules that you can apply to the emails you send using Amazon SES. For more information about using configuration sets, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/using-configuration-sets.html">Using Amazon SES Configuration Sets</a> in the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/">Amazon SES Developer Guide</a>.</p>',
      ),
    ),
    Action: v.literal('CreateConfigurationSet'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionCreateConfigurationSetHandler = defineHandler({
  query: v.object({
    Action: v.literal('CreateConfigurationSet'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionCreateConfigurationSetEventDestinationHandler = defineHandler({
  query: v.object({
    ConfigurationSetName: v.string(),
    EventDestination: v.pipe(
      v.object({
        Name: v.intersect([
          EventDestinationNameSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The name of the event destination. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Contain less than 64 characters.</p> </li> </ul>',
            ),
          ),
        ]),
        Enabled: v.optional(
          v.intersect([
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.pipe(
              v.any(),
              v.description(
                'Sets whether Amazon SES publishes events to this destination when you send an email with the associated configuration set. Set to <code>true</code> to enable publishing to this destination; set to <code>false</code> to prevent publishing to this destination. The default value is <code>false</code>.',
              ),
            ),
          ]),
        ),
        MatchingEventTypes: v.intersect([
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(EventTypeSchema),
          ),
          v.pipe(
            v.any(),
            v.description('The type of email sending events to publish to the event destination.'),
          ),
        ]),
        KinesisFirehoseDestination: v.optional(
          v.intersect([
            KinesisFirehoseDestinationSchema,
            v.pipe(
              v.any(),
              v.description(
                'An object that contains the delivery stream ARN and the IAM role ARN associated with an Amazon Kinesis Firehose event destination.',
              ),
            ),
          ]),
        ),
        CloudWatchDestination: v.optional(
          v.intersect([
            v.pipe(
              v.object({
                DimensionConfigurations: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(CloudWatchDimensionConfigurationSchema),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'A list of dimensions upon which to categorize your emails when you publish email sending events to Amazon CloudWatch.',
                    ),
                  ),
                ]),
              }),
              v.description(
                '<p>Contains information associated with an Amazon CloudWatch event destination to which email sending events are published.</p> <p>Event destinations, such as Amazon CloudWatch, are associated with configuration sets, which enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p>',
              ),
            ),
            v.pipe(
              v.any(),
              v.description(
                'An object that contains the names, default values, and sources of the dimensions associated with an Amazon CloudWatch event destination.',
              ),
            ),
          ]),
        ),
        SNSDestination: v.optional(
          v.intersect([
            SNSDestinationSchema,
            v.pipe(
              v.any(),
              v.description(
                'An object that contains the topic ARN associated with an Amazon Simple Notification Service (Amazon SNS) event destination.',
              ),
            ),
          ]),
        ),
      }),
      v.description(
        '<p>Contains information about the event destination that the specified email sending events will be published to.</p> <note> <p>When you create or update an event destination, you must provide one, and only one, destination. The destination can be Amazon CloudWatch, Amazon Kinesis Firehose or Amazon Simple Notification Service (Amazon SNS).</p> </note> <p>Event destinations are associated with configuration sets, which enable you to publish email sending events to Amazon CloudWatch, Amazon Kinesis Firehose, or Amazon Simple Notification Service (Amazon SNS). For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p>',
      ),
    ),
    Action: v.literal('CreateConfigurationSetEventDestination'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionCreateConfigurationSetEventDestinationHandler = defineHandler({
  query: v.object({
    Action: v.literal('CreateConfigurationSetEventDestination'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionCreateConfigurationSetTrackingOptionsHandler = defineHandler({
  query: v.object({
    ConfigurationSetName: v.string(),
    TrackingOptions: v.pipe(
      v.partial(
        v.object({
          CustomRedirectDomain: v.intersect([
            CustomRedirectDomainSchema,
            v.pipe(
              v.any(),
              v.description(
                'The custom subdomain that will be used to redirect email recipients to the Amazon SES event tracking domain.',
              ),
            ),
          ]),
        }),
      ),
      v.description(
        '<p>A domain that is used to redirect email recipients to an Amazon SES-operated domain. This domain captures open and click events generated by Amazon SES emails.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/configure-custom-open-click-domains.html">Configuring Custom Domains to Handle Open and Click Tracking</a> in the <i>Amazon SES Developer Guide</i>.</p>',
      ),
    ),
    Action: v.literal('CreateConfigurationSetTrackingOptions'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionCreateConfigurationSetTrackingOptionsHandler = defineHandler({
  query: v.object({
    Action: v.literal('CreateConfigurationSetTrackingOptions'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionCreateCustomVerificationEmailTemplateHandler = defineHandler({
  query: v.object({
    TemplateName: v.string(),
    FromEmailAddress: v.string(),
    TemplateSubject: v.string(),
    TemplateContent: v.string(),
    SuccessRedirectionURL: v.string(),
    FailureRedirectionURL: v.string(),
    Action: v.literal('CreateCustomVerificationEmailTemplate'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionCreateCustomVerificationEmailTemplateHandler = defineHandler({
  query: v.object({
    Action: v.literal('CreateCustomVerificationEmailTemplate'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionCreateReceiptFilterHandler = defineHandler({
  query: v.object({
    Filter: v.pipe(
      v.object({
        Name: v.intersect([
          ReceiptFilterNameSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The name of the IP address filter. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Start and end with a letter or number.</p> </li> <li> <p>Contain less than 64 characters.</p> </li> </ul>',
            ),
          ),
        ]),
        IpFilter: v.intersect([
          ReceiptIpFilterSchema,
          v.pipe(
            v.any(),
            v.description(
              'A structure that provides the IP addresses to block or allow, and whether to block or allow incoming mail from them.',
            ),
          ),
        ]),
      }),
      v.description(
        '<p>A receipt IP address filter enables you to specify whether to accept or reject mail originating from an IP address or range of IP addresses.</p> <p>For information about setting up IP address filters, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-ip-filters.html">Amazon SES Developer Guide</a>.</p>',
      ),
    ),
    Action: v.literal('CreateReceiptFilter'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionCreateReceiptFilterHandler = defineHandler({
  query: v.object({ Action: v.literal('CreateReceiptFilter'), Version: v.literal('2010-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionCreateReceiptRuleHandler = defineHandler({
  query: v.object({
    RuleSetName: v.string(),
    After: v.optional(v.string()),
    Rule: v.pipe(
      v.object({
        Name: v.intersect([
          ReceiptRuleNameSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The name of the receipt rule. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Start and end with a letter or number.</p> </li> <li> <p>Contain less than 64 characters.</p> </li> </ul>',
            ),
          ),
        ]),
        Enabled: v.optional(
          v.intersect([
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.pipe(
              v.any(),
              v.description(
                'If <code>true</code>, the receipt rule is active. The default value is <code>false</code>.',
              ),
            ),
          ]),
        ),
        TlsPolicy: v.optional(
          v.intersect([
            TlsPolicySchema,
            v.pipe(
              v.any(),
              v.description(
                'Specifies whether Amazon SES should require that incoming email is delivered over a connection encrypted with Transport Layer Security (TLS). If this parameter is set to <code>Require</code>, Amazon SES will bounce emails that are not received over TLS. The default is <code>Optional</code>.',
              ),
            ),
          ]),
        ),
        Recipients: v.optional(
          v.intersect([
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(RecipientSchema),
            ),
            v.pipe(
              v.any(),
              v.description(
                'The recipient domains and email addresses that the receipt rule applies to. If this field is not specified, this rule will match all recipients under all verified domains.',
              ),
            ),
          ]),
        ),
        Actions: v.optional(
          v.intersect([
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(ReceiptActionSchema),
            ),
            v.pipe(
              v.any(),
              v.description(
                'An ordered list of actions to perform on messages that match at least one of the recipient email addresses or domains specified in the receipt rule.',
              ),
            ),
          ]),
        ),
        ScanEnabled: v.optional(
          v.intersect([
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.pipe(
              v.any(),
              v.description(
                'If <code>true</code>, then messages that this receipt rule applies to are scanned for spam and viruses. The default value is <code>false</code>.',
              ),
            ),
          ]),
        ),
      }),
      v.description(
        '<p>Receipt rules enable you to specify which actions Amazon SES should take when it receives mail on behalf of one or more email addresses or domains that you own.</p> <p>Each receipt rule defines a set of email addresses or domains that it applies to. If the email addresses or domains match at least one recipient address of the message, Amazon SES executes all of the receipt rule\'s actions on the message.</p> <p>For information about setting up receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-receipt-rules.html">Amazon SES Developer Guide</a>.</p>',
      ),
    ),
    Action: v.literal('CreateReceiptRule'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionCreateReceiptRuleHandler = defineHandler({
  query: v.object({ Action: v.literal('CreateReceiptRule'), Version: v.literal('2010-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionCreateReceiptRuleSetHandler = defineHandler({
  query: v.object({
    RuleSetName: v.string(),
    Action: v.literal('CreateReceiptRuleSet'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionCreateReceiptRuleSetHandler = defineHandler({
  query: v.object({ Action: v.literal('CreateReceiptRuleSet'), Version: v.literal('2010-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionCreateTemplateHandler = defineHandler({
  query: v.object({
    Template: v.pipe(
      v.object({
        TemplateName: v.intersect([
          TemplateNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
            ),
          ),
        ]),
        SubjectPart: v.optional(
          v.intersect([
            SubjectPartSchema,
            v.pipe(v.any(), v.description('The subject line of the email.')),
          ]),
        ),
        TextPart: v.optional(
          v.intersect([
            TextPartSchema,
            v.pipe(
              v.any(),
              v.description(
                'The email body that will be visible to recipients whose email clients do not display HTML.',
              ),
            ),
          ]),
        ),
        HtmlPart: v.optional(
          v.intersect([
            HtmlPartSchema,
            v.pipe(v.any(), v.description('The HTML body of the email.')),
          ]),
        ),
      }),
      v.description(
        'The content of the email, composed of a subject line, an HTML part, and a text-only part.',
      ),
    ),
    Action: v.literal('CreateTemplate'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionCreateTemplateHandler = defineHandler({
  query: v.object({ Action: v.literal('CreateTemplate'), Version: v.literal('2010-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteConfigurationSetHandler = defineHandler({
  query: v.object({
    ConfigurationSetName: v.string(),
    Action: v.literal('DeleteConfigurationSet'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteConfigurationSetHandler = defineHandler({
  query: v.object({
    Action: v.literal('DeleteConfigurationSet'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteConfigurationSetEventDestinationHandler = defineHandler({
  query: v.object({
    ConfigurationSetName: v.string(),
    EventDestinationName: v.string(),
    Action: v.literal('DeleteConfigurationSetEventDestination'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteConfigurationSetEventDestinationHandler = defineHandler({
  query: v.object({
    Action: v.literal('DeleteConfigurationSetEventDestination'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteConfigurationSetTrackingOptionsHandler = defineHandler({
  query: v.object({
    ConfigurationSetName: v.string(),
    Action: v.literal('DeleteConfigurationSetTrackingOptions'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteConfigurationSetTrackingOptionsHandler = defineHandler({
  query: v.object({
    Action: v.literal('DeleteConfigurationSetTrackingOptions'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteCustomVerificationEmailTemplateHandler = defineHandler({
  query: v.object({
    TemplateName: v.string(),
    Action: v.literal('DeleteCustomVerificationEmailTemplate'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteCustomVerificationEmailTemplateHandler = defineHandler({
  query: v.object({
    Action: v.literal('DeleteCustomVerificationEmailTemplate'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteIdentityHandler = defineHandler({
  query: v.object({
    Identity: v.string(),
    Action: v.literal('DeleteIdentity'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteIdentityHandler = defineHandler({
  query: v.object({ Action: v.literal('DeleteIdentity'), Version: v.literal('2010-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteIdentityPolicyHandler = defineHandler({
  query: v.object({
    Identity: v.string(),
    PolicyName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    Action: v.literal('DeleteIdentityPolicy'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteIdentityPolicyHandler = defineHandler({
  query: v.object({ Action: v.literal('DeleteIdentityPolicy'), Version: v.literal('2010-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteReceiptFilterHandler = defineHandler({
  query: v.object({
    FilterName: v.string(),
    Action: v.literal('DeleteReceiptFilter'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteReceiptFilterHandler = defineHandler({
  query: v.object({ Action: v.literal('DeleteReceiptFilter'), Version: v.literal('2010-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteReceiptRuleHandler = defineHandler({
  query: v.object({
    RuleSetName: v.string(),
    RuleName: v.string(),
    Action: v.literal('DeleteReceiptRule'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteReceiptRuleHandler = defineHandler({
  query: v.object({ Action: v.literal('DeleteReceiptRule'), Version: v.literal('2010-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteReceiptRuleSetHandler = defineHandler({
  query: v.object({
    RuleSetName: v.string(),
    Action: v.literal('DeleteReceiptRuleSet'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteReceiptRuleSetHandler = defineHandler({
  query: v.object({ Action: v.literal('DeleteReceiptRuleSet'), Version: v.literal('2010-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteTemplateHandler = defineHandler({
  query: v.object({
    TemplateName: v.string(),
    Action: v.literal('DeleteTemplate'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteTemplateHandler = defineHandler({
  query: v.object({ Action: v.literal('DeleteTemplate'), Version: v.literal('2010-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteVerifiedEmailAddressHandler = defineHandler({
  query: v.object({
    EmailAddress: v.string(),
    Action: v.literal('DeleteVerifiedEmailAddress'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteVerifiedEmailAddressHandler = defineHandler({
  query: v.object({
    Action: v.literal('DeleteVerifiedEmailAddress'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeActiveReceiptRuleSetHandler = defineHandler({
  query: v.object({
    Action: v.literal('DescribeActiveReceiptRuleSet'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeActiveReceiptRuleSetHandler = defineHandler({
  query: v.object({
    Action: v.literal('DescribeActiveReceiptRuleSet'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeConfigurationSetHandler = defineHandler({
  query: v.object({
    ConfigurationSetName: v.string(),
    ConfigurationSetAttributeNames: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ConfigurationSetAttributeSchema),
      ),
    ),
    Action: v.literal('DescribeConfigurationSet'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeConfigurationSetHandler = defineHandler({
  query: v.object({
    Action: v.literal('DescribeConfigurationSet'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeReceiptRuleHandler = defineHandler({
  query: v.object({
    RuleSetName: v.string(),
    RuleName: v.string(),
    Action: v.literal('DescribeReceiptRule'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeReceiptRuleHandler = defineHandler({
  query: v.object({ Action: v.literal('DescribeReceiptRule'), Version: v.literal('2010-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeReceiptRuleSetHandler = defineHandler({
  query: v.object({
    RuleSetName: v.string(),
    Action: v.literal('DescribeReceiptRuleSet'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeReceiptRuleSetHandler = defineHandler({
  query: v.object({
    Action: v.literal('DescribeReceiptRuleSet'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionGetAccountSendingEnabledHandler = defineHandler({
  query: v.object({
    Action: v.literal('GetAccountSendingEnabled'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionGetAccountSendingEnabledHandler = defineHandler({
  query: v.object({
    Action: v.literal('GetAccountSendingEnabled'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionGetCustomVerificationEmailTemplateHandler = defineHandler({
  query: v.object({
    TemplateName: v.string(),
    Action: v.literal('GetCustomVerificationEmailTemplate'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionGetCustomVerificationEmailTemplateHandler = defineHandler({
  query: v.object({
    Action: v.literal('GetCustomVerificationEmailTemplate'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionGetIdentityDkimAttributesHandler = defineHandler({
  query: v.object({
    Identities: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(IdentitySchema),
    ),
    Action: v.literal('GetIdentityDkimAttributes'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionGetIdentityDkimAttributesHandler = defineHandler({
  query: v.object({
    Action: v.literal('GetIdentityDkimAttributes'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionGetIdentityMailFromDomainAttributesHandler = defineHandler({
  query: v.object({
    Identities: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(IdentitySchema),
    ),
    Action: v.literal('GetIdentityMailFromDomainAttributes'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionGetIdentityMailFromDomainAttributesHandler = defineHandler({
  query: v.object({
    Action: v.literal('GetIdentityMailFromDomainAttributes'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionGetIdentityNotificationAttributesHandler = defineHandler({
  query: v.object({
    Identities: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(IdentitySchema),
    ),
    Action: v.literal('GetIdentityNotificationAttributes'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionGetIdentityNotificationAttributesHandler = defineHandler({
  query: v.object({
    Action: v.literal('GetIdentityNotificationAttributes'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionGetIdentityPoliciesHandler = defineHandler({
  query: v.object({
    Identity: v.string(),
    PolicyNames: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(PolicyNameSchema),
    ),
    Action: v.literal('GetIdentityPolicies'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionGetIdentityPoliciesHandler = defineHandler({
  query: v.object({ Action: v.literal('GetIdentityPolicies'), Version: v.literal('2010-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionGetIdentityVerificationAttributesHandler = defineHandler({
  query: v.object({
    Identities: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(IdentitySchema),
    ),
    Action: v.literal('GetIdentityVerificationAttributes'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionGetIdentityVerificationAttributesHandler = defineHandler({
  query: v.object({
    Action: v.literal('GetIdentityVerificationAttributes'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionGetSendQuotaHandler = defineHandler({
  query: v.object({ Action: v.literal('GetSendQuota'), Version: v.literal('2010-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionGetSendQuotaHandler = defineHandler({
  query: v.object({ Action: v.literal('GetSendQuota'), Version: v.literal('2010-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionGetSendStatisticsHandler = defineHandler({
  query: v.object({ Action: v.literal('GetSendStatistics'), Version: v.literal('2010-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionGetSendStatisticsHandler = defineHandler({
  query: v.object({ Action: v.literal('GetSendStatistics'), Version: v.literal('2010-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionGetTemplateHandler = defineHandler({
  query: v.object({
    TemplateName: v.string(),
    Action: v.literal('GetTemplate'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionGetTemplateHandler = defineHandler({
  query: v.object({ Action: v.literal('GetTemplate'), Version: v.literal('2010-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListConfigurationSetsHandler = defineHandler({
  query: v.object({
    NextToken: v.optional(v.string()),
    MaxItems: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    Action: v.literal('ListConfigurationSets'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListConfigurationSetsHandler = defineHandler({
  query: v.object({ Action: v.literal('ListConfigurationSets'), Version: v.literal('2010-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListCustomVerificationEmailTemplatesHandler = defineHandler({
  query: v.object({
    NextToken: v.optional(v.string()),
    MaxResults: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(50),
      ),
    ),
    Action: v.literal('ListCustomVerificationEmailTemplates'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListCustomVerificationEmailTemplatesHandler = defineHandler({
  query: v.object({
    MaxResults: v.optional(v.string()),
    NextToken: v.optional(v.string()),
    Action: v.literal('ListCustomVerificationEmailTemplates'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListIdentitiesHandler = defineHandler({
  query: v.object({
    IdentityType: v.optional(v.picklist(['EmailAddress', 'Domain'])),
    NextToken: v.optional(v.string()),
    MaxItems: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    Action: v.literal('ListIdentities'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListIdentitiesHandler = defineHandler({
  query: v.object({
    MaxItems: v.optional(v.string()),
    NextToken: v.optional(v.string()),
    Action: v.literal('ListIdentities'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListIdentityPoliciesHandler = defineHandler({
  query: v.object({
    Identity: v.string(),
    Action: v.literal('ListIdentityPolicies'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListIdentityPoliciesHandler = defineHandler({
  query: v.object({ Action: v.literal('ListIdentityPolicies'), Version: v.literal('2010-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListReceiptFiltersHandler = defineHandler({
  query: v.object({ Action: v.literal('ListReceiptFilters'), Version: v.literal('2010-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListReceiptFiltersHandler = defineHandler({
  query: v.object({ Action: v.literal('ListReceiptFilters'), Version: v.literal('2010-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListReceiptRuleSetsHandler = defineHandler({
  query: v.object({
    NextToken: v.optional(v.string()),
    Action: v.literal('ListReceiptRuleSets'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListReceiptRuleSetsHandler = defineHandler({
  query: v.object({ Action: v.literal('ListReceiptRuleSets'), Version: v.literal('2010-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListTemplatesHandler = defineHandler({
  query: v.object({
    NextToken: v.optional(v.string()),
    MaxItems: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    Action: v.literal('ListTemplates'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListTemplatesHandler = defineHandler({
  query: v.object({ Action: v.literal('ListTemplates'), Version: v.literal('2010-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListVerifiedEmailAddressesHandler = defineHandler({
  query: v.object({
    Action: v.literal('ListVerifiedEmailAddresses'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListVerifiedEmailAddressesHandler = defineHandler({
  query: v.object({
    Action: v.literal('ListVerifiedEmailAddresses'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionPutConfigurationSetDeliveryOptionsHandler = defineHandler({
  query: v.object({
    ConfigurationSetName: v.string(),
    DeliveryOptions: v.optional(
      v.pipe(
        v.partial(
          v.object({
            TlsPolicy: v.intersect([
              TlsPolicySchema,
              v.pipe(
                v.any(),
                v.description(
                  "Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS). If the value is <code>Require</code>, messages are only delivered if a TLS connection can be established. If the value is <code>Optional</code>, messages can be delivered in plain text if a TLS connection can't be established.",
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS).',
        ),
      ),
    ),
    Action: v.literal('PutConfigurationSetDeliveryOptions'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionPutConfigurationSetDeliveryOptionsHandler = defineHandler({
  query: v.object({
    Action: v.literal('PutConfigurationSetDeliveryOptions'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionPutIdentityPolicyHandler = defineHandler({
  query: v.object({
    Identity: v.string(),
    PolicyName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    Policy: v.pipe(v.string(), v.minCodePoints(1)),
    Action: v.literal('PutIdentityPolicy'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionPutIdentityPolicyHandler = defineHandler({
  query: v.object({ Action: v.literal('PutIdentityPolicy'), Version: v.literal('2010-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionReorderReceiptRuleSetHandler = defineHandler({
  query: v.object({
    RuleSetName: v.string(),
    RuleNames: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(ReceiptRuleNameSchema),
    ),
    Action: v.literal('ReorderReceiptRuleSet'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionReorderReceiptRuleSetHandler = defineHandler({
  query: v.object({ Action: v.literal('ReorderReceiptRuleSet'), Version: v.literal('2010-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionSendBounceHandler = defineHandler({
  query: v.object({
    OriginalMessageId: v.string(),
    BounceSender: v.string(),
    Explanation: v.optional(v.string()),
    MessageDsn: v.optional(
      v.pipe(
        v.object({
          ReportingMta: v.intersect([
            ReportingMtaSchema,
            v.pipe(
              v.any(),
              v.description(
                'The reporting MTA that attempted to deliver the message, formatted as specified in <a href="https://tools.ietf.org/html/rfc3464">RFC 3464</a> (<code>mta-name-type; mta-name</code>). The default value is <code>dns; inbound-smtp.[region].amazonaws.com</code>.',
              ),
            ),
          ]),
          ArrivalDate: v.optional(
            v.intersect([
              ArrivalDateSchema,
              v.pipe(
                v.any(),
                v.description(
                  'When the message was received by the reporting mail transfer agent (MTA), in <a href="https://www.ietf.org/rfc/rfc0822.txt">RFC 822</a> date-time format.',
                ),
              ),
            ]),
          ),
          ExtensionFields: v.optional(
            v.intersect([
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(ExtensionFieldSchema),
              ),
              v.pipe(v.any(), v.description('Additional X-headers to include in the DSN.')),
            ]),
          ),
        }),
        v.description(
          '<p>Message-related information to include in the Delivery Status Notification (DSN) when an email that Amazon SES receives on your behalf bounces.</p> <p>For information about receiving email through Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email.html">Amazon SES Developer Guide</a>.</p>',
        ),
      ),
    ),
    BouncedRecipientInfoList: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.pipe(
          v.object({
            Recipient: v.intersect([
              AddressSchema,
              v.pipe(
                v.any(),
                v.description('The email address of the recipient of the bounced email.'),
              ),
            ]),
            RecipientArn: v.optional(
              v.intersect([
                AmazonResourceNameSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to receive email for the recipient of the bounced email. For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.',
                  ),
                ),
              ]),
            ),
            BounceType: v.optional(
              v.intersect([
                BounceTypeSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The reason for the bounce. You must provide either this parameter or <code>RecipientDsnFields</code>.',
                  ),
                ),
              ]),
            ),
            RecipientDsnFields: v.optional(
              v.intersect([
                v.pipe(
                  v.object({
                    FinalRecipient: v.optional(
                      v.intersect([
                        AddressSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            '<p>The email address that the message was ultimately delivered to. This corresponds to the <code>Final-Recipient</code> in the DSN. If not specified, <code>FinalRecipient</code> will be set to the <code>Recipient</code> specified in the <code>BouncedRecipientInfo</code> structure. Either <code>FinalRecipient</code> or the recipient in <code>BouncedRecipientInfo</code> must be a recipient of the original bounced message.</p> <note> <p>Do not prepend the <code>FinalRecipient</code> email address with <code>rfc 822;</code>, as described in <a href="https://tools.ietf.org/html/rfc3798">RFC 3798</a>.</p> </note>',
                          ),
                        ),
                      ]),
                    ),
                    Action: v.intersect([
                      DsnActionSchema,
                      v.pipe(
                        v.any(),
                        v.description(
                          'The action performed by the reporting mail transfer agent (MTA) as a result of its attempt to deliver the message to the recipient address. This is required by <a href="https://tools.ietf.org/html/rfc3464">RFC 3464</a>.',
                        ),
                      ),
                    ]),
                    RemoteMta: v.optional(
                      v.intersect([
                        RemoteMtaSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            'The MTA to which the remote MTA attempted to deliver the message, formatted as specified in <a href="https://tools.ietf.org/html/rfc3464">RFC 3464</a> (<code>mta-name-type; mta-name</code>). This parameter typically applies only to propagating synchronous bounces.',
                          ),
                        ),
                      ]),
                    ),
                    Status: v.intersect([
                      DsnStatusSchema,
                      v.pipe(
                        v.any(),
                        v.description(
                          'The status code that indicates what went wrong. This is required by <a href="https://tools.ietf.org/html/rfc3464">RFC 3464</a>.',
                        ),
                      ),
                    ]),
                    DiagnosticCode: v.optional(
                      v.intersect([
                        DiagnosticCodeSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            'An extended explanation of what went wrong; this is usually an SMTP response. See <a href="https://tools.ietf.org/html/rfc3463">RFC 3463</a> for the correct formatting of this parameter.',
                          ),
                        ),
                      ]),
                    ),
                    LastAttemptDate: v.optional(
                      v.intersect([
                        LastAttemptDateSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            'The time the final delivery attempt was made, in <a href="https://www.ietf.org/rfc/rfc0822.txt">RFC 822</a> date-time format.',
                          ),
                        ),
                      ]),
                    ),
                    ExtensionFields: v.optional(
                      v.intersect([
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(ExtensionFieldSchema),
                        ),
                        v.pipe(
                          v.any(),
                          v.description('Additional X-headers to include in the DSN.'),
                        ),
                      ]),
                    ),
                  }),
                  v.description(
                    '<p>Recipient-related information to include in the Delivery Status Notification (DSN) when an email that Amazon SES receives on your behalf bounces.</p> <p>For information about receiving email through Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email.html">Amazon SES Developer Guide</a>.</p>',
                  ),
                ),
                v.pipe(
                  v.any(),
                  v.description(
                    'Recipient-related DSN fields, most of which would normally be filled in automatically when provided with a <code>BounceType</code>. You must provide either this parameter or <code>BounceType</code>.',
                  ),
                ),
              ]),
            ),
          }),
          v.description(
            '<p>Recipient-related information to include in the Delivery Status Notification (DSN) when an email that Amazon SES receives on your behalf bounces.</p> <p>For information about receiving email through Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email.html">Amazon SES Developer Guide</a>.</p>',
          ),
        ),
      ),
    ),
    BounceSenderArn: v.optional(v.string()),
    Action: v.literal('SendBounce'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionSendBounceHandler = defineHandler({
  query: v.object({ Action: v.literal('SendBounce'), Version: v.literal('2010-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionSendBulkTemplatedEmailHandler = defineHandler({
  query: v.object({
    Source: v.string(),
    SourceArn: v.optional(v.string()),
    ReplyToAddresses: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(AddressSchema),
      ),
    ),
    ReturnPath: v.optional(v.string()),
    ReturnPathArn: v.optional(v.string()),
    ConfigurationSetName: v.optional(v.string()),
    DefaultTags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(MessageTagSchema),
      ),
    ),
    Template: v.string(),
    TemplateArn: v.optional(v.string()),
    DefaultTemplateData: v.optional(v.pipe(v.string(), v.maxCodePoints(262144))),
    Destinations: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.pipe(
          v.object({
            Destination: v.pipe(
              v.partial(
                v.object({
                  ToAddresses: v.intersect([
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(AddressSchema),
                    ),
                    v.pipe(
                      v.any(),
                      v.description('The recipients to place on the To: line of the message.'),
                    ),
                  ]),
                  CcAddresses: v.intersect([
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(AddressSchema),
                    ),
                    v.pipe(
                      v.any(),
                      v.description('The recipients to place on the CC: line of the message.'),
                    ),
                  ]),
                  BccAddresses: v.intersect([
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(AddressSchema),
                    ),
                    v.pipe(
                      v.any(),
                      v.description('The recipients to place on the BCC: line of the message.'),
                    ),
                  ]),
                }),
              ),
              v.description(
                '<p>Represents the destination of the message, consisting of To:, CC:, and BCC: fields.</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in <a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the <i>local part</i> of a destination email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the <i>domain part</i> of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>.</p> </note>',
              ),
            ),
            ReplacementTags: v.optional(
              v.intersect([
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MessageTagSchema),
                ),
                v.pipe(
                  v.any(),
                  v.description(
                    'A list of tags, in the form of name/value pairs, to apply to an email that you send using <code>SendBulkTemplatedEmail</code>. Tags correspond to characteristics of the email that you define, so that you can publish email sending events.',
                  ),
                ),
              ]),
            ),
            ReplacementTemplateData: v.optional(
              v.intersect([
                TemplateDataSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A list of replacement values to apply to the template. This parameter is a JSON object, typically consisting of key-value pairs in which the keys correspond to replacement tags in the email template.',
                  ),
                ),
              ]),
            ),
          }),
          v.description(
            'An array that contains one or more Destinations, as well as the tags and replacement data associated with each of those Destinations.',
          ),
        ),
      ),
    ),
    Action: v.literal('SendBulkTemplatedEmail'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionSendBulkTemplatedEmailHandler = defineHandler({
  query: v.object({
    Action: v.literal('SendBulkTemplatedEmail'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionSendCustomVerificationEmailHandler = defineHandler({
  query: v.object({
    EmailAddress: v.string(),
    TemplateName: v.string(),
    ConfigurationSetName: v.optional(v.string()),
    Action: v.literal('SendCustomVerificationEmail'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionSendCustomVerificationEmailHandler = defineHandler({
  query: v.object({
    Action: v.literal('SendCustomVerificationEmail'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionSendEmailHandler = defineHandler({
  query: v.object({
    Source: v.string(),
    Destination: v.pipe(
      v.partial(
        v.object({
          ToAddresses: v.intersect([
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(AddressSchema),
            ),
            v.pipe(
              v.any(),
              v.description('The recipients to place on the To: line of the message.'),
            ),
          ]),
          CcAddresses: v.intersect([
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(AddressSchema),
            ),
            v.pipe(
              v.any(),
              v.description('The recipients to place on the CC: line of the message.'),
            ),
          ]),
          BccAddresses: v.intersect([
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(AddressSchema),
            ),
            v.pipe(
              v.any(),
              v.description('The recipients to place on the BCC: line of the message.'),
            ),
          ]),
        }),
      ),
      v.description(
        '<p>Represents the destination of the message, consisting of To:, CC:, and BCC: fields.</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in <a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the <i>local part</i> of a destination email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the <i>domain part</i> of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>.</p> </note>',
      ),
    ),
    Message: v.pipe(
      v.object({
        Subject: v.intersect([
          ContentSchema,
          v.pipe(
            v.any(),
            v.description(
              "The subject of the message: A short summary of the content, which will appear in the recipient's inbox.",
            ),
          ),
        ]),
        Body: v.intersect([BodySchema, v.pipe(v.any(), v.description('The message body.'))]),
      }),
      v.description('Represents the message to be sent, composed of a subject and a body.'),
    ),
    ReplyToAddresses: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(AddressSchema),
      ),
    ),
    ReturnPath: v.optional(v.string()),
    SourceArn: v.optional(v.string()),
    ReturnPathArn: v.optional(v.string()),
    Tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(MessageTagSchema),
      ),
    ),
    ConfigurationSetName: v.optional(v.string()),
    Action: v.literal('SendEmail'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionSendEmailHandler = defineHandler({
  query: v.object({ Action: v.literal('SendEmail'), Version: v.literal('2010-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionSendRawEmailHandler = defineHandler({
  query: v.object({
    Source: v.optional(v.string()),
    Destinations: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(AddressSchema),
      ),
    ),
    RawMessage: v.pipe(
      v.object({
        Data: v.intersect([
          RawMessageDataSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The raw data of the message. This data needs to base64-encoded if you are accessing Amazon SES directly through the HTTPS interface. If you are accessing Amazon SES using an AWS SDK, the SDK takes care of the base 64-encoding for you. In all cases, the client must ensure that the message format complies with Internet email standards regarding email header fields, MIME types, and MIME encoding.</p> <p>The To:, CC:, and BCC: headers in the raw message can contain a group list.</p> <p>If you are using <code>SendRawEmail</code> with sending authorization, you can include X-headers in the raw message to specify the "Source," "From," and "Return-Path" addresses. For more information, see the documentation for <code>SendRawEmail</code>. </p> <important> <p>Do not include these X-headers in the DKIM signature, because they are removed by Amazon SES before sending the email.</p> </important> <p>For more information, go to the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-email-raw.html">Amazon SES Developer Guide</a>.</p>',
            ),
          ),
        ]),
      }),
      v.description('Represents the raw data of the message.'),
    ),
    FromArn: v.optional(v.string()),
    SourceArn: v.optional(v.string()),
    ReturnPathArn: v.optional(v.string()),
    Tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(MessageTagSchema),
      ),
    ),
    ConfigurationSetName: v.optional(v.string()),
    Action: v.literal('SendRawEmail'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionSendRawEmailHandler = defineHandler({
  query: v.object({ Action: v.literal('SendRawEmail'), Version: v.literal('2010-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionSendTemplatedEmailHandler = defineHandler({
  query: v.object({
    Source: v.string(),
    Destination: v.pipe(
      v.partial(
        v.object({
          ToAddresses: v.intersect([
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(AddressSchema),
            ),
            v.pipe(
              v.any(),
              v.description('The recipients to place on the To: line of the message.'),
            ),
          ]),
          CcAddresses: v.intersect([
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(AddressSchema),
            ),
            v.pipe(
              v.any(),
              v.description('The recipients to place on the CC: line of the message.'),
            ),
          ]),
          BccAddresses: v.intersect([
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(AddressSchema),
            ),
            v.pipe(
              v.any(),
              v.description('The recipients to place on the BCC: line of the message.'),
            ),
          ]),
        }),
      ),
      v.description(
        '<p>Represents the destination of the message, consisting of To:, CC:, and BCC: fields.</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in <a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the <i>local part</i> of a destination email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the <i>domain part</i> of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>.</p> </note>',
      ),
    ),
    ReplyToAddresses: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(AddressSchema),
      ),
    ),
    ReturnPath: v.optional(v.string()),
    SourceArn: v.optional(v.string()),
    ReturnPathArn: v.optional(v.string()),
    Tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(MessageTagSchema),
      ),
    ),
    ConfigurationSetName: v.optional(v.string()),
    Template: v.string(),
    TemplateArn: v.optional(v.string()),
    TemplateData: v.pipe(v.string(), v.maxCodePoints(262144)),
    Action: v.literal('SendTemplatedEmail'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionSendTemplatedEmailHandler = defineHandler({
  query: v.object({ Action: v.literal('SendTemplatedEmail'), Version: v.literal('2010-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionSetActiveReceiptRuleSetHandler = defineHandler({
  query: v.object({
    RuleSetName: v.optional(v.string()),
    Action: v.literal('SetActiveReceiptRuleSet'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionSetActiveReceiptRuleSetHandler = defineHandler({
  query: v.object({
    Action: v.literal('SetActiveReceiptRuleSet'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionSetIdentityDkimEnabledHandler = defineHandler({
  query: v.object({
    Identity: v.string(),
    DkimEnabled: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    Action: v.literal('SetIdentityDkimEnabled'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionSetIdentityDkimEnabledHandler = defineHandler({
  query: v.object({
    Action: v.literal('SetIdentityDkimEnabled'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionSetIdentityFeedbackForwardingEnabledHandler = defineHandler({
  query: v.object({
    Identity: v.string(),
    ForwardingEnabled: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    Action: v.literal('SetIdentityFeedbackForwardingEnabled'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionSetIdentityFeedbackForwardingEnabledHandler = defineHandler({
  query: v.object({
    Action: v.literal('SetIdentityFeedbackForwardingEnabled'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionSetIdentityHeadersInNotificationsEnabledHandler = defineHandler({
  query: v.object({
    Identity: v.string(),
    NotificationType: v.picklist(['Bounce', 'Complaint', 'Delivery']),
    Enabled: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    Action: v.literal('SetIdentityHeadersInNotificationsEnabled'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionSetIdentityHeadersInNotificationsEnabledHandler = defineHandler({
  query: v.object({
    Action: v.literal('SetIdentityHeadersInNotificationsEnabled'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionSetIdentityMailFromDomainHandler = defineHandler({
  query: v.object({
    Identity: v.string(),
    MailFromDomain: v.optional(v.string()),
    BehaviorOnMXFailure: v.optional(v.picklist(['UseDefaultValue', 'RejectMessage'])),
    Action: v.literal('SetIdentityMailFromDomain'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionSetIdentityMailFromDomainHandler = defineHandler({
  query: v.object({
    Action: v.literal('SetIdentityMailFromDomain'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionSetIdentityNotificationTopicHandler = defineHandler({
  query: v.object({
    Identity: v.string(),
    NotificationType: v.picklist(['Bounce', 'Complaint', 'Delivery']),
    SnsTopic: v.optional(v.string()),
    Action: v.literal('SetIdentityNotificationTopic'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionSetIdentityNotificationTopicHandler = defineHandler({
  query: v.object({
    Action: v.literal('SetIdentityNotificationTopic'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionSetReceiptRulePositionHandler = defineHandler({
  query: v.object({
    RuleSetName: v.string(),
    RuleName: v.string(),
    After: v.optional(v.string()),
    Action: v.literal('SetReceiptRulePosition'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionSetReceiptRulePositionHandler = defineHandler({
  query: v.object({
    Action: v.literal('SetReceiptRulePosition'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionTestRenderTemplateHandler = defineHandler({
  query: v.object({
    TemplateName: v.string(),
    TemplateData: v.pipe(v.string(), v.maxCodePoints(262144)),
    Action: v.literal('TestRenderTemplate'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionTestRenderTemplateHandler = defineHandler({
  query: v.object({ Action: v.literal('TestRenderTemplate'), Version: v.literal('2010-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionUpdateAccountSendingEnabledHandler = defineHandler({
  query: v.object({
    Enabled: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    Action: v.literal('UpdateAccountSendingEnabled'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionUpdateAccountSendingEnabledHandler = defineHandler({
  query: v.object({
    Action: v.literal('UpdateAccountSendingEnabled'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionUpdateConfigurationSetEventDestinationHandler = defineHandler({
  query: v.object({
    ConfigurationSetName: v.string(),
    EventDestination: v.pipe(
      v.object({
        Name: v.intersect([
          EventDestinationNameSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The name of the event destination. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Contain less than 64 characters.</p> </li> </ul>',
            ),
          ),
        ]),
        Enabled: v.optional(
          v.intersect([
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.pipe(
              v.any(),
              v.description(
                'Sets whether Amazon SES publishes events to this destination when you send an email with the associated configuration set. Set to <code>true</code> to enable publishing to this destination; set to <code>false</code> to prevent publishing to this destination. The default value is <code>false</code>.',
              ),
            ),
          ]),
        ),
        MatchingEventTypes: v.intersect([
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(EventTypeSchema),
          ),
          v.pipe(
            v.any(),
            v.description('The type of email sending events to publish to the event destination.'),
          ),
        ]),
        KinesisFirehoseDestination: v.optional(
          v.intersect([
            KinesisFirehoseDestinationSchema,
            v.pipe(
              v.any(),
              v.description(
                'An object that contains the delivery stream ARN and the IAM role ARN associated with an Amazon Kinesis Firehose event destination.',
              ),
            ),
          ]),
        ),
        CloudWatchDestination: v.optional(
          v.intersect([
            v.pipe(
              v.object({
                DimensionConfigurations: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(CloudWatchDimensionConfigurationSchema),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'A list of dimensions upon which to categorize your emails when you publish email sending events to Amazon CloudWatch.',
                    ),
                  ),
                ]),
              }),
              v.description(
                '<p>Contains information associated with an Amazon CloudWatch event destination to which email sending events are published.</p> <p>Event destinations, such as Amazon CloudWatch, are associated with configuration sets, which enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p>',
              ),
            ),
            v.pipe(
              v.any(),
              v.description(
                'An object that contains the names, default values, and sources of the dimensions associated with an Amazon CloudWatch event destination.',
              ),
            ),
          ]),
        ),
        SNSDestination: v.optional(
          v.intersect([
            SNSDestinationSchema,
            v.pipe(
              v.any(),
              v.description(
                'An object that contains the topic ARN associated with an Amazon Simple Notification Service (Amazon SNS) event destination.',
              ),
            ),
          ]),
        ),
      }),
      v.description(
        '<p>Contains information about the event destination that the specified email sending events will be published to.</p> <note> <p>When you create or update an event destination, you must provide one, and only one, destination. The destination can be Amazon CloudWatch, Amazon Kinesis Firehose or Amazon Simple Notification Service (Amazon SNS).</p> </note> <p>Event destinations are associated with configuration sets, which enable you to publish email sending events to Amazon CloudWatch, Amazon Kinesis Firehose, or Amazon Simple Notification Service (Amazon SNS). For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p>',
      ),
    ),
    Action: v.literal('UpdateConfigurationSetEventDestination'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionUpdateConfigurationSetEventDestinationHandler = defineHandler({
  query: v.object({
    Action: v.literal('UpdateConfigurationSetEventDestination'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionUpdateConfigurationSetReputationMetricsEnabledHandler = defineHandler({
  query: v.object({
    ConfigurationSetName: v.string(),
    Enabled: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    Action: v.literal('UpdateConfigurationSetReputationMetricsEnabled'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionUpdateConfigurationSetReputationMetricsEnabledHandler = defineHandler({
  query: v.object({
    Action: v.literal('UpdateConfigurationSetReputationMetricsEnabled'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionUpdateConfigurationSetSendingEnabledHandler = defineHandler({
  query: v.object({
    ConfigurationSetName: v.string(),
    Enabled: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    Action: v.literal('UpdateConfigurationSetSendingEnabled'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionUpdateConfigurationSetSendingEnabledHandler = defineHandler({
  query: v.object({
    Action: v.literal('UpdateConfigurationSetSendingEnabled'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionUpdateConfigurationSetTrackingOptionsHandler = defineHandler({
  query: v.object({
    ConfigurationSetName: v.string(),
    TrackingOptions: v.pipe(
      v.partial(
        v.object({
          CustomRedirectDomain: v.intersect([
            CustomRedirectDomainSchema,
            v.pipe(
              v.any(),
              v.description(
                'The custom subdomain that will be used to redirect email recipients to the Amazon SES event tracking domain.',
              ),
            ),
          ]),
        }),
      ),
      v.description(
        '<p>A domain that is used to redirect email recipients to an Amazon SES-operated domain. This domain captures open and click events generated by Amazon SES emails.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/configure-custom-open-click-domains.html">Configuring Custom Domains to Handle Open and Click Tracking</a> in the <i>Amazon SES Developer Guide</i>.</p>',
      ),
    ),
    Action: v.literal('UpdateConfigurationSetTrackingOptions'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionUpdateConfigurationSetTrackingOptionsHandler = defineHandler({
  query: v.object({
    Action: v.literal('UpdateConfigurationSetTrackingOptions'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionUpdateCustomVerificationEmailTemplateHandler = defineHandler({
  query: v.object({
    TemplateName: v.string(),
    FromEmailAddress: v.optional(v.string()),
    TemplateSubject: v.optional(v.string()),
    TemplateContent: v.optional(v.string()),
    SuccessRedirectionURL: v.optional(v.string()),
    FailureRedirectionURL: v.optional(v.string()),
    Action: v.literal('UpdateCustomVerificationEmailTemplate'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionUpdateCustomVerificationEmailTemplateHandler = defineHandler({
  query: v.object({
    Action: v.literal('UpdateCustomVerificationEmailTemplate'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionUpdateReceiptRuleHandler = defineHandler({
  query: v.object({
    RuleSetName: v.string(),
    Rule: v.pipe(
      v.object({
        Name: v.intersect([
          ReceiptRuleNameSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The name of the receipt rule. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Start and end with a letter or number.</p> </li> <li> <p>Contain less than 64 characters.</p> </li> </ul>',
            ),
          ),
        ]),
        Enabled: v.optional(
          v.intersect([
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.pipe(
              v.any(),
              v.description(
                'If <code>true</code>, the receipt rule is active. The default value is <code>false</code>.',
              ),
            ),
          ]),
        ),
        TlsPolicy: v.optional(
          v.intersect([
            TlsPolicySchema,
            v.pipe(
              v.any(),
              v.description(
                'Specifies whether Amazon SES should require that incoming email is delivered over a connection encrypted with Transport Layer Security (TLS). If this parameter is set to <code>Require</code>, Amazon SES will bounce emails that are not received over TLS. The default is <code>Optional</code>.',
              ),
            ),
          ]),
        ),
        Recipients: v.optional(
          v.intersect([
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(RecipientSchema),
            ),
            v.pipe(
              v.any(),
              v.description(
                'The recipient domains and email addresses that the receipt rule applies to. If this field is not specified, this rule will match all recipients under all verified domains.',
              ),
            ),
          ]),
        ),
        Actions: v.optional(
          v.intersect([
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(ReceiptActionSchema),
            ),
            v.pipe(
              v.any(),
              v.description(
                'An ordered list of actions to perform on messages that match at least one of the recipient email addresses or domains specified in the receipt rule.',
              ),
            ),
          ]),
        ),
        ScanEnabled: v.optional(
          v.intersect([
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.pipe(
              v.any(),
              v.description(
                'If <code>true</code>, then messages that this receipt rule applies to are scanned for spam and viruses. The default value is <code>false</code>.',
              ),
            ),
          ]),
        ),
      }),
      v.description(
        '<p>Receipt rules enable you to specify which actions Amazon SES should take when it receives mail on behalf of one or more email addresses or domains that you own.</p> <p>Each receipt rule defines a set of email addresses or domains that it applies to. If the email addresses or domains match at least one recipient address of the message, Amazon SES executes all of the receipt rule\'s actions on the message.</p> <p>For information about setting up receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-receipt-rules.html">Amazon SES Developer Guide</a>.</p>',
      ),
    ),
    Action: v.literal('UpdateReceiptRule'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionUpdateReceiptRuleHandler = defineHandler({
  query: v.object({ Action: v.literal('UpdateReceiptRule'), Version: v.literal('2010-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionUpdateTemplateHandler = defineHandler({
  query: v.object({
    Template: v.pipe(
      v.object({
        TemplateName: v.intersect([
          TemplateNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
            ),
          ),
        ]),
        SubjectPart: v.optional(
          v.intersect([
            SubjectPartSchema,
            v.pipe(v.any(), v.description('The subject line of the email.')),
          ]),
        ),
        TextPart: v.optional(
          v.intersect([
            TextPartSchema,
            v.pipe(
              v.any(),
              v.description(
                'The email body that will be visible to recipients whose email clients do not display HTML.',
              ),
            ),
          ]),
        ),
        HtmlPart: v.optional(
          v.intersect([
            HtmlPartSchema,
            v.pipe(v.any(), v.description('The HTML body of the email.')),
          ]),
        ),
      }),
      v.description(
        'The content of the email, composed of a subject line, an HTML part, and a text-only part.',
      ),
    ),
    Action: v.literal('UpdateTemplate'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionUpdateTemplateHandler = defineHandler({
  query: v.object({ Action: v.literal('UpdateTemplate'), Version: v.literal('2010-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionVerifyDomainDkimHandler = defineHandler({
  query: v.object({
    Domain: v.string(),
    Action: v.literal('VerifyDomainDkim'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionVerifyDomainDkimHandler = defineHandler({
  query: v.object({ Action: v.literal('VerifyDomainDkim'), Version: v.literal('2010-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionVerifyDomainIdentityHandler = defineHandler({
  query: v.object({
    Domain: v.string(),
    Action: v.literal('VerifyDomainIdentity'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionVerifyDomainIdentityHandler = defineHandler({
  query: v.object({ Action: v.literal('VerifyDomainIdentity'), Version: v.literal('2010-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionVerifyEmailAddressHandler = defineHandler({
  query: v.object({
    EmailAddress: v.string(),
    Action: v.literal('VerifyEmailAddress'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionVerifyEmailAddressHandler = defineHandler({
  query: v.object({ Action: v.literal('VerifyEmailAddress'), Version: v.literal('2010-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionVerifyEmailIdentityHandler = defineHandler({
  query: v.object({
    EmailAddress: v.string(),
    Action: v.literal('VerifyEmailIdentity'),
    Version: v.literal('2010-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionVerifyEmailIdentityHandler = defineHandler({
  query: v.object({ Action: v.literal('VerifyEmailIdentity'), Version: v.literal('2010-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})
