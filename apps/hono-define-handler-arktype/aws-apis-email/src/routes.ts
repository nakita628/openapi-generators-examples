import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const CloneReceiptRuleSetResponseSchema = type({}).describe(
  'An empty element returned on a successful request.',
)

export type CloneReceiptRuleSetResponse = typeof CloneReceiptRuleSetResponseSchema.infer

export const RuleSetDoesNotExistExceptionSchema = type('unknown')

export type RuleSetDoesNotExistException = typeof RuleSetDoesNotExistExceptionSchema.infer

export const AlreadyExistsExceptionSchema = type('unknown')

export type AlreadyExistsException = typeof AlreadyExistsExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const CreateConfigurationSetResponseSchema = type({}).describe(
  'An empty element returned on a successful request.',
)

export type CreateConfigurationSetResponse = typeof CreateConfigurationSetResponseSchema.infer

export const ConfigurationSetNameSchema = type('string')

export type ConfigurationSetName = typeof ConfigurationSetNameSchema.infer

export const ConfigurationSetAlreadyExistsExceptionSchema = type('unknown')

export type ConfigurationSetAlreadyExistsException =
  typeof ConfigurationSetAlreadyExistsExceptionSchema.infer

export const InvalidConfigurationSetExceptionSchema = type('unknown')

export type InvalidConfigurationSetException = typeof InvalidConfigurationSetExceptionSchema.infer

export const CreateConfigurationSetEventDestinationResponseSchema = type({}).describe(
  'An empty element returned on a successful request.',
)

export type CreateConfigurationSetEventDestinationResponse =
  typeof CreateConfigurationSetEventDestinationResponseSchema.infer

export const EventDestinationNameSchema = type('string')

export type EventDestinationName = typeof EventDestinationNameSchema.infer

export const EnabledSchema = type('boolean')

export type Enabled = typeof EnabledSchema.infer

export const EventTypeSchema = type(
  "'send' | 'reject' | 'bounce' | 'complaint' | 'delivery' | 'open' | 'click' | 'renderingFailure'",
)

export type EventType = typeof EventTypeSchema.infer

export const EventTypesSchema = type(EventTypeSchema).array()

export type EventTypes = typeof EventTypesSchema.infer

export const AmazonResourceNameSchema = type('string')

export type AmazonResourceName = typeof AmazonResourceNameSchema.infer

export const KinesisFirehoseDestinationSchema = type({
  IAMRoleARN: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The ARN of the IAM role under which Amazon SES publishes email sending events to the Amazon Kinesis Firehose stream.',
    ),
  ),
  DeliveryStreamARN: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The ARN of the Amazon Kinesis Firehose stream that email sending events should be published to.',
    ),
  ),
}).describe(
  '<p>Contains the delivery stream ARN and the IAM role ARN associated with an Amazon Kinesis Firehose event destination.</p> <p>Event destinations, such as Amazon Kinesis Firehose, are associated with configuration sets, which enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p>',
)

export type KinesisFirehoseDestination = typeof KinesisFirehoseDestinationSchema.infer

export const DimensionNameSchema = type('string')

export type DimensionName = typeof DimensionNameSchema.infer

export const DimensionValueSourceSchema = type("'messageTag' | 'emailHeader' | 'linkTag'")

export type DimensionValueSource = typeof DimensionValueSourceSchema.infer

export const DefaultDimensionValueSchema = type('string')

export type DefaultDimensionValue = typeof DefaultDimensionValueSchema.infer

export const CloudWatchDimensionConfigurationSchema = type({
  DimensionName: type(DimensionNameSchema).and(
    type('unknown').describe(
      '<p>The name of an Amazon CloudWatch dimension associated with an email sending metric. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Contain less than 256 characters.</p> </li> </ul>',
    ),
  ),
  DimensionValueSource: type(DimensionValueSourceSchema).and(
    type('unknown').describe(
      'The place where Amazon SES finds the value of a dimension to publish to Amazon CloudWatch. If you want Amazon SES to use the message tags that you specify using an <code>X-SES-MESSAGE-TAGS</code> header or a parameter to the <code>SendEmail</code>/<code>SendRawEmail</code> API, choose <code>messageTag</code>. If you want Amazon SES to use your own email headers, choose <code>emailHeader</code>.',
    ),
  ),
  DefaultDimensionValue: type(DefaultDimensionValueSchema).and(
    type('unknown').describe(
      '<p>The default value of the dimension that is published to Amazon CloudWatch if you do not provide the value of the dimension when you send an email. The default value must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Contain less than 256 characters.</p> </li> </ul>',
    ),
  ),
}).describe(
  '<p>Contains the dimension configuration to use when you publish email sending events to Amazon CloudWatch.</p> <p>For information about publishing email sending events to Amazon CloudWatch, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p>',
)

export type CloudWatchDimensionConfiguration = typeof CloudWatchDimensionConfigurationSchema.infer

export const CloudWatchDimensionConfigurationsSchema = type(
  CloudWatchDimensionConfigurationSchema,
).array()

export type CloudWatchDimensionConfigurations = typeof CloudWatchDimensionConfigurationsSchema.infer

export const CloudWatchDestinationSchema = type({
  DimensionConfigurations: type(CloudWatchDimensionConfigurationsSchema).and(
    type('unknown').describe(
      'A list of dimensions upon which to categorize your emails when you publish email sending events to Amazon CloudWatch.',
    ),
  ),
}).describe(
  '<p>Contains information associated with an Amazon CloudWatch event destination to which email sending events are published.</p> <p>Event destinations, such as Amazon CloudWatch, are associated with configuration sets, which enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p>',
)

export type CloudWatchDestination = typeof CloudWatchDestinationSchema.infer

export const SNSDestinationSchema = type({
  TopicARN: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The ARN of the Amazon SNS topic that email sending events will be published to. An example of an Amazon SNS topic ARN is <code>arn:aws:sns:us-west-2:123456789012:MyTopic</code>. For more information about Amazon SNS topics, see the <a href="https://docs.aws.amazon.com/sns/latest/dg/CreateTopic.html">Amazon SNS Developer Guide</a>.',
    ),
  ),
}).describe(
  '<p>Contains the topic ARN associated with an Amazon Simple Notification Service (Amazon SNS) event destination.</p> <p>Event destinations, such as Amazon SNS, are associated with configuration sets, which enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p>',
)

export type SNSDestination = typeof SNSDestinationSchema.infer

export const ConfigurationSetDoesNotExistExceptionSchema = type('unknown')

export type ConfigurationSetDoesNotExistException =
  typeof ConfigurationSetDoesNotExistExceptionSchema.infer

export const EventDestinationAlreadyExistsExceptionSchema = type('unknown')

export type EventDestinationAlreadyExistsException =
  typeof EventDestinationAlreadyExistsExceptionSchema.infer

export const InvalidCloudWatchDestinationExceptionSchema = type('unknown')

export type InvalidCloudWatchDestinationException =
  typeof InvalidCloudWatchDestinationExceptionSchema.infer

export const InvalidFirehoseDestinationExceptionSchema = type('unknown')

export type InvalidFirehoseDestinationException =
  typeof InvalidFirehoseDestinationExceptionSchema.infer

export const InvalidSNSDestinationExceptionSchema = type('unknown')

export type InvalidSNSDestinationException = typeof InvalidSNSDestinationExceptionSchema.infer

export const CreateConfigurationSetTrackingOptionsResponseSchema = type({}).describe(
  'An empty element returned on a successful request.',
)

export type CreateConfigurationSetTrackingOptionsResponse =
  typeof CreateConfigurationSetTrackingOptionsResponseSchema.infer

export const CustomRedirectDomainSchema = type('string')

export type CustomRedirectDomain = typeof CustomRedirectDomainSchema.infer

export const TrackingOptionsAlreadyExistsExceptionSchema = type('unknown')

export type TrackingOptionsAlreadyExistsException =
  typeof TrackingOptionsAlreadyExistsExceptionSchema.infer

export const InvalidTrackingOptionsExceptionSchema = type('unknown')

export type InvalidTrackingOptionsException = typeof InvalidTrackingOptionsExceptionSchema.infer

export const CustomVerificationEmailTemplateAlreadyExistsExceptionSchema = type('unknown')

export type CustomVerificationEmailTemplateAlreadyExistsException =
  typeof CustomVerificationEmailTemplateAlreadyExistsExceptionSchema.infer

export const FromEmailAddressNotVerifiedExceptionSchema = type('unknown')

export type FromEmailAddressNotVerifiedException =
  typeof FromEmailAddressNotVerifiedExceptionSchema.infer

export const CustomVerificationEmailInvalidContentExceptionSchema = type('unknown')

export type CustomVerificationEmailInvalidContentException =
  typeof CustomVerificationEmailInvalidContentExceptionSchema.infer

export const CreateReceiptFilterResponseSchema = type({}).describe(
  'An empty element returned on a successful request.',
)

export type CreateReceiptFilterResponse = typeof CreateReceiptFilterResponseSchema.infer

export const ReceiptFilterNameSchema = type('string')

export type ReceiptFilterName = typeof ReceiptFilterNameSchema.infer

export const ReceiptFilterPolicySchema = type("'Block' | 'Allow'")

export type ReceiptFilterPolicy = typeof ReceiptFilterPolicySchema.infer

export const CidrSchema = type('string')

export type Cidr = typeof CidrSchema.infer

export const ReceiptIpFilterSchema = type({
  Policy: type(ReceiptFilterPolicySchema).and(
    type('unknown').describe(
      'Indicates whether to block or allow incoming mail from the specified IP addresses.',
    ),
  ),
  Cidr: type(CidrSchema).and(
    type('unknown').describe(
      'A single IP address or a range of IP addresses that you want to block or allow, specified in Classless Inter-Domain Routing (CIDR) notation. An example of a single email address is 10.0.0.1. An example of a range of IP addresses is 10.0.0.1/24. For more information about CIDR notation, see <a href="https://tools.ietf.org/html/rfc2317">RFC 2317</a>.',
    ),
  ),
}).describe(
  '<p>A receipt IP address filter enables you to specify whether to accept or reject mail originating from an IP address or range of IP addresses.</p> <p>For information about setting up IP address filters, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-ip-filters.html">Amazon SES Developer Guide</a>.</p>',
)

export type ReceiptIpFilter = typeof ReceiptIpFilterSchema.infer

export const CreateReceiptRuleResponseSchema = type({}).describe(
  'An empty element returned on a successful request.',
)

export type CreateReceiptRuleResponse = typeof CreateReceiptRuleResponseSchema.infer

export const ReceiptRuleNameSchema = type('string')

export type ReceiptRuleName = typeof ReceiptRuleNameSchema.infer

export const TlsPolicySchema = type("'Require' | 'Optional'")

export type TlsPolicy = typeof TlsPolicySchema.infer

export const RecipientSchema = type('string')

export type Recipient = typeof RecipientSchema.infer

export const RecipientsListSchema = type(RecipientSchema).array()

export type RecipientsList = typeof RecipientsListSchema.infer

export const S3BucketNameSchema = type('string')

export type S3BucketName = typeof S3BucketNameSchema.infer

export const S3KeyPrefixSchema = type('string')

export type S3KeyPrefix = typeof S3KeyPrefixSchema.infer

export const S3ActionSchema = type({
  'TopicArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The ARN of the Amazon SNS topic to notify when the message is saved to the Amazon S3 bucket. An example of an Amazon SNS topic ARN is <code>arn:aws:sns:us-west-2:123456789012:MyTopic</code>. For more information about Amazon SNS topics, see the <a href="https://docs.aws.amazon.com/sns/latest/dg/CreateTopic.html">Amazon SNS Developer Guide</a>.',
    ),
  ),
  BucketName: type(S3BucketNameSchema).and(
    type('unknown').describe(
      'The name of the Amazon S3 bucket that incoming email will be saved to.',
    ),
  ),
  'ObjectKeyPrefix?': type(S3KeyPrefixSchema).and(
    type('unknown').describe(
      'The key prefix of the Amazon S3 bucket. The key prefix is similar to a directory name that enables you to store similar data under the same directory in a bucket.',
    ),
  ),
  'KmsKeyArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      '<p>The customer master key that Amazon SES should use to encrypt your emails before saving them to the Amazon S3 bucket. You can use the default master key or a custom master key you created in AWS KMS as follows:</p> <ul> <li> <p>To use the default master key, provide an ARN in the form of <code>arn:aws:kms:REGION:ACCOUNT-ID-WITHOUT-HYPHENS:alias/aws/ses</code>. For example, if your AWS account ID is 123456789012 and you want to use the default master key in the US West (Oregon) region, the ARN of the default master key would be <code>arn:aws:kms:us-west-2:123456789012:alias/aws/ses</code>. If you use the default master key, you don\'t need to perform any extra steps to give Amazon SES permission to use the key.</p> </li> <li> <p>To use a custom master key you created in AWS KMS, provide the ARN of the master key and ensure that you add a statement to your key\'s policy to give Amazon SES permission to use it. For more information about giving permissions, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-permissions.html">Amazon SES Developer Guide</a>.</p> </li> </ul> <p>For more information about key policies, see the <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html">AWS KMS Developer Guide</a>. If you do not specify a master key, Amazon SES will not encrypt your emails.</p> <important> <p>Your mail is encrypted by Amazon SES using the Amazon S3 encryption client before the mail is submitted to Amazon S3 for storage. It is not encrypted using Amazon S3 server-side encryption. This means that you must use the Amazon S3 encryption client to decrypt the email after retrieving it from Amazon S3, as the service has no access to use your AWS KMS keys for decryption. This encryption client is currently available with the <a href="http://aws.amazon.com/sdk-for-java/">AWS SDK for Java</a> and <a href="http://aws.amazon.com/sdk-for-ruby/">AWS SDK for Ruby</a> only. For more information about client-side encryption using AWS KMS master keys, see the <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/UsingClientSideEncryption.html">Amazon S3 Developer Guide</a>.</p> </important>',
    ),
  ),
}).describe(
  '<p>When included in a receipt rule, this action saves the received message to an Amazon Simple Storage Service (Amazon S3) bucket and, optionally, publishes a notification to Amazon Simple Notification Service (Amazon SNS).</p> <p>To enable Amazon SES to write emails to your Amazon S3 bucket, use an AWS KMS key to encrypt your emails, or publish to an Amazon SNS topic of another account, Amazon SES must have permission to access those resources. For information about giving permissions, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-permissions.html">Amazon SES Developer Guide</a>.</p> <note> <p>When you save your emails to an Amazon S3 bucket, the maximum email size (including headers) is 30 MB. Emails larger than that will bounce.</p> </note> <p>For information about specifying Amazon S3 actions in receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-action-s3.html">Amazon SES Developer Guide</a>.</p>',
)

export type S3Action = typeof S3ActionSchema.infer

export const BounceSmtpReplyCodeSchema = type('string')

export type BounceSmtpReplyCode = typeof BounceSmtpReplyCodeSchema.infer

export const BounceStatusCodeSchema = type('string')

export type BounceStatusCode = typeof BounceStatusCodeSchema.infer

export const BounceMessageSchema = type('string')

export type BounceMessage = typeof BounceMessageSchema.infer

export const AddressSchema = type('string')

export type Address = typeof AddressSchema.infer

export const BounceActionSchema = type({
  'TopicArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Amazon SNS topic to notify when the bounce action is taken. An example of an Amazon SNS topic ARN is <code>arn:aws:sns:us-west-2:123456789012:MyTopic</code>. For more information about Amazon SNS topics, see the <a href="https://docs.aws.amazon.com/sns/latest/dg/CreateTopic.html">Amazon SNS Developer Guide</a>.',
    ),
  ),
  SmtpReplyCode: type(BounceSmtpReplyCodeSchema).and(
    type('unknown').describe(
      'The SMTP reply code, as defined by <a href="https://tools.ietf.org/html/rfc5321">RFC 5321</a>.',
    ),
  ),
  'StatusCode?': type(BounceStatusCodeSchema).and(
    type('unknown').describe(
      'The SMTP enhanced status code, as defined by <a href="https://tools.ietf.org/html/rfc3463">RFC 3463</a>.',
    ),
  ),
  Message: type(BounceMessageSchema).and(
    type('unknown').describe('Human-readable text to include in the bounce message.'),
  ),
  Sender: type(AddressSchema).and(
    type('unknown').describe(
      'The email address of the sender of the bounced email. This is the address from which the bounce message will be sent.',
    ),
  ),
}).describe(
  '<p>When included in a receipt rule, this action rejects the received email by returning a bounce response to the sender and, optionally, publishes a notification to Amazon Simple Notification Service (Amazon SNS).</p> <p>For information about sending a bounce message in response to a received email, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-action-bounce.html">Amazon SES Developer Guide</a>.</p>',
)

export type BounceAction = typeof BounceActionSchema.infer

export const WorkmailActionSchema = type({
  'TopicArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Amazon SNS topic to notify when the WorkMail action is called. An example of an Amazon SNS topic ARN is <code>arn:aws:sns:us-west-2:123456789012:MyTopic</code>. For more information about Amazon SNS topics, see the <a href="https://docs.aws.amazon.com/sns/latest/dg/CreateTopic.html">Amazon SNS Developer Guide</a>.',
    ),
  ),
  OrganizationArn: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The ARN of the Amazon WorkMail organization. An example of an Amazon WorkMail organization ARN is <code>arn:aws:workmail:us-west-2:123456789012:organization/m-68755160c4cb4e29a2b2f8fb58f359d7</code>. For information about Amazon WorkMail organizations, see the <a href="https://docs.aws.amazon.com/workmail/latest/adminguide/organizations_overview.html">Amazon WorkMail Administrator Guide</a>.',
    ),
  ),
}).describe(
  '<p>When included in a receipt rule, this action calls Amazon WorkMail and, optionally, publishes a notification to Amazon Simple Notification Service (Amazon SNS). You will typically not use this action directly because Amazon WorkMail adds the rule automatically during its setup procedure.</p> <p>For information using a receipt rule to call Amazon WorkMail, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-action-workmail.html">Amazon SES Developer Guide</a>.</p>',
)

export type WorkmailAction = typeof WorkmailActionSchema.infer

export const InvocationTypeSchema = type("'Event' | 'RequestResponse'")

export type InvocationType = typeof InvocationTypeSchema.infer

export const LambdaActionSchema = type({
  'TopicArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Amazon SNS topic to notify when the Lambda action is taken. An example of an Amazon SNS topic ARN is <code>arn:aws:sns:us-west-2:123456789012:MyTopic</code>. For more information about Amazon SNS topics, see the <a href="https://docs.aws.amazon.com/sns/latest/dg/CreateTopic.html">Amazon SNS Developer Guide</a>.',
    ),
  ),
  FunctionArn: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the AWS Lambda function. An example of an AWS Lambda function ARN is <code>arn:aws:lambda:us-west-2:account-id:function:MyFunction</code>. For more information about AWS Lambda, see the <a href="https://docs.aws.amazon.com/lambda/latest/dg/welcome.html">AWS Lambda Developer Guide</a>.',
    ),
  ),
  'InvocationType?': type(InvocationTypeSchema).and(
    type('unknown').describe(
      '<p>The invocation type of the AWS Lambda function. An invocation type of <code>RequestResponse</code> means that the execution of the function will immediately result in a response, and a value of <code>Event</code> means that the function will be invoked asynchronously. The default value is <code>Event</code>. For information about AWS Lambda invocation types, see the <a href="https://docs.aws.amazon.com/lambda/latest/dg/API_Invoke.html">AWS Lambda Developer Guide</a>.</p> <important> <p>There is a 30-second timeout on <code>RequestResponse</code> invocations. You should use <code>Event</code> invocation in most cases. Use <code>RequestResponse</code> only when you want to make a mail flow decision, such as whether to stop the receipt rule or the receipt rule set.</p> </important>',
    ),
  ),
}).describe(
  '<p>When included in a receipt rule, this action calls an AWS Lambda function and, optionally, publishes a notification to Amazon Simple Notification Service (Amazon SNS).</p> <p>To enable Amazon SES to call your AWS Lambda function or to publish to an Amazon SNS topic of another account, Amazon SES must have permission to access those resources. For information about giving permissions, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-permissions.html">Amazon SES Developer Guide</a>.</p> <p>For information about using AWS Lambda actions in receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-action-lambda.html">Amazon SES Developer Guide</a>.</p>',
)

export type LambdaAction = typeof LambdaActionSchema.infer

export const StopScopeSchema = type("'RuleSet'")

export type StopScope = typeof StopScopeSchema.infer

export const StopActionSchema = type({
  Scope: type(StopScopeSchema).and(
    type('unknown').describe(
      'The scope of the StopAction. The only acceptable value is <code>RuleSet</code>.',
    ),
  ),
  'TopicArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Amazon SNS topic to notify when the stop action is taken. An example of an Amazon SNS topic ARN is <code>arn:aws:sns:us-west-2:123456789012:MyTopic</code>. For more information about Amazon SNS topics, see the <a href="https://docs.aws.amazon.com/sns/latest/dg/CreateTopic.html">Amazon SNS Developer Guide</a>.',
    ),
  ),
}).describe(
  '<p>When included in a receipt rule, this action terminates the evaluation of the receipt rule set and, optionally, publishes a notification to Amazon Simple Notification Service (Amazon SNS).</p> <p>For information about setting a stop action in a receipt rule, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-action-stop.html">Amazon SES Developer Guide</a>.</p>',
)

export type StopAction = typeof StopActionSchema.infer

export const HeaderNameSchema = type('string')

export type HeaderName = typeof HeaderNameSchema.infer

export const HeaderValueSchema = type('string')

export type HeaderValue = typeof HeaderValueSchema.infer

export const AddHeaderActionSchema = type({
  HeaderName: type(HeaderNameSchema).and(
    type('unknown').describe(
      'The name of the header to add. Must be between 1 and 50 characters, inclusive, and consist of alphanumeric (a-z, A-Z, 0-9) characters and dashes only.',
    ),
  ),
  HeaderValue: type(HeaderValueSchema).and(
    type('unknown').describe(
      'Must be less than 2048 characters, and must not contain newline characters ("\\r" or "\\n").',
    ),
  ),
}).describe(
  '<p>When included in a receipt rule, this action adds a header to the received email.</p> <p>For information about adding a header using a receipt rule, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-action-add-header.html">Amazon SES Developer Guide</a>.</p>',
)

export type AddHeaderAction = typeof AddHeaderActionSchema.infer

export const SNSActionEncodingSchema = type("'UTF-8' | 'Base64'")

export type SNSActionEncoding = typeof SNSActionEncodingSchema.infer

export const SNSActionSchema = type({
  TopicArn: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Amazon SNS topic to notify. An example of an Amazon SNS topic ARN is <code>arn:aws:sns:us-west-2:123456789012:MyTopic</code>. For more information about Amazon SNS topics, see the <a href="https://docs.aws.amazon.com/sns/latest/dg/CreateTopic.html">Amazon SNS Developer Guide</a>.',
    ),
  ),
  'Encoding?': type(SNSActionEncodingSchema).and(
    type('unknown').describe(
      'The encoding to use for the email within the Amazon SNS notification. UTF-8 is easier to use, but may not preserve all special characters when a message was encoded with a different encoding format. Base64 preserves all special characters. The default value is UTF-8.',
    ),
  ),
}).describe(
  '<p>When included in a receipt rule, this action publishes a notification to Amazon Simple Notification Service (Amazon SNS). This action includes a complete copy of the email content in the Amazon SNS notifications. Amazon SNS notifications for all other actions simply provide information about the email. They do not include the email content itself.</p> <p>If you own the Amazon SNS topic, you don\'t need to do anything to give Amazon SES permission to publish emails to it. However, if you don\'t own the Amazon SNS topic, you need to attach a policy to the topic to give Amazon SES permissions to access it. For information about giving permissions, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-permissions.html">Amazon SES Developer Guide</a>.</p> <important> <p>You can only publish emails that are 150 KB or less (including the header) to Amazon SNS. Larger emails will bounce. If you anticipate emails larger than 150 KB, use the S3 action instead.</p> </important> <p>For information about using a receipt rule to publish an Amazon SNS notification, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-action-sns.html">Amazon SES Developer Guide</a>.</p>',
)

export type SNSAction = typeof SNSActionSchema.infer

export const ReceiptActionSchema = type({
  'S3Action?': type(S3ActionSchema).and(
    type('unknown').describe(
      'Saves the received message to an Amazon Simple Storage Service (Amazon S3) bucket and, optionally, publishes a notification to Amazon SNS.',
    ),
  ),
  'BounceAction?': type(BounceActionSchema).and(
    type('unknown').describe(
      'Rejects the received email by returning a bounce response to the sender and, optionally, publishes a notification to Amazon Simple Notification Service (Amazon SNS).',
    ),
  ),
  'WorkmailAction?': type(WorkmailActionSchema).and(
    type('unknown').describe(
      'Calls Amazon WorkMail and, optionally, publishes a notification to Amazon Amazon SNS.',
    ),
  ),
  'LambdaAction?': type(LambdaActionSchema).and(
    type('unknown').describe(
      'Calls an AWS Lambda function, and optionally, publishes a notification to Amazon SNS.',
    ),
  ),
  'StopAction?': type(StopActionSchema).and(
    type('unknown').describe(
      'Terminates the evaluation of the receipt rule set and optionally publishes a notification to Amazon SNS.',
    ),
  ),
  'AddHeaderAction?': type(AddHeaderActionSchema).and(
    type('unknown').describe('Adds a header to the received email.'),
  ),
  'SNSAction?': type(SNSActionSchema).and(
    type('unknown').describe('Publishes the email content within a notification to Amazon SNS.'),
  ),
}).describe(
  '<p>An action that Amazon SES can take when it receives an email on behalf of one or more email addresses or domains that you own. An instance of this data type can represent only one action.</p> <p>For information about setting up receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-receipt-rules.html">Amazon SES Developer Guide</a>.</p>',
)

export type ReceiptAction = typeof ReceiptActionSchema.infer

export const ReceiptActionsListSchema = type(ReceiptActionSchema).array()

export type ReceiptActionsList = typeof ReceiptActionsListSchema.infer

export const InvalidSnsTopicExceptionSchema = type('unknown')

export type InvalidSnsTopicException = typeof InvalidSnsTopicExceptionSchema.infer

export const InvalidS3ConfigurationExceptionSchema = type('unknown')

export type InvalidS3ConfigurationException = typeof InvalidS3ConfigurationExceptionSchema.infer

export const InvalidLambdaFunctionExceptionSchema = type('unknown')

export type InvalidLambdaFunctionException = typeof InvalidLambdaFunctionExceptionSchema.infer

export const RuleDoesNotExistExceptionSchema = type('unknown')

export type RuleDoesNotExistException = typeof RuleDoesNotExistExceptionSchema.infer

export const CreateReceiptRuleSetResponseSchema = type({}).describe(
  'An empty element returned on a successful request.',
)

export type CreateReceiptRuleSetResponse = typeof CreateReceiptRuleSetResponseSchema.infer

export const CreateTemplateResponseSchema = type({})

export type CreateTemplateResponse = typeof CreateTemplateResponseSchema.infer

export const TemplateNameSchema = type('string')

export type TemplateName = typeof TemplateNameSchema.infer

export const SubjectPartSchema = type('string')

export type SubjectPart = typeof SubjectPartSchema.infer

export const TextPartSchema = type('string')

export type TextPart = typeof TextPartSchema.infer

export const HtmlPartSchema = type('string')

export type HtmlPart = typeof HtmlPartSchema.infer

export const InvalidTemplateExceptionSchema = type('unknown')

export type InvalidTemplateException = typeof InvalidTemplateExceptionSchema.infer

export const DeleteConfigurationSetResponseSchema = type({}).describe(
  'An empty element returned on a successful request.',
)

export type DeleteConfigurationSetResponse = typeof DeleteConfigurationSetResponseSchema.infer

export const DeleteConfigurationSetEventDestinationResponseSchema = type({}).describe(
  'An empty element returned on a successful request.',
)

export type DeleteConfigurationSetEventDestinationResponse =
  typeof DeleteConfigurationSetEventDestinationResponseSchema.infer

export const EventDestinationDoesNotExistExceptionSchema = type('unknown')

export type EventDestinationDoesNotExistException =
  typeof EventDestinationDoesNotExistExceptionSchema.infer

export const DeleteConfigurationSetTrackingOptionsResponseSchema = type({}).describe(
  'An empty element returned on a successful request.',
)

export type DeleteConfigurationSetTrackingOptionsResponse =
  typeof DeleteConfigurationSetTrackingOptionsResponseSchema.infer

export const TrackingOptionsDoesNotExistExceptionSchema = type('unknown')

export type TrackingOptionsDoesNotExistException =
  typeof TrackingOptionsDoesNotExistExceptionSchema.infer

export const DeleteIdentityResponseSchema = type({}).describe(
  'An empty element returned on a successful request.',
)

export type DeleteIdentityResponse = typeof DeleteIdentityResponseSchema.infer

export const DeleteIdentityPolicyResponseSchema = type({}).describe(
  'An empty element returned on a successful request.',
)

export type DeleteIdentityPolicyResponse = typeof DeleteIdentityPolicyResponseSchema.infer

export const DeleteReceiptFilterResponseSchema = type({}).describe(
  'An empty element returned on a successful request.',
)

export type DeleteReceiptFilterResponse = typeof DeleteReceiptFilterResponseSchema.infer

export const DeleteReceiptRuleResponseSchema = type({}).describe(
  'An empty element returned on a successful request.',
)

export type DeleteReceiptRuleResponse = typeof DeleteReceiptRuleResponseSchema.infer

export const DeleteReceiptRuleSetResponseSchema = type({}).describe(
  'An empty element returned on a successful request.',
)

export type DeleteReceiptRuleSetResponse = typeof DeleteReceiptRuleSetResponseSchema.infer

export const CannotDeleteExceptionSchema = type('unknown')

export type CannotDeleteException = typeof CannotDeleteExceptionSchema.infer

export const DeleteTemplateResponseSchema = type({})

export type DeleteTemplateResponse = typeof DeleteTemplateResponseSchema.infer

export const ReceiptRuleSetNameSchema = type('string')

export type ReceiptRuleSetName = typeof ReceiptRuleSetNameSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const ReceiptRuleSetMetadataSchema = type({
  'Name?': type(ReceiptRuleSetNameSchema).and(
    type('unknown').describe(
      '<p>The name of the receipt rule set. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Start and end with a letter or number.</p> </li> <li> <p>Contain less than 64 characters.</p> </li> </ul>',
    ),
  ),
  'CreatedTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('The date and time the receipt rule set was created.'),
  ),
}).describe(
  '<p>Information about a receipt rule set.</p> <p>A receipt rule set is a collection of rules that specify what Amazon SES should do with mail it receives on behalf of your account\'s verified domains.</p> <p>For information about setting up receipt rule sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-receipt-rule-set.html">Amazon SES Developer Guide</a>.</p>',
)

export type ReceiptRuleSetMetadata = typeof ReceiptRuleSetMetadataSchema.infer

export const ReceiptRuleSchema = type({
  Name: type(ReceiptRuleNameSchema).and(
    type('unknown').describe(
      '<p>The name of the receipt rule. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Start and end with a letter or number.</p> </li> <li> <p>Contain less than 64 characters.</p> </li> </ul>',
    ),
  ),
  'Enabled?': type(EnabledSchema).and(
    type('unknown').describe(
      'If <code>true</code>, the receipt rule is active. The default value is <code>false</code>.',
    ),
  ),
  'TlsPolicy?': type(TlsPolicySchema).and(
    type('unknown').describe(
      'Specifies whether Amazon SES should require that incoming email is delivered over a connection encrypted with Transport Layer Security (TLS). If this parameter is set to <code>Require</code>, Amazon SES will bounce emails that are not received over TLS. The default is <code>Optional</code>.',
    ),
  ),
  'Recipients?': type(RecipientsListSchema).and(
    type('unknown').describe(
      'The recipient domains and email addresses that the receipt rule applies to. If this field is not specified, this rule will match all recipients under all verified domains.',
    ),
  ),
  'Actions?': type(ReceiptActionsListSchema).and(
    type('unknown').describe(
      'An ordered list of actions to perform on messages that match at least one of the recipient email addresses or domains specified in the receipt rule.',
    ),
  ),
  'ScanEnabled?': type(EnabledSchema).and(
    type('unknown').describe(
      'If <code>true</code>, then messages that this receipt rule applies to are scanned for spam and viruses. The default value is <code>false</code>.',
    ),
  ),
}).describe(
  '<p>Receipt rules enable you to specify which actions Amazon SES should take when it receives mail on behalf of one or more email addresses or domains that you own.</p> <p>Each receipt rule defines a set of email addresses or domains that it applies to. If the email addresses or domains match at least one recipient address of the message, Amazon SES executes all of the receipt rule\'s actions on the message.</p> <p>For information about setting up receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-receipt-rules.html">Amazon SES Developer Guide</a>.</p>',
)

export type ReceiptRule = typeof ReceiptRuleSchema.infer

export const ReceiptRulesListSchema = type(ReceiptRuleSchema).array()

export type ReceiptRulesList = typeof ReceiptRulesListSchema.infer

export const DescribeActiveReceiptRuleSetResponseSchema = type({
  'Metadata?': type(ReceiptRuleSetMetadataSchema).and(
    type('unknown').describe(
      'The metadata for the currently active receipt rule set. The metadata consists of the rule set name and a timestamp of when the rule set was created.',
    ),
  ),
  'Rules?': type(ReceiptRulesListSchema).and(
    type('unknown').describe('The receipt rules that belong to the active rule set.'),
  ),
}).describe(
  'Represents the metadata and receipt rules for the receipt rule set that is currently active.',
)

export type DescribeActiveReceiptRuleSetResponse =
  typeof DescribeActiveReceiptRuleSetResponseSchema.infer

export const ConfigurationSetSchema = type({
  Name: type(ConfigurationSetNameSchema).and(
    type('unknown').describe(
      '<p>The name of the configuration set. The name must meet the following requirements:</p> <ul> <li> <p>Contain only letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Contain 64 characters or fewer.</p> </li> </ul>',
    ),
  ),
}).describe(
  '<p>The name of the configuration set.</p> <p>Configuration sets let you create groups of rules that you can apply to the emails you send using Amazon SES. For more information about using configuration sets, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/using-configuration-sets.html">Using Amazon SES Configuration Sets</a> in the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/">Amazon SES Developer Guide</a>.</p>',
)

export type ConfigurationSet = typeof ConfigurationSetSchema.infer

export const EventDestinationSchema = type({
  Name: type(EventDestinationNameSchema).and(
    type('unknown').describe(
      '<p>The name of the event destination. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Contain less than 64 characters.</p> </li> </ul>',
    ),
  ),
  'Enabled?': type(EnabledSchema).and(
    type('unknown').describe(
      'Sets whether Amazon SES publishes events to this destination when you send an email with the associated configuration set. Set to <code>true</code> to enable publishing to this destination; set to <code>false</code> to prevent publishing to this destination. The default value is <code>false</code>.',
    ),
  ),
  MatchingEventTypes: type(EventTypesSchema).and(
    type('unknown').describe(
      'The type of email sending events to publish to the event destination.',
    ),
  ),
  'KinesisFirehoseDestination?': type(KinesisFirehoseDestinationSchema).and(
    type('unknown').describe(
      'An object that contains the delivery stream ARN and the IAM role ARN associated with an Amazon Kinesis Firehose event destination.',
    ),
  ),
  'CloudWatchDestination?': type(CloudWatchDestinationSchema).and(
    type('unknown').describe(
      'An object that contains the names, default values, and sources of the dimensions associated with an Amazon CloudWatch event destination.',
    ),
  ),
  'SNSDestination?': type(SNSDestinationSchema).and(
    type('unknown').describe(
      'An object that contains the topic ARN associated with an Amazon Simple Notification Service (Amazon SNS) event destination.',
    ),
  ),
}).describe(
  '<p>Contains information about the event destination that the specified email sending events will be published to.</p> <note> <p>When you create or update an event destination, you must provide one, and only one, destination. The destination can be Amazon CloudWatch, Amazon Kinesis Firehose or Amazon Simple Notification Service (Amazon SNS).</p> </note> <p>Event destinations are associated with configuration sets, which enable you to publish email sending events to Amazon CloudWatch, Amazon Kinesis Firehose, or Amazon Simple Notification Service (Amazon SNS). For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p>',
)

export type EventDestination = typeof EventDestinationSchema.infer

export const EventDestinationsSchema = type(EventDestinationSchema).array()

export type EventDestinations = typeof EventDestinationsSchema.infer

export const TrackingOptionsSchema = type({
  'CustomRedirectDomain?': type(CustomRedirectDomainSchema).and(
    type('unknown').describe(
      'The custom subdomain that will be used to redirect email recipients to the Amazon SES event tracking domain.',
    ),
  ),
}).describe(
  '<p>A domain that is used to redirect email recipients to an Amazon SES-operated domain. This domain captures open and click events generated by Amazon SES emails.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/configure-custom-open-click-domains.html">Configuring Custom Domains to Handle Open and Click Tracking</a> in the <i>Amazon SES Developer Guide</i>.</p>',
)

export type TrackingOptions = typeof TrackingOptionsSchema.infer

export const DeliveryOptionsSchema = type({
  'TlsPolicy?': type(TlsPolicySchema).and(
    type('unknown').describe(
      "Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS). If the value is <code>Require</code>, messages are only delivered if a TLS connection can be established. If the value is <code>Optional</code>, messages can be delivered in plain text if a TLS connection can't be established.",
    ),
  ),
}).describe(
  'Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS).',
)

export type DeliveryOptions = typeof DeliveryOptionsSchema.infer

export const LastFreshStartSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type LastFreshStart = typeof LastFreshStartSchema.infer

export const ReputationOptionsSchema = type({
  'SendingEnabled?': type(EnabledSchema).and(
    type('unknown').describe(
      'Describes whether email sending is enabled or disabled for the configuration set. If the value is <code>true</code>, then Amazon SES will send emails that use the configuration set. If the value is <code>false</code>, Amazon SES will not send emails that use the configuration set. The default value is <code>true</code>. You can change this setting using <a>UpdateConfigurationSetSendingEnabled</a>.',
    ),
  ),
  'ReputationMetricsEnabled?': type(EnabledSchema).and(
    type('unknown').describe(
      '<p>Describes whether or not Amazon SES publishes reputation metrics for the configuration set, such as bounce and complaint rates, to Amazon CloudWatch.</p> <p>If the value is <code>true</code>, reputation metrics are published. If the value is <code>false</code>, reputation metrics are not published. The default value is <code>false</code>.</p>',
    ),
  ),
  'LastFreshStart?': type(LastFreshStartSchema).and(
    type('unknown').describe(
      '<p>The date and time at which the reputation metrics for the configuration set were last reset. Resetting these metrics is known as a <i>fresh start</i>.</p> <p>When you disable email sending for a configuration set using <a>UpdateConfigurationSetSendingEnabled</a> and later re-enable it, the reputation metrics for the configuration set (but not for the entire Amazon SES account) are reset.</p> <p>If email sending for the configuration set has never been disabled and later re-enabled, the value of this attribute is <code>null</code>.</p>',
    ),
  ),
}).describe('Contains information about the reputation settings for a configuration set.')

export type ReputationOptions = typeof ReputationOptionsSchema.infer

export const DescribeConfigurationSetResponseSchema = type({
  'ConfigurationSet?': type(ConfigurationSetSchema).and(
    type('unknown').describe(
      'The configuration set object associated with the specified configuration set.',
    ),
  ),
  'EventDestinations?': type(EventDestinationsSchema).and(
    type('unknown').describe(
      'A list of event destinations associated with the configuration set. ',
    ),
  ),
  'TrackingOptions?': type(TrackingOptionsSchema).and(
    type('unknown').describe(
      'The name of the custom open and click tracking domain associated with the configuration set.',
    ),
  ),
  'DeliveryOptions?': DeliveryOptionsSchema,
  'ReputationOptions?': type(ReputationOptionsSchema).and(
    type('unknown').describe(
      'An object that represents the reputation settings for the configuration set. ',
    ),
  ),
}).describe(
  'Represents the details of a configuration set. Configuration sets enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.',
)

export type DescribeConfigurationSetResponse = typeof DescribeConfigurationSetResponseSchema.infer

export const ConfigurationSetAttributeSchema = type(
  "'eventDestinations' | 'trackingOptions' | 'deliveryOptions' | 'reputationOptions'",
)

export type ConfigurationSetAttribute = typeof ConfigurationSetAttributeSchema.infer

export const DescribeReceiptRuleResponseSchema = type({
  'Rule?': type(ReceiptRuleSchema).and(
    type('unknown').describe(
      "A data structure that contains the specified receipt rule's name, actions, recipients, domains, enabled status, scan status, and Transport Layer Security (TLS) policy.",
    ),
  ),
}).describe('Represents the details of a receipt rule.')

export type DescribeReceiptRuleResponse = typeof DescribeReceiptRuleResponseSchema.infer

export const DescribeReceiptRuleSetResponseSchema = type({
  'Metadata?': type(ReceiptRuleSetMetadataSchema).and(
    type('unknown').describe(
      'The metadata for the receipt rule set, which consists of the rule set name and the timestamp of when the rule set was created.',
    ),
  ),
  'Rules?': type(ReceiptRulesListSchema).and(
    type('unknown').describe(
      'A list of the receipt rules that belong to the specified receipt rule set.',
    ),
  ),
}).describe('Represents the details of the specified receipt rule set.')

export type DescribeReceiptRuleSetResponse = typeof DescribeReceiptRuleSetResponseSchema.infer

export const GetAccountSendingEnabledResponseSchema = type({
  'Enabled?': type(EnabledSchema).and(
    type('unknown').describe(
      'Describes whether email sending is enabled or disabled for your Amazon SES account in the current AWS Region.',
    ),
  ),
}).describe(
  'Represents a request to return the email sending status for your Amazon SES account in the current AWS Region.',
)

export type GetAccountSendingEnabledResponse = typeof GetAccountSendingEnabledResponseSchema.infer

export const FromAddressSchema = type('string')

export type FromAddress = typeof FromAddressSchema.infer

export const SubjectSchema = type('string')

export type Subject = typeof SubjectSchema.infer

export const TemplateContentSchema = type('string')

export type TemplateContent = typeof TemplateContentSchema.infer

export const SuccessRedirectionURLSchema = type('string')

export type SuccessRedirectionURL = typeof SuccessRedirectionURLSchema.infer

export const FailureRedirectionURLSchema = type('string')

export type FailureRedirectionURL = typeof FailureRedirectionURLSchema.infer

export const GetCustomVerificationEmailTemplateResponseSchema = type({
  'TemplateName?': type(TemplateNameSchema).and(
    type('unknown').describe('The name of the custom verification email template.'),
  ),
  'FromEmailAddress?': type(FromAddressSchema).and(
    type('unknown').describe('The email address that the custom verification email is sent from.'),
  ),
  'TemplateSubject?': type(SubjectSchema).and(
    type('unknown').describe('The subject line of the custom verification email.'),
  ),
  'TemplateContent?': type(TemplateContentSchema).and(
    type('unknown').describe('The content of the custom verification email.'),
  ),
  'SuccessRedirectionURL?': type(SuccessRedirectionURLSchema).and(
    type('unknown').describe(
      'The URL that the recipient of the verification email is sent to if his or her address is successfully verified.',
    ),
  ),
  'FailureRedirectionURL?': type(FailureRedirectionURLSchema).and(
    type('unknown').describe(
      'The URL that the recipient of the verification email is sent to if his or her address is not successfully verified.',
    ),
  ),
}).describe('The content of the custom verification email template.')

export type GetCustomVerificationEmailTemplateResponse =
  typeof GetCustomVerificationEmailTemplateResponseSchema.infer

export const CustomVerificationEmailTemplateDoesNotExistExceptionSchema = type('unknown')

export type CustomVerificationEmailTemplateDoesNotExistException =
  typeof CustomVerificationEmailTemplateDoesNotExistExceptionSchema.infer

export const VerificationStatusSchema = type(
  "'Pending' | 'Success' | 'Failed' | 'TemporaryFailure' | 'NotStarted'",
)

export type VerificationStatus = typeof VerificationStatusSchema.infer

export const VerificationTokenSchema = type('string')

export type VerificationToken = typeof VerificationTokenSchema.infer

export const VerificationTokenListSchema = type(VerificationTokenSchema).array()

export type VerificationTokenList = typeof VerificationTokenListSchema.infer

export const IdentityDkimAttributesSchema = type({
  DkimEnabled: type(EnabledSchema).and(
    type('unknown').describe(
      "Is true if DKIM signing is enabled for email sent from the identity. It's false otherwise. The default value is true.",
    ),
  ),
  DkimVerificationStatus: type(VerificationStatusSchema).and(
    type('unknown').describe(
      "Describes whether Amazon SES has successfully verified the DKIM DNS records (tokens) published in the domain name's DNS. (This only applies to domain identities, not email address identities.)",
    ),
  ),
  'DkimTokens?': type(VerificationTokenListSchema).and(
    type('unknown').describe(
      '<p>A set of character strings that represent the domain\'s identity. Using these tokens, you need to create DNS CNAME records that point to DKIM public keys that are hosted by Amazon SES. Amazon Web Services eventually detects that you\'ve updated your DNS records. This detection process might take up to 72 hours. After successful detection, Amazon SES is able to DKIM-sign email originating from that domain. (This only applies to domain identities, not email address identities.)</p> <p>For more information about creating DNS records using DKIM tokens, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Amazon SES Developer Guide</a>.</p>',
    ),
  ),
}).describe('Represents the DKIM attributes of a verified email address or a domain.')

export type IdentityDkimAttributes = typeof IdentityDkimAttributesSchema.infer

export const DkimAttributesSchema = type({ '[string]': IdentityDkimAttributesSchema })

export type DkimAttributes = typeof DkimAttributesSchema.infer

export const GetIdentityDkimAttributesResponseSchema = type({
  DkimAttributes: type(DkimAttributesSchema).and(
    type('unknown').describe('The DKIM attributes for an email address or a domain.'),
  ),
}).describe(
  'Represents the status of Amazon SES Easy DKIM signing for an identity. For domain identities, this response also contains the DKIM tokens that are required for Easy DKIM signing, and whether Amazon SES successfully verified that these tokens were published.',
)

export type GetIdentityDkimAttributesResponse = typeof GetIdentityDkimAttributesResponseSchema.infer

export const IdentitySchema = type('string')

export type Identity = typeof IdentitySchema.infer

export const MailFromDomainNameSchema = type('string')

export type MailFromDomainName = typeof MailFromDomainNameSchema.infer

export const CustomMailFromStatusSchema = type(
  "'Pending' | 'Success' | 'Failed' | 'TemporaryFailure'",
)

export type CustomMailFromStatus = typeof CustomMailFromStatusSchema.infer

export const BehaviorOnMXFailureSchema = type("'UseDefaultValue' | 'RejectMessage'")

export type BehaviorOnMXFailure = typeof BehaviorOnMXFailureSchema.infer

export const IdentityMailFromDomainAttributesSchema = type({
  MailFromDomain: type(MailFromDomainNameSchema).and(
    type('unknown').describe('The custom MAIL FROM domain that the identity is configured to use.'),
  ),
  MailFromDomainStatus: type(CustomMailFromStatusSchema).and(
    type('unknown').describe(
      'The state that indicates whether Amazon SES has successfully read the MX record required for custom MAIL FROM domain setup. If the state is <code>Success</code>, Amazon SES uses the specified custom MAIL FROM domain when the verified identity sends an email. All other states indicate that Amazon SES takes the action described by <code>BehaviorOnMXFailure</code>.',
    ),
  ),
  BehaviorOnMXFailure: type(BehaviorOnMXFailureSchema).and(
    type('unknown').describe(
      '<p>The action that Amazon SES takes if it cannot successfully read the required MX record when you send an email. A value of <code>UseDefaultValue</code> indicates that if Amazon SES cannot read the required MX record, it uses amazonses.com (or a subdomain of that) as the MAIL FROM domain. A value of <code>RejectMessage</code> indicates that if Amazon SES cannot read the required MX record, Amazon SES returns a <code>MailFromDomainNotVerified</code> error and does not send the email.</p> <p>The custom MAIL FROM setup states that result in this behavior are <code>Pending</code>, <code>Failed</code>, and <code>TemporaryFailure</code>.</p>',
    ),
  ),
}).describe(
  'Represents the custom MAIL FROM domain attributes of a verified identity (email address or domain).',
)

export type IdentityMailFromDomainAttributes = typeof IdentityMailFromDomainAttributesSchema.infer

export const MailFromDomainAttributesSchema = type({
  '[string]': IdentityMailFromDomainAttributesSchema,
})

export type MailFromDomainAttributes = typeof MailFromDomainAttributesSchema.infer

export const GetIdentityMailFromDomainAttributesResponseSchema = type({
  MailFromDomainAttributes: type(MailFromDomainAttributesSchema).and(
    type('unknown').describe('A map of identities to custom MAIL FROM attributes.'),
  ),
}).describe('Represents the custom MAIL FROM attributes for a list of identities.')

export type GetIdentityMailFromDomainAttributesResponse =
  typeof GetIdentityMailFromDomainAttributesResponseSchema.infer

export const NotificationTopicSchema = type('string')

export type NotificationTopic = typeof NotificationTopicSchema.infer

export const IdentityNotificationAttributesSchema = type({
  BounceTopic: type(NotificationTopicSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Amazon SNS topic where Amazon SES will publish bounce notifications.',
    ),
  ),
  ComplaintTopic: type(NotificationTopicSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Amazon SNS topic where Amazon SES will publish complaint notifications.',
    ),
  ),
  DeliveryTopic: type(NotificationTopicSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Amazon SNS topic where Amazon SES will publish delivery notifications.',
    ),
  ),
  ForwardingEnabled: type(EnabledSchema).and(
    type('unknown').describe(
      'Describes whether Amazon SES will forward bounce and complaint notifications as email. <code>true</code> indicates that Amazon SES will forward bounce and complaint notifications as email, while <code>false</code> indicates that bounce and complaint notifications will be published only to the specified bounce and complaint Amazon SNS topics.',
    ),
  ),
  'HeadersInBounceNotificationsEnabled?': type(EnabledSchema).and(
    type('unknown').describe(
      'Describes whether Amazon SES includes the original email headers in Amazon SNS notifications of type <code>Bounce</code>. A value of <code>true</code> specifies that Amazon SES will include headers in bounce notifications, and a value of <code>false</code> specifies that Amazon SES will not include headers in bounce notifications.',
    ),
  ),
  'HeadersInComplaintNotificationsEnabled?': type(EnabledSchema).and(
    type('unknown').describe(
      'Describes whether Amazon SES includes the original email headers in Amazon SNS notifications of type <code>Complaint</code>. A value of <code>true</code> specifies that Amazon SES will include headers in complaint notifications, and a value of <code>false</code> specifies that Amazon SES will not include headers in complaint notifications.',
    ),
  ),
  'HeadersInDeliveryNotificationsEnabled?': type(EnabledSchema).and(
    type('unknown').describe(
      'Describes whether Amazon SES includes the original email headers in Amazon SNS notifications of type <code>Delivery</code>. A value of <code>true</code> specifies that Amazon SES will include headers in delivery notifications, and a value of <code>false</code> specifies that Amazon SES will not include headers in delivery notifications.',
    ),
  ),
}).describe(
  'Represents the notification attributes of an identity, including whether an identity has Amazon Simple Notification Service (Amazon SNS) topics set for bounce, complaint, and/or delivery notifications, and whether feedback forwarding is enabled for bounce and complaint notifications.',
)

export type IdentityNotificationAttributes = typeof IdentityNotificationAttributesSchema.infer

export const NotificationAttributesSchema = type({
  '[string]': IdentityNotificationAttributesSchema,
})

export type NotificationAttributes = typeof NotificationAttributesSchema.infer

export const GetIdentityNotificationAttributesResponseSchema = type({
  NotificationAttributes: type(NotificationAttributesSchema).and(
    type('unknown').describe('A map of Identity to IdentityNotificationAttributes.'),
  ),
}).describe('Represents the notification attributes for a list of identities.')

export type GetIdentityNotificationAttributesResponse =
  typeof GetIdentityNotificationAttributesResponseSchema.infer

export const PolicySchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type Policy = typeof PolicySchema.infer

export const PolicyMapSchema = type({ '[string]': PolicySchema })

export type PolicyMap = typeof PolicyMapSchema.infer

export const GetIdentityPoliciesResponseSchema = type({
  Policies: type(PolicyMapSchema).and(
    type('unknown').describe('A map of policy names to policies.'),
  ),
}).describe('Represents the requested sending authorization policies.')

export type GetIdentityPoliciesResponse = typeof GetIdentityPoliciesResponseSchema.infer

export const PolicyNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type PolicyName = typeof PolicyNameSchema.infer

export const IdentityVerificationAttributesSchema = type({
  VerificationStatus: type(VerificationStatusSchema).and(
    type('unknown').describe(
      'The verification status of the identity: "Pending", "Success", "Failed", or "TemporaryFailure".',
    ),
  ),
  'VerificationToken?': type(VerificationTokenSchema).and(
    type('unknown').describe(
      'The verification token for a domain identity. Null for email address identities.',
    ),
  ),
}).describe('Represents the verification attributes of a single identity.')

export type IdentityVerificationAttributes = typeof IdentityVerificationAttributesSchema.infer

export const VerificationAttributesSchema = type({
  '[string]': IdentityVerificationAttributesSchema,
})

export type VerificationAttributes = typeof VerificationAttributesSchema.infer

export const GetIdentityVerificationAttributesResponseSchema = type({
  VerificationAttributes: type(VerificationAttributesSchema).and(
    type('unknown').describe('A map of Identities to IdentityVerificationAttributes objects.'),
  ),
}).describe(
  'The Amazon SES verification status of a list of identities. For domain identities, this response also contains the verification token.',
)

export type GetIdentityVerificationAttributesResponse =
  typeof GetIdentityVerificationAttributesResponseSchema.infer

export const Max24HourSendSchema = type('number')

export type Max24HourSend = typeof Max24HourSendSchema.infer

export const MaxSendRateSchema = type('number')

export type MaxSendRate = typeof MaxSendRateSchema.infer

export const SentLast24HoursSchema = type('number')

export type SentLast24Hours = typeof SentLast24HoursSchema.infer

export const GetSendQuotaResponseSchema = type({
  'Max24HourSend?': type(Max24HourSendSchema).and(
    type('unknown').describe(
      'The maximum number of emails the user is allowed to send in a 24-hour interval. A value of -1 signifies an unlimited quota.',
    ),
  ),
  'MaxSendRate?': type(MaxSendRateSchema).and(
    type('unknown').describe(
      "<p>The maximum number of emails that Amazon SES can accept from the user's account per second.</p> <note> <p>The rate at which Amazon SES accepts the user's messages might be less than the maximum send rate.</p> </note>",
    ),
  ),
  'SentLast24Hours?': type(SentLast24HoursSchema).and(
    type('unknown').describe('The number of emails sent during the previous 24 hours.'),
  ),
}).describe(
  'Represents your Amazon SES daily sending quota, maximum send rate, and the number of emails you have sent in the last 24 hours.',
)

export type GetSendQuotaResponse = typeof GetSendQuotaResponseSchema.infer

export const CounterSchema = type('number.integer')

export type Counter = typeof CounterSchema.infer

export const SendDataPointSchema = type({
  'Timestamp?': type(TimestampSchema).and(type('unknown').describe('Time of the data point.')),
  'DeliveryAttempts?': type(CounterSchema).and(
    type('unknown').describe('Number of emails that have been sent.'),
  ),
  'Bounces?': type(CounterSchema).and(
    type('unknown').describe('Number of emails that have bounced.'),
  ),
  'Complaints?': type(CounterSchema).and(
    type('unknown').describe('Number of unwanted emails that were rejected by recipients.'),
  ),
  'Rejects?': type(CounterSchema).and(
    type('unknown').describe('Number of emails rejected by Amazon SES.'),
  ),
}).describe(
  'Represents sending statistics data. Each <code>SendDataPoint</code> contains statistics for a 15-minute period of sending activity. ',
)

export type SendDataPoint = typeof SendDataPointSchema.infer

export const SendDataPointListSchema = type(SendDataPointSchema).array()

export type SendDataPointList = typeof SendDataPointListSchema.infer

export const GetSendStatisticsResponseSchema = type({
  'SendDataPoints?': type(SendDataPointListSchema).and(
    type('unknown').describe(
      'A list of data points, each of which represents 15 minutes of activity.',
    ),
  ),
}).describe(
  'Represents a list of data points. This list contains aggregated data from the previous two weeks of your sending activity with Amazon SES.',
)

export type GetSendStatisticsResponse = typeof GetSendStatisticsResponseSchema.infer

export const TemplateSchema = type({
  TemplateName: type(TemplateNameSchema).and(
    type('unknown').describe(
      'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
    ),
  ),
  'SubjectPart?': type(SubjectPartSchema).and(
    type('unknown').describe('The subject line of the email.'),
  ),
  'TextPart?': type(TextPartSchema).and(
    type('unknown').describe(
      'The email body that will be visible to recipients whose email clients do not display HTML.',
    ),
  ),
  'HtmlPart?': type(HtmlPartSchema).and(type('unknown').describe('The HTML body of the email.')),
}).describe(
  'The content of the email, composed of a subject line, an HTML part, and a text-only part.',
)

export type Template = typeof TemplateSchema.infer

export const GetTemplateResponseSchema = type({ 'Template?': TemplateSchema })

export type GetTemplateResponse = typeof GetTemplateResponseSchema.infer

export const TemplateDoesNotExistExceptionSchema = type('unknown')

export type TemplateDoesNotExistException = typeof TemplateDoesNotExistExceptionSchema.infer

export const ConfigurationSetsSchema = type(ConfigurationSetSchema).array()

export type ConfigurationSets = typeof ConfigurationSetsSchema.infer

export const NextTokenSchema = type('string')

export type NextToken = typeof NextTokenSchema.infer

export const ListConfigurationSetsResponseSchema = type({
  'ConfigurationSets?': type(ConfigurationSetsSchema).and(
    type('unknown').describe('A list of configuration sets.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token indicating that there are additional configuration sets available to be listed. Pass this token to successive calls of <code>ListConfigurationSets</code>. ',
    ),
  ),
}).describe(
  'A list of configuration sets associated with your AWS account. Configuration sets enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.',
)

export type ListConfigurationSetsResponse = typeof ListConfigurationSetsResponseSchema.infer

export const CustomVerificationEmailTemplateSchema = type({
  'TemplateName?': type(TemplateNameSchema).and(
    type('unknown').describe('The name of the custom verification email template.'),
  ),
  'FromEmailAddress?': type(FromAddressSchema).and(
    type('unknown').describe('The email address that the custom verification email is sent from.'),
  ),
  'TemplateSubject?': type(SubjectSchema).and(
    type('unknown').describe('The subject line of the custom verification email.'),
  ),
  'SuccessRedirectionURL?': type(SuccessRedirectionURLSchema).and(
    type('unknown').describe(
      'The URL that the recipient of the verification email is sent to if his or her address is successfully verified.',
    ),
  ),
  'FailureRedirectionURL?': type(FailureRedirectionURLSchema).and(
    type('unknown').describe(
      'The URL that the recipient of the verification email is sent to if his or her address is not successfully verified.',
    ),
  ),
}).describe('Contains information about a custom verification email template.')

export type CustomVerificationEmailTemplate = typeof CustomVerificationEmailTemplateSchema.infer

export const CustomVerificationEmailTemplatesSchema = type(
  CustomVerificationEmailTemplateSchema,
).array()

export type CustomVerificationEmailTemplates = typeof CustomVerificationEmailTemplatesSchema.infer

export const ListCustomVerificationEmailTemplatesResponseSchema = type({
  'CustomVerificationEmailTemplates?': type(CustomVerificationEmailTemplatesSchema).and(
    type('unknown').describe(
      'A list of the custom verification email templates that exist in your account.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token indicating that there are additional custom verification email templates available to be listed. Pass this token to a subsequent call to <code>ListTemplates</code> to retrieve the next 50 custom verification email templates.',
    ),
  ),
}).describe('A paginated list of custom verification email templates.')

export type ListCustomVerificationEmailTemplatesResponse =
  typeof ListCustomVerificationEmailTemplatesResponseSchema.infer

export const IdentityListSchema = type(IdentitySchema).array()

export type IdentityList = typeof IdentityListSchema.infer

export const ListIdentitiesResponseSchema = type({
  Identities: type(IdentityListSchema).and(type('unknown').describe('A list of identities.')),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token used for pagination.'),
  ),
}).describe(
  'A list of all identities that you have attempted to verify under your AWS account, regardless of verification status.',
)

export type ListIdentitiesResponse = typeof ListIdentitiesResponseSchema.infer

export const PolicyNameListSchema = type(PolicyNameSchema).array()

export type PolicyNameList = typeof PolicyNameListSchema.infer

export const ListIdentityPoliciesResponseSchema = type({
  PolicyNames: type(PolicyNameListSchema).and(
    type('unknown').describe('A list of names of policies that apply to the specified identity.'),
  ),
}).describe('A list of names of sending authorization policies that apply to an identity.')

export type ListIdentityPoliciesResponse = typeof ListIdentityPoliciesResponseSchema.infer

export const ReceiptFilterSchema = type({
  Name: type(ReceiptFilterNameSchema).and(
    type('unknown').describe(
      '<p>The name of the IP address filter. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Start and end with a letter or number.</p> </li> <li> <p>Contain less than 64 characters.</p> </li> </ul>',
    ),
  ),
  IpFilter: type(ReceiptIpFilterSchema).and(
    type('unknown').describe(
      'A structure that provides the IP addresses to block or allow, and whether to block or allow incoming mail from them.',
    ),
  ),
}).describe(
  '<p>A receipt IP address filter enables you to specify whether to accept or reject mail originating from an IP address or range of IP addresses.</p> <p>For information about setting up IP address filters, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-ip-filters.html">Amazon SES Developer Guide</a>.</p>',
)

export type ReceiptFilter = typeof ReceiptFilterSchema.infer

export const ReceiptFilterListSchema = type(ReceiptFilterSchema).array()

export type ReceiptFilterList = typeof ReceiptFilterListSchema.infer

export const ListReceiptFiltersResponseSchema = type({
  'Filters?': type(ReceiptFilterListSchema).and(
    type('unknown').describe(
      'A list of IP address filter data structures, which each consist of a name, an IP address range, and whether to allow or block mail from it.',
    ),
  ),
}).describe('A list of IP address filters that exist under your AWS account.')

export type ListReceiptFiltersResponse = typeof ListReceiptFiltersResponseSchema.infer

export const ReceiptRuleSetsListsSchema = type(ReceiptRuleSetMetadataSchema).array()

export type ReceiptRuleSetsLists = typeof ReceiptRuleSetsListsSchema.infer

export const ListReceiptRuleSetsResponseSchema = type({
  'RuleSets?': type(ReceiptRuleSetsListsSchema).and(
    type('unknown').describe(
      'The metadata for the currently active receipt rule set. The metadata consists of the rule set name and the timestamp of when the rule set was created.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token indicating that there are additional receipt rule sets available to be listed. Pass this token to successive calls of <code>ListReceiptRuleSets</code> to retrieve up to 100 receipt rule sets at a time.',
    ),
  ),
}).describe('A list of receipt rule sets that exist under your AWS account.')

export type ListReceiptRuleSetsResponse = typeof ListReceiptRuleSetsResponseSchema.infer

export const TemplateMetadataSchema = type({
  'Name?': type(TemplateNameSchema).and(type('unknown').describe('The name of the template.')),
  'CreatedTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('The time and date the template was created.'),
  ),
}).describe('Contains information about an email template.')

export type TemplateMetadata = typeof TemplateMetadataSchema.infer

export const TemplateMetadataListSchema = type(TemplateMetadataSchema).array()

export type TemplateMetadataList = typeof TemplateMetadataListSchema.infer

export const ListTemplatesResponseSchema = type({
  'TemplatesMetadata?': type(TemplateMetadataListSchema).and(
    type('unknown').describe(
      'An array the contains the name and creation time stamp for each template in your Amazon SES account.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token indicating that there are additional email templates available to be listed. Pass this token to a subsequent call to <code>ListTemplates</code> to retrieve the next 50 email templates.',
    ),
  ),
})

export type ListTemplatesResponse = typeof ListTemplatesResponseSchema.infer

export const AddressListSchema = type(AddressSchema).array()

export type AddressList = typeof AddressListSchema.infer

export const ListVerifiedEmailAddressesResponseSchema = type({
  'VerifiedEmailAddresses?': type(AddressListSchema).and(
    type('unknown').describe('A list of email addresses that have been verified.'),
  ),
}).describe(
  'A list of email addresses that you have verified with Amazon SES under your AWS account.',
)

export type ListVerifiedEmailAddressesResponse =
  typeof ListVerifiedEmailAddressesResponseSchema.infer

export const PutConfigurationSetDeliveryOptionsResponseSchema = type({}).describe(
  'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
)

export type PutConfigurationSetDeliveryOptionsResponse =
  typeof PutConfigurationSetDeliveryOptionsResponseSchema.infer

export const InvalidDeliveryOptionsExceptionSchema = type('unknown')

export type InvalidDeliveryOptionsException = typeof InvalidDeliveryOptionsExceptionSchema.infer

export const PutIdentityPolicyResponseSchema = type({}).describe(
  'An empty element returned on a successful request.',
)

export type PutIdentityPolicyResponse = typeof PutIdentityPolicyResponseSchema.infer

export const InvalidPolicyExceptionSchema = type('unknown')

export type InvalidPolicyException = typeof InvalidPolicyExceptionSchema.infer

export const ReorderReceiptRuleSetResponseSchema = type({}).describe(
  'An empty element returned on a successful request.',
)

export type ReorderReceiptRuleSetResponse = typeof ReorderReceiptRuleSetResponseSchema.infer

export const MessageIdSchema = type('string')

export type MessageId = typeof MessageIdSchema.infer

export const SendBounceResponseSchema = type({
  'MessageId?': type(MessageIdSchema).and(
    type('unknown').describe('The message ID of the bounce message.'),
  ),
}).describe('Represents a unique message ID.')

export type SendBounceResponse = typeof SendBounceResponseSchema.infer

export const ReportingMtaSchema = type('string')

export type ReportingMta = typeof ReportingMtaSchema.infer

export const ArrivalDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type ArrivalDate = typeof ArrivalDateSchema.infer

export const ExtensionFieldNameSchema = type('string')

export type ExtensionFieldName = typeof ExtensionFieldNameSchema.infer

export const ExtensionFieldValueSchema = type('string')

export type ExtensionFieldValue = typeof ExtensionFieldValueSchema.infer

export const ExtensionFieldSchema = type({
  Name: type(ExtensionFieldNameSchema).and(
    type('unknown').describe(
      'The name of the header to add. Must be between 1 and 50 characters, inclusive, and consist of alphanumeric (a-z, A-Z, 0-9) characters and dashes only.',
    ),
  ),
  Value: type(ExtensionFieldValueSchema).and(
    type('unknown').describe(
      'The value of the header to add. Must be less than 2048 characters, and must not contain newline characters ("\\r" or "\\n").',
    ),
  ),
}).describe(
  '<p>Additional X-headers to include in the Delivery Status Notification (DSN) when an email that Amazon SES receives on your behalf bounces.</p> <p>For information about receiving email through Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email.html">Amazon SES Developer Guide</a>.</p>',
)

export type ExtensionField = typeof ExtensionFieldSchema.infer

export const ExtensionFieldListSchema = type(ExtensionFieldSchema).array()

export type ExtensionFieldList = typeof ExtensionFieldListSchema.infer

export const BounceTypeSchema = type(
  "'DoesNotExist' | 'MessageTooLarge' | 'ExceededQuota' | 'ContentRejected' | 'Undefined' | 'TemporaryFailure'",
)

export type BounceType = typeof BounceTypeSchema.infer

export const DsnActionSchema = type("'failed' | 'delayed' | 'delivered' | 'relayed' | 'expanded'")

export type DsnAction = typeof DsnActionSchema.infer

export const RemoteMtaSchema = type('string')

export type RemoteMta = typeof RemoteMtaSchema.infer

export const DsnStatusSchema = type('string')

export type DsnStatus = typeof DsnStatusSchema.infer

export const DiagnosticCodeSchema = type('string')

export type DiagnosticCode = typeof DiagnosticCodeSchema.infer

export const LastAttemptDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type LastAttemptDate = typeof LastAttemptDateSchema.infer

export const RecipientDsnFieldsSchema = type({
  'FinalRecipient?': type(AddressSchema).and(
    type('unknown').describe(
      '<p>The email address that the message was ultimately delivered to. This corresponds to the <code>Final-Recipient</code> in the DSN. If not specified, <code>FinalRecipient</code> will be set to the <code>Recipient</code> specified in the <code>BouncedRecipientInfo</code> structure. Either <code>FinalRecipient</code> or the recipient in <code>BouncedRecipientInfo</code> must be a recipient of the original bounced message.</p> <note> <p>Do not prepend the <code>FinalRecipient</code> email address with <code>rfc 822;</code>, as described in <a href="https://tools.ietf.org/html/rfc3798">RFC 3798</a>.</p> </note>',
    ),
  ),
  Action: type(DsnActionSchema).and(
    type('unknown').describe(
      'The action performed by the reporting mail transfer agent (MTA) as a result of its attempt to deliver the message to the recipient address. This is required by <a href="https://tools.ietf.org/html/rfc3464">RFC 3464</a>.',
    ),
  ),
  'RemoteMta?': type(RemoteMtaSchema).and(
    type('unknown').describe(
      'The MTA to which the remote MTA attempted to deliver the message, formatted as specified in <a href="https://tools.ietf.org/html/rfc3464">RFC 3464</a> (<code>mta-name-type; mta-name</code>). This parameter typically applies only to propagating synchronous bounces.',
    ),
  ),
  Status: type(DsnStatusSchema).and(
    type('unknown').describe(
      'The status code that indicates what went wrong. This is required by <a href="https://tools.ietf.org/html/rfc3464">RFC 3464</a>.',
    ),
  ),
  'DiagnosticCode?': type(DiagnosticCodeSchema).and(
    type('unknown').describe(
      'An extended explanation of what went wrong; this is usually an SMTP response. See <a href="https://tools.ietf.org/html/rfc3463">RFC 3463</a> for the correct formatting of this parameter.',
    ),
  ),
  'LastAttemptDate?': type(LastAttemptDateSchema).and(
    type('unknown').describe(
      'The time the final delivery attempt was made, in <a href="https://www.ietf.org/rfc/rfc0822.txt">RFC 822</a> date-time format.',
    ),
  ),
  'ExtensionFields?': type(ExtensionFieldListSchema).and(
    type('unknown').describe('Additional X-headers to include in the DSN.'),
  ),
}).describe(
  '<p>Recipient-related information to include in the Delivery Status Notification (DSN) when an email that Amazon SES receives on your behalf bounces.</p> <p>For information about receiving email through Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email.html">Amazon SES Developer Guide</a>.</p>',
)

export type RecipientDsnFields = typeof RecipientDsnFieldsSchema.infer

export const BouncedRecipientInfoSchema = type({
  Recipient: type(AddressSchema).and(
    type('unknown').describe('The email address of the recipient of the bounced email.'),
  ),
  'RecipientArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to receive email for the recipient of the bounced email. For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.',
    ),
  ),
  'BounceType?': type(BounceTypeSchema).and(
    type('unknown').describe(
      'The reason for the bounce. You must provide either this parameter or <code>RecipientDsnFields</code>.',
    ),
  ),
  'RecipientDsnFields?': type(RecipientDsnFieldsSchema).and(
    type('unknown').describe(
      'Recipient-related DSN fields, most of which would normally be filled in automatically when provided with a <code>BounceType</code>. You must provide either this parameter or <code>BounceType</code>.',
    ),
  ),
}).describe(
  '<p>Recipient-related information to include in the Delivery Status Notification (DSN) when an email that Amazon SES receives on your behalf bounces.</p> <p>For information about receiving email through Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email.html">Amazon SES Developer Guide</a>.</p>',
)

export type BouncedRecipientInfo = typeof BouncedRecipientInfoSchema.infer

export const MessageRejectedSchema = type('unknown')

export type MessageRejected = typeof MessageRejectedSchema.infer

export const BulkEmailStatusSchema = type(
  "'Success' | 'MessageRejected' | 'MailFromDomainNotVerified' | 'ConfigurationSetDoesNotExist' | 'TemplateDoesNotExist' | 'AccountSuspended' | 'AccountThrottled' | 'AccountDailyQuotaExceeded' | 'InvalidSendingPoolName' | 'AccountSendingPaused' | 'ConfigurationSetSendingPaused' | 'InvalidParameterValue' | 'TransientFailure' | 'Failed'",
)

export type BulkEmailStatus = typeof BulkEmailStatusSchema.infer

export const ErrorSchema = type('string')

export type Error = typeof ErrorSchema.infer

export const BulkEmailDestinationStatusSchema = type({
  'Status?': type(BulkEmailStatusSchema).and(
    type('unknown').describe(
      "<p>The status of a message sent using the <code>SendBulkTemplatedEmail</code> operation.</p> <p>Possible values for this parameter include:</p> <ul> <li> <p> <code>Success</code>: Amazon SES accepted the message, and will attempt to deliver it to the recipients.</p> </li> <li> <p> <code>MessageRejected</code>: The message was rejected because it contained a virus.</p> </li> <li> <p> <code>MailFromDomainNotVerified</code>: The sender's email address or domain was not verified.</p> </li> <li> <p> <code>ConfigurationSetDoesNotExist</code>: The configuration set you specified does not exist.</p> </li> <li> <p> <code>TemplateDoesNotExist</code>: The template you specified does not exist.</p> </li> <li> <p> <code>AccountSuspended</code>: Your account has been shut down because of issues related to your email sending practices.</p> </li> <li> <p> <code>AccountThrottled</code>: The number of emails you can send has been reduced because your account has exceeded its allocated sending limit.</p> </li> <li> <p> <code>AccountDailyQuotaExceeded</code>: You have reached or exceeded the maximum number of emails you can send from your account in a 24-hour period.</p> </li> <li> <p> <code>InvalidSendingPoolName</code>: The configuration set you specified refers to an IP pool that does not exist.</p> </li> <li> <p> <code>AccountSendingPaused</code>: Email sending for the Amazon SES account was disabled using the <a>UpdateAccountSendingEnabled</a> operation.</p> </li> <li> <p> <code>ConfigurationSetSendingPaused</code>: Email sending for this configuration set was disabled using the <a>UpdateConfigurationSetSendingEnabled</a> operation.</p> </li> <li> <p> <code>InvalidParameterValue</code>: One or more of the parameters you specified when calling this operation was invalid. See the error message for additional information.</p> </li> <li> <p> <code>TransientFailure</code>: Amazon SES was unable to process your request because of a temporary issue.</p> </li> <li> <p> <code>Failed</code>: Amazon SES was unable to process your request. See the error message for additional information.</p> </li> </ul>",
    ),
  ),
  'Error?': type(ErrorSchema).and(
    type('unknown').describe(
      'A description of an error that prevented a message being sent using the <code>SendBulkTemplatedEmail</code> operation.',
    ),
  ),
  'MessageId?': type(MessageIdSchema).and(
    type('unknown').describe(
      'The unique message identifier returned from the <code>SendBulkTemplatedEmail</code> operation.',
    ),
  ),
}).describe(
  'An object that contains the response from the <code>SendBulkTemplatedEmail</code> operation.',
)

export type BulkEmailDestinationStatus = typeof BulkEmailDestinationStatusSchema.infer

export const BulkEmailDestinationStatusListSchema = type(BulkEmailDestinationStatusSchema).array()

export type BulkEmailDestinationStatusList = typeof BulkEmailDestinationStatusListSchema.infer

export const SendBulkTemplatedEmailResponseSchema = type({
  Status: type(BulkEmailDestinationStatusListSchema).and(
    type('unknown').describe(
      'The unique message identifier returned from the <code>SendBulkTemplatedEmail</code> action.',
    ),
  ),
})

export type SendBulkTemplatedEmailResponse = typeof SendBulkTemplatedEmailResponseSchema.infer

export const MessageTagNameSchema = type('string')

export type MessageTagName = typeof MessageTagNameSchema.infer

export const MessageTagValueSchema = type('string')

export type MessageTagValue = typeof MessageTagValueSchema.infer

export const MessageTagSchema = type({
  Name: type(MessageTagNameSchema).and(
    type('unknown').describe(
      '<p>The name of the tag. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Contain less than 256 characters.</p> </li> </ul>',
    ),
  ),
  Value: type(MessageTagValueSchema).and(
    type('unknown').describe(
      '<p>The value of the tag. The value must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Contain less than 256 characters.</p> </li> </ul>',
    ),
  ),
}).describe(
  '<p>Contains the name and value of a tag that you can provide to <code>SendEmail</code> or <code>SendRawEmail</code> to apply to an email.</p> <p>Message tags, which you use with configuration sets, enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p>',
)

export type MessageTag = typeof MessageTagSchema.infer

export const DestinationSchema = type({
  'ToAddresses?': type(AddressListSchema).and(
    type('unknown').describe('The recipients to place on the To: line of the message.'),
  ),
  'CcAddresses?': type(AddressListSchema).and(
    type('unknown').describe('The recipients to place on the CC: line of the message.'),
  ),
  'BccAddresses?': type(AddressListSchema).and(
    type('unknown').describe('The recipients to place on the BCC: line of the message.'),
  ),
}).describe(
  '<p>Represents the destination of the message, consisting of To:, CC:, and BCC: fields.</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in <a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the <i>local part</i> of a destination email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the <i>domain part</i> of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>.</p> </note>',
)

export type Destination = typeof DestinationSchema.infer

export const MessageTagListSchema = type(MessageTagSchema).array()

export type MessageTagList = typeof MessageTagListSchema.infer

export const TemplateDataSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 262144 || ctx.mustBe('at most 262144 characters'),
)

export type TemplateData = typeof TemplateDataSchema.infer

export const BulkEmailDestinationSchema = type({
  Destination: DestinationSchema,
  'ReplacementTags?': type(MessageTagListSchema).and(
    type('unknown').describe(
      'A list of tags, in the form of name/value pairs, to apply to an email that you send using <code>SendBulkTemplatedEmail</code>. Tags correspond to characteristics of the email that you define, so that you can publish email sending events.',
    ),
  ),
  'ReplacementTemplateData?': type(TemplateDataSchema).and(
    type('unknown').describe(
      'A list of replacement values to apply to the template. This parameter is a JSON object, typically consisting of key-value pairs in which the keys correspond to replacement tags in the email template.',
    ),
  ),
}).describe(
  'An array that contains one or more Destinations, as well as the tags and replacement data associated with each of those Destinations.',
)

export type BulkEmailDestination = typeof BulkEmailDestinationSchema.infer

export const MailFromDomainNotVerifiedExceptionSchema = type('unknown')

export type MailFromDomainNotVerifiedException =
  typeof MailFromDomainNotVerifiedExceptionSchema.infer

export const ConfigurationSetSendingPausedExceptionSchema = type('unknown')

export type ConfigurationSetSendingPausedException =
  typeof ConfigurationSetSendingPausedExceptionSchema.infer

export const AccountSendingPausedExceptionSchema = type('unknown')

export type AccountSendingPausedException = typeof AccountSendingPausedExceptionSchema.infer

export const SendCustomVerificationEmailResponseSchema = type({
  'MessageId?': type(MessageIdSchema).and(
    type('unknown').describe(
      'The unique message identifier returned from the <code>SendCustomVerificationEmail</code> operation.',
    ),
  ),
}).describe('The response received when attempting to send the custom verification email.')

export type SendCustomVerificationEmailResponse =
  typeof SendCustomVerificationEmailResponseSchema.infer

export const ProductionAccessNotGrantedExceptionSchema = type('unknown')

export type ProductionAccessNotGrantedException =
  typeof ProductionAccessNotGrantedExceptionSchema.infer

export const SendEmailResponseSchema = type({
  MessageId: type(MessageIdSchema).and(
    type('unknown').describe(
      'The unique message identifier returned from the <code>SendEmail</code> action. ',
    ),
  ),
}).describe('Represents a unique message ID.')

export type SendEmailResponse = typeof SendEmailResponseSchema.infer

export const MessageDataSchema = type('string')

export type MessageData = typeof MessageDataSchema.infer

export const CharsetSchema = type('string')

export type Charset = typeof CharsetSchema.infer

export const ContentSchema = type({
  Data: type(MessageDataSchema).and(type('unknown').describe('The textual data of the content.')),
  'Charset?': type(CharsetSchema).and(
    type('unknown').describe('The character set of the content.'),
  ),
}).describe(
  '<p>Represents textual data, plus an optional character set specification.</p> <p>By default, the text must be 7-bit ASCII, due to the constraints of the SMTP protocol. If the text must contain any other characters, then you must also specify a character set. Examples include UTF-8, ISO-8859-1, and Shift_JIS.</p>',
)

export type Content = typeof ContentSchema.infer

export const BodySchema = type({
  'Text?': type(ContentSchema).and(
    type('unknown').describe(
      'The content of the message, in text format. Use this for text-based email clients, or clients on high-latency networks (such as mobile devices).',
    ),
  ),
  'Html?': type(ContentSchema).and(
    type('unknown').describe(
      'The content of the message, in HTML format. Use this for email clients that can process HTML. You can include clickable links, formatted text, and much more in an HTML message.',
    ),
  ),
}).describe(
  'Represents the body of the message. You can specify text, HTML, or both. If you use both, then the message should display correctly in the widest variety of email clients.',
)

export type Body = typeof BodySchema.infer

export const SendRawEmailResponseSchema = type({
  MessageId: type(MessageIdSchema).and(
    type('unknown').describe(
      'The unique message identifier returned from the <code>SendRawEmail</code> action. ',
    ),
  ),
}).describe('Represents a unique message ID.')

export type SendRawEmailResponse = typeof SendRawEmailResponseSchema.infer

export const RawMessageDataSchema = type('string')

export type RawMessageData = typeof RawMessageDataSchema.infer

export const SendTemplatedEmailResponseSchema = type({
  MessageId: type(MessageIdSchema).and(
    type('unknown').describe(
      'The unique message identifier returned from the <code>SendTemplatedEmail</code> action. ',
    ),
  ),
})

export type SendTemplatedEmailResponse = typeof SendTemplatedEmailResponseSchema.infer

export const SetActiveReceiptRuleSetResponseSchema = type({}).describe(
  'An empty element returned on a successful request.',
)

export type SetActiveReceiptRuleSetResponse = typeof SetActiveReceiptRuleSetResponseSchema.infer

export const SetIdentityDkimEnabledResponseSchema = type({}).describe(
  'An empty element returned on a successful request.',
)

export type SetIdentityDkimEnabledResponse = typeof SetIdentityDkimEnabledResponseSchema.infer

export const SetIdentityFeedbackForwardingEnabledResponseSchema = type({}).describe(
  'An empty element returned on a successful request.',
)

export type SetIdentityFeedbackForwardingEnabledResponse =
  typeof SetIdentityFeedbackForwardingEnabledResponseSchema.infer

export const SetIdentityHeadersInNotificationsEnabledResponseSchema = type({}).describe(
  'An empty element returned on a successful request.',
)

export type SetIdentityHeadersInNotificationsEnabledResponse =
  typeof SetIdentityHeadersInNotificationsEnabledResponseSchema.infer

export const SetIdentityMailFromDomainResponseSchema = type({}).describe(
  'An empty element returned on a successful request.',
)

export type SetIdentityMailFromDomainResponse = typeof SetIdentityMailFromDomainResponseSchema.infer

export const SetIdentityNotificationTopicResponseSchema = type({}).describe(
  'An empty element returned on a successful request.',
)

export type SetIdentityNotificationTopicResponse =
  typeof SetIdentityNotificationTopicResponseSchema.infer

export const SetReceiptRulePositionResponseSchema = type({}).describe(
  'An empty element returned on a successful request.',
)

export type SetReceiptRulePositionResponse = typeof SetReceiptRulePositionResponseSchema.infer

export const RenderedTemplateSchema = type('string')

export type RenderedTemplate = typeof RenderedTemplateSchema.infer

export const TestRenderTemplateResponseSchema = type({
  'RenderedTemplate?': type(RenderedTemplateSchema).and(
    type('unknown').describe(
      'The complete MIME message rendered by applying the data in the TemplateData parameter to the template specified in the TemplateName parameter.',
    ),
  ),
})

export type TestRenderTemplateResponse = typeof TestRenderTemplateResponseSchema.infer

export const InvalidRenderingParameterExceptionSchema = type('unknown')

export type InvalidRenderingParameterException =
  typeof InvalidRenderingParameterExceptionSchema.infer

export const MissingRenderingAttributeExceptionSchema = type('unknown')

export type MissingRenderingAttributeException =
  typeof MissingRenderingAttributeExceptionSchema.infer

export const UpdateConfigurationSetEventDestinationResponseSchema = type({}).describe(
  'An empty element returned on a successful request.',
)

export type UpdateConfigurationSetEventDestinationResponse =
  typeof UpdateConfigurationSetEventDestinationResponseSchema.infer

export const UpdateConfigurationSetTrackingOptionsResponseSchema = type({}).describe(
  'An empty element returned on a successful request.',
)

export type UpdateConfigurationSetTrackingOptionsResponse =
  typeof UpdateConfigurationSetTrackingOptionsResponseSchema.infer

export const UpdateReceiptRuleResponseSchema = type({}).describe(
  'An empty element returned on a successful request.',
)

export type UpdateReceiptRuleResponse = typeof UpdateReceiptRuleResponseSchema.infer

export const UpdateTemplateResponseSchema = type({})

export type UpdateTemplateResponse = typeof UpdateTemplateResponseSchema.infer

export const VerifyDomainDkimResponseSchema = type({
  DkimTokens: type(VerificationTokenListSchema).and(
    type('unknown').describe(
      '<p>A set of character strings that represent the domain\'s identity. If the identity is an email address, the tokens represent the domain of that address.</p> <p>Using these tokens, you need to create DNS CNAME records that point to DKIM public keys that are hosted by Amazon SES. Amazon Web Services eventually detects that you\'ve updated your DNS records. This detection process might take up to 72 hours. After successful detection, Amazon SES is able to DKIM-sign email originating from that domain. (This only applies to domain identities, not email address identities.)</p> <p>For more information about creating DNS records using DKIM tokens, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Amazon SES Developer Guide</a>.</p>',
    ),
  ),
}).describe(
  'Returns CNAME records that you must publish to the DNS server of your domain to set up Easy DKIM with Amazon SES.',
)

export type VerifyDomainDkimResponse = typeof VerifyDomainDkimResponseSchema.infer

export const VerifyDomainIdentityResponseSchema = type({
  VerificationToken: type(VerificationTokenSchema).and(
    type('unknown').describe(
      '<p>A TXT record that you must place in the DNS settings of the domain to complete domain verification with Amazon SES.</p> <p>As Amazon SES searches for the TXT record, the domain\'s verification status is "Pending". When Amazon SES detects the record, the domain\'s verification status changes to "Success". If Amazon SES is unable to detect the record within 72 hours, the domain\'s verification status changes to "Failed." In that case, if you still want to verify the domain, you must restart the verification process from the beginning.</p>',
    ),
  ),
}).describe(
  'Returns a TXT record that you must publish to the DNS server of your domain to complete domain verification with Amazon SES.',
)

export type VerifyDomainIdentityResponse = typeof VerifyDomainIdentityResponseSchema.infer

export const VerifyEmailIdentityResponseSchema = type({}).describe(
  'An empty element returned on a successful request.',
)

export type VerifyEmailIdentityResponse = typeof VerifyEmailIdentityResponseSchema.infer

export const BouncedRecipientInfoListSchema = type(BouncedRecipientInfoSchema).array()

export type BouncedRecipientInfoList = typeof BouncedRecipientInfoListSchema.infer

export const BulkEmailDestinationListSchema = type(BulkEmailDestinationSchema).array()

export type BulkEmailDestinationList = typeof BulkEmailDestinationListSchema.infer

export const CloneReceiptRuleSetRequestSchema = type({
  RuleSetName: type(ReceiptRuleSetNameSchema).and(
    type('unknown').describe(
      '<p>The name of the rule set to create. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Start and end with a letter or number.</p> </li> <li> <p>Contain less than 64 characters.</p> </li> </ul>',
    ),
  ),
  OriginalRuleSetName: type(ReceiptRuleSetNameSchema).and(
    type('unknown').describe('The name of the rule set to clone.'),
  ),
}).describe(
  'Represents a request to create a receipt rule set by cloning an existing one. You use receipt rule sets to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
)

export type CloneReceiptRuleSetRequest = typeof CloneReceiptRuleSetRequestSchema.infer

export const ConfigurationSetAttributeListSchema = type(ConfigurationSetAttributeSchema).array()

export type ConfigurationSetAttributeList = typeof ConfigurationSetAttributeListSchema.infer

export const CreateConfigurationSetEventDestinationRequestSchema = type({
  ConfigurationSetName: type(ConfigurationSetNameSchema).and(
    type('unknown').describe(
      'The name of the configuration set that the event destination should be associated with.',
    ),
  ),
  EventDestination: type(EventDestinationSchema).and(
    type('unknown').describe(
      'An object that describes the AWS service that email sending event information will be published to.',
    ),
  ),
}).describe(
  'Represents a request to create a configuration set event destination. A configuration set event destination, which can be either Amazon CloudWatch or Amazon Kinesis Firehose, describes an AWS service in which Amazon SES publishes the email sending events associated with a configuration set. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.',
)

export type CreateConfigurationSetEventDestinationRequest =
  typeof CreateConfigurationSetEventDestinationRequestSchema.infer

export const CreateConfigurationSetRequestSchema = type({
  ConfigurationSet: type(ConfigurationSetSchema).and(
    type('unknown').describe('A data structure that contains the name of the configuration set.'),
  ),
}).describe(
  'Represents a request to create a configuration set. Configuration sets enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.',
)

export type CreateConfigurationSetRequest = typeof CreateConfigurationSetRequestSchema.infer

export const CreateConfigurationSetTrackingOptionsRequestSchema = type({
  ConfigurationSetName: type(ConfigurationSetNameSchema).and(
    type('unknown').describe(
      'The name of the configuration set that the tracking options should be associated with.',
    ),
  ),
  TrackingOptions: TrackingOptionsSchema,
}).describe(
  'Represents a request to create an open and click tracking option object in a configuration set. ',
)

export type CreateConfigurationSetTrackingOptionsRequest =
  typeof CreateConfigurationSetTrackingOptionsRequestSchema.infer

export const CreateCustomVerificationEmailTemplateRequestSchema = type({
  TemplateName: type(TemplateNameSchema).and(
    type('unknown').describe('The name of the custom verification email template.'),
  ),
  FromEmailAddress: type(FromAddressSchema).and(
    type('unknown').describe('The email address that the custom verification email is sent from.'),
  ),
  TemplateSubject: type(SubjectSchema).and(
    type('unknown').describe('The subject line of the custom verification email.'),
  ),
  TemplateContent: type(TemplateContentSchema).and(
    type('unknown').describe(
      'The content of the custom verification email. The total size of the email must be less than 10 MB. The message body may contain HTML, with some limitations. For more information, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/custom-verification-emails.html#custom-verification-emails-faq">Custom Verification Email Frequently Asked Questions</a> in the <i>Amazon SES Developer Guide</i>.',
    ),
  ),
  SuccessRedirectionURL: type(SuccessRedirectionURLSchema).and(
    type('unknown').describe(
      'The URL that the recipient of the verification email is sent to if his or her address is successfully verified.',
    ),
  ),
  FailureRedirectionURL: type(FailureRedirectionURLSchema).and(
    type('unknown').describe(
      'The URL that the recipient of the verification email is sent to if his or her address is not successfully verified.',
    ),
  ),
}).describe('Represents a request to create a custom verification email template.')

export type CreateCustomVerificationEmailTemplateRequest =
  typeof CreateCustomVerificationEmailTemplateRequestSchema.infer

export const CreateReceiptFilterRequestSchema = type({
  Filter: type(ReceiptFilterSchema).and(
    type('unknown').describe(
      'A data structure that describes the IP address filter to create, which consists of a name, an IP address range, and whether to allow or block mail from it.',
    ),
  ),
}).describe(
  'Represents a request to create a new IP address filter. You use IP address filters when you receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
)

export type CreateReceiptFilterRequest = typeof CreateReceiptFilterRequestSchema.infer

export const CreateReceiptRuleRequestSchema = type({
  RuleSetName: type(ReceiptRuleSetNameSchema).and(
    type('unknown').describe('The name of the rule set that the receipt rule will be added to.'),
  ),
  'After?': type(ReceiptRuleNameSchema).and(
    type('unknown').describe(
      'The name of an existing rule after which the new rule will be placed. If this parameter is null, the new rule will be inserted at the beginning of the rule list.',
    ),
  ),
  Rule: type(ReceiptRuleSchema).and(
    type('unknown').describe(
      "A data structure that contains the specified rule's name, actions, recipients, domains, enabled status, scan status, and TLS policy.",
    ),
  ),
}).describe(
  'Represents a request to create a receipt rule. You use receipt rules to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
)

export type CreateReceiptRuleRequest = typeof CreateReceiptRuleRequestSchema.infer

export const CreateReceiptRuleSetRequestSchema = type({
  RuleSetName: type(ReceiptRuleSetNameSchema).and(
    type('unknown').describe(
      '<p>The name of the rule set to create. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Start and end with a letter or number.</p> </li> <li> <p>Contain less than 64 characters.</p> </li> </ul>',
    ),
  ),
}).describe(
  'Represents a request to create an empty receipt rule set. You use receipt rule sets to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
)

export type CreateReceiptRuleSetRequest = typeof CreateReceiptRuleSetRequestSchema.infer

export const CreateTemplateRequestSchema = type({
  Template: type(TemplateSchema).and(
    type('unknown').describe(
      'The content of the email, composed of a subject line, an HTML part, and a text-only part.',
    ),
  ),
}).describe(
  'Represents a request to create an email template. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.',
)

export type CreateTemplateRequest = typeof CreateTemplateRequestSchema.infer

export const DeleteConfigurationSetEventDestinationRequestSchema = type({
  ConfigurationSetName: type(ConfigurationSetNameSchema).and(
    type('unknown').describe(
      'The name of the configuration set from which to delete the event destination.',
    ),
  ),
  EventDestinationName: type(EventDestinationNameSchema).and(
    type('unknown').describe('The name of the event destination to delete.'),
  ),
}).describe(
  'Represents a request to delete a configuration set event destination. Configuration set event destinations are associated with configuration sets, which enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.',
)

export type DeleteConfigurationSetEventDestinationRequest =
  typeof DeleteConfigurationSetEventDestinationRequestSchema.infer

export const DeleteConfigurationSetRequestSchema = type({
  ConfigurationSetName: type(ConfigurationSetNameSchema).and(
    type('unknown').describe('The name of the configuration set to delete.'),
  ),
}).describe(
  'Represents a request to delete a configuration set. Configuration sets enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.',
)

export type DeleteConfigurationSetRequest = typeof DeleteConfigurationSetRequestSchema.infer

export const DeleteConfigurationSetTrackingOptionsRequestSchema = type({
  ConfigurationSetName: type(ConfigurationSetNameSchema).and(
    type('unknown').describe(
      'The name of the configuration set from which you want to delete the tracking options.',
    ),
  ),
}).describe(
  'Represents a request to delete open and click tracking options in a configuration set. ',
)

export type DeleteConfigurationSetTrackingOptionsRequest =
  typeof DeleteConfigurationSetTrackingOptionsRequestSchema.infer

export const DeleteCustomVerificationEmailTemplateRequestSchema = type({
  TemplateName: type(TemplateNameSchema).and(
    type('unknown').describe(
      'The name of the custom verification email template that you want to delete.',
    ),
  ),
}).describe('Represents a request to delete an existing custom verification email template.')

export type DeleteCustomVerificationEmailTemplateRequest =
  typeof DeleteCustomVerificationEmailTemplateRequestSchema.infer

export const DeleteIdentityPolicyRequestSchema = type({
  Identity: type(IdentitySchema).and(
    type('unknown').describe(
      '<p>The identity that is associated with the policy that you want to delete. You can specify the identity by using its name or by using its Amazon Resource Name (ARN). Examples: <code>user@example.com</code>, <code>example.com</code>, <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>.</p> <p>To successfully call this API, you must own the identity.</p>',
    ),
  ),
  PolicyName: type(PolicyNameSchema).and(
    type('unknown').describe('The name of the policy to be deleted.'),
  ),
}).describe(
  'Represents a request to delete a sending authorization policy for an identity. Sending authorization is an Amazon SES feature that enables you to authorize other senders to use your identities. For information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.',
)

export type DeleteIdentityPolicyRequest = typeof DeleteIdentityPolicyRequestSchema.infer

export const DeleteIdentityRequestSchema = type({
  Identity: type(IdentitySchema).and(
    type('unknown').describe(
      'The identity to be removed from the list of identities for the AWS Account.',
    ),
  ),
}).describe(
  'Represents a request to delete one of your Amazon SES identities (an email address or domain).',
)

export type DeleteIdentityRequest = typeof DeleteIdentityRequestSchema.infer

export const DeleteReceiptFilterRequestSchema = type({
  FilterName: type(ReceiptFilterNameSchema).and(
    type('unknown').describe('The name of the IP address filter to delete.'),
  ),
}).describe(
  'Represents a request to delete an IP address filter. You use IP address filters when you receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
)

export type DeleteReceiptFilterRequest = typeof DeleteReceiptFilterRequestSchema.infer

export const DeleteReceiptRuleRequestSchema = type({
  RuleSetName: type(ReceiptRuleSetNameSchema).and(
    type('unknown').describe(
      'The name of the receipt rule set that contains the receipt rule to delete.',
    ),
  ),
  RuleName: type(ReceiptRuleNameSchema).and(
    type('unknown').describe('The name of the receipt rule to delete.'),
  ),
}).describe(
  'Represents a request to delete a receipt rule. You use receipt rules to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
)

export type DeleteReceiptRuleRequest = typeof DeleteReceiptRuleRequestSchema.infer

export const DeleteReceiptRuleSetRequestSchema = type({
  RuleSetName: type(ReceiptRuleSetNameSchema).and(
    type('unknown').describe('The name of the receipt rule set to delete.'),
  ),
}).describe(
  'Represents a request to delete a receipt rule set and all of the receipt rules it contains. You use receipt rule sets to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
)

export type DeleteReceiptRuleSetRequest = typeof DeleteReceiptRuleSetRequestSchema.infer

export const DeleteTemplateRequestSchema = type({
  TemplateName: type(TemplateNameSchema).and(
    type('unknown').describe('The name of the template to be deleted.'),
  ),
}).describe(
  'Represents a request to delete an email template. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.',
)

export type DeleteTemplateRequest = typeof DeleteTemplateRequestSchema.infer

export const DeleteVerifiedEmailAddressRequestSchema = type({
  EmailAddress: type(AddressSchema).and(
    type('unknown').describe('An email address to be removed from the list of verified addresses.'),
  ),
}).describe(
  'Represents a request to delete an email address from the list of email addresses you have attempted to verify under your AWS account.',
)

export type DeleteVerifiedEmailAddressRequest = typeof DeleteVerifiedEmailAddressRequestSchema.infer

export const DescribeActiveReceiptRuleSetRequestSchema = type({}).describe(
  'Represents a request to return the metadata and receipt rules for the receipt rule set that is currently active. You use receipt rule sets to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
)

export type DescribeActiveReceiptRuleSetRequest =
  typeof DescribeActiveReceiptRuleSetRequestSchema.infer

export const DescribeConfigurationSetRequestSchema = type({
  ConfigurationSetName: type(ConfigurationSetNameSchema).and(
    type('unknown').describe('The name of the configuration set to describe.'),
  ),
  'ConfigurationSetAttributeNames?': type(ConfigurationSetAttributeListSchema).and(
    type('unknown').describe('A list of configuration set attributes to return.'),
  ),
}).describe(
  'Represents a request to return the details of a configuration set. Configuration sets enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.',
)

export type DescribeConfigurationSetRequest = typeof DescribeConfigurationSetRequestSchema.infer

export const DescribeReceiptRuleRequestSchema = type({
  RuleSetName: type(ReceiptRuleSetNameSchema).and(
    type('unknown').describe('The name of the receipt rule set that the receipt rule belongs to.'),
  ),
  RuleName: type(ReceiptRuleNameSchema).and(
    type('unknown').describe('The name of the receipt rule.'),
  ),
}).describe(
  'Represents a request to return the details of a receipt rule. You use receipt rules to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
)

export type DescribeReceiptRuleRequest = typeof DescribeReceiptRuleRequestSchema.infer

export const DescribeReceiptRuleSetRequestSchema = type({
  RuleSetName: type(ReceiptRuleSetNameSchema).and(
    type('unknown').describe('The name of the receipt rule set to describe.'),
  ),
}).describe(
  'Represents a request to return the details of a receipt rule set. You use receipt rule sets to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
)

export type DescribeReceiptRuleSetRequest = typeof DescribeReceiptRuleSetRequestSchema.infer

export const DomainSchema = type('string')

export type Domain = typeof DomainSchema.infer

export const ExplanationSchema = type('string')

export type Explanation = typeof ExplanationSchema.infer

export const GetCustomVerificationEmailTemplateRequestSchema = type({
  TemplateName: type(TemplateNameSchema).and(
    type('unknown').describe(
      'The name of the custom verification email template that you want to retrieve.',
    ),
  ),
}).describe('Represents a request to retrieve an existing custom verification email template.')

export type GetCustomVerificationEmailTemplateRequest =
  typeof GetCustomVerificationEmailTemplateRequestSchema.infer

export const GetIdentityDkimAttributesRequestSchema = type({
  Identities: type(IdentityListSchema).and(
    type('unknown').describe(
      'A list of one or more verified identities - email addresses, domains, or both.',
    ),
  ),
}).describe(
  'Represents a request for the status of Amazon SES Easy DKIM signing for an identity. For domain identities, this request also returns the DKIM tokens that are required for Easy DKIM signing, and whether Amazon SES successfully verified that these tokens were published. For more information about Easy DKIM, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Amazon SES Developer Guide</a>.',
)

export type GetIdentityDkimAttributesRequest = typeof GetIdentityDkimAttributesRequestSchema.infer

export const GetIdentityMailFromDomainAttributesRequestSchema = type({
  Identities: type(IdentityListSchema).and(
    type('unknown').describe('A list of one or more identities.'),
  ),
}).describe(
  'Represents a request to return the Amazon SES custom MAIL FROM attributes for a list of identities. For information about using a custom MAIL FROM domain, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/mail-from.html">Amazon SES Developer Guide</a>.',
)

export type GetIdentityMailFromDomainAttributesRequest =
  typeof GetIdentityMailFromDomainAttributesRequestSchema.infer

export const GetIdentityNotificationAttributesRequestSchema = type({
  Identities: type(IdentityListSchema).and(
    type('unknown').describe(
      'A list of one or more identities. You can specify an identity by using its name or by using its Amazon Resource Name (ARN). Examples: <code>user@example.com</code>, <code>example.com</code>, <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>.',
    ),
  ),
}).describe(
  'Represents a request to return the notification attributes for a list of identities you verified with Amazon SES. For information about Amazon SES notifications, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/notifications.html">Amazon SES Developer Guide</a>.',
)

export type GetIdentityNotificationAttributesRequest =
  typeof GetIdentityNotificationAttributesRequestSchema.infer

export const GetIdentityPoliciesRequestSchema = type({
  Identity: type(IdentitySchema).and(
    type('unknown').describe(
      '<p>The identity for which the policies will be retrieved. You can specify an identity by using its name or by using its Amazon Resource Name (ARN). Examples: <code>user@example.com</code>, <code>example.com</code>, <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>.</p> <p>To successfully call this API, you must own the identity.</p>',
    ),
  ),
  PolicyNames: type(PolicyNameListSchema).and(
    type('unknown').describe(
      'A list of the names of policies to be retrieved. You can retrieve a maximum of 20 policies at a time. If you do not know the names of the policies that are attached to the identity, you can use <code>ListIdentityPolicies</code>.',
    ),
  ),
}).describe(
  'Represents a request to return the requested sending authorization policies for an identity. Sending authorization is an Amazon SES feature that enables you to authorize other senders to use your identities. For information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.',
)

export type GetIdentityPoliciesRequest = typeof GetIdentityPoliciesRequestSchema.infer

export const GetIdentityVerificationAttributesRequestSchema = type({
  Identities: type(IdentityListSchema).and(type('unknown').describe('A list of identities.')),
}).describe(
  'Represents a request to return the Amazon SES verification status of a list of identities. For domain identities, this request also returns the verification token. For information about verifying identities with Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-addresses-and-domains.html">Amazon SES Developer Guide</a>.',
)

export type GetIdentityVerificationAttributesRequest =
  typeof GetIdentityVerificationAttributesRequestSchema.infer

export const GetTemplateRequestSchema = type({
  TemplateName: type(TemplateNameSchema).and(
    type('unknown').describe('The name of the template you want to retrieve.'),
  ),
})

export type GetTemplateRequest = typeof GetTemplateRequestSchema.infer

export const IdentityTypeSchema = type("'EmailAddress' | 'Domain'")

export type IdentityType = typeof IdentityTypeSchema.infer

export const MaxItemsSchema = type('number.integer')

export type MaxItems = typeof MaxItemsSchema.infer

export const ListConfigurationSetsRequestSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token returned from a previous call to <code>ListConfigurationSets</code> to indicate the position of the configuration set in the configuration set list.',
    ),
  ),
  'MaxItems?': type(MaxItemsSchema).and(
    type('unknown').describe('The number of configuration sets to return.'),
  ),
}).describe(
  'Represents a request to list the configuration sets associated with your AWS account. Configuration sets enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.',
)

export type ListConfigurationSetsRequest = typeof ListConfigurationSetsRequestSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 50')

export type MaxResults = typeof MaxResultsSchema.infer

export const ListCustomVerificationEmailTemplatesRequestSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An array the contains the name and creation time stamp for each template in your Amazon SES account.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of custom verification email templates to return. This value must be at least 1 and less than or equal to 50. If you do not specify a value, or if you specify a value less than 1 or greater than 50, the operation will return up to 50 results.',
    ),
  ),
}).describe(
  '<p>Represents a request to list the existing custom verification email templates for your account.</p> <p>For more information about custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/custom-verification-emails.html">Using Custom Verification Email Templates</a> in the <i>Amazon SES Developer Guide</i>.</p>',
)

export type ListCustomVerificationEmailTemplatesRequest =
  typeof ListCustomVerificationEmailTemplatesRequestSchema.infer

export const ListIdentitiesRequestSchema = type({
  'IdentityType?': type(IdentityTypeSchema).and(
    type('unknown').describe(
      'The type of the identities to list. Possible values are "EmailAddress" and "Domain". If this parameter is omitted, then all identities will be listed.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token to use for pagination.'),
  ),
  'MaxItems?': type(MaxItemsSchema).and(
    type('unknown').describe(
      'The maximum number of identities per page. Possible values are 1-1000 inclusive.',
    ),
  ),
}).describe(
  'Represents a request to return a list of all identities (email addresses and domains) that you have attempted to verify under your AWS account, regardless of verification status.',
)

export type ListIdentitiesRequest = typeof ListIdentitiesRequestSchema.infer

export const ListIdentityPoliciesRequestSchema = type({
  Identity: type(IdentitySchema).and(
    type('unknown').describe(
      '<p>The identity that is associated with the policy for which the policies will be listed. You can specify an identity by using its name or by using its Amazon Resource Name (ARN). Examples: <code>user@example.com</code>, <code>example.com</code>, <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>.</p> <p>To successfully call this API, you must own the identity.</p>',
    ),
  ),
}).describe(
  'Represents a request to return a list of sending authorization policies that are attached to an identity. Sending authorization is an Amazon SES feature that enables you to authorize other senders to use your identities. For information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.',
)

export type ListIdentityPoliciesRequest = typeof ListIdentityPoliciesRequestSchema.infer

export const ListReceiptFiltersRequestSchema = type({}).describe(
  'Represents a request to list the IP address filters that exist under your AWS account. You use IP address filters when you receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
)

export type ListReceiptFiltersRequest = typeof ListReceiptFiltersRequestSchema.infer

export const ListReceiptRuleSetsRequestSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token returned from a previous call to <code>ListReceiptRuleSets</code> to indicate the position in the receipt rule set list.',
    ),
  ),
}).describe(
  'Represents a request to list the receipt rule sets that exist under your AWS account. You use receipt rule sets to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
)

export type ListReceiptRuleSetsRequest = typeof ListReceiptRuleSetsRequestSchema.infer

export const ListTemplatesRequestSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token returned from a previous call to <code>ListTemplates</code> to indicate the position in the list of email templates.',
    ),
  ),
  'MaxItems?': type(MaxItemsSchema).and(
    type('unknown').describe(
      'The maximum number of templates to return. This value must be at least 1 and less than or equal to 10. If you do not specify a value, or if you specify a value less than 1 or greater than 10, the operation will return up to 10 results.',
    ),
  ),
})

export type ListTemplatesRequest = typeof ListTemplatesRequestSchema.infer

export const MessageSchema = type({
  Subject: type(ContentSchema).and(
    type('unknown').describe(
      "The subject of the message: A short summary of the content, which will appear in the recipient's inbox.",
    ),
  ),
  Body: type(BodySchema).and(type('unknown').describe('The message body.')),
}).describe('Represents the message to be sent, composed of a subject and a body.')

export type Message = typeof MessageSchema.infer

export const MessageDsnSchema = type({
  ReportingMta: type(ReportingMtaSchema).and(
    type('unknown').describe(
      'The reporting MTA that attempted to deliver the message, formatted as specified in <a href="https://tools.ietf.org/html/rfc3464">RFC 3464</a> (<code>mta-name-type; mta-name</code>). The default value is <code>dns; inbound-smtp.[region].amazonaws.com</code>.',
    ),
  ),
  'ArrivalDate?': type(ArrivalDateSchema).and(
    type('unknown').describe(
      'When the message was received by the reporting mail transfer agent (MTA), in <a href="https://www.ietf.org/rfc/rfc0822.txt">RFC 822</a> date-time format.',
    ),
  ),
  'ExtensionFields?': type(ExtensionFieldListSchema).and(
    type('unknown').describe('Additional X-headers to include in the DSN.'),
  ),
}).describe(
  '<p>Message-related information to include in the Delivery Status Notification (DSN) when an email that Amazon SES receives on your behalf bounces.</p> <p>For information about receiving email through Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email.html">Amazon SES Developer Guide</a>.</p>',
)

export type MessageDsn = typeof MessageDsnSchema.infer

export const NotificationTypeSchema = type("'Bounce' | 'Complaint' | 'Delivery'")

export type NotificationType = typeof NotificationTypeSchema.infer

export const PutConfigurationSetDeliveryOptionsRequestSchema = type({
  ConfigurationSetName: type(ConfigurationSetNameSchema).and(
    type('unknown').describe(
      'The name of the configuration set that you want to specify the delivery options for.',
    ),
  ),
  'DeliveryOptions?': type(DeliveryOptionsSchema).and(
    type('unknown').describe(
      'Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS).',
    ),
  ),
}).describe('A request to modify the delivery options for a configuration set.')

export type PutConfigurationSetDeliveryOptionsRequest =
  typeof PutConfigurationSetDeliveryOptionsRequestSchema.infer

export const PutIdentityPolicyRequestSchema = type({
  Identity: type(IdentitySchema).and(
    type('unknown').describe(
      '<p>The identity that the policy will apply to. You can specify an identity by using its name or by using its Amazon Resource Name (ARN). Examples: <code>user@example.com</code>, <code>example.com</code>, <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>.</p> <p>To successfully call this API, you must own the identity.</p>',
    ),
  ),
  PolicyName: type(PolicyNameSchema).and(
    type('unknown').describe(
      '<p>The name of the policy.</p> <p>The policy name cannot exceed 64 characters and can only include alphanumeric characters, dashes, and underscores.</p>',
    ),
  ),
  Policy: type(PolicySchema).and(
    type('unknown').describe(
      '<p>The text of the policy in JSON format. The policy cannot exceed 4 KB.</p> <p>For information about the syntax of sending authorization policies, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization-policies.html">Amazon SES Developer Guide</a>. </p>',
    ),
  ),
}).describe(
  'Represents a request to add or update a sending authorization policy for an identity. Sending authorization is an Amazon SES feature that enables you to authorize other senders to use your identities. For information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.',
)

export type PutIdentityPolicyRequest = typeof PutIdentityPolicyRequestSchema.infer

export const RawMessageSchema = type({
  Data: type(RawMessageDataSchema).and(
    type('unknown').describe(
      '<p>The raw data of the message. This data needs to base64-encoded if you are accessing Amazon SES directly through the HTTPS interface. If you are accessing Amazon SES using an AWS SDK, the SDK takes care of the base 64-encoding for you. In all cases, the client must ensure that the message format complies with Internet email standards regarding email header fields, MIME types, and MIME encoding.</p> <p>The To:, CC:, and BCC: headers in the raw message can contain a group list.</p> <p>If you are using <code>SendRawEmail</code> with sending authorization, you can include X-headers in the raw message to specify the "Source," "From," and "Return-Path" addresses. For more information, see the documentation for <code>SendRawEmail</code>. </p> <important> <p>Do not include these X-headers in the DKIM signature, because they are removed by Amazon SES before sending the email.</p> </important> <p>For more information, go to the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-email-raw.html">Amazon SES Developer Guide</a>.</p>',
    ),
  ),
}).describe('Represents the raw data of the message.')

export type RawMessage = typeof RawMessageSchema.infer

export const ReceiptRuleNamesListSchema = type(ReceiptRuleNameSchema).array()

export type ReceiptRuleNamesList = typeof ReceiptRuleNamesListSchema.infer

export const ReorderReceiptRuleSetRequestSchema = type({
  RuleSetName: type(ReceiptRuleSetNameSchema).and(
    type('unknown').describe('The name of the receipt rule set to reorder.'),
  ),
  RuleNames: type(ReceiptRuleNamesListSchema).and(
    type('unknown').describe(
      "A list of the specified receipt rule set's receipt rules in the order that you want to put them.",
    ),
  ),
}).describe(
  'Represents a request to reorder the receipt rules within a receipt rule set. You use receipt rule sets to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
)

export type ReorderReceiptRuleSetRequest = typeof ReorderReceiptRuleSetRequestSchema.infer

export const SendBounceRequestSchema = type({
  OriginalMessageId: type(MessageIdSchema).and(
    type('unknown').describe('The message ID of the message to be bounced.'),
  ),
  BounceSender: type(AddressSchema).and(
    type('unknown').describe(
      'The address to use in the "From" header of the bounce message. This must be an identity that you have verified with Amazon SES.',
    ),
  ),
  'Explanation?': type(ExplanationSchema).and(
    type('unknown').describe(
      'Human-readable text for the bounce message to explain the failure. If not specified, the text will be auto-generated based on the bounced recipient information.',
    ),
  ),
  'MessageDsn?': type(MessageDsnSchema).and(
    type('unknown').describe(
      'Message-related DSN fields. If not specified, Amazon SES will choose the values.',
    ),
  ),
  BouncedRecipientInfoList: type(BouncedRecipientInfoListSchema).and(
    type('unknown').describe(
      'A list of recipients of the bounced message, including the information required to create the Delivery Status Notifications (DSNs) for the recipients. You must specify at least one <code>BouncedRecipientInfo</code> in the list.',
    ),
  ),
  'BounceSenderArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the address in the "From" header of the bounce. For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.',
    ),
  ),
}).describe(
  'Represents a request to send a bounce message to the sender of an email you received through Amazon SES.',
)

export type SendBounceRequest = typeof SendBounceRequestSchema.infer

export const SendBulkTemplatedEmailRequestSchema = type({
  Source: type(AddressSchema).and(
    type('unknown').describe(
      '<p>The email address that is sending the email. This email address must be either individually verified with Amazon SES, or from a domain that has been verified with Amazon SES. For information about verifying identities, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-addresses-and-domains.html">Amazon SES Developer Guide</a>.</p> <p>If you are sending on behalf of another user and have been permitted to do so by a sending authorization policy, then you must also specify the <code>SourceArn</code> parameter. For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in <a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the <i>local part</i> of a source email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the <i>domain part</i> of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>. The sender name (also known as the <i>friendly name</i>) may contain non-ASCII characters. These characters must be encoded using MIME encoded-word syntax, as described in <a href="https://tools.ietf.org/html/rfc2047">RFC 2047</a>. MIME encoded-word syntax uses the following form: <code>=?charset?encoding?encoded-text?=</code>.</p> </note>',
    ),
  ),
  'SourceArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to send for the email address specified in the <code>Source</code> parameter.</p> <p>For example, if the owner of <code>example.com</code> (which has ARN <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>) attaches a policy to it that authorizes you to send from <code>user@example.com</code>, then you would specify the <code>SourceArn</code> to be <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>, and the <code>Source</code> to be <code>user@example.com</code>.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
    ),
  ),
  'ReplyToAddresses?': type(AddressListSchema).and(
    type('unknown').describe(
      'The reply-to email address(es) for the message. If the recipient replies to the message, each reply-to address will receive the reply.',
    ),
  ),
  'ReturnPath?': type(AddressSchema).and(
    type('unknown').describe(
      "The email address that bounces and complaints will be forwarded to when feedback forwarding is enabled. If the message cannot be delivered to the recipient, then an error message will be returned from the recipient's ISP; this message will then be forwarded to the email address specified by the <code>ReturnPath</code> parameter. The <code>ReturnPath</code> parameter is never overwritten. This email address must be either individually verified with Amazon SES, or from a domain that has been verified with Amazon SES. ",
    ),
  ),
  'ReturnPathArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>ReturnPath</code> parameter.</p> <p>For example, if the owner of <code>example.com</code> (which has ARN <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>) attaches a policy to it that authorizes you to use <code>feedback@example.com</code>, then you would specify the <code>ReturnPathArn</code> to be <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>, and the <code>ReturnPath</code> to be <code>feedback@example.com</code>.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
    ),
  ),
  'ConfigurationSetName?': type(ConfigurationSetNameSchema).and(
    type('unknown').describe(
      'The name of the configuration set to use when you send an email using <code>SendBulkTemplatedEmail</code>.',
    ),
  ),
  'DefaultTags?': type(MessageTagListSchema).and(
    type('unknown').describe(
      'A list of tags, in the form of name/value pairs, to apply to an email that you send to a destination using <code>SendBulkTemplatedEmail</code>.',
    ),
  ),
  Template: type(TemplateNameSchema).and(
    type('unknown').describe('The template to use when sending this email.'),
  ),
  'TemplateArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe('The ARN of the template to use when sending this email.'),
  ),
  'DefaultTemplateData?': type(TemplateDataSchema).and(
    type('unknown').describe(
      '<p>A list of replacement values to apply to the template when replacement data is not specified in a Destination object. These values act as a default or fallback option when no other data is available.</p> <p>The template data is a JSON object, typically consisting of key-value pairs in which the keys correspond to replacement tags in the email template.</p>',
    ),
  ),
  Destinations: type(BulkEmailDestinationListSchema).and(
    type('unknown').describe(
      'One or more <code>Destination</code> objects. All of the recipients in a <code>Destination</code> will receive the same version of the email. You can specify up to 50 <code>Destination</code> objects within a <code>Destinations</code> array.',
    ),
  ),
}).describe(
  'Represents a request to send a templated email to multiple destinations using Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.',
)

export type SendBulkTemplatedEmailRequest = typeof SendBulkTemplatedEmailRequestSchema.infer

export const SendCustomVerificationEmailRequestSchema = type({
  EmailAddress: type(AddressSchema).and(type('unknown').describe('The email address to verify.')),
  TemplateName: type(TemplateNameSchema).and(
    type('unknown').describe(
      'The name of the custom verification email template to use when sending the verification email.',
    ),
  ),
  'ConfigurationSetName?': type(ConfigurationSetNameSchema).and(
    type('unknown').describe(
      'Name of a configuration set to use when sending the verification email.',
    ),
  ),
}).describe('Represents a request to send a custom verification email to a specified recipient.')

export type SendCustomVerificationEmailRequest =
  typeof SendCustomVerificationEmailRequestSchema.infer

export const SendEmailRequestSchema = type({
  Source: type(AddressSchema).and(
    type('unknown').describe(
      '<p>The email address that is sending the email. This email address must be either individually verified with Amazon SES, or from a domain that has been verified with Amazon SES. For information about verifying identities, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-addresses-and-domains.html">Amazon SES Developer Guide</a>.</p> <p>If you are sending on behalf of another user and have been permitted to do so by a sending authorization policy, then you must also specify the <code>SourceArn</code> parameter. For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in <a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the <i>local part</i> of a source email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the <i>domain part</i> of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>. The sender name (also known as the <i>friendly name</i>) may contain non-ASCII characters. These characters must be encoded using MIME encoded-word syntax, as described in <a href="https://tools.ietf.org/html/rfc2047">RFC 2047</a>. MIME encoded-word syntax uses the following form: <code>=?charset?encoding?encoded-text?=</code>.</p> </note>',
    ),
  ),
  Destination: type(DestinationSchema).and(
    type('unknown').describe(
      'The destination for this email, composed of To:, CC:, and BCC: fields.',
    ),
  ),
  Message: type(MessageSchema).and(type('unknown').describe('The message to be sent.')),
  'ReplyToAddresses?': type(AddressListSchema).and(
    type('unknown').describe(
      'The reply-to email address(es) for the message. If the recipient replies to the message, each reply-to address will receive the reply.',
    ),
  ),
  'ReturnPath?': type(AddressSchema).and(
    type('unknown').describe(
      "The email address that bounces and complaints will be forwarded to when feedback forwarding is enabled. If the message cannot be delivered to the recipient, then an error message will be returned from the recipient's ISP; this message will then be forwarded to the email address specified by the <code>ReturnPath</code> parameter. The <code>ReturnPath</code> parameter is never overwritten. This email address must be either individually verified with Amazon SES, or from a domain that has been verified with Amazon SES. ",
    ),
  ),
  'SourceArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to send for the email address specified in the <code>Source</code> parameter.</p> <p>For example, if the owner of <code>example.com</code> (which has ARN <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>) attaches a policy to it that authorizes you to send from <code>user@example.com</code>, then you would specify the <code>SourceArn</code> to be <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>, and the <code>Source</code> to be <code>user@example.com</code>.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
    ),
  ),
  'ReturnPathArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>ReturnPath</code> parameter.</p> <p>For example, if the owner of <code>example.com</code> (which has ARN <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>) attaches a policy to it that authorizes you to use <code>feedback@example.com</code>, then you would specify the <code>ReturnPathArn</code> to be <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>, and the <code>ReturnPath</code> to be <code>feedback@example.com</code>.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
    ),
  ),
  'Tags?': type(MessageTagListSchema).and(
    type('unknown').describe(
      'A list of tags, in the form of name/value pairs, to apply to an email that you send using <code>SendEmail</code>. Tags correspond to characteristics of the email that you define, so that you can publish email sending events.',
    ),
  ),
  'ConfigurationSetName?': type(ConfigurationSetNameSchema).and(
    type('unknown').describe(
      'The name of the configuration set to use when you send an email using <code>SendEmail</code>.',
    ),
  ),
}).describe(
  'Represents a request to send a single formatted email using Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-email-formatted.html">Amazon SES Developer Guide</a>.',
)

export type SendEmailRequest = typeof SendEmailRequestSchema.infer

export const SendRawEmailRequestSchema = type({
  'Source?': type(AddressSchema).and(
    type('unknown').describe(
      '<p>The identity\'s email address. If you do not provide a value for this parameter, you must specify a "From" address in the raw text of the message. (You can also specify both.)</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in<a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the <i>local part</i> of a source email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the <i>domain part</i> of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>. The sender name (also known as the <i>friendly name</i>) may contain non-ASCII characters. These characters must be encoded using MIME encoded-word syntax, as described in <a href="https://tools.ietf.org/html/rfc2047">RFC 2047</a>. MIME encoded-word syntax uses the following form: <code>=?charset?encoding?encoded-text?=</code>.</p> </note> <p>If you specify the <code>Source</code> parameter and have feedback forwarding enabled, then bounces and complaints will be sent to this email address. This takes precedence over any Return-Path header that you might include in the raw text of the message.</p>',
    ),
  ),
  'Destinations?': type(AddressListSchema).and(
    type('unknown').describe(
      'A list of destinations for the message, consisting of To:, CC:, and BCC: addresses.',
    ),
  ),
  RawMessage: type(RawMessageSchema).and(
    type('unknown').describe(
      '<p>The raw email message itself. The message has to meet the following criteria:</p> <ul> <li> <p>The message has to contain a header and a body, separated by a blank line.</p> </li> <li> <p>All of the required header fields must be present in the message.</p> </li> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>Attachments must be of a content type that Amazon SES supports. For a list on unsupported content types, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/mime-types.html">Unsupported Attachment Types</a> in the <i>Amazon SES Developer Guide</i>.</p> </li> <li> <p>The entire message must be base64-encoded.</p> </li> <li> <p>If any of the MIME parts in your message contain content that is outside of the 7-bit ASCII character range, we highly recommend that you encode that content. For more information, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-email-raw.html">Sending Raw Email</a> in the <i>Amazon SES Developer Guide</i>.</p> </li> <li> <p>Per <a href="https://tools.ietf.org/html/rfc5321#section-4.5.3.1.6">RFC 5321</a>, the maximum length of each line of text, including the &lt;CRLF&gt;, must not exceed 1,000 characters.</p> </li> </ul>',
    ),
  ),
  'FromArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to specify a particular "From" address in the header of the raw email.</p> <p>Instead of using this parameter, you can use the X-header <code>X-SES-FROM-ARN</code> in the raw message of the email. If you use both the <code>FromArn</code> parameter and the corresponding X-header, Amazon SES uses the value of the <code>FromArn</code> parameter.</p> <note> <p>For information about when to use this parameter, see the description of <code>SendRawEmail</code> in this guide, or see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization-delegate-sender-tasks-email.html">Amazon SES Developer Guide</a>.</p> </note>',
    ),
  ),
  'SourceArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to send for the email address specified in the <code>Source</code> parameter.</p> <p>For example, if the owner of <code>example.com</code> (which has ARN <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>) attaches a policy to it that authorizes you to send from <code>user@example.com</code>, then you would specify the <code>SourceArn</code> to be <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>, and the <code>Source</code> to be <code>user@example.com</code>.</p> <p>Instead of using this parameter, you can use the X-header <code>X-SES-SOURCE-ARN</code> in the raw message of the email. If you use both the <code>SourceArn</code> parameter and the corresponding X-header, Amazon SES uses the value of the <code>SourceArn</code> parameter.</p> <note> <p>For information about when to use this parameter, see the description of <code>SendRawEmail</code> in this guide, or see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization-delegate-sender-tasks-email.html">Amazon SES Developer Guide</a>.</p> </note>',
    ),
  ),
  'ReturnPathArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>ReturnPath</code> parameter.</p> <p>For example, if the owner of <code>example.com</code> (which has ARN <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>) attaches a policy to it that authorizes you to use <code>feedback@example.com</code>, then you would specify the <code>ReturnPathArn</code> to be <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>, and the <code>ReturnPath</code> to be <code>feedback@example.com</code>.</p> <p>Instead of using this parameter, you can use the X-header <code>X-SES-RETURN-PATH-ARN</code> in the raw message of the email. If you use both the <code>ReturnPathArn</code> parameter and the corresponding X-header, Amazon SES uses the value of the <code>ReturnPathArn</code> parameter.</p> <note> <p>For information about when to use this parameter, see the description of <code>SendRawEmail</code> in this guide, or see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization-delegate-sender-tasks-email.html">Amazon SES Developer Guide</a>.</p> </note>',
    ),
  ),
  'Tags?': type(MessageTagListSchema).and(
    type('unknown').describe(
      'A list of tags, in the form of name/value pairs, to apply to an email that you send using <code>SendRawEmail</code>. Tags correspond to characteristics of the email that you define, so that you can publish email sending events.',
    ),
  ),
  'ConfigurationSetName?': type(ConfigurationSetNameSchema).and(
    type('unknown').describe(
      'The name of the configuration set to use when you send an email using <code>SendRawEmail</code>.',
    ),
  ),
}).describe(
  'Represents a request to send a single raw email using Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-email-raw.html">Amazon SES Developer Guide</a>.',
)

export type SendRawEmailRequest = typeof SendRawEmailRequestSchema.infer

export const SendTemplatedEmailRequestSchema = type({
  Source: type(AddressSchema).and(
    type('unknown').describe(
      '<p>The email address that is sending the email. This email address must be either individually verified with Amazon SES, or from a domain that has been verified with Amazon SES. For information about verifying identities, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-addresses-and-domains.html">Amazon SES Developer Guide</a>.</p> <p>If you are sending on behalf of another user and have been permitted to do so by a sending authorization policy, then you must also specify the <code>SourceArn</code> parameter. For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in <a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the <i>local part</i> of a source email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the <i>domain part</i> of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>. The sender name (also known as the <i>friendly name</i>) may contain non-ASCII characters. These characters must be encoded using MIME encoded-word syntax, as described in<a href="https://tools.ietf.org/html/rfc2047">RFC 2047</a>. MIME encoded-word syntax uses the following form: <code>=?charset?encoding?encoded-text?=</code>.</p> </note>',
    ),
  ),
  Destination: type(DestinationSchema).and(
    type('unknown').describe(
      'The destination for this email, composed of To:, CC:, and BCC: fields. A Destination can include up to 50 recipients across these three fields.',
    ),
  ),
  'ReplyToAddresses?': type(AddressListSchema).and(
    type('unknown').describe(
      'The reply-to email address(es) for the message. If the recipient replies to the message, each reply-to address will receive the reply.',
    ),
  ),
  'ReturnPath?': type(AddressSchema).and(
    type('unknown').describe(
      "The email address that bounces and complaints will be forwarded to when feedback forwarding is enabled. If the message cannot be delivered to the recipient, then an error message will be returned from the recipient's ISP; this message will then be forwarded to the email address specified by the <code>ReturnPath</code> parameter. The <code>ReturnPath</code> parameter is never overwritten. This email address must be either individually verified with Amazon SES, or from a domain that has been verified with Amazon SES. ",
    ),
  ),
  'SourceArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to send for the email address specified in the <code>Source</code> parameter.</p> <p>For example, if the owner of <code>example.com</code> (which has ARN <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>) attaches a policy to it that authorizes you to send from <code>user@example.com</code>, then you would specify the <code>SourceArn</code> to be <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>, and the <code>Source</code> to be <code>user@example.com</code>.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
    ),
  ),
  'ReturnPathArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>ReturnPath</code> parameter.</p> <p>For example, if the owner of <code>example.com</code> (which has ARN <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>) attaches a policy to it that authorizes you to use <code>feedback@example.com</code>, then you would specify the <code>ReturnPathArn</code> to be <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>, and the <code>ReturnPath</code> to be <code>feedback@example.com</code>.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
    ),
  ),
  'Tags?': type(MessageTagListSchema).and(
    type('unknown').describe(
      'A list of tags, in the form of name/value pairs, to apply to an email that you send using <code>SendTemplatedEmail</code>. Tags correspond to characteristics of the email that you define, so that you can publish email sending events.',
    ),
  ),
  'ConfigurationSetName?': type(ConfigurationSetNameSchema).and(
    type('unknown').describe(
      'The name of the configuration set to use when you send an email using <code>SendTemplatedEmail</code>.',
    ),
  ),
  Template: type(TemplateNameSchema).and(
    type('unknown').describe('The template to use when sending this email.'),
  ),
  'TemplateArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe('The ARN of the template to use when sending this email.'),
  ),
  TemplateData: type(TemplateDataSchema).and(
    type('unknown').describe(
      'A list of replacement values to apply to the template. This parameter is a JSON object, typically consisting of key-value pairs in which the keys correspond to replacement tags in the email template.',
    ),
  ),
}).describe(
  'Represents a request to send a templated email using Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.',
)

export type SendTemplatedEmailRequest = typeof SendTemplatedEmailRequestSchema.infer

export const SetActiveReceiptRuleSetRequestSchema = type({
  'RuleSetName?': type(ReceiptRuleSetNameSchema).and(
    type('unknown').describe(
      'The name of the receipt rule set to make active. Setting this value to null disables all email receiving.',
    ),
  ),
}).describe(
  'Represents a request to set a receipt rule set as the active receipt rule set. You use receipt rule sets to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
)

export type SetActiveReceiptRuleSetRequest = typeof SetActiveReceiptRuleSetRequestSchema.infer

export const SetIdentityDkimEnabledRequestSchema = type({
  Identity: type(IdentitySchema).and(
    type('unknown').describe('The identity for which DKIM signing should be enabled or disabled.'),
  ),
  DkimEnabled: type(EnabledSchema).and(
    type('unknown').describe(
      'Sets whether DKIM signing is enabled for an identity. Set to <code>true</code> to enable DKIM signing for this identity; <code>false</code> to disable it. ',
    ),
  ),
}).describe(
  'Represents a request to enable or disable Amazon SES Easy DKIM signing for an identity. For more information about setting up Easy DKIM, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Amazon SES Developer Guide</a>.',
)

export type SetIdentityDkimEnabledRequest = typeof SetIdentityDkimEnabledRequestSchema.infer

export const SetIdentityFeedbackForwardingEnabledRequestSchema = type({
  Identity: type(IdentitySchema).and(
    type('unknown').describe(
      'The identity for which to set bounce and complaint notification forwarding. Examples: <code>user@example.com</code>, <code>example.com</code>.',
    ),
  ),
  ForwardingEnabled: type(EnabledSchema).and(
    type('unknown').describe(
      'Sets whether Amazon SES will forward bounce and complaint notifications as email. <code>true</code> specifies that Amazon SES will forward bounce and complaint notifications as email, in addition to any Amazon SNS topic publishing otherwise specified. <code>false</code> specifies that Amazon SES will publish bounce and complaint notifications only through Amazon SNS. This value can only be set to <code>false</code> when Amazon SNS topics are set for both <code>Bounce</code> and <code>Complaint</code> notification types.',
    ),
  ),
}).describe(
  'Represents a request to enable or disable whether Amazon SES forwards you bounce and complaint notifications through email. For information about email feedback forwarding, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/notifications-via-email.html">Amazon SES Developer Guide</a>.',
)

export type SetIdentityFeedbackForwardingEnabledRequest =
  typeof SetIdentityFeedbackForwardingEnabledRequestSchema.infer

export const SetIdentityHeadersInNotificationsEnabledRequestSchema = type({
  Identity: type(IdentitySchema).and(
    type('unknown').describe(
      'The identity for which to enable or disable headers in notifications. Examples: <code>user@example.com</code>, <code>example.com</code>.',
    ),
  ),
  NotificationType: type(NotificationTypeSchema).and(
    type('unknown').describe(
      'The notification type for which to enable or disable headers in notifications. ',
    ),
  ),
  Enabled: type(EnabledSchema).and(
    type('unknown').describe(
      '<p>Sets whether Amazon SES includes the original email headers in Amazon SNS notifications of the specified notification type. A value of <code>true</code> specifies that Amazon SES will include headers in notifications, and a value of <code>false</code> specifies that Amazon SES will not include headers in notifications.</p> <p>This value can only be set when <code>NotificationType</code> is already set to use a particular Amazon SNS topic.</p>',
    ),
  ),
}).describe(
  'Represents a request to set whether Amazon SES includes the original email headers in the Amazon SNS notifications of a specified type. For information about notifications, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/notifications-via-sns.html">Amazon SES Developer Guide</a>.',
)

export type SetIdentityHeadersInNotificationsEnabledRequest =
  typeof SetIdentityHeadersInNotificationsEnabledRequestSchema.infer

export const SetIdentityMailFromDomainRequestSchema = type({
  Identity: type(IdentitySchema).and(
    type('unknown').describe(
      'The verified identity for which you want to enable or disable the specified custom MAIL FROM domain.',
    ),
  ),
  'MailFromDomain?': type(MailFromDomainNameSchema).and(
    type('unknown').describe(
      'The custom MAIL FROM domain that you want the verified identity to use. The MAIL FROM domain must 1) be a subdomain of the verified identity, 2) not be used in a "From" address if the MAIL FROM domain is the destination of email feedback forwarding (for more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/mail-from.html">Amazon SES Developer Guide</a>), and 3) not be used to receive emails. A value of <code>null</code> disables the custom MAIL FROM setting for the identity.',
    ),
  ),
  'BehaviorOnMXFailure?': type(BehaviorOnMXFailureSchema).and(
    type('unknown').describe(
      '<p>The action that you want Amazon SES to take if it cannot successfully read the required MX record when you send an email. If you choose <code>UseDefaultValue</code>, Amazon SES will use amazonses.com (or a subdomain of that) as the MAIL FROM domain. If you choose <code>RejectMessage</code>, Amazon SES will return a <code>MailFromDomainNotVerified</code> error and not send the email.</p> <p>The action specified in <code>BehaviorOnMXFailure</code> is taken when the custom MAIL FROM domain setup is in the <code>Pending</code>, <code>Failed</code>, and <code>TemporaryFailure</code> states.</p>',
    ),
  ),
}).describe(
  'Represents a request to enable or disable the Amazon SES custom MAIL FROM domain setup for a verified identity. For information about using a custom MAIL FROM domain, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/mail-from.html">Amazon SES Developer Guide</a>.',
)

export type SetIdentityMailFromDomainRequest = typeof SetIdentityMailFromDomainRequestSchema.infer

export const SetIdentityNotificationTopicRequestSchema = type({
  Identity: type(IdentitySchema).and(
    type('unknown').describe(
      '<p>The identity (email address or domain) that you want to set the Amazon SNS topic for.</p> <important> <p>You can only specify a verified identity for this parameter.</p> </important> <p>You can specify an identity by using its name or by using its Amazon Resource Name (ARN). The following examples are all valid identities: <code>sender@example.com</code>, <code>example.com</code>, <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>.</p>',
    ),
  ),
  NotificationType: type(NotificationTypeSchema).and(
    type('unknown').describe(
      'The type of notifications that will be published to the specified Amazon SNS topic.',
    ),
  ),
  'SnsTopic?': type(NotificationTopicSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Amazon SNS topic. If the parameter is omitted from the request or a null value is passed, <code>SnsTopic</code> is cleared and publishing is disabled.',
    ),
  ),
}).describe(
  'Represents a request to specify the Amazon SNS topic to which Amazon SES will publish bounce, complaint, or delivery notifications for emails sent with that identity as the Source. For information about Amazon SES notifications, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/notifications-via-sns.html">Amazon SES Developer Guide</a>.',
)

export type SetIdentityNotificationTopicRequest =
  typeof SetIdentityNotificationTopicRequestSchema.infer

export const SetReceiptRulePositionRequestSchema = type({
  RuleSetName: type(ReceiptRuleSetNameSchema).and(
    type('unknown').describe(
      'The name of the receipt rule set that contains the receipt rule to reposition.',
    ),
  ),
  RuleName: type(ReceiptRuleNameSchema).and(
    type('unknown').describe('The name of the receipt rule to reposition.'),
  ),
  'After?': type(ReceiptRuleNameSchema).and(
    type('unknown').describe(
      'The name of the receipt rule after which to place the specified receipt rule.',
    ),
  ),
}).describe(
  'Represents a request to set the position of a receipt rule in a receipt rule set. You use receipt rule sets to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
)

export type SetReceiptRulePositionRequest = typeof SetReceiptRulePositionRequestSchema.infer

export const TestRenderTemplateRequestSchema = type({
  TemplateName: type(TemplateNameSchema).and(
    type('unknown').describe('The name of the template that you want to render.'),
  ),
  TemplateData: type(TemplateDataSchema).and(
    type('unknown').describe(
      'A list of replacement values to apply to the template. This parameter is a JSON object, typically consisting of key-value pairs in which the keys correspond to replacement tags in the email template.',
    ),
  ),
})

export type TestRenderTemplateRequest = typeof TestRenderTemplateRequestSchema.infer

export const UpdateAccountSendingEnabledRequestSchema = type({
  'Enabled?': type(EnabledSchema).and(
    type('unknown').describe(
      'Describes whether email sending is enabled or disabled for your Amazon SES account in the current AWS Region.',
    ),
  ),
}).describe(
  'Represents a request to enable or disable the email sending capabilities for your entire Amazon SES account.',
)

export type UpdateAccountSendingEnabledRequest =
  typeof UpdateAccountSendingEnabledRequestSchema.infer

export const UpdateConfigurationSetEventDestinationRequestSchema = type({
  ConfigurationSetName: type(ConfigurationSetNameSchema).and(
    type('unknown').describe(
      'The name of the configuration set that contains the event destination that you want to update.',
    ),
  ),
  EventDestination: type(EventDestinationSchema).and(
    type('unknown').describe(
      'The event destination object that you want to apply to the specified configuration set.',
    ),
  ),
}).describe(
  'Represents a request to update the event destination of a configuration set. Configuration sets enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.',
)

export type UpdateConfigurationSetEventDestinationRequest =
  typeof UpdateConfigurationSetEventDestinationRequestSchema.infer

export const UpdateConfigurationSetReputationMetricsEnabledRequestSchema = type({
  ConfigurationSetName: type(ConfigurationSetNameSchema).and(
    type('unknown').describe('The name of the configuration set that you want to update.'),
  ),
  Enabled: type(EnabledSchema).and(
    type('unknown').describe(
      'Describes whether or not Amazon SES will publish reputation metrics for the configuration set, such as bounce and complaint rates, to Amazon CloudWatch.',
    ),
  ),
}).describe(
  'Represents a request to modify the reputation metric publishing settings for a configuration set.',
)

export type UpdateConfigurationSetReputationMetricsEnabledRequest =
  typeof UpdateConfigurationSetReputationMetricsEnabledRequestSchema.infer

export const UpdateConfigurationSetSendingEnabledRequestSchema = type({
  ConfigurationSetName: type(ConfigurationSetNameSchema).and(
    type('unknown').describe('The name of the configuration set that you want to update.'),
  ),
  Enabled: type(EnabledSchema).and(
    type('unknown').describe(
      'Describes whether email sending is enabled or disabled for the configuration set. ',
    ),
  ),
}).describe(
  'Represents a request to enable or disable the email sending capabilities for a specific configuration set.',
)

export type UpdateConfigurationSetSendingEnabledRequest =
  typeof UpdateConfigurationSetSendingEnabledRequestSchema.infer

export const UpdateConfigurationSetTrackingOptionsRequestSchema = type({
  ConfigurationSetName: type(ConfigurationSetNameSchema).and(
    type('unknown').describe(
      'The name of the configuration set for which you want to update the custom tracking domain.',
    ),
  ),
  TrackingOptions: TrackingOptionsSchema,
}).describe('Represents a request to update the tracking options for a configuration set. ')

export type UpdateConfigurationSetTrackingOptionsRequest =
  typeof UpdateConfigurationSetTrackingOptionsRequestSchema.infer

export const UpdateCustomVerificationEmailTemplateRequestSchema = type({
  TemplateName: type(TemplateNameSchema).and(
    type('unknown').describe(
      'The name of the custom verification email template that you want to update.',
    ),
  ),
  'FromEmailAddress?': type(FromAddressSchema).and(
    type('unknown').describe('The email address that the custom verification email is sent from.'),
  ),
  'TemplateSubject?': type(SubjectSchema).and(
    type('unknown').describe('The subject line of the custom verification email.'),
  ),
  'TemplateContent?': type(TemplateContentSchema).and(
    type('unknown').describe(
      'The content of the custom verification email. The total size of the email must be less than 10 MB. The message body may contain HTML, with some limitations. For more information, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/custom-verification-emails.html#custom-verification-emails-faq">Custom Verification Email Frequently Asked Questions</a> in the <i>Amazon SES Developer Guide</i>.',
    ),
  ),
  'SuccessRedirectionURL?': type(SuccessRedirectionURLSchema).and(
    type('unknown').describe(
      'The URL that the recipient of the verification email is sent to if his or her address is successfully verified.',
    ),
  ),
  'FailureRedirectionURL?': type(FailureRedirectionURLSchema).and(
    type('unknown').describe(
      'The URL that the recipient of the verification email is sent to if his or her address is not successfully verified.',
    ),
  ),
}).describe('Represents a request to update an existing custom verification email template.')

export type UpdateCustomVerificationEmailTemplateRequest =
  typeof UpdateCustomVerificationEmailTemplateRequestSchema.infer

export const UpdateReceiptRuleRequestSchema = type({
  RuleSetName: type(ReceiptRuleSetNameSchema).and(
    type('unknown').describe('The name of the receipt rule set that the receipt rule belongs to.'),
  ),
  Rule: type(ReceiptRuleSchema).and(
    type('unknown').describe(
      'A data structure that contains the updated receipt rule information.',
    ),
  ),
}).describe(
  'Represents a request to update a receipt rule. You use receipt rules to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
)

export type UpdateReceiptRuleRequest = typeof UpdateReceiptRuleRequestSchema.infer

export const UpdateTemplateRequestSchema = type({ Template: TemplateSchema })

export type UpdateTemplateRequest = typeof UpdateTemplateRequestSchema.infer

export const VerifyDomainDkimRequestSchema = type({
  Domain: type(DomainSchema).and(
    type('unknown').describe('The name of the domain to be verified for Easy DKIM signing.'),
  ),
}).describe(
  'Represents a request to generate the CNAME records needed to set up Easy DKIM with Amazon SES. For more information about setting up Easy DKIM, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Amazon SES Developer Guide</a>.',
)

export type VerifyDomainDkimRequest = typeof VerifyDomainDkimRequestSchema.infer

export const VerifyDomainIdentityRequestSchema = type({
  Domain: type(DomainSchema).and(type('unknown').describe('The domain to be verified.')),
}).describe(
  'Represents a request to begin Amazon SES domain verification and to generate the TXT records that you must publish to the DNS server of your domain to complete the verification. For information about domain verification, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-domains.html">Amazon SES Developer Guide</a>.',
)

export type VerifyDomainIdentityRequest = typeof VerifyDomainIdentityRequestSchema.infer

export const VerifyEmailAddressRequestSchema = type({
  EmailAddress: type(AddressSchema).and(
    type('unknown').describe('The email address to be verified.'),
  ),
}).describe(
  'Represents a request to begin email address verification with Amazon SES. For information about email address verification, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-email-addresses.html">Amazon SES Developer Guide</a>.',
)

export type VerifyEmailAddressRequest = typeof VerifyEmailAddressRequestSchema.infer

export const VerifyEmailIdentityRequestSchema = type({
  EmailAddress: type(AddressSchema).and(
    type('unknown').describe('The email address to be verified.'),
  ),
}).describe(
  'Represents a request to begin email address verification with Amazon SES. For information about email address verification, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-email-addresses.html">Amazon SES Developer Guide</a>.',
)

export type VerifyEmailIdentityRequest = typeof VerifyEmailIdentityRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getActionCloneReceiptRuleSetHandler = defineHandler({
  query: {
    '~standard': type({
      RuleSetName: 'string',
      OriginalRuleSetName: 'string',
      Action: "'CloneReceiptRuleSet'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionCloneReceiptRuleSetHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CloneReceiptRuleSet'", Version: "'2010-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionCreateConfigurationSetHandler = defineHandler({
  query: {
    '~standard': type({
      ConfigurationSet: type({
        Name: type(ConfigurationSetNameSchema).and(
          type('unknown').describe(
            '<p>The name of the configuration set. The name must meet the following requirements:</p> <ul> <li> <p>Contain only letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Contain 64 characters or fewer.</p> </li> </ul>',
          ),
        ),
      }).describe(
        '<p>The name of the configuration set.</p> <p>Configuration sets let you create groups of rules that you can apply to the emails you send using Amazon SES. For more information about using configuration sets, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/using-configuration-sets.html">Using Amazon SES Configuration Sets</a> in the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/">Amazon SES Developer Guide</a>.</p>',
      ),
      Action: "'CreateConfigurationSet'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionCreateConfigurationSetHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CreateConfigurationSet'", Version: "'2010-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionCreateConfigurationSetEventDestinationHandler = defineHandler({
  query: {
    '~standard': type({
      ConfigurationSetName: 'string',
      EventDestination: type({
        Name: type(EventDestinationNameSchema).and(
          type('unknown').describe(
            '<p>The name of the event destination. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Contain less than 64 characters.</p> </li> </ul>',
          ),
        ),
        'Enabled?': type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ).and(
          type('unknown').describe(
            'Sets whether Amazon SES publishes events to this destination when you send an email with the associated configuration set. Set to <code>true</code> to enable publishing to this destination; set to <code>false</code> to prevent publishing to this destination. The default value is <code>false</code>.',
          ),
        ),
        MatchingEventTypes: type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(EventTypeSchema).array(),
          ),
        ).and(
          type('unknown').describe(
            'The type of email sending events to publish to the event destination.',
          ),
        ),
        'KinesisFirehoseDestination?': type(KinesisFirehoseDestinationSchema).and(
          type('unknown').describe(
            'An object that contains the delivery stream ARN and the IAM role ARN associated with an Amazon Kinesis Firehose event destination.',
          ),
        ),
        'CloudWatchDestination?': type(
          type({
            DimensionConfigurations: type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(CloudWatchDimensionConfigurationSchema).array(),
              ),
            ).and(
              type('unknown').describe(
                'A list of dimensions upon which to categorize your emails when you publish email sending events to Amazon CloudWatch.',
              ),
            ),
          }).describe(
            '<p>Contains information associated with an Amazon CloudWatch event destination to which email sending events are published.</p> <p>Event destinations, such as Amazon CloudWatch, are associated with configuration sets, which enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p>',
          ),
        ).and(
          type('unknown').describe(
            'An object that contains the names, default values, and sources of the dimensions associated with an Amazon CloudWatch event destination.',
          ),
        ),
        'SNSDestination?': type(SNSDestinationSchema).and(
          type('unknown').describe(
            'An object that contains the topic ARN associated with an Amazon Simple Notification Service (Amazon SNS) event destination.',
          ),
        ),
      }).describe(
        '<p>Contains information about the event destination that the specified email sending events will be published to.</p> <note> <p>When you create or update an event destination, you must provide one, and only one, destination. The destination can be Amazon CloudWatch, Amazon Kinesis Firehose or Amazon Simple Notification Service (Amazon SNS).</p> </note> <p>Event destinations are associated with configuration sets, which enable you to publish email sending events to Amazon CloudWatch, Amazon Kinesis Firehose, or Amazon Simple Notification Service (Amazon SNS). For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p>',
      ),
      Action: "'CreateConfigurationSetEventDestination'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionCreateConfigurationSetEventDestinationHandler = defineHandler({
  query: {
    '~standard': type({
      Action: "'CreateConfigurationSetEventDestination'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionCreateConfigurationSetTrackingOptionsHandler = defineHandler({
  query: {
    '~standard': type({
      ConfigurationSetName: 'string',
      TrackingOptions: type({
        'CustomRedirectDomain?': type(CustomRedirectDomainSchema).and(
          type('unknown').describe(
            'The custom subdomain that will be used to redirect email recipients to the Amazon SES event tracking domain.',
          ),
        ),
      }).describe(
        '<p>A domain that is used to redirect email recipients to an Amazon SES-operated domain. This domain captures open and click events generated by Amazon SES emails.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/configure-custom-open-click-domains.html">Configuring Custom Domains to Handle Open and Click Tracking</a> in the <i>Amazon SES Developer Guide</i>.</p>',
      ),
      Action: "'CreateConfigurationSetTrackingOptions'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionCreateConfigurationSetTrackingOptionsHandler = defineHandler({
  query: {
    '~standard': type({
      Action: "'CreateConfigurationSetTrackingOptions'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionCreateCustomVerificationEmailTemplateHandler = defineHandler({
  query: {
    '~standard': type({
      TemplateName: 'string',
      FromEmailAddress: 'string',
      TemplateSubject: 'string',
      TemplateContent: 'string',
      SuccessRedirectionURL: 'string',
      FailureRedirectionURL: 'string',
      Action: "'CreateCustomVerificationEmailTemplate'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionCreateCustomVerificationEmailTemplateHandler = defineHandler({
  query: {
    '~standard': type({
      Action: "'CreateCustomVerificationEmailTemplate'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionCreateReceiptFilterHandler = defineHandler({
  query: {
    '~standard': type({
      Filter: type({
        Name: type(ReceiptFilterNameSchema).and(
          type('unknown').describe(
            '<p>The name of the IP address filter. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Start and end with a letter or number.</p> </li> <li> <p>Contain less than 64 characters.</p> </li> </ul>',
          ),
        ),
        IpFilter: type(ReceiptIpFilterSchema).and(
          type('unknown').describe(
            'A structure that provides the IP addresses to block or allow, and whether to block or allow incoming mail from them.',
          ),
        ),
      }).describe(
        '<p>A receipt IP address filter enables you to specify whether to accept or reject mail originating from an IP address or range of IP addresses.</p> <p>For information about setting up IP address filters, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-ip-filters.html">Amazon SES Developer Guide</a>.</p>',
      ),
      Action: "'CreateReceiptFilter'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionCreateReceiptFilterHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CreateReceiptFilter'", Version: "'2010-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionCreateReceiptRuleHandler = defineHandler({
  query: {
    '~standard': type({
      RuleSetName: 'string',
      'After?': 'string',
      Rule: type({
        Name: type(ReceiptRuleNameSchema).and(
          type('unknown').describe(
            '<p>The name of the receipt rule. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Start and end with a letter or number.</p> </li> <li> <p>Contain less than 64 characters.</p> </li> </ul>',
          ),
        ),
        'Enabled?': type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ).and(
          type('unknown').describe(
            'If <code>true</code>, the receipt rule is active. The default value is <code>false</code>.',
          ),
        ),
        'TlsPolicy?': type(TlsPolicySchema).and(
          type('unknown').describe(
            'Specifies whether Amazon SES should require that incoming email is delivered over a connection encrypted with Transport Layer Security (TLS). If this parameter is set to <code>Require</code>, Amazon SES will bounce emails that are not received over TLS. The default is <code>Optional</code>.',
          ),
        ),
        'Recipients?': type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(RecipientSchema).array(),
          ),
        ).and(
          type('unknown').describe(
            'The recipient domains and email addresses that the receipt rule applies to. If this field is not specified, this rule will match all recipients under all verified domains.',
          ),
        ),
        'Actions?': type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(ReceiptActionSchema).array(),
          ),
        ).and(
          type('unknown').describe(
            'An ordered list of actions to perform on messages that match at least one of the recipient email addresses or domains specified in the receipt rule.',
          ),
        ),
        'ScanEnabled?': type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ).and(
          type('unknown').describe(
            'If <code>true</code>, then messages that this receipt rule applies to are scanned for spam and viruses. The default value is <code>false</code>.',
          ),
        ),
      }).describe(
        '<p>Receipt rules enable you to specify which actions Amazon SES should take when it receives mail on behalf of one or more email addresses or domains that you own.</p> <p>Each receipt rule defines a set of email addresses or domains that it applies to. If the email addresses or domains match at least one recipient address of the message, Amazon SES executes all of the receipt rule\'s actions on the message.</p> <p>For information about setting up receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-receipt-rules.html">Amazon SES Developer Guide</a>.</p>',
      ),
      Action: "'CreateReceiptRule'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionCreateReceiptRuleHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CreateReceiptRule'", Version: "'2010-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionCreateReceiptRuleSetHandler = defineHandler({
  query: {
    '~standard': type({
      RuleSetName: 'string',
      Action: "'CreateReceiptRuleSet'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionCreateReceiptRuleSetHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CreateReceiptRuleSet'", Version: "'2010-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionCreateTemplateHandler = defineHandler({
  query: {
    '~standard': type({
      Template: type({
        TemplateName: type(TemplateNameSchema).and(
          type('unknown').describe(
            'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
          ),
        ),
        'SubjectPart?': type(SubjectPartSchema).and(
          type('unknown').describe('The subject line of the email.'),
        ),
        'TextPart?': type(TextPartSchema).and(
          type('unknown').describe(
            'The email body that will be visible to recipients whose email clients do not display HTML.',
          ),
        ),
        'HtmlPart?': type(HtmlPartSchema).and(
          type('unknown').describe('The HTML body of the email.'),
        ),
      }).describe(
        'The content of the email, composed of a subject line, an HTML part, and a text-only part.',
      ),
      Action: "'CreateTemplate'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionCreateTemplateHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CreateTemplate'", Version: "'2010-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDeleteConfigurationSetHandler = defineHandler({
  query: {
    '~standard': type({
      ConfigurationSetName: 'string',
      Action: "'DeleteConfigurationSet'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDeleteConfigurationSetHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteConfigurationSet'", Version: "'2010-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDeleteConfigurationSetEventDestinationHandler = defineHandler({
  query: {
    '~standard': type({
      ConfigurationSetName: 'string',
      EventDestinationName: 'string',
      Action: "'DeleteConfigurationSetEventDestination'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDeleteConfigurationSetEventDestinationHandler = defineHandler({
  query: {
    '~standard': type({
      Action: "'DeleteConfigurationSetEventDestination'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDeleteConfigurationSetTrackingOptionsHandler = defineHandler({
  query: {
    '~standard': type({
      ConfigurationSetName: 'string',
      Action: "'DeleteConfigurationSetTrackingOptions'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDeleteConfigurationSetTrackingOptionsHandler = defineHandler({
  query: {
    '~standard': type({
      Action: "'DeleteConfigurationSetTrackingOptions'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDeleteCustomVerificationEmailTemplateHandler = defineHandler({
  query: {
    '~standard': type({
      TemplateName: 'string',
      Action: "'DeleteCustomVerificationEmailTemplate'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDeleteCustomVerificationEmailTemplateHandler = defineHandler({
  query: {
    '~standard': type({
      Action: "'DeleteCustomVerificationEmailTemplate'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDeleteIdentityHandler = defineHandler({
  query: {
    '~standard': type({ Identity: 'string', Action: "'DeleteIdentity'", Version: "'2010-12-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDeleteIdentityHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteIdentity'", Version: "'2010-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDeleteIdentityPolicyHandler = defineHandler({
  query: {
    '~standard': type({
      Identity: 'string',
      PolicyName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      Action: "'DeleteIdentityPolicy'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDeleteIdentityPolicyHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteIdentityPolicy'", Version: "'2010-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDeleteReceiptFilterHandler = defineHandler({
  query: {
    '~standard': type({
      FilterName: 'string',
      Action: "'DeleteReceiptFilter'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDeleteReceiptFilterHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteReceiptFilter'", Version: "'2010-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDeleteReceiptRuleHandler = defineHandler({
  query: {
    '~standard': type({
      RuleSetName: 'string',
      RuleName: 'string',
      Action: "'DeleteReceiptRule'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDeleteReceiptRuleHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteReceiptRule'", Version: "'2010-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDeleteReceiptRuleSetHandler = defineHandler({
  query: {
    '~standard': type({
      RuleSetName: 'string',
      Action: "'DeleteReceiptRuleSet'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDeleteReceiptRuleSetHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteReceiptRuleSet'", Version: "'2010-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDeleteTemplateHandler = defineHandler({
  query: {
    '~standard': type({
      TemplateName: 'string',
      Action: "'DeleteTemplate'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDeleteTemplateHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteTemplate'", Version: "'2010-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDeleteVerifiedEmailAddressHandler = defineHandler({
  query: {
    '~standard': type({
      EmailAddress: 'string',
      Action: "'DeleteVerifiedEmailAddress'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDeleteVerifiedEmailAddressHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteVerifiedEmailAddress'", Version: "'2010-12-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeActiveReceiptRuleSetHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeActiveReceiptRuleSet'", Version: "'2010-12-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeActiveReceiptRuleSetHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeActiveReceiptRuleSet'", Version: "'2010-12-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeConfigurationSetHandler = defineHandler({
  query: {
    '~standard': type({
      ConfigurationSetName: 'string',
      'ConfigurationSetAttributeNames?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ConfigurationSetAttributeSchema).array(),
      ),
      Action: "'DescribeConfigurationSet'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeConfigurationSetHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeConfigurationSet'", Version: "'2010-12-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeReceiptRuleHandler = defineHandler({
  query: {
    '~standard': type({
      RuleSetName: 'string',
      RuleName: 'string',
      Action: "'DescribeReceiptRule'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeReceiptRuleHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeReceiptRule'", Version: "'2010-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeReceiptRuleSetHandler = defineHandler({
  query: {
    '~standard': type({
      RuleSetName: 'string',
      Action: "'DescribeReceiptRuleSet'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeReceiptRuleSetHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeReceiptRuleSet'", Version: "'2010-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionGetAccountSendingEnabledHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'GetAccountSendingEnabled'", Version: "'2010-12-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionGetAccountSendingEnabledHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'GetAccountSendingEnabled'", Version: "'2010-12-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionGetCustomVerificationEmailTemplateHandler = defineHandler({
  query: {
    '~standard': type({
      TemplateName: 'string',
      Action: "'GetCustomVerificationEmailTemplate'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionGetCustomVerificationEmailTemplateHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'GetCustomVerificationEmailTemplate'", Version: "'2010-12-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionGetIdentityDkimAttributesHandler = defineHandler({
  query: {
    '~standard': type({
      Identities: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(IdentitySchema).array(),
      ),
      Action: "'GetIdentityDkimAttributes'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionGetIdentityDkimAttributesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'GetIdentityDkimAttributes'", Version: "'2010-12-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionGetIdentityMailFromDomainAttributesHandler = defineHandler({
  query: {
    '~standard': type({
      Identities: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(IdentitySchema).array(),
      ),
      Action: "'GetIdentityMailFromDomainAttributes'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionGetIdentityMailFromDomainAttributesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'GetIdentityMailFromDomainAttributes'", Version: "'2010-12-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionGetIdentityNotificationAttributesHandler = defineHandler({
  query: {
    '~standard': type({
      Identities: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(IdentitySchema).array(),
      ),
      Action: "'GetIdentityNotificationAttributes'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionGetIdentityNotificationAttributesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'GetIdentityNotificationAttributes'", Version: "'2010-12-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionGetIdentityPoliciesHandler = defineHandler({
  query: {
    '~standard': type({
      Identity: 'string',
      PolicyNames: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(PolicyNameSchema).array(),
      ),
      Action: "'GetIdentityPolicies'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionGetIdentityPoliciesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'GetIdentityPolicies'", Version: "'2010-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionGetIdentityVerificationAttributesHandler = defineHandler({
  query: {
    '~standard': type({
      Identities: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(IdentitySchema).array(),
      ),
      Action: "'GetIdentityVerificationAttributes'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionGetIdentityVerificationAttributesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'GetIdentityVerificationAttributes'", Version: "'2010-12-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionGetSendQuotaHandler = defineHandler({
  query: { '~standard': type({ Action: "'GetSendQuota'", Version: "'2010-12-01'" })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionGetSendQuotaHandler = defineHandler({
  query: { '~standard': type({ Action: "'GetSendQuota'", Version: "'2010-12-01'" })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionGetSendStatisticsHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'GetSendStatistics'", Version: "'2010-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionGetSendStatisticsHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'GetSendStatistics'", Version: "'2010-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionGetTemplateHandler = defineHandler({
  query: {
    '~standard': type({ TemplateName: 'string', Action: "'GetTemplate'", Version: "'2010-12-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionGetTemplateHandler = defineHandler({
  query: { '~standard': type({ Action: "'GetTemplate'", Version: "'2010-12-01'" })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionListConfigurationSetsHandler = defineHandler({
  query: {
    '~standard': type({
      'NextToken?': 'string',
      'MaxItems?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      Action: "'ListConfigurationSets'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionListConfigurationSetsHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ListConfigurationSets'", Version: "'2010-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionListCustomVerificationEmailTemplatesHandler = defineHandler({
  query: {
    '~standard': type({
      'NextToken?': 'string',
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      Action: "'ListCustomVerificationEmailTemplates'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionListCustomVerificationEmailTemplatesHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxResults?': 'string',
      'NextToken?': 'string',
      Action: "'ListCustomVerificationEmailTemplates'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionListIdentitiesHandler = defineHandler({
  query: {
    '~standard': type({
      'IdentityType?': "'EmailAddress' | 'Domain'",
      'NextToken?': 'string',
      'MaxItems?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      Action: "'ListIdentities'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionListIdentitiesHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxItems?': 'string',
      'NextToken?': 'string',
      Action: "'ListIdentities'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionListIdentityPoliciesHandler = defineHandler({
  query: {
    '~standard': type({
      Identity: 'string',
      Action: "'ListIdentityPolicies'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionListIdentityPoliciesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ListIdentityPolicies'", Version: "'2010-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionListReceiptFiltersHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ListReceiptFilters'", Version: "'2010-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionListReceiptFiltersHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ListReceiptFilters'", Version: "'2010-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionListReceiptRuleSetsHandler = defineHandler({
  query: {
    '~standard': type({
      'NextToken?': 'string',
      Action: "'ListReceiptRuleSets'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionListReceiptRuleSetsHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ListReceiptRuleSets'", Version: "'2010-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionListTemplatesHandler = defineHandler({
  query: {
    '~standard': type({
      'NextToken?': 'string',
      'MaxItems?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      Action: "'ListTemplates'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionListTemplatesHandler = defineHandler({
  query: { '~standard': type({ Action: "'ListTemplates'", Version: "'2010-12-01'" })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionListVerifiedEmailAddressesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ListVerifiedEmailAddresses'", Version: "'2010-12-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionListVerifiedEmailAddressesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ListVerifiedEmailAddresses'", Version: "'2010-12-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionPutConfigurationSetDeliveryOptionsHandler = defineHandler({
  query: {
    '~standard': type({
      ConfigurationSetName: 'string',
      'DeliveryOptions?': type({
        'TlsPolicy?': type(TlsPolicySchema).and(
          type('unknown').describe(
            "Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS). If the value is <code>Require</code>, messages are only delivered if a TLS connection can be established. If the value is <code>Optional</code>, messages can be delivered in plain text if a TLS connection can't be established.",
          ),
        ),
      }).describe(
        'Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS).',
      ),
      Action: "'PutConfigurationSetDeliveryOptions'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionPutConfigurationSetDeliveryOptionsHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'PutConfigurationSetDeliveryOptions'", Version: "'2010-12-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionPutIdentityPolicyHandler = defineHandler({
  query: {
    '~standard': type({
      Identity: 'string',
      PolicyName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      Policy: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      Action: "'PutIdentityPolicy'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionPutIdentityPolicyHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'PutIdentityPolicy'", Version: "'2010-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionReorderReceiptRuleSetHandler = defineHandler({
  query: {
    '~standard': type({
      RuleSetName: 'string',
      RuleNames: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ReceiptRuleNameSchema).array(),
      ),
      Action: "'ReorderReceiptRuleSet'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionReorderReceiptRuleSetHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ReorderReceiptRuleSet'", Version: "'2010-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionSendBounceHandler = defineHandler({
  query: {
    '~standard': type({
      OriginalMessageId: 'string',
      BounceSender: 'string',
      'Explanation?': 'string',
      'MessageDsn?': type({
        ReportingMta: type(ReportingMtaSchema).and(
          type('unknown').describe(
            'The reporting MTA that attempted to deliver the message, formatted as specified in <a href="https://tools.ietf.org/html/rfc3464">RFC 3464</a> (<code>mta-name-type; mta-name</code>). The default value is <code>dns; inbound-smtp.[region].amazonaws.com</code>.',
          ),
        ),
        'ArrivalDate?': type(ArrivalDateSchema).and(
          type('unknown').describe(
            'When the message was received by the reporting mail transfer agent (MTA), in <a href="https://www.ietf.org/rfc/rfc0822.txt">RFC 822</a> date-time format.',
          ),
        ),
        'ExtensionFields?': type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(ExtensionFieldSchema).array(),
          ),
        ).and(type('unknown').describe('Additional X-headers to include in the DSN.')),
      }).describe(
        '<p>Message-related information to include in the Delivery Status Notification (DSN) when an email that Amazon SES receives on your behalf bounces.</p> <p>For information about receiving email through Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email.html">Amazon SES Developer Guide</a>.</p>',
      ),
      BouncedRecipientInfoList: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            Recipient: type(AddressSchema).and(
              type('unknown').describe('The email address of the recipient of the bounced email.'),
            ),
            'RecipientArn?': type(AmazonResourceNameSchema).and(
              type('unknown').describe(
                'This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to receive email for the recipient of the bounced email. For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.',
              ),
            ),
            'BounceType?': type(BounceTypeSchema).and(
              type('unknown').describe(
                'The reason for the bounce. You must provide either this parameter or <code>RecipientDsnFields</code>.',
              ),
            ),
            'RecipientDsnFields?': type(
              type({
                'FinalRecipient?': type(AddressSchema).and(
                  type('unknown').describe(
                    '<p>The email address that the message was ultimately delivered to. This corresponds to the <code>Final-Recipient</code> in the DSN. If not specified, <code>FinalRecipient</code> will be set to the <code>Recipient</code> specified in the <code>BouncedRecipientInfo</code> structure. Either <code>FinalRecipient</code> or the recipient in <code>BouncedRecipientInfo</code> must be a recipient of the original bounced message.</p> <note> <p>Do not prepend the <code>FinalRecipient</code> email address with <code>rfc 822;</code>, as described in <a href="https://tools.ietf.org/html/rfc3798">RFC 3798</a>.</p> </note>',
                  ),
                ),
                Action: type(DsnActionSchema).and(
                  type('unknown').describe(
                    'The action performed by the reporting mail transfer agent (MTA) as a result of its attempt to deliver the message to the recipient address. This is required by <a href="https://tools.ietf.org/html/rfc3464">RFC 3464</a>.',
                  ),
                ),
                'RemoteMta?': type(RemoteMtaSchema).and(
                  type('unknown').describe(
                    'The MTA to which the remote MTA attempted to deliver the message, formatted as specified in <a href="https://tools.ietf.org/html/rfc3464">RFC 3464</a> (<code>mta-name-type; mta-name</code>). This parameter typically applies only to propagating synchronous bounces.',
                  ),
                ),
                Status: type(DsnStatusSchema).and(
                  type('unknown').describe(
                    'The status code that indicates what went wrong. This is required by <a href="https://tools.ietf.org/html/rfc3464">RFC 3464</a>.',
                  ),
                ),
                'DiagnosticCode?': type(DiagnosticCodeSchema).and(
                  type('unknown').describe(
                    'An extended explanation of what went wrong; this is usually an SMTP response. See <a href="https://tools.ietf.org/html/rfc3463">RFC 3463</a> for the correct formatting of this parameter.',
                  ),
                ),
                'LastAttemptDate?': type(LastAttemptDateSchema).and(
                  type('unknown').describe(
                    'The time the final delivery attempt was made, in <a href="https://www.ietf.org/rfc/rfc0822.txt">RFC 822</a> date-time format.',
                  ),
                ),
                'ExtensionFields?': type(
                  type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(ExtensionFieldSchema).array(),
                  ),
                ).and(type('unknown').describe('Additional X-headers to include in the DSN.')),
              }).describe(
                '<p>Recipient-related information to include in the Delivery Status Notification (DSN) when an email that Amazon SES receives on your behalf bounces.</p> <p>For information about receiving email through Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email.html">Amazon SES Developer Guide</a>.</p>',
              ),
            ).and(
              type('unknown').describe(
                'Recipient-related DSN fields, most of which would normally be filled in automatically when provided with a <code>BounceType</code>. You must provide either this parameter or <code>BounceType</code>.',
              ),
            ),
          }).describe(
            '<p>Recipient-related information to include in the Delivery Status Notification (DSN) when an email that Amazon SES receives on your behalf bounces.</p> <p>For information about receiving email through Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email.html">Amazon SES Developer Guide</a>.</p>',
          ),
        ).array(),
      ),
      'BounceSenderArn?': 'string',
      Action: "'SendBounce'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionSendBounceHandler = defineHandler({
  query: { '~standard': type({ Action: "'SendBounce'", Version: "'2010-12-01'" })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionSendBulkTemplatedEmailHandler = defineHandler({
  query: {
    '~standard': type({
      Source: 'string',
      'SourceArn?': 'string',
      'ReplyToAddresses?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(AddressSchema).array(),
      ),
      'ReturnPath?': 'string',
      'ReturnPathArn?': 'string',
      'ConfigurationSetName?': 'string',
      'DefaultTags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(MessageTagSchema).array(),
      ),
      Template: 'string',
      'TemplateArn?': 'string',
      'DefaultTemplateData?': type('string').narrow(
        (data, ctx) => [...data].length <= 262144 || ctx.mustBe('at most 262144 characters'),
      ),
      Destinations: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            Destination: type({
              'ToAddresses?': type(
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(AddressSchema).array(),
                ),
              ).and(
                type('unknown').describe('The recipients to place on the To: line of the message.'),
              ),
              'CcAddresses?': type(
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(AddressSchema).array(),
                ),
              ).and(
                type('unknown').describe('The recipients to place on the CC: line of the message.'),
              ),
              'BccAddresses?': type(
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(AddressSchema).array(),
                ),
              ).and(
                type('unknown').describe(
                  'The recipients to place on the BCC: line of the message.',
                ),
              ),
            }).describe(
              '<p>Represents the destination of the message, consisting of To:, CC:, and BCC: fields.</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in <a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the <i>local part</i> of a destination email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the <i>domain part</i> of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>.</p> </note>',
            ),
            'ReplacementTags?': type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(MessageTagSchema).array(),
              ),
            ).and(
              type('unknown').describe(
                'A list of tags, in the form of name/value pairs, to apply to an email that you send using <code>SendBulkTemplatedEmail</code>. Tags correspond to characteristics of the email that you define, so that you can publish email sending events.',
              ),
            ),
            'ReplacementTemplateData?': type(TemplateDataSchema).and(
              type('unknown').describe(
                'A list of replacement values to apply to the template. This parameter is a JSON object, typically consisting of key-value pairs in which the keys correspond to replacement tags in the email template.',
              ),
            ),
          }).describe(
            'An array that contains one or more Destinations, as well as the tags and replacement data associated with each of those Destinations.',
          ),
        ).array(),
      ),
      Action: "'SendBulkTemplatedEmail'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionSendBulkTemplatedEmailHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'SendBulkTemplatedEmail'", Version: "'2010-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionSendCustomVerificationEmailHandler = defineHandler({
  query: {
    '~standard': type({
      EmailAddress: 'string',
      TemplateName: 'string',
      'ConfigurationSetName?': 'string',
      Action: "'SendCustomVerificationEmail'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionSendCustomVerificationEmailHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'SendCustomVerificationEmail'", Version: "'2010-12-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionSendEmailHandler = defineHandler({
  query: {
    '~standard': type({
      Source: 'string',
      Destination: type({
        'ToAddresses?': type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(AddressSchema).array(),
          ),
        ).and(type('unknown').describe('The recipients to place on the To: line of the message.')),
        'CcAddresses?': type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(AddressSchema).array(),
          ),
        ).and(type('unknown').describe('The recipients to place on the CC: line of the message.')),
        'BccAddresses?': type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(AddressSchema).array(),
          ),
        ).and(type('unknown').describe('The recipients to place on the BCC: line of the message.')),
      }).describe(
        '<p>Represents the destination of the message, consisting of To:, CC:, and BCC: fields.</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in <a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the <i>local part</i> of a destination email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the <i>domain part</i> of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>.</p> </note>',
      ),
      Message: type({
        Subject: type(ContentSchema).and(
          type('unknown').describe(
            "The subject of the message: A short summary of the content, which will appear in the recipient's inbox.",
          ),
        ),
        Body: type(BodySchema).and(type('unknown').describe('The message body.')),
      }).describe('Represents the message to be sent, composed of a subject and a body.'),
      'ReplyToAddresses?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(AddressSchema).array(),
      ),
      'ReturnPath?': 'string',
      'SourceArn?': 'string',
      'ReturnPathArn?': 'string',
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(MessageTagSchema).array(),
      ),
      'ConfigurationSetName?': 'string',
      Action: "'SendEmail'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionSendEmailHandler = defineHandler({
  query: { '~standard': type({ Action: "'SendEmail'", Version: "'2010-12-01'" })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionSendRawEmailHandler = defineHandler({
  query: {
    '~standard': type({
      'Source?': 'string',
      'Destinations?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(AddressSchema).array(),
      ),
      RawMessage: type({
        Data: type(RawMessageDataSchema).and(
          type('unknown').describe(
            '<p>The raw data of the message. This data needs to base64-encoded if you are accessing Amazon SES directly through the HTTPS interface. If you are accessing Amazon SES using an AWS SDK, the SDK takes care of the base 64-encoding for you. In all cases, the client must ensure that the message format complies with Internet email standards regarding email header fields, MIME types, and MIME encoding.</p> <p>The To:, CC:, and BCC: headers in the raw message can contain a group list.</p> <p>If you are using <code>SendRawEmail</code> with sending authorization, you can include X-headers in the raw message to specify the "Source," "From," and "Return-Path" addresses. For more information, see the documentation for <code>SendRawEmail</code>. </p> <important> <p>Do not include these X-headers in the DKIM signature, because they are removed by Amazon SES before sending the email.</p> </important> <p>For more information, go to the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-email-raw.html">Amazon SES Developer Guide</a>.</p>',
          ),
        ),
      }).describe('Represents the raw data of the message.'),
      'FromArn?': 'string',
      'SourceArn?': 'string',
      'ReturnPathArn?': 'string',
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(MessageTagSchema).array(),
      ),
      'ConfigurationSetName?': 'string',
      Action: "'SendRawEmail'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionSendRawEmailHandler = defineHandler({
  query: { '~standard': type({ Action: "'SendRawEmail'", Version: "'2010-12-01'" })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionSendTemplatedEmailHandler = defineHandler({
  query: {
    '~standard': type({
      Source: 'string',
      Destination: type({
        'ToAddresses?': type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(AddressSchema).array(),
          ),
        ).and(type('unknown').describe('The recipients to place on the To: line of the message.')),
        'CcAddresses?': type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(AddressSchema).array(),
          ),
        ).and(type('unknown').describe('The recipients to place on the CC: line of the message.')),
        'BccAddresses?': type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(AddressSchema).array(),
          ),
        ).and(type('unknown').describe('The recipients to place on the BCC: line of the message.')),
      }).describe(
        '<p>Represents the destination of the message, consisting of To:, CC:, and BCC: fields.</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in <a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the <i>local part</i> of a destination email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the <i>domain part</i> of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>.</p> </note>',
      ),
      'ReplyToAddresses?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(AddressSchema).array(),
      ),
      'ReturnPath?': 'string',
      'SourceArn?': 'string',
      'ReturnPathArn?': 'string',
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(MessageTagSchema).array(),
      ),
      'ConfigurationSetName?': 'string',
      Template: 'string',
      'TemplateArn?': 'string',
      TemplateData: type('string').narrow(
        (data, ctx) => [...data].length <= 262144 || ctx.mustBe('at most 262144 characters'),
      ),
      Action: "'SendTemplatedEmail'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionSendTemplatedEmailHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'SendTemplatedEmail'", Version: "'2010-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionSetActiveReceiptRuleSetHandler = defineHandler({
  query: {
    '~standard': type({
      'RuleSetName?': 'string',
      Action: "'SetActiveReceiptRuleSet'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionSetActiveReceiptRuleSetHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'SetActiveReceiptRuleSet'", Version: "'2010-12-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionSetIdentityDkimEnabledHandler = defineHandler({
  query: {
    '~standard': type({
      Identity: 'string',
      DkimEnabled: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: "'SetIdentityDkimEnabled'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionSetIdentityDkimEnabledHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'SetIdentityDkimEnabled'", Version: "'2010-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionSetIdentityFeedbackForwardingEnabledHandler = defineHandler({
  query: {
    '~standard': type({
      Identity: 'string',
      ForwardingEnabled: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: "'SetIdentityFeedbackForwardingEnabled'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionSetIdentityFeedbackForwardingEnabledHandler = defineHandler({
  query: {
    '~standard': type({
      Action: "'SetIdentityFeedbackForwardingEnabled'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionSetIdentityHeadersInNotificationsEnabledHandler = defineHandler({
  query: {
    '~standard': type({
      Identity: 'string',
      NotificationType: "'Bounce' | 'Complaint' | 'Delivery'",
      Enabled: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: "'SetIdentityHeadersInNotificationsEnabled'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionSetIdentityHeadersInNotificationsEnabledHandler = defineHandler({
  query: {
    '~standard': type({
      Action: "'SetIdentityHeadersInNotificationsEnabled'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionSetIdentityMailFromDomainHandler = defineHandler({
  query: {
    '~standard': type({
      Identity: 'string',
      'MailFromDomain?': 'string',
      'BehaviorOnMXFailure?': "'UseDefaultValue' | 'RejectMessage'",
      Action: "'SetIdentityMailFromDomain'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionSetIdentityMailFromDomainHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'SetIdentityMailFromDomain'", Version: "'2010-12-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionSetIdentityNotificationTopicHandler = defineHandler({
  query: {
    '~standard': type({
      Identity: 'string',
      NotificationType: "'Bounce' | 'Complaint' | 'Delivery'",
      'SnsTopic?': 'string',
      Action: "'SetIdentityNotificationTopic'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionSetIdentityNotificationTopicHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'SetIdentityNotificationTopic'", Version: "'2010-12-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionSetReceiptRulePositionHandler = defineHandler({
  query: {
    '~standard': type({
      RuleSetName: 'string',
      RuleName: 'string',
      'After?': 'string',
      Action: "'SetReceiptRulePosition'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionSetReceiptRulePositionHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'SetReceiptRulePosition'", Version: "'2010-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionTestRenderTemplateHandler = defineHandler({
  query: {
    '~standard': type({
      TemplateName: 'string',
      TemplateData: type('string').narrow(
        (data, ctx) => [...data].length <= 262144 || ctx.mustBe('at most 262144 characters'),
      ),
      Action: "'TestRenderTemplate'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionTestRenderTemplateHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'TestRenderTemplate'", Version: "'2010-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionUpdateAccountSendingEnabledHandler = defineHandler({
  query: {
    '~standard': type({
      'Enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: "'UpdateAccountSendingEnabled'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionUpdateAccountSendingEnabledHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'UpdateAccountSendingEnabled'", Version: "'2010-12-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionUpdateConfigurationSetEventDestinationHandler = defineHandler({
  query: {
    '~standard': type({
      ConfigurationSetName: 'string',
      EventDestination: type({
        Name: type(EventDestinationNameSchema).and(
          type('unknown').describe(
            '<p>The name of the event destination. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Contain less than 64 characters.</p> </li> </ul>',
          ),
        ),
        'Enabled?': type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ).and(
          type('unknown').describe(
            'Sets whether Amazon SES publishes events to this destination when you send an email with the associated configuration set. Set to <code>true</code> to enable publishing to this destination; set to <code>false</code> to prevent publishing to this destination. The default value is <code>false</code>.',
          ),
        ),
        MatchingEventTypes: type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(EventTypeSchema).array(),
          ),
        ).and(
          type('unknown').describe(
            'The type of email sending events to publish to the event destination.',
          ),
        ),
        'KinesisFirehoseDestination?': type(KinesisFirehoseDestinationSchema).and(
          type('unknown').describe(
            'An object that contains the delivery stream ARN and the IAM role ARN associated with an Amazon Kinesis Firehose event destination.',
          ),
        ),
        'CloudWatchDestination?': type(
          type({
            DimensionConfigurations: type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(CloudWatchDimensionConfigurationSchema).array(),
              ),
            ).and(
              type('unknown').describe(
                'A list of dimensions upon which to categorize your emails when you publish email sending events to Amazon CloudWatch.',
              ),
            ),
          }).describe(
            '<p>Contains information associated with an Amazon CloudWatch event destination to which email sending events are published.</p> <p>Event destinations, such as Amazon CloudWatch, are associated with configuration sets, which enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p>',
          ),
        ).and(
          type('unknown').describe(
            'An object that contains the names, default values, and sources of the dimensions associated with an Amazon CloudWatch event destination.',
          ),
        ),
        'SNSDestination?': type(SNSDestinationSchema).and(
          type('unknown').describe(
            'An object that contains the topic ARN associated with an Amazon Simple Notification Service (Amazon SNS) event destination.',
          ),
        ),
      }).describe(
        '<p>Contains information about the event destination that the specified email sending events will be published to.</p> <note> <p>When you create or update an event destination, you must provide one, and only one, destination. The destination can be Amazon CloudWatch, Amazon Kinesis Firehose or Amazon Simple Notification Service (Amazon SNS).</p> </note> <p>Event destinations are associated with configuration sets, which enable you to publish email sending events to Amazon CloudWatch, Amazon Kinesis Firehose, or Amazon Simple Notification Service (Amazon SNS). For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p>',
      ),
      Action: "'UpdateConfigurationSetEventDestination'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionUpdateConfigurationSetEventDestinationHandler = defineHandler({
  query: {
    '~standard': type({
      Action: "'UpdateConfigurationSetEventDestination'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionUpdateConfigurationSetReputationMetricsEnabledHandler = defineHandler({
  query: {
    '~standard': type({
      ConfigurationSetName: 'string',
      Enabled: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: "'UpdateConfigurationSetReputationMetricsEnabled'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionUpdateConfigurationSetReputationMetricsEnabledHandler = defineHandler({
  query: {
    '~standard': type({
      Action: "'UpdateConfigurationSetReputationMetricsEnabled'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionUpdateConfigurationSetSendingEnabledHandler = defineHandler({
  query: {
    '~standard': type({
      ConfigurationSetName: 'string',
      Enabled: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: "'UpdateConfigurationSetSendingEnabled'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionUpdateConfigurationSetSendingEnabledHandler = defineHandler({
  query: {
    '~standard': type({
      Action: "'UpdateConfigurationSetSendingEnabled'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionUpdateConfigurationSetTrackingOptionsHandler = defineHandler({
  query: {
    '~standard': type({
      ConfigurationSetName: 'string',
      TrackingOptions: type({
        'CustomRedirectDomain?': type(CustomRedirectDomainSchema).and(
          type('unknown').describe(
            'The custom subdomain that will be used to redirect email recipients to the Amazon SES event tracking domain.',
          ),
        ),
      }).describe(
        '<p>A domain that is used to redirect email recipients to an Amazon SES-operated domain. This domain captures open and click events generated by Amazon SES emails.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/configure-custom-open-click-domains.html">Configuring Custom Domains to Handle Open and Click Tracking</a> in the <i>Amazon SES Developer Guide</i>.</p>',
      ),
      Action: "'UpdateConfigurationSetTrackingOptions'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionUpdateConfigurationSetTrackingOptionsHandler = defineHandler({
  query: {
    '~standard': type({
      Action: "'UpdateConfigurationSetTrackingOptions'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionUpdateCustomVerificationEmailTemplateHandler = defineHandler({
  query: {
    '~standard': type({
      TemplateName: 'string',
      'FromEmailAddress?': 'string',
      'TemplateSubject?': 'string',
      'TemplateContent?': 'string',
      'SuccessRedirectionURL?': 'string',
      'FailureRedirectionURL?': 'string',
      Action: "'UpdateCustomVerificationEmailTemplate'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionUpdateCustomVerificationEmailTemplateHandler = defineHandler({
  query: {
    '~standard': type({
      Action: "'UpdateCustomVerificationEmailTemplate'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionUpdateReceiptRuleHandler = defineHandler({
  query: {
    '~standard': type({
      RuleSetName: 'string',
      Rule: type({
        Name: type(ReceiptRuleNameSchema).and(
          type('unknown').describe(
            '<p>The name of the receipt rule. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Start and end with a letter or number.</p> </li> <li> <p>Contain less than 64 characters.</p> </li> </ul>',
          ),
        ),
        'Enabled?': type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ).and(
          type('unknown').describe(
            'If <code>true</code>, the receipt rule is active. The default value is <code>false</code>.',
          ),
        ),
        'TlsPolicy?': type(TlsPolicySchema).and(
          type('unknown').describe(
            'Specifies whether Amazon SES should require that incoming email is delivered over a connection encrypted with Transport Layer Security (TLS). If this parameter is set to <code>Require</code>, Amazon SES will bounce emails that are not received over TLS. The default is <code>Optional</code>.',
          ),
        ),
        'Recipients?': type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(RecipientSchema).array(),
          ),
        ).and(
          type('unknown').describe(
            'The recipient domains and email addresses that the receipt rule applies to. If this field is not specified, this rule will match all recipients under all verified domains.',
          ),
        ),
        'Actions?': type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(ReceiptActionSchema).array(),
          ),
        ).and(
          type('unknown').describe(
            'An ordered list of actions to perform on messages that match at least one of the recipient email addresses or domains specified in the receipt rule.',
          ),
        ),
        'ScanEnabled?': type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ).and(
          type('unknown').describe(
            'If <code>true</code>, then messages that this receipt rule applies to are scanned for spam and viruses. The default value is <code>false</code>.',
          ),
        ),
      }).describe(
        '<p>Receipt rules enable you to specify which actions Amazon SES should take when it receives mail on behalf of one or more email addresses or domains that you own.</p> <p>Each receipt rule defines a set of email addresses or domains that it applies to. If the email addresses or domains match at least one recipient address of the message, Amazon SES executes all of the receipt rule\'s actions on the message.</p> <p>For information about setting up receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-receipt-rules.html">Amazon SES Developer Guide</a>.</p>',
      ),
      Action: "'UpdateReceiptRule'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionUpdateReceiptRuleHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'UpdateReceiptRule'", Version: "'2010-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionUpdateTemplateHandler = defineHandler({
  query: {
    '~standard': type({
      Template: type({
        TemplateName: type(TemplateNameSchema).and(
          type('unknown').describe(
            'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
          ),
        ),
        'SubjectPart?': type(SubjectPartSchema).and(
          type('unknown').describe('The subject line of the email.'),
        ),
        'TextPart?': type(TextPartSchema).and(
          type('unknown').describe(
            'The email body that will be visible to recipients whose email clients do not display HTML.',
          ),
        ),
        'HtmlPart?': type(HtmlPartSchema).and(
          type('unknown').describe('The HTML body of the email.'),
        ),
      }).describe(
        'The content of the email, composed of a subject line, an HTML part, and a text-only part.',
      ),
      Action: "'UpdateTemplate'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionUpdateTemplateHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'UpdateTemplate'", Version: "'2010-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionVerifyDomainDkimHandler = defineHandler({
  query: {
    '~standard': type({ Domain: 'string', Action: "'VerifyDomainDkim'", Version: "'2010-12-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionVerifyDomainDkimHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'VerifyDomainDkim'", Version: "'2010-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionVerifyDomainIdentityHandler = defineHandler({
  query: {
    '~standard': type({
      Domain: 'string',
      Action: "'VerifyDomainIdentity'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionVerifyDomainIdentityHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'VerifyDomainIdentity'", Version: "'2010-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionVerifyEmailAddressHandler = defineHandler({
  query: {
    '~standard': type({
      EmailAddress: 'string',
      Action: "'VerifyEmailAddress'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionVerifyEmailAddressHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'VerifyEmailAddress'", Version: "'2010-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionVerifyEmailIdentityHandler = defineHandler({
  query: {
    '~standard': type({
      EmailAddress: 'string',
      Action: "'VerifyEmailIdentity'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionVerifyEmailIdentityHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'VerifyEmailIdentity'", Version: "'2010-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})
