import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Queries: z
          .array(BatchGetMetricDataQuerySchema)
          .min(1)
          .max(10)
          .meta({ description: 'A list of queries for metrics to be retrieved.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/configuration-sets',
    sValidator(
      'query',
      z.object({
        NextToken: z.string().exactOptional(),
        PageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/email/configuration-sets',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        ConfigurationSetName: z
          .string()
          .meta({
            description:
              '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
          }),
        TrackingOptions: z
          .object({
            CustomRedirectDomain: z
              .intersection(
                CustomRedirectDomainSchema,
                z
                  .any()
                  .meta({ description: 'The domain to use for tracking open and click events.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              "<p>An object that defines the tracking options for a configuration set. When you use the Amazon SES API v2 to send an email, it contains an invisible image that's used to track when recipients open your email. If your email contains links, those links are changed slightly in order to track when recipients click them.</p> <p>These images and links include references to a domain operated by Amazon Web Services. You can optionally configure the Amazon SES to use a domain that you operate for these images and links.</p>",
          })
          .exactOptional(),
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
            SendingPoolName: z
              .intersection(
                PoolNameSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The name of the dedicated IP pool to associate with the configuration set.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Used to associate a configuration set with a dedicated IP pool.' })
          .exactOptional(),
        ReputationOptions: z
          .object({
            ReputationMetricsEnabled: z
              .intersection(
                EnabledSchema,
                z
                  .any()
                  .meta({
                    description:
                      'If <code>true</code>, tracking of reputation metrics is enabled for the configuration set. If <code>false</code>, tracking of reputation metrics is disabled for the configuration set.',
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
                      'The date and time (in Unix time) when the reputation metrics were last given a fresh start. When your account is given a fresh start, your reputation metrics are calculated starting from the date of the fresh start.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Enable or disable collection of reputation metrics for emails that you send using this configuration set in the current Amazon Web Services Region. ',
          })
          .exactOptional(),
        SendingOptions: z
          .object({
            SendingEnabled: z
              .intersection(
                EnabledSchema,
                z
                  .any()
                  .meta({
                    description:
                      'If <code>true</code>, email sending is enabled for the configuration set. If <code>false</code>, email sending is disabled for the configuration set.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Used to enable or disable email sending for messages that use this configuration set in the current Amazon Web Services Region.',
          })
          .exactOptional(),
        Tags: z
          .array(TagSchema)
          .meta({
            description:
              'An array of objects that define the tags (keys and values) to associate with the configuration set.',
          })
          .exactOptional(),
        SuppressionOptions: z
          .object({
            SuppressedReasons: z
              .intersection(
                SuppressionListReasonsSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A list that contains the reasons that email addresses are automatically added to the suppression list for your account. This list can contain any or all of the following:</p> <ul> <li> <p> <code>COMPLAINT</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a complaint.</p> </li> <li> <p> <code>BOUNCE</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a hard bounce.</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'An object that contains information about the suppression list preferences for your account.',
          })
          .exactOptional(),
        VdmOptions: z
          .object({
            DashboardOptions: z
              .intersection(
                DashboardOptionsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies additional settings for your VDM configuration as applicable to the Dashboard.',
                  }),
              )
              .exactOptional(),
            GuardianOptions: z
              .intersection(
                GuardianOptionsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies additional settings for your VDM configuration as applicable to the Guardian.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'An object that defines the VDM settings that apply to emails that you send using the configuration set.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/configuration-sets/:ConfigurationSetName/event-destinations',
    sValidator(
      'param',
      z.object({
        ConfigurationSetName: z
          .string()
          .meta({
            description:
              '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/email/configuration-sets/:ConfigurationSetName/event-destinations',
    sValidator(
      'param',
      z.object({
        ConfigurationSetName: z
          .string()
          .meta({
            description:
              '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        EventDestinationName: z
          .string()
          .meta({
            description:
              '<p>The name of an event destination.</p> <p> <i>Events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
          }),
        EventDestination: z
          .object({
            Enabled: z
              .intersection(
                EnabledSchema,
                z
                  .any()
                  .meta({
                    description:
                      "<p>If <code>true</code>, the event destination is enabled. When the event destination is enabled, the specified event types are sent to the destinations in this <code>EventDestinationDefinition</code>.</p> <p>If <code>false</code>, the event destination is disabled. When the event destination is disabled, events aren't sent to the specified destinations.</p>",
                  }),
              )
              .exactOptional(),
            MatchingEventTypes: z
              .intersection(
                EventTypesSchema,
                z
                  .any()
                  .meta({
                    description:
                      'An array that specifies which events the Amazon SES API v2 should send to the destinations in this <code>EventDestinationDefinition</code>.',
                  }),
              )
              .exactOptional(),
            KinesisFirehoseDestination: z
              .intersection(
                KinesisFirehoseDestinationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'An object that defines an Amazon Kinesis Data Firehose destination for email events. You can use Amazon Kinesis Data Firehose to stream data to other services, such as Amazon S3 and Amazon Redshift.',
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
                      'An object that defines an Amazon CloudWatch destination for email events. You can use Amazon CloudWatch to monitor and gain insights on your email sending metrics.',
                  }),
              )
              .exactOptional(),
            SnsDestination: z
              .intersection(
                SnsDestinationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'An object that defines an Amazon SNS destination for email events. You can use Amazon SNS to send notification when certain email events occur.',
                  }),
              )
              .exactOptional(),
            PinpointDestination: z
              .intersection(
                PinpointDestinationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'An object that defines an Amazon Pinpoint project destination for email events. You can send email event data to a Amazon Pinpoint project to view metrics using the Transactional Messaging dashboards that are built in to Amazon Pinpoint. For more information, see <a href="https://docs.aws.amazon.com/pinpoint/latest/userguide/analytics-transactional-messages.html">Transactional Messaging Charts</a> in the <i>Amazon Pinpoint User Guide</i>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'An object that defines the event destination. Specifically, it defines which services receive events from emails sent using the configuration set that the event destination is associated with. Also defines the types of events that are sent to the event destination.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/contact-lists/:ContactListName/contacts',
    sValidator('param', z.object({ ContactListName: z.string() })),
    sValidator(
      'query',
      z.object({
        PageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Filter: z
          .object({
            FilteredStatus: z
              .intersection(
                SubscriptionStatusSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The status by which you are filtering: <code>OPT_IN</code> or <code>OPT_OUT</code>.',
                  }),
              )
              .exactOptional(),
            TopicFilter: z
              .intersection(
                TopicFilterSchema,
                z.any().meta({ description: 'Used for filtering by a specific topic preference.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'A filter that can be applied to a list of contacts.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/email/contact-lists/:ContactListName/contacts',
    sValidator('param', z.object({ ContactListName: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        EmailAddress: z.string().meta({ description: "The contact's email address." }),
        TopicPreferences: z
          .array(TopicPreferenceSchema)
          .meta({
            description: "The contact's preferences for being opted-in to or opted-out of topics.",
          })
          .exactOptional(),
        UnsubscribeAll: z
          .boolean()
          .meta({
            description:
              'A boolean value status noting if the contact is unsubscribed from all contact list topics.',
          })
          .exactOptional(),
        AttributesData: z
          .string()
          .meta({ description: 'The attribute data attached to a contact.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/contact-lists',
    sValidator(
      'query',
      z.object({
        PageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/email/contact-lists',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        ContactListName: z.string().meta({ description: 'The name of the contact list.' }),
        Topics: z
          .array(TopicSchema)
          .meta({
            description:
              'An interest group, theme, or label within a list. A contact list can have multiple topics.',
          })
          .exactOptional(),
        Description: z
          .string()
          .meta({ description: 'A description of what the contact list is about.' })
          .exactOptional(),
        Tags: z
          .array(TagSchema)
          .meta({ description: 'The tags associated with a contact list.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/custom-verification-email-templates',
    sValidator(
      'query',
      z.object({
        NextToken: z.string().exactOptional(),
        PageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/email/custom-verification-email-templates',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        TemplateName: z
          .string()
          .min(1)
          .meta({
            description:
              'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
          }),
        FromEmailAddress: z
          .string()
          .meta({
            description: 'The email address that the custom verification email is sent from.',
          }),
        TemplateSubject: z.string().meta({ description: 'The subject line of the email.' }),
        TemplateContent: z
          .string()
          .meta({ description: 'The content of the custom verification email template.' }),
        SuccessRedirectionURL: z
          .string()
          .meta({
            description:
              'The URL that the recipient of the verification email is sent to if his or her address is successfully verified.',
          }),
        FailureRedirectionURL: z
          .string()
          .meta({
            description:
              'The URL that the recipient of the verification email is sent to if his or her address is not successfully verified.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/dedicated-ip-pools',
    sValidator(
      'query',
      z.object({
        NextToken: z.string().exactOptional(),
        PageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/email/dedicated-ip-pools',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        PoolName: z.string().meta({ description: 'The name of a dedicated IP pool.' }),
        Tags: z
          .array(TagSchema)
          .meta({
            description:
              'An object that defines the tags (keys and values) that you want to associate with the pool.',
          })
          .exactOptional(),
        ScalingMode: z
          .enum(['STANDARD', 'MANAGED'])
          .meta({ description: 'The type of scaling mode.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/email/deliverability-dashboard/test',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        ReportName: z
          .string()
          .meta({
            description:
              'A name that helps you identify a report generated by the Deliverability dashboard.',
          })
          .exactOptional(),
        FromEmailAddress: z
          .string()
          .meta({
            description:
              'The email address that the predictive inbox placement test email was sent from.',
          }),
        Content: z
          .object({
            Simple: z
              .intersection(
                MessageSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The simple email message. The message consists of a subject and a message body.',
                  }),
              )
              .exactOptional(),
            Raw: z
              .intersection(
                RawMessageSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The raw email message. The message has to meet the following criteria:</p> <ul> <li> <p>The message has to contain a header and a body, separated by one blank line.</p> </li> <li> <p>All of the required header fields must be present in the message.</p> </li> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>If you include attachments, they must be in a file format that the Amazon SES API v2 supports. </p> </li> <li> <p>The entire message must be Base64 encoded.</p> </li> <li> <p>If any of the MIME parts in your message contain content that is outside of the 7-bit ASCII character range, you should encode that content to ensure that recipients\' email clients render the message properly.</p> </li> <li> <p>The length of any single line of text in the message can\'t exceed 1,000 characters. This restriction is defined in <a href="https://tools.ietf.org/html/rfc5321">RFC 5321</a>.</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
            Template: z
              .intersection(
                TemplateSchema,
                z.any().meta({ description: 'The template to use for the email message.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'An object that defines the entire content of the email, including the message headers and the body content. You can create a simple email message, in which you specify the subject and the text and HTML versions of the message body. You can also create raw messages, in which you specify a complete MIME-formatted message. Raw messages can include attachments and custom headers.',
          }),
        Tags: z
          .array(TagSchema)
          .meta({
            description:
              'An array of objects that define the tags (keys and values) that you want to associate with the predictive inbox placement test.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/identities',
    sValidator(
      'query',
      z.object({
        NextToken: z.string().exactOptional(),
        PageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/email/identities',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        EmailIdentity: z
          .string()
          .min(1)
          .meta({ description: 'The email address or domain to verify.' }),
        Tags: z
          .array(TagSchema)
          .meta({
            description:
              'An array of objects that define the tags (keys and values) to associate with the email identity.',
          })
          .exactOptional(),
        DkimSigningAttributes: z
          .object({
            DomainSigningSelector: z
              .intersection(
                SelectorSchema,
                z
                  .any()
                  .meta({
                    description:
                      "[Bring Your Own DKIM] A string that's used to identify a public key in the DNS configuration for a domain.",
                  }),
              )
              .exactOptional(),
            DomainSigningPrivateKey: z
              .intersection(
                PrivateKeySchema,
                z
                  .any()
                  .meta({
                    description:
                      "<p>[Bring Your Own DKIM] A private key that's used to generate a DKIM signature.</p> <p>The private key must use 1024 or 2048-bit RSA encryption, and must be encoded using base64 encoding.</p>",
                  }),
              )
              .exactOptional(),
            NextSigningKeyLength: z
              .intersection(
                DkimSigningKeyLengthSchema,
                z
                  .any()
                  .meta({
                    description:
                      '[Easy DKIM] The key length of the future DKIM key pair to be generated. This can be changed at most once per day.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'An object that contains configuration for Bring Your Own DKIM (BYODKIM), or, for Easy DKIM',
          })
          .exactOptional(),
        ConfigurationSetName: z
          .string()
          .meta({
            description:
              '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/identities/:EmailIdentity/policies/:PolicyName',
    sValidator(
      'param',
      z.object({
        EmailIdentity: z.string().min(1),
        PolicyName: z
          .string()
          .min(1)
          .max(64)
          .meta({
            description:
              '<p>The name of the policy.</p> <p>The policy name cannot exceed 64 characters and can only include alphanumeric characters, dashes, and underscores.</p>',
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Policy: z
          .string()
          .min(1)
          .meta({
            description:
              '<p>The text of the policy in JSON format. The policy cannot exceed 4 KB.</p> <p>For information about the syntax of sending authorization policies, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/email/identities/:EmailIdentity/policies/:PolicyName',
    sValidator(
      'param',
      z.object({
        EmailIdentity: z.string().min(1),
        PolicyName: z
          .string()
          .min(1)
          .max(64)
          .meta({
            description:
              '<p>The name of the policy.</p> <p>The policy name cannot exceed 64 characters and can only include alphanumeric characters, dashes, and underscores.</p>',
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Policy: z
          .string()
          .min(1)
          .meta({
            description:
              '<p>The text of the policy in JSON format. The policy cannot exceed 4 KB.</p> <p>For information about the syntax of sending authorization policies, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/email/identities/:EmailIdentity/policies/:PolicyName',
    sValidator(
      'param',
      z.object({
        EmailIdentity: z.string().min(1),
        PolicyName: z
          .string()
          .min(1)
          .max(64)
          .meta({
            description:
              '<p>The name of the policy.</p> <p>The policy name cannot exceed 64 characters and can only include alphanumeric characters, dashes, and underscores.</p>',
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/templates',
    sValidator(
      'query',
      z.object({
        NextToken: z.string().exactOptional(),
        PageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/email/templates',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        TemplateName: z
          .string()
          .min(1)
          .meta({
            description:
              'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
          }),
        TemplateContent: z
          .object({
            Subject: z
              .intersection(
                EmailTemplateSubjectSchema,
                z.any().meta({ description: 'The subject line of the email.' }),
              )
              .exactOptional(),
            Text: z
              .intersection(
                EmailTemplateTextSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The email body that will be visible to recipients whose email clients do not display HTML.',
                  }),
              )
              .exactOptional(),
            Html: z
              .intersection(
                EmailTemplateHtmlSchema,
                z.any().meta({ description: 'The HTML body of the email.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The content of the email, composed of a subject line, an HTML part, and a text-only part.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/import-jobs',
    sValidator(
      'query',
      z.object({
        NextToken: z.string().exactOptional(),
        PageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        ImportDestinationType: z
          .enum(['SUPPRESSION_LIST', 'CONTACT_LIST'])
          .meta({
            description:
              'The destination of the import job, which can be used to list import jobs that have a certain <code>ImportDestinationType</code>.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/email/import-jobs',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        ImportDestination: z
          .object({
            SuppressionListDestination: z
              .intersection(
                SuppressionListDestinationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'An object that contains the action of the import job towards suppression list.',
                  }),
              )
              .exactOptional(),
            ContactListDestination: z
              .intersection(
                ContactListDestinationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'An object that contains the action of the import job towards a contact list.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'An object that contains details about the resource destination the import job is going to target.',
          }),
        ImportDataSource: z
          .object({
            S3Url: z
              .intersection(
                S3UrlSchema,
                z
                  .any()
                  .meta({
                    description:
                      'An Amazon S3 URL in the format s3://<i>&lt;bucket_name&gt;</i>/<i>&lt;object&gt;</i>.',
                  }),
              )
              .exactOptional(),
            DataFormat: z
              .intersection(
                DataFormatSchema,
                z.any().meta({ description: "The data format of the import job's data source." }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'An object that contains details about the data source of the import job.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/configuration-sets/:ConfigurationSetName',
    sValidator(
      'param',
      z.object({
        ConfigurationSetName: z
          .string()
          .meta({
            description:
              '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/email/configuration-sets/:ConfigurationSetName',
    sValidator(
      'param',
      z.object({
        ConfigurationSetName: z
          .string()
          .meta({
            description:
              '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/configuration-sets/:ConfigurationSetName/event-destinations/:EventDestinationName',
    sValidator(
      'param',
      z.object({
        ConfigurationSetName: z
          .string()
          .meta({
            description:
              '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
          }),
        EventDestinationName: z
          .string()
          .meta({
            description:
              '<p>The name of an event destination.</p> <p> <i>Events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        EventDestination: z
          .object({
            Enabled: z
              .intersection(
                EnabledSchema,
                z
                  .any()
                  .meta({
                    description:
                      "<p>If <code>true</code>, the event destination is enabled. When the event destination is enabled, the specified event types are sent to the destinations in this <code>EventDestinationDefinition</code>.</p> <p>If <code>false</code>, the event destination is disabled. When the event destination is disabled, events aren't sent to the specified destinations.</p>",
                  }),
              )
              .exactOptional(),
            MatchingEventTypes: z
              .intersection(
                EventTypesSchema,
                z
                  .any()
                  .meta({
                    description:
                      'An array that specifies which events the Amazon SES API v2 should send to the destinations in this <code>EventDestinationDefinition</code>.',
                  }),
              )
              .exactOptional(),
            KinesisFirehoseDestination: z
              .intersection(
                KinesisFirehoseDestinationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'An object that defines an Amazon Kinesis Data Firehose destination for email events. You can use Amazon Kinesis Data Firehose to stream data to other services, such as Amazon S3 and Amazon Redshift.',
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
                      'An object that defines an Amazon CloudWatch destination for email events. You can use Amazon CloudWatch to monitor and gain insights on your email sending metrics.',
                  }),
              )
              .exactOptional(),
            SnsDestination: z
              .intersection(
                SnsDestinationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'An object that defines an Amazon SNS destination for email events. You can use Amazon SNS to send notification when certain email events occur.',
                  }),
              )
              .exactOptional(),
            PinpointDestination: z
              .intersection(
                PinpointDestinationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'An object that defines an Amazon Pinpoint project destination for email events. You can send email event data to a Amazon Pinpoint project to view metrics using the Transactional Messaging dashboards that are built in to Amazon Pinpoint. For more information, see <a href="https://docs.aws.amazon.com/pinpoint/latest/userguide/analytics-transactional-messages.html">Transactional Messaging Charts</a> in the <i>Amazon Pinpoint User Guide</i>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'An object that defines the event destination. Specifically, it defines which services receive events from emails sent using the configuration set that the event destination is associated with. Also defines the types of events that are sent to the event destination.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/email/configuration-sets/:ConfigurationSetName/event-destinations/:EventDestinationName',
    sValidator(
      'param',
      z.object({
        ConfigurationSetName: z
          .string()
          .meta({
            description:
              '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
          }),
        EventDestinationName: z
          .string()
          .meta({
            description:
              '<p>The name of an event destination.</p> <p> <i>Events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/contact-lists/:ContactListName/contacts/:EmailAddress',
    sValidator('param', z.object({ ContactListName: z.string(), EmailAddress: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/contact-lists/:ContactListName/contacts/:EmailAddress',
    sValidator('param', z.object({ ContactListName: z.string(), EmailAddress: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        TopicPreferences: z
          .array(TopicPreferenceSchema)
          .meta({
            description: "The contact's preference for being opted-in to or opted-out of a topic.",
          })
          .exactOptional(),
        UnsubscribeAll: z
          .boolean()
          .meta({
            description:
              'A boolean value status noting if the contact is unsubscribed from all contact list topics.',
          })
          .exactOptional(),
        AttributesData: z
          .string()
          .meta({ description: 'The attribute data attached to a contact.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/email/contact-lists/:ContactListName/contacts/:EmailAddress',
    sValidator('param', z.object({ ContactListName: z.string(), EmailAddress: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/contact-lists/:ContactListName',
    sValidator('param', z.object({ ContactListName: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/contact-lists/:ContactListName',
    sValidator('param', z.object({ ContactListName: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Topics: z
          .array(TopicSchema)
          .meta({
            description:
              'An interest group, theme, or label within a list. A contact list can have multiple topics.',
          })
          .exactOptional(),
        Description: z
          .string()
          .meta({ description: 'A description of what the contact list is about.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/email/contact-lists/:ContactListName',
    sValidator('param', z.object({ ContactListName: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/custom-verification-email-templates/:TemplateName',
    sValidator(
      'param',
      z.object({
        TemplateName: z
          .string()
          .min(1)
          .meta({
            description:
              'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/custom-verification-email-templates/:TemplateName',
    sValidator(
      'param',
      z.object({
        TemplateName: z
          .string()
          .min(1)
          .meta({
            description:
              'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        FromEmailAddress: z
          .string()
          .meta({
            description: 'The email address that the custom verification email is sent from.',
          }),
        TemplateSubject: z.string().meta({ description: 'The subject line of the email.' }),
        TemplateContent: z
          .string()
          .meta({ description: 'The content of the custom verification email template.' }),
        SuccessRedirectionURL: z
          .string()
          .meta({
            description:
              'The URL that the recipient of the verification email is sent to if his or her address is successfully verified.',
          }),
        FailureRedirectionURL: z
          .string()
          .meta({
            description:
              'The URL that the recipient of the verification email is sent to if his or her address is not successfully verified.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/email/custom-verification-email-templates/:TemplateName',
    sValidator(
      'param',
      z.object({
        TemplateName: z
          .string()
          .min(1)
          .meta({
            description:
              'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/dedicated-ip-pools/:PoolName',
    sValidator(
      'param',
      z.object({ PoolName: z.string().meta({ description: 'The name of a dedicated IP pool.' }) }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/email/dedicated-ip-pools/:PoolName',
    sValidator(
      'param',
      z.object({ PoolName: z.string().meta({ description: 'The name of a dedicated IP pool.' }) }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/identities/:EmailIdentity',
    sValidator('param', z.object({ EmailIdentity: z.string().min(1) })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/email/identities/:EmailIdentity',
    sValidator('param', z.object({ EmailIdentity: z.string().min(1) })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/templates/:TemplateName',
    sValidator(
      'param',
      z.object({
        TemplateName: z
          .string()
          .min(1)
          .meta({
            description:
              'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/templates/:TemplateName',
    sValidator(
      'param',
      z.object({
        TemplateName: z
          .string()
          .min(1)
          .meta({
            description:
              'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        TemplateContent: z
          .object({
            Subject: z
              .intersection(
                EmailTemplateSubjectSchema,
                z.any().meta({ description: 'The subject line of the email.' }),
              )
              .exactOptional(),
            Text: z
              .intersection(
                EmailTemplateTextSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The email body that will be visible to recipients whose email clients do not display HTML.',
                  }),
              )
              .exactOptional(),
            Html: z
              .intersection(
                EmailTemplateHtmlSchema,
                z.any().meta({ description: 'The HTML body of the email.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The content of the email, composed of a subject line, an HTML part, and a text-only part.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/email/templates/:TemplateName',
    sValidator(
      'param',
      z.object({
        TemplateName: z
          .string()
          .min(1)
          .meta({
            description:
              'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/suppression/addresses/:EmailAddress',
    sValidator('param', z.object({ EmailAddress: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/email/suppression/addresses/:EmailAddress',
    sValidator('param', z.object({ EmailAddress: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/account',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/deliverability-dashboard/blacklist-report#BlacklistItemNames',
    sValidator(
      'query',
      z.object({
        BlacklistItemNames: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(BlacklistItemNameSchema),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/dedicated-ips/:IP',
    sValidator('param', z.object({ IP: z.string().meta({ description: 'An IPv4 address.' }) })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/dedicated-ips',
    sValidator(
      'query',
      z.object({
        PoolName: z
          .string()
          .meta({ description: 'The name of a dedicated IP pool.' })
          .exactOptional(),
        NextToken: z.string().exactOptional(),
        PageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/deliverability-dashboard',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/deliverability-dashboard',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        DashboardEnabled: z
          .boolean()
          .meta({
            description:
              'Specifies whether to enable the Deliverability dashboard. To enable the dashboard, set this value to <code>true</code>.',
          }),
        SubscribedDomains: z
          .array(DomainDeliverabilityTrackingOptionSchema)
          .meta({
            description:
              'An object that contains information about the Deliverability dashboard subscription for a verified domain that you use to send email and currently has an active Deliverability dashboard subscription. If a Deliverability dashboard subscription is active for a domain, you gain access to reputation, inbox placement, and other metrics for the domain.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/deliverability-dashboard/test-reports/:ReportId',
    sValidator(
      'param',
      z.object({
        ReportId: z
          .string()
          .meta({
            description: 'A unique string that identifies a Deliverability dashboard report.',
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/deliverability-dashboard/campaigns/:CampaignId',
    sValidator('param', z.object({ CampaignId: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/deliverability-dashboard/statistics-report/:Domain#StartDate&EndDate',
    sValidator('param', z.object({ Domain: z.string().min(1) })),
    sValidator(
      'query',
      z.object({
        StartDate: z.iso.datetime({ offset: true }),
        EndDate: z.iso.datetime({ offset: true }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/identities/:EmailIdentity/policies',
    sValidator('param', z.object({ EmailIdentity: z.string().min(1) })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/import-jobs/:JobId',
    sValidator(
      'param',
      z.object({
        JobId: z
          .string()
          .min(1)
          .meta({ description: 'A string that represents the import job ID.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/deliverability-dashboard/test-reports',
    sValidator(
      'query',
      z.object({
        NextToken: z.string().exactOptional(),
        PageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/deliverability-dashboard/domains/:SubscribedDomain/campaigns#StartDate&EndDate',
    sValidator('param', z.object({ SubscribedDomain: z.string() })),
    sValidator(
      'query',
      z.object({
        StartDate: z.iso.datetime({ offset: true }),
        EndDate: z.iso.datetime({ offset: true }),
        NextToken: z.string().exactOptional(),
        PageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/email/vdm/recommendations',
    sValidator(
      'query',
      z.object({ PageSize: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Filter: z
          .record(z.string(), ListRecommendationFilterValueSchema)
          .meta({
            description:
              'An object that contains mapping between <code>ListRecommendationsFilterKey</code> and <code>ListRecommendationFilterValue</code> to filter by.',
          })
          .exactOptional(),
        NextToken: z
          .string()
          .meta({
            description:
              'A token returned from a previous call to <code>ListRecommendations</code> to indicate the position in the list of recommendations.',
          })
          .exactOptional(),
        PageSize: z
          .int()
          .meta({
            description:
              '<p>The number of results to show in a single call to <code>ListRecommendations</code>. If the number of results is larger than the number you specified in this parameter, then the response includes a <code>NextToken</code> element, which you can use to obtain additional results.</p> <p>The value you specify has to be at least 1, and can be no more than 100.</p>',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/suppression/addresses',
    sValidator(
      'query',
      z.object({
        Reason: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SuppressionListReasonSchema),
          )
          .exactOptional(),
        StartDate: z.iso.datetime({ offset: true }).exactOptional(),
        EndDate: z.iso.datetime({ offset: true }).exactOptional(),
        NextToken: z.string().exactOptional(),
        PageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/suppression/addresses',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        EmailAddress: z
          .string()
          .meta({
            description:
              'The email address that should be added to the suppression list for your account.',
          }),
        Reason: z
          .enum(['BOUNCE', 'COMPLAINT'])
          .meta({
            description:
              '<p>The reason that the address was added to the suppression list for your account. The value can be one of the following:</p> <ul> <li> <p> <code>COMPLAINT</code> – Amazon SES added an email address to the suppression list for your account because a message sent to that address results in a complaint.</p> </li> <li> <p> <code>BOUNCE</code> – Amazon SES added an email address to the suppression list for your account because a message sent to that address results in a hard bounce.</p> </li> </ul>',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/tags#ResourceArn',
    sValidator('query', z.object({ ResourceArn: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/account/dedicated-ips/warmup',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        AutoWarmupEnabled: z
          .boolean()
          .meta({
            description:
              'Enables or disables the automatic warm-up feature for dedicated IP addresses that are associated with your Amazon SES account in the current Amazon Web Services Region. Set to <code>true</code> to enable the automatic warm-up feature, or set to <code>false</code> to disable it.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/email/account/details',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        MailType: z
          .enum(['MARKETING', 'TRANSACTIONAL'])
          .meta({ description: 'The type of email your account will send.' }),
        WebsiteURL: z
          .string()
          .regex(/^(([^:\/?#]+):)?(\/\/([^\/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?/)
          .min(1)
          .max(1000)
          .meta({
            description:
              'The URL of your website. This information helps us better understand the type of content that you plan to send.',
          }),
        ContactLanguage: z
          .enum(['EN', 'JA'])
          .meta({ description: 'The language you would prefer to be contacted with.' })
          .exactOptional(),
        UseCaseDescription: z
          .string()
          .min(1)
          .max(5000)
          .meta({ description: 'A description of the types of email that you plan to send.' }),
        AdditionalContactEmailAddresses: z
          .array(AdditionalContactEmailAddressSchema)
          .min(1)
          .max(4)
          .meta({
            description:
              'Additional email addresses that you would like to be notified regarding Amazon SES matters.',
          })
          .exactOptional(),
        ProductionAccessEnabled: z
          .boolean()
          .meta({
            description:
              '<p>Indicates whether or not your account should have production access in the current Amazon Web Services Region.</p> <p>If the value is <code>false</code>, then your account is in the <i>sandbox</i>. When your account is in the sandbox, you can only send email to verified identities. Additionally, the maximum number of emails you can send in a 24-hour period (your sending quota) is 200, and the maximum number of emails you can send per second (your maximum sending rate) is 1.</p> <p>If the value is <code>true</code>, then your account has production access. When your account has production access, you can send email to any address. The sending quota and maximum sending rate for your account vary based on your specific use case.</p>',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/account/sending',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        SendingEnabled: z
          .boolean()
          .meta({
            description:
              "<p>Enables or disables your account's ability to send email. Set to <code>true</code> to enable email sending, or set to <code>false</code> to disable email sending.</p> <note> <p>If Amazon Web Services paused your account's ability to send email, you can't use this operation to resume your account's ability to send email.</p> </note>",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/account/suppression',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        SuppressedReasons: z
          .array(SuppressionListReasonSchema)
          .meta({
            description:
              '<p>A list that contains the reasons that email addresses will be automatically added to the suppression list for your account. This list can contain any or all of the following:</p> <ul> <li> <p> <code>COMPLAINT</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a complaint.</p> </li> <li> <p> <code>BOUNCE</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a hard bounce.</p> </li> </ul>',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/account/vdm',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        VdmAttributes: z
          .object({
            VdmEnabled: z
              .intersection(
                FeatureStatusSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Specifies the status of your VDM configuration. Can be one of the following:</p> <ul> <li> <p> <code>ENABLED</code> – Amazon SES enables VDM for your account.</p> </li> <li> <p> <code>DISABLED</code> – Amazon SES disables VDM for your account.</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
            DashboardAttributes: z
              .intersection(
                DashboardAttributesSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies additional settings for your VDM configuration as applicable to the Dashboard.',
                  }),
              )
              .exactOptional(),
            GuardianAttributes: z
              .intersection(
                GuardianAttributesSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies additional settings for your VDM configuration as applicable to the Guardian.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The VDM attributes that apply to your Amazon SES account.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/configuration-sets/:ConfigurationSetName/delivery-options',
    sValidator(
      'param',
      z.object({
        ConfigurationSetName: z
          .string()
          .meta({
            description:
              '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        TlsPolicy: z
          .enum(['REQUIRE', 'OPTIONAL'])
          .meta({
            description:
              "Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS). If the value is <code>Require</code>, messages are only delivered if a TLS connection can be established. If the value is <code>Optional</code>, messages can be delivered in plain text if a TLS connection can't be established.",
          })
          .exactOptional(),
        SendingPoolName: z
          .string()
          .meta({
            description:
              'The name of the dedicated IP pool to associate with the configuration set.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/configuration-sets/:ConfigurationSetName/reputation-options',
    sValidator(
      'param',
      z.object({
        ConfigurationSetName: z
          .string()
          .meta({
            description:
              '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        ReputationMetricsEnabled: z
          .boolean()
          .meta({
            description:
              'If <code>true</code>, tracking of reputation metrics is enabled for the configuration set. If <code>false</code>, tracking of reputation metrics is disabled for the configuration set.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/configuration-sets/:ConfigurationSetName/sending',
    sValidator(
      'param',
      z.object({
        ConfigurationSetName: z
          .string()
          .meta({
            description:
              '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        SendingEnabled: z
          .boolean()
          .meta({
            description:
              'If <code>true</code>, email sending is enabled for the configuration set. If <code>false</code>, email sending is disabled for the configuration set.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/configuration-sets/:ConfigurationSetName/suppression-options',
    sValidator(
      'param',
      z.object({
        ConfigurationSetName: z
          .string()
          .meta({
            description:
              '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        SuppressedReasons: z
          .array(SuppressionListReasonSchema)
          .meta({
            description:
              '<p>A list that contains the reasons that email addresses are automatically added to the suppression list for your account. This list can contain any or all of the following:</p> <ul> <li> <p> <code>COMPLAINT</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a complaint.</p> </li> <li> <p> <code>BOUNCE</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a hard bounce.</p> </li> </ul>',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/configuration-sets/:ConfigurationSetName/tracking-options',
    sValidator(
      'param',
      z.object({
        ConfigurationSetName: z
          .string()
          .meta({
            description:
              '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        CustomRedirectDomain: z
          .string()
          .meta({ description: 'The domain to use for tracking open and click events.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/configuration-sets/:ConfigurationSetName/vdm-options',
    sValidator(
      'param',
      z.object({
        ConfigurationSetName: z
          .string()
          .meta({
            description:
              '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        VdmOptions: z
          .object({
            DashboardOptions: z
              .intersection(
                DashboardOptionsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies additional settings for your VDM configuration as applicable to the Dashboard.',
                  }),
              )
              .exactOptional(),
            GuardianOptions: z
              .intersection(
                GuardianOptionsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies additional settings for your VDM configuration as applicable to the Guardian.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'An object that defines the VDM settings that apply to emails that you send using the configuration set.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/dedicated-ips/:IP/pool',
    sValidator('param', z.object({ IP: z.string().meta({ description: 'An IPv4 address.' }) })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        DestinationPoolName: z.string().meta({ description: 'The name of a dedicated IP pool.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/dedicated-ip-pools/:PoolName/scaling',
    sValidator(
      'param',
      z.object({ PoolName: z.string().meta({ description: 'The name of a dedicated IP pool.' }) }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        ScalingMode: z
          .enum(['STANDARD', 'MANAGED'])
          .meta({
            description:
              '<p>The scaling mode to apply to the dedicated IP pool.</p> <note> <p>Changing the scaling mode from <code>MANAGED</code> to <code>STANDARD</code> is not supported.</p> </note>',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/dedicated-ips/:IP/warmup',
    sValidator('param', z.object({ IP: z.string().meta({ description: 'An IPv4 address.' }) })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        WarmupPercentage: z
          .int()
          .meta({
            description:
              'The warm-up percentage that you want to associate with the dedicated IP address.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/identities/:EmailIdentity/configuration-set',
    sValidator('param', z.object({ EmailIdentity: z.string().min(1) })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        ConfigurationSetName: z
          .string()
          .meta({
            description:
              '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/identities/:EmailIdentity/dkim',
    sValidator('param', z.object({ EmailIdentity: z.string().min(1) })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        SigningEnabled: z
          .boolean()
          .meta({
            description:
              '<p>Sets the DKIM signing configuration for the identity.</p> <p>When you set this value <code>true</code>, then the messages that are sent from the identity are signed using DKIM. If you set this value to <code>false</code>, your messages are sent without DKIM signing.</p>',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/identities/:EmailIdentity/feedback',
    sValidator('param', z.object({ EmailIdentity: z.string().min(1) })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        EmailForwardingEnabled: z
          .boolean()
          .meta({
            description:
              "<p>Sets the feedback forwarding configuration for the identity.</p> <p>If the value is <code>true</code>, you receive email notifications when bounce or complaint events occur. These notifications are sent to the address that you specified in the <code>Return-Path</code> header of the original email.</p> <p>You're required to have a method of tracking bounces and complaints. If you haven't set up another mechanism for receiving bounce or complaint notifications (for example, by setting up an event destination), you receive an email notification when these events occur (even if this setting is disabled).</p>",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/identities/:EmailIdentity/mail-from',
    sValidator('param', z.object({ EmailIdentity: z.string().min(1) })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        MailFromDomain: z
          .string()
          .meta({ description: 'The domain to use as a MAIL FROM domain.' })
          .exactOptional(),
        BehaviorOnMxFailure: z
          .enum(['USE_DEFAULT_VALUE', 'REJECT_MESSAGE'])
          .meta({
            description:
              "<p>The action to take if the required MX record can't be found when you send an email. When you set this value to <code>UseDefaultValue</code>, the mail is sent using <i>amazonses.com</i> as the MAIL FROM domain. When you set this value to <code>RejectMessage</code>, the Amazon SES API v2 returns a <code>MailFromDomainNotVerified</code> error, and doesn't attempt to deliver the email.</p> <p>These behaviors are taken when the custom MAIL FROM domain configuration is in the <code>Pending</code>, <code>Failed</code>, and <code>TemporaryFailure</code> states.</p>",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/email/outbound-bulk-emails',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        FromEmailAddress: z
          .string()
          .meta({
            description:
              'The email address to use as the "From" address for the email. The address that you specify has to be verified.',
          })
          .exactOptional(),
        FromEmailAddressIdentityArn: z
          .string()
          .meta({
            description:
              '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>FromEmailAddress</code> parameter.</p> <p>For example, if the owner of example.com (which has ARN arn:aws:ses:us-east-1:123456789012:identity/example.com) attaches a policy to it that authorizes you to use sender@example.com, then you would specify the <code>FromEmailAddressIdentityArn</code> to be arn:aws:ses:us-east-1:123456789012:identity/example.com, and the <code>FromEmailAddress</code> to be sender@example.com.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
          })
          .exactOptional(),
        ReplyToAddresses: z
          .array(EmailAddressSchema)
          .meta({
            description:
              'The "Reply-to" email addresses for the message. When the recipient replies to the message, each Reply-to address receives the reply.',
          })
          .exactOptional(),
        FeedbackForwardingEmailAddress: z
          .string()
          .meta({
            description:
              'The address that you want bounce and complaint notifications to be sent to.',
          })
          .exactOptional(),
        FeedbackForwardingEmailAddressIdentityArn: z
          .string()
          .meta({
            description:
              '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>FeedbackForwardingEmailAddress</code> parameter.</p> <p>For example, if the owner of example.com (which has ARN arn:aws:ses:us-east-1:123456789012:identity/example.com) attaches a policy to it that authorizes you to use feedback@example.com, then you would specify the <code>FeedbackForwardingEmailAddressIdentityArn</code> to be arn:aws:ses:us-east-1:123456789012:identity/example.com, and the <code>FeedbackForwardingEmailAddress</code> to be feedback@example.com.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
          })
          .exactOptional(),
        DefaultEmailTags: z
          .array(MessageTagSchema)
          .meta({ description: 'A list of message tags.' })
          .exactOptional(),
        DefaultContent: z
          .object({
            Template: z
              .intersection(
                TemplateSchema,
                z.any().meta({ description: 'The template to use for the bulk email message.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'An object that contains the body of the message. You can specify a template message.',
          }),
        BulkEmailEntries: z
          .array(BulkEmailEntrySchema)
          .meta({ description: 'A list of <code>BulkEmailEntry</code> objects.' }),
        ConfigurationSetName: z
          .string()
          .meta({
            description:
              '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/email/outbound-custom-verification-emails',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        EmailAddress: z.string().meta({ description: 'The email address to verify.' }),
        TemplateName: z
          .string()
          .min(1)
          .meta({
            description:
              'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
          }),
        ConfigurationSetName: z
          .string()
          .meta({
            description:
              '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/email/outbound-emails',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        FromEmailAddress: z
          .string()
          .meta({
            description:
              'The email address to use as the "From" address for the email. The address that you specify has to be verified. ',
          })
          .exactOptional(),
        FromEmailAddressIdentityArn: z
          .string()
          .meta({
            description:
              '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>FromEmailAddress</code> parameter.</p> <p>For example, if the owner of example.com (which has ARN arn:aws:ses:us-east-1:123456789012:identity/example.com) attaches a policy to it that authorizes you to use sender@example.com, then you would specify the <code>FromEmailAddressIdentityArn</code> to be arn:aws:ses:us-east-1:123456789012:identity/example.com, and the <code>FromEmailAddress</code> to be sender@example.com.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p> <p>For Raw emails, the <code>FromEmailAddressIdentityArn</code> value overrides the X-SES-SOURCE-ARN and X-SES-FROM-ARN headers specified in raw email message content.</p>',
          })
          .exactOptional(),
        Destination: z
          .object({
            ToAddresses: z
              .intersection(
                EmailAddressListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'An array that contains the email addresses of the "To" recipients for the email.',
                  }),
              )
              .exactOptional(),
            CcAddresses: z
              .intersection(
                EmailAddressListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'An array that contains the email addresses of the "CC" (carbon copy) recipients for the email.',
                  }),
              )
              .exactOptional(),
            BccAddresses: z
              .intersection(
                EmailAddressListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'An array that contains the email addresses of the "BCC" (blind carbon copy) recipients for the email.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>An object that describes the recipients for an email.</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in <a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the <i>local part</i> of a destination email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the <i>domain part</i> of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>.</p> </note>',
          })
          .exactOptional(),
        ReplyToAddresses: z
          .array(EmailAddressSchema)
          .meta({
            description:
              'The "Reply-to" email addresses for the message. When the recipient replies to the message, each Reply-to address receives the reply.',
          })
          .exactOptional(),
        FeedbackForwardingEmailAddress: z
          .string()
          .meta({
            description:
              'The address that you want bounce and complaint notifications to be sent to.',
          })
          .exactOptional(),
        FeedbackForwardingEmailAddressIdentityArn: z
          .string()
          .meta({
            description:
              '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>FeedbackForwardingEmailAddress</code> parameter.</p> <p>For example, if the owner of example.com (which has ARN arn:aws:ses:us-east-1:123456789012:identity/example.com) attaches a policy to it that authorizes you to use feedback@example.com, then you would specify the <code>FeedbackForwardingEmailAddressIdentityArn</code> to be arn:aws:ses:us-east-1:123456789012:identity/example.com, and the <code>FeedbackForwardingEmailAddress</code> to be feedback@example.com.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
          })
          .exactOptional(),
        Content: z
          .object({
            Simple: z
              .intersection(
                MessageSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The simple email message. The message consists of a subject and a message body.',
                  }),
              )
              .exactOptional(),
            Raw: z
              .intersection(
                RawMessageSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The raw email message. The message has to meet the following criteria:</p> <ul> <li> <p>The message has to contain a header and a body, separated by one blank line.</p> </li> <li> <p>All of the required header fields must be present in the message.</p> </li> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>If you include attachments, they must be in a file format that the Amazon SES API v2 supports. </p> </li> <li> <p>The entire message must be Base64 encoded.</p> </li> <li> <p>If any of the MIME parts in your message contain content that is outside of the 7-bit ASCII character range, you should encode that content to ensure that recipients\' email clients render the message properly.</p> </li> <li> <p>The length of any single line of text in the message can\'t exceed 1,000 characters. This restriction is defined in <a href="https://tools.ietf.org/html/rfc5321">RFC 5321</a>.</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
            Template: z
              .intersection(
                TemplateSchema,
                z.any().meta({ description: 'The template to use for the email message.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'An object that defines the entire content of the email, including the message headers and the body content. You can create a simple email message, in which you specify the subject and the text and HTML versions of the message body. You can also create raw messages, in which you specify a complete MIME-formatted message. Raw messages can include attachments and custom headers.',
          }),
        EmailTags: z
          .array(MessageTagSchema)
          .meta({ description: 'A list of message tags.' })
          .exactOptional(),
        ConfigurationSetName: z
          .string()
          .meta({
            description:
              '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
          })
          .exactOptional(),
        ListManagementOptions: z
          .object({
            ContactListName: z
              .intersection(
                ContactListNameSchema,
                z.any().meta({ description: 'The name of the contact list.' }),
              )
              .exactOptional(),
            TopicName: z
              .intersection(
                TopicNameSchema,
                z.any().meta({ description: 'The name of the topic.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'An object used to specify a list or topic to which an email belongs, which will be used when a contact chooses to unsubscribe.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/email/tags',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        ResourceArn: z
          .string()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the resource that you want to add one or more tags to.',
          }),
        Tags: z
          .array(TagSchema)
          .meta({
            description:
              'A list of the tags that you want to add to the resource. A tag consists of a required tag key (<code>Key</code>) and an associated tag value (<code>Value</code>). The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/email/templates/:TemplateName/render',
    sValidator(
      'param',
      z.object({
        TemplateName: z
          .string()
          .min(1)
          .meta({
            description:
              'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        TemplateData: z
          .string()
          .max(262144)
          .meta({
            description:
              'An object that defines the values to use for message variables in the template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the value to use for that variable.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/email/tags#ResourceArn&TagKeys',
    sValidator(
      'query',
      z.object({
        ResourceArn: z.string(),
        TagKeys: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TagKeySchema),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
