import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(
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
    ),
    sValidator(
      'json',
      v.object({
        Queries: v.pipe(
          v.pipe(v.array(BatchGetMetricDataQuerySchema), v.minLength(1), v.maxLength(10)),
          v.description('A list of queries for metrics to be retrieved.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/configuration-sets',
    sValidator(
      'query',
      v.partial(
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
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/email/configuration-sets',
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.object({
        ConfigurationSetName: v.pipe(
          v.string(),
          v.description(
            '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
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
                    v.description('The domain to use for tracking open and click events.'),
                  ),
                ]),
              }),
            ),
            v.description(
              "<p>An object that defines the tracking options for a configuration set. When you use the Amazon SES API v2 to send an email, it contains an invisible image that's used to track when recipients open your email. If your email contains links, those links are changed slightly in order to track when recipients click them.</p> <p>These images and links include references to a domain operated by Amazon Web Services. You can optionally configure the Amazon SES to use a domain that you operate for these images and links.</p>",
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
                      'The name of the dedicated IP pool to associate with the configuration set.',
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
              'Enable or disable collection of reputation metrics for emails that you send using this configuration set in the current Amazon Web Services Region. ',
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
              'Used to enable or disable email sending for messages that use this configuration set in the current Amazon Web Services Region.',
            ),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.array(TagSchema),
            v.description(
              'An array of objects that define the tags (keys and values) to associate with the configuration set.',
            ),
          ),
        ),
        SuppressionOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                SuppressedReasons: v.intersect([
                  SuppressionListReasonsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>A list that contains the reasons that email addresses are automatically added to the suppression list for your account. This list can contain any or all of the following:</p> <ul> <li> <p> <code>COMPLAINT</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a complaint.</p> </li> <li> <p> <code>BOUNCE</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a hard bounce.</p> </li> </ul>',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'An object that contains information about the suppression list preferences for your account.',
            ),
          ),
        ),
        VdmOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DashboardOptions: v.intersect([
                  DashboardOptionsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specifies additional settings for your VDM configuration as applicable to the Dashboard.',
                    ),
                  ),
                ]),
                GuardianOptions: v.intersect([
                  GuardianOptionsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specifies additional settings for your VDM configuration as applicable to the Guardian.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'An object that defines the VDM settings that apply to emails that you send using the configuration set.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/configuration-sets/:ConfigurationSetName/event-destinations',
    sValidator(
      'param',
      v.object({
        ConfigurationSetName: v.pipe(
          v.string(),
          v.description(
            '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/email/configuration-sets/:ConfigurationSetName/event-destinations',
    sValidator(
      'param',
      v.object({
        ConfigurationSetName: v.pipe(
          v.string(),
          v.description(
            '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.object({
        EventDestinationName: v.pipe(
          v.string(),
          v.description(
            '<p>The name of an event destination.</p> <p> <i>Events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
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
                    'An array that specifies which events the Amazon SES API v2 should send to the destinations in this <code>EventDestinationDefinition</code>.',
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
                    'An object that defines an Amazon Pinpoint project destination for email events. You can send email event data to a Amazon Pinpoint project to view metrics using the Transactional Messaging dashboards that are built in to Amazon Pinpoint. For more information, see <a href="https://docs.aws.amazon.com/pinpoint/latest/userguide/analytics-transactional-messages.html">Transactional Messaging Charts</a> in the <i>Amazon Pinpoint User Guide</i>.',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/contact-lists/:ContactListName/contacts',
    sValidator('param', v.object({ ContactListName: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          PageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          Filter: v.pipe(
            v.partial(
              v.object({
                FilteredStatus: v.intersect([
                  SubscriptionStatusSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The status by which you are filtering: <code>OPT_IN</code> or <code>OPT_OUT</code>.',
                    ),
                  ),
                ]),
                TopicFilter: v.intersect([
                  TopicFilterSchema,
                  v.pipe(
                    v.any(),
                    v.description('Used for filtering by a specific topic preference.'),
                  ),
                ]),
              }),
            ),
            v.description('A filter that can be applied to a list of contacts.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/email/contact-lists/:ContactListName/contacts',
    sValidator('param', v.object({ ContactListName: v.string() })),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.object({
        EmailAddress: v.pipe(v.string(), v.description("The contact's email address.")),
        TopicPreferences: v.optional(
          v.pipe(
            v.array(TopicPreferenceSchema),
            v.description(
              "The contact's preferences for being opted-in to or opted-out of topics.",
            ),
          ),
        ),
        UnsubscribeAll: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A boolean value status noting if the contact is unsubscribed from all contact list topics.',
            ),
          ),
        ),
        AttributesData: v.optional(
          v.pipe(v.string(), v.description('The attribute data attached to a contact.')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/contact-lists',
    sValidator(
      'query',
      v.partial(
        v.object({
          PageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/email/contact-lists',
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.object({
        ContactListName: v.pipe(v.string(), v.description('The name of the contact list.')),
        Topics: v.optional(
          v.pipe(
            v.array(TopicSchema),
            v.description(
              'An interest group, theme, or label within a list. A contact list can have multiple topics.',
            ),
          ),
        ),
        Description: v.optional(
          v.pipe(v.string(), v.description('A description of what the contact list is about.')),
        ),
        Tags: v.optional(
          v.pipe(v.array(TagSchema), v.description('The tags associated with a contact list.')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/custom-verification-email-templates',
    sValidator(
      'query',
      v.partial(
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
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/email/custom-verification-email-templates',
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.object({
        TemplateName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
          ),
        ),
        FromEmailAddress: v.pipe(
          v.string(),
          v.description('The email address that the custom verification email is sent from.'),
        ),
        TemplateSubject: v.pipe(v.string(), v.description('The subject line of the email.')),
        TemplateContent: v.pipe(
          v.string(),
          v.description('The content of the custom verification email template.'),
        ),
        SuccessRedirectionURL: v.pipe(
          v.string(),
          v.description(
            'The URL that the recipient of the verification email is sent to if his or her address is successfully verified.',
          ),
        ),
        FailureRedirectionURL: v.pipe(
          v.string(),
          v.description(
            'The URL that the recipient of the verification email is sent to if his or her address is not successfully verified.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/dedicated-ip-pools',
    sValidator(
      'query',
      v.partial(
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
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/email/dedicated-ip-pools',
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.object({
        PoolName: v.pipe(v.string(), v.description('The name of a dedicated IP pool.')),
        Tags: v.optional(
          v.pipe(
            v.array(TagSchema),
            v.description(
              'An object that defines the tags (keys and values) that you want to associate with the pool.',
            ),
          ),
        ),
        ScalingMode: v.optional(
          v.pipe(v.picklist(['STANDARD', 'MANAGED']), v.description('The type of scaling mode.')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/email/deliverability-dashboard/test',
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.object({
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
                    '<p>The raw email message. The message has to meet the following criteria:</p> <ul> <li> <p>The message has to contain a header and a body, separated by one blank line.</p> </li> <li> <p>All of the required header fields must be present in the message.</p> </li> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>If you include attachments, they must be in a file format that the Amazon SES API v2 supports. </p> </li> <li> <p>The entire message must be Base64 encoded.</p> </li> <li> <p>If any of the MIME parts in your message contain content that is outside of the 7-bit ASCII character range, you should encode that content to ensure that recipients\' email clients render the message properly.</p> </li> <li> <p>The length of any single line of text in the message can\'t exceed 1,000 characters. This restriction is defined in <a href="https://tools.ietf.org/html/rfc5321">RFC 5321</a>.</p> </li> </ul>',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/identities',
    sValidator(
      'query',
      v.partial(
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
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/email/identities',
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.object({
        EmailIdentity: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('The email address or domain to verify.'),
        ),
        Tags: v.optional(
          v.pipe(
            v.array(TagSchema),
            v.description(
              'An array of objects that define the tags (keys and values) to associate with the email identity.',
            ),
          ),
        ),
        DkimSigningAttributes: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DomainSigningSelector: v.intersect([
                  SelectorSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "[Bring Your Own DKIM] A string that's used to identify a public key in the DNS configuration for a domain.",
                    ),
                  ),
                ]),
                DomainSigningPrivateKey: v.intersect([
                  PrivateKeySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "<p>[Bring Your Own DKIM] A private key that's used to generate a DKIM signature.</p> <p>The private key must use 1024 or 2048-bit RSA encryption, and must be encoded using base64 encoding.</p>",
                    ),
                  ),
                ]),
                NextSigningKeyLength: v.intersect([
                  DkimSigningKeyLengthSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '[Easy DKIM] The key length of the future DKIM key pair to be generated. This can be changed at most once per day.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'An object that contains configuration for Bring Your Own DKIM (BYODKIM), or, for Easy DKIM',
            ),
          ),
        ),
        ConfigurationSetName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/identities/:EmailIdentity/policies/:PolicyName',
    sValidator(
      'param',
      v.object({
        EmailIdentity: v.pipe(v.string(), v.minCodePoints(1)),
        PolicyName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            '<p>The name of the policy.</p> <p>The policy name cannot exceed 64 characters and can only include alphanumeric characters, dashes, and underscores.</p>',
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.object({
        Policy: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            '<p>The text of the policy in JSON format. The policy cannot exceed 4 KB.</p> <p>For information about the syntax of sending authorization policies, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/email/identities/:EmailIdentity/policies/:PolicyName',
    sValidator(
      'param',
      v.object({
        EmailIdentity: v.pipe(v.string(), v.minCodePoints(1)),
        PolicyName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            '<p>The name of the policy.</p> <p>The policy name cannot exceed 64 characters and can only include alphanumeric characters, dashes, and underscores.</p>',
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.object({
        Policy: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            '<p>The text of the policy in JSON format. The policy cannot exceed 4 KB.</p> <p>For information about the syntax of sending authorization policies, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/email/identities/:EmailIdentity/policies/:PolicyName',
    sValidator(
      'param',
      v.object({
        EmailIdentity: v.pipe(v.string(), v.minCodePoints(1)),
        PolicyName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            '<p>The name of the policy.</p> <p>The policy name cannot exceed 64 characters and can only include alphanumeric characters, dashes, and underscores.</p>',
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/templates',
    sValidator(
      'query',
      v.partial(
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
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/email/templates',
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.object({
        TemplateName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
          ),
        ),
        TemplateContent: v.pipe(
          v.partial(
            v.object({
              Subject: v.intersect([
                EmailTemplateSubjectSchema,
                v.pipe(v.any(), v.description('The subject line of the email.')),
              ]),
              Text: v.intersect([
                EmailTemplateTextSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The email body that will be visible to recipients whose email clients do not display HTML.',
                  ),
                ),
              ]),
              Html: v.intersect([
                EmailTemplateHtmlSchema,
                v.pipe(v.any(), v.description('The HTML body of the email.')),
              ]),
            }),
          ),
          v.description(
            'The content of the email, composed of a subject line, an HTML part, and a text-only part.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/import-jobs',
    sValidator(
      'query',
      v.partial(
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
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          ImportDestinationType: v.pipe(
            v.picklist(['SUPPRESSION_LIST', 'CONTACT_LIST']),
            v.description(
              'The destination of the import job, which can be used to list import jobs that have a certain <code>ImportDestinationType</code>.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/email/import-jobs',
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.object({
        ImportDestination: v.pipe(
          v.partial(
            v.object({
              SuppressionListDestination: v.intersect([
                SuppressionListDestinationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'An object that contains the action of the import job towards suppression list.',
                  ),
                ),
              ]),
              ContactListDestination: v.intersect([
                ContactListDestinationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'An object that contains the action of the import job towards a contact list.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'An object that contains details about the resource destination the import job is going to target.',
          ),
        ),
        ImportDataSource: v.pipe(
          v.partial(
            v.object({
              S3Url: v.intersect([
                S3UrlSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'An Amazon S3 URL in the format s3://<i>&lt;bucket_name&gt;</i>/<i>&lt;object&gt;</i>.',
                  ),
                ),
              ]),
              DataFormat: v.intersect([
                DataFormatSchema,
                v.pipe(v.any(), v.description("The data format of the import job's data source.")),
              ]),
            }),
          ),
          v.description('An object that contains details about the data source of the import job.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/configuration-sets/:ConfigurationSetName',
    sValidator(
      'param',
      v.object({
        ConfigurationSetName: v.pipe(
          v.string(),
          v.description(
            '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/email/configuration-sets/:ConfigurationSetName',
    sValidator(
      'param',
      v.object({
        ConfigurationSetName: v.pipe(
          v.string(),
          v.description(
            '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/configuration-sets/:ConfigurationSetName/event-destinations/:EventDestinationName',
    sValidator(
      'param',
      v.object({
        ConfigurationSetName: v.pipe(
          v.string(),
          v.description(
            '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
          ),
        ),
        EventDestinationName: v.pipe(
          v.string(),
          v.description(
            '<p>The name of an event destination.</p> <p> <i>Events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.object({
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
                    'An array that specifies which events the Amazon SES API v2 should send to the destinations in this <code>EventDestinationDefinition</code>.',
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
                    'An object that defines an Amazon Pinpoint project destination for email events. You can send email event data to a Amazon Pinpoint project to view metrics using the Transactional Messaging dashboards that are built in to Amazon Pinpoint. For more information, see <a href="https://docs.aws.amazon.com/pinpoint/latest/userguide/analytics-transactional-messages.html">Transactional Messaging Charts</a> in the <i>Amazon Pinpoint User Guide</i>.',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/email/configuration-sets/:ConfigurationSetName/event-destinations/:EventDestinationName',
    sValidator(
      'param',
      v.object({
        ConfigurationSetName: v.pipe(
          v.string(),
          v.description(
            '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
          ),
        ),
        EventDestinationName: v.pipe(
          v.string(),
          v.description(
            '<p>The name of an event destination.</p> <p> <i>Events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/contact-lists/:ContactListName/contacts/:EmailAddress',
    sValidator('param', v.object({ ContactListName: v.string(), EmailAddress: v.string() })),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/contact-lists/:ContactListName/contacts/:EmailAddress',
    sValidator('param', v.object({ ContactListName: v.string(), EmailAddress: v.string() })),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          TopicPreferences: v.pipe(
            v.array(TopicPreferenceSchema),
            v.description(
              "The contact's preference for being opted-in to or opted-out of a topic.",
            ),
          ),
          UnsubscribeAll: v.pipe(
            v.boolean(),
            v.description(
              'A boolean value status noting if the contact is unsubscribed from all contact list topics.',
            ),
          ),
          AttributesData: v.pipe(
            v.string(),
            v.description('The attribute data attached to a contact.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/email/contact-lists/:ContactListName/contacts/:EmailAddress',
    sValidator('param', v.object({ ContactListName: v.string(), EmailAddress: v.string() })),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/contact-lists/:ContactListName',
    sValidator('param', v.object({ ContactListName: v.string() })),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/contact-lists/:ContactListName',
    sValidator('param', v.object({ ContactListName: v.string() })),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          Topics: v.pipe(
            v.array(TopicSchema),
            v.description(
              'An interest group, theme, or label within a list. A contact list can have multiple topics.',
            ),
          ),
          Description: v.pipe(
            v.string(),
            v.description('A description of what the contact list is about.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/email/contact-lists/:ContactListName',
    sValidator('param', v.object({ ContactListName: v.string() })),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/custom-verification-email-templates/:TemplateName',
    sValidator(
      'param',
      v.object({
        TemplateName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/custom-verification-email-templates/:TemplateName',
    sValidator(
      'param',
      v.object({
        TemplateName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.object({
        FromEmailAddress: v.pipe(
          v.string(),
          v.description('The email address that the custom verification email is sent from.'),
        ),
        TemplateSubject: v.pipe(v.string(), v.description('The subject line of the email.')),
        TemplateContent: v.pipe(
          v.string(),
          v.description('The content of the custom verification email template.'),
        ),
        SuccessRedirectionURL: v.pipe(
          v.string(),
          v.description(
            'The URL that the recipient of the verification email is sent to if his or her address is successfully verified.',
          ),
        ),
        FailureRedirectionURL: v.pipe(
          v.string(),
          v.description(
            'The URL that the recipient of the verification email is sent to if his or her address is not successfully verified.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/email/custom-verification-email-templates/:TemplateName',
    sValidator(
      'param',
      v.object({
        TemplateName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/dedicated-ip-pools/:PoolName',
    sValidator(
      'param',
      v.object({ PoolName: v.pipe(v.string(), v.description('The name of a dedicated IP pool.')) }),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/email/dedicated-ip-pools/:PoolName',
    sValidator(
      'param',
      v.object({ PoolName: v.pipe(v.string(), v.description('The name of a dedicated IP pool.')) }),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/identities/:EmailIdentity',
    sValidator('param', v.object({ EmailIdentity: v.pipe(v.string(), v.minCodePoints(1)) })),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/email/identities/:EmailIdentity',
    sValidator('param', v.object({ EmailIdentity: v.pipe(v.string(), v.minCodePoints(1)) })),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/templates/:TemplateName',
    sValidator(
      'param',
      v.object({
        TemplateName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/templates/:TemplateName',
    sValidator(
      'param',
      v.object({
        TemplateName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.object({
        TemplateContent: v.pipe(
          v.partial(
            v.object({
              Subject: v.intersect([
                EmailTemplateSubjectSchema,
                v.pipe(v.any(), v.description('The subject line of the email.')),
              ]),
              Text: v.intersect([
                EmailTemplateTextSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The email body that will be visible to recipients whose email clients do not display HTML.',
                  ),
                ),
              ]),
              Html: v.intersect([
                EmailTemplateHtmlSchema,
                v.pipe(v.any(), v.description('The HTML body of the email.')),
              ]),
            }),
          ),
          v.description(
            'The content of the email, composed of a subject line, an HTML part, and a text-only part.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/email/templates/:TemplateName',
    sValidator(
      'param',
      v.object({
        TemplateName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/suppression/addresses/:EmailAddress',
    sValidator('param', v.object({ EmailAddress: v.string() })),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/email/suppression/addresses/:EmailAddress',
    sValidator('param', v.object({ EmailAddress: v.string() })),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/account',
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/deliverability-dashboard/blacklist-report#BlacklistItemNames',
    sValidator(
      'query',
      v.object({
        BlacklistItemNames: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(BlacklistItemNameSchema),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/dedicated-ips/:IP',
    sValidator('param', v.object({ IP: v.pipe(v.string(), v.description('An IPv4 address.')) })),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/dedicated-ips',
    sValidator(
      'query',
      v.partial(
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
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/deliverability-dashboard',
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/deliverability-dashboard',
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.object({
        DashboardEnabled: v.pipe(
          v.boolean(),
          v.description(
            'Specifies whether to enable the Deliverability dashboard. To enable the dashboard, set this value to <code>true</code>.',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/deliverability-dashboard/test-reports/:ReportId',
    sValidator(
      'param',
      v.object({
        ReportId: v.pipe(
          v.string(),
          v.description('A unique string that identifies a Deliverability dashboard report.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/deliverability-dashboard/campaigns/:CampaignId',
    sValidator('param', v.object({ CampaignId: v.string() })),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/deliverability-dashboard/statistics-report/:Domain#StartDate&EndDate',
    sValidator('param', v.object({ Domain: v.pipe(v.string(), v.minCodePoints(1)) })),
    sValidator(
      'query',
      v.object({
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
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/identities/:EmailIdentity/policies',
    sValidator('param', v.object({ EmailIdentity: v.pipe(v.string(), v.minCodePoints(1)) })),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/import-jobs/:JobId',
    sValidator(
      'param',
      v.object({
        JobId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('A string that represents the import job ID.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/deliverability-dashboard/test-reports',
    sValidator(
      'query',
      v.partial(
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
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/deliverability-dashboard/domains/:SubscribedDomain/campaigns#StartDate&EndDate',
    sValidator('param', v.object({ SubscribedDomain: v.string() })),
    sValidator(
      'query',
      v.object({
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
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/email/vdm/recommendations',
    sValidator('query', v.partial(v.object({ PageSize: v.string(), NextToken: v.string() }))),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          Filter: v.pipe(
            v.record(v.string(), ListRecommendationFilterValueSchema),
            v.description(
              'An object that contains mapping between <code>ListRecommendationsFilterKey</code> and <code>ListRecommendationFilterValue</code> to filter by.',
            ),
          ),
          NextToken: v.pipe(
            v.string(),
            v.description(
              'A token returned from a previous call to <code>ListRecommendations</code> to indicate the position in the list of recommendations.',
            ),
          ),
          PageSize: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              '<p>The number of results to show in a single call to <code>ListRecommendations</code>. If the number of results is larger than the number you specified in this parameter, then the response includes a <code>NextToken</code> element, which you can use to obtain additional results.</p> <p>The value you specify has to be at least 1, and can be no more than 100.</p>',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/suppression/addresses',
    sValidator(
      'query',
      v.partial(
        v.object({
          Reason: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(SuppressionListReasonSchema),
          ),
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
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/suppression/addresses',
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.object({
        EmailAddress: v.pipe(
          v.string(),
          v.description(
            'The email address that should be added to the suppression list for your account.',
          ),
        ),
        Reason: v.pipe(
          v.picklist(['BOUNCE', 'COMPLAINT']),
          v.description(
            '<p>The reason that the address was added to the suppression list for your account. The value can be one of the following:</p> <ul> <li> <p> <code>COMPLAINT</code> – Amazon SES added an email address to the suppression list for your account because a message sent to that address results in a complaint.</p> </li> <li> <p> <code>BOUNCE</code> – Amazon SES added an email address to the suppression list for your account because a message sent to that address results in a hard bounce.</p> </li> </ul>',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/email/tags#ResourceArn',
    sValidator('query', v.object({ ResourceArn: v.string() })),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/account/dedicated-ips/warmup',
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          AutoWarmupEnabled: v.pipe(
            v.boolean(),
            v.description(
              'Enables or disables the automatic warm-up feature for dedicated IP addresses that are associated with your Amazon SES account in the current Amazon Web Services Region. Set to <code>true</code> to enable the automatic warm-up feature, or set to <code>false</code> to disable it.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/email/account/details',
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.object({
        MailType: v.pipe(
          v.picklist(['MARKETING', 'TRANSACTIONAL']),
          v.description('The type of email your account will send.'),
        ),
        WebsiteURL: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(([^:\/?#]+):)?(\/\/([^\/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?/),
            v.minCodePoints(1),
            v.maxCodePoints(1000),
          ),
          v.description(
            'The URL of your website. This information helps us better understand the type of content that you plan to send.',
          ),
        ),
        ContactLanguage: v.optional(
          v.pipe(
            v.picklist(['EN', 'JA']),
            v.description('The language you would prefer to be contacted with.'),
          ),
        ),
        UseCaseDescription: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(5000)),
          v.description('A description of the types of email that you plan to send.'),
        ),
        AdditionalContactEmailAddresses: v.optional(
          v.pipe(
            v.pipe(v.array(AdditionalContactEmailAddressSchema), v.minLength(1), v.maxLength(4)),
            v.description(
              'Additional email addresses that you would like to be notified regarding Amazon SES matters.',
            ),
          ),
        ),
        ProductionAccessEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              '<p>Indicates whether or not your account should have production access in the current Amazon Web Services Region.</p> <p>If the value is <code>false</code>, then your account is in the <i>sandbox</i>. When your account is in the sandbox, you can only send email to verified identities. Additionally, the maximum number of emails you can send in a 24-hour period (your sending quota) is 200, and the maximum number of emails you can send per second (your maximum sending rate) is 1.</p> <p>If the value is <code>true</code>, then your account has production access. When your account has production access, you can send email to any address. The sending quota and maximum sending rate for your account vary based on your specific use case.</p>',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/account/sending',
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          SendingEnabled: v.pipe(
            v.boolean(),
            v.description(
              "<p>Enables or disables your account's ability to send email. Set to <code>true</code> to enable email sending, or set to <code>false</code> to disable email sending.</p> <note> <p>If Amazon Web Services paused your account's ability to send email, you can't use this operation to resume your account's ability to send email.</p> </note>",
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/account/suppression',
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          SuppressedReasons: v.pipe(
            v.array(SuppressionListReasonSchema),
            v.description(
              '<p>A list that contains the reasons that email addresses will be automatically added to the suppression list for your account. This list can contain any or all of the following:</p> <ul> <li> <p> <code>COMPLAINT</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a complaint.</p> </li> <li> <p> <code>BOUNCE</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a hard bounce.</p> </li> </ul>',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/account/vdm',
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.object({
        VdmAttributes: v.pipe(
          v.partial(
            v.object({
              VdmEnabled: v.intersect([
                FeatureStatusSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Specifies the status of your VDM configuration. Can be one of the following:</p> <ul> <li> <p> <code>ENABLED</code> – Amazon SES enables VDM for your account.</p> </li> <li> <p> <code>DISABLED</code> – Amazon SES disables VDM for your account.</p> </li> </ul>',
                  ),
                ),
              ]),
              DashboardAttributes: v.intersect([
                DashboardAttributesSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Specifies additional settings for your VDM configuration as applicable to the Dashboard.',
                  ),
                ),
              ]),
              GuardianAttributes: v.intersect([
                GuardianAttributesSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Specifies additional settings for your VDM configuration as applicable to the Guardian.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The VDM attributes that apply to your Amazon SES account.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/configuration-sets/:ConfigurationSetName/delivery-options',
    sValidator(
      'param',
      v.object({
        ConfigurationSetName: v.pipe(
          v.string(),
          v.description(
            '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.partial(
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
              'The name of the dedicated IP pool to associate with the configuration set.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/configuration-sets/:ConfigurationSetName/reputation-options',
    sValidator(
      'param',
      v.object({
        ConfigurationSetName: v.pipe(
          v.string(),
          v.description(
            '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          ReputationMetricsEnabled: v.pipe(
            v.boolean(),
            v.description(
              'If <code>true</code>, tracking of reputation metrics is enabled for the configuration set. If <code>false</code>, tracking of reputation metrics is disabled for the configuration set.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/configuration-sets/:ConfigurationSetName/sending',
    sValidator(
      'param',
      v.object({
        ConfigurationSetName: v.pipe(
          v.string(),
          v.description(
            '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          SendingEnabled: v.pipe(
            v.boolean(),
            v.description(
              'If <code>true</code>, email sending is enabled for the configuration set. If <code>false</code>, email sending is disabled for the configuration set.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/configuration-sets/:ConfigurationSetName/suppression-options',
    sValidator(
      'param',
      v.object({
        ConfigurationSetName: v.pipe(
          v.string(),
          v.description(
            '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          SuppressedReasons: v.pipe(
            v.array(SuppressionListReasonSchema),
            v.description(
              '<p>A list that contains the reasons that email addresses are automatically added to the suppression list for your account. This list can contain any or all of the following:</p> <ul> <li> <p> <code>COMPLAINT</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a complaint.</p> </li> <li> <p> <code>BOUNCE</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a hard bounce.</p> </li> </ul>',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/configuration-sets/:ConfigurationSetName/tracking-options',
    sValidator(
      'param',
      v.object({
        ConfigurationSetName: v.pipe(
          v.string(),
          v.description(
            '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          CustomRedirectDomain: v.pipe(
            v.string(),
            v.description('The domain to use for tracking open and click events.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/configuration-sets/:ConfigurationSetName/vdm-options',
    sValidator(
      'param',
      v.object({
        ConfigurationSetName: v.pipe(
          v.string(),
          v.description(
            '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          VdmOptions: v.pipe(
            v.partial(
              v.object({
                DashboardOptions: v.intersect([
                  DashboardOptionsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specifies additional settings for your VDM configuration as applicable to the Dashboard.',
                    ),
                  ),
                ]),
                GuardianOptions: v.intersect([
                  GuardianOptionsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specifies additional settings for your VDM configuration as applicable to the Guardian.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'An object that defines the VDM settings that apply to emails that you send using the configuration set.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/dedicated-ips/:IP/pool',
    sValidator('param', v.object({ IP: v.pipe(v.string(), v.description('An IPv4 address.')) })),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.object({
        DestinationPoolName: v.pipe(v.string(), v.description('The name of a dedicated IP pool.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/dedicated-ip-pools/:PoolName/scaling',
    sValidator(
      'param',
      v.object({ PoolName: v.pipe(v.string(), v.description('The name of a dedicated IP pool.')) }),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.object({
        ScalingMode: v.pipe(
          v.picklist(['STANDARD', 'MANAGED']),
          v.description(
            '<p>The scaling mode to apply to the dedicated IP pool.</p> <note> <p>Changing the scaling mode from <code>MANAGED</code> to <code>STANDARD</code> is not supported.</p> </note>',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/dedicated-ips/:IP/warmup',
    sValidator('param', v.object({ IP: v.pipe(v.string(), v.description('An IPv4 address.')) })),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.object({
        WarmupPercentage: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The warm-up percentage that you want to associate with the dedicated IP address.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/identities/:EmailIdentity/configuration-set',
    sValidator('param', v.object({ EmailIdentity: v.pipe(v.string(), v.minCodePoints(1)) })),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          ConfigurationSetName: v.pipe(
            v.string(),
            v.description(
              '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/identities/:EmailIdentity/dkim',
    sValidator('param', v.object({ EmailIdentity: v.pipe(v.string(), v.minCodePoints(1)) })),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          SigningEnabled: v.pipe(
            v.boolean(),
            v.description(
              '<p>Sets the DKIM signing configuration for the identity.</p> <p>When you set this value <code>true</code>, then the messages that are sent from the identity are signed using DKIM. If you set this value to <code>false</code>, your messages are sent without DKIM signing.</p>',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/identities/:EmailIdentity/feedback',
    sValidator('param', v.object({ EmailIdentity: v.pipe(v.string(), v.minCodePoints(1)) })),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          EmailForwardingEnabled: v.pipe(
            v.boolean(),
            v.description(
              "<p>Sets the feedback forwarding configuration for the identity.</p> <p>If the value is <code>true</code>, you receive email notifications when bounce or complaint events occur. These notifications are sent to the address that you specified in the <code>Return-Path</code> header of the original email.</p> <p>You're required to have a method of tracking bounces and complaints. If you haven't set up another mechanism for receiving bounce or complaint notifications (for example, by setting up an event destination), you receive an email notification when these events occur (even if this setting is disabled).</p>",
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/email/identities/:EmailIdentity/mail-from',
    sValidator('param', v.object({ EmailIdentity: v.pipe(v.string(), v.minCodePoints(1)) })),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          MailFromDomain: v.pipe(
            v.string(),
            v.description('The domain to use as a MAIL FROM domain.'),
          ),
          BehaviorOnMxFailure: v.pipe(
            v.picklist(['USE_DEFAULT_VALUE', 'REJECT_MESSAGE']),
            v.description(
              "<p>The action to take if the required MX record can't be found when you send an email. When you set this value to <code>UseDefaultValue</code>, the mail is sent using <i>amazonses.com</i> as the MAIL FROM domain. When you set this value to <code>RejectMessage</code>, the Amazon SES API v2 returns a <code>MailFromDomainNotVerified</code> error, and doesn't attempt to deliver the email.</p> <p>These behaviors are taken when the custom MAIL FROM domain configuration is in the <code>Pending</code>, <code>Failed</code>, and <code>TemporaryFailure</code> states.</p>",
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/email/outbound-bulk-emails',
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.object({
        FromEmailAddress: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The email address to use as the "From" address for the email. The address that you specify has to be verified.',
            ),
          ),
        ),
        FromEmailAddressIdentityArn: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>FromEmailAddress</code> parameter.</p> <p>For example, if the owner of example.com (which has ARN arn:aws:ses:us-east-1:123456789012:identity/example.com) attaches a policy to it that authorizes you to use sender@example.com, then you would specify the <code>FromEmailAddressIdentityArn</code> to be arn:aws:ses:us-east-1:123456789012:identity/example.com, and the <code>FromEmailAddress</code> to be sender@example.com.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
            ),
          ),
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
              'The address that you want bounce and complaint notifications to be sent to.',
            ),
          ),
        ),
        FeedbackForwardingEmailAddressIdentityArn: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>FeedbackForwardingEmailAddress</code> parameter.</p> <p>For example, if the owner of example.com (which has ARN arn:aws:ses:us-east-1:123456789012:identity/example.com) attaches a policy to it that authorizes you to use feedback@example.com, then you would specify the <code>FeedbackForwardingEmailAddressIdentityArn</code> to be arn:aws:ses:us-east-1:123456789012:identity/example.com, and the <code>FeedbackForwardingEmailAddress</code> to be feedback@example.com.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
            ),
          ),
        ),
        DefaultEmailTags: v.optional(
          v.pipe(v.array(MessageTagSchema), v.description('A list of message tags.')),
        ),
        DefaultContent: v.pipe(
          v.partial(
            v.object({
              Template: v.intersect([
                TemplateSchema,
                v.pipe(v.any(), v.description('The template to use for the bulk email message.')),
              ]),
            }),
          ),
          v.description(
            'An object that contains the body of the message. You can specify a template message.',
          ),
        ),
        BulkEmailEntries: v.pipe(
          v.array(BulkEmailEntrySchema),
          v.description('A list of <code>BulkEmailEntry</code> objects.'),
        ),
        ConfigurationSetName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/email/outbound-custom-verification-emails',
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.object({
        EmailAddress: v.pipe(v.string(), v.description('The email address to verify.')),
        TemplateName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
          ),
        ),
        ConfigurationSetName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/email/outbound-emails',
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.object({
        FromEmailAddress: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The email address to use as the "From" address for the email. The address that you specify has to be verified. ',
            ),
          ),
        ),
        FromEmailAddressIdentityArn: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>FromEmailAddress</code> parameter.</p> <p>For example, if the owner of example.com (which has ARN arn:aws:ses:us-east-1:123456789012:identity/example.com) attaches a policy to it that authorizes you to use sender@example.com, then you would specify the <code>FromEmailAddressIdentityArn</code> to be arn:aws:ses:us-east-1:123456789012:identity/example.com, and the <code>FromEmailAddress</code> to be sender@example.com.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p> <p>For Raw emails, the <code>FromEmailAddressIdentityArn</code> value overrides the X-SES-SOURCE-ARN and X-SES-FROM-ARN headers specified in raw email message content.</p>',
            ),
          ),
        ),
        Destination: v.optional(
          v.pipe(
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
            v.description(
              '<p>An object that describes the recipients for an email.</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in <a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the <i>local part</i> of a destination email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the <i>domain part</i> of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>.</p> </note>',
            ),
          ),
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
              'The address that you want bounce and complaint notifications to be sent to.',
            ),
          ),
        ),
        FeedbackForwardingEmailAddressIdentityArn: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>FeedbackForwardingEmailAddress</code> parameter.</p> <p>For example, if the owner of example.com (which has ARN arn:aws:ses:us-east-1:123456789012:identity/example.com) attaches a policy to it that authorizes you to use feedback@example.com, then you would specify the <code>FeedbackForwardingEmailAddressIdentityArn</code> to be arn:aws:ses:us-east-1:123456789012:identity/example.com, and the <code>FeedbackForwardingEmailAddress</code> to be feedback@example.com.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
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
                    '<p>The raw email message. The message has to meet the following criteria:</p> <ul> <li> <p>The message has to contain a header and a body, separated by one blank line.</p> </li> <li> <p>All of the required header fields must be present in the message.</p> </li> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>If you include attachments, they must be in a file format that the Amazon SES API v2 supports. </p> </li> <li> <p>The entire message must be Base64 encoded.</p> </li> <li> <p>If any of the MIME parts in your message contain content that is outside of the 7-bit ASCII character range, you should encode that content to ensure that recipients\' email clients render the message properly.</p> </li> <li> <p>The length of any single line of text in the message can\'t exceed 1,000 characters. This restriction is defined in <a href="https://tools.ietf.org/html/rfc5321">RFC 5321</a>.</p> </li> </ul>',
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
              '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
            ),
          ),
        ),
        ListManagementOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                ContactListName: v.intersect([
                  ContactListNameSchema,
                  v.pipe(v.any(), v.description('The name of the contact list.')),
                ]),
                TopicName: v.intersect([
                  TopicNameSchema,
                  v.pipe(v.any(), v.description('The name of the topic.')),
                ]),
              }),
            ),
            v.description(
              'An object used to specify a list or topic to which an email belongs, which will be used when a contact chooses to unsubscribe.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/email/tags',
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/email/templates/:TemplateName/render',
    sValidator(
      'param',
      v.object({
        TemplateName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.object({
        TemplateData: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(262144)),
          v.description(
            'An object that defines the values to use for message variables in the template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the value to use for that variable.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/email/tags#ResourceArn&TagKeys',
    sValidator(
      'query',
      v.object({
        ResourceArn: v.string(),
        TagKeys: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TagKeySchema),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
