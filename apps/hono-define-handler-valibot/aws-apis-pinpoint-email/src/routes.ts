import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const CreateConfigurationSetResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  ),
)

export type CreateConfigurationSetResponse = v.InferOutput<
  typeof CreateConfigurationSetResponseSchema
>

export const CustomRedirectDomainSchema = v.pipe(
  v.string(),
  v.description('The domain that you want to use for tracking open and click events.'),
)

export type CustomRedirectDomain = v.InferOutput<typeof CustomRedirectDomainSchema>

export const TlsPolicySchema = v.pipe(
  v.picklist(['REQUIRE', 'OPTIONAL']),
  v.description(
    "Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS). If the value is <code>Require</code>, messages are only delivered if a TLS connection can be established. If the value is <code>Optional</code>, messages can be delivered in plain text if a TLS connection can't be established.",
  ),
)

export type TlsPolicy = v.InferOutput<typeof TlsPolicySchema>

export const PoolNameSchema = v.pipe(v.string(), v.description('The name of a dedicated IP pool.'))

export type PoolName = v.InferOutput<typeof PoolNameSchema>

export const EnabledSchema = v.boolean()

export type Enabled = v.InferOutput<typeof EnabledSchema>

export const LastFreshStartSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.description(
    'The date and time (in Unix time) when the reputation metrics were last given a fresh start. When your account is given a fresh start, your reputation metrics are calculated starting from the date of the fresh start.',
  ),
)

export type LastFreshStart = v.InferOutput<typeof LastFreshStartSchema>

export const TagKeySchema = v.string()

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.string()

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.object({
    Key: v.intersect([
      TagKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'One part of a key-value pair that defines a tag. The maximum length of a tag key is 128 characters. The minimum length is 1 character.',
        ),
      ),
    ]),
    Value: v.intersect([
      TagValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'The optional part of a key-value pair that defines a tag. The maximum length of a tag value is 256 characters. The minimum length is 0 characters. If you don’t want a resource to have a specific tag value, don’t specify a value for this parameter. Amazon Pinpoint will set the value to an empty string.',
        ),
      ),
    ]),
  }),
  v.description(
    "<p>An object that defines the tags that are associated with a resource. A <i>tag</i> is a label that you optionally define and associate with a resource in Amazon Pinpoint. Tags can help you categorize and manage resources in different ways, such as by purpose, owner, environment, or other criteria. A resource can have as many as 50 tags.</p> <p>Each tag consists of a required <i>tag key</i> and an associated <i>tag value</i>, both of which you define. A tag key is a general label that acts as a category for a more specific tag value. A tag value acts as a descriptor within a tag key. A tag key can contain as many as 128 characters. A tag value can contain as many as 256 characters. The characters can be Unicode letters, digits, white space, or one of the following symbols: _ . : / = + -. The following additional restrictions apply to tags:</p> <ul> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>For each associated resource, each tag key must be unique and it can have only one value.</p> </li> <li> <p>The <code>aws:</code> prefix is reserved for use by AWS; you can’t use it in any tag keys or values that you define. In addition, you can't edit or remove tag keys or values that use this prefix. Tags that use this prefix don’t count against the limit of 50 tags per resource.</p> </li> <li> <p>You can associate tags with public or shared resources, but the tags are available only for your AWS account, not any other accounts that share the resource. In addition, the tags are available only for resources that are located in the specified AWS Region for your AWS account.</p> </li> </ul>",
  ),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const AlreadyExistsExceptionSchema = v.any()

export type AlreadyExistsException = v.InferOutput<typeof AlreadyExistsExceptionSchema>

export const NotFoundExceptionSchema = v.any()

export type NotFoundException = v.InferOutput<typeof NotFoundExceptionSchema>

export const TooManyRequestsExceptionSchema = v.any()

export type TooManyRequestsException = v.InferOutput<typeof TooManyRequestsExceptionSchema>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const BadRequestExceptionSchema = v.any()

export type BadRequestException = v.InferOutput<typeof BadRequestExceptionSchema>

export const ConcurrentModificationExceptionSchema = v.any()

export type ConcurrentModificationException = v.InferOutput<
  typeof ConcurrentModificationExceptionSchema
>

export const CreateConfigurationSetEventDestinationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  ),
)

export type CreateConfigurationSetEventDestinationResponse = v.InferOutput<
  typeof CreateConfigurationSetEventDestinationResponseSchema
>

export const EventTypeSchema = v.pipe(
  v.picklist([
    'SEND',
    'REJECT',
    'BOUNCE',
    'COMPLAINT',
    'DELIVERY',
    'OPEN',
    'CLICK',
    'RENDERING_FAILURE',
  ]),
  v.description(
    'An email sending event type. For example, email sends, opens, and bounces are all email events.',
  ),
)

export type EventType = v.InferOutput<typeof EventTypeSchema>

export const EventTypesSchema = v.array(EventTypeSchema)

export type EventTypes = v.InferOutput<typeof EventTypesSchema>

export const AmazonResourceNameSchema = v.string()

export type AmazonResourceName = v.InferOutput<typeof AmazonResourceNameSchema>

export const KinesisFirehoseDestinationSchema = v.pipe(
  v.object({
    IamRoleArn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the IAM role that Amazon Pinpoint uses when sending email events to the Amazon Kinesis Data Firehose stream.',
        ),
      ),
    ]),
    DeliveryStreamArn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the Amazon Kinesis Data Firehose stream that Amazon Pinpoint sends email events to.',
        ),
      ),
    ]),
  }),
  v.description(
    'An object that defines an Amazon Kinesis Data Firehose destination for email events. You can use Amazon Kinesis Data Firehose to stream data to other services, such as Amazon S3 and Amazon Redshift.',
  ),
)

export type KinesisFirehoseDestination = v.InferOutput<typeof KinesisFirehoseDestinationSchema>

export const DimensionNameSchema = v.pipe(
  v.string(),
  v.description(
    '<p>The name of an Amazon CloudWatch dimension associated with an email sending metric. The name has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>',
  ),
)

export type DimensionName = v.InferOutput<typeof DimensionNameSchema>

export const DimensionValueSourceSchema = v.pipe(
  v.picklist(['MESSAGE_TAG', 'EMAIL_HEADER', 'LINK_TAG']),
  v.description(
    'The location where Amazon Pinpoint finds the value of a dimension to publish to Amazon CloudWatch. If you want Amazon Pinpoint to use the message tags that you specify using an X-SES-MESSAGE-TAGS header or a parameter to the SendEmail/SendRawEmail API, choose <code>messageTag</code>. If you want Amazon Pinpoint to use your own email headers, choose <code>emailHeader</code>. If you want Amazon Pinpoint to use link tags, choose <code>linkTags</code>.',
  ),
)

export type DimensionValueSource = v.InferOutput<typeof DimensionValueSourceSchema>

export const DefaultDimensionValueSchema = v.pipe(
  v.string(),
  v.description(
    "<p>The default value of the dimension that is published to Amazon CloudWatch if you don't provide the value of the dimension when you send an email. This value has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>",
  ),
)

export type DefaultDimensionValue = v.InferOutput<typeof DefaultDimensionValueSchema>

export const CloudWatchDimensionConfigurationSchema = v.pipe(
  v.object({
    DimensionName: v.intersect([
      DimensionNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of an Amazon CloudWatch dimension associated with an email sending metric. The name has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>',
        ),
      ),
    ]),
    DimensionValueSource: v.intersect([
      DimensionValueSourceSchema,
      v.pipe(
        v.any(),
        v.description(
          'The location where Amazon Pinpoint finds the value of a dimension to publish to Amazon CloudWatch. If you want Amazon Pinpoint to use the message tags that you specify using an X-SES-MESSAGE-TAGS header or a parameter to the SendEmail/SendRawEmail API, choose <code>messageTag</code>. If you want Amazon Pinpoint to use your own email headers, choose <code>emailHeader</code>. If you want Amazon Pinpoint to use link tags, choose <code>linkTags</code>.',
        ),
      ),
    ]),
    DefaultDimensionValue: v.intersect([
      DefaultDimensionValueSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The default value of the dimension that is published to Amazon CloudWatch if you don't provide the value of the dimension when you send an email. This value has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>",
        ),
      ),
    ]),
  }),
  v.description(
    'An object that defines the dimension configuration to use when you send Amazon Pinpoint email events to Amazon CloudWatch.',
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
          'An array of objects that define the dimensions to use when you send email events to Amazon CloudWatch.',
        ),
      ),
    ]),
  }),
  v.description(
    'An object that defines an Amazon CloudWatch destination for email events. You can use Amazon CloudWatch to monitor and gain insights on your email sending metrics.',
  ),
)

export type CloudWatchDestination = v.InferOutput<typeof CloudWatchDestinationSchema>

export const SnsDestinationSchema = v.pipe(
  v.object({
    TopicArn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the Amazon SNS topic that you want to publish email events to. For more information about Amazon SNS topics, see the <a href="https://docs.aws.amazon.com/sns/latest/dg/CreateTopic.html">Amazon SNS Developer Guide</a>.',
        ),
      ),
    ]),
  }),
  v.description(
    'An object that defines an Amazon SNS destination for email events. You can use Amazon SNS to send notification when certain email events occur.',
  ),
)

export type SnsDestination = v.InferOutput<typeof SnsDestinationSchema>

export const PinpointDestinationSchema = v.pipe(
  v.partial(
    v.object({
      ApplicationArn: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the Amazon Pinpoint project that you want to send email events to.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An object that defines a Amazon Pinpoint destination for email events. You can use Amazon Pinpoint events to create attributes in Amazon Pinpoint projects. You can use these attributes to create segments for your campaigns.',
  ),
)

export type PinpointDestination = v.InferOutput<typeof PinpointDestinationSchema>

export const CreateDedicatedIpPoolResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  ),
)

export type CreateDedicatedIpPoolResponse = v.InferOutput<
  typeof CreateDedicatedIpPoolResponseSchema
>

export const ReportIdSchema = v.pipe(
  v.string(),
  v.description('A unique string that identifies a Deliverability dashboard report.'),
)

export type ReportId = v.InferOutput<typeof ReportIdSchema>

export const DeliverabilityTestStatusSchema = v.pipe(
  v.picklist(['IN_PROGRESS', 'COMPLETED']),
  v.description(
    'The status of a predictive inbox placement test. If the status is <code>IN_PROGRESS</code>, then the predictive inbox placement test is currently running. Predictive inbox placement tests are usually complete within 24 hours of creating the test. If the status is <code>COMPLETE</code>, then the test is finished, and you can use the <code>GetDeliverabilityTestReport</code> operation to view the results of the test.',
  ),
)

export type DeliverabilityTestStatus = v.InferOutput<typeof DeliverabilityTestStatusSchema>

export const CreateDeliverabilityTestReportResponseSchema = v.pipe(
  v.object({
    ReportId: v.intersect([
      ReportIdSchema,
      v.pipe(
        v.any(),
        v.description('A unique string that identifies the predictive inbox placement test.'),
      ),
    ]),
    DeliverabilityTestStatus: v.intersect([
      DeliverabilityTestStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'The status of the predictive inbox placement test. If the status is <code>IN_PROGRESS</code>, then the predictive inbox placement test is currently running. Predictive inbox placement tests are usually complete within 24 hours of creating the test. If the status is <code>COMPLETE</code>, then the test is finished, and you can use the <code>GetDeliverabilityTestReport</code> to view the results of the test.',
        ),
      ),
    ]),
  }),
  v.description('Information about the predictive inbox placement test that you created.'),
)

export type CreateDeliverabilityTestReportResponse = v.InferOutput<
  typeof CreateDeliverabilityTestReportResponseSchema
>

export const MessageDataSchema = v.string()

export type MessageData = v.InferOutput<typeof MessageDataSchema>

export const CharsetSchema = v.string()

export type Charset = v.InferOutput<typeof CharsetSchema>

export const ContentSchema = v.pipe(
  v.object({
    Data: v.intersect([
      MessageDataSchema,
      v.pipe(v.any(), v.description('The content of the message itself.')),
    ]),
    Charset: v.optional(
      v.intersect([
        CharsetSchema,
        v.pipe(
          v.any(),
          v.description(
            'The character set for the content. Because of the constraints of the SMTP protocol, Amazon Pinpoint uses 7-bit ASCII by default. If the text includes characters outside of the ASCII range, you have to specify a character set. For example, you could specify <code>UTF-8</code>, <code>ISO-8859-1</code>, or <code>Shift_JIS</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'An object that represents the content of the email, and optionally a character set specification.',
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
            "An object that represents the version of the message that is displayed in email clients that don't support HTML, or clients where the recipient has disabled HTML rendering.",
          ),
        ),
      ]),
      Html: v.intersect([
        ContentSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that represents the version of the message that is displayed in email clients that support HTML. HTML messages can include formatted text, hyperlinks, images, and more. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents the body of the email message.'),
)

export type Body = v.InferOutput<typeof BodySchema>

export const MessageSchema = v.pipe(
  v.object({
    Subject: v.intersect([
      ContentSchema,
      v.pipe(
        v.any(),
        v.description(
          'The subject line of the email. The subject line can only contain 7-bit ASCII characters. However, you can specify non-ASCII characters in the subject line by using encoded-word syntax, as described in <a href="https://tools.ietf.org/html/rfc2047">RFC 2047</a>.',
        ),
      ),
    ]),
    Body: v.intersect([
      BodySchema,
      v.pipe(
        v.any(),
        v.description(
          'The body of the message. You can specify an HTML version of the message, a text-only version of the message, or both.',
        ),
      ),
    ]),
  }),
  v.description(
    "Represents the email message that you're sending. The <code>Message</code> object consists of a subject line and a message body.",
  ),
)

export type Message = v.InferOutput<typeof MessageSchema>

export const RawMessageDataSchema = v.pipe(
  v.string(),
  v.description(
    '<p>The raw email message. The message has to meet the following criteria:</p> <ul> <li> <p>The message has to contain a header and a body, separated by one blank line.</p> </li> <li> <p>All of the required header fields must be present in the message.</p> </li> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>Attachments must be in a file format that Amazon Pinpoint supports. </p> </li> <li> <p>The entire message must be Base64 encoded.</p> </li> <li> <p>If any of the MIME parts in your message contain content that is outside of the 7-bit ASCII character range, you should encode that content to ensure that recipients\' email clients render the message properly.</p> </li> <li> <p>The length of any single line of text in the message can\'t exceed 1,000 characters. This restriction is defined in <a href="https://tools.ietf.org/html/rfc5321">RFC 5321</a>.</p> </li> </ul>',
  ),
)

export type RawMessageData = v.InferOutput<typeof RawMessageDataSchema>

export const RawMessageSchema = v.pipe(
  v.object({
    Data: v.intersect([
      RawMessageDataSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The raw email message. The message has to meet the following criteria:</p> <ul> <li> <p>The message has to contain a header and a body, separated by one blank line.</p> </li> <li> <p>All of the required header fields must be present in the message.</p> </li> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>Attachments must be in a file format that Amazon Pinpoint supports. </p> </li> <li> <p>The entire message must be Base64 encoded.</p> </li> <li> <p>If any of the MIME parts in your message contain content that is outside of the 7-bit ASCII character range, you should encode that content to ensure that recipients\' email clients render the message properly.</p> </li> <li> <p>The length of any single line of text in the message can\'t exceed 1,000 characters. This restriction is defined in <a href="https://tools.ietf.org/html/rfc5321">RFC 5321</a>.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.description('The raw email message.'),
)

export type RawMessage = v.InferOutput<typeof RawMessageSchema>

export const TemplateArnSchema = v.string()

export type TemplateArn = v.InferOutput<typeof TemplateArnSchema>

export const TemplateDataSchema = v.pipe(v.string(), v.maxCodePoints(262144))

export type TemplateData = v.InferOutput<typeof TemplateDataSchema>

export const TemplateSchema = v.partial(
  v.object({
    TemplateArn: v.intersect([
      TemplateArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the template.')),
    ]),
    TemplateData: v.intersect([
      TemplateDataSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object that defines the values to use for message variables in the template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the value to use for that variable.',
        ),
      ),
    ]),
  }),
)

export type Template = v.InferOutput<typeof TemplateSchema>

export const AccountSuspendedExceptionSchema = v.any()

export type AccountSuspendedException = v.InferOutput<typeof AccountSuspendedExceptionSchema>

export const SendingPausedExceptionSchema = v.any()

export type SendingPausedException = v.InferOutput<typeof SendingPausedExceptionSchema>

export const MessageRejectedSchema = v.any()

export type MessageRejected = v.InferOutput<typeof MessageRejectedSchema>

export const MailFromDomainNotVerifiedExceptionSchema = v.any()

export type MailFromDomainNotVerifiedException = v.InferOutput<
  typeof MailFromDomainNotVerifiedExceptionSchema
>

export const IdentityTypeSchema = v.pipe(
  v.picklist(['EMAIL_ADDRESS', 'DOMAIN', 'MANAGED_DOMAIN']),
  v.description(
    '<p>The email identity type. The identity type can be one of the following:</p> <ul> <li> <p> <code>EMAIL_ADDRESS</code> – The identity is an email address.</p> </li> <li> <p> <code>DOMAIN</code> – The identity is a domain.</p> </li> </ul>',
  ),
)

export type IdentityType = v.InferOutput<typeof IdentityTypeSchema>

export const DkimStatusSchema = v.pipe(
  v.picklist(['PENDING', 'SUCCESS', 'FAILED', 'TEMPORARY_FAILURE', 'NOT_STARTED']),
  v.description(
    "<p>The DKIM authentication status of the identity. The status can be one of the following:</p> <ul> <li> <p> <code>PENDING</code> – The DKIM verification process was initiated, and Amazon Pinpoint is still waiting for the required CNAME records to appear in the DNS configuration for the domain.</p> </li> <li> <p> <code>SUCCESS</code> – The DKIM authentication process completed successfully.</p> </li> <li> <p> <code>FAILED</code> – The DKIM authentication process failed. This can happen when Amazon Pinpoint fails to find the required CNAME records in the DNS configuration of the domain.</p> </li> <li> <p> <code>TEMPORARY_FAILURE</code> – A temporary issue is preventing Amazon Pinpoint from determining the DKIM authentication status of the domain.</p> </li> <li> <p> <code>NOT_STARTED</code> – The DKIM verification process hasn't been initiated for the domain.</p> </li> </ul>",
  ),
)

export type DkimStatus = v.InferOutput<typeof DkimStatusSchema>

export const DnsTokenSchema = v.string()

export type DnsToken = v.InferOutput<typeof DnsTokenSchema>

export const DnsTokenListSchema = v.array(DnsTokenSchema)

export type DnsTokenList = v.InferOutput<typeof DnsTokenListSchema>

export const DkimAttributesSchema = v.pipe(
  v.partial(
    v.object({
      SigningEnabled: v.intersect([
        EnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            "If the value is <code>true</code>, then the messages that Amazon Pinpoint sends from the identity are DKIM-signed. If the value is <code>false</code>, then the messages that Amazon Pinpoint sends from the identity aren't DKIM-signed.",
          ),
        ),
      ]),
      Status: v.intersect([
        DkimStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Describes whether or not Amazon Pinpoint has successfully located the DKIM records in the DNS records for the domain. The status can be one of the following:</p> <ul> <li> <p> <code>PENDING</code> – Amazon Pinpoint hasn't yet located the DKIM records in the DNS configuration for the domain, but will continue to attempt to locate them.</p> </li> <li> <p> <code>SUCCESS</code> – Amazon Pinpoint located the DKIM records in the DNS configuration for the domain and determined that they're correct. Amazon Pinpoint can now send DKIM-signed email from the identity.</p> </li> <li> <p> <code>FAILED</code> – Amazon Pinpoint was unable to locate the DKIM records in the DNS settings for the domain, and won't continue to search for them.</p> </li> <li> <p> <code>TEMPORARY_FAILURE</code> – A temporary issue occurred, which prevented Amazon Pinpoint from determining the DKIM status for the domain.</p> </li> <li> <p> <code>NOT_STARTED</code> – Amazon Pinpoint hasn't yet started searching for the DKIM records in the DKIM records for the domain.</p> </li> </ul>",
          ),
        ),
      ]),
      Tokens: v.intersect([
        DnsTokenListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A set of unique strings that you use to create a set of CNAME records that you add to the DNS configuration for your domain. When Amazon Pinpoint detects these records in the DNS configuration for your domain, the DKIM authentication process is complete. Amazon Pinpoint usually detects these records within about 72 hours of adding them to the DNS configuration for your domain.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An object that contains information about the DKIM configuration for an email identity.',
  ),
)

export type DkimAttributes = v.InferOutput<typeof DkimAttributesSchema>

export const CreateEmailIdentityResponseSchema = v.pipe(
  v.partial(
    v.object({
      IdentityType: v.intersect([
        IdentityTypeSchema,
        v.pipe(v.any(), v.description('The email identity type.')),
      ]),
      VerifiedForSendingStatus: v.intersect([
        EnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether or not the identity is verified. In Amazon Pinpoint, you can only send email from verified email addresses or domains. For more information about verifying identities, see the <a href="https://docs.aws.amazon.com/pinpoint/latest/userguide/channels-email-manage-verify.html">Amazon Pinpoint User Guide</a>.',
          ),
        ),
      ]),
      DkimAttributes: v.intersect([
        DkimAttributesSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that contains information about the DKIM attributes for the identity. This object includes the tokens that you use to create the CNAME records that are required to complete the DKIM verification process.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>If the email identity is a domain, this object contains tokens that you can use to create a set of CNAME records. To sucessfully verify your domain, you have to add these records to the DNS configuration for your domain.</p> <p>If the email identity is an email address, this object is empty. </p>',
  ),
)

export type CreateEmailIdentityResponse = v.InferOutput<typeof CreateEmailIdentityResponseSchema>

export const DeleteConfigurationSetResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  ),
)

export type DeleteConfigurationSetResponse = v.InferOutput<
  typeof DeleteConfigurationSetResponseSchema
>

export const DeleteConfigurationSetEventDestinationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  ),
)

export type DeleteConfigurationSetEventDestinationResponse = v.InferOutput<
  typeof DeleteConfigurationSetEventDestinationResponseSchema
>

export const DeleteDedicatedIpPoolResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  ),
)

export type DeleteDedicatedIpPoolResponse = v.InferOutput<
  typeof DeleteDedicatedIpPoolResponseSchema
>

export const DeleteEmailIdentityResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  ),
)

export type DeleteEmailIdentityResponse = v.InferOutput<typeof DeleteEmailIdentityResponseSchema>

export const Max24HourSendSchema = v.number()

export type Max24HourSend = v.InferOutput<typeof Max24HourSendSchema>

export const MaxSendRateSchema = v.number()

export type MaxSendRate = v.InferOutput<typeof MaxSendRateSchema>

export const SentLast24HoursSchema = v.number()

export type SentLast24Hours = v.InferOutput<typeof SentLast24HoursSchema>

export const SendQuotaSchema = v.pipe(
  v.partial(
    v.object({
      Max24HourSend: v.intersect([
        Max24HourSendSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of emails that you can send in the current AWS Region over a 24-hour period. This value is also called your <i>sending quota</i>.',
          ),
        ),
      ]),
      MaxSendRate: v.intersect([
        MaxSendRateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of emails that you can send per second in the current AWS Region. This value is also called your <i>maximum sending rate</i> or your <i>maximum TPS (transactions per second) rate</i>.',
          ),
        ),
      ]),
      SentLast24Hours: v.intersect([
        SentLast24HoursSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of emails sent from your Amazon Pinpoint account in the current AWS Region over the past 24 hours.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An object that contains information about the per-day and per-second sending limits for your Amazon Pinpoint account in the current AWS Region.',
  ),
)

export type SendQuota = v.InferOutput<typeof SendQuotaSchema>

export const GeneralEnforcementStatusSchema = v.string()

export type GeneralEnforcementStatus = v.InferOutput<typeof GeneralEnforcementStatusSchema>

export const GetAccountResponseSchema = v.pipe(
  v.partial(
    v.object({
      SendQuota: v.intersect([
        SendQuotaSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that contains information about the per-day and per-second sending limits for your Amazon Pinpoint account in the current AWS Region.',
          ),
        ),
      ]),
      SendingEnabled: v.intersect([
        EnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether or not email sending is enabled for your Amazon Pinpoint account in the current AWS Region.',
          ),
        ),
      ]),
      DedicatedIpAutoWarmupEnabled: v.intersect([
        EnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether or not the automatic warm-up feature is enabled for dedicated IP addresses that are associated with your account.',
          ),
        ),
      ]),
      EnforcementStatus: v.intersect([
        GeneralEnforcementStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The reputation status of your Amazon Pinpoint account. The status can be one of the following:</p> <ul> <li> <p> <code>HEALTHY</code> – There are no reputation-related issues that currently impact your account.</p> </li> <li> <p> <code>PROBATION</code> – We've identified some issues with your Amazon Pinpoint account. We're placing your account under review while you work on correcting these issues.</p> </li> <li> <p> <code>SHUTDOWN</code> – Your account's ability to send email is currently paused because of an issue with the email sent from your account. When you correct the issue, you can contact us and request that your account's ability to send email is resumed.</p> </li> </ul>",
          ),
        ),
      ]),
      ProductionAccessEnabled: v.intersect([
        EnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates whether or not your account has production access in the current AWS Region.</p> <p>If the value is <code>false</code>, then your account is in the <i>sandbox</i>. When your account is in the sandbox, you can only send email to verified identities. Additionally, the maximum number of emails you can send in a 24-hour period (your sending quota) is 200, and the maximum number of emails you can send per second (your maximum sending rate) is 1.</p> <p>If the value is <code>true</code>, then your account has production access. When your account has production access, you can send email to any address. The sending quota and maximum sending rate for your account vary based on your specific use case.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A list of details about the email-sending capabilities of your Amazon Pinpoint account in the current AWS Region.',
  ),
)

export type GetAccountResponse = v.InferOutput<typeof GetAccountResponseSchema>

export const RblNameSchema = v.pipe(
  v.string(),
  v.description('The name of a blacklist that an IP address was found on.'),
)

export type RblName = v.InferOutput<typeof RblNameSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const BlacklistingDescriptionSchema = v.pipe(
  v.string(),
  v.description('A description of the blacklisting event.'),
)

export type BlacklistingDescription = v.InferOutput<typeof BlacklistingDescriptionSchema>

export const BlacklistEntrySchema = v.pipe(
  v.partial(
    v.object({
      RblName: v.intersect([
        RblNameSchema,
        v.pipe(v.any(), v.description('The name of the blacklist that the IP address appears on.')),
      ]),
      ListingTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time when the blacklisting event occurred, shown in Unix time format.',
          ),
        ),
      ]),
      Description: v.intersect([
        BlacklistingDescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Additional information about the blacklisting event, as provided by the blacklist maintainer.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An object that contains information about a blacklisting event that impacts one of the dedicated IP addresses that is associated with your account.',
  ),
)

export type BlacklistEntry = v.InferOutput<typeof BlacklistEntrySchema>

export const BlacklistEntriesSchema = v.array(BlacklistEntrySchema)

export type BlacklistEntries = v.InferOutput<typeof BlacklistEntriesSchema>

export const BlacklistReportSchema = v.record(v.string(), BlacklistEntriesSchema)

export type BlacklistReport = v.InferOutput<typeof BlacklistReportSchema>

export const GetBlacklistReportsResponseSchema = v.pipe(
  v.object({
    BlacklistReport: v.intersect([
      BlacklistReportSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object that contains information about a blacklist that one of your dedicated IP addresses appears on.',
        ),
      ),
    ]),
  }),
  v.description('An object that contains information about blacklist events.'),
)

export type GetBlacklistReportsResponse = v.InferOutput<typeof GetBlacklistReportsResponseSchema>

export const BlacklistItemNameSchema = v.pipe(
  v.string(),
  v.description('An IP address that you want to obtain blacklist information for.'),
)

export type BlacklistItemName = v.InferOutput<typeof BlacklistItemNameSchema>

export const ConfigurationSetNameSchema = v.pipe(
  v.string(),
  v.description(
    '<p>The name of a configuration set.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
  ),
)

export type ConfigurationSetName = v.InferOutput<typeof ConfigurationSetNameSchema>

export const TrackingOptionsSchema = v.pipe(
  v.object({
    CustomRedirectDomain: v.intersect([
      CustomRedirectDomainSchema,
      v.pipe(
        v.any(),
        v.description('The domain that you want to use for tracking open and click events.'),
      ),
    ]),
  }),
  v.description(
    "<p>An object that defines the tracking options for a configuration set. When you use Amazon Pinpoint to send an email, it contains an invisible image that's used to track when recipients open your email. If your email contains links, those links are changed slightly in order to track when recipients click them.</p> <p>These images and links include references to a domain operated by AWS. You can optionally configure Amazon Pinpoint to use a domain that you operate for these images and links.</p>",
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
      SendingPoolName: v.intersect([
        PoolNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the dedicated IP pool that you want to associate with the configuration set.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Used to associate a configuration set with a dedicated IP pool.'),
)

export type DeliveryOptions = v.InferOutput<typeof DeliveryOptionsSchema>

export const ReputationOptionsSchema = v.pipe(
  v.partial(
    v.object({
      ReputationMetricsEnabled: v.intersect([
        EnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            'If <code>true</code>, tracking of reputation metrics is enabled for the configuration set. If <code>false</code>, tracking of reputation metrics is disabled for the configuration set.',
          ),
        ),
      ]),
      LastFreshStart: v.intersect([
        LastFreshStartSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time (in Unix time) when the reputation metrics were last given a fresh start. When your account is given a fresh start, your reputation metrics are calculated starting from the date of the fresh start.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Enable or disable collection of reputation metrics for emails that you send using this configuration set in the current AWS Region. ',
  ),
)

export type ReputationOptions = v.InferOutput<typeof ReputationOptionsSchema>

export const SendingOptionsSchema = v.pipe(
  v.partial(
    v.object({
      SendingEnabled: v.intersect([
        EnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            'If <code>true</code>, email sending is enabled for the configuration set. If <code>false</code>, email sending is disabled for the configuration set.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Used to enable or disable email sending for messages that use this configuration set in the current AWS Region.',
  ),
)

export type SendingOptions = v.InferOutput<typeof SendingOptionsSchema>

export const TagListSchema = v.array(TagSchema)

export type TagList = v.InferOutput<typeof TagListSchema>

export const GetConfigurationSetResponseSchema = v.pipe(
  v.partial(
    v.object({
      ConfigurationSetName: v.intersect([
        ConfigurationSetNameSchema,
        v.pipe(v.any(), v.description('The name of the configuration set.')),
      ]),
      TrackingOptions: v.intersect([
        TrackingOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that defines the open and click tracking options for emails that you send using the configuration set.',
          ),
        ),
      ]),
      DeliveryOptions: v.intersect([
        DeliveryOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that defines the dedicated IP pool that is used to send emails that you send using the configuration set.',
          ),
        ),
      ]),
      ReputationOptions: v.intersect([
        ReputationOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that defines whether or not Amazon Pinpoint collects reputation metrics for the emails that you send that use the configuration set.',
          ),
        ),
      ]),
      SendingOptions: v.intersect([
        SendingOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that defines whether or not Amazon Pinpoint can send email that you send using the configuration set.',
          ),
        ),
      ]),
      Tags: v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of objects that define the tags (keys and values) that are associated with the configuration set.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about a configuration set.'),
)

export type GetConfigurationSetResponse = v.InferOutput<typeof GetConfigurationSetResponseSchema>

export const EventDestinationNameSchema = v.pipe(
  v.string(),
  v.description(
    '<p>The name of an event destination.</p> <p>In Amazon Pinpoint, <i>events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
  ),
)

export type EventDestinationName = v.InferOutput<typeof EventDestinationNameSchema>

export const EventDestinationSchema = v.pipe(
  v.object({
    Name: v.intersect([
      EventDestinationNameSchema,
      v.pipe(v.any(), v.description('A name that identifies the event destination.')),
    ]),
    Enabled: v.optional(
      v.intersect([
        EnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>If <code>true</code>, the event destination is enabled. When the event destination is enabled, the specified event types are sent to the destinations in this <code>EventDestinationDefinition</code>.</p> <p>If <code>false</code>, the event destination is disabled. When the event destination is disabled, events aren't sent to the specified destinations.</p>",
          ),
        ),
      ]),
    ),
    MatchingEventTypes: v.intersect([
      EventTypesSchema,
      v.pipe(
        v.any(),
        v.description(
          'The types of events that Amazon Pinpoint sends to the specified event destinations.',
        ),
      ),
    ]),
    KinesisFirehoseDestination: v.optional(
      v.intersect([
        KinesisFirehoseDestinationSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that defines an Amazon Kinesis Data Firehose destination for email events. You can use Amazon Kinesis Data Firehose to stream data to other services, such as Amazon S3 and Amazon Redshift.',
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
            'An object that defines an Amazon CloudWatch destination for email events. You can use Amazon CloudWatch to monitor and gain insights on your email sending metrics.',
          ),
        ),
      ]),
    ),
    SnsDestination: v.optional(
      v.intersect([
        SnsDestinationSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that defines an Amazon SNS destination for email events. You can use Amazon SNS to send notification when certain email events occur.',
          ),
        ),
      ]),
    ),
    PinpointDestination: v.optional(
      v.intersect([
        PinpointDestinationSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that defines a Amazon Pinpoint destination for email events. You can use Amazon Pinpoint events to create attributes in Amazon Pinpoint projects. You can use these attributes to create segments for your campaigns.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'In Amazon Pinpoint, <i>events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.',
  ),
)

export type EventDestination = v.InferOutput<typeof EventDestinationSchema>

export const EventDestinationsSchema = v.array(EventDestinationSchema)

export type EventDestinations = v.InferOutput<typeof EventDestinationsSchema>

export const GetConfigurationSetEventDestinationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      EventDestinations: v.intersect([
        EventDestinationsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array that includes all of the events destinations that have been configured for the configuration set.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about an event destination for a configuration set.'),
)

export type GetConfigurationSetEventDestinationsResponse = v.InferOutput<
  typeof GetConfigurationSetEventDestinationsResponseSchema
>

export const IpSchema = v.pipe(
  v.string(),
  v.description('A dedicated IP address that is associated with your Amazon Pinpoint account.'),
)

export type Ip = v.InferOutput<typeof IpSchema>

export const WarmupStatusSchema = v.pipe(
  v.picklist(['IN_PROGRESS', 'DONE']),
  v.description('The warmup status of a dedicated IP.'),
)

export type WarmupStatus = v.InferOutput<typeof WarmupStatusSchema>

export const Percentage100WrapperSchema = v.pipe(v.number(), v.integer())

export type Percentage100Wrapper = v.InferOutput<typeof Percentage100WrapperSchema>

export const DedicatedIpSchema = v.pipe(
  v.object({
    Ip: v.intersect([
      IpSchema,
      v.pipe(
        v.any(),
        v.description('An IP address that is reserved for use by your Amazon Pinpoint account.'),
      ),
    ]),
    WarmupStatus: v.intersect([
      WarmupStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The warm-up status of a dedicated IP address. The status can have one of the following values:</p> <ul> <li> <p> <code>IN_PROGRESS</code> – The IP address isn't ready to use because the dedicated IP warm-up process is ongoing.</p> </li> <li> <p> <code>DONE</code> – The dedicated IP warm-up process is complete, and the IP address is ready to use.</p> </li> </ul>",
        ),
      ),
    ]),
    WarmupPercentage: v.intersect([
      Percentage100WrapperSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates how complete the dedicated IP warm-up process is. When this value equals 1, the address has completed the warm-up process and is ready for use.',
        ),
      ),
    ]),
    PoolName: v.optional(
      v.intersect([
        PoolNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the dedicated IP pool that the IP address is associated with.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>Contains information about a dedicated IP address that is associated with your Amazon Pinpoint account.</p> <p/>',
  ),
)

export type DedicatedIp = v.InferOutput<typeof DedicatedIpSchema>

export const GetDedicatedIpResponseSchema = v.pipe(
  v.partial(
    v.object({
      DedicatedIp: v.intersect([
        DedicatedIpSchema,
        v.pipe(
          v.any(),
          v.description('An object that contains information about a dedicated IP address.'),
        ),
      ]),
    }),
  ),
  v.description('Information about a dedicated IP address.'),
)

export type GetDedicatedIpResponse = v.InferOutput<typeof GetDedicatedIpResponseSchema>

export const DedicatedIpListSchema = v.pipe(
  v.array(DedicatedIpSchema),
  v.description(
    'A list of dedicated IP addresses that are associated with your Amazon Pinpoint account.',
  ),
)

export type DedicatedIpList = v.InferOutput<typeof DedicatedIpListSchema>

export const NextTokenSchema = v.string()

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const GetDedicatedIpsResponseSchema = v.pipe(
  v.partial(
    v.object({
      DedicatedIps: v.intersect([
        DedicatedIpListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of dedicated IP addresses that are reserved for use by your Amazon Pinpoint account.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates that there are additional dedicated IP addresses to list. To view additional addresses, issue another request to <code>GetDedicatedIps</code>, passing this token in the <code>NextToken</code> parameter.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Information about the dedicated IP addresses that are associated with your Amazon Pinpoint account.',
  ),
)

export type GetDedicatedIpsResponse = v.InferOutput<typeof GetDedicatedIpsResponseSchema>

export const DeliverabilityDashboardAccountStatusSchema = v.pipe(
  v.picklist(['ACTIVE', 'PENDING_EXPIRATION', 'DISABLED']),
  v.description(
    'The current status of your Deliverability dashboard subscription. If this value is <code>PENDING_EXPIRATION</code>, your subscription is scheduled to expire at the end of the current calendar month.',
  ),
)

export type DeliverabilityDashboardAccountStatus = v.InferOutput<
  typeof DeliverabilityDashboardAccountStatusSchema
>

export const DomainSchema = v.string()

export type Domain = v.InferOutput<typeof DomainSchema>

export const IspNameSchema = v.pipe(v.string(), v.description('The name of an email provider.'))

export type IspName = v.InferOutput<typeof IspNameSchema>

export const IspNameListSchema = v.array(IspNameSchema)

export type IspNameList = v.InferOutput<typeof IspNameListSchema>

export const InboxPlacementTrackingOptionSchema = v.pipe(
  v.partial(
    v.object({
      Global: v.intersect([
        EnabledSchema,
        v.pipe(
          v.any(),
          v.description('Specifies whether inbox placement data is being tracked for the domain.'),
        ),
      ]),
      TrackedIsps: v.intersect([
        IspNameListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of strings, one for each major email provider that the inbox placement data applies to.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An object that contains information about the inbox placement data settings for a verified domain that’s associated with your AWS account. This data is available only if you enabled the Deliverability dashboard for the domain (<code>PutDeliverabilityDashboardOption</code> operation).',
  ),
)

export type InboxPlacementTrackingOption = v.InferOutput<typeof InboxPlacementTrackingOptionSchema>

export const DomainDeliverabilityTrackingOptionSchema = v.pipe(
  v.partial(
    v.object({
      Domain: v.intersect([
        DomainSchema,
        v.pipe(
          v.any(),
          v.description(
            'A verified domain that’s associated with your AWS account and currently has an active Deliverability dashboard subscription.',
          ),
        ),
      ]),
      SubscriptionStartDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date, in Unix time format, when you enabled the Deliverability dashboard for the domain.',
          ),
        ),
      ]),
      InboxPlacementTrackingOption: v.intersect([
        InboxPlacementTrackingOptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that contains information about the inbox placement data settings for the domain.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An object that contains information about the Deliverability dashboard subscription for a verified domain that you use to send email and currently has an active Deliverability dashboard subscription. If a Deliverability dashboard subscription is active for a domain, you gain access to reputation, inbox placement, and other metrics for the domain.',
  ),
)

export type DomainDeliverabilityTrackingOption = v.InferOutput<
  typeof DomainDeliverabilityTrackingOptionSchema
>

export const DomainDeliverabilityTrackingOptionsSchema = v.pipe(
  v.array(DomainDeliverabilityTrackingOptionSchema),
  v.description(
    'An object that contains information about the Deliverability dashboard subscription for a verified domain that you use to send email and currently has an active Deliverability dashboard subscription. If a Deliverability dashboard subscription is active for a domain, you gain access to reputation, inbox placement, and other metrics for the domain.',
  ),
)

export type DomainDeliverabilityTrackingOptions = v.InferOutput<
  typeof DomainDeliverabilityTrackingOptionsSchema
>

export const GetDeliverabilityDashboardOptionsResponseSchema = v.pipe(
  v.object({
    DashboardEnabled: v.intersect([
      EnabledSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies whether the Deliverability dashboard is enabled for your Amazon Pinpoint account. If this value is <code>true</code>, the dashboard is enabled.',
        ),
      ),
    ]),
    SubscriptionExpiryDate: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date, in Unix time format, when your current subscription to the Deliverability dashboard is scheduled to expire, if your subscription is scheduled to expire at the end of the current calendar month. This value is null if you have an active subscription that isn’t due to expire at the end of the month.',
          ),
        ),
      ]),
    ),
    AccountStatus: v.optional(
      v.intersect([
        DeliverabilityDashboardAccountStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current status of your Deliverability dashboard subscription. If this value is <code>PENDING_EXPIRATION</code>, your subscription is scheduled to expire at the end of the current calendar month.',
          ),
        ),
      ]),
    ),
    ActiveSubscribedDomains: v.optional(
      v.intersect([
        DomainDeliverabilityTrackingOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of objects, one for each verified domain that you use to send email and currently has an active Deliverability dashboard subscription that isn’t scheduled to expire at the end of the current calendar month.',
          ),
        ),
      ]),
    ),
    PendingExpirationSubscribedDomains: v.optional(
      v.intersect([
        DomainDeliverabilityTrackingOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            "An array of objects, one for each verified domain that you use to send email and currently has an active Deliverability dashboard subscription that's scheduled to expire at the end of the current calendar month.",
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'An object that shows the status of the Deliverability dashboard for your Amazon Pinpoint account.',
  ),
)

export type GetDeliverabilityDashboardOptionsResponse = v.InferOutput<
  typeof GetDeliverabilityDashboardOptionsResponseSchema
>

export const ReportNameSchema = v.pipe(
  v.string(),
  v.description(
    'A name that helps you identify a report generated by the Deliverability dashboard.',
  ),
)

export type ReportName = v.InferOutput<typeof ReportNameSchema>

export const DeliverabilityTestSubjectSchema = v.pipe(
  v.string(),
  v.description(
    'The subject line for an email that you submitted in a predictive inbox placement test.',
  ),
)

export type DeliverabilityTestSubject = v.InferOutput<typeof DeliverabilityTestSubjectSchema>

export const EmailAddressSchema = v.string()

export type EmailAddress = v.InferOutput<typeof EmailAddressSchema>

export const DeliverabilityTestReportSchema = v.pipe(
  v.partial(
    v.object({
      ReportId: v.intersect([
        ReportIdSchema,
        v.pipe(
          v.any(),
          v.description('A unique string that identifies the predictive inbox placement test.'),
        ),
      ]),
      ReportName: v.intersect([
        ReportNameSchema,
        v.pipe(
          v.any(),
          v.description('A name that helps you identify a predictive inbox placement test report.'),
        ),
      ]),
      Subject: v.intersect([
        DeliverabilityTestSubjectSchema,
        v.pipe(
          v.any(),
          v.description(
            'The subject line for an email that you submitted in a predictive inbox placement test.',
          ),
        ),
      ]),
      FromEmailAddress: v.intersect([
        EmailAddressSchema,
        v.pipe(
          v.any(),
          v.description(
            'The sender address that you specified for the predictive inbox placement test.',
          ),
        ),
      ]),
      CreateDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time when the predictive inbox placement test was created, in Unix time format.',
          ),
        ),
      ]),
      DeliverabilityTestStatus: v.intersect([
        DeliverabilityTestStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the predictive inbox placement test. If the status is <code>IN_PROGRESS</code>, then the predictive inbox placement test is currently running. Predictive inbox placement tests are usually complete within 24 hours of creating the test. If the status is <code>COMPLETE</code>, then the test is finished, and you can use the <code>GetDeliverabilityTestReport</code> to view the results of the test.',
          ),
        ),
      ]),
    }),
  ),
  v.description('An object that contains metadata related to a predictive inbox placement test.'),
)

export type DeliverabilityTestReport = v.InferOutput<typeof DeliverabilityTestReportSchema>

export const PercentageSchema = v.pipe(
  v.number(),
  v.description('An object that contains information about inbox placement percentages.'),
)

export type Percentage = v.InferOutput<typeof PercentageSchema>

export const PlacementStatisticsSchema = v.pipe(
  v.partial(
    v.object({
      InboxPercentage: v.intersect([
        PercentageSchema,
        v.pipe(
          v.any(),
          v.description(
            "The percentage of emails that arrived in recipients' inboxes during the predictive inbox placement test.",
          ),
        ),
      ]),
      SpamPercentage: v.intersect([
        PercentageSchema,
        v.pipe(
          v.any(),
          v.description(
            "The percentage of emails that arrived in recipients' spam or junk mail folders during the predictive inbox placement test.",
          ),
        ),
      ]),
      MissingPercentage: v.intersect([
        PercentageSchema,
        v.pipe(
          v.any(),
          v.description(
            "The percentage of emails that didn't arrive in recipients' inboxes at all during the predictive inbox placement test.",
          ),
        ),
      ]),
      SpfPercentage: v.intersect([
        PercentageSchema,
        v.pipe(
          v.any(),
          v.description(
            'The percentage of emails that were authenticated by using Sender Policy Framework (SPF) during the predictive inbox placement test.',
          ),
        ),
      ]),
      DkimPercentage: v.intersect([
        PercentageSchema,
        v.pipe(
          v.any(),
          v.description(
            'The percentage of emails that were authenticated by using DomainKeys Identified Mail (DKIM) during the predictive inbox placement test.',
          ),
        ),
      ]),
    }),
  ),
  v.description('An object that contains inbox placement data for an email provider.'),
)

export type PlacementStatistics = v.InferOutput<typeof PlacementStatisticsSchema>

export const IspPlacementSchema = v.pipe(
  v.partial(
    v.object({
      IspName: v.intersect([
        IspNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the email provider that the inbox placement data applies to.'),
        ),
      ]),
      PlacementStatistics: v.intersect([
        PlacementStatisticsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that contains inbox placement metrics for a specific email provider.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An object that describes how email sent during the predictive inbox placement test was handled by a certain email provider.',
  ),
)

export type IspPlacement = v.InferOutput<typeof IspPlacementSchema>

export const IspPlacementsSchema = v.array(IspPlacementSchema)

export type IspPlacements = v.InferOutput<typeof IspPlacementsSchema>

export const MessageContentSchema = v.pipe(
  v.string(),
  v.description('The body of an email message.'),
)

export type MessageContent = v.InferOutput<typeof MessageContentSchema>

export const GetDeliverabilityTestReportResponseSchema = v.pipe(
  v.object({
    DeliverabilityTestReport: v.intersect([
      DeliverabilityTestReportSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object that contains the results of the predictive inbox placement test.',
        ),
      ),
    ]),
    OverallPlacement: v.intersect([
      PlacementStatisticsSchema,
      v.pipe(
        v.any(),
        v.description(
          "An object that specifies how many test messages that were sent during the predictive inbox placement test were delivered to recipients' inboxes, how many were sent to recipients' spam folders, and how many weren't delivered.",
        ),
      ),
    ]),
    IspPlacements: v.intersect([
      IspPlacementsSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object that describes how the test email was handled by several email providers, including Gmail, Hotmail, Yahoo, AOL, and others.',
        ),
      ),
    ]),
    Message: v.optional(
      v.intersect([
        MessageContentSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that contains the message that you sent when you performed this predictive inbox placement test.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of objects that define the tags (keys and values) that are associated with the predictive inbox placement test.',
          ),
        ),
      ]),
    ),
  }),
  v.description('The results of the predictive inbox placement test.'),
)

export type GetDeliverabilityTestReportResponse = v.InferOutput<
  typeof GetDeliverabilityTestReportResponseSchema
>

export const CampaignIdSchema = v.string()

export type CampaignId = v.InferOutput<typeof CampaignIdSchema>

export const ImageUrlSchema = v.string()

export type ImageUrl = v.InferOutput<typeof ImageUrlSchema>

export const SubjectSchema = v.string()

export type Subject = v.InferOutput<typeof SubjectSchema>

export const IdentitySchema = v.string()

export type Identity = v.InferOutput<typeof IdentitySchema>

export const IpListSchema = v.array(IpSchema)

export type IpList = v.InferOutput<typeof IpListSchema>

export const VolumeSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description('An object that contains information about inbox placement volume.'),
)

export type Volume = v.InferOutput<typeof VolumeSchema>

export const EspSchema = v.string()

export type Esp = v.InferOutput<typeof EspSchema>

export const EspsSchema = v.array(EspSchema)

export type Esps = v.InferOutput<typeof EspsSchema>

export const DomainDeliverabilityCampaignSchema = v.pipe(
  v.partial(
    v.object({
      CampaignId: v.intersect([
        CampaignIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the campaign. Amazon Pinpoint automatically generates and assigns this identifier to a campaign. This value is not the same as the campaign identifier that Amazon Pinpoint assigns to campaigns that you create and manage by using the Amazon Pinpoint API or the Amazon Pinpoint console.',
          ),
        ),
      ]),
      ImageUrl: v.intersect([
        ImageUrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL of an image that contains a snapshot of the email message that was sent.',
          ),
        ),
      ]),
      Subject: v.intersect([
        SubjectSchema,
        v.pipe(v.any(), v.description('The subject line, or title, of the email message.')),
      ]),
      FromAddress: v.intersect([
        IdentitySchema,
        v.pipe(
          v.any(),
          v.description('The verified email address that the email message was sent from.'),
        ),
      ]),
      SendingIps: v.intersect([
        IpListSchema,
        v.pipe(
          v.any(),
          v.description('The IP addresses that were used to send the email message.'),
        ),
      ]),
      FirstSeenDateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            "The first time, in Unix time format, when the email message was delivered to any recipient's inbox. This value can help you determine how long it took for a campaign to deliver an email message.",
          ),
        ),
      ]),
      LastSeenDateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            "The last time, in Unix time format, when the email message was delivered to any recipient's inbox. This value can help you determine how long it took for a campaign to deliver an email message.",
          ),
        ),
      ]),
      InboxCount: v.intersect([
        VolumeSchema,
        v.pipe(
          v.any(),
          v.description('The number of email messages that were delivered to recipients’ inboxes.'),
        ),
      ]),
      SpamCount: v.intersect([
        VolumeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The number of email messages that were delivered to recipients' spam or junk mail folders.",
          ),
        ),
      ]),
      ReadRate: v.intersect([
        PercentageSchema,
        v.pipe(
          v.any(),
          v.description(
            'The percentage of email messages that were opened by recipients. Due to technical limitations, this value only includes recipients who opened the message by using an email client that supports images.',
          ),
        ),
      ]),
      DeleteRate: v.intersect([
        PercentageSchema,
        v.pipe(
          v.any(),
          v.description(
            'The percentage of email messages that were deleted by recipients, without being opened first. Due to technical limitations, this value only includes recipients who opened the message by using an email client that supports images.',
          ),
        ),
      ]),
      ReadDeleteRate: v.intersect([
        PercentageSchema,
        v.pipe(
          v.any(),
          v.description(
            'The percentage of email messages that were opened and then deleted by recipients. Due to technical limitations, this value only includes recipients who opened the message by using an email client that supports images.',
          ),
        ),
      ]),
      ProjectedVolume: v.intersect([
        VolumeSchema,
        v.pipe(
          v.any(),
          v.description('The projected number of recipients that the email message was sent to.'),
        ),
      ]),
      Esps: v.intersect([
        EspsSchema,
        v.pipe(v.any(), v.description('The major email providers who handled the email message.')),
      ]),
    }),
  ),
  v.description(
    'An object that contains the deliverability data for a specific campaign. This data is available for a campaign only if the campaign sent email by using a domain that the Deliverability dashboard is enabled for (<code>PutDeliverabilityDashboardOption</code> operation).',
  ),
)

export type DomainDeliverabilityCampaign = v.InferOutput<typeof DomainDeliverabilityCampaignSchema>

export const GetDomainDeliverabilityCampaignResponseSchema = v.pipe(
  v.object({
    DomainDeliverabilityCampaign: v.intersect([
      DomainDeliverabilityCampaignSchema,
      v.pipe(
        v.any(),
        v.description('An object that contains the deliverability data for the campaign.'),
      ),
    ]),
  }),
  v.description(
    'An object that contains all the deliverability data for a specific campaign. This data is available for a campaign only if the campaign sent email by using a domain that the Deliverability dashboard is enabled for (<code>PutDeliverabilityDashboardOption</code> operation).',
  ),
)

export type GetDomainDeliverabilityCampaignResponse = v.InferOutput<
  typeof GetDomainDeliverabilityCampaignResponseSchema
>

export const VolumeStatisticsSchema = v.pipe(
  v.partial(
    v.object({
      InboxRawCount: v.intersect([
        VolumeSchema,
        v.pipe(
          v.any(),
          v.description("The total number of emails that arrived in recipients' inboxes."),
        ),
      ]),
      SpamRawCount: v.intersect([
        VolumeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The total number of emails that arrived in recipients' spam or junk mail folders.",
          ),
        ),
      ]),
      ProjectedInbox: v.intersect([
        VolumeSchema,
        v.pipe(
          v.any(),
          v.description(
            "An estimate of the percentage of emails sent from the current domain that will arrive in recipients' inboxes.",
          ),
        ),
      ]),
      ProjectedSpam: v.intersect([
        VolumeSchema,
        v.pipe(
          v.any(),
          v.description(
            "An estimate of the percentage of emails sent from the current domain that will arrive in recipients' spam or junk mail folders.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An object that contains information about the amount of email that was delivered to recipients.',
  ),
)

export type VolumeStatistics = v.InferOutput<typeof VolumeStatisticsSchema>

export const DomainIspPlacementSchema = v.pipe(
  v.partial(
    v.object({
      IspName: v.intersect([
        IspNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the email provider that the inbox placement data applies to.'),
        ),
      ]),
      InboxRawCount: v.intersect([
        VolumeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The total number of messages that were sent from the selected domain to the specified email provider that arrived in recipients' inboxes.",
          ),
        ),
      ]),
      SpamRawCount: v.intersect([
        VolumeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The total number of messages that were sent from the selected domain to the specified email provider that arrived in recipients' spam or junk mail folders.",
          ),
        ),
      ]),
      InboxPercentage: v.intersect([
        PercentageSchema,
        v.pipe(
          v.any(),
          v.description(
            "The percentage of messages that were sent from the selected domain to the specified email provider that arrived in recipients' inboxes.",
          ),
        ),
      ]),
      SpamPercentage: v.intersect([
        PercentageSchema,
        v.pipe(
          v.any(),
          v.description(
            "The percentage of messages that were sent from the selected domain to the specified email provider that arrived in recipients' spam or junk mail folders.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An object that contains inbox placement data for email sent from one of your email domains to a specific email provider.',
  ),
)

export type DomainIspPlacement = v.InferOutput<typeof DomainIspPlacementSchema>

export const DomainIspPlacementsSchema = v.array(DomainIspPlacementSchema)

export type DomainIspPlacements = v.InferOutput<typeof DomainIspPlacementsSchema>

export const OverallVolumeSchema = v.pipe(
  v.partial(
    v.object({
      VolumeStatistics: v.intersect([
        VolumeStatisticsSchema,
        v.pipe(
          v.any(),
          v.description(
            "An object that contains information about the numbers of messages that arrived in recipients' inboxes and junk mail folders.",
          ),
        ),
      ]),
      ReadRatePercent: v.intersect([
        PercentageSchema,
        v.pipe(
          v.any(),
          v.description(
            'The percentage of emails that were sent from the domain that were read by their recipients.',
          ),
        ),
      ]),
      DomainIspPlacements: v.intersect([
        DomainIspPlacementsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that contains inbox and junk mail placement metrics for individual email providers.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An object that contains information about email that was sent from the selected domain.',
  ),
)

export type OverallVolume = v.InferOutput<typeof OverallVolumeSchema>

export const DailyVolumeSchema = v.pipe(
  v.partial(
    v.object({
      StartDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The date that the DailyVolume metrics apply to, in Unix time.'),
        ),
      ]),
      VolumeStatistics: v.intersect([
        VolumeStatisticsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that contains inbox placement metrics for a specific day in the analysis period.',
          ),
        ),
      ]),
      DomainIspPlacements: v.intersect([
        DomainIspPlacementsSchema,
        v.pipe(
          v.any(),
          v.description(
            "An object that contains inbox placement metrics for a specified day in the analysis period, broken out by the recipient's email provider.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An object that contains information about the volume of email sent on each day of the analysis period.',
  ),
)

export type DailyVolume = v.InferOutput<typeof DailyVolumeSchema>

export const DailyVolumesSchema = v.array(DailyVolumeSchema)

export type DailyVolumes = v.InferOutput<typeof DailyVolumesSchema>

export const GetDomainStatisticsReportResponseSchema = v.pipe(
  v.object({
    OverallVolume: v.intersect([
      OverallVolumeSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object that contains deliverability metrics for the domain that you specified. The data in this object is a summary of all of the data that was collected from the <code>StartDate</code> to the <code>EndDate</code>.',
        ),
      ),
    ]),
    DailyVolumes: v.intersect([
      DailyVolumesSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object that contains deliverability metrics for the domain that you specified. This object contains data for each day, starting on the <code>StartDate</code> and ending on the <code>EndDate</code>.',
        ),
      ),
    ]),
  }),
  v.description(
    'An object that includes statistics that are related to the domain that you specified.',
  ),
)

export type GetDomainStatisticsReportResponse = v.InferOutput<
  typeof GetDomainStatisticsReportResponseSchema
>

export const MailFromDomainNameSchema = v.pipe(
  v.string(),
  v.description('The domain that you want to use as a MAIL FROM domain.'),
)

export type MailFromDomainName = v.InferOutput<typeof MailFromDomainNameSchema>

export const MailFromDomainStatusSchema = v.pipe(
  v.picklist(['PENDING', 'SUCCESS', 'FAILED', 'TEMPORARY_FAILURE']),
  v.description(
    "<p>The status of the MAIL FROM domain. This status can have the following values:</p> <ul> <li> <p> <code>PENDING</code> – Amazon Pinpoint hasn't started searching for the MX record yet.</p> </li> <li> <p> <code>SUCCESS</code> – Amazon Pinpoint detected the required MX record for the MAIL FROM domain.</p> </li> <li> <p> <code>FAILED</code> – Amazon Pinpoint can't find the required MX record, or the record no longer exists.</p> </li> <li> <p> <code>TEMPORARY_FAILURE</code> – A temporary issue occurred, which prevented Amazon Pinpoint from determining the status of the MAIL FROM domain.</p> </li> </ul>",
  ),
)

export type MailFromDomainStatus = v.InferOutput<typeof MailFromDomainStatusSchema>

export const BehaviorOnMxFailureSchema = v.pipe(
  v.picklist(['USE_DEFAULT_VALUE', 'REJECT_MESSAGE']),
  v.description(
    "<p>The action that you want Amazon Pinpoint to take if it can't read the required MX record for a custom MAIL FROM domain. When you set this value to <code>UseDefaultValue</code>, Amazon Pinpoint uses <i>amazonses.com</i> as the MAIL FROM domain. When you set this value to <code>RejectMessage</code>, Amazon Pinpoint returns a <code>MailFromDomainNotVerified</code> error, and doesn't attempt to deliver the email.</p> <p>These behaviors are taken when the custom MAIL FROM domain configuration is in the <code>Pending</code>, <code>Failed</code>, and <code>TemporaryFailure</code> states.</p>",
  ),
)

export type BehaviorOnMxFailure = v.InferOutput<typeof BehaviorOnMxFailureSchema>

export const MailFromAttributesSchema = v.pipe(
  v.object({
    MailFromDomain: v.intersect([
      MailFromDomainNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of a domain that an email identity uses as a custom MAIL FROM domain.',
        ),
      ),
    ]),
    MailFromDomainStatus: v.intersect([
      MailFromDomainStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The status of the MAIL FROM domain. This status can have the following values:</p> <ul> <li> <p> <code>PENDING</code> – Amazon Pinpoint hasn't started searching for the MX record yet.</p> </li> <li> <p> <code>SUCCESS</code> – Amazon Pinpoint detected the required MX record for the MAIL FROM domain.</p> </li> <li> <p> <code>FAILED</code> – Amazon Pinpoint can't find the required MX record, or the record no longer exists.</p> </li> <li> <p> <code>TEMPORARY_FAILURE</code> – A temporary issue occurred, which prevented Amazon Pinpoint from determining the status of the MAIL FROM domain.</p> </li> </ul>",
        ),
      ),
    ]),
    BehaviorOnMxFailure: v.intersect([
      BehaviorOnMxFailureSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The action that Amazon Pinpoint to takes if it can't read the required MX record for a custom MAIL FROM domain. When you set this value to <code>UseDefaultValue</code>, Amazon Pinpoint uses <i>amazonses.com</i> as the MAIL FROM domain. When you set this value to <code>RejectMessage</code>, Amazon Pinpoint returns a <code>MailFromDomainNotVerified</code> error, and doesn't attempt to deliver the email.</p> <p>These behaviors are taken when the custom MAIL FROM domain configuration is in the <code>Pending</code>, <code>Failed</code>, and <code>TemporaryFailure</code> states.</p>",
        ),
      ),
    ]),
  }),
  v.description('A list of attributes that are associated with a MAIL FROM domain.'),
)

export type MailFromAttributes = v.InferOutput<typeof MailFromAttributesSchema>

export const GetEmailIdentityResponseSchema = v.pipe(
  v.partial(
    v.object({
      IdentityType: v.intersect([
        IdentityTypeSchema,
        v.pipe(v.any(), v.description('The email identity type.')),
      ]),
      FeedbackForwardingStatus: v.intersect([
        EnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The feedback forwarding configuration for the identity.</p> <p>If the value is <code>true</code>, Amazon Pinpoint sends you email notifications when bounce or complaint events occur. Amazon Pinpoint sends this notification to the address that you specified in the Return-Path header of the original email.</p> <p>When you set this value to <code>false</code>, Amazon Pinpoint sends notifications through other mechanisms, such as by notifying an Amazon SNS topic or another event destination. You're required to have a method of tracking bounces and complaints. If you haven't set up another mechanism for receiving bounce or complaint notifications, Amazon Pinpoint sends an email notification when these events occur (even if this setting is disabled).</p>",
          ),
        ),
      ]),
      VerifiedForSendingStatus: v.intersect([
        EnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether or not the identity is verified. In Amazon Pinpoint, you can only send email from verified email addresses or domains. For more information about verifying identities, see the <a href="https://docs.aws.amazon.com/pinpoint/latest/userguide/channels-email-manage-verify.html">Amazon Pinpoint User Guide</a>.',
          ),
        ),
      ]),
      DkimAttributes: v.intersect([
        DkimAttributesSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that contains information about the DKIM attributes for the identity. This object includes the tokens that you use to create the CNAME records that are required to complete the DKIM verification process.',
          ),
        ),
      ]),
      MailFromAttributes: v.intersect([
        MailFromAttributesSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that contains information about the Mail-From attributes for the email identity.',
          ),
        ),
      ]),
      Tags: v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of objects that define the tags (keys and values) that are associated with the email identity.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Details about an email identity.'),
)

export type GetEmailIdentityResponse = v.InferOutput<typeof GetEmailIdentityResponseSchema>

export const ConfigurationSetNameListSchema = v.array(ConfigurationSetNameSchema)

export type ConfigurationSetNameList = v.InferOutput<typeof ConfigurationSetNameListSchema>

export const ListConfigurationSetsResponseSchema = v.pipe(
  v.partial(
    v.object({
      ConfigurationSets: v.intersect([
        ConfigurationSetNameListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array that contains all of the configuration sets in your Amazon Pinpoint account in the current AWS Region.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates that there are additional configuration sets to list. To view additional configuration sets, issue another request to <code>ListConfigurationSets</code>, and pass this token in the <code>NextToken</code> parameter.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A list of configuration sets in your Amazon Pinpoint account in the current AWS Region.',
  ),
)

export type ListConfigurationSetsResponse = v.InferOutput<
  typeof ListConfigurationSetsResponseSchema
>

export const ListOfDedicatedIpPoolsSchema = v.pipe(
  v.array(PoolNameSchema),
  v.description(
    'A list of dedicated IP pools that are associated with your Amazon Pinpoint account.',
  ),
)

export type ListOfDedicatedIpPools = v.InferOutput<typeof ListOfDedicatedIpPoolsSchema>

export const ListDedicatedIpPoolsResponseSchema = v.pipe(
  v.partial(
    v.object({
      DedicatedIpPools: v.intersect([
        ListOfDedicatedIpPoolsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of all of the dedicated IP pools that are associated with your Amazon Pinpoint account.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates that there are additional IP pools to list. To view additional IP pools, issue another request to <code>ListDedicatedIpPools</code>, passing this token in the <code>NextToken</code> parameter.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A list of dedicated IP pools.'),
)

export type ListDedicatedIpPoolsResponse = v.InferOutput<typeof ListDedicatedIpPoolsResponseSchema>

export const DeliverabilityTestReportsSchema = v.array(DeliverabilityTestReportSchema)

export type DeliverabilityTestReports = v.InferOutput<typeof DeliverabilityTestReportsSchema>

export const ListDeliverabilityTestReportsResponseSchema = v.pipe(
  v.object({
    DeliverabilityTestReports: v.intersect([
      DeliverabilityTestReportsSchema,
      v.pipe(
        v.any(),
        v.description(
          "An object that contains a lists of predictive inbox placement tests that you've performed.",
        ),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates that there are additional predictive inbox placement tests to list. To view additional predictive inbox placement tests, issue another request to <code>ListDeliverabilityTestReports</code>, and pass this token in the <code>NextToken</code> parameter.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'A list of the predictive inbox placement test reports that are available for your account, regardless of whether or not those tests are complete.',
  ),
)

export type ListDeliverabilityTestReportsResponse = v.InferOutput<
  typeof ListDeliverabilityTestReportsResponseSchema
>

export const DomainDeliverabilityCampaignListSchema = v.pipe(
  v.array(DomainDeliverabilityCampaignSchema),
  v.description('<p/>'),
)

export type DomainDeliverabilityCampaignList = v.InferOutput<
  typeof DomainDeliverabilityCampaignListSchema
>

export const ListDomainDeliverabilityCampaignsResponseSchema = v.pipe(
  v.object({
    DomainDeliverabilityCampaigns: v.intersect([
      DomainDeliverabilityCampaignListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of responses, one for each campaign that used the domain to send email during the specified time range.',
        ),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that’s returned from a previous call to the <code>ListDomainDeliverabilityCampaigns</code> operation. This token indicates the position of the campaign in the list of campaigns.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'An array of objects that provide deliverability data for all the campaigns that used a specific domain to send email during a specified time range. This data is available for a domain only if you enabled the Deliverability dashboard (<code>PutDeliverabilityDashboardOption</code> operation) for the domain.',
  ),
)

export type ListDomainDeliverabilityCampaignsResponse = v.InferOutput<
  typeof ListDomainDeliverabilityCampaignsResponseSchema
>

export const IdentityInfoSchema = v.pipe(
  v.partial(
    v.object({
      IdentityType: v.intersect([
        IdentityTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The email identity type. The identity type can be one of the following:</p> <ul> <li> <p> <code>EMAIL_ADDRESS</code> – The identity is an email address.</p> </li> <li> <p> <code>DOMAIN</code> – The identity is a domain.</p> </li> <li> <p> <code>MANAGED_DOMAIN</code> – The identity is a domain that is managed by AWS.</p> </li> </ul>',
          ),
        ),
      ]),
      IdentityName: v.intersect([
        IdentitySchema,
        v.pipe(v.any(), v.description('The address or domain of the identity.')),
      ]),
      SendingEnabled: v.intersect([
        EnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates whether or not you can send email from the identity.</p> <p>In Amazon Pinpoint, an identity is an email address or domain that you send email from. Before you can send email from an identity, you have to demostrate that you own the identity, and that you authorize Amazon Pinpoint to send email from that identity.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about an email identity.'),
)

export type IdentityInfo = v.InferOutput<typeof IdentityInfoSchema>

export const IdentityInfoListSchema = v.array(IdentityInfoSchema)

export type IdentityInfoList = v.InferOutput<typeof IdentityInfoListSchema>

export const ListEmailIdentitiesResponseSchema = v.pipe(
  v.partial(
    v.object({
      EmailIdentities: v.intersect([
        IdentityInfoListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array that includes all of the identities associated with your Amazon Pinpoint account.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates that there are additional configuration sets to list. To view additional configuration sets, issue another request to <code>ListEmailIdentities</code>, and pass this token in the <code>NextToken</code> parameter.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "A list of all of the identities that you've attempted to verify for use with Amazon Pinpoint, regardless of whether or not those identities were successfully verified.",
  ),
)

export type ListEmailIdentitiesResponse = v.InferOutput<typeof ListEmailIdentitiesResponseSchema>

export const ListTagsForResourceResponseSchema = v.object({
  Tags: v.intersect([
    TagListSchema,
    v.pipe(
      v.any(),
      v.description(
        'An array that lists all the tags that are associated with the resource. Each tag consists of a required tag key (<code>Key</code>) and an associated tag value (<code>Value</code>)',
      ),
    ),
  ]),
})

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const PutAccountDedicatedIpWarmupAttributesResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  ),
)

export type PutAccountDedicatedIpWarmupAttributesResponse = v.InferOutput<
  typeof PutAccountDedicatedIpWarmupAttributesResponseSchema
>

export const PutAccountSendingAttributesResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  ),
)

export type PutAccountSendingAttributesResponse = v.InferOutput<
  typeof PutAccountSendingAttributesResponseSchema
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

export const PutConfigurationSetReputationOptionsResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  ),
)

export type PutConfigurationSetReputationOptionsResponse = v.InferOutput<
  typeof PutConfigurationSetReputationOptionsResponseSchema
>

export const PutConfigurationSetSendingOptionsResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  ),
)

export type PutConfigurationSetSendingOptionsResponse = v.InferOutput<
  typeof PutConfigurationSetSendingOptionsResponseSchema
>

export const PutConfigurationSetTrackingOptionsResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  ),
)

export type PutConfigurationSetTrackingOptionsResponse = v.InferOutput<
  typeof PutConfigurationSetTrackingOptionsResponseSchema
>

export const PutDedicatedIpInPoolResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  ),
)

export type PutDedicatedIpInPoolResponse = v.InferOutput<typeof PutDedicatedIpInPoolResponseSchema>

export const PutDedicatedIpWarmupAttributesResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  ),
)

export type PutDedicatedIpWarmupAttributesResponse = v.InferOutput<
  typeof PutDedicatedIpWarmupAttributesResponseSchema
>

export const PutDeliverabilityDashboardOptionResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A response that indicates whether the Deliverability dashboard is enabled for your Amazon Pinpoint account.',
  ),
)

export type PutDeliverabilityDashboardOptionResponse = v.InferOutput<
  typeof PutDeliverabilityDashboardOptionResponseSchema
>

export const PutEmailIdentityDkimAttributesResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  ),
)

export type PutEmailIdentityDkimAttributesResponse = v.InferOutput<
  typeof PutEmailIdentityDkimAttributesResponseSchema
>

export const PutEmailIdentityFeedbackAttributesResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  ),
)

export type PutEmailIdentityFeedbackAttributesResponse = v.InferOutput<
  typeof PutEmailIdentityFeedbackAttributesResponseSchema
>

export const PutEmailIdentityMailFromAttributesResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  ),
)

export type PutEmailIdentityMailFromAttributesResponse = v.InferOutput<
  typeof PutEmailIdentityMailFromAttributesResponseSchema
>

export const OutboundMessageIdSchema = v.string()

export type OutboundMessageId = v.InferOutput<typeof OutboundMessageIdSchema>

export const SendEmailResponseSchema = v.pipe(
  v.partial(
    v.object({
      MessageId: v.intersect([
        OutboundMessageIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A unique identifier for the message that is generated when Amazon Pinpoint accepts the message.</p> <note> <p>It is possible for Amazon Pinpoint to accept a message without sending it. This can happen when the message you're trying to send has an attachment doesn't pass a virus check, or when you send a templated email that contains invalid personalization content, for example.</p> </note>",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A unique message ID that you receive when Amazon Pinpoint accepts an email for sending.',
  ),
)

export type SendEmailResponse = v.InferOutput<typeof SendEmailResponseSchema>

export const EmailAddressListSchema = v.array(EmailAddressSchema)

export type EmailAddressList = v.InferOutput<typeof EmailAddressListSchema>

export const MessageTagNameSchema = v.pipe(
  v.string(),
  v.description(
    '<p>The name of the message tag. The message tag name has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>',
  ),
)

export type MessageTagName = v.InferOutput<typeof MessageTagNameSchema>

export const MessageTagValueSchema = v.pipe(
  v.string(),
  v.description(
    '<p>The value of the message tag. The message tag value has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>',
  ),
)

export type MessageTagValue = v.InferOutput<typeof MessageTagValueSchema>

export const MessageTagSchema = v.pipe(
  v.object({
    Name: v.intersect([
      MessageTagNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the message tag. The message tag name has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>',
        ),
      ),
    ]),
    Value: v.intersect([
      MessageTagValueSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The value of the message tag. The message tag value has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.description(
    'Contains the name and value of a tag that you apply to an email. You can use message tags when you publish email sending events. ',
  ),
)

export type MessageTag = v.InferOutput<typeof MessageTagSchema>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const UpdateConfigurationSetEventDestinationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  ),
)

export type UpdateConfigurationSetEventDestinationResponse = v.InferOutput<
  typeof UpdateConfigurationSetEventDestinationResponseSchema
>

export const BlacklistItemNamesSchema = v.array(BlacklistItemNameSchema)

export type BlacklistItemNames = v.InferOutput<typeof BlacklistItemNamesSchema>

export const EventDestinationDefinitionSchema = v.pipe(
  v.partial(
    v.object({
      Enabled: v.intersect([
        EnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>If <code>true</code>, the event destination is enabled. When the event destination is enabled, the specified event types are sent to the destinations in this <code>EventDestinationDefinition</code>.</p> <p>If <code>false</code>, the event destination is disabled. When the event destination is disabled, events aren't sent to the specified destinations.</p>",
          ),
        ),
      ]),
      MatchingEventTypes: v.intersect([
        EventTypesSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array that specifies which events Amazon Pinpoint should send to the destinations in this <code>EventDestinationDefinition</code>.',
          ),
        ),
      ]),
      KinesisFirehoseDestination: v.intersect([
        KinesisFirehoseDestinationSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that defines an Amazon Kinesis Data Firehose destination for email events. You can use Amazon Kinesis Data Firehose to stream data to other services, such as Amazon S3 and Amazon Redshift.',
          ),
        ),
      ]),
      CloudWatchDestination: v.intersect([
        CloudWatchDestinationSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that defines an Amazon CloudWatch destination for email events. You can use Amazon CloudWatch to monitor and gain insights on your email sending metrics.',
          ),
        ),
      ]),
      SnsDestination: v.intersect([
        SnsDestinationSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that defines an Amazon SNS destination for email events. You can use Amazon SNS to send notification when certain email events occur.',
          ),
        ),
      ]),
      PinpointDestination: v.intersect([
        PinpointDestinationSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that defines a Amazon Pinpoint destination for email events. You can use Amazon Pinpoint events to create attributes in Amazon Pinpoint projects. You can use these attributes to create segments for your campaigns.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An object that defines the event destination. Specifically, it defines which services receive events from emails sent using the configuration set that the event destination is associated with. Also defines the types of events that are sent to the event destination.',
  ),
)

export type EventDestinationDefinition = v.InferOutput<typeof EventDestinationDefinitionSchema>

export const CreateConfigurationSetEventDestinationRequestSchema = v.pipe(
  v.object({
    EventDestinationName: v.intersect([
      EventDestinationNameSchema,
      v.pipe(
        v.any(),
        v.description('A name that identifies the event destination within the configuration set.'),
      ),
    ]),
    EventDestination: v.intersect([
      EventDestinationDefinitionSchema,
      v.pipe(v.any(), v.description('An object that defines the event destination.')),
    ]),
  }),
  v.description('A request to add an event destination to a configuration set.'),
)

export type CreateConfigurationSetEventDestinationRequest = v.InferOutput<
  typeof CreateConfigurationSetEventDestinationRequestSchema
>

export const CreateConfigurationSetRequestSchema = v.pipe(
  v.object({
    ConfigurationSetName: v.intersect([
      ConfigurationSetNameSchema,
      v.pipe(v.any(), v.description('The name of the configuration set.')),
    ]),
    TrackingOptions: v.optional(
      v.intersect([
        TrackingOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that defines the open and click tracking options for emails that you send using the configuration set.',
          ),
        ),
      ]),
    ),
    DeliveryOptions: v.optional(
      v.intersect([
        DeliveryOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that defines the dedicated IP pool that is used to send emails that you send using the configuration set.',
          ),
        ),
      ]),
    ),
    ReputationOptions: v.optional(
      v.intersect([
        ReputationOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that defines whether or not Amazon Pinpoint collects reputation metrics for the emails that you send that use the configuration set.',
          ),
        ),
      ]),
    ),
    SendingOptions: v.optional(
      v.intersect([
        SendingOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that defines whether or not Amazon Pinpoint can send email that you send using the configuration set.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of objects that define the tags (keys and values) that you want to associate with the configuration set.',
          ),
        ),
      ]),
    ),
  }),
  v.description('A request to create a configuration set.'),
)

export type CreateConfigurationSetRequest = v.InferOutput<
  typeof CreateConfigurationSetRequestSchema
>

export const CreateDedicatedIpPoolRequestSchema = v.pipe(
  v.object({
    PoolName: v.intersect([
      PoolNameSchema,
      v.pipe(v.any(), v.description('The name of the dedicated IP pool.')),
    ]),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that defines the tags (keys and values) that you want to associate with the pool.',
          ),
        ),
      ]),
    ),
  }),
  v.description('A request to create a new dedicated IP pool.'),
)

export type CreateDedicatedIpPoolRequest = v.InferOutput<typeof CreateDedicatedIpPoolRequestSchema>

export const EmailContentSchema = v.pipe(
  v.partial(
    v.object({
      Simple: v.intersect([
        MessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'The simple email message. The message consists of a subject and a message body.',
          ),
        ),
      ]),
      Raw: v.intersect([
        RawMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The raw email message. The message has to meet the following criteria:</p> <ul> <li> <p>The message has to contain a header and a body, separated by one blank line.</p> </li> <li> <p>All of the required header fields must be present in the message.</p> </li> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>If you include attachments, they must be in a file format that Amazon Pinpoint supports. </p> </li> <li> <p>The entire message must be Base64 encoded.</p> </li> <li> <p>If any of the MIME parts in your message contain content that is outside of the 7-bit ASCII character range, you should encode that content to ensure that recipients\' email clients render the message properly.</p> </li> <li> <p>The length of any single line of text in the message can\'t exceed 1,000 characters. This restriction is defined in <a href="https://tools.ietf.org/html/rfc5321">RFC 5321</a>.</p> </li> </ul>',
          ),
        ),
      ]),
      Template: v.intersect([
        TemplateSchema,
        v.pipe(v.any(), v.description('The template to use for the email message.')),
      ]),
    }),
  ),
  v.description(
    'An object that defines the entire content of the email, including the message headers and the body content. You can create a simple email message, in which you specify the subject and the text and HTML versions of the message body. You can also create raw messages, in which you specify a complete MIME-formatted message. Raw messages can include attachments and custom headers.',
  ),
)

export type EmailContent = v.InferOutput<typeof EmailContentSchema>

export const CreateDeliverabilityTestReportRequestSchema = v.pipe(
  v.object({
    ReportName: v.optional(
      v.intersect([
        ReportNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique name that helps you to identify the predictive inbox placement test when you retrieve the results.',
          ),
        ),
      ]),
    ),
    FromEmailAddress: v.intersect([
      EmailAddressSchema,
      v.pipe(
        v.any(),
        v.description(
          'The email address that the predictive inbox placement test email was sent from.',
        ),
      ),
    ]),
    Content: v.intersect([
      EmailContentSchema,
      v.pipe(
        v.any(),
        v.description(
          'The HTML body of the message that you sent when you performed the predictive inbox placement test.',
        ),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of objects that define the tags (keys and values) that you want to associate with the predictive inbox placement test.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'A request to perform a predictive inbox placement test. Predictive inbox placement tests can help you predict how your messages will be handled by various email providers around the world. When you perform a predictive inbox placement test, you provide a sample message that contains the content that you plan to send to your customers. Amazon Pinpoint then sends that message to special email addresses spread across several major email providers. After about 24 hours, the test is complete, and you can use the <code>GetDeliverabilityTestReport</code> operation to view the results of the test.',
  ),
)

export type CreateDeliverabilityTestReportRequest = v.InferOutput<
  typeof CreateDeliverabilityTestReportRequestSchema
>

export const CreateEmailIdentityRequestSchema = v.pipe(
  v.object({
    EmailIdentity: v.intersect([
      IdentitySchema,
      v.pipe(v.any(), v.description('The email address or domain that you want to verify.')),
    ]),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of objects that define the tags (keys and values) that you want to associate with the email identity.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'A request to begin the verification process for an email identity (an email address or domain).',
  ),
)

export type CreateEmailIdentityRequest = v.InferOutput<typeof CreateEmailIdentityRequestSchema>

export const DeleteConfigurationSetEventDestinationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A request to delete an event destination from a configuration set.'),
)

export type DeleteConfigurationSetEventDestinationRequest = v.InferOutput<
  typeof DeleteConfigurationSetEventDestinationRequestSchema
>

export const DeleteConfigurationSetRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A request to delete a configuration set.'),
)

export type DeleteConfigurationSetRequest = v.InferOutput<
  typeof DeleteConfigurationSetRequestSchema
>

export const DeleteDedicatedIpPoolRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A request to delete a dedicated IP pool.'),
)

export type DeleteDedicatedIpPoolRequest = v.InferOutput<typeof DeleteDedicatedIpPoolRequestSchema>

export const DeleteEmailIdentityRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A request to delete an existing email identity. When you delete an identity, you lose the ability to use Amazon Pinpoint to send email from that identity. You can restore your ability to send email by completing the verification process for the identity again.',
  ),
)

export type DeleteEmailIdentityRequest = v.InferOutput<typeof DeleteEmailIdentityRequestSchema>

export const DestinationSchema = v.pipe(
  v.partial(
    v.object({
      ToAddresses: v.intersect([
        EmailAddressListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array that contains the email addresses of the "To" recipients for the email.',
          ),
        ),
      ]),
      CcAddresses: v.intersect([
        EmailAddressListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array that contains the email addresses of the "CC" (carbon copy) recipients for the email.',
          ),
        ),
      ]),
      BccAddresses: v.intersect([
        EmailAddressListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array that contains the email addresses of the "BCC" (blind carbon copy) recipients for the email.',
          ),
        ),
      ]),
    }),
  ),
  v.description('An object that describes the recipients for an email.'),
)

export type Destination = v.InferOutput<typeof DestinationSchema>

export const GetAccountRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A request to obtain information about the email-sending capabilities of your Amazon Pinpoint account.',
  ),
)

export type GetAccountRequest = v.InferOutput<typeof GetAccountRequestSchema>

export const GetBlacklistReportsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A request to retrieve a list of the blacklists that your dedicated IP addresses appear on.',
  ),
)

export type GetBlacklistReportsRequest = v.InferOutput<typeof GetBlacklistReportsRequestSchema>

export const GetConfigurationSetEventDestinationsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A request to obtain information about the event destinations for a configuration set.',
  ),
)

export type GetConfigurationSetEventDestinationsRequest = v.InferOutput<
  typeof GetConfigurationSetEventDestinationsRequestSchema
>

export const GetConfigurationSetRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A request to obtain information about a configuration set.'),
)

export type GetConfigurationSetRequest = v.InferOutput<typeof GetConfigurationSetRequestSchema>

export const GetDedicatedIpRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A request to obtain more information about a dedicated IP address.'),
)

export type GetDedicatedIpRequest = v.InferOutput<typeof GetDedicatedIpRequestSchema>

export const MaxItemsSchema = v.pipe(v.number(), v.integer())

export type MaxItems = v.InferOutput<typeof MaxItemsSchema>

export const GetDedicatedIpsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A request to obtain more information about dedicated IP pools.'),
)

export type GetDedicatedIpsRequest = v.InferOutput<typeof GetDedicatedIpsRequestSchema>

export const GetDeliverabilityDashboardOptionsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    '<p>Retrieve information about the status of the Deliverability dashboard for your Amazon Pinpoint account. When the Deliverability dashboard is enabled, you gain access to reputation, deliverability, and other metrics for the domains that you use to send email using Amazon Pinpoint. You also gain the ability to perform predictive inbox placement tests.</p> <p>When you use the Deliverability dashboard, you pay a monthly subscription charge, in addition to any other fees that you accrue by using Amazon Pinpoint. For more information about the features and cost of a Deliverability dashboard subscription, see <a href="http://aws.amazon.com/pinpoint/pricing/">Amazon Pinpoint Pricing</a>.</p>',
  ),
)

export type GetDeliverabilityDashboardOptionsRequest = v.InferOutput<
  typeof GetDeliverabilityDashboardOptionsRequestSchema
>

export const GetDeliverabilityTestReportRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A request to retrieve the results of a predictive inbox placement test.'),
)

export type GetDeliverabilityTestReportRequest = v.InferOutput<
  typeof GetDeliverabilityTestReportRequestSchema
>

export const GetDomainDeliverabilityCampaignRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Retrieve all the deliverability data for a specific campaign. This data is available for a campaign only if the campaign sent email by using a domain that the Deliverability dashboard is enabled for (<code>PutDeliverabilityDashboardOption</code> operation).',
  ),
)

export type GetDomainDeliverabilityCampaignRequest = v.InferOutput<
  typeof GetDomainDeliverabilityCampaignRequestSchema
>

export const GetDomainStatisticsReportRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A request to obtain deliverability metrics for a domain.'),
)

export type GetDomainStatisticsReportRequest = v.InferOutput<
  typeof GetDomainStatisticsReportRequestSchema
>

export const GetEmailIdentityRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A request to return details about an email identity.'),
)

export type GetEmailIdentityRequest = v.InferOutput<typeof GetEmailIdentityRequestSchema>

export const ListConfigurationSetsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A request to obtain a list of configuration sets for your Amazon Pinpoint account in the current AWS Region.',
  ),
)

export type ListConfigurationSetsRequest = v.InferOutput<typeof ListConfigurationSetsRequestSchema>

export const ListDedicatedIpPoolsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A request to obtain a list of dedicated IP pools.'),
)

export type ListDedicatedIpPoolsRequest = v.InferOutput<typeof ListDedicatedIpPoolsRequestSchema>

export const ListDeliverabilityTestReportsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    "A request to list all of the predictive inbox placement tests that you've performed.",
  ),
)

export type ListDeliverabilityTestReportsRequest = v.InferOutput<
  typeof ListDeliverabilityTestReportsRequestSchema
>

export const ListDomainDeliverabilityCampaignsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Retrieve deliverability data for all the campaigns that used a specific domain to send email during a specified time range. This data is available for a domain only if you enabled the Deliverability dashboard (<code>PutDeliverabilityDashboardOption</code> operation) for the domain.',
  ),
)

export type ListDomainDeliverabilityCampaignsRequest = v.InferOutput<
  typeof ListDomainDeliverabilityCampaignsRequestSchema
>

export const ListEmailIdentitiesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    "A request to list all of the email identities associated with your Amazon Pinpoint account. This list includes identities that you've already verified, identities that are unverified, and identities that were verified in the past, but are no longer verified.",
  ),
)

export type ListEmailIdentitiesRequest = v.InferOutput<typeof ListEmailIdentitiesRequestSchema>

export const ListTagsForResourceRequestSchema = v.partial(v.object({}))

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const MessageTagListSchema = v.pipe(
  v.array(MessageTagSchema),
  v.description('A list of message tags.'),
)

export type MessageTagList = v.InferOutput<typeof MessageTagListSchema>

export const PutAccountDedicatedIpWarmupAttributesRequestSchema = v.pipe(
  v.partial(
    v.object({
      AutoWarmupEnabled: v.intersect([
        EnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            'Enables or disables the automatic warm-up feature for dedicated IP addresses that are associated with your Amazon Pinpoint account in the current AWS Region. Set to <code>true</code> to enable the automatic warm-up feature, or set to <code>false</code> to disable it.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A request to enable or disable the automatic IP address warm-up feature.'),
)

export type PutAccountDedicatedIpWarmupAttributesRequest = v.InferOutput<
  typeof PutAccountDedicatedIpWarmupAttributesRequestSchema
>

export const PutAccountSendingAttributesRequestSchema = v.pipe(
  v.partial(
    v.object({
      SendingEnabled: v.intersect([
        EnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Enables or disables your account's ability to send email. Set to <code>true</code> to enable email sending, or set to <code>false</code> to disable email sending.</p> <note> <p>If AWS paused your account's ability to send email, you can't use this operation to resume your account's ability to send email.</p> </note>",
          ),
        ),
      ]),
    }),
  ),
  v.description('A request to change the ability of your account to send email.'),
)

export type PutAccountSendingAttributesRequest = v.InferOutput<
  typeof PutAccountSendingAttributesRequestSchema
>

export const SendingPoolNameSchema = v.pipe(
  v.string(),
  v.description(
    'The name of the dedicated IP pool that you want to associate with the configuration set.',
  ),
)

export type SendingPoolName = v.InferOutput<typeof SendingPoolNameSchema>

export const PutConfigurationSetDeliveryOptionsRequestSchema = v.pipe(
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
      SendingPoolName: v.intersect([
        SendingPoolNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the dedicated IP pool that you want to associate with the configuration set.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A request to associate a configuration set with a dedicated IP pool.'),
)

export type PutConfigurationSetDeliveryOptionsRequest = v.InferOutput<
  typeof PutConfigurationSetDeliveryOptionsRequestSchema
>

export const PutConfigurationSetReputationOptionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      ReputationMetricsEnabled: v.intersect([
        EnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            'If <code>true</code>, tracking of reputation metrics is enabled for the configuration set. If <code>false</code>, tracking of reputation metrics is disabled for the configuration set.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A request to enable or disable tracking of reputation metrics for a configuration set.',
  ),
)

export type PutConfigurationSetReputationOptionsRequest = v.InferOutput<
  typeof PutConfigurationSetReputationOptionsRequestSchema
>

export const PutConfigurationSetSendingOptionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      SendingEnabled: v.intersect([
        EnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            'If <code>true</code>, email sending is enabled for the configuration set. If <code>false</code>, email sending is disabled for the configuration set.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A request to enable or disable the ability of Amazon Pinpoint to send emails that use a specific configuration set.',
  ),
)

export type PutConfigurationSetSendingOptionsRequest = v.InferOutput<
  typeof PutConfigurationSetSendingOptionsRequestSchema
>

export const PutConfigurationSetTrackingOptionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      CustomRedirectDomain: v.intersect([
        CustomRedirectDomainSchema,
        v.pipe(
          v.any(),
          v.description('The domain that you want to use to track open and click events.'),
        ),
      ]),
    }),
  ),
  v.description(
    'A request to add a custom domain for tracking open and click events to a configuration set.',
  ),
)

export type PutConfigurationSetTrackingOptionsRequest = v.InferOutput<
  typeof PutConfigurationSetTrackingOptionsRequestSchema
>

export const PutDedicatedIpInPoolRequestSchema = v.pipe(
  v.object({
    DestinationPoolName: v.intersect([
      PoolNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the IP pool that you want to add the dedicated IP address to. You have to specify an IP pool that already exists.',
        ),
      ),
    ]),
  }),
  v.description('A request to move a dedicated IP address to a dedicated IP pool.'),
)

export type PutDedicatedIpInPoolRequest = v.InferOutput<typeof PutDedicatedIpInPoolRequestSchema>

export const PutDedicatedIpWarmupAttributesRequestSchema = v.pipe(
  v.object({
    WarmupPercentage: v.intersect([
      Percentage100WrapperSchema,
      v.pipe(
        v.any(),
        v.description(
          'The warm-up percentage that you want to associate with the dedicated IP address.',
        ),
      ),
    ]),
  }),
  v.description(
    'A request to change the warm-up attributes for a dedicated IP address. This operation is useful when you want to resume the warm-up process for an existing IP address.',
  ),
)

export type PutDedicatedIpWarmupAttributesRequest = v.InferOutput<
  typeof PutDedicatedIpWarmupAttributesRequestSchema
>

export const PutDeliverabilityDashboardOptionRequestSchema = v.pipe(
  v.object({
    DashboardEnabled: v.intersect([
      EnabledSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies whether to enable the Deliverability dashboard for your Amazon Pinpoint account. To enable the dashboard, set this value to <code>true</code>.',
        ),
      ),
    ]),
    SubscribedDomains: v.optional(
      v.intersect([
        DomainDeliverabilityTrackingOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of objects, one for each verified domain that you use to send email and enabled the Deliverability dashboard for.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>Enable or disable the Deliverability dashboard for your Amazon Pinpoint account. When you enable the Deliverability dashboard, you gain access to reputation, deliverability, and other metrics for the domains that you use to send email using Amazon Pinpoint. You also gain the ability to perform predictive inbox placement tests.</p> <p>When you use the Deliverability dashboard, you pay a monthly subscription charge, in addition to any other fees that you accrue by using Amazon Pinpoint. For more information about the features and cost of a Deliverability dashboard subscription, see <a href="http://aws.amazon.com/pinpoint/pricing/">Amazon Pinpoint Pricing</a>.</p>',
  ),
)

export type PutDeliverabilityDashboardOptionRequest = v.InferOutput<
  typeof PutDeliverabilityDashboardOptionRequestSchema
>

export const PutEmailIdentityDkimAttributesRequestSchema = v.pipe(
  v.partial(
    v.object({
      SigningEnabled: v.intersect([
        EnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Sets the DKIM signing configuration for the identity.</p> <p>When you set this value <code>true</code>, then the messages that Amazon Pinpoint sends from the identity are DKIM-signed. When you set this value to <code>false</code>, then the messages that Amazon Pinpoint sends from the identity aren't DKIM-signed.</p>",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A request to enable or disable DKIM signing of email that you send from an email identity.',
  ),
)

export type PutEmailIdentityDkimAttributesRequest = v.InferOutput<
  typeof PutEmailIdentityDkimAttributesRequestSchema
>

export const PutEmailIdentityFeedbackAttributesRequestSchema = v.pipe(
  v.partial(
    v.object({
      EmailForwardingEnabled: v.intersect([
        EnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Sets the feedback forwarding configuration for the identity.</p> <p>If the value is <code>true</code>, Amazon Pinpoint sends you email notifications when bounce or complaint events occur. Amazon Pinpoint sends this notification to the address that you specified in the Return-Path header of the original email.</p> <p>When you set this value to <code>false</code>, Amazon Pinpoint sends notifications through other mechanisms, such as by notifying an Amazon SNS topic or another event destination. You're required to have a method of tracking bounces and complaints. If you haven't set up another mechanism for receiving bounce or complaint notifications, Amazon Pinpoint sends an email notification when these events occur (even if this setting is disabled).</p>",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A request to set the attributes that control how bounce and complaint events are processed.',
  ),
)

export type PutEmailIdentityFeedbackAttributesRequest = v.InferOutput<
  typeof PutEmailIdentityFeedbackAttributesRequestSchema
>

export const PutEmailIdentityMailFromAttributesRequestSchema = v.pipe(
  v.partial(
    v.object({
      MailFromDomain: v.intersect([
        MailFromDomainNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The custom MAIL FROM domain that you want the verified identity to use. The MAIL FROM domain must meet the following criteria:</p> <ul> <li> <p>It has to be a subdomain of the verified identity.</p> </li> <li> <p>It can\'t be used to receive email.</p> </li> <li> <p>It can\'t be used in a "From" address if the MAIL FROM domain is a destination for feedback forwarding emails.</p> </li> </ul>',
          ),
        ),
      ]),
      BehaviorOnMxFailure: v.intersect([
        BehaviorOnMxFailureSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The action that you want Amazon Pinpoint to take if it can't read the required MX record when you send an email. When you set this value to <code>UseDefaultValue</code>, Amazon Pinpoint uses <i>amazonses.com</i> as the MAIL FROM domain. When you set this value to <code>RejectMessage</code>, Amazon Pinpoint returns a <code>MailFromDomainNotVerified</code> error, and doesn't attempt to deliver the email.</p> <p>These behaviors are taken when the custom MAIL FROM domain configuration is in the <code>Pending</code>, <code>Failed</code>, and <code>TemporaryFailure</code> states.</p>",
          ),
        ),
      ]),
    }),
  ),
  v.description('A request to configure the custom MAIL FROM domain for a verified identity.'),
)

export type PutEmailIdentityMailFromAttributesRequest = v.InferOutput<
  typeof PutEmailIdentityMailFromAttributesRequestSchema
>

export const SendEmailRequestSchema = v.pipe(
  v.object({
    FromEmailAddress: v.optional(
      v.intersect([
        EmailAddressSchema,
        v.pipe(
          v.any(),
          v.description(
            'The email address that you want to use as the "From" address for the email. The address that you specify has to be verified. ',
          ),
        ),
      ]),
    ),
    Destination: v.intersect([
      DestinationSchema,
      v.pipe(
        v.any(),
        v.description('An object that contains the recipients of the email message.'),
      ),
    ]),
    ReplyToAddresses: v.optional(
      v.intersect([
        EmailAddressListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The "Reply-to" email addresses for the message. When the recipient replies to the message, each Reply-to address receives the reply.',
          ),
        ),
      ]),
    ),
    FeedbackForwardingEmailAddress: v.optional(
      v.intersect([
        EmailAddressSchema,
        v.pipe(
          v.any(),
          v.description(
            'The address that Amazon Pinpoint should send bounce and complaint notifications to.',
          ),
        ),
      ]),
    ),
    Content: v.intersect([
      EmailContentSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object that contains the body of the message. You can send either a Simple message or a Raw message.',
        ),
      ),
    ]),
    EmailTags: v.optional(
      v.intersect([
        MessageTagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of tags, in the form of name/value pairs, to apply to an email that you send using the <code>SendEmail</code> operation. Tags correspond to characteristics of the email that you define, so that you can publish email sending events. ',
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
            'The name of the configuration set that you want to use when sending the email.',
          ),
        ),
      ]),
    ),
  }),
  v.description('A request to send an email message.'),
)

export type SendEmailRequest = v.InferOutput<typeof SendEmailRequestSchema>

export const TagKeyListSchema = v.array(TagKeySchema)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.object({
  ResourceArn: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the resource that you want to add one or more tags to.',
      ),
    ),
  ]),
  Tags: v.intersect([
    TagListSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of the tags that you want to add to the resource. A tag consists of a required tag key (<code>Key</code>) and an associated tag value (<code>Value</code>). The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.',
      ),
    ),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.partial(v.object({}))

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateConfigurationSetEventDestinationRequestSchema = v.pipe(
  v.object({
    EventDestination: v.intersect([
      EventDestinationDefinitionSchema,
      v.pipe(v.any(), v.description('An object that defines the event destination.')),
    ]),
  }),
  v.description(
    'A request to change the settings for an event destination for a configuration set.',
  ),
)

export type UpdateConfigurationSetEventDestinationRequest = v.InferOutput<
  typeof UpdateConfigurationSetEventDestinationRequestSchema
>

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

export const getV1EmailConfigurationSetsHandler = defineHandler({
  query: v.partial(
    v.object({
      NextToken: v.string(),
      PageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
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
  response: ListConfigurationSetsResponseSchema,
})

export const postV1EmailConfigurationSetsHandler = defineHandler({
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
  json: v.object({
    ConfigurationSetName: v.pipe(
      v.string(),
      v.description(
        '<p>The name of a configuration set.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
      ),
    ),
    TrackingOptions: v.optional(
      v.pipe(
        v.partial(
          v.object({
            CustomRedirectDomain: v.intersect([
              CustomRedirectDomainSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The domain that you want to use for tracking open and click events.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          "<p>An object that defines the tracking options for a configuration set. When you use Amazon Pinpoint to send an email, it contains an invisible image that's used to track when recipients open your email. If your email contains links, those links are changed slightly in order to track when recipients click them.</p> <p>These images and links include references to a domain operated by AWS. You can optionally configure Amazon Pinpoint to use a domain that you operate for these images and links.</p>",
        ),
      ),
    ),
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
            SendingPoolName: v.intersect([
              PoolNameSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The name of the dedicated IP pool that you want to associate with the configuration set.',
                ),
              ),
            ]),
          }),
        ),
        v.description('Used to associate a configuration set with a dedicated IP pool.'),
      ),
    ),
    ReputationOptions: v.optional(
      v.pipe(
        v.partial(
          v.object({
            ReputationMetricsEnabled: v.intersect([
              EnabledSchema,
              v.pipe(
                v.any(),
                v.description(
                  'If <code>true</code>, tracking of reputation metrics is enabled for the configuration set. If <code>false</code>, tracking of reputation metrics is disabled for the configuration set.',
                ),
              ),
            ]),
            LastFreshStart: v.intersect([
              LastFreshStartSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The date and time (in Unix time) when the reputation metrics were last given a fresh start. When your account is given a fresh start, your reputation metrics are calculated starting from the date of the fresh start.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Enable or disable collection of reputation metrics for emails that you send using this configuration set in the current AWS Region. ',
        ),
      ),
    ),
    SendingOptions: v.optional(
      v.pipe(
        v.partial(
          v.object({
            SendingEnabled: v.intersect([
              EnabledSchema,
              v.pipe(
                v.any(),
                v.description(
                  'If <code>true</code>, email sending is enabled for the configuration set. If <code>false</code>, email sending is disabled for the configuration set.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Used to enable or disable email sending for messages that use this configuration set in the current AWS Region.',
        ),
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.array(TagSchema),
        v.description(
          'An array of objects that define the tags (keys and values) that you want to associate with the configuration set.',
        ),
      ),
    ),
  }),
  response: CreateConfigurationSetResponseSchema,
})

export const getV1EmailConfigurationSetsConfigurationSetNameEventDestinationsHandler =
  defineHandler({
    param: v.object({
      ConfigurationSetName: v.pipe(
        v.string(),
        v.description(
          '<p>The name of a configuration set.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        ),
      ),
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
    response: GetConfigurationSetEventDestinationsResponseSchema,
  })

export const postV1EmailConfigurationSetsConfigurationSetNameEventDestinationsHandler =
  defineHandler({
    param: v.object({
      ConfigurationSetName: v.pipe(
        v.string(),
        v.description(
          '<p>The name of a configuration set.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        ),
      ),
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
    json: v.object({
      EventDestinationName: v.pipe(
        v.string(),
        v.description(
          '<p>The name of an event destination.</p> <p>In Amazon Pinpoint, <i>events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
        ),
      ),
      EventDestination: v.pipe(
        v.partial(
          v.object({
            Enabled: v.intersect([
              EnabledSchema,
              v.pipe(
                v.any(),
                v.description(
                  "<p>If <code>true</code>, the event destination is enabled. When the event destination is enabled, the specified event types are sent to the destinations in this <code>EventDestinationDefinition</code>.</p> <p>If <code>false</code>, the event destination is disabled. When the event destination is disabled, events aren't sent to the specified destinations.</p>",
                ),
              ),
            ]),
            MatchingEventTypes: v.intersect([
              EventTypesSchema,
              v.pipe(
                v.any(),
                v.description(
                  'An array that specifies which events Amazon Pinpoint should send to the destinations in this <code>EventDestinationDefinition</code>.',
                ),
              ),
            ]),
            KinesisFirehoseDestination: v.intersect([
              KinesisFirehoseDestinationSchema,
              v.pipe(
                v.any(),
                v.description(
                  'An object that defines an Amazon Kinesis Data Firehose destination for email events. You can use Amazon Kinesis Data Firehose to stream data to other services, such as Amazon S3 and Amazon Redshift.',
                ),
              ),
            ]),
            CloudWatchDestination: v.intersect([
              CloudWatchDestinationSchema,
              v.pipe(
                v.any(),
                v.description(
                  'An object that defines an Amazon CloudWatch destination for email events. You can use Amazon CloudWatch to monitor and gain insights on your email sending metrics.',
                ),
              ),
            ]),
            SnsDestination: v.intersect([
              SnsDestinationSchema,
              v.pipe(
                v.any(),
                v.description(
                  'An object that defines an Amazon SNS destination for email events. You can use Amazon SNS to send notification when certain email events occur.',
                ),
              ),
            ]),
            PinpointDestination: v.intersect([
              PinpointDestinationSchema,
              v.pipe(
                v.any(),
                v.description(
                  'An object that defines a Amazon Pinpoint destination for email events. You can use Amazon Pinpoint events to create attributes in Amazon Pinpoint projects. You can use these attributes to create segments for your campaigns.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'An object that defines the event destination. Specifically, it defines which services receive events from emails sent using the configuration set that the event destination is associated with. Also defines the types of events that are sent to the event destination.',
        ),
      ),
    }),
    response: CreateConfigurationSetEventDestinationResponseSchema,
  })

export const getV1EmailDedicatedIpPoolsHandler = defineHandler({
  query: v.partial(
    v.object({
      NextToken: v.string(),
      PageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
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
  response: ListDedicatedIpPoolsResponseSchema,
})

export const postV1EmailDedicatedIpPoolsHandler = defineHandler({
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
  json: v.object({
    PoolName: v.pipe(v.string(), v.description('The name of a dedicated IP pool.')),
    Tags: v.optional(
      v.pipe(
        v.array(TagSchema),
        v.description(
          'An object that defines the tags (keys and values) that you want to associate with the pool.',
        ),
      ),
    ),
  }),
  response: CreateDedicatedIpPoolResponseSchema,
})

export const postV1EmailDeliverabilityDashboardTestHandler = defineHandler({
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
  json: v.object({
    ReportName: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A name that helps you identify a report generated by the Deliverability dashboard.',
        ),
      ),
    ),
    FromEmailAddress: v.pipe(
      v.string(),
      v.description(
        'The email address that the predictive inbox placement test email was sent from.',
      ),
    ),
    Content: v.pipe(
      v.partial(
        v.object({
          Simple: v.intersect([
            MessageSchema,
            v.pipe(
              v.any(),
              v.description(
                'The simple email message. The message consists of a subject and a message body.',
              ),
            ),
          ]),
          Raw: v.intersect([
            RawMessageSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>The raw email message. The message has to meet the following criteria:</p> <ul> <li> <p>The message has to contain a header and a body, separated by one blank line.</p> </li> <li> <p>All of the required header fields must be present in the message.</p> </li> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>If you include attachments, they must be in a file format that Amazon Pinpoint supports. </p> </li> <li> <p>The entire message must be Base64 encoded.</p> </li> <li> <p>If any of the MIME parts in your message contain content that is outside of the 7-bit ASCII character range, you should encode that content to ensure that recipients\' email clients render the message properly.</p> </li> <li> <p>The length of any single line of text in the message can\'t exceed 1,000 characters. This restriction is defined in <a href="https://tools.ietf.org/html/rfc5321">RFC 5321</a>.</p> </li> </ul>',
              ),
            ),
          ]),
          Template: v.intersect([
            TemplateSchema,
            v.pipe(v.any(), v.description('The template to use for the email message.')),
          ]),
        }),
      ),
      v.description(
        'An object that defines the entire content of the email, including the message headers and the body content. You can create a simple email message, in which you specify the subject and the text and HTML versions of the message body. You can also create raw messages, in which you specify a complete MIME-formatted message. Raw messages can include attachments and custom headers.',
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.array(TagSchema),
        v.description(
          'An array of objects that define the tags (keys and values) that you want to associate with the predictive inbox placement test.',
        ),
      ),
    ),
  }),
  response: CreateDeliverabilityTestReportResponseSchema,
})

export const getV1EmailIdentitiesHandler = defineHandler({
  query: v.partial(
    v.object({
      NextToken: v.string(),
      PageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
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
  response: ListEmailIdentitiesResponseSchema,
})

export const postV1EmailIdentitiesHandler = defineHandler({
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
  json: v.object({
    EmailIdentity: v.pipe(
      v.string(),
      v.description('The email address or domain that you want to verify.'),
    ),
    Tags: v.optional(
      v.pipe(
        v.array(TagSchema),
        v.description(
          'An array of objects that define the tags (keys and values) that you want to associate with the email identity.',
        ),
      ),
    ),
  }),
  response: CreateEmailIdentityResponseSchema,
})

export const getV1EmailConfigurationSetsConfigurationSetNameHandler = defineHandler({
  param: v.object({
    ConfigurationSetName: v.pipe(
      v.string(),
      v.description(
        '<p>The name of a configuration set.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
      ),
    ),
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
  response: GetConfigurationSetResponseSchema,
})

export const deleteV1EmailConfigurationSetsConfigurationSetNameHandler = defineHandler({
  param: v.object({
    ConfigurationSetName: v.pipe(
      v.string(),
      v.description(
        '<p>The name of a configuration set.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
      ),
    ),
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
  response: DeleteConfigurationSetResponseSchema,
})

export const putV1EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameHandler =
  defineHandler({
    param: v.object({
      ConfigurationSetName: v.pipe(
        v.string(),
        v.description(
          '<p>The name of a configuration set.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        ),
      ),
      EventDestinationName: v.pipe(
        v.string(),
        v.description(
          '<p>The name of an event destination.</p> <p>In Amazon Pinpoint, <i>events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
        ),
      ),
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
    json: v.object({
      EventDestination: v.pipe(
        v.partial(
          v.object({
            Enabled: v.intersect([
              EnabledSchema,
              v.pipe(
                v.any(),
                v.description(
                  "<p>If <code>true</code>, the event destination is enabled. When the event destination is enabled, the specified event types are sent to the destinations in this <code>EventDestinationDefinition</code>.</p> <p>If <code>false</code>, the event destination is disabled. When the event destination is disabled, events aren't sent to the specified destinations.</p>",
                ),
              ),
            ]),
            MatchingEventTypes: v.intersect([
              EventTypesSchema,
              v.pipe(
                v.any(),
                v.description(
                  'An array that specifies which events Amazon Pinpoint should send to the destinations in this <code>EventDestinationDefinition</code>.',
                ),
              ),
            ]),
            KinesisFirehoseDestination: v.intersect([
              KinesisFirehoseDestinationSchema,
              v.pipe(
                v.any(),
                v.description(
                  'An object that defines an Amazon Kinesis Data Firehose destination for email events. You can use Amazon Kinesis Data Firehose to stream data to other services, such as Amazon S3 and Amazon Redshift.',
                ),
              ),
            ]),
            CloudWatchDestination: v.intersect([
              CloudWatchDestinationSchema,
              v.pipe(
                v.any(),
                v.description(
                  'An object that defines an Amazon CloudWatch destination for email events. You can use Amazon CloudWatch to monitor and gain insights on your email sending metrics.',
                ),
              ),
            ]),
            SnsDestination: v.intersect([
              SnsDestinationSchema,
              v.pipe(
                v.any(),
                v.description(
                  'An object that defines an Amazon SNS destination for email events. You can use Amazon SNS to send notification when certain email events occur.',
                ),
              ),
            ]),
            PinpointDestination: v.intersect([
              PinpointDestinationSchema,
              v.pipe(
                v.any(),
                v.description(
                  'An object that defines a Amazon Pinpoint destination for email events. You can use Amazon Pinpoint events to create attributes in Amazon Pinpoint projects. You can use these attributes to create segments for your campaigns.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'An object that defines the event destination. Specifically, it defines which services receive events from emails sent using the configuration set that the event destination is associated with. Also defines the types of events that are sent to the event destination.',
        ),
      ),
    }),
    response: UpdateConfigurationSetEventDestinationResponseSchema,
  })

export const deleteV1EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameHandler =
  defineHandler({
    param: v.object({
      ConfigurationSetName: v.pipe(
        v.string(),
        v.description(
          '<p>The name of a configuration set.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        ),
      ),
      EventDestinationName: v.pipe(
        v.string(),
        v.description(
          '<p>The name of an event destination.</p> <p>In Amazon Pinpoint, <i>events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
        ),
      ),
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
    response: DeleteConfigurationSetEventDestinationResponseSchema,
  })

export const deleteV1EmailDedicatedIpPoolsPoolNameHandler = defineHandler({
  param: v.object({
    PoolName: v.pipe(v.string(), v.description('The name of a dedicated IP pool.')),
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
  response: DeleteDedicatedIpPoolResponseSchema,
})

export const getV1EmailIdentitiesEmailIdentityHandler = defineHandler({
  param: v.object({ EmailIdentity: v.string() }),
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
  response: GetEmailIdentityResponseSchema,
})

export const deleteV1EmailIdentitiesEmailIdentityHandler = defineHandler({
  param: v.object({ EmailIdentity: v.string() }),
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
  response: DeleteEmailIdentityResponseSchema,
})

export const getV1EmailAccountHandler = defineHandler({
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
  response: GetAccountResponseSchema,
})

export const getV1EmailDeliverabilityDashboardBlacklistReportBlacklistItemNamesHandler =
  defineHandler({
    query: v.object({
      BlacklistItemNames: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(BlacklistItemNameSchema),
      ),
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
    response: GetBlacklistReportsResponseSchema,
  })

export const getV1EmailDedicatedIpsIPHandler = defineHandler({
  param: v.object({
    IP: v.pipe(
      v.string(),
      v.description('A dedicated IP address that is associated with your Amazon Pinpoint account.'),
    ),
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
  response: GetDedicatedIpResponseSchema,
})

export const getV1EmailDedicatedIpsHandler = defineHandler({
  query: v.partial(
    v.object({
      PoolName: v.pipe(v.string(), v.description('The name of a dedicated IP pool.')),
      NextToken: v.string(),
      PageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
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
  response: GetDedicatedIpsResponseSchema,
})

export const getV1EmailDeliverabilityDashboardHandler = defineHandler({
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
  response: GetDeliverabilityDashboardOptionsResponseSchema,
})

export const putV1EmailDeliverabilityDashboardHandler = defineHandler({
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
  json: v.object({
    DashboardEnabled: v.pipe(
      v.boolean(),
      v.description(
        'Specifies whether to enable the Deliverability dashboard for your Amazon Pinpoint account. To enable the dashboard, set this value to <code>true</code>.',
      ),
    ),
    SubscribedDomains: v.optional(
      v.pipe(
        v.array(DomainDeliverabilityTrackingOptionSchema),
        v.description(
          'An object that contains information about the Deliverability dashboard subscription for a verified domain that you use to send email and currently has an active Deliverability dashboard subscription. If a Deliverability dashboard subscription is active for a domain, you gain access to reputation, inbox placement, and other metrics for the domain.',
        ),
      ),
    ),
  }),
  response: PutDeliverabilityDashboardOptionResponseSchema,
})

export const getV1EmailDeliverabilityDashboardTestReportsReportIdHandler = defineHandler({
  param: v.object({
    ReportId: v.pipe(
      v.string(),
      v.description('A unique string that identifies a Deliverability dashboard report.'),
    ),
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
  response: GetDeliverabilityTestReportResponseSchema,
})

export const getV1EmailDeliverabilityDashboardCampaignsCampaignIdHandler = defineHandler({
  param: v.object({ CampaignId: v.string() }),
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
  response: GetDomainDeliverabilityCampaignResponseSchema,
})

export const getV1EmailDeliverabilityDashboardStatisticsReportDomainStartDateEndDateHandler =
  defineHandler({
    param: v.object({ Domain: v.string() }),
    query: v.object({
      StartDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      EndDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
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
    response: GetDomainStatisticsReportResponseSchema,
  })

export const getV1EmailDeliverabilityDashboardTestReportsHandler = defineHandler({
  query: v.partial(
    v.object({
      NextToken: v.string(),
      PageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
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
  response: ListDeliverabilityTestReportsResponseSchema,
})

export const getV1EmailDeliverabilityDashboardDomainsSubscribedDomainCampaignsStartDateEndDateHandler =
  defineHandler({
    param: v.object({ SubscribedDomain: v.string() }),
    query: v.object({
      StartDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      EndDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      NextToken: v.optional(v.string()),
      PageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    response: ListDomainDeliverabilityCampaignsResponseSchema,
  })

export const getV1EmailTagsResourceArnHandler = defineHandler({
  query: v.object({ ResourceArn: v.string() }),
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
  response: ListTagsForResourceResponseSchema,
})

export const putV1EmailAccountDedicatedIpsWarmupHandler = defineHandler({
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
  json: v.partial(
    v.object({
      AutoWarmupEnabled: v.pipe(
        v.boolean(),
        v.description(
          'Enables or disables the automatic warm-up feature for dedicated IP addresses that are associated with your Amazon Pinpoint account in the current AWS Region. Set to <code>true</code> to enable the automatic warm-up feature, or set to <code>false</code> to disable it.',
        ),
      ),
    }),
  ),
  response: PutAccountDedicatedIpWarmupAttributesResponseSchema,
})

export const putV1EmailAccountSendingHandler = defineHandler({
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
  json: v.partial(
    v.object({
      SendingEnabled: v.pipe(
        v.boolean(),
        v.description(
          "<p>Enables or disables your account's ability to send email. Set to <code>true</code> to enable email sending, or set to <code>false</code> to disable email sending.</p> <note> <p>If AWS paused your account's ability to send email, you can't use this operation to resume your account's ability to send email.</p> </note>",
        ),
      ),
    }),
  ),
  response: PutAccountSendingAttributesResponseSchema,
})

export const putV1EmailConfigurationSetsConfigurationSetNameDeliveryOptionsHandler = defineHandler({
  param: v.object({
    ConfigurationSetName: v.pipe(
      v.string(),
      v.description(
        '<p>The name of a configuration set.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
      ),
    ),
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
  json: v.partial(
    v.object({
      TlsPolicy: v.pipe(
        v.picklist(['REQUIRE', 'OPTIONAL']),
        v.description(
          "Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS). If the value is <code>Require</code>, messages are only delivered if a TLS connection can be established. If the value is <code>Optional</code>, messages can be delivered in plain text if a TLS connection can't be established.",
        ),
      ),
      SendingPoolName: v.pipe(
        v.string(),
        v.description(
          'The name of the dedicated IP pool that you want to associate with the configuration set.',
        ),
      ),
    }),
  ),
  response: PutConfigurationSetDeliveryOptionsResponseSchema,
})

export const putV1EmailConfigurationSetsConfigurationSetNameReputationOptionsHandler =
  defineHandler({
    param: v.object({
      ConfigurationSetName: v.pipe(
        v.string(),
        v.description(
          '<p>The name of a configuration set.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        ),
      ),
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
    json: v.partial(
      v.object({
        ReputationMetricsEnabled: v.pipe(
          v.boolean(),
          v.description(
            'If <code>true</code>, tracking of reputation metrics is enabled for the configuration set. If <code>false</code>, tracking of reputation metrics is disabled for the configuration set.',
          ),
        ),
      }),
    ),
    response: PutConfigurationSetReputationOptionsResponseSchema,
  })

export const putV1EmailConfigurationSetsConfigurationSetNameSendingHandler = defineHandler({
  param: v.object({
    ConfigurationSetName: v.pipe(
      v.string(),
      v.description(
        '<p>The name of a configuration set.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
      ),
    ),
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
  json: v.partial(
    v.object({
      SendingEnabled: v.pipe(
        v.boolean(),
        v.description(
          'If <code>true</code>, email sending is enabled for the configuration set. If <code>false</code>, email sending is disabled for the configuration set.',
        ),
      ),
    }),
  ),
  response: PutConfigurationSetSendingOptionsResponseSchema,
})

export const putV1EmailConfigurationSetsConfigurationSetNameTrackingOptionsHandler = defineHandler({
  param: v.object({
    ConfigurationSetName: v.pipe(
      v.string(),
      v.description(
        '<p>The name of a configuration set.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
      ),
    ),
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
  json: v.partial(
    v.object({
      CustomRedirectDomain: v.pipe(
        v.string(),
        v.description('The domain that you want to use for tracking open and click events.'),
      ),
    }),
  ),
  response: PutConfigurationSetTrackingOptionsResponseSchema,
})

export const putV1EmailDedicatedIpsIPPoolHandler = defineHandler({
  param: v.object({
    IP: v.pipe(
      v.string(),
      v.description('A dedicated IP address that is associated with your Amazon Pinpoint account.'),
    ),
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
  json: v.object({
    DestinationPoolName: v.pipe(v.string(), v.description('The name of a dedicated IP pool.')),
  }),
  response: PutDedicatedIpInPoolResponseSchema,
})

export const putV1EmailDedicatedIpsIPWarmupHandler = defineHandler({
  param: v.object({
    IP: v.pipe(
      v.string(),
      v.description('A dedicated IP address that is associated with your Amazon Pinpoint account.'),
    ),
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
  json: v.object({
    WarmupPercentage: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The warm-up percentage that you want to associate with the dedicated IP address.',
      ),
    ),
  }),
  response: PutDedicatedIpWarmupAttributesResponseSchema,
})

export const putV1EmailIdentitiesEmailIdentityDkimHandler = defineHandler({
  param: v.object({ EmailIdentity: v.string() }),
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
  json: v.partial(
    v.object({
      SigningEnabled: v.pipe(
        v.boolean(),
        v.description(
          "<p>Sets the DKIM signing configuration for the identity.</p> <p>When you set this value <code>true</code>, then the messages that Amazon Pinpoint sends from the identity are DKIM-signed. When you set this value to <code>false</code>, then the messages that Amazon Pinpoint sends from the identity aren't DKIM-signed.</p>",
        ),
      ),
    }),
  ),
  response: PutEmailIdentityDkimAttributesResponseSchema,
})

export const putV1EmailIdentitiesEmailIdentityFeedbackHandler = defineHandler({
  param: v.object({ EmailIdentity: v.string() }),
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
  json: v.partial(
    v.object({
      EmailForwardingEnabled: v.pipe(
        v.boolean(),
        v.description(
          "<p>Sets the feedback forwarding configuration for the identity.</p> <p>If the value is <code>true</code>, Amazon Pinpoint sends you email notifications when bounce or complaint events occur. Amazon Pinpoint sends this notification to the address that you specified in the Return-Path header of the original email.</p> <p>When you set this value to <code>false</code>, Amazon Pinpoint sends notifications through other mechanisms, such as by notifying an Amazon SNS topic or another event destination. You're required to have a method of tracking bounces and complaints. If you haven't set up another mechanism for receiving bounce or complaint notifications, Amazon Pinpoint sends an email notification when these events occur (even if this setting is disabled).</p>",
        ),
      ),
    }),
  ),
  response: PutEmailIdentityFeedbackAttributesResponseSchema,
})

export const putV1EmailIdentitiesEmailIdentityMailFromHandler = defineHandler({
  param: v.object({ EmailIdentity: v.string() }),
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
  json: v.partial(
    v.object({
      MailFromDomain: v.pipe(
        v.string(),
        v.description('The domain that you want to use as a MAIL FROM domain.'),
      ),
      BehaviorOnMxFailure: v.pipe(
        v.picklist(['USE_DEFAULT_VALUE', 'REJECT_MESSAGE']),
        v.description(
          "<p>The action that you want Amazon Pinpoint to take if it can't read the required MX record for a custom MAIL FROM domain. When you set this value to <code>UseDefaultValue</code>, Amazon Pinpoint uses <i>amazonses.com</i> as the MAIL FROM domain. When you set this value to <code>RejectMessage</code>, Amazon Pinpoint returns a <code>MailFromDomainNotVerified</code> error, and doesn't attempt to deliver the email.</p> <p>These behaviors are taken when the custom MAIL FROM domain configuration is in the <code>Pending</code>, <code>Failed</code>, and <code>TemporaryFailure</code> states.</p>",
        ),
      ),
    }),
  ),
  response: PutEmailIdentityMailFromAttributesResponseSchema,
})

export const postV1EmailOutboundEmailsHandler = defineHandler({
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
  json: v.object({
    FromEmailAddress: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The email address that you want to use as the "From" address for the email. The address that you specify has to be verified. ',
        ),
      ),
    ),
    Destination: v.pipe(
      v.partial(
        v.object({
          ToAddresses: v.intersect([
            EmailAddressListSchema,
            v.pipe(
              v.any(),
              v.description(
                'An array that contains the email addresses of the "To" recipients for the email.',
              ),
            ),
          ]),
          CcAddresses: v.intersect([
            EmailAddressListSchema,
            v.pipe(
              v.any(),
              v.description(
                'An array that contains the email addresses of the "CC" (carbon copy) recipients for the email.',
              ),
            ),
          ]),
          BccAddresses: v.intersect([
            EmailAddressListSchema,
            v.pipe(
              v.any(),
              v.description(
                'An array that contains the email addresses of the "BCC" (blind carbon copy) recipients for the email.',
              ),
            ),
          ]),
        }),
      ),
      v.description('An object that describes the recipients for an email.'),
    ),
    ReplyToAddresses: v.optional(
      v.pipe(
        v.array(EmailAddressSchema),
        v.description(
          'The "Reply-to" email addresses for the message. When the recipient replies to the message, each Reply-to address receives the reply.',
        ),
      ),
    ),
    FeedbackForwardingEmailAddress: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The address that Amazon Pinpoint should send bounce and complaint notifications to.',
        ),
      ),
    ),
    Content: v.pipe(
      v.partial(
        v.object({
          Simple: v.intersect([
            MessageSchema,
            v.pipe(
              v.any(),
              v.description(
                'The simple email message. The message consists of a subject and a message body.',
              ),
            ),
          ]),
          Raw: v.intersect([
            RawMessageSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>The raw email message. The message has to meet the following criteria:</p> <ul> <li> <p>The message has to contain a header and a body, separated by one blank line.</p> </li> <li> <p>All of the required header fields must be present in the message.</p> </li> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>If you include attachments, they must be in a file format that Amazon Pinpoint supports. </p> </li> <li> <p>The entire message must be Base64 encoded.</p> </li> <li> <p>If any of the MIME parts in your message contain content that is outside of the 7-bit ASCII character range, you should encode that content to ensure that recipients\' email clients render the message properly.</p> </li> <li> <p>The length of any single line of text in the message can\'t exceed 1,000 characters. This restriction is defined in <a href="https://tools.ietf.org/html/rfc5321">RFC 5321</a>.</p> </li> </ul>',
              ),
            ),
          ]),
          Template: v.intersect([
            TemplateSchema,
            v.pipe(v.any(), v.description('The template to use for the email message.')),
          ]),
        }),
      ),
      v.description(
        'An object that defines the entire content of the email, including the message headers and the body content. You can create a simple email message, in which you specify the subject and the text and HTML versions of the message body. You can also create raw messages, in which you specify a complete MIME-formatted message. Raw messages can include attachments and custom headers.',
      ),
    ),
    EmailTags: v.optional(
      v.pipe(v.array(MessageTagSchema), v.description('A list of message tags.')),
    ),
    ConfigurationSetName: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '<p>The name of a configuration set.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        ),
      ),
    ),
  }),
  response: SendEmailResponseSchema,
})

export const postV1EmailTagsHandler = defineHandler({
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
  json: v.object({
    ResourceArn: v.pipe(
      v.string(),
      v.description(
        'The Amazon Resource Name (ARN) of the resource that you want to add one or more tags to.',
      ),
    ),
    Tags: v.pipe(
      v.array(TagSchema),
      v.description(
        'A list of the tags that you want to add to the resource. A tag consists of a required tag key (<code>Key</code>) and an associated tag value (<code>Value</code>). The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.',
      ),
    ),
  }),
  response: TagResourceResponseSchema,
})

export const deleteV1EmailTagsResourceArnTagKeysHandler = defineHandler({
  query: v.object({
    ResourceArn: v.string(),
    TagKeys: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(TagKeySchema),
    ),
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
  response: UntagResourceResponseSchema,
})
