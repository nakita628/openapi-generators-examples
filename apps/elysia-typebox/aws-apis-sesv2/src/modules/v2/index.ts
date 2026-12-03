import { Elysia } from 'elysia'
import {
  AccountDetailsSchema,
  AccountSuspendedExceptionSchema,
  AdditionalContactEmailAddressSchema,
  AdditionalContactEmailAddressesSchema,
  AlreadyExistsExceptionSchema,
  AmazonResourceNameSchema,
  AttributesDataSchema,
  BadRequestExceptionSchema,
  BatchGetMetricDataQuerySchema,
  BatchGetMetricDataResponseSchema,
  BehaviorOnMxFailureSchema,
  BlacklistEntriesSchema,
  BlacklistEntrySchema,
  BlacklistReportSchema,
  BlacklistingDescriptionSchema,
  BodySchema,
  BulkEmailEntrySchema,
  BulkEmailEntryResultSchema,
  BulkEmailEntryResultListSchema,
  BulkEmailStatusSchema,
  CampaignIdSchema,
  CaseIdSchema,
  CharsetSchema,
  CloudWatchDestinationSchema,
  CloudWatchDimensionConfigurationSchema,
  CloudWatchDimensionConfigurationsSchema,
  ConcurrentModificationExceptionSchema,
  ConfigurationSetNameSchema,
  ConfigurationSetNameListSchema,
  ConflictExceptionSchema,
  ContactSchema,
  ContactLanguageSchema,
  ContactListSchema,
  ContactListDestinationSchema,
  ContactListImportActionSchema,
  ContactListNameSchema,
  ContentSchema,
  CounterSchema,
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
  CustomVerificationEmailTemplateMetadataSchema,
  CustomVerificationEmailTemplatesListSchema,
  DashboardAttributesSchema,
  DashboardOptionsSchema,
  DataFormatSchema,
  DedicatedIpSchema,
  DedicatedIpListSchema,
  DedicatedIpPoolSchema,
  DefaultDimensionValueSchema,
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
  DeliverabilityDashboardAccountStatusSchema,
  DeliverabilityTestReportSchema,
  DeliverabilityTestReportsSchema,
  DeliverabilityTestStatusSchema,
  DeliverabilityTestSubjectSchema,
  DeliveryOptionsSchema,
  DescriptionSchema,
  DestinationSchema,
  DimensionNameSchema,
  DimensionValueSourceSchema,
  DimensionsSchema,
  DisplayNameSchema,
  DkimAttributesSchema,
  DkimSigningAttributesOriginSchema,
  DkimSigningKeyLengthSchema,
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
  EmailTemplateContentSchema,
  EmailTemplateDataSchema,
  EmailTemplateHtmlSchema,
  EmailTemplateMetadataSchema,
  EmailTemplateMetadataListSchema,
  EmailTemplateNameSchema,
  EmailTemplateSubjectSchema,
  EmailTemplateTextSchema,
  EnabledSchema,
  ErrorMessageSchema,
  EspSchema,
  EspsSchema,
  EventDestinationSchema,
  EventDestinationNameSchema,
  EventDestinationsSchema,
  EventTypeSchema,
  EventTypesSchema,
  FailedRecordsCountSchema,
  FailedRecordsS3UrlSchema,
  FailureInfoSchema,
  FailureRedirectionURLSchema,
  FeatureStatusSchema,
  FeedbackIdSchema,
  GeneralEnforcementStatusSchema,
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
  GetEmailIdentityPoliciesResponseSchema,
  GetEmailIdentityResponseSchema,
  GetEmailTemplateResponseSchema,
  GetImportJobResponseSchema,
  GetSuppressedDestinationResponseSchema,
  GuardianAttributesSchema,
  GuardianOptionsSchema,
  IdentitySchema,
  IdentityInfoSchema,
  IdentityInfoListSchema,
  IdentityTypeSchema,
  ImageUrlSchema,
  ImportDataSourceSchema,
  ImportDestinationSchema,
  ImportJobSummarySchema,
  ImportJobSummaryListSchema,
  InboxPlacementTrackingOptionSchema,
  InternalServiceErrorExceptionSchema,
  InvalidNextTokenExceptionSchema,
  IpSchema,
  IpListSchema,
  IspNameSchema,
  IspNameListSchema,
  IspPlacementSchema,
  IspPlacementsSchema,
  JobIdSchema,
  JobStatusSchema,
  KinesisFirehoseDestinationSchema,
  LastFreshStartSchema,
  LimitExceededExceptionSchema,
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
  ListOfContactListsSchema,
  ListOfContactsSchema,
  ListOfDedicatedIpPoolsSchema,
  ListRecommendationFilterValueSchema,
  ListRecommendationsResponseSchema,
  ListSuppressedDestinationsResponseSchema,
  ListTagsForResourceResponseSchema,
  MailFromAttributesSchema,
  MailFromDomainNameSchema,
  MailFromDomainNotVerifiedExceptionSchema,
  MailFromDomainStatusSchema,
  MailTypeSchema,
  Max24HourSendSchema,
  MaxSendRateSchema,
  MessageSchema,
  MessageContentSchema,
  MessageDataSchema,
  MessageRejectedSchema,
  MessageTagSchema,
  MessageTagListSchema,
  MessageTagNameSchema,
  MessageTagValueSchema,
  MetricSchema,
  MetricDataErrorSchema,
  MetricDataErrorListSchema,
  MetricDataResultSchema,
  MetricDataResultListSchema,
  MetricDimensionValueSchema,
  MetricNamespaceSchema,
  MetricValueListSchema,
  NextTokenSchema,
  NotFoundExceptionSchema,
  OutboundMessageIdSchema,
  PercentageSchema,
  Percentage100WrapperSchema,
  PinpointDestinationSchema,
  PlacementStatisticsSchema,
  PolicySchema,
  PolicyMapSchema,
  PoolNameSchema,
  PrivateKeySchema,
  ProcessedRecordsCountSchema,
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
  QueryErrorCodeSchema,
  QueryErrorMessageSchema,
  QueryIdentifierSchema,
  RawMessageSchema,
  RawMessageDataSchema,
  RblNameSchema,
  RecommendationSchema,
  RecommendationDescriptionSchema,
  RecommendationImpactSchema,
  RecommendationStatusSchema,
  RecommendationTypeSchema,
  RecommendationsListSchema,
  RenderedEmailTemplateSchema,
  ReplacementEmailContentSchema,
  ReplacementTemplateSchema,
  ReportIdSchema,
  ReportNameSchema,
  ReputationOptionsSchema,
  ReviewDetailsSchema,
  ReviewStatusSchema,
  S3UrlSchema,
  ScalingModeSchema,
  SelectorSchema,
  SendBulkEmailResponseSchema,
  SendCustomVerificationEmailResponseSchema,
  SendEmailResponseSchema,
  SendQuotaSchema,
  SendingOptionsSchema,
  SendingPausedExceptionSchema,
  SentLast24HoursSchema,
  SnsDestinationSchema,
  SubjectSchema,
  SubscriptionStatusSchema,
  SuccessRedirectionURLSchema,
  SuppressedDestinationSchema,
  SuppressedDestinationAttributesSchema,
  SuppressedDestinationSummariesSchema,
  SuppressedDestinationSummarySchema,
  SuppressionAttributesSchema,
  SuppressionListDestinationSchema,
  SuppressionListImportActionSchema,
  SuppressionListReasonSchema,
  SuppressionListReasonsSchema,
  SuppressionOptionsSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagResourceResponseSchema,
  TagValueSchema,
  TemplateSchema,
  TemplateContentSchema,
  TestRenderEmailTemplateResponseSchema,
  TimestampSchema,
  TimestampListSchema,
  TlsPolicySchema,
  TooManyRequestsExceptionSchema,
  TopicSchema,
  TopicFilterSchema,
  TopicNameSchema,
  TopicPreferenceSchema,
  TopicPreferenceListSchema,
  TopicsSchema,
  TrackingOptionsSchema,
  UnsubscribeAllSchema,
  UntagResourceResponseSchema,
  UpdateConfigurationSetEventDestinationResponseSchema,
  UpdateContactListResponseSchema,
  UpdateContactResponseSchema,
  UpdateCustomVerificationEmailTemplateResponseSchema,
  UpdateEmailIdentityPolicyResponseSchema,
  UpdateEmailTemplateResponseSchema,
  UseCaseDescriptionSchema,
  UseDefaultIfPreferenceUnavailableSchema,
  VdmAttributesSchema,
  VdmOptionsSchema,
  VerificationStatusSchema,
  VolumeSchema,
  WarmupStatusSchema,
  WebsiteURLSchema,
} from '../../components/schemas'
import { V2Model } from './model'

export const v2 = new Elysia()
  .model({
    AccountDetails: AccountDetailsSchema,
    AccountSuspendedException: AccountSuspendedExceptionSchema,
    AdditionalContactEmailAddress: AdditionalContactEmailAddressSchema,
    AdditionalContactEmailAddresses: AdditionalContactEmailAddressesSchema,
    AlreadyExistsException: AlreadyExistsExceptionSchema,
    AmazonResourceName: AmazonResourceNameSchema,
    AttributesData: AttributesDataSchema,
    BadRequestException: BadRequestExceptionSchema,
    BatchGetMetricDataQuery: BatchGetMetricDataQuerySchema,
    BatchGetMetricDataResponse: BatchGetMetricDataResponseSchema,
    BehaviorOnMxFailure: BehaviorOnMxFailureSchema,
    BlacklistEntries: BlacklistEntriesSchema,
    BlacklistEntry: BlacklistEntrySchema,
    BlacklistReport: BlacklistReportSchema,
    BlacklistingDescription: BlacklistingDescriptionSchema,
    Body: BodySchema,
    BulkEmailEntry: BulkEmailEntrySchema,
    BulkEmailEntryResult: BulkEmailEntryResultSchema,
    BulkEmailEntryResultList: BulkEmailEntryResultListSchema,
    BulkEmailStatus: BulkEmailStatusSchema,
    CampaignId: CampaignIdSchema,
    CaseId: CaseIdSchema,
    Charset: CharsetSchema,
    CloudWatchDestination: CloudWatchDestinationSchema,
    CloudWatchDimensionConfiguration: CloudWatchDimensionConfigurationSchema,
    CloudWatchDimensionConfigurations: CloudWatchDimensionConfigurationsSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    ConfigurationSetName: ConfigurationSetNameSchema,
    ConfigurationSetNameList: ConfigurationSetNameListSchema,
    ConflictException: ConflictExceptionSchema,
    Contact: ContactSchema,
    ContactLanguage: ContactLanguageSchema,
    ContactList: ContactListSchema,
    ContactListDestination: ContactListDestinationSchema,
    ContactListImportAction: ContactListImportActionSchema,
    ContactListName: ContactListNameSchema,
    Content: ContentSchema,
    Counter: CounterSchema,
    CreateConfigurationSetEventDestinationResponse:
      CreateConfigurationSetEventDestinationResponseSchema,
    CreateConfigurationSetResponse: CreateConfigurationSetResponseSchema,
    CreateContactListResponse: CreateContactListResponseSchema,
    CreateContactResponse: CreateContactResponseSchema,
    CreateCustomVerificationEmailTemplateResponse:
      CreateCustomVerificationEmailTemplateResponseSchema,
    CreateDedicatedIpPoolResponse: CreateDedicatedIpPoolResponseSchema,
    CreateDeliverabilityTestReportResponse: CreateDeliverabilityTestReportResponseSchema,
    CreateEmailIdentityPolicyResponse: CreateEmailIdentityPolicyResponseSchema,
    CreateEmailIdentityResponse: CreateEmailIdentityResponseSchema,
    CreateEmailTemplateResponse: CreateEmailTemplateResponseSchema,
    CreateImportJobResponse: CreateImportJobResponseSchema,
    CustomRedirectDomain: CustomRedirectDomainSchema,
    CustomVerificationEmailTemplateMetadata: CustomVerificationEmailTemplateMetadataSchema,
    CustomVerificationEmailTemplatesList: CustomVerificationEmailTemplatesListSchema,
    DashboardAttributes: DashboardAttributesSchema,
    DashboardOptions: DashboardOptionsSchema,
    DataFormat: DataFormatSchema,
    DedicatedIp: DedicatedIpSchema,
    DedicatedIpList: DedicatedIpListSchema,
    DedicatedIpPool: DedicatedIpPoolSchema,
    DefaultDimensionValue: DefaultDimensionValueSchema,
    DeleteConfigurationSetEventDestinationResponse:
      DeleteConfigurationSetEventDestinationResponseSchema,
    DeleteConfigurationSetResponse: DeleteConfigurationSetResponseSchema,
    DeleteContactListResponse: DeleteContactListResponseSchema,
    DeleteContactResponse: DeleteContactResponseSchema,
    DeleteCustomVerificationEmailTemplateResponse:
      DeleteCustomVerificationEmailTemplateResponseSchema,
    DeleteDedicatedIpPoolResponse: DeleteDedicatedIpPoolResponseSchema,
    DeleteEmailIdentityPolicyResponse: DeleteEmailIdentityPolicyResponseSchema,
    DeleteEmailIdentityResponse: DeleteEmailIdentityResponseSchema,
    DeleteEmailTemplateResponse: DeleteEmailTemplateResponseSchema,
    DeleteSuppressedDestinationResponse: DeleteSuppressedDestinationResponseSchema,
    DeliverabilityDashboardAccountStatus: DeliverabilityDashboardAccountStatusSchema,
    DeliverabilityTestReport: DeliverabilityTestReportSchema,
    DeliverabilityTestReports: DeliverabilityTestReportsSchema,
    DeliverabilityTestStatus: DeliverabilityTestStatusSchema,
    DeliverabilityTestSubject: DeliverabilityTestSubjectSchema,
    DeliveryOptions: DeliveryOptionsSchema,
    Description: DescriptionSchema,
    Destination: DestinationSchema,
    DimensionName: DimensionNameSchema,
    DimensionValueSource: DimensionValueSourceSchema,
    Dimensions: DimensionsSchema,
    DisplayName: DisplayNameSchema,
    DkimAttributes: DkimAttributesSchema,
    DkimSigningAttributesOrigin: DkimSigningAttributesOriginSchema,
    DkimSigningKeyLength: DkimSigningKeyLengthSchema,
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
    EmailTemplateContent: EmailTemplateContentSchema,
    EmailTemplateData: EmailTemplateDataSchema,
    EmailTemplateHtml: EmailTemplateHtmlSchema,
    EmailTemplateMetadata: EmailTemplateMetadataSchema,
    EmailTemplateMetadataList: EmailTemplateMetadataListSchema,
    EmailTemplateName: EmailTemplateNameSchema,
    EmailTemplateSubject: EmailTemplateSubjectSchema,
    EmailTemplateText: EmailTemplateTextSchema,
    Enabled: EnabledSchema,
    ErrorMessage: ErrorMessageSchema,
    Esp: EspSchema,
    Esps: EspsSchema,
    EventDestination: EventDestinationSchema,
    EventDestinationName: EventDestinationNameSchema,
    EventDestinations: EventDestinationsSchema,
    EventType: EventTypeSchema,
    EventTypes: EventTypesSchema,
    FailedRecordsCount: FailedRecordsCountSchema,
    FailedRecordsS3Url: FailedRecordsS3UrlSchema,
    FailureInfo: FailureInfoSchema,
    FailureRedirectionURL: FailureRedirectionURLSchema,
    FeatureStatus: FeatureStatusSchema,
    FeedbackId: FeedbackIdSchema,
    GeneralEnforcementStatus: GeneralEnforcementStatusSchema,
    GetAccountResponse: GetAccountResponseSchema,
    GetBlacklistReportsResponse: GetBlacklistReportsResponseSchema,
    GetConfigurationSetEventDestinationsResponse:
      GetConfigurationSetEventDestinationsResponseSchema,
    GetConfigurationSetResponse: GetConfigurationSetResponseSchema,
    GetContactListResponse: GetContactListResponseSchema,
    GetContactResponse: GetContactResponseSchema,
    GetCustomVerificationEmailTemplateResponse: GetCustomVerificationEmailTemplateResponseSchema,
    GetDedicatedIpPoolResponse: GetDedicatedIpPoolResponseSchema,
    GetDedicatedIpResponse: GetDedicatedIpResponseSchema,
    GetDedicatedIpsResponse: GetDedicatedIpsResponseSchema,
    GetDeliverabilityDashboardOptionsResponse: GetDeliverabilityDashboardOptionsResponseSchema,
    GetDeliverabilityTestReportResponse: GetDeliverabilityTestReportResponseSchema,
    GetDomainDeliverabilityCampaignResponse: GetDomainDeliverabilityCampaignResponseSchema,
    GetEmailIdentityPoliciesResponse: GetEmailIdentityPoliciesResponseSchema,
    GetEmailIdentityResponse: GetEmailIdentityResponseSchema,
    GetEmailTemplateResponse: GetEmailTemplateResponseSchema,
    GetImportJobResponse: GetImportJobResponseSchema,
    GetSuppressedDestinationResponse: GetSuppressedDestinationResponseSchema,
    GuardianAttributes: GuardianAttributesSchema,
    GuardianOptions: GuardianOptionsSchema,
    Identity: IdentitySchema,
    IdentityInfo: IdentityInfoSchema,
    IdentityInfoList: IdentityInfoListSchema,
    IdentityType: IdentityTypeSchema,
    ImageUrl: ImageUrlSchema,
    ImportDataSource: ImportDataSourceSchema,
    ImportDestination: ImportDestinationSchema,
    ImportJobSummary: ImportJobSummarySchema,
    ImportJobSummaryList: ImportJobSummaryListSchema,
    InboxPlacementTrackingOption: InboxPlacementTrackingOptionSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    Ip: IpSchema,
    IpList: IpListSchema,
    IspName: IspNameSchema,
    IspNameList: IspNameListSchema,
    IspPlacement: IspPlacementSchema,
    IspPlacements: IspPlacementsSchema,
    JobId: JobIdSchema,
    JobStatus: JobStatusSchema,
    KinesisFirehoseDestination: KinesisFirehoseDestinationSchema,
    LastFreshStart: LastFreshStartSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListConfigurationSetsResponse: ListConfigurationSetsResponseSchema,
    ListContactListsResponse: ListContactListsResponseSchema,
    ListContactsResponse: ListContactsResponseSchema,
    ListCustomVerificationEmailTemplatesResponse:
      ListCustomVerificationEmailTemplatesResponseSchema,
    ListDedicatedIpPoolsResponse: ListDedicatedIpPoolsResponseSchema,
    ListDeliverabilityTestReportsResponse: ListDeliverabilityTestReportsResponseSchema,
    ListDomainDeliverabilityCampaignsResponse: ListDomainDeliverabilityCampaignsResponseSchema,
    ListEmailIdentitiesResponse: ListEmailIdentitiesResponseSchema,
    ListEmailTemplatesResponse: ListEmailTemplatesResponseSchema,
    ListImportJobsResponse: ListImportJobsResponseSchema,
    ListOfContactLists: ListOfContactListsSchema,
    ListOfContacts: ListOfContactsSchema,
    ListOfDedicatedIpPools: ListOfDedicatedIpPoolsSchema,
    ListRecommendationFilterValue: ListRecommendationFilterValueSchema,
    ListRecommendationsResponse: ListRecommendationsResponseSchema,
    ListSuppressedDestinationsResponse: ListSuppressedDestinationsResponseSchema,
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    MailFromAttributes: MailFromAttributesSchema,
    MailFromDomainName: MailFromDomainNameSchema,
    MailFromDomainNotVerifiedException: MailFromDomainNotVerifiedExceptionSchema,
    MailFromDomainStatus: MailFromDomainStatusSchema,
    MailType: MailTypeSchema,
    Max24HourSend: Max24HourSendSchema,
    MaxSendRate: MaxSendRateSchema,
    Message: MessageSchema,
    MessageContent: MessageContentSchema,
    MessageData: MessageDataSchema,
    MessageRejected: MessageRejectedSchema,
    MessageTag: MessageTagSchema,
    MessageTagList: MessageTagListSchema,
    MessageTagName: MessageTagNameSchema,
    MessageTagValue: MessageTagValueSchema,
    Metric: MetricSchema,
    MetricDataError: MetricDataErrorSchema,
    MetricDataErrorList: MetricDataErrorListSchema,
    MetricDataResult: MetricDataResultSchema,
    MetricDataResultList: MetricDataResultListSchema,
    MetricDimensionValue: MetricDimensionValueSchema,
    MetricNamespace: MetricNamespaceSchema,
    MetricValueList: MetricValueListSchema,
    NextToken: NextTokenSchema,
    NotFoundException: NotFoundExceptionSchema,
    OutboundMessageId: OutboundMessageIdSchema,
    Percentage: PercentageSchema,
    Percentage100Wrapper: Percentage100WrapperSchema,
    PinpointDestination: PinpointDestinationSchema,
    PlacementStatistics: PlacementStatisticsSchema,
    Policy: PolicySchema,
    PolicyMap: PolicyMapSchema,
    PoolName: PoolNameSchema,
    PrivateKey: PrivateKeySchema,
    ProcessedRecordsCount: ProcessedRecordsCountSchema,
    PutAccountDedicatedIpWarmupAttributesResponse:
      PutAccountDedicatedIpWarmupAttributesResponseSchema,
    PutAccountDetailsResponse: PutAccountDetailsResponseSchema,
    PutAccountSendingAttributesResponse: PutAccountSendingAttributesResponseSchema,
    PutAccountSuppressionAttributesResponse: PutAccountSuppressionAttributesResponseSchema,
    PutAccountVdmAttributesResponse: PutAccountVdmAttributesResponseSchema,
    PutConfigurationSetDeliveryOptionsResponse: PutConfigurationSetDeliveryOptionsResponseSchema,
    PutConfigurationSetReputationOptionsResponse:
      PutConfigurationSetReputationOptionsResponseSchema,
    PutConfigurationSetSendingOptionsResponse: PutConfigurationSetSendingOptionsResponseSchema,
    PutConfigurationSetSuppressionOptionsResponse:
      PutConfigurationSetSuppressionOptionsResponseSchema,
    PutConfigurationSetTrackingOptionsResponse: PutConfigurationSetTrackingOptionsResponseSchema,
    PutConfigurationSetVdmOptionsResponse: PutConfigurationSetVdmOptionsResponseSchema,
    PutDedicatedIpInPoolResponse: PutDedicatedIpInPoolResponseSchema,
    PutDedicatedIpPoolScalingAttributesResponse: PutDedicatedIpPoolScalingAttributesResponseSchema,
    PutDedicatedIpWarmupAttributesResponse: PutDedicatedIpWarmupAttributesResponseSchema,
    PutDeliverabilityDashboardOptionResponse: PutDeliverabilityDashboardOptionResponseSchema,
    PutEmailIdentityConfigurationSetAttributesResponse:
      PutEmailIdentityConfigurationSetAttributesResponseSchema,
    PutEmailIdentityDkimAttributesResponse: PutEmailIdentityDkimAttributesResponseSchema,
    PutEmailIdentityFeedbackAttributesResponse: PutEmailIdentityFeedbackAttributesResponseSchema,
    PutEmailIdentityMailFromAttributesResponse: PutEmailIdentityMailFromAttributesResponseSchema,
    PutSuppressedDestinationResponse: PutSuppressedDestinationResponseSchema,
    QueryErrorCode: QueryErrorCodeSchema,
    QueryErrorMessage: QueryErrorMessageSchema,
    QueryIdentifier: QueryIdentifierSchema,
    RawMessage: RawMessageSchema,
    RawMessageData: RawMessageDataSchema,
    RblName: RblNameSchema,
    Recommendation: RecommendationSchema,
    RecommendationDescription: RecommendationDescriptionSchema,
    RecommendationImpact: RecommendationImpactSchema,
    RecommendationStatus: RecommendationStatusSchema,
    RecommendationType: RecommendationTypeSchema,
    RecommendationsList: RecommendationsListSchema,
    RenderedEmailTemplate: RenderedEmailTemplateSchema,
    ReplacementEmailContent: ReplacementEmailContentSchema,
    ReplacementTemplate: ReplacementTemplateSchema,
    ReportId: ReportIdSchema,
    ReportName: ReportNameSchema,
    ReputationOptions: ReputationOptionsSchema,
    ReviewDetails: ReviewDetailsSchema,
    ReviewStatus: ReviewStatusSchema,
    S3Url: S3UrlSchema,
    ScalingMode: ScalingModeSchema,
    Selector: SelectorSchema,
    SendBulkEmailResponse: SendBulkEmailResponseSchema,
    SendCustomVerificationEmailResponse: SendCustomVerificationEmailResponseSchema,
    SendEmailResponse: SendEmailResponseSchema,
    SendQuota: SendQuotaSchema,
    SendingOptions: SendingOptionsSchema,
    SendingPausedException: SendingPausedExceptionSchema,
    SentLast24Hours: SentLast24HoursSchema,
    SnsDestination: SnsDestinationSchema,
    Subject: SubjectSchema,
    SubscriptionStatus: SubscriptionStatusSchema,
    SuccessRedirectionURL: SuccessRedirectionURLSchema,
    SuppressedDestination: SuppressedDestinationSchema,
    SuppressedDestinationAttributes: SuppressedDestinationAttributesSchema,
    SuppressedDestinationSummaries: SuppressedDestinationSummariesSchema,
    SuppressedDestinationSummary: SuppressedDestinationSummarySchema,
    SuppressionAttributes: SuppressionAttributesSchema,
    SuppressionListDestination: SuppressionListDestinationSchema,
    SuppressionListImportAction: SuppressionListImportActionSchema,
    SuppressionListReason: SuppressionListReasonSchema,
    SuppressionListReasons: SuppressionListReasonsSchema,
    SuppressionOptions: SuppressionOptionsSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagResourceResponse: TagResourceResponseSchema,
    TagValue: TagValueSchema,
    Template: TemplateSchema,
    TemplateContent: TemplateContentSchema,
    TestRenderEmailTemplateResponse: TestRenderEmailTemplateResponseSchema,
    Timestamp: TimestampSchema,
    TimestampList: TimestampListSchema,
    TlsPolicy: TlsPolicySchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    Topic: TopicSchema,
    TopicFilter: TopicFilterSchema,
    TopicName: TopicNameSchema,
    TopicPreference: TopicPreferenceSchema,
    TopicPreferenceList: TopicPreferenceListSchema,
    Topics: TopicsSchema,
    TrackingOptions: TrackingOptionsSchema,
    UnsubscribeAll: UnsubscribeAllSchema,
    UntagResourceResponse: UntagResourceResponseSchema,
    UpdateConfigurationSetEventDestinationResponse:
      UpdateConfigurationSetEventDestinationResponseSchema,
    UpdateContactListResponse: UpdateContactListResponseSchema,
    UpdateContactResponse: UpdateContactResponseSchema,
    UpdateCustomVerificationEmailTemplateResponse:
      UpdateCustomVerificationEmailTemplateResponseSchema,
    UpdateEmailIdentityPolicyResponse: UpdateEmailIdentityPolicyResponseSchema,
    UpdateEmailTemplateResponse: UpdateEmailTemplateResponseSchema,
    UseCaseDescription: UseCaseDescriptionSchema,
    UseDefaultIfPreferenceUnavailable: UseDefaultIfPreferenceUnavailableSchema,
    VdmAttributes: VdmAttributesSchema,
    VdmOptions: VdmOptionsSchema,
    VerificationStatus: VerificationStatusSchema,
    Volume: VolumeSchema,
    WarmupStatus: WarmupStatusSchema,
    WebsiteURL: WebsiteURLSchema,
  })
  .post('/v2/email/metrics/batch', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.BatchGetMetricDataHeaders,
    body: V2Model.BatchGetMetricDataBody,
    response: {
      200: 'BatchGetMetricDataResponse',
      480: 'BadRequestException',
      481: 'InternalServiceErrorException',
      482: 'TooManyRequestsException',
      483: 'NotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Retrieves batches of metric data collected based on your sending activity.</p> <p>You can execute this operation no more than 16 times per second, and with at most 160 queries from the batches per second (cumulative).</p>',
      operationId: 'BatchGetMetricData',
    },
  })
  .get('/v2/email/configuration-sets', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.ListConfigurationSetsQuery,
    headers: V2Model.ListConfigurationSetsHeaders,
    response: {
      200: 'ListConfigurationSetsResponse',
      480: 'TooManyRequestsException',
      481: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>List all of the configuration sets associated with your account in the current region.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
      operationId: 'ListConfigurationSets',
    },
  })
  .post('/v2/email/configuration-sets', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.CreateConfigurationSetHeaders,
    body: V2Model.CreateConfigurationSetBody,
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
        'Create a configuration set. <i>Configuration sets</i> are groups of rules that you can apply to the emails that you send. You apply a configuration set to an email by specifying the name of the configuration set when you call the Amazon SES API v2. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email. ',
      operationId: 'CreateConfigurationSet',
    },
  })
  .get(
    '/v2/email/configuration-sets/:ConfigurationSetName/event-destinations',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V2Model.GetConfigurationSetEventDestinationsParams,
      headers: V2Model.GetConfigurationSetEventDestinationsHeaders,
      response: {
        200: 'GetConfigurationSetEventDestinationsResponse',
        480: 'NotFoundException',
        481: 'TooManyRequestsException',
        482: 'BadRequestException',
      },
      detail: {
        tags: [],
        description:
          '<p>Retrieve a list of event destinations that are associated with a configuration set.</p> <p> <i>Events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
        operationId: 'GetConfigurationSetEventDestinations',
      },
    },
  )
  .post(
    '/v2/email/configuration-sets/:ConfigurationSetName/event-destinations',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V2Model.CreateConfigurationSetEventDestinationParams,
      headers: V2Model.CreateConfigurationSetEventDestinationHeaders,
      body: V2Model.CreateConfigurationSetEventDestinationBody,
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
          '<p>Create an event destination. <i>Events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p> <p>A single configuration set can include more than one event destination.</p>',
        operationId: 'CreateConfigurationSetEventDestination',
      },
    },
  )
  .get(
    '/v2/email/contact-lists/:ContactListName/contacts',
    ({ params, query, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V2Model.ListContactsParams,
      query: V2Model.ListContactsQuery,
      headers: V2Model.ListContactsHeaders,
      body: V2Model.ListContactsBody,
      response: {
        200: 'ListContactsResponse',
        480: 'BadRequestException',
        481: 'TooManyRequestsException',
        482: 'NotFoundException',
      },
      detail: {
        tags: [],
        description: 'Lists the contacts present in a specific contact list.',
        operationId: 'ListContacts',
      },
    },
  )
  .post('/v2/email/contact-lists/:ContactListName/contacts', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.CreateContactParams,
    headers: V2Model.CreateContactHeaders,
    body: V2Model.CreateContactBody,
    response: {
      200: 'CreateContactResponse',
      480: 'BadRequestException',
      481: 'TooManyRequestsException',
      482: 'NotFoundException',
      483: 'AlreadyExistsException',
    },
    detail: {
      tags: [],
      description:
        'Creates a contact, which is an end-user who is receiving the email, and adds them to a contact list.',
      operationId: 'CreateContact',
    },
  })
  .get('/v2/email/contact-lists', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.ListContactListsQuery,
    headers: V2Model.ListContactListsHeaders,
    response: {
      200: 'ListContactListsResponse',
      480: 'BadRequestException',
      481: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Lists all of the contact lists available.',
      operationId: 'ListContactLists',
    },
  })
  .post('/v2/email/contact-lists', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.CreateContactListHeaders,
    body: V2Model.CreateContactListBody,
    response: {
      200: 'CreateContactListResponse',
      480: 'BadRequestException',
      481: 'TooManyRequestsException',
      482: 'AlreadyExistsException',
      483: 'LimitExceededException',
    },
    detail: { tags: [], description: 'Creates a contact list.', operationId: 'CreateContactList' },
  })
  .get('/v2/email/custom-verification-email-templates', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.ListCustomVerificationEmailTemplatesQuery,
    headers: V2Model.ListCustomVerificationEmailTemplatesHeaders,
    response: {
      200: 'ListCustomVerificationEmailTemplatesResponse',
      480: 'TooManyRequestsException',
      481: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists the existing custom verification email templates for your account in the current Amazon Web Services Region.</p> <p>For more information about custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/dg/creating-identities.html#send-email-verify-address-custom">Using custom verification email templates</a> in the <i>Amazon SES Developer Guide</i>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'ListCustomVerificationEmailTemplates',
    },
  })
  .post('/v2/email/custom-verification-email-templates', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.CreateCustomVerificationEmailTemplateHeaders,
    body: V2Model.CreateCustomVerificationEmailTemplateBody,
    response: {
      200: 'CreateCustomVerificationEmailTemplateResponse',
      480: 'BadRequestException',
      481: 'AlreadyExistsException',
      482: 'NotFoundException',
      483: 'TooManyRequestsException',
      484: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a new custom verification email template.</p> <p>For more information about custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/dg/creating-identities.html#send-email-verify-address-custom">Using custom verification email templates</a> in the <i>Amazon SES Developer Guide</i>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'CreateCustomVerificationEmailTemplate',
    },
  })
  .get('/v2/email/dedicated-ip-pools', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.ListDedicatedIpPoolsQuery,
    headers: V2Model.ListDedicatedIpPoolsHeaders,
    response: {
      200: 'ListDedicatedIpPoolsResponse',
      480: 'TooManyRequestsException',
      481: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        'List all of the dedicated IP pools that exist in your Amazon Web Services account in the current Region.',
      operationId: 'ListDedicatedIpPools',
    },
  })
  .post('/v2/email/dedicated-ip-pools', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.CreateDedicatedIpPoolHeaders,
    body: V2Model.CreateDedicatedIpPoolBody,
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
        'Create a new pool of dedicated IP addresses. A pool can include one or more dedicated IP addresses that are associated with your Amazon Web Services account. You can associate a pool with a configuration set. When you send an email that uses that configuration set, the message is sent from one of the addresses in the associated pool.',
      operationId: 'CreateDedicatedIpPool',
    },
  })
  .post('/v2/email/deliverability-dashboard/test', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.CreateDeliverabilityTestReportHeaders,
    body: V2Model.CreateDeliverabilityTestReportBody,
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
        'Create a new predictive inbox placement test. Predictive inbox placement tests can help you predict how your messages will be handled by various email providers around the world. When you perform a predictive inbox placement test, you provide a sample message that contains the content that you plan to send to your customers. Amazon SES then sends that message to special email addresses spread across several major email providers. After about 24 hours, the test is complete, and you can use the <code>GetDeliverabilityTestReport</code> operation to view the results of the test.',
      operationId: 'CreateDeliverabilityTestReport',
    },
  })
  .get('/v2/email/identities', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.ListEmailIdentitiesQuery,
    headers: V2Model.ListEmailIdentitiesHeaders,
    response: {
      200: 'ListEmailIdentitiesResponse',
      480: 'TooManyRequestsException',
      481: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        "Returns a list of all of the email identities that are associated with your Amazon Web Services account. An identity can be either an email address or a domain. This operation returns identities that are verified as well as those that aren't. This operation returns identities that are associated with Amazon SES and Amazon Pinpoint.",
      operationId: 'ListEmailIdentities',
    },
  })
  .post('/v2/email/identities', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.CreateEmailIdentityHeaders,
    body: V2Model.CreateEmailIdentityBody,
    response: {
      200: 'CreateEmailIdentityResponse',
      480: 'AlreadyExistsException',
      481: 'LimitExceededException',
      482: 'TooManyRequestsException',
      483: 'BadRequestException',
      484: 'ConcurrentModificationException',
      485: 'NotFoundException',
    },
    detail: {
      tags: [],
      description:
        "<p>Starts the process of verifying an email identity. An <i>identity</i> is an email address or domain that you use when you send email. Before you can use an identity to send email, you first have to verify it. By verifying an identity, you demonstrate that you're the owner of the identity, and that you've given Amazon SES API v2 permission to send email from the identity.</p> <p>When you verify an email address, Amazon SES sends an email to the address. Your email address is verified as soon as you follow the link in the verification email. </p> <p>When you verify a domain without specifying the <code>DkimSigningAttributes</code> object, this operation provides a set of DKIM tokens. You can convert these tokens into CNAME records, which you then add to the DNS configuration for your domain. Your domain is verified when Amazon SES detects these records in the DNS configuration for your domain. This verification method is known as <a href=\"https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html\">Easy DKIM</a>.</p> <p>Alternatively, you can perform the verification process by providing your own public-private key pair. This verification method is known as Bring Your Own DKIM (BYODKIM). To use BYODKIM, your call to the <code>CreateEmailIdentity</code> operation has to include the <code>DkimSigningAttributes</code> object. When you specify this object, you provide a selector (a component of the DNS record name that identifies the public key to use for DKIM authentication) and a private key.</p> <p>When you verify a domain, this operation provides a set of DKIM tokens, which you can convert into CNAME tokens. You add these CNAME tokens to the DNS configuration for your domain. Your domain is verified when Amazon SES detects these records in the DNS configuration for your domain. For some DNS providers, it can take 72 hours or more to complete the domain verification process.</p> <p>Additionally, you can associate an existing configuration set with the email identity that you're verifying.</p>",
      operationId: 'CreateEmailIdentity',
    },
  })
  .put(
    '/v2/email/identities/:EmailIdentity/policies/:PolicyName',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V2Model.UpdateEmailIdentityPolicyParams,
      headers: V2Model.UpdateEmailIdentityPolicyHeaders,
      body: V2Model.UpdateEmailIdentityPolicyBody,
      response: {
        200: 'UpdateEmailIdentityPolicyResponse',
        480: 'NotFoundException',
        481: 'TooManyRequestsException',
        482: 'BadRequestException',
      },
      detail: {
        tags: [],
        description:
          '<p>Updates the specified sending authorization policy for the given identity (an email address or a domain). This API returns successfully even if a policy with the specified name does not exist.</p> <note> <p>This API is for the identity owner only. If you have not verified the identity, this API will return an error.</p> </note> <p>Sending authorization is a feature that enables an identity owner to authorize other senders to use its identities. For information about using sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
        operationId: 'UpdateEmailIdentityPolicy',
      },
    },
  )
  .post(
    '/v2/email/identities/:EmailIdentity/policies/:PolicyName',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V2Model.CreateEmailIdentityPolicyParams,
      headers: V2Model.CreateEmailIdentityPolicyHeaders,
      body: V2Model.CreateEmailIdentityPolicyBody,
      response: {
        200: 'CreateEmailIdentityPolicyResponse',
        480: 'NotFoundException',
        481: 'AlreadyExistsException',
        482: 'TooManyRequestsException',
        483: 'LimitExceededException',
        484: 'BadRequestException',
      },
      detail: {
        tags: [],
        description:
          '<p>Creates the specified sending authorization policy for the given identity (an email address or a domain).</p> <note> <p>This API is for the identity owner only. If you have not verified the identity, this API will return an error.</p> </note> <p>Sending authorization is a feature that enables an identity owner to authorize other senders to use its identities. For information about using sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
        operationId: 'CreateEmailIdentityPolicy',
      },
    },
  )
  .delete('/v2/email/identities/:EmailIdentity/policies/:PolicyName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.DeleteEmailIdentityPolicyParams,
    headers: V2Model.DeleteEmailIdentityPolicyHeaders,
    response: {
      200: 'DeleteEmailIdentityPolicyResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified sending authorization policy for the given identity (an email address or a domain). This API returns successfully even if a policy with the specified name does not exist.</p> <note> <p>This API is for the identity owner only. If you have not verified the identity, this API will return an error.</p> </note> <p>Sending authorization is a feature that enables an identity owner to authorize other senders to use its identities. For information about using sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'DeleteEmailIdentityPolicy',
    },
  })
  .get('/v2/email/templates', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.ListEmailTemplatesQuery,
    headers: V2Model.ListEmailTemplatesHeaders,
    response: {
      200: 'ListEmailTemplatesResponse',
      480: 'TooManyRequestsException',
      481: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists the email templates present in your Amazon SES account in the current Amazon Web Services Region.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'ListEmailTemplates',
    },
  })
  .post('/v2/email/templates', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.CreateEmailTemplateHeaders,
    body: V2Model.CreateEmailTemplateBody,
    response: {
      200: 'CreateEmailTemplateResponse',
      480: 'AlreadyExistsException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
      483: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates an email template. Email templates enable you to send personalized email to one or more destinations in a single API operation. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'CreateEmailTemplate',
    },
  })
  .get('/v2/email/import-jobs', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: V2Model.ListImportJobsQuery,
    headers: V2Model.ListImportJobsHeaders,
    body: V2Model.ListImportJobsBody,
    response: {
      200: 'ListImportJobsResponse',
      480: 'TooManyRequestsException',
      481: 'BadRequestException',
    },
    detail: {
      tags: [],
      description: 'Lists all of the import jobs.',
      operationId: 'ListImportJobs',
    },
  })
  .post('/v2/email/import-jobs', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.CreateImportJobHeaders,
    body: V2Model.CreateImportJobBody,
    response: {
      200: 'CreateImportJobResponse',
      480: 'BadRequestException',
      481: 'LimitExceededException',
      482: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Creates an import job for a data destination.',
      operationId: 'CreateImportJob',
    },
  })
  .get('/v2/email/configuration-sets/:ConfigurationSetName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetConfigurationSetParams,
    headers: V2Model.GetConfigurationSetHeaders,
    response: {
      200: 'GetConfigurationSetResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        "<p>Get information about an existing configuration set, including the dedicated IP pool that it's associated with, whether or not it's enabled for sending email, and more.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>",
      operationId: 'GetConfigurationSet',
    },
  })
  .delete('/v2/email/configuration-sets/:ConfigurationSetName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.DeleteConfigurationSetParams,
    headers: V2Model.DeleteConfigurationSetHeaders,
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
        '<p>Delete an existing configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
      operationId: 'DeleteConfigurationSet',
    },
  })
  .put(
    '/v2/email/configuration-sets/:ConfigurationSetName/event-destinations/:EventDestinationName',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V2Model.UpdateConfigurationSetEventDestinationParams,
      headers: V2Model.UpdateConfigurationSetEventDestinationHeaders,
      body: V2Model.UpdateConfigurationSetEventDestinationBody,
      response: {
        200: 'UpdateConfigurationSetEventDestinationResponse',
        480: 'NotFoundException',
        481: 'TooManyRequestsException',
        482: 'BadRequestException',
      },
      detail: {
        tags: [],
        description:
          '<p>Update the configuration of an event destination for a configuration set.</p> <p> <i>Events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
        operationId: 'UpdateConfigurationSetEventDestination',
      },
    },
  )
  .delete(
    '/v2/email/configuration-sets/:ConfigurationSetName/event-destinations/:EventDestinationName',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V2Model.DeleteConfigurationSetEventDestinationParams,
      headers: V2Model.DeleteConfigurationSetEventDestinationHeaders,
      response: {
        200: 'DeleteConfigurationSetEventDestinationResponse',
        480: 'NotFoundException',
        481: 'TooManyRequestsException',
        482: 'BadRequestException',
      },
      detail: {
        tags: [],
        description:
          '<p>Delete an event destination.</p> <p> <i>Events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
        operationId: 'DeleteConfigurationSetEventDestination',
      },
    },
  )
  .get(
    '/v2/email/contact-lists/:ContactListName/contacts/:EmailAddress',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V2Model.GetContactParams,
      headers: V2Model.GetContactHeaders,
      response: {
        200: 'GetContactResponse',
        480: 'BadRequestException',
        481: 'TooManyRequestsException',
        482: 'NotFoundException',
      },
      detail: {
        tags: [],
        description: 'Returns a contact from a contact list.',
        operationId: 'GetContact',
      },
    },
  )
  .put(
    '/v2/email/contact-lists/:ContactListName/contacts/:EmailAddress',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V2Model.UpdateContactParams,
      headers: V2Model.UpdateContactHeaders,
      body: V2Model.UpdateContactBody,
      response: {
        200: 'UpdateContactResponse',
        480: 'BadRequestException',
        481: 'TooManyRequestsException',
        482: 'NotFoundException',
        483: 'ConcurrentModificationException',
      },
      detail: {
        tags: [],
        description:
          "Updates a contact's preferences for a list. It is not necessary to specify all existing topic preferences in the TopicPreferences object, just the ones that need updating.",
        operationId: 'UpdateContact',
      },
    },
  )
  .delete(
    '/v2/email/contact-lists/:ContactListName/contacts/:EmailAddress',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V2Model.DeleteContactParams,
      headers: V2Model.DeleteContactHeaders,
      response: {
        200: 'DeleteContactResponse',
        480: 'BadRequestException',
        481: 'TooManyRequestsException',
        482: 'NotFoundException',
      },
      detail: {
        tags: [],
        description: 'Removes a contact from a contact list.',
        operationId: 'DeleteContact',
      },
    },
  )
  .get('/v2/email/contact-lists/:ContactListName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetContactListParams,
    headers: V2Model.GetContactListHeaders,
    response: {
      200: 'GetContactListResponse',
      480: 'TooManyRequestsException',
      481: 'NotFoundException',
      482: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        'Returns contact list metadata. It does not return any information about the contacts present in the list.',
      operationId: 'GetContactList',
    },
  })
  .put('/v2/email/contact-lists/:ContactListName', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.UpdateContactListParams,
    headers: V2Model.UpdateContactListHeaders,
    body: V2Model.UpdateContactListBody,
    response: {
      200: 'UpdateContactListResponse',
      480: 'BadRequestException',
      481: 'TooManyRequestsException',
      482: 'NotFoundException',
      483: 'ConcurrentModificationException',
    },
    detail: {
      tags: [],
      description: 'Updates contact list metadata. This operation does a complete replacement.',
      operationId: 'UpdateContactList',
    },
  })
  .delete('/v2/email/contact-lists/:ContactListName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.DeleteContactListParams,
    headers: V2Model.DeleteContactListHeaders,
    response: {
      200: 'DeleteContactListResponse',
      480: 'TooManyRequestsException',
      481: 'NotFoundException',
      482: 'BadRequestException',
      483: 'ConcurrentModificationException',
    },
    detail: {
      tags: [],
      description: 'Deletes a contact list and all of the contacts on that list.',
      operationId: 'DeleteContactList',
    },
  })
  .get('/v2/email/custom-verification-email-templates/:TemplateName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetCustomVerificationEmailTemplateParams,
    headers: V2Model.GetCustomVerificationEmailTemplateHeaders,
    response: {
      200: 'GetCustomVerificationEmailTemplateResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns the custom email verification template for the template name you specify.</p> <p>For more information about custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/dg/creating-identities.html#send-email-verify-address-custom">Using custom verification email templates</a> in the <i>Amazon SES Developer Guide</i>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'GetCustomVerificationEmailTemplate',
    },
  })
  .put(
    '/v2/email/custom-verification-email-templates/:TemplateName',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V2Model.UpdateCustomVerificationEmailTemplateParams,
      headers: V2Model.UpdateCustomVerificationEmailTemplateHeaders,
      body: V2Model.UpdateCustomVerificationEmailTemplateBody,
      response: {
        200: 'UpdateCustomVerificationEmailTemplateResponse',
        480: 'NotFoundException',
        481: 'BadRequestException',
        482: 'TooManyRequestsException',
      },
      detail: {
        tags: [],
        description:
          '<p>Updates an existing custom verification email template.</p> <p>For more information about custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/dg/creating-identities.html#send-email-verify-address-custom">Using custom verification email templates</a> in the <i>Amazon SES Developer Guide</i>.</p> <p>You can execute this operation no more than once per second.</p>',
        operationId: 'UpdateCustomVerificationEmailTemplate',
      },
    },
  )
  .delete(
    '/v2/email/custom-verification-email-templates/:TemplateName',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V2Model.DeleteCustomVerificationEmailTemplateParams,
      headers: V2Model.DeleteCustomVerificationEmailTemplateHeaders,
      response: {
        200: 'DeleteCustomVerificationEmailTemplateResponse',
        480: 'NotFoundException',
        481: 'TooManyRequestsException',
        482: 'BadRequestException',
      },
      detail: {
        tags: [],
        description:
          '<p>Deletes an existing custom verification email template.</p> <p>For more information about custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/dg/creating-identities.html#send-email-verify-address-custom">Using custom verification email templates</a> in the <i>Amazon SES Developer Guide</i>.</p> <p>You can execute this operation no more than once per second.</p>',
        operationId: 'DeleteCustomVerificationEmailTemplate',
      },
    },
  )
  .get('/v2/email/dedicated-ip-pools/:PoolName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetDedicatedIpPoolParams,
    headers: V2Model.GetDedicatedIpPoolHeaders,
    response: {
      200: 'GetDedicatedIpPoolResponse',
      480: 'TooManyRequestsException',
      481: 'NotFoundException',
      482: 'BadRequestException',
    },
    detail: {
      tags: [],
      description: 'Retrieve information about the dedicated pool.',
      operationId: 'GetDedicatedIpPool',
    },
  })
  .delete('/v2/email/dedicated-ip-pools/:PoolName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.DeleteDedicatedIpPoolParams,
    headers: V2Model.DeleteDedicatedIpPoolHeaders,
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
  .get('/v2/email/identities/:EmailIdentity', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetEmailIdentityParams,
    headers: V2Model.GetEmailIdentityHeaders,
    response: {
      200: 'GetEmailIdentityResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        "Provides information about a specific identity, including the identity's verification status, sending authorization policies, its DKIM authentication status, and its custom Mail-From settings.",
      operationId: 'GetEmailIdentity',
    },
  })
  .delete('/v2/email/identities/:EmailIdentity', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.DeleteEmailIdentityParams,
    headers: V2Model.DeleteEmailIdentityHeaders,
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
        'Deletes an email identity. An identity can be either an email address or a domain name.',
      operationId: 'DeleteEmailIdentity',
    },
  })
  .get('/v2/email/templates/:TemplateName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetEmailTemplateParams,
    headers: V2Model.GetEmailTemplateHeaders,
    response: {
      200: 'GetEmailTemplateResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>Displays the template object (which includes the subject line, HTML part and text part) for the template you specify.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'GetEmailTemplate',
    },
  })
  .put('/v2/email/templates/:TemplateName', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.UpdateEmailTemplateParams,
    headers: V2Model.UpdateEmailTemplateHeaders,
    body: V2Model.UpdateEmailTemplateBody,
    response: {
      200: 'UpdateEmailTemplateResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>Updates an email template. Email templates enable you to send personalized email to one or more destinations in a single API operation. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'UpdateEmailTemplate',
    },
  })
  .delete('/v2/email/templates/:TemplateName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.DeleteEmailTemplateParams,
    headers: V2Model.DeleteEmailTemplateHeaders,
    response: {
      200: 'DeleteEmailTemplateResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes an email template.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'DeleteEmailTemplate',
    },
  })
  .get('/v2/email/suppression/addresses/:EmailAddress', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetSuppressedDestinationParams,
    headers: V2Model.GetSuppressedDestinationHeaders,
    response: {
      200: 'GetSuppressedDestinationResponse',
      480: 'BadRequestException',
      481: 'TooManyRequestsException',
      482: 'NotFoundException',
    },
    detail: {
      tags: [],
      description:
        "Retrieves information about a specific email address that's on the suppression list for your account.",
      operationId: 'GetSuppressedDestination',
    },
  })
  .delete('/v2/email/suppression/addresses/:EmailAddress', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.DeleteSuppressedDestinationParams,
    headers: V2Model.DeleteSuppressedDestinationHeaders,
    response: {
      200: 'DeleteSuppressedDestinationResponse',
      480: 'NotFoundException',
      481: 'BadRequestException',
      482: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Removes an email address from the suppression list for your account.',
      operationId: 'DeleteSuppressedDestination',
    },
  })
  .get('/v2/email/account', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V2Model.GetAccountHeaders,
    response: {
      200: 'GetAccountResponse',
      480: 'TooManyRequestsException',
      481: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        'Obtain information about the email-sending status and capabilities of your Amazon SES account in the current Amazon Web Services Region.',
      operationId: 'GetAccount',
    },
  })
  .get(
    '/v2/email/deliverability-dashboard/blacklist-report#BlacklistItemNames',
    ({ query, headers }) => { throw new Error('Not implemented') },
    {
      query: V2Model.GetBlacklistReportsQuery,
      headers: V2Model.GetBlacklistReportsHeaders,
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
  .get('/v2/email/dedicated-ips/:IP', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetDedicatedIpParams,
    headers: V2Model.GetDedicatedIpHeaders,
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
  .get('/v2/email/dedicated-ips', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.GetDedicatedIpsQuery,
    headers: V2Model.GetDedicatedIpsHeaders,
    response: {
      200: 'GetDedicatedIpsResponse',
      480: 'TooManyRequestsException',
      481: 'NotFoundException',
      482: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        'List the dedicated IP addresses that are associated with your Amazon Web Services account.',
      operationId: 'GetDedicatedIps',
    },
  })
  .get('/v2/email/deliverability-dashboard', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V2Model.GetDeliverabilityDashboardOptionsHeaders,
    response: {
      200: 'GetDeliverabilityDashboardOptionsResponse',
      480: 'TooManyRequestsException',
      481: 'LimitExceededException',
      482: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>Retrieve information about the status of the Deliverability dashboard for your account. When the Deliverability dashboard is enabled, you gain access to reputation, deliverability, and other metrics for the domains that you use to send email. You also gain the ability to perform predictive inbox placement tests.</p> <p>When you use the Deliverability dashboard, you pay a monthly subscription charge, in addition to any other fees that you accrue by using Amazon SES and other Amazon Web Services services. For more information about the features and cost of a Deliverability dashboard subscription, see <a href="http://aws.amazon.com/ses/pricing/">Amazon SES Pricing</a>.</p>',
      operationId: 'GetDeliverabilityDashboardOptions',
    },
  })
  .put('/v2/email/deliverability-dashboard', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.PutDeliverabilityDashboardOptionHeaders,
    body: V2Model.PutDeliverabilityDashboardOptionBody,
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
        '<p>Enable or disable the Deliverability dashboard. When you enable the Deliverability dashboard, you gain access to reputation, deliverability, and other metrics for the domains that you use to send email. You also gain the ability to perform predictive inbox placement tests.</p> <p>When you use the Deliverability dashboard, you pay a monthly subscription charge, in addition to any other fees that you accrue by using Amazon SES and other Amazon Web Services services. For more information about the features and cost of a Deliverability dashboard subscription, see <a href="http://aws.amazon.com/ses/pricing/">Amazon SES Pricing</a>.</p>',
      operationId: 'PutDeliverabilityDashboardOption',
    },
  })
  .get('/v2/email/deliverability-dashboard/test-reports/:ReportId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetDeliverabilityTestReportParams,
    headers: V2Model.GetDeliverabilityTestReportHeaders,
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
  .get('/v2/email/deliverability-dashboard/campaigns/:CampaignId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetDomainDeliverabilityCampaignParams,
    headers: V2Model.GetDomainDeliverabilityCampaignHeaders,
    response: {
      200: 'GetDomainDeliverabilityCampaignResponse',
      480: 'TooManyRequestsException',
      481: 'BadRequestException',
      482: 'NotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Retrieve all the deliverability data for a specific campaign. This data is available for a campaign only if the campaign sent email by using a domain that the Deliverability dashboard is enabled for.',
      operationId: 'GetDomainDeliverabilityCampaign',
    },
  })
  .get('/v2/email/identities/:EmailIdentity/policies', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetEmailIdentityPoliciesParams,
    headers: V2Model.GetEmailIdentityPoliciesHeaders,
    response: {
      200: 'GetEmailIdentityPoliciesResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns the requested sending authorization policies for the given identity (an email address or a domain). The policies are returned as a map of policy names to policy contents. You can retrieve a maximum of 20 policies at a time.</p> <note> <p>This API is for the identity owner only. If you have not verified the identity, this API will return an error.</p> </note> <p>Sending authorization is a feature that enables an identity owner to authorize other senders to use its identities. For information about using sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'GetEmailIdentityPolicies',
    },
  })
  .get('/v2/email/import-jobs/:JobId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetImportJobParams,
    headers: V2Model.GetImportJobHeaders,
    response: {
      200: 'GetImportJobResponse',
      480: 'BadRequestException',
      481: 'NotFoundException',
      482: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Provides information about an import job.',
      operationId: 'GetImportJob',
    },
  })
  .get('/v2/email/deliverability-dashboard/test-reports', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.ListDeliverabilityTestReportsQuery,
    headers: V2Model.ListDeliverabilityTestReportsHeaders,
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
    '/v2/email/deliverability-dashboard/domains/:SubscribedDomain/campaigns#StartDate&EndDate',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: V2Model.ListDomainDeliverabilityCampaignsParams,
      query: V2Model.ListDomainDeliverabilityCampaignsQuery,
      headers: V2Model.ListDomainDeliverabilityCampaignsHeaders,
      response: {
        200: 'ListDomainDeliverabilityCampaignsResponse',
        480: 'TooManyRequestsException',
        481: 'BadRequestException',
        482: 'NotFoundException',
      },
      detail: {
        tags: [],
        description:
          'Retrieve deliverability data for all the campaigns that used a specific domain to send email during a specified time range. This data is available for a domain only if you enabled the Deliverability dashboard for the domain.',
        operationId: 'ListDomainDeliverabilityCampaigns',
      },
    },
  )
  .post('/v2/email/vdm/recommendations', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: V2Model.ListRecommendationsQuery,
    headers: V2Model.ListRecommendationsHeaders,
    body: V2Model.ListRecommendationsBody,
    response: {
      200: 'ListRecommendationsResponse',
      480: 'TooManyRequestsException',
      481: 'BadRequestException',
      482: 'NotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists the recommendations present in your Amazon SES account in the current Amazon Web Services Region.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'ListRecommendations',
    },
  })
  .get('/v2/email/suppression/addresses', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.ListSuppressedDestinationsQuery,
    headers: V2Model.ListSuppressedDestinationsHeaders,
    response: {
      200: 'ListSuppressedDestinationsResponse',
      480: 'BadRequestException',
      481: 'TooManyRequestsException',
      482: 'InvalidNextTokenException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves a list of email addresses that are on the suppression list for your account.',
      operationId: 'ListSuppressedDestinations',
    },
  })
  .put('/v2/email/suppression/addresses', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.PutSuppressedDestinationHeaders,
    body: V2Model.PutSuppressedDestinationBody,
    response: {
      200: 'PutSuppressedDestinationResponse',
      480: 'BadRequestException',
      481: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Adds an email address to the suppression list for your account.',
      operationId: 'PutSuppressedDestination',
    },
  })
  .get('/v2/email/tags#ResourceArn', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.ListTagsForResourceQuery,
    headers: V2Model.ListTagsForResourceHeaders,
    response: {
      200: 'ListTagsForResourceResponse',
      480: 'BadRequestException',
      481: 'NotFoundException',
      482: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        'Retrieve a list of the tags (keys and values) that are associated with a specified resource. A <i>tag</i> is a label that you optionally define and associate with a resource. Each tag consists of a required <i>tag key</i> and an optional associated <i>tag value</i>. A tag key is a general label that acts as a category for more specific tag values. A tag value acts as a descriptor within a tag key.',
      operationId: 'ListTagsForResource',
    },
  })
  .put('/v2/email/account/dedicated-ips/warmup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.PutAccountDedicatedIpWarmupAttributesHeaders,
    body: V2Model.PutAccountDedicatedIpWarmupAttributesBody,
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
  .post('/v2/email/account/details', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.PutAccountDetailsHeaders,
    body: V2Model.PutAccountDetailsBody,
    response: {
      200: 'PutAccountDetailsResponse',
      480: 'TooManyRequestsException',
      481: 'BadRequestException',
      482: 'ConflictException',
    },
    detail: {
      tags: [],
      description: 'Update your Amazon SES account details.',
      operationId: 'PutAccountDetails',
    },
  })
  .put('/v2/email/account/sending', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.PutAccountSendingAttributesHeaders,
    body: V2Model.PutAccountSendingAttributesBody,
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
  .put('/v2/email/account/suppression', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.PutAccountSuppressionAttributesHeaders,
    body: V2Model.PutAccountSuppressionAttributesBody,
    response: {
      200: 'PutAccountSuppressionAttributesResponse',
      480: 'TooManyRequestsException',
      481: 'BadRequestException',
    },
    detail: {
      tags: [],
      description: 'Change the settings for the account-level suppression list.',
      operationId: 'PutAccountSuppressionAttributes',
    },
  })
  .put('/v2/email/account/vdm', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.PutAccountVdmAttributesHeaders,
    body: V2Model.PutAccountVdmAttributesBody,
    response: {
      200: 'PutAccountVdmAttributesResponse',
      480: 'BadRequestException',
      481: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        '<p>Update your Amazon SES account VDM attributes.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'PutAccountVdmAttributes',
    },
  })
  .put(
    '/v2/email/configuration-sets/:ConfigurationSetName/delivery-options',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V2Model.PutConfigurationSetDeliveryOptionsParams,
      headers: V2Model.PutConfigurationSetDeliveryOptionsHeaders,
      body: V2Model.PutConfigurationSetDeliveryOptionsBody,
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
    '/v2/email/configuration-sets/:ConfigurationSetName/reputation-options',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V2Model.PutConfigurationSetReputationOptionsParams,
      headers: V2Model.PutConfigurationSetReputationOptionsHeaders,
      body: V2Model.PutConfigurationSetReputationOptionsBody,
      response: {
        200: 'PutConfigurationSetReputationOptionsResponse',
        480: 'NotFoundException',
        481: 'TooManyRequestsException',
        482: 'BadRequestException',
      },
      detail: {
        tags: [],
        description:
          'Enable or disable collection of reputation metrics for emails that you send using a particular configuration set in a specific Amazon Web Services Region.',
        operationId: 'PutConfigurationSetReputationOptions',
      },
    },
  )
  .put(
    '/v2/email/configuration-sets/:ConfigurationSetName/sending',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V2Model.PutConfigurationSetSendingOptionsParams,
      headers: V2Model.PutConfigurationSetSendingOptionsHeaders,
      body: V2Model.PutConfigurationSetSendingOptionsBody,
      response: {
        200: 'PutConfigurationSetSendingOptionsResponse',
        480: 'NotFoundException',
        481: 'TooManyRequestsException',
        482: 'BadRequestException',
      },
      detail: {
        tags: [],
        description:
          'Enable or disable email sending for messages that use a particular configuration set in a specific Amazon Web Services Region.',
        operationId: 'PutConfigurationSetSendingOptions',
      },
    },
  )
  .put(
    '/v2/email/configuration-sets/:ConfigurationSetName/suppression-options',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V2Model.PutConfigurationSetSuppressionOptionsParams,
      headers: V2Model.PutConfigurationSetSuppressionOptionsHeaders,
      body: V2Model.PutConfigurationSetSuppressionOptionsBody,
      response: {
        200: 'PutConfigurationSetSuppressionOptionsResponse',
        480: 'NotFoundException',
        481: 'TooManyRequestsException',
        482: 'BadRequestException',
      },
      detail: {
        tags: [],
        description: 'Specify the account suppression list preferences for a configuration set.',
        operationId: 'PutConfigurationSetSuppressionOptions',
      },
    },
  )
  .put(
    '/v2/email/configuration-sets/:ConfigurationSetName/tracking-options',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V2Model.PutConfigurationSetTrackingOptionsParams,
      headers: V2Model.PutConfigurationSetTrackingOptionsHeaders,
      body: V2Model.PutConfigurationSetTrackingOptionsBody,
      response: {
        200: 'PutConfigurationSetTrackingOptionsResponse',
        480: 'NotFoundException',
        481: 'TooManyRequestsException',
        482: 'BadRequestException',
      },
      detail: {
        tags: [],
        description:
          'Specify a custom domain to use for open and click tracking elements in email that you send.',
        operationId: 'PutConfigurationSetTrackingOptions',
      },
    },
  )
  .put(
    '/v2/email/configuration-sets/:ConfigurationSetName/vdm-options',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V2Model.PutConfigurationSetVdmOptionsParams,
      headers: V2Model.PutConfigurationSetVdmOptionsHeaders,
      body: V2Model.PutConfigurationSetVdmOptionsBody,
      response: {
        200: 'PutConfigurationSetVdmOptionsResponse',
        480: 'NotFoundException',
        481: 'TooManyRequestsException',
        482: 'BadRequestException',
      },
      detail: {
        tags: [],
        description:
          '<p>Specify VDM preferences for email that you send using the configuration set.</p> <p>You can execute this operation no more than once per second.</p>',
        operationId: 'PutConfigurationSetVdmOptions',
      },
    },
  )
  .put('/v2/email/dedicated-ips/:IP/pool', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.PutDedicatedIpInPoolParams,
    headers: V2Model.PutDedicatedIpInPoolHeaders,
    body: V2Model.PutDedicatedIpInPoolBody,
    response: {
      200: 'PutDedicatedIpInPoolResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>Move a dedicated IP address to an existing dedicated IP pool.</p> <note> <p>The dedicated IP address that you specify must already exist, and must be associated with your Amazon Web Services account. </p> <p>The dedicated IP pool you specify must already exist. You can create a new pool by using the <code>CreateDedicatedIpPool</code> operation.</p> </note>',
      operationId: 'PutDedicatedIpInPool',
    },
  })
  .put('/v2/email/dedicated-ip-pools/:PoolName/scaling', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.PutDedicatedIpPoolScalingAttributesParams,
    headers: V2Model.PutDedicatedIpPoolScalingAttributesHeaders,
    body: V2Model.PutDedicatedIpPoolScalingAttributesBody,
    response: {
      200: 'PutDedicatedIpPoolScalingAttributesResponse',
      480: 'NotFoundException',
      481: 'ConcurrentModificationException',
      482: 'TooManyRequestsException',
      483: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>Used to convert a dedicated IP pool to a different scaling mode.</p> <note> <p> <code>MANAGED</code> pools cannot be converted to <code>STANDARD</code> scaling mode.</p> </note>',
      operationId: 'PutDedicatedIpPoolScalingAttributes',
    },
  })
  .put('/v2/email/dedicated-ips/:IP/warmup', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.PutDedicatedIpWarmupAttributesParams,
    headers: V2Model.PutDedicatedIpWarmupAttributesHeaders,
    body: V2Model.PutDedicatedIpWarmupAttributesBody,
    response: {
      200: 'PutDedicatedIpWarmupAttributesResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
    },
    detail: { tags: [], description: '<p/>', operationId: 'PutDedicatedIpWarmupAttributes' },
  })
  .put('/v2/email/identities/:EmailIdentity/configuration-set', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.PutEmailIdentityConfigurationSetAttributesParams,
    headers: V2Model.PutEmailIdentityConfigurationSetAttributesHeaders,
    body: V2Model.PutEmailIdentityConfigurationSetAttributesBody,
    response: {
      200: 'PutEmailIdentityConfigurationSetAttributesResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
    },
    detail: {
      tags: [],
      description: 'Used to associate a configuration set with an email identity.',
      operationId: 'PutEmailIdentityConfigurationSetAttributes',
    },
  })
  .put('/v2/email/identities/:EmailIdentity/dkim', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.PutEmailIdentityDkimAttributesParams,
    headers: V2Model.PutEmailIdentityDkimAttributesHeaders,
    body: V2Model.PutEmailIdentityDkimAttributesBody,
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
  .put('/v2/email/identities/:EmailIdentity/feedback', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.PutEmailIdentityFeedbackAttributesParams,
    headers: V2Model.PutEmailIdentityFeedbackAttributesHeaders,
    body: V2Model.PutEmailIdentityFeedbackAttributesBody,
    response: {
      200: 'PutEmailIdentityFeedbackAttributesResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        "<p>Used to enable or disable feedback forwarding for an identity. This setting determines what happens when an identity is used to send an email that results in a bounce or complaint event.</p> <p>If the value is <code>true</code>, you receive email notifications when bounce or complaint events occur. These notifications are sent to the address that you specified in the <code>Return-Path</code> header of the original email.</p> <p>You're required to have a method of tracking bounces and complaints. If you haven't set up another mechanism for receiving bounce or complaint notifications (for example, by setting up an event destination), you receive an email notification when these events occur (even if this setting is disabled).</p>",
      operationId: 'PutEmailIdentityFeedbackAttributes',
    },
  })
  .put('/v2/email/identities/:EmailIdentity/mail-from', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.PutEmailIdentityMailFromAttributesParams,
    headers: V2Model.PutEmailIdentityMailFromAttributesHeaders,
    body: V2Model.PutEmailIdentityMailFromAttributesBody,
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
  .post('/v2/email/outbound-bulk-emails', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.SendBulkEmailHeaders,
    body: V2Model.SendBulkEmailBody,
    response: {
      200: 'SendBulkEmailResponse',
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
      description: 'Composes an email message to multiple destinations.',
      operationId: 'SendBulkEmail',
    },
  })
  .post('/v2/email/outbound-custom-verification-emails', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.SendCustomVerificationEmailHeaders,
    body: V2Model.SendCustomVerificationEmailBody,
    response: {
      200: 'SendCustomVerificationEmailResponse',
      480: 'TooManyRequestsException',
      481: 'LimitExceededException',
      482: 'MessageRejected',
      483: 'SendingPausedException',
      484: 'MailFromDomainNotVerifiedException',
      485: 'NotFoundException',
      486: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>Adds an email address to the list of identities for your Amazon SES account in the current Amazon Web Services Region and attempts to verify it. As a result of executing this operation, a customized verification email is sent to the specified address.</p> <p>To use this operation, you must first create a custom verification email template. For more information about creating and using custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/dg/creating-identities.html#send-email-verify-address-custom">Using custom verification email templates</a> in the <i>Amazon SES Developer Guide</i>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'SendCustomVerificationEmail',
    },
  })
  .post('/v2/email/outbound-emails', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.SendEmailHeaders,
    body: V2Model.SendEmailBody,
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
        '<p>Sends an email message. You can use the Amazon SES API v2 to send the following types of messages:</p> <ul> <li> <p> <b>Simple</b> – A standard email message. When you create this type of message, you specify the sender, the recipient, and the message body, and Amazon SES assembles the message for you.</p> </li> <li> <p> <b>Raw</b> – A raw, MIME-formatted email message. When you send this type of email, you have to specify all of the message headers, as well as the message body. You can use this message type to send messages that contain attachments. The message that you specify has to be a valid MIME message.</p> </li> <li> <p> <b>Templated</b> – A message that contains personalization tags. When you send this type of email, Amazon SES API v2 automatically replaces the tags with values that you specify.</p> </li> </ul>',
      operationId: 'SendEmail',
    },
  })
  .post('/v2/email/tags', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.TagResourceHeaders,
    body: V2Model.TagResourceBody,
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
        '<p>Add one or more tags (keys and values) to a specified resource. A <i>tag</i> is a label that you optionally define and associate with a resource. Tags can help you categorize and manage resources in different ways, such as by purpose, owner, environment, or other criteria. A resource can have as many as 50 tags.</p> <p>Each tag consists of a required <i>tag key</i> and an associated <i>tag value</i>, both of which you define. A tag key is a general label that acts as a category for more specific tag values. A tag value acts as a descriptor within a tag key.</p>',
      operationId: 'TagResource',
    },
  })
  .post('/v2/email/templates/:TemplateName/render', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.TestRenderEmailTemplateParams,
    headers: V2Model.TestRenderEmailTemplateHeaders,
    body: V2Model.TestRenderEmailTemplateBody,
    response: {
      200: 'TestRenderEmailTemplateResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a preview of the MIME content of an email when provided with a template and a set of replacement data.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'TestRenderEmailTemplate',
    },
  })
  .delete('/v2/email/tags#ResourceArn&TagKeys', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.UntagResourceQuery,
    headers: V2Model.UntagResourceHeaders,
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
