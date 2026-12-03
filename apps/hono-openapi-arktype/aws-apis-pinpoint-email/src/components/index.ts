import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const CreateConfigurationSetResponseSchema = type({})
  .describe(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  )
  .configure({ ref: 'CreateConfigurationSetResponse' })

export type CreateConfigurationSetResponse = typeof CreateConfigurationSetResponseSchema.infer

export const CustomRedirectDomainSchema = type('string')
  .describe('The domain that you want to use for tracking open and click events.')
  .configure({ ref: 'CustomRedirectDomain' })

export type CustomRedirectDomain = typeof CustomRedirectDomainSchema.infer

export const TlsPolicySchema = type("'REQUIRE' | 'OPTIONAL'")
  .describe(
    "Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS). If the value is <code>Require</code>, messages are only delivered if a TLS connection can be established. If the value is <code>Optional</code>, messages can be delivered in plain text if a TLS connection can't be established.",
  )
  .configure({ ref: 'TlsPolicy' })

export type TlsPolicy = typeof TlsPolicySchema.infer

export const PoolNameSchema = type('string')
  .describe('The name of a dedicated IP pool.')
  .configure({ ref: 'PoolName' })

export type PoolName = typeof PoolNameSchema.infer

export const EnabledSchema = type('boolean').configure({ ref: 'Enabled' })

export type Enabled = typeof EnabledSchema.infer

export const LastFreshStartSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
  .describe(
    'The date and time (in Unix time) when the reputation metrics were last given a fresh start. When your account is given a fresh start, your reputation metrics are calculated starting from the date of the fresh start.',
  )
  .configure({ ref: 'LastFreshStart' })

export type LastFreshStart = typeof LastFreshStartSchema.infer

export const TagKeySchema = type('string').configure({ ref: 'TagKey' })

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string').configure({ ref: 'TagValue' })

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(
    type('unknown').describe(
      'One part of a key-value pair that defines a tag. The maximum length of a tag key is 128 characters. The minimum length is 1 character.',
    ),
  ),
  Value: type(TagValueSchema).and(
    type('unknown').describe(
      'The optional part of a key-value pair that defines a tag. The maximum length of a tag value is 256 characters. The minimum length is 0 characters. If you don’t want a resource to have a specific tag value, don’t specify a value for this parameter. Amazon Pinpoint will set the value to an empty string.',
    ),
  ),
})
  .describe(
    "<p>An object that defines the tags that are associated with a resource. A <i>tag</i> is a label that you optionally define and associate with a resource in Amazon Pinpoint. Tags can help you categorize and manage resources in different ways, such as by purpose, owner, environment, or other criteria. A resource can have as many as 50 tags.</p> <p>Each tag consists of a required <i>tag key</i> and an associated <i>tag value</i>, both of which you define. A tag key is a general label that acts as a category for a more specific tag value. A tag value acts as a descriptor within a tag key. A tag key can contain as many as 128 characters. A tag value can contain as many as 256 characters. The characters can be Unicode letters, digits, white space, or one of the following symbols: _ . : / = + -. The following additional restrictions apply to tags:</p> <ul> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>For each associated resource, each tag key must be unique and it can have only one value.</p> </li> <li> <p>The <code>aws:</code> prefix is reserved for use by AWS; you can’t use it in any tag keys or values that you define. In addition, you can't edit or remove tag keys or values that use this prefix. Tags that use this prefix don’t count against the limit of 50 tags per resource.</p> </li> <li> <p>You can associate tags with public or shared resources, but the tags are available only for your AWS account, not any other accounts that share the resource. In addition, the tags are available only for resources that are located in the specified AWS Region for your AWS account.</p> </li> </ul>",
  )
  .configure({ ref: 'Tag' })

export type Tag = typeof TagSchema.infer

export const AlreadyExistsExceptionSchema = type('unknown').configure({
  ref: 'AlreadyExistsException',
})

export type AlreadyExistsException = typeof AlreadyExistsExceptionSchema.infer

export const NotFoundExceptionSchema = type('unknown').configure({ ref: 'NotFoundException' })

export type NotFoundException = typeof NotFoundExceptionSchema.infer

export const TooManyRequestsExceptionSchema = type('unknown').configure({
  ref: 'TooManyRequestsException',
})

export type TooManyRequestsException = typeof TooManyRequestsExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown').configure({
  ref: 'LimitExceededException',
})

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const BadRequestExceptionSchema = type('unknown').configure({ ref: 'BadRequestException' })

export type BadRequestException = typeof BadRequestExceptionSchema.infer

export const ConcurrentModificationExceptionSchema = type('unknown').configure({
  ref: 'ConcurrentModificationException',
})

export type ConcurrentModificationException = typeof ConcurrentModificationExceptionSchema.infer

export const CreateConfigurationSetEventDestinationResponseSchema = type({})
  .describe(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  )
  .configure({ ref: 'CreateConfigurationSetEventDestinationResponse' })

export type CreateConfigurationSetEventDestinationResponse =
  typeof CreateConfigurationSetEventDestinationResponseSchema.infer

export const EventTypeSchema = type(
  "'SEND' | 'REJECT' | 'BOUNCE' | 'COMPLAINT' | 'DELIVERY' | 'OPEN' | 'CLICK' | 'RENDERING_FAILURE'",
)
  .describe(
    'An email sending event type. For example, email sends, opens, and bounces are all email events.',
  )
  .configure({ ref: 'EventType' })

export type EventType = typeof EventTypeSchema.infer

export const EventTypesSchema = type(EventTypeSchema).array().configure({ ref: 'EventTypes' })

export type EventTypes = typeof EventTypesSchema.infer

export const AmazonResourceNameSchema = type('string').configure({ ref: 'AmazonResourceName' })

export type AmazonResourceName = typeof AmazonResourceNameSchema.infer

export const KinesisFirehoseDestinationSchema = type({
  IamRoleArn: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role that Amazon Pinpoint uses when sending email events to the Amazon Kinesis Data Firehose stream.',
    ),
  ),
  DeliveryStreamArn: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Amazon Kinesis Data Firehose stream that Amazon Pinpoint sends email events to.',
    ),
  ),
})
  .describe(
    'An object that defines an Amazon Kinesis Data Firehose destination for email events. You can use Amazon Kinesis Data Firehose to stream data to other services, such as Amazon S3 and Amazon Redshift.',
  )
  .configure({ ref: 'KinesisFirehoseDestination' })

export type KinesisFirehoseDestination = typeof KinesisFirehoseDestinationSchema.infer

export const DimensionNameSchema = type('string')
  .describe(
    '<p>The name of an Amazon CloudWatch dimension associated with an email sending metric. The name has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>',
  )
  .configure({ ref: 'DimensionName' })

export type DimensionName = typeof DimensionNameSchema.infer

export const DimensionValueSourceSchema = type("'MESSAGE_TAG' | 'EMAIL_HEADER' | 'LINK_TAG'")
  .describe(
    'The location where Amazon Pinpoint finds the value of a dimension to publish to Amazon CloudWatch. If you want Amazon Pinpoint to use the message tags that you specify using an X-SES-MESSAGE-TAGS header or a parameter to the SendEmail/SendRawEmail API, choose <code>messageTag</code>. If you want Amazon Pinpoint to use your own email headers, choose <code>emailHeader</code>. If you want Amazon Pinpoint to use link tags, choose <code>linkTags</code>.',
  )
  .configure({ ref: 'DimensionValueSource' })

export type DimensionValueSource = typeof DimensionValueSourceSchema.infer

export const DefaultDimensionValueSchema = type('string')
  .describe(
    "<p>The default value of the dimension that is published to Amazon CloudWatch if you don't provide the value of the dimension when you send an email. This value has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>",
  )
  .configure({ ref: 'DefaultDimensionValue' })

export type DefaultDimensionValue = typeof DefaultDimensionValueSchema.infer

export const CloudWatchDimensionConfigurationSchema = type({
  DimensionName: type(DimensionNameSchema).and(
    type('unknown').describe(
      '<p>The name of an Amazon CloudWatch dimension associated with an email sending metric. The name has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>',
    ),
  ),
  DimensionValueSource: type(DimensionValueSourceSchema).and(
    type('unknown').describe(
      'The location where Amazon Pinpoint finds the value of a dimension to publish to Amazon CloudWatch. If you want Amazon Pinpoint to use the message tags that you specify using an X-SES-MESSAGE-TAGS header or a parameter to the SendEmail/SendRawEmail API, choose <code>messageTag</code>. If you want Amazon Pinpoint to use your own email headers, choose <code>emailHeader</code>. If you want Amazon Pinpoint to use link tags, choose <code>linkTags</code>.',
    ),
  ),
  DefaultDimensionValue: type(DefaultDimensionValueSchema).and(
    type('unknown').describe(
      "<p>The default value of the dimension that is published to Amazon CloudWatch if you don't provide the value of the dimension when you send an email. This value has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>",
    ),
  ),
})
  .describe(
    'An object that defines the dimension configuration to use when you send Amazon Pinpoint email events to Amazon CloudWatch.',
  )
  .configure({ ref: 'CloudWatchDimensionConfiguration' })

export type CloudWatchDimensionConfiguration = typeof CloudWatchDimensionConfigurationSchema.infer

export const CloudWatchDimensionConfigurationsSchema = type(CloudWatchDimensionConfigurationSchema)
  .array()
  .configure({ ref: 'CloudWatchDimensionConfigurations' })

export type CloudWatchDimensionConfigurations = typeof CloudWatchDimensionConfigurationsSchema.infer

export const CloudWatchDestinationSchema = type({
  DimensionConfigurations: type(CloudWatchDimensionConfigurationsSchema).and(
    type('unknown').describe(
      'An array of objects that define the dimensions to use when you send email events to Amazon CloudWatch.',
    ),
  ),
})
  .describe(
    'An object that defines an Amazon CloudWatch destination for email events. You can use Amazon CloudWatch to monitor and gain insights on your email sending metrics.',
  )
  .configure({ ref: 'CloudWatchDestination' })

export type CloudWatchDestination = typeof CloudWatchDestinationSchema.infer

export const SnsDestinationSchema = type({
  TopicArn: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Amazon SNS topic that you want to publish email events to. For more information about Amazon SNS topics, see the <a href="https://docs.aws.amazon.com/sns/latest/dg/CreateTopic.html">Amazon SNS Developer Guide</a>.',
    ),
  ),
})
  .describe(
    'An object that defines an Amazon SNS destination for email events. You can use Amazon SNS to send notification when certain email events occur.',
  )
  .configure({ ref: 'SnsDestination' })

export type SnsDestination = typeof SnsDestinationSchema.infer

export const PinpointDestinationSchema = type({
  'ApplicationArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Amazon Pinpoint project that you want to send email events to.',
    ),
  ),
})
  .describe(
    'An object that defines a Amazon Pinpoint destination for email events. You can use Amazon Pinpoint events to create attributes in Amazon Pinpoint projects. You can use these attributes to create segments for your campaigns.',
  )
  .configure({ ref: 'PinpointDestination' })

export type PinpointDestination = typeof PinpointDestinationSchema.infer

export const CreateDedicatedIpPoolResponseSchema = type({})
  .describe(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  )
  .configure({ ref: 'CreateDedicatedIpPoolResponse' })

export type CreateDedicatedIpPoolResponse = typeof CreateDedicatedIpPoolResponseSchema.infer

export const ReportIdSchema = type('string')
  .describe('A unique string that identifies a Deliverability dashboard report.')
  .configure({ ref: 'ReportId' })

export type ReportId = typeof ReportIdSchema.infer

export const DeliverabilityTestStatusSchema = type("'IN_PROGRESS' | 'COMPLETED'")
  .describe(
    'The status of a predictive inbox placement test. If the status is <code>IN_PROGRESS</code>, then the predictive inbox placement test is currently running. Predictive inbox placement tests are usually complete within 24 hours of creating the test. If the status is <code>COMPLETE</code>, then the test is finished, and you can use the <code>GetDeliverabilityTestReport</code> operation to view the results of the test.',
  )
  .configure({ ref: 'DeliverabilityTestStatus' })

export type DeliverabilityTestStatus = typeof DeliverabilityTestStatusSchema.infer

export const CreateDeliverabilityTestReportResponseSchema = type({
  ReportId: type(ReportIdSchema).and(
    type('unknown').describe(
      'A unique string that identifies the predictive inbox placement test.',
    ),
  ),
  DeliverabilityTestStatus: type(DeliverabilityTestStatusSchema).and(
    type('unknown').describe(
      'The status of the predictive inbox placement test. If the status is <code>IN_PROGRESS</code>, then the predictive inbox placement test is currently running. Predictive inbox placement tests are usually complete within 24 hours of creating the test. If the status is <code>COMPLETE</code>, then the test is finished, and you can use the <code>GetDeliverabilityTestReport</code> to view the results of the test.',
    ),
  ),
})
  .describe('Information about the predictive inbox placement test that you created.')
  .configure({ ref: 'CreateDeliverabilityTestReportResponse' })

export type CreateDeliverabilityTestReportResponse =
  typeof CreateDeliverabilityTestReportResponseSchema.infer

export const MessageDataSchema = type('string').configure({ ref: 'MessageData' })

export type MessageData = typeof MessageDataSchema.infer

export const CharsetSchema = type('string').configure({ ref: 'Charset' })

export type Charset = typeof CharsetSchema.infer

export const ContentSchema = type({
  Data: type(MessageDataSchema).and(type('unknown').describe('The content of the message itself.')),
  'Charset?': type(CharsetSchema).and(
    type('unknown').describe(
      'The character set for the content. Because of the constraints of the SMTP protocol, Amazon Pinpoint uses 7-bit ASCII by default. If the text includes characters outside of the ASCII range, you have to specify a character set. For example, you could specify <code>UTF-8</code>, <code>ISO-8859-1</code>, or <code>Shift_JIS</code>.',
    ),
  ),
})
  .describe(
    'An object that represents the content of the email, and optionally a character set specification.',
  )
  .configure({ ref: 'Content' })

export type Content = typeof ContentSchema.infer

export const BodySchema = type({
  'Text?': type(ContentSchema).and(
    type('unknown').describe(
      "An object that represents the version of the message that is displayed in email clients that don't support HTML, or clients where the recipient has disabled HTML rendering.",
    ),
  ),
  'Html?': type(ContentSchema).and(
    type('unknown').describe(
      'An object that represents the version of the message that is displayed in email clients that support HTML. HTML messages can include formatted text, hyperlinks, images, and more. ',
    ),
  ),
})
  .describe('Represents the body of the email message.')
  .configure({ ref: 'Body' })

export type Body = typeof BodySchema.infer

export const MessageSchema = type({
  Subject: type(ContentSchema).and(
    type('unknown').describe(
      'The subject line of the email. The subject line can only contain 7-bit ASCII characters. However, you can specify non-ASCII characters in the subject line by using encoded-word syntax, as described in <a href="https://tools.ietf.org/html/rfc2047">RFC 2047</a>.',
    ),
  ),
  Body: type(BodySchema).and(
    type('unknown').describe(
      'The body of the message. You can specify an HTML version of the message, a text-only version of the message, or both.',
    ),
  ),
})
  .describe(
    "Represents the email message that you're sending. The <code>Message</code> object consists of a subject line and a message body.",
  )
  .configure({ ref: 'Message' })

export type Message = typeof MessageSchema.infer

export const RawMessageDataSchema = type('string')
  .describe(
    '<p>The raw email message. The message has to meet the following criteria:</p> <ul> <li> <p>The message has to contain a header and a body, separated by one blank line.</p> </li> <li> <p>All of the required header fields must be present in the message.</p> </li> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>Attachments must be in a file format that Amazon Pinpoint supports. </p> </li> <li> <p>The entire message must be Base64 encoded.</p> </li> <li> <p>If any of the MIME parts in your message contain content that is outside of the 7-bit ASCII character range, you should encode that content to ensure that recipients\' email clients render the message properly.</p> </li> <li> <p>The length of any single line of text in the message can\'t exceed 1,000 characters. This restriction is defined in <a href="https://tools.ietf.org/html/rfc5321">RFC 5321</a>.</p> </li> </ul>',
  )
  .configure({ ref: 'RawMessageData' })

export type RawMessageData = typeof RawMessageDataSchema.infer

export const RawMessageSchema = type({
  Data: type(RawMessageDataSchema).and(
    type('unknown').describe(
      '<p>The raw email message. The message has to meet the following criteria:</p> <ul> <li> <p>The message has to contain a header and a body, separated by one blank line.</p> </li> <li> <p>All of the required header fields must be present in the message.</p> </li> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>Attachments must be in a file format that Amazon Pinpoint supports. </p> </li> <li> <p>The entire message must be Base64 encoded.</p> </li> <li> <p>If any of the MIME parts in your message contain content that is outside of the 7-bit ASCII character range, you should encode that content to ensure that recipients\' email clients render the message properly.</p> </li> <li> <p>The length of any single line of text in the message can\'t exceed 1,000 characters. This restriction is defined in <a href="https://tools.ietf.org/html/rfc5321">RFC 5321</a>.</p> </li> </ul>',
    ),
  ),
})
  .describe('The raw email message.')
  .configure({ ref: 'RawMessage' })

export type RawMessage = typeof RawMessageSchema.infer

export const TemplateArnSchema = type('string').configure({ ref: 'TemplateArn' })

export type TemplateArn = typeof TemplateArnSchema.infer

export const TemplateDataSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 262144 || ctx.mustBe('at most 262144 characters'))
  .configure({ ref: 'TemplateData' })

export type TemplateData = typeof TemplateDataSchema.infer

export const TemplateSchema = type({
  'TemplateArn?': type(TemplateArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the template.'),
  ),
  'TemplateData?': type(TemplateDataSchema).and(
    type('unknown').describe(
      'An object that defines the values to use for message variables in the template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the value to use for that variable.',
    ),
  ),
}).configure({ ref: 'Template' })

export type Template = typeof TemplateSchema.infer

export const AccountSuspendedExceptionSchema = type('unknown').configure({
  ref: 'AccountSuspendedException',
})

export type AccountSuspendedException = typeof AccountSuspendedExceptionSchema.infer

export const SendingPausedExceptionSchema = type('unknown').configure({
  ref: 'SendingPausedException',
})

export type SendingPausedException = typeof SendingPausedExceptionSchema.infer

export const MessageRejectedSchema = type('unknown').configure({ ref: 'MessageRejected' })

export type MessageRejected = typeof MessageRejectedSchema.infer

export const MailFromDomainNotVerifiedExceptionSchema = type('unknown').configure({
  ref: 'MailFromDomainNotVerifiedException',
})

export type MailFromDomainNotVerifiedException =
  typeof MailFromDomainNotVerifiedExceptionSchema.infer

export const IdentityTypeSchema = type("'EMAIL_ADDRESS' | 'DOMAIN' | 'MANAGED_DOMAIN'")
  .describe(
    '<p>The email identity type. The identity type can be one of the following:</p> <ul> <li> <p> <code>EMAIL_ADDRESS</code> – The identity is an email address.</p> </li> <li> <p> <code>DOMAIN</code> – The identity is a domain.</p> </li> </ul>',
  )
  .configure({ ref: 'IdentityType' })

export type IdentityType = typeof IdentityTypeSchema.infer

export const DkimStatusSchema = type(
  "'PENDING' | 'SUCCESS' | 'FAILED' | 'TEMPORARY_FAILURE' | 'NOT_STARTED'",
)
  .describe(
    "<p>The DKIM authentication status of the identity. The status can be one of the following:</p> <ul> <li> <p> <code>PENDING</code> – The DKIM verification process was initiated, and Amazon Pinpoint is still waiting for the required CNAME records to appear in the DNS configuration for the domain.</p> </li> <li> <p> <code>SUCCESS</code> – The DKIM authentication process completed successfully.</p> </li> <li> <p> <code>FAILED</code> – The DKIM authentication process failed. This can happen when Amazon Pinpoint fails to find the required CNAME records in the DNS configuration of the domain.</p> </li> <li> <p> <code>TEMPORARY_FAILURE</code> – A temporary issue is preventing Amazon Pinpoint from determining the DKIM authentication status of the domain.</p> </li> <li> <p> <code>NOT_STARTED</code> – The DKIM verification process hasn't been initiated for the domain.</p> </li> </ul>",
  )
  .configure({ ref: 'DkimStatus' })

export type DkimStatus = typeof DkimStatusSchema.infer

export const DnsTokenSchema = type('string').configure({ ref: 'DnsToken' })

export type DnsToken = typeof DnsTokenSchema.infer

export const DnsTokenListSchema = type(DnsTokenSchema).array().configure({ ref: 'DnsTokenList' })

export type DnsTokenList = typeof DnsTokenListSchema.infer

export const DkimAttributesSchema = type({
  'SigningEnabled?': type(EnabledSchema).and(
    type('unknown').describe(
      "If the value is <code>true</code>, then the messages that Amazon Pinpoint sends from the identity are DKIM-signed. If the value is <code>false</code>, then the messages that Amazon Pinpoint sends from the identity aren't DKIM-signed.",
    ),
  ),
  'Status?': type(DkimStatusSchema).and(
    type('unknown').describe(
      "<p>Describes whether or not Amazon Pinpoint has successfully located the DKIM records in the DNS records for the domain. The status can be one of the following:</p> <ul> <li> <p> <code>PENDING</code> – Amazon Pinpoint hasn't yet located the DKIM records in the DNS configuration for the domain, but will continue to attempt to locate them.</p> </li> <li> <p> <code>SUCCESS</code> – Amazon Pinpoint located the DKIM records in the DNS configuration for the domain and determined that they're correct. Amazon Pinpoint can now send DKIM-signed email from the identity.</p> </li> <li> <p> <code>FAILED</code> – Amazon Pinpoint was unable to locate the DKIM records in the DNS settings for the domain, and won't continue to search for them.</p> </li> <li> <p> <code>TEMPORARY_FAILURE</code> – A temporary issue occurred, which prevented Amazon Pinpoint from determining the DKIM status for the domain.</p> </li> <li> <p> <code>NOT_STARTED</code> – Amazon Pinpoint hasn't yet started searching for the DKIM records in the DKIM records for the domain.</p> </li> </ul>",
    ),
  ),
  'Tokens?': type(DnsTokenListSchema).and(
    type('unknown').describe(
      'A set of unique strings that you use to create a set of CNAME records that you add to the DNS configuration for your domain. When Amazon Pinpoint detects these records in the DNS configuration for your domain, the DKIM authentication process is complete. Amazon Pinpoint usually detects these records within about 72 hours of adding them to the DNS configuration for your domain.',
    ),
  ),
})
  .describe(
    'An object that contains information about the DKIM configuration for an email identity.',
  )
  .configure({ ref: 'DkimAttributes' })

export type DkimAttributes = typeof DkimAttributesSchema.infer

export const CreateEmailIdentityResponseSchema = type({
  'IdentityType?': type(IdentityTypeSchema).and(
    type('unknown').describe('The email identity type.'),
  ),
  'VerifiedForSendingStatus?': type(EnabledSchema).and(
    type('unknown').describe(
      'Specifies whether or not the identity is verified. In Amazon Pinpoint, you can only send email from verified email addresses or domains. For more information about verifying identities, see the <a href="https://docs.aws.amazon.com/pinpoint/latest/userguide/channels-email-manage-verify.html">Amazon Pinpoint User Guide</a>.',
    ),
  ),
  'DkimAttributes?': type(DkimAttributesSchema).and(
    type('unknown').describe(
      'An object that contains information about the DKIM attributes for the identity. This object includes the tokens that you use to create the CNAME records that are required to complete the DKIM verification process.',
    ),
  ),
})
  .describe(
    '<p>If the email identity is a domain, this object contains tokens that you can use to create a set of CNAME records. To sucessfully verify your domain, you have to add these records to the DNS configuration for your domain.</p> <p>If the email identity is an email address, this object is empty. </p>',
  )
  .configure({ ref: 'CreateEmailIdentityResponse' })

export type CreateEmailIdentityResponse = typeof CreateEmailIdentityResponseSchema.infer

export const DeleteConfigurationSetResponseSchema = type({})
  .describe(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  )
  .configure({ ref: 'DeleteConfigurationSetResponse' })

export type DeleteConfigurationSetResponse = typeof DeleteConfigurationSetResponseSchema.infer

export const DeleteConfigurationSetEventDestinationResponseSchema = type({})
  .describe(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  )
  .configure({ ref: 'DeleteConfigurationSetEventDestinationResponse' })

export type DeleteConfigurationSetEventDestinationResponse =
  typeof DeleteConfigurationSetEventDestinationResponseSchema.infer

export const DeleteDedicatedIpPoolResponseSchema = type({})
  .describe(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  )
  .configure({ ref: 'DeleteDedicatedIpPoolResponse' })

export type DeleteDedicatedIpPoolResponse = typeof DeleteDedicatedIpPoolResponseSchema.infer

export const DeleteEmailIdentityResponseSchema = type({})
  .describe(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  )
  .configure({ ref: 'DeleteEmailIdentityResponse' })

export type DeleteEmailIdentityResponse = typeof DeleteEmailIdentityResponseSchema.infer

export const Max24HourSendSchema = type('number').configure({ ref: 'Max24HourSend' })

export type Max24HourSend = typeof Max24HourSendSchema.infer

export const MaxSendRateSchema = type('number').configure({ ref: 'MaxSendRate' })

export type MaxSendRate = typeof MaxSendRateSchema.infer

export const SentLast24HoursSchema = type('number').configure({ ref: 'SentLast24Hours' })

export type SentLast24Hours = typeof SentLast24HoursSchema.infer

export const SendQuotaSchema = type({
  'Max24HourSend?': type(Max24HourSendSchema).and(
    type('unknown').describe(
      'The maximum number of emails that you can send in the current AWS Region over a 24-hour period. This value is also called your <i>sending quota</i>.',
    ),
  ),
  'MaxSendRate?': type(MaxSendRateSchema).and(
    type('unknown').describe(
      'The maximum number of emails that you can send per second in the current AWS Region. This value is also called your <i>maximum sending rate</i> or your <i>maximum TPS (transactions per second) rate</i>.',
    ),
  ),
  'SentLast24Hours?': type(SentLast24HoursSchema).and(
    type('unknown').describe(
      'The number of emails sent from your Amazon Pinpoint account in the current AWS Region over the past 24 hours.',
    ),
  ),
})
  .describe(
    'An object that contains information about the per-day and per-second sending limits for your Amazon Pinpoint account in the current AWS Region.',
  )
  .configure({ ref: 'SendQuota' })

export type SendQuota = typeof SendQuotaSchema.infer

export const GeneralEnforcementStatusSchema = type('string').configure({
  ref: 'GeneralEnforcementStatus',
})

export type GeneralEnforcementStatus = typeof GeneralEnforcementStatusSchema.infer

export const GetAccountResponseSchema = type({
  'SendQuota?': type(SendQuotaSchema).and(
    type('unknown').describe(
      'An object that contains information about the per-day and per-second sending limits for your Amazon Pinpoint account in the current AWS Region.',
    ),
  ),
  'SendingEnabled?': type(EnabledSchema).and(
    type('unknown').describe(
      'Indicates whether or not email sending is enabled for your Amazon Pinpoint account in the current AWS Region.',
    ),
  ),
  'DedicatedIpAutoWarmupEnabled?': type(EnabledSchema).and(
    type('unknown').describe(
      'Indicates whether or not the automatic warm-up feature is enabled for dedicated IP addresses that are associated with your account.',
    ),
  ),
  'EnforcementStatus?': type(GeneralEnforcementStatusSchema).and(
    type('unknown').describe(
      "<p>The reputation status of your Amazon Pinpoint account. The status can be one of the following:</p> <ul> <li> <p> <code>HEALTHY</code> – There are no reputation-related issues that currently impact your account.</p> </li> <li> <p> <code>PROBATION</code> – We've identified some issues with your Amazon Pinpoint account. We're placing your account under review while you work on correcting these issues.</p> </li> <li> <p> <code>SHUTDOWN</code> – Your account's ability to send email is currently paused because of an issue with the email sent from your account. When you correct the issue, you can contact us and request that your account's ability to send email is resumed.</p> </li> </ul>",
    ),
  ),
  'ProductionAccessEnabled?': type(EnabledSchema).and(
    type('unknown').describe(
      '<p>Indicates whether or not your account has production access in the current AWS Region.</p> <p>If the value is <code>false</code>, then your account is in the <i>sandbox</i>. When your account is in the sandbox, you can only send email to verified identities. Additionally, the maximum number of emails you can send in a 24-hour period (your sending quota) is 200, and the maximum number of emails you can send per second (your maximum sending rate) is 1.</p> <p>If the value is <code>true</code>, then your account has production access. When your account has production access, you can send email to any address. The sending quota and maximum sending rate for your account vary based on your specific use case.</p>',
    ),
  ),
})
  .describe(
    'A list of details about the email-sending capabilities of your Amazon Pinpoint account in the current AWS Region.',
  )
  .configure({ ref: 'GetAccountResponse' })

export type GetAccountResponse = typeof GetAccountResponseSchema.infer

export const RblNameSchema = type('string')
  .describe('The name of a blacklist that an IP address was found on.')
  .configure({ ref: 'RblName' })

export type RblName = typeof RblNameSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'Timestamp' })

export type Timestamp = typeof TimestampSchema.infer

export const BlacklistingDescriptionSchema = type('string')
  .describe('A description of the blacklisting event.')
  .configure({ ref: 'BlacklistingDescription' })

export type BlacklistingDescription = typeof BlacklistingDescriptionSchema.infer

export const BlacklistEntrySchema = type({
  'RblName?': type(RblNameSchema).and(
    type('unknown').describe('The name of the blacklist that the IP address appears on.'),
  ),
  'ListingTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time when the blacklisting event occurred, shown in Unix time format.',
    ),
  ),
  'Description?': type(BlacklistingDescriptionSchema).and(
    type('unknown').describe(
      'Additional information about the blacklisting event, as provided by the blacklist maintainer.',
    ),
  ),
})
  .describe(
    'An object that contains information about a blacklisting event that impacts one of the dedicated IP addresses that is associated with your account.',
  )
  .configure({ ref: 'BlacklistEntry' })

export type BlacklistEntry = typeof BlacklistEntrySchema.infer

export const BlacklistEntriesSchema = type(BlacklistEntrySchema)
  .array()
  .configure({ ref: 'BlacklistEntries' })

export type BlacklistEntries = typeof BlacklistEntriesSchema.infer

export const BlacklistReportSchema = type({ '[string]': BlacklistEntriesSchema }).configure({
  ref: 'BlacklistReport',
})

export type BlacklistReport = typeof BlacklistReportSchema.infer

export const GetBlacklistReportsResponseSchema = type({
  BlacklistReport: type(BlacklistReportSchema).and(
    type('unknown').describe(
      'An object that contains information about a blacklist that one of your dedicated IP addresses appears on.',
    ),
  ),
})
  .describe('An object that contains information about blacklist events.')
  .configure({ ref: 'GetBlacklistReportsResponse' })

export type GetBlacklistReportsResponse = typeof GetBlacklistReportsResponseSchema.infer

export const BlacklistItemNameSchema = type('string')
  .describe('An IP address that you want to obtain blacklist information for.')
  .configure({ ref: 'BlacklistItemName' })

export type BlacklistItemName = typeof BlacklistItemNameSchema.infer

export const ConfigurationSetNameSchema = type('string')
  .describe(
    '<p>The name of a configuration set.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
  )
  .configure({ ref: 'ConfigurationSetName' })

export type ConfigurationSetName = typeof ConfigurationSetNameSchema.infer

export const TrackingOptionsSchema = type({
  CustomRedirectDomain: type(CustomRedirectDomainSchema).and(
    type('unknown').describe('The domain that you want to use for tracking open and click events.'),
  ),
})
  .describe(
    "<p>An object that defines the tracking options for a configuration set. When you use Amazon Pinpoint to send an email, it contains an invisible image that's used to track when recipients open your email. If your email contains links, those links are changed slightly in order to track when recipients click them.</p> <p>These images and links include references to a domain operated by AWS. You can optionally configure Amazon Pinpoint to use a domain that you operate for these images and links.</p>",
  )
  .configure({ ref: 'TrackingOptions' })

export type TrackingOptions = typeof TrackingOptionsSchema.infer

export const DeliveryOptionsSchema = type({
  'TlsPolicy?': type(TlsPolicySchema).and(
    type('unknown').describe(
      "Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS). If the value is <code>Require</code>, messages are only delivered if a TLS connection can be established. If the value is <code>Optional</code>, messages can be delivered in plain text if a TLS connection can't be established.",
    ),
  ),
  'SendingPoolName?': type(PoolNameSchema).and(
    type('unknown').describe(
      'The name of the dedicated IP pool that you want to associate with the configuration set.',
    ),
  ),
})
  .describe('Used to associate a configuration set with a dedicated IP pool.')
  .configure({ ref: 'DeliveryOptions' })

export type DeliveryOptions = typeof DeliveryOptionsSchema.infer

export const ReputationOptionsSchema = type({
  'ReputationMetricsEnabled?': type(EnabledSchema).and(
    type('unknown').describe(
      'If <code>true</code>, tracking of reputation metrics is enabled for the configuration set. If <code>false</code>, tracking of reputation metrics is disabled for the configuration set.',
    ),
  ),
  'LastFreshStart?': type(LastFreshStartSchema).and(
    type('unknown').describe(
      'The date and time (in Unix time) when the reputation metrics were last given a fresh start. When your account is given a fresh start, your reputation metrics are calculated starting from the date of the fresh start.',
    ),
  ),
})
  .describe(
    'Enable or disable collection of reputation metrics for emails that you send using this configuration set in the current AWS Region. ',
  )
  .configure({ ref: 'ReputationOptions' })

export type ReputationOptions = typeof ReputationOptionsSchema.infer

export const SendingOptionsSchema = type({
  'SendingEnabled?': type(EnabledSchema).and(
    type('unknown').describe(
      'If <code>true</code>, email sending is enabled for the configuration set. If <code>false</code>, email sending is disabled for the configuration set.',
    ),
  ),
})
  .describe(
    'Used to enable or disable email sending for messages that use this configuration set in the current AWS Region.',
  )
  .configure({ ref: 'SendingOptions' })

export type SendingOptions = typeof SendingOptionsSchema.infer

export const TagListSchema = type(TagSchema).array().configure({ ref: 'TagList' })

export type TagList = typeof TagListSchema.infer

export const GetConfigurationSetResponseSchema = type({
  'ConfigurationSetName?': type(ConfigurationSetNameSchema).and(
    type('unknown').describe('The name of the configuration set.'),
  ),
  'TrackingOptions?': type(TrackingOptionsSchema).and(
    type('unknown').describe(
      'An object that defines the open and click tracking options for emails that you send using the configuration set.',
    ),
  ),
  'DeliveryOptions?': type(DeliveryOptionsSchema).and(
    type('unknown').describe(
      'An object that defines the dedicated IP pool that is used to send emails that you send using the configuration set.',
    ),
  ),
  'ReputationOptions?': type(ReputationOptionsSchema).and(
    type('unknown').describe(
      'An object that defines whether or not Amazon Pinpoint collects reputation metrics for the emails that you send that use the configuration set.',
    ),
  ),
  'SendingOptions?': type(SendingOptionsSchema).and(
    type('unknown').describe(
      'An object that defines whether or not Amazon Pinpoint can send email that you send using the configuration set.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'An array of objects that define the tags (keys and values) that are associated with the configuration set.',
    ),
  ),
})
  .describe('Information about a configuration set.')
  .configure({ ref: 'GetConfigurationSetResponse' })

export type GetConfigurationSetResponse = typeof GetConfigurationSetResponseSchema.infer

export const EventDestinationNameSchema = type('string')
  .describe(
    '<p>The name of an event destination.</p> <p>In Amazon Pinpoint, <i>events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
  )
  .configure({ ref: 'EventDestinationName' })

export type EventDestinationName = typeof EventDestinationNameSchema.infer

export const EventDestinationSchema = type({
  Name: type(EventDestinationNameSchema).and(
    type('unknown').describe('A name that identifies the event destination.'),
  ),
  'Enabled?': type(EnabledSchema).and(
    type('unknown').describe(
      "<p>If <code>true</code>, the event destination is enabled. When the event destination is enabled, the specified event types are sent to the destinations in this <code>EventDestinationDefinition</code>.</p> <p>If <code>false</code>, the event destination is disabled. When the event destination is disabled, events aren't sent to the specified destinations.</p>",
    ),
  ),
  MatchingEventTypes: type(EventTypesSchema).and(
    type('unknown').describe(
      'The types of events that Amazon Pinpoint sends to the specified event destinations.',
    ),
  ),
  'KinesisFirehoseDestination?': type(KinesisFirehoseDestinationSchema).and(
    type('unknown').describe(
      'An object that defines an Amazon Kinesis Data Firehose destination for email events. You can use Amazon Kinesis Data Firehose to stream data to other services, such as Amazon S3 and Amazon Redshift.',
    ),
  ),
  'CloudWatchDestination?': type(CloudWatchDestinationSchema).and(
    type('unknown').describe(
      'An object that defines an Amazon CloudWatch destination for email events. You can use Amazon CloudWatch to monitor and gain insights on your email sending metrics.',
    ),
  ),
  'SnsDestination?': type(SnsDestinationSchema).and(
    type('unknown').describe(
      'An object that defines an Amazon SNS destination for email events. You can use Amazon SNS to send notification when certain email events occur.',
    ),
  ),
  'PinpointDestination?': type(PinpointDestinationSchema).and(
    type('unknown').describe(
      'An object that defines a Amazon Pinpoint destination for email events. You can use Amazon Pinpoint events to create attributes in Amazon Pinpoint projects. You can use these attributes to create segments for your campaigns.',
    ),
  ),
})
  .describe(
    'In Amazon Pinpoint, <i>events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.',
  )
  .configure({ ref: 'EventDestination' })

export type EventDestination = typeof EventDestinationSchema.infer

export const EventDestinationsSchema = type(EventDestinationSchema)
  .array()
  .configure({ ref: 'EventDestinations' })

export type EventDestinations = typeof EventDestinationsSchema.infer

export const GetConfigurationSetEventDestinationsResponseSchema = type({
  'EventDestinations?': type(EventDestinationsSchema).and(
    type('unknown').describe(
      'An array that includes all of the events destinations that have been configured for the configuration set.',
    ),
  ),
})
  .describe('Information about an event destination for a configuration set.')
  .configure({ ref: 'GetConfigurationSetEventDestinationsResponse' })

export type GetConfigurationSetEventDestinationsResponse =
  typeof GetConfigurationSetEventDestinationsResponseSchema.infer

export const IpSchema = type('string')
  .describe('A dedicated IP address that is associated with your Amazon Pinpoint account.')
  .configure({ ref: 'Ip' })

export type Ip = typeof IpSchema.infer

export const WarmupStatusSchema = type("'IN_PROGRESS' | 'DONE'")
  .describe('The warmup status of a dedicated IP.')
  .configure({ ref: 'WarmupStatus' })

export type WarmupStatus = typeof WarmupStatusSchema.infer

export const Percentage100WrapperSchema = type('number.integer').configure({
  ref: 'Percentage100Wrapper',
})

export type Percentage100Wrapper = typeof Percentage100WrapperSchema.infer

export const DedicatedIpSchema = type({
  Ip: type(IpSchema).and(
    type('unknown').describe(
      'An IP address that is reserved for use by your Amazon Pinpoint account.',
    ),
  ),
  WarmupStatus: type(WarmupStatusSchema).and(
    type('unknown').describe(
      "<p>The warm-up status of a dedicated IP address. The status can have one of the following values:</p> <ul> <li> <p> <code>IN_PROGRESS</code> – The IP address isn't ready to use because the dedicated IP warm-up process is ongoing.</p> </li> <li> <p> <code>DONE</code> – The dedicated IP warm-up process is complete, and the IP address is ready to use.</p> </li> </ul>",
    ),
  ),
  WarmupPercentage: type(Percentage100WrapperSchema).and(
    type('unknown').describe(
      'Indicates how complete the dedicated IP warm-up process is. When this value equals 1, the address has completed the warm-up process and is ready for use.',
    ),
  ),
  'PoolName?': type(PoolNameSchema).and(
    type('unknown').describe(
      'The name of the dedicated IP pool that the IP address is associated with.',
    ),
  ),
})
  .describe(
    '<p>Contains information about a dedicated IP address that is associated with your Amazon Pinpoint account.</p> <p/>',
  )
  .configure({ ref: 'DedicatedIp' })

export type DedicatedIp = typeof DedicatedIpSchema.infer

export const GetDedicatedIpResponseSchema = type({
  'DedicatedIp?': type(DedicatedIpSchema).and(
    type('unknown').describe('An object that contains information about a dedicated IP address.'),
  ),
})
  .describe('Information about a dedicated IP address.')
  .configure({ ref: 'GetDedicatedIpResponse' })

export type GetDedicatedIpResponse = typeof GetDedicatedIpResponseSchema.infer

export const DedicatedIpListSchema = type(DedicatedIpSchema)
  .array()
  .describe(
    'A list of dedicated IP addresses that are associated with your Amazon Pinpoint account.',
  )
  .configure({ ref: 'DedicatedIpList' })

export type DedicatedIpList = typeof DedicatedIpListSchema.infer

export const NextTokenSchema = type('string').configure({ ref: 'NextToken' })

export type NextToken = typeof NextTokenSchema.infer

export const GetDedicatedIpsResponseSchema = type({
  'DedicatedIps?': type(DedicatedIpListSchema).and(
    type('unknown').describe(
      'A list of dedicated IP addresses that are reserved for use by your Amazon Pinpoint account.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates that there are additional dedicated IP addresses to list. To view additional addresses, issue another request to <code>GetDedicatedIps</code>, passing this token in the <code>NextToken</code> parameter.',
    ),
  ),
})
  .describe(
    'Information about the dedicated IP addresses that are associated with your Amazon Pinpoint account.',
  )
  .configure({ ref: 'GetDedicatedIpsResponse' })

export type GetDedicatedIpsResponse = typeof GetDedicatedIpsResponseSchema.infer

export const DeliverabilityDashboardAccountStatusSchema = type(
  "'ACTIVE' | 'PENDING_EXPIRATION' | 'DISABLED'",
)
  .describe(
    'The current status of your Deliverability dashboard subscription. If this value is <code>PENDING_EXPIRATION</code>, your subscription is scheduled to expire at the end of the current calendar month.',
  )
  .configure({ ref: 'DeliverabilityDashboardAccountStatus' })

export type DeliverabilityDashboardAccountStatus =
  typeof DeliverabilityDashboardAccountStatusSchema.infer

export const DomainSchema = type('string').configure({ ref: 'Domain' })

export type Domain = typeof DomainSchema.infer

export const IspNameSchema = type('string')
  .describe('The name of an email provider.')
  .configure({ ref: 'IspName' })

export type IspName = typeof IspNameSchema.infer

export const IspNameListSchema = type(IspNameSchema).array().configure({ ref: 'IspNameList' })

export type IspNameList = typeof IspNameListSchema.infer

export const InboxPlacementTrackingOptionSchema = type({
  'Global?': type(EnabledSchema).and(
    type('unknown').describe(
      'Specifies whether inbox placement data is being tracked for the domain.',
    ),
  ),
  'TrackedIsps?': type(IspNameListSchema).and(
    type('unknown').describe(
      'An array of strings, one for each major email provider that the inbox placement data applies to.',
    ),
  ),
})
  .describe(
    'An object that contains information about the inbox placement data settings for a verified domain that’s associated with your AWS account. This data is available only if you enabled the Deliverability dashboard for the domain (<code>PutDeliverabilityDashboardOption</code> operation).',
  )
  .configure({ ref: 'InboxPlacementTrackingOption' })

export type InboxPlacementTrackingOption = typeof InboxPlacementTrackingOptionSchema.infer

export const DomainDeliverabilityTrackingOptionSchema = type({
  'Domain?': type(DomainSchema).and(
    type('unknown').describe(
      'A verified domain that’s associated with your AWS account and currently has an active Deliverability dashboard subscription.',
    ),
  ),
  'SubscriptionStartDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date, in Unix time format, when you enabled the Deliverability dashboard for the domain.',
    ),
  ),
  'InboxPlacementTrackingOption?': type(InboxPlacementTrackingOptionSchema).and(
    type('unknown').describe(
      'An object that contains information about the inbox placement data settings for the domain.',
    ),
  ),
})
  .describe(
    'An object that contains information about the Deliverability dashboard subscription for a verified domain that you use to send email and currently has an active Deliverability dashboard subscription. If a Deliverability dashboard subscription is active for a domain, you gain access to reputation, inbox placement, and other metrics for the domain.',
  )
  .configure({ ref: 'DomainDeliverabilityTrackingOption' })

export type DomainDeliverabilityTrackingOption =
  typeof DomainDeliverabilityTrackingOptionSchema.infer

export const DomainDeliverabilityTrackingOptionsSchema = type(
  DomainDeliverabilityTrackingOptionSchema,
)
  .array()
  .describe(
    'An object that contains information about the Deliverability dashboard subscription for a verified domain that you use to send email and currently has an active Deliverability dashboard subscription. If a Deliverability dashboard subscription is active for a domain, you gain access to reputation, inbox placement, and other metrics for the domain.',
  )
  .configure({ ref: 'DomainDeliverabilityTrackingOptions' })

export type DomainDeliverabilityTrackingOptions =
  typeof DomainDeliverabilityTrackingOptionsSchema.infer

export const GetDeliverabilityDashboardOptionsResponseSchema = type({
  DashboardEnabled: type(EnabledSchema).and(
    type('unknown').describe(
      'Specifies whether the Deliverability dashboard is enabled for your Amazon Pinpoint account. If this value is <code>true</code>, the dashboard is enabled.',
    ),
  ),
  'SubscriptionExpiryDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date, in Unix time format, when your current subscription to the Deliverability dashboard is scheduled to expire, if your subscription is scheduled to expire at the end of the current calendar month. This value is null if you have an active subscription that isn’t due to expire at the end of the month.',
    ),
  ),
  'AccountStatus?': type(DeliverabilityDashboardAccountStatusSchema).and(
    type('unknown').describe(
      'The current status of your Deliverability dashboard subscription. If this value is <code>PENDING_EXPIRATION</code>, your subscription is scheduled to expire at the end of the current calendar month.',
    ),
  ),
  'ActiveSubscribedDomains?': type(DomainDeliverabilityTrackingOptionsSchema).and(
    type('unknown').describe(
      'An array of objects, one for each verified domain that you use to send email and currently has an active Deliverability dashboard subscription that isn’t scheduled to expire at the end of the current calendar month.',
    ),
  ),
  'PendingExpirationSubscribedDomains?': type(DomainDeliverabilityTrackingOptionsSchema).and(
    type('unknown').describe(
      "An array of objects, one for each verified domain that you use to send email and currently has an active Deliverability dashboard subscription that's scheduled to expire at the end of the current calendar month.",
    ),
  ),
})
  .describe(
    'An object that shows the status of the Deliverability dashboard for your Amazon Pinpoint account.',
  )
  .configure({ ref: 'GetDeliverabilityDashboardOptionsResponse' })

export type GetDeliverabilityDashboardOptionsResponse =
  typeof GetDeliverabilityDashboardOptionsResponseSchema.infer

export const ReportNameSchema = type('string')
  .describe('A name that helps you identify a report generated by the Deliverability dashboard.')
  .configure({ ref: 'ReportName' })

export type ReportName = typeof ReportNameSchema.infer

export const DeliverabilityTestSubjectSchema = type('string')
  .describe(
    'The subject line for an email that you submitted in a predictive inbox placement test.',
  )
  .configure({ ref: 'DeliverabilityTestSubject' })

export type DeliverabilityTestSubject = typeof DeliverabilityTestSubjectSchema.infer

export const EmailAddressSchema = type('string').configure({ ref: 'EmailAddress' })

export type EmailAddress = typeof EmailAddressSchema.infer

export const DeliverabilityTestReportSchema = type({
  'ReportId?': type(ReportIdSchema).and(
    type('unknown').describe(
      'A unique string that identifies the predictive inbox placement test.',
    ),
  ),
  'ReportName?': type(ReportNameSchema).and(
    type('unknown').describe(
      'A name that helps you identify a predictive inbox placement test report.',
    ),
  ),
  'Subject?': type(DeliverabilityTestSubjectSchema).and(
    type('unknown').describe(
      'The subject line for an email that you submitted in a predictive inbox placement test.',
    ),
  ),
  'FromEmailAddress?': type(EmailAddressSchema).and(
    type('unknown').describe(
      'The sender address that you specified for the predictive inbox placement test.',
    ),
  ),
  'CreateDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time when the predictive inbox placement test was created, in Unix time format.',
    ),
  ),
  'DeliverabilityTestStatus?': type(DeliverabilityTestStatusSchema).and(
    type('unknown').describe(
      'The status of the predictive inbox placement test. If the status is <code>IN_PROGRESS</code>, then the predictive inbox placement test is currently running. Predictive inbox placement tests are usually complete within 24 hours of creating the test. If the status is <code>COMPLETE</code>, then the test is finished, and you can use the <code>GetDeliverabilityTestReport</code> to view the results of the test.',
    ),
  ),
})
  .describe('An object that contains metadata related to a predictive inbox placement test.')
  .configure({ ref: 'DeliverabilityTestReport' })

export type DeliverabilityTestReport = typeof DeliverabilityTestReportSchema.infer

export const PercentageSchema = type('number')
  .describe('An object that contains information about inbox placement percentages.')
  .configure({ ref: 'Percentage' })

export type Percentage = typeof PercentageSchema.infer

export const PlacementStatisticsSchema = type({
  'InboxPercentage?': type(PercentageSchema).and(
    type('unknown').describe(
      "The percentage of emails that arrived in recipients' inboxes during the predictive inbox placement test.",
    ),
  ),
  'SpamPercentage?': type(PercentageSchema).and(
    type('unknown').describe(
      "The percentage of emails that arrived in recipients' spam or junk mail folders during the predictive inbox placement test.",
    ),
  ),
  'MissingPercentage?': type(PercentageSchema).and(
    type('unknown').describe(
      "The percentage of emails that didn't arrive in recipients' inboxes at all during the predictive inbox placement test.",
    ),
  ),
  'SpfPercentage?': type(PercentageSchema).and(
    type('unknown').describe(
      'The percentage of emails that were authenticated by using Sender Policy Framework (SPF) during the predictive inbox placement test.',
    ),
  ),
  'DkimPercentage?': type(PercentageSchema).and(
    type('unknown').describe(
      'The percentage of emails that were authenticated by using DomainKeys Identified Mail (DKIM) during the predictive inbox placement test.',
    ),
  ),
})
  .describe('An object that contains inbox placement data for an email provider.')
  .configure({ ref: 'PlacementStatistics' })

export type PlacementStatistics = typeof PlacementStatisticsSchema.infer

export const IspPlacementSchema = type({
  'IspName?': type(IspNameSchema).and(
    type('unknown').describe(
      'The name of the email provider that the inbox placement data applies to.',
    ),
  ),
  'PlacementStatistics?': type(PlacementStatisticsSchema).and(
    type('unknown').describe(
      'An object that contains inbox placement metrics for a specific email provider.',
    ),
  ),
})
  .describe(
    'An object that describes how email sent during the predictive inbox placement test was handled by a certain email provider.',
  )
  .configure({ ref: 'IspPlacement' })

export type IspPlacement = typeof IspPlacementSchema.infer

export const IspPlacementsSchema = type(IspPlacementSchema)
  .array()
  .configure({ ref: 'IspPlacements' })

export type IspPlacements = typeof IspPlacementsSchema.infer

export const MessageContentSchema = type('string')
  .describe('The body of an email message.')
  .configure({ ref: 'MessageContent' })

export type MessageContent = typeof MessageContentSchema.infer

export const GetDeliverabilityTestReportResponseSchema = type({
  DeliverabilityTestReport: type(DeliverabilityTestReportSchema).and(
    type('unknown').describe(
      'An object that contains the results of the predictive inbox placement test.',
    ),
  ),
  OverallPlacement: type(PlacementStatisticsSchema).and(
    type('unknown').describe(
      "An object that specifies how many test messages that were sent during the predictive inbox placement test were delivered to recipients' inboxes, how many were sent to recipients' spam folders, and how many weren't delivered.",
    ),
  ),
  IspPlacements: type(IspPlacementsSchema).and(
    type('unknown').describe(
      'An object that describes how the test email was handled by several email providers, including Gmail, Hotmail, Yahoo, AOL, and others.',
    ),
  ),
  'Message?': type(MessageContentSchema).and(
    type('unknown').describe(
      'An object that contains the message that you sent when you performed this predictive inbox placement test.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'An array of objects that define the tags (keys and values) that are associated with the predictive inbox placement test.',
    ),
  ),
})
  .describe('The results of the predictive inbox placement test.')
  .configure({ ref: 'GetDeliverabilityTestReportResponse' })

export type GetDeliverabilityTestReportResponse =
  typeof GetDeliverabilityTestReportResponseSchema.infer

export const CampaignIdSchema = type('string').configure({ ref: 'CampaignId' })

export type CampaignId = typeof CampaignIdSchema.infer

export const ImageUrlSchema = type('string').configure({ ref: 'ImageUrl' })

export type ImageUrl = typeof ImageUrlSchema.infer

export const SubjectSchema = type('string').configure({ ref: 'Subject' })

export type Subject = typeof SubjectSchema.infer

export const IdentitySchema = type('string').configure({ ref: 'Identity' })

export type Identity = typeof IdentitySchema.infer

export const IpListSchema = type(IpSchema).array().configure({ ref: 'IpList' })

export type IpList = typeof IpListSchema.infer

export const VolumeSchema = type('number.integer')
  .describe('An object that contains information about inbox placement volume.')
  .configure({ ref: 'Volume' })

export type Volume = typeof VolumeSchema.infer

export const EspSchema = type('string').configure({ ref: 'Esp' })

export type Esp = typeof EspSchema.infer

export const EspsSchema = type(EspSchema).array().configure({ ref: 'Esps' })

export type Esps = typeof EspsSchema.infer

export const DomainDeliverabilityCampaignSchema = type({
  'CampaignId?': type(CampaignIdSchema).and(
    type('unknown').describe(
      'The unique identifier for the campaign. Amazon Pinpoint automatically generates and assigns this identifier to a campaign. This value is not the same as the campaign identifier that Amazon Pinpoint assigns to campaigns that you create and manage by using the Amazon Pinpoint API or the Amazon Pinpoint console.',
    ),
  ),
  'ImageUrl?': type(ImageUrlSchema).and(
    type('unknown').describe(
      'The URL of an image that contains a snapshot of the email message that was sent.',
    ),
  ),
  'Subject?': type(SubjectSchema).and(
    type('unknown').describe('The subject line, or title, of the email message.'),
  ),
  'FromAddress?': type(IdentitySchema).and(
    type('unknown').describe('The verified email address that the email message was sent from.'),
  ),
  'SendingIps?': type(IpListSchema).and(
    type('unknown').describe('The IP addresses that were used to send the email message.'),
  ),
  'FirstSeenDateTime?': type(TimestampSchema).and(
    type('unknown').describe(
      "The first time, in Unix time format, when the email message was delivered to any recipient's inbox. This value can help you determine how long it took for a campaign to deliver an email message.",
    ),
  ),
  'LastSeenDateTime?': type(TimestampSchema).and(
    type('unknown').describe(
      "The last time, in Unix time format, when the email message was delivered to any recipient's inbox. This value can help you determine how long it took for a campaign to deliver an email message.",
    ),
  ),
  'InboxCount?': type(VolumeSchema).and(
    type('unknown').describe(
      'The number of email messages that were delivered to recipients’ inboxes.',
    ),
  ),
  'SpamCount?': type(VolumeSchema).and(
    type('unknown').describe(
      "The number of email messages that were delivered to recipients' spam or junk mail folders.",
    ),
  ),
  'ReadRate?': type(PercentageSchema).and(
    type('unknown').describe(
      'The percentage of email messages that were opened by recipients. Due to technical limitations, this value only includes recipients who opened the message by using an email client that supports images.',
    ),
  ),
  'DeleteRate?': type(PercentageSchema).and(
    type('unknown').describe(
      'The percentage of email messages that were deleted by recipients, without being opened first. Due to technical limitations, this value only includes recipients who opened the message by using an email client that supports images.',
    ),
  ),
  'ReadDeleteRate?': type(PercentageSchema).and(
    type('unknown').describe(
      'The percentage of email messages that were opened and then deleted by recipients. Due to technical limitations, this value only includes recipients who opened the message by using an email client that supports images.',
    ),
  ),
  'ProjectedVolume?': type(VolumeSchema).and(
    type('unknown').describe(
      'The projected number of recipients that the email message was sent to.',
    ),
  ),
  'Esps?': type(EspsSchema).and(
    type('unknown').describe('The major email providers who handled the email message.'),
  ),
})
  .describe(
    'An object that contains the deliverability data for a specific campaign. This data is available for a campaign only if the campaign sent email by using a domain that the Deliverability dashboard is enabled for (<code>PutDeliverabilityDashboardOption</code> operation).',
  )
  .configure({ ref: 'DomainDeliverabilityCampaign' })

export type DomainDeliverabilityCampaign = typeof DomainDeliverabilityCampaignSchema.infer

export const GetDomainDeliverabilityCampaignResponseSchema = type({
  DomainDeliverabilityCampaign: type(DomainDeliverabilityCampaignSchema).and(
    type('unknown').describe('An object that contains the deliverability data for the campaign.'),
  ),
})
  .describe(
    'An object that contains all the deliverability data for a specific campaign. This data is available for a campaign only if the campaign sent email by using a domain that the Deliverability dashboard is enabled for (<code>PutDeliverabilityDashboardOption</code> operation).',
  )
  .configure({ ref: 'GetDomainDeliverabilityCampaignResponse' })

export type GetDomainDeliverabilityCampaignResponse =
  typeof GetDomainDeliverabilityCampaignResponseSchema.infer

export const VolumeStatisticsSchema = type({
  'InboxRawCount?': type(VolumeSchema).and(
    type('unknown').describe("The total number of emails that arrived in recipients' inboxes."),
  ),
  'SpamRawCount?': type(VolumeSchema).and(
    type('unknown').describe(
      "The total number of emails that arrived in recipients' spam or junk mail folders.",
    ),
  ),
  'ProjectedInbox?': type(VolumeSchema).and(
    type('unknown').describe(
      "An estimate of the percentage of emails sent from the current domain that will arrive in recipients' inboxes.",
    ),
  ),
  'ProjectedSpam?': type(VolumeSchema).and(
    type('unknown').describe(
      "An estimate of the percentage of emails sent from the current domain that will arrive in recipients' spam or junk mail folders.",
    ),
  ),
})
  .describe(
    'An object that contains information about the amount of email that was delivered to recipients.',
  )
  .configure({ ref: 'VolumeStatistics' })

export type VolumeStatistics = typeof VolumeStatisticsSchema.infer

export const DomainIspPlacementSchema = type({
  'IspName?': type(IspNameSchema).and(
    type('unknown').describe(
      'The name of the email provider that the inbox placement data applies to.',
    ),
  ),
  'InboxRawCount?': type(VolumeSchema).and(
    type('unknown').describe(
      "The total number of messages that were sent from the selected domain to the specified email provider that arrived in recipients' inboxes.",
    ),
  ),
  'SpamRawCount?': type(VolumeSchema).and(
    type('unknown').describe(
      "The total number of messages that were sent from the selected domain to the specified email provider that arrived in recipients' spam or junk mail folders.",
    ),
  ),
  'InboxPercentage?': type(PercentageSchema).and(
    type('unknown').describe(
      "The percentage of messages that were sent from the selected domain to the specified email provider that arrived in recipients' inboxes.",
    ),
  ),
  'SpamPercentage?': type(PercentageSchema).and(
    type('unknown').describe(
      "The percentage of messages that were sent from the selected domain to the specified email provider that arrived in recipients' spam or junk mail folders.",
    ),
  ),
})
  .describe(
    'An object that contains inbox placement data for email sent from one of your email domains to a specific email provider.',
  )
  .configure({ ref: 'DomainIspPlacement' })

export type DomainIspPlacement = typeof DomainIspPlacementSchema.infer

export const DomainIspPlacementsSchema = type(DomainIspPlacementSchema)
  .array()
  .configure({ ref: 'DomainIspPlacements' })

export type DomainIspPlacements = typeof DomainIspPlacementsSchema.infer

export const OverallVolumeSchema = type({
  'VolumeStatistics?': type(VolumeStatisticsSchema).and(
    type('unknown').describe(
      "An object that contains information about the numbers of messages that arrived in recipients' inboxes and junk mail folders.",
    ),
  ),
  'ReadRatePercent?': type(PercentageSchema).and(
    type('unknown').describe(
      'The percentage of emails that were sent from the domain that were read by their recipients.',
    ),
  ),
  'DomainIspPlacements?': type(DomainIspPlacementsSchema).and(
    type('unknown').describe(
      'An object that contains inbox and junk mail placement metrics for individual email providers.',
    ),
  ),
})
  .describe(
    'An object that contains information about email that was sent from the selected domain.',
  )
  .configure({ ref: 'OverallVolume' })

export type OverallVolume = typeof OverallVolumeSchema.infer

export const DailyVolumeSchema = type({
  'StartDate?': type(TimestampSchema).and(
    type('unknown').describe('The date that the DailyVolume metrics apply to, in Unix time.'),
  ),
  'VolumeStatistics?': type(VolumeStatisticsSchema).and(
    type('unknown').describe(
      'An object that contains inbox placement metrics for a specific day in the analysis period.',
    ),
  ),
  'DomainIspPlacements?': type(DomainIspPlacementsSchema).and(
    type('unknown').describe(
      "An object that contains inbox placement metrics for a specified day in the analysis period, broken out by the recipient's email provider.",
    ),
  ),
})
  .describe(
    'An object that contains information about the volume of email sent on each day of the analysis period.',
  )
  .configure({ ref: 'DailyVolume' })

export type DailyVolume = typeof DailyVolumeSchema.infer

export const DailyVolumesSchema = type(DailyVolumeSchema).array().configure({ ref: 'DailyVolumes' })

export type DailyVolumes = typeof DailyVolumesSchema.infer

export const GetDomainStatisticsReportResponseSchema = type({
  OverallVolume: type(OverallVolumeSchema).and(
    type('unknown').describe(
      'An object that contains deliverability metrics for the domain that you specified. The data in this object is a summary of all of the data that was collected from the <code>StartDate</code> to the <code>EndDate</code>.',
    ),
  ),
  DailyVolumes: type(DailyVolumesSchema).and(
    type('unknown').describe(
      'An object that contains deliverability metrics for the domain that you specified. This object contains data for each day, starting on the <code>StartDate</code> and ending on the <code>EndDate</code>.',
    ),
  ),
})
  .describe('An object that includes statistics that are related to the domain that you specified.')
  .configure({ ref: 'GetDomainStatisticsReportResponse' })

export type GetDomainStatisticsReportResponse = typeof GetDomainStatisticsReportResponseSchema.infer

export const MailFromDomainNameSchema = type('string')
  .describe('The domain that you want to use as a MAIL FROM domain.')
  .configure({ ref: 'MailFromDomainName' })

export type MailFromDomainName = typeof MailFromDomainNameSchema.infer

export const MailFromDomainStatusSchema = type(
  "'PENDING' | 'SUCCESS' | 'FAILED' | 'TEMPORARY_FAILURE'",
)
  .describe(
    "<p>The status of the MAIL FROM domain. This status can have the following values:</p> <ul> <li> <p> <code>PENDING</code> – Amazon Pinpoint hasn't started searching for the MX record yet.</p> </li> <li> <p> <code>SUCCESS</code> – Amazon Pinpoint detected the required MX record for the MAIL FROM domain.</p> </li> <li> <p> <code>FAILED</code> – Amazon Pinpoint can't find the required MX record, or the record no longer exists.</p> </li> <li> <p> <code>TEMPORARY_FAILURE</code> – A temporary issue occurred, which prevented Amazon Pinpoint from determining the status of the MAIL FROM domain.</p> </li> </ul>",
  )
  .configure({ ref: 'MailFromDomainStatus' })

export type MailFromDomainStatus = typeof MailFromDomainStatusSchema.infer

export const BehaviorOnMxFailureSchema = type("'USE_DEFAULT_VALUE' | 'REJECT_MESSAGE'")
  .describe(
    "<p>The action that you want Amazon Pinpoint to take if it can't read the required MX record for a custom MAIL FROM domain. When you set this value to <code>UseDefaultValue</code>, Amazon Pinpoint uses <i>amazonses.com</i> as the MAIL FROM domain. When you set this value to <code>RejectMessage</code>, Amazon Pinpoint returns a <code>MailFromDomainNotVerified</code> error, and doesn't attempt to deliver the email.</p> <p>These behaviors are taken when the custom MAIL FROM domain configuration is in the <code>Pending</code>, <code>Failed</code>, and <code>TemporaryFailure</code> states.</p>",
  )
  .configure({ ref: 'BehaviorOnMxFailure' })

export type BehaviorOnMxFailure = typeof BehaviorOnMxFailureSchema.infer

export const MailFromAttributesSchema = type({
  MailFromDomain: type(MailFromDomainNameSchema).and(
    type('unknown').describe(
      'The name of a domain that an email identity uses as a custom MAIL FROM domain.',
    ),
  ),
  MailFromDomainStatus: type(MailFromDomainStatusSchema).and(
    type('unknown').describe(
      "<p>The status of the MAIL FROM domain. This status can have the following values:</p> <ul> <li> <p> <code>PENDING</code> – Amazon Pinpoint hasn't started searching for the MX record yet.</p> </li> <li> <p> <code>SUCCESS</code> – Amazon Pinpoint detected the required MX record for the MAIL FROM domain.</p> </li> <li> <p> <code>FAILED</code> – Amazon Pinpoint can't find the required MX record, or the record no longer exists.</p> </li> <li> <p> <code>TEMPORARY_FAILURE</code> – A temporary issue occurred, which prevented Amazon Pinpoint from determining the status of the MAIL FROM domain.</p> </li> </ul>",
    ),
  ),
  BehaviorOnMxFailure: type(BehaviorOnMxFailureSchema).and(
    type('unknown').describe(
      "<p>The action that Amazon Pinpoint to takes if it can't read the required MX record for a custom MAIL FROM domain. When you set this value to <code>UseDefaultValue</code>, Amazon Pinpoint uses <i>amazonses.com</i> as the MAIL FROM domain. When you set this value to <code>RejectMessage</code>, Amazon Pinpoint returns a <code>MailFromDomainNotVerified</code> error, and doesn't attempt to deliver the email.</p> <p>These behaviors are taken when the custom MAIL FROM domain configuration is in the <code>Pending</code>, <code>Failed</code>, and <code>TemporaryFailure</code> states.</p>",
    ),
  ),
})
  .describe('A list of attributes that are associated with a MAIL FROM domain.')
  .configure({ ref: 'MailFromAttributes' })

export type MailFromAttributes = typeof MailFromAttributesSchema.infer

export const GetEmailIdentityResponseSchema = type({
  'IdentityType?': type(IdentityTypeSchema).and(
    type('unknown').describe('The email identity type.'),
  ),
  'FeedbackForwardingStatus?': type(EnabledSchema).and(
    type('unknown').describe(
      "<p>The feedback forwarding configuration for the identity.</p> <p>If the value is <code>true</code>, Amazon Pinpoint sends you email notifications when bounce or complaint events occur. Amazon Pinpoint sends this notification to the address that you specified in the Return-Path header of the original email.</p> <p>When you set this value to <code>false</code>, Amazon Pinpoint sends notifications through other mechanisms, such as by notifying an Amazon SNS topic or another event destination. You're required to have a method of tracking bounces and complaints. If you haven't set up another mechanism for receiving bounce or complaint notifications, Amazon Pinpoint sends an email notification when these events occur (even if this setting is disabled).</p>",
    ),
  ),
  'VerifiedForSendingStatus?': type(EnabledSchema).and(
    type('unknown').describe(
      'Specifies whether or not the identity is verified. In Amazon Pinpoint, you can only send email from verified email addresses or domains. For more information about verifying identities, see the <a href="https://docs.aws.amazon.com/pinpoint/latest/userguide/channels-email-manage-verify.html">Amazon Pinpoint User Guide</a>.',
    ),
  ),
  'DkimAttributes?': type(DkimAttributesSchema).and(
    type('unknown').describe(
      'An object that contains information about the DKIM attributes for the identity. This object includes the tokens that you use to create the CNAME records that are required to complete the DKIM verification process.',
    ),
  ),
  'MailFromAttributes?': type(MailFromAttributesSchema).and(
    type('unknown').describe(
      'An object that contains information about the Mail-From attributes for the email identity.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'An array of objects that define the tags (keys and values) that are associated with the email identity.',
    ),
  ),
})
  .describe('Details about an email identity.')
  .configure({ ref: 'GetEmailIdentityResponse' })

export type GetEmailIdentityResponse = typeof GetEmailIdentityResponseSchema.infer

export const ConfigurationSetNameListSchema = type(ConfigurationSetNameSchema)
  .array()
  .configure({ ref: 'ConfigurationSetNameList' })

export type ConfigurationSetNameList = typeof ConfigurationSetNameListSchema.infer

export const ListConfigurationSetsResponseSchema = type({
  'ConfigurationSets?': type(ConfigurationSetNameListSchema).and(
    type('unknown').describe(
      'An array that contains all of the configuration sets in your Amazon Pinpoint account in the current AWS Region.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates that there are additional configuration sets to list. To view additional configuration sets, issue another request to <code>ListConfigurationSets</code>, and pass this token in the <code>NextToken</code> parameter.',
    ),
  ),
})
  .describe(
    'A list of configuration sets in your Amazon Pinpoint account in the current AWS Region.',
  )
  .configure({ ref: 'ListConfigurationSetsResponse' })

export type ListConfigurationSetsResponse = typeof ListConfigurationSetsResponseSchema.infer

export const ListOfDedicatedIpPoolsSchema = type(PoolNameSchema)
  .array()
  .describe('A list of dedicated IP pools that are associated with your Amazon Pinpoint account.')
  .configure({ ref: 'ListOfDedicatedIpPools' })

export type ListOfDedicatedIpPools = typeof ListOfDedicatedIpPoolsSchema.infer

export const ListDedicatedIpPoolsResponseSchema = type({
  'DedicatedIpPools?': type(ListOfDedicatedIpPoolsSchema).and(
    type('unknown').describe(
      'A list of all of the dedicated IP pools that are associated with your Amazon Pinpoint account.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates that there are additional IP pools to list. To view additional IP pools, issue another request to <code>ListDedicatedIpPools</code>, passing this token in the <code>NextToken</code> parameter.',
    ),
  ),
})
  .describe('A list of dedicated IP pools.')
  .configure({ ref: 'ListDedicatedIpPoolsResponse' })

export type ListDedicatedIpPoolsResponse = typeof ListDedicatedIpPoolsResponseSchema.infer

export const DeliverabilityTestReportsSchema = type(DeliverabilityTestReportSchema)
  .array()
  .configure({ ref: 'DeliverabilityTestReports' })

export type DeliverabilityTestReports = typeof DeliverabilityTestReportsSchema.infer

export const ListDeliverabilityTestReportsResponseSchema = type({
  DeliverabilityTestReports: type(DeliverabilityTestReportsSchema).and(
    type('unknown').describe(
      "An object that contains a lists of predictive inbox placement tests that you've performed.",
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates that there are additional predictive inbox placement tests to list. To view additional predictive inbox placement tests, issue another request to <code>ListDeliverabilityTestReports</code>, and pass this token in the <code>NextToken</code> parameter.',
    ),
  ),
})
  .describe(
    'A list of the predictive inbox placement test reports that are available for your account, regardless of whether or not those tests are complete.',
  )
  .configure({ ref: 'ListDeliverabilityTestReportsResponse' })

export type ListDeliverabilityTestReportsResponse =
  typeof ListDeliverabilityTestReportsResponseSchema.infer

export const DomainDeliverabilityCampaignListSchema = type(DomainDeliverabilityCampaignSchema)
  .array()
  .describe('<p/>')
  .configure({ ref: 'DomainDeliverabilityCampaignList' })

export type DomainDeliverabilityCampaignList = typeof DomainDeliverabilityCampaignListSchema.infer

export const ListDomainDeliverabilityCampaignsResponseSchema = type({
  DomainDeliverabilityCampaigns: type(DomainDeliverabilityCampaignListSchema).and(
    type('unknown').describe(
      'An array of responses, one for each campaign that used the domain to send email during the specified time range.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that’s returned from a previous call to the <code>ListDomainDeliverabilityCampaigns</code> operation. This token indicates the position of the campaign in the list of campaigns.',
    ),
  ),
})
  .describe(
    'An array of objects that provide deliverability data for all the campaigns that used a specific domain to send email during a specified time range. This data is available for a domain only if you enabled the Deliverability dashboard (<code>PutDeliverabilityDashboardOption</code> operation) for the domain.',
  )
  .configure({ ref: 'ListDomainDeliverabilityCampaignsResponse' })

export type ListDomainDeliverabilityCampaignsResponse =
  typeof ListDomainDeliverabilityCampaignsResponseSchema.infer

export const IdentityInfoSchema = type({
  'IdentityType?': type(IdentityTypeSchema).and(
    type('unknown').describe(
      '<p>The email identity type. The identity type can be one of the following:</p> <ul> <li> <p> <code>EMAIL_ADDRESS</code> – The identity is an email address.</p> </li> <li> <p> <code>DOMAIN</code> – The identity is a domain.</p> </li> <li> <p> <code>MANAGED_DOMAIN</code> – The identity is a domain that is managed by AWS.</p> </li> </ul>',
    ),
  ),
  'IdentityName?': type(IdentitySchema).and(
    type('unknown').describe('The address or domain of the identity.'),
  ),
  'SendingEnabled?': type(EnabledSchema).and(
    type('unknown').describe(
      '<p>Indicates whether or not you can send email from the identity.</p> <p>In Amazon Pinpoint, an identity is an email address or domain that you send email from. Before you can send email from an identity, you have to demostrate that you own the identity, and that you authorize Amazon Pinpoint to send email from that identity.</p>',
    ),
  ),
})
  .describe('Information about an email identity.')
  .configure({ ref: 'IdentityInfo' })

export type IdentityInfo = typeof IdentityInfoSchema.infer

export const IdentityInfoListSchema = type(IdentityInfoSchema)
  .array()
  .configure({ ref: 'IdentityInfoList' })

export type IdentityInfoList = typeof IdentityInfoListSchema.infer

export const ListEmailIdentitiesResponseSchema = type({
  'EmailIdentities?': type(IdentityInfoListSchema).and(
    type('unknown').describe(
      'An array that includes all of the identities associated with your Amazon Pinpoint account.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates that there are additional configuration sets to list. To view additional configuration sets, issue another request to <code>ListEmailIdentities</code>, and pass this token in the <code>NextToken</code> parameter.',
    ),
  ),
})
  .describe(
    "A list of all of the identities that you've attempted to verify for use with Amazon Pinpoint, regardless of whether or not those identities were successfully verified.",
  )
  .configure({ ref: 'ListEmailIdentitiesResponse' })

export type ListEmailIdentitiesResponse = typeof ListEmailIdentitiesResponseSchema.infer

export const ListTagsForResourceResponseSchema = type({
  Tags: type(TagListSchema).and(
    type('unknown').describe(
      'An array that lists all the tags that are associated with the resource. Each tag consists of a required tag key (<code>Key</code>) and an associated tag value (<code>Value</code>)',
    ),
  ),
}).configure({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const PutAccountDedicatedIpWarmupAttributesResponseSchema = type({})
  .describe(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  )
  .configure({ ref: 'PutAccountDedicatedIpWarmupAttributesResponse' })

export type PutAccountDedicatedIpWarmupAttributesResponse =
  typeof PutAccountDedicatedIpWarmupAttributesResponseSchema.infer

export const PutAccountSendingAttributesResponseSchema = type({})
  .describe(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  )
  .configure({ ref: 'PutAccountSendingAttributesResponse' })

export type PutAccountSendingAttributesResponse =
  typeof PutAccountSendingAttributesResponseSchema.infer

export const PutConfigurationSetDeliveryOptionsResponseSchema = type({})
  .describe(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  )
  .configure({ ref: 'PutConfigurationSetDeliveryOptionsResponse' })

export type PutConfigurationSetDeliveryOptionsResponse =
  typeof PutConfigurationSetDeliveryOptionsResponseSchema.infer

export const PutConfigurationSetReputationOptionsResponseSchema = type({})
  .describe(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  )
  .configure({ ref: 'PutConfigurationSetReputationOptionsResponse' })

export type PutConfigurationSetReputationOptionsResponse =
  typeof PutConfigurationSetReputationOptionsResponseSchema.infer

export const PutConfigurationSetSendingOptionsResponseSchema = type({})
  .describe(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  )
  .configure({ ref: 'PutConfigurationSetSendingOptionsResponse' })

export type PutConfigurationSetSendingOptionsResponse =
  typeof PutConfigurationSetSendingOptionsResponseSchema.infer

export const PutConfigurationSetTrackingOptionsResponseSchema = type({})
  .describe(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  )
  .configure({ ref: 'PutConfigurationSetTrackingOptionsResponse' })

export type PutConfigurationSetTrackingOptionsResponse =
  typeof PutConfigurationSetTrackingOptionsResponseSchema.infer

export const PutDedicatedIpInPoolResponseSchema = type({})
  .describe(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  )
  .configure({ ref: 'PutDedicatedIpInPoolResponse' })

export type PutDedicatedIpInPoolResponse = typeof PutDedicatedIpInPoolResponseSchema.infer

export const PutDedicatedIpWarmupAttributesResponseSchema = type({})
  .describe(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  )
  .configure({ ref: 'PutDedicatedIpWarmupAttributesResponse' })

export type PutDedicatedIpWarmupAttributesResponse =
  typeof PutDedicatedIpWarmupAttributesResponseSchema.infer

export const PutDeliverabilityDashboardOptionResponseSchema = type({})
  .describe(
    'A response that indicates whether the Deliverability dashboard is enabled for your Amazon Pinpoint account.',
  )
  .configure({ ref: 'PutDeliverabilityDashboardOptionResponse' })

export type PutDeliverabilityDashboardOptionResponse =
  typeof PutDeliverabilityDashboardOptionResponseSchema.infer

export const PutEmailIdentityDkimAttributesResponseSchema = type({})
  .describe(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  )
  .configure({ ref: 'PutEmailIdentityDkimAttributesResponse' })

export type PutEmailIdentityDkimAttributesResponse =
  typeof PutEmailIdentityDkimAttributesResponseSchema.infer

export const PutEmailIdentityFeedbackAttributesResponseSchema = type({})
  .describe(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  )
  .configure({ ref: 'PutEmailIdentityFeedbackAttributesResponse' })

export type PutEmailIdentityFeedbackAttributesResponse =
  typeof PutEmailIdentityFeedbackAttributesResponseSchema.infer

export const PutEmailIdentityMailFromAttributesResponseSchema = type({})
  .describe(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  )
  .configure({ ref: 'PutEmailIdentityMailFromAttributesResponse' })

export type PutEmailIdentityMailFromAttributesResponse =
  typeof PutEmailIdentityMailFromAttributesResponseSchema.infer

export const OutboundMessageIdSchema = type('string').configure({ ref: 'OutboundMessageId' })

export type OutboundMessageId = typeof OutboundMessageIdSchema.infer

export const SendEmailResponseSchema = type({
  'MessageId?': type(OutboundMessageIdSchema).and(
    type('unknown').describe(
      "<p>A unique identifier for the message that is generated when Amazon Pinpoint accepts the message.</p> <note> <p>It is possible for Amazon Pinpoint to accept a message without sending it. This can happen when the message you're trying to send has an attachment doesn't pass a virus check, or when you send a templated email that contains invalid personalization content, for example.</p> </note>",
    ),
  ),
})
  .describe(
    'A unique message ID that you receive when Amazon Pinpoint accepts an email for sending.',
  )
  .configure({ ref: 'SendEmailResponse' })

export type SendEmailResponse = typeof SendEmailResponseSchema.infer

export const EmailAddressListSchema = type(EmailAddressSchema)
  .array()
  .configure({ ref: 'EmailAddressList' })

export type EmailAddressList = typeof EmailAddressListSchema.infer

export const MessageTagNameSchema = type('string')
  .describe(
    '<p>The name of the message tag. The message tag name has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>',
  )
  .configure({ ref: 'MessageTagName' })

export type MessageTagName = typeof MessageTagNameSchema.infer

export const MessageTagValueSchema = type('string')
  .describe(
    '<p>The value of the message tag. The message tag value has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>',
  )
  .configure({ ref: 'MessageTagValue' })

export type MessageTagValue = typeof MessageTagValueSchema.infer

export const MessageTagSchema = type({
  Name: type(MessageTagNameSchema).and(
    type('unknown').describe(
      '<p>The name of the message tag. The message tag name has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>',
    ),
  ),
  Value: type(MessageTagValueSchema).and(
    type('unknown').describe(
      '<p>The value of the message tag. The message tag value has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>',
    ),
  ),
})
  .describe(
    'Contains the name and value of a tag that you apply to an email. You can use message tags when you publish email sending events. ',
  )
  .configure({ ref: 'MessageTag' })

export type MessageTag = typeof MessageTagSchema.infer

export const TagResourceResponseSchema = type({}).configure({ ref: 'TagResourceResponse' })

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({}).configure({ ref: 'UntagResourceResponse' })

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const UpdateConfigurationSetEventDestinationResponseSchema = type({})
  .describe(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  )
  .configure({ ref: 'UpdateConfigurationSetEventDestinationResponse' })

export type UpdateConfigurationSetEventDestinationResponse =
  typeof UpdateConfigurationSetEventDestinationResponseSchema.infer

export const BlacklistItemNamesSchema = type(BlacklistItemNameSchema)
  .array()
  .configure({ ref: 'BlacklistItemNames' })

export type BlacklistItemNames = typeof BlacklistItemNamesSchema.infer

export const EventDestinationDefinitionSchema = type({
  'Enabled?': type(EnabledSchema).and(
    type('unknown').describe(
      "<p>If <code>true</code>, the event destination is enabled. When the event destination is enabled, the specified event types are sent to the destinations in this <code>EventDestinationDefinition</code>.</p> <p>If <code>false</code>, the event destination is disabled. When the event destination is disabled, events aren't sent to the specified destinations.</p>",
    ),
  ),
  'MatchingEventTypes?': type(EventTypesSchema).and(
    type('unknown').describe(
      'An array that specifies which events Amazon Pinpoint should send to the destinations in this <code>EventDestinationDefinition</code>.',
    ),
  ),
  'KinesisFirehoseDestination?': type(KinesisFirehoseDestinationSchema).and(
    type('unknown').describe(
      'An object that defines an Amazon Kinesis Data Firehose destination for email events. You can use Amazon Kinesis Data Firehose to stream data to other services, such as Amazon S3 and Amazon Redshift.',
    ),
  ),
  'CloudWatchDestination?': type(CloudWatchDestinationSchema).and(
    type('unknown').describe(
      'An object that defines an Amazon CloudWatch destination for email events. You can use Amazon CloudWatch to monitor and gain insights on your email sending metrics.',
    ),
  ),
  'SnsDestination?': type(SnsDestinationSchema).and(
    type('unknown').describe(
      'An object that defines an Amazon SNS destination for email events. You can use Amazon SNS to send notification when certain email events occur.',
    ),
  ),
  'PinpointDestination?': type(PinpointDestinationSchema).and(
    type('unknown').describe(
      'An object that defines a Amazon Pinpoint destination for email events. You can use Amazon Pinpoint events to create attributes in Amazon Pinpoint projects. You can use these attributes to create segments for your campaigns.',
    ),
  ),
})
  .describe(
    'An object that defines the event destination. Specifically, it defines which services receive events from emails sent using the configuration set that the event destination is associated with. Also defines the types of events that are sent to the event destination.',
  )
  .configure({ ref: 'EventDestinationDefinition' })

export type EventDestinationDefinition = typeof EventDestinationDefinitionSchema.infer

export const CreateConfigurationSetEventDestinationRequestSchema = type({
  EventDestinationName: type(EventDestinationNameSchema).and(
    type('unknown').describe(
      'A name that identifies the event destination within the configuration set.',
    ),
  ),
  EventDestination: type(EventDestinationDefinitionSchema).and(
    type('unknown').describe('An object that defines the event destination.'),
  ),
})
  .describe('A request to add an event destination to a configuration set.')
  .configure({ ref: 'CreateConfigurationSetEventDestinationRequest' })

export type CreateConfigurationSetEventDestinationRequest =
  typeof CreateConfigurationSetEventDestinationRequestSchema.infer

export const CreateConfigurationSetRequestSchema = type({
  ConfigurationSetName: type(ConfigurationSetNameSchema).and(
    type('unknown').describe('The name of the configuration set.'),
  ),
  'TrackingOptions?': type(TrackingOptionsSchema).and(
    type('unknown').describe(
      'An object that defines the open and click tracking options for emails that you send using the configuration set.',
    ),
  ),
  'DeliveryOptions?': type(DeliveryOptionsSchema).and(
    type('unknown').describe(
      'An object that defines the dedicated IP pool that is used to send emails that you send using the configuration set.',
    ),
  ),
  'ReputationOptions?': type(ReputationOptionsSchema).and(
    type('unknown').describe(
      'An object that defines whether or not Amazon Pinpoint collects reputation metrics for the emails that you send that use the configuration set.',
    ),
  ),
  'SendingOptions?': type(SendingOptionsSchema).and(
    type('unknown').describe(
      'An object that defines whether or not Amazon Pinpoint can send email that you send using the configuration set.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'An array of objects that define the tags (keys and values) that you want to associate with the configuration set.',
    ),
  ),
})
  .describe('A request to create a configuration set.')
  .configure({ ref: 'CreateConfigurationSetRequest' })

export type CreateConfigurationSetRequest = typeof CreateConfigurationSetRequestSchema.infer

export const CreateDedicatedIpPoolRequestSchema = type({
  PoolName: type(PoolNameSchema).and(
    type('unknown').describe('The name of the dedicated IP pool.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'An object that defines the tags (keys and values) that you want to associate with the pool.',
    ),
  ),
})
  .describe('A request to create a new dedicated IP pool.')
  .configure({ ref: 'CreateDedicatedIpPoolRequest' })

export type CreateDedicatedIpPoolRequest = typeof CreateDedicatedIpPoolRequestSchema.infer

export const EmailContentSchema = type({
  'Simple?': type(MessageSchema).and(
    type('unknown').describe(
      'The simple email message. The message consists of a subject and a message body.',
    ),
  ),
  'Raw?': type(RawMessageSchema).and(
    type('unknown').describe(
      '<p>The raw email message. The message has to meet the following criteria:</p> <ul> <li> <p>The message has to contain a header and a body, separated by one blank line.</p> </li> <li> <p>All of the required header fields must be present in the message.</p> </li> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>If you include attachments, they must be in a file format that Amazon Pinpoint supports. </p> </li> <li> <p>The entire message must be Base64 encoded.</p> </li> <li> <p>If any of the MIME parts in your message contain content that is outside of the 7-bit ASCII character range, you should encode that content to ensure that recipients\' email clients render the message properly.</p> </li> <li> <p>The length of any single line of text in the message can\'t exceed 1,000 characters. This restriction is defined in <a href="https://tools.ietf.org/html/rfc5321">RFC 5321</a>.</p> </li> </ul>',
    ),
  ),
  'Template?': type(TemplateSchema).and(
    type('unknown').describe('The template to use for the email message.'),
  ),
})
  .describe(
    'An object that defines the entire content of the email, including the message headers and the body content. You can create a simple email message, in which you specify the subject and the text and HTML versions of the message body. You can also create raw messages, in which you specify a complete MIME-formatted message. Raw messages can include attachments and custom headers.',
  )
  .configure({ ref: 'EmailContent' })

export type EmailContent = typeof EmailContentSchema.infer

export const CreateDeliverabilityTestReportRequestSchema = type({
  'ReportName?': type(ReportNameSchema).and(
    type('unknown').describe(
      'A unique name that helps you to identify the predictive inbox placement test when you retrieve the results.',
    ),
  ),
  FromEmailAddress: type(EmailAddressSchema).and(
    type('unknown').describe(
      'The email address that the predictive inbox placement test email was sent from.',
    ),
  ),
  Content: type(EmailContentSchema).and(
    type('unknown').describe(
      'The HTML body of the message that you sent when you performed the predictive inbox placement test.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'An array of objects that define the tags (keys and values) that you want to associate with the predictive inbox placement test.',
    ),
  ),
})
  .describe(
    'A request to perform a predictive inbox placement test. Predictive inbox placement tests can help you predict how your messages will be handled by various email providers around the world. When you perform a predictive inbox placement test, you provide a sample message that contains the content that you plan to send to your customers. Amazon Pinpoint then sends that message to special email addresses spread across several major email providers. After about 24 hours, the test is complete, and you can use the <code>GetDeliverabilityTestReport</code> operation to view the results of the test.',
  )
  .configure({ ref: 'CreateDeliverabilityTestReportRequest' })

export type CreateDeliverabilityTestReportRequest =
  typeof CreateDeliverabilityTestReportRequestSchema.infer

export const CreateEmailIdentityRequestSchema = type({
  EmailIdentity: type(IdentitySchema).and(
    type('unknown').describe('The email address or domain that you want to verify.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'An array of objects that define the tags (keys and values) that you want to associate with the email identity.',
    ),
  ),
})
  .describe(
    'A request to begin the verification process for an email identity (an email address or domain).',
  )
  .configure({ ref: 'CreateEmailIdentityRequest' })

export type CreateEmailIdentityRequest = typeof CreateEmailIdentityRequestSchema.infer

export const DeleteConfigurationSetEventDestinationRequestSchema = type({})
  .describe('A request to delete an event destination from a configuration set.')
  .configure({ ref: 'DeleteConfigurationSetEventDestinationRequest' })

export type DeleteConfigurationSetEventDestinationRequest =
  typeof DeleteConfigurationSetEventDestinationRequestSchema.infer

export const DeleteConfigurationSetRequestSchema = type({})
  .describe('A request to delete a configuration set.')
  .configure({ ref: 'DeleteConfigurationSetRequest' })

export type DeleteConfigurationSetRequest = typeof DeleteConfigurationSetRequestSchema.infer

export const DeleteDedicatedIpPoolRequestSchema = type({})
  .describe('A request to delete a dedicated IP pool.')
  .configure({ ref: 'DeleteDedicatedIpPoolRequest' })

export type DeleteDedicatedIpPoolRequest = typeof DeleteDedicatedIpPoolRequestSchema.infer

export const DeleteEmailIdentityRequestSchema = type({})
  .describe(
    'A request to delete an existing email identity. When you delete an identity, you lose the ability to use Amazon Pinpoint to send email from that identity. You can restore your ability to send email by completing the verification process for the identity again.',
  )
  .configure({ ref: 'DeleteEmailIdentityRequest' })

export type DeleteEmailIdentityRequest = typeof DeleteEmailIdentityRequestSchema.infer

export const DestinationSchema = type({
  'ToAddresses?': type(EmailAddressListSchema).and(
    type('unknown').describe(
      'An array that contains the email addresses of the "To" recipients for the email.',
    ),
  ),
  'CcAddresses?': type(EmailAddressListSchema).and(
    type('unknown').describe(
      'An array that contains the email addresses of the "CC" (carbon copy) recipients for the email.',
    ),
  ),
  'BccAddresses?': type(EmailAddressListSchema).and(
    type('unknown').describe(
      'An array that contains the email addresses of the "BCC" (blind carbon copy) recipients for the email.',
    ),
  ),
})
  .describe('An object that describes the recipients for an email.')
  .configure({ ref: 'Destination' })

export type Destination = typeof DestinationSchema.infer

export const GetAccountRequestSchema = type({})
  .describe(
    'A request to obtain information about the email-sending capabilities of your Amazon Pinpoint account.',
  )
  .configure({ ref: 'GetAccountRequest' })

export type GetAccountRequest = typeof GetAccountRequestSchema.infer

export const GetBlacklistReportsRequestSchema = type({})
  .describe(
    'A request to retrieve a list of the blacklists that your dedicated IP addresses appear on.',
  )
  .configure({ ref: 'GetBlacklistReportsRequest' })

export type GetBlacklistReportsRequest = typeof GetBlacklistReportsRequestSchema.infer

export const GetConfigurationSetEventDestinationsRequestSchema = type({})
  .describe('A request to obtain information about the event destinations for a configuration set.')
  .configure({ ref: 'GetConfigurationSetEventDestinationsRequest' })

export type GetConfigurationSetEventDestinationsRequest =
  typeof GetConfigurationSetEventDestinationsRequestSchema.infer

export const GetConfigurationSetRequestSchema = type({})
  .describe('A request to obtain information about a configuration set.')
  .configure({ ref: 'GetConfigurationSetRequest' })

export type GetConfigurationSetRequest = typeof GetConfigurationSetRequestSchema.infer

export const GetDedicatedIpRequestSchema = type({})
  .describe('A request to obtain more information about a dedicated IP address.')
  .configure({ ref: 'GetDedicatedIpRequest' })

export type GetDedicatedIpRequest = typeof GetDedicatedIpRequestSchema.infer

export const MaxItemsSchema = type('number.integer').configure({ ref: 'MaxItems' })

export type MaxItems = typeof MaxItemsSchema.infer

export const GetDedicatedIpsRequestSchema = type({})
  .describe('A request to obtain more information about dedicated IP pools.')
  .configure({ ref: 'GetDedicatedIpsRequest' })

export type GetDedicatedIpsRequest = typeof GetDedicatedIpsRequestSchema.infer

export const GetDeliverabilityDashboardOptionsRequestSchema = type({})
  .describe(
    '<p>Retrieve information about the status of the Deliverability dashboard for your Amazon Pinpoint account. When the Deliverability dashboard is enabled, you gain access to reputation, deliverability, and other metrics for the domains that you use to send email using Amazon Pinpoint. You also gain the ability to perform predictive inbox placement tests.</p> <p>When you use the Deliverability dashboard, you pay a monthly subscription charge, in addition to any other fees that you accrue by using Amazon Pinpoint. For more information about the features and cost of a Deliverability dashboard subscription, see <a href="http://aws.amazon.com/pinpoint/pricing/">Amazon Pinpoint Pricing</a>.</p>',
  )
  .configure({ ref: 'GetDeliverabilityDashboardOptionsRequest' })

export type GetDeliverabilityDashboardOptionsRequest =
  typeof GetDeliverabilityDashboardOptionsRequestSchema.infer

export const GetDeliverabilityTestReportRequestSchema = type({})
  .describe('A request to retrieve the results of a predictive inbox placement test.')
  .configure({ ref: 'GetDeliverabilityTestReportRequest' })

export type GetDeliverabilityTestReportRequest =
  typeof GetDeliverabilityTestReportRequestSchema.infer

export const GetDomainDeliverabilityCampaignRequestSchema = type({})
  .describe(
    'Retrieve all the deliverability data for a specific campaign. This data is available for a campaign only if the campaign sent email by using a domain that the Deliverability dashboard is enabled for (<code>PutDeliverabilityDashboardOption</code> operation).',
  )
  .configure({ ref: 'GetDomainDeliverabilityCampaignRequest' })

export type GetDomainDeliverabilityCampaignRequest =
  typeof GetDomainDeliverabilityCampaignRequestSchema.infer

export const GetDomainStatisticsReportRequestSchema = type({})
  .describe('A request to obtain deliverability metrics for a domain.')
  .configure({ ref: 'GetDomainStatisticsReportRequest' })

export type GetDomainStatisticsReportRequest = typeof GetDomainStatisticsReportRequestSchema.infer

export const GetEmailIdentityRequestSchema = type({})
  .describe('A request to return details about an email identity.')
  .configure({ ref: 'GetEmailIdentityRequest' })

export type GetEmailIdentityRequest = typeof GetEmailIdentityRequestSchema.infer

export const ListConfigurationSetsRequestSchema = type({})
  .describe(
    'A request to obtain a list of configuration sets for your Amazon Pinpoint account in the current AWS Region.',
  )
  .configure({ ref: 'ListConfigurationSetsRequest' })

export type ListConfigurationSetsRequest = typeof ListConfigurationSetsRequestSchema.infer

export const ListDedicatedIpPoolsRequestSchema = type({})
  .describe('A request to obtain a list of dedicated IP pools.')
  .configure({ ref: 'ListDedicatedIpPoolsRequest' })

export type ListDedicatedIpPoolsRequest = typeof ListDedicatedIpPoolsRequestSchema.infer

export const ListDeliverabilityTestReportsRequestSchema = type({})
  .describe("A request to list all of the predictive inbox placement tests that you've performed.")
  .configure({ ref: 'ListDeliverabilityTestReportsRequest' })

export type ListDeliverabilityTestReportsRequest =
  typeof ListDeliverabilityTestReportsRequestSchema.infer

export const ListDomainDeliverabilityCampaignsRequestSchema = type({})
  .describe(
    'Retrieve deliverability data for all the campaigns that used a specific domain to send email during a specified time range. This data is available for a domain only if you enabled the Deliverability dashboard (<code>PutDeliverabilityDashboardOption</code> operation) for the domain.',
  )
  .configure({ ref: 'ListDomainDeliverabilityCampaignsRequest' })

export type ListDomainDeliverabilityCampaignsRequest =
  typeof ListDomainDeliverabilityCampaignsRequestSchema.infer

export const ListEmailIdentitiesRequestSchema = type({})
  .describe(
    "A request to list all of the email identities associated with your Amazon Pinpoint account. This list includes identities that you've already verified, identities that are unverified, and identities that were verified in the past, but are no longer verified.",
  )
  .configure({ ref: 'ListEmailIdentitiesRequest' })

export type ListEmailIdentitiesRequest = typeof ListEmailIdentitiesRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({}).configure({
  ref: 'ListTagsForResourceRequest',
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const MessageTagListSchema = type(MessageTagSchema)
  .array()
  .describe('A list of message tags.')
  .configure({ ref: 'MessageTagList' })

export type MessageTagList = typeof MessageTagListSchema.infer

export const PutAccountDedicatedIpWarmupAttributesRequestSchema = type({
  'AutoWarmupEnabled?': type(EnabledSchema).and(
    type('unknown').describe(
      'Enables or disables the automatic warm-up feature for dedicated IP addresses that are associated with your Amazon Pinpoint account in the current AWS Region. Set to <code>true</code> to enable the automatic warm-up feature, or set to <code>false</code> to disable it.',
    ),
  ),
})
  .describe('A request to enable or disable the automatic IP address warm-up feature.')
  .configure({ ref: 'PutAccountDedicatedIpWarmupAttributesRequest' })

export type PutAccountDedicatedIpWarmupAttributesRequest =
  typeof PutAccountDedicatedIpWarmupAttributesRequestSchema.infer

export const PutAccountSendingAttributesRequestSchema = type({
  'SendingEnabled?': type(EnabledSchema).and(
    type('unknown').describe(
      "<p>Enables or disables your account's ability to send email. Set to <code>true</code> to enable email sending, or set to <code>false</code> to disable email sending.</p> <note> <p>If AWS paused your account's ability to send email, you can't use this operation to resume your account's ability to send email.</p> </note>",
    ),
  ),
})
  .describe('A request to change the ability of your account to send email.')
  .configure({ ref: 'PutAccountSendingAttributesRequest' })

export type PutAccountSendingAttributesRequest =
  typeof PutAccountSendingAttributesRequestSchema.infer

export const SendingPoolNameSchema = type('string')
  .describe(
    'The name of the dedicated IP pool that you want to associate with the configuration set.',
  )
  .configure({ ref: 'SendingPoolName' })

export type SendingPoolName = typeof SendingPoolNameSchema.infer

export const PutConfigurationSetDeliveryOptionsRequestSchema = type({
  'TlsPolicy?': type(TlsPolicySchema).and(
    type('unknown').describe(
      "Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS). If the value is <code>Require</code>, messages are only delivered if a TLS connection can be established. If the value is <code>Optional</code>, messages can be delivered in plain text if a TLS connection can't be established.",
    ),
  ),
  'SendingPoolName?': type(SendingPoolNameSchema).and(
    type('unknown').describe(
      'The name of the dedicated IP pool that you want to associate with the configuration set.',
    ),
  ),
})
  .describe('A request to associate a configuration set with a dedicated IP pool.')
  .configure({ ref: 'PutConfigurationSetDeliveryOptionsRequest' })

export type PutConfigurationSetDeliveryOptionsRequest =
  typeof PutConfigurationSetDeliveryOptionsRequestSchema.infer

export const PutConfigurationSetReputationOptionsRequestSchema = type({
  'ReputationMetricsEnabled?': type(EnabledSchema).and(
    type('unknown').describe(
      'If <code>true</code>, tracking of reputation metrics is enabled for the configuration set. If <code>false</code>, tracking of reputation metrics is disabled for the configuration set.',
    ),
  ),
})
  .describe(
    'A request to enable or disable tracking of reputation metrics for a configuration set.',
  )
  .configure({ ref: 'PutConfigurationSetReputationOptionsRequest' })

export type PutConfigurationSetReputationOptionsRequest =
  typeof PutConfigurationSetReputationOptionsRequestSchema.infer

export const PutConfigurationSetSendingOptionsRequestSchema = type({
  'SendingEnabled?': type(EnabledSchema).and(
    type('unknown').describe(
      'If <code>true</code>, email sending is enabled for the configuration set. If <code>false</code>, email sending is disabled for the configuration set.',
    ),
  ),
})
  .describe(
    'A request to enable or disable the ability of Amazon Pinpoint to send emails that use a specific configuration set.',
  )
  .configure({ ref: 'PutConfigurationSetSendingOptionsRequest' })

export type PutConfigurationSetSendingOptionsRequest =
  typeof PutConfigurationSetSendingOptionsRequestSchema.infer

export const PutConfigurationSetTrackingOptionsRequestSchema = type({
  'CustomRedirectDomain?': type(CustomRedirectDomainSchema).and(
    type('unknown').describe('The domain that you want to use to track open and click events.'),
  ),
})
  .describe(
    'A request to add a custom domain for tracking open and click events to a configuration set.',
  )
  .configure({ ref: 'PutConfigurationSetTrackingOptionsRequest' })

export type PutConfigurationSetTrackingOptionsRequest =
  typeof PutConfigurationSetTrackingOptionsRequestSchema.infer

export const PutDedicatedIpInPoolRequestSchema = type({
  DestinationPoolName: type(PoolNameSchema).and(
    type('unknown').describe(
      'The name of the IP pool that you want to add the dedicated IP address to. You have to specify an IP pool that already exists.',
    ),
  ),
})
  .describe('A request to move a dedicated IP address to a dedicated IP pool.')
  .configure({ ref: 'PutDedicatedIpInPoolRequest' })

export type PutDedicatedIpInPoolRequest = typeof PutDedicatedIpInPoolRequestSchema.infer

export const PutDedicatedIpWarmupAttributesRequestSchema = type({
  WarmupPercentage: type(Percentage100WrapperSchema).and(
    type('unknown').describe(
      'The warm-up percentage that you want to associate with the dedicated IP address.',
    ),
  ),
})
  .describe(
    'A request to change the warm-up attributes for a dedicated IP address. This operation is useful when you want to resume the warm-up process for an existing IP address.',
  )
  .configure({ ref: 'PutDedicatedIpWarmupAttributesRequest' })

export type PutDedicatedIpWarmupAttributesRequest =
  typeof PutDedicatedIpWarmupAttributesRequestSchema.infer

export const PutDeliverabilityDashboardOptionRequestSchema = type({
  DashboardEnabled: type(EnabledSchema).and(
    type('unknown').describe(
      'Specifies whether to enable the Deliverability dashboard for your Amazon Pinpoint account. To enable the dashboard, set this value to <code>true</code>.',
    ),
  ),
  'SubscribedDomains?': type(DomainDeliverabilityTrackingOptionsSchema).and(
    type('unknown').describe(
      'An array of objects, one for each verified domain that you use to send email and enabled the Deliverability dashboard for.',
    ),
  ),
})
  .describe(
    '<p>Enable or disable the Deliverability dashboard for your Amazon Pinpoint account. When you enable the Deliverability dashboard, you gain access to reputation, deliverability, and other metrics for the domains that you use to send email using Amazon Pinpoint. You also gain the ability to perform predictive inbox placement tests.</p> <p>When you use the Deliverability dashboard, you pay a monthly subscription charge, in addition to any other fees that you accrue by using Amazon Pinpoint. For more information about the features and cost of a Deliverability dashboard subscription, see <a href="http://aws.amazon.com/pinpoint/pricing/">Amazon Pinpoint Pricing</a>.</p>',
  )
  .configure({ ref: 'PutDeliverabilityDashboardOptionRequest' })

export type PutDeliverabilityDashboardOptionRequest =
  typeof PutDeliverabilityDashboardOptionRequestSchema.infer

export const PutEmailIdentityDkimAttributesRequestSchema = type({
  'SigningEnabled?': type(EnabledSchema).and(
    type('unknown').describe(
      "<p>Sets the DKIM signing configuration for the identity.</p> <p>When you set this value <code>true</code>, then the messages that Amazon Pinpoint sends from the identity are DKIM-signed. When you set this value to <code>false</code>, then the messages that Amazon Pinpoint sends from the identity aren't DKIM-signed.</p>",
    ),
  ),
})
  .describe(
    'A request to enable or disable DKIM signing of email that you send from an email identity.',
  )
  .configure({ ref: 'PutEmailIdentityDkimAttributesRequest' })

export type PutEmailIdentityDkimAttributesRequest =
  typeof PutEmailIdentityDkimAttributesRequestSchema.infer

export const PutEmailIdentityFeedbackAttributesRequestSchema = type({
  'EmailForwardingEnabled?': type(EnabledSchema).and(
    type('unknown').describe(
      "<p>Sets the feedback forwarding configuration for the identity.</p> <p>If the value is <code>true</code>, Amazon Pinpoint sends you email notifications when bounce or complaint events occur. Amazon Pinpoint sends this notification to the address that you specified in the Return-Path header of the original email.</p> <p>When you set this value to <code>false</code>, Amazon Pinpoint sends notifications through other mechanisms, such as by notifying an Amazon SNS topic or another event destination. You're required to have a method of tracking bounces and complaints. If you haven't set up another mechanism for receiving bounce or complaint notifications, Amazon Pinpoint sends an email notification when these events occur (even if this setting is disabled).</p>",
    ),
  ),
})
  .describe(
    'A request to set the attributes that control how bounce and complaint events are processed.',
  )
  .configure({ ref: 'PutEmailIdentityFeedbackAttributesRequest' })

export type PutEmailIdentityFeedbackAttributesRequest =
  typeof PutEmailIdentityFeedbackAttributesRequestSchema.infer

export const PutEmailIdentityMailFromAttributesRequestSchema = type({
  'MailFromDomain?': type(MailFromDomainNameSchema).and(
    type('unknown').describe(
      '<p> The custom MAIL FROM domain that you want the verified identity to use. The MAIL FROM domain must meet the following criteria:</p> <ul> <li> <p>It has to be a subdomain of the verified identity.</p> </li> <li> <p>It can\'t be used to receive email.</p> </li> <li> <p>It can\'t be used in a "From" address if the MAIL FROM domain is a destination for feedback forwarding emails.</p> </li> </ul>',
    ),
  ),
  'BehaviorOnMxFailure?': type(BehaviorOnMxFailureSchema).and(
    type('unknown').describe(
      "<p>The action that you want Amazon Pinpoint to take if it can't read the required MX record when you send an email. When you set this value to <code>UseDefaultValue</code>, Amazon Pinpoint uses <i>amazonses.com</i> as the MAIL FROM domain. When you set this value to <code>RejectMessage</code>, Amazon Pinpoint returns a <code>MailFromDomainNotVerified</code> error, and doesn't attempt to deliver the email.</p> <p>These behaviors are taken when the custom MAIL FROM domain configuration is in the <code>Pending</code>, <code>Failed</code>, and <code>TemporaryFailure</code> states.</p>",
    ),
  ),
})
  .describe('A request to configure the custom MAIL FROM domain for a verified identity.')
  .configure({ ref: 'PutEmailIdentityMailFromAttributesRequest' })

export type PutEmailIdentityMailFromAttributesRequest =
  typeof PutEmailIdentityMailFromAttributesRequestSchema.infer

export const SendEmailRequestSchema = type({
  'FromEmailAddress?': type(EmailAddressSchema).and(
    type('unknown').describe(
      'The email address that you want to use as the "From" address for the email. The address that you specify has to be verified. ',
    ),
  ),
  Destination: type(DestinationSchema).and(
    type('unknown').describe('An object that contains the recipients of the email message.'),
  ),
  'ReplyToAddresses?': type(EmailAddressListSchema).and(
    type('unknown').describe(
      'The "Reply-to" email addresses for the message. When the recipient replies to the message, each Reply-to address receives the reply.',
    ),
  ),
  'FeedbackForwardingEmailAddress?': type(EmailAddressSchema).and(
    type('unknown').describe(
      'The address that Amazon Pinpoint should send bounce and complaint notifications to.',
    ),
  ),
  Content: type(EmailContentSchema).and(
    type('unknown').describe(
      'An object that contains the body of the message. You can send either a Simple message or a Raw message.',
    ),
  ),
  'EmailTags?': type(MessageTagListSchema).and(
    type('unknown').describe(
      'A list of tags, in the form of name/value pairs, to apply to an email that you send using the <code>SendEmail</code> operation. Tags correspond to characteristics of the email that you define, so that you can publish email sending events. ',
    ),
  ),
  'ConfigurationSetName?': type(ConfigurationSetNameSchema).and(
    type('unknown').describe(
      'The name of the configuration set that you want to use when sending the email.',
    ),
  ),
})
  .describe('A request to send an email message.')
  .configure({ ref: 'SendEmailRequest' })

export type SendEmailRequest = typeof SendEmailRequestSchema.infer

export const TagKeyListSchema = type(TagKeySchema).array().configure({ ref: 'TagKeyList' })

export type TagKeyList = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  ResourceArn: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource that you want to add one or more tags to.',
    ),
  ),
  Tags: type(TagListSchema).and(
    type('unknown').describe(
      'A list of the tags that you want to add to the resource. A tag consists of a required tag key (<code>Key</code>) and an associated tag value (<code>Value</code>). The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.',
    ),
  ),
}).configure({ ref: 'TagResourceRequest' })

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({}).configure({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateConfigurationSetEventDestinationRequestSchema = type({
  EventDestination: type(EventDestinationDefinitionSchema).and(
    type('unknown').describe('An object that defines the event destination.'),
  ),
})
  .describe('A request to change the settings for an event destination for a configuration set.')
  .configure({ ref: 'UpdateConfigurationSetEventDestinationRequest' })

export type UpdateConfigurationSetEventDestinationRequest =
  typeof UpdateConfigurationSetEventDestinationRequestSchema.infer

export const XAmzContentSha256ParamsSchema = resolver(type('string'))
export const XAmzDateParamsSchema = resolver(type('string'))
export const XAmzAlgorithmParamsSchema = resolver(type('string'))
export const XAmzCredentialParamsSchema = resolver(type('string'))
export const XAmzSecurityTokenParamsSchema = resolver(type('string'))
export const XAmzSignatureParamsSchema = resolver(type('string'))
export const XAmzSignedHeadersParamsSchema = resolver(type('string'))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
