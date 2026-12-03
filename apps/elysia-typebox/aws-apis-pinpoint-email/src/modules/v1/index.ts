import { Elysia } from 'elysia'
import {
  AccountSuspendedExceptionSchema,
  AlreadyExistsExceptionSchema,
  AmazonResourceNameSchema,
  BadRequestExceptionSchema,
  BehaviorOnMxFailureSchema,
  BlacklistEntriesSchema,
  BlacklistEntrySchema,
  BlacklistReportSchema,
  BlacklistingDescriptionSchema,
  BodySchema,
  CampaignIdSchema,
  CharsetSchema,
  CloudWatchDestinationSchema,
  CloudWatchDimensionConfigurationSchema,
  CloudWatchDimensionConfigurationsSchema,
  ConcurrentModificationExceptionSchema,
  ConfigurationSetNameSchema,
  ConfigurationSetNameListSchema,
  ContentSchema,
  CreateConfigurationSetEventDestinationResponseSchema,
  CreateConfigurationSetResponseSchema,
  CreateDedicatedIpPoolResponseSchema,
  CreateDeliverabilityTestReportResponseSchema,
  CreateEmailIdentityResponseSchema,
  CustomRedirectDomainSchema,
  DedicatedIpSchema,
  DedicatedIpListSchema,
  DefaultDimensionValueSchema,
  DeleteConfigurationSetEventDestinationResponseSchema,
  DeleteConfigurationSetResponseSchema,
  DeleteDedicatedIpPoolResponseSchema,
  DeleteEmailIdentityResponseSchema,
  DeliverabilityDashboardAccountStatusSchema,
  DeliverabilityTestReportSchema,
  DeliverabilityTestReportsSchema,
  DeliverabilityTestStatusSchema,
  DeliverabilityTestSubjectSchema,
  DeliveryOptionsSchema,
  DimensionNameSchema,
  DimensionValueSourceSchema,
  DkimAttributesSchema,
  DkimStatusSchema,
  DnsTokenSchema,
  DnsTokenListSchema,
  DomainSchema,
  DomainDeliverabilityCampaignSchema,
  DomainDeliverabilityCampaignListSchema,
  DomainDeliverabilityTrackingOptionSchema,
  DomainDeliverabilityTrackingOptionsSchema,
  EmailAddressSchema,
  EmailAddressListSchema,
  EnabledSchema,
  EspSchema,
  EspsSchema,
  EventDestinationSchema,
  EventDestinationNameSchema,
  EventDestinationsSchema,
  EventTypeSchema,
  EventTypesSchema,
  GeneralEnforcementStatusSchema,
  GetAccountResponseSchema,
  GetBlacklistReportsResponseSchema,
  GetConfigurationSetEventDestinationsResponseSchema,
  GetConfigurationSetResponseSchema,
  GetDedicatedIpResponseSchema,
  GetDedicatedIpsResponseSchema,
  GetDeliverabilityDashboardOptionsResponseSchema,
  GetDeliverabilityTestReportResponseSchema,
  GetDomainDeliverabilityCampaignResponseSchema,
  GetEmailIdentityResponseSchema,
  IdentitySchema,
  IdentityInfoSchema,
  IdentityInfoListSchema,
  IdentityTypeSchema,
  ImageUrlSchema,
  InboxPlacementTrackingOptionSchema,
  IpSchema,
  IpListSchema,
  IspNameSchema,
  IspNameListSchema,
  IspPlacementSchema,
  IspPlacementsSchema,
  KinesisFirehoseDestinationSchema,
  LastFreshStartSchema,
  LimitExceededExceptionSchema,
  ListConfigurationSetsResponseSchema,
  ListDedicatedIpPoolsResponseSchema,
  ListDeliverabilityTestReportsResponseSchema,
  ListDomainDeliverabilityCampaignsResponseSchema,
  ListEmailIdentitiesResponseSchema,
  ListOfDedicatedIpPoolsSchema,
  ListTagsForResourceResponseSchema,
  MailFromAttributesSchema,
  MailFromDomainNameSchema,
  MailFromDomainNotVerifiedExceptionSchema,
  MailFromDomainStatusSchema,
  Max24HourSendSchema,
  MaxSendRateSchema,
  MessageSchema,
  MessageContentSchema,
  MessageDataSchema,
  MessageRejectedSchema,
  MessageTagSchema,
  MessageTagNameSchema,
  MessageTagValueSchema,
  NextTokenSchema,
  NotFoundExceptionSchema,
  OutboundMessageIdSchema,
  PercentageSchema,
  Percentage100WrapperSchema,
  PinpointDestinationSchema,
  PlacementStatisticsSchema,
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
  RawMessageDataSchema,
  RblNameSchema,
  ReportIdSchema,
  ReportNameSchema,
  ReputationOptionsSchema,
  SendEmailResponseSchema,
  SendQuotaSchema,
  SendingOptionsSchema,
  SendingPausedExceptionSchema,
  SentLast24HoursSchema,
  SnsDestinationSchema,
  SubjectSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagResourceResponseSchema,
  TagValueSchema,
  TemplateSchema,
  TemplateArnSchema,
  TemplateDataSchema,
  TimestampSchema,
  TlsPolicySchema,
  TooManyRequestsExceptionSchema,
  TrackingOptionsSchema,
  UntagResourceResponseSchema,
  UpdateConfigurationSetEventDestinationResponseSchema,
  VolumeSchema,
  WarmupStatusSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    AccountSuspendedException: AccountSuspendedExceptionSchema,
    AlreadyExistsException: AlreadyExistsExceptionSchema,
    AmazonResourceName: AmazonResourceNameSchema,
    BadRequestException: BadRequestExceptionSchema,
    BehaviorOnMxFailure: BehaviorOnMxFailureSchema,
    BlacklistEntries: BlacklistEntriesSchema,
    BlacklistEntry: BlacklistEntrySchema,
    BlacklistReport: BlacklistReportSchema,
    BlacklistingDescription: BlacklistingDescriptionSchema,
    Body: BodySchema,
    CampaignId: CampaignIdSchema,
    Charset: CharsetSchema,
    CloudWatchDestination: CloudWatchDestinationSchema,
    CloudWatchDimensionConfiguration: CloudWatchDimensionConfigurationSchema,
    CloudWatchDimensionConfigurations: CloudWatchDimensionConfigurationsSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    ConfigurationSetName: ConfigurationSetNameSchema,
    ConfigurationSetNameList: ConfigurationSetNameListSchema,
    Content: ContentSchema,
    CreateConfigurationSetEventDestinationResponse:
      CreateConfigurationSetEventDestinationResponseSchema,
    CreateConfigurationSetResponse: CreateConfigurationSetResponseSchema,
    CreateDedicatedIpPoolResponse: CreateDedicatedIpPoolResponseSchema,
    CreateDeliverabilityTestReportResponse: CreateDeliverabilityTestReportResponseSchema,
    CreateEmailIdentityResponse: CreateEmailIdentityResponseSchema,
    CustomRedirectDomain: CustomRedirectDomainSchema,
    DedicatedIp: DedicatedIpSchema,
    DedicatedIpList: DedicatedIpListSchema,
    DefaultDimensionValue: DefaultDimensionValueSchema,
    DeleteConfigurationSetEventDestinationResponse:
      DeleteConfigurationSetEventDestinationResponseSchema,
    DeleteConfigurationSetResponse: DeleteConfigurationSetResponseSchema,
    DeleteDedicatedIpPoolResponse: DeleteDedicatedIpPoolResponseSchema,
    DeleteEmailIdentityResponse: DeleteEmailIdentityResponseSchema,
    DeliverabilityDashboardAccountStatus: DeliverabilityDashboardAccountStatusSchema,
    DeliverabilityTestReport: DeliverabilityTestReportSchema,
    DeliverabilityTestReports: DeliverabilityTestReportsSchema,
    DeliverabilityTestStatus: DeliverabilityTestStatusSchema,
    DeliverabilityTestSubject: DeliverabilityTestSubjectSchema,
    DeliveryOptions: DeliveryOptionsSchema,
    DimensionName: DimensionNameSchema,
    DimensionValueSource: DimensionValueSourceSchema,
    DkimAttributes: DkimAttributesSchema,
    DkimStatus: DkimStatusSchema,
    DnsToken: DnsTokenSchema,
    DnsTokenList: DnsTokenListSchema,
    Domain: DomainSchema,
    DomainDeliverabilityCampaign: DomainDeliverabilityCampaignSchema,
    DomainDeliverabilityCampaignList: DomainDeliverabilityCampaignListSchema,
    DomainDeliverabilityTrackingOption: DomainDeliverabilityTrackingOptionSchema,
    DomainDeliverabilityTrackingOptions: DomainDeliverabilityTrackingOptionsSchema,
    EmailAddress: EmailAddressSchema,
    EmailAddressList: EmailAddressListSchema,
    Enabled: EnabledSchema,
    Esp: EspSchema,
    Esps: EspsSchema,
    EventDestination: EventDestinationSchema,
    EventDestinationName: EventDestinationNameSchema,
    EventDestinations: EventDestinationsSchema,
    EventType: EventTypeSchema,
    EventTypes: EventTypesSchema,
    GeneralEnforcementStatus: GeneralEnforcementStatusSchema,
    GetAccountResponse: GetAccountResponseSchema,
    GetBlacklistReportsResponse: GetBlacklistReportsResponseSchema,
    GetConfigurationSetEventDestinationsResponse:
      GetConfigurationSetEventDestinationsResponseSchema,
    GetConfigurationSetResponse: GetConfigurationSetResponseSchema,
    GetDedicatedIpResponse: GetDedicatedIpResponseSchema,
    GetDedicatedIpsResponse: GetDedicatedIpsResponseSchema,
    GetDeliverabilityDashboardOptionsResponse: GetDeliverabilityDashboardOptionsResponseSchema,
    GetDeliverabilityTestReportResponse: GetDeliverabilityTestReportResponseSchema,
    GetDomainDeliverabilityCampaignResponse: GetDomainDeliverabilityCampaignResponseSchema,
    GetEmailIdentityResponse: GetEmailIdentityResponseSchema,
    Identity: IdentitySchema,
    IdentityInfo: IdentityInfoSchema,
    IdentityInfoList: IdentityInfoListSchema,
    IdentityType: IdentityTypeSchema,
    ImageUrl: ImageUrlSchema,
    InboxPlacementTrackingOption: InboxPlacementTrackingOptionSchema,
    Ip: IpSchema,
    IpList: IpListSchema,
    IspName: IspNameSchema,
    IspNameList: IspNameListSchema,
    IspPlacement: IspPlacementSchema,
    IspPlacements: IspPlacementsSchema,
    KinesisFirehoseDestination: KinesisFirehoseDestinationSchema,
    LastFreshStart: LastFreshStartSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListConfigurationSetsResponse: ListConfigurationSetsResponseSchema,
    ListDedicatedIpPoolsResponse: ListDedicatedIpPoolsResponseSchema,
    ListDeliverabilityTestReportsResponse: ListDeliverabilityTestReportsResponseSchema,
    ListDomainDeliverabilityCampaignsResponse: ListDomainDeliverabilityCampaignsResponseSchema,
    ListEmailIdentitiesResponse: ListEmailIdentitiesResponseSchema,
    ListOfDedicatedIpPools: ListOfDedicatedIpPoolsSchema,
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    MailFromAttributes: MailFromAttributesSchema,
    MailFromDomainName: MailFromDomainNameSchema,
    MailFromDomainNotVerifiedException: MailFromDomainNotVerifiedExceptionSchema,
    MailFromDomainStatus: MailFromDomainStatusSchema,
    Max24HourSend: Max24HourSendSchema,
    MaxSendRate: MaxSendRateSchema,
    Message: MessageSchema,
    MessageContent: MessageContentSchema,
    MessageData: MessageDataSchema,
    MessageRejected: MessageRejectedSchema,
    MessageTag: MessageTagSchema,
    MessageTagName: MessageTagNameSchema,
    MessageTagValue: MessageTagValueSchema,
    NextToken: NextTokenSchema,
    NotFoundException: NotFoundExceptionSchema,
    OutboundMessageId: OutboundMessageIdSchema,
    Percentage: PercentageSchema,
    Percentage100Wrapper: Percentage100WrapperSchema,
    PinpointDestination: PinpointDestinationSchema,
    PlacementStatistics: PlacementStatisticsSchema,
    PoolName: PoolNameSchema,
    PutAccountDedicatedIpWarmupAttributesResponse:
      PutAccountDedicatedIpWarmupAttributesResponseSchema,
    PutAccountSendingAttributesResponse: PutAccountSendingAttributesResponseSchema,
    PutConfigurationSetDeliveryOptionsResponse: PutConfigurationSetDeliveryOptionsResponseSchema,
    PutConfigurationSetReputationOptionsResponse:
      PutConfigurationSetReputationOptionsResponseSchema,
    PutConfigurationSetSendingOptionsResponse: PutConfigurationSetSendingOptionsResponseSchema,
    PutConfigurationSetTrackingOptionsResponse: PutConfigurationSetTrackingOptionsResponseSchema,
    PutDedicatedIpInPoolResponse: PutDedicatedIpInPoolResponseSchema,
    PutDedicatedIpWarmupAttributesResponse: PutDedicatedIpWarmupAttributesResponseSchema,
    PutDeliverabilityDashboardOptionResponse: PutDeliverabilityDashboardOptionResponseSchema,
    PutEmailIdentityDkimAttributesResponse: PutEmailIdentityDkimAttributesResponseSchema,
    PutEmailIdentityFeedbackAttributesResponse: PutEmailIdentityFeedbackAttributesResponseSchema,
    PutEmailIdentityMailFromAttributesResponse: PutEmailIdentityMailFromAttributesResponseSchema,
    RawMessage: RawMessageSchema,
    RawMessageData: RawMessageDataSchema,
    RblName: RblNameSchema,
    ReportId: ReportIdSchema,
    ReportName: ReportNameSchema,
    ReputationOptions: ReputationOptionsSchema,
    SendEmailResponse: SendEmailResponseSchema,
    SendQuota: SendQuotaSchema,
    SendingOptions: SendingOptionsSchema,
    SendingPausedException: SendingPausedExceptionSchema,
    SentLast24Hours: SentLast24HoursSchema,
    SnsDestination: SnsDestinationSchema,
    Subject: SubjectSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagResourceResponse: TagResourceResponseSchema,
    TagValue: TagValueSchema,
    Template: TemplateSchema,
    TemplateArn: TemplateArnSchema,
    TemplateData: TemplateDataSchema,
    Timestamp: TimestampSchema,
    TlsPolicy: TlsPolicySchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    TrackingOptions: TrackingOptionsSchema,
    UntagResourceResponse: UntagResourceResponseSchema,
    UpdateConfigurationSetEventDestinationResponse:
      UpdateConfigurationSetEventDestinationResponseSchema,
    Volume: VolumeSchema,
    WarmupStatus: WarmupStatusSchema,
  })
  .get('/v1/email/configuration-sets', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.ListConfigurationSetsQuery,
    headers: V1Model.ListConfigurationSetsHeaders,
    response: {
      200: 'ListConfigurationSetsResponse',
      480: 'TooManyRequestsException',
      481: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>List all of the configuration sets associated with your Amazon Pinpoint account in the current region.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
      operationId: 'ListConfigurationSets',
    },
  })
  .post('/v1/email/configuration-sets', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.CreateConfigurationSetHeaders,
    body: V1Model.CreateConfigurationSetBody,
    response: {
      200: 'CreateConfigurationSetResponse',
      480: 'AlreadyExistsException',
      481: 'NotFoundException',
      482: 'TooManyRequestsException',
      483: 'LimitExceededException',
      484: 'BadRequestException',
      485: 'ConcurrentModificationException',
    },
    detail: {
      tags: [],
      description:
        'Create a configuration set. <i>Configuration sets</i> are groups of rules that you can apply to the emails you send using Amazon Pinpoint. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email. ',
      operationId: 'CreateConfigurationSet',
    },
  })
  .get(
    '/v1/email/configuration-sets/:ConfigurationSetName/event-destinations',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.GetConfigurationSetEventDestinationsParams,
      headers: V1Model.GetConfigurationSetEventDestinationsHeaders,
      response: {
        200: 'GetConfigurationSetEventDestinationsResponse',
        480: 'NotFoundException',
        481: 'TooManyRequestsException',
        482: 'BadRequestException',
      },
      detail: {
        tags: [],
        description:
          '<p>Retrieve a list of event destinations that are associated with a configuration set.</p> <p>In Amazon Pinpoint, <i>events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
        operationId: 'GetConfigurationSetEventDestinations',
      },
    },
  )
  .post(
    '/v1/email/configuration-sets/:ConfigurationSetName/event-destinations',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.CreateConfigurationSetEventDestinationParams,
      headers: V1Model.CreateConfigurationSetEventDestinationHeaders,
      body: V1Model.CreateConfigurationSetEventDestinationBody,
      response: {
        200: 'CreateConfigurationSetEventDestinationResponse',
        480: 'NotFoundException',
        481: 'AlreadyExistsException',
        482: 'LimitExceededException',
        483: 'TooManyRequestsException',
        484: 'BadRequestException',
      },
      detail: {
        tags: [],
        description:
          '<p>Create an event destination. In Amazon Pinpoint, <i>events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p> <p>A single configuration set can include more than one event destination.</p>',
        operationId: 'CreateConfigurationSetEventDestination',
      },
    },
  )
  .get('/v1/email/dedicated-ip-pools', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.ListDedicatedIpPoolsQuery,
    headers: V1Model.ListDedicatedIpPoolsHeaders,
    response: {
      200: 'ListDedicatedIpPoolsResponse',
      480: 'TooManyRequestsException',
      481: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        'List all of the dedicated IP pools that exist in your Amazon Pinpoint account in the current AWS Region.',
      operationId: 'ListDedicatedIpPools',
    },
  })
  .post('/v1/email/dedicated-ip-pools', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.CreateDedicatedIpPoolHeaders,
    body: V1Model.CreateDedicatedIpPoolBody,
    response: {
      200: 'CreateDedicatedIpPoolResponse',
      480: 'AlreadyExistsException',
      481: 'LimitExceededException',
      482: 'TooManyRequestsException',
      483: 'BadRequestException',
      484: 'ConcurrentModificationException',
    },
    detail: {
      tags: [],
      description:
        'Create a new pool of dedicated IP addresses. A pool can include one or more dedicated IP addresses that are associated with your Amazon Pinpoint account. You can associate a pool with a configuration set. When you send an email that uses that configuration set, Amazon Pinpoint sends it using only the IP addresses in the associated pool.',
      operationId: 'CreateDedicatedIpPool',
    },
  })
  .post('/v1/email/deliverability-dashboard/test', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.CreateDeliverabilityTestReportHeaders,
    body: V1Model.CreateDeliverabilityTestReportBody,
    response: {
      200: 'CreateDeliverabilityTestReportResponse',
      480: 'AccountSuspendedException',
      481: 'SendingPausedException',
      482: 'MessageRejected',
      483: 'MailFromDomainNotVerifiedException',
      484: 'NotFoundException',
      485: 'TooManyRequestsException',
      486: 'LimitExceededException',
      487: 'BadRequestException',
      488: 'ConcurrentModificationException',
    },
    detail: {
      tags: [],
      description:
        'Create a new predictive inbox placement test. Predictive inbox placement tests can help you predict how your messages will be handled by various email providers around the world. When you perform a predictive inbox placement test, you provide a sample message that contains the content that you plan to send to your customers. Amazon Pinpoint then sends that message to special email addresses spread across several major email providers. After about 24 hours, the test is complete, and you can use the <code>GetDeliverabilityTestReport</code> operation to view the results of the test.',
      operationId: 'CreateDeliverabilityTestReport',
    },
  })
  .get('/v1/email/identities', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.ListEmailIdentitiesQuery,
    headers: V1Model.ListEmailIdentitiesHeaders,
    response: {
      200: 'ListEmailIdentitiesResponse',
      480: 'TooManyRequestsException',
      481: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        "Returns a list of all of the email identities that are associated with your Amazon Pinpoint account. An identity can be either an email address or a domain. This operation returns identities that are verified as well as those that aren't.",
      operationId: 'ListEmailIdentities',
    },
  })
  .post('/v1/email/identities', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.CreateEmailIdentityHeaders,
    body: V1Model.CreateEmailIdentityBody,
    response: {
      200: 'CreateEmailIdentityResponse',
      480: 'LimitExceededException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
      483: 'ConcurrentModificationException',
    },
    detail: {
      tags: [],
      description:
        "<p>Verifies an email identity for use with Amazon Pinpoint. In Amazon Pinpoint, an identity is an email address or domain that you use when you send email. Before you can use an identity to send email with Amazon Pinpoint, you first have to verify it. By verifying an address, you demonstrate that you're the owner of the address, and that you've given Amazon Pinpoint permission to send email from the address.</p> <p>When you verify an email address, Amazon Pinpoint sends an email to the address. Your email address is verified as soon as you follow the link in the verification email. </p> <p>When you verify a domain, this operation provides a set of DKIM tokens, which you can convert into CNAME tokens. You add these CNAME tokens to the DNS configuration for your domain. Your domain is verified when Amazon Pinpoint detects these records in the DNS configuration for your domain. It usually takes around 72 hours to complete the domain verification process.</p>",
      operationId: 'CreateEmailIdentity',
    },
  })
  .get('/v1/email/configuration-sets/:ConfigurationSetName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetConfigurationSetParams,
    headers: V1Model.GetConfigurationSetHeaders,
    response: {
      200: 'GetConfigurationSetResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        "<p>Get information about an existing configuration set, including the dedicated IP pool that it's associated with, whether or not it's enabled for sending email, and more.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>",
      operationId: 'GetConfigurationSet',
    },
  })
  .delete('/v1/email/configuration-sets/:ConfigurationSetName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.DeleteConfigurationSetParams,
    headers: V1Model.DeleteConfigurationSetHeaders,
    response: {
      200: 'DeleteConfigurationSetResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
      483: 'ConcurrentModificationException',
    },
    detail: {
      tags: [],
      description:
        '<p>Delete an existing configuration set.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
      operationId: 'DeleteConfigurationSet',
    },
  })
  .put(
    '/v1/email/configuration-sets/:ConfigurationSetName/event-destinations/:EventDestinationName',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.UpdateConfigurationSetEventDestinationParams,
      headers: V1Model.UpdateConfigurationSetEventDestinationHeaders,
      body: V1Model.UpdateConfigurationSetEventDestinationBody,
      response: {
        200: 'UpdateConfigurationSetEventDestinationResponse',
        480: 'NotFoundException',
        481: 'TooManyRequestsException',
        482: 'BadRequestException',
      },
      detail: {
        tags: [],
        description:
          '<p>Update the configuration of an event destination for a configuration set.</p> <p>In Amazon Pinpoint, <i>events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
        operationId: 'UpdateConfigurationSetEventDestination',
      },
    },
  )
  .delete(
    '/v1/email/configuration-sets/:ConfigurationSetName/event-destinations/:EventDestinationName',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.DeleteConfigurationSetEventDestinationParams,
      headers: V1Model.DeleteConfigurationSetEventDestinationHeaders,
      response: {
        200: 'DeleteConfigurationSetEventDestinationResponse',
        480: 'NotFoundException',
        481: 'TooManyRequestsException',
        482: 'BadRequestException',
      },
      detail: {
        tags: [],
        description:
          '<p>Delete an event destination.</p> <p>In Amazon Pinpoint, <i>events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
        operationId: 'DeleteConfigurationSetEventDestination',
      },
    },
  )
  .delete('/v1/email/dedicated-ip-pools/:PoolName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.DeleteDedicatedIpPoolParams,
    headers: V1Model.DeleteDedicatedIpPoolHeaders,
    response: {
      200: 'DeleteDedicatedIpPoolResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
      483: 'ConcurrentModificationException',
    },
    detail: {
      tags: [],
      description: 'Delete a dedicated IP pool.',
      operationId: 'DeleteDedicatedIpPool',
    },
  })
  .get('/v1/email/identities/:EmailIdentity', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetEmailIdentityParams,
    headers: V1Model.GetEmailIdentityHeaders,
    response: {
      200: 'GetEmailIdentityResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        "Provides information about a specific identity associated with your Amazon Pinpoint account, including the identity's verification status, its DKIM authentication status, and its custom Mail-From settings.",
      operationId: 'GetEmailIdentity',
    },
  })
  .delete('/v1/email/identities/:EmailIdentity', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.DeleteEmailIdentityParams,
    headers: V1Model.DeleteEmailIdentityHeaders,
    response: {
      200: 'DeleteEmailIdentityResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
      483: 'ConcurrentModificationException',
    },
    detail: {
      tags: [],
      description:
        'Deletes an email identity that you previously verified for use with Amazon Pinpoint. An identity can be either an email address or a domain name.',
      operationId: 'DeleteEmailIdentity',
    },
  })
  .get('/v1/email/account', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.GetAccountHeaders,
    response: {
      200: 'GetAccountResponse',
      480: 'TooManyRequestsException',
      481: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        'Obtain information about the email-sending status and capabilities of your Amazon Pinpoint account in the current AWS Region.',
      operationId: 'GetAccount',
    },
  })
  .get(
    '/v1/email/deliverability-dashboard/blacklist-report#BlacklistItemNames',
    ({ query, headers }) => { throw new Error('Not implemented') },
    {
      query: V1Model.GetBlacklistReportsQuery,
      headers: V1Model.GetBlacklistReportsHeaders,
      response: {
        200: 'GetBlacklistReportsResponse',
        480: 'TooManyRequestsException',
        481: 'NotFoundException',
        482: 'BadRequestException',
      },
      detail: {
        tags: [],
        description:
          'Retrieve a list of the blacklists that your dedicated IP addresses appear on.',
        operationId: 'GetBlacklistReports',
      },
    },
  )
  .get('/v1/email/dedicated-ips/:IP', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetDedicatedIpParams,
    headers: V1Model.GetDedicatedIpHeaders,
    response: {
      200: 'GetDedicatedIpResponse',
      480: 'TooManyRequestsException',
      481: 'NotFoundException',
      482: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        "Get information about a dedicated IP address, including the name of the dedicated IP pool that it's associated with, as well information about the automatic warm-up process for the address.",
      operationId: 'GetDedicatedIp',
    },
  })
  .get('/v1/email/dedicated-ips', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetDedicatedIpsQuery,
    headers: V1Model.GetDedicatedIpsHeaders,
    response: {
      200: 'GetDedicatedIpsResponse',
      480: 'TooManyRequestsException',
      481: 'NotFoundException',
      482: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        'List the dedicated IP addresses that are associated with your Amazon Pinpoint account.',
      operationId: 'GetDedicatedIps',
    },
  })
  .get('/v1/email/deliverability-dashboard', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.GetDeliverabilityDashboardOptionsHeaders,
    response: {
      200: 'GetDeliverabilityDashboardOptionsResponse',
      480: 'TooManyRequestsException',
      481: 'LimitExceededException',
      482: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>Retrieve information about the status of the Deliverability dashboard for your Amazon Pinpoint account. When the Deliverability dashboard is enabled, you gain access to reputation, deliverability, and other metrics for the domains that you use to send email using Amazon Pinpoint. You also gain the ability to perform predictive inbox placement tests.</p> <p>When you use the Deliverability dashboard, you pay a monthly subscription charge, in addition to any other fees that you accrue by using Amazon Pinpoint. For more information about the features and cost of a Deliverability dashboard subscription, see <a href="http://aws.amazon.com/pinpoint/pricing/">Amazon Pinpoint Pricing</a>.</p>',
      operationId: 'GetDeliverabilityDashboardOptions',
    },
  })
  .put('/v1/email/deliverability-dashboard', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.PutDeliverabilityDashboardOptionHeaders,
    body: V1Model.PutDeliverabilityDashboardOptionBody,
    response: {
      200: 'PutDeliverabilityDashboardOptionResponse',
      480: 'AlreadyExistsException',
      481: 'NotFoundException',
      482: 'TooManyRequestsException',
      483: 'LimitExceededException',
      484: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>Enable or disable the Deliverability dashboard for your Amazon Pinpoint account. When you enable the Deliverability dashboard, you gain access to reputation, deliverability, and other metrics for the domains that you use to send email using Amazon Pinpoint. You also gain the ability to perform predictive inbox placement tests.</p> <p>When you use the Deliverability dashboard, you pay a monthly subscription charge, in addition to any other fees that you accrue by using Amazon Pinpoint. For more information about the features and cost of a Deliverability dashboard subscription, see <a href="http://aws.amazon.com/pinpoint/pricing/">Amazon Pinpoint Pricing</a>.</p>',
      operationId: 'PutDeliverabilityDashboardOption',
    },
  })
  .get('/v1/email/deliverability-dashboard/test-reports/:ReportId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetDeliverabilityTestReportParams,
    headers: V1Model.GetDeliverabilityTestReportHeaders,
    response: {
      200: 'GetDeliverabilityTestReportResponse',
      480: 'TooManyRequestsException',
      481: 'NotFoundException',
      482: 'BadRequestException',
    },
    detail: {
      tags: [],
      description: 'Retrieve the results of a predictive inbox placement test.',
      operationId: 'GetDeliverabilityTestReport',
    },
  })
  .get('/v1/email/deliverability-dashboard/campaigns/:CampaignId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetDomainDeliverabilityCampaignParams,
    headers: V1Model.GetDomainDeliverabilityCampaignHeaders,
    response: {
      200: 'GetDomainDeliverabilityCampaignResponse',
      480: 'TooManyRequestsException',
      481: 'BadRequestException',
      482: 'NotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Retrieve all the deliverability data for a specific campaign. This data is available for a campaign only if the campaign sent email by using a domain that the Deliverability dashboard is enabled for (<code>PutDeliverabilityDashboardOption</code> operation).',
      operationId: 'GetDomainDeliverabilityCampaign',
    },
  })
  .get('/v1/email/deliverability-dashboard/test-reports', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.ListDeliverabilityTestReportsQuery,
    headers: V1Model.ListDeliverabilityTestReportsHeaders,
    response: {
      200: 'ListDeliverabilityTestReportsResponse',
      480: 'TooManyRequestsException',
      481: 'NotFoundException',
      482: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        "Show a list of the predictive inbox placement tests that you've performed, regardless of their statuses. For predictive inbox placement tests that are complete, you can use the <code>GetDeliverabilityTestReport</code> operation to view the results.",
      operationId: 'ListDeliverabilityTestReports',
    },
  })
  .get(
    '/v1/email/deliverability-dashboard/domains/:SubscribedDomain/campaigns#StartDate&EndDate',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.ListDomainDeliverabilityCampaignsParams,
      query: V1Model.ListDomainDeliverabilityCampaignsQuery,
      headers: V1Model.ListDomainDeliverabilityCampaignsHeaders,
      response: {
        200: 'ListDomainDeliverabilityCampaignsResponse',
        480: 'TooManyRequestsException',
        481: 'BadRequestException',
        482: 'NotFoundException',
      },
      detail: {
        tags: [],
        description:
          'Retrieve deliverability data for all the campaigns that used a specific domain to send email during a specified time range. This data is available for a domain only if you enabled the Deliverability dashboard (<code>PutDeliverabilityDashboardOption</code> operation) for the domain.',
        operationId: 'ListDomainDeliverabilityCampaigns',
      },
    },
  )
  .get('/v1/email/tags#ResourceArn', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.ListTagsForResourceQuery,
    headers: V1Model.ListTagsForResourceHeaders,
    response: {
      200: 'ListTagsForResourceResponse',
      480: 'BadRequestException',
      481: 'NotFoundException',
      482: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        'Retrieve a list of the tags (keys and values) that are associated with a specified resource. A <i>tag</i> is a label that you optionally define and associate with a resource in Amazon Pinpoint. Each tag consists of a required <i>tag key</i> and an optional associated <i>tag value</i>. A tag key is a general label that acts as a category for more specific tag values. A tag value acts as a descriptor within a tag key.',
      operationId: 'ListTagsForResource',
    },
  })
  .put('/v1/email/account/dedicated-ips/warmup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.PutAccountDedicatedIpWarmupAttributesHeaders,
    body: V1Model.PutAccountDedicatedIpWarmupAttributesBody,
    response: {
      200: 'PutAccountDedicatedIpWarmupAttributesResponse',
      480: 'TooManyRequestsException',
      481: 'BadRequestException',
    },
    detail: {
      tags: [],
      description: 'Enable or disable the automatic warm-up feature for dedicated IP addresses.',
      operationId: 'PutAccountDedicatedIpWarmupAttributes',
    },
  })
  .put('/v1/email/account/sending', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.PutAccountSendingAttributesHeaders,
    body: V1Model.PutAccountSendingAttributesBody,
    response: {
      200: 'PutAccountSendingAttributesResponse',
      480: 'TooManyRequestsException',
      481: 'BadRequestException',
    },
    detail: {
      tags: [],
      description: 'Enable or disable the ability of your account to send email.',
      operationId: 'PutAccountSendingAttributes',
    },
  })
  .put(
    '/v1/email/configuration-sets/:ConfigurationSetName/delivery-options',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.PutConfigurationSetDeliveryOptionsParams,
      headers: V1Model.PutConfigurationSetDeliveryOptionsHeaders,
      body: V1Model.PutConfigurationSetDeliveryOptionsBody,
      response: {
        200: 'PutConfigurationSetDeliveryOptionsResponse',
        480: 'NotFoundException',
        481: 'TooManyRequestsException',
        482: 'BadRequestException',
      },
      detail: {
        tags: [],
        description:
          'Associate a configuration set with a dedicated IP pool. You can use dedicated IP pools to create groups of dedicated IP addresses for sending specific types of email.',
        operationId: 'PutConfigurationSetDeliveryOptions',
      },
    },
  )
  .put(
    '/v1/email/configuration-sets/:ConfigurationSetName/reputation-options',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.PutConfigurationSetReputationOptionsParams,
      headers: V1Model.PutConfigurationSetReputationOptionsHeaders,
      body: V1Model.PutConfigurationSetReputationOptionsBody,
      response: {
        200: 'PutConfigurationSetReputationOptionsResponse',
        480: 'NotFoundException',
        481: 'TooManyRequestsException',
        482: 'BadRequestException',
      },
      detail: {
        tags: [],
        description:
          'Enable or disable collection of reputation metrics for emails that you send using a particular configuration set in a specific AWS Region.',
        operationId: 'PutConfigurationSetReputationOptions',
      },
    },
  )
  .put(
    '/v1/email/configuration-sets/:ConfigurationSetName/sending',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.PutConfigurationSetSendingOptionsParams,
      headers: V1Model.PutConfigurationSetSendingOptionsHeaders,
      body: V1Model.PutConfigurationSetSendingOptionsBody,
      response: {
        200: 'PutConfigurationSetSendingOptionsResponse',
        480: 'NotFoundException',
        481: 'TooManyRequestsException',
        482: 'BadRequestException',
      },
      detail: {
        tags: [],
        description:
          'Enable or disable email sending for messages that use a particular configuration set in a specific AWS Region.',
        operationId: 'PutConfigurationSetSendingOptions',
      },
    },
  )
  .put(
    '/v1/email/configuration-sets/:ConfigurationSetName/tracking-options',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.PutConfigurationSetTrackingOptionsParams,
      headers: V1Model.PutConfigurationSetTrackingOptionsHeaders,
      body: V1Model.PutConfigurationSetTrackingOptionsBody,
      response: {
        200: 'PutConfigurationSetTrackingOptionsResponse',
        480: 'NotFoundException',
        481: 'TooManyRequestsException',
        482: 'BadRequestException',
      },
      detail: {
        tags: [],
        description:
          'Specify a custom domain to use for open and click tracking elements in email that you send using Amazon Pinpoint.',
        operationId: 'PutConfigurationSetTrackingOptions',
      },
    },
  )
  .put('/v1/email/dedicated-ips/:IP/pool', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PutDedicatedIpInPoolParams,
    headers: V1Model.PutDedicatedIpInPoolHeaders,
    body: V1Model.PutDedicatedIpInPoolBody,
    response: {
      200: 'PutDedicatedIpInPoolResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>Move a dedicated IP address to an existing dedicated IP pool.</p> <note> <p>The dedicated IP address that you specify must already exist, and must be associated with your Amazon Pinpoint account. </p> <p>The dedicated IP pool you specify must already exist. You can create a new pool by using the <code>CreateDedicatedIpPool</code> operation.</p> </note>',
      operationId: 'PutDedicatedIpInPool',
    },
  })
  .put('/v1/email/dedicated-ips/:IP/warmup', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PutDedicatedIpWarmupAttributesParams,
    headers: V1Model.PutDedicatedIpWarmupAttributesHeaders,
    body: V1Model.PutDedicatedIpWarmupAttributesBody,
    response: {
      200: 'PutDedicatedIpWarmupAttributesResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
    },
    detail: { tags: [], description: '<p/>', operationId: 'PutDedicatedIpWarmupAttributes' },
  })
  .put('/v1/email/identities/:EmailIdentity/dkim', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PutEmailIdentityDkimAttributesParams,
    headers: V1Model.PutEmailIdentityDkimAttributesHeaders,
    body: V1Model.PutEmailIdentityDkimAttributesBody,
    response: {
      200: 'PutEmailIdentityDkimAttributesResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
    },
    detail: {
      tags: [],
      description: 'Used to enable or disable DKIM authentication for an email identity.',
      operationId: 'PutEmailIdentityDkimAttributes',
    },
  })
  .put('/v1/email/identities/:EmailIdentity/feedback', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PutEmailIdentityFeedbackAttributesParams,
    headers: V1Model.PutEmailIdentityFeedbackAttributesHeaders,
    body: V1Model.PutEmailIdentityFeedbackAttributesBody,
    response: {
      200: 'PutEmailIdentityFeedbackAttributesResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        "<p>Used to enable or disable feedback forwarding for an identity. This setting determines what happens when an identity is used to send an email that results in a bounce or complaint event.</p> <p>When you enable feedback forwarding, Amazon Pinpoint sends you email notifications when bounce or complaint events occur. Amazon Pinpoint sends this notification to the address that you specified in the Return-Path header of the original email.</p> <p>When you disable feedback forwarding, Amazon Pinpoint sends notifications through other mechanisms, such as by notifying an Amazon SNS topic. You're required to have a method of tracking bounces and complaints. If you haven't set up another mechanism for receiving bounce or complaint notifications, Amazon Pinpoint sends an email notification when these events occur (even if this setting is disabled).</p>",
      operationId: 'PutEmailIdentityFeedbackAttributes',
    },
  })
  .put('/v1/email/identities/:EmailIdentity/mail-from', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PutEmailIdentityMailFromAttributesParams,
    headers: V1Model.PutEmailIdentityMailFromAttributesHeaders,
    body: V1Model.PutEmailIdentityMailFromAttributesBody,
    response: {
      200: 'PutEmailIdentityMailFromAttributesResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        'Used to enable or disable the custom Mail-From domain configuration for an email identity.',
      operationId: 'PutEmailIdentityMailFromAttributes',
    },
  })
  .post('/v1/email/outbound-emails', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.SendEmailHeaders,
    body: V1Model.SendEmailBody,
    response: {
      200: 'SendEmailResponse',
      480: 'TooManyRequestsException',
      481: 'LimitExceededException',
      482: 'AccountSuspendedException',
      483: 'SendingPausedException',
      484: 'MessageRejected',
      485: 'MailFromDomainNotVerifiedException',
      486: 'NotFoundException',
      487: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>Sends an email message. You can use the Amazon Pinpoint Email API to send two types of messages:</p> <ul> <li> <p> <b>Simple</b> – A standard email message. When you create this type of message, you specify the sender, the recipient, and the message body, and Amazon Pinpoint assembles the message for you.</p> </li> <li> <p> <b>Raw</b> – A raw, MIME-formatted email message. When you send this type of email, you have to specify all of the message headers, as well as the message body. You can use this message type to send messages that contain attachments. The message that you specify has to be a valid MIME message.</p> </li> </ul>',
      operationId: 'SendEmail',
    },
  })
  .post('/v1/email/tags', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.TagResourceHeaders,
    body: V1Model.TagResourceBody,
    response: {
      200: 'TagResourceResponse',
      480: 'BadRequestException',
      481: 'ConcurrentModificationException',
      482: 'NotFoundException',
      483: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        '<p>Add one or more tags (keys and values) to a specified resource. A <i>tag</i> is a label that you optionally define and associate with a resource in Amazon Pinpoint. Tags can help you categorize and manage resources in different ways, such as by purpose, owner, environment, or other criteria. A resource can have as many as 50 tags.</p> <p>Each tag consists of a required <i>tag key</i> and an associated <i>tag value</i>, both of which you define. A tag key is a general label that acts as a category for more specific tag values. A tag value acts as a descriptor within a tag key.</p>',
      operationId: 'TagResource',
    },
  })
  .delete('/v1/email/tags#ResourceArn&TagKeys', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.UntagResourceQuery,
    headers: V1Model.UntagResourceHeaders,
    response: {
      200: 'UntagResourceResponse',
      480: 'BadRequestException',
      481: 'ConcurrentModificationException',
      482: 'NotFoundException',
      483: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Remove one or more tags (keys and values) from a specified resource.',
      operationId: 'UntagResource',
    },
  })
