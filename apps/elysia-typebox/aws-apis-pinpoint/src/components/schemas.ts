import { t } from 'elysia'

export const StringSchema = t.String()

export const MapOfStringSchema = t.Record(t.String(), StringSchema)

export const ApplicationResponseSchema = t.Object(
  {
    Arn: t.Intersect([StringSchema, t.Unknown()]),
    Id: t.Intersect([StringSchema, t.Unknown()]),
    Name: t.Intersect([StringSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Provides information about an application.' },
)

export const CreateAppResponseSchema = t.Object({ ApplicationResponse: ApplicationResponseSchema })

export const BadRequestExceptionSchema = t.Unknown()

export const InternalServerErrorExceptionSchema = t.Unknown()

export const PayloadTooLargeExceptionSchema = t.Unknown()

export const ForbiddenExceptionSchema = t.Unknown()

export const NotFoundExceptionSchema = t.Unknown()

export const MethodNotAllowedExceptionSchema = t.Unknown()

export const TooManyRequestsExceptionSchema = t.Unknown()

export const EndpointTypesElementSchema = t.UnionEnum(
  [
    'PUSH',
    'GCM',
    'APNS',
    'APNS_SANDBOX',
    'APNS_VOIP',
    'APNS_VOIP_SANDBOX',
    'ADM',
    'SMS',
    'VOICE',
    'EMAIL',
    'BAIDU',
    'CUSTOM',
    'IN_APP',
  ],
  { default: undefined },
)

export const ListOfEndpointTypesElementSchema = t.Array(EndpointTypesElementSchema)

export const CustomDeliveryConfigurationSchema = t.Object(
  {
    DeliveryUri: t.Intersect([StringSchema, t.Unknown()]),
    EndpointTypes: t.Optional(t.Intersect([ListOfEndpointTypesElementSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the delivery configuration settings for sending a campaign or campaign treatment through a custom channel. This object is required if you use the CampaignCustomMessage object to define the message to send for the campaign or campaign treatment.',
  },
)

export const ActionSchema = t.UnionEnum(['OPEN_APP', 'DEEP_LINK', 'URL'], { default: undefined })

export const BooleanSchema = t.Boolean()

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const MessageSchema = t.Object(
  {
    Action: t.Optional(t.Intersect([ActionSchema, t.Unknown()])),
    Body: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ImageIconUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ImageSmallIconUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ImageUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    JsonBody: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MediaUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RawContent: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SilentPush: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    TimeToLive: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Title: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Url: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      "Specifies the content and settings for a push notification that's sent to recipients of a campaign.",
  },
)

export const CampaignCustomMessageSchema = t.Object(
  { Data: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  {
    description:
      "Specifies the contents of a message that's sent through a custom channel to recipients of a campaign.",
  },
)

export const CampaignEmailMessageSchema = t.Object(
  {
    Body: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FromAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    HtmlBody: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Title: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the content and "From" address for an email message that\'s sent to recipients of a campaign.',
  },
)

export const MessageTypeSchema = t.UnionEnum(['TRANSACTIONAL', 'PROMOTIONAL'], {
  default: undefined,
})

export const CampaignSmsMessageSchema = t.Object(
  {
    Body: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MessageType: t.Optional(t.Intersect([MessageTypeSchema, t.Unknown()])),
    OriginationNumber: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SenderId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EntityId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TemplateId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      "Specifies the content and settings for an SMS message that's sent to recipients of a campaign.",
  },
)

export const AlignmentSchema = t.UnionEnum(['LEFT', 'CENTER', 'RIGHT'], { default: undefined })

export const InAppMessageBodyConfigSchema = t.Object(
  {
    Alignment: t.Intersect([AlignmentSchema, t.Unknown()]),
    Body: t.Intersect([StringSchema, t.Unknown()]),
    TextColor: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'Text config for Message Body.' },
)

export const InAppMessageHeaderConfigSchema = t.Object(
  {
    Alignment: t.Intersect([AlignmentSchema, t.Unknown()]),
    Header: t.Intersect([StringSchema, t.Unknown()]),
    TextColor: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'Text config for Message Header.' },
)

export const ButtonActionSchema = t.UnionEnum(['LINK', 'DEEP_LINK', 'CLOSE'], {
  default: undefined,
})

export const OverrideButtonConfigurationSchema = t.Object(
  {
    ButtonAction: t.Intersect([ButtonActionSchema, t.Unknown()]),
    Link: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Override button configuration.' },
)

export const DefaultButtonConfigurationSchema = t.Object(
  {
    BackgroundColor: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BorderRadius: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ButtonAction: t.Intersect([ButtonActionSchema, t.Unknown()]),
    Link: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Text: t.Intersect([StringSchema, t.Unknown()]),
    TextColor: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Default button configuration.' },
)

export const InAppMessageButtonSchema = t.Object(
  {
    Android: t.Optional(t.Intersect([OverrideButtonConfigurationSchema, t.Unknown()])),
    DefaultConfig: t.Optional(t.Intersect([DefaultButtonConfigurationSchema, t.Unknown()])),
    IOS: t.Optional(t.Intersect([OverrideButtonConfigurationSchema, t.Unknown()])),
    Web: t.Optional(t.Intersect([OverrideButtonConfigurationSchema, t.Unknown()])),
  },
  { description: 'Button Config for an in-app message.' },
)

export const InAppMessageContentSchema = t.Object(
  {
    BackgroundColor: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BodyConfig: t.Optional(t.Intersect([InAppMessageBodyConfigSchema, t.Unknown()])),
    HeaderConfig: t.Optional(t.Intersect([InAppMessageHeaderConfigSchema, t.Unknown()])),
    ImageUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PrimaryBtn: t.Optional(t.Intersect([InAppMessageButtonSchema, t.Unknown()])),
    SecondaryBtn: t.Optional(t.Intersect([InAppMessageButtonSchema, t.Unknown()])),
  },
  { description: 'The configuration for the message content.' },
)

export const ListOfInAppMessageContentSchema = t.Array(InAppMessageContentSchema)

export const LayoutSchema = t.UnionEnum(
  ['BOTTOM_BANNER', 'TOP_BANNER', 'OVERLAYS', 'MOBILE_FEED', 'MIDDLE_BANNER', 'CAROUSEL'],
  { default: undefined },
)

export const CampaignInAppMessageSchema = t.Object(
  {
    Body: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Content: t.Optional(t.Intersect([ListOfInAppMessageContentSchema, t.Unknown()])),
    CustomConfig: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
    Layout: t.Optional(t.Intersect([LayoutSchema, t.Unknown()])),
  },
  { description: 'In-app message configuration.' },
)

export const MessageConfigurationSchema = t.Object(
  {
    ADMMessage: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
    APNSMessage: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
    BaiduMessage: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
    CustomMessage: t.Optional(t.Intersect([CampaignCustomMessageSchema, t.Unknown()])),
    DefaultMessage: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
    EmailMessage: t.Optional(t.Intersect([CampaignEmailMessageSchema, t.Unknown()])),
    GCMMessage: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
    SMSMessage: t.Optional(t.Intersect([CampaignSmsMessageSchema, t.Unknown()])),
    InAppMessage: t.Optional(t.Intersect([CampaignInAppMessageSchema, t.Unknown()])),
  },
  { description: 'Specifies the message configuration settings for a campaign.' },
)

export const AttributeTypeSchema = t.UnionEnum(
  ['INCLUSIVE', 'EXCLUSIVE', 'CONTAINS', 'BEFORE', 'AFTER', 'ON', 'BETWEEN'],
  { default: undefined },
)

export const ListOfStringSchema = t.Array(StringSchema)

export const AttributeDimensionSchema = t.Object(
  {
    AttributeType: t.Optional(t.Intersect([AttributeTypeSchema, t.Unknown()])),
    Values: t.Intersect([ListOfStringSchema, t.Unknown()]),
  },
  {
    description:
      'Specifies attribute-based criteria for including or excluding endpoints from a segment.',
  },
)

export const MapOfAttributeDimensionSchema = t.Record(t.String(), AttributeDimensionSchema)

export const DimensionTypeSchema = t.UnionEnum(['INCLUSIVE', 'EXCLUSIVE'], { default: undefined })

export const SetDimensionSchema = t.Object(
  {
    DimensionType: t.Optional(t.Intersect([DimensionTypeSchema, t.Unknown()])),
    Values: t.Intersect([ListOfStringSchema, t.Unknown()]),
  },
  { description: 'Specifies the dimension type and values for a segment dimension.' },
)

export const DoubleSchema = t.Number({ format: 'double' })

export const MetricDimensionSchema = t.Object(
  {
    ComparisonOperator: t.Intersect([StringSchema, t.Unknown()]),
    Value: t.Intersect([DoubleSchema, t.Unknown()]),
  },
  {
    description:
      'Specifies metric-based criteria for including or excluding endpoints from a segment. These criteria derive from custom metrics that you define for endpoints.',
  },
)

export const MapOfMetricDimensionSchema = t.Record(t.String(), MetricDimensionSchema)

export const EventDimensionsSchema = t.Object(
  {
    Attributes: t.Optional(t.Intersect([MapOfAttributeDimensionSchema, t.Unknown()])),
    EventType: t.Optional(t.Intersect([SetDimensionSchema, t.Unknown()])),
    Metrics: t.Optional(t.Intersect([MapOfMetricDimensionSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the dimensions for an event filter that determines when a campaign is sent or a journey activity is performed.',
  },
)

export const FilterTypeSchema = t.UnionEnum(['SYSTEM', 'ENDPOINT'], { default: undefined })

export const CampaignEventFilterSchema = t.Object(
  {
    Dimensions: t.Intersect([EventDimensionsSchema, t.Unknown()]),
    FilterType: t.Intersect([FilterTypeSchema, t.Unknown()]),
  },
  { description: 'Specifies the settings for events that cause a campaign to be sent.' },
)

export const FrequencySchema = t.UnionEnum(
  ['ONCE', 'HOURLY', 'DAILY', 'WEEKLY', 'MONTHLY', 'EVENT', 'IN_APP_EVENT'],
  { default: undefined },
)

export const QuietTimeSchema = t.Object(
  {
    End: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Start: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      "Specifies the start and end times that define a time range when messages aren't sent to endpoints.",
  },
)

export const ScheduleSchema = t.Object(
  {
    EndTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EventFilter: t.Optional(t.Intersect([CampaignEventFilterSchema, t.Unknown()])),
    Frequency: t.Optional(t.Intersect([FrequencySchema, t.Unknown()])),
    IsLocalTime: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    QuietTime: t.Optional(t.Intersect([QuietTimeSchema, t.Unknown()])),
    StartTime: t.Intersect([StringSchema, t.Unknown()]),
    Timezone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Specifies the schedule settings for a campaign.' },
)

export const CampaignStatusSchema = t.UnionEnum(
  ['SCHEDULED', 'EXECUTING', 'PENDING_NEXT_RUN', 'COMPLETED', 'PAUSED', 'DELETED', 'INVALID'],
  { default: undefined },
)

export const CampaignStateSchema = t.Object(
  { CampaignStatus: t.Optional(t.Intersect([CampaignStatusSchema, t.Unknown()])) },
  { description: 'Provides information about the status of a campaign.' },
)

export const TemplateSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Specifies the name and version of the message template to use for the message.' },
)

export const TemplateConfigurationSchema = t.Object(
  {
    EmailTemplate: t.Optional(t.Intersect([TemplateSchema, t.Unknown()])),
    PushTemplate: t.Optional(t.Intersect([TemplateSchema, t.Unknown()])),
    SMSTemplate: t.Optional(t.Intersect([TemplateSchema, t.Unknown()])),
    VoiceTemplate: t.Optional(t.Intersect([TemplateSchema, t.Unknown()])),
  },
  {
    description: 'Specifies the message template to use for the message, for each type of channel.',
  },
)

export const TreatmentResourceSchema = t.Object(
  {
    CustomDeliveryConfiguration: t.Optional(
      t.Intersect([CustomDeliveryConfigurationSchema, t.Unknown()]),
    ),
    Id: t.Intersect([StringSchema, t.Unknown()]),
    MessageConfiguration: t.Optional(t.Intersect([MessageConfigurationSchema, t.Unknown()])),
    Schedule: t.Optional(t.Intersect([ScheduleSchema, t.Unknown()])),
    SizePercent: t.Intersect([IntegerSchema, t.Unknown()]),
    State: t.Optional(t.Intersect([CampaignStateSchema, t.Unknown()])),
    TemplateConfiguration: t.Optional(t.Intersect([TemplateConfigurationSchema, t.Unknown()])),
    TreatmentDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TreatmentName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      "Specifies the settings for a campaign treatment. A <i>treatment</i> is a variation of a campaign that's used for A/B testing of a campaign.",
  },
)

export const ListOfTreatmentResourceSchema = t.Array(TreatmentResourceSchema)

export const ModeSchema = t.UnionEnum(['DELIVERY', 'FILTER'], { default: undefined })

export const CampaignHookSchema = t.Object(
  {
    LambdaFunctionName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Mode: t.Optional(t.Intersect([ModeSchema, t.Unknown()])),
    WebUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies settings for invoking an AWS Lambda function that customizes a segment for a campaign.',
  },
)

export const CampaignLimitsSchema = t.Object(
  {
    Daily: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MaximumDuration: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MessagesPerSecond: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Total: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Session: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'For a campaign, specifies limits on the messages that the campaign can send. For an application, specifies the default limits for messages that campaigns in the application can send.',
  },
)

export const CampaignResponseSchema = t.Object(
  {
    AdditionalTreatments: t.Optional(t.Intersect([ListOfTreatmentResourceSchema, t.Unknown()])),
    ApplicationId: t.Intersect([StringSchema, t.Unknown()]),
    Arn: t.Intersect([StringSchema, t.Unknown()]),
    CreationDate: t.Intersect([StringSchema, t.Unknown()]),
    CustomDeliveryConfiguration: t.Optional(
      t.Intersect([CustomDeliveryConfigurationSchema, t.Unknown()]),
    ),
    DefaultState: t.Optional(t.Intersect([CampaignStateSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    HoldoutPercent: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Hook: t.Optional(t.Intersect([CampaignHookSchema, t.Unknown()])),
    Id: t.Intersect([StringSchema, t.Unknown()]),
    IsPaused: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    LastModifiedDate: t.Intersect([StringSchema, t.Unknown()]),
    Limits: t.Optional(t.Intersect([CampaignLimitsSchema, t.Unknown()])),
    MessageConfiguration: t.Optional(t.Intersect([MessageConfigurationSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Schedule: t.Optional(t.Intersect([ScheduleSchema, t.Unknown()])),
    SegmentId: t.Intersect([StringSchema, t.Unknown()]),
    SegmentVersion: t.Intersect([IntegerSchema, t.Unknown()]),
    State: t.Optional(t.Intersect([CampaignStateSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
    TemplateConfiguration: t.Optional(t.Intersect([TemplateConfigurationSchema, t.Unknown()])),
    TreatmentDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TreatmentName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Priority: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the status, configuration, and other settings for a campaign.',
  },
)

export const CreateCampaignResponseSchema = t.Object({ CampaignResponse: CampaignResponseSchema })

export const WriteTreatmentResourceSchema = t.Object(
  {
    CustomDeliveryConfiguration: t.Optional(
      t.Intersect([CustomDeliveryConfigurationSchema, t.Unknown()]),
    ),
    MessageConfiguration: t.Optional(t.Intersect([MessageConfigurationSchema, t.Unknown()])),
    Schedule: t.Optional(t.Intersect([ScheduleSchema, t.Unknown()])),
    SizePercent: t.Intersect([IntegerSchema, t.Unknown()]),
    TemplateConfiguration: t.Optional(t.Intersect([TemplateConfigurationSchema, t.Unknown()])),
    TreatmentDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TreatmentName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      "Specifies the settings for a campaign treatment. A <i>treatment</i> is a variation of a campaign that's used for A/B testing of a campaign.",
  },
)

export const ListOfWriteTreatmentResourceSchema = t.Array(WriteTreatmentResourceSchema)

export const CreateTemplateMessageBodySchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RequestID: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Provides information about a request to create a message template.' },
)

export const CreateEmailTemplateResponseSchema = t.Object({
  CreateTemplateMessageBody: CreateTemplateMessageBodySchema,
})

export const ExportJobResourceSchema = t.Object(
  {
    RoleArn: t.Intersect([StringSchema, t.Unknown()]),
    S3UrlPrefix: t.Intersect([StringSchema, t.Unknown()]),
    SegmentId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SegmentVersion: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the resource settings for a job that exports endpoint definitions to a file. The file can be added directly to an Amazon Simple Storage Service (Amazon S3) bucket by using the Amazon Pinpoint API or downloaded directly to a computer by using the Amazon Pinpoint console.',
  },
)

export const JobStatusSchema = t.UnionEnum(
  [
    'CREATED',
    'PREPARING_FOR_INITIALIZATION',
    'INITIALIZING',
    'PROCESSING',
    'PENDING_JOB',
    'COMPLETING',
    'COMPLETED',
    'FAILING',
    'FAILED',
  ],
  { default: undefined },
)

export const ExportJobResponseSchema = t.Object(
  {
    ApplicationId: t.Intersect([StringSchema, t.Unknown()]),
    CompletedPieces: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    CompletionDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreationDate: t.Intersect([StringSchema, t.Unknown()]),
    Definition: t.Intersect([ExportJobResourceSchema, t.Unknown()]),
    FailedPieces: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Failures: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    Id: t.Intersect([StringSchema, t.Unknown()]),
    JobStatus: t.Intersect([JobStatusSchema, t.Unknown()]),
    TotalFailures: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    TotalPieces: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    TotalProcessed: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Type: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    description:
      'Provides information about the status and settings of a job that exports endpoint definitions to a file. The file can be added directly to an Amazon Simple Storage Service (Amazon S3) bucket by using the Amazon Pinpoint API or downloaded directly to a computer by using the Amazon Pinpoint console.',
  },
)

export const CreateExportJobResponseSchema = t.Object({
  ExportJobResponse: ExportJobResponseSchema,
})

export const FormatSchema = t.UnionEnum(['CSV', 'JSON'], { default: undefined })

export const ImportJobResourceSchema = t.Object(
  {
    DefineSegment: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ExternalId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Format: t.Intersect([FormatSchema, t.Unknown()]),
    RegisterEndpoints: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    RoleArn: t.Intersect([StringSchema, t.Unknown()]),
    S3Url: t.Intersect([StringSchema, t.Unknown()]),
    SegmentId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SegmentName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the resource settings for a job that imports endpoint definitions from one or more files. The files can be stored in an Amazon Simple Storage Service (Amazon S3) bucket or uploaded directly from a computer by using the Amazon Pinpoint console.',
  },
)

export const ImportJobResponseSchema = t.Object(
  {
    ApplicationId: t.Intersect([StringSchema, t.Unknown()]),
    CompletedPieces: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    CompletionDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreationDate: t.Intersect([StringSchema, t.Unknown()]),
    Definition: t.Intersect([ImportJobResourceSchema, t.Unknown()]),
    FailedPieces: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Failures: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    Id: t.Intersect([StringSchema, t.Unknown()]),
    JobStatus: t.Intersect([JobStatusSchema, t.Unknown()]),
    TotalFailures: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    TotalPieces: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    TotalProcessed: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Type: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    description:
      'Provides information about the status and settings of a job that imports endpoint definitions from one or more files. The files can be stored in an Amazon Simple Storage Service (Amazon S3) bucket or uploaded directly from a computer by using the Amazon Pinpoint console.',
  },
)

export const CreateImportJobResponseSchema = t.Object({
  ImportJobResponse: ImportJobResponseSchema,
})

export const TemplateCreateMessageBodySchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RequestID: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Provides information about a request to create a message template.' },
)

export const CreateInAppTemplateResponseSchema = t.Object({
  TemplateCreateMessageBody: TemplateCreateMessageBodySchema,
})

export const JourneyCustomMessageSchema = t.Object(
  { Data: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  {
    description:
      "Specifies the message content for a custom channel message that's sent to participants in a journey.",
  },
)

export const CustomMessageActivitySchema = t.Object(
  {
    DeliveryUri: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EndpointTypes: t.Optional(t.Intersect([ListOfEndpointTypesElementSchema, t.Unknown()])),
    MessageConfig: t.Optional(t.Intersect([JourneyCustomMessageSchema, t.Unknown()])),
    NextActivity: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TemplateName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TemplateVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'The settings for a custom message activity. This type of activity calls an AWS Lambda function or web hook that sends messages to participants.',
  },
)

export const EventConditionSchema = t.Object(
  {
    Dimensions: t.Optional(t.Intersect([EventDimensionsSchema, t.Unknown()])),
    MessageActivity: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the conditions to evaluate for an event that applies to an activity in a journey.',
  },
)

export const SegmentConditionSchema = t.Object(
  { SegmentId: t.Intersect([StringSchema, t.Unknown()]) },
  { description: 'Specifies a segment to associate with an activity in a journey.' },
)

export const DurationSchema = t.UnionEnum(['HR_24', 'DAY_7', 'DAY_14', 'DAY_30'], {
  default: undefined,
})

export const RecencyTypeSchema = t.UnionEnum(['ACTIVE', 'INACTIVE'], { default: undefined })

export const RecencyDimensionSchema = t.Object(
  {
    Duration: t.Intersect([DurationSchema, t.Unknown()]),
    RecencyType: t.Intersect([RecencyTypeSchema, t.Unknown()]),
  },
  {
    description:
      'Specifies criteria for including or excluding endpoints from a segment based on how recently an endpoint was active.',
  },
)

export const SegmentBehaviorsSchema = t.Object(
  { Recency: t.Optional(t.Intersect([RecencyDimensionSchema, t.Unknown()])) },
  {
    description:
      'Specifies dimension settings for including or excluding endpoints from a segment based on how recently an endpoint was active.',
  },
)

export const SegmentDemographicsSchema = t.Object(
  {
    AppVersion: t.Optional(t.Intersect([SetDimensionSchema, t.Unknown()])),
    Channel: t.Optional(t.Intersect([SetDimensionSchema, t.Unknown()])),
    DeviceType: t.Optional(t.Intersect([SetDimensionSchema, t.Unknown()])),
    Make: t.Optional(t.Intersect([SetDimensionSchema, t.Unknown()])),
    Model: t.Optional(t.Intersect([SetDimensionSchema, t.Unknown()])),
    Platform: t.Optional(t.Intersect([SetDimensionSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies demographic-based dimension settings for including or excluding endpoints from a segment. These settings derive from characteristics of endpoint devices, such as platform, make, and model.',
  },
)

export const GPSCoordinatesSchema = t.Object(
  {
    Latitude: t.Intersect([DoubleSchema, t.Unknown()]),
    Longitude: t.Intersect([DoubleSchema, t.Unknown()]),
  },
  { description: 'Specifies the GPS coordinates of a location.' },
)

export const GPSPointDimensionSchema = t.Object(
  {
    Coordinates: t.Intersect([GPSCoordinatesSchema, t.Unknown()]),
    RangeInKilometers: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies GPS-based criteria for including or excluding endpoints from a segment.',
  },
)

export const SegmentLocationSchema = t.Object(
  {
    Country: t.Optional(t.Intersect([SetDimensionSchema, t.Unknown()])),
    GPSPoint: t.Optional(t.Intersect([GPSPointDimensionSchema, t.Unknown()])),
  },
  { description: 'Specifies geographical dimension settings for a segment.' },
)

export const SegmentDimensionsSchema = t.Object(
  {
    Attributes: t.Optional(t.Intersect([MapOfAttributeDimensionSchema, t.Unknown()])),
    Behavior: t.Optional(t.Intersect([SegmentBehaviorsSchema, t.Unknown()])),
    Demographic: t.Optional(t.Intersect([SegmentDemographicsSchema, t.Unknown()])),
    Location: t.Optional(t.Intersect([SegmentLocationSchema, t.Unknown()])),
    Metrics: t.Optional(t.Intersect([MapOfMetricDimensionSchema, t.Unknown()])),
    UserAttributes: t.Optional(t.Intersect([MapOfAttributeDimensionSchema, t.Unknown()])),
  },
  { description: 'Specifies the dimension settings for a segment.' },
)

export const SimpleConditionSchema = t.Object(
  {
    EventCondition: t.Optional(t.Intersect([EventConditionSchema, t.Unknown()])),
    SegmentCondition: t.Optional(t.Intersect([SegmentConditionSchema, t.Unknown()])),
    SegmentDimensions: t.Optional(t.Intersect([SegmentDimensionsSchema, t.Unknown()])),
  },
  { description: 'Specifies a condition to evaluate for an activity in a journey.' },
)

export const ListOfSimpleConditionSchema = t.Array(SimpleConditionSchema)

export const OperatorSchema = t.UnionEnum(['ALL', 'ANY'], { default: undefined })

export const ConditionSchema = t.Object(
  {
    Conditions: t.Optional(t.Intersect([ListOfSimpleConditionSchema, t.Unknown()])),
    Operator: t.Optional(t.Intersect([OperatorSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the conditions to evaluate for an activity in a journey, and how to evaluate those conditions.',
  },
)

export const WaitTimeSchema = t.Object(
  {
    WaitFor: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    WaitUntil: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      "Specifies a duration or a date and time that indicates when Amazon Pinpoint determines whether an activity's conditions have been met or an activity moves participants to the next activity in a journey.",
  },
)

export const ConditionalSplitActivitySchema = t.Object(
  {
    Condition: t.Optional(t.Intersect([ConditionSchema, t.Unknown()])),
    EvaluationWaitTime: t.Optional(t.Intersect([WaitTimeSchema, t.Unknown()])),
    FalseActivity: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TrueActivity: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Specifies the settings for a yes/no split activity in a journey. This type of activity sends participants down one of two paths in a journey, based on conditions that you specify.</p> <note><p>To create yes/no split activities that send participants down different paths based on push notification events (such as Open or Received events), your mobile app has to specify the User ID and Endpoint ID values. For more information, see <a href="https://docs.aws.amazon.com/pinpoint/latest/developerguide/integrate.html">Integrating Amazon Pinpoint with your application</a> in the <i>Amazon Pinpoint Developer Guide</i>.</p></note>',
  },
)

export const JourneyEmailMessageSchema = t.Object(
  { FromAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  {
    description:
      'Specifies the "From" address for an email message that\'s sent to participants in a journey.',
  },
)

export const EmailMessageActivitySchema = t.Object(
  {
    MessageConfig: t.Optional(t.Intersect([JourneyEmailMessageSchema, t.Unknown()])),
    NextActivity: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TemplateName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TemplateVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the settings for an email activity in a journey. This type of activity sends an email message to participants.',
  },
)

export const HoldoutActivitySchema = t.Object(
  {
    NextActivity: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Percentage: t.Intersect([IntegerSchema, t.Unknown()]),
  },
  {
    description:
      'Specifies the settings for a holdout activity in a journey. This type of activity stops a journey for a specified percentage of participants.',
  },
)

export const MultiConditionalBranchSchema = t.Object(
  {
    Condition: t.Optional(t.Intersect([SimpleConditionSchema, t.Unknown()])),
    NextActivity: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Specifies a condition to evaluate for an activity path in a journey.' },
)

export const ListOfMultiConditionalBranchSchema = t.Array(MultiConditionalBranchSchema)

export const MultiConditionalSplitActivitySchema = t.Object(
  {
    Branches: t.Optional(t.Intersect([ListOfMultiConditionalBranchSchema, t.Unknown()])),
    DefaultActivity: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EvaluationWaitTime: t.Optional(t.Intersect([WaitTimeSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Specifies the settings for a multivariate split activity in a journey. This type of activity sends participants down one of as many as five paths (including a default <i>Else</i> path) in a journey, based on conditions that you specify.</p> <note><p>To create multivariate split activities that send participants down different paths based on push notification events (such as Open or Received events), your mobile app has to specify the User ID and Endpoint ID values. For more information, see <a href="https://docs.aws.amazon.com/pinpoint/latest/developerguide/integrate.html">Integrating Amazon Pinpoint with your application</a> in the <i>Amazon Pinpoint Developer Guide</i>.</p></note>',
  },
)

export const JourneyPushMessageSchema = t.Object(
  { TimeToLive: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  {
    description:
      "Specifies the message configuration for a push notification that's sent to participants in a journey.",
  },
)

export const PushMessageActivitySchema = t.Object(
  {
    MessageConfig: t.Optional(t.Intersect([JourneyPushMessageSchema, t.Unknown()])),
    NextActivity: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TemplateName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TemplateVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the settings for a push notification activity in a journey. This type of activity sends a push notification to participants.',
  },
)

export const RandomSplitEntrySchema = t.Object(
  {
    NextActivity: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Percentage: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Specifies the settings for a path in a random split activity in a journey.' },
)

export const ListOfRandomSplitEntrySchema = t.Array(RandomSplitEntrySchema)

export const RandomSplitActivitySchema = t.Object(
  { Branches: t.Optional(t.Intersect([ListOfRandomSplitEntrySchema, t.Unknown()])) },
  {
    description:
      'Specifies the settings for a random split activity in a journey. This type of activity randomly sends specified percentages of participants down one of as many as five paths in a journey, based on conditions that you specify.',
  },
)

export const JourneySMSMessageSchema = t.Object(
  {
    MessageType: t.Optional(t.Intersect([MessageTypeSchema, t.Unknown()])),
    OriginationNumber: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SenderId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EntityId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TemplateId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      "Specifies the sender ID and message type for an SMS message that's sent to participants in a journey.",
  },
)

export const SMSMessageActivitySchema = t.Object(
  {
    MessageConfig: t.Optional(t.Intersect([JourneySMSMessageSchema, t.Unknown()])),
    NextActivity: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TemplateName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TemplateVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the settings for an SMS activity in a journey. This type of activity sends a text message to participants.',
  },
)

export const WaitActivitySchema = t.Object(
  {
    NextActivity: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    WaitTime: t.Optional(t.Intersect([WaitTimeSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the settings for a wait activity in a journey. This type of activity waits for a certain amount of time or until a specific date and time before moving participants to the next activity in a journey.',
  },
)

export const ContactCenterActivitySchema = t.Object({
  NextActivity: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ActivitySchema = t.Object(
  {
    CUSTOM: t.Optional(t.Intersect([CustomMessageActivitySchema, t.Unknown()])),
    ConditionalSplit: t.Optional(t.Intersect([ConditionalSplitActivitySchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EMAIL: t.Optional(t.Intersect([EmailMessageActivitySchema, t.Unknown()])),
    Holdout: t.Optional(t.Intersect([HoldoutActivitySchema, t.Unknown()])),
    MultiCondition: t.Optional(t.Intersect([MultiConditionalSplitActivitySchema, t.Unknown()])),
    PUSH: t.Optional(t.Intersect([PushMessageActivitySchema, t.Unknown()])),
    RandomSplit: t.Optional(t.Intersect([RandomSplitActivitySchema, t.Unknown()])),
    SMS: t.Optional(t.Intersect([SMSMessageActivitySchema, t.Unknown()])),
    Wait: t.Optional(t.Intersect([WaitActivitySchema, t.Unknown()])),
    ContactCenter: t.Optional(t.Intersect([ContactCenterActivitySchema, t.Unknown()])),
  },
  { description: 'Specifies the configuration and other settings for an activity in a journey.' },
)

export const MapOfActivitySchema = t.Record(t.String(), ActivitySchema)

export const JourneyLimitsSchema = t.Object(
  {
    DailyCap: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    EndpointReentryCap: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MessagesPerSecond: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    EndpointReentryInterval: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies limits on the messages that a journey can send and the number of times participants can enter a journey.',
  },
)

export const TimestampIso8601Schema = t.Date()

export const JourneyScheduleSchema = t.Object(
  {
    EndTime: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
    Timezone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Specifies the schedule settings for a journey.' },
)

export const EventFilterSchema = t.Object(
  {
    Dimensions: t.Intersect([EventDimensionsSchema, t.Unknown()]),
    FilterType: t.Intersect([FilterTypeSchema, t.Unknown()]),
  },
  {
    description:
      'Specifies the settings for an event that causes a campaign to be sent or a journey activity to be performed.',
  },
)

export const EventStartConditionSchema = t.Object(
  { EventFilter: t.Optional(EventFilterSchema), SegmentId: t.Optional(StringSchema) },
  { description: 'Specifies the settings for an event that causes a journey activity to start.' },
)

export const StartConditionSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EventStartCondition: t.Optional(EventStartConditionSchema),
    SegmentStartCondition: t.Optional(t.Intersect([SegmentConditionSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the conditions for the first activity in a journey. This activity and its conditions determine which users are participants in a journey.',
  },
)

export const StateSchema = t.UnionEnum(
  ['DRAFT', 'ACTIVE', 'COMPLETED', 'CANCELLED', 'CLOSED', 'PAUSED'],
  { default: undefined },
)

export const JourneyChannelSettingsSchema = t.Object(
  {
    ConnectCampaignArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ConnectCampaignExecutionRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The channel-specific configurations for the journey.' },
)

export const OpenHoursRuleSchema = t.Object(
  {
    StartTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'List of OpenHours Rules.' },
)

export const ListOfOpenHoursRulesSchema = t.Array(t.Intersect([OpenHoursRuleSchema, t.Unknown()]))

export const MapOfListOfOpenHoursRulesSchema = t.Record(t.String(), ListOfOpenHoursRulesSchema)

export const OpenHoursSchema = t.Object(
  {
    EMAIL: t.Optional(t.Intersect([MapOfListOfOpenHoursRulesSchema, t.Unknown()])),
    SMS: t.Optional(t.Intersect([MapOfListOfOpenHoursRulesSchema, t.Unknown()])),
    PUSH: t.Optional(t.Intersect([MapOfListOfOpenHoursRulesSchema, t.Unknown()])),
    VOICE: t.Optional(t.Intersect([MapOfListOfOpenHoursRulesSchema, t.Unknown()])),
    CUSTOM: t.Optional(t.Intersect([MapOfListOfOpenHoursRulesSchema, t.Unknown()])),
  },
  {
    description:
      'The time when journey allow to send messages. QuietTime should be configured first and SendingSchedule should be set to true.',
  },
)

export const ClosedDaysRuleSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StartDateTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EndDateTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Closed Days Rule. Part of Journey sending schedule.' },
)

export const ListOfClosedDaysRulesSchema = t.Array(t.Intersect([ClosedDaysRuleSchema, t.Unknown()]))

export const ClosedDaysSchema = t.Object(
  {
    EMAIL: t.Optional(t.Intersect([ListOfClosedDaysRulesSchema, t.Unknown()])),
    SMS: t.Optional(t.Intersect([ListOfClosedDaysRulesSchema, t.Unknown()])),
    PUSH: t.Optional(t.Intersect([ListOfClosedDaysRulesSchema, t.Unknown()])),
    VOICE: t.Optional(t.Intersect([ListOfClosedDaysRulesSchema, t.Unknown()])),
    CUSTOM: t.Optional(t.Intersect([ListOfClosedDaysRulesSchema, t.Unknown()])),
  },
  { description: 'The time when journey will stop sending messages.' },
)

export const JourneyResponseSchema = t.Object(
  {
    Activities: t.Optional(t.Intersect([MapOfActivitySchema, t.Unknown()])),
    ApplicationId: t.Intersect([StringSchema, t.Unknown()]),
    CreationDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Id: t.Intersect([StringSchema, t.Unknown()]),
    LastModifiedDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Limits: t.Optional(t.Intersect([JourneyLimitsSchema, t.Unknown()])),
    LocalTime: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Name: t.Intersect([StringSchema, t.Unknown()]),
    QuietTime: t.Optional(t.Intersect([QuietTimeSchema, t.Unknown()])),
    RefreshFrequency: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Schedule: t.Optional(t.Intersect([JourneyScheduleSchema, t.Unknown()])),
    StartActivity: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StartCondition: t.Optional(t.Intersect([StartConditionSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([StateSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
    WaitForQuietTime: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    RefreshOnSegmentUpdate: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    JourneyChannelSettings: t.Optional(t.Intersect([JourneyChannelSettingsSchema, t.Unknown()])),
    SendingSchedule: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    OpenHours: t.Optional(t.Intersect([OpenHoursSchema, t.Unknown()])),
    ClosedDays: t.Optional(t.Intersect([ClosedDaysSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the status, configuration, and other settings for a journey.',
  },
)

export const CreateJourneyResponseSchema = t.Object({ JourneyResponse: JourneyResponseSchema })

export const CreatePushTemplateResponseSchema = t.Object({
  CreateTemplateMessageBody: CreateTemplateMessageBodySchema,
})

export const AndroidPushNotificationTemplateSchema = t.Object(
  {
    Action: t.Optional(t.Intersect([ActionSchema, t.Unknown()])),
    Body: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ImageIconUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ImageUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RawContent: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SmallImageIconUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Sound: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Title: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Url: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies channel-specific content and settings for a message template that can be used in push notifications that are sent through the ADM (Amazon Device Messaging), Baidu (Baidu Cloud Push), or GCM (Firebase Cloud Messaging, formerly Google Cloud Messaging) channel.',
  },
)

export const APNSPushNotificationTemplateSchema = t.Object(
  {
    Action: t.Optional(t.Intersect([ActionSchema, t.Unknown()])),
    Body: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MediaUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RawContent: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Sound: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Title: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Url: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies channel-specific content and settings for a message template that can be used in push notifications that are sent through the APNs (Apple Push Notification service) channel.',
  },
)

export const DefaultPushNotificationTemplateSchema = t.Object(
  {
    Action: t.Optional(t.Intersect([ActionSchema, t.Unknown()])),
    Body: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Sound: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Title: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Url: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the default settings and content for a message template that can be used in messages that are sent through a push notification channel.',
  },
)

export const RecommenderConfigurationResponseSchema = t.Object(
  {
    Attributes: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
    CreationDate: t.Intersect([StringSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Id: t.Intersect([StringSchema, t.Unknown()]),
    LastModifiedDate: t.Intersect([StringSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RecommendationProviderIdType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RecommendationProviderRoleArn: t.Intersect([StringSchema, t.Unknown()]),
    RecommendationProviderUri: t.Intersect([StringSchema, t.Unknown()]),
    RecommendationTransformerUri: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RecommendationsDisplayName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RecommendationsPerMessage: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about Amazon Pinpoint configuration settings for retrieving and processing data from a recommender model.',
  },
)

export const CreateRecommenderConfigurationResponseSchema = t.Object({
  RecommenderConfigurationResponse: RecommenderConfigurationResponseSchema,
})

export const MapOfIntegerSchema = t.Record(t.String(), IntegerSchema)

export const SegmentImportResourceSchema = t.Object(
  {
    ChannelCounts: t.Optional(t.Intersect([MapOfIntegerSchema, t.Unknown()])),
    ExternalId: t.Intersect([StringSchema, t.Unknown()]),
    Format: t.Intersect([FormatSchema, t.Unknown()]),
    RoleArn: t.Intersect([StringSchema, t.Unknown()]),
    S3Url: t.Intersect([StringSchema, t.Unknown()]),
    Size: t.Intersect([IntegerSchema, t.Unknown()]),
  },
  {
    description:
      'Provides information about the import job that created a segment. An import job is a job that creates a user segment by importing endpoint definitions.',
  },
)

export const ListOfSegmentDimensionsSchema = t.Array(SegmentDimensionsSchema)

export const SegmentReferenceSchema = t.Object(
  {
    Id: t.Intersect([StringSchema, t.Unknown()]),
    Version: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Specifies the segment identifier and version of a segment.' },
)

export const ListOfSegmentReferenceSchema = t.Array(SegmentReferenceSchema)

export const SourceTypeSchema = t.UnionEnum(['ALL', 'ANY', 'NONE'], { default: undefined })

export const TypeSchema = t.UnionEnum(['ALL', 'ANY', 'NONE'], { default: undefined })

export const SegmentGroupSchema = t.Object(
  {
    Dimensions: t.Optional(t.Intersect([ListOfSegmentDimensionsSchema, t.Unknown()])),
    SourceSegments: t.Optional(t.Intersect([ListOfSegmentReferenceSchema, t.Unknown()])),
    SourceType: t.Optional(t.Intersect([SourceTypeSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([TypeSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the base segments and dimensions for a segment, and the relationships between these base segments and dimensions.',
  },
)

export const ListOfSegmentGroupSchema = t.Array(SegmentGroupSchema)

export const IncludeSchema = t.UnionEnum(['ALL', 'ANY', 'NONE'], { default: undefined })

export const SegmentGroupListSchema = t.Object(
  {
    Groups: t.Optional(t.Intersect([ListOfSegmentGroupSchema, t.Unknown()])),
    Include: t.Optional(t.Intersect([IncludeSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the settings that define the relationships between segment groups for a segment.',
  },
)

export const SegmentTypeSchema = t.UnionEnum(['DIMENSIONAL', 'IMPORT'], { default: undefined })

export const SegmentResponseSchema = t.Object(
  {
    ApplicationId: t.Intersect([StringSchema, t.Unknown()]),
    Arn: t.Intersect([StringSchema, t.Unknown()]),
    CreationDate: t.Intersect([StringSchema, t.Unknown()]),
    Dimensions: t.Optional(t.Intersect([SegmentDimensionsSchema, t.Unknown()])),
    Id: t.Intersect([StringSchema, t.Unknown()]),
    ImportDefinition: t.Optional(t.Intersect([SegmentImportResourceSchema, t.Unknown()])),
    LastModifiedDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SegmentGroups: t.Optional(t.Intersect([SegmentGroupListSchema, t.Unknown()])),
    SegmentType: t.Intersect([SegmentTypeSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the configuration, dimension, and other settings for a segment.',
  },
)

export const CreateSegmentResponseSchema = t.Object({ SegmentResponse: SegmentResponseSchema })

export const CreateSmsTemplateResponseSchema = t.Object({
  CreateTemplateMessageBody: CreateTemplateMessageBodySchema,
})

export const CreateVoiceTemplateResponseSchema = t.Object({
  CreateTemplateMessageBody: CreateTemplateMessageBodySchema,
})

export const ADMChannelResponseSchema = t.Object(
  {
    ApplicationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    HasCredential: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IsArchived: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    LastModifiedBy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LastModifiedDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Platform: t.Intersect([StringSchema, t.Unknown()]),
    Version: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the status and settings of the ADM (Amazon Device Messaging) channel for an application.',
  },
)

export const DeleteAdmChannelResponseSchema = t.Object({
  ADMChannelResponse: ADMChannelResponseSchema,
})

export const APNSChannelResponseSchema = t.Object(
  {
    ApplicationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DefaultAuthenticationMethod: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    HasCredential: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    HasTokenKey: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IsArchived: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    LastModifiedBy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LastModifiedDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Platform: t.Intersect([StringSchema, t.Unknown()]),
    Version: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the status and settings of the APNs (Apple Push Notification service) channel for an application.',
  },
)

export const DeleteApnsChannelResponseSchema = t.Object({
  APNSChannelResponse: APNSChannelResponseSchema,
})

export const APNSSandboxChannelResponseSchema = t.Object(
  {
    ApplicationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DefaultAuthenticationMethod: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    HasCredential: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    HasTokenKey: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IsArchived: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    LastModifiedBy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LastModifiedDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Platform: t.Intersect([StringSchema, t.Unknown()]),
    Version: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the status and settings of the APNs (Apple Push Notification service) sandbox channel for an application.',
  },
)

export const DeleteApnsSandboxChannelResponseSchema = t.Object({
  APNSSandboxChannelResponse: APNSSandboxChannelResponseSchema,
})

export const APNSVoipChannelResponseSchema = t.Object(
  {
    ApplicationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DefaultAuthenticationMethod: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    HasCredential: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    HasTokenKey: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IsArchived: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    LastModifiedBy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LastModifiedDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Platform: t.Intersect([StringSchema, t.Unknown()]),
    Version: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the status and settings of the APNs (Apple Push Notification service) VoIP channel for an application.',
  },
)

export const DeleteApnsVoipChannelResponseSchema = t.Object({
  APNSVoipChannelResponse: APNSVoipChannelResponseSchema,
})

export const APNSVoipSandboxChannelResponseSchema = t.Object(
  {
    ApplicationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DefaultAuthenticationMethod: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    HasCredential: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    HasTokenKey: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IsArchived: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    LastModifiedBy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LastModifiedDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Platform: t.Intersect([StringSchema, t.Unknown()]),
    Version: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the status and settings of the APNs (Apple Push Notification service) VoIP sandbox channel for an application.',
  },
)

export const DeleteApnsVoipSandboxChannelResponseSchema = t.Object({
  APNSVoipSandboxChannelResponse: APNSVoipSandboxChannelResponseSchema,
})

export const DeleteAppResponseSchema = t.Object({ ApplicationResponse: ApplicationResponseSchema })

export const BaiduChannelResponseSchema = t.Object(
  {
    ApplicationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Credential: t.Intersect([StringSchema, t.Unknown()]),
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    HasCredential: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IsArchived: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    LastModifiedBy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LastModifiedDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Platform: t.Intersect([StringSchema, t.Unknown()]),
    Version: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the status and settings of the Baidu (Baidu Cloud Push) channel for an application.',
  },
)

export const DeleteBaiduChannelResponseSchema = t.Object({
  BaiduChannelResponse: BaiduChannelResponseSchema,
})

export const DeleteCampaignResponseSchema = t.Object({ CampaignResponse: CampaignResponseSchema })

export const EmailChannelResponseSchema = t.Object(
  {
    ApplicationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ConfigurationSet: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    FromAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    HasCredential: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Identity: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IsArchived: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    LastModifiedBy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LastModifiedDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MessagesPerSecond: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Platform: t.Intersect([StringSchema, t.Unknown()]),
    RoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the status and settings of the email channel for an application.',
  },
)

export const DeleteEmailChannelResponseSchema = t.Object({
  EmailChannelResponse: EmailChannelResponseSchema,
})

export const MessageBodySchema = t.Object(
  {
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RequestID: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Provides information about an API request or response.' },
)

export const DeleteEmailTemplateResponseSchema = t.Object({ MessageBody: MessageBodySchema })

export const MapOfListOfStringSchema = t.Record(t.String(), ListOfStringSchema)

export const ChannelTypeSchema = t.UnionEnum(
  [
    'PUSH',
    'GCM',
    'APNS',
    'APNS_SANDBOX',
    'APNS_VOIP',
    'APNS_VOIP_SANDBOX',
    'ADM',
    'SMS',
    'VOICE',
    'EMAIL',
    'BAIDU',
    'CUSTOM',
    'IN_APP',
  ],
  { default: undefined },
)

export const EndpointDemographicSchema = t.Object(
  {
    AppVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Locale: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Make: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Model: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ModelVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Platform: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PlatformVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Timezone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies demographic information about an endpoint, such as the applicable time zone and platform.',
  },
)

export const EndpointLocationSchema = t.Object(
  {
    City: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Country: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Latitude: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    Longitude: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    PostalCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Region: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Specifies geographic information about an endpoint.' },
)

export const MapOfDoubleSchema = t.Record(t.String(), DoubleSchema)

export const EndpointUserSchema = t.Object(
  {
    UserAttributes: t.Optional(t.Intersect([MapOfListOfStringSchema, t.Unknown()])),
    UserId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      "Specifies data for one or more attributes that describe the user who's associated with an endpoint.",
  },
)

export const EndpointResponseSchema = t.Object(
  {
    Address: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ApplicationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Attributes: t.Optional(t.Intersect([MapOfListOfStringSchema, t.Unknown()])),
    ChannelType: t.Optional(t.Intersect([ChannelTypeSchema, t.Unknown()])),
    CohortId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Demographic: t.Optional(t.Intersect([EndpointDemographicSchema, t.Unknown()])),
    EffectiveDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EndpointStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Location: t.Optional(t.Intersect([EndpointLocationSchema, t.Unknown()])),
    Metrics: t.Optional(t.Intersect([MapOfDoubleSchema, t.Unknown()])),
    OptOut: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    User: t.Optional(t.Intersect([EndpointUserSchema, t.Unknown()])),
  },
  {
    description: 'Provides information about the channel type and other settings for an endpoint.',
  },
)

export const DeleteEndpointResponseSchema = t.Object({ EndpointResponse: EndpointResponseSchema })

export const EventStreamSchema = t.Object(
  {
    ApplicationId: t.Intersect([StringSchema, t.Unknown()]),
    DestinationStreamArn: t.Intersect([StringSchema, t.Unknown()]),
    ExternalId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LastModifiedDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LastUpdatedBy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RoleArn: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    description:
      'Specifies settings for publishing event data to an Amazon Kinesis data stream or an Amazon Kinesis Data Firehose delivery stream.',
  },
)

export const DeleteEventStreamResponseSchema = t.Object({ EventStream: EventStreamSchema })

export const GCMChannelResponseSchema = t.Object(
  {
    ApplicationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Credential: t.Intersect([StringSchema, t.Unknown()]),
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    HasCredential: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IsArchived: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    LastModifiedBy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LastModifiedDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Platform: t.Intersect([StringSchema, t.Unknown()]),
    Version: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the status and settings of the GCM channel for an application. The GCM channel enables Amazon Pinpoint to send push notifications through the Firebase Cloud Messaging (FCM), formerly Google Cloud Messaging (GCM), service.',
  },
)

export const DeleteGcmChannelResponseSchema = t.Object({
  GCMChannelResponse: GCMChannelResponseSchema,
})

export const DeleteInAppTemplateResponseSchema = t.Object({ MessageBody: MessageBodySchema })

export const DeleteJourneyResponseSchema = t.Object({ JourneyResponse: JourneyResponseSchema })

export const DeletePushTemplateResponseSchema = t.Object({ MessageBody: MessageBodySchema })

export const DeleteRecommenderConfigurationResponseSchema = t.Object({
  RecommenderConfigurationResponse: RecommenderConfigurationResponseSchema,
})

export const DeleteSegmentResponseSchema = t.Object({ SegmentResponse: SegmentResponseSchema })

export const SMSChannelResponseSchema = t.Object(
  {
    ApplicationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    HasCredential: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IsArchived: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    LastModifiedBy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LastModifiedDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Platform: t.Intersect([StringSchema, t.Unknown()]),
    PromotionalMessagesPerSecond: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SenderId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ShortCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TransactionalMessagesPerSecond: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the status and settings of the SMS channel for an application.',
  },
)

export const DeleteSmsChannelResponseSchema = t.Object({
  SMSChannelResponse: SMSChannelResponseSchema,
})

export const DeleteSmsTemplateResponseSchema = t.Object({ MessageBody: MessageBodySchema })

export const ListOfEndpointResponseSchema = t.Array(EndpointResponseSchema)

export const EndpointsResponseSchema = t.Object(
  { Item: t.Intersect([ListOfEndpointResponseSchema, t.Unknown()]) },
  {
    description: 'Provides information about all the endpoints that are associated with a user ID.',
  },
)

export const DeleteUserEndpointsResponseSchema = t.Object({
  EndpointsResponse: EndpointsResponseSchema,
})

export const VoiceChannelResponseSchema = t.Object(
  {
    ApplicationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    HasCredential: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IsArchived: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    LastModifiedBy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LastModifiedDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Platform: t.Intersect([StringSchema, t.Unknown()]),
    Version: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the status and settings of the voice channel for an application.',
  },
)

export const DeleteVoiceChannelResponseSchema = t.Object({
  VoiceChannelResponse: VoiceChannelResponseSchema,
})

export const DeleteVoiceTemplateResponseSchema = t.Object({ MessageBody: MessageBodySchema })

export const GetAdmChannelResponseSchema = t.Object({
  ADMChannelResponse: ADMChannelResponseSchema,
})

export const GetApnsChannelResponseSchema = t.Object({
  APNSChannelResponse: APNSChannelResponseSchema,
})

export const GetApnsSandboxChannelResponseSchema = t.Object({
  APNSSandboxChannelResponse: APNSSandboxChannelResponseSchema,
})

export const GetApnsVoipChannelResponseSchema = t.Object({
  APNSVoipChannelResponse: APNSVoipChannelResponseSchema,
})

export const GetApnsVoipSandboxChannelResponseSchema = t.Object({
  APNSVoipSandboxChannelResponse: APNSVoipSandboxChannelResponseSchema,
})

export const GetAppResponseSchema = t.Object({ ApplicationResponse: ApplicationResponseSchema })

export const ResultRowValueSchema = t.Object(
  {
    Key: t.Intersect([StringSchema, t.Unknown()]),
    Type: t.Intersect([StringSchema, t.Unknown()]),
    Value: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    description:
      'Provides a single value and metadata about that value as part of an array of query results for a standard metric that applies to an application, campaign, or journey.',
  },
)

export const ListOfResultRowValueSchema = t.Array(ResultRowValueSchema)

export const ResultRowSchema = t.Object(
  {
    GroupedBys: t.Intersect([ListOfResultRowValueSchema, t.Unknown()]),
    Values: t.Intersect([ListOfResultRowValueSchema, t.Unknown()]),
  },
  {
    description:
      'Provides the results of a query that retrieved the data for a standard metric that applies to an application, campaign, or journey.',
  },
)

export const ListOfResultRowSchema = t.Array(ResultRowSchema)

export const BaseKpiResultSchema = t.Object(
  { Rows: t.Intersect([ListOfResultRowSchema, t.Unknown()]) },
  {
    description:
      'Provides the results of a query that retrieved the data for a standard metric that applies to an application, campaign, or journey.',
  },
)

export const ApplicationDateRangeKpiResponseSchema = t.Object(
  {
    ApplicationId: t.Intersect([StringSchema, t.Unknown()]),
    EndTime: t.Intersect([TimestampIso8601Schema, t.Unknown()]),
    KpiName: t.Intersect([StringSchema, t.Unknown()]),
    KpiResult: t.Intersect([BaseKpiResultSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StartTime: t.Intersect([TimestampIso8601Schema, t.Unknown()]),
  },
  {
    description:
      'Provides the results of a query that retrieved the data for a standard metric that applies to an application, and provides information about that query.',
  },
)

export const GetApplicationDateRangeKpiResponseSchema = t.Object({
  ApplicationDateRangeKpiResponse: ApplicationDateRangeKpiResponseSchema,
})

export const ApplicationSettingsResourceSchema = t.Object(
  {
    ApplicationId: t.Intersect([StringSchema, t.Unknown()]),
    CampaignHook: t.Optional(t.Intersect([CampaignHookSchema, t.Unknown()])),
    LastModifiedDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Limits: t.Optional(t.Intersect([CampaignLimitsSchema, t.Unknown()])),
    QuietTime: t.Optional(t.Intersect([QuietTimeSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about an application, including the default settings for an application.',
  },
)

export const GetApplicationSettingsResponseSchema = t.Object({
  ApplicationSettingsResource: ApplicationSettingsResourceSchema,
})

export const ListOfApplicationResponseSchema = t.Array(ApplicationResponseSchema)

export const ApplicationsResponseSchema = t.Object(
  {
    Item: t.Optional(t.Intersect([ListOfApplicationResponseSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Provides information about all of your applications.' },
)

export const GetAppsResponseSchema = t.Object({ ApplicationsResponse: ApplicationsResponseSchema })

export const GetBaiduChannelResponseSchema = t.Object({
  BaiduChannelResponse: BaiduChannelResponseSchema,
})

export const GetCampaignResponseSchema = t.Object({ CampaignResponse: CampaignResponseSchema })

export const ActivityResponseSchema = t.Object(
  {
    ApplicationId: t.Intersect([StringSchema, t.Unknown()]),
    CampaignId: t.Intersect([StringSchema, t.Unknown()]),
    End: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Id: t.Intersect([StringSchema, t.Unknown()]),
    Result: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ScheduledStart: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Start: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SuccessfulEndpointCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    TimezonesCompletedCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    TimezonesTotalCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    TotalEndpointCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    TreatmentId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Provides information about an activity that was performed by a campaign.' },
)

export const ListOfActivityResponseSchema = t.Array(ActivityResponseSchema)

export const ActivitiesResponseSchema = t.Object(
  {
    Item: t.Intersect([ListOfActivityResponseSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Provides information about the activities that were performed by a campaign.' },
)

export const GetCampaignActivitiesResponseSchema = t.Object({
  ActivitiesResponse: ActivitiesResponseSchema,
})

export const CampaignDateRangeKpiResponseSchema = t.Object(
  {
    ApplicationId: t.Intersect([StringSchema, t.Unknown()]),
    CampaignId: t.Intersect([StringSchema, t.Unknown()]),
    EndTime: t.Intersect([TimestampIso8601Schema, t.Unknown()]),
    KpiName: t.Intersect([StringSchema, t.Unknown()]),
    KpiResult: t.Intersect([BaseKpiResultSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StartTime: t.Intersect([TimestampIso8601Schema, t.Unknown()]),
  },
  {
    description:
      'Provides the results of a query that retrieved the data for a standard metric that applies to a campaign, and provides information about that query.',
  },
)

export const GetCampaignDateRangeKpiResponseSchema = t.Object({
  CampaignDateRangeKpiResponse: CampaignDateRangeKpiResponseSchema,
})

export const GetCampaignVersionResponseSchema = t.Object({
  CampaignResponse: CampaignResponseSchema,
})

export const ListOfCampaignResponseSchema = t.Array(CampaignResponseSchema)

export const CampaignsResponseSchema = t.Object(
  {
    Item: t.Intersect([ListOfCampaignResponseSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the configuration and other settings for all the campaigns that are associated with an application.',
  },
)

export const GetCampaignVersionsResponseSchema = t.Object({
  CampaignsResponse: CampaignsResponseSchema,
})

export const GetCampaignsResponseSchema = t.Object({ CampaignsResponse: CampaignsResponseSchema })

export const ChannelResponseSchema = t.Object(
  {
    ApplicationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    HasCredential: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IsArchived: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    LastModifiedBy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LastModifiedDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the general settings and status of a channel for an application.',
  },
)

export const MapOfChannelResponseSchema = t.Record(t.String(), ChannelResponseSchema)

export const ChannelsResponseSchema = t.Object(
  { Channels: t.Intersect([MapOfChannelResponseSchema, t.Unknown()]) },
  {
    description:
      "Provides information about the general settings and status of all channels for an application, including channels that aren't enabled for the application.",
  },
)

export const GetChannelsResponseSchema = t.Object({ ChannelsResponse: ChannelsResponseSchema })

export const GetEmailChannelResponseSchema = t.Object({
  EmailChannelResponse: EmailChannelResponseSchema,
})

export const TemplateTypeSchema = t.UnionEnum(['EMAIL', 'SMS', 'VOICE', 'PUSH', 'INAPP'], {
  default: undefined,
})

export const EmailTemplateResponseSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreationDate: t.Intersect([StringSchema, t.Unknown()]),
    DefaultSubstitutions: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    HtmlPart: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LastModifiedDate: t.Intersect([StringSchema, t.Unknown()]),
    RecommenderId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Subject: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
    TemplateDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TemplateName: t.Intersect([StringSchema, t.Unknown()]),
    TemplateType: t.Intersect([TemplateTypeSchema, t.Unknown()]),
    TextPart: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the content and settings for a message template that can be used in messages that are sent through the email channel.',
  },
)

export const GetEmailTemplateResponseSchema = t.Object({
  EmailTemplateResponse: EmailTemplateResponseSchema,
})

export const GetEndpointResponseSchema = t.Object({ EndpointResponse: EndpointResponseSchema })

export const GetEventStreamResponseSchema = t.Object({ EventStream: EventStreamSchema })

export const GetExportJobResponseSchema = t.Object({ ExportJobResponse: ExportJobResponseSchema })

export const ListOfExportJobResponseSchema = t.Array(ExportJobResponseSchema)

export const ExportJobsResponseSchema = t.Object(
  {
    Item: t.Intersect([ListOfExportJobResponseSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about all the export jobs that are associated with an application or segment. An export job is a job that exports endpoint definitions to a file.',
  },
)

export const GetExportJobsResponseSchema = t.Object({
  ExportJobsResponse: ExportJobsResponseSchema,
})

export const GetGcmChannelResponseSchema = t.Object({
  GCMChannelResponse: GCMChannelResponseSchema,
})

export const GetImportJobResponseSchema = t.Object({ ImportJobResponse: ImportJobResponseSchema })

export const ListOfImportJobResponseSchema = t.Array(ImportJobResponseSchema)

export const ImportJobsResponseSchema = t.Object(
  {
    Item: t.Intersect([ListOfImportJobResponseSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the status and settings of all the import jobs that are associated with an application or segment. An import job is a job that imports endpoint definitions from one or more files.',
  },
)

export const GetImportJobsResponseSchema = t.Object({
  ImportJobsResponse: ImportJobsResponseSchema,
})

export const InAppMessageSchema = t.Object(
  {
    Content: t.Optional(t.Intersect([ListOfInAppMessageContentSchema, t.Unknown()])),
    CustomConfig: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
    Layout: t.Optional(t.Intersect([LayoutSchema, t.Unknown()])),
  },
  { description: 'Provides all fields required for building an in-app message.' },
)

export const InAppCampaignScheduleSchema = t.Object(
  {
    EndDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EventFilter: t.Optional(t.Intersect([CampaignEventFilterSchema, t.Unknown()])),
    QuietTime: t.Optional(t.Intersect([QuietTimeSchema, t.Unknown()])),
  },
  { description: 'Schedule of the campaign.' },
)

export const InAppMessageCampaignSchema = t.Object(
  {
    CampaignId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DailyCap: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    InAppMessage: t.Optional(t.Intersect([InAppMessageSchema, t.Unknown()])),
    Priority: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Schedule: t.Optional(t.Intersect([InAppCampaignScheduleSchema, t.Unknown()])),
    SessionCap: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    TotalCap: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    TreatmentId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Targeted in-app message campaign.' },
)

export const ListOfInAppMessageCampaignSchema = t.Array(InAppMessageCampaignSchema)

export const InAppMessagesResponseSchema = t.Object(
  {
    InAppMessageCampaigns: t.Optional(t.Intersect([ListOfInAppMessageCampaignSchema, t.Unknown()])),
  },
  { description: 'Get in-app messages response object.' },
)

export const GetInAppMessagesResponseSchema = t.Object({
  InAppMessagesResponse: InAppMessagesResponseSchema,
})

export const InAppTemplateResponseSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Content: t.Optional(t.Intersect([ListOfInAppMessageContentSchema, t.Unknown()])),
    CreationDate: t.Intersect([StringSchema, t.Unknown()]),
    CustomConfig: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
    LastModifiedDate: t.Intersect([StringSchema, t.Unknown()]),
    Layout: t.Optional(t.Intersect([LayoutSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
    TemplateDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TemplateName: t.Intersect([StringSchema, t.Unknown()]),
    TemplateType: t.Intersect([TemplateTypeSchema, t.Unknown()]),
    Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'In-App Template Response.' },
)

export const GetInAppTemplateResponseSchema = t.Object({
  InAppTemplateResponse: InAppTemplateResponseSchema,
})

export const GetJourneyResponseSchema = t.Object({ JourneyResponse: JourneyResponseSchema })

export const JourneyDateRangeKpiResponseSchema = t.Object(
  {
    ApplicationId: t.Intersect([StringSchema, t.Unknown()]),
    EndTime: t.Intersect([TimestampIso8601Schema, t.Unknown()]),
    JourneyId: t.Intersect([StringSchema, t.Unknown()]),
    KpiName: t.Intersect([StringSchema, t.Unknown()]),
    KpiResult: t.Intersect([BaseKpiResultSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StartTime: t.Intersect([TimestampIso8601Schema, t.Unknown()]),
  },
  {
    description:
      'Provides the results of a query that retrieved the data for a standard engagement metric that applies to a journey, and provides information about that query.',
  },
)

export const GetJourneyDateRangeKpiResponseSchema = t.Object({
  JourneyDateRangeKpiResponse: JourneyDateRangeKpiResponseSchema,
})

export const JourneyExecutionActivityMetricsResponseSchema = t.Object(
  {
    ActivityType: t.Intersect([StringSchema, t.Unknown()]),
    ApplicationId: t.Intersect([StringSchema, t.Unknown()]),
    JourneyActivityId: t.Intersect([StringSchema, t.Unknown()]),
    JourneyId: t.Intersect([StringSchema, t.Unknown()]),
    LastEvaluatedTime: t.Intersect([StringSchema, t.Unknown()]),
    Metrics: t.Intersect([MapOfStringSchema, t.Unknown()]),
  },
  {
    description:
      'Provides the results of a query that retrieved the data for a standard execution metric that applies to a journey activity, and provides information about that query.',
  },
)

export const GetJourneyExecutionActivityMetricsResponseSchema = t.Object({
  JourneyExecutionActivityMetricsResponse: JourneyExecutionActivityMetricsResponseSchema,
})

export const JourneyExecutionMetricsResponseSchema = t.Object(
  {
    ApplicationId: t.Intersect([StringSchema, t.Unknown()]),
    JourneyId: t.Intersect([StringSchema, t.Unknown()]),
    LastEvaluatedTime: t.Intersect([StringSchema, t.Unknown()]),
    Metrics: t.Intersect([MapOfStringSchema, t.Unknown()]),
  },
  {
    description:
      'Provides the results of a query that retrieved the data for a standard execution metric that applies to a journey, and provides information about that query.',
  },
)

export const GetJourneyExecutionMetricsResponseSchema = t.Object({
  JourneyExecutionMetricsResponse: JourneyExecutionMetricsResponseSchema,
})

export const PushNotificationTemplateResponseSchema = t.Object(
  {
    ADM: t.Optional(t.Intersect([AndroidPushNotificationTemplateSchema, t.Unknown()])),
    APNS: t.Optional(t.Intersect([APNSPushNotificationTemplateSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Baidu: t.Optional(t.Intersect([AndroidPushNotificationTemplateSchema, t.Unknown()])),
    CreationDate: t.Intersect([StringSchema, t.Unknown()]),
    Default: t.Optional(t.Intersect([DefaultPushNotificationTemplateSchema, t.Unknown()])),
    DefaultSubstitutions: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    GCM: t.Optional(t.Intersect([AndroidPushNotificationTemplateSchema, t.Unknown()])),
    LastModifiedDate: t.Intersect([StringSchema, t.Unknown()]),
    RecommenderId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
    TemplateDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TemplateName: t.Intersect([StringSchema, t.Unknown()]),
    TemplateType: t.Intersect([TemplateTypeSchema, t.Unknown()]),
    Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the content and settings for a message template that can be used in messages that are sent through a push notification channel.',
  },
)

export const GetPushTemplateResponseSchema = t.Object({
  PushNotificationTemplateResponse: PushNotificationTemplateResponseSchema,
})

export const GetRecommenderConfigurationResponseSchema = t.Object({
  RecommenderConfigurationResponse: RecommenderConfigurationResponseSchema,
})

export const ListOfRecommenderConfigurationResponseSchema = t.Array(
  RecommenderConfigurationResponseSchema,
)

export const ListRecommenderConfigurationsResponseSchema = t.Object(
  {
    Item: t.Intersect([ListOfRecommenderConfigurationResponseSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about all the recommender model configurations that are associated with your Amazon Pinpoint account.',
  },
)

export const GetRecommenderConfigurationsResponseSchema = t.Object({
  ListRecommenderConfigurationsResponse: ListRecommenderConfigurationsResponseSchema,
})

export const GetSegmentResponseSchema = t.Object({ SegmentResponse: SegmentResponseSchema })

export const GetSegmentExportJobsResponseSchema = t.Object({
  ExportJobsResponse: ExportJobsResponseSchema,
})

export const GetSegmentImportJobsResponseSchema = t.Object({
  ImportJobsResponse: ImportJobsResponseSchema,
})

export const GetSegmentVersionResponseSchema = t.Object({ SegmentResponse: SegmentResponseSchema })

export const ListOfSegmentResponseSchema = t.Array(SegmentResponseSchema)

export const SegmentsResponseSchema = t.Object(
  {
    Item: t.Intersect([ListOfSegmentResponseSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about all the segments that are associated with an application.',
  },
)

export const GetSegmentVersionsResponseSchema = t.Object({
  SegmentsResponse: SegmentsResponseSchema,
})

export const GetSegmentsResponseSchema = t.Object({ SegmentsResponse: SegmentsResponseSchema })

export const GetSmsChannelResponseSchema = t.Object({
  SMSChannelResponse: SMSChannelResponseSchema,
})

export const SMSTemplateResponseSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Body: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreationDate: t.Intersect([StringSchema, t.Unknown()]),
    DefaultSubstitutions: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LastModifiedDate: t.Intersect([StringSchema, t.Unknown()]),
    RecommenderId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
    TemplateDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TemplateName: t.Intersect([StringSchema, t.Unknown()]),
    TemplateType: t.Intersect([TemplateTypeSchema, t.Unknown()]),
    Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the content and settings for a message template that can be used in text messages that are sent through the SMS channel.',
  },
)

export const GetSmsTemplateResponseSchema = t.Object({
  SMSTemplateResponse: SMSTemplateResponseSchema,
})

export const GetUserEndpointsResponseSchema = t.Object({
  EndpointsResponse: EndpointsResponseSchema,
})

export const GetVoiceChannelResponseSchema = t.Object({
  VoiceChannelResponse: VoiceChannelResponseSchema,
})

export const VoiceTemplateResponseSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Body: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreationDate: t.Intersect([StringSchema, t.Unknown()]),
    DefaultSubstitutions: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LanguageCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LastModifiedDate: t.Intersect([StringSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
    TemplateDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TemplateName: t.Intersect([StringSchema, t.Unknown()]),
    TemplateType: t.Intersect([TemplateTypeSchema, t.Unknown()]),
    Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VoiceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the content and settings for a message template that can be used in messages that are sent through the voice channel.',
  },
)

export const GetVoiceTemplateResponseSchema = t.Object({
  VoiceTemplateResponse: VoiceTemplateResponseSchema,
})

export const ListOfJourneyResponseSchema = t.Array(JourneyResponseSchema)

export const JourneysResponseSchema = t.Object(
  {
    Item: t.Intersect([ListOfJourneyResponseSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the status, configuration, and other settings for all the journeys that are associated with an application.',
  },
)

export const ListJourneysResponseSchema = t.Object({ JourneysResponse: JourneysResponseSchema })

export const TagsModelSchema = t.Object(
  { tags: t.Intersect([MapOfStringSchema, t.Unknown()]) },
  {
    description:
      'Specifies the tags (keys and values) for an application, campaign, message template, or segment.',
  },
)

export const ListTagsForResourceResponseSchema = t.Object({ TagsModel: TagsModelSchema })

export const TemplateVersionResponseSchema = t.Object(
  {
    CreationDate: t.Intersect([StringSchema, t.Unknown()]),
    DefaultSubstitutions: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LastModifiedDate: t.Intersect([StringSchema, t.Unknown()]),
    TemplateDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TemplateName: t.Intersect([StringSchema, t.Unknown()]),
    TemplateType: t.Intersect([StringSchema, t.Unknown()]),
    Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Provides information about a specific version of a message template.' },
)

export const ListOfTemplateVersionResponseSchema = t.Array(TemplateVersionResponseSchema)

export const TemplateVersionsResponseSchema = t.Object(
  {
    Item: t.Intersect([ListOfTemplateVersionResponseSchema, t.Unknown()]),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RequestID: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Provides information about all the versions of a specific message template.' },
)

export const ListTemplateVersionsResponseSchema = t.Object({
  TemplateVersionsResponse: TemplateVersionsResponseSchema,
})

export const TemplateResponseSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreationDate: t.Intersect([StringSchema, t.Unknown()]),
    DefaultSubstitutions: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LastModifiedDate: t.Intersect([StringSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
    TemplateDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TemplateName: t.Intersect([StringSchema, t.Unknown()]),
    TemplateType: t.Intersect([TemplateTypeSchema, t.Unknown()]),
    Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      "Provides information about a message template that's associated with your Amazon Pinpoint account.",
  },
)

export const ListOfTemplateResponseSchema = t.Array(TemplateResponseSchema)

export const TemplatesResponseSchema = t.Object(
  {
    Item: t.Intersect([ListOfTemplateResponseSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about all the message templates that are associated with your Amazon Pinpoint account.',
  },
)

export const ListTemplatesResponseSchema = t.Object({ TemplatesResponse: TemplatesResponseSchema })

export const NumberValidateResponseSchema = t.Object(
  {
    Carrier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    City: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CleansedPhoneNumberE164: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CleansedPhoneNumberNational: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Country: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CountryCodeIso2: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CountryCodeNumeric: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    County: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OriginalCountryCodeIso2: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OriginalPhoneNumber: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PhoneType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PhoneTypeCode: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Timezone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ZipCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Provides information about a phone number.' },
)

export const PhoneNumberValidateResponseSchema = t.Object({
  NumberValidateResponse: NumberValidateResponseSchema,
})

export const PutEventStreamResponseSchema = t.Object({ EventStream: EventStreamSchema })

export const EndpointItemResponseSchema = t.Object(
  {
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StatusCode: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Provides the status code and message that result from processing data for an endpoint.',
  },
)

export const EventItemResponseSchema = t.Object(
  {
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StatusCode: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Provides the status code and message that result from processing an event.' },
)

export const MapOfEventItemResponseSchema = t.Record(t.String(), EventItemResponseSchema)

export const ItemResponseSchema = t.Object(
  {
    EndpointItemResponse: t.Optional(t.Intersect([EndpointItemResponseSchema, t.Unknown()])),
    EventsItemResponse: t.Optional(t.Intersect([MapOfEventItemResponseSchema, t.Unknown()])),
  },
  {
    description:
      "Provides information about the results of a request to create or update an endpoint that's associated with an event.",
  },
)

export const MapOfItemResponseSchema = t.Record(t.String(), ItemResponseSchema)

export const EventsResponseSchema = t.Object(
  { Results: t.Optional(t.Intersect([MapOfItemResponseSchema, t.Unknown()])) },
  {
    description:
      "Provides information about endpoints and the events that they're associated with.",
  },
)

export const PutEventsResponseSchema = t.Object({ EventsResponse: EventsResponseSchema })

export const PublicEndpointSchema = t.Object(
  {
    Address: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Attributes: t.Optional(t.Intersect([MapOfListOfStringSchema, t.Unknown()])),
    ChannelType: t.Optional(t.Intersect([ChannelTypeSchema, t.Unknown()])),
    Demographic: t.Optional(t.Intersect([EndpointDemographicSchema, t.Unknown()])),
    EffectiveDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EndpointStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Location: t.Optional(t.Intersect([EndpointLocationSchema, t.Unknown()])),
    Metrics: t.Optional(t.Intersect([MapOfDoubleSchema, t.Unknown()])),
    OptOut: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    User: t.Optional(t.Intersect([EndpointUserSchema, t.Unknown()])),
  },
  {
    description:
      "Specifies the properties and attributes of an endpoint that's associated with an event.",
  },
)

export const SessionSchema = t.Object(
  {
    Duration: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Id: t.Intersect([StringSchema, t.Unknown()]),
    StartTimestamp: t.Intersect([StringSchema, t.Unknown()]),
    StopTimestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Provides information about a session.' },
)

export const EventSchema = t.Object(
  {
    AppPackageName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AppTitle: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AppVersionCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Attributes: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
    ClientSdkVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EventType: t.Intersect([StringSchema, t.Unknown()]),
    Metrics: t.Optional(t.Intersect([MapOfDoubleSchema, t.Unknown()])),
    SdkName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Session: t.Optional(t.Intersect([SessionSchema, t.Unknown()])),
    Timestamp: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'Specifies information about an event that reports data to Amazon Pinpoint.' },
)

export const MapOfEventSchema = t.Record(t.String(), EventSchema)

export const EventsBatchSchema = t.Object(
  {
    Endpoint: t.Intersect([PublicEndpointSchema, t.Unknown()]),
    Events: t.Intersect([MapOfEventSchema, t.Unknown()]),
  },
  { description: 'Specifies a batch of endpoints and events to process.' },
)

export const MapOfEventsBatchSchema = t.Record(t.String(), EventsBatchSchema)

export const AttributesResourceSchema = t.Object(
  {
    ApplicationId: t.Intersect([StringSchema, t.Unknown()]),
    AttributeType: t.Intersect([StringSchema, t.Unknown()]),
    Attributes: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the type and the names of attributes that were removed from all the endpoints that are associated with an application.',
  },
)

export const RemoveAttributesResponseSchema = t.Object({
  AttributesResource: AttributesResourceSchema,
})

export const DeliveryStatusSchema = t.UnionEnum(
  [
    'SUCCESSFUL',
    'THROTTLED',
    'TEMPORARY_FAILURE',
    'PERMANENT_FAILURE',
    'UNKNOWN_FAILURE',
    'OPT_OUT',
    'DUPLICATE',
  ],
  { default: undefined },
)

export const EndpointMessageResultSchema = t.Object(
  {
    Address: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeliveryStatus: t.Intersect([DeliveryStatusSchema, t.Unknown()]),
    MessageId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StatusCode: t.Intersect([IntegerSchema, t.Unknown()]),
    StatusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    UpdatedToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the delivery status and results of sending a message directly to an endpoint.',
  },
)

export const MapOfEndpointMessageResultSchema = t.Record(t.String(), EndpointMessageResultSchema)

export const MessageResultSchema = t.Object(
  {
    DeliveryStatus: t.Intersect([DeliveryStatusSchema, t.Unknown()]),
    MessageId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StatusCode: t.Intersect([IntegerSchema, t.Unknown()]),
    StatusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    UpdatedToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the results of sending a message directly to an endpoint address.',
  },
)

export const MapOfMessageResultSchema = t.Record(t.String(), MessageResultSchema)

export const MessageResponseSchema = t.Object(
  {
    ApplicationId: t.Intersect([StringSchema, t.Unknown()]),
    EndpointResult: t.Optional(t.Intersect([MapOfEndpointMessageResultSchema, t.Unknown()])),
    RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Result: t.Optional(t.Intersect([MapOfMessageResultSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the results of a request to send a message to an endpoint address.',
  },
)

export const SendMessagesResponseSchema = t.Object({ MessageResponse: MessageResponseSchema })

export const AddressConfigurationSchema = t.Object(
  {
    BodyOverride: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ChannelType: t.Optional(t.Intersect([ChannelTypeSchema, t.Unknown()])),
    Context: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
    RawContent: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Substitutions: t.Optional(t.Intersect([MapOfListOfStringSchema, t.Unknown()])),
    TitleOverride: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      "Specifies address-based configuration settings for a message that's sent directly to an endpoint.",
  },
)

export const MapOfAddressConfigurationSchema = t.Record(t.String(), AddressConfigurationSchema)

export const EndpointSendConfigurationSchema = t.Object(
  {
    BodyOverride: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Context: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
    RawContent: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Substitutions: t.Optional(t.Intersect([MapOfListOfStringSchema, t.Unknown()])),
    TitleOverride: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      "Specifies the content, including message variables and attributes, to use in a message that's sent directly to an endpoint.",
  },
)

export const MapOfEndpointSendConfigurationSchema = t.Record(
  t.String(),
  EndpointSendConfigurationSchema,
)

export const ADMMessageSchema = t.Object(
  {
    Action: t.Optional(t.Intersect([ActionSchema, t.Unknown()])),
    Body: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ConsolidationKey: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Data: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
    ExpiresAfter: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IconReference: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ImageIconUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ImageUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MD5: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RawContent: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SilentPush: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SmallImageIconUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Sound: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Substitutions: t.Optional(t.Intersect([MapOfListOfStringSchema, t.Unknown()])),
    Title: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Url: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      "Specifies the settings for a one-time message that's sent directly to an endpoint through the ADM (Amazon Device Messaging) channel.",
  },
)

export const APNSMessageSchema = t.Object(
  {
    APNSPushType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Action: t.Optional(t.Intersect([ActionSchema, t.Unknown()])),
    Badge: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Body: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Category: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CollapseId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Data: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
    MediaUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PreferredAuthenticationMethod: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Priority: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RawContent: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SilentPush: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Sound: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Substitutions: t.Optional(t.Intersect([MapOfListOfStringSchema, t.Unknown()])),
    ThreadId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TimeToLive: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Title: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Url: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      "Specifies the settings for a one-time message that's sent directly to an endpoint through the APNs (Apple Push Notification service) channel.",
  },
)

export const BaiduMessageSchema = t.Object(
  {
    Action: t.Optional(t.Intersect([ActionSchema, t.Unknown()])),
    Body: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Data: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
    IconReference: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ImageIconUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ImageUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RawContent: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SilentPush: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SmallImageIconUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Sound: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Substitutions: t.Optional(t.Intersect([MapOfListOfStringSchema, t.Unknown()])),
    TimeToLive: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Title: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Url: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      "Specifies the settings for a one-time message that's sent directly to an endpoint through the Baidu (Baidu Cloud Push) channel.",
  },
)

export const DefaultMessageSchema = t.Object(
  {
    Body: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Substitutions: t.Optional(t.Intersect([MapOfListOfStringSchema, t.Unknown()])),
  },
  { description: 'Specifies the default message for all channels.' },
)

export const DefaultPushNotificationMessageSchema = t.Object(
  {
    Action: t.Optional(t.Intersect([ActionSchema, t.Unknown()])),
    Body: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Data: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
    SilentPush: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Substitutions: t.Optional(t.Intersect([MapOfListOfStringSchema, t.Unknown()])),
    Title: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Url: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      "Specifies the default settings and content for a push notification that's sent directly to an endpoint.",
  },
)

export const BlobSchema = t.String()

export const RawEmailSchema = t.Object(
  { Data: t.Optional(t.Intersect([BlobSchema, t.Unknown()])) },
  { description: 'Specifies the contents of an email message, represented as a raw MIME message.' },
)

export const SimpleEmailPartSchema = t.Object(
  {
    Charset: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Data: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the subject or body of an email message, represented as textual email data and the applicable character set.',
  },
)

export const SimpleEmailSchema = t.Object(
  {
    HtmlPart: t.Optional(t.Intersect([SimpleEmailPartSchema, t.Unknown()])),
    Subject: t.Optional(t.Intersect([SimpleEmailPartSchema, t.Unknown()])),
    TextPart: t.Optional(t.Intersect([SimpleEmailPartSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the contents of an email message, composed of a subject, a text part, and an HTML part.',
  },
)

export const EmailMessageSchema = t.Object(
  {
    Body: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FeedbackForwardingAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FromAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RawEmail: t.Optional(t.Intersect([RawEmailSchema, t.Unknown()])),
    ReplyToAddresses: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    SimpleEmail: t.Optional(t.Intersect([SimpleEmailSchema, t.Unknown()])),
    Substitutions: t.Optional(t.Intersect([MapOfListOfStringSchema, t.Unknown()])),
  },
  {
    description:
      "Specifies the default settings and content for a one-time email message that's sent directly to an endpoint.",
  },
)

export const GCMMessageSchema = t.Object(
  {
    Action: t.Optional(t.Intersect([ActionSchema, t.Unknown()])),
    Body: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CollapseKey: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Data: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
    IconReference: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ImageIconUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ImageUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Priority: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RawContent: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RestrictedPackageName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SilentPush: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SmallImageIconUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Sound: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Substitutions: t.Optional(t.Intersect([MapOfListOfStringSchema, t.Unknown()])),
    TimeToLive: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Title: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Url: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      "Specifies the settings for a one-time message that's sent directly to an endpoint through the GCM channel. The GCM channel enables Amazon Pinpoint to send messages to the Firebase Cloud Messaging (FCM), formerly Google Cloud Messaging (GCM), service.",
  },
)

export const SMSMessageSchema = t.Object(
  {
    Body: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Keyword: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MediaUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MessageType: t.Optional(t.Intersect([MessageTypeSchema, t.Unknown()])),
    OriginationNumber: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SenderId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Substitutions: t.Optional(t.Intersect([MapOfListOfStringSchema, t.Unknown()])),
    EntityId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TemplateId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      "Specifies the default settings for a one-time SMS message that's sent directly to an endpoint.",
  },
)

export const VoiceMessageSchema = t.Object(
  {
    Body: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LanguageCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OriginationNumber: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Substitutions: t.Optional(t.Intersect([MapOfListOfStringSchema, t.Unknown()])),
    VoiceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      "Specifies the settings for a one-time voice message that's sent directly to an endpoint through the voice channel.",
  },
)

export const DirectMessageConfigurationSchema = t.Object(
  {
    ADMMessage: t.Optional(t.Intersect([ADMMessageSchema, t.Unknown()])),
    APNSMessage: t.Optional(t.Intersect([APNSMessageSchema, t.Unknown()])),
    BaiduMessage: t.Optional(t.Intersect([BaiduMessageSchema, t.Unknown()])),
    DefaultMessage: t.Optional(t.Intersect([DefaultMessageSchema, t.Unknown()])),
    DefaultPushNotificationMessage: t.Optional(
      t.Intersect([DefaultPushNotificationMessageSchema, t.Unknown()]),
    ),
    EmailMessage: t.Optional(t.Intersect([EmailMessageSchema, t.Unknown()])),
    GCMMessage: t.Optional(t.Intersect([GCMMessageSchema, t.Unknown()])),
    SMSMessage: t.Optional(t.Intersect([SMSMessageSchema, t.Unknown()])),
    VoiceMessage: t.Optional(t.Intersect([VoiceMessageSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the settings and content for the default message and any default messages that you tailored for specific channels.',
  },
)

export const SendOTPMessageResponseSchema = t.Object({ MessageResponse: MessageResponseSchema })

export const MapOfMapOfEndpointMessageResultSchema = t.Record(
  t.String(),
  MapOfEndpointMessageResultSchema,
)

export const SendUsersMessageResponseSchema = t.Object(
  {
    ApplicationId: t.Intersect([StringSchema, t.Unknown()]),
    RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Result: t.Optional(t.Intersect([MapOfMapOfEndpointMessageResultSchema, t.Unknown()])),
  },
  { description: 'Provides information about which users and endpoints a message was sent to.' },
)

export const SendUsersMessagesResponseSchema = t.Object({
  SendUsersMessageResponse: SendUsersMessageResponseSchema,
})

export const UpdateAdmChannelResponseSchema = t.Object({
  ADMChannelResponse: ADMChannelResponseSchema,
})

export const UpdateApnsChannelResponseSchema = t.Object({
  APNSChannelResponse: APNSChannelResponseSchema,
})

export const UpdateApnsSandboxChannelResponseSchema = t.Object({
  APNSSandboxChannelResponse: APNSSandboxChannelResponseSchema,
})

export const UpdateApnsVoipChannelResponseSchema = t.Object({
  APNSVoipChannelResponse: APNSVoipChannelResponseSchema,
})

export const UpdateApnsVoipSandboxChannelResponseSchema = t.Object({
  APNSVoipSandboxChannelResponse: APNSVoipSandboxChannelResponseSchema,
})

export const UpdateApplicationSettingsResponseSchema = t.Object({
  ApplicationSettingsResource: ApplicationSettingsResourceSchema,
})

export const UpdateBaiduChannelResponseSchema = t.Object({
  BaiduChannelResponse: BaiduChannelResponseSchema,
})

export const UpdateCampaignResponseSchema = t.Object({ CampaignResponse: CampaignResponseSchema })

export const UpdateEmailChannelResponseSchema = t.Object({
  EmailChannelResponse: EmailChannelResponseSchema,
})

export const UpdateEmailTemplateResponseSchema = t.Object({ MessageBody: MessageBodySchema })

export const UpdateEndpointResponseSchema = t.Object({ MessageBody: MessageBodySchema })

export const UpdateEndpointsBatchResponseSchema = t.Object({ MessageBody: MessageBodySchema })

export const EndpointBatchItemSchema = t.Object(
  {
    Address: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Attributes: t.Optional(t.Intersect([MapOfListOfStringSchema, t.Unknown()])),
    ChannelType: t.Optional(t.Intersect([ChannelTypeSchema, t.Unknown()])),
    Demographic: t.Optional(t.Intersect([EndpointDemographicSchema, t.Unknown()])),
    EffectiveDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EndpointStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Location: t.Optional(t.Intersect([EndpointLocationSchema, t.Unknown()])),
    Metrics: t.Optional(t.Intersect([MapOfDoubleSchema, t.Unknown()])),
    OptOut: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    User: t.Optional(t.Intersect([EndpointUserSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies an endpoint to create or update and the settings and attributes to set or change for the endpoint.',
  },
)

export const ListOfEndpointBatchItemSchema = t.Array(EndpointBatchItemSchema)

export const UpdateGcmChannelResponseSchema = t.Object({
  GCMChannelResponse: GCMChannelResponseSchema,
})

export const UpdateInAppTemplateResponseSchema = t.Object({ MessageBody: MessageBodySchema })

export const UpdateJourneyResponseSchema = t.Object({ JourneyResponse: JourneyResponseSchema })

export const ConflictExceptionSchema = t.Unknown()

export const UpdateJourneyStateResponseSchema = t.Object({ JourneyResponse: JourneyResponseSchema })

export const UpdatePushTemplateResponseSchema = t.Object({ MessageBody: MessageBodySchema })

export const UpdateRecommenderConfigurationResponseSchema = t.Object({
  RecommenderConfigurationResponse: RecommenderConfigurationResponseSchema,
})

export const UpdateSegmentResponseSchema = t.Object({ SegmentResponse: SegmentResponseSchema })

export const UpdateSmsChannelResponseSchema = t.Object({
  SMSChannelResponse: SMSChannelResponseSchema,
})

export const UpdateSmsTemplateResponseSchema = t.Object({ MessageBody: MessageBodySchema })

export const UpdateTemplateActiveVersionResponseSchema = t.Object({
  MessageBody: MessageBodySchema,
})

export const UpdateVoiceChannelResponseSchema = t.Object({
  VoiceChannelResponse: VoiceChannelResponseSchema,
})

export const UpdateVoiceTemplateResponseSchema = t.Object({ MessageBody: MessageBodySchema })

export const VerificationResponseSchema = t.Object(
  { Valid: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  { description: 'Verify OTP Message Response.' },
)

export const VerifyOTPMessageResponseSchema = t.Object({
  VerificationResponse: VerificationResponseSchema,
})

export const ADMChannelRequestSchema = t.Object(
  {
    ClientId: t.Intersect([StringSchema, t.Unknown()]),
    ClientSecret: t.Intersect([StringSchema, t.Unknown()]),
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the status and settings of the ADM (Amazon Device Messaging) channel for an application.',
  },
)

export const APNSChannelRequestSchema = t.Object(
  {
    BundleId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Certificate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DefaultAuthenticationMethod: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    PrivateKey: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TeamId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TokenKey: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TokenKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the status and settings of the APNs (Apple Push Notification service) channel for an application.',
  },
)

export const APNSSandboxChannelRequestSchema = t.Object(
  {
    BundleId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Certificate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DefaultAuthenticationMethod: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    PrivateKey: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TeamId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TokenKey: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TokenKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the status and settings of the APNs (Apple Push Notification service) sandbox channel for an application.',
  },
)

export const APNSVoipChannelRequestSchema = t.Object(
  {
    BundleId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Certificate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DefaultAuthenticationMethod: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    PrivateKey: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TeamId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TokenKey: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TokenKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the status and settings of the APNs (Apple Push Notification service) VoIP channel for an application.',
  },
)

export const APNSVoipSandboxChannelRequestSchema = t.Object(
  {
    BundleId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Certificate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DefaultAuthenticationMethod: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    PrivateKey: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TeamId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TokenKey: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TokenKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the status and settings of the APNs (Apple Push Notification service) VoIP sandbox channel for an application.',
  },
)

export const BaiduChannelRequestSchema = t.Object(
  {
    ApiKey: t.Intersect([StringSchema, t.Unknown()]),
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SecretKey: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    description:
      'Specifies the status and settings of the Baidu (Baidu Cloud Push) channel for an application.',
  },
)

export const CreateApplicationRequestSchema = t.Object(
  {
    Name: t.Intersect([StringSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the display name of an application and the tags to associate with the application.',
  },
)

export const CreateAppRequestSchema = t.Object(
  { CreateApplicationRequest: CreateApplicationRequestSchema },
  { title: 'CreateAppRequest' },
)

export const WriteCampaignRequestSchema = t.Object(
  {
    AdditionalTreatments: t.Optional(
      t.Intersect([ListOfWriteTreatmentResourceSchema, t.Unknown()]),
    ),
    CustomDeliveryConfiguration: t.Optional(
      t.Intersect([CustomDeliveryConfigurationSchema, t.Unknown()]),
    ),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    HoldoutPercent: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Hook: t.Optional(t.Intersect([CampaignHookSchema, t.Unknown()])),
    IsPaused: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Limits: t.Optional(t.Intersect([CampaignLimitsSchema, t.Unknown()])),
    MessageConfiguration: t.Optional(t.Intersect([MessageConfigurationSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Schedule: t.Optional(t.Intersect([ScheduleSchema, t.Unknown()])),
    SegmentId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SegmentVersion: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
    TemplateConfiguration: t.Optional(t.Intersect([TemplateConfigurationSchema, t.Unknown()])),
    TreatmentDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TreatmentName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Priority: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Specifies the configuration and other settings for a campaign.' },
)

export const CreateCampaignRequestSchema = t.Object(
  { WriteCampaignRequest: WriteCampaignRequestSchema },
  { title: 'CreateCampaignRequest' },
)

export const EmailTemplateRequestSchema = t.Object(
  {
    DefaultSubstitutions: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    HtmlPart: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RecommenderId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Subject: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
    TemplateDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TextPart: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the content and settings for a message template that can be used in messages that are sent through the email channel.',
  },
)

export const CreateEmailTemplateRequestSchema = t.Object(
  { EmailTemplateRequest: EmailTemplateRequestSchema },
  { title: 'CreateEmailTemplateRequest' },
)

export const ExportJobRequestSchema = t.Object(
  {
    RoleArn: t.Intersect([StringSchema, t.Unknown()]),
    S3UrlPrefix: t.Intersect([StringSchema, t.Unknown()]),
    SegmentId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SegmentVersion: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the settings for a job that exports endpoint definitions to an Amazon Simple Storage Service (Amazon S3) bucket.',
  },
)

export const CreateExportJobRequestSchema = t.Object(
  { ExportJobRequest: ExportJobRequestSchema },
  { title: 'CreateExportJobRequest' },
)

export const ImportJobRequestSchema = t.Object(
  {
    DefineSegment: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ExternalId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Format: t.Intersect([FormatSchema, t.Unknown()]),
    RegisterEndpoints: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    RoleArn: t.Intersect([StringSchema, t.Unknown()]),
    S3Url: t.Intersect([StringSchema, t.Unknown()]),
    SegmentId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SegmentName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the settings for a job that imports endpoint definitions from an Amazon Simple Storage Service (Amazon S3) bucket.',
  },
)

export const CreateImportJobRequestSchema = t.Object(
  { ImportJobRequest: ImportJobRequestSchema },
  { title: 'CreateImportJobRequest' },
)

export const InAppTemplateRequestSchema = t.Object(
  {
    Content: t.Optional(t.Intersect([ListOfInAppMessageContentSchema, t.Unknown()])),
    CustomConfig: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
    Layout: t.Optional(t.Intersect([LayoutSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
    TemplateDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'InApp Template Request.' },
)

export const CreateInAppTemplateRequestSchema = t.Object(
  { InAppTemplateRequest: InAppTemplateRequestSchema },
  { title: 'CreateInAppTemplateRequest' },
)

export const WriteJourneyRequestSchema = t.Object(
  {
    Activities: t.Optional(t.Intersect([MapOfActivitySchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LastModifiedDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Limits: t.Optional(t.Intersect([JourneyLimitsSchema, t.Unknown()])),
    LocalTime: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Name: t.Intersect([StringSchema, t.Unknown()]),
    QuietTime: t.Optional(t.Intersect([QuietTimeSchema, t.Unknown()])),
    RefreshFrequency: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Schedule: t.Optional(t.Intersect([JourneyScheduleSchema, t.Unknown()])),
    StartActivity: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StartCondition: t.Optional(t.Intersect([StartConditionSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([StateSchema, t.Unknown()])),
    WaitForQuietTime: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    RefreshOnSegmentUpdate: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    JourneyChannelSettings: t.Optional(t.Intersect([JourneyChannelSettingsSchema, t.Unknown()])),
    SendingSchedule: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    OpenHours: t.Optional(t.Intersect([OpenHoursSchema, t.Unknown()])),
    ClosedDays: t.Optional(t.Intersect([ClosedDaysSchema, t.Unknown()])),
  },
  { description: 'Specifies the configuration and other settings for a journey.' },
)

export const CreateJourneyRequestSchema = t.Object(
  { WriteJourneyRequest: WriteJourneyRequestSchema },
  { title: 'CreateJourneyRequest' },
)

export const PushNotificationTemplateRequestSchema = t.Object(
  {
    ADM: t.Optional(t.Intersect([AndroidPushNotificationTemplateSchema, t.Unknown()])),
    APNS: t.Optional(t.Intersect([APNSPushNotificationTemplateSchema, t.Unknown()])),
    Baidu: t.Optional(t.Intersect([AndroidPushNotificationTemplateSchema, t.Unknown()])),
    Default: t.Optional(t.Intersect([DefaultPushNotificationTemplateSchema, t.Unknown()])),
    DefaultSubstitutions: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    GCM: t.Optional(t.Intersect([AndroidPushNotificationTemplateSchema, t.Unknown()])),
    RecommenderId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
    TemplateDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the content and settings for a message template that can be used in messages that are sent through a push notification channel.',
  },
)

export const CreatePushTemplateRequestSchema = t.Object(
  { PushNotificationTemplateRequest: PushNotificationTemplateRequestSchema },
  { title: 'CreatePushTemplateRequest' },
)

export const CreateRecommenderConfigurationSchema = t.Object(
  {
    Attributes: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RecommendationProviderIdType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RecommendationProviderRoleArn: t.Intersect([StringSchema, t.Unknown()]),
    RecommendationProviderUri: t.Intersect([StringSchema, t.Unknown()]),
    RecommendationTransformerUri: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RecommendationsDisplayName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RecommendationsPerMessage: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies Amazon Pinpoint configuration settings for retrieving and processing recommendation data from a recommender model.',
  },
)

export const CreateRecommenderConfigurationRequestSchema = t.Object(
  { CreateRecommenderConfiguration: CreateRecommenderConfigurationSchema },
  { title: 'CreateRecommenderConfigurationRequest' },
)

export const WriteSegmentRequestSchema = t.Object(
  {
    Dimensions: t.Optional(t.Intersect([SegmentDimensionsSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SegmentGroups: t.Optional(t.Intersect([SegmentGroupListSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the configuration, dimension, and other settings for a segment. A WriteSegmentRequest object can include a Dimensions object or a SegmentGroups object, but not both.',
  },
)

export const CreateSegmentRequestSchema = t.Object(
  { WriteSegmentRequest: WriteSegmentRequestSchema },
  { title: 'CreateSegmentRequest' },
)

export const SMSTemplateRequestSchema = t.Object(
  {
    Body: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DefaultSubstitutions: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RecommenderId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
    TemplateDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the content and settings for a message template that can be used in text messages that are sent through the SMS channel.',
  },
)

export const CreateSmsTemplateRequestSchema = t.Object(
  { SMSTemplateRequest: SMSTemplateRequestSchema },
  { title: 'CreateSmsTemplateRequest' },
)

export const VoiceTemplateRequestSchema = t.Object(
  {
    Body: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DefaultSubstitutions: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LanguageCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
    TemplateDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VoiceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the content and settings for a message template that can be used in messages that are sent through the voice channel.',
  },
)

export const CreateVoiceTemplateRequestSchema = t.Object(
  { VoiceTemplateRequest: VoiceTemplateRequestSchema },
  { title: 'CreateVoiceTemplateRequest' },
)

export const DeleteAdmChannelRequestSchema = t.Object({}, { title: 'DeleteAdmChannelRequest' })

export const DeleteApnsChannelRequestSchema = t.Object({}, { title: 'DeleteApnsChannelRequest' })

export const DeleteApnsSandboxChannelRequestSchema = t.Object(
  {},
  { title: 'DeleteApnsSandboxChannelRequest' },
)

export const DeleteApnsVoipChannelRequestSchema = t.Object(
  {},
  { title: 'DeleteApnsVoipChannelRequest' },
)

export const DeleteApnsVoipSandboxChannelRequestSchema = t.Object(
  {},
  { title: 'DeleteApnsVoipSandboxChannelRequest' },
)

export const DeleteAppRequestSchema = t.Object({}, { title: 'DeleteAppRequest' })

export const DeleteBaiduChannelRequestSchema = t.Object({}, { title: 'DeleteBaiduChannelRequest' })

export const DeleteCampaignRequestSchema = t.Object({}, { title: 'DeleteCampaignRequest' })

export const DeleteEmailChannelRequestSchema = t.Object({}, { title: 'DeleteEmailChannelRequest' })

export const DeleteEmailTemplateRequestSchema = t.Object(
  {},
  { title: 'DeleteEmailTemplateRequest' },
)

export const DeleteEndpointRequestSchema = t.Object({}, { title: 'DeleteEndpointRequest' })

export const DeleteEventStreamRequestSchema = t.Object({}, { title: 'DeleteEventStreamRequest' })

export const DeleteGcmChannelRequestSchema = t.Object({}, { title: 'DeleteGcmChannelRequest' })

export const DeleteInAppTemplateRequestSchema = t.Object(
  {},
  { title: 'DeleteInAppTemplateRequest' },
)

export const DeleteJourneyRequestSchema = t.Object({}, { title: 'DeleteJourneyRequest' })

export const DeletePushTemplateRequestSchema = t.Object({}, { title: 'DeletePushTemplateRequest' })

export const DeleteRecommenderConfigurationRequestSchema = t.Object(
  {},
  { title: 'DeleteRecommenderConfigurationRequest' },
)

export const DeleteSegmentRequestSchema = t.Object({}, { title: 'DeleteSegmentRequest' })

export const DeleteSmsChannelRequestSchema = t.Object({}, { title: 'DeleteSmsChannelRequest' })

export const DeleteSmsTemplateRequestSchema = t.Object({}, { title: 'DeleteSmsTemplateRequest' })

export const DeleteUserEndpointsRequestSchema = t.Object(
  {},
  { title: 'DeleteUserEndpointsRequest' },
)

export const DeleteVoiceChannelRequestSchema = t.Object({}, { title: 'DeleteVoiceChannelRequest' })

export const DeleteVoiceTemplateRequestSchema = t.Object(
  {},
  { title: 'DeleteVoiceTemplateRequest' },
)

export const EmailChannelRequestSchema = t.Object(
  {
    ConfigurationSet: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    FromAddress: t.Intersect([StringSchema, t.Unknown()]),
    Identity: t.Intersect([StringSchema, t.Unknown()]),
    RoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Specifies the status and settings of the email channel for an application.' },
)

export const EndpointBatchRequestSchema = t.Object(
  { Item: t.Intersect([ListOfEndpointBatchItemSchema, t.Unknown()]) },
  {
    description:
      'Specifies a batch of endpoints to create or update and the settings and attributes to set or change for each endpoint.',
  },
)

export const EndpointRequestSchema = t.Object(
  {
    Address: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Attributes: t.Optional(t.Intersect([MapOfListOfStringSchema, t.Unknown()])),
    ChannelType: t.Optional(t.Intersect([ChannelTypeSchema, t.Unknown()])),
    Demographic: t.Optional(t.Intersect([EndpointDemographicSchema, t.Unknown()])),
    EffectiveDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EndpointStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Location: t.Optional(t.Intersect([EndpointLocationSchema, t.Unknown()])),
    Metrics: t.Optional(t.Intersect([MapOfDoubleSchema, t.Unknown()])),
    OptOut: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    User: t.Optional(t.Intersect([EndpointUserSchema, t.Unknown()])),
  },
  { description: 'Specifies the channel type and other settings for an endpoint.' },
)

export const EventsRequestSchema = t.Object(
  { BatchItem: t.Intersect([MapOfEventsBatchSchema, t.Unknown()]) },
  { description: 'Specifies a batch of events to process.' },
)

export const GCMChannelRequestSchema = t.Object(
  {
    ApiKey: t.Intersect([StringSchema, t.Unknown()]),
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the status and settings of the GCM channel for an application. This channel enables Amazon Pinpoint to send push notifications through the Firebase Cloud Messaging (FCM), formerly Google Cloud Messaging (GCM), service.',
  },
)

export const GetAdmChannelRequestSchema = t.Object({}, { title: 'GetAdmChannelRequest' })

export const GetApnsChannelRequestSchema = t.Object({}, { title: 'GetApnsChannelRequest' })

export const GetApnsSandboxChannelRequestSchema = t.Object(
  {},
  { title: 'GetApnsSandboxChannelRequest' },
)

export const GetApnsVoipChannelRequestSchema = t.Object({}, { title: 'GetApnsVoipChannelRequest' })

export const GetApnsVoipSandboxChannelRequestSchema = t.Object(
  {},
  { title: 'GetApnsVoipSandboxChannelRequest' },
)

export const GetAppRequestSchema = t.Object({}, { title: 'GetAppRequest' })

export const GetApplicationDateRangeKpiRequestSchema = t.Object(
  {},
  { title: 'GetApplicationDateRangeKpiRequest' },
)

export const GetApplicationSettingsRequestSchema = t.Object(
  {},
  { title: 'GetApplicationSettingsRequest' },
)

export const GetAppsRequestSchema = t.Object({}, { title: 'GetAppsRequest' })

export const GetBaiduChannelRequestSchema = t.Object({}, { title: 'GetBaiduChannelRequest' })

export const GetCampaignActivitiesRequestSchema = t.Object(
  {},
  { title: 'GetCampaignActivitiesRequest' },
)

export const GetCampaignDateRangeKpiRequestSchema = t.Object(
  {},
  { title: 'GetCampaignDateRangeKpiRequest' },
)

export const GetCampaignRequestSchema = t.Object({}, { title: 'GetCampaignRequest' })

export const GetCampaignVersionRequestSchema = t.Object({}, { title: 'GetCampaignVersionRequest' })

export const GetCampaignVersionsRequestSchema = t.Object(
  {},
  { title: 'GetCampaignVersionsRequest' },
)

export const GetCampaignsRequestSchema = t.Object({}, { title: 'GetCampaignsRequest' })

export const GetChannelsRequestSchema = t.Object({}, { title: 'GetChannelsRequest' })

export const GetEmailChannelRequestSchema = t.Object({}, { title: 'GetEmailChannelRequest' })

export const GetEmailTemplateRequestSchema = t.Object({}, { title: 'GetEmailTemplateRequest' })

export const GetEndpointRequestSchema = t.Object({}, { title: 'GetEndpointRequest' })

export const GetEventStreamRequestSchema = t.Object({}, { title: 'GetEventStreamRequest' })

export const GetExportJobRequestSchema = t.Object({}, { title: 'GetExportJobRequest' })

export const GetExportJobsRequestSchema = t.Object({}, { title: 'GetExportJobsRequest' })

export const GetGcmChannelRequestSchema = t.Object({}, { title: 'GetGcmChannelRequest' })

export const GetImportJobRequestSchema = t.Object({}, { title: 'GetImportJobRequest' })

export const GetImportJobsRequestSchema = t.Object({}, { title: 'GetImportJobsRequest' })

export const GetInAppMessagesRequestSchema = t.Object({}, { title: 'GetInAppMessagesRequest' })

export const GetInAppTemplateRequestSchema = t.Object({}, { title: 'GetInAppTemplateRequest' })

export const GetJourneyDateRangeKpiRequestSchema = t.Object(
  {},
  { title: 'GetJourneyDateRangeKpiRequest' },
)

export const GetJourneyExecutionActivityMetricsRequestSchema = t.Object(
  {},
  { title: 'GetJourneyExecutionActivityMetricsRequest' },
)

export const GetJourneyExecutionMetricsRequestSchema = t.Object(
  {},
  { title: 'GetJourneyExecutionMetricsRequest' },
)

export const GetJourneyRequestSchema = t.Object({}, { title: 'GetJourneyRequest' })

export const GetPushTemplateRequestSchema = t.Object({}, { title: 'GetPushTemplateRequest' })

export const GetRecommenderConfigurationRequestSchema = t.Object(
  {},
  { title: 'GetRecommenderConfigurationRequest' },
)

export const GetRecommenderConfigurationsRequestSchema = t.Object(
  {},
  { title: 'GetRecommenderConfigurationsRequest' },
)

export const GetSegmentExportJobsRequestSchema = t.Object(
  {},
  { title: 'GetSegmentExportJobsRequest' },
)

export const GetSegmentImportJobsRequestSchema = t.Object(
  {},
  { title: 'GetSegmentImportJobsRequest' },
)

export const GetSegmentRequestSchema = t.Object({}, { title: 'GetSegmentRequest' })

export const GetSegmentVersionRequestSchema = t.Object({}, { title: 'GetSegmentVersionRequest' })

export const GetSegmentVersionsRequestSchema = t.Object({}, { title: 'GetSegmentVersionsRequest' })

export const GetSegmentsRequestSchema = t.Object({}, { title: 'GetSegmentsRequest' })

export const GetSmsChannelRequestSchema = t.Object({}, { title: 'GetSmsChannelRequest' })

export const GetSmsTemplateRequestSchema = t.Object({}, { title: 'GetSmsTemplateRequest' })

export const GetUserEndpointsRequestSchema = t.Object({}, { title: 'GetUserEndpointsRequest' })

export const GetVoiceChannelRequestSchema = t.Object({}, { title: 'GetVoiceChannelRequest' })

export const GetVoiceTemplateRequestSchema = t.Object({}, { title: 'GetVoiceTemplateRequest' })

export const JourneyStateRequestSchema = t.Object(
  { State: t.Optional(t.Intersect([StateSchema, t.Unknown()])) },
  { description: 'Changes the status of a journey.' },
)

export const ListJourneysRequestSchema = t.Object({}, { title: 'ListJourneysRequest' })

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const ListTemplateVersionsRequestSchema = t.Object(
  {},
  { title: 'ListTemplateVersionsRequest' },
)

export const ListTemplatesRequestSchema = t.Object({}, { title: 'ListTemplatesRequest' })

export const MessageRequestSchema = t.Object(
  {
    Addresses: t.Optional(t.Intersect([MapOfAddressConfigurationSchema, t.Unknown()])),
    Context: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
    Endpoints: t.Optional(t.Intersect([MapOfEndpointSendConfigurationSchema, t.Unknown()])),
    MessageConfiguration: t.Intersect([DirectMessageConfigurationSchema, t.Unknown()]),
    TemplateConfiguration: t.Optional(t.Intersect([TemplateConfigurationSchema, t.Unknown()])),
    TraceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Specifies the configuration and other settings for a message.' },
)

export const NumberValidateRequestSchema = t.Object(
  {
    IsoCountryCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PhoneNumber: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Specifies a phone number to validate and retrieve information about.' },
)

export const PhoneNumberValidateRequestSchema = t.Object(
  { NumberValidateRequest: NumberValidateRequestSchema },
  { title: 'PhoneNumberValidateRequest' },
)

export const WriteEventStreamSchema = t.Object(
  {
    DestinationStreamArn: t.Intersect([StringSchema, t.Unknown()]),
    RoleArn: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    description:
      'Specifies the Amazon Resource Name (ARN) of an event stream to publish events to and the AWS Identity and Access Management (IAM) role to use when publishing those events.',
  },
)

export const PutEventStreamRequestSchema = t.Object(
  { WriteEventStream: WriteEventStreamSchema },
  { title: 'PutEventStreamRequest' },
)

export const PutEventsRequestSchema = t.Object(
  { EventsRequest: EventsRequestSchema },
  { title: 'PutEventsRequest' },
)

export const UpdateAttributesRequestSchema = t.Object(
  { Blacklist: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])) },
  {
    description:
      'Specifies one or more attributes to remove from all the endpoints that are associated with an application.',
  },
)

export const RemoveAttributesRequestSchema = t.Object(
  { UpdateAttributesRequest: UpdateAttributesRequestSchema },
  { title: 'RemoveAttributesRequest' },
)

export const SMSChannelRequestSchema = t.Object(
  {
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SenderId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ShortCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Specifies the status and settings of the SMS channel for an application.' },
)

export const SendMessagesRequestSchema = t.Object(
  { MessageRequest: MessageRequestSchema },
  { title: 'SendMessagesRequest' },
)

export const SendOTPMessageRequestParametersSchema = t.Object(
  {
    AllowedAttempts: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    BrandName: t.Intersect([StringSchema, t.Unknown()]),
    Channel: t.Intersect([StringSchema, t.Unknown()]),
    CodeLength: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    DestinationIdentity: t.Intersect([StringSchema, t.Unknown()]),
    EntityId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Language: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OriginationIdentity: t.Intersect([StringSchema, t.Unknown()]),
    ReferenceId: t.Intersect([StringSchema, t.Unknown()]),
    TemplateId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ValidityPeriod: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Send OTP message request parameters.' },
)

export const SendOTPMessageRequestSchema = t.Object(
  { SendOTPMessageRequestParameters: SendOTPMessageRequestParametersSchema },
  { title: 'SendOTPMessageRequest' },
)

export const SendUsersMessageRequestSchema = t.Object(
  {
    Context: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
    MessageConfiguration: t.Intersect([DirectMessageConfigurationSchema, t.Unknown()]),
    TemplateConfiguration: t.Optional(t.Intersect([TemplateConfigurationSchema, t.Unknown()])),
    TraceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Users: t.Intersect([MapOfEndpointSendConfigurationSchema, t.Unknown()]),
  },
  {
    description:
      'Specifies the configuration and other settings for a message to send to all the endpoints that are associated with a list of users.',
  },
)

export const SendUsersMessagesRequestSchema = t.Object(
  { SendUsersMessageRequest: SendUsersMessageRequestSchema },
  { title: 'SendUsersMessagesRequest' },
)

export const TagResourceRequestSchema = t.Object(
  { TagsModel: TagsModelSchema },
  { title: 'TagResourceRequest' },
)

export const TemplateActiveVersionRequestSchema = t.Object(
  { Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  {
    description:
      'Specifies which version of a message template to use as the active version of the template.',
  },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdateAdmChannelRequestSchema = t.Object(
  { ADMChannelRequest: ADMChannelRequestSchema },
  { title: 'UpdateAdmChannelRequest' },
)

export const UpdateApnsChannelRequestSchema = t.Object(
  { APNSChannelRequest: APNSChannelRequestSchema },
  { title: 'UpdateApnsChannelRequest' },
)

export const UpdateApnsSandboxChannelRequestSchema = t.Object(
  { APNSSandboxChannelRequest: APNSSandboxChannelRequestSchema },
  { title: 'UpdateApnsSandboxChannelRequest' },
)

export const UpdateApnsVoipChannelRequestSchema = t.Object(
  { APNSVoipChannelRequest: APNSVoipChannelRequestSchema },
  { title: 'UpdateApnsVoipChannelRequest' },
)

export const UpdateApnsVoipSandboxChannelRequestSchema = t.Object(
  { APNSVoipSandboxChannelRequest: APNSVoipSandboxChannelRequestSchema },
  { title: 'UpdateApnsVoipSandboxChannelRequest' },
)

export const WriteApplicationSettingsRequestSchema = t.Object(
  {
    CampaignHook: t.Optional(t.Intersect([CampaignHookSchema, t.Unknown()])),
    CloudWatchMetricsEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EventTaggingEnabled: t.Optional(BooleanSchema),
    Limits: t.Optional(t.Intersect([CampaignLimitsSchema, t.Unknown()])),
    QuietTime: t.Optional(t.Intersect([QuietTimeSchema, t.Unknown()])),
  },
  { description: 'Specifies the default settings for an application.' },
)

export const UpdateApplicationSettingsRequestSchema = t.Object(
  { WriteApplicationSettingsRequest: WriteApplicationSettingsRequestSchema },
  { title: 'UpdateApplicationSettingsRequest' },
)

export const UpdateBaiduChannelRequestSchema = t.Object(
  { BaiduChannelRequest: BaiduChannelRequestSchema },
  { title: 'UpdateBaiduChannelRequest' },
)

export const UpdateCampaignRequestSchema = t.Object(
  { WriteCampaignRequest: WriteCampaignRequestSchema },
  { title: 'UpdateCampaignRequest' },
)

export const UpdateEmailChannelRequestSchema = t.Object(
  { EmailChannelRequest: EmailChannelRequestSchema },
  { title: 'UpdateEmailChannelRequest' },
)

export const UpdateEmailTemplateRequestSchema = t.Object(
  { EmailTemplateRequest: EmailTemplateRequestSchema },
  { title: 'UpdateEmailTemplateRequest' },
)

export const UpdateEndpointRequestSchema = t.Object(
  { EndpointRequest: EndpointRequestSchema },
  { title: 'UpdateEndpointRequest' },
)

export const UpdateEndpointsBatchRequestSchema = t.Object(
  { EndpointBatchRequest: EndpointBatchRequestSchema },
  { title: 'UpdateEndpointsBatchRequest' },
)

export const UpdateGcmChannelRequestSchema = t.Object(
  { GCMChannelRequest: GCMChannelRequestSchema },
  { title: 'UpdateGcmChannelRequest' },
)

export const UpdateInAppTemplateRequestSchema = t.Object(
  { InAppTemplateRequest: InAppTemplateRequestSchema },
  { title: 'UpdateInAppTemplateRequest' },
)

export const UpdateJourneyRequestSchema = t.Object(
  { WriteJourneyRequest: WriteJourneyRequestSchema },
  { title: 'UpdateJourneyRequest' },
)

export const UpdateJourneyStateRequestSchema = t.Object(
  { JourneyStateRequest: JourneyStateRequestSchema },
  { title: 'UpdateJourneyStateRequest' },
)

export const UpdatePushTemplateRequestSchema = t.Object(
  { PushNotificationTemplateRequest: PushNotificationTemplateRequestSchema },
  { title: 'UpdatePushTemplateRequest' },
)

export const UpdateRecommenderConfigurationSchema = t.Object(
  {
    Attributes: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RecommendationProviderIdType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RecommendationProviderRoleArn: t.Intersect([StringSchema, t.Unknown()]),
    RecommendationProviderUri: t.Intersect([StringSchema, t.Unknown()]),
    RecommendationTransformerUri: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RecommendationsDisplayName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RecommendationsPerMessage: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies Amazon Pinpoint configuration settings for retrieving and processing recommendation data from a recommender model.',
  },
)

export const UpdateRecommenderConfigurationRequestSchema = t.Object(
  { UpdateRecommenderConfiguration: UpdateRecommenderConfigurationSchema },
  { title: 'UpdateRecommenderConfigurationRequest' },
)

export const UpdateSegmentRequestSchema = t.Object(
  { WriteSegmentRequest: WriteSegmentRequestSchema },
  { title: 'UpdateSegmentRequest' },
)

export const UpdateSmsChannelRequestSchema = t.Object(
  { SMSChannelRequest: SMSChannelRequestSchema },
  { title: 'UpdateSmsChannelRequest' },
)

export const UpdateSmsTemplateRequestSchema = t.Object(
  { SMSTemplateRequest: SMSTemplateRequestSchema },
  { title: 'UpdateSmsTemplateRequest' },
)

export const UpdateTemplateActiveVersionRequestSchema = t.Object(
  { TemplateActiveVersionRequest: TemplateActiveVersionRequestSchema },
  { title: 'UpdateTemplateActiveVersionRequest' },
)

export const VoiceChannelRequestSchema = t.Object(
  { Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  { description: 'Specifies the status and settings of the voice channel for an application.' },
)

export const UpdateVoiceChannelRequestSchema = t.Object(
  { VoiceChannelRequest: VoiceChannelRequestSchema },
  { title: 'UpdateVoiceChannelRequest' },
)

export const UpdateVoiceTemplateRequestSchema = t.Object(
  { VoiceTemplateRequest: VoiceTemplateRequestSchema },
  { title: 'UpdateVoiceTemplateRequest' },
)

export const VerifyOTPMessageRequestParametersSchema = t.Object(
  {
    DestinationIdentity: t.Intersect([StringSchema, t.Unknown()]),
    Otp: t.Intersect([StringSchema, t.Unknown()]),
    ReferenceId: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'Verify OTP message request.' },
)

export const VerifyOTPMessageRequestSchema = t.Object(
  { VerifyOTPMessageRequestParameters: VerifyOTPMessageRequestParametersSchema },
  { title: 'VerifyOTPMessageRequest' },
)

export const DayOfWeekSchema = t.UnionEnum(
  ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'],
  { default: undefined },
)
