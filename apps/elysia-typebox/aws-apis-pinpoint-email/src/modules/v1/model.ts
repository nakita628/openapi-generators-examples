import { t, type UnwrapSchema } from 'elysia'
import {
  CloudWatchDestinationSchema,
  CustomRedirectDomainSchema,
  DomainDeliverabilityTrackingOptionSchema,
  EmailAddressSchema,
  EmailAddressListSchema,
  EnabledSchema,
  EventTypesSchema,
  KinesisFirehoseDestinationSchema,
  LastFreshStartSchema,
  MessageSchema,
  MessageTagSchema,
  PinpointDestinationSchema,
  PoolNameSchema,
  RawMessageSchema,
  SnsDestinationSchema,
  TagSchema,
  TemplateSchema,
  TlsPolicySchema,
} from '../../components/schemas'

export const V1Model = {
  ListConfigurationSetsQuery: t.Object({
    NextToken: t.Optional(t.String()),
    PageSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  ListConfigurationSetsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateConfigurationSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateConfigurationSetBody: t.Object({
    ConfigurationSetName: t.String({
      description:
        '<p>The name of a configuration set.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
    }),
    TrackingOptions: t.Optional(
      t.Object(
        {
          CustomRedirectDomain: t.Optional(t.Intersect([CustomRedirectDomainSchema, t.Unknown()])),
        },
        {
          description:
            "<p>An object that defines the tracking options for a configuration set. When you use Amazon Pinpoint to send an email, it contains an invisible image that's used to track when recipients open your email. If your email contains links, those links are changed slightly in order to track when recipients click them.</p> <p>These images and links include references to a domain operated by AWS. You can optionally configure Amazon Pinpoint to use a domain that you operate for these images and links.</p>",
        },
      ),
    ),
    DeliveryOptions: t.Optional(
      t.Object(
        {
          TlsPolicy: t.Optional(t.Intersect([TlsPolicySchema, t.Unknown()])),
          SendingPoolName: t.Optional(t.Intersect([PoolNameSchema, t.Unknown()])),
        },
        { description: 'Used to associate a configuration set with a dedicated IP pool.' },
      ),
    ),
    ReputationOptions: t.Optional(
      t.Object(
        {
          ReputationMetricsEnabled: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])),
          LastFreshStart: t.Optional(t.Intersect([LastFreshStartSchema, t.Unknown()])),
        },
        {
          description:
            'Enable or disable collection of reputation metrics for emails that you send using this configuration set in the current AWS Region. ',
        },
      ),
    ),
    SendingOptions: t.Optional(
      t.Object(
        { SendingEnabled: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])) },
        {
          description:
            'Used to enable or disable email sending for messages that use this configuration set in the current AWS Region.',
        },
      ),
    ),
    Tags: t.Optional(
      t.Array(TagSchema, {
        description:
          'An array of objects that define the tags (keys and values) that you want to associate with the configuration set.',
      }),
    ),
  }),
  GetConfigurationSetEventDestinationsParams: t.Object({
    ConfigurationSetName: t.String({
      description:
        '<p>The name of a configuration set.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
    }),
  }),
  GetConfigurationSetEventDestinationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateConfigurationSetEventDestinationParams: t.Object({
    ConfigurationSetName: t.String({
      description:
        '<p>The name of a configuration set.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
    }),
  }),
  CreateConfigurationSetEventDestinationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateConfigurationSetEventDestinationBody: t.Object({
    EventDestinationName: t.String({
      description:
        '<p>The name of an event destination.</p> <p>In Amazon Pinpoint, <i>events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
    }),
    EventDestination: t.Object(
      {
        Enabled: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])),
        MatchingEventTypes: t.Optional(t.Intersect([EventTypesSchema, t.Unknown()])),
        KinesisFirehoseDestination: t.Optional(
          t.Intersect([KinesisFirehoseDestinationSchema, t.Unknown()]),
        ),
        CloudWatchDestination: t.Optional(t.Intersect([CloudWatchDestinationSchema, t.Unknown()])),
        SnsDestination: t.Optional(t.Intersect([SnsDestinationSchema, t.Unknown()])),
        PinpointDestination: t.Optional(t.Intersect([PinpointDestinationSchema, t.Unknown()])),
      },
      {
        description:
          'An object that defines the event destination. Specifically, it defines which services receive events from emails sent using the configuration set that the event destination is associated with. Also defines the types of events that are sent to the event destination.',
      },
    ),
  }),
  ListDedicatedIpPoolsQuery: t.Object({
    NextToken: t.Optional(t.String()),
    PageSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  ListDedicatedIpPoolsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDedicatedIpPoolHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDedicatedIpPoolBody: t.Object({
    PoolName: t.String({ description: 'The name of a dedicated IP pool.' }),
    Tags: t.Optional(
      t.Array(TagSchema, {
        description:
          'An object that defines the tags (keys and values) that you want to associate with the pool.',
      }),
    ),
  }),
  CreateDeliverabilityTestReportHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDeliverabilityTestReportBody: t.Object({
    ReportName: t.Optional(
      t.String({
        description:
          'A name that helps you identify a report generated by the Deliverability dashboard.',
      }),
    ),
    FromEmailAddress: t.String({
      description:
        'The email address that the predictive inbox placement test email was sent from.',
    }),
    Content: t.Object(
      {
        Simple: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
        Raw: t.Optional(t.Intersect([RawMessageSchema, t.Unknown()])),
        Template: t.Optional(t.Intersect([TemplateSchema, t.Unknown()])),
      },
      {
        description:
          'An object that defines the entire content of the email, including the message headers and the body content. You can create a simple email message, in which you specify the subject and the text and HTML versions of the message body. You can also create raw messages, in which you specify a complete MIME-formatted message. Raw messages can include attachments and custom headers.',
      },
    ),
    Tags: t.Optional(
      t.Array(TagSchema, {
        description:
          'An array of objects that define the tags (keys and values) that you want to associate with the predictive inbox placement test.',
      }),
    ),
  }),
  ListEmailIdentitiesQuery: t.Object({
    NextToken: t.Optional(t.String()),
    PageSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  ListEmailIdentitiesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateEmailIdentityHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateEmailIdentityBody: t.Object({
    EmailIdentity: t.String({
      description: 'The email address or domain that you want to verify.',
    }),
    Tags: t.Optional(
      t.Array(TagSchema, {
        description:
          'An array of objects that define the tags (keys and values) that you want to associate with the email identity.',
      }),
    ),
  }),
  GetConfigurationSetParams: t.Object({
    ConfigurationSetName: t.String({
      description:
        '<p>The name of a configuration set.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
    }),
  }),
  GetConfigurationSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteConfigurationSetParams: t.Object({
    ConfigurationSetName: t.String({
      description:
        '<p>The name of a configuration set.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
    }),
  }),
  DeleteConfigurationSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateConfigurationSetEventDestinationParams: t.Object({
    ConfigurationSetName: t.String({
      description:
        '<p>The name of a configuration set.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
    }),
    EventDestinationName: t.String({
      description:
        '<p>The name of an event destination.</p> <p>In Amazon Pinpoint, <i>events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
    }),
  }),
  UpdateConfigurationSetEventDestinationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateConfigurationSetEventDestinationBody: t.Object({
    EventDestination: t.Object(
      {
        Enabled: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])),
        MatchingEventTypes: t.Optional(t.Intersect([EventTypesSchema, t.Unknown()])),
        KinesisFirehoseDestination: t.Optional(
          t.Intersect([KinesisFirehoseDestinationSchema, t.Unknown()]),
        ),
        CloudWatchDestination: t.Optional(t.Intersect([CloudWatchDestinationSchema, t.Unknown()])),
        SnsDestination: t.Optional(t.Intersect([SnsDestinationSchema, t.Unknown()])),
        PinpointDestination: t.Optional(t.Intersect([PinpointDestinationSchema, t.Unknown()])),
      },
      {
        description:
          'An object that defines the event destination. Specifically, it defines which services receive events from emails sent using the configuration set that the event destination is associated with. Also defines the types of events that are sent to the event destination.',
      },
    ),
  }),
  DeleteConfigurationSetEventDestinationParams: t.Object({
    ConfigurationSetName: t.String({
      description:
        '<p>The name of a configuration set.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
    }),
    EventDestinationName: t.String({
      description:
        '<p>The name of an event destination.</p> <p>In Amazon Pinpoint, <i>events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
    }),
  }),
  DeleteConfigurationSetEventDestinationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteDedicatedIpPoolParams: t.Object({
    PoolName: t.String({ description: 'The name of a dedicated IP pool.' }),
  }),
  DeleteDedicatedIpPoolHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetEmailIdentityParams: t.Object({ EmailIdentity: t.String() }),
  GetEmailIdentityHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteEmailIdentityParams: t.Object({ EmailIdentity: t.String() }),
  DeleteEmailIdentityHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetAccountHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetBlacklistReportsQuery: t.Object({
    BlacklistItemNames: t.Array(
      t.String({ description: 'An IP address that you want to obtain blacklist information for.' }),
    ),
  }),
  GetBlacklistReportsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetDedicatedIpParams: t.Object({
    IP: t.String({
      description: 'A dedicated IP address that is associated with your Amazon Pinpoint account.',
    }),
  }),
  GetDedicatedIpHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetDedicatedIpsQuery: t.Object({
    PoolName: t.Optional(t.String({ description: 'The name of a dedicated IP pool.' })),
    NextToken: t.Optional(t.String()),
    PageSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  GetDedicatedIpsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetDeliverabilityDashboardOptionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutDeliverabilityDashboardOptionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutDeliverabilityDashboardOptionBody: t.Object({
    DashboardEnabled: t.Boolean({
      description:
        'Specifies whether to enable the Deliverability dashboard for your Amazon Pinpoint account. To enable the dashboard, set this value to <code>true</code>.',
    }),
    SubscribedDomains: t.Optional(
      t.Array(DomainDeliverabilityTrackingOptionSchema, {
        description:
          'An object that contains information about the Deliverability dashboard subscription for a verified domain that you use to send email and currently has an active Deliverability dashboard subscription. If a Deliverability dashboard subscription is active for a domain, you gain access to reputation, inbox placement, and other metrics for the domain.',
      }),
    ),
  }),
  GetDeliverabilityTestReportParams: t.Object({
    ReportId: t.String({
      description: 'A unique string that identifies a Deliverability dashboard report.',
    }),
  }),
  GetDeliverabilityTestReportHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetDomainDeliverabilityCampaignParams: t.Object({ CampaignId: t.String() }),
  GetDomainDeliverabilityCampaignHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListDeliverabilityTestReportsQuery: t.Object({
    NextToken: t.Optional(t.String()),
    PageSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  ListDeliverabilityTestReportsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListDomainDeliverabilityCampaignsParams: t.Object({ SubscribedDomain: t.String() }),
  ListDomainDeliverabilityCampaignsQuery: t.Object({
    StartDate: t.Date(),
    EndDate: t.Date(),
    NextToken: t.Optional(t.String()),
    PageSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  ListDomainDeliverabilityCampaignsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListTagsForResourceQuery: t.Object({ ResourceArn: t.String() }),
  ListTagsForResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutAccountDedicatedIpWarmupAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutAccountDedicatedIpWarmupAttributesBody: t.Object({
    AutoWarmupEnabled: t.Optional(
      t.Boolean({
        description:
          'Enables or disables the automatic warm-up feature for dedicated IP addresses that are associated with your Amazon Pinpoint account in the current AWS Region. Set to <code>true</code> to enable the automatic warm-up feature, or set to <code>false</code> to disable it.',
      }),
    ),
  }),
  PutAccountSendingAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutAccountSendingAttributesBody: t.Object({
    SendingEnabled: t.Optional(
      t.Boolean({
        description:
          "<p>Enables or disables your account's ability to send email. Set to <code>true</code> to enable email sending, or set to <code>false</code> to disable email sending.</p> <note> <p>If AWS paused your account's ability to send email, you can't use this operation to resume your account's ability to send email.</p> </note>",
      }),
    ),
  }),
  PutConfigurationSetDeliveryOptionsParams: t.Object({
    ConfigurationSetName: t.String({
      description:
        '<p>The name of a configuration set.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
    }),
  }),
  PutConfigurationSetDeliveryOptionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutConfigurationSetDeliveryOptionsBody: t.Object({
    TlsPolicy: t.Optional(
      t.UnionEnum(['REQUIRE', 'OPTIONAL'], {
        description:
          "Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS). If the value is <code>Require</code>, messages are only delivered if a TLS connection can be established. If the value is <code>Optional</code>, messages can be delivered in plain text if a TLS connection can't be established.",
        default: undefined,
      }),
    ),
    SendingPoolName: t.Optional(
      t.String({
        description:
          'The name of the dedicated IP pool that you want to associate with the configuration set.',
      }),
    ),
  }),
  PutConfigurationSetReputationOptionsParams: t.Object({
    ConfigurationSetName: t.String({
      description:
        '<p>The name of a configuration set.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
    }),
  }),
  PutConfigurationSetReputationOptionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutConfigurationSetReputationOptionsBody: t.Object({
    ReputationMetricsEnabled: t.Optional(
      t.Boolean({
        description:
          'If <code>true</code>, tracking of reputation metrics is enabled for the configuration set. If <code>false</code>, tracking of reputation metrics is disabled for the configuration set.',
      }),
    ),
  }),
  PutConfigurationSetSendingOptionsParams: t.Object({
    ConfigurationSetName: t.String({
      description:
        '<p>The name of a configuration set.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
    }),
  }),
  PutConfigurationSetSendingOptionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutConfigurationSetSendingOptionsBody: t.Object({
    SendingEnabled: t.Optional(
      t.Boolean({
        description:
          'If <code>true</code>, email sending is enabled for the configuration set. If <code>false</code>, email sending is disabled for the configuration set.',
      }),
    ),
  }),
  PutConfigurationSetTrackingOptionsParams: t.Object({
    ConfigurationSetName: t.String({
      description:
        '<p>The name of a configuration set.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
    }),
  }),
  PutConfigurationSetTrackingOptionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutConfigurationSetTrackingOptionsBody: t.Object({
    CustomRedirectDomain: t.Optional(
      t.String({
        description: 'The domain that you want to use for tracking open and click events.',
      }),
    ),
  }),
  PutDedicatedIpInPoolParams: t.Object({
    IP: t.String({
      description: 'A dedicated IP address that is associated with your Amazon Pinpoint account.',
    }),
  }),
  PutDedicatedIpInPoolHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutDedicatedIpInPoolBody: t.Object({
    DestinationPoolName: t.String({ description: 'The name of a dedicated IP pool.' }),
  }),
  PutDedicatedIpWarmupAttributesParams: t.Object({
    IP: t.String({
      description: 'A dedicated IP address that is associated with your Amazon Pinpoint account.',
    }),
  }),
  PutDedicatedIpWarmupAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutDedicatedIpWarmupAttributesBody: t.Object({
    WarmupPercentage: t.Integer({
      maximum: 9007199254740991,
      description:
        'The warm-up percentage that you want to associate with the dedicated IP address.',
    }),
  }),
  PutEmailIdentityDkimAttributesParams: t.Object({ EmailIdentity: t.String() }),
  PutEmailIdentityDkimAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutEmailIdentityDkimAttributesBody: t.Object({
    SigningEnabled: t.Optional(
      t.Boolean({
        description:
          "<p>Sets the DKIM signing configuration for the identity.</p> <p>When you set this value <code>true</code>, then the messages that Amazon Pinpoint sends from the identity are DKIM-signed. When you set this value to <code>false</code>, then the messages that Amazon Pinpoint sends from the identity aren't DKIM-signed.</p>",
      }),
    ),
  }),
  PutEmailIdentityFeedbackAttributesParams: t.Object({ EmailIdentity: t.String() }),
  PutEmailIdentityFeedbackAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutEmailIdentityFeedbackAttributesBody: t.Object({
    EmailForwardingEnabled: t.Optional(
      t.Boolean({
        description:
          "<p>Sets the feedback forwarding configuration for the identity.</p> <p>If the value is <code>true</code>, Amazon Pinpoint sends you email notifications when bounce or complaint events occur. Amazon Pinpoint sends this notification to the address that you specified in the Return-Path header of the original email.</p> <p>When you set this value to <code>false</code>, Amazon Pinpoint sends notifications through other mechanisms, such as by notifying an Amazon SNS topic or another event destination. You're required to have a method of tracking bounces and complaints. If you haven't set up another mechanism for receiving bounce or complaint notifications, Amazon Pinpoint sends an email notification when these events occur (even if this setting is disabled).</p>",
      }),
    ),
  }),
  PutEmailIdentityMailFromAttributesParams: t.Object({ EmailIdentity: t.String() }),
  PutEmailIdentityMailFromAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutEmailIdentityMailFromAttributesBody: t.Object({
    MailFromDomain: t.Optional(
      t.String({ description: 'The domain that you want to use as a MAIL FROM domain.' }),
    ),
    BehaviorOnMxFailure: t.Optional(
      t.UnionEnum(['USE_DEFAULT_VALUE', 'REJECT_MESSAGE'], {
        description:
          "<p>The action that you want Amazon Pinpoint to take if it can't read the required MX record for a custom MAIL FROM domain. When you set this value to <code>UseDefaultValue</code>, Amazon Pinpoint uses <i>amazonses.com</i> as the MAIL FROM domain. When you set this value to <code>RejectMessage</code>, Amazon Pinpoint returns a <code>MailFromDomainNotVerified</code> error, and doesn't attempt to deliver the email.</p> <p>These behaviors are taken when the custom MAIL FROM domain configuration is in the <code>Pending</code>, <code>Failed</code>, and <code>TemporaryFailure</code> states.</p>",
        default: undefined,
      }),
    ),
  }),
  SendEmailHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  SendEmailBody: t.Object({
    FromEmailAddress: t.Optional(
      t.String({
        description:
          'The email address that you want to use as the "From" address for the email. The address that you specify has to be verified. ',
      }),
    ),
    Destination: t.Object(
      {
        ToAddresses: t.Optional(t.Intersect([EmailAddressListSchema, t.Unknown()])),
        CcAddresses: t.Optional(t.Intersect([EmailAddressListSchema, t.Unknown()])),
        BccAddresses: t.Optional(t.Intersect([EmailAddressListSchema, t.Unknown()])),
      },
      { description: 'An object that describes the recipients for an email.' },
    ),
    ReplyToAddresses: t.Optional(
      t.Array(EmailAddressSchema, {
        description:
          'The "Reply-to" email addresses for the message. When the recipient replies to the message, each Reply-to address receives the reply.',
      }),
    ),
    FeedbackForwardingEmailAddress: t.Optional(
      t.String({
        description:
          'The address that Amazon Pinpoint should send bounce and complaint notifications to.',
      }),
    ),
    Content: t.Object(
      {
        Simple: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
        Raw: t.Optional(t.Intersect([RawMessageSchema, t.Unknown()])),
        Template: t.Optional(t.Intersect([TemplateSchema, t.Unknown()])),
      },
      {
        description:
          'An object that defines the entire content of the email, including the message headers and the body content. You can create a simple email message, in which you specify the subject and the text and HTML versions of the message body. You can also create raw messages, in which you specify a complete MIME-formatted message. Raw messages can include attachments and custom headers.',
      },
    ),
    EmailTags: t.Optional(t.Array(MessageTagSchema, { description: 'A list of message tags.' })),
    ConfigurationSetName: t.Optional(
      t.String({
        description:
          '<p>The name of a configuration set.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
      }),
    ),
  }),
  TagResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  TagResourceBody: t.Object({
    ResourceArn: t.String({
      description:
        'The Amazon Resource Name (ARN) of the resource that you want to add one or more tags to.',
    }),
    Tags: t.Array(TagSchema, {
      description:
        'A list of the tags that you want to add to the resource. A tag consists of a required tag key (<code>Key</code>) and an associated tag value (<code>Value</code>). The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.',
    }),
  }),
  UntagResourceQuery: t.Object({ ResourceArn: t.String(), TagKeys: t.Array(t.String()) }),
  UntagResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
