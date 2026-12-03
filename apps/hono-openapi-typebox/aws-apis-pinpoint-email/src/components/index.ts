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

export const CreateConfigurationSetResponseSchema = Type.Object(
  {},
  {
    ref: 'CreateConfigurationSetResponse',
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export type CreateConfigurationSetResponse = Static<typeof CreateConfigurationSetResponseSchema>

export const CustomRedirectDomainSchema = Type.String({
  ref: 'CustomRedirectDomain',
  description: 'The domain that you want to use for tracking open and click events.',
})

export type CustomRedirectDomain = Static<typeof CustomRedirectDomainSchema>

export const TlsPolicySchema = Type.Union([Type.Literal('REQUIRE'), Type.Literal('OPTIONAL')], {
  ref: 'TlsPolicy',
  description:
    "Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS). If the value is <code>Require</code>, messages are only delivered if a TLS connection can be established. If the value is <code>Optional</code>, messages can be delivered in plain text if a TLS connection can't be established.",
})

export type TlsPolicy = Static<typeof TlsPolicySchema>

export const PoolNameSchema = Type.String({
  ref: 'PoolName',
  description: 'The name of a dedicated IP pool.',
})

export type PoolName = Static<typeof PoolNameSchema>

export const EnabledSchema = Type.Boolean({ ref: 'Enabled' })

export type Enabled = Static<typeof EnabledSchema>

export const LastFreshStartSchema = Type.String({
  ref: 'LastFreshStart',
  format: 'date-time',
  description:
    'The date and time (in Unix time) when the reputation metrics were last given a fresh start. When your account is given a fresh start, your reputation metrics are calculated starting from the date of the fresh start.',
})

export type LastFreshStart = Static<typeof LastFreshStartSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey' })

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({ ref: 'TagValue' })

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([
      TagKeySchema,
      Type.Any({
        description:
          'One part of a key-value pair that defines a tag. The maximum length of a tag key is 128 characters. The minimum length is 1 character.',
      }),
    ]),
    Value: Type.Intersect([
      TagValueSchema,
      Type.Any({
        description:
          'The optional part of a key-value pair that defines a tag. The maximum length of a tag value is 256 characters. The minimum length is 0 characters. If you don’t want a resource to have a specific tag value, don’t specify a value for this parameter. Amazon Pinpoint will set the value to an empty string.',
      }),
    ]),
  },
  {
    ref: 'Tag',
    description:
      "<p>An object that defines the tags that are associated with a resource. A <i>tag</i> is a label that you optionally define and associate with a resource in Amazon Pinpoint. Tags can help you categorize and manage resources in different ways, such as by purpose, owner, environment, or other criteria. A resource can have as many as 50 tags.</p> <p>Each tag consists of a required <i>tag key</i> and an associated <i>tag value</i>, both of which you define. A tag key is a general label that acts as a category for a more specific tag value. A tag value acts as a descriptor within a tag key. A tag key can contain as many as 128 characters. A tag value can contain as many as 256 characters. The characters can be Unicode letters, digits, white space, or one of the following symbols: _ . : / = + -. The following additional restrictions apply to tags:</p> <ul> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>For each associated resource, each tag key must be unique and it can have only one value.</p> </li> <li> <p>The <code>aws:</code> prefix is reserved for use by AWS; you can’t use it in any tag keys or values that you define. In addition, you can't edit or remove tag keys or values that use this prefix. Tags that use this prefix don’t count against the limit of 50 tags per resource.</p> </li> <li> <p>You can associate tags with public or shared resources, but the tags are available only for your AWS account, not any other accounts that share the resource. In addition, the tags are available only for resources that are located in the specified AWS Region for your AWS account.</p> </li> </ul>",
  },
)

export type Tag = Static<typeof TagSchema>

export const AlreadyExistsExceptionSchema = Type.Any({ ref: 'AlreadyExistsException' })

export type AlreadyExistsException = Static<typeof AlreadyExistsExceptionSchema>

export const NotFoundExceptionSchema = Type.Any({ ref: 'NotFoundException' })

export type NotFoundException = Static<typeof NotFoundExceptionSchema>

export const TooManyRequestsExceptionSchema = Type.Any({ ref: 'TooManyRequestsException' })

export type TooManyRequestsException = Static<typeof TooManyRequestsExceptionSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const BadRequestExceptionSchema = Type.Any({ ref: 'BadRequestException' })

export type BadRequestException = Static<typeof BadRequestExceptionSchema>

export const ConcurrentModificationExceptionSchema = Type.Any({
  ref: 'ConcurrentModificationException',
})

export type ConcurrentModificationException = Static<typeof ConcurrentModificationExceptionSchema>

export const CreateConfigurationSetEventDestinationResponseSchema = Type.Object(
  {},
  {
    ref: 'CreateConfigurationSetEventDestinationResponse',
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export type CreateConfigurationSetEventDestinationResponse = Static<
  typeof CreateConfigurationSetEventDestinationResponseSchema
>

export const EventTypeSchema = Type.Union(
  [
    Type.Literal('SEND'),
    Type.Literal('REJECT'),
    Type.Literal('BOUNCE'),
    Type.Literal('COMPLAINT'),
    Type.Literal('DELIVERY'),
    Type.Literal('OPEN'),
    Type.Literal('CLICK'),
    Type.Literal('RENDERING_FAILURE'),
  ],
  {
    ref: 'EventType',
    description:
      'An email sending event type. For example, email sends, opens, and bounces are all email events.',
  },
)

export type EventType = Static<typeof EventTypeSchema>

export const EventTypesSchema = Type.Array(EventTypeSchema, { ref: 'EventTypes' })

export type EventTypes = Static<typeof EventTypesSchema>

export const AmazonResourceNameSchema = Type.String({ ref: 'AmazonResourceName' })

export type AmazonResourceName = Static<typeof AmazonResourceNameSchema>

export const KinesisFirehoseDestinationSchema = Type.Object(
  {
    IamRoleArn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the IAM role that Amazon Pinpoint uses when sending email events to the Amazon Kinesis Data Firehose stream.',
      }),
    ]),
    DeliveryStreamArn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the Amazon Kinesis Data Firehose stream that Amazon Pinpoint sends email events to.',
      }),
    ]),
  },
  {
    ref: 'KinesisFirehoseDestination',
    description:
      'An object that defines an Amazon Kinesis Data Firehose destination for email events. You can use Amazon Kinesis Data Firehose to stream data to other services, such as Amazon S3 and Amazon Redshift.',
  },
)

export type KinesisFirehoseDestination = Static<typeof KinesisFirehoseDestinationSchema>

export const DimensionNameSchema = Type.String({
  ref: 'DimensionName',
  description:
    '<p>The name of an Amazon CloudWatch dimension associated with an email sending metric. The name has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>',
})

export type DimensionName = Static<typeof DimensionNameSchema>

export const DimensionValueSourceSchema = Type.Union(
  [Type.Literal('MESSAGE_TAG'), Type.Literal('EMAIL_HEADER'), Type.Literal('LINK_TAG')],
  {
    ref: 'DimensionValueSource',
    description:
      'The location where Amazon Pinpoint finds the value of a dimension to publish to Amazon CloudWatch. If you want Amazon Pinpoint to use the message tags that you specify using an X-SES-MESSAGE-TAGS header or a parameter to the SendEmail/SendRawEmail API, choose <code>messageTag</code>. If you want Amazon Pinpoint to use your own email headers, choose <code>emailHeader</code>. If you want Amazon Pinpoint to use link tags, choose <code>linkTags</code>.',
  },
)

export type DimensionValueSource = Static<typeof DimensionValueSourceSchema>

export const DefaultDimensionValueSchema = Type.String({
  ref: 'DefaultDimensionValue',
  description:
    "<p>The default value of the dimension that is published to Amazon CloudWatch if you don't provide the value of the dimension when you send an email. This value has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>",
})

export type DefaultDimensionValue = Static<typeof DefaultDimensionValueSchema>

export const CloudWatchDimensionConfigurationSchema = Type.Object(
  {
    DimensionName: Type.Intersect([
      DimensionNameSchema,
      Type.Any({
        description:
          '<p>The name of an Amazon CloudWatch dimension associated with an email sending metric. The name has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>',
      }),
    ]),
    DimensionValueSource: Type.Intersect([
      DimensionValueSourceSchema,
      Type.Any({
        description:
          'The location where Amazon Pinpoint finds the value of a dimension to publish to Amazon CloudWatch. If you want Amazon Pinpoint to use the message tags that you specify using an X-SES-MESSAGE-TAGS header or a parameter to the SendEmail/SendRawEmail API, choose <code>messageTag</code>. If you want Amazon Pinpoint to use your own email headers, choose <code>emailHeader</code>. If you want Amazon Pinpoint to use link tags, choose <code>linkTags</code>.',
      }),
    ]),
    DefaultDimensionValue: Type.Intersect([
      DefaultDimensionValueSchema,
      Type.Any({
        description:
          "<p>The default value of the dimension that is published to Amazon CloudWatch if you don't provide the value of the dimension when you send an email. This value has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>",
      }),
    ]),
  },
  {
    ref: 'CloudWatchDimensionConfiguration',
    description:
      'An object that defines the dimension configuration to use when you send Amazon Pinpoint email events to Amazon CloudWatch.',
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
          'An array of objects that define the dimensions to use when you send email events to Amazon CloudWatch.',
      }),
    ]),
  },
  {
    ref: 'CloudWatchDestination',
    description:
      'An object that defines an Amazon CloudWatch destination for email events. You can use Amazon CloudWatch to monitor and gain insights on your email sending metrics.',
  },
)

export type CloudWatchDestination = Static<typeof CloudWatchDestinationSchema>

export const SnsDestinationSchema = Type.Object(
  {
    TopicArn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the Amazon SNS topic that you want to publish email events to. For more information about Amazon SNS topics, see the <a href="https://docs.aws.amazon.com/sns/latest/dg/CreateTopic.html">Amazon SNS Developer Guide</a>.',
      }),
    ]),
  },
  {
    ref: 'SnsDestination',
    description:
      'An object that defines an Amazon SNS destination for email events. You can use Amazon SNS to send notification when certain email events occur.',
  },
)

export type SnsDestination = Static<typeof SnsDestinationSchema>

export const PinpointDestinationSchema = Type.Object(
  {
    ApplicationArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Amazon Pinpoint project that you want to send email events to.',
        }),
      ]),
    ),
  },
  {
    ref: 'PinpointDestination',
    description:
      'An object that defines a Amazon Pinpoint destination for email events. You can use Amazon Pinpoint events to create attributes in Amazon Pinpoint projects. You can use these attributes to create segments for your campaigns.',
  },
)

export type PinpointDestination = Static<typeof PinpointDestinationSchema>

export const CreateDedicatedIpPoolResponseSchema = Type.Object(
  {},
  {
    ref: 'CreateDedicatedIpPoolResponse',
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export type CreateDedicatedIpPoolResponse = Static<typeof CreateDedicatedIpPoolResponseSchema>

export const ReportIdSchema = Type.String({
  ref: 'ReportId',
  description: 'A unique string that identifies a Deliverability dashboard report.',
})

export type ReportId = Static<typeof ReportIdSchema>

export const DeliverabilityTestStatusSchema = Type.Union(
  [Type.Literal('IN_PROGRESS'), Type.Literal('COMPLETED')],
  {
    ref: 'DeliverabilityTestStatus',
    description:
      'The status of a predictive inbox placement test. If the status is <code>IN_PROGRESS</code>, then the predictive inbox placement test is currently running. Predictive inbox placement tests are usually complete within 24 hours of creating the test. If the status is <code>COMPLETE</code>, then the test is finished, and you can use the <code>GetDeliverabilityTestReport</code> operation to view the results of the test.',
  },
)

export type DeliverabilityTestStatus = Static<typeof DeliverabilityTestStatusSchema>

export const CreateDeliverabilityTestReportResponseSchema = Type.Object(
  {
    ReportId: Type.Intersect([
      ReportIdSchema,
      Type.Any({
        description: 'A unique string that identifies the predictive inbox placement test.',
      }),
    ]),
    DeliverabilityTestStatus: Type.Intersect([
      DeliverabilityTestStatusSchema,
      Type.Any({
        description:
          'The status of the predictive inbox placement test. If the status is <code>IN_PROGRESS</code>, then the predictive inbox placement test is currently running. Predictive inbox placement tests are usually complete within 24 hours of creating the test. If the status is <code>COMPLETE</code>, then the test is finished, and you can use the <code>GetDeliverabilityTestReport</code> to view the results of the test.',
      }),
    ]),
  },
  {
    ref: 'CreateDeliverabilityTestReportResponse',
    description: 'Information about the predictive inbox placement test that you created.',
  },
)

export type CreateDeliverabilityTestReportResponse = Static<
  typeof CreateDeliverabilityTestReportResponseSchema
>

export const MessageDataSchema = Type.String({ ref: 'MessageData' })

export type MessageData = Static<typeof MessageDataSchema>

export const CharsetSchema = Type.String({ ref: 'Charset' })

export type Charset = Static<typeof CharsetSchema>

export const ContentSchema = Type.Object(
  {
    Data: Type.Intersect([
      MessageDataSchema,
      Type.Any({ description: 'The content of the message itself.' }),
    ]),
    Charset: Type.Optional(
      Type.Intersect([
        CharsetSchema,
        Type.Any({
          description:
            'The character set for the content. Because of the constraints of the SMTP protocol, Amazon Pinpoint uses 7-bit ASCII by default. If the text includes characters outside of the ASCII range, you have to specify a character set. For example, you could specify <code>UTF-8</code>, <code>ISO-8859-1</code>, or <code>Shift_JIS</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'Content',
    description:
      'An object that represents the content of the email, and optionally a character set specification.',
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
            "An object that represents the version of the message that is displayed in email clients that don't support HTML, or clients where the recipient has disabled HTML rendering.",
        }),
      ]),
    ),
    Html: Type.Optional(
      Type.Intersect([
        ContentSchema,
        Type.Any({
          description:
            'An object that represents the version of the message that is displayed in email clients that support HTML. HTML messages can include formatted text, hyperlinks, images, and more. ',
        }),
      ]),
    ),
  },
  { ref: 'Body', description: 'Represents the body of the email message.' },
)

export type Body = Static<typeof BodySchema>

export const MessageSchema = Type.Object(
  {
    Subject: Type.Intersect([
      ContentSchema,
      Type.Any({
        description:
          'The subject line of the email. The subject line can only contain 7-bit ASCII characters. However, you can specify non-ASCII characters in the subject line by using encoded-word syntax, as described in <a href="https://tools.ietf.org/html/rfc2047">RFC 2047</a>.',
      }),
    ]),
    Body: Type.Intersect([
      BodySchema,
      Type.Any({
        description:
          'The body of the message. You can specify an HTML version of the message, a text-only version of the message, or both.',
      }),
    ]),
  },
  {
    ref: 'Message',
    description:
      "Represents the email message that you're sending. The <code>Message</code> object consists of a subject line and a message body.",
  },
)

export type Message = Static<typeof MessageSchema>

export const RawMessageDataSchema = Type.String({
  ref: 'RawMessageData',
  description:
    '<p>The raw email message. The message has to meet the following criteria:</p> <ul> <li> <p>The message has to contain a header and a body, separated by one blank line.</p> </li> <li> <p>All of the required header fields must be present in the message.</p> </li> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>Attachments must be in a file format that Amazon Pinpoint supports. </p> </li> <li> <p>The entire message must be Base64 encoded.</p> </li> <li> <p>If any of the MIME parts in your message contain content that is outside of the 7-bit ASCII character range, you should encode that content to ensure that recipients\' email clients render the message properly.</p> </li> <li> <p>The length of any single line of text in the message can\'t exceed 1,000 characters. This restriction is defined in <a href="https://tools.ietf.org/html/rfc5321">RFC 5321</a>.</p> </li> </ul>',
})

export type RawMessageData = Static<typeof RawMessageDataSchema>

export const RawMessageSchema = Type.Object(
  {
    Data: Type.Intersect([
      RawMessageDataSchema,
      Type.Any({
        description:
          '<p>The raw email message. The message has to meet the following criteria:</p> <ul> <li> <p>The message has to contain a header and a body, separated by one blank line.</p> </li> <li> <p>All of the required header fields must be present in the message.</p> </li> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>Attachments must be in a file format that Amazon Pinpoint supports. </p> </li> <li> <p>The entire message must be Base64 encoded.</p> </li> <li> <p>If any of the MIME parts in your message contain content that is outside of the 7-bit ASCII character range, you should encode that content to ensure that recipients\' email clients render the message properly.</p> </li> <li> <p>The length of any single line of text in the message can\'t exceed 1,000 characters. This restriction is defined in <a href="https://tools.ietf.org/html/rfc5321">RFC 5321</a>.</p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'RawMessage', description: 'The raw email message.' },
)

export type RawMessage = Static<typeof RawMessageSchema>

export const TemplateArnSchema = Type.String({ ref: 'TemplateArn' })

export type TemplateArn = Static<typeof TemplateArnSchema>

export const TemplateDataSchema = Type.String({ ref: 'TemplateData', maxLength: 262144 })

export type TemplateData = Static<typeof TemplateDataSchema>

export const TemplateSchema = Type.Object(
  {
    TemplateArn: Type.Optional(
      Type.Intersect([
        TemplateArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the template.' }),
      ]),
    ),
    TemplateData: Type.Optional(
      Type.Intersect([
        TemplateDataSchema,
        Type.Any({
          description:
            'An object that defines the values to use for message variables in the template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the value to use for that variable.',
        }),
      ]),
    ),
  },
  { ref: 'Template' },
)

export type Template = Static<typeof TemplateSchema>

export const AccountSuspendedExceptionSchema = Type.Any({ ref: 'AccountSuspendedException' })

export type AccountSuspendedException = Static<typeof AccountSuspendedExceptionSchema>

export const SendingPausedExceptionSchema = Type.Any({ ref: 'SendingPausedException' })

export type SendingPausedException = Static<typeof SendingPausedExceptionSchema>

export const MessageRejectedSchema = Type.Any({ ref: 'MessageRejected' })

export type MessageRejected = Static<typeof MessageRejectedSchema>

export const MailFromDomainNotVerifiedExceptionSchema = Type.Any({
  ref: 'MailFromDomainNotVerifiedException',
})

export type MailFromDomainNotVerifiedException = Static<
  typeof MailFromDomainNotVerifiedExceptionSchema
>

export const IdentityTypeSchema = Type.Union(
  [Type.Literal('EMAIL_ADDRESS'), Type.Literal('DOMAIN'), Type.Literal('MANAGED_DOMAIN')],
  {
    ref: 'IdentityType',
    description:
      '<p>The email identity type. The identity type can be one of the following:</p> <ul> <li> <p> <code>EMAIL_ADDRESS</code> – The identity is an email address.</p> </li> <li> <p> <code>DOMAIN</code> – The identity is a domain.</p> </li> </ul>',
  },
)

export type IdentityType = Static<typeof IdentityTypeSchema>

export const DkimStatusSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('SUCCESS'),
    Type.Literal('FAILED'),
    Type.Literal('TEMPORARY_FAILURE'),
    Type.Literal('NOT_STARTED'),
  ],
  {
    ref: 'DkimStatus',
    description:
      "<p>The DKIM authentication status of the identity. The status can be one of the following:</p> <ul> <li> <p> <code>PENDING</code> – The DKIM verification process was initiated, and Amazon Pinpoint is still waiting for the required CNAME records to appear in the DNS configuration for the domain.</p> </li> <li> <p> <code>SUCCESS</code> – The DKIM authentication process completed successfully.</p> </li> <li> <p> <code>FAILED</code> – The DKIM authentication process failed. This can happen when Amazon Pinpoint fails to find the required CNAME records in the DNS configuration of the domain.</p> </li> <li> <p> <code>TEMPORARY_FAILURE</code> – A temporary issue is preventing Amazon Pinpoint from determining the DKIM authentication status of the domain.</p> </li> <li> <p> <code>NOT_STARTED</code> – The DKIM verification process hasn't been initiated for the domain.</p> </li> </ul>",
  },
)

export type DkimStatus = Static<typeof DkimStatusSchema>

export const DnsTokenSchema = Type.String({ ref: 'DnsToken' })

export type DnsToken = Static<typeof DnsTokenSchema>

export const DnsTokenListSchema = Type.Array(DnsTokenSchema, { ref: 'DnsTokenList' })

export type DnsTokenList = Static<typeof DnsTokenListSchema>

export const DkimAttributesSchema = Type.Object(
  {
    SigningEnabled: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({
          description:
            "If the value is <code>true</code>, then the messages that Amazon Pinpoint sends from the identity are DKIM-signed. If the value is <code>false</code>, then the messages that Amazon Pinpoint sends from the identity aren't DKIM-signed.",
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        DkimStatusSchema,
        Type.Any({
          description:
            "<p>Describes whether or not Amazon Pinpoint has successfully located the DKIM records in the DNS records for the domain. The status can be one of the following:</p> <ul> <li> <p> <code>PENDING</code> – Amazon Pinpoint hasn't yet located the DKIM records in the DNS configuration for the domain, but will continue to attempt to locate them.</p> </li> <li> <p> <code>SUCCESS</code> – Amazon Pinpoint located the DKIM records in the DNS configuration for the domain and determined that they're correct. Amazon Pinpoint can now send DKIM-signed email from the identity.</p> </li> <li> <p> <code>FAILED</code> – Amazon Pinpoint was unable to locate the DKIM records in the DNS settings for the domain, and won't continue to search for them.</p> </li> <li> <p> <code>TEMPORARY_FAILURE</code> – A temporary issue occurred, which prevented Amazon Pinpoint from determining the DKIM status for the domain.</p> </li> <li> <p> <code>NOT_STARTED</code> – Amazon Pinpoint hasn't yet started searching for the DKIM records in the DKIM records for the domain.</p> </li> </ul>",
        }),
      ]),
    ),
    Tokens: Type.Optional(
      Type.Intersect([
        DnsTokenListSchema,
        Type.Any({
          description:
            'A set of unique strings that you use to create a set of CNAME records that you add to the DNS configuration for your domain. When Amazon Pinpoint detects these records in the DNS configuration for your domain, the DKIM authentication process is complete. Amazon Pinpoint usually detects these records within about 72 hours of adding them to the DNS configuration for your domain.',
        }),
      ]),
    ),
  },
  {
    ref: 'DkimAttributes',
    description:
      'An object that contains information about the DKIM configuration for an email identity.',
  },
)

export type DkimAttributes = Static<typeof DkimAttributesSchema>

export const CreateEmailIdentityResponseSchema = Type.Object(
  {
    IdentityType: Type.Optional(
      Type.Intersect([IdentityTypeSchema, Type.Any({ description: 'The email identity type.' })]),
    ),
    VerifiedForSendingStatus: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({
          description:
            'Specifies whether or not the identity is verified. In Amazon Pinpoint, you can only send email from verified email addresses or domains. For more information about verifying identities, see the <a href="https://docs.aws.amazon.com/pinpoint/latest/userguide/channels-email-manage-verify.html">Amazon Pinpoint User Guide</a>.',
        }),
      ]),
    ),
    DkimAttributes: Type.Optional(
      Type.Intersect([
        DkimAttributesSchema,
        Type.Any({
          description:
            'An object that contains information about the DKIM attributes for the identity. This object includes the tokens that you use to create the CNAME records that are required to complete the DKIM verification process.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateEmailIdentityResponse',
    description:
      '<p>If the email identity is a domain, this object contains tokens that you can use to create a set of CNAME records. To sucessfully verify your domain, you have to add these records to the DNS configuration for your domain.</p> <p>If the email identity is an email address, this object is empty. </p>',
  },
)

export type CreateEmailIdentityResponse = Static<typeof CreateEmailIdentityResponseSchema>

export const DeleteConfigurationSetResponseSchema = Type.Object(
  {},
  {
    ref: 'DeleteConfigurationSetResponse',
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export type DeleteConfigurationSetResponse = Static<typeof DeleteConfigurationSetResponseSchema>

export const DeleteConfigurationSetEventDestinationResponseSchema = Type.Object(
  {},
  {
    ref: 'DeleteConfigurationSetEventDestinationResponse',
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export type DeleteConfigurationSetEventDestinationResponse = Static<
  typeof DeleteConfigurationSetEventDestinationResponseSchema
>

export const DeleteDedicatedIpPoolResponseSchema = Type.Object(
  {},
  {
    ref: 'DeleteDedicatedIpPoolResponse',
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export type DeleteDedicatedIpPoolResponse = Static<typeof DeleteDedicatedIpPoolResponseSchema>

export const DeleteEmailIdentityResponseSchema = Type.Object(
  {},
  {
    ref: 'DeleteEmailIdentityResponse',
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export type DeleteEmailIdentityResponse = Static<typeof DeleteEmailIdentityResponseSchema>

export const Max24HourSendSchema = Type.Number({ ref: 'Max24HourSend' })

export type Max24HourSend = Static<typeof Max24HourSendSchema>

export const MaxSendRateSchema = Type.Number({ ref: 'MaxSendRate' })

export type MaxSendRate = Static<typeof MaxSendRateSchema>

export const SentLast24HoursSchema = Type.Number({ ref: 'SentLast24Hours' })

export type SentLast24Hours = Static<typeof SentLast24HoursSchema>

export const SendQuotaSchema = Type.Object(
  {
    Max24HourSend: Type.Optional(
      Type.Intersect([
        Max24HourSendSchema,
        Type.Any({
          description:
            'The maximum number of emails that you can send in the current AWS Region over a 24-hour period. This value is also called your <i>sending quota</i>.',
        }),
      ]),
    ),
    MaxSendRate: Type.Optional(
      Type.Intersect([
        MaxSendRateSchema,
        Type.Any({
          description:
            'The maximum number of emails that you can send per second in the current AWS Region. This value is also called your <i>maximum sending rate</i> or your <i>maximum TPS (transactions per second) rate</i>.',
        }),
      ]),
    ),
    SentLast24Hours: Type.Optional(
      Type.Intersect([
        SentLast24HoursSchema,
        Type.Any({
          description:
            'The number of emails sent from your Amazon Pinpoint account in the current AWS Region over the past 24 hours.',
        }),
      ]),
    ),
  },
  {
    ref: 'SendQuota',
    description:
      'An object that contains information about the per-day and per-second sending limits for your Amazon Pinpoint account in the current AWS Region.',
  },
)

export type SendQuota = Static<typeof SendQuotaSchema>

export const GeneralEnforcementStatusSchema = Type.String({ ref: 'GeneralEnforcementStatus' })

export type GeneralEnforcementStatus = Static<typeof GeneralEnforcementStatusSchema>

export const GetAccountResponseSchema = Type.Object(
  {
    SendQuota: Type.Optional(
      Type.Intersect([
        SendQuotaSchema,
        Type.Any({
          description:
            'An object that contains information about the per-day and per-second sending limits for your Amazon Pinpoint account in the current AWS Region.',
        }),
      ]),
    ),
    SendingEnabled: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({
          description:
            'Indicates whether or not email sending is enabled for your Amazon Pinpoint account in the current AWS Region.',
        }),
      ]),
    ),
    DedicatedIpAutoWarmupEnabled: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({
          description:
            'Indicates whether or not the automatic warm-up feature is enabled for dedicated IP addresses that are associated with your account.',
        }),
      ]),
    ),
    EnforcementStatus: Type.Optional(
      Type.Intersect([
        GeneralEnforcementStatusSchema,
        Type.Any({
          description:
            "<p>The reputation status of your Amazon Pinpoint account. The status can be one of the following:</p> <ul> <li> <p> <code>HEALTHY</code> – There are no reputation-related issues that currently impact your account.</p> </li> <li> <p> <code>PROBATION</code> – We've identified some issues with your Amazon Pinpoint account. We're placing your account under review while you work on correcting these issues.</p> </li> <li> <p> <code>SHUTDOWN</code> – Your account's ability to send email is currently paused because of an issue with the email sent from your account. When you correct the issue, you can contact us and request that your account's ability to send email is resumed.</p> </li> </ul>",
        }),
      ]),
    ),
    ProductionAccessEnabled: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({
          description:
            '<p>Indicates whether or not your account has production access in the current AWS Region.</p> <p>If the value is <code>false</code>, then your account is in the <i>sandbox</i>. When your account is in the sandbox, you can only send email to verified identities. Additionally, the maximum number of emails you can send in a 24-hour period (your sending quota) is 200, and the maximum number of emails you can send per second (your maximum sending rate) is 1.</p> <p>If the value is <code>true</code>, then your account has production access. When your account has production access, you can send email to any address. The sending quota and maximum sending rate for your account vary based on your specific use case.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'GetAccountResponse',
    description:
      'A list of details about the email-sending capabilities of your Amazon Pinpoint account in the current AWS Region.',
  },
)

export type GetAccountResponse = Static<typeof GetAccountResponseSchema>

export const RblNameSchema = Type.String({
  ref: 'RblName',
  description: 'The name of a blacklist that an IP address was found on.',
})

export type RblName = Static<typeof RblNameSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const BlacklistingDescriptionSchema = Type.String({
  ref: 'BlacklistingDescription',
  description: 'A description of the blacklisting event.',
})

export type BlacklistingDescription = Static<typeof BlacklistingDescriptionSchema>

export const BlacklistEntrySchema = Type.Object(
  {
    RblName: Type.Optional(
      Type.Intersect([
        RblNameSchema,
        Type.Any({ description: 'The name of the blacklist that the IP address appears on.' }),
      ]),
    ),
    ListingTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The time when the blacklisting event occurred, shown in Unix time format.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        BlacklistingDescriptionSchema,
        Type.Any({
          description:
            'Additional information about the blacklisting event, as provided by the blacklist maintainer.',
        }),
      ]),
    ),
  },
  {
    ref: 'BlacklistEntry',
    description:
      'An object that contains information about a blacklisting event that impacts one of the dedicated IP addresses that is associated with your account.',
  },
)

export type BlacklistEntry = Static<typeof BlacklistEntrySchema>

export const BlacklistEntriesSchema = Type.Array(BlacklistEntrySchema, { ref: 'BlacklistEntries' })

export type BlacklistEntries = Static<typeof BlacklistEntriesSchema>

export const BlacklistReportSchema = Type.Record(Type.String(), BlacklistEntriesSchema, {
  ref: 'BlacklistReport',
})

export type BlacklistReport = Static<typeof BlacklistReportSchema>

export const GetBlacklistReportsResponseSchema = Type.Object(
  {
    BlacklistReport: Type.Intersect([
      BlacklistReportSchema,
      Type.Any({
        description:
          'An object that contains information about a blacklist that one of your dedicated IP addresses appears on.',
      }),
    ]),
  },
  {
    ref: 'GetBlacklistReportsResponse',
    description: 'An object that contains information about blacklist events.',
  },
)

export type GetBlacklistReportsResponse = Static<typeof GetBlacklistReportsResponseSchema>

export const BlacklistItemNameSchema = Type.String({
  ref: 'BlacklistItemName',
  description: 'An IP address that you want to obtain blacklist information for.',
})

export type BlacklistItemName = Static<typeof BlacklistItemNameSchema>

export const ConfigurationSetNameSchema = Type.String({
  ref: 'ConfigurationSetName',
  description:
    '<p>The name of a configuration set.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
})

export type ConfigurationSetName = Static<typeof ConfigurationSetNameSchema>

export const TrackingOptionsSchema = Type.Object(
  {
    CustomRedirectDomain: Type.Intersect([
      CustomRedirectDomainSchema,
      Type.Any({
        description: 'The domain that you want to use for tracking open and click events.',
      }),
    ]),
  },
  {
    ref: 'TrackingOptions',
    description:
      "<p>An object that defines the tracking options for a configuration set. When you use Amazon Pinpoint to send an email, it contains an invisible image that's used to track when recipients open your email. If your email contains links, those links are changed slightly in order to track when recipients click them.</p> <p>These images and links include references to a domain operated by AWS. You can optionally configure Amazon Pinpoint to use a domain that you operate for these images and links.</p>",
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
    SendingPoolName: Type.Optional(
      Type.Intersect([
        PoolNameSchema,
        Type.Any({
          description:
            'The name of the dedicated IP pool that you want to associate with the configuration set.',
        }),
      ]),
    ),
  },
  {
    ref: 'DeliveryOptions',
    description: 'Used to associate a configuration set with a dedicated IP pool.',
  },
)

export type DeliveryOptions = Static<typeof DeliveryOptionsSchema>

export const ReputationOptionsSchema = Type.Object(
  {
    ReputationMetricsEnabled: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({
          description:
            'If <code>true</code>, tracking of reputation metrics is enabled for the configuration set. If <code>false</code>, tracking of reputation metrics is disabled for the configuration set.',
        }),
      ]),
    ),
    LastFreshStart: Type.Optional(
      Type.Intersect([
        LastFreshStartSchema,
        Type.Any({
          description:
            'The date and time (in Unix time) when the reputation metrics were last given a fresh start. When your account is given a fresh start, your reputation metrics are calculated starting from the date of the fresh start.',
        }),
      ]),
    ),
  },
  {
    ref: 'ReputationOptions',
    description:
      'Enable or disable collection of reputation metrics for emails that you send using this configuration set in the current AWS Region. ',
  },
)

export type ReputationOptions = Static<typeof ReputationOptionsSchema>

export const SendingOptionsSchema = Type.Object(
  {
    SendingEnabled: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({
          description:
            'If <code>true</code>, email sending is enabled for the configuration set. If <code>false</code>, email sending is disabled for the configuration set.',
        }),
      ]),
    ),
  },
  {
    ref: 'SendingOptions',
    description:
      'Used to enable or disable email sending for messages that use this configuration set in the current AWS Region.',
  },
)

export type SendingOptions = Static<typeof SendingOptionsSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList' })

export type TagList = Static<typeof TagListSchema>

export const GetConfigurationSetResponseSchema = Type.Object(
  {
    ConfigurationSetName: Type.Optional(
      Type.Intersect([
        ConfigurationSetNameSchema,
        Type.Any({ description: 'The name of the configuration set.' }),
      ]),
    ),
    TrackingOptions: Type.Optional(
      Type.Intersect([
        TrackingOptionsSchema,
        Type.Any({
          description:
            'An object that defines the open and click tracking options for emails that you send using the configuration set.',
        }),
      ]),
    ),
    DeliveryOptions: Type.Optional(
      Type.Intersect([
        DeliveryOptionsSchema,
        Type.Any({
          description:
            'An object that defines the dedicated IP pool that is used to send emails that you send using the configuration set.',
        }),
      ]),
    ),
    ReputationOptions: Type.Optional(
      Type.Intersect([
        ReputationOptionsSchema,
        Type.Any({
          description:
            'An object that defines whether or not Amazon Pinpoint collects reputation metrics for the emails that you send that use the configuration set.',
        }),
      ]),
    ),
    SendingOptions: Type.Optional(
      Type.Intersect([
        SendingOptionsSchema,
        Type.Any({
          description:
            'An object that defines whether or not Amazon Pinpoint can send email that you send using the configuration set.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'An array of objects that define the tags (keys and values) that are associated with the configuration set.',
        }),
      ]),
    ),
  },
  { ref: 'GetConfigurationSetResponse', description: 'Information about a configuration set.' },
)

export type GetConfigurationSetResponse = Static<typeof GetConfigurationSetResponseSchema>

export const EventDestinationNameSchema = Type.String({
  ref: 'EventDestinationName',
  description:
    '<p>The name of an event destination.</p> <p>In Amazon Pinpoint, <i>events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
})

export type EventDestinationName = Static<typeof EventDestinationNameSchema>

export const EventDestinationSchema = Type.Object(
  {
    Name: Type.Intersect([
      EventDestinationNameSchema,
      Type.Any({ description: 'A name that identifies the event destination.' }),
    ]),
    Enabled: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({
          description:
            "<p>If <code>true</code>, the event destination is enabled. When the event destination is enabled, the specified event types are sent to the destinations in this <code>EventDestinationDefinition</code>.</p> <p>If <code>false</code>, the event destination is disabled. When the event destination is disabled, events aren't sent to the specified destinations.</p>",
        }),
      ]),
    ),
    MatchingEventTypes: Type.Intersect([
      EventTypesSchema,
      Type.Any({
        description:
          'The types of events that Amazon Pinpoint sends to the specified event destinations.',
      }),
    ]),
    KinesisFirehoseDestination: Type.Optional(
      Type.Intersect([
        KinesisFirehoseDestinationSchema,
        Type.Any({
          description:
            'An object that defines an Amazon Kinesis Data Firehose destination for email events. You can use Amazon Kinesis Data Firehose to stream data to other services, such as Amazon S3 and Amazon Redshift.',
        }),
      ]),
    ),
    CloudWatchDestination: Type.Optional(
      Type.Intersect([
        CloudWatchDestinationSchema,
        Type.Any({
          description:
            'An object that defines an Amazon CloudWatch destination for email events. You can use Amazon CloudWatch to monitor and gain insights on your email sending metrics.',
        }),
      ]),
    ),
    SnsDestination: Type.Optional(
      Type.Intersect([
        SnsDestinationSchema,
        Type.Any({
          description:
            'An object that defines an Amazon SNS destination for email events. You can use Amazon SNS to send notification when certain email events occur.',
        }),
      ]),
    ),
    PinpointDestination: Type.Optional(
      Type.Intersect([
        PinpointDestinationSchema,
        Type.Any({
          description:
            'An object that defines a Amazon Pinpoint destination for email events. You can use Amazon Pinpoint events to create attributes in Amazon Pinpoint projects. You can use these attributes to create segments for your campaigns.',
        }),
      ]),
    ),
  },
  {
    ref: 'EventDestination',
    description:
      'In Amazon Pinpoint, <i>events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.',
  },
)

export type EventDestination = Static<typeof EventDestinationSchema>

export const EventDestinationsSchema = Type.Array(EventDestinationSchema, {
  ref: 'EventDestinations',
})

export type EventDestinations = Static<typeof EventDestinationsSchema>

export const GetConfigurationSetEventDestinationsResponseSchema = Type.Object(
  {
    EventDestinations: Type.Optional(
      Type.Intersect([
        EventDestinationsSchema,
        Type.Any({
          description:
            'An array that includes all of the events destinations that have been configured for the configuration set.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetConfigurationSetEventDestinationsResponse',
    description: 'Information about an event destination for a configuration set.',
  },
)

export type GetConfigurationSetEventDestinationsResponse = Static<
  typeof GetConfigurationSetEventDestinationsResponseSchema
>

export const IpSchema = Type.String({
  ref: 'Ip',
  description: 'A dedicated IP address that is associated with your Amazon Pinpoint account.',
})

export type Ip = Static<typeof IpSchema>

export const WarmupStatusSchema = Type.Union([Type.Literal('IN_PROGRESS'), Type.Literal('DONE')], {
  ref: 'WarmupStatus',
  description: 'The warmup status of a dedicated IP.',
})

export type WarmupStatus = Static<typeof WarmupStatusSchema>

export const Percentage100WrapperSchema = Type.Integer({ ref: 'Percentage100Wrapper' })

export type Percentage100Wrapper = Static<typeof Percentage100WrapperSchema>

export const DedicatedIpSchema = Type.Object(
  {
    Ip: Type.Intersect([
      IpSchema,
      Type.Any({
        description: 'An IP address that is reserved for use by your Amazon Pinpoint account.',
      }),
    ]),
    WarmupStatus: Type.Intersect([
      WarmupStatusSchema,
      Type.Any({
        description:
          "<p>The warm-up status of a dedicated IP address. The status can have one of the following values:</p> <ul> <li> <p> <code>IN_PROGRESS</code> – The IP address isn't ready to use because the dedicated IP warm-up process is ongoing.</p> </li> <li> <p> <code>DONE</code> – The dedicated IP warm-up process is complete, and the IP address is ready to use.</p> </li> </ul>",
      }),
    ]),
    WarmupPercentage: Type.Intersect([
      Percentage100WrapperSchema,
      Type.Any({
        description:
          'Indicates how complete the dedicated IP warm-up process is. When this value equals 1, the address has completed the warm-up process and is ready for use.',
      }),
    ]),
    PoolName: Type.Optional(
      Type.Intersect([
        PoolNameSchema,
        Type.Any({
          description: 'The name of the dedicated IP pool that the IP address is associated with.',
        }),
      ]),
    ),
  },
  {
    ref: 'DedicatedIp',
    description:
      '<p>Contains information about a dedicated IP address that is associated with your Amazon Pinpoint account.</p> <p/>',
  },
)

export type DedicatedIp = Static<typeof DedicatedIpSchema>

export const GetDedicatedIpResponseSchema = Type.Object(
  {
    DedicatedIp: Type.Optional(
      Type.Intersect([
        DedicatedIpSchema,
        Type.Any({
          description: 'An object that contains information about a dedicated IP address.',
        }),
      ]),
    ),
  },
  { ref: 'GetDedicatedIpResponse', description: 'Information about a dedicated IP address.' },
)

export type GetDedicatedIpResponse = Static<typeof GetDedicatedIpResponseSchema>

export const DedicatedIpListSchema = Type.Array(DedicatedIpSchema, {
  ref: 'DedicatedIpList',
  description:
    'A list of dedicated IP addresses that are associated with your Amazon Pinpoint account.',
})

export type DedicatedIpList = Static<typeof DedicatedIpListSchema>

export const NextTokenSchema = Type.String({ ref: 'NextToken' })

export type NextToken = Static<typeof NextTokenSchema>

export const GetDedicatedIpsResponseSchema = Type.Object(
  {
    DedicatedIps: Type.Optional(
      Type.Intersect([
        DedicatedIpListSchema,
        Type.Any({
          description:
            'A list of dedicated IP addresses that are reserved for use by your Amazon Pinpoint account.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that indicates that there are additional dedicated IP addresses to list. To view additional addresses, issue another request to <code>GetDedicatedIps</code>, passing this token in the <code>NextToken</code> parameter.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetDedicatedIpsResponse',
    description:
      'Information about the dedicated IP addresses that are associated with your Amazon Pinpoint account.',
  },
)

export type GetDedicatedIpsResponse = Static<typeof GetDedicatedIpsResponseSchema>

export const DeliverabilityDashboardAccountStatusSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('PENDING_EXPIRATION'), Type.Literal('DISABLED')],
  {
    ref: 'DeliverabilityDashboardAccountStatus',
    description:
      'The current status of your Deliverability dashboard subscription. If this value is <code>PENDING_EXPIRATION</code>, your subscription is scheduled to expire at the end of the current calendar month.',
  },
)

export type DeliverabilityDashboardAccountStatus = Static<
  typeof DeliverabilityDashboardAccountStatusSchema
>

export const DomainSchema = Type.String({ ref: 'Domain' })

export type Domain = Static<typeof DomainSchema>

export const IspNameSchema = Type.String({
  ref: 'IspName',
  description: 'The name of an email provider.',
})

export type IspName = Static<typeof IspNameSchema>

export const IspNameListSchema = Type.Array(IspNameSchema, { ref: 'IspNameList' })

export type IspNameList = Static<typeof IspNameListSchema>

export const InboxPlacementTrackingOptionSchema = Type.Object(
  {
    Global: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({
          description: 'Specifies whether inbox placement data is being tracked for the domain.',
        }),
      ]),
    ),
    TrackedIsps: Type.Optional(
      Type.Intersect([
        IspNameListSchema,
        Type.Any({
          description:
            'An array of strings, one for each major email provider that the inbox placement data applies to.',
        }),
      ]),
    ),
  },
  {
    ref: 'InboxPlacementTrackingOption',
    description:
      'An object that contains information about the inbox placement data settings for a verified domain that’s associated with your AWS account. This data is available only if you enabled the Deliverability dashboard for the domain (<code>PutDeliverabilityDashboardOption</code> operation).',
  },
)

export type InboxPlacementTrackingOption = Static<typeof InboxPlacementTrackingOptionSchema>

export const DomainDeliverabilityTrackingOptionSchema = Type.Object(
  {
    Domain: Type.Optional(
      Type.Intersect([
        DomainSchema,
        Type.Any({
          description:
            'A verified domain that’s associated with your AWS account and currently has an active Deliverability dashboard subscription.',
        }),
      ]),
    ),
    SubscriptionStartDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date, in Unix time format, when you enabled the Deliverability dashboard for the domain.',
        }),
      ]),
    ),
    InboxPlacementTrackingOption: Type.Optional(
      Type.Intersect([
        InboxPlacementTrackingOptionSchema,
        Type.Any({
          description:
            'An object that contains information about the inbox placement data settings for the domain.',
        }),
      ]),
    ),
  },
  {
    ref: 'DomainDeliverabilityTrackingOption',
    description:
      'An object that contains information about the Deliverability dashboard subscription for a verified domain that you use to send email and currently has an active Deliverability dashboard subscription. If a Deliverability dashboard subscription is active for a domain, you gain access to reputation, inbox placement, and other metrics for the domain.',
  },
)

export type DomainDeliverabilityTrackingOption = Static<
  typeof DomainDeliverabilityTrackingOptionSchema
>

export const DomainDeliverabilityTrackingOptionsSchema = Type.Array(
  DomainDeliverabilityTrackingOptionSchema,
  {
    ref: 'DomainDeliverabilityTrackingOptions',
    description:
      'An object that contains information about the Deliverability dashboard subscription for a verified domain that you use to send email and currently has an active Deliverability dashboard subscription. If a Deliverability dashboard subscription is active for a domain, you gain access to reputation, inbox placement, and other metrics for the domain.',
  },
)

export type DomainDeliverabilityTrackingOptions = Static<
  typeof DomainDeliverabilityTrackingOptionsSchema
>

export const GetDeliverabilityDashboardOptionsResponseSchema = Type.Object(
  {
    DashboardEnabled: Type.Intersect([
      EnabledSchema,
      Type.Any({
        description:
          'Specifies whether the Deliverability dashboard is enabled for your Amazon Pinpoint account. If this value is <code>true</code>, the dashboard is enabled.',
      }),
    ]),
    SubscriptionExpiryDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date, in Unix time format, when your current subscription to the Deliverability dashboard is scheduled to expire, if your subscription is scheduled to expire at the end of the current calendar month. This value is null if you have an active subscription that isn’t due to expire at the end of the month.',
        }),
      ]),
    ),
    AccountStatus: Type.Optional(
      Type.Intersect([
        DeliverabilityDashboardAccountStatusSchema,
        Type.Any({
          description:
            'The current status of your Deliverability dashboard subscription. If this value is <code>PENDING_EXPIRATION</code>, your subscription is scheduled to expire at the end of the current calendar month.',
        }),
      ]),
    ),
    ActiveSubscribedDomains: Type.Optional(
      Type.Intersect([
        DomainDeliverabilityTrackingOptionsSchema,
        Type.Any({
          description:
            'An array of objects, one for each verified domain that you use to send email and currently has an active Deliverability dashboard subscription that isn’t scheduled to expire at the end of the current calendar month.',
        }),
      ]),
    ),
    PendingExpirationSubscribedDomains: Type.Optional(
      Type.Intersect([
        DomainDeliverabilityTrackingOptionsSchema,
        Type.Any({
          description:
            "An array of objects, one for each verified domain that you use to send email and currently has an active Deliverability dashboard subscription that's scheduled to expire at the end of the current calendar month.",
        }),
      ]),
    ),
  },
  {
    ref: 'GetDeliverabilityDashboardOptionsResponse',
    description:
      'An object that shows the status of the Deliverability dashboard for your Amazon Pinpoint account.',
  },
)

export type GetDeliverabilityDashboardOptionsResponse = Static<
  typeof GetDeliverabilityDashboardOptionsResponseSchema
>

export const ReportNameSchema = Type.String({
  ref: 'ReportName',
  description: 'A name that helps you identify a report generated by the Deliverability dashboard.',
})

export type ReportName = Static<typeof ReportNameSchema>

export const DeliverabilityTestSubjectSchema = Type.String({
  ref: 'DeliverabilityTestSubject',
  description:
    'The subject line for an email that you submitted in a predictive inbox placement test.',
})

export type DeliverabilityTestSubject = Static<typeof DeliverabilityTestSubjectSchema>

export const EmailAddressSchema = Type.String({ ref: 'EmailAddress' })

export type EmailAddress = Static<typeof EmailAddressSchema>

export const DeliverabilityTestReportSchema = Type.Object(
  {
    ReportId: Type.Optional(
      Type.Intersect([
        ReportIdSchema,
        Type.Any({
          description: 'A unique string that identifies the predictive inbox placement test.',
        }),
      ]),
    ),
    ReportName: Type.Optional(
      Type.Intersect([
        ReportNameSchema,
        Type.Any({
          description: 'A name that helps you identify a predictive inbox placement test report.',
        }),
      ]),
    ),
    Subject: Type.Optional(
      Type.Intersect([
        DeliverabilityTestSubjectSchema,
        Type.Any({
          description:
            'The subject line for an email that you submitted in a predictive inbox placement test.',
        }),
      ]),
    ),
    FromEmailAddress: Type.Optional(
      Type.Intersect([
        EmailAddressSchema,
        Type.Any({
          description:
            'The sender address that you specified for the predictive inbox placement test.',
        }),
      ]),
    ),
    CreateDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time when the predictive inbox placement test was created, in Unix time format.',
        }),
      ]),
    ),
    DeliverabilityTestStatus: Type.Optional(
      Type.Intersect([
        DeliverabilityTestStatusSchema,
        Type.Any({
          description:
            'The status of the predictive inbox placement test. If the status is <code>IN_PROGRESS</code>, then the predictive inbox placement test is currently running. Predictive inbox placement tests are usually complete within 24 hours of creating the test. If the status is <code>COMPLETE</code>, then the test is finished, and you can use the <code>GetDeliverabilityTestReport</code> to view the results of the test.',
        }),
      ]),
    ),
  },
  {
    ref: 'DeliverabilityTestReport',
    description: 'An object that contains metadata related to a predictive inbox placement test.',
  },
)

export type DeliverabilityTestReport = Static<typeof DeliverabilityTestReportSchema>

export const PercentageSchema = Type.Number({
  ref: 'Percentage',
  description: 'An object that contains information about inbox placement percentages.',
})

export type Percentage = Static<typeof PercentageSchema>

export const PlacementStatisticsSchema = Type.Object(
  {
    InboxPercentage: Type.Optional(
      Type.Intersect([
        PercentageSchema,
        Type.Any({
          description:
            "The percentage of emails that arrived in recipients' inboxes during the predictive inbox placement test.",
        }),
      ]),
    ),
    SpamPercentage: Type.Optional(
      Type.Intersect([
        PercentageSchema,
        Type.Any({
          description:
            "The percentage of emails that arrived in recipients' spam or junk mail folders during the predictive inbox placement test.",
        }),
      ]),
    ),
    MissingPercentage: Type.Optional(
      Type.Intersect([
        PercentageSchema,
        Type.Any({
          description:
            "The percentage of emails that didn't arrive in recipients' inboxes at all during the predictive inbox placement test.",
        }),
      ]),
    ),
    SpfPercentage: Type.Optional(
      Type.Intersect([
        PercentageSchema,
        Type.Any({
          description:
            'The percentage of emails that were authenticated by using Sender Policy Framework (SPF) during the predictive inbox placement test.',
        }),
      ]),
    ),
    DkimPercentage: Type.Optional(
      Type.Intersect([
        PercentageSchema,
        Type.Any({
          description:
            'The percentage of emails that were authenticated by using DomainKeys Identified Mail (DKIM) during the predictive inbox placement test.',
        }),
      ]),
    ),
  },
  {
    ref: 'PlacementStatistics',
    description: 'An object that contains inbox placement data for an email provider.',
  },
)

export type PlacementStatistics = Static<typeof PlacementStatisticsSchema>

export const IspPlacementSchema = Type.Object(
  {
    IspName: Type.Optional(
      Type.Intersect([
        IspNameSchema,
        Type.Any({
          description: 'The name of the email provider that the inbox placement data applies to.',
        }),
      ]),
    ),
    PlacementStatistics: Type.Optional(
      Type.Intersect([
        PlacementStatisticsSchema,
        Type.Any({
          description:
            'An object that contains inbox placement metrics for a specific email provider.',
        }),
      ]),
    ),
  },
  {
    ref: 'IspPlacement',
    description:
      'An object that describes how email sent during the predictive inbox placement test was handled by a certain email provider.',
  },
)

export type IspPlacement = Static<typeof IspPlacementSchema>

export const IspPlacementsSchema = Type.Array(IspPlacementSchema, { ref: 'IspPlacements' })

export type IspPlacements = Static<typeof IspPlacementsSchema>

export const MessageContentSchema = Type.String({
  ref: 'MessageContent',
  description: 'The body of an email message.',
})

export type MessageContent = Static<typeof MessageContentSchema>

export const GetDeliverabilityTestReportResponseSchema = Type.Object(
  {
    DeliverabilityTestReport: Type.Intersect([
      DeliverabilityTestReportSchema,
      Type.Any({
        description: 'An object that contains the results of the predictive inbox placement test.',
      }),
    ]),
    OverallPlacement: Type.Intersect([
      PlacementStatisticsSchema,
      Type.Any({
        description:
          "An object that specifies how many test messages that were sent during the predictive inbox placement test were delivered to recipients' inboxes, how many were sent to recipients' spam folders, and how many weren't delivered.",
      }),
    ]),
    IspPlacements: Type.Intersect([
      IspPlacementsSchema,
      Type.Any({
        description:
          'An object that describes how the test email was handled by several email providers, including Gmail, Hotmail, Yahoo, AOL, and others.',
      }),
    ]),
    Message: Type.Optional(
      Type.Intersect([
        MessageContentSchema,
        Type.Any({
          description:
            'An object that contains the message that you sent when you performed this predictive inbox placement test.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'An array of objects that define the tags (keys and values) that are associated with the predictive inbox placement test.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetDeliverabilityTestReportResponse',
    description: 'The results of the predictive inbox placement test.',
  },
)

export type GetDeliverabilityTestReportResponse = Static<
  typeof GetDeliverabilityTestReportResponseSchema
>

export const CampaignIdSchema = Type.String({ ref: 'CampaignId' })

export type CampaignId = Static<typeof CampaignIdSchema>

export const ImageUrlSchema = Type.String({ ref: 'ImageUrl' })

export type ImageUrl = Static<typeof ImageUrlSchema>

export const SubjectSchema = Type.String({ ref: 'Subject' })

export type Subject = Static<typeof SubjectSchema>

export const IdentitySchema = Type.String({ ref: 'Identity' })

export type Identity = Static<typeof IdentitySchema>

export const IpListSchema = Type.Array(IpSchema, { ref: 'IpList' })

export type IpList = Static<typeof IpListSchema>

export const VolumeSchema = Type.Integer({
  ref: 'Volume',
  description: 'An object that contains information about inbox placement volume.',
})

export type Volume = Static<typeof VolumeSchema>

export const EspSchema = Type.String({ ref: 'Esp' })

export type Esp = Static<typeof EspSchema>

export const EspsSchema = Type.Array(EspSchema, { ref: 'Esps' })

export type Esps = Static<typeof EspsSchema>

export const DomainDeliverabilityCampaignSchema = Type.Object(
  {
    CampaignId: Type.Optional(
      Type.Intersect([
        CampaignIdSchema,
        Type.Any({
          description:
            'The unique identifier for the campaign. Amazon Pinpoint automatically generates and assigns this identifier to a campaign. This value is not the same as the campaign identifier that Amazon Pinpoint assigns to campaigns that you create and manage by using the Amazon Pinpoint API or the Amazon Pinpoint console.',
        }),
      ]),
    ),
    ImageUrl: Type.Optional(
      Type.Intersect([
        ImageUrlSchema,
        Type.Any({
          description:
            'The URL of an image that contains a snapshot of the email message that was sent.',
        }),
      ]),
    ),
    Subject: Type.Optional(
      Type.Intersect([
        SubjectSchema,
        Type.Any({ description: 'The subject line, or title, of the email message.' }),
      ]),
    ),
    FromAddress: Type.Optional(
      Type.Intersect([
        IdentitySchema,
        Type.Any({
          description: 'The verified email address that the email message was sent from.',
        }),
      ]),
    ),
    SendingIps: Type.Optional(
      Type.Intersect([
        IpListSchema,
        Type.Any({ description: 'The IP addresses that were used to send the email message.' }),
      ]),
    ),
    FirstSeenDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            "The first time, in Unix time format, when the email message was delivered to any recipient's inbox. This value can help you determine how long it took for a campaign to deliver an email message.",
        }),
      ]),
    ),
    LastSeenDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            "The last time, in Unix time format, when the email message was delivered to any recipient's inbox. This value can help you determine how long it took for a campaign to deliver an email message.",
        }),
      ]),
    ),
    InboxCount: Type.Optional(
      Type.Intersect([
        VolumeSchema,
        Type.Any({
          description: 'The number of email messages that were delivered to recipients’ inboxes.',
        }),
      ]),
    ),
    SpamCount: Type.Optional(
      Type.Intersect([
        VolumeSchema,
        Type.Any({
          description:
            "The number of email messages that were delivered to recipients' spam or junk mail folders.",
        }),
      ]),
    ),
    ReadRate: Type.Optional(
      Type.Intersect([
        PercentageSchema,
        Type.Any({
          description:
            'The percentage of email messages that were opened by recipients. Due to technical limitations, this value only includes recipients who opened the message by using an email client that supports images.',
        }),
      ]),
    ),
    DeleteRate: Type.Optional(
      Type.Intersect([
        PercentageSchema,
        Type.Any({
          description:
            'The percentage of email messages that were deleted by recipients, without being opened first. Due to technical limitations, this value only includes recipients who opened the message by using an email client that supports images.',
        }),
      ]),
    ),
    ReadDeleteRate: Type.Optional(
      Type.Intersect([
        PercentageSchema,
        Type.Any({
          description:
            'The percentage of email messages that were opened and then deleted by recipients. Due to technical limitations, this value only includes recipients who opened the message by using an email client that supports images.',
        }),
      ]),
    ),
    ProjectedVolume: Type.Optional(
      Type.Intersect([
        VolumeSchema,
        Type.Any({
          description: 'The projected number of recipients that the email message was sent to.',
        }),
      ]),
    ),
    Esps: Type.Optional(
      Type.Intersect([
        EspsSchema,
        Type.Any({ description: 'The major email providers who handled the email message.' }),
      ]),
    ),
  },
  {
    ref: 'DomainDeliverabilityCampaign',
    description:
      'An object that contains the deliverability data for a specific campaign. This data is available for a campaign only if the campaign sent email by using a domain that the Deliverability dashboard is enabled for (<code>PutDeliverabilityDashboardOption</code> operation).',
  },
)

export type DomainDeliverabilityCampaign = Static<typeof DomainDeliverabilityCampaignSchema>

export const GetDomainDeliverabilityCampaignResponseSchema = Type.Object(
  {
    DomainDeliverabilityCampaign: Type.Intersect([
      DomainDeliverabilityCampaignSchema,
      Type.Any({
        description: 'An object that contains the deliverability data for the campaign.',
      }),
    ]),
  },
  {
    ref: 'GetDomainDeliverabilityCampaignResponse',
    description:
      'An object that contains all the deliverability data for a specific campaign. This data is available for a campaign only if the campaign sent email by using a domain that the Deliverability dashboard is enabled for (<code>PutDeliverabilityDashboardOption</code> operation).',
  },
)

export type GetDomainDeliverabilityCampaignResponse = Static<
  typeof GetDomainDeliverabilityCampaignResponseSchema
>

export const VolumeStatisticsSchema = Type.Object(
  {
    InboxRawCount: Type.Optional(
      Type.Intersect([
        VolumeSchema,
        Type.Any({
          description: "The total number of emails that arrived in recipients' inboxes.",
        }),
      ]),
    ),
    SpamRawCount: Type.Optional(
      Type.Intersect([
        VolumeSchema,
        Type.Any({
          description:
            "The total number of emails that arrived in recipients' spam or junk mail folders.",
        }),
      ]),
    ),
    ProjectedInbox: Type.Optional(
      Type.Intersect([
        VolumeSchema,
        Type.Any({
          description:
            "An estimate of the percentage of emails sent from the current domain that will arrive in recipients' inboxes.",
        }),
      ]),
    ),
    ProjectedSpam: Type.Optional(
      Type.Intersect([
        VolumeSchema,
        Type.Any({
          description:
            "An estimate of the percentage of emails sent from the current domain that will arrive in recipients' spam or junk mail folders.",
        }),
      ]),
    ),
  },
  {
    ref: 'VolumeStatistics',
    description:
      'An object that contains information about the amount of email that was delivered to recipients.',
  },
)

export type VolumeStatistics = Static<typeof VolumeStatisticsSchema>

export const DomainIspPlacementSchema = Type.Object(
  {
    IspName: Type.Optional(
      Type.Intersect([
        IspNameSchema,
        Type.Any({
          description: 'The name of the email provider that the inbox placement data applies to.',
        }),
      ]),
    ),
    InboxRawCount: Type.Optional(
      Type.Intersect([
        VolumeSchema,
        Type.Any({
          description:
            "The total number of messages that were sent from the selected domain to the specified email provider that arrived in recipients' inboxes.",
        }),
      ]),
    ),
    SpamRawCount: Type.Optional(
      Type.Intersect([
        VolumeSchema,
        Type.Any({
          description:
            "The total number of messages that were sent from the selected domain to the specified email provider that arrived in recipients' spam or junk mail folders.",
        }),
      ]),
    ),
    InboxPercentage: Type.Optional(
      Type.Intersect([
        PercentageSchema,
        Type.Any({
          description:
            "The percentage of messages that were sent from the selected domain to the specified email provider that arrived in recipients' inboxes.",
        }),
      ]),
    ),
    SpamPercentage: Type.Optional(
      Type.Intersect([
        PercentageSchema,
        Type.Any({
          description:
            "The percentage of messages that were sent from the selected domain to the specified email provider that arrived in recipients' spam or junk mail folders.",
        }),
      ]),
    ),
  },
  {
    ref: 'DomainIspPlacement',
    description:
      'An object that contains inbox placement data for email sent from one of your email domains to a specific email provider.',
  },
)

export type DomainIspPlacement = Static<typeof DomainIspPlacementSchema>

export const DomainIspPlacementsSchema = Type.Array(DomainIspPlacementSchema, {
  ref: 'DomainIspPlacements',
})

export type DomainIspPlacements = Static<typeof DomainIspPlacementsSchema>

export const OverallVolumeSchema = Type.Object(
  {
    VolumeStatistics: Type.Optional(
      Type.Intersect([
        VolumeStatisticsSchema,
        Type.Any({
          description:
            "An object that contains information about the numbers of messages that arrived in recipients' inboxes and junk mail folders.",
        }),
      ]),
    ),
    ReadRatePercent: Type.Optional(
      Type.Intersect([
        PercentageSchema,
        Type.Any({
          description:
            'The percentage of emails that were sent from the domain that were read by their recipients.',
        }),
      ]),
    ),
    DomainIspPlacements: Type.Optional(
      Type.Intersect([
        DomainIspPlacementsSchema,
        Type.Any({
          description:
            'An object that contains inbox and junk mail placement metrics for individual email providers.',
        }),
      ]),
    ),
  },
  {
    ref: 'OverallVolume',
    description:
      'An object that contains information about email that was sent from the selected domain.',
  },
)

export type OverallVolume = Static<typeof OverallVolumeSchema>

export const DailyVolumeSchema = Type.Object(
  {
    StartDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date that the DailyVolume metrics apply to, in Unix time.' }),
      ]),
    ),
    VolumeStatistics: Type.Optional(
      Type.Intersect([
        VolumeStatisticsSchema,
        Type.Any({
          description:
            'An object that contains inbox placement metrics for a specific day in the analysis period.',
        }),
      ]),
    ),
    DomainIspPlacements: Type.Optional(
      Type.Intersect([
        DomainIspPlacementsSchema,
        Type.Any({
          description:
            "An object that contains inbox placement metrics for a specified day in the analysis period, broken out by the recipient's email provider.",
        }),
      ]),
    ),
  },
  {
    ref: 'DailyVolume',
    description:
      'An object that contains information about the volume of email sent on each day of the analysis period.',
  },
)

export type DailyVolume = Static<typeof DailyVolumeSchema>

export const DailyVolumesSchema = Type.Array(DailyVolumeSchema, { ref: 'DailyVolumes' })

export type DailyVolumes = Static<typeof DailyVolumesSchema>

export const GetDomainStatisticsReportResponseSchema = Type.Object(
  {
    OverallVolume: Type.Intersect([
      OverallVolumeSchema,
      Type.Any({
        description:
          'An object that contains deliverability metrics for the domain that you specified. The data in this object is a summary of all of the data that was collected from the <code>StartDate</code> to the <code>EndDate</code>.',
      }),
    ]),
    DailyVolumes: Type.Intersect([
      DailyVolumesSchema,
      Type.Any({
        description:
          'An object that contains deliverability metrics for the domain that you specified. This object contains data for each day, starting on the <code>StartDate</code> and ending on the <code>EndDate</code>.',
      }),
    ]),
  },
  {
    ref: 'GetDomainStatisticsReportResponse',
    description:
      'An object that includes statistics that are related to the domain that you specified.',
  },
)

export type GetDomainStatisticsReportResponse = Static<
  typeof GetDomainStatisticsReportResponseSchema
>

export const MailFromDomainNameSchema = Type.String({
  ref: 'MailFromDomainName',
  description: 'The domain that you want to use as a MAIL FROM domain.',
})

export type MailFromDomainName = Static<typeof MailFromDomainNameSchema>

export const MailFromDomainStatusSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('SUCCESS'),
    Type.Literal('FAILED'),
    Type.Literal('TEMPORARY_FAILURE'),
  ],
  {
    ref: 'MailFromDomainStatus',
    description:
      "<p>The status of the MAIL FROM domain. This status can have the following values:</p> <ul> <li> <p> <code>PENDING</code> – Amazon Pinpoint hasn't started searching for the MX record yet.</p> </li> <li> <p> <code>SUCCESS</code> – Amazon Pinpoint detected the required MX record for the MAIL FROM domain.</p> </li> <li> <p> <code>FAILED</code> – Amazon Pinpoint can't find the required MX record, or the record no longer exists.</p> </li> <li> <p> <code>TEMPORARY_FAILURE</code> – A temporary issue occurred, which prevented Amazon Pinpoint from determining the status of the MAIL FROM domain.</p> </li> </ul>",
  },
)

export type MailFromDomainStatus = Static<typeof MailFromDomainStatusSchema>

export const BehaviorOnMxFailureSchema = Type.Union(
  [Type.Literal('USE_DEFAULT_VALUE'), Type.Literal('REJECT_MESSAGE')],
  {
    ref: 'BehaviorOnMxFailure',
    description:
      "<p>The action that you want Amazon Pinpoint to take if it can't read the required MX record for a custom MAIL FROM domain. When you set this value to <code>UseDefaultValue</code>, Amazon Pinpoint uses <i>amazonses.com</i> as the MAIL FROM domain. When you set this value to <code>RejectMessage</code>, Amazon Pinpoint returns a <code>MailFromDomainNotVerified</code> error, and doesn't attempt to deliver the email.</p> <p>These behaviors are taken when the custom MAIL FROM domain configuration is in the <code>Pending</code>, <code>Failed</code>, and <code>TemporaryFailure</code> states.</p>",
  },
)

export type BehaviorOnMxFailure = Static<typeof BehaviorOnMxFailureSchema>

export const MailFromAttributesSchema = Type.Object(
  {
    MailFromDomain: Type.Intersect([
      MailFromDomainNameSchema,
      Type.Any({
        description:
          'The name of a domain that an email identity uses as a custom MAIL FROM domain.',
      }),
    ]),
    MailFromDomainStatus: Type.Intersect([
      MailFromDomainStatusSchema,
      Type.Any({
        description:
          "<p>The status of the MAIL FROM domain. This status can have the following values:</p> <ul> <li> <p> <code>PENDING</code> – Amazon Pinpoint hasn't started searching for the MX record yet.</p> </li> <li> <p> <code>SUCCESS</code> – Amazon Pinpoint detected the required MX record for the MAIL FROM domain.</p> </li> <li> <p> <code>FAILED</code> – Amazon Pinpoint can't find the required MX record, or the record no longer exists.</p> </li> <li> <p> <code>TEMPORARY_FAILURE</code> – A temporary issue occurred, which prevented Amazon Pinpoint from determining the status of the MAIL FROM domain.</p> </li> </ul>",
      }),
    ]),
    BehaviorOnMxFailure: Type.Intersect([
      BehaviorOnMxFailureSchema,
      Type.Any({
        description:
          "<p>The action that Amazon Pinpoint to takes if it can't read the required MX record for a custom MAIL FROM domain. When you set this value to <code>UseDefaultValue</code>, Amazon Pinpoint uses <i>amazonses.com</i> as the MAIL FROM domain. When you set this value to <code>RejectMessage</code>, Amazon Pinpoint returns a <code>MailFromDomainNotVerified</code> error, and doesn't attempt to deliver the email.</p> <p>These behaviors are taken when the custom MAIL FROM domain configuration is in the <code>Pending</code>, <code>Failed</code>, and <code>TemporaryFailure</code> states.</p>",
      }),
    ]),
  },
  {
    ref: 'MailFromAttributes',
    description: 'A list of attributes that are associated with a MAIL FROM domain.',
  },
)

export type MailFromAttributes = Static<typeof MailFromAttributesSchema>

export const GetEmailIdentityResponseSchema = Type.Object(
  {
    IdentityType: Type.Optional(
      Type.Intersect([IdentityTypeSchema, Type.Any({ description: 'The email identity type.' })]),
    ),
    FeedbackForwardingStatus: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({
          description:
            "<p>The feedback forwarding configuration for the identity.</p> <p>If the value is <code>true</code>, Amazon Pinpoint sends you email notifications when bounce or complaint events occur. Amazon Pinpoint sends this notification to the address that you specified in the Return-Path header of the original email.</p> <p>When you set this value to <code>false</code>, Amazon Pinpoint sends notifications through other mechanisms, such as by notifying an Amazon SNS topic or another event destination. You're required to have a method of tracking bounces and complaints. If you haven't set up another mechanism for receiving bounce or complaint notifications, Amazon Pinpoint sends an email notification when these events occur (even if this setting is disabled).</p>",
        }),
      ]),
    ),
    VerifiedForSendingStatus: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({
          description:
            'Specifies whether or not the identity is verified. In Amazon Pinpoint, you can only send email from verified email addresses or domains. For more information about verifying identities, see the <a href="https://docs.aws.amazon.com/pinpoint/latest/userguide/channels-email-manage-verify.html">Amazon Pinpoint User Guide</a>.',
        }),
      ]),
    ),
    DkimAttributes: Type.Optional(
      Type.Intersect([
        DkimAttributesSchema,
        Type.Any({
          description:
            'An object that contains information about the DKIM attributes for the identity. This object includes the tokens that you use to create the CNAME records that are required to complete the DKIM verification process.',
        }),
      ]),
    ),
    MailFromAttributes: Type.Optional(
      Type.Intersect([
        MailFromAttributesSchema,
        Type.Any({
          description:
            'An object that contains information about the Mail-From attributes for the email identity.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'An array of objects that define the tags (keys and values) that are associated with the email identity.',
        }),
      ]),
    ),
  },
  { ref: 'GetEmailIdentityResponse', description: 'Details about an email identity.' },
)

export type GetEmailIdentityResponse = Static<typeof GetEmailIdentityResponseSchema>

export const ConfigurationSetNameListSchema = Type.Array(ConfigurationSetNameSchema, {
  ref: 'ConfigurationSetNameList',
})

export type ConfigurationSetNameList = Static<typeof ConfigurationSetNameListSchema>

export const ListConfigurationSetsResponseSchema = Type.Object(
  {
    ConfigurationSets: Type.Optional(
      Type.Intersect([
        ConfigurationSetNameListSchema,
        Type.Any({
          description:
            'An array that contains all of the configuration sets in your Amazon Pinpoint account in the current AWS Region.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that indicates that there are additional configuration sets to list. To view additional configuration sets, issue another request to <code>ListConfigurationSets</code>, and pass this token in the <code>NextToken</code> parameter.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListConfigurationSetsResponse',
    description:
      'A list of configuration sets in your Amazon Pinpoint account in the current AWS Region.',
  },
)

export type ListConfigurationSetsResponse = Static<typeof ListConfigurationSetsResponseSchema>

export const ListOfDedicatedIpPoolsSchema = Type.Array(PoolNameSchema, {
  ref: 'ListOfDedicatedIpPools',
  description:
    'A list of dedicated IP pools that are associated with your Amazon Pinpoint account.',
})

export type ListOfDedicatedIpPools = Static<typeof ListOfDedicatedIpPoolsSchema>

export const ListDedicatedIpPoolsResponseSchema = Type.Object(
  {
    DedicatedIpPools: Type.Optional(
      Type.Intersect([
        ListOfDedicatedIpPoolsSchema,
        Type.Any({
          description:
            'A list of all of the dedicated IP pools that are associated with your Amazon Pinpoint account.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that indicates that there are additional IP pools to list. To view additional IP pools, issue another request to <code>ListDedicatedIpPools</code>, passing this token in the <code>NextToken</code> parameter.',
        }),
      ]),
    ),
  },
  { ref: 'ListDedicatedIpPoolsResponse', description: 'A list of dedicated IP pools.' },
)

export type ListDedicatedIpPoolsResponse = Static<typeof ListDedicatedIpPoolsResponseSchema>

export const DeliverabilityTestReportsSchema = Type.Array(DeliverabilityTestReportSchema, {
  ref: 'DeliverabilityTestReports',
})

export type DeliverabilityTestReports = Static<typeof DeliverabilityTestReportsSchema>

export const ListDeliverabilityTestReportsResponseSchema = Type.Object(
  {
    DeliverabilityTestReports: Type.Intersect([
      DeliverabilityTestReportsSchema,
      Type.Any({
        description:
          "An object that contains a lists of predictive inbox placement tests that you've performed.",
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that indicates that there are additional predictive inbox placement tests to list. To view additional predictive inbox placement tests, issue another request to <code>ListDeliverabilityTestReports</code>, and pass this token in the <code>NextToken</code> parameter.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListDeliverabilityTestReportsResponse',
    description:
      'A list of the predictive inbox placement test reports that are available for your account, regardless of whether or not those tests are complete.',
  },
)

export type ListDeliverabilityTestReportsResponse = Static<
  typeof ListDeliverabilityTestReportsResponseSchema
>

export const DomainDeliverabilityCampaignListSchema = Type.Array(
  DomainDeliverabilityCampaignSchema,
  { ref: 'DomainDeliverabilityCampaignList', description: '<p/>' },
)

export type DomainDeliverabilityCampaignList = Static<typeof DomainDeliverabilityCampaignListSchema>

export const ListDomainDeliverabilityCampaignsResponseSchema = Type.Object(
  {
    DomainDeliverabilityCampaigns: Type.Intersect([
      DomainDeliverabilityCampaignListSchema,
      Type.Any({
        description:
          'An array of responses, one for each campaign that used the domain to send email during the specified time range.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that’s returned from a previous call to the <code>ListDomainDeliverabilityCampaigns</code> operation. This token indicates the position of the campaign in the list of campaigns.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListDomainDeliverabilityCampaignsResponse',
    description:
      'An array of objects that provide deliverability data for all the campaigns that used a specific domain to send email during a specified time range. This data is available for a domain only if you enabled the Deliverability dashboard (<code>PutDeliverabilityDashboardOption</code> operation) for the domain.',
  },
)

export type ListDomainDeliverabilityCampaignsResponse = Static<
  typeof ListDomainDeliverabilityCampaignsResponseSchema
>

export const IdentityInfoSchema = Type.Object(
  {
    IdentityType: Type.Optional(
      Type.Intersect([
        IdentityTypeSchema,
        Type.Any({
          description:
            '<p>The email identity type. The identity type can be one of the following:</p> <ul> <li> <p> <code>EMAIL_ADDRESS</code> – The identity is an email address.</p> </li> <li> <p> <code>DOMAIN</code> – The identity is a domain.</p> </li> <li> <p> <code>MANAGED_DOMAIN</code> – The identity is a domain that is managed by AWS.</p> </li> </ul>',
        }),
      ]),
    ),
    IdentityName: Type.Optional(
      Type.Intersect([
        IdentitySchema,
        Type.Any({ description: 'The address or domain of the identity.' }),
      ]),
    ),
    SendingEnabled: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({
          description:
            '<p>Indicates whether or not you can send email from the identity.</p> <p>In Amazon Pinpoint, an identity is an email address or domain that you send email from. Before you can send email from an identity, you have to demostrate that you own the identity, and that you authorize Amazon Pinpoint to send email from that identity.</p>',
        }),
      ]),
    ),
  },
  { ref: 'IdentityInfo', description: 'Information about an email identity.' },
)

export type IdentityInfo = Static<typeof IdentityInfoSchema>

export const IdentityInfoListSchema = Type.Array(IdentityInfoSchema, { ref: 'IdentityInfoList' })

export type IdentityInfoList = Static<typeof IdentityInfoListSchema>

export const ListEmailIdentitiesResponseSchema = Type.Object(
  {
    EmailIdentities: Type.Optional(
      Type.Intersect([
        IdentityInfoListSchema,
        Type.Any({
          description:
            'An array that includes all of the identities associated with your Amazon Pinpoint account.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that indicates that there are additional configuration sets to list. To view additional configuration sets, issue another request to <code>ListEmailIdentities</code>, and pass this token in the <code>NextToken</code> parameter.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListEmailIdentitiesResponse',
    description:
      "A list of all of the identities that you've attempted to verify for use with Amazon Pinpoint, regardless of whether or not those identities were successfully verified.",
  },
)

export type ListEmailIdentitiesResponse = Static<typeof ListEmailIdentitiesResponseSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    Tags: Type.Intersect([
      TagListSchema,
      Type.Any({
        description:
          'An array that lists all the tags that are associated with the resource. Each tag consists of a required tag key (<code>Key</code>) and an associated tag value (<code>Value</code>)',
      }),
    ]),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const PutAccountDedicatedIpWarmupAttributesResponseSchema = Type.Object(
  {},
  {
    ref: 'PutAccountDedicatedIpWarmupAttributesResponse',
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export type PutAccountDedicatedIpWarmupAttributesResponse = Static<
  typeof PutAccountDedicatedIpWarmupAttributesResponseSchema
>

export const PutAccountSendingAttributesResponseSchema = Type.Object(
  {},
  {
    ref: 'PutAccountSendingAttributesResponse',
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export type PutAccountSendingAttributesResponse = Static<
  typeof PutAccountSendingAttributesResponseSchema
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

export const PutConfigurationSetReputationOptionsResponseSchema = Type.Object(
  {},
  {
    ref: 'PutConfigurationSetReputationOptionsResponse',
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export type PutConfigurationSetReputationOptionsResponse = Static<
  typeof PutConfigurationSetReputationOptionsResponseSchema
>

export const PutConfigurationSetSendingOptionsResponseSchema = Type.Object(
  {},
  {
    ref: 'PutConfigurationSetSendingOptionsResponse',
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export type PutConfigurationSetSendingOptionsResponse = Static<
  typeof PutConfigurationSetSendingOptionsResponseSchema
>

export const PutConfigurationSetTrackingOptionsResponseSchema = Type.Object(
  {},
  {
    ref: 'PutConfigurationSetTrackingOptionsResponse',
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export type PutConfigurationSetTrackingOptionsResponse = Static<
  typeof PutConfigurationSetTrackingOptionsResponseSchema
>

export const PutDedicatedIpInPoolResponseSchema = Type.Object(
  {},
  {
    ref: 'PutDedicatedIpInPoolResponse',
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export type PutDedicatedIpInPoolResponse = Static<typeof PutDedicatedIpInPoolResponseSchema>

export const PutDedicatedIpWarmupAttributesResponseSchema = Type.Object(
  {},
  {
    ref: 'PutDedicatedIpWarmupAttributesResponse',
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export type PutDedicatedIpWarmupAttributesResponse = Static<
  typeof PutDedicatedIpWarmupAttributesResponseSchema
>

export const PutDeliverabilityDashboardOptionResponseSchema = Type.Object(
  {},
  {
    ref: 'PutDeliverabilityDashboardOptionResponse',
    description:
      'A response that indicates whether the Deliverability dashboard is enabled for your Amazon Pinpoint account.',
  },
)

export type PutDeliverabilityDashboardOptionResponse = Static<
  typeof PutDeliverabilityDashboardOptionResponseSchema
>

export const PutEmailIdentityDkimAttributesResponseSchema = Type.Object(
  {},
  {
    ref: 'PutEmailIdentityDkimAttributesResponse',
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export type PutEmailIdentityDkimAttributesResponse = Static<
  typeof PutEmailIdentityDkimAttributesResponseSchema
>

export const PutEmailIdentityFeedbackAttributesResponseSchema = Type.Object(
  {},
  {
    ref: 'PutEmailIdentityFeedbackAttributesResponse',
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export type PutEmailIdentityFeedbackAttributesResponse = Static<
  typeof PutEmailIdentityFeedbackAttributesResponseSchema
>

export const PutEmailIdentityMailFromAttributesResponseSchema = Type.Object(
  {},
  {
    ref: 'PutEmailIdentityMailFromAttributesResponse',
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export type PutEmailIdentityMailFromAttributesResponse = Static<
  typeof PutEmailIdentityMailFromAttributesResponseSchema
>

export const OutboundMessageIdSchema = Type.String({ ref: 'OutboundMessageId' })

export type OutboundMessageId = Static<typeof OutboundMessageIdSchema>

export const SendEmailResponseSchema = Type.Object(
  {
    MessageId: Type.Optional(
      Type.Intersect([
        OutboundMessageIdSchema,
        Type.Any({
          description:
            "<p>A unique identifier for the message that is generated when Amazon Pinpoint accepts the message.</p> <note> <p>It is possible for Amazon Pinpoint to accept a message without sending it. This can happen when the message you're trying to send has an attachment doesn't pass a virus check, or when you send a templated email that contains invalid personalization content, for example.</p> </note>",
        }),
      ]),
    ),
  },
  {
    ref: 'SendEmailResponse',
    description:
      'A unique message ID that you receive when Amazon Pinpoint accepts an email for sending.',
  },
)

export type SendEmailResponse = Static<typeof SendEmailResponseSchema>

export const EmailAddressListSchema = Type.Array(EmailAddressSchema, { ref: 'EmailAddressList' })

export type EmailAddressList = Static<typeof EmailAddressListSchema>

export const MessageTagNameSchema = Type.String({
  ref: 'MessageTagName',
  description:
    '<p>The name of the message tag. The message tag name has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>',
})

export type MessageTagName = Static<typeof MessageTagNameSchema>

export const MessageTagValueSchema = Type.String({
  ref: 'MessageTagValue',
  description:
    '<p>The value of the message tag. The message tag value has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>',
})

export type MessageTagValue = Static<typeof MessageTagValueSchema>

export const MessageTagSchema = Type.Object(
  {
    Name: Type.Intersect([
      MessageTagNameSchema,
      Type.Any({
        description:
          '<p>The name of the message tag. The message tag name has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>',
      }),
    ]),
    Value: Type.Intersect([
      MessageTagValueSchema,
      Type.Any({
        description:
          '<p>The value of the message tag. The message tag value has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>',
      }),
    ]),
  },
  {
    ref: 'MessageTag',
    description:
      'Contains the name and value of a tag that you apply to an email. You can use message tags when you publish email sending events. ',
  },
)

export type MessageTag = Static<typeof MessageTagSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const UpdateConfigurationSetEventDestinationResponseSchema = Type.Object(
  {},
  {
    ref: 'UpdateConfigurationSetEventDestinationResponse',
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export type UpdateConfigurationSetEventDestinationResponse = Static<
  typeof UpdateConfigurationSetEventDestinationResponseSchema
>

export const BlacklistItemNamesSchema = Type.Array(BlacklistItemNameSchema, {
  ref: 'BlacklistItemNames',
})

export type BlacklistItemNames = Static<typeof BlacklistItemNamesSchema>

export const EventDestinationDefinitionSchema = Type.Object(
  {
    Enabled: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({
          description:
            "<p>If <code>true</code>, the event destination is enabled. When the event destination is enabled, the specified event types are sent to the destinations in this <code>EventDestinationDefinition</code>.</p> <p>If <code>false</code>, the event destination is disabled. When the event destination is disabled, events aren't sent to the specified destinations.</p>",
        }),
      ]),
    ),
    MatchingEventTypes: Type.Optional(
      Type.Intersect([
        EventTypesSchema,
        Type.Any({
          description:
            'An array that specifies which events Amazon Pinpoint should send to the destinations in this <code>EventDestinationDefinition</code>.',
        }),
      ]),
    ),
    KinesisFirehoseDestination: Type.Optional(
      Type.Intersect([
        KinesisFirehoseDestinationSchema,
        Type.Any({
          description:
            'An object that defines an Amazon Kinesis Data Firehose destination for email events. You can use Amazon Kinesis Data Firehose to stream data to other services, such as Amazon S3 and Amazon Redshift.',
        }),
      ]),
    ),
    CloudWatchDestination: Type.Optional(
      Type.Intersect([
        CloudWatchDestinationSchema,
        Type.Any({
          description:
            'An object that defines an Amazon CloudWatch destination for email events. You can use Amazon CloudWatch to monitor and gain insights on your email sending metrics.',
        }),
      ]),
    ),
    SnsDestination: Type.Optional(
      Type.Intersect([
        SnsDestinationSchema,
        Type.Any({
          description:
            'An object that defines an Amazon SNS destination for email events. You can use Amazon SNS to send notification when certain email events occur.',
        }),
      ]),
    ),
    PinpointDestination: Type.Optional(
      Type.Intersect([
        PinpointDestinationSchema,
        Type.Any({
          description:
            'An object that defines a Amazon Pinpoint destination for email events. You can use Amazon Pinpoint events to create attributes in Amazon Pinpoint projects. You can use these attributes to create segments for your campaigns.',
        }),
      ]),
    ),
  },
  {
    ref: 'EventDestinationDefinition',
    description:
      'An object that defines the event destination. Specifically, it defines which services receive events from emails sent using the configuration set that the event destination is associated with. Also defines the types of events that are sent to the event destination.',
  },
)

export type EventDestinationDefinition = Static<typeof EventDestinationDefinitionSchema>

export const CreateConfigurationSetEventDestinationRequestSchema = Type.Object(
  {
    EventDestinationName: Type.Intersect([
      EventDestinationNameSchema,
      Type.Any({
        description: 'A name that identifies the event destination within the configuration set.',
      }),
    ]),
    EventDestination: Type.Intersect([
      EventDestinationDefinitionSchema,
      Type.Any({ description: 'An object that defines the event destination.' }),
    ]),
  },
  {
    ref: 'CreateConfigurationSetEventDestinationRequest',
    description: 'A request to add an event destination to a configuration set.',
  },
)

export type CreateConfigurationSetEventDestinationRequest = Static<
  typeof CreateConfigurationSetEventDestinationRequestSchema
>

export const CreateConfigurationSetRequestSchema = Type.Object(
  {
    ConfigurationSetName: Type.Intersect([
      ConfigurationSetNameSchema,
      Type.Any({ description: 'The name of the configuration set.' }),
    ]),
    TrackingOptions: Type.Optional(
      Type.Intersect([
        TrackingOptionsSchema,
        Type.Any({
          description:
            'An object that defines the open and click tracking options for emails that you send using the configuration set.',
        }),
      ]),
    ),
    DeliveryOptions: Type.Optional(
      Type.Intersect([
        DeliveryOptionsSchema,
        Type.Any({
          description:
            'An object that defines the dedicated IP pool that is used to send emails that you send using the configuration set.',
        }),
      ]),
    ),
    ReputationOptions: Type.Optional(
      Type.Intersect([
        ReputationOptionsSchema,
        Type.Any({
          description:
            'An object that defines whether or not Amazon Pinpoint collects reputation metrics for the emails that you send that use the configuration set.',
        }),
      ]),
    ),
    SendingOptions: Type.Optional(
      Type.Intersect([
        SendingOptionsSchema,
        Type.Any({
          description:
            'An object that defines whether or not Amazon Pinpoint can send email that you send using the configuration set.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'An array of objects that define the tags (keys and values) that you want to associate with the configuration set.',
        }),
      ]),
    ),
  },
  { ref: 'CreateConfigurationSetRequest', description: 'A request to create a configuration set.' },
)

export type CreateConfigurationSetRequest = Static<typeof CreateConfigurationSetRequestSchema>

export const CreateDedicatedIpPoolRequestSchema = Type.Object(
  {
    PoolName: Type.Intersect([
      PoolNameSchema,
      Type.Any({ description: 'The name of the dedicated IP pool.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'An object that defines the tags (keys and values) that you want to associate with the pool.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateDedicatedIpPoolRequest',
    description: 'A request to create a new dedicated IP pool.',
  },
)

export type CreateDedicatedIpPoolRequest = Static<typeof CreateDedicatedIpPoolRequestSchema>

export const EmailContentSchema = Type.Object(
  {
    Simple: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({
          description:
            'The simple email message. The message consists of a subject and a message body.',
        }),
      ]),
    ),
    Raw: Type.Optional(
      Type.Intersect([
        RawMessageSchema,
        Type.Any({
          description:
            '<p>The raw email message. The message has to meet the following criteria:</p> <ul> <li> <p>The message has to contain a header and a body, separated by one blank line.</p> </li> <li> <p>All of the required header fields must be present in the message.</p> </li> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>If you include attachments, they must be in a file format that Amazon Pinpoint supports. </p> </li> <li> <p>The entire message must be Base64 encoded.</p> </li> <li> <p>If any of the MIME parts in your message contain content that is outside of the 7-bit ASCII character range, you should encode that content to ensure that recipients\' email clients render the message properly.</p> </li> <li> <p>The length of any single line of text in the message can\'t exceed 1,000 characters. This restriction is defined in <a href="https://tools.ietf.org/html/rfc5321">RFC 5321</a>.</p> </li> </ul>',
        }),
      ]),
    ),
    Template: Type.Optional(
      Type.Intersect([
        TemplateSchema,
        Type.Any({ description: 'The template to use for the email message.' }),
      ]),
    ),
  },
  {
    ref: 'EmailContent',
    description:
      'An object that defines the entire content of the email, including the message headers and the body content. You can create a simple email message, in which you specify the subject and the text and HTML versions of the message body. You can also create raw messages, in which you specify a complete MIME-formatted message. Raw messages can include attachments and custom headers.',
  },
)

export type EmailContent = Static<typeof EmailContentSchema>

export const CreateDeliverabilityTestReportRequestSchema = Type.Object(
  {
    ReportName: Type.Optional(
      Type.Intersect([
        ReportNameSchema,
        Type.Any({
          description:
            'A unique name that helps you to identify the predictive inbox placement test when you retrieve the results.',
        }),
      ]),
    ),
    FromEmailAddress: Type.Intersect([
      EmailAddressSchema,
      Type.Any({
        description:
          'The email address that the predictive inbox placement test email was sent from.',
      }),
    ]),
    Content: Type.Intersect([
      EmailContentSchema,
      Type.Any({
        description:
          'The HTML body of the message that you sent when you performed the predictive inbox placement test.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'An array of objects that define the tags (keys and values) that you want to associate with the predictive inbox placement test.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateDeliverabilityTestReportRequest',
    description:
      'A request to perform a predictive inbox placement test. Predictive inbox placement tests can help you predict how your messages will be handled by various email providers around the world. When you perform a predictive inbox placement test, you provide a sample message that contains the content that you plan to send to your customers. Amazon Pinpoint then sends that message to special email addresses spread across several major email providers. After about 24 hours, the test is complete, and you can use the <code>GetDeliverabilityTestReport</code> operation to view the results of the test.',
  },
)

export type CreateDeliverabilityTestReportRequest = Static<
  typeof CreateDeliverabilityTestReportRequestSchema
>

export const CreateEmailIdentityRequestSchema = Type.Object(
  {
    EmailIdentity: Type.Intersect([
      IdentitySchema,
      Type.Any({ description: 'The email address or domain that you want to verify.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'An array of objects that define the tags (keys and values) that you want to associate with the email identity.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateEmailIdentityRequest',
    description:
      'A request to begin the verification process for an email identity (an email address or domain).',
  },
)

export type CreateEmailIdentityRequest = Static<typeof CreateEmailIdentityRequestSchema>

export const DeleteConfigurationSetEventDestinationRequestSchema = Type.Object(
  {},
  {
    ref: 'DeleteConfigurationSetEventDestinationRequest',
    description: 'A request to delete an event destination from a configuration set.',
  },
)

export type DeleteConfigurationSetEventDestinationRequest = Static<
  typeof DeleteConfigurationSetEventDestinationRequestSchema
>

export const DeleteConfigurationSetRequestSchema = Type.Object(
  {},
  { ref: 'DeleteConfigurationSetRequest', description: 'A request to delete a configuration set.' },
)

export type DeleteConfigurationSetRequest = Static<typeof DeleteConfigurationSetRequestSchema>

export const DeleteDedicatedIpPoolRequestSchema = Type.Object(
  {},
  { ref: 'DeleteDedicatedIpPoolRequest', description: 'A request to delete a dedicated IP pool.' },
)

export type DeleteDedicatedIpPoolRequest = Static<typeof DeleteDedicatedIpPoolRequestSchema>

export const DeleteEmailIdentityRequestSchema = Type.Object(
  {},
  {
    ref: 'DeleteEmailIdentityRequest',
    description:
      'A request to delete an existing email identity. When you delete an identity, you lose the ability to use Amazon Pinpoint to send email from that identity. You can restore your ability to send email by completing the verification process for the identity again.',
  },
)

export type DeleteEmailIdentityRequest = Static<typeof DeleteEmailIdentityRequestSchema>

export const DestinationSchema = Type.Object(
  {
    ToAddresses: Type.Optional(
      Type.Intersect([
        EmailAddressListSchema,
        Type.Any({
          description:
            'An array that contains the email addresses of the "To" recipients for the email.',
        }),
      ]),
    ),
    CcAddresses: Type.Optional(
      Type.Intersect([
        EmailAddressListSchema,
        Type.Any({
          description:
            'An array that contains the email addresses of the "CC" (carbon copy) recipients for the email.',
        }),
      ]),
    ),
    BccAddresses: Type.Optional(
      Type.Intersect([
        EmailAddressListSchema,
        Type.Any({
          description:
            'An array that contains the email addresses of the "BCC" (blind carbon copy) recipients for the email.',
        }),
      ]),
    ),
  },
  { ref: 'Destination', description: 'An object that describes the recipients for an email.' },
)

export type Destination = Static<typeof DestinationSchema>

export const GetAccountRequestSchema = Type.Object(
  {},
  {
    ref: 'GetAccountRequest',
    description:
      'A request to obtain information about the email-sending capabilities of your Amazon Pinpoint account.',
  },
)

export type GetAccountRequest = Static<typeof GetAccountRequestSchema>

export const GetBlacklistReportsRequestSchema = Type.Object(
  {},
  {
    ref: 'GetBlacklistReportsRequest',
    description:
      'A request to retrieve a list of the blacklists that your dedicated IP addresses appear on.',
  },
)

export type GetBlacklistReportsRequest = Static<typeof GetBlacklistReportsRequestSchema>

export const GetConfigurationSetEventDestinationsRequestSchema = Type.Object(
  {},
  {
    ref: 'GetConfigurationSetEventDestinationsRequest',
    description:
      'A request to obtain information about the event destinations for a configuration set.',
  },
)

export type GetConfigurationSetEventDestinationsRequest = Static<
  typeof GetConfigurationSetEventDestinationsRequestSchema
>

export const GetConfigurationSetRequestSchema = Type.Object(
  {},
  {
    ref: 'GetConfigurationSetRequest',
    description: 'A request to obtain information about a configuration set.',
  },
)

export type GetConfigurationSetRequest = Static<typeof GetConfigurationSetRequestSchema>

export const GetDedicatedIpRequestSchema = Type.Object(
  {},
  {
    ref: 'GetDedicatedIpRequest',
    description: 'A request to obtain more information about a dedicated IP address.',
  },
)

export type GetDedicatedIpRequest = Static<typeof GetDedicatedIpRequestSchema>

export const MaxItemsSchema = Type.Integer({ ref: 'MaxItems' })

export type MaxItems = Static<typeof MaxItemsSchema>

export const GetDedicatedIpsRequestSchema = Type.Object(
  {},
  {
    ref: 'GetDedicatedIpsRequest',
    description: 'A request to obtain more information about dedicated IP pools.',
  },
)

export type GetDedicatedIpsRequest = Static<typeof GetDedicatedIpsRequestSchema>

export const GetDeliverabilityDashboardOptionsRequestSchema = Type.Object(
  {},
  {
    ref: 'GetDeliverabilityDashboardOptionsRequest',
    description:
      '<p>Retrieve information about the status of the Deliverability dashboard for your Amazon Pinpoint account. When the Deliverability dashboard is enabled, you gain access to reputation, deliverability, and other metrics for the domains that you use to send email using Amazon Pinpoint. You also gain the ability to perform predictive inbox placement tests.</p> <p>When you use the Deliverability dashboard, you pay a monthly subscription charge, in addition to any other fees that you accrue by using Amazon Pinpoint. For more information about the features and cost of a Deliverability dashboard subscription, see <a href="http://aws.amazon.com/pinpoint/pricing/">Amazon Pinpoint Pricing</a>.</p>',
  },
)

export type GetDeliverabilityDashboardOptionsRequest = Static<
  typeof GetDeliverabilityDashboardOptionsRequestSchema
>

export const GetDeliverabilityTestReportRequestSchema = Type.Object(
  {},
  {
    ref: 'GetDeliverabilityTestReportRequest',
    description: 'A request to retrieve the results of a predictive inbox placement test.',
  },
)

export type GetDeliverabilityTestReportRequest = Static<
  typeof GetDeliverabilityTestReportRequestSchema
>

export const GetDomainDeliverabilityCampaignRequestSchema = Type.Object(
  {},
  {
    ref: 'GetDomainDeliverabilityCampaignRequest',
    description:
      'Retrieve all the deliverability data for a specific campaign. This data is available for a campaign only if the campaign sent email by using a domain that the Deliverability dashboard is enabled for (<code>PutDeliverabilityDashboardOption</code> operation).',
  },
)

export type GetDomainDeliverabilityCampaignRequest = Static<
  typeof GetDomainDeliverabilityCampaignRequestSchema
>

export const GetDomainStatisticsReportRequestSchema = Type.Object(
  {},
  {
    ref: 'GetDomainStatisticsReportRequest',
    description: 'A request to obtain deliverability metrics for a domain.',
  },
)

export type GetDomainStatisticsReportRequest = Static<typeof GetDomainStatisticsReportRequestSchema>

export const GetEmailIdentityRequestSchema = Type.Object(
  {},
  {
    ref: 'GetEmailIdentityRequest',
    description: 'A request to return details about an email identity.',
  },
)

export type GetEmailIdentityRequest = Static<typeof GetEmailIdentityRequestSchema>

export const ListConfigurationSetsRequestSchema = Type.Object(
  {},
  {
    ref: 'ListConfigurationSetsRequest',
    description:
      'A request to obtain a list of configuration sets for your Amazon Pinpoint account in the current AWS Region.',
  },
)

export type ListConfigurationSetsRequest = Static<typeof ListConfigurationSetsRequestSchema>

export const ListDedicatedIpPoolsRequestSchema = Type.Object(
  {},
  {
    ref: 'ListDedicatedIpPoolsRequest',
    description: 'A request to obtain a list of dedicated IP pools.',
  },
)

export type ListDedicatedIpPoolsRequest = Static<typeof ListDedicatedIpPoolsRequestSchema>

export const ListDeliverabilityTestReportsRequestSchema = Type.Object(
  {},
  {
    ref: 'ListDeliverabilityTestReportsRequest',
    description:
      "A request to list all of the predictive inbox placement tests that you've performed.",
  },
)

export type ListDeliverabilityTestReportsRequest = Static<
  typeof ListDeliverabilityTestReportsRequestSchema
>

export const ListDomainDeliverabilityCampaignsRequestSchema = Type.Object(
  {},
  {
    ref: 'ListDomainDeliverabilityCampaignsRequest',
    description:
      'Retrieve deliverability data for all the campaigns that used a specific domain to send email during a specified time range. This data is available for a domain only if you enabled the Deliverability dashboard (<code>PutDeliverabilityDashboardOption</code> operation) for the domain.',
  },
)

export type ListDomainDeliverabilityCampaignsRequest = Static<
  typeof ListDomainDeliverabilityCampaignsRequestSchema
>

export const ListEmailIdentitiesRequestSchema = Type.Object(
  {},
  {
    ref: 'ListEmailIdentitiesRequest',
    description:
      "A request to list all of the email identities associated with your Amazon Pinpoint account. This list includes identities that you've already verified, identities that are unverified, and identities that were verified in the past, but are no longer verified.",
  },
)

export type ListEmailIdentitiesRequest = Static<typeof ListEmailIdentitiesRequestSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const MessageTagListSchema = Type.Array(MessageTagSchema, {
  ref: 'MessageTagList',
  description: 'A list of message tags.',
})

export type MessageTagList = Static<typeof MessageTagListSchema>

export const PutAccountDedicatedIpWarmupAttributesRequestSchema = Type.Object(
  {
    AutoWarmupEnabled: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({
          description:
            'Enables or disables the automatic warm-up feature for dedicated IP addresses that are associated with your Amazon Pinpoint account in the current AWS Region. Set to <code>true</code> to enable the automatic warm-up feature, or set to <code>false</code> to disable it.',
        }),
      ]),
    ),
  },
  {
    ref: 'PutAccountDedicatedIpWarmupAttributesRequest',
    description: 'A request to enable or disable the automatic IP address warm-up feature.',
  },
)

export type PutAccountDedicatedIpWarmupAttributesRequest = Static<
  typeof PutAccountDedicatedIpWarmupAttributesRequestSchema
>

export const PutAccountSendingAttributesRequestSchema = Type.Object(
  {
    SendingEnabled: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({
          description:
            "<p>Enables or disables your account's ability to send email. Set to <code>true</code> to enable email sending, or set to <code>false</code> to disable email sending.</p> <note> <p>If AWS paused your account's ability to send email, you can't use this operation to resume your account's ability to send email.</p> </note>",
        }),
      ]),
    ),
  },
  {
    ref: 'PutAccountSendingAttributesRequest',
    description: 'A request to change the ability of your account to send email.',
  },
)

export type PutAccountSendingAttributesRequest = Static<
  typeof PutAccountSendingAttributesRequestSchema
>

export const SendingPoolNameSchema = Type.String({
  ref: 'SendingPoolName',
  description:
    'The name of the dedicated IP pool that you want to associate with the configuration set.',
})

export type SendingPoolName = Static<typeof SendingPoolNameSchema>

export const PutConfigurationSetDeliveryOptionsRequestSchema = Type.Object(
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
    SendingPoolName: Type.Optional(
      Type.Intersect([
        SendingPoolNameSchema,
        Type.Any({
          description:
            'The name of the dedicated IP pool that you want to associate with the configuration set.',
        }),
      ]),
    ),
  },
  {
    ref: 'PutConfigurationSetDeliveryOptionsRequest',
    description: 'A request to associate a configuration set with a dedicated IP pool.',
  },
)

export type PutConfigurationSetDeliveryOptionsRequest = Static<
  typeof PutConfigurationSetDeliveryOptionsRequestSchema
>

export const PutConfigurationSetReputationOptionsRequestSchema = Type.Object(
  {
    ReputationMetricsEnabled: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({
          description:
            'If <code>true</code>, tracking of reputation metrics is enabled for the configuration set. If <code>false</code>, tracking of reputation metrics is disabled for the configuration set.',
        }),
      ]),
    ),
  },
  {
    ref: 'PutConfigurationSetReputationOptionsRequest',
    description:
      'A request to enable or disable tracking of reputation metrics for a configuration set.',
  },
)

export type PutConfigurationSetReputationOptionsRequest = Static<
  typeof PutConfigurationSetReputationOptionsRequestSchema
>

export const PutConfigurationSetSendingOptionsRequestSchema = Type.Object(
  {
    SendingEnabled: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({
          description:
            'If <code>true</code>, email sending is enabled for the configuration set. If <code>false</code>, email sending is disabled for the configuration set.',
        }),
      ]),
    ),
  },
  {
    ref: 'PutConfigurationSetSendingOptionsRequest',
    description:
      'A request to enable or disable the ability of Amazon Pinpoint to send emails that use a specific configuration set.',
  },
)

export type PutConfigurationSetSendingOptionsRequest = Static<
  typeof PutConfigurationSetSendingOptionsRequestSchema
>

export const PutConfigurationSetTrackingOptionsRequestSchema = Type.Object(
  {
    CustomRedirectDomain: Type.Optional(
      Type.Intersect([
        CustomRedirectDomainSchema,
        Type.Any({
          description: 'The domain that you want to use to track open and click events.',
        }),
      ]),
    ),
  },
  {
    ref: 'PutConfigurationSetTrackingOptionsRequest',
    description:
      'A request to add a custom domain for tracking open and click events to a configuration set.',
  },
)

export type PutConfigurationSetTrackingOptionsRequest = Static<
  typeof PutConfigurationSetTrackingOptionsRequestSchema
>

export const PutDedicatedIpInPoolRequestSchema = Type.Object(
  {
    DestinationPoolName: Type.Intersect([
      PoolNameSchema,
      Type.Any({
        description:
          'The name of the IP pool that you want to add the dedicated IP address to. You have to specify an IP pool that already exists.',
      }),
    ]),
  },
  {
    ref: 'PutDedicatedIpInPoolRequest',
    description: 'A request to move a dedicated IP address to a dedicated IP pool.',
  },
)

export type PutDedicatedIpInPoolRequest = Static<typeof PutDedicatedIpInPoolRequestSchema>

export const PutDedicatedIpWarmupAttributesRequestSchema = Type.Object(
  {
    WarmupPercentage: Type.Intersect([
      Percentage100WrapperSchema,
      Type.Any({
        description:
          'The warm-up percentage that you want to associate with the dedicated IP address.',
      }),
    ]),
  },
  {
    ref: 'PutDedicatedIpWarmupAttributesRequest',
    description:
      'A request to change the warm-up attributes for a dedicated IP address. This operation is useful when you want to resume the warm-up process for an existing IP address.',
  },
)

export type PutDedicatedIpWarmupAttributesRequest = Static<
  typeof PutDedicatedIpWarmupAttributesRequestSchema
>

export const PutDeliverabilityDashboardOptionRequestSchema = Type.Object(
  {
    DashboardEnabled: Type.Intersect([
      EnabledSchema,
      Type.Any({
        description:
          'Specifies whether to enable the Deliverability dashboard for your Amazon Pinpoint account. To enable the dashboard, set this value to <code>true</code>.',
      }),
    ]),
    SubscribedDomains: Type.Optional(
      Type.Intersect([
        DomainDeliverabilityTrackingOptionsSchema,
        Type.Any({
          description:
            'An array of objects, one for each verified domain that you use to send email and enabled the Deliverability dashboard for.',
        }),
      ]),
    ),
  },
  {
    ref: 'PutDeliverabilityDashboardOptionRequest',
    description:
      '<p>Enable or disable the Deliverability dashboard for your Amazon Pinpoint account. When you enable the Deliverability dashboard, you gain access to reputation, deliverability, and other metrics for the domains that you use to send email using Amazon Pinpoint. You also gain the ability to perform predictive inbox placement tests.</p> <p>When you use the Deliverability dashboard, you pay a monthly subscription charge, in addition to any other fees that you accrue by using Amazon Pinpoint. For more information about the features and cost of a Deliverability dashboard subscription, see <a href="http://aws.amazon.com/pinpoint/pricing/">Amazon Pinpoint Pricing</a>.</p>',
  },
)

export type PutDeliverabilityDashboardOptionRequest = Static<
  typeof PutDeliverabilityDashboardOptionRequestSchema
>

export const PutEmailIdentityDkimAttributesRequestSchema = Type.Object(
  {
    SigningEnabled: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({
          description:
            "<p>Sets the DKIM signing configuration for the identity.</p> <p>When you set this value <code>true</code>, then the messages that Amazon Pinpoint sends from the identity are DKIM-signed. When you set this value to <code>false</code>, then the messages that Amazon Pinpoint sends from the identity aren't DKIM-signed.</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'PutEmailIdentityDkimAttributesRequest',
    description:
      'A request to enable or disable DKIM signing of email that you send from an email identity.',
  },
)

export type PutEmailIdentityDkimAttributesRequest = Static<
  typeof PutEmailIdentityDkimAttributesRequestSchema
>

export const PutEmailIdentityFeedbackAttributesRequestSchema = Type.Object(
  {
    EmailForwardingEnabled: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({
          description:
            "<p>Sets the feedback forwarding configuration for the identity.</p> <p>If the value is <code>true</code>, Amazon Pinpoint sends you email notifications when bounce or complaint events occur. Amazon Pinpoint sends this notification to the address that you specified in the Return-Path header of the original email.</p> <p>When you set this value to <code>false</code>, Amazon Pinpoint sends notifications through other mechanisms, such as by notifying an Amazon SNS topic or another event destination. You're required to have a method of tracking bounces and complaints. If you haven't set up another mechanism for receiving bounce or complaint notifications, Amazon Pinpoint sends an email notification when these events occur (even if this setting is disabled).</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'PutEmailIdentityFeedbackAttributesRequest',
    description:
      'A request to set the attributes that control how bounce and complaint events are processed.',
  },
)

export type PutEmailIdentityFeedbackAttributesRequest = Static<
  typeof PutEmailIdentityFeedbackAttributesRequestSchema
>

export const PutEmailIdentityMailFromAttributesRequestSchema = Type.Object(
  {
    MailFromDomain: Type.Optional(
      Type.Intersect([
        MailFromDomainNameSchema,
        Type.Any({
          description:
            '<p> The custom MAIL FROM domain that you want the verified identity to use. The MAIL FROM domain must meet the following criteria:</p> <ul> <li> <p>It has to be a subdomain of the verified identity.</p> </li> <li> <p>It can\'t be used to receive email.</p> </li> <li> <p>It can\'t be used in a "From" address if the MAIL FROM domain is a destination for feedback forwarding emails.</p> </li> </ul>',
        }),
      ]),
    ),
    BehaviorOnMxFailure: Type.Optional(
      Type.Intersect([
        BehaviorOnMxFailureSchema,
        Type.Any({
          description:
            "<p>The action that you want Amazon Pinpoint to take if it can't read the required MX record when you send an email. When you set this value to <code>UseDefaultValue</code>, Amazon Pinpoint uses <i>amazonses.com</i> as the MAIL FROM domain. When you set this value to <code>RejectMessage</code>, Amazon Pinpoint returns a <code>MailFromDomainNotVerified</code> error, and doesn't attempt to deliver the email.</p> <p>These behaviors are taken when the custom MAIL FROM domain configuration is in the <code>Pending</code>, <code>Failed</code>, and <code>TemporaryFailure</code> states.</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'PutEmailIdentityMailFromAttributesRequest',
    description: 'A request to configure the custom MAIL FROM domain for a verified identity.',
  },
)

export type PutEmailIdentityMailFromAttributesRequest = Static<
  typeof PutEmailIdentityMailFromAttributesRequestSchema
>

export const SendEmailRequestSchema = Type.Object(
  {
    FromEmailAddress: Type.Optional(
      Type.Intersect([
        EmailAddressSchema,
        Type.Any({
          description:
            'The email address that you want to use as the "From" address for the email. The address that you specify has to be verified. ',
        }),
      ]),
    ),
    Destination: Type.Intersect([
      DestinationSchema,
      Type.Any({ description: 'An object that contains the recipients of the email message.' }),
    ]),
    ReplyToAddresses: Type.Optional(
      Type.Intersect([
        EmailAddressListSchema,
        Type.Any({
          description:
            'The "Reply-to" email addresses for the message. When the recipient replies to the message, each Reply-to address receives the reply.',
        }),
      ]),
    ),
    FeedbackForwardingEmailAddress: Type.Optional(
      Type.Intersect([
        EmailAddressSchema,
        Type.Any({
          description:
            'The address that Amazon Pinpoint should send bounce and complaint notifications to.',
        }),
      ]),
    ),
    Content: Type.Intersect([
      EmailContentSchema,
      Type.Any({
        description:
          'An object that contains the body of the message. You can send either a Simple message or a Raw message.',
      }),
    ]),
    EmailTags: Type.Optional(
      Type.Intersect([
        MessageTagListSchema,
        Type.Any({
          description:
            'A list of tags, in the form of name/value pairs, to apply to an email that you send using the <code>SendEmail</code> operation. Tags correspond to characteristics of the email that you define, so that you can publish email sending events. ',
        }),
      ]),
    ),
    ConfigurationSetName: Type.Optional(
      Type.Intersect([
        ConfigurationSetNameSchema,
        Type.Any({
          description:
            'The name of the configuration set that you want to use when sending the email.',
        }),
      ]),
    ),
  },
  { ref: 'SendEmailRequest', description: 'A request to send an email message.' },
)

export type SendEmailRequest = Static<typeof SendEmailRequestSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, { ref: 'TagKeyList' })

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the resource that you want to add one or more tags to.',
      }),
    ]),
    Tags: Type.Intersect([
      TagListSchema,
      Type.Any({
        description:
          'A list of the tags that you want to add to the resource. A tag consists of a required tag key (<code>Key</code>) and an associated tag value (<code>Value</code>). The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.',
      }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object({}, { ref: 'UntagResourceRequest' })

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateConfigurationSetEventDestinationRequestSchema = Type.Object(
  {
    EventDestination: Type.Intersect([
      EventDestinationDefinitionSchema,
      Type.Any({ description: 'An object that defines the event destination.' }),
    ]),
  },
  {
    ref: 'UpdateConfigurationSetEventDestinationRequest',
    description:
      'A request to change the settings for an event destination for a configuration set.',
  },
)

export type UpdateConfigurationSetEventDestinationRequest = Static<
  typeof UpdateConfigurationSetEventDestinationRequestSchema
>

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
