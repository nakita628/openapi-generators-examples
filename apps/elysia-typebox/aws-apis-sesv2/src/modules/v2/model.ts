import { t, type UnwrapSchema } from 'elysia'
import {
  AdditionalContactEmailAddressSchema,
  BatchGetMetricDataQuerySchema,
  BulkEmailEntrySchema,
  CloudWatchDestinationSchema,
  ContactListDestinationSchema,
  ContactListNameSchema,
  CustomRedirectDomainSchema,
  DashboardAttributesSchema,
  DashboardOptionsSchema,
  DataFormatSchema,
  DkimSigningKeyLengthSchema,
  DomainDeliverabilityTrackingOptionSchema,
  EmailAddressSchema,
  EmailAddressListSchema,
  EmailTemplateHtmlSchema,
  EmailTemplateSubjectSchema,
  EmailTemplateTextSchema,
  EnabledSchema,
  EventTypesSchema,
  FeatureStatusSchema,
  GuardianAttributesSchema,
  GuardianOptionsSchema,
  KinesisFirehoseDestinationSchema,
  LastFreshStartSchema,
  ListRecommendationFilterValueSchema,
  MessageSchema,
  MessageTagSchema,
  PinpointDestinationSchema,
  PoolNameSchema,
  PrivateKeySchema,
  RawMessageSchema,
  S3UrlSchema,
  SelectorSchema,
  SnsDestinationSchema,
  SubscriptionStatusSchema,
  SuppressionListDestinationSchema,
  SuppressionListReasonSchema,
  SuppressionListReasonsSchema,
  TagSchema,
  TemplateSchema,
  TlsPolicySchema,
  TopicSchema,
  TopicFilterSchema,
  TopicNameSchema,
  TopicPreferenceSchema,
} from '../../components/schemas'

export const V2Model = {
  BatchGetMetricDataHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchGetMetricDataBody: t.Object({
    Queries: t.Array(BatchGetMetricDataQuerySchema, {
      minItems: 1,
      maxItems: 10,
      description: 'A list of queries for metrics to be retrieved.',
    }),
  }),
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
        '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
    }),
    TrackingOptions: t.Optional(
      t.Object(
        {
          CustomRedirectDomain: t.Optional(t.Intersect([CustomRedirectDomainSchema, t.Unknown()])),
        },
        {
          description:
            "<p>An object that defines the tracking options for a configuration set. When you use the Amazon SES API v2 to send an email, it contains an invisible image that's used to track when recipients open your email. If your email contains links, those links are changed slightly in order to track when recipients click them.</p> <p>These images and links include references to a domain operated by Amazon Web Services. You can optionally configure the Amazon SES to use a domain that you operate for these images and links.</p>",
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
            'Enable or disable collection of reputation metrics for emails that you send using this configuration set in the current Amazon Web Services Region. ',
        },
      ),
    ),
    SendingOptions: t.Optional(
      t.Object(
        { SendingEnabled: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])) },
        {
          description:
            'Used to enable or disable email sending for messages that use this configuration set in the current Amazon Web Services Region.',
        },
      ),
    ),
    Tags: t.Optional(
      t.Array(TagSchema, {
        description:
          'An array of objects that define the tags (keys and values) to associate with the configuration set.',
      }),
    ),
    SuppressionOptions: t.Optional(
      t.Object(
        { SuppressedReasons: t.Optional(t.Intersect([SuppressionListReasonsSchema, t.Unknown()])) },
        {
          description:
            'An object that contains information about the suppression list preferences for your account.',
        },
      ),
    ),
    VdmOptions: t.Optional(
      t.Object(
        {
          DashboardOptions: t.Optional(t.Intersect([DashboardOptionsSchema, t.Unknown()])),
          GuardianOptions: t.Optional(t.Intersect([GuardianOptionsSchema, t.Unknown()])),
        },
        {
          description:
            'An object that defines the VDM settings that apply to emails that you send using the configuration set.',
        },
      ),
    ),
  }),
  GetConfigurationSetEventDestinationsParams: t.Object({
    ConfigurationSetName: t.String({
      description:
        '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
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
        '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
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
        '<p>The name of an event destination.</p> <p> <i>Events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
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
  ListContactsParams: t.Object({ ContactListName: t.String() }),
  ListContactsQuery: t.Object({
    PageSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    NextToken: t.Optional(t.String()),
  }),
  ListContactsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListContactsBody: t.Object({
    Filter: t.Optional(
      t.Object(
        {
          FilteredStatus: t.Optional(t.Intersect([SubscriptionStatusSchema, t.Unknown()])),
          TopicFilter: t.Optional(t.Intersect([TopicFilterSchema, t.Unknown()])),
        },
        { description: 'A filter that can be applied to a list of contacts.' },
      ),
    ),
  }),
  CreateContactParams: t.Object({ ContactListName: t.String() }),
  CreateContactHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateContactBody: t.Object({
    EmailAddress: t.String({ description: "The contact's email address." }),
    TopicPreferences: t.Optional(
      t.Array(TopicPreferenceSchema, {
        description: "The contact's preferences for being opted-in to or opted-out of topics.",
      }),
    ),
    UnsubscribeAll: t.Optional(
      t.Boolean({
        description:
          'A boolean value status noting if the contact is unsubscribed from all contact list topics.',
      }),
    ),
    AttributesData: t.Optional(
      t.String({ description: 'The attribute data attached to a contact.' }),
    ),
  }),
  ListContactListsQuery: t.Object({
    PageSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    NextToken: t.Optional(t.String()),
  }),
  ListContactListsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateContactListHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateContactListBody: t.Object({
    ContactListName: t.String({ description: 'The name of the contact list.' }),
    Topics: t.Optional(
      t.Array(TopicSchema, {
        description:
          'An interest group, theme, or label within a list. A contact list can have multiple topics.',
      }),
    ),
    Description: t.Optional(
      t.String({ description: 'A description of what the contact list is about.' }),
    ),
    Tags: t.Optional(
      t.Array(TagSchema, { description: 'The tags associated with a contact list.' }),
    ),
  }),
  ListCustomVerificationEmailTemplatesQuery: t.Object({
    NextToken: t.Optional(t.String()),
    PageSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  ListCustomVerificationEmailTemplatesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateCustomVerificationEmailTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateCustomVerificationEmailTemplateBody: t.Object({
    TemplateName: t.String({
      minLength: 1,
      description:
        'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
    }),
    FromEmailAddress: t.String({
      description: 'The email address that the custom verification email is sent from.',
    }),
    TemplateSubject: t.String({ description: 'The subject line of the email.' }),
    TemplateContent: t.String({
      description: 'The content of the custom verification email template.',
    }),
    SuccessRedirectionURL: t.String({
      description:
        'The URL that the recipient of the verification email is sent to if his or her address is successfully verified.',
    }),
    FailureRedirectionURL: t.String({
      description:
        'The URL that the recipient of the verification email is sent to if his or her address is not successfully verified.',
    }),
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
    ScalingMode: t.Optional(
      t.UnionEnum(['STANDARD', 'MANAGED'], {
        description: 'The type of scaling mode.',
        default: undefined,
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
      minLength: 1,
      description: 'The email address or domain to verify.',
    }),
    Tags: t.Optional(
      t.Array(TagSchema, {
        description:
          'An array of objects that define the tags (keys and values) to associate with the email identity.',
      }),
    ),
    DkimSigningAttributes: t.Optional(
      t.Object(
        {
          DomainSigningSelector: t.Optional(t.Intersect([SelectorSchema, t.Unknown()])),
          DomainSigningPrivateKey: t.Optional(t.Intersect([PrivateKeySchema, t.Unknown()])),
          NextSigningKeyLength: t.Optional(t.Intersect([DkimSigningKeyLengthSchema, t.Unknown()])),
        },
        {
          description:
            'An object that contains configuration for Bring Your Own DKIM (BYODKIM), or, for Easy DKIM',
        },
      ),
    ),
    ConfigurationSetName: t.Optional(
      t.String({
        description:
          '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
      }),
    ),
  }),
  UpdateEmailIdentityPolicyParams: t.Object({
    EmailIdentity: t.String({ minLength: 1 }),
    PolicyName: t.String({
      minLength: 1,
      maxLength: 64,
      description:
        '<p>The name of the policy.</p> <p>The policy name cannot exceed 64 characters and can only include alphanumeric characters, dashes, and underscores.</p>',
    }),
  }),
  UpdateEmailIdentityPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateEmailIdentityPolicyBody: t.Object({
    Policy: t.String({
      minLength: 1,
      description:
        '<p>The text of the policy in JSON format. The policy cannot exceed 4 KB.</p> <p>For information about the syntax of sending authorization policies, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
    }),
  }),
  CreateEmailIdentityPolicyParams: t.Object({
    EmailIdentity: t.String({ minLength: 1 }),
    PolicyName: t.String({
      minLength: 1,
      maxLength: 64,
      description:
        '<p>The name of the policy.</p> <p>The policy name cannot exceed 64 characters and can only include alphanumeric characters, dashes, and underscores.</p>',
    }),
  }),
  CreateEmailIdentityPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateEmailIdentityPolicyBody: t.Object({
    Policy: t.String({
      minLength: 1,
      description:
        '<p>The text of the policy in JSON format. The policy cannot exceed 4 KB.</p> <p>For information about the syntax of sending authorization policies, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
    }),
  }),
  DeleteEmailIdentityPolicyParams: t.Object({
    EmailIdentity: t.String({ minLength: 1 }),
    PolicyName: t.String({
      minLength: 1,
      maxLength: 64,
      description:
        '<p>The name of the policy.</p> <p>The policy name cannot exceed 64 characters and can only include alphanumeric characters, dashes, and underscores.</p>',
    }),
  }),
  DeleteEmailIdentityPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListEmailTemplatesQuery: t.Object({
    NextToken: t.Optional(t.String()),
    PageSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  ListEmailTemplatesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateEmailTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateEmailTemplateBody: t.Object({
    TemplateName: t.String({
      minLength: 1,
      description:
        'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
    }),
    TemplateContent: t.Object(
      {
        Subject: t.Optional(t.Intersect([EmailTemplateSubjectSchema, t.Unknown()])),
        Text: t.Optional(t.Intersect([EmailTemplateTextSchema, t.Unknown()])),
        Html: t.Optional(t.Intersect([EmailTemplateHtmlSchema, t.Unknown()])),
      },
      {
        description:
          'The content of the email, composed of a subject line, an HTML part, and a text-only part.',
      },
    ),
  }),
  ListImportJobsQuery: t.Object({
    NextToken: t.Optional(t.String()),
    PageSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  ListImportJobsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListImportJobsBody: t.Object({
    ImportDestinationType: t.Optional(
      t.UnionEnum(['SUPPRESSION_LIST', 'CONTACT_LIST'], {
        description:
          'The destination of the import job, which can be used to list import jobs that have a certain <code>ImportDestinationType</code>.',
        default: undefined,
      }),
    ),
  }),
  CreateImportJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateImportJobBody: t.Object({
    ImportDestination: t.Object(
      {
        SuppressionListDestination: t.Optional(
          t.Intersect([SuppressionListDestinationSchema, t.Unknown()]),
        ),
        ContactListDestination: t.Optional(
          t.Intersect([ContactListDestinationSchema, t.Unknown()]),
        ),
      },
      {
        description:
          'An object that contains details about the resource destination the import job is going to target.',
      },
    ),
    ImportDataSource: t.Object(
      {
        S3Url: t.Optional(t.Intersect([S3UrlSchema, t.Unknown()])),
        DataFormat: t.Optional(t.Intersect([DataFormatSchema, t.Unknown()])),
      },
      { description: 'An object that contains details about the data source of the import job.' },
    ),
  }),
  GetConfigurationSetParams: t.Object({
    ConfigurationSetName: t.String({
      description:
        '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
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
        '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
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
        '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
    }),
    EventDestinationName: t.String({
      description:
        '<p>The name of an event destination.</p> <p> <i>Events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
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
        '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
    }),
    EventDestinationName: t.String({
      description:
        '<p>The name of an event destination.</p> <p> <i>Events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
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
  GetContactParams: t.Object({ ContactListName: t.String(), EmailAddress: t.String() }),
  GetContactHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateContactParams: t.Object({ ContactListName: t.String(), EmailAddress: t.String() }),
  UpdateContactHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateContactBody: t.Object({
    TopicPreferences: t.Optional(
      t.Array(TopicPreferenceSchema, {
        description: "The contact's preference for being opted-in to or opted-out of a topic.",
      }),
    ),
    UnsubscribeAll: t.Optional(
      t.Boolean({
        description:
          'A boolean value status noting if the contact is unsubscribed from all contact list topics.',
      }),
    ),
    AttributesData: t.Optional(
      t.String({ description: 'The attribute data attached to a contact.' }),
    ),
  }),
  DeleteContactParams: t.Object({ ContactListName: t.String(), EmailAddress: t.String() }),
  DeleteContactHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetContactListParams: t.Object({ ContactListName: t.String() }),
  GetContactListHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateContactListParams: t.Object({ ContactListName: t.String() }),
  UpdateContactListHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateContactListBody: t.Object({
    Topics: t.Optional(
      t.Array(TopicSchema, {
        description:
          'An interest group, theme, or label within a list. A contact list can have multiple topics.',
      }),
    ),
    Description: t.Optional(
      t.String({ description: 'A description of what the contact list is about.' }),
    ),
  }),
  DeleteContactListParams: t.Object({ ContactListName: t.String() }),
  DeleteContactListHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetCustomVerificationEmailTemplateParams: t.Object({
    TemplateName: t.String({
      minLength: 1,
      description:
        'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
    }),
  }),
  GetCustomVerificationEmailTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateCustomVerificationEmailTemplateParams: t.Object({
    TemplateName: t.String({
      minLength: 1,
      description:
        'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
    }),
  }),
  UpdateCustomVerificationEmailTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateCustomVerificationEmailTemplateBody: t.Object({
    FromEmailAddress: t.String({
      description: 'The email address that the custom verification email is sent from.',
    }),
    TemplateSubject: t.String({ description: 'The subject line of the email.' }),
    TemplateContent: t.String({
      description: 'The content of the custom verification email template.',
    }),
    SuccessRedirectionURL: t.String({
      description:
        'The URL that the recipient of the verification email is sent to if his or her address is successfully verified.',
    }),
    FailureRedirectionURL: t.String({
      description:
        'The URL that the recipient of the verification email is sent to if his or her address is not successfully verified.',
    }),
  }),
  DeleteCustomVerificationEmailTemplateParams: t.Object({
    TemplateName: t.String({
      minLength: 1,
      description:
        'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
    }),
  }),
  DeleteCustomVerificationEmailTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetDedicatedIpPoolParams: t.Object({
    PoolName: t.String({ description: 'The name of a dedicated IP pool.' }),
  }),
  GetDedicatedIpPoolHeaders: t.Object({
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
  GetEmailIdentityParams: t.Object({ EmailIdentity: t.String({ minLength: 1 }) }),
  GetEmailIdentityHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteEmailIdentityParams: t.Object({ EmailIdentity: t.String({ minLength: 1 }) }),
  DeleteEmailIdentityHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetEmailTemplateParams: t.Object({
    TemplateName: t.String({
      minLength: 1,
      description:
        'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
    }),
  }),
  GetEmailTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateEmailTemplateParams: t.Object({
    TemplateName: t.String({
      minLength: 1,
      description:
        'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
    }),
  }),
  UpdateEmailTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateEmailTemplateBody: t.Object({
    TemplateContent: t.Object(
      {
        Subject: t.Optional(t.Intersect([EmailTemplateSubjectSchema, t.Unknown()])),
        Text: t.Optional(t.Intersect([EmailTemplateTextSchema, t.Unknown()])),
        Html: t.Optional(t.Intersect([EmailTemplateHtmlSchema, t.Unknown()])),
      },
      {
        description:
          'The content of the email, composed of a subject line, an HTML part, and a text-only part.',
      },
    ),
  }),
  DeleteEmailTemplateParams: t.Object({
    TemplateName: t.String({
      minLength: 1,
      description:
        'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
    }),
  }),
  DeleteEmailTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetSuppressedDestinationParams: t.Object({ EmailAddress: t.String() }),
  GetSuppressedDestinationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteSuppressedDestinationParams: t.Object({ EmailAddress: t.String() }),
  DeleteSuppressedDestinationHeaders: t.Object({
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
  GetDedicatedIpParams: t.Object({ IP: t.String({ description: 'An IPv4 address.' }) }),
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
        'Specifies whether to enable the Deliverability dashboard. To enable the dashboard, set this value to <code>true</code>.',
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
  GetEmailIdentityPoliciesParams: t.Object({ EmailIdentity: t.String({ minLength: 1 }) }),
  GetEmailIdentityPoliciesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetImportJobParams: t.Object({
    JobId: t.String({ minLength: 1, description: 'A string that represents the import job ID.' }),
  }),
  GetImportJobHeaders: t.Object({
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
  ListRecommendationsQuery: t.Object({
    PageSize: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListRecommendationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListRecommendationsBody: t.Object({
    Filter: t.Optional(
      t.Record(t.String(), ListRecommendationFilterValueSchema, {
        minProperties: 1,
        maxProperties: 2,
        description:
          'An object that contains mapping between <code>ListRecommendationsFilterKey</code> and <code>ListRecommendationFilterValue</code> to filter by.',
      }),
    ),
    NextToken: t.Optional(
      t.String({
        description:
          'A token returned from a previous call to <code>ListRecommendations</code> to indicate the position in the list of recommendations.',
      }),
    ),
    PageSize: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          '<p>The number of results to show in a single call to <code>ListRecommendations</code>. If the number of results is larger than the number you specified in this parameter, then the response includes a <code>NextToken</code> element, which you can use to obtain additional results.</p> <p>The value you specify has to be at least 1, and can be no more than 100.</p>',
      }),
    ),
  }),
  ListSuppressedDestinationsQuery: t.Object({
    Reason: t.Optional(
      t.Array(
        t.UnionEnum(['BOUNCE', 'COMPLAINT'], {
          description:
            '<p>The reason that the address was added to the suppression list for your account. The value can be one of the following:</p> <ul> <li> <p> <code>COMPLAINT</code> – Amazon SES added an email address to the suppression list for your account because a message sent to that address results in a complaint.</p> </li> <li> <p> <code>BOUNCE</code> – Amazon SES added an email address to the suppression list for your account because a message sent to that address results in a hard bounce.</p> </li> </ul>',
          default: undefined,
        }),
      ),
    ),
    StartDate: t.Optional(t.Date()),
    EndDate: t.Optional(t.Date()),
    NextToken: t.Optional(t.String()),
    PageSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  ListSuppressedDestinationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutSuppressedDestinationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutSuppressedDestinationBody: t.Object({
    EmailAddress: t.String({
      description:
        'The email address that should be added to the suppression list for your account.',
    }),
    Reason: t.UnionEnum(['BOUNCE', 'COMPLAINT'], {
      description:
        '<p>The reason that the address was added to the suppression list for your account. The value can be one of the following:</p> <ul> <li> <p> <code>COMPLAINT</code> – Amazon SES added an email address to the suppression list for your account because a message sent to that address results in a complaint.</p> </li> <li> <p> <code>BOUNCE</code> – Amazon SES added an email address to the suppression list for your account because a message sent to that address results in a hard bounce.</p> </li> </ul>',
      default: undefined,
    }),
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
          'Enables or disables the automatic warm-up feature for dedicated IP addresses that are associated with your Amazon SES account in the current Amazon Web Services Region. Set to <code>true</code> to enable the automatic warm-up feature, or set to <code>false</code> to disable it.',
      }),
    ),
  }),
  PutAccountDetailsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutAccountDetailsBody: t.Object({
    MailType: t.UnionEnum(['MARKETING', 'TRANSACTIONAL'], {
      description: 'The type of email your account will send.',
      default: undefined,
    }),
    WebsiteURL: t.String({
      pattern: '^(([^:/?#]+):)?(//([^/?#]*))?([^?#]*)(\\?([^#]*))?(#(.*))?',
      minLength: 1,
      maxLength: 1000,
      description:
        'The URL of your website. This information helps us better understand the type of content that you plan to send.',
    }),
    ContactLanguage: t.Optional(
      t.UnionEnum(['EN', 'JA'], {
        description: 'The language you would prefer to be contacted with.',
        default: undefined,
      }),
    ),
    UseCaseDescription: t.String({
      minLength: 1,
      maxLength: 5000,
      description: 'A description of the types of email that you plan to send.',
    }),
    AdditionalContactEmailAddresses: t.Optional(
      t.Array(AdditionalContactEmailAddressSchema, {
        minItems: 1,
        maxItems: 4,
        description:
          'Additional email addresses that you would like to be notified regarding Amazon SES matters.',
      }),
    ),
    ProductionAccessEnabled: t.Optional(
      t.Boolean({
        description:
          '<p>Indicates whether or not your account should have production access in the current Amazon Web Services Region.</p> <p>If the value is <code>false</code>, then your account is in the <i>sandbox</i>. When your account is in the sandbox, you can only send email to verified identities. Additionally, the maximum number of emails you can send in a 24-hour period (your sending quota) is 200, and the maximum number of emails you can send per second (your maximum sending rate) is 1.</p> <p>If the value is <code>true</code>, then your account has production access. When your account has production access, you can send email to any address. The sending quota and maximum sending rate for your account vary based on your specific use case.</p>',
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
          "<p>Enables or disables your account's ability to send email. Set to <code>true</code> to enable email sending, or set to <code>false</code> to disable email sending.</p> <note> <p>If Amazon Web Services paused your account's ability to send email, you can't use this operation to resume your account's ability to send email.</p> </note>",
      }),
    ),
  }),
  PutAccountSuppressionAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutAccountSuppressionAttributesBody: t.Object({
    SuppressedReasons: t.Optional(
      t.Array(SuppressionListReasonSchema, {
        description:
          '<p>A list that contains the reasons that email addresses will be automatically added to the suppression list for your account. This list can contain any or all of the following:</p> <ul> <li> <p> <code>COMPLAINT</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a complaint.</p> </li> <li> <p> <code>BOUNCE</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a hard bounce.</p> </li> </ul>',
      }),
    ),
  }),
  PutAccountVdmAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutAccountVdmAttributesBody: t.Object({
    VdmAttributes: t.Object(
      {
        VdmEnabled: t.Optional(t.Intersect([FeatureStatusSchema, t.Unknown()])),
        DashboardAttributes: t.Optional(t.Intersect([DashboardAttributesSchema, t.Unknown()])),
        GuardianAttributes: t.Optional(t.Intersect([GuardianAttributesSchema, t.Unknown()])),
      },
      { description: 'The VDM attributes that apply to your Amazon SES account.' },
    ),
  }),
  PutConfigurationSetDeliveryOptionsParams: t.Object({
    ConfigurationSetName: t.String({
      description:
        '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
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
        description: 'The name of the dedicated IP pool to associate with the configuration set.',
      }),
    ),
  }),
  PutConfigurationSetReputationOptionsParams: t.Object({
    ConfigurationSetName: t.String({
      description:
        '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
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
        '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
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
  PutConfigurationSetSuppressionOptionsParams: t.Object({
    ConfigurationSetName: t.String({
      description:
        '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
    }),
  }),
  PutConfigurationSetSuppressionOptionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutConfigurationSetSuppressionOptionsBody: t.Object({
    SuppressedReasons: t.Optional(
      t.Array(SuppressionListReasonSchema, {
        description:
          '<p>A list that contains the reasons that email addresses are automatically added to the suppression list for your account. This list can contain any or all of the following:</p> <ul> <li> <p> <code>COMPLAINT</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a complaint.</p> </li> <li> <p> <code>BOUNCE</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a hard bounce.</p> </li> </ul>',
      }),
    ),
  }),
  PutConfigurationSetTrackingOptionsParams: t.Object({
    ConfigurationSetName: t.String({
      description:
        '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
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
      t.String({ description: 'The domain to use for tracking open and click events.' }),
    ),
  }),
  PutConfigurationSetVdmOptionsParams: t.Object({
    ConfigurationSetName: t.String({
      description:
        '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
    }),
  }),
  PutConfigurationSetVdmOptionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutConfigurationSetVdmOptionsBody: t.Object({
    VdmOptions: t.Optional(
      t.Object(
        {
          DashboardOptions: t.Optional(t.Intersect([DashboardOptionsSchema, t.Unknown()])),
          GuardianOptions: t.Optional(t.Intersect([GuardianOptionsSchema, t.Unknown()])),
        },
        {
          description:
            'An object that defines the VDM settings that apply to emails that you send using the configuration set.',
        },
      ),
    ),
  }),
  PutDedicatedIpInPoolParams: t.Object({ IP: t.String({ description: 'An IPv4 address.' }) }),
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
  PutDedicatedIpPoolScalingAttributesParams: t.Object({
    PoolName: t.String({ description: 'The name of a dedicated IP pool.' }),
  }),
  PutDedicatedIpPoolScalingAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutDedicatedIpPoolScalingAttributesBody: t.Object({
    ScalingMode: t.UnionEnum(['STANDARD', 'MANAGED'], {
      description:
        '<p>The scaling mode to apply to the dedicated IP pool.</p> <note> <p>Changing the scaling mode from <code>MANAGED</code> to <code>STANDARD</code> is not supported.</p> </note>',
      default: undefined,
    }),
  }),
  PutDedicatedIpWarmupAttributesParams: t.Object({
    IP: t.String({ description: 'An IPv4 address.' }),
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
  PutEmailIdentityConfigurationSetAttributesParams: t.Object({
    EmailIdentity: t.String({ minLength: 1 }),
  }),
  PutEmailIdentityConfigurationSetAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutEmailIdentityConfigurationSetAttributesBody: t.Object({
    ConfigurationSetName: t.Optional(
      t.String({
        description:
          '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
      }),
    ),
  }),
  PutEmailIdentityDkimAttributesParams: t.Object({ EmailIdentity: t.String({ minLength: 1 }) }),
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
          '<p>Sets the DKIM signing configuration for the identity.</p> <p>When you set this value <code>true</code>, then the messages that are sent from the identity are signed using DKIM. If you set this value to <code>false</code>, your messages are sent without DKIM signing.</p>',
      }),
    ),
  }),
  PutEmailIdentityFeedbackAttributesParams: t.Object({ EmailIdentity: t.String({ minLength: 1 }) }),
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
          "<p>Sets the feedback forwarding configuration for the identity.</p> <p>If the value is <code>true</code>, you receive email notifications when bounce or complaint events occur. These notifications are sent to the address that you specified in the <code>Return-Path</code> header of the original email.</p> <p>You're required to have a method of tracking bounces and complaints. If you haven't set up another mechanism for receiving bounce or complaint notifications (for example, by setting up an event destination), you receive an email notification when these events occur (even if this setting is disabled).</p>",
      }),
    ),
  }),
  PutEmailIdentityMailFromAttributesParams: t.Object({ EmailIdentity: t.String({ minLength: 1 }) }),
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
      t.String({ description: 'The domain to use as a MAIL FROM domain.' }),
    ),
    BehaviorOnMxFailure: t.Optional(
      t.UnionEnum(['USE_DEFAULT_VALUE', 'REJECT_MESSAGE'], {
        description:
          "<p>The action to take if the required MX record can't be found when you send an email. When you set this value to <code>UseDefaultValue</code>, the mail is sent using <i>amazonses.com</i> as the MAIL FROM domain. When you set this value to <code>RejectMessage</code>, the Amazon SES API v2 returns a <code>MailFromDomainNotVerified</code> error, and doesn't attempt to deliver the email.</p> <p>These behaviors are taken when the custom MAIL FROM domain configuration is in the <code>Pending</code>, <code>Failed</code>, and <code>TemporaryFailure</code> states.</p>",
        default: undefined,
      }),
    ),
  }),
  SendBulkEmailHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  SendBulkEmailBody: t.Object({
    FromEmailAddress: t.Optional(
      t.String({
        description:
          'The email address to use as the "From" address for the email. The address that you specify has to be verified.',
      }),
    ),
    FromEmailAddressIdentityArn: t.Optional(
      t.String({
        description:
          '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>FromEmailAddress</code> parameter.</p> <p>For example, if the owner of example.com (which has ARN arn:aws:ses:us-east-1:123456789012:identity/example.com) attaches a policy to it that authorizes you to use sender@example.com, then you would specify the <code>FromEmailAddressIdentityArn</code> to be arn:aws:ses:us-east-1:123456789012:identity/example.com, and the <code>FromEmailAddress</code> to be sender@example.com.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
      }),
    ),
    ReplyToAddresses: t.Optional(
      t.Array(EmailAddressSchema, {
        description:
          'The "Reply-to" email addresses for the message. When the recipient replies to the message, each Reply-to address receives the reply.',
      }),
    ),
    FeedbackForwardingEmailAddress: t.Optional(
      t.String({
        description: 'The address that you want bounce and complaint notifications to be sent to.',
      }),
    ),
    FeedbackForwardingEmailAddressIdentityArn: t.Optional(
      t.String({
        description:
          '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>FeedbackForwardingEmailAddress</code> parameter.</p> <p>For example, if the owner of example.com (which has ARN arn:aws:ses:us-east-1:123456789012:identity/example.com) attaches a policy to it that authorizes you to use feedback@example.com, then you would specify the <code>FeedbackForwardingEmailAddressIdentityArn</code> to be arn:aws:ses:us-east-1:123456789012:identity/example.com, and the <code>FeedbackForwardingEmailAddress</code> to be feedback@example.com.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
      }),
    ),
    DefaultEmailTags: t.Optional(
      t.Array(MessageTagSchema, { description: 'A list of message tags.' }),
    ),
    DefaultContent: t.Object(
      { Template: t.Optional(t.Intersect([TemplateSchema, t.Unknown()])) },
      {
        description:
          'An object that contains the body of the message. You can specify a template message.',
      },
    ),
    BulkEmailEntries: t.Array(BulkEmailEntrySchema, {
      description: 'A list of <code>BulkEmailEntry</code> objects.',
    }),
    ConfigurationSetName: t.Optional(
      t.String({
        description:
          '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
      }),
    ),
  }),
  SendCustomVerificationEmailHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  SendCustomVerificationEmailBody: t.Object({
    EmailAddress: t.String({ description: 'The email address to verify.' }),
    TemplateName: t.String({
      minLength: 1,
      description:
        'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
    }),
    ConfigurationSetName: t.Optional(
      t.String({
        description:
          '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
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
          'The email address to use as the "From" address for the email. The address that you specify has to be verified. ',
      }),
    ),
    FromEmailAddressIdentityArn: t.Optional(
      t.String({
        description:
          '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>FromEmailAddress</code> parameter.</p> <p>For example, if the owner of example.com (which has ARN arn:aws:ses:us-east-1:123456789012:identity/example.com) attaches a policy to it that authorizes you to use sender@example.com, then you would specify the <code>FromEmailAddressIdentityArn</code> to be arn:aws:ses:us-east-1:123456789012:identity/example.com, and the <code>FromEmailAddress</code> to be sender@example.com.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p> <p>For Raw emails, the <code>FromEmailAddressIdentityArn</code> value overrides the X-SES-SOURCE-ARN and X-SES-FROM-ARN headers specified in raw email message content.</p>',
      }),
    ),
    Destination: t.Optional(
      t.Object(
        {
          ToAddresses: t.Optional(t.Intersect([EmailAddressListSchema, t.Unknown()])),
          CcAddresses: t.Optional(t.Intersect([EmailAddressListSchema, t.Unknown()])),
          BccAddresses: t.Optional(t.Intersect([EmailAddressListSchema, t.Unknown()])),
        },
        {
          description:
            '<p>An object that describes the recipients for an email.</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in <a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the <i>local part</i> of a destination email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the <i>domain part</i> of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>.</p> </note>',
        },
      ),
    ),
    ReplyToAddresses: t.Optional(
      t.Array(EmailAddressSchema, {
        description:
          'The "Reply-to" email addresses for the message. When the recipient replies to the message, each Reply-to address receives the reply.',
      }),
    ),
    FeedbackForwardingEmailAddress: t.Optional(
      t.String({
        description: 'The address that you want bounce and complaint notifications to be sent to.',
      }),
    ),
    FeedbackForwardingEmailAddressIdentityArn: t.Optional(
      t.String({
        description:
          '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>FeedbackForwardingEmailAddress</code> parameter.</p> <p>For example, if the owner of example.com (which has ARN arn:aws:ses:us-east-1:123456789012:identity/example.com) attaches a policy to it that authorizes you to use feedback@example.com, then you would specify the <code>FeedbackForwardingEmailAddressIdentityArn</code> to be arn:aws:ses:us-east-1:123456789012:identity/example.com, and the <code>FeedbackForwardingEmailAddress</code> to be feedback@example.com.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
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
          '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
      }),
    ),
    ListManagementOptions: t.Optional(
      t.Object(
        {
          ContactListName: t.Optional(t.Intersect([ContactListNameSchema, t.Unknown()])),
          TopicName: t.Optional(t.Intersect([TopicNameSchema, t.Unknown()])),
        },
        {
          description:
            'An object used to specify a list or topic to which an email belongs, which will be used when a contact chooses to unsubscribe.',
        },
      ),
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
  TestRenderEmailTemplateParams: t.Object({
    TemplateName: t.String({
      minLength: 1,
      description:
        'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
    }),
  }),
  TestRenderEmailTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  TestRenderEmailTemplateBody: t.Object({
    TemplateData: t.String({
      maxLength: 262144,
      description:
        'An object that defines the values to use for message variables in the template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the value to use for that variable.',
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

export type V2Model = { [k in keyof typeof V2Model]: UnwrapSchema<(typeof V2Model)[k]> }
