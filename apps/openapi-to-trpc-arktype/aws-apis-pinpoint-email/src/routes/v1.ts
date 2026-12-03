import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BlacklistItemNameSchema,
  CloudWatchDestinationSchema,
  CreateConfigurationSetEventDestinationResponseSchema,
  CreateConfigurationSetResponseSchema,
  CreateDedicatedIpPoolResponseSchema,
  CreateDeliverabilityTestReportResponseSchema,
  CreateEmailIdentityResponseSchema,
  CustomRedirectDomainSchema,
  DeleteConfigurationSetEventDestinationResponseSchema,
  DeleteConfigurationSetResponseSchema,
  DeleteDedicatedIpPoolResponseSchema,
  DeleteEmailIdentityResponseSchema,
  DomainDeliverabilityTrackingOptionSchema,
  EmailAddressListSchema,
  EmailAddressSchema,
  EnabledSchema,
  EventTypesSchema,
  GetAccountResponseSchema,
  GetBlacklistReportsResponseSchema,
  GetConfigurationSetEventDestinationsResponseSchema,
  GetConfigurationSetResponseSchema,
  GetDedicatedIpResponseSchema,
  GetDedicatedIpsResponseSchema,
  GetDeliverabilityDashboardOptionsResponseSchema,
  GetDeliverabilityTestReportResponseSchema,
  GetDomainDeliverabilityCampaignResponseSchema,
  GetDomainStatisticsReportResponseSchema,
  GetEmailIdentityResponseSchema,
  KinesisFirehoseDestinationSchema,
  LastFreshStartSchema,
  ListConfigurationSetsResponseSchema,
  ListDedicatedIpPoolsResponseSchema,
  ListDeliverabilityTestReportsResponseSchema,
  ListDomainDeliverabilityCampaignsResponseSchema,
  ListEmailIdentitiesResponseSchema,
  ListTagsForResourceResponseSchema,
  MessageSchema,
  MessageTagSchema,
  PinpointDestinationSchema,
  PoolNameSchema,
  PutAccountDedicatedIpWarmupAttributesResponseSchema,
  PutAccountSendingAttributesResponseSchema,
  PutConfigurationSetDeliveryOptionsResponseSchema,
  PutConfigurationSetReputationOptionsResponseSchema,
  PutConfigurationSetSendingOptionsResponseSchema,
  PutConfigurationSetTrackingOptionsResponseSchema,
  PutDedicatedIpInPoolResponseSchema,
  PutDedicatedIpWarmupAttributesResponseSchema,
  PutDeliverabilityDashboardOptionResponseSchema,
  PutEmailIdentityDkimAttributesResponseSchema,
  PutEmailIdentityFeedbackAttributesResponseSchema,
  PutEmailIdentityMailFromAttributesResponseSchema,
  RawMessageSchema,
  SendEmailResponseSchema,
  SnsDestinationSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagSchema,
  TemplateSchema,
  TlsPolicySchema,
  UntagResourceResponseSchema,
  UpdateConfigurationSetEventDestinationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1EmailConfigurationSets: t.procedure
    .input(type({ 'NextToken?': 'string', 'PageSize?': 'number.integer' }))
    .output(ListConfigurationSetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1EmailConfigurationSets: t.procedure
    .input(
      type({
        ConfigurationSetName: type('string').describe(
          '<p>The name of a configuration set.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        ),
        'TrackingOptions?': type({
          'CustomRedirectDomain?': type(CustomRedirectDomainSchema).and(
            type('unknown').describe(
              'The domain that you want to use for tracking open and click events.',
            ),
          ),
        }).describe(
          "<p>An object that defines the tracking options for a configuration set. When you use Amazon Pinpoint to send an email, it contains an invisible image that's used to track when recipients open your email. If your email contains links, those links are changed slightly in order to track when recipients click them.</p> <p>These images and links include references to a domain operated by AWS. You can optionally configure Amazon Pinpoint to use a domain that you operate for these images and links.</p>",
        ),
        'DeliveryOptions?': type({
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
          'Enable or disable collection of reputation metrics for emails that you send using this configuration set in the current AWS Region. ',
        ),
        'SendingOptions?': type({
          'SendingEnabled?': type(EnabledSchema).and(
            type('unknown').describe(
              'If <code>true</code>, email sending is enabled for the configuration set. If <code>false</code>, email sending is disabled for the configuration set.',
            ),
          ),
        }).describe(
          'Used to enable or disable email sending for messages that use this configuration set in the current AWS Region.',
        ),
        'Tags?': type(TagSchema)
          .array()
          .describe(
            'An array of objects that define the tags (keys and values) that you want to associate with the configuration set.',
          ),
      }),
    )
    .output(CreateConfigurationSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EmailConfigurationSetsConfigurationSetNameEventDestinations: t.procedure
    .input(
      type({
        ConfigurationSetName: type('string').describe(
          '<p>The name of a configuration set.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        ),
      }),
    )
    .output(GetConfigurationSetEventDestinationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1EmailConfigurationSetsConfigurationSetNameEventDestinations: t.procedure
    .input(
      type({
        ConfigurationSetName: type('string').describe(
          '<p>The name of a configuration set.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        ),
        EventDestinationName: type('string').describe(
          '<p>The name of an event destination.</p> <p>In Amazon Pinpoint, <i>events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
        ),
        EventDestination: type({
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
        }).describe(
          'An object that defines the event destination. Specifically, it defines which services receive events from emails sent using the configuration set that the event destination is associated with. Also defines the types of events that are sent to the event destination.',
        ),
      }),
    )
    .output(CreateConfigurationSetEventDestinationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EmailDedicatedIpPools: t.procedure
    .input(type({ 'NextToken?': 'string', 'PageSize?': 'number.integer' }))
    .output(ListDedicatedIpPoolsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1EmailDedicatedIpPools: t.procedure
    .input(
      type({
        PoolName: type('string').describe('The name of a dedicated IP pool.'),
        'Tags?': type(TagSchema)
          .array()
          .describe(
            'An object that defines the tags (keys and values) that you want to associate with the pool.',
          ),
      }),
    )
    .output(CreateDedicatedIpPoolResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1EmailDeliverabilityDashboardTest: t.procedure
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
              '<p>The raw email message. The message has to meet the following criteria:</p> <ul> <li> <p>The message has to contain a header and a body, separated by one blank line.</p> </li> <li> <p>All of the required header fields must be present in the message.</p> </li> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>If you include attachments, they must be in a file format that Amazon Pinpoint supports. </p> </li> <li> <p>The entire message must be Base64 encoded.</p> </li> <li> <p>If any of the MIME parts in your message contain content that is outside of the 7-bit ASCII character range, you should encode that content to ensure that recipients\' email clients render the message properly.</p> </li> <li> <p>The length of any single line of text in the message can\'t exceed 1,000 characters. This restriction is defined in <a href="https://tools.ietf.org/html/rfc5321">RFC 5321</a>.</p> </li> </ul>',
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
  getV1EmailIdentities: t.procedure
    .input(type({ 'NextToken?': 'string', 'PageSize?': 'number.integer' }))
    .output(ListEmailIdentitiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1EmailIdentities: t.procedure
    .input(
      type({
        EmailIdentity: type('string').describe(
          'The email address or domain that you want to verify.',
        ),
        'Tags?': type(TagSchema)
          .array()
          .describe(
            'An array of objects that define the tags (keys and values) that you want to associate with the email identity.',
          ),
      }),
    )
    .output(CreateEmailIdentityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EmailConfigurationSetsConfigurationSetName: t.procedure
    .input(
      type({
        ConfigurationSetName: type('string').describe(
          '<p>The name of a configuration set.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        ),
      }),
    )
    .output(GetConfigurationSetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1EmailConfigurationSetsConfigurationSetName: t.procedure
    .input(
      type({
        ConfigurationSetName: type('string').describe(
          '<p>The name of a configuration set.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        ),
      }),
    )
    .output(DeleteConfigurationSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationName: t.procedure
    .input(
      type({
        ConfigurationSetName: type('string').describe(
          '<p>The name of a configuration set.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        ),
        EventDestinationName: type('string').describe(
          '<p>The name of an event destination.</p> <p>In Amazon Pinpoint, <i>events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
        ),
        EventDestination: type({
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
        }).describe(
          'An object that defines the event destination. Specifically, it defines which services receive events from emails sent using the configuration set that the event destination is associated with. Also defines the types of events that are sent to the event destination.',
        ),
      }),
    )
    .output(UpdateConfigurationSetEventDestinationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationName:
    t.procedure
      .input(
        type({
          ConfigurationSetName: type('string').describe(
            '<p>The name of a configuration set.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
          ),
          EventDestinationName: type('string').describe(
            '<p>The name of an event destination.</p> <p>In Amazon Pinpoint, <i>events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
          ),
        }),
      )
      .output(DeleteConfigurationSetEventDestinationResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteV1EmailDedicatedIpPoolsPoolName: t.procedure
    .input(type({ PoolName: type('string').describe('The name of a dedicated IP pool.') }))
    .output(DeleteDedicatedIpPoolResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EmailIdentitiesEmailIdentity: t.procedure
    .input(type({ EmailIdentity: 'string' }))
    .output(GetEmailIdentityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1EmailIdentitiesEmailIdentity: t.procedure
    .input(type({ EmailIdentity: 'string' }))
    .output(DeleteEmailIdentityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EmailAccount: t.procedure.output(GetAccountResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1EmailDeliverabilityDashboardBlacklistReportBlacklistItemNames: t.procedure
    .input(type({ BlacklistItemNames: type(BlacklistItemNameSchema).array() }))
    .output(GetBlacklistReportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EmailDedicatedIpsIP: t.procedure
    .input(
      type({
        IP: type('string').describe(
          'A dedicated IP address that is associated with your Amazon Pinpoint account.',
        ),
      }),
    )
    .output(GetDedicatedIpResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EmailDedicatedIps: t.procedure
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
  getV1EmailDeliverabilityDashboard: t.procedure
    .output(GetDeliverabilityDashboardOptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1EmailDeliverabilityDashboard: t.procedure
    .input(
      type({
        DashboardEnabled: type('boolean').describe(
          'Specifies whether to enable the Deliverability dashboard for your Amazon Pinpoint account. To enable the dashboard, set this value to <code>true</code>.',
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
  getV1EmailDeliverabilityDashboardTestReportsReportId: t.procedure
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
  getV1EmailDeliverabilityDashboardCampaignsCampaignId: t.procedure
    .input(type({ CampaignId: 'string' }))
    .output(GetDomainDeliverabilityCampaignResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EmailDeliverabilityDashboardStatisticsReportDomainStartDateEndDate: t.procedure
    .input(
      type({
        Domain: 'string',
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
  getV1EmailDeliverabilityDashboardTestReports: t.procedure
    .input(type({ 'NextToken?': 'string', 'PageSize?': 'number.integer' }))
    .output(ListDeliverabilityTestReportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EmailDeliverabilityDashboardDomainsSubscribedDomainCampaignsStartDateEndDate: t.procedure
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
  getV1EmailTagsResourceArn: t.procedure
    .input(type({ ResourceArn: 'string' }))
    .output(ListTagsForResourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1EmailAccountDedicatedIpsWarmup: t.procedure
    .input(
      type({
        'AutoWarmupEnabled?': type('boolean').describe(
          'Enables or disables the automatic warm-up feature for dedicated IP addresses that are associated with your Amazon Pinpoint account in the current AWS Region. Set to <code>true</code> to enable the automatic warm-up feature, or set to <code>false</code> to disable it.',
        ),
      }),
    )
    .output(PutAccountDedicatedIpWarmupAttributesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1EmailAccountSending: t.procedure
    .input(
      type({
        'SendingEnabled?': type('boolean').describe(
          "<p>Enables or disables your account's ability to send email. Set to <code>true</code> to enable email sending, or set to <code>false</code> to disable email sending.</p> <note> <p>If AWS paused your account's ability to send email, you can't use this operation to resume your account's ability to send email.</p> </note>",
        ),
      }),
    )
    .output(PutAccountSendingAttributesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1EmailConfigurationSetsConfigurationSetNameDeliveryOptions: t.procedure
    .input(
      type({
        ConfigurationSetName: type('string').describe(
          '<p>The name of a configuration set.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        ),
        'TlsPolicy?': type("'REQUIRE' | 'OPTIONAL'").describe(
          "Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS). If the value is <code>Require</code>, messages are only delivered if a TLS connection can be established. If the value is <code>Optional</code>, messages can be delivered in plain text if a TLS connection can't be established.",
        ),
        'SendingPoolName?': type('string').describe(
          'The name of the dedicated IP pool that you want to associate with the configuration set.',
        ),
      }),
    )
    .output(PutConfigurationSetDeliveryOptionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1EmailConfigurationSetsConfigurationSetNameReputationOptions: t.procedure
    .input(
      type({
        ConfigurationSetName: type('string').describe(
          '<p>The name of a configuration set.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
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
  putV1EmailConfigurationSetsConfigurationSetNameSending: t.procedure
    .input(
      type({
        ConfigurationSetName: type('string').describe(
          '<p>The name of a configuration set.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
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
  putV1EmailConfigurationSetsConfigurationSetNameTrackingOptions: t.procedure
    .input(
      type({
        ConfigurationSetName: type('string').describe(
          '<p>The name of a configuration set.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        ),
        'CustomRedirectDomain?': type('string').describe(
          'The domain that you want to use for tracking open and click events.',
        ),
      }),
    )
    .output(PutConfigurationSetTrackingOptionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1EmailDedicatedIpsIPPool: t.procedure
    .input(
      type({
        IP: type('string').describe(
          'A dedicated IP address that is associated with your Amazon Pinpoint account.',
        ),
        DestinationPoolName: type('string').describe('The name of a dedicated IP pool.'),
      }),
    )
    .output(PutDedicatedIpInPoolResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1EmailDedicatedIpsIPWarmup: t.procedure
    .input(
      type({
        IP: type('string').describe(
          'A dedicated IP address that is associated with your Amazon Pinpoint account.',
        ),
        WarmupPercentage: type('number.integer').describe(
          'The warm-up percentage that you want to associate with the dedicated IP address.',
        ),
      }),
    )
    .output(PutDedicatedIpWarmupAttributesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1EmailIdentitiesEmailIdentityDkim: t.procedure
    .input(
      type({
        EmailIdentity: 'string',
        'SigningEnabled?': type('boolean').describe(
          "<p>Sets the DKIM signing configuration for the identity.</p> <p>When you set this value <code>true</code>, then the messages that Amazon Pinpoint sends from the identity are DKIM-signed. When you set this value to <code>false</code>, then the messages that Amazon Pinpoint sends from the identity aren't DKIM-signed.</p>",
        ),
      }),
    )
    .output(PutEmailIdentityDkimAttributesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1EmailIdentitiesEmailIdentityFeedback: t.procedure
    .input(
      type({
        EmailIdentity: 'string',
        'EmailForwardingEnabled?': type('boolean').describe(
          "<p>Sets the feedback forwarding configuration for the identity.</p> <p>If the value is <code>true</code>, Amazon Pinpoint sends you email notifications when bounce or complaint events occur. Amazon Pinpoint sends this notification to the address that you specified in the Return-Path header of the original email.</p> <p>When you set this value to <code>false</code>, Amazon Pinpoint sends notifications through other mechanisms, such as by notifying an Amazon SNS topic or another event destination. You're required to have a method of tracking bounces and complaints. If you haven't set up another mechanism for receiving bounce or complaint notifications, Amazon Pinpoint sends an email notification when these events occur (even if this setting is disabled).</p>",
        ),
      }),
    )
    .output(PutEmailIdentityFeedbackAttributesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1EmailIdentitiesEmailIdentityMailFrom: t.procedure
    .input(
      type({
        EmailIdentity: 'string',
        'MailFromDomain?': type('string').describe(
          'The domain that you want to use as a MAIL FROM domain.',
        ),
        'BehaviorOnMxFailure?': type("'USE_DEFAULT_VALUE' | 'REJECT_MESSAGE'").describe(
          "<p>The action that you want Amazon Pinpoint to take if it can't read the required MX record for a custom MAIL FROM domain. When you set this value to <code>UseDefaultValue</code>, Amazon Pinpoint uses <i>amazonses.com</i> as the MAIL FROM domain. When you set this value to <code>RejectMessage</code>, Amazon Pinpoint returns a <code>MailFromDomainNotVerified</code> error, and doesn't attempt to deliver the email.</p> <p>These behaviors are taken when the custom MAIL FROM domain configuration is in the <code>Pending</code>, <code>Failed</code>, and <code>TemporaryFailure</code> states.</p>",
        ),
      }),
    )
    .output(PutEmailIdentityMailFromAttributesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1EmailOutboundEmails: t.procedure
    .input(
      type({
        'FromEmailAddress?': type('string').describe(
          'The email address that you want to use as the "From" address for the email. The address that you specify has to be verified. ',
        ),
        Destination: type({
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
        }).describe('An object that describes the recipients for an email.'),
        'ReplyToAddresses?': type(EmailAddressSchema)
          .array()
          .describe(
            'The "Reply-to" email addresses for the message. When the recipient replies to the message, each Reply-to address receives the reply.',
          ),
        'FeedbackForwardingEmailAddress?': type('string').describe(
          'The address that Amazon Pinpoint should send bounce and complaint notifications to.',
        ),
        Content: type({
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
        }).describe(
          'An object that defines the entire content of the email, including the message headers and the body content. You can create a simple email message, in which you specify the subject and the text and HTML versions of the message body. You can also create raw messages, in which you specify a complete MIME-formatted message. Raw messages can include attachments and custom headers.',
        ),
        'EmailTags?': type(MessageTagSchema).array().describe('A list of message tags.'),
        'ConfigurationSetName?': type('string').describe(
          '<p>The name of a configuration set.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        ),
      }),
    )
    .output(SendEmailResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1EmailTags: t.procedure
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
  deleteV1EmailTagsResourceArnTagKeys: t.procedure
    .input(type({ ResourceArn: 'string', TagKeys: type(TagKeySchema).array() }))
    .output(UntagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
