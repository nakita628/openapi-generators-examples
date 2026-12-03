import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  BatchGetMetricDataQuerySchema,
  CustomRedirectDomainSchema,
  TlsPolicySchema,
  PoolNameSchema,
  EnabledSchema,
  LastFreshStartSchema,
  TagSchema,
  SuppressionListReasonsSchema,
  DashboardOptionsSchema,
  GuardianOptionsSchema,
  EventTypesSchema,
  KinesisFirehoseDestinationSchema,
  CloudWatchDestinationSchema,
  SnsDestinationSchema,
  PinpointDestinationSchema,
  TopicPreferenceSchema,
  TopicSchema,
  MessageSchema,
  RawMessageSchema,
  TemplateSchema,
  SelectorSchema,
  PrivateKeySchema,
  DkimSigningKeyLengthSchema,
  EmailTemplateSubjectSchema,
  EmailTemplateTextSchema,
  EmailTemplateHtmlSchema,
  SuppressionListDestinationSchema,
  ContactListDestinationSchema,
  S3UrlSchema,
  DataFormatSchema,
  BlacklistItemNameSchema,
  SubscriptionStatusSchema,
  TopicFilterSchema,
  ListRecommendationFilterValueSchema,
  SuppressionListReasonSchema,
  AdditionalContactEmailAddressSchema,
  FeatureStatusSchema,
  DashboardAttributesSchema,
  GuardianAttributesSchema,
  DomainDeliverabilityTrackingOptionSchema,
  EmailAddressSchema,
  MessageTagSchema,
  BulkEmailEntrySchema,
  EmailAddressListSchema,
  ContactListNameSchema,
  TopicNameSchema,
  TagKeySchema,
} from '../components'

export const v2Handler = new Hono()
  .post(
    '/v2/email/metrics/batch',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Queries: Type.Array(BatchGetMetricDataQuerySchema, {
          minItems: 1,
          maxItems: 10,
          description: 'A list of queries for metrics to be retrieved.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/configuration-sets',
    tbValidator(
      'query',
      Type.Object({
        NextToken: Type.Optional(Type.String()),
        PageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/email/configuration-sets',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ConfigurationSetName: Type.String({
          description:
            '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        }),
        TrackingOptions: Type.Optional(
          Type.Object(
            {
              CustomRedirectDomain: Type.Optional(
                Type.Intersect([
                  CustomRedirectDomainSchema,
                  Type.Any({
                    description: 'The domain to use for tracking open and click events.',
                  }),
                ]),
              ),
            },
            {
              description:
                "<p>An object that defines the tracking options for a configuration set. When you use the Amazon SES API v2 to send an email, it contains an invisible image that's used to track when recipients open your email. If your email contains links, those links are changed slightly in order to track when recipients click them.</p> <p>These images and links include references to a domain operated by Amazon Web Services. You can optionally configure the Amazon SES to use a domain that you operate for these images and links.</p>",
            },
          ),
        ),
        DeliveryOptions: Type.Optional(
          Type.Object(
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
                      'The name of the dedicated IP pool to associate with the configuration set.',
                  }),
                ]),
              ),
            },
            { description: 'Used to associate a configuration set with a dedicated IP pool.' },
          ),
        ),
        ReputationOptions: Type.Optional(
          Type.Object(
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
              description:
                'Enable or disable collection of reputation metrics for emails that you send using this configuration set in the current Amazon Web Services Region. ',
            },
          ),
        ),
        SendingOptions: Type.Optional(
          Type.Object(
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
              description:
                'Used to enable or disable email sending for messages that use this configuration set in the current Amazon Web Services Region.',
            },
          ),
        ),
        Tags: Type.Optional(
          Type.Array(TagSchema, {
            description:
              'An array of objects that define the tags (keys and values) to associate with the configuration set.',
          }),
        ),
        SuppressionOptions: Type.Optional(
          Type.Object(
            {
              SuppressedReasons: Type.Optional(
                Type.Intersect([
                  SuppressionListReasonsSchema,
                  Type.Any({
                    description:
                      '<p>A list that contains the reasons that email addresses are automatically added to the suppression list for your account. This list can contain any or all of the following:</p> <ul> <li> <p> <code>COMPLAINT</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a complaint.</p> </li> <li> <p> <code>BOUNCE</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a hard bounce.</p> </li> </ul>',
                  }),
                ]),
              ),
            },
            {
              description:
                'An object that contains information about the suppression list preferences for your account.',
            },
          ),
        ),
        VdmOptions: Type.Optional(
          Type.Object(
            {
              DashboardOptions: Type.Optional(
                Type.Intersect([
                  DashboardOptionsSchema,
                  Type.Any({
                    description:
                      'Specifies additional settings for your VDM configuration as applicable to the Dashboard.',
                  }),
                ]),
              ),
              GuardianOptions: Type.Optional(
                Type.Intersect([
                  GuardianOptionsSchema,
                  Type.Any({
                    description:
                      'Specifies additional settings for your VDM configuration as applicable to the Guardian.',
                  }),
                ]),
              ),
            },
            {
              description:
                'An object that defines the VDM settings that apply to emails that you send using the configuration set.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/configuration-sets/:ConfigurationSetName/event-destinations',
    tbValidator(
      'param',
      Type.Object({
        ConfigurationSetName: Type.String({
          description:
            '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/email/configuration-sets/:ConfigurationSetName/event-destinations',
    tbValidator(
      'param',
      Type.Object({
        ConfigurationSetName: Type.String({
          description:
            '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        EventDestinationName: Type.String({
          description:
            '<p>The name of an event destination.</p> <p> <i>Events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
        }),
        EventDestination: Type.Object(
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
                    'An array that specifies which events the Amazon SES API v2 should send to the destinations in this <code>EventDestinationDefinition</code>.',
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
                    'An object that defines an Amazon Pinpoint project destination for email events. You can send email event data to a Amazon Pinpoint project to view metrics using the Transactional Messaging dashboards that are built in to Amazon Pinpoint. For more information, see <a href="https://docs.aws.amazon.com/pinpoint/latest/userguide/analytics-transactional-messages.html">Transactional Messaging Charts</a> in the <i>Amazon Pinpoint User Guide</i>.',
                }),
              ]),
            ),
          },
          {
            description:
              'An object that defines the event destination. Specifically, it defines which services receive events from emails sent using the configuration set that the event destination is associated with. Also defines the types of events that are sent to the event destination.',
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/contact-lists/:ContactListName/contacts',
    tbValidator('param', Type.Object({ ContactListName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        PageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Filter: Type.Optional(
          Type.Object(
            {
              FilteredStatus: Type.Optional(
                Type.Intersect([
                  SubscriptionStatusSchema,
                  Type.Any({
                    description:
                      'The status by which you are filtering: <code>OPT_IN</code> or <code>OPT_OUT</code>.',
                  }),
                ]),
              ),
              TopicFilter: Type.Optional(
                Type.Intersect([
                  TopicFilterSchema,
                  Type.Any({ description: 'Used for filtering by a specific topic preference.' }),
                ]),
              ),
            },
            { description: 'A filter that can be applied to a list of contacts.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/email/contact-lists/:ContactListName/contacts',
    tbValidator('param', Type.Object({ ContactListName: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        EmailAddress: Type.String({ description: "The contact's email address." }),
        TopicPreferences: Type.Optional(
          Type.Array(TopicPreferenceSchema, {
            description: "The contact's preferences for being opted-in to or opted-out of topics.",
          }),
        ),
        UnsubscribeAll: Type.Optional(
          Type.Boolean({
            description:
              'A boolean value status noting if the contact is unsubscribed from all contact list topics.',
          }),
        ),
        AttributesData: Type.Optional(
          Type.String({ description: 'The attribute data attached to a contact.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/contact-lists',
    tbValidator(
      'query',
      Type.Object({
        PageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/email/contact-lists',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ContactListName: Type.String({ description: 'The name of the contact list.' }),
        Topics: Type.Optional(
          Type.Array(TopicSchema, {
            description:
              'An interest group, theme, or label within a list. A contact list can have multiple topics.',
          }),
        ),
        Description: Type.Optional(
          Type.String({ description: 'A description of what the contact list is about.' }),
        ),
        Tags: Type.Optional(
          Type.Array(TagSchema, { description: 'The tags associated with a contact list.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/custom-verification-email-templates',
    tbValidator(
      'query',
      Type.Object({
        NextToken: Type.Optional(Type.String()),
        PageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/email/custom-verification-email-templates',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        TemplateName: Type.String({
          minLength: 1,
          description:
            'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
        }),
        FromEmailAddress: Type.String({
          description: 'The email address that the custom verification email is sent from.',
        }),
        TemplateSubject: Type.String({ description: 'The subject line of the email.' }),
        TemplateContent: Type.String({
          description: 'The content of the custom verification email template.',
        }),
        SuccessRedirectionURL: Type.String({
          description:
            'The URL that the recipient of the verification email is sent to if his or her address is successfully verified.',
        }),
        FailureRedirectionURL: Type.String({
          description:
            'The URL that the recipient of the verification email is sent to if his or her address is not successfully verified.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/dedicated-ip-pools',
    tbValidator(
      'query',
      Type.Object({
        NextToken: Type.Optional(Type.String()),
        PageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/email/dedicated-ip-pools',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        PoolName: Type.String({ description: 'The name of a dedicated IP pool.' }),
        Tags: Type.Optional(
          Type.Array(TagSchema, {
            description:
              'An object that defines the tags (keys and values) that you want to associate with the pool.',
          }),
        ),
        ScalingMode: Type.Optional(
          Type.Union([Type.Literal('STANDARD'), Type.Literal('MANAGED')], {
            description: 'The type of scaling mode.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/email/deliverability-dashboard/test',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ReportName: Type.Optional(
          Type.String({
            description:
              'A name that helps you identify a report generated by the Deliverability dashboard.',
          }),
        ),
        FromEmailAddress: Type.String({
          description:
            'The email address that the predictive inbox placement test email was sent from.',
        }),
        Content: Type.Object(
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
                    '<p>The raw email message. The message has to meet the following criteria:</p> <ul> <li> <p>The message has to contain a header and a body, separated by one blank line.</p> </li> <li> <p>All of the required header fields must be present in the message.</p> </li> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>If you include attachments, they must be in a file format that the Amazon SES API v2 supports. </p> </li> <li> <p>The entire message must be Base64 encoded.</p> </li> <li> <p>If any of the MIME parts in your message contain content that is outside of the 7-bit ASCII character range, you should encode that content to ensure that recipients\' email clients render the message properly.</p> </li> <li> <p>The length of any single line of text in the message can\'t exceed 1,000 characters. This restriction is defined in <a href="https://tools.ietf.org/html/rfc5321">RFC 5321</a>.</p> </li> </ul>',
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
            description:
              'An object that defines the entire content of the email, including the message headers and the body content. You can create a simple email message, in which you specify the subject and the text and HTML versions of the message body. You can also create raw messages, in which you specify a complete MIME-formatted message. Raw messages can include attachments and custom headers.',
          },
        ),
        Tags: Type.Optional(
          Type.Array(TagSchema, {
            description:
              'An array of objects that define the tags (keys and values) that you want to associate with the predictive inbox placement test.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/identities',
    tbValidator(
      'query',
      Type.Object({
        NextToken: Type.Optional(Type.String()),
        PageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/email/identities',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        EmailIdentity: Type.String({
          minLength: 1,
          description: 'The email address or domain to verify.',
        }),
        Tags: Type.Optional(
          Type.Array(TagSchema, {
            description:
              'An array of objects that define the tags (keys and values) to associate with the email identity.',
          }),
        ),
        DkimSigningAttributes: Type.Optional(
          Type.Object(
            {
              DomainSigningSelector: Type.Optional(
                Type.Intersect([
                  SelectorSchema,
                  Type.Any({
                    description:
                      "[Bring Your Own DKIM] A string that's used to identify a public key in the DNS configuration for a domain.",
                  }),
                ]),
              ),
              DomainSigningPrivateKey: Type.Optional(
                Type.Intersect([
                  PrivateKeySchema,
                  Type.Any({
                    description:
                      "<p>[Bring Your Own DKIM] A private key that's used to generate a DKIM signature.</p> <p>The private key must use 1024 or 2048-bit RSA encryption, and must be encoded using base64 encoding.</p>",
                  }),
                ]),
              ),
              NextSigningKeyLength: Type.Optional(
                Type.Intersect([
                  DkimSigningKeyLengthSchema,
                  Type.Any({
                    description:
                      '[Easy DKIM] The key length of the future DKIM key pair to be generated. This can be changed at most once per day.',
                  }),
                ]),
              ),
            },
            {
              description:
                'An object that contains configuration for Bring Your Own DKIM (BYODKIM), or, for Easy DKIM',
            },
          ),
        ),
        ConfigurationSetName: Type.Optional(
          Type.String({
            description:
              '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/identities/:EmailIdentity/policies/:PolicyName',
    tbValidator(
      'param',
      Type.Object({
        EmailIdentity: Type.String({ minLength: 1 }),
        PolicyName: Type.String({
          minLength: 1,
          maxLength: 64,
          description:
            '<p>The name of the policy.</p> <p>The policy name cannot exceed 64 characters and can only include alphanumeric characters, dashes, and underscores.</p>',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Policy: Type.String({
          minLength: 1,
          description:
            '<p>The text of the policy in JSON format. The policy cannot exceed 4 KB.</p> <p>For information about the syntax of sending authorization policies, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/email/identities/:EmailIdentity/policies/:PolicyName',
    tbValidator(
      'param',
      Type.Object({
        EmailIdentity: Type.String({ minLength: 1 }),
        PolicyName: Type.String({
          minLength: 1,
          maxLength: 64,
          description:
            '<p>The name of the policy.</p> <p>The policy name cannot exceed 64 characters and can only include alphanumeric characters, dashes, and underscores.</p>',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Policy: Type.String({
          minLength: 1,
          description:
            '<p>The text of the policy in JSON format. The policy cannot exceed 4 KB.</p> <p>For information about the syntax of sending authorization policies, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/email/identities/:EmailIdentity/policies/:PolicyName',
    tbValidator(
      'param',
      Type.Object({
        EmailIdentity: Type.String({ minLength: 1 }),
        PolicyName: Type.String({
          minLength: 1,
          maxLength: 64,
          description:
            '<p>The name of the policy.</p> <p>The policy name cannot exceed 64 characters and can only include alphanumeric characters, dashes, and underscores.</p>',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/templates',
    tbValidator(
      'query',
      Type.Object({
        NextToken: Type.Optional(Type.String()),
        PageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/email/templates',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        TemplateName: Type.String({
          minLength: 1,
          description:
            'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
        }),
        TemplateContent: Type.Object(
          {
            Subject: Type.Optional(
              Type.Intersect([
                EmailTemplateSubjectSchema,
                Type.Any({ description: 'The subject line of the email.' }),
              ]),
            ),
            Text: Type.Optional(
              Type.Intersect([
                EmailTemplateTextSchema,
                Type.Any({
                  description:
                    'The email body that will be visible to recipients whose email clients do not display HTML.',
                }),
              ]),
            ),
            Html: Type.Optional(
              Type.Intersect([
                EmailTemplateHtmlSchema,
                Type.Any({ description: 'The HTML body of the email.' }),
              ]),
            ),
          },
          {
            description:
              'The content of the email, composed of a subject line, an HTML part, and a text-only part.',
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/import-jobs',
    tbValidator(
      'query',
      Type.Object({
        NextToken: Type.Optional(Type.String()),
        PageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ImportDestinationType: Type.Optional(
          Type.Union([Type.Literal('SUPPRESSION_LIST'), Type.Literal('CONTACT_LIST')], {
            description:
              'The destination of the import job, which can be used to list import jobs that have a certain <code>ImportDestinationType</code>.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/email/import-jobs',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ImportDestination: Type.Object(
          {
            SuppressionListDestination: Type.Optional(
              Type.Intersect([
                SuppressionListDestinationSchema,
                Type.Any({
                  description:
                    'An object that contains the action of the import job towards suppression list.',
                }),
              ]),
            ),
            ContactListDestination: Type.Optional(
              Type.Intersect([
                ContactListDestinationSchema,
                Type.Any({
                  description:
                    'An object that contains the action of the import job towards a contact list.',
                }),
              ]),
            ),
          },
          {
            description:
              'An object that contains details about the resource destination the import job is going to target.',
          },
        ),
        ImportDataSource: Type.Object(
          {
            S3Url: Type.Optional(
              Type.Intersect([
                S3UrlSchema,
                Type.Any({
                  description:
                    'An Amazon S3 URL in the format s3://<i>&lt;bucket_name&gt;</i>/<i>&lt;object&gt;</i>.',
                }),
              ]),
            ),
            DataFormat: Type.Optional(
              Type.Intersect([
                DataFormatSchema,
                Type.Any({ description: "The data format of the import job's data source." }),
              ]),
            ),
          },
          {
            description: 'An object that contains details about the data source of the import job.',
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/configuration-sets/:ConfigurationSetName',
    tbValidator(
      'param',
      Type.Object({
        ConfigurationSetName: Type.String({
          description:
            '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/email/configuration-sets/:ConfigurationSetName',
    tbValidator(
      'param',
      Type.Object({
        ConfigurationSetName: Type.String({
          description:
            '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/configuration-sets/:ConfigurationSetName/event-destinations/:EventDestinationName',
    tbValidator(
      'param',
      Type.Object({
        ConfigurationSetName: Type.String({
          description:
            '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        }),
        EventDestinationName: Type.String({
          description:
            '<p>The name of an event destination.</p> <p> <i>Events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        EventDestination: Type.Object(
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
                    'An array that specifies which events the Amazon SES API v2 should send to the destinations in this <code>EventDestinationDefinition</code>.',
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
                    'An object that defines an Amazon Pinpoint project destination for email events. You can send email event data to a Amazon Pinpoint project to view metrics using the Transactional Messaging dashboards that are built in to Amazon Pinpoint. For more information, see <a href="https://docs.aws.amazon.com/pinpoint/latest/userguide/analytics-transactional-messages.html">Transactional Messaging Charts</a> in the <i>Amazon Pinpoint User Guide</i>.',
                }),
              ]),
            ),
          },
          {
            description:
              'An object that defines the event destination. Specifically, it defines which services receive events from emails sent using the configuration set that the event destination is associated with. Also defines the types of events that are sent to the event destination.',
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/email/configuration-sets/:ConfigurationSetName/event-destinations/:EventDestinationName',
    tbValidator(
      'param',
      Type.Object({
        ConfigurationSetName: Type.String({
          description:
            '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        }),
        EventDestinationName: Type.String({
          description:
            '<p>The name of an event destination.</p> <p> <i>Events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/contact-lists/:ContactListName/contacts/:EmailAddress',
    tbValidator(
      'param',
      Type.Object({ ContactListName: Type.String(), EmailAddress: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/contact-lists/:ContactListName/contacts/:EmailAddress',
    tbValidator(
      'param',
      Type.Object({ ContactListName: Type.String(), EmailAddress: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        TopicPreferences: Type.Optional(
          Type.Array(TopicPreferenceSchema, {
            description: "The contact's preference for being opted-in to or opted-out of a topic.",
          }),
        ),
        UnsubscribeAll: Type.Optional(
          Type.Boolean({
            description:
              'A boolean value status noting if the contact is unsubscribed from all contact list topics.',
          }),
        ),
        AttributesData: Type.Optional(
          Type.String({ description: 'The attribute data attached to a contact.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/email/contact-lists/:ContactListName/contacts/:EmailAddress',
    tbValidator(
      'param',
      Type.Object({ ContactListName: Type.String(), EmailAddress: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/contact-lists/:ContactListName',
    tbValidator('param', Type.Object({ ContactListName: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/contact-lists/:ContactListName',
    tbValidator('param', Type.Object({ ContactListName: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Topics: Type.Optional(
          Type.Array(TopicSchema, {
            description:
              'An interest group, theme, or label within a list. A contact list can have multiple topics.',
          }),
        ),
        Description: Type.Optional(
          Type.String({ description: 'A description of what the contact list is about.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/email/contact-lists/:ContactListName',
    tbValidator('param', Type.Object({ ContactListName: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/custom-verification-email-templates/:TemplateName',
    tbValidator(
      'param',
      Type.Object({
        TemplateName: Type.String({
          minLength: 1,
          description:
            'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/custom-verification-email-templates/:TemplateName',
    tbValidator(
      'param',
      Type.Object({
        TemplateName: Type.String({
          minLength: 1,
          description:
            'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        FromEmailAddress: Type.String({
          description: 'The email address that the custom verification email is sent from.',
        }),
        TemplateSubject: Type.String({ description: 'The subject line of the email.' }),
        TemplateContent: Type.String({
          description: 'The content of the custom verification email template.',
        }),
        SuccessRedirectionURL: Type.String({
          description:
            'The URL that the recipient of the verification email is sent to if his or her address is successfully verified.',
        }),
        FailureRedirectionURL: Type.String({
          description:
            'The URL that the recipient of the verification email is sent to if his or her address is not successfully verified.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/email/custom-verification-email-templates/:TemplateName',
    tbValidator(
      'param',
      Type.Object({
        TemplateName: Type.String({
          minLength: 1,
          description:
            'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/dedicated-ip-pools/:PoolName',
    tbValidator(
      'param',
      Type.Object({ PoolName: Type.String({ description: 'The name of a dedicated IP pool.' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/email/dedicated-ip-pools/:PoolName',
    tbValidator(
      'param',
      Type.Object({ PoolName: Type.String({ description: 'The name of a dedicated IP pool.' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/identities/:EmailIdentity',
    tbValidator('param', Type.Object({ EmailIdentity: Type.String({ minLength: 1 }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/email/identities/:EmailIdentity',
    tbValidator('param', Type.Object({ EmailIdentity: Type.String({ minLength: 1 }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/templates/:TemplateName',
    tbValidator(
      'param',
      Type.Object({
        TemplateName: Type.String({
          minLength: 1,
          description:
            'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/templates/:TemplateName',
    tbValidator(
      'param',
      Type.Object({
        TemplateName: Type.String({
          minLength: 1,
          description:
            'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        TemplateContent: Type.Object(
          {
            Subject: Type.Optional(
              Type.Intersect([
                EmailTemplateSubjectSchema,
                Type.Any({ description: 'The subject line of the email.' }),
              ]),
            ),
            Text: Type.Optional(
              Type.Intersect([
                EmailTemplateTextSchema,
                Type.Any({
                  description:
                    'The email body that will be visible to recipients whose email clients do not display HTML.',
                }),
              ]),
            ),
            Html: Type.Optional(
              Type.Intersect([
                EmailTemplateHtmlSchema,
                Type.Any({ description: 'The HTML body of the email.' }),
              ]),
            ),
          },
          {
            description:
              'The content of the email, composed of a subject line, an HTML part, and a text-only part.',
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/email/templates/:TemplateName',
    tbValidator(
      'param',
      Type.Object({
        TemplateName: Type.String({
          minLength: 1,
          description:
            'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/suppression/addresses/:EmailAddress',
    tbValidator('param', Type.Object({ EmailAddress: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/email/suppression/addresses/:EmailAddress',
    tbValidator('param', Type.Object({ EmailAddress: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/account',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/deliverability-dashboard/blacklist-report#BlacklistItemNames',
    tbValidator('query', Type.Object({ BlacklistItemNames: Type.Array(BlacklistItemNameSchema) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/dedicated-ips/:IP',
    tbValidator('param', Type.Object({ IP: Type.String({ description: 'An IPv4 address.' }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/dedicated-ips',
    tbValidator(
      'query',
      Type.Object({
        PoolName: Type.Optional(Type.String({ description: 'The name of a dedicated IP pool.' })),
        NextToken: Type.Optional(Type.String()),
        PageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/deliverability-dashboard',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/deliverability-dashboard',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        DashboardEnabled: Type.Boolean({
          description:
            'Specifies whether to enable the Deliverability dashboard. To enable the dashboard, set this value to <code>true</code>.',
        }),
        SubscribedDomains: Type.Optional(
          Type.Array(DomainDeliverabilityTrackingOptionSchema, {
            description:
              'An object that contains information about the Deliverability dashboard subscription for a verified domain that you use to send email and currently has an active Deliverability dashboard subscription. If a Deliverability dashboard subscription is active for a domain, you gain access to reputation, inbox placement, and other metrics for the domain.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/deliverability-dashboard/test-reports/:ReportId',
    tbValidator(
      'param',
      Type.Object({
        ReportId: Type.String({
          description: 'A unique string that identifies a Deliverability dashboard report.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/deliverability-dashboard/campaigns/:CampaignId',
    tbValidator('param', Type.Object({ CampaignId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/deliverability-dashboard/statistics-report/:Domain#StartDate&EndDate',
    tbValidator('param', Type.Object({ Domain: Type.String({ minLength: 1 }) })),
    tbValidator(
      'query',
      Type.Object({
        StartDate: Type.String({ format: 'date-time' }),
        EndDate: Type.String({ format: 'date-time' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/identities/:EmailIdentity/policies',
    tbValidator('param', Type.Object({ EmailIdentity: Type.String({ minLength: 1 }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/import-jobs/:JobId',
    tbValidator(
      'param',
      Type.Object({
        JobId: Type.String({
          minLength: 1,
          description: 'A string that represents the import job ID.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/deliverability-dashboard/test-reports',
    tbValidator(
      'query',
      Type.Object({
        NextToken: Type.Optional(Type.String()),
        PageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/deliverability-dashboard/domains/:SubscribedDomain/campaigns#StartDate&EndDate',
    tbValidator('param', Type.Object({ SubscribedDomain: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        StartDate: Type.String({ format: 'date-time' }),
        EndDate: Type.String({ format: 'date-time' }),
        NextToken: Type.Optional(Type.String()),
        PageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/email/vdm/recommendations',
    tbValidator(
      'query',
      Type.Object({
        PageSize: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Filter: Type.Optional(
          Type.Record(Type.String(), ListRecommendationFilterValueSchema, {
            minProperties: 1,
            maxProperties: 2,
            description:
              'An object that contains mapping between <code>ListRecommendationsFilterKey</code> and <code>ListRecommendationFilterValue</code> to filter by.',
          }),
        ),
        NextToken: Type.Optional(
          Type.String({
            description:
              'A token returned from a previous call to <code>ListRecommendations</code> to indicate the position in the list of recommendations.',
          }),
        ),
        PageSize: Type.Optional(
          Type.Integer({
            description:
              '<p>The number of results to show in a single call to <code>ListRecommendations</code>. If the number of results is larger than the number you specified in this parameter, then the response includes a <code>NextToken</code> element, which you can use to obtain additional results.</p> <p>The value you specify has to be at least 1, and can be no more than 100.</p>',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/suppression/addresses',
    tbValidator(
      'query',
      Type.Object({
        Reason: Type.Optional(Type.Array(SuppressionListReasonSchema)),
        StartDate: Type.Optional(Type.String({ format: 'date-time' })),
        EndDate: Type.Optional(Type.String({ format: 'date-time' })),
        NextToken: Type.Optional(Type.String()),
        PageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/suppression/addresses',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        EmailAddress: Type.String({
          description:
            'The email address that should be added to the suppression list for your account.',
        }),
        Reason: Type.Union([Type.Literal('BOUNCE'), Type.Literal('COMPLAINT')], {
          description:
            '<p>The reason that the address was added to the suppression list for your account. The value can be one of the following:</p> <ul> <li> <p> <code>COMPLAINT</code> – Amazon SES added an email address to the suppression list for your account because a message sent to that address results in a complaint.</p> </li> <li> <p> <code>BOUNCE</code> – Amazon SES added an email address to the suppression list for your account because a message sent to that address results in a hard bounce.</p> </li> </ul>',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/tags#ResourceArn',
    tbValidator('query', Type.Object({ ResourceArn: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/account/dedicated-ips/warmup',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        AutoWarmupEnabled: Type.Optional(
          Type.Boolean({
            description:
              'Enables or disables the automatic warm-up feature for dedicated IP addresses that are associated with your Amazon SES account in the current Amazon Web Services Region. Set to <code>true</code> to enable the automatic warm-up feature, or set to <code>false</code> to disable it.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/email/account/details',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        MailType: Type.Union([Type.Literal('MARKETING'), Type.Literal('TRANSACTIONAL')], {
          description: 'The type of email your account will send.',
        }),
        WebsiteURL: Type.String({
          pattern: '^(([^:/?#]+):)?(//([^/?#]*))?([^?#]*)(\\?([^#]*))?(#(.*))?',
          minLength: 1,
          maxLength: 1000,
          description:
            'The URL of your website. This information helps us better understand the type of content that you plan to send.',
        }),
        ContactLanguage: Type.Optional(
          Type.Union([Type.Literal('EN'), Type.Literal('JA')], {
            description: 'The language you would prefer to be contacted with.',
          }),
        ),
        UseCaseDescription: Type.String({
          minLength: 1,
          maxLength: 5000,
          description: 'A description of the types of email that you plan to send.',
        }),
        AdditionalContactEmailAddresses: Type.Optional(
          Type.Array(AdditionalContactEmailAddressSchema, {
            minItems: 1,
            maxItems: 4,
            description:
              'Additional email addresses that you would like to be notified regarding Amazon SES matters.',
          }),
        ),
        ProductionAccessEnabled: Type.Optional(
          Type.Boolean({
            description:
              '<p>Indicates whether or not your account should have production access in the current Amazon Web Services Region.</p> <p>If the value is <code>false</code>, then your account is in the <i>sandbox</i>. When your account is in the sandbox, you can only send email to verified identities. Additionally, the maximum number of emails you can send in a 24-hour period (your sending quota) is 200, and the maximum number of emails you can send per second (your maximum sending rate) is 1.</p> <p>If the value is <code>true</code>, then your account has production access. When your account has production access, you can send email to any address. The sending quota and maximum sending rate for your account vary based on your specific use case.</p>',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/account/sending',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        SendingEnabled: Type.Optional(
          Type.Boolean({
            description:
              "<p>Enables or disables your account's ability to send email. Set to <code>true</code> to enable email sending, or set to <code>false</code> to disable email sending.</p> <note> <p>If Amazon Web Services paused your account's ability to send email, you can't use this operation to resume your account's ability to send email.</p> </note>",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/account/suppression',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        SuppressedReasons: Type.Optional(
          Type.Array(SuppressionListReasonSchema, {
            description:
              '<p>A list that contains the reasons that email addresses will be automatically added to the suppression list for your account. This list can contain any or all of the following:</p> <ul> <li> <p> <code>COMPLAINT</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a complaint.</p> </li> <li> <p> <code>BOUNCE</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a hard bounce.</p> </li> </ul>',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/account/vdm',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        VdmAttributes: Type.Object(
          {
            VdmEnabled: Type.Optional(
              Type.Intersect([
                FeatureStatusSchema,
                Type.Any({
                  description:
                    '<p>Specifies the status of your VDM configuration. Can be one of the following:</p> <ul> <li> <p> <code>ENABLED</code> – Amazon SES enables VDM for your account.</p> </li> <li> <p> <code>DISABLED</code> – Amazon SES disables VDM for your account.</p> </li> </ul>',
                }),
              ]),
            ),
            DashboardAttributes: Type.Optional(
              Type.Intersect([
                DashboardAttributesSchema,
                Type.Any({
                  description:
                    'Specifies additional settings for your VDM configuration as applicable to the Dashboard.',
                }),
              ]),
            ),
            GuardianAttributes: Type.Optional(
              Type.Intersect([
                GuardianAttributesSchema,
                Type.Any({
                  description:
                    'Specifies additional settings for your VDM configuration as applicable to the Guardian.',
                }),
              ]),
            ),
          },
          { description: 'The VDM attributes that apply to your Amazon SES account.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/configuration-sets/:ConfigurationSetName/delivery-options',
    tbValidator(
      'param',
      Type.Object({
        ConfigurationSetName: Type.String({
          description:
            '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        TlsPolicy: Type.Optional(
          Type.Union([Type.Literal('REQUIRE'), Type.Literal('OPTIONAL')], {
            description:
              "Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS). If the value is <code>Require</code>, messages are only delivered if a TLS connection can be established. If the value is <code>Optional</code>, messages can be delivered in plain text if a TLS connection can't be established.",
          }),
        ),
        SendingPoolName: Type.Optional(
          Type.String({
            description:
              'The name of the dedicated IP pool to associate with the configuration set.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/configuration-sets/:ConfigurationSetName/reputation-options',
    tbValidator(
      'param',
      Type.Object({
        ConfigurationSetName: Type.String({
          description:
            '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ReputationMetricsEnabled: Type.Optional(
          Type.Boolean({
            description:
              'If <code>true</code>, tracking of reputation metrics is enabled for the configuration set. If <code>false</code>, tracking of reputation metrics is disabled for the configuration set.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/configuration-sets/:ConfigurationSetName/sending',
    tbValidator(
      'param',
      Type.Object({
        ConfigurationSetName: Type.String({
          description:
            '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        SendingEnabled: Type.Optional(
          Type.Boolean({
            description:
              'If <code>true</code>, email sending is enabled for the configuration set. If <code>false</code>, email sending is disabled for the configuration set.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/configuration-sets/:ConfigurationSetName/suppression-options',
    tbValidator(
      'param',
      Type.Object({
        ConfigurationSetName: Type.String({
          description:
            '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        SuppressedReasons: Type.Optional(
          Type.Array(SuppressionListReasonSchema, {
            description:
              '<p>A list that contains the reasons that email addresses are automatically added to the suppression list for your account. This list can contain any or all of the following:</p> <ul> <li> <p> <code>COMPLAINT</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a complaint.</p> </li> <li> <p> <code>BOUNCE</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a hard bounce.</p> </li> </ul>',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/configuration-sets/:ConfigurationSetName/tracking-options',
    tbValidator(
      'param',
      Type.Object({
        ConfigurationSetName: Type.String({
          description:
            '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        CustomRedirectDomain: Type.Optional(
          Type.String({ description: 'The domain to use for tracking open and click events.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/configuration-sets/:ConfigurationSetName/vdm-options',
    tbValidator(
      'param',
      Type.Object({
        ConfigurationSetName: Type.String({
          description:
            '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        VdmOptions: Type.Optional(
          Type.Object(
            {
              DashboardOptions: Type.Optional(
                Type.Intersect([
                  DashboardOptionsSchema,
                  Type.Any({
                    description:
                      'Specifies additional settings for your VDM configuration as applicable to the Dashboard.',
                  }),
                ]),
              ),
              GuardianOptions: Type.Optional(
                Type.Intersect([
                  GuardianOptionsSchema,
                  Type.Any({
                    description:
                      'Specifies additional settings for your VDM configuration as applicable to the Guardian.',
                  }),
                ]),
              ),
            },
            {
              description:
                'An object that defines the VDM settings that apply to emails that you send using the configuration set.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/dedicated-ips/:IP/pool',
    tbValidator('param', Type.Object({ IP: Type.String({ description: 'An IPv4 address.' }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        DestinationPoolName: Type.String({ description: 'The name of a dedicated IP pool.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/dedicated-ip-pools/:PoolName/scaling',
    tbValidator(
      'param',
      Type.Object({ PoolName: Type.String({ description: 'The name of a dedicated IP pool.' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ScalingMode: Type.Union([Type.Literal('STANDARD'), Type.Literal('MANAGED')], {
          description:
            '<p>The scaling mode to apply to the dedicated IP pool.</p> <note> <p>Changing the scaling mode from <code>MANAGED</code> to <code>STANDARD</code> is not supported.</p> </note>',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/dedicated-ips/:IP/warmup',
    tbValidator('param', Type.Object({ IP: Type.String({ description: 'An IPv4 address.' }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        WarmupPercentage: Type.Integer({
          description:
            'The warm-up percentage that you want to associate with the dedicated IP address.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/identities/:EmailIdentity/configuration-set',
    tbValidator('param', Type.Object({ EmailIdentity: Type.String({ minLength: 1 }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ConfigurationSetName: Type.Optional(
          Type.String({
            description:
              '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/identities/:EmailIdentity/dkim',
    tbValidator('param', Type.Object({ EmailIdentity: Type.String({ minLength: 1 }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        SigningEnabled: Type.Optional(
          Type.Boolean({
            description:
              '<p>Sets the DKIM signing configuration for the identity.</p> <p>When you set this value <code>true</code>, then the messages that are sent from the identity are signed using DKIM. If you set this value to <code>false</code>, your messages are sent without DKIM signing.</p>',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/identities/:EmailIdentity/feedback',
    tbValidator('param', Type.Object({ EmailIdentity: Type.String({ minLength: 1 }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        EmailForwardingEnabled: Type.Optional(
          Type.Boolean({
            description:
              "<p>Sets the feedback forwarding configuration for the identity.</p> <p>If the value is <code>true</code>, you receive email notifications when bounce or complaint events occur. These notifications are sent to the address that you specified in the <code>Return-Path</code> header of the original email.</p> <p>You're required to have a method of tracking bounces and complaints. If you haven't set up another mechanism for receiving bounce or complaint notifications (for example, by setting up an event destination), you receive an email notification when these events occur (even if this setting is disabled).</p>",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/identities/:EmailIdentity/mail-from',
    tbValidator('param', Type.Object({ EmailIdentity: Type.String({ minLength: 1 }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        MailFromDomain: Type.Optional(
          Type.String({ description: 'The domain to use as a MAIL FROM domain.' }),
        ),
        BehaviorOnMxFailure: Type.Optional(
          Type.Union([Type.Literal('USE_DEFAULT_VALUE'), Type.Literal('REJECT_MESSAGE')], {
            description:
              "<p>The action to take if the required MX record can't be found when you send an email. When you set this value to <code>UseDefaultValue</code>, the mail is sent using <i>amazonses.com</i> as the MAIL FROM domain. When you set this value to <code>RejectMessage</code>, the Amazon SES API v2 returns a <code>MailFromDomainNotVerified</code> error, and doesn't attempt to deliver the email.</p> <p>These behaviors are taken when the custom MAIL FROM domain configuration is in the <code>Pending</code>, <code>Failed</code>, and <code>TemporaryFailure</code> states.</p>",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/email/outbound-bulk-emails',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        FromEmailAddress: Type.Optional(
          Type.String({
            description:
              'The email address to use as the "From" address for the email. The address that you specify has to be verified.',
          }),
        ),
        FromEmailAddressIdentityArn: Type.Optional(
          Type.String({
            description:
              '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>FromEmailAddress</code> parameter.</p> <p>For example, if the owner of example.com (which has ARN arn:aws:ses:us-east-1:123456789012:identity/example.com) attaches a policy to it that authorizes you to use sender@example.com, then you would specify the <code>FromEmailAddressIdentityArn</code> to be arn:aws:ses:us-east-1:123456789012:identity/example.com, and the <code>FromEmailAddress</code> to be sender@example.com.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
          }),
        ),
        ReplyToAddresses: Type.Optional(
          Type.Array(EmailAddressSchema, {
            description:
              'The "Reply-to" email addresses for the message. When the recipient replies to the message, each Reply-to address receives the reply.',
          }),
        ),
        FeedbackForwardingEmailAddress: Type.Optional(
          Type.String({
            description:
              'The address that you want bounce and complaint notifications to be sent to.',
          }),
        ),
        FeedbackForwardingEmailAddressIdentityArn: Type.Optional(
          Type.String({
            description:
              '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>FeedbackForwardingEmailAddress</code> parameter.</p> <p>For example, if the owner of example.com (which has ARN arn:aws:ses:us-east-1:123456789012:identity/example.com) attaches a policy to it that authorizes you to use feedback@example.com, then you would specify the <code>FeedbackForwardingEmailAddressIdentityArn</code> to be arn:aws:ses:us-east-1:123456789012:identity/example.com, and the <code>FeedbackForwardingEmailAddress</code> to be feedback@example.com.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
          }),
        ),
        DefaultEmailTags: Type.Optional(
          Type.Array(MessageTagSchema, { description: 'A list of message tags.' }),
        ),
        DefaultContent: Type.Object(
          {
            Template: Type.Optional(
              Type.Intersect([
                TemplateSchema,
                Type.Any({ description: 'The template to use for the bulk email message.' }),
              ]),
            ),
          },
          {
            description:
              'An object that contains the body of the message. You can specify a template message.',
          },
        ),
        BulkEmailEntries: Type.Array(BulkEmailEntrySchema, {
          description: 'A list of <code>BulkEmailEntry</code> objects.',
        }),
        ConfigurationSetName: Type.Optional(
          Type.String({
            description:
              '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/email/outbound-custom-verification-emails',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        EmailAddress: Type.String({ description: 'The email address to verify.' }),
        TemplateName: Type.String({
          minLength: 1,
          description:
            'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
        }),
        ConfigurationSetName: Type.Optional(
          Type.String({
            description:
              '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/email/outbound-emails',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        FromEmailAddress: Type.Optional(
          Type.String({
            description:
              'The email address to use as the "From" address for the email. The address that you specify has to be verified. ',
          }),
        ),
        FromEmailAddressIdentityArn: Type.Optional(
          Type.String({
            description:
              '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>FromEmailAddress</code> parameter.</p> <p>For example, if the owner of example.com (which has ARN arn:aws:ses:us-east-1:123456789012:identity/example.com) attaches a policy to it that authorizes you to use sender@example.com, then you would specify the <code>FromEmailAddressIdentityArn</code> to be arn:aws:ses:us-east-1:123456789012:identity/example.com, and the <code>FromEmailAddress</code> to be sender@example.com.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p> <p>For Raw emails, the <code>FromEmailAddressIdentityArn</code> value overrides the X-SES-SOURCE-ARN and X-SES-FROM-ARN headers specified in raw email message content.</p>',
          }),
        ),
        Destination: Type.Optional(
          Type.Object(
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
            {
              description:
                '<p>An object that describes the recipients for an email.</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in <a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the <i>local part</i> of a destination email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the <i>domain part</i> of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>.</p> </note>',
            },
          ),
        ),
        ReplyToAddresses: Type.Optional(
          Type.Array(EmailAddressSchema, {
            description:
              'The "Reply-to" email addresses for the message. When the recipient replies to the message, each Reply-to address receives the reply.',
          }),
        ),
        FeedbackForwardingEmailAddress: Type.Optional(
          Type.String({
            description:
              'The address that you want bounce and complaint notifications to be sent to.',
          }),
        ),
        FeedbackForwardingEmailAddressIdentityArn: Type.Optional(
          Type.String({
            description:
              '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>FeedbackForwardingEmailAddress</code> parameter.</p> <p>For example, if the owner of example.com (which has ARN arn:aws:ses:us-east-1:123456789012:identity/example.com) attaches a policy to it that authorizes you to use feedback@example.com, then you would specify the <code>FeedbackForwardingEmailAddressIdentityArn</code> to be arn:aws:ses:us-east-1:123456789012:identity/example.com, and the <code>FeedbackForwardingEmailAddress</code> to be feedback@example.com.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
          }),
        ),
        Content: Type.Object(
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
                    '<p>The raw email message. The message has to meet the following criteria:</p> <ul> <li> <p>The message has to contain a header and a body, separated by one blank line.</p> </li> <li> <p>All of the required header fields must be present in the message.</p> </li> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>If you include attachments, they must be in a file format that the Amazon SES API v2 supports. </p> </li> <li> <p>The entire message must be Base64 encoded.</p> </li> <li> <p>If any of the MIME parts in your message contain content that is outside of the 7-bit ASCII character range, you should encode that content to ensure that recipients\' email clients render the message properly.</p> </li> <li> <p>The length of any single line of text in the message can\'t exceed 1,000 characters. This restriction is defined in <a href="https://tools.ietf.org/html/rfc5321">RFC 5321</a>.</p> </li> </ul>',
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
            description:
              'An object that defines the entire content of the email, including the message headers and the body content. You can create a simple email message, in which you specify the subject and the text and HTML versions of the message body. You can also create raw messages, in which you specify a complete MIME-formatted message. Raw messages can include attachments and custom headers.',
          },
        ),
        EmailTags: Type.Optional(
          Type.Array(MessageTagSchema, { description: 'A list of message tags.' }),
        ),
        ConfigurationSetName: Type.Optional(
          Type.String({
            description:
              '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
          }),
        ),
        ListManagementOptions: Type.Optional(
          Type.Object(
            {
              ContactListName: Type.Optional(
                Type.Intersect([
                  ContactListNameSchema,
                  Type.Any({ description: 'The name of the contact list.' }),
                ]),
              ),
              TopicName: Type.Optional(
                Type.Intersect([
                  TopicNameSchema,
                  Type.Any({ description: 'The name of the topic.' }),
                ]),
              ),
            },
            {
              description:
                'An object used to specify a list or topic to which an email belongs, which will be used when a contact chooses to unsubscribe.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/email/tags',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ResourceArn: Type.String({
          description:
            'The Amazon Resource Name (ARN) of the resource that you want to add one or more tags to.',
        }),
        Tags: Type.Array(TagSchema, {
          description:
            'A list of the tags that you want to add to the resource. A tag consists of a required tag key (<code>Key</code>) and an associated tag value (<code>Value</code>). The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/email/templates/:TemplateName/render',
    tbValidator(
      'param',
      Type.Object({
        TemplateName: Type.String({
          minLength: 1,
          description:
            'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        TemplateData: Type.String({
          maxLength: 262144,
          description:
            'An object that defines the values to use for message variables in the template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the value to use for that variable.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/email/tags#ResourceArn&TagKeys',
    tbValidator(
      'query',
      Type.Object({ ResourceArn: Type.String(), TagKeys: Type.Array(TagKeySchema) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
