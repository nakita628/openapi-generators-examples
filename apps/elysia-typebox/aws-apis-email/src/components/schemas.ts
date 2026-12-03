import { t } from 'elysia'

export const CloneReceiptRuleSetResponseSchema = t.Object(
  {},
  { description: 'An empty element returned on a successful request.' },
)

export const RuleSetDoesNotExistExceptionSchema = t.Unknown()

export const AlreadyExistsExceptionSchema = t.Unknown()

export const LimitExceededExceptionSchema = t.Unknown()

export const CreateConfigurationSetResponseSchema = t.Object(
  {},
  { description: 'An empty element returned on a successful request.' },
)

export const ConfigurationSetNameSchema = t.String()

export const ConfigurationSetAlreadyExistsExceptionSchema = t.Unknown()

export const InvalidConfigurationSetExceptionSchema = t.Unknown()

export const CreateConfigurationSetEventDestinationResponseSchema = t.Object(
  {},
  { description: 'An empty element returned on a successful request.' },
)

export const EventDestinationNameSchema = t.String()

export const EnabledSchema = t.Boolean()

export const EventTypeSchema = t.UnionEnum(
  ['send', 'reject', 'bounce', 'complaint', 'delivery', 'open', 'click', 'renderingFailure'],
  { default: undefined },
)

export const EventTypesSchema = t.Array(EventTypeSchema)

export const AmazonResourceNameSchema = t.String()

export const KinesisFirehoseDestinationSchema = t.Object(
  {
    IAMRoleARN: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    DeliveryStreamARN: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Contains the delivery stream ARN and the IAM role ARN associated with an Amazon Kinesis Firehose event destination.</p> <p>Event destinations, such as Amazon Kinesis Firehose, are associated with configuration sets, which enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p>',
  },
)

export const DimensionNameSchema = t.String()

export const DimensionValueSourceSchema = t.UnionEnum(['messageTag', 'emailHeader', 'linkTag'], {
  default: undefined,
})

export const DefaultDimensionValueSchema = t.String()

export const CloudWatchDimensionConfigurationSchema = t.Object(
  {
    DimensionName: t.Intersect([DimensionNameSchema, t.Unknown()]),
    DimensionValueSource: t.Intersect([DimensionValueSourceSchema, t.Unknown()]),
    DefaultDimensionValue: t.Intersect([DefaultDimensionValueSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Contains the dimension configuration to use when you publish email sending events to Amazon CloudWatch.</p> <p>For information about publishing email sending events to Amazon CloudWatch, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p>',
  },
)

export const CloudWatchDimensionConfigurationsSchema = t.Array(
  CloudWatchDimensionConfigurationSchema,
)

export const CloudWatchDestinationSchema = t.Object(
  { DimensionConfigurations: t.Intersect([CloudWatchDimensionConfigurationsSchema, t.Unknown()]) },
  {
    description:
      '<p>Contains information associated with an Amazon CloudWatch event destination to which email sending events are published.</p> <p>Event destinations, such as Amazon CloudWatch, are associated with configuration sets, which enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p>',
  },
)

export const SNSDestinationSchema = t.Object(
  { TopicARN: t.Intersect([AmazonResourceNameSchema, t.Unknown()]) },
  {
    description:
      '<p>Contains the topic ARN associated with an Amazon Simple Notification Service (Amazon SNS) event destination.</p> <p>Event destinations, such as Amazon SNS, are associated with configuration sets, which enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p>',
  },
)

export const ConfigurationSetDoesNotExistExceptionSchema = t.Unknown()

export const EventDestinationAlreadyExistsExceptionSchema = t.Unknown()

export const InvalidCloudWatchDestinationExceptionSchema = t.Unknown()

export const InvalidFirehoseDestinationExceptionSchema = t.Unknown()

export const InvalidSNSDestinationExceptionSchema = t.Unknown()

export const CreateConfigurationSetTrackingOptionsResponseSchema = t.Object(
  {},
  { description: 'An empty element returned on a successful request.' },
)

export const CustomRedirectDomainSchema = t.String()

export const TrackingOptionsAlreadyExistsExceptionSchema = t.Unknown()

export const InvalidTrackingOptionsExceptionSchema = t.Unknown()

export const CustomVerificationEmailTemplateAlreadyExistsExceptionSchema = t.Unknown()

export const FromEmailAddressNotVerifiedExceptionSchema = t.Unknown()

export const CustomVerificationEmailInvalidContentExceptionSchema = t.Unknown()

export const CreateReceiptFilterResponseSchema = t.Object(
  {},
  { description: 'An empty element returned on a successful request.' },
)

export const ReceiptFilterNameSchema = t.String()

export const ReceiptFilterPolicySchema = t.UnionEnum(['Block', 'Allow'], { default: undefined })

export const CidrSchema = t.String()

export const ReceiptIpFilterSchema = t.Object(
  {
    Policy: t.Intersect([ReceiptFilterPolicySchema, t.Unknown()]),
    Cidr: t.Intersect([CidrSchema, t.Unknown()]),
  },
  {
    description:
      '<p>A receipt IP address filter enables you to specify whether to accept or reject mail originating from an IP address or range of IP addresses.</p> <p>For information about setting up IP address filters, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-ip-filters.html">Amazon SES Developer Guide</a>.</p>',
  },
)

export const CreateReceiptRuleResponseSchema = t.Object(
  {},
  { description: 'An empty element returned on a successful request.' },
)

export const ReceiptRuleNameSchema = t.String()

export const TlsPolicySchema = t.UnionEnum(['Require', 'Optional'], { default: undefined })

export const RecipientSchema = t.String()

export const RecipientsListSchema = t.Array(RecipientSchema)

export const S3BucketNameSchema = t.String()

export const S3KeyPrefixSchema = t.String()

export const S3ActionSchema = t.Object(
  {
    TopicArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    BucketName: t.Intersect([S3BucketNameSchema, t.Unknown()]),
    ObjectKeyPrefix: t.Optional(t.Intersect([S3KeyPrefixSchema, t.Unknown()])),
    KmsKeyArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
  },
  {
    description:
      '<p>When included in a receipt rule, this action saves the received message to an Amazon Simple Storage Service (Amazon S3) bucket and, optionally, publishes a notification to Amazon Simple Notification Service (Amazon SNS).</p> <p>To enable Amazon SES to write emails to your Amazon S3 bucket, use an AWS KMS key to encrypt your emails, or publish to an Amazon SNS topic of another account, Amazon SES must have permission to access those resources. For information about giving permissions, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-permissions.html">Amazon SES Developer Guide</a>.</p> <note> <p>When you save your emails to an Amazon S3 bucket, the maximum email size (including headers) is 30 MB. Emails larger than that will bounce.</p> </note> <p>For information about specifying Amazon S3 actions in receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-action-s3.html">Amazon SES Developer Guide</a>.</p>',
  },
)

export const BounceSmtpReplyCodeSchema = t.String()

export const BounceStatusCodeSchema = t.String()

export const BounceMessageSchema = t.String()

export const AddressSchema = t.String()

export const BounceActionSchema = t.Object(
  {
    TopicArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    SmtpReplyCode: t.Intersect([BounceSmtpReplyCodeSchema, t.Unknown()]),
    StatusCode: t.Optional(t.Intersect([BounceStatusCodeSchema, t.Unknown()])),
    Message: t.Intersect([BounceMessageSchema, t.Unknown()]),
    Sender: t.Intersect([AddressSchema, t.Unknown()]),
  },
  {
    description:
      '<p>When included in a receipt rule, this action rejects the received email by returning a bounce response to the sender and, optionally, publishes a notification to Amazon Simple Notification Service (Amazon SNS).</p> <p>For information about sending a bounce message in response to a received email, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-action-bounce.html">Amazon SES Developer Guide</a>.</p>',
  },
)

export const WorkmailActionSchema = t.Object(
  {
    TopicArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    OrganizationArn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
  },
  {
    description:
      '<p>When included in a receipt rule, this action calls Amazon WorkMail and, optionally, publishes a notification to Amazon Simple Notification Service (Amazon SNS). You will typically not use this action directly because Amazon WorkMail adds the rule automatically during its setup procedure.</p> <p>For information using a receipt rule to call Amazon WorkMail, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-action-workmail.html">Amazon SES Developer Guide</a>.</p>',
  },
)

export const InvocationTypeSchema = t.UnionEnum(['Event', 'RequestResponse'], {
  default: undefined,
})

export const LambdaActionSchema = t.Object(
  {
    TopicArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    FunctionArn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    InvocationType: t.Optional(t.Intersect([InvocationTypeSchema, t.Unknown()])),
  },
  {
    description:
      '<p>When included in a receipt rule, this action calls an AWS Lambda function and, optionally, publishes a notification to Amazon Simple Notification Service (Amazon SNS).</p> <p>To enable Amazon SES to call your AWS Lambda function or to publish to an Amazon SNS topic of another account, Amazon SES must have permission to access those resources. For information about giving permissions, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-permissions.html">Amazon SES Developer Guide</a>.</p> <p>For information about using AWS Lambda actions in receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-action-lambda.html">Amazon SES Developer Guide</a>.</p>',
  },
)

export const StopScopeSchema = t.Literal('RuleSet')

export const StopActionSchema = t.Object(
  {
    Scope: t.Intersect([StopScopeSchema, t.Unknown()]),
    TopicArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
  },
  {
    description:
      '<p>When included in a receipt rule, this action terminates the evaluation of the receipt rule set and, optionally, publishes a notification to Amazon Simple Notification Service (Amazon SNS).</p> <p>For information about setting a stop action in a receipt rule, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-action-stop.html">Amazon SES Developer Guide</a>.</p>',
  },
)

export const HeaderNameSchema = t.String()

export const HeaderValueSchema = t.String()

export const AddHeaderActionSchema = t.Object(
  {
    HeaderName: t.Intersect([HeaderNameSchema, t.Unknown()]),
    HeaderValue: t.Intersect([HeaderValueSchema, t.Unknown()]),
  },
  {
    description:
      '<p>When included in a receipt rule, this action adds a header to the received email.</p> <p>For information about adding a header using a receipt rule, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-action-add-header.html">Amazon SES Developer Guide</a>.</p>',
  },
)

export const SNSActionEncodingSchema = t.UnionEnum(['UTF-8', 'Base64'], { default: undefined })

export const SNSActionSchema = t.Object(
  {
    TopicArn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    Encoding: t.Optional(t.Intersect([SNSActionEncodingSchema, t.Unknown()])),
  },
  {
    description:
      '<p>When included in a receipt rule, this action publishes a notification to Amazon Simple Notification Service (Amazon SNS). This action includes a complete copy of the email content in the Amazon SNS notifications. Amazon SNS notifications for all other actions simply provide information about the email. They do not include the email content itself.</p> <p>If you own the Amazon SNS topic, you don\'t need to do anything to give Amazon SES permission to publish emails to it. However, if you don\'t own the Amazon SNS topic, you need to attach a policy to the topic to give Amazon SES permissions to access it. For information about giving permissions, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-permissions.html">Amazon SES Developer Guide</a>.</p> <important> <p>You can only publish emails that are 150 KB or less (including the header) to Amazon SNS. Larger emails will bounce. If you anticipate emails larger than 150 KB, use the S3 action instead.</p> </important> <p>For information about using a receipt rule to publish an Amazon SNS notification, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-action-sns.html">Amazon SES Developer Guide</a>.</p>',
  },
)

export const ReceiptActionSchema = t.Object(
  {
    S3Action: t.Optional(t.Intersect([S3ActionSchema, t.Unknown()])),
    BounceAction: t.Optional(t.Intersect([BounceActionSchema, t.Unknown()])),
    WorkmailAction: t.Optional(t.Intersect([WorkmailActionSchema, t.Unknown()])),
    LambdaAction: t.Optional(t.Intersect([LambdaActionSchema, t.Unknown()])),
    StopAction: t.Optional(t.Intersect([StopActionSchema, t.Unknown()])),
    AddHeaderAction: t.Optional(t.Intersect([AddHeaderActionSchema, t.Unknown()])),
    SNSAction: t.Optional(t.Intersect([SNSActionSchema, t.Unknown()])),
  },
  {
    description:
      '<p>An action that Amazon SES can take when it receives an email on behalf of one or more email addresses or domains that you own. An instance of this data type can represent only one action.</p> <p>For information about setting up receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-receipt-rules.html">Amazon SES Developer Guide</a>.</p>',
  },
)

export const ReceiptActionsListSchema = t.Array(ReceiptActionSchema)

export const InvalidSnsTopicExceptionSchema = t.Unknown()

export const InvalidS3ConfigurationExceptionSchema = t.Unknown()

export const InvalidLambdaFunctionExceptionSchema = t.Unknown()

export const RuleDoesNotExistExceptionSchema = t.Unknown()

export const CreateReceiptRuleSetResponseSchema = t.Object(
  {},
  { description: 'An empty element returned on a successful request.' },
)

export const CreateTemplateResponseSchema = t.Object({})

export const TemplateNameSchema = t.String()

export const SubjectPartSchema = t.String()

export const TextPartSchema = t.String()

export const HtmlPartSchema = t.String()

export const InvalidTemplateExceptionSchema = t.Unknown()

export const DeleteConfigurationSetResponseSchema = t.Object(
  {},
  { description: 'An empty element returned on a successful request.' },
)

export const DeleteConfigurationSetEventDestinationResponseSchema = t.Object(
  {},
  { description: 'An empty element returned on a successful request.' },
)

export const EventDestinationDoesNotExistExceptionSchema = t.Unknown()

export const DeleteConfigurationSetTrackingOptionsResponseSchema = t.Object(
  {},
  { description: 'An empty element returned on a successful request.' },
)

export const TrackingOptionsDoesNotExistExceptionSchema = t.Unknown()

export const DeleteIdentityResponseSchema = t.Object(
  {},
  { description: 'An empty element returned on a successful request.' },
)

export const DeleteIdentityPolicyResponseSchema = t.Object(
  {},
  { description: 'An empty element returned on a successful request.' },
)

export const DeleteReceiptFilterResponseSchema = t.Object(
  {},
  { description: 'An empty element returned on a successful request.' },
)

export const DeleteReceiptRuleResponseSchema = t.Object(
  {},
  { description: 'An empty element returned on a successful request.' },
)

export const DeleteReceiptRuleSetResponseSchema = t.Object(
  {},
  { description: 'An empty element returned on a successful request.' },
)

export const CannotDeleteExceptionSchema = t.Unknown()

export const DeleteTemplateResponseSchema = t.Object({})

export const ReceiptRuleSetNameSchema = t.String()

export const TimestampSchema = t.Date()

export const ReceiptRuleSetMetadataSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([ReceiptRuleSetNameSchema, t.Unknown()])),
    CreatedTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Information about a receipt rule set.</p> <p>A receipt rule set is a collection of rules that specify what Amazon SES should do with mail it receives on behalf of your account\'s verified domains.</p> <p>For information about setting up receipt rule sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-receipt-rule-set.html">Amazon SES Developer Guide</a>.</p>',
  },
)

export const ReceiptRuleSchema = t.Object(
  {
    Name: t.Intersect([ReceiptRuleNameSchema, t.Unknown()]),
    Enabled: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])),
    TlsPolicy: t.Optional(t.Intersect([TlsPolicySchema, t.Unknown()])),
    Recipients: t.Optional(t.Intersect([RecipientsListSchema, t.Unknown()])),
    Actions: t.Optional(t.Intersect([ReceiptActionsListSchema, t.Unknown()])),
    ScanEnabled: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Receipt rules enable you to specify which actions Amazon SES should take when it receives mail on behalf of one or more email addresses or domains that you own.</p> <p>Each receipt rule defines a set of email addresses or domains that it applies to. If the email addresses or domains match at least one recipient address of the message, Amazon SES executes all of the receipt rule\'s actions on the message.</p> <p>For information about setting up receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-receipt-rules.html">Amazon SES Developer Guide</a>.</p>',
  },
)

export const ReceiptRulesListSchema = t.Array(ReceiptRuleSchema)

export const DescribeActiveReceiptRuleSetResponseSchema = t.Object(
  {
    Metadata: t.Optional(t.Intersect([ReceiptRuleSetMetadataSchema, t.Unknown()])),
    Rules: t.Optional(t.Intersect([ReceiptRulesListSchema, t.Unknown()])),
  },
  {
    example: {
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
    description:
      'Represents the metadata and receipt rules for the receipt rule set that is currently active.',
  },
)

export const ConfigurationSetSchema = t.Object(
  { Name: t.Intersect([ConfigurationSetNameSchema, t.Unknown()]) },
  {
    description:
      '<p>The name of the configuration set.</p> <p>Configuration sets let you create groups of rules that you can apply to the emails you send using Amazon SES. For more information about using configuration sets, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/using-configuration-sets.html">Using Amazon SES Configuration Sets</a> in the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/">Amazon SES Developer Guide</a>.</p>',
  },
)

export const EventDestinationSchema = t.Object(
  {
    Name: t.Intersect([EventDestinationNameSchema, t.Unknown()]),
    Enabled: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])),
    MatchingEventTypes: t.Intersect([EventTypesSchema, t.Unknown()]),
    KinesisFirehoseDestination: t.Optional(
      t.Intersect([KinesisFirehoseDestinationSchema, t.Unknown()]),
    ),
    CloudWatchDestination: t.Optional(t.Intersect([CloudWatchDestinationSchema, t.Unknown()])),
    SNSDestination: t.Optional(t.Intersect([SNSDestinationSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains information about the event destination that the specified email sending events will be published to.</p> <note> <p>When you create or update an event destination, you must provide one, and only one, destination. The destination can be Amazon CloudWatch, Amazon Kinesis Firehose or Amazon Simple Notification Service (Amazon SNS).</p> </note> <p>Event destinations are associated with configuration sets, which enable you to publish email sending events to Amazon CloudWatch, Amazon Kinesis Firehose, or Amazon Simple Notification Service (Amazon SNS). For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p>',
  },
)

export const EventDestinationsSchema = t.Array(EventDestinationSchema)

export const TrackingOptionsSchema = t.Object(
  { CustomRedirectDomain: t.Optional(t.Intersect([CustomRedirectDomainSchema, t.Unknown()])) },
  {
    description:
      '<p>A domain that is used to redirect email recipients to an Amazon SES-operated domain. This domain captures open and click events generated by Amazon SES emails.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/configure-custom-open-click-domains.html">Configuring Custom Domains to Handle Open and Click Tracking</a> in the <i>Amazon SES Developer Guide</i>.</p>',
  },
)

export const DeliveryOptionsSchema = t.Object(
  { TlsPolicy: t.Optional(t.Intersect([TlsPolicySchema, t.Unknown()])) },
  {
    description:
      'Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS).',
  },
)

export const LastFreshStartSchema = t.Date()

export const ReputationOptionsSchema = t.Object(
  {
    SendingEnabled: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])),
    ReputationMetricsEnabled: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])),
    LastFreshStart: t.Optional(t.Intersect([LastFreshStartSchema, t.Unknown()])),
  },
  { description: 'Contains information about the reputation settings for a configuration set.' },
)

export const DescribeConfigurationSetResponseSchema = t.Object(
  {
    ConfigurationSet: t.Optional(t.Intersect([ConfigurationSetSchema, t.Unknown()])),
    EventDestinations: t.Optional(t.Intersect([EventDestinationsSchema, t.Unknown()])),
    TrackingOptions: t.Optional(t.Intersect([TrackingOptionsSchema, t.Unknown()])),
    DeliveryOptions: t.Optional(DeliveryOptionsSchema),
    ReputationOptions: t.Optional(t.Intersect([ReputationOptionsSchema, t.Unknown()])),
  },
  {
    description:
      'Represents the details of a configuration set. Configuration sets enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.',
  },
)

export const ConfigurationSetAttributeSchema = t.UnionEnum(
  ['eventDestinations', 'trackingOptions', 'deliveryOptions', 'reputationOptions'],
  { default: undefined },
)

export const DescribeReceiptRuleResponseSchema = t.Object(
  { Rule: t.Optional(t.Intersect([ReceiptRuleSchema, t.Unknown()])) },
  {
    example: {
      Rule: {
        Actions: [{ S3Action: { BucketName: 'MyBucket', ObjectKeyPrefix: 'email' } }],
        Enabled: true,
        Name: 'MyRule',
        ScanEnabled: true,
        TlsPolicy: 'Optional',
      },
    },
    description: 'Represents the details of a receipt rule.',
  },
)

export const DescribeReceiptRuleSetResponseSchema = t.Object(
  {
    Metadata: t.Optional(t.Intersect([ReceiptRuleSetMetadataSchema, t.Unknown()])),
    Rules: t.Optional(t.Intersect([ReceiptRulesListSchema, t.Unknown()])),
  },
  {
    example: {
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
    description: 'Represents the details of the specified receipt rule set.',
  },
)

export const GetAccountSendingEnabledResponseSchema = t.Object(
  { Enabled: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])) },
  {
    example: { Enabled: true },
    description:
      'Represents a request to return the email sending status for your Amazon SES account in the current AWS Region.',
  },
)

export const FromAddressSchema = t.String()

export const SubjectSchema = t.String()

export const TemplateContentSchema = t.String()

export const SuccessRedirectionURLSchema = t.String()

export const FailureRedirectionURLSchema = t.String()

export const GetCustomVerificationEmailTemplateResponseSchema = t.Object(
  {
    TemplateName: t.Optional(t.Intersect([TemplateNameSchema, t.Unknown()])),
    FromEmailAddress: t.Optional(t.Intersect([FromAddressSchema, t.Unknown()])),
    TemplateSubject: t.Optional(t.Intersect([SubjectSchema, t.Unknown()])),
    TemplateContent: t.Optional(t.Intersect([TemplateContentSchema, t.Unknown()])),
    SuccessRedirectionURL: t.Optional(t.Intersect([SuccessRedirectionURLSchema, t.Unknown()])),
    FailureRedirectionURL: t.Optional(t.Intersect([FailureRedirectionURLSchema, t.Unknown()])),
  },
  { description: 'The content of the custom verification email template.' },
)

export const CustomVerificationEmailTemplateDoesNotExistExceptionSchema = t.Unknown()

export const VerificationStatusSchema = t.UnionEnum(
  ['Pending', 'Success', 'Failed', 'TemporaryFailure', 'NotStarted'],
  { default: undefined },
)

export const VerificationTokenSchema = t.String()

export const VerificationTokenListSchema = t.Array(VerificationTokenSchema)

export const IdentityDkimAttributesSchema = t.Object(
  {
    DkimEnabled: t.Intersect([EnabledSchema, t.Unknown()]),
    DkimVerificationStatus: t.Intersect([VerificationStatusSchema, t.Unknown()]),
    DkimTokens: t.Optional(t.Intersect([VerificationTokenListSchema, t.Unknown()])),
  },
  { description: 'Represents the DKIM attributes of a verified email address or a domain.' },
)

export const DkimAttributesSchema = t.Record(t.String(), IdentityDkimAttributesSchema)

export const GetIdentityDkimAttributesResponseSchema = t.Object(
  { DkimAttributes: t.Intersect([DkimAttributesSchema, t.Unknown()]) },
  {
    example: {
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
    description:
      'Represents the status of Amazon SES Easy DKIM signing for an identity. For domain identities, this response also contains the DKIM tokens that are required for Easy DKIM signing, and whether Amazon SES successfully verified that these tokens were published.',
  },
)

export const IdentitySchema = t.String()

export const MailFromDomainNameSchema = t.String()

export const CustomMailFromStatusSchema = t.UnionEnum(
  ['Pending', 'Success', 'Failed', 'TemporaryFailure'],
  { default: undefined },
)

export const BehaviorOnMXFailureSchema = t.UnionEnum(['UseDefaultValue', 'RejectMessage'], {
  default: undefined,
})

export const IdentityMailFromDomainAttributesSchema = t.Object(
  {
    MailFromDomain: t.Intersect([MailFromDomainNameSchema, t.Unknown()]),
    MailFromDomainStatus: t.Intersect([CustomMailFromStatusSchema, t.Unknown()]),
    BehaviorOnMXFailure: t.Intersect([BehaviorOnMXFailureSchema, t.Unknown()]),
  },
  {
    description:
      'Represents the custom MAIL FROM domain attributes of a verified identity (email address or domain).',
  },
)

export const MailFromDomainAttributesSchema = t.Record(
  t.String(),
  IdentityMailFromDomainAttributesSchema,
)

export const GetIdentityMailFromDomainAttributesResponseSchema = t.Object(
  { MailFromDomainAttributes: t.Intersect([MailFromDomainAttributesSchema, t.Unknown()]) },
  {
    example: {
      MailFromDomainAttributes: {
        'example.com': {
          BehaviorOnMXFailure: 'UseDefaultValue',
          MailFromDomain: 'bounces.example.com',
          MailFromDomainStatus: 'Success',
        },
      },
    },
    description: 'Represents the custom MAIL FROM attributes for a list of identities.',
  },
)

export const NotificationTopicSchema = t.String()

export const IdentityNotificationAttributesSchema = t.Object(
  {
    BounceTopic: t.Intersect([NotificationTopicSchema, t.Unknown()]),
    ComplaintTopic: t.Intersect([NotificationTopicSchema, t.Unknown()]),
    DeliveryTopic: t.Intersect([NotificationTopicSchema, t.Unknown()]),
    ForwardingEnabled: t.Intersect([EnabledSchema, t.Unknown()]),
    HeadersInBounceNotificationsEnabled: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])),
    HeadersInComplaintNotificationsEnabled: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])),
    HeadersInDeliveryNotificationsEnabled: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])),
  },
  {
    description:
      'Represents the notification attributes of an identity, including whether an identity has Amazon Simple Notification Service (Amazon SNS) topics set for bounce, complaint, and/or delivery notifications, and whether feedback forwarding is enabled for bounce and complaint notifications.',
  },
)

export const NotificationAttributesSchema = t.Record(
  t.String(),
  IdentityNotificationAttributesSchema,
)

export const GetIdentityNotificationAttributesResponseSchema = t.Object(
  { NotificationAttributes: t.Intersect([NotificationAttributesSchema, t.Unknown()]) },
  {
    example: {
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
    description: 'Represents the notification attributes for a list of identities.',
  },
)

export const PolicySchema = t.String({ minLength: 1 })

export const PolicyMapSchema = t.Record(t.String(), PolicySchema)

export const GetIdentityPoliciesResponseSchema = t.Object(
  { Policies: t.Intersect([PolicyMapSchema, t.Unknown()]) },
  {
    example: {
      Policies: {
        MyPolicy:
          '{"Version":"2008-10-17","Statement":[{"Sid":"stmt1469123904194","Effect":"Allow","Principal":{"AWS":"arn:aws:iam::123456789012:root"},"Action":["ses:SendEmail","ses:SendRawEmail"],"Resource":"arn:aws:ses:us-east-1:EXAMPLE65304:identity/example.com"}]}',
      },
    },
    description: 'Represents the requested sending authorization policies.',
  },
)

export const PolicyNameSchema = t.String({ minLength: 1, maxLength: 64 })

export const IdentityVerificationAttributesSchema = t.Object(
  {
    VerificationStatus: t.Intersect([VerificationStatusSchema, t.Unknown()]),
    VerificationToken: t.Optional(t.Intersect([VerificationTokenSchema, t.Unknown()])),
  },
  { description: 'Represents the verification attributes of a single identity.' },
)

export const VerificationAttributesSchema = t.Record(
  t.String(),
  IdentityVerificationAttributesSchema,
)

export const GetIdentityVerificationAttributesResponseSchema = t.Object(
  { VerificationAttributes: t.Intersect([VerificationAttributesSchema, t.Unknown()]) },
  {
    example: {
      VerificationAttributes: {
        'example.com': {
          VerificationStatus: 'Success',
          VerificationToken: 'EXAMPLE3VYb9EDI2nTOQRi/Tf6MI/6bD6THIGiP1MVY=',
        },
      },
    },
    description:
      'The Amazon SES verification status of a list of identities. For domain identities, this response also contains the verification token.',
  },
)

export const Max24HourSendSchema = t.Number({ format: 'double' })

export const MaxSendRateSchema = t.Number({ format: 'double' })

export const SentLast24HoursSchema = t.Number({ format: 'double' })

export const GetSendQuotaResponseSchema = t.Object(
  {
    Max24HourSend: t.Optional(t.Intersect([Max24HourSendSchema, t.Unknown()])),
    MaxSendRate: t.Optional(t.Intersect([MaxSendRateSchema, t.Unknown()])),
    SentLast24Hours: t.Optional(t.Intersect([SentLast24HoursSchema, t.Unknown()])),
  },
  {
    example: { Max24HourSend: 200, MaxSendRate: 1, SentLast24Hours: 1 },
    description:
      'Represents your Amazon SES daily sending quota, maximum send rate, and the number of emails you have sent in the last 24 hours.',
  },
)

export const CounterSchema = t.Integer({ maximum: 9007199254740991 })

export const SendDataPointSchema = t.Object(
  {
    Timestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    DeliveryAttempts: t.Optional(t.Intersect([CounterSchema, t.Unknown()])),
    Bounces: t.Optional(t.Intersect([CounterSchema, t.Unknown()])),
    Complaints: t.Optional(t.Intersect([CounterSchema, t.Unknown()])),
    Rejects: t.Optional(t.Intersect([CounterSchema, t.Unknown()])),
  },
  {
    description:
      'Represents sending statistics data. Each <code>SendDataPoint</code> contains statistics for a 15-minute period of sending activity. ',
  },
)

export const SendDataPointListSchema = t.Array(SendDataPointSchema)

export const GetSendStatisticsResponseSchema = t.Object(
  { SendDataPoints: t.Optional(t.Intersect([SendDataPointListSchema, t.Unknown()])) },
  {
    example: {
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
    description:
      'Represents a list of data points. This list contains aggregated data from the previous two weeks of your sending activity with Amazon SES.',
  },
)

export const TemplateSchema = t.Object(
  {
    TemplateName: t.Intersect([TemplateNameSchema, t.Unknown()]),
    SubjectPart: t.Optional(t.Intersect([SubjectPartSchema, t.Unknown()])),
    TextPart: t.Optional(t.Intersect([TextPartSchema, t.Unknown()])),
    HtmlPart: t.Optional(t.Intersect([HtmlPartSchema, t.Unknown()])),
  },
  {
    description:
      'The content of the email, composed of a subject line, an HTML part, and a text-only part.',
  },
)

export const GetTemplateResponseSchema = t.Object({ Template: t.Optional(TemplateSchema) })

export const TemplateDoesNotExistExceptionSchema = t.Unknown()

export const ConfigurationSetsSchema = t.Array(ConfigurationSetSchema)

export const NextTokenSchema = t.String()

export const ListConfigurationSetsResponseSchema = t.Object(
  {
    ConfigurationSets: t.Optional(t.Intersect([ConfigurationSetsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    description:
      'A list of configuration sets associated with your AWS account. Configuration sets enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.',
  },
)

export const CustomVerificationEmailTemplateSchema = t.Object(
  {
    TemplateName: t.Optional(t.Intersect([TemplateNameSchema, t.Unknown()])),
    FromEmailAddress: t.Optional(t.Intersect([FromAddressSchema, t.Unknown()])),
    TemplateSubject: t.Optional(t.Intersect([SubjectSchema, t.Unknown()])),
    SuccessRedirectionURL: t.Optional(t.Intersect([SuccessRedirectionURLSchema, t.Unknown()])),
    FailureRedirectionURL: t.Optional(t.Intersect([FailureRedirectionURLSchema, t.Unknown()])),
  },
  { description: 'Contains information about a custom verification email template.' },
)

export const CustomVerificationEmailTemplatesSchema = t.Array(CustomVerificationEmailTemplateSchema)

export const ListCustomVerificationEmailTemplatesResponseSchema = t.Object(
  {
    CustomVerificationEmailTemplates: t.Optional(
      t.Intersect([CustomVerificationEmailTemplatesSchema, t.Unknown()]),
    ),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'A paginated list of custom verification email templates.' },
)

export const IdentityListSchema = t.Array(IdentitySchema)

export const ListIdentitiesResponseSchema = t.Object(
  {
    Identities: t.Intersect([IdentityListSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    example: { Identities: ['user@example.com'], NextToken: '' },
    description:
      'A list of all identities that you have attempted to verify under your AWS account, regardless of verification status.',
  },
)

export const PolicyNameListSchema = t.Array(PolicyNameSchema)

export const ListIdentityPoliciesResponseSchema = t.Object(
  { PolicyNames: t.Intersect([PolicyNameListSchema, t.Unknown()]) },
  {
    example: { PolicyNames: ['MyPolicy'] },
    description: 'A list of names of sending authorization policies that apply to an identity.',
  },
)

export const ReceiptFilterSchema = t.Object(
  {
    Name: t.Intersect([ReceiptFilterNameSchema, t.Unknown()]),
    IpFilter: t.Intersect([ReceiptIpFilterSchema, t.Unknown()]),
  },
  {
    description:
      '<p>A receipt IP address filter enables you to specify whether to accept or reject mail originating from an IP address or range of IP addresses.</p> <p>For information about setting up IP address filters, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-ip-filters.html">Amazon SES Developer Guide</a>.</p>',
  },
)

export const ReceiptFilterListSchema = t.Array(ReceiptFilterSchema)

export const ListReceiptFiltersResponseSchema = t.Object(
  { Filters: t.Optional(t.Intersect([ReceiptFilterListSchema, t.Unknown()])) },
  {
    example: { Filters: [{ IpFilter: { Cidr: '1.2.3.4/24', Policy: 'Block' }, Name: 'MyFilter' }] },
    description: 'A list of IP address filters that exist under your AWS account.',
  },
)

export const ReceiptRuleSetsListsSchema = t.Array(ReceiptRuleSetMetadataSchema)

export const ListReceiptRuleSetsResponseSchema = t.Object(
  {
    RuleSets: t.Optional(t.Intersect([ReceiptRuleSetsListsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    example: {
      NextToken: '',
      RuleSets: [{ CreatedTimestamp: '2016-07-15T16:25:59.607Z', Name: 'MyRuleSet' }],
    },
    description: 'A list of receipt rule sets that exist under your AWS account.',
  },
)

export const TemplateMetadataSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([TemplateNameSchema, t.Unknown()])),
    CreatedTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Contains information about an email template.' },
)

export const TemplateMetadataListSchema = t.Array(TemplateMetadataSchema)

export const ListTemplatesResponseSchema = t.Object({
  TemplatesMetadata: t.Optional(t.Intersect([TemplateMetadataListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const AddressListSchema = t.Array(AddressSchema)

export const ListVerifiedEmailAddressesResponseSchema = t.Object(
  { VerifiedEmailAddresses: t.Optional(t.Intersect([AddressListSchema, t.Unknown()])) },
  {
    example: { VerifiedEmailAddresses: ['user1@example.com', 'user2@example.com'] },
    description:
      'A list of email addresses that you have verified with Amazon SES under your AWS account.',
  },
)

export const PutConfigurationSetDeliveryOptionsResponseSchema = t.Object(
  {},
  {
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export const InvalidDeliveryOptionsExceptionSchema = t.Unknown()

export const PutIdentityPolicyResponseSchema = t.Object(
  {},
  { description: 'An empty element returned on a successful request.' },
)

export const InvalidPolicyExceptionSchema = t.Unknown()

export const ReorderReceiptRuleSetResponseSchema = t.Object(
  {},
  { description: 'An empty element returned on a successful request.' },
)

export const MessageIdSchema = t.String()

export const SendBounceResponseSchema = t.Object(
  { MessageId: t.Optional(t.Intersect([MessageIdSchema, t.Unknown()])) },
  { description: 'Represents a unique message ID.' },
)

export const ReportingMtaSchema = t.String()

export const ArrivalDateSchema = t.Date()

export const ExtensionFieldNameSchema = t.String()

export const ExtensionFieldValueSchema = t.String()

export const ExtensionFieldSchema = t.Object(
  {
    Name: t.Intersect([ExtensionFieldNameSchema, t.Unknown()]),
    Value: t.Intersect([ExtensionFieldValueSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Additional X-headers to include in the Delivery Status Notification (DSN) when an email that Amazon SES receives on your behalf bounces.</p> <p>For information about receiving email through Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email.html">Amazon SES Developer Guide</a>.</p>',
  },
)

export const ExtensionFieldListSchema = t.Array(ExtensionFieldSchema)

export const BounceTypeSchema = t.UnionEnum(
  [
    'DoesNotExist',
    'MessageTooLarge',
    'ExceededQuota',
    'ContentRejected',
    'Undefined',
    'TemporaryFailure',
  ],
  { default: undefined },
)

export const DsnActionSchema = t.UnionEnum(
  ['failed', 'delayed', 'delivered', 'relayed', 'expanded'],
  { default: undefined },
)

export const RemoteMtaSchema = t.String()

export const DsnStatusSchema = t.String()

export const DiagnosticCodeSchema = t.String()

export const LastAttemptDateSchema = t.Date()

export const RecipientDsnFieldsSchema = t.Object(
  {
    FinalRecipient: t.Optional(t.Intersect([AddressSchema, t.Unknown()])),
    Action: t.Intersect([DsnActionSchema, t.Unknown()]),
    RemoteMta: t.Optional(t.Intersect([RemoteMtaSchema, t.Unknown()])),
    Status: t.Intersect([DsnStatusSchema, t.Unknown()]),
    DiagnosticCode: t.Optional(t.Intersect([DiagnosticCodeSchema, t.Unknown()])),
    LastAttemptDate: t.Optional(t.Intersect([LastAttemptDateSchema, t.Unknown()])),
    ExtensionFields: t.Optional(t.Intersect([ExtensionFieldListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Recipient-related information to include in the Delivery Status Notification (DSN) when an email that Amazon SES receives on your behalf bounces.</p> <p>For information about receiving email through Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email.html">Amazon SES Developer Guide</a>.</p>',
  },
)

export const BouncedRecipientInfoSchema = t.Object(
  {
    Recipient: t.Intersect([AddressSchema, t.Unknown()]),
    RecipientArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    BounceType: t.Optional(t.Intersect([BounceTypeSchema, t.Unknown()])),
    RecipientDsnFields: t.Optional(t.Intersect([RecipientDsnFieldsSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Recipient-related information to include in the Delivery Status Notification (DSN) when an email that Amazon SES receives on your behalf bounces.</p> <p>For information about receiving email through Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email.html">Amazon SES Developer Guide</a>.</p>',
  },
)

export const MessageRejectedSchema = t.Unknown()

export const BulkEmailStatusSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const ErrorSchema = t.String()

export const BulkEmailDestinationStatusSchema = t.Object(
  {
    Status: t.Optional(t.Intersect([BulkEmailStatusSchema, t.Unknown()])),
    Error: t.Optional(t.Intersect([ErrorSchema, t.Unknown()])),
    MessageId: t.Optional(t.Intersect([MessageIdSchema, t.Unknown()])),
  },
  {
    description:
      'An object that contains the response from the <code>SendBulkTemplatedEmail</code> operation.',
  },
)

export const BulkEmailDestinationStatusListSchema = t.Array(BulkEmailDestinationStatusSchema)

export const SendBulkTemplatedEmailResponseSchema = t.Object({
  Status: t.Intersect([BulkEmailDestinationStatusListSchema, t.Unknown()]),
})

export const MessageTagNameSchema = t.String()

export const MessageTagValueSchema = t.String()

export const MessageTagSchema = t.Object(
  {
    Name: t.Intersect([MessageTagNameSchema, t.Unknown()]),
    Value: t.Intersect([MessageTagValueSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Contains the name and value of a tag that you can provide to <code>SendEmail</code> or <code>SendRawEmail</code> to apply to an email.</p> <p>Message tags, which you use with configuration sets, enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p>',
  },
)

export const DestinationSchema = t.Object(
  {
    ToAddresses: t.Optional(t.Intersect([AddressListSchema, t.Unknown()])),
    CcAddresses: t.Optional(t.Intersect([AddressListSchema, t.Unknown()])),
    BccAddresses: t.Optional(t.Intersect([AddressListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Represents the destination of the message, consisting of To:, CC:, and BCC: fields.</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in <a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the <i>local part</i> of a destination email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the <i>domain part</i> of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>.</p> </note>',
  },
)

export const MessageTagListSchema = t.Array(MessageTagSchema)

export const TemplateDataSchema = t.String({ maxLength: 262144 })

export const BulkEmailDestinationSchema = t.Object(
  {
    Destination: DestinationSchema,
    ReplacementTags: t.Optional(t.Intersect([MessageTagListSchema, t.Unknown()])),
    ReplacementTemplateData: t.Optional(t.Intersect([TemplateDataSchema, t.Unknown()])),
  },
  {
    description:
      'An array that contains one or more Destinations, as well as the tags and replacement data associated with each of those Destinations.',
  },
)

export const MailFromDomainNotVerifiedExceptionSchema = t.Unknown()

export const ConfigurationSetSendingPausedExceptionSchema = t.Unknown()

export const AccountSendingPausedExceptionSchema = t.Unknown()

export const SendCustomVerificationEmailResponseSchema = t.Object(
  { MessageId: t.Optional(t.Intersect([MessageIdSchema, t.Unknown()])) },
  { description: 'The response received when attempting to send the custom verification email.' },
)

export const ProductionAccessNotGrantedExceptionSchema = t.Unknown()

export const SendEmailResponseSchema = t.Object(
  { MessageId: t.Intersect([MessageIdSchema, t.Unknown()]) },
  {
    example: { MessageId: 'EXAMPLE78603177f-7a5433e7-8edb-42ae-af10-f0181f34d6ee-000000' },
    description: 'Represents a unique message ID.',
  },
)

export const MessageDataSchema = t.String()

export const CharsetSchema = t.String()

export const ContentSchema = t.Object(
  {
    Data: t.Intersect([MessageDataSchema, t.Unknown()]),
    Charset: t.Optional(t.Intersect([CharsetSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Represents textual data, plus an optional character set specification.</p> <p>By default, the text must be 7-bit ASCII, due to the constraints of the SMTP protocol. If the text must contain any other characters, then you must also specify a character set. Examples include UTF-8, ISO-8859-1, and Shift_JIS.</p>',
  },
)

export const BodySchema = t.Object(
  {
    Text: t.Optional(t.Intersect([ContentSchema, t.Unknown()])),
    Html: t.Optional(t.Intersect([ContentSchema, t.Unknown()])),
  },
  {
    description:
      'Represents the body of the message. You can specify text, HTML, or both. If you use both, then the message should display correctly in the widest variety of email clients.',
  },
)

export const SendRawEmailResponseSchema = t.Object(
  { MessageId: t.Intersect([MessageIdSchema, t.Unknown()]) },
  {
    example: { MessageId: 'EXAMPLEf3f73d99b-c63fb06f-d263-41f8-a0fb-d0dc67d56c07-000000' },
    description: 'Represents a unique message ID.',
  },
)

export const RawMessageDataSchema = t.String()

export const SendTemplatedEmailResponseSchema = t.Object({
  MessageId: t.Intersect([MessageIdSchema, t.Unknown()]),
})

export const SetActiveReceiptRuleSetResponseSchema = t.Object(
  {},
  { description: 'An empty element returned on a successful request.' },
)

export const SetIdentityDkimEnabledResponseSchema = t.Object(
  {},
  { description: 'An empty element returned on a successful request.' },
)

export const SetIdentityFeedbackForwardingEnabledResponseSchema = t.Object(
  {},
  { description: 'An empty element returned on a successful request.' },
)

export const SetIdentityHeadersInNotificationsEnabledResponseSchema = t.Object(
  {},
  { description: 'An empty element returned on a successful request.' },
)

export const SetIdentityMailFromDomainResponseSchema = t.Object(
  {},
  { description: 'An empty element returned on a successful request.' },
)

export const SetIdentityNotificationTopicResponseSchema = t.Object(
  {},
  { description: 'An empty element returned on a successful request.' },
)

export const SetReceiptRulePositionResponseSchema = t.Object(
  {},
  { description: 'An empty element returned on a successful request.' },
)

export const RenderedTemplateSchema = t.String()

export const TestRenderTemplateResponseSchema = t.Object({
  RenderedTemplate: t.Optional(t.Intersect([RenderedTemplateSchema, t.Unknown()])),
})

export const InvalidRenderingParameterExceptionSchema = t.Unknown()

export const MissingRenderingAttributeExceptionSchema = t.Unknown()

export const UpdateConfigurationSetEventDestinationResponseSchema = t.Object(
  {},
  { description: 'An empty element returned on a successful request.' },
)

export const UpdateConfigurationSetTrackingOptionsResponseSchema = t.Object(
  {},
  { description: 'An empty element returned on a successful request.' },
)

export const UpdateReceiptRuleResponseSchema = t.Object(
  {},
  { description: 'An empty element returned on a successful request.' },
)

export const UpdateTemplateResponseSchema = t.Object({})

export const VerifyDomainDkimResponseSchema = t.Object(
  { DkimTokens: t.Intersect([VerificationTokenListSchema, t.Unknown()]) },
  {
    example: {
      DkimTokens: [
        'EXAMPLEq76owjnks3lnluwg65scbemvw',
        'EXAMPLEi3dnsj67hstzaj673klariwx2',
        'EXAMPLEwfbtcukvimehexktmdtaz6naj',
      ],
    },
    description:
      'Returns CNAME records that you must publish to the DNS server of your domain to set up Easy DKIM with Amazon SES.',
  },
)

export const VerifyDomainIdentityResponseSchema = t.Object(
  { VerificationToken: t.Intersect([VerificationTokenSchema, t.Unknown()]) },
  {
    example: { VerificationToken: 'eoEmxw+YaYhb3h3iVJHuXMJXqeu1q1/wwmvjuEXAMPLE' },
    description:
      'Returns a TXT record that you must publish to the DNS server of your domain to complete domain verification with Amazon SES.',
  },
)

export const VerifyEmailIdentityResponseSchema = t.Object(
  {},
  { description: 'An empty element returned on a successful request.' },
)

export const BouncedRecipientInfoListSchema = t.Array(BouncedRecipientInfoSchema)

export const BulkEmailDestinationListSchema = t.Array(BulkEmailDestinationSchema)

export const CloneReceiptRuleSetRequestSchema = t.Object(
  {
    RuleSetName: t.Intersect([ReceiptRuleSetNameSchema, t.Unknown()]),
    OriginalRuleSetName: t.Intersect([ReceiptRuleSetNameSchema, t.Unknown()]),
  },
  {
    title: 'CloneReceiptRuleSetRequest',
    description:
      'Represents a request to create a receipt rule set by cloning an existing one. You use receipt rule sets to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  },
)

export const ConfigurationSetAttributeListSchema = t.Array(ConfigurationSetAttributeSchema)

export const CreateConfigurationSetEventDestinationRequestSchema = t.Object(
  {
    ConfigurationSetName: t.Intersect([ConfigurationSetNameSchema, t.Unknown()]),
    EventDestination: t.Intersect([EventDestinationSchema, t.Unknown()]),
  },
  {
    title: 'CreateConfigurationSetEventDestinationRequest',
    description:
      'Represents a request to create a configuration set event destination. A configuration set event destination, which can be either Amazon CloudWatch or Amazon Kinesis Firehose, describes an AWS service in which Amazon SES publishes the email sending events associated with a configuration set. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.',
  },
)

export const CreateConfigurationSetRequestSchema = t.Object(
  { ConfigurationSet: t.Intersect([ConfigurationSetSchema, t.Unknown()]) },
  {
    title: 'CreateConfigurationSetRequest',
    description:
      'Represents a request to create a configuration set. Configuration sets enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.',
  },
)

export const CreateConfigurationSetTrackingOptionsRequestSchema = t.Object(
  {
    ConfigurationSetName: t.Intersect([ConfigurationSetNameSchema, t.Unknown()]),
    TrackingOptions: TrackingOptionsSchema,
  },
  {
    title: 'CreateConfigurationSetTrackingOptionsRequest',
    description:
      'Represents a request to create an open and click tracking option object in a configuration set. ',
  },
)

export const CreateCustomVerificationEmailTemplateRequestSchema = t.Object(
  {
    TemplateName: t.Intersect([TemplateNameSchema, t.Unknown()]),
    FromEmailAddress: t.Intersect([FromAddressSchema, t.Unknown()]),
    TemplateSubject: t.Intersect([SubjectSchema, t.Unknown()]),
    TemplateContent: t.Intersect([TemplateContentSchema, t.Unknown()]),
    SuccessRedirectionURL: t.Intersect([SuccessRedirectionURLSchema, t.Unknown()]),
    FailureRedirectionURL: t.Intersect([FailureRedirectionURLSchema, t.Unknown()]),
  },
  {
    title: 'CreateCustomVerificationEmailTemplateRequest',
    description: 'Represents a request to create a custom verification email template.',
  },
)

export const CreateReceiptFilterRequestSchema = t.Object(
  { Filter: t.Intersect([ReceiptFilterSchema, t.Unknown()]) },
  {
    title: 'CreateReceiptFilterRequest',
    description:
      'Represents a request to create a new IP address filter. You use IP address filters when you receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  },
)

export const CreateReceiptRuleRequestSchema = t.Object(
  {
    RuleSetName: t.Intersect([ReceiptRuleSetNameSchema, t.Unknown()]),
    After: t.Optional(t.Intersect([ReceiptRuleNameSchema, t.Unknown()])),
    Rule: t.Intersect([ReceiptRuleSchema, t.Unknown()]),
  },
  {
    title: 'CreateReceiptRuleRequest',
    description:
      'Represents a request to create a receipt rule. You use receipt rules to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  },
)

export const CreateReceiptRuleSetRequestSchema = t.Object(
  { RuleSetName: t.Intersect([ReceiptRuleSetNameSchema, t.Unknown()]) },
  {
    title: 'CreateReceiptRuleSetRequest',
    description:
      'Represents a request to create an empty receipt rule set. You use receipt rule sets to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  },
)

export const CreateTemplateRequestSchema = t.Object(
  { Template: t.Intersect([TemplateSchema, t.Unknown()]) },
  {
    title: 'CreateTemplateRequest',
    description:
      'Represents a request to create an email template. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.',
  },
)

export const DeleteConfigurationSetEventDestinationRequestSchema = t.Object(
  {
    ConfigurationSetName: t.Intersect([ConfigurationSetNameSchema, t.Unknown()]),
    EventDestinationName: t.Intersect([EventDestinationNameSchema, t.Unknown()]),
  },
  {
    title: 'DeleteConfigurationSetEventDestinationRequest',
    description:
      'Represents a request to delete a configuration set event destination. Configuration set event destinations are associated with configuration sets, which enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.',
  },
)

export const DeleteConfigurationSetRequestSchema = t.Object(
  { ConfigurationSetName: t.Intersect([ConfigurationSetNameSchema, t.Unknown()]) },
  {
    title: 'DeleteConfigurationSetRequest',
    description:
      'Represents a request to delete a configuration set. Configuration sets enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.',
  },
)

export const DeleteConfigurationSetTrackingOptionsRequestSchema = t.Object(
  { ConfigurationSetName: t.Intersect([ConfigurationSetNameSchema, t.Unknown()]) },
  {
    title: 'DeleteConfigurationSetTrackingOptionsRequest',
    description:
      'Represents a request to delete open and click tracking options in a configuration set. ',
  },
)

export const DeleteCustomVerificationEmailTemplateRequestSchema = t.Object(
  { TemplateName: t.Intersect([TemplateNameSchema, t.Unknown()]) },
  {
    title: 'DeleteCustomVerificationEmailTemplateRequest',
    description: 'Represents a request to delete an existing custom verification email template.',
  },
)

export const DeleteIdentityPolicyRequestSchema = t.Object(
  {
    Identity: t.Intersect([IdentitySchema, t.Unknown()]),
    PolicyName: t.Intersect([PolicyNameSchema, t.Unknown()]),
  },
  {
    title: 'DeleteIdentityPolicyRequest',
    description:
      'Represents a request to delete a sending authorization policy for an identity. Sending authorization is an Amazon SES feature that enables you to authorize other senders to use your identities. For information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.',
  },
)

export const DeleteIdentityRequestSchema = t.Object(
  { Identity: t.Intersect([IdentitySchema, t.Unknown()]) },
  {
    title: 'DeleteIdentityRequest',
    description:
      'Represents a request to delete one of your Amazon SES identities (an email address or domain).',
  },
)

export const DeleteReceiptFilterRequestSchema = t.Object(
  { FilterName: t.Intersect([ReceiptFilterNameSchema, t.Unknown()]) },
  {
    title: 'DeleteReceiptFilterRequest',
    description:
      'Represents a request to delete an IP address filter. You use IP address filters when you receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  },
)

export const DeleteReceiptRuleRequestSchema = t.Object(
  {
    RuleSetName: t.Intersect([ReceiptRuleSetNameSchema, t.Unknown()]),
    RuleName: t.Intersect([ReceiptRuleNameSchema, t.Unknown()]),
  },
  {
    title: 'DeleteReceiptRuleRequest',
    description:
      'Represents a request to delete a receipt rule. You use receipt rules to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  },
)

export const DeleteReceiptRuleSetRequestSchema = t.Object(
  { RuleSetName: t.Intersect([ReceiptRuleSetNameSchema, t.Unknown()]) },
  {
    title: 'DeleteReceiptRuleSetRequest',
    description:
      'Represents a request to delete a receipt rule set and all of the receipt rules it contains. You use receipt rule sets to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  },
)

export const DeleteTemplateRequestSchema = t.Object(
  { TemplateName: t.Intersect([TemplateNameSchema, t.Unknown()]) },
  {
    title: 'DeleteTemplateRequest',
    description:
      'Represents a request to delete an email template. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.',
  },
)

export const DeleteVerifiedEmailAddressRequestSchema = t.Object(
  { EmailAddress: t.Intersect([AddressSchema, t.Unknown()]) },
  {
    title: 'DeleteVerifiedEmailAddressRequest',
    description:
      'Represents a request to delete an email address from the list of email addresses you have attempted to verify under your AWS account.',
  },
)

export const DescribeActiveReceiptRuleSetRequestSchema = t.Object(
  {},
  {
    title: 'DescribeActiveReceiptRuleSetRequest',
    description:
      'Represents a request to return the metadata and receipt rules for the receipt rule set that is currently active. You use receipt rule sets to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  },
)

export const DescribeConfigurationSetRequestSchema = t.Object(
  {
    ConfigurationSetName: t.Intersect([ConfigurationSetNameSchema, t.Unknown()]),
    ConfigurationSetAttributeNames: t.Optional(
      t.Intersect([ConfigurationSetAttributeListSchema, t.Unknown()]),
    ),
  },
  {
    title: 'DescribeConfigurationSetRequest',
    description:
      'Represents a request to return the details of a configuration set. Configuration sets enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.',
  },
)

export const DescribeReceiptRuleRequestSchema = t.Object(
  {
    RuleSetName: t.Intersect([ReceiptRuleSetNameSchema, t.Unknown()]),
    RuleName: t.Intersect([ReceiptRuleNameSchema, t.Unknown()]),
  },
  {
    title: 'DescribeReceiptRuleRequest',
    description:
      'Represents a request to return the details of a receipt rule. You use receipt rules to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  },
)

export const DescribeReceiptRuleSetRequestSchema = t.Object(
  { RuleSetName: t.Intersect([ReceiptRuleSetNameSchema, t.Unknown()]) },
  {
    title: 'DescribeReceiptRuleSetRequest',
    description:
      'Represents a request to return the details of a receipt rule set. You use receipt rule sets to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  },
)

export const DomainSchema = t.String()

export const ExplanationSchema = t.String()

export const GetCustomVerificationEmailTemplateRequestSchema = t.Object(
  { TemplateName: t.Intersect([TemplateNameSchema, t.Unknown()]) },
  {
    title: 'GetCustomVerificationEmailTemplateRequest',
    description: 'Represents a request to retrieve an existing custom verification email template.',
  },
)

export const GetIdentityDkimAttributesRequestSchema = t.Object(
  { Identities: t.Intersect([IdentityListSchema, t.Unknown()]) },
  {
    title: 'GetIdentityDkimAttributesRequest',
    description:
      'Represents a request for the status of Amazon SES Easy DKIM signing for an identity. For domain identities, this request also returns the DKIM tokens that are required for Easy DKIM signing, and whether Amazon SES successfully verified that these tokens were published. For more information about Easy DKIM, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Amazon SES Developer Guide</a>.',
  },
)

export const GetIdentityMailFromDomainAttributesRequestSchema = t.Object(
  { Identities: t.Intersect([IdentityListSchema, t.Unknown()]) },
  {
    title: 'GetIdentityMailFromDomainAttributesRequest',
    description:
      'Represents a request to return the Amazon SES custom MAIL FROM attributes for a list of identities. For information about using a custom MAIL FROM domain, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/mail-from.html">Amazon SES Developer Guide</a>.',
  },
)

export const GetIdentityNotificationAttributesRequestSchema = t.Object(
  { Identities: t.Intersect([IdentityListSchema, t.Unknown()]) },
  {
    title: 'GetIdentityNotificationAttributesRequest',
    description:
      'Represents a request to return the notification attributes for a list of identities you verified with Amazon SES. For information about Amazon SES notifications, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/notifications.html">Amazon SES Developer Guide</a>.',
  },
)

export const GetIdentityPoliciesRequestSchema = t.Object(
  {
    Identity: t.Intersect([IdentitySchema, t.Unknown()]),
    PolicyNames: t.Intersect([PolicyNameListSchema, t.Unknown()]),
  },
  {
    title: 'GetIdentityPoliciesRequest',
    description:
      'Represents a request to return the requested sending authorization policies for an identity. Sending authorization is an Amazon SES feature that enables you to authorize other senders to use your identities. For information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.',
  },
)

export const GetIdentityVerificationAttributesRequestSchema = t.Object(
  { Identities: t.Intersect([IdentityListSchema, t.Unknown()]) },
  {
    title: 'GetIdentityVerificationAttributesRequest',
    description:
      'Represents a request to return the Amazon SES verification status of a list of identities. For domain identities, this request also returns the verification token. For information about verifying identities with Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-addresses-and-domains.html">Amazon SES Developer Guide</a>.',
  },
)

export const GetTemplateRequestSchema = t.Object(
  { TemplateName: t.Intersect([TemplateNameSchema, t.Unknown()]) },
  { title: 'GetTemplateRequest' },
)

export const IdentityTypeSchema = t.UnionEnum(['EmailAddress', 'Domain'], { default: undefined })

export const MaxItemsSchema = t.Integer({ maximum: 9007199254740991 })

export const ListConfigurationSetsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxItems: t.Optional(t.Intersect([MaxItemsSchema, t.Unknown()])),
  },
  {
    title: 'ListConfigurationSetsRequest',
    description:
      'Represents a request to list the configuration sets associated with your AWS account. Configuration sets enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.',
  },
)

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 50 })

export const ListCustomVerificationEmailTemplatesRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  {
    title: 'ListCustomVerificationEmailTemplatesRequest',
    description:
      '<p>Represents a request to list the existing custom verification email templates for your account.</p> <p>For more information about custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/custom-verification-emails.html">Using Custom Verification Email Templates</a> in the <i>Amazon SES Developer Guide</i>.</p>',
  },
)

export const ListIdentitiesRequestSchema = t.Object(
  {
    IdentityType: t.Optional(t.Intersect([IdentityTypeSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxItems: t.Optional(t.Intersect([MaxItemsSchema, t.Unknown()])),
  },
  {
    title: 'ListIdentitiesRequest',
    description:
      'Represents a request to return a list of all identities (email addresses and domains) that you have attempted to verify under your AWS account, regardless of verification status.',
  },
)

export const ListIdentityPoliciesRequestSchema = t.Object(
  { Identity: t.Intersect([IdentitySchema, t.Unknown()]) },
  {
    title: 'ListIdentityPoliciesRequest',
    description:
      'Represents a request to return a list of sending authorization policies that are attached to an identity. Sending authorization is an Amazon SES feature that enables you to authorize other senders to use your identities. For information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.',
  },
)

export const ListReceiptFiltersRequestSchema = t.Object(
  {},
  {
    title: 'ListReceiptFiltersRequest',
    description:
      'Represents a request to list the IP address filters that exist under your AWS account. You use IP address filters when you receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  },
)

export const ListReceiptRuleSetsRequestSchema = t.Object(
  { NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])) },
  {
    title: 'ListReceiptRuleSetsRequest',
    description:
      'Represents a request to list the receipt rule sets that exist under your AWS account. You use receipt rule sets to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  },
)

export const ListTemplatesRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxItems: t.Optional(t.Intersect([MaxItemsSchema, t.Unknown()])),
  },
  { title: 'ListTemplatesRequest' },
)

export const MessageSchema = t.Object(
  {
    Subject: t.Intersect([ContentSchema, t.Unknown()]),
    Body: t.Intersect([BodySchema, t.Unknown()]),
  },
  { description: 'Represents the message to be sent, composed of a subject and a body.' },
)

export const MessageDsnSchema = t.Object(
  {
    ReportingMta: t.Intersect([ReportingMtaSchema, t.Unknown()]),
    ArrivalDate: t.Optional(t.Intersect([ArrivalDateSchema, t.Unknown()])),
    ExtensionFields: t.Optional(t.Intersect([ExtensionFieldListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Message-related information to include in the Delivery Status Notification (DSN) when an email that Amazon SES receives on your behalf bounces.</p> <p>For information about receiving email through Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email.html">Amazon SES Developer Guide</a>.</p>',
  },
)

export const NotificationTypeSchema = t.UnionEnum(['Bounce', 'Complaint', 'Delivery'], {
  default: undefined,
})

export const PutConfigurationSetDeliveryOptionsRequestSchema = t.Object(
  {
    ConfigurationSetName: t.Intersect([ConfigurationSetNameSchema, t.Unknown()]),
    DeliveryOptions: t.Optional(t.Intersect([DeliveryOptionsSchema, t.Unknown()])),
  },
  {
    title: 'PutConfigurationSetDeliveryOptionsRequest',
    description: 'A request to modify the delivery options for a configuration set.',
  },
)

export const PutIdentityPolicyRequestSchema = t.Object(
  {
    Identity: t.Intersect([IdentitySchema, t.Unknown()]),
    PolicyName: t.Intersect([PolicyNameSchema, t.Unknown()]),
    Policy: t.Intersect([PolicySchema, t.Unknown()]),
  },
  {
    title: 'PutIdentityPolicyRequest',
    description:
      'Represents a request to add or update a sending authorization policy for an identity. Sending authorization is an Amazon SES feature that enables you to authorize other senders to use your identities. For information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.',
  },
)

export const RawMessageSchema = t.Object(
  { Data: t.Intersect([RawMessageDataSchema, t.Unknown()]) },
  { description: 'Represents the raw data of the message.' },
)

export const ReceiptRuleNamesListSchema = t.Array(ReceiptRuleNameSchema)

export const ReorderReceiptRuleSetRequestSchema = t.Object(
  {
    RuleSetName: t.Intersect([ReceiptRuleSetNameSchema, t.Unknown()]),
    RuleNames: t.Intersect([ReceiptRuleNamesListSchema, t.Unknown()]),
  },
  {
    title: 'ReorderReceiptRuleSetRequest',
    description:
      'Represents a request to reorder the receipt rules within a receipt rule set. You use receipt rule sets to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  },
)

export const SendBounceRequestSchema = t.Object(
  {
    OriginalMessageId: t.Intersect([MessageIdSchema, t.Unknown()]),
    BounceSender: t.Intersect([AddressSchema, t.Unknown()]),
    Explanation: t.Optional(t.Intersect([ExplanationSchema, t.Unknown()])),
    MessageDsn: t.Optional(t.Intersect([MessageDsnSchema, t.Unknown()])),
    BouncedRecipientInfoList: t.Intersect([BouncedRecipientInfoListSchema, t.Unknown()]),
    BounceSenderArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
  },
  {
    title: 'SendBounceRequest',
    description:
      'Represents a request to send a bounce message to the sender of an email you received through Amazon SES.',
  },
)

export const SendBulkTemplatedEmailRequestSchema = t.Object(
  {
    Source: t.Intersect([AddressSchema, t.Unknown()]),
    SourceArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    ReplyToAddresses: t.Optional(t.Intersect([AddressListSchema, t.Unknown()])),
    ReturnPath: t.Optional(t.Intersect([AddressSchema, t.Unknown()])),
    ReturnPathArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    ConfigurationSetName: t.Optional(t.Intersect([ConfigurationSetNameSchema, t.Unknown()])),
    DefaultTags: t.Optional(t.Intersect([MessageTagListSchema, t.Unknown()])),
    Template: t.Intersect([TemplateNameSchema, t.Unknown()]),
    TemplateArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    DefaultTemplateData: t.Optional(t.Intersect([TemplateDataSchema, t.Unknown()])),
    Destinations: t.Intersect([BulkEmailDestinationListSchema, t.Unknown()]),
  },
  {
    title: 'SendBulkTemplatedEmailRequest',
    description:
      'Represents a request to send a templated email to multiple destinations using Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.',
  },
)

export const SendCustomVerificationEmailRequestSchema = t.Object(
  {
    EmailAddress: t.Intersect([AddressSchema, t.Unknown()]),
    TemplateName: t.Intersect([TemplateNameSchema, t.Unknown()]),
    ConfigurationSetName: t.Optional(t.Intersect([ConfigurationSetNameSchema, t.Unknown()])),
  },
  {
    title: 'SendCustomVerificationEmailRequest',
    description:
      'Represents a request to send a custom verification email to a specified recipient.',
  },
)

export const SendEmailRequestSchema = t.Object(
  {
    Source: t.Intersect([AddressSchema, t.Unknown()]),
    Destination: t.Intersect([DestinationSchema, t.Unknown()]),
    Message: t.Intersect([MessageSchema, t.Unknown()]),
    ReplyToAddresses: t.Optional(t.Intersect([AddressListSchema, t.Unknown()])),
    ReturnPath: t.Optional(t.Intersect([AddressSchema, t.Unknown()])),
    SourceArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    ReturnPathArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([MessageTagListSchema, t.Unknown()])),
    ConfigurationSetName: t.Optional(t.Intersect([ConfigurationSetNameSchema, t.Unknown()])),
  },
  {
    title: 'SendEmailRequest',
    description:
      'Represents a request to send a single formatted email using Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-email-formatted.html">Amazon SES Developer Guide</a>.',
  },
)

export const SendRawEmailRequestSchema = t.Object(
  {
    Source: t.Optional(t.Intersect([AddressSchema, t.Unknown()])),
    Destinations: t.Optional(t.Intersect([AddressListSchema, t.Unknown()])),
    RawMessage: t.Intersect([RawMessageSchema, t.Unknown()]),
    FromArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    SourceArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    ReturnPathArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([MessageTagListSchema, t.Unknown()])),
    ConfigurationSetName: t.Optional(t.Intersect([ConfigurationSetNameSchema, t.Unknown()])),
  },
  {
    title: 'SendRawEmailRequest',
    description:
      'Represents a request to send a single raw email using Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-email-raw.html">Amazon SES Developer Guide</a>.',
  },
)

export const SendTemplatedEmailRequestSchema = t.Object(
  {
    Source: t.Intersect([AddressSchema, t.Unknown()]),
    Destination: t.Intersect([DestinationSchema, t.Unknown()]),
    ReplyToAddresses: t.Optional(t.Intersect([AddressListSchema, t.Unknown()])),
    ReturnPath: t.Optional(t.Intersect([AddressSchema, t.Unknown()])),
    SourceArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    ReturnPathArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([MessageTagListSchema, t.Unknown()])),
    ConfigurationSetName: t.Optional(t.Intersect([ConfigurationSetNameSchema, t.Unknown()])),
    Template: t.Intersect([TemplateNameSchema, t.Unknown()]),
    TemplateArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    TemplateData: t.Intersect([TemplateDataSchema, t.Unknown()]),
  },
  {
    title: 'SendTemplatedEmailRequest',
    description:
      'Represents a request to send a templated email using Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.',
  },
)

export const SetActiveReceiptRuleSetRequestSchema = t.Object(
  { RuleSetName: t.Optional(t.Intersect([ReceiptRuleSetNameSchema, t.Unknown()])) },
  {
    title: 'SetActiveReceiptRuleSetRequest',
    description:
      'Represents a request to set a receipt rule set as the active receipt rule set. You use receipt rule sets to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  },
)

export const SetIdentityDkimEnabledRequestSchema = t.Object(
  {
    Identity: t.Intersect([IdentitySchema, t.Unknown()]),
    DkimEnabled: t.Intersect([EnabledSchema, t.Unknown()]),
  },
  {
    title: 'SetIdentityDkimEnabledRequest',
    description:
      'Represents a request to enable or disable Amazon SES Easy DKIM signing for an identity. For more information about setting up Easy DKIM, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Amazon SES Developer Guide</a>.',
  },
)

export const SetIdentityFeedbackForwardingEnabledRequestSchema = t.Object(
  {
    Identity: t.Intersect([IdentitySchema, t.Unknown()]),
    ForwardingEnabled: t.Intersect([EnabledSchema, t.Unknown()]),
  },
  {
    title: 'SetIdentityFeedbackForwardingEnabledRequest',
    description:
      'Represents a request to enable or disable whether Amazon SES forwards you bounce and complaint notifications through email. For information about email feedback forwarding, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/notifications-via-email.html">Amazon SES Developer Guide</a>.',
  },
)

export const SetIdentityHeadersInNotificationsEnabledRequestSchema = t.Object(
  {
    Identity: t.Intersect([IdentitySchema, t.Unknown()]),
    NotificationType: t.Intersect([NotificationTypeSchema, t.Unknown()]),
    Enabled: t.Intersect([EnabledSchema, t.Unknown()]),
  },
  {
    title: 'SetIdentityHeadersInNotificationsEnabledRequest',
    description:
      'Represents a request to set whether Amazon SES includes the original email headers in the Amazon SNS notifications of a specified type. For information about notifications, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/notifications-via-sns.html">Amazon SES Developer Guide</a>.',
  },
)

export const SetIdentityMailFromDomainRequestSchema = t.Object(
  {
    Identity: t.Intersect([IdentitySchema, t.Unknown()]),
    MailFromDomain: t.Optional(t.Intersect([MailFromDomainNameSchema, t.Unknown()])),
    BehaviorOnMXFailure: t.Optional(t.Intersect([BehaviorOnMXFailureSchema, t.Unknown()])),
  },
  {
    title: 'SetIdentityMailFromDomainRequest',
    description:
      'Represents a request to enable or disable the Amazon SES custom MAIL FROM domain setup for a verified identity. For information about using a custom MAIL FROM domain, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/mail-from.html">Amazon SES Developer Guide</a>.',
  },
)

export const SetIdentityNotificationTopicRequestSchema = t.Object(
  {
    Identity: t.Intersect([IdentitySchema, t.Unknown()]),
    NotificationType: t.Intersect([NotificationTypeSchema, t.Unknown()]),
    SnsTopic: t.Optional(t.Intersect([NotificationTopicSchema, t.Unknown()])),
  },
  {
    title: 'SetIdentityNotificationTopicRequest',
    description:
      'Represents a request to specify the Amazon SNS topic to which Amazon SES will publish bounce, complaint, or delivery notifications for emails sent with that identity as the Source. For information about Amazon SES notifications, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/notifications-via-sns.html">Amazon SES Developer Guide</a>.',
  },
)

export const SetReceiptRulePositionRequestSchema = t.Object(
  {
    RuleSetName: t.Intersect([ReceiptRuleSetNameSchema, t.Unknown()]),
    RuleName: t.Intersect([ReceiptRuleNameSchema, t.Unknown()]),
    After: t.Optional(t.Intersect([ReceiptRuleNameSchema, t.Unknown()])),
  },
  {
    title: 'SetReceiptRulePositionRequest',
    description:
      'Represents a request to set the position of a receipt rule in a receipt rule set. You use receipt rule sets to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  },
)

export const TestRenderTemplateRequestSchema = t.Object(
  {
    TemplateName: t.Intersect([TemplateNameSchema, t.Unknown()]),
    TemplateData: t.Intersect([TemplateDataSchema, t.Unknown()]),
  },
  { title: 'TestRenderTemplateRequest' },
)

export const UpdateAccountSendingEnabledRequestSchema = t.Object(
  { Enabled: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])) },
  {
    title: 'UpdateAccountSendingEnabledRequest',
    description:
      'Represents a request to enable or disable the email sending capabilities for your entire Amazon SES account.',
  },
)

export const UpdateConfigurationSetEventDestinationRequestSchema = t.Object(
  {
    ConfigurationSetName: t.Intersect([ConfigurationSetNameSchema, t.Unknown()]),
    EventDestination: t.Intersect([EventDestinationSchema, t.Unknown()]),
  },
  {
    title: 'UpdateConfigurationSetEventDestinationRequest',
    description:
      'Represents a request to update the event destination of a configuration set. Configuration sets enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.',
  },
)

export const UpdateConfigurationSetReputationMetricsEnabledRequestSchema = t.Object(
  {
    ConfigurationSetName: t.Intersect([ConfigurationSetNameSchema, t.Unknown()]),
    Enabled: t.Intersect([EnabledSchema, t.Unknown()]),
  },
  {
    title: 'UpdateConfigurationSetReputationMetricsEnabledRequest',
    description:
      'Represents a request to modify the reputation metric publishing settings for a configuration set.',
  },
)

export const UpdateConfigurationSetSendingEnabledRequestSchema = t.Object(
  {
    ConfigurationSetName: t.Intersect([ConfigurationSetNameSchema, t.Unknown()]),
    Enabled: t.Intersect([EnabledSchema, t.Unknown()]),
  },
  {
    title: 'UpdateConfigurationSetSendingEnabledRequest',
    description:
      'Represents a request to enable or disable the email sending capabilities for a specific configuration set.',
  },
)

export const UpdateConfigurationSetTrackingOptionsRequestSchema = t.Object(
  {
    ConfigurationSetName: t.Intersect([ConfigurationSetNameSchema, t.Unknown()]),
    TrackingOptions: TrackingOptionsSchema,
  },
  {
    title: 'UpdateConfigurationSetTrackingOptionsRequest',
    description: 'Represents a request to update the tracking options for a configuration set. ',
  },
)

export const UpdateCustomVerificationEmailTemplateRequestSchema = t.Object(
  {
    TemplateName: t.Intersect([TemplateNameSchema, t.Unknown()]),
    FromEmailAddress: t.Optional(t.Intersect([FromAddressSchema, t.Unknown()])),
    TemplateSubject: t.Optional(t.Intersect([SubjectSchema, t.Unknown()])),
    TemplateContent: t.Optional(t.Intersect([TemplateContentSchema, t.Unknown()])),
    SuccessRedirectionURL: t.Optional(t.Intersect([SuccessRedirectionURLSchema, t.Unknown()])),
    FailureRedirectionURL: t.Optional(t.Intersect([FailureRedirectionURLSchema, t.Unknown()])),
  },
  {
    title: 'UpdateCustomVerificationEmailTemplateRequest',
    description: 'Represents a request to update an existing custom verification email template.',
  },
)

export const UpdateReceiptRuleRequestSchema = t.Object(
  {
    RuleSetName: t.Intersect([ReceiptRuleSetNameSchema, t.Unknown()]),
    Rule: t.Intersect([ReceiptRuleSchema, t.Unknown()]),
  },
  {
    title: 'UpdateReceiptRuleRequest',
    description:
      'Represents a request to update a receipt rule. You use receipt rules to receive email with Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-concepts.html">Amazon SES Developer Guide</a>.',
  },
)

export const UpdateTemplateRequestSchema = t.Object(
  { Template: TemplateSchema },
  { title: 'UpdateTemplateRequest' },
)

export const VerifyDomainDkimRequestSchema = t.Object(
  { Domain: t.Intersect([DomainSchema, t.Unknown()]) },
  {
    title: 'VerifyDomainDkimRequest',
    description:
      'Represents a request to generate the CNAME records needed to set up Easy DKIM with Amazon SES. For more information about setting up Easy DKIM, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Amazon SES Developer Guide</a>.',
  },
)

export const VerifyDomainIdentityRequestSchema = t.Object(
  { Domain: t.Intersect([DomainSchema, t.Unknown()]) },
  {
    title: 'VerifyDomainIdentityRequest',
    description:
      'Represents a request to begin Amazon SES domain verification and to generate the TXT records that you must publish to the DNS server of your domain to complete the verification. For information about domain verification, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-domains.html">Amazon SES Developer Guide</a>.',
  },
)

export const VerifyEmailAddressRequestSchema = t.Object(
  { EmailAddress: t.Intersect([AddressSchema, t.Unknown()]) },
  {
    title: 'VerifyEmailAddressRequest',
    description:
      'Represents a request to begin email address verification with Amazon SES. For information about email address verification, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-email-addresses.html">Amazon SES Developer Guide</a>.',
  },
)

export const VerifyEmailIdentityRequestSchema = t.Object(
  { EmailAddress: t.Intersect([AddressSchema, t.Unknown()]) },
  {
    title: 'VerifyEmailIdentityRequest',
    description:
      'Represents a request to begin email address verification with Amazon SES. For information about email address verification, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-email-addresses.html">Amazon SES Developer Guide</a>.',
  },
)
