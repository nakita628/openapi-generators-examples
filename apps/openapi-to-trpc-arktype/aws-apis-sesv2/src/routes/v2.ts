import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AdditionalContactEmailAddressSchema,
  BatchGetMetricDataQuerySchema,
  BatchGetMetricDataResponseSchema,
  BlacklistItemNameSchema,
  BulkEmailEntrySchema,
  CloudWatchDestinationSchema,
  ContactListDestinationSchema,
  ContactListNameSchema,
  CreateConfigurationSetEventDestinationResponseSchema,
  CreateConfigurationSetResponseSchema,
  CreateContactListResponseSchema,
  CreateContactResponseSchema,
  CreateCustomVerificationEmailTemplateResponseSchema,
  CreateDedicatedIpPoolResponseSchema,
  CreateDeliverabilityTestReportResponseSchema,
  CreateEmailIdentityPolicyResponseSchema,
  CreateEmailIdentityResponseSchema,
  CreateEmailTemplateResponseSchema,
  CreateImportJobResponseSchema,
  CustomRedirectDomainSchema,
  DashboardAttributesSchema,
  DashboardOptionsSchema,
  DataFormatSchema,
  DeleteConfigurationSetEventDestinationResponseSchema,
  DeleteConfigurationSetResponseSchema,
  DeleteContactListResponseSchema,
  DeleteContactResponseSchema,
  DeleteCustomVerificationEmailTemplateResponseSchema,
  DeleteDedicatedIpPoolResponseSchema,
  DeleteEmailIdentityPolicyResponseSchema,
  DeleteEmailIdentityResponseSchema,
  DeleteEmailTemplateResponseSchema,
  DeleteSuppressedDestinationResponseSchema,
  DkimSigningKeyLengthSchema,
  DomainDeliverabilityTrackingOptionSchema,
  EmailAddressListSchema,
  EmailAddressSchema,
  EmailTemplateHtmlSchema,
  EmailTemplateSubjectSchema,
  EmailTemplateTextSchema,
  EnabledSchema,
  EventTypesSchema,
  FeatureStatusSchema,
  GetAccountResponseSchema,
  GetBlacklistReportsResponseSchema,
  GetConfigurationSetEventDestinationsResponseSchema,
  GetConfigurationSetResponseSchema,
  GetContactListResponseSchema,
  GetContactResponseSchema,
  GetCustomVerificationEmailTemplateResponseSchema,
  GetDedicatedIpPoolResponseSchema,
  GetDedicatedIpResponseSchema,
  GetDedicatedIpsResponseSchema,
  GetDeliverabilityDashboardOptionsResponseSchema,
  GetDeliverabilityTestReportResponseSchema,
  GetDomainDeliverabilityCampaignResponseSchema,
  GetDomainStatisticsReportResponseSchema,
  GetEmailIdentityPoliciesResponseSchema,
  GetEmailIdentityResponseSchema,
  GetEmailTemplateResponseSchema,
  GetImportJobResponseSchema,
  GetSuppressedDestinationResponseSchema,
  GuardianAttributesSchema,
  GuardianOptionsSchema,
  KinesisFirehoseDestinationSchema,
  LastFreshStartSchema,
  ListConfigurationSetsResponseSchema,
  ListContactListsResponseSchema,
  ListContactsResponseSchema,
  ListCustomVerificationEmailTemplatesResponseSchema,
  ListDedicatedIpPoolsResponseSchema,
  ListDeliverabilityTestReportsResponseSchema,
  ListDomainDeliverabilityCampaignsResponseSchema,
  ListEmailIdentitiesResponseSchema,
  ListEmailTemplatesResponseSchema,
  ListImportJobsResponseSchema,
  ListRecommendationFilterValueSchema,
  ListRecommendationsResponseSchema,
  ListSuppressedDestinationsResponseSchema,
  ListTagsForResourceResponseSchema,
  MessageSchema,
  MessageTagSchema,
  PinpointDestinationSchema,
  PoolNameSchema,
  PrivateKeySchema,
  PutAccountDedicatedIpWarmupAttributesResponseSchema,
  PutAccountDetailsResponseSchema,
  PutAccountSendingAttributesResponseSchema,
  PutAccountSuppressionAttributesResponseSchema,
  PutAccountVdmAttributesResponseSchema,
  PutConfigurationSetDeliveryOptionsResponseSchema,
  PutConfigurationSetReputationOptionsResponseSchema,
  PutConfigurationSetSendingOptionsResponseSchema,
  PutConfigurationSetSuppressionOptionsResponseSchema,
  PutConfigurationSetTrackingOptionsResponseSchema,
  PutConfigurationSetVdmOptionsResponseSchema,
  PutDedicatedIpInPoolResponseSchema,
  PutDedicatedIpPoolScalingAttributesResponseSchema,
  PutDedicatedIpWarmupAttributesResponseSchema,
  PutDeliverabilityDashboardOptionResponseSchema,
  PutEmailIdentityConfigurationSetAttributesResponseSchema,
  PutEmailIdentityDkimAttributesResponseSchema,
  PutEmailIdentityFeedbackAttributesResponseSchema,
  PutEmailIdentityMailFromAttributesResponseSchema,
  PutSuppressedDestinationResponseSchema,
  RawMessageSchema,
  S3UrlSchema,
  SelectorSchema,
  SendBulkEmailResponseSchema,
  SendCustomVerificationEmailResponseSchema,
  SendEmailResponseSchema,
  SnsDestinationSchema,
  SubscriptionStatusSchema,
  SuppressionListDestinationSchema,
  SuppressionListReasonSchema,
  SuppressionListReasonsSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagSchema,
  TemplateSchema,
  TestRenderEmailTemplateResponseSchema,
  TlsPolicySchema,
  TopicFilterSchema,
  TopicNameSchema,
  TopicPreferenceSchema,
  TopicSchema,
  UntagResourceResponseSchema,
  UpdateConfigurationSetEventDestinationResponseSchema,
  UpdateContactListResponseSchema,
  UpdateContactResponseSchema,
  UpdateCustomVerificationEmailTemplateResponseSchema,
  UpdateEmailIdentityPolicyResponseSchema,
  UpdateEmailTemplateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  postV2EmailMetricsBatch: t.procedure
    .input(
      type({
        Queries: type(type(BatchGetMetricDataQuerySchema).array())
          .and(type('1 <= unknown[] <= 10'))
          .describe('A list of queries for metrics to be retrieved.'),
      }),
    )
    .output(BatchGetMetricDataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmailConfigurationSets: t.procedure
    .input(type({ 'NextToken?': 'string', 'PageSize?': 'number.integer' }))
    .output(ListConfigurationSetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmailConfigurationSets: t.procedure
    .input(
      type({
        ConfigurationSetName: type('string').describe(
          '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        ),
        'TrackingOptions?': type({
          'CustomRedirectDomain?': type(CustomRedirectDomainSchema).and(
            type('unknown').describe('The domain to use for tracking open and click events.'),
          ),
        }).describe(
          "<p>An object that defines the tracking options for a configuration set. When you use the Amazon SES API v2 to send an email, it contains an invisible image that's used to track when recipients open your email. If your email contains links, those links are changed slightly in order to track when recipients click them.</p> <p>These images and links include references to a domain operated by Amazon Web Services. You can optionally configure the Amazon SES to use a domain that you operate for these images and links.</p>",
        ),
        'DeliveryOptions?': type({
          'TlsPolicy?': type(TlsPolicySchema).and(
            type('unknown').describe(
              "Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS). If the value is <code>Require</code>, messages are only delivered if a TLS connection can be established. If the value is <code>Optional</code>, messages can be delivered in plain text if a TLS connection can't be established.",
            ),
          ),
          'SendingPoolName?': type(PoolNameSchema).and(
            type('unknown').describe(
              'The name of the dedicated IP pool to associate with the configuration set.',
            ),
          ),
        }).describe('Used to associate a configuration set with a dedicated IP pool.'),
        'ReputationOptions?': type({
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
        }).describe(
          'Enable or disable collection of reputation metrics for emails that you send using this configuration set in the current Amazon Web Services Region. ',
        ),
        'SendingOptions?': type({
          'SendingEnabled?': type(EnabledSchema).and(
            type('unknown').describe(
              'If <code>true</code>, email sending is enabled for the configuration set. If <code>false</code>, email sending is disabled for the configuration set.',
            ),
          ),
        }).describe(
          'Used to enable or disable email sending for messages that use this configuration set in the current Amazon Web Services Region.',
        ),
        'Tags?': type(TagSchema)
          .array()
          .describe(
            'An array of objects that define the tags (keys and values) to associate with the configuration set.',
          ),
        'SuppressionOptions?': type({
          'SuppressedReasons?': type(SuppressionListReasonsSchema).and(
            type('unknown').describe(
              '<p>A list that contains the reasons that email addresses are automatically added to the suppression list for your account. This list can contain any or all of the following:</p> <ul> <li> <p> <code>COMPLAINT</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a complaint.</p> </li> <li> <p> <code>BOUNCE</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a hard bounce.</p> </li> </ul>',
            ),
          ),
        }).describe(
          'An object that contains information about the suppression list preferences for your account.',
        ),
        'VdmOptions?': type({
          'DashboardOptions?': type(DashboardOptionsSchema).and(
            type('unknown').describe(
              'Specifies additional settings for your VDM configuration as applicable to the Dashboard.',
            ),
          ),
          'GuardianOptions?': type(GuardianOptionsSchema).and(
            type('unknown').describe(
              'Specifies additional settings for your VDM configuration as applicable to the Guardian.',
            ),
          ),
        }).describe(
          'An object that defines the VDM settings that apply to emails that you send using the configuration set.',
        ),
      }),
    )
    .output(CreateConfigurationSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmailConfigurationSetsConfigurationSetNameEventDestinations: t.procedure
    .input(
      type({
        ConfigurationSetName: type('string').describe(
          '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        ),
      }),
    )
    .output(GetConfigurationSetEventDestinationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmailConfigurationSetsConfigurationSetNameEventDestinations: t.procedure
    .input(
      type({
        ConfigurationSetName: type('string').describe(
          '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        ),
        EventDestinationName: type('string').describe(
          '<p>The name of an event destination.</p> <p> <i>Events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
        ),
        EventDestination: type({
          'Enabled?': type(EnabledSchema).and(
            type('unknown').describe(
              "<p>If <code>true</code>, the event destination is enabled. When the event destination is enabled, the specified event types are sent to the destinations in this <code>EventDestinationDefinition</code>.</p> <p>If <code>false</code>, the event destination is disabled. When the event destination is disabled, events aren't sent to the specified destinations.</p>",
            ),
          ),
          'MatchingEventTypes?': type(EventTypesSchema).and(
            type('unknown').describe(
              'An array that specifies which events the Amazon SES API v2 should send to the destinations in this <code>EventDestinationDefinition</code>.',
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
              'An object that defines an Amazon Pinpoint project destination for email events. You can send email event data to a Amazon Pinpoint project to view metrics using the Transactional Messaging dashboards that are built in to Amazon Pinpoint. For more information, see <a href="https://docs.aws.amazon.com/pinpoint/latest/userguide/analytics-transactional-messages.html">Transactional Messaging Charts</a> in the <i>Amazon Pinpoint User Guide</i>.',
            ),
          ),
        }).describe(
          'An object that defines the event destination. Specifically, it defines which services receive events from emails sent using the configuration set that the event destination is associated with. Also defines the types of events that are sent to the event destination.',
        ),
      }),
    )
    .output(CreateConfigurationSetEventDestinationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmailContactListsContactListNameContacts: t.procedure
    .input(
      type({
        ContactListName: 'string',
        'PageSize?': 'number.integer',
        'NextToken?': 'string',
        'Filter?': type({
          'FilteredStatus?': type(SubscriptionStatusSchema).and(
            type('unknown').describe(
              'The status by which you are filtering: <code>OPT_IN</code> or <code>OPT_OUT</code>.',
            ),
          ),
          'TopicFilter?': type(TopicFilterSchema).and(
            type('unknown').describe('Used for filtering by a specific topic preference.'),
          ),
        }).describe('A filter that can be applied to a list of contacts.'),
      }),
    )
    .output(ListContactsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmailContactListsContactListNameContacts: t.procedure
    .input(
      type({
        ContactListName: 'string',
        EmailAddress: type('string').describe("The contact's email address."),
        'TopicPreferences?': type(TopicPreferenceSchema)
          .array()
          .describe("The contact's preferences for being opted-in to or opted-out of topics."),
        'UnsubscribeAll?': type('boolean').describe(
          'A boolean value status noting if the contact is unsubscribed from all contact list topics.',
        ),
        'AttributesData?': type('string').describe('The attribute data attached to a contact.'),
      }),
    )
    .output(CreateContactResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmailContactLists: t.procedure
    .input(type({ 'PageSize?': 'number.integer', 'NextToken?': 'string' }))
    .output(ListContactListsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmailContactLists: t.procedure
    .input(
      type({
        ContactListName: type('string').describe('The name of the contact list.'),
        'Topics?': type(TopicSchema)
          .array()
          .describe(
            'An interest group, theme, or label within a list. A contact list can have multiple topics.',
          ),
        'Description?': type('string').describe('A description of what the contact list is about.'),
        'Tags?': type(TagSchema).array().describe('The tags associated with a contact list.'),
      }),
    )
    .output(CreateContactListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmailCustomVerificationEmailTemplates: t.procedure
    .input(type({ 'NextToken?': 'string', 'PageSize?': 'number.integer' }))
    .output(ListCustomVerificationEmailTemplatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmailCustomVerificationEmailTemplates: t.procedure
    .input(
      type({
        TemplateName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
          ),
        FromEmailAddress: type('string').describe(
          'The email address that the custom verification email is sent from.',
        ),
        TemplateSubject: type('string').describe('The subject line of the email.'),
        TemplateContent: type('string').describe(
          'The content of the custom verification email template.',
        ),
        SuccessRedirectionURL: type('string').describe(
          'The URL that the recipient of the verification email is sent to if his or her address is successfully verified.',
        ),
        FailureRedirectionURL: type('string').describe(
          'The URL that the recipient of the verification email is sent to if his or her address is not successfully verified.',
        ),
      }),
    )
    .output(CreateCustomVerificationEmailTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmailDedicatedIpPools: t.procedure
    .input(type({ 'NextToken?': 'string', 'PageSize?': 'number.integer' }))
    .output(ListDedicatedIpPoolsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmailDedicatedIpPools: t.procedure
    .input(
      type({
        PoolName: type('string').describe('The name of a dedicated IP pool.'),
        'Tags?': type(TagSchema)
          .array()
          .describe(
            'An object that defines the tags (keys and values) that you want to associate with the pool.',
          ),
        'ScalingMode?': type("'STANDARD' | 'MANAGED'").describe('The type of scaling mode.'),
      }),
    )
    .output(CreateDedicatedIpPoolResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmailDeliverabilityDashboardTest: t.procedure
    .input(
      type({
        'ReportName?': type('string').describe(
          'A name that helps you identify a report generated by the Deliverability dashboard.',
        ),
        FromEmailAddress: type('string').describe(
          'The email address that the predictive inbox placement test email was sent from.',
        ),
        Content: type({
          'Simple?': type(MessageSchema).and(
            type('unknown').describe(
              'The simple email message. The message consists of a subject and a message body.',
            ),
          ),
          'Raw?': type(RawMessageSchema).and(
            type('unknown').describe(
              '<p>The raw email message. The message has to meet the following criteria:</p> <ul> <li> <p>The message has to contain a header and a body, separated by one blank line.</p> </li> <li> <p>All of the required header fields must be present in the message.</p> </li> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>If you include attachments, they must be in a file format that the Amazon SES API v2 supports. </p> </li> <li> <p>The entire message must be Base64 encoded.</p> </li> <li> <p>If any of the MIME parts in your message contain content that is outside of the 7-bit ASCII character range, you should encode that content to ensure that recipients\' email clients render the message properly.</p> </li> <li> <p>The length of any single line of text in the message can\'t exceed 1,000 characters. This restriction is defined in <a href="https://tools.ietf.org/html/rfc5321">RFC 5321</a>.</p> </li> </ul>',
            ),
          ),
          'Template?': type(TemplateSchema).and(
            type('unknown').describe('The template to use for the email message.'),
          ),
        }).describe(
          'An object that defines the entire content of the email, including the message headers and the body content. You can create a simple email message, in which you specify the subject and the text and HTML versions of the message body. You can also create raw messages, in which you specify a complete MIME-formatted message. Raw messages can include attachments and custom headers.',
        ),
        'Tags?': type(TagSchema)
          .array()
          .describe(
            'An array of objects that define the tags (keys and values) that you want to associate with the predictive inbox placement test.',
          ),
      }),
    )
    .output(CreateDeliverabilityTestReportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmailIdentities: t.procedure
    .input(type({ 'NextToken?': 'string', 'PageSize?': 'number.integer' }))
    .output(ListEmailIdentitiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmailIdentities: t.procedure
    .input(
      type({
        EmailIdentity: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The email address or domain to verify.'),
        'Tags?': type(TagSchema)
          .array()
          .describe(
            'An array of objects that define the tags (keys and values) to associate with the email identity.',
          ),
        'DkimSigningAttributes?': type({
          'DomainSigningSelector?': type(SelectorSchema).and(
            type('unknown').describe(
              "[Bring Your Own DKIM] A string that's used to identify a public key in the DNS configuration for a domain.",
            ),
          ),
          'DomainSigningPrivateKey?': type(PrivateKeySchema).and(
            type('unknown').describe(
              "<p>[Bring Your Own DKIM] A private key that's used to generate a DKIM signature.</p> <p>The private key must use 1024 or 2048-bit RSA encryption, and must be encoded using base64 encoding.</p>",
            ),
          ),
          'NextSigningKeyLength?': type(DkimSigningKeyLengthSchema).and(
            type('unknown').describe(
              '[Easy DKIM] The key length of the future DKIM key pair to be generated. This can be changed at most once per day.',
            ),
          ),
        }).describe(
          'An object that contains configuration for Bring Your Own DKIM (BYODKIM), or, for Easy DKIM',
        ),
        'ConfigurationSetName?': type('string').describe(
          '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        ),
      }),
    )
    .output(CreateEmailIdentityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2EmailIdentitiesEmailIdentityPoliciesPolicyName: t.procedure
    .input(
      type({
        EmailIdentity: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        PolicyName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            '<p>The name of the policy.</p> <p>The policy name cannot exceed 64 characters and can only include alphanumeric characters, dashes, and underscores.</p>',
          ),
        Policy: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            '<p>The text of the policy in JSON format. The policy cannot exceed 4 KB.</p> <p>For information about the syntax of sending authorization policies, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
          ),
      }),
    )
    .output(UpdateEmailIdentityPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmailIdentitiesEmailIdentityPoliciesPolicyName: t.procedure
    .input(
      type({
        EmailIdentity: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        PolicyName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            '<p>The name of the policy.</p> <p>The policy name cannot exceed 64 characters and can only include alphanumeric characters, dashes, and underscores.</p>',
          ),
        Policy: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            '<p>The text of the policy in JSON format. The policy cannot exceed 4 KB.</p> <p>For information about the syntax of sending authorization policies, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
          ),
      }),
    )
    .output(CreateEmailIdentityPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2EmailIdentitiesEmailIdentityPoliciesPolicyName: t.procedure
    .input(
      type({
        EmailIdentity: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        PolicyName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            '<p>The name of the policy.</p> <p>The policy name cannot exceed 64 characters and can only include alphanumeric characters, dashes, and underscores.</p>',
          ),
      }),
    )
    .output(DeleteEmailIdentityPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmailTemplates: t.procedure
    .input(type({ 'NextToken?': 'string', 'PageSize?': 'number.integer' }))
    .output(ListEmailTemplatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmailTemplates: t.procedure
    .input(
      type({
        TemplateName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
          ),
        TemplateContent: type({
          'Subject?': type(EmailTemplateSubjectSchema).and(
            type('unknown').describe('The subject line of the email.'),
          ),
          'Text?': type(EmailTemplateTextSchema).and(
            type('unknown').describe(
              'The email body that will be visible to recipients whose email clients do not display HTML.',
            ),
          ),
          'Html?': type(EmailTemplateHtmlSchema).and(
            type('unknown').describe('The HTML body of the email.'),
          ),
        }).describe(
          'The content of the email, composed of a subject line, an HTML part, and a text-only part.',
        ),
      }),
    )
    .output(CreateEmailTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmailImportJobs: t.procedure
    .input(
      type({
        'NextToken?': 'string',
        'PageSize?': 'number.integer',
        'ImportDestinationType?': type("'SUPPRESSION_LIST' | 'CONTACT_LIST'").describe(
          'The destination of the import job, which can be used to list import jobs that have a certain <code>ImportDestinationType</code>.',
        ),
      }),
    )
    .output(ListImportJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmailImportJobs: t.procedure
    .input(
      type({
        ImportDestination: type({
          'SuppressionListDestination?': type(SuppressionListDestinationSchema).and(
            type('unknown').describe(
              'An object that contains the action of the import job towards suppression list.',
            ),
          ),
          'ContactListDestination?': type(ContactListDestinationSchema).and(
            type('unknown').describe(
              'An object that contains the action of the import job towards a contact list.',
            ),
          ),
        }).describe(
          'An object that contains details about the resource destination the import job is going to target.',
        ),
        ImportDataSource: type({
          'S3Url?': type(S3UrlSchema).and(
            type('unknown').describe(
              'An Amazon S3 URL in the format s3://<i>&lt;bucket_name&gt;</i>/<i>&lt;object&gt;</i>.',
            ),
          ),
          'DataFormat?': type(DataFormatSchema).and(
            type('unknown').describe("The data format of the import job's data source."),
          ),
        }).describe('An object that contains details about the data source of the import job.'),
      }),
    )
    .output(CreateImportJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmailConfigurationSetsConfigurationSetName: t.procedure
    .input(
      type({
        ConfigurationSetName: type('string').describe(
          '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        ),
      }),
    )
    .output(GetConfigurationSetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2EmailConfigurationSetsConfigurationSetName: t.procedure
    .input(
      type({
        ConfigurationSetName: type('string').describe(
          '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        ),
      }),
    )
    .output(DeleteConfigurationSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationName: t.procedure
    .input(
      type({
        ConfigurationSetName: type('string').describe(
          '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        ),
        EventDestinationName: type('string').describe(
          '<p>The name of an event destination.</p> <p> <i>Events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
        ),
        EventDestination: type({
          'Enabled?': type(EnabledSchema).and(
            type('unknown').describe(
              "<p>If <code>true</code>, the event destination is enabled. When the event destination is enabled, the specified event types are sent to the destinations in this <code>EventDestinationDefinition</code>.</p> <p>If <code>false</code>, the event destination is disabled. When the event destination is disabled, events aren't sent to the specified destinations.</p>",
            ),
          ),
          'MatchingEventTypes?': type(EventTypesSchema).and(
            type('unknown').describe(
              'An array that specifies which events the Amazon SES API v2 should send to the destinations in this <code>EventDestinationDefinition</code>.',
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
              'An object that defines an Amazon Pinpoint project destination for email events. You can send email event data to a Amazon Pinpoint project to view metrics using the Transactional Messaging dashboards that are built in to Amazon Pinpoint. For more information, see <a href="https://docs.aws.amazon.com/pinpoint/latest/userguide/analytics-transactional-messages.html">Transactional Messaging Charts</a> in the <i>Amazon Pinpoint User Guide</i>.',
            ),
          ),
        }).describe(
          'An object that defines the event destination. Specifically, it defines which services receive events from emails sent using the configuration set that the event destination is associated with. Also defines the types of events that are sent to the event destination.',
        ),
      }),
    )
    .output(UpdateConfigurationSetEventDestinationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationName:
    t.procedure
      .input(
        type({
          ConfigurationSetName: type('string').describe(
            '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
          ),
          EventDestinationName: type('string').describe(
            '<p>The name of an event destination.</p> <p> <i>Events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
          ),
        }),
      )
      .output(DeleteConfigurationSetEventDestinationResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV2EmailContactListsContactListNameContactsEmailAddress: t.procedure
    .input(type({ ContactListName: 'string', EmailAddress: 'string' }))
    .output(GetContactResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2EmailContactListsContactListNameContactsEmailAddress: t.procedure
    .input(
      type({
        ContactListName: 'string',
        EmailAddress: 'string',
        'TopicPreferences?': type(TopicPreferenceSchema)
          .array()
          .describe("The contact's preference for being opted-in to or opted-out of a topic."),
        'UnsubscribeAll?': type('boolean').describe(
          'A boolean value status noting if the contact is unsubscribed from all contact list topics.',
        ),
        'AttributesData?': type('string').describe('The attribute data attached to a contact.'),
      }),
    )
    .output(UpdateContactResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2EmailContactListsContactListNameContactsEmailAddress: t.procedure
    .input(type({ ContactListName: 'string', EmailAddress: 'string' }))
    .output(DeleteContactResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmailContactListsContactListName: t.procedure
    .input(type({ ContactListName: 'string' }))
    .output(GetContactListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2EmailContactListsContactListName: t.procedure
    .input(
      type({
        ContactListName: 'string',
        'Topics?': type(TopicSchema)
          .array()
          .describe(
            'An interest group, theme, or label within a list. A contact list can have multiple topics.',
          ),
        'Description?': type('string').describe('A description of what the contact list is about.'),
      }),
    )
    .output(UpdateContactListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2EmailContactListsContactListName: t.procedure
    .input(type({ ContactListName: 'string' }))
    .output(DeleteContactListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmailCustomVerificationEmailTemplatesTemplateName: t.procedure
    .input(
      type({
        TemplateName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
          ),
      }),
    )
    .output(GetCustomVerificationEmailTemplateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2EmailCustomVerificationEmailTemplatesTemplateName: t.procedure
    .input(
      type({
        TemplateName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
          ),
        FromEmailAddress: type('string').describe(
          'The email address that the custom verification email is sent from.',
        ),
        TemplateSubject: type('string').describe('The subject line of the email.'),
        TemplateContent: type('string').describe(
          'The content of the custom verification email template.',
        ),
        SuccessRedirectionURL: type('string').describe(
          'The URL that the recipient of the verification email is sent to if his or her address is successfully verified.',
        ),
        FailureRedirectionURL: type('string').describe(
          'The URL that the recipient of the verification email is sent to if his or her address is not successfully verified.',
        ),
      }),
    )
    .output(UpdateCustomVerificationEmailTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2EmailCustomVerificationEmailTemplatesTemplateName: t.procedure
    .input(
      type({
        TemplateName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
          ),
      }),
    )
    .output(DeleteCustomVerificationEmailTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmailDedicatedIpPoolsPoolName: t.procedure
    .input(type({ PoolName: type('string').describe('The name of a dedicated IP pool.') }))
    .output(GetDedicatedIpPoolResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2EmailDedicatedIpPoolsPoolName: t.procedure
    .input(type({ PoolName: type('string').describe('The name of a dedicated IP pool.') }))
    .output(DeleteDedicatedIpPoolResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmailIdentitiesEmailIdentity: t.procedure
    .input(
      type({
        EmailIdentity: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(GetEmailIdentityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2EmailIdentitiesEmailIdentity: t.procedure
    .input(
      type({
        EmailIdentity: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(DeleteEmailIdentityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmailTemplatesTemplateName: t.procedure
    .input(
      type({
        TemplateName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
          ),
      }),
    )
    .output(GetEmailTemplateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2EmailTemplatesTemplateName: t.procedure
    .input(
      type({
        TemplateName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
          ),
        TemplateContent: type({
          'Subject?': type(EmailTemplateSubjectSchema).and(
            type('unknown').describe('The subject line of the email.'),
          ),
          'Text?': type(EmailTemplateTextSchema).and(
            type('unknown').describe(
              'The email body that will be visible to recipients whose email clients do not display HTML.',
            ),
          ),
          'Html?': type(EmailTemplateHtmlSchema).and(
            type('unknown').describe('The HTML body of the email.'),
          ),
        }).describe(
          'The content of the email, composed of a subject line, an HTML part, and a text-only part.',
        ),
      }),
    )
    .output(UpdateEmailTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2EmailTemplatesTemplateName: t.procedure
    .input(
      type({
        TemplateName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
          ),
      }),
    )
    .output(DeleteEmailTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmailSuppressionAddressesEmailAddress: t.procedure
    .input(type({ EmailAddress: 'string' }))
    .output(GetSuppressedDestinationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2EmailSuppressionAddressesEmailAddress: t.procedure
    .input(type({ EmailAddress: 'string' }))
    .output(DeleteSuppressedDestinationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmailAccount: t.procedure.output(GetAccountResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2EmailDeliverabilityDashboardBlacklistReportBlacklistItemNames: t.procedure
    .input(type({ BlacklistItemNames: type(BlacklistItemNameSchema).array() }))
    .output(GetBlacklistReportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmailDedicatedIpsIP: t.procedure
    .input(type({ IP: type('string').describe('An IPv4 address.') }))
    .output(GetDedicatedIpResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmailDedicatedIps: t.procedure
    .input(
      type({
        'PoolName?': type('string').describe('The name of a dedicated IP pool.'),
        'NextToken?': 'string',
        'PageSize?': 'number.integer',
      }),
    )
    .output(GetDedicatedIpsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmailDeliverabilityDashboard: t.procedure
    .output(GetDeliverabilityDashboardOptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2EmailDeliverabilityDashboard: t.procedure
    .input(
      type({
        DashboardEnabled: type('boolean').describe(
          'Specifies whether to enable the Deliverability dashboard. To enable the dashboard, set this value to <code>true</code>.',
        ),
        'SubscribedDomains?': type(DomainDeliverabilityTrackingOptionSchema)
          .array()
          .describe(
            'An object that contains information about the Deliverability dashboard subscription for a verified domain that you use to send email and currently has an active Deliverability dashboard subscription. If a Deliverability dashboard subscription is active for a domain, you gain access to reputation, inbox placement, and other metrics for the domain.',
          ),
      }),
    )
    .output(PutDeliverabilityDashboardOptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmailDeliverabilityDashboardTestReportsReportId: t.procedure
    .input(
      type({
        ReportId: type('string').describe(
          'A unique string that identifies a Deliverability dashboard report.',
        ),
      }),
    )
    .output(GetDeliverabilityTestReportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmailDeliverabilityDashboardCampaignsCampaignId: t.procedure
    .input(type({ CampaignId: 'string' }))
    .output(GetDomainDeliverabilityCampaignResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmailDeliverabilityDashboardStatisticsReportDomainStartDateEndDate: t.procedure
    .input(
      type({
        Domain: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        StartDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        EndDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(GetDomainStatisticsReportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmailIdentitiesEmailIdentityPolicies: t.procedure
    .input(
      type({
        EmailIdentity: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(GetEmailIdentityPoliciesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmailImportJobsJobId: t.procedure
    .input(
      type({
        JobId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('A string that represents the import job ID.'),
      }),
    )
    .output(GetImportJobResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmailDeliverabilityDashboardTestReports: t.procedure
    .input(type({ 'NextToken?': 'string', 'PageSize?': 'number.integer' }))
    .output(ListDeliverabilityTestReportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmailDeliverabilityDashboardDomainsSubscribedDomainCampaignsStartDateEndDate: t.procedure
    .input(
      type({
        StartDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        EndDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        SubscribedDomain: 'string',
        'NextToken?': 'string',
        'PageSize?': 'number.integer',
      }),
    )
    .output(ListDomainDeliverabilityCampaignsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmailVdmRecommendations: t.procedure
    .input(
      type({
        'PageSize?': 'string',
        'NextToken?': 'string',
        'Filter?': type({ '[string]': ListRecommendationFilterValueSchema }).describe(
          'An object that contains mapping between <code>ListRecommendationsFilterKey</code> and <code>ListRecommendationFilterValue</code> to filter by.',
        ),
      }),
    )
    .output(ListRecommendationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmailSuppressionAddresses: t.procedure
    .input(
      type({
        'Reason?': type(SuppressionListReasonSchema).array(),
        'StartDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'EndDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'NextToken?': 'string',
        'PageSize?': 'number.integer',
      }),
    )
    .output(ListSuppressedDestinationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2EmailSuppressionAddresses: t.procedure
    .input(
      type({
        EmailAddress: type('string').describe(
          'The email address that should be added to the suppression list for your account.',
        ),
        Reason: type("'BOUNCE' | 'COMPLAINT'").describe(
          '<p>The reason that the address was added to the suppression list for your account. The value can be one of the following:</p> <ul> <li> <p> <code>COMPLAINT</code> – Amazon SES added an email address to the suppression list for your account because a message sent to that address results in a complaint.</p> </li> <li> <p> <code>BOUNCE</code> – Amazon SES added an email address to the suppression list for your account because a message sent to that address results in a hard bounce.</p> </li> </ul>',
        ),
      }),
    )
    .output(PutSuppressedDestinationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmailTagsResourceArn: t.procedure
    .input(type({ ResourceArn: 'string' }))
    .output(ListTagsForResourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2EmailAccountDedicatedIpsWarmup: t.procedure
    .input(
      type({
        'AutoWarmupEnabled?': type('boolean').describe(
          'Enables or disables the automatic warm-up feature for dedicated IP addresses that are associated with your Amazon SES account in the current Amazon Web Services Region. Set to <code>true</code> to enable the automatic warm-up feature, or set to <code>false</code> to disable it.',
        ),
      }),
    )
    .output(PutAccountDedicatedIpWarmupAttributesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmailAccountDetails: t.procedure
    .input(
      type({
        MailType: type("'MARKETING' | 'TRANSACTIONAL'").describe(
          'The type of email your account will send.',
        ),
        WebsiteURL: type('string')
          .and(/^(([^:\/?#]+):)?(\/\/([^\/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            'The URL of your website. This information helps us better understand the type of content that you plan to send.',
          ),
        'ContactLanguage?': type("'EN' | 'JA'").describe(
          'The language you would prefer to be contacted with.',
        ),
        UseCaseDescription: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('A description of the types of email that you plan to send.'),
        'AdditionalContactEmailAddresses?': type(type(AdditionalContactEmailAddressSchema).array())
          .and(type('1 <= unknown[] <= 4'))
          .describe(
            'Additional email addresses that you would like to be notified regarding Amazon SES matters.',
          ),
        'ProductionAccessEnabled?': type('boolean').describe(
          '<p>Indicates whether or not your account should have production access in the current Amazon Web Services Region.</p> <p>If the value is <code>false</code>, then your account is in the <i>sandbox</i>. When your account is in the sandbox, you can only send email to verified identities. Additionally, the maximum number of emails you can send in a 24-hour period (your sending quota) is 200, and the maximum number of emails you can send per second (your maximum sending rate) is 1.</p> <p>If the value is <code>true</code>, then your account has production access. When your account has production access, you can send email to any address. The sending quota and maximum sending rate for your account vary based on your specific use case.</p>',
        ),
      }),
    )
    .output(PutAccountDetailsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2EmailAccountSending: t.procedure
    .input(
      type({
        'SendingEnabled?': type('boolean').describe(
          "<p>Enables or disables your account's ability to send email. Set to <code>true</code> to enable email sending, or set to <code>false</code> to disable email sending.</p> <note> <p>If Amazon Web Services paused your account's ability to send email, you can't use this operation to resume your account's ability to send email.</p> </note>",
        ),
      }),
    )
    .output(PutAccountSendingAttributesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2EmailAccountSuppression: t.procedure
    .input(
      type({
        'SuppressedReasons?': type(SuppressionListReasonSchema)
          .array()
          .describe(
            '<p>A list that contains the reasons that email addresses will be automatically added to the suppression list for your account. This list can contain any or all of the following:</p> <ul> <li> <p> <code>COMPLAINT</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a complaint.</p> </li> <li> <p> <code>BOUNCE</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a hard bounce.</p> </li> </ul>',
          ),
      }),
    )
    .output(PutAccountSuppressionAttributesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2EmailAccountVdm: t.procedure
    .input(
      type({
        VdmAttributes: type({
          'VdmEnabled?': type(FeatureStatusSchema).and(
            type('unknown').describe(
              '<p>Specifies the status of your VDM configuration. Can be one of the following:</p> <ul> <li> <p> <code>ENABLED</code> – Amazon SES enables VDM for your account.</p> </li> <li> <p> <code>DISABLED</code> – Amazon SES disables VDM for your account.</p> </li> </ul>',
            ),
          ),
          'DashboardAttributes?': type(DashboardAttributesSchema).and(
            type('unknown').describe(
              'Specifies additional settings for your VDM configuration as applicable to the Dashboard.',
            ),
          ),
          'GuardianAttributes?': type(GuardianAttributesSchema).and(
            type('unknown').describe(
              'Specifies additional settings for your VDM configuration as applicable to the Guardian.',
            ),
          ),
        }).describe('The VDM attributes that apply to your Amazon SES account.'),
      }),
    )
    .output(PutAccountVdmAttributesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2EmailConfigurationSetsConfigurationSetNameDeliveryOptions: t.procedure
    .input(
      type({
        ConfigurationSetName: type('string').describe(
          '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        ),
        'TlsPolicy?': type("'REQUIRE' | 'OPTIONAL'").describe(
          "Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS). If the value is <code>Require</code>, messages are only delivered if a TLS connection can be established. If the value is <code>Optional</code>, messages can be delivered in plain text if a TLS connection can't be established.",
        ),
        'SendingPoolName?': type('string').describe(
          'The name of the dedicated IP pool to associate with the configuration set.',
        ),
      }),
    )
    .output(PutConfigurationSetDeliveryOptionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2EmailConfigurationSetsConfigurationSetNameReputationOptions: t.procedure
    .input(
      type({
        ConfigurationSetName: type('string').describe(
          '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        ),
        'ReputationMetricsEnabled?': type('boolean').describe(
          'If <code>true</code>, tracking of reputation metrics is enabled for the configuration set. If <code>false</code>, tracking of reputation metrics is disabled for the configuration set.',
        ),
      }),
    )
    .output(PutConfigurationSetReputationOptionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2EmailConfigurationSetsConfigurationSetNameSending: t.procedure
    .input(
      type({
        ConfigurationSetName: type('string').describe(
          '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        ),
        'SendingEnabled?': type('boolean').describe(
          'If <code>true</code>, email sending is enabled for the configuration set. If <code>false</code>, email sending is disabled for the configuration set.',
        ),
      }),
    )
    .output(PutConfigurationSetSendingOptionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2EmailConfigurationSetsConfigurationSetNameSuppressionOptions: t.procedure
    .input(
      type({
        ConfigurationSetName: type('string').describe(
          '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        ),
        'SuppressedReasons?': type(SuppressionListReasonSchema)
          .array()
          .describe(
            '<p>A list that contains the reasons that email addresses are automatically added to the suppression list for your account. This list can contain any or all of the following:</p> <ul> <li> <p> <code>COMPLAINT</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a complaint.</p> </li> <li> <p> <code>BOUNCE</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a hard bounce.</p> </li> </ul>',
          ),
      }),
    )
    .output(PutConfigurationSetSuppressionOptionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2EmailConfigurationSetsConfigurationSetNameTrackingOptions: t.procedure
    .input(
      type({
        ConfigurationSetName: type('string').describe(
          '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        ),
        'CustomRedirectDomain?': type('string').describe(
          'The domain to use for tracking open and click events.',
        ),
      }),
    )
    .output(PutConfigurationSetTrackingOptionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2EmailConfigurationSetsConfigurationSetNameVdmOptions: t.procedure
    .input(
      type({
        ConfigurationSetName: type('string').describe(
          '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        ),
        'VdmOptions?': type({
          'DashboardOptions?': type(DashboardOptionsSchema).and(
            type('unknown').describe(
              'Specifies additional settings for your VDM configuration as applicable to the Dashboard.',
            ),
          ),
          'GuardianOptions?': type(GuardianOptionsSchema).and(
            type('unknown').describe(
              'Specifies additional settings for your VDM configuration as applicable to the Guardian.',
            ),
          ),
        }).describe(
          'An object that defines the VDM settings that apply to emails that you send using the configuration set.',
        ),
      }),
    )
    .output(PutConfigurationSetVdmOptionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2EmailDedicatedIpsIPPool: t.procedure
    .input(
      type({
        IP: type('string').describe('An IPv4 address.'),
        DestinationPoolName: type('string').describe('The name of a dedicated IP pool.'),
      }),
    )
    .output(PutDedicatedIpInPoolResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2EmailDedicatedIpPoolsPoolNameScaling: t.procedure
    .input(
      type({
        PoolName: type('string').describe('The name of a dedicated IP pool.'),
        ScalingMode: type("'STANDARD' | 'MANAGED'").describe(
          '<p>The scaling mode to apply to the dedicated IP pool.</p> <note> <p>Changing the scaling mode from <code>MANAGED</code> to <code>STANDARD</code> is not supported.</p> </note>',
        ),
      }),
    )
    .output(PutDedicatedIpPoolScalingAttributesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2EmailDedicatedIpsIPWarmup: t.procedure
    .input(
      type({
        IP: type('string').describe('An IPv4 address.'),
        WarmupPercentage: type('number.integer').describe(
          'The warm-up percentage that you want to associate with the dedicated IP address.',
        ),
      }),
    )
    .output(PutDedicatedIpWarmupAttributesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2EmailIdentitiesEmailIdentityConfigurationSet: t.procedure
    .input(
      type({
        EmailIdentity: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'ConfigurationSetName?': type('string').describe(
          '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        ),
      }),
    )
    .output(PutEmailIdentityConfigurationSetAttributesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2EmailIdentitiesEmailIdentityDkim: t.procedure
    .input(
      type({
        EmailIdentity: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'SigningEnabled?': type('boolean').describe(
          '<p>Sets the DKIM signing configuration for the identity.</p> <p>When you set this value <code>true</code>, then the messages that are sent from the identity are signed using DKIM. If you set this value to <code>false</code>, your messages are sent without DKIM signing.</p>',
        ),
      }),
    )
    .output(PutEmailIdentityDkimAttributesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2EmailIdentitiesEmailIdentityFeedback: t.procedure
    .input(
      type({
        EmailIdentity: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'EmailForwardingEnabled?': type('boolean').describe(
          "<p>Sets the feedback forwarding configuration for the identity.</p> <p>If the value is <code>true</code>, you receive email notifications when bounce or complaint events occur. These notifications are sent to the address that you specified in the <code>Return-Path</code> header of the original email.</p> <p>You're required to have a method of tracking bounces and complaints. If you haven't set up another mechanism for receiving bounce or complaint notifications (for example, by setting up an event destination), you receive an email notification when these events occur (even if this setting is disabled).</p>",
        ),
      }),
    )
    .output(PutEmailIdentityFeedbackAttributesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2EmailIdentitiesEmailIdentityMailFrom: t.procedure
    .input(
      type({
        EmailIdentity: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'MailFromDomain?': type('string').describe('The domain to use as a MAIL FROM domain.'),
        'BehaviorOnMxFailure?': type("'USE_DEFAULT_VALUE' | 'REJECT_MESSAGE'").describe(
          "<p>The action to take if the required MX record can't be found when you send an email. When you set this value to <code>UseDefaultValue</code>, the mail is sent using <i>amazonses.com</i> as the MAIL FROM domain. When you set this value to <code>RejectMessage</code>, the Amazon SES API v2 returns a <code>MailFromDomainNotVerified</code> error, and doesn't attempt to deliver the email.</p> <p>These behaviors are taken when the custom MAIL FROM domain configuration is in the <code>Pending</code>, <code>Failed</code>, and <code>TemporaryFailure</code> states.</p>",
        ),
      }),
    )
    .output(PutEmailIdentityMailFromAttributesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmailOutboundBulkEmails: t.procedure
    .input(
      type({
        'FromEmailAddress?': type('string').describe(
          'The email address to use as the "From" address for the email. The address that you specify has to be verified.',
        ),
        'FromEmailAddressIdentityArn?': type('string').describe(
          '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>FromEmailAddress</code> parameter.</p> <p>For example, if the owner of example.com (which has ARN arn:aws:ses:us-east-1:123456789012:identity/example.com) attaches a policy to it that authorizes you to use sender@example.com, then you would specify the <code>FromEmailAddressIdentityArn</code> to be arn:aws:ses:us-east-1:123456789012:identity/example.com, and the <code>FromEmailAddress</code> to be sender@example.com.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
        ),
        'ReplyToAddresses?': type(EmailAddressSchema)
          .array()
          .describe(
            'The "Reply-to" email addresses for the message. When the recipient replies to the message, each Reply-to address receives the reply.',
          ),
        'FeedbackForwardingEmailAddress?': type('string').describe(
          'The address that you want bounce and complaint notifications to be sent to.',
        ),
        'FeedbackForwardingEmailAddressIdentityArn?': type('string').describe(
          '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>FeedbackForwardingEmailAddress</code> parameter.</p> <p>For example, if the owner of example.com (which has ARN arn:aws:ses:us-east-1:123456789012:identity/example.com) attaches a policy to it that authorizes you to use feedback@example.com, then you would specify the <code>FeedbackForwardingEmailAddressIdentityArn</code> to be arn:aws:ses:us-east-1:123456789012:identity/example.com, and the <code>FeedbackForwardingEmailAddress</code> to be feedback@example.com.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
        ),
        'DefaultEmailTags?': type(MessageTagSchema).array().describe('A list of message tags.'),
        DefaultContent: type({
          'Template?': type(TemplateSchema).and(
            type('unknown').describe('The template to use for the bulk email message.'),
          ),
        }).describe(
          'An object that contains the body of the message. You can specify a template message.',
        ),
        BulkEmailEntries: type(BulkEmailEntrySchema)
          .array()
          .describe('A list of <code>BulkEmailEntry</code> objects.'),
        'ConfigurationSetName?': type('string').describe(
          '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        ),
      }),
    )
    .output(SendBulkEmailResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmailOutboundCustomVerificationEmails: t.procedure
    .input(
      type({
        EmailAddress: type('string').describe('The email address to verify.'),
        TemplateName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
          ),
        'ConfigurationSetName?': type('string').describe(
          '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        ),
      }),
    )
    .output(SendCustomVerificationEmailResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmailOutboundEmails: t.procedure
    .input(
      type({
        'FromEmailAddress?': type('string').describe(
          'The email address to use as the "From" address for the email. The address that you specify has to be verified. ',
        ),
        'FromEmailAddressIdentityArn?': type('string').describe(
          '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>FromEmailAddress</code> parameter.</p> <p>For example, if the owner of example.com (which has ARN arn:aws:ses:us-east-1:123456789012:identity/example.com) attaches a policy to it that authorizes you to use sender@example.com, then you would specify the <code>FromEmailAddressIdentityArn</code> to be arn:aws:ses:us-east-1:123456789012:identity/example.com, and the <code>FromEmailAddress</code> to be sender@example.com.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p> <p>For Raw emails, the <code>FromEmailAddressIdentityArn</code> value overrides the X-SES-SOURCE-ARN and X-SES-FROM-ARN headers specified in raw email message content.</p>',
        ),
        'Destination?': type({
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
        }).describe(
          '<p>An object that describes the recipients for an email.</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in <a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the <i>local part</i> of a destination email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the <i>domain part</i> of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>.</p> </note>',
        ),
        'ReplyToAddresses?': type(EmailAddressSchema)
          .array()
          .describe(
            'The "Reply-to" email addresses for the message. When the recipient replies to the message, each Reply-to address receives the reply.',
          ),
        'FeedbackForwardingEmailAddress?': type('string').describe(
          'The address that you want bounce and complaint notifications to be sent to.',
        ),
        'FeedbackForwardingEmailAddressIdentityArn?': type('string').describe(
          '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>FeedbackForwardingEmailAddress</code> parameter.</p> <p>For example, if the owner of example.com (which has ARN arn:aws:ses:us-east-1:123456789012:identity/example.com) attaches a policy to it that authorizes you to use feedback@example.com, then you would specify the <code>FeedbackForwardingEmailAddressIdentityArn</code> to be arn:aws:ses:us-east-1:123456789012:identity/example.com, and the <code>FeedbackForwardingEmailAddress</code> to be feedback@example.com.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
        ),
        Content: type({
          'Simple?': type(MessageSchema).and(
            type('unknown').describe(
              'The simple email message. The message consists of a subject and a message body.',
            ),
          ),
          'Raw?': type(RawMessageSchema).and(
            type('unknown').describe(
              '<p>The raw email message. The message has to meet the following criteria:</p> <ul> <li> <p>The message has to contain a header and a body, separated by one blank line.</p> </li> <li> <p>All of the required header fields must be present in the message.</p> </li> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>If you include attachments, they must be in a file format that the Amazon SES API v2 supports. </p> </li> <li> <p>The entire message must be Base64 encoded.</p> </li> <li> <p>If any of the MIME parts in your message contain content that is outside of the 7-bit ASCII character range, you should encode that content to ensure that recipients\' email clients render the message properly.</p> </li> <li> <p>The length of any single line of text in the message can\'t exceed 1,000 characters. This restriction is defined in <a href="https://tools.ietf.org/html/rfc5321">RFC 5321</a>.</p> </li> </ul>',
            ),
          ),
          'Template?': type(TemplateSchema).and(
            type('unknown').describe('The template to use for the email message.'),
          ),
        }).describe(
          'An object that defines the entire content of the email, including the message headers and the body content. You can create a simple email message, in which you specify the subject and the text and HTML versions of the message body. You can also create raw messages, in which you specify a complete MIME-formatted message. Raw messages can include attachments and custom headers.',
        ),
        'EmailTags?': type(MessageTagSchema).array().describe('A list of message tags.'),
        'ConfigurationSetName?': type('string').describe(
          '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        ),
        'ListManagementOptions?': type({
          'ContactListName?': type(ContactListNameSchema).and(
            type('unknown').describe('The name of the contact list.'),
          ),
          'TopicName?': type(TopicNameSchema).and(
            type('unknown').describe('The name of the topic.'),
          ),
        }).describe(
          'An object used to specify a list or topic to which an email belongs, which will be used when a contact chooses to unsubscribe.',
        ),
      }),
    )
    .output(SendEmailResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmailTags: t.procedure
    .input(
      type({
        ResourceArn: type('string').describe(
          'The Amazon Resource Name (ARN) of the resource that you want to add one or more tags to.',
        ),
        Tags: type(TagSchema)
          .array()
          .describe(
            'A list of the tags that you want to add to the resource. A tag consists of a required tag key (<code>Key</code>) and an associated tag value (<code>Value</code>). The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.',
          ),
      }),
    )
    .output(TagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmailTemplatesTemplateNameRender: t.procedure
    .input(
      type({
        TemplateName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
          ),
        TemplateData: type('string')
          .narrow(
            (data, ctx) => [...data].length <= 262144 || ctx.mustBe('at most 262144 characters'),
          )
          .describe(
            'An object that defines the values to use for message variables in the template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the value to use for that variable.',
          ),
      }),
    )
    .output(TestRenderEmailTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2EmailTagsResourceArnTagKeys: t.procedure
    .input(type({ ResourceArn: 'string', TagKeys: type(TagKeySchema).array() }))
    .output(UntagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
