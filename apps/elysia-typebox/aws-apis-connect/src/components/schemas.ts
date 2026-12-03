import { t } from 'elysia'

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const ResourceConflictExceptionSchema = t.Unknown()

export const InternalServiceExceptionSchema = t.Unknown()

export const InvalidRequestExceptionSchema = t.Unknown()

export const InvalidParameterExceptionSchema = t.Unknown()

export const ServiceQuotaExceededExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const BotNameSchema = t.String({ maxLength: 50 })

export const LexRegionSchema = t.String({ maxLength: 60 })

export const AliasArnSchema = t.String({ minLength: 1, maxLength: 100 })

export const LimitExceededExceptionSchema = t.Unknown()

export const AssociateDefaultVocabularyResponseSchema = t.Object({})

export const AccessDeniedExceptionSchema = t.Unknown()

export const AssociationIdSchema = t.String({ minLength: 1, maxLength: 100 })

export const AssociateInstanceStorageConfigResponseSchema = t.Object({
  AssociationId: t.Optional(t.Intersect([AssociationIdSchema, t.Unknown()])),
})

export const StorageTypeSchema = t.UnionEnum(
  ['S3', 'KINESIS_VIDEO_STREAM', 'KINESIS_STREAM', 'KINESIS_FIREHOSE'],
  { default: undefined },
)

export const BucketNameSchema = t.String({ minLength: 1, maxLength: 128 })

export const PrefixSchema = t.String({ minLength: 1, maxLength: 128 })

export const EncryptionTypeSchema = t.Literal('KMS')

export const KeyIdSchema = t.String({ minLength: 1, maxLength: 128 })

export const EncryptionConfigSchema = t.Object(
  {
    EncryptionType: t.Intersect([EncryptionTypeSchema, t.Unknown()]),
    KeyId: t.Intersect([KeyIdSchema, t.Unknown()]),
  },
  { description: 'The encryption configuration.' },
)

export const S3ConfigSchema = t.Object(
  {
    BucketName: t.Intersect([BucketNameSchema, t.Unknown()]),
    BucketPrefix: t.Intersect([PrefixSchema, t.Unknown()]),
    EncryptionConfig: t.Optional(t.Intersect([EncryptionConfigSchema, t.Unknown()])),
  },
  { description: 'Information about the Amazon Simple Storage Service (Amazon S3) storage type.' },
)

export const HoursSchema = t.Integer({ minimum: 0, maximum: 87600 })

export const KinesisVideoStreamConfigSchema = t.Object(
  {
    Prefix: t.Intersect([PrefixSchema, t.Unknown()]),
    RetentionPeriodHours: t.Intersect([HoursSchema, t.Unknown()]),
    EncryptionConfig: t.Intersect([EncryptionConfigSchema, t.Unknown()]),
  },
  { description: 'Configuration information of a Kinesis video stream.' },
)

export const ARNSchema = t.String()

export const KinesisStreamConfigSchema = t.Object(
  { StreamArn: t.Intersect([ARNSchema, t.Unknown()]) },
  { description: 'Configuration information of a Kinesis data stream.' },
)

export const KinesisFirehoseConfigSchema = t.Object(
  { FirehoseArn: t.Intersect([ARNSchema, t.Unknown()]) },
  { description: 'Configuration information of a Kinesis Data Firehose delivery stream.' },
)

export const QuickConnectIdSchema = t.String()

export const QueueIdSchema = t.String()

export const ChannelSchema = t.UnionEnum(['VOICE', 'CHAT', 'TASK'], { default: undefined })

export const RoutingProfileQueueReferenceSchema = t.Object(
  {
    QueueId: t.Intersect([QueueIdSchema, t.Unknown()]),
    Channel: t.Intersect([ChannelSchema, t.Unknown()]),
  },
  { description: 'Contains the channel and queue identifier for a routing profile.' },
)

export const PrioritySchema = t.Integer({ minimum: 1, maximum: 99 })

export const DelaySchema = t.Integer({ minimum: 0, maximum: 9999 })

export const RoutingProfileQueueConfigSchema = t.Object(
  {
    QueueReference: t.Intersect([RoutingProfileQueueReferenceSchema, t.Unknown()]),
    Priority: t.Intersect([PrioritySchema, t.Unknown()]),
    Delay: t.Intersect([DelaySchema, t.Unknown()]),
  },
  {
    description:
      'Contains information about the queue and channel for which priority and delay can be set.',
  },
)

export const AssociateSecurityKeyResponseSchema = t.Object({
  AssociationId: t.Optional(t.Intersect([AssociationIdSchema, t.Unknown()])),
})

export const PhoneNumberIdSchema = t.String()

export const ClaimPhoneNumberResponseSchema = t.Object({
  PhoneNumberId: t.Optional(t.Intersect([PhoneNumberIdSchema, t.Unknown()])),
  PhoneNumberArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
})

export const TagValueSchema = t.String({ maxLength: 256 })

export const IdempotencyExceptionSchema = t.Unknown()

export const AgentStatusIdSchema = t.String()

export const CreateAgentStatusResponseSchema = t.Object({
  AgentStatusARN: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
  AgentStatusId: t.Optional(t.Intersect([AgentStatusIdSchema, t.Unknown()])),
})

export const DuplicateResourceExceptionSchema = t.Unknown()

export const ContactFlowIdSchema = t.String({ maxLength: 500 })

export const CreateContactFlowResponseSchema = t.Object({
  ContactFlowId: t.Optional(t.Intersect([ContactFlowIdSchema, t.Unknown()])),
  ContactFlowArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
})

export const InvalidContactFlowExceptionSchema = t.Unknown()

export const ContactFlowModuleIdSchema = t.String({ minLength: 1, maxLength: 256 })

export const CreateContactFlowModuleResponseSchema = t.Object({
  Id: t.Optional(t.Intersect([ContactFlowModuleIdSchema, t.Unknown()])),
  Arn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
})

export const InvalidContactFlowModuleExceptionSchema = t.Unknown()

export const HoursOfOperationIdSchema = t.String()

export const CreateHoursOfOperationResponseSchema = t.Object({
  HoursOfOperationId: t.Optional(t.Intersect([HoursOfOperationIdSchema, t.Unknown()])),
  HoursOfOperationArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
})

export const HoursOfOperationDaysSchema = t.UnionEnum(
  ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'],
  { default: undefined },
)

export const Hours24FormatSchema = t.Integer({ minimum: 0, maximum: 23 })

export const MinutesLimit60Schema = t.Integer({ minimum: 0, maximum: 59 })

export const HoursOfOperationTimeSliceSchema = t.Object(
  {
    Hours: t.Intersect([Hours24FormatSchema, t.Unknown()]),
    Minutes: t.Intersect([MinutesLimit60Schema, t.Unknown()]),
  },
  { description: 'The start time or end time for an hours of operation.' },
)

export const HoursOfOperationConfigSchema = t.Object(
  {
    Day: t.Intersect([HoursOfOperationDaysSchema, t.Unknown()]),
    StartTime: t.Intersect([HoursOfOperationTimeSliceSchema, t.Unknown()]),
    EndTime: t.Intersect([HoursOfOperationTimeSliceSchema, t.Unknown()]),
  },
  { description: 'Contains information about the hours of operation.' },
)

export const InstanceIdSchema = t.String({ minLength: 1, maxLength: 100 })

export const CreateInstanceResponseSchema = t.Object({
  Id: t.Optional(t.Intersect([InstanceIdSchema, t.Unknown()])),
  Arn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
})

export const IntegrationAssociationIdSchema = t.String({ minLength: 1, maxLength: 200 })

export const CreateIntegrationAssociationResponseSchema = t.Object({
  IntegrationAssociationId: t.Optional(t.Intersect([IntegrationAssociationIdSchema, t.Unknown()])),
  IntegrationAssociationArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
})

export const ParticipantTokenSchema = t.String({ minLength: 1, maxLength: 1000 })

export const ISO8601DatetimeSchema = t.String()

export const ParticipantTokenCredentialsSchema = t.Object(
  {
    ParticipantToken: t.Optional(t.Intersect([ParticipantTokenSchema, t.Unknown()])),
    Expiry: t.Optional(t.Intersect([ISO8601DatetimeSchema, t.Unknown()])),
  },
  { description: 'The credentials used by the participant.' },
)

export const ParticipantIdSchema = t.String({ minLength: 1, maxLength: 256 })

export const CreateParticipantResponseSchema = t.Object({
  ParticipantCredentials: t.Optional(t.Intersect([ParticipantTokenCredentialsSchema, t.Unknown()])),
  ParticipantId: t.Optional(t.Intersect([ParticipantIdSchema, t.Unknown()])),
})

export const ParticipantRoleSchema = t.UnionEnum(['AGENT', 'CUSTOMER', 'SYSTEM', 'CUSTOM_BOT'], {
  default: undefined,
})

export const DisplayNameSchema = t.String({ minLength: 1, maxLength: 256 })

export const CreateQueueResponseSchema = t.Object({
  QueueArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
  QueueId: t.Optional(t.Intersect([QueueIdSchema, t.Unknown()])),
})

export const OutboundCallerIdNameSchema = t.String({ minLength: 1, maxLength: 255 })

export const CreateQuickConnectResponseSchema = t.Object({
  QuickConnectARN: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
  QuickConnectId: t.Optional(t.Intersect([QuickConnectIdSchema, t.Unknown()])),
})

export const QuickConnectTypeSchema = t.UnionEnum(['USER', 'QUEUE', 'PHONE_NUMBER'], {
  default: undefined,
})

export const UserIdSchema = t.String()

export const UserQuickConnectConfigSchema = t.Object(
  {
    UserId: t.Intersect([UserIdSchema, t.Unknown()]),
    ContactFlowId: t.Intersect([ContactFlowIdSchema, t.Unknown()]),
  },
  {
    description:
      'Contains information about the quick connect configuration settings for a user. The contact flow must be of type Transfer to Agent.',
  },
)

export const QueueQuickConnectConfigSchema = t.Object(
  {
    QueueId: t.Intersect([QueueIdSchema, t.Unknown()]),
    ContactFlowId: t.Intersect([ContactFlowIdSchema, t.Unknown()]),
  },
  {
    description:
      'Contains information about a queue for a quick connect. The flow must be of type Transfer to Queue.',
  },
)

export const PhoneNumberSchema = t.String({ pattern: '\\\\+[1-9]\\\\d{1,14}$' })

export const PhoneNumberQuickConnectConfigSchema = t.Object(
  { PhoneNumber: t.Intersect([PhoneNumberSchema, t.Unknown()]) },
  { description: 'Contains information about a phone number for a quick connect.' },
)

export const RoutingProfileIdSchema = t.String()

export const CreateRoutingProfileResponseSchema = t.Object({
  RoutingProfileArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
  RoutingProfileId: t.Optional(t.Intersect([RoutingProfileIdSchema, t.Unknown()])),
})

export const ConcurrencySchema = t.Integer({ minimum: 1, maximum: 10 })

export const BehaviorTypeSchema = t.UnionEnum(['ROUTE_CURRENT_CHANNEL_ONLY', 'ROUTE_ANY_CHANNEL'], {
  default: undefined,
})

export const CrossChannelBehaviorSchema = t.Object(
  { BehaviorType: t.Intersect([BehaviorTypeSchema, t.Unknown()]) },
  {
    description:
      'Defines the cross-channel routing behavior that allows an agent working on a contact in one channel to be offered a contact from a different channel.',
  },
)

export const MediaConcurrencySchema = t.Object(
  {
    Channel: t.Intersect([ChannelSchema, t.Unknown()]),
    Concurrency: t.Intersect([ConcurrencySchema, t.Unknown()]),
    CrossChannelBehavior: t.Optional(t.Intersect([CrossChannelBehaviorSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about which channels are supported, and how many contacts an agent can have on a channel simultaneously.',
  },
)

export const RuleIdSchema = t.String({ minLength: 1, maxLength: 256 })

export const CreateRuleResponseSchema = t.Object({
  RuleArn: t.Intersect([ARNSchema, t.Unknown()]),
  RuleId: t.Intersect([RuleIdSchema, t.Unknown()]),
})

export const EventSourceNameSchema = t.UnionEnum(
  [
    'OnPostCallAnalysisAvailable',
    'OnRealTimeCallAnalysisAvailable',
    'OnPostChatAnalysisAvailable',
    'OnZendeskTicketCreate',
    'OnZendeskTicketStatusUpdate',
    'OnSalesforceCaseCreate',
  ],
  { default: undefined },
)

export const ActionTypeSchema = t.UnionEnum(
  ['CREATE_TASK', 'ASSIGN_CONTACT_CATEGORY', 'GENERATE_EVENTBRIDGE_EVENT', 'SEND_NOTIFICATION'],
  { default: undefined },
)

export const TaskNameExpressionSchema = t.String({ minLength: 1, maxLength: 512 })

export const TaskDescriptionExpressionSchema = t.String({ minLength: 0, maxLength: 4096 })

export const ReferenceValueSchema = t.String({ minLength: 0, maxLength: 4096 })

export const ReferenceTypeSchema = t.UnionEnum(
  ['URL', 'ATTACHMENT', 'NUMBER', 'STRING', 'DATE', 'EMAIL'],
  { default: undefined },
)

export const ReferenceSchema = t.Object(
  {
    Value: t.Intersect([ReferenceValueSchema, t.Unknown()]),
    Type: t.Intersect([ReferenceTypeSchema, t.Unknown()]),
  },
  {
    description:
      'Well-formed data on a contact, used by agents to complete a contact request. You can have up to 4,096 UTF-8 bytes across all references for a contact.',
  },
)

export const ContactReferencesSchema = t.Record(t.String(), ReferenceSchema)

export const TaskActionDefinitionSchema = t.Object(
  {
    Name: t.Intersect([TaskNameExpressionSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([TaskDescriptionExpressionSchema, t.Unknown()])),
    ContactFlowId: t.Intersect([ContactFlowIdSchema, t.Unknown()]),
    References: t.Optional(t.Intersect([ContactReferencesSchema, t.Unknown()])),
  },
  { description: 'Information about the task action.' },
)

export const EventBridgeActionNameSchema = t.String({ minLength: 1, maxLength: 100 })

export const EventBridgeActionDefinitionSchema = t.Object(
  { Name: t.Intersect([EventBridgeActionNameSchema, t.Unknown()]) },
  { description: 'The EventBridge action definition.' },
)

export const AssignContactCategoryActionDefinitionSchema = t.Object(
  {},
  {
    description:
      '<p>This action must be set if <code>TriggerEventSource</code> is one of the following values: <code>OnPostCallAnalysisAvailable</code> | <code>OnRealTimeCallAnalysisAvailable</code> | <code>OnPostChatAnalysisAvailable</code>. Contact is categorized using the rule name.</p> <p> <code>RuleName</code> is used as <code>ContactCategory</code>.</p>',
  },
)

export const NotificationDeliveryTypeSchema = t.Literal('EMAIL')

export const SubjectSchema = t.String({ minLength: 1, maxLength: 200 })

export const ContentSchema = t.String({ minLength: 1, maxLength: 1024 })

export const NotificationContentTypeSchema = t.Literal('PLAIN_TEXT')

export const StringSchema = t.String()

export const UserTagMapSchema = t.Record(t.String(), StringSchema)

export const UserIdListSchema = t.Array(UserIdSchema)

export const NotificationRecipientTypeSchema = t.Object(
  {
    UserTags: t.Optional(t.Intersect([UserTagMapSchema, t.Unknown()])),
    UserIds: t.Optional(t.Intersect([UserIdListSchema, t.Unknown()])),
  },
  { description: 'The type of notification recipient.' },
)

export const SendNotificationActionDefinitionSchema = t.Object(
  {
    DeliveryMethod: t.Intersect([NotificationDeliveryTypeSchema, t.Unknown()]),
    Subject: t.Optional(t.Intersect([SubjectSchema, t.Unknown()])),
    Content: t.Intersect([ContentSchema, t.Unknown()]),
    ContentType: t.Intersect([NotificationContentTypeSchema, t.Unknown()]),
    Recipient: t.Intersect([NotificationRecipientTypeSchema, t.Unknown()]),
  },
  { description: 'Information about the send notification action.' },
)

export const RuleActionSchema = t.Object(
  {
    ActionType: t.Intersect([ActionTypeSchema, t.Unknown()]),
    TaskAction: t.Optional(t.Intersect([TaskActionDefinitionSchema, t.Unknown()])),
    EventBridgeAction: t.Optional(t.Intersect([EventBridgeActionDefinitionSchema, t.Unknown()])),
    AssignContactCategoryAction: t.Optional(
      t.Intersect([AssignContactCategoryActionDefinitionSchema, t.Unknown()]),
    ),
    SendNotificationAction: t.Optional(
      t.Intersect([SendNotificationActionDefinitionSchema, t.Unknown()]),
    ),
  },
  { description: 'Information about the action to be performed when a rule is triggered.' },
)

export const SecurityProfileIdSchema = t.String()

export const CreateSecurityProfileResponseSchema = t.Object({
  SecurityProfileId: t.Optional(t.Intersect([SecurityProfileIdSchema, t.Unknown()])),
  SecurityProfileArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
})

export const SecurityProfilePermissionSchema = t.String({ minLength: 1, maxLength: 128 })

export const SecurityProfilePolicyValueSchema = t.String({ maxLength: 256 })

export const TagRestrictedResourceNameSchema = t.String({ minLength: 1, maxLength: 128 })

export const TaskTemplateIdSchema = t.String({ minLength: 1, maxLength: 500 })

export const TaskTemplateArnSchema = t.String({ minLength: 1, maxLength: 500 })

export const CreateTaskTemplateResponseSchema = t.Object({
  Id: t.Intersect([TaskTemplateIdSchema, t.Unknown()]),
  Arn: t.Intersect([TaskTemplateArnSchema, t.Unknown()]),
})

export const TaskTemplateFieldNameSchema = t.String({ minLength: 1, maxLength: 100 })

export const TaskTemplateFieldIdentifierSchema = t.Object(
  { Name: t.Optional(t.Intersect([TaskTemplateFieldNameSchema, t.Unknown()])) },
  { description: 'The identifier of the task template field.' },
)

export const RequiredFieldInfoSchema = t.Object(
  { Id: t.Optional(t.Intersect([TaskTemplateFieldIdentifierSchema, t.Unknown()])) },
  { description: 'Information about a required field.' },
)

export const RequiredTaskTemplateFieldsSchema = t.Array(RequiredFieldInfoSchema)

export const ReadOnlyFieldInfoSchema = t.Object(
  { Id: t.Optional(t.Intersect([TaskTemplateFieldIdentifierSchema, t.Unknown()])) },
  { description: 'Indicates a field that is read-only to an agent.' },
)

export const ReadOnlyTaskTemplateFieldsSchema = t.Array(ReadOnlyFieldInfoSchema)

export const InvisibleFieldInfoSchema = t.Object(
  { Id: t.Optional(t.Intersect([TaskTemplateFieldIdentifierSchema, t.Unknown()])) },
  { description: 'A field that is invisible to an agent.' },
)

export const InvisibleTaskTemplateFieldsSchema = t.Array(InvisibleFieldInfoSchema)

export const TaskTemplateFieldValueSchema = t.String({ minLength: 0, maxLength: 4096 })

export const TaskTemplateDefaultFieldValueSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([TaskTemplateFieldIdentifierSchema, t.Unknown()])),
    DefaultValue: t.Optional(t.Intersect([TaskTemplateFieldValueSchema, t.Unknown()])),
  },
  { description: 'Describes a default field and its corresponding value.' },
)

export const TaskTemplateDefaultFieldValueListSchema = t.Array(TaskTemplateDefaultFieldValueSchema)

export const TaskTemplateFieldDescriptionSchema = t.String({ minLength: 1, maxLength: 255 })

export const TaskTemplateFieldTypeSchema = t.UnionEnum(
  [
    'NAME',
    'DESCRIPTION',
    'SCHEDULED_TIME',
    'QUICK_CONNECT',
    'URL',
    'NUMBER',
    'TEXT',
    'TEXT_AREA',
    'DATE_TIME',
    'BOOLEAN',
    'SINGLE_SELECT',
    'EMAIL',
  ],
  { default: undefined },
)

export const TaskTemplateSingleSelectOptionSchema = t.String({ minLength: 1, maxLength: 100 })

export const SingleSelectOptionsSchema = t.Array(TaskTemplateSingleSelectOptionSchema)

export const TaskTemplateFieldSchema = t.Object(
  {
    Id: t.Intersect([TaskTemplateFieldIdentifierSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([TaskTemplateFieldDescriptionSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([TaskTemplateFieldTypeSchema, t.Unknown()])),
    SingleSelectOptions: t.Optional(t.Intersect([SingleSelectOptionsSchema, t.Unknown()])),
  },
  { description: 'Describes a single task template field.' },
)

export const PropertyValidationExceptionSchema = t.Unknown()

export const TrafficDistributionGroupIdSchema = t.String({
  pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
})

export const TrafficDistributionGroupArnSchema = t.String({
  pattern:
    '^arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z]+-[0-9]{1}:[0-9]{1,20}:traffic-distribution-group/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
})

export const CreateTrafficDistributionGroupResponseSchema = t.Object({
  Id: t.Optional(t.Intersect([TrafficDistributionGroupIdSchema, t.Unknown()])),
  Arn: t.Optional(t.Intersect([TrafficDistributionGroupArnSchema, t.Unknown()])),
})

export const ResourceNotReadyExceptionSchema = t.Unknown()

export const UseCaseIdSchema = t.String({ minLength: 1, maxLength: 200 })

export const CreateUseCaseResponseSchema = t.Object({
  UseCaseId: t.Optional(t.Intersect([UseCaseIdSchema, t.Unknown()])),
  UseCaseArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
})

export const CreateUserResponseSchema = t.Object({
  UserId: t.Optional(t.Intersect([UserIdSchema, t.Unknown()])),
  UserArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
})

export const AgentFirstNameSchema = t.String({ minLength: 1, maxLength: 100 })

export const AgentLastNameSchema = t.String({ minLength: 1, maxLength: 100 })

export const EmailSchema = t.String()

export const PhoneTypeSchema = t.UnionEnum(['SOFT_PHONE', 'DESK_PHONE'], { default: undefined })

export const AutoAcceptSchema = t.Boolean()

export const AfterContactWorkTimeLimitSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const HierarchyGroupIdSchema = t.String()

export const CreateUserHierarchyGroupResponseSchema = t.Object({
  HierarchyGroupId: t.Optional(t.Intersect([HierarchyGroupIdSchema, t.Unknown()])),
  HierarchyGroupArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
})

export const VocabularyIdSchema = t.String({ minLength: 1, maxLength: 500 })

export const VocabularyStateSchema = t.UnionEnum(
  ['CREATION_IN_PROGRESS', 'ACTIVE', 'CREATION_FAILED', 'DELETE_IN_PROGRESS'],
  { default: undefined },
)

export const CreateVocabularyResponseSchema = t.Object({
  VocabularyArn: t.Intersect([ARNSchema, t.Unknown()]),
  VocabularyId: t.Intersect([VocabularyIdSchema, t.Unknown()]),
  State: t.Intersect([VocabularyStateSchema, t.Unknown()]),
})

export const DeleteContactFlowResponseSchema = t.Object({})

export const DeleteContactFlowModuleResponseSchema = t.Object({})

export const ResourceInUseExceptionSchema = t.Unknown()

export const DeleteTaskTemplateResponseSchema = t.Object({})

export const DeleteTrafficDistributionGroupResponseSchema = t.Object({})

export const DeleteVocabularyResponseSchema = t.Object({
  VocabularyArn: t.Intersect([ARNSchema, t.Unknown()]),
  VocabularyId: t.Intersect([VocabularyIdSchema, t.Unknown()]),
  State: t.Intersect([VocabularyStateSchema, t.Unknown()]),
})

export const AgentStatusNameSchema = t.String({ minLength: 1, maxLength: 127 })

export const AgentStatusDescriptionSchema = t.String({ minLength: 1, maxLength: 250 })

export const AgentStatusTypeSchema = t.UnionEnum(['ROUTABLE', 'CUSTOM', 'OFFLINE'], {
  default: undefined,
})

export const AgentStatusOrderNumberSchema = t.Integer({ minimum: 1, maximum: 50 })

export const AgentStatusStateSchema = t.UnionEnum(['ENABLED', 'DISABLED'], { default: undefined })

export const TagMapSchema = t.Record(t.String(), TagValueSchema, {
  minProperties: 1,
  maxProperties: 50,
})

export const AgentStatusSchema = t.Object(
  {
    AgentStatusARN: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    AgentStatusId: t.Optional(t.Intersect([AgentStatusIdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([AgentStatusNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([AgentStatusDescriptionSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([AgentStatusTypeSchema, t.Unknown()])),
    DisplayOrder: t.Optional(t.Intersect([AgentStatusOrderNumberSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([AgentStatusStateSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { description: 'Contains information about an agent status.' },
)

export const DescribeAgentStatusResponseSchema = t.Object({
  AgentStatus: t.Optional(t.Intersect([AgentStatusSchema, t.Unknown()])),
})

export const ContactIdSchema = t.String({ minLength: 1, maxLength: 256 })

export const ContactInitiationMethodSchema = t.UnionEnum(
  ['INBOUND', 'OUTBOUND', 'TRANSFER', 'QUEUE_TRANSFER', 'CALLBACK', 'API', 'DISCONNECT', 'MONITOR'],
  { default: undefined },
)

export const NameSchema = t.String({ minLength: 0, maxLength: 512 })

export const DescriptionSchema = t.String({ minLength: 0, maxLength: 4096 })

export const Timestamp2Schema = t.Date()

export const QueueInfoSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([QueueIdSchema, t.Unknown()])),
    EnqueueTimestamp: t.Optional(t.Intersect([Timestamp2Schema, t.Unknown()])),
  },
  { description: 'If this contact was queued, this contains information about the queue. ' },
)

export const AgentResourceIdSchema = t.String({ minLength: 1, maxLength: 256 })

export const AgentInfoSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([AgentResourceIdSchema, t.Unknown()])),
    ConnectedToAgentTimestamp: t.Optional(t.Intersect([Timestamp2Schema, t.Unknown()])),
  },
  { description: 'Information about the agent who accepted the contact.' },
)

export const WisdomInfoSchema = t.Object(
  { SessionArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])) },
  { description: 'Information about Amazon Connect Wisdom.' },
)

export const ContactSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([ContactIdSchema, t.Unknown()])),
    InitialContactId: t.Optional(t.Intersect([ContactIdSchema, t.Unknown()])),
    PreviousContactId: t.Optional(t.Intersect([ContactIdSchema, t.Unknown()])),
    InitiationMethod: t.Optional(t.Intersect([ContactInitiationMethodSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    Channel: t.Optional(t.Intersect([ChannelSchema, t.Unknown()])),
    QueueInfo: t.Optional(t.Intersect([QueueInfoSchema, t.Unknown()])),
    AgentInfo: t.Optional(t.Intersect([AgentInfoSchema, t.Unknown()])),
    InitiationTimestamp: t.Optional(t.Intersect([Timestamp2Schema, t.Unknown()])),
    DisconnectTimestamp: t.Optional(t.Intersect([Timestamp2Schema, t.Unknown()])),
    LastUpdateTimestamp: t.Optional(t.Intersect([Timestamp2Schema, t.Unknown()])),
    ScheduledTimestamp: t.Optional(t.Intersect([Timestamp2Schema, t.Unknown()])),
    RelatedContactId: t.Optional(t.Intersect([ContactIdSchema, t.Unknown()])),
    WisdomInfo: t.Optional(t.Intersect([WisdomInfoSchema, t.Unknown()])),
  },
  { description: 'Contains information about a contact.' },
)

export const DescribeContactResponseSchema = t.Object({
  Contact: t.Optional(t.Intersect([ContactSchema, t.Unknown()])),
})

export const ContactFlowNameSchema = t.String({ minLength: 1 })

export const ContactFlowTypeSchema = t.UnionEnum(
  [
    'CONTACT_FLOW',
    'CUSTOMER_QUEUE',
    'CUSTOMER_HOLD',
    'CUSTOMER_WHISPER',
    'AGENT_HOLD',
    'AGENT_WHISPER',
    'OUTBOUND_WHISPER',
    'AGENT_TRANSFER',
    'QUEUE_TRANSFER',
  ],
  { default: undefined },
)

export const ContactFlowStateSchema = t.UnionEnum(['ACTIVE', 'ARCHIVED'], { default: undefined })

export const ContactFlowDescriptionSchema = t.String()

export const ContactFlowContentSchema = t.String()

export const ContactFlowSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([ContactFlowIdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([ContactFlowNameSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([ContactFlowTypeSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([ContactFlowStateSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([ContactFlowDescriptionSchema, t.Unknown()])),
    Content: t.Optional(t.Intersect([ContactFlowContentSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { description: 'Contains information about a flow.' },
)

export const DescribeContactFlowResponseSchema = t.Object({
  ContactFlow: t.Optional(t.Intersect([ContactFlowSchema, t.Unknown()])),
})

export const ContactFlowNotPublishedExceptionSchema = t.Unknown()

export const ContactFlowModuleNameSchema = t.String({
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 127,
})

export const ContactFlowModuleContentSchema = t.String({ minLength: 1, maxLength: 256000 })

export const ContactFlowModuleDescriptionSchema = t.String({
  pattern: '.*\\S.*',
  minLength: 0,
  maxLength: 500,
})

export const ContactFlowModuleStateSchema = t.UnionEnum(['ACTIVE', 'ARCHIVED'], {
  default: undefined,
})

export const ContactFlowModuleStatusSchema = t.UnionEnum(['PUBLISHED', 'SAVED'], {
  default: undefined,
})

export const ContactFlowModuleSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([ContactFlowModuleIdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([ContactFlowModuleNameSchema, t.Unknown()])),
    Content: t.Optional(t.Intersect([ContactFlowModuleContentSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([ContactFlowModuleDescriptionSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([ContactFlowModuleStateSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ContactFlowModuleStatusSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { description: 'Contains information about a flow module.' },
)

export const DescribeContactFlowModuleResponseSchema = t.Object({
  ContactFlowModule: t.Optional(t.Intersect([ContactFlowModuleSchema, t.Unknown()])),
})

export const CommonNameLength127Schema = t.String({ minLength: 1, maxLength: 127 })

export const HoursOfOperationDescriptionSchema = t.String({ minLength: 1, maxLength: 250 })

export const TimeZoneSchema = t.String()

export const HoursOfOperationConfigListSchema = t.Array(HoursOfOperationConfigSchema, {
  minItems: 0,
  maxItems: 100,
})

export const HoursOfOperationSchema = t.Object(
  {
    HoursOfOperationId: t.Optional(t.Intersect([HoursOfOperationIdSchema, t.Unknown()])),
    HoursOfOperationArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([CommonNameLength127Schema, t.Unknown()])),
    Description: t.Optional(t.Intersect([HoursOfOperationDescriptionSchema, t.Unknown()])),
    TimeZone: t.Optional(t.Intersect([TimeZoneSchema, t.Unknown()])),
    Config: t.Optional(t.Intersect([HoursOfOperationConfigListSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { description: 'Information about of the hours of operation.' },
)

export const DescribeHoursOfOperationResponseSchema = t.Object({
  HoursOfOperation: t.Optional(t.Intersect([HoursOfOperationSchema, t.Unknown()])),
})

export const DirectoryTypeSchema = t.UnionEnum(['SAML', 'CONNECT_MANAGED', 'EXISTING_DIRECTORY'], {
  default: undefined,
})

export const DirectoryAliasSchema = t.String({
  pattern: '^(?!d-)([\\da-zA-Z]+)([-]*[\\da-zA-Z])*$',
  minLength: 1,
  maxLength: 45,
})

export const TimestampSchema = t.Date()

export const InstanceStatusSchema = t.UnionEnum(
  ['CREATION_IN_PROGRESS', 'ACTIVE', 'CREATION_FAILED'],
  { default: undefined },
)

export const InstanceStatusReasonSchema = t.Object(
  { Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Relevant details why the instance was not successfully created.' },
)

export const InboundCallsEnabledSchema = t.Boolean()

export const OutboundCallsEnabledSchema = t.Boolean()

export const InstanceSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([InstanceIdSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    IdentityManagementType: t.Optional(t.Intersect([DirectoryTypeSchema, t.Unknown()])),
    InstanceAlias: t.Optional(t.Intersect([DirectoryAliasSchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ServiceRole: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    InstanceStatus: t.Optional(t.Intersect([InstanceStatusSchema, t.Unknown()])),
    StatusReason: t.Optional(t.Intersect([InstanceStatusReasonSchema, t.Unknown()])),
    InboundCallsEnabled: t.Optional(t.Intersect([InboundCallsEnabledSchema, t.Unknown()])),
    OutboundCallsEnabled: t.Optional(t.Intersect([OutboundCallsEnabledSchema, t.Unknown()])),
  },
  { description: 'The Amazon Connect instance.' },
)

export const DescribeInstanceResponseSchema = t.Object({
  Instance: t.Optional(t.Intersect([InstanceSchema, t.Unknown()])),
})

export const InstanceAttributeTypeSchema = t.UnionEnum(
  [
    'INBOUND_CALLS',
    'OUTBOUND_CALLS',
    'CONTACTFLOW_LOGS',
    'CONTACT_LENS',
    'AUTO_RESOLVE_BEST_VOICES',
    'USE_CUSTOM_TTS_VOICES',
    'EARLY_MEDIA',
    'MULTI_PARTY_CONFERENCE',
    'HIGH_VOLUME_OUTBOUND',
    'ENHANCED_CONTACT_MONITORING',
  ],
  { default: undefined },
)

export const InstanceAttributeValueSchema = t.String({ minLength: 1, maxLength: 100 })

export const AttributeSchema = t.Object(
  {
    AttributeType: t.Optional(t.Intersect([InstanceAttributeTypeSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([InstanceAttributeValueSchema, t.Unknown()])),
  },
  { description: 'A toggle for an individual feature at the instance level.' },
)

export const DescribeInstanceAttributeResponseSchema = t.Object({
  Attribute: t.Optional(t.Intersect([AttributeSchema, t.Unknown()])),
})

export const InstanceStorageConfigSchema = t.Object(
  {
    AssociationId: t.Optional(t.Intersect([AssociationIdSchema, t.Unknown()])),
    StorageType: t.Intersect([StorageTypeSchema, t.Unknown()]),
    S3Config: t.Optional(t.Intersect([S3ConfigSchema, t.Unknown()])),
    KinesisVideoStreamConfig: t.Optional(
      t.Intersect([KinesisVideoStreamConfigSchema, t.Unknown()]),
    ),
    KinesisStreamConfig: t.Optional(t.Intersect([KinesisStreamConfigSchema, t.Unknown()])),
    KinesisFirehoseConfig: t.Optional(t.Intersect([KinesisFirehoseConfigSchema, t.Unknown()])),
  },
  { description: 'The storage configuration for the instance.' },
)

export const DescribeInstanceStorageConfigResponseSchema = t.Object({
  StorageConfig: t.Optional(t.Intersect([InstanceStorageConfigSchema, t.Unknown()])),
})

export const PhoneNumberCountryCodeSchema = t.UnionEnum(
  [
    'AF',
    'AL',
    'DZ',
    'AS',
    'AD',
    'AO',
    'AI',
    'AQ',
    'AG',
    'AR',
    'AM',
    'AW',
    'AU',
    'AT',
    'AZ',
    'BS',
    'BH',
    'BD',
    'BB',
    'BY',
    'BE',
    'BZ',
    'BJ',
    'BM',
    'BT',
    'BO',
    'BA',
    'BW',
    'BR',
    'IO',
    'VG',
    'BN',
    'BG',
    'BF',
    'BI',
    'KH',
    'CM',
    'CA',
    'CV',
    'KY',
    'CF',
    'TD',
    'CL',
    'CN',
    'CX',
    'CC',
    'CO',
    'KM',
    'CK',
    'CR',
    'HR',
    'CU',
    'CW',
    'CY',
    'CZ',
    'CD',
    'DK',
    'DJ',
    'DM',
    'DO',
    'TL',
    'EC',
    'EG',
    'SV',
    'GQ',
    'ER',
    'EE',
    'ET',
    'FK',
    'FO',
    'FJ',
    'FI',
    'FR',
    'PF',
    'GA',
    'GM',
    'GE',
    'DE',
    'GH',
    'GI',
    'GR',
    'GL',
    'GD',
    'GU',
    'GT',
    'GG',
    'GN',
    'GW',
    'GY',
    'HT',
    'HN',
    'HK',
    'HU',
    'IS',
    'IN',
    'ID',
    'IR',
    'IQ',
    'IE',
    'IM',
    'IL',
    'IT',
    'CI',
    'JM',
    'JP',
    'JE',
    'JO',
    'KZ',
    'KE',
    'KI',
    'KW',
    'KG',
    'LA',
    'LV',
    'LB',
    'LS',
    'LR',
    'LY',
    'LI',
    'LT',
    'LU',
    'MO',
    'MK',
    'MG',
    'MW',
    'MY',
    'MV',
    'ML',
    'MT',
    'MH',
    'MR',
    'MU',
    'YT',
    'MX',
    'FM',
    'MD',
    'MC',
    'MN',
    'ME',
    'MS',
    'MA',
    'MZ',
    'MM',
    'NA',
    'NR',
    'NP',
    'NL',
    'AN',
    'NC',
    'NZ',
    'NI',
    'NE',
    'NG',
    'NU',
    'KP',
    'MP',
    'NO',
    'OM',
    'PK',
    'PW',
    'PA',
    'PG',
    'PY',
    'PE',
    'PH',
    'PN',
    'PL',
    'PT',
    'PR',
    'QA',
    'CG',
    'RE',
    'RO',
    'RU',
    'RW',
    'BL',
    'SH',
    'KN',
    'LC',
    'MF',
    'PM',
    'VC',
    'WS',
    'SM',
    'ST',
    'SA',
    'SN',
    'RS',
    'SC',
    'SL',
    'SG',
    'SX',
    'SK',
    'SI',
    'SB',
    'SO',
    'ZA',
    'KR',
    'ES',
    'LK',
    'SD',
    'SR',
    'SJ',
    'SZ',
    'SE',
    'CH',
    'SY',
    'TW',
    'TJ',
    'TZ',
    'TH',
    'TG',
    'TK',
    'TO',
    'TT',
    'TN',
    'TR',
    'TM',
    'TC',
    'TV',
    'VI',
    'UG',
    'UA',
    'AE',
    'GB',
    'US',
    'UY',
    'UZ',
    'VU',
    'VA',
    'VE',
    'VN',
    'WF',
    'EH',
    'YE',
    'ZM',
    'ZW',
  ],
  { default: undefined },
)

export const PhoneNumberTypeSchema = t.UnionEnum(['TOLL_FREE', 'DID'], { default: undefined })

export const PhoneNumberDescriptionSchema = t.String({
  pattern: '^[\\W\\S_]*',
  minLength: 0,
  maxLength: 500,
})

export const PhoneNumberWorkflowStatusSchema = t.UnionEnum(['CLAIMED', 'IN_PROGRESS', 'FAILED'], {
  default: undefined,
})

export const PhoneNumberWorkflowMessageSchema = t.String({
  pattern: '^[\\W\\S_]*',
  minLength: 0,
  maxLength: 255,
})

export const PhoneNumberStatusSchema = t.Object(
  {
    Status: t.Optional(t.Intersect([PhoneNumberWorkflowStatusSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([PhoneNumberWorkflowMessageSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The status of the phone number.</p> <ul> <li> <p> <code>CLAIMED</code> means the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_ClaimedPhoneNumber.html">ClaimedPhoneNumber</a> or <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_UpdatePhoneNumber.html">UpdatePhoneNumber</a> operation succeeded.</p> </li> <li> <p> <code>IN_PROGRESS</code> means a <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_ClaimedPhoneNumber.html">ClaimedPhoneNumber</a> or <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_UpdatePhoneNumber.html">UpdatePhoneNumber</a> operation is still in progress and has not yet completed. You can call <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_DescribePhoneNumber.html">DescribePhoneNumber</a> at a later time to verify if the previous operation has completed.</p> </li> <li> <p> <code>FAILED</code> indicates that the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_ClaimedPhoneNumber.html">ClaimedPhoneNumber</a> or <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_UpdatePhoneNumber.html">UpdatePhoneNumber</a> operation has failed. It will include a message indicating the failure reason. A common reason for a failure may be that the <code>TargetArn</code> value you are claiming or updating a phone number to has reached its limit of total claimed numbers. If you received a <code>FAILED</code> status from a <code>ClaimPhoneNumber</code> API call, you have one day to retry claiming the phone number before the number is released back to the inventory for other customers to claim.</p> </li> </ul>',
  },
)

export const ClaimedPhoneNumberSummarySchema = t.Object(
  {
    PhoneNumberId: t.Optional(t.Intersect([PhoneNumberIdSchema, t.Unknown()])),
    PhoneNumberArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    PhoneNumber: t.Optional(t.Intersect([PhoneNumberSchema, t.Unknown()])),
    PhoneNumberCountryCode: t.Optional(t.Intersect([PhoneNumberCountryCodeSchema, t.Unknown()])),
    PhoneNumberType: t.Optional(t.Intersect([PhoneNumberTypeSchema, t.Unknown()])),
    PhoneNumberDescription: t.Optional(t.Intersect([PhoneNumberDescriptionSchema, t.Unknown()])),
    TargetArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    PhoneNumberStatus: t.Optional(t.Intersect([PhoneNumberStatusSchema, t.Unknown()])),
  },
  {
    description:
      'Information about a phone number that has been claimed to your Amazon Connect instance or traffic distribution group.',
  },
)

export const DescribePhoneNumberResponseSchema = t.Object({
  ClaimedPhoneNumberSummary: t.Optional(
    t.Intersect([ClaimedPhoneNumberSummarySchema, t.Unknown()]),
  ),
})

export const QueueDescriptionSchema = t.String({ minLength: 1, maxLength: 250 })

export const OutboundCallerConfigSchema = t.Object(
  {
    OutboundCallerIdName: t.Optional(t.Intersect([OutboundCallerIdNameSchema, t.Unknown()])),
    OutboundCallerIdNumberId: t.Optional(t.Intersect([PhoneNumberIdSchema, t.Unknown()])),
    OutboundFlowId: t.Optional(t.Intersect([ContactFlowIdSchema, t.Unknown()])),
  },
  { description: 'The outbound caller ID name, number, and outbound whisper flow.' },
)

export const QueueMaxContactsSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const QueueStatusSchema = t.UnionEnum(['ENABLED', 'DISABLED'], { default: undefined })

export const QueueSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([CommonNameLength127Schema, t.Unknown()])),
    QueueArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    QueueId: t.Optional(t.Intersect([QueueIdSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([QueueDescriptionSchema, t.Unknown()])),
    OutboundCallerConfig: t.Optional(t.Intersect([OutboundCallerConfigSchema, t.Unknown()])),
    HoursOfOperationId: t.Optional(t.Intersect([HoursOfOperationIdSchema, t.Unknown()])),
    MaxContacts: t.Optional(t.Intersect([QueueMaxContactsSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([QueueStatusSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { description: 'Contains information about a queue.' },
)

export const DescribeQueueResponseSchema = t.Object({
  Queue: t.Optional(t.Intersect([QueueSchema, t.Unknown()])),
})

export const QuickConnectNameSchema = t.String({ minLength: 1, maxLength: 127 })

export const QuickConnectDescriptionSchema = t.String({ minLength: 1, maxLength: 250 })

export const QuickConnectConfigSchema = t.Object(
  {
    QuickConnectType: t.Intersect([QuickConnectTypeSchema, t.Unknown()]),
    UserConfig: t.Optional(t.Intersect([UserQuickConnectConfigSchema, t.Unknown()])),
    QueueConfig: t.Optional(t.Intersect([QueueQuickConnectConfigSchema, t.Unknown()])),
    PhoneConfig: t.Optional(t.Intersect([PhoneNumberQuickConnectConfigSchema, t.Unknown()])),
  },
  { description: 'Contains configuration settings for a quick connect.' },
)

export const QuickConnectSchema = t.Object(
  {
    QuickConnectARN: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    QuickConnectId: t.Optional(t.Intersect([QuickConnectIdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([QuickConnectNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([QuickConnectDescriptionSchema, t.Unknown()])),
    QuickConnectConfig: t.Optional(t.Intersect([QuickConnectConfigSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { description: 'Contains information about a quick connect.' },
)

export const DescribeQuickConnectResponseSchema = t.Object({
  QuickConnect: t.Optional(t.Intersect([QuickConnectSchema, t.Unknown()])),
})

export const RoutingProfileNameSchema = t.String({ minLength: 1, maxLength: 127 })

export const RoutingProfileDescriptionSchema = t.String({ minLength: 1, maxLength: 250 })

export const MediaConcurrenciesSchema = t.Array(MediaConcurrencySchema)

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const RoutingProfileSchema = t.Object(
  {
    InstanceId: t.Optional(t.Intersect([InstanceIdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([RoutingProfileNameSchema, t.Unknown()])),
    RoutingProfileArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    RoutingProfileId: t.Optional(t.Intersect([RoutingProfileIdSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([RoutingProfileDescriptionSchema, t.Unknown()])),
    MediaConcurrencies: t.Optional(t.Intersect([MediaConcurrenciesSchema, t.Unknown()])),
    DefaultOutboundQueueId: t.Optional(t.Intersect([QueueIdSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    NumberOfAssociatedQueues: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    NumberOfAssociatedUsers: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  { description: 'Contains information about a routing profile.' },
)

export const DescribeRoutingProfileResponseSchema = t.Object({
  RoutingProfile: t.Optional(t.Intersect([RoutingProfileSchema, t.Unknown()])),
})

export const RuleNameSchema = t.String({
  pattern: '^[0-9a-zA-Z._-]+',
  minLength: 1,
  maxLength: 200,
})

export const RuleTriggerEventSourceSchema = t.Object(
  {
    EventSourceName: t.Intersect([EventSourceNameSchema, t.Unknown()]),
    IntegrationAssociationId: t.Optional(
      t.Intersect([IntegrationAssociationIdSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'The name of the event source. This field is required if <code>TriggerEventSource</code> is one of the following values: <code>OnZendeskTicketCreate</code> | <code>OnZendeskTicketStatusUpdate</code> | <code>OnSalesforceCaseCreate</code> ',
  },
)

export const RuleFunctionSchema = t.String()

export const RuleActionsSchema = t.Array(RuleActionSchema)

export const RulePublishStatusSchema = t.UnionEnum(['DRAFT', 'PUBLISHED'], { default: undefined })

export const RuleSchema = t.Object(
  {
    Name: t.Intersect([RuleNameSchema, t.Unknown()]),
    RuleId: t.Intersect([RuleIdSchema, t.Unknown()]),
    RuleArn: t.Intersect([ARNSchema, t.Unknown()]),
    TriggerEventSource: t.Intersect([RuleTriggerEventSourceSchema, t.Unknown()]),
    Function: t.Intersect([RuleFunctionSchema, t.Unknown()]),
    Actions: t.Intersect([RuleActionsSchema, t.Unknown()]),
    PublishStatus: t.Intersect([RulePublishStatusSchema, t.Unknown()]),
    CreatedTime: t.Intersect([TimestampSchema, t.Unknown()]),
    LastUpdatedTime: t.Intersect([TimestampSchema, t.Unknown()]),
    LastUpdatedBy: t.Intersect([ARNSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { description: 'Information about a rule.' },
)

export const DescribeRuleResponseSchema = t.Object({ Rule: t.Intersect([RuleSchema, t.Unknown()]) })

export const SecurityProfileNameSchema = t.String()

export const SecurityProfileDescriptionSchema = t.String({ maxLength: 250 })

export const AllowedAccessControlTagsSchema = t.Record(
  t.String(),
  SecurityProfilePolicyValueSchema,
  { maxProperties: 2 },
)

export const TagRestrictedResourceListSchema = t.Array(TagRestrictedResourceNameSchema, {
  maxItems: 10,
})

export const SecurityProfileSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([SecurityProfileIdSchema, t.Unknown()])),
    OrganizationResourceId: t.Optional(t.Intersect([InstanceIdSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    SecurityProfileName: t.Optional(t.Intersect([SecurityProfileNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([SecurityProfileDescriptionSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    AllowedAccessControlTags: t.Optional(
      t.Intersect([AllowedAccessControlTagsSchema, t.Unknown()]),
    ),
    TagRestrictedResources: t.Optional(t.Intersect([TagRestrictedResourceListSchema, t.Unknown()])),
  },
  { description: 'Contains information about a security profile.' },
)

export const DescribeSecurityProfileResponseSchema = t.Object({
  SecurityProfile: t.Optional(t.Intersect([SecurityProfileSchema, t.Unknown()])),
})

export const Name128Schema = t.String({
  pattern: '(^[\\S].*[\\S]$)|(^[\\S]$)',
  minLength: 1,
  maxLength: 128,
})

export const Description250Schema = t.String({
  pattern: '(^[\\S].*[\\S]$)|(^[\\S]$)',
  minLength: 1,
  maxLength: 250,
})

export const InstanceArnSchema = t.String({
  pattern:
    'arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z]+-[0-9-]{1}:[0-9]{1,20}:instance/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}',
})

export const TrafficDistributionGroupStatusSchema = t.UnionEnum(
  [
    'CREATION_IN_PROGRESS',
    'ACTIVE',
    'CREATION_FAILED',
    'PENDING_DELETION',
    'DELETION_FAILED',
    'UPDATE_IN_PROGRESS',
  ],
  { default: undefined },
)

export const TrafficDistributionGroupSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([TrafficDistributionGroupIdSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([TrafficDistributionGroupArnSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([Name128Schema, t.Unknown()])),
    Description: t.Optional(t.Intersect([Description250Schema, t.Unknown()])),
    InstanceArn: t.Optional(t.Intersect([InstanceArnSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([TrafficDistributionGroupStatusSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { description: 'Information about a traffic distribution group.' },
)

export const DescribeTrafficDistributionGroupResponseSchema = t.Object({
  TrafficDistributionGroup: t.Optional(t.Intersect([TrafficDistributionGroupSchema, t.Unknown()])),
})

export const AgentUsernameSchema = t.String({ minLength: 1, maxLength: 100 })

export const UserIdentityInfoSchema = t.Object(
  {
    FirstName: t.Optional(t.Intersect([AgentFirstNameSchema, t.Unknown()])),
    LastName: t.Optional(t.Intersect([AgentLastNameSchema, t.Unknown()])),
    Email: t.Optional(t.Intersect([EmailSchema, t.Unknown()])),
    SecondaryEmail: t.Optional(t.Intersect([EmailSchema, t.Unknown()])),
    Mobile: t.Optional(t.Intersect([PhoneNumberSchema, t.Unknown()])),
  },
  { description: 'Contains information about the identity of a user.' },
)

export const UserPhoneConfigSchema = t.Object(
  {
    PhoneType: t.Intersect([PhoneTypeSchema, t.Unknown()]),
    AutoAccept: t.Optional(t.Intersect([AutoAcceptSchema, t.Unknown()])),
    AfterContactWorkTimeLimit: t.Optional(
      t.Intersect([AfterContactWorkTimeLimitSchema, t.Unknown()]),
    ),
    DeskPhoneNumber: t.Optional(t.Intersect([PhoneNumberSchema, t.Unknown()])),
  },
  { description: 'Contains information about the phone configuration settings for a user.' },
)

export const DirectoryUserIdSchema = t.String()

export const SecurityProfileIdsSchema = t.Array(SecurityProfileIdSchema, {
  minItems: 1,
  maxItems: 10,
})

export const UserSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([UserIdSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    Username: t.Optional(t.Intersect([AgentUsernameSchema, t.Unknown()])),
    IdentityInfo: t.Optional(t.Intersect([UserIdentityInfoSchema, t.Unknown()])),
    PhoneConfig: t.Optional(t.Intersect([UserPhoneConfigSchema, t.Unknown()])),
    DirectoryUserId: t.Optional(t.Intersect([DirectoryUserIdSchema, t.Unknown()])),
    SecurityProfileIds: t.Optional(t.Intersect([SecurityProfileIdsSchema, t.Unknown()])),
    RoutingProfileId: t.Optional(t.Intersect([RoutingProfileIdSchema, t.Unknown()])),
    HierarchyGroupId: t.Optional(t.Intersect([HierarchyGroupIdSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { description: 'Contains information about a user account for an Amazon Connect instance.' },
)

export const DescribeUserResponseSchema = t.Object({
  User: t.Optional(t.Intersect([UserSchema, t.Unknown()])),
})

export const HierarchyGroupNameSchema = t.String()

export const HierarchyLevelIdSchema = t.String()

export const HierarchyGroupSummarySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([HierarchyGroupIdSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([HierarchyGroupNameSchema, t.Unknown()])),
  },
  { description: 'Contains summary information about a hierarchy group.' },
)

export const HierarchyPathSchema = t.Object(
  {
    LevelOne: t.Optional(t.Intersect([HierarchyGroupSummarySchema, t.Unknown()])),
    LevelTwo: t.Optional(t.Intersect([HierarchyGroupSummarySchema, t.Unknown()])),
    LevelThree: t.Optional(t.Intersect([HierarchyGroupSummarySchema, t.Unknown()])),
    LevelFour: t.Optional(t.Intersect([HierarchyGroupSummarySchema, t.Unknown()])),
    LevelFive: t.Optional(t.Intersect([HierarchyGroupSummarySchema, t.Unknown()])),
  },
  { description: 'Contains information about the levels of a hierarchy group.' },
)

export const HierarchyGroupSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([HierarchyGroupIdSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([HierarchyGroupNameSchema, t.Unknown()])),
    LevelId: t.Optional(t.Intersect([HierarchyLevelIdSchema, t.Unknown()])),
    HierarchyPath: t.Optional(t.Intersect([HierarchyPathSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { description: 'Contains information about a hierarchy group.' },
)

export const DescribeUserHierarchyGroupResponseSchema = t.Object({
  HierarchyGroup: t.Optional(t.Intersect([HierarchyGroupSchema, t.Unknown()])),
})

export const HierarchyLevelNameSchema = t.String()

export const HierarchyLevelSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([HierarchyLevelIdSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([HierarchyLevelNameSchema, t.Unknown()])),
  },
  { description: 'Contains information about a hierarchy level.' },
)

export const HierarchyStructureSchema = t.Object(
  {
    LevelOne: t.Optional(t.Intersect([HierarchyLevelSchema, t.Unknown()])),
    LevelTwo: t.Optional(t.Intersect([HierarchyLevelSchema, t.Unknown()])),
    LevelThree: t.Optional(t.Intersect([HierarchyLevelSchema, t.Unknown()])),
    LevelFour: t.Optional(t.Intersect([HierarchyLevelSchema, t.Unknown()])),
    LevelFive: t.Optional(t.Intersect([HierarchyLevelSchema, t.Unknown()])),
  },
  { description: 'Contains information about a hierarchy structure.' },
)

export const DescribeUserHierarchyStructureResponseSchema = t.Object({
  HierarchyStructure: t.Optional(t.Intersect([HierarchyStructureSchema, t.Unknown()])),
})

export const VocabularyNameSchema = t.String({
  pattern: '^[0-9a-zA-Z._-]+',
  minLength: 1,
  maxLength: 140,
})

export const VocabularyLanguageCodeSchema = t.UnionEnum(
  [
    'ar-AE',
    'de-CH',
    'de-DE',
    'en-AB',
    'en-AU',
    'en-GB',
    'en-IE',
    'en-IN',
    'en-US',
    'en-WL',
    'es-ES',
    'es-US',
    'fr-CA',
    'fr-FR',
    'hi-IN',
    'it-IT',
    'ja-JP',
    'ko-KR',
    'pt-BR',
    'pt-PT',
    'zh-CN',
    'en-NZ',
    'en-ZA',
  ],
  { default: undefined },
)

export const VocabularyLastModifiedTimeSchema = t.Date()

export const VocabularyFailureReasonSchema = t.String()

export const VocabularyContentSchema = t.String({ minLength: 1, maxLength: 60000 })

export const VocabularySchema = t.Object(
  {
    Name: t.Intersect([VocabularyNameSchema, t.Unknown()]),
    Id: t.Intersect([VocabularyIdSchema, t.Unknown()]),
    Arn: t.Intersect([ARNSchema, t.Unknown()]),
    LanguageCode: t.Intersect([VocabularyLanguageCodeSchema, t.Unknown()]),
    State: t.Intersect([VocabularyStateSchema, t.Unknown()]),
    LastModifiedTime: t.Intersect([VocabularyLastModifiedTimeSchema, t.Unknown()]),
    FailureReason: t.Optional(t.Intersect([VocabularyFailureReasonSchema, t.Unknown()])),
    Content: t.Optional(t.Intersect([VocabularyContentSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { description: 'Contains information about a custom vocabulary.' },
)

export const DescribeVocabularyResponseSchema = t.Object({
  Vocabulary: t.Intersect([VocabularySchema, t.Unknown()]),
})

export const DismissUserContactResponseSchema = t.Object({})

export const AttributeValueSchema = t.String({ minLength: 0, maxLength: 32767 })

export const AttributesSchema = t.Record(t.String(), AttributeValueSchema)

export const GetContactAttributesResponseSchema = t.Object({
  Attributes: t.Optional(t.Intersect([AttributesSchema, t.Unknown()])),
})

export const NextTokenSchema = t.String()

export const QueueReferenceSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([QueueIdSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
  },
  { description: 'Contains information about a queue resource for which metrics are returned.' },
)

export const RoutingProfileReferenceSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([RoutingProfileIdSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
  },
  { description: 'Information about the routing profile assigned to the user.' },
)

export const DimensionsSchema = t.Object(
  {
    Queue: t.Optional(t.Intersect([QueueReferenceSchema, t.Unknown()])),
    Channel: t.Optional(t.Intersect([ChannelSchema, t.Unknown()])),
    RoutingProfile: t.Optional(RoutingProfileReferenceSchema),
  },
  { description: 'Contains information about the dimensions for a set of metrics.' },
)

export const CurrentMetricNameSchema = t.UnionEnum(
  [
    'AGENTS_ONLINE',
    'AGENTS_AVAILABLE',
    'AGENTS_ON_CALL',
    'AGENTS_NON_PRODUCTIVE',
    'AGENTS_AFTER_CONTACT_WORK',
    'AGENTS_ERROR',
    'AGENTS_STAFFED',
    'CONTACTS_IN_QUEUE',
    'OLDEST_CONTACT_AGE',
    'CONTACTS_SCHEDULED',
    'AGENTS_ON_CONTACT',
    'SLOTS_ACTIVE',
    'SLOTS_AVAILABLE',
  ],
  { description: 'The current metric names.', default: undefined },
)

export const UnitSchema = t.UnionEnum(['SECONDS', 'COUNT', 'PERCENT'], { default: undefined })

export const CurrentMetricSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([CurrentMetricNameSchema, t.Unknown()])),
    Unit: t.Optional(t.Intersect([UnitSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about a real-time metric. For a description of each metric, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html">Real-time Metrics Definitions</a> in the <i>Amazon Connect Administrator Guide</i>.',
  },
)

export const ValueSchema = t.Number({ format: 'double' })

export const CurrentMetricDataSchema = t.Object(
  {
    Metric: t.Optional(t.Intersect([CurrentMetricSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([ValueSchema, t.Unknown()])),
  },
  { description: 'Contains the data for a real-time metric.' },
)

export const CurrentMetricDataCollectionsSchema = t.Array(CurrentMetricDataSchema)

export const CurrentMetricResultSchema = t.Object(
  {
    Dimensions: t.Optional(t.Intersect([DimensionsSchema, t.Unknown()])),
    Collections: t.Optional(t.Intersect([CurrentMetricDataCollectionsSchema, t.Unknown()])),
  },
  { description: 'Contains information about a set of real-time metrics.' },
)

export const CurrentMetricResultsSchema = t.Array(CurrentMetricResultSchema)

export const ApproximateTotalCountSchema = t.Integer({ maximum: 9007199254740991 })

export const GetCurrentMetricDataResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  MetricResults: t.Optional(t.Intersect([CurrentMetricResultsSchema, t.Unknown()])),
  DataSnapshotTime: t.Optional(t.Intersect([Timestamp2Schema, t.Unknown()])),
  ApproximateTotalCount: t.Optional(t.Intersect([ApproximateTotalCountSchema, t.Unknown()])),
})

export const QueuesSchema = t.Array(QueueIdSchema, { minItems: 1, maxItems: 100 })

export const ChannelsSchema = t.Array(ChannelSchema, { maxItems: 3 })

export const RoutingProfilesSchema = t.Array(RoutingProfileIdSchema, { minItems: 1, maxItems: 100 })

export const GroupingSchema = t.UnionEnum(['QUEUE', 'CHANNEL', 'ROUTING_PROFILE'], {
  default: undefined,
})

export const SortOrderSchema = t.UnionEnum(['ASCENDING', 'DESCENDING'], { default: undefined })

export const CurrentMetricSortCriteriaSchema = t.Object(
  {
    SortByMetric: t.Optional(CurrentMetricNameSchema),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
  },
  {
    description:
      'The way to sort the resulting response based on metrics. By default resources are sorted based on <code>AGENTS_ONLINE</code>, <code>DESCENDING</code>. The metric collection is sorted based on the input metrics.',
  },
)

export const UserReferenceSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([UserIdSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
  },
  { description: 'Information about the user.' },
)

export const HierarchyGroupSummaryReferenceSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([HierarchyGroupIdSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
  },
  { description: 'Information about the hierarchy group.' },
)

export const HierarchyPathReferenceSchema = t.Object(
  {
    LevelOne: t.Optional(t.Intersect([HierarchyGroupSummaryReferenceSchema, t.Unknown()])),
    LevelTwo: t.Optional(t.Intersect([HierarchyGroupSummaryReferenceSchema, t.Unknown()])),
    LevelThree: t.Optional(t.Intersect([HierarchyGroupSummaryReferenceSchema, t.Unknown()])),
    LevelFour: t.Optional(t.Intersect([HierarchyGroupSummaryReferenceSchema, t.Unknown()])),
    LevelFive: t.Optional(t.Intersect([HierarchyGroupSummaryReferenceSchema, t.Unknown()])),
  },
  { description: 'Information about the levels in the hierarchy group.' },
)

export const AgentStatusReferenceSchema = t.Object(
  {
    StatusStartTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    StatusArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    StatusName: t.Optional(t.Intersect([AgentStatusNameSchema, t.Unknown()])),
  },
  { description: "Information about the agent's status." },
)

export const IntegerCountSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const ChannelToCountMapSchema = t.Record(t.String(), IntegerCountSchema)

export const ContactStateSchema = t.UnionEnum(
  [
    'INCOMING',
    'PENDING',
    'CONNECTING',
    'CONNECTED',
    'CONNECTED_ONHOLD',
    'MISSED',
    'ERROR',
    'ENDED',
    'REJECTED',
  ],
  { default: undefined },
)

export const AgentContactReferenceSchema = t.Object(
  {
    ContactId: t.Optional(t.Intersect([ContactIdSchema, t.Unknown()])),
    Channel: t.Optional(t.Intersect([ChannelSchema, t.Unknown()])),
    InitiationMethod: t.Optional(t.Intersect([ContactInitiationMethodSchema, t.Unknown()])),
    AgentContactState: t.Optional(t.Intersect([ContactStateSchema, t.Unknown()])),
    StateStartTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ConnectedToAgentTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Queue: t.Optional(QueueReferenceSchema),
  },
  {
    description:
      'Information about the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_Contact.html">contact</a> associated to the user.',
  },
)

export const AgentContactReferenceListSchema = t.Array(AgentContactReferenceSchema)

export const UserDataSchema = t.Object(
  {
    User: t.Optional(t.Intersect([UserReferenceSchema, t.Unknown()])),
    RoutingProfile: t.Optional(t.Intersect([RoutingProfileReferenceSchema, t.Unknown()])),
    HierarchyPath: t.Optional(t.Intersect([HierarchyPathReferenceSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([AgentStatusReferenceSchema, t.Unknown()])),
    AvailableSlotsByChannel: t.Optional(t.Intersect([ChannelToCountMapSchema, t.Unknown()])),
    MaxSlotsByChannel: t.Optional(t.Intersect([ChannelToCountMapSchema, t.Unknown()])),
    ActiveSlotsByChannel: t.Optional(t.Intersect([ChannelToCountMapSchema, t.Unknown()])),
    Contacts: t.Optional(t.Intersect([AgentContactReferenceListSchema, t.Unknown()])),
    NextStatus: t.Optional(t.Intersect([AgentStatusNameSchema, t.Unknown()])),
  },
  { description: 'Data for a user.' },
)

export const UserDataListSchema = t.Array(UserDataSchema)

export const GetCurrentUserDataResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  UserDataList: t.Optional(t.Intersect([UserDataListSchema, t.Unknown()])),
  ApproximateTotalCount: t.Optional(t.Intersect([ApproximateTotalCountSchema, t.Unknown()])),
})

export const ContactStatesSchema = t.Array(ContactStateSchema, { maxItems: 9 })

export const ContactFilterSchema = t.Object(
  { ContactStates: t.Optional(t.Intersect([ContactStatesSchema, t.Unknown()])) },
  {
    description:
      'Filters user data based on the contact information that is associated to the users. It contains a list of <a href="https://docs.aws.amazon.com/connect/latest/adminguide/about-contact-states.html">contact states</a>.',
  },
)

export const AgentsMinOneMaxHundredSchema = t.Array(UserIdSchema, { minItems: 1, maxItems: 100 })

export const UserDataHierarchyGroupsSchema = t.Array(HierarchyGroupIdSchema, {
  minItems: 1,
  maxItems: 1,
})

export const SecurityTokenSchema = t.String()

export const CredentialsSchema = t.Object(
  {
    AccessToken: t.Optional(t.Intersect([SecurityTokenSchema, t.Unknown()])),
    AccessTokenExpiration: t.Optional(t.Intersect([Timestamp2Schema, t.Unknown()])),
    RefreshToken: t.Optional(t.Intersect([SecurityTokenSchema, t.Unknown()])),
    RefreshTokenExpiration: t.Optional(t.Intersect([Timestamp2Schema, t.Unknown()])),
  },
  { description: 'Contains credentials to use for federation.' },
)

export const UrlSchema = t.String()

export const GetFederationTokenResponseSchema = t.Object({
  Credentials: t.Optional(t.Intersect([CredentialsSchema, t.Unknown()])),
  SignInUrl: t.Optional(t.Intersect([UrlSchema, t.Unknown()])),
  UserArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
  UserId: t.Optional(t.Intersect([AgentResourceIdSchema, t.Unknown()])),
})

export const UserNotFoundExceptionSchema = t.Unknown()

export const HistoricalMetricNameSchema = t.UnionEnum(
  [
    'CONTACTS_QUEUED',
    'CONTACTS_HANDLED',
    'CONTACTS_ABANDONED',
    'CONTACTS_CONSULTED',
    'CONTACTS_AGENT_HUNG_UP_FIRST',
    'CONTACTS_HANDLED_INCOMING',
    'CONTACTS_HANDLED_OUTBOUND',
    'CONTACTS_HOLD_ABANDONS',
    'CONTACTS_TRANSFERRED_IN',
    'CONTACTS_TRANSFERRED_OUT',
    'CONTACTS_TRANSFERRED_IN_FROM_QUEUE',
    'CONTACTS_TRANSFERRED_OUT_FROM_QUEUE',
    'CONTACTS_MISSED',
    'CALLBACK_CONTACTS_HANDLED',
    'API_CONTACTS_HANDLED',
    'OCCUPANCY',
    'HANDLE_TIME',
    'AFTER_CONTACT_WORK_TIME',
    'QUEUED_TIME',
    'ABANDON_TIME',
    'QUEUE_ANSWER_TIME',
    'HOLD_TIME',
    'INTERACTION_TIME',
    'INTERACTION_AND_HOLD_TIME',
    'SERVICE_LEVEL',
  ],
  { description: 'The historical metric names.', default: undefined },
)

export const ComparisonSchema = t.Literal('LT')

export const ThresholdValueSchema = t.Number({ format: 'double' })

export const ThresholdSchema = t.Object(
  {
    Comparison: t.Optional(t.Intersect([ComparisonSchema, t.Unknown()])),
    ThresholdValue: t.Optional(t.Intersect([ThresholdValueSchema, t.Unknown()])),
  },
  { description: 'Contains information about the threshold for service level metrics.' },
)

export const StatisticSchema = t.UnionEnum(['SUM', 'MAX', 'AVG'], { default: undefined })

export const HistoricalMetricSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([HistoricalMetricNameSchema, t.Unknown()])),
    Threshold: t.Optional(t.Intersect([ThresholdSchema, t.Unknown()])),
    Statistic: t.Optional(t.Intersect([StatisticSchema, t.Unknown()])),
    Unit: t.Optional(t.Intersect([UnitSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about a historical metric. For a description of each metric, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/historical-metrics-definitions.html">Historical Metrics Definitions</a> in the <i>Amazon Connect Administrator Guide</i>.',
  },
)

export const HistoricalMetricDataSchema = t.Object(
  {
    Metric: t.Optional(t.Intersect([HistoricalMetricSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([ValueSchema, t.Unknown()])),
  },
  { description: 'Contains the data for a historical metric.' },
)

export const HistoricalMetricDataCollectionsSchema = t.Array(HistoricalMetricDataSchema)

export const HistoricalMetricResultSchema = t.Object(
  {
    Dimensions: t.Optional(t.Intersect([DimensionsSchema, t.Unknown()])),
    Collections: t.Optional(t.Intersect([HistoricalMetricDataCollectionsSchema, t.Unknown()])),
  },
  { description: 'Contains information about the historical metrics retrieved.' },
)

export const HistoricalMetricResultsSchema = t.Array(HistoricalMetricResultSchema)

export const GetMetricDataResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  MetricResults: t.Optional(t.Intersect([HistoricalMetricResultsSchema, t.Unknown()])),
})

export const NextToken2500Schema = t.String({ minLength: 1, maxLength: 2500 })

export const DimensionsV2ValueSchema = t.String()

export const DimensionsV2MapSchema = t.Record(t.String(), DimensionsV2ValueSchema)

export const MetricNameV2Schema = t.String()

export const ResourceArnOrIdSchema = t.String({ minLength: 1, maxLength: 250 })

export const ThresholdV2Schema = t.Object(
  {
    Comparison: t.Optional(t.Intersect([ResourceArnOrIdSchema, t.Unknown()])),
    ThresholdValue: t.Optional(t.Intersect([ThresholdValueSchema, t.Unknown()])),
  },
  { description: 'Contains information about the threshold for service level metrics.' },
)

export const ThresholdCollectionsSchema = t.Array(ThresholdV2Schema, { maxItems: 1 })

export const MetricFilterValueListSchema = t.Array(StringSchema, { minItems: 1, maxItems: 10 })

export const MetricFilterV2Schema = t.Object(
  {
    MetricFilterKey: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MetricFilterValues: t.Optional(t.Intersect([MetricFilterValueListSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about the filter used when retrieving metrics. <code>MetricFiltersV2</code> can be used on the following metrics: <code>AVG_AGENT_CONNECTING_TIME</code>, <code>CONTACTS_CREATED</code>, <code>CONTACTS_HANDLED</code>, <code>SUM_CONTACTS_DISCONNECTED</code>.',
  },
)

export const MetricFiltersV2ListSchema = t.Array(MetricFilterV2Schema, { maxItems: 2 })

export const MetricV2Schema = t.Object(
  {
    Name: t.Optional(t.Intersect([MetricNameV2Schema, t.Unknown()])),
    Threshold: t.Optional(t.Intersect([ThresholdCollectionsSchema, t.Unknown()])),
    MetricFilters: t.Optional(t.Intersect([MetricFiltersV2ListSchema, t.Unknown()])),
  },
  { description: 'Contains information about the metric.' },
)

export const MetricDataV2Schema = t.Object(
  {
    Metric: t.Optional(t.Intersect([MetricV2Schema, t.Unknown()])),
    Value: t.Optional(t.Intersect([ValueSchema, t.Unknown()])),
  },
  { description: 'Contains the name, thresholds, and metric filters.' },
)

export const MetricDataCollectionsV2Schema = t.Array(MetricDataV2Schema)

export const MetricResultV2Schema = t.Object(
  {
    Dimensions: t.Optional(t.Intersect([DimensionsV2MapSchema, t.Unknown()])),
    Collections: t.Optional(t.Intersect([MetricDataCollectionsV2Schema, t.Unknown()])),
  },
  { description: 'Contains information about the metric results.' },
)

export const MetricResultsV2Schema = t.Array(MetricResultV2Schema)

export const GetMetricDataV2ResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextToken2500Schema, t.Unknown()])),
  MetricResults: t.Optional(t.Intersect([MetricResultsV2Schema, t.Unknown()])),
})

export const FilterValueListSchema = t.Array(ResourceArnOrIdSchema, { minItems: 1, maxItems: 100 })

export const FilterV2Schema = t.Object(
  {
    FilterKey: t.Optional(t.Intersect([ResourceArnOrIdSchema, t.Unknown()])),
    FilterValues: t.Optional(t.Intersect([FilterValueListSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the filter to apply when retrieving metrics with the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_GetMetricDataV2.html">GetMetricDataV2</a> API.',
  },
)

export const GroupingV2Schema = t.String()

export const TaskTemplateNameSchema = t.String({ minLength: 1, maxLength: 100 })

export const TaskTemplateDescriptionSchema = t.String({ minLength: 1, maxLength: 255 })

export const TaskTemplateConstraintsSchema = t.Object(
  {
    RequiredFields: t.Optional(t.Intersect([RequiredTaskTemplateFieldsSchema, t.Unknown()])),
    ReadOnlyFields: t.Optional(t.Intersect([ReadOnlyTaskTemplateFieldsSchema, t.Unknown()])),
    InvisibleFields: t.Optional(t.Intersect([InvisibleTaskTemplateFieldsSchema, t.Unknown()])),
  },
  { description: 'Describes constraints that apply to the template fields.' },
)

export const TaskTemplateDefaultsSchema = t.Object(
  {
    DefaultFieldValues: t.Optional(
      t.Intersect([TaskTemplateDefaultFieldValueListSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes default values for fields on a template.' },
)

export const TaskTemplateFieldsSchema = t.Array(TaskTemplateFieldSchema)

export const TaskTemplateStatusSchema = t.UnionEnum(['ACTIVE', 'INACTIVE'], { default: undefined })

export const GetTaskTemplateResponseSchema = t.Object({
  InstanceId: t.Optional(t.Intersect([InstanceIdSchema, t.Unknown()])),
  Id: t.Intersect([TaskTemplateIdSchema, t.Unknown()]),
  Arn: t.Intersect([TaskTemplateArnSchema, t.Unknown()]),
  Name: t.Intersect([TaskTemplateNameSchema, t.Unknown()]),
  Description: t.Optional(t.Intersect([TaskTemplateDescriptionSchema, t.Unknown()])),
  ContactFlowId: t.Optional(t.Intersect([ContactFlowIdSchema, t.Unknown()])),
  Constraints: t.Optional(t.Intersect([TaskTemplateConstraintsSchema, t.Unknown()])),
  Defaults: t.Optional(t.Intersect([TaskTemplateDefaultsSchema, t.Unknown()])),
  Fields: t.Optional(t.Intersect([TaskTemplateFieldsSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([TaskTemplateStatusSchema, t.Unknown()])),
  LastModifiedTime: t.Optional(t.Intersect([Timestamp2Schema, t.Unknown()])),
  CreatedTime: t.Optional(t.Intersect([Timestamp2Schema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const AwsRegionSchema = t.String({
  pattern: '[a-z]{2}(-[a-z]+){1,2}(-[0-9])?',
  minLength: 8,
  maxLength: 31,
})

export const PercentageSchema = t.Integer({ minimum: 0, maximum: 100 })

export const DistributionSchema = t.Object(
  {
    Region: t.Intersect([AwsRegionSchema, t.Unknown()]),
    Percentage: t.Intersect([PercentageSchema, t.Unknown()]),
  },
  { description: 'Information about a traffic distribution.' },
)

export const DistributionListSchema = t.Array(DistributionSchema)

export const TelephonyConfigSchema = t.Object(
  { Distributions: t.Intersect([DistributionListSchema, t.Unknown()]) },
  { description: 'The distribution of traffic between the instance and its replicas.' },
)

export const GetTrafficDistributionResponseSchema = t.Object({
  TelephonyConfig: t.Optional(t.Intersect([TelephonyConfigSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([TrafficDistributionGroupIdSchema, t.Unknown()])),
  Arn: t.Optional(t.Intersect([TrafficDistributionGroupArnSchema, t.Unknown()])),
})

export const AgentStatusSummarySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([AgentStatusIdSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([AgentStatusNameSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([AgentStatusTypeSchema, t.Unknown()])),
  },
  { description: 'Summary information for an agent status.' },
)

export const AgentStatusSummaryListSchema = t.Array(AgentStatusSummarySchema)

export const ListAgentStatusResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  AgentStatusSummaryList: t.Optional(t.Intersect([AgentStatusSummaryListSchema, t.Unknown()])),
})

export const OriginSchema = t.String({ maxLength: 267 })

export const OriginsListSchema = t.Array(OriginSchema)

export const ListApprovedOriginsResponseSchema = t.Object({
  Origins: t.Optional(t.Intersect([OriginsListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const LexBotSchema = t.Object(
  {
    Name: t.Intersect([BotNameSchema, t.Unknown()]),
    LexRegion: t.Intersect([LexRegionSchema, t.Unknown()]),
  },
  { description: 'Configuration information of an Amazon Lex bot.' },
)

export const LexV2BotSchema = t.Object(
  { AliasArn: t.Optional(t.Intersect([AliasArnSchema, t.Unknown()])) },
  { description: 'Configuration information of an Amazon Lex V2 bot.' },
)

export const LexBotConfigSchema = t.Object(
  {
    LexBot: t.Optional(LexBotSchema),
    LexV2Bot: t.Optional(t.Intersect([LexV2BotSchema, t.Unknown()])),
  },
  { description: 'Configuration information of an Amazon Lex or Amazon Lex V2 bot.' },
)

export const LexBotConfigListSchema = t.Array(LexBotConfigSchema)

export const ListBotsResponseSchema = t.Object({
  LexBots: t.Optional(t.Intersect([LexBotConfigListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ContactFlowModuleSummarySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([ContactFlowModuleIdSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([ContactFlowModuleNameSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([ContactFlowModuleStateSchema, t.Unknown()])),
  },
  { description: 'Contains summary information about a flow.' },
)

export const ContactFlowModulesSummaryListSchema = t.Array(ContactFlowModuleSummarySchema)

export const ListContactFlowModulesResponseSchema = t.Object({
  ContactFlowModulesSummaryList: t.Optional(
    t.Intersect([ContactFlowModulesSummaryListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ContactFlowSummarySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([ContactFlowIdSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([ContactFlowNameSchema, t.Unknown()])),
    ContactFlowType: t.Optional(t.Intersect([ContactFlowTypeSchema, t.Unknown()])),
    ContactFlowState: t.Optional(t.Intersect([ContactFlowStateSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains summary information about a flow.</p> <p>You can also create and update flows using the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/flow-language.html">Amazon Connect Flow language</a>.</p>',
  },
)

export const ContactFlowSummaryListSchema = t.Array(ContactFlowSummarySchema)

export const ListContactFlowsResponseSchema = t.Object({
  ContactFlowSummaryList: t.Optional(t.Intersect([ContactFlowSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ReferenceKeySchema = t.String({ minLength: 1, maxLength: 4096 })

export const UrlReferenceSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([ReferenceKeySchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([ReferenceValueSchema, t.Unknown()])),
  },
  { description: 'The URL reference.' },
)

export const ReferenceStatusSchema = t.UnionEnum(['APPROVED', 'REJECTED'], { default: undefined })

export const AttachmentReferenceSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([ReferenceKeySchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([ReferenceValueSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ReferenceStatusSchema, t.Unknown()])),
  },
  {
    description:
      'Information about a reference when the <code>referenceType</code> is <code>ATTACHMENT</code>. Otherwise, null.',
  },
)

export const StringReferenceSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([ReferenceKeySchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([ReferenceValueSchema, t.Unknown()])),
  },
  {
    description:
      'Information about a reference when the <code>referenceType</code> is <code>STRING</code>. Otherwise, null.',
  },
)

export const NumberReferenceSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([ReferenceKeySchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([ReferenceValueSchema, t.Unknown()])),
  },
  {
    description:
      'Information about a reference when the <code>referenceType</code> is <code>NUMBER</code>. Otherwise, null.',
  },
)

export const DateReferenceSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([ReferenceKeySchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([ReferenceValueSchema, t.Unknown()])),
  },
  {
    description:
      'Information about a reference when the <code>referenceType</code> is <code>DATE</code>. Otherwise, null.',
  },
)

export const EmailReferenceSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([ReferenceKeySchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([ReferenceValueSchema, t.Unknown()])),
  },
  {
    description:
      'Information about a reference when the <code>referenceType</code> is <code>EMAIL</code>. Otherwise, null.',
  },
)

export const ReferenceSummarySchema = t.Object(
  {
    Url: t.Optional(t.Intersect([UrlReferenceSchema, t.Unknown()])),
    Attachment: t.Optional(t.Intersect([AttachmentReferenceSchema, t.Unknown()])),
    String: t.Optional(t.Intersect([StringReferenceSchema, t.Unknown()])),
    Number: t.Optional(t.Intersect([NumberReferenceSchema, t.Unknown()])),
    Date: t.Optional(t.Intersect([DateReferenceSchema, t.Unknown()])),
    Email: t.Optional(t.Intersect([EmailReferenceSchema, t.Unknown()])),
  },
  {
    description:
      'Contains summary information about a reference. <code>ReferenceSummary</code> contains only one non null field between the URL and attachment based on the reference type.',
  },
)

export const ReferenceSummaryListSchema = t.Array(ReferenceSummarySchema)

export const ListContactReferencesResponseSchema = t.Object({
  ReferenceSummaryList: t.Optional(t.Intersect([ReferenceSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const DefaultVocabularySchema = t.Object(
  {
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
    LanguageCode: t.Intersect([VocabularyLanguageCodeSchema, t.Unknown()]),
    VocabularyId: t.Intersect([VocabularyIdSchema, t.Unknown()]),
    VocabularyName: t.Intersect([VocabularyNameSchema, t.Unknown()]),
  },
  { description: 'Contains information about a default vocabulary.' },
)

export const DefaultVocabularyListSchema = t.Array(DefaultVocabularySchema)

export const VocabularyNextTokenSchema = t.String({
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 131070,
})

export const ListDefaultVocabulariesResponseSchema = t.Object({
  DefaultVocabularyList: t.Intersect([DefaultVocabularyListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([VocabularyNextTokenSchema, t.Unknown()])),
})

export const HoursOfOperationNameSchema = t.String()

export const HoursOfOperationSummarySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([HoursOfOperationIdSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([HoursOfOperationNameSchema, t.Unknown()])),
  },
  { description: 'Contains summary information about hours of operation for a contact center.' },
)

export const HoursOfOperationSummaryListSchema = t.Array(HoursOfOperationSummarySchema)

export const ListHoursOfOperationsResponseSchema = t.Object({
  HoursOfOperationSummaryList: t.Optional(
    t.Intersect([HoursOfOperationSummaryListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const AttributesListSchema = t.Array(AttributeSchema)

export const ListInstanceAttributesResponseSchema = t.Object({
  Attributes: t.Optional(t.Intersect([AttributesListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const InstanceStorageConfigsSchema = t.Array(InstanceStorageConfigSchema)

export const ListInstanceStorageConfigsResponseSchema = t.Object({
  StorageConfigs: t.Optional(t.Intersect([InstanceStorageConfigsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const InstanceSummarySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([InstanceIdSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    IdentityManagementType: t.Optional(t.Intersect([DirectoryTypeSchema, t.Unknown()])),
    InstanceAlias: t.Optional(t.Intersect([DirectoryAliasSchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ServiceRole: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    InstanceStatus: t.Optional(t.Intersect([InstanceStatusSchema, t.Unknown()])),
    InboundCallsEnabled: t.Optional(t.Intersect([InboundCallsEnabledSchema, t.Unknown()])),
    OutboundCallsEnabled: t.Optional(t.Intersect([OutboundCallsEnabledSchema, t.Unknown()])),
  },
  { description: 'Information about the instance.' },
)

export const InstanceSummaryListSchema = t.Array(InstanceSummarySchema)

export const ListInstancesResponseSchema = t.Object({
  InstanceSummaryList: t.Optional(t.Intersect([InstanceSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const IntegrationTypeSchema = t.UnionEnum(
  [
    'EVENT',
    'VOICE_ID',
    'PINPOINT_APP',
    'WISDOM_ASSISTANT',
    'WISDOM_KNOWLEDGE_BASE',
    'CASES_DOMAIN',
  ],
  { default: undefined },
)

export const URISchema = t.String({ minLength: 1, maxLength: 2000 })

export const SourceApplicationNameSchema = t.String({
  pattern: '^[a-zA-Z0-9_ -]+$',
  minLength: 1,
  maxLength: 100,
})

export const SourceTypeSchema = t.UnionEnum(['SALESFORCE', 'ZENDESK'], { default: undefined })

export const IntegrationAssociationSummarySchema = t.Object(
  {
    IntegrationAssociationId: t.Optional(
      t.Intersect([IntegrationAssociationIdSchema, t.Unknown()]),
    ),
    IntegrationAssociationArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    InstanceId: t.Optional(t.Intersect([InstanceIdSchema, t.Unknown()])),
    IntegrationType: t.Optional(t.Intersect([IntegrationTypeSchema, t.Unknown()])),
    IntegrationArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    SourceApplicationUrl: t.Optional(t.Intersect([URISchema, t.Unknown()])),
    SourceApplicationName: t.Optional(t.Intersect([SourceApplicationNameSchema, t.Unknown()])),
    SourceType: t.Optional(t.Intersect([SourceTypeSchema, t.Unknown()])),
  },
  { description: 'Contains summary information about the associated AppIntegrations.' },
)

export const IntegrationAssociationSummaryListSchema = t.Array(IntegrationAssociationSummarySchema)

export const ListIntegrationAssociationsResponseSchema = t.Object({
  IntegrationAssociationSummaryList: t.Optional(
    t.Intersect([IntegrationAssociationSummaryListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const FunctionArnSchema = t.String({ minLength: 1, maxLength: 140 })

export const FunctionArnsListSchema = t.Array(FunctionArnSchema)

export const ListLambdaFunctionsResponseSchema = t.Object({
  LambdaFunctions: t.Optional(t.Intersect([FunctionArnsListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const LexBotsListSchema = t.Array(LexBotSchema)

export const ListLexBotsResponseSchema = t.Object({
  LexBots: t.Optional(t.Intersect([LexBotsListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const PhoneNumberSummarySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([PhoneNumberIdSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    PhoneNumber: t.Optional(t.Intersect([PhoneNumberSchema, t.Unknown()])),
    PhoneNumberType: t.Optional(t.Intersect([PhoneNumberTypeSchema, t.Unknown()])),
    PhoneNumberCountryCode: t.Optional(t.Intersect([PhoneNumberCountryCodeSchema, t.Unknown()])),
  },
  { description: 'Contains summary information about a phone number for a contact center.' },
)

export const PhoneNumberSummaryListSchema = t.Array(PhoneNumberSummarySchema)

export const ListPhoneNumbersResponseSchema = t.Object({
  PhoneNumberSummaryList: t.Optional(t.Intersect([PhoneNumberSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const LargeNextTokenSchema = t.String({ minLength: 1, maxLength: 100000 })

export const ListPhoneNumbersSummarySchema = t.Object(
  {
    PhoneNumberId: t.Optional(t.Intersect([PhoneNumberIdSchema, t.Unknown()])),
    PhoneNumberArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    PhoneNumber: t.Optional(t.Intersect([PhoneNumberSchema, t.Unknown()])),
    PhoneNumberCountryCode: t.Optional(t.Intersect([PhoneNumberCountryCodeSchema, t.Unknown()])),
    PhoneNumberType: t.Optional(t.Intersect([PhoneNumberTypeSchema, t.Unknown()])),
    TargetArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
  },
  {
    description:
      'Information about phone numbers that have been claimed to your Amazon Connect instance or traffic distribution group.',
  },
)

export const ListPhoneNumbersSummaryListSchema = t.Array(ListPhoneNumbersSummarySchema)

export const ListPhoneNumbersV2ResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([LargeNextTokenSchema, t.Unknown()])),
  ListPhoneNumbersSummaryList: t.Optional(
    t.Intersect([ListPhoneNumbersSummaryListSchema, t.Unknown()]),
  ),
})

export const PromptIdSchema = t.String({ minLength: 1, maxLength: 256 })

export const PromptNameSchema = t.String({ minLength: 1, maxLength: 256 })

export const PromptSummarySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([PromptIdSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([PromptNameSchema, t.Unknown()])),
  },
  { description: 'Contains information about the prompt.' },
)

export const PromptSummaryListSchema = t.Array(PromptSummarySchema)

export const ListPromptsResponseSchema = t.Object({
  PromptSummaryList: t.Optional(t.Intersect([PromptSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const QuickConnectSummarySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([QuickConnectIdSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([QuickConnectNameSchema, t.Unknown()])),
    QuickConnectType: t.Optional(t.Intersect([QuickConnectTypeSchema, t.Unknown()])),
  },
  { description: 'Contains summary information about a quick connect.' },
)

export const QuickConnectSummaryListSchema = t.Array(QuickConnectSummarySchema)

export const ListQueueQuickConnectsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  QuickConnectSummaryList: t.Optional(t.Intersect([QuickConnectSummaryListSchema, t.Unknown()])),
})

export const QueueNameSchema = t.String({ minLength: 1, maxLength: 256 })

export const QueueTypeSchema = t.UnionEnum(['STANDARD', 'AGENT'], { default: undefined })

export const QueueSummarySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([QueueIdSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([QueueNameSchema, t.Unknown()])),
    QueueType: t.Optional(t.Intersect([QueueTypeSchema, t.Unknown()])),
  },
  { description: 'Contains summary information about a queue.' },
)

export const QueueSummaryListSchema = t.Array(QueueSummarySchema)

export const ListQueuesResponseSchema = t.Object({
  QueueSummaryList: t.Optional(t.Intersect([QueueSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListQuickConnectsResponseSchema = t.Object({
  QuickConnectSummaryList: t.Optional(t.Intersect([QuickConnectSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const RoutingProfileQueueConfigSummarySchema = t.Object(
  {
    QueueId: t.Intersect([QueueIdSchema, t.Unknown()]),
    QueueArn: t.Intersect([ARNSchema, t.Unknown()]),
    QueueName: t.Intersect([QueueNameSchema, t.Unknown()]),
    Priority: t.Intersect([PrioritySchema, t.Unknown()]),
    Delay: t.Intersect([DelaySchema, t.Unknown()]),
    Channel: t.Intersect([ChannelSchema, t.Unknown()]),
  },
  { description: 'Contains summary information about a routing profile queue.' },
)

export const RoutingProfileQueueConfigSummaryListSchema = t.Array(
  RoutingProfileQueueConfigSummarySchema,
)

export const ListRoutingProfileQueuesResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  RoutingProfileQueueConfigSummaryList: t.Optional(
    t.Intersect([RoutingProfileQueueConfigSummaryListSchema, t.Unknown()]),
  ),
})

export const RoutingProfileSummarySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([RoutingProfileIdSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([RoutingProfileNameSchema, t.Unknown()])),
  },
  { description: 'Contains summary information about a routing profile.' },
)

export const RoutingProfileSummaryListSchema = t.Array(RoutingProfileSummarySchema)

export const ListRoutingProfilesResponseSchema = t.Object({
  RoutingProfileSummaryList: t.Optional(
    t.Intersect([RoutingProfileSummaryListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ActionSummarySchema = t.Object(
  { ActionType: t.Intersect([ActionTypeSchema, t.Unknown()]) },
  { description: 'Information about an action.' },
)

export const ActionSummariesSchema = t.Array(ActionSummarySchema)

export const RuleSummarySchema = t.Object(
  {
    Name: t.Intersect([RuleNameSchema, t.Unknown()]),
    RuleId: t.Intersect([RuleIdSchema, t.Unknown()]),
    RuleArn: t.Intersect([ARNSchema, t.Unknown()]),
    EventSourceName: t.Intersect([EventSourceNameSchema, t.Unknown()]),
    PublishStatus: t.Intersect([RulePublishStatusSchema, t.Unknown()]),
    ActionSummaries: t.Intersect([ActionSummariesSchema, t.Unknown()]),
    CreatedTime: t.Intersect([TimestampSchema, t.Unknown()]),
    LastUpdatedTime: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  { description: 'A list of <code>ActionTypes</code> associated with a rule. ' },
)

export const RuleSummaryListSchema = t.Array(RuleSummarySchema)

export const ListRulesResponseSchema = t.Object({
  RuleSummaryList: t.Intersect([RuleSummaryListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const PEMSchema = t.String({ minLength: 1, maxLength: 1024 })

export const SecurityKeySchema = t.Object(
  {
    AssociationId: t.Optional(t.Intersect([AssociationIdSchema, t.Unknown()])),
    Key: t.Optional(t.Intersect([PEMSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([Timestamp2Schema, t.Unknown()])),
  },
  { description: 'Configuration information of the security key.' },
)

export const SecurityKeysListSchema = t.Array(SecurityKeySchema)

export const ListSecurityKeysResponseSchema = t.Object({
  SecurityKeys: t.Optional(t.Intersect([SecurityKeysListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const PermissionsListSchema = t.Array(SecurityProfilePermissionSchema, { maxItems: 500 })

export const ListSecurityProfilePermissionsResponseSchema = t.Object({
  Permissions: t.Optional(t.Intersect([PermissionsListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const SecurityProfileSummarySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([SecurityProfileIdSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([SecurityProfileNameSchema, t.Unknown()])),
  },
  { description: 'Contains information about a security profile.' },
)

export const SecurityProfileSummaryListSchema = t.Array(SecurityProfileSummarySchema)

export const ListSecurityProfilesResponseSchema = t.Object({
  SecurityProfileSummaryList: t.Optional(
    t.Intersect([SecurityProfileSummaryListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListTagsForResourceResponseSchema = t.Object({
  tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const TaskTemplateMetadataSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([TaskTemplateIdSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([TaskTemplateArnSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([TaskTemplateNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([TaskTemplateDescriptionSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([TaskTemplateStatusSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([Timestamp2Schema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([Timestamp2Schema, t.Unknown()])),
  },
  { description: 'Contains summary information about the task template.' },
)

export const TaskTemplateListSchema = t.Array(TaskTemplateMetadataSchema)

export const ListTaskTemplatesResponseSchema = t.Object({
  TaskTemplates: t.Optional(t.Intersect([TaskTemplateListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const TrafficDistributionGroupSummarySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([TrafficDistributionGroupIdSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([TrafficDistributionGroupArnSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([Name128Schema, t.Unknown()])),
    InstanceArn: t.Optional(t.Intersect([InstanceArnSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([TrafficDistributionGroupStatusSchema, t.Unknown()])),
  },
  { description: 'Information about traffic distribution groups.' },
)

export const TrafficDistributionGroupSummaryListSchema = t.Array(
  TrafficDistributionGroupSummarySchema,
  { minItems: 0, maxItems: 10 },
)

export const ListTrafficDistributionGroupsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  TrafficDistributionGroupSummaryList: t.Optional(
    t.Intersect([TrafficDistributionGroupSummaryListSchema, t.Unknown()]),
  ),
})

export const UseCaseTypeSchema = t.UnionEnum(['RULES_EVALUATION', 'CONNECT_CAMPAIGNS'], {
  default: undefined,
})

export const UseCaseSchema = t.Object(
  {
    UseCaseId: t.Optional(t.Intersect([UseCaseIdSchema, t.Unknown()])),
    UseCaseArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    UseCaseType: t.Optional(t.Intersect([UseCaseTypeSchema, t.Unknown()])),
  },
  { description: 'Contains the use case.' },
)

export const UseCaseSummaryListSchema = t.Array(UseCaseSchema)

export const ListUseCasesResponseSchema = t.Object({
  UseCaseSummaryList: t.Optional(t.Intersect([UseCaseSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const HierarchyGroupSummaryListSchema = t.Array(HierarchyGroupSummarySchema)

export const ListUserHierarchyGroupsResponseSchema = t.Object({
  UserHierarchyGroupSummaryList: t.Optional(
    t.Intersect([HierarchyGroupSummaryListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const UserSummarySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([UserIdSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    Username: t.Optional(t.Intersect([AgentUsernameSchema, t.Unknown()])),
  },
  { description: 'Contains summary information about a user.' },
)

export const UserSummaryListSchema = t.Array(UserSummarySchema)

export const ListUsersResponseSchema = t.Object({
  UserSummaryList: t.Optional(t.Intersect([UserSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const MonitorContactResponseSchema = t.Object({
  ContactId: t.Optional(t.Intersect([ContactIdSchema, t.Unknown()])),
  ContactArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
})

export const MonitorCapabilitySchema = t.UnionEnum(['SILENT_MONITOR', 'BARGE'], {
  default: undefined,
})

export const PutUserStatusResponseSchema = t.Object({})

export const ReplicateInstanceResponseSchema = t.Object({
  Id: t.Optional(t.Intersect([InstanceIdSchema, t.Unknown()])),
  Arn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
})

export const ResumeContactRecordingResponseSchema = t.Object({})

export const AvailableNumberSummarySchema = t.Object(
  {
    PhoneNumber: t.Optional(t.Intersect([PhoneNumberSchema, t.Unknown()])),
    PhoneNumberCountryCode: t.Optional(t.Intersect([PhoneNumberCountryCodeSchema, t.Unknown()])),
    PhoneNumberType: t.Optional(t.Intersect([PhoneNumberTypeSchema, t.Unknown()])),
  },
  { description: 'Information about available phone numbers.' },
)

export const AvailableNumbersListSchema = t.Array(AvailableNumberSummarySchema)

export const SearchAvailablePhoneNumbersResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([LargeNextTokenSchema, t.Unknown()])),
  AvailableNumbersList: t.Optional(t.Intersect([AvailableNumbersListSchema, t.Unknown()])),
})

export const QueueSearchSummaryListSchema = t.Array(QueueSchema)

export const SearchQueuesResponseSchema = t.Object({
  Queues: t.Optional(t.Intersect([QueueSearchSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextToken2500Schema, t.Unknown()])),
  ApproximateTotalCount: t.Optional(t.Intersect([ApproximateTotalCountSchema, t.Unknown()])),
})

export const TagConditionSchema = t.Object(
  {
    TagKey: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TagValue: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'A leaf node condition which can be used to specify a tag condition, for example, <code>HAVE BPO = 123</code>. ',
  },
)

export const TagAndConditionListSchema = t.Array(TagConditionSchema)

export const TagOrConditionListSchema = t.Array(TagAndConditionListSchema)

export const ControlPlaneTagFilterSchema = t.Object(
  {
    OrConditions: t.Optional(t.Intersect([TagOrConditionListSchema, t.Unknown()])),
    AndConditions: t.Optional(t.Intersect([TagAndConditionListSchema, t.Unknown()])),
    TagCondition: t.Optional(t.Intersect([TagConditionSchema, t.Unknown()])),
  },
  {
    description:
      '<p>An object that can be used to specify Tag conditions inside the <code>SearchFilter</code>. This accepts an <code>OR</code> of <code>AND</code> (List of List) input where: </p> <ul> <li> <p>Top level list specifies conditions that need to be applied with <code>OR</code> operator</p> </li> <li> <p>Inner list specifies conditions that need to be applied with <code>AND</code> operator.</p> </li> </ul>',
  },
)

export const StringComparisonTypeSchema = t.UnionEnum(['STARTS_WITH', 'CONTAINS', 'EXACT'], {
  default: undefined,
})

export const StringConditionSchema = t.Object(
  {
    FieldName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ComparisonType: t.Optional(t.Intersect([StringComparisonTypeSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A leaf node condition which can be used to specify a string condition. </p> <note> <p>The currently supported value for <code>FieldName</code>: <code>name</code> </p> </note>',
  },
)

export const SearchableQueueTypeSchema = t.Literal('STANDARD')

export const QueueSearchConditionListSchema = t.Recursive((Self) =>
  t.Array(
    t.Object(
      {
        OrConditions: t.Optional(t.Intersect([Self, t.Unknown()])),
        AndConditions: t.Optional(t.Intersect([Self, t.Unknown()])),
        StringCondition: t.Optional(StringConditionSchema),
        QueueTypeCondition: t.Optional(t.Intersect([SearchableQueueTypeSchema, t.Unknown()])),
      },
      {
        description:
          '<p>The search criteria to be used to return queues.</p> <note> <p>The <code>name</code> and <code>description</code> fields support "contains" queries with a minimum of 2 characters and a maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results. </p> </note>',
      },
    ),
  ),
)

export const QueueSearchCriteriaSchema = t.Object(
  {
    OrConditions: t.Optional(t.Intersect([QueueSearchConditionListSchema, t.Unknown()])),
    AndConditions: t.Optional(t.Intersect([QueueSearchConditionListSchema, t.Unknown()])),
    StringCondition: t.Optional(StringConditionSchema),
    QueueTypeCondition: t.Optional(t.Intersect([SearchableQueueTypeSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The search criteria to be used to return queues.</p> <note> <p>The <code>name</code> and <code>description</code> fields support "contains" queries with a minimum of 2 characters and a maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results. </p> </note>',
  },
)

export const RoutingProfileListSchema = t.Array(RoutingProfileSchema)

export const SearchRoutingProfilesResponseSchema = t.Object({
  RoutingProfiles: t.Optional(t.Intersect([RoutingProfileListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextToken2500Schema, t.Unknown()])),
  ApproximateTotalCount: t.Optional(t.Intersect([ApproximateTotalCountSchema, t.Unknown()])),
})

export const RoutingProfileSearchConditionListSchema = t.Recursive((Self) =>
  t.Array(
    t.Object(
      {
        OrConditions: t.Optional(t.Intersect([Self, t.Unknown()])),
        AndConditions: t.Optional(t.Intersect([Self, t.Unknown()])),
        StringCondition: t.Optional(StringConditionSchema),
      },
      {
        description:
          '<p>The search criteria to be used to return routing profiles.</p> <note> <p>The <code>name</code> and <code>description</code> fields support "contains" queries with a minimum of 2 characters and a maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results. </p> </note>',
      },
    ),
  ),
)

export const RoutingProfileSearchCriteriaSchema = t.Object(
  {
    OrConditions: t.Optional(t.Intersect([RoutingProfileSearchConditionListSchema, t.Unknown()])),
    AndConditions: t.Optional(t.Intersect([RoutingProfileSearchConditionListSchema, t.Unknown()])),
    StringCondition: t.Optional(StringConditionSchema),
  },
  {
    description:
      '<p>The search criteria to be used to return routing profiles.</p> <note> <p>The <code>name</code> and <code>description</code> fields support "contains" queries with a minimum of 2 characters and a maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results. </p> </note>',
  },
)

export const SecurityProfileSearchSummarySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([SecurityProfileIdSchema, t.Unknown()])),
    OrganizationResourceId: t.Optional(t.Intersect([InstanceIdSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    SecurityProfileName: t.Optional(t.Intersect([SecurityProfileNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([SecurityProfileDescriptionSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { description: 'Information about the returned security profiles.' },
)

export const SecurityProfilesSearchSummaryListSchema = t.Array(SecurityProfileSearchSummarySchema)

export const SearchSecurityProfilesResponseSchema = t.Object({
  SecurityProfiles: t.Optional(t.Intersect([SecurityProfilesSearchSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextToken2500Schema, t.Unknown()])),
  ApproximateTotalCount: t.Optional(t.Intersect([ApproximateTotalCountSchema, t.Unknown()])),
})

export const SecurityProfileSearchConditionListSchema = t.Recursive((Self) =>
  t.Array(
    t.Object(
      {
        OrConditions: t.Optional(t.Intersect([Self, t.Unknown()])),
        AndConditions: t.Optional(t.Intersect([Self, t.Unknown()])),
        StringCondition: t.Optional(StringConditionSchema),
      },
      {
        description:
          '<p>The search criteria to be used to return security profiles.</p> <note> <p>The <code>name</code> field support "contains" queries with a minimum of 2 characters and maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results.</p> </note>',
      },
    ),
  ),
)

export const SecurityProfileSearchCriteriaSchema = t.Object(
  {
    OrConditions: t.Optional(t.Intersect([SecurityProfileSearchConditionListSchema, t.Unknown()])),
    AndConditions: t.Optional(t.Intersect([SecurityProfileSearchConditionListSchema, t.Unknown()])),
    StringCondition: t.Optional(StringConditionSchema),
  },
  {
    description:
      '<p>The search criteria to be used to return security profiles.</p> <note> <p>The <code>name</code> field support "contains" queries with a minimum of 2 characters and maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results.</p> </note>',
  },
)

export const UserIdentityInfoLiteSchema = t.Object(
  {
    FirstName: t.Optional(t.Intersect([AgentFirstNameSchema, t.Unknown()])),
    LastName: t.Optional(t.Intersect([AgentLastNameSchema, t.Unknown()])),
  },
  { description: "The user's first name and last name." },
)

export const UserSearchSummarySchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    DirectoryUserId: t.Optional(t.Intersect([DirectoryUserIdSchema, t.Unknown()])),
    HierarchyGroupId: t.Optional(t.Intersect([HierarchyGroupIdSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([UserIdSchema, t.Unknown()])),
    IdentityInfo: t.Optional(t.Intersect([UserIdentityInfoLiteSchema, t.Unknown()])),
    PhoneConfig: t.Optional(UserPhoneConfigSchema),
    RoutingProfileId: t.Optional(t.Intersect([RoutingProfileIdSchema, t.Unknown()])),
    SecurityProfileIds: t.Optional(t.Intersect([SecurityProfileIdsSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    Username: t.Optional(t.Intersect([AgentUsernameSchema, t.Unknown()])),
  },
  { description: 'Information about the returned users.' },
)

export const UserSearchSummaryListSchema = t.Array(UserSearchSummarySchema)

export const SearchUsersResponseSchema = t.Object({
  Users: t.Optional(t.Intersect([UserSearchSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextToken2500Schema, t.Unknown()])),
  ApproximateTotalCount: t.Optional(t.Intersect([ApproximateTotalCountSchema, t.Unknown()])),
})

export const HierarchyGroupMatchTypeSchema = t.UnionEnum(['EXACT', 'WITH_CHILD_GROUPS'], {
  default: undefined,
})

export const HierarchyGroupConditionSchema = t.Object(
  {
    Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    HierarchyGroupMatchType: t.Optional(t.Intersect([HierarchyGroupMatchTypeSchema, t.Unknown()])),
  },
  {
    description: 'A leaf node condition which can be used to specify a hierarchy group condition.',
  },
)

export const UserSearchConditionListSchema = t.Recursive((Self) =>
  t.Array(
    t.Object(
      {
        OrConditions: t.Optional(t.Intersect([Self, t.Unknown()])),
        AndConditions: t.Optional(t.Intersect([Self, t.Unknown()])),
        StringCondition: t.Optional(t.Intersect([StringConditionSchema, t.Unknown()])),
        HierarchyGroupCondition: t.Optional(
          t.Intersect([HierarchyGroupConditionSchema, t.Unknown()]),
        ),
      },
      {
        description:
          '<p>The search criteria to be used to return users.</p> <note> <p>The <code>name</code> and <code>description</code> fields support "contains" queries with a minimum of 2 characters and a maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results. </p> </note>',
      },
    ),
  ),
)

export const UserSearchCriteriaSchema = t.Object(
  {
    OrConditions: t.Optional(t.Intersect([UserSearchConditionListSchema, t.Unknown()])),
    AndConditions: t.Optional(t.Intersect([UserSearchConditionListSchema, t.Unknown()])),
    StringCondition: t.Optional(t.Intersect([StringConditionSchema, t.Unknown()])),
    HierarchyGroupCondition: t.Optional(t.Intersect([HierarchyGroupConditionSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The search criteria to be used to return users.</p> <note> <p>The <code>name</code> and <code>description</code> fields support "contains" queries with a minimum of 2 characters and a maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results. </p> </note>',
  },
)

export const VocabularySummarySchema = t.Object(
  {
    Name: t.Intersect([VocabularyNameSchema, t.Unknown()]),
    Id: t.Intersect([VocabularyIdSchema, t.Unknown()]),
    Arn: t.Intersect([ARNSchema, t.Unknown()]),
    LanguageCode: t.Intersect([VocabularyLanguageCodeSchema, t.Unknown()]),
    State: t.Intersect([VocabularyStateSchema, t.Unknown()]),
    LastModifiedTime: t.Intersect([VocabularyLastModifiedTimeSchema, t.Unknown()]),
    FailureReason: t.Optional(t.Intersect([VocabularyFailureReasonSchema, t.Unknown()])),
  },
  { description: 'Contains summary information about the custom vocabulary.' },
)

export const VocabularySummaryListSchema = t.Array(VocabularySummarySchema)

export const SearchVocabulariesResponseSchema = t.Object({
  VocabularySummaryList: t.Optional(t.Intersect([VocabularySummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([VocabularyNextTokenSchema, t.Unknown()])),
})

export const StartChatContactResponseSchema = t.Object({
  ContactId: t.Optional(t.Intersect([ContactIdSchema, t.Unknown()])),
  ParticipantId: t.Optional(t.Intersect([ParticipantIdSchema, t.Unknown()])),
  ParticipantToken: t.Optional(t.Intersect([ParticipantTokenSchema, t.Unknown()])),
  ContinuedFromContactId: t.Optional(t.Intersect([ContactIdSchema, t.Unknown()])),
})

export const ChatContentTypeSchema = t.String({ minLength: 1, maxLength: 100 })

export const ChatContentSchema = t.String({ minLength: 1, maxLength: 16384 })

export const SupportedMessagingContentTypeSchema = t.String({ minLength: 1, maxLength: 100 })

export const RehydrationTypeSchema = t.UnionEnum(['ENTIRE_PAST_SESSION', 'FROM_SEGMENT'], {
  default: undefined,
})

export const StartContactRecordingResponseSchema = t.Object({})

export const VoiceRecordingTrackSchema = t.UnionEnum(['FROM_AGENT', 'TO_AGENT', 'ALL'], {
  default: undefined,
})

export const StreamingIdSchema = t.String({ minLength: 1, maxLength: 100 })

export const StartContactStreamingResponseSchema = t.Object({
  StreamingId: t.Intersect([StreamingIdSchema, t.Unknown()]),
})

export const ChatStreamingEndpointARNSchema = t.String({ minLength: 1, maxLength: 350 })

export const StartOutboundVoiceContactResponseSchema = t.Object({
  ContactId: t.Optional(t.Intersect([ContactIdSchema, t.Unknown()])),
})

export const BooleanSchema = t.Boolean()

export const DestinationNotAllowedExceptionSchema = t.Unknown()

export const OutboundContactNotPermittedExceptionSchema = t.Unknown()

export const StartTaskContactResponseSchema = t.Object({
  ContactId: t.Optional(t.Intersect([ContactIdSchema, t.Unknown()])),
})

export const StopContactResponseSchema = t.Object({})

export const ContactNotFoundExceptionSchema = t.Unknown()

export const StopContactRecordingResponseSchema = t.Object({})

export const StopContactStreamingResponseSchema = t.Object({})

export const SuspendContactRecordingResponseSchema = t.Object({})

export const TransferContactResponseSchema = t.Object({
  ContactId: t.Optional(t.Intersect([ContactIdSchema, t.Unknown()])),
  ContactArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
})

export const TagKeySchema = t.String({
  pattern: '^(?!aws:)[a-zA-Z+-=._:/]+$',
  minLength: 1,
  maxLength: 128,
})

export const UpdateContactResponseSchema = t.Object({})

export const UpdateContactAttributesResponseSchema = t.Object({})

export const UpdateContactFlowContentResponseSchema = t.Object({})

export const UpdateContactFlowMetadataResponseSchema = t.Object({})

export const UpdateContactFlowModuleContentResponseSchema = t.Object({})

export const UpdateContactFlowModuleMetadataResponseSchema = t.Object({})

export const UpdateContactFlowNameResponseSchema = t.Object({})

export const UpdateContactScheduleResponseSchema = t.Object({})

export const UpdateParticipantRoleConfigResponseSchema = t.Object({})

export const TimerEligibleParticipantRolesSchema = t.UnionEnum(['CUSTOMER', 'AGENT'], {
  default: undefined,
})

export const ParticipantTimerTypeSchema = t.UnionEnum(['IDLE', 'DISCONNECT_NONCUSTOMER'], {
  default: undefined,
})

export const ParticipantTimerActionSchema = t.Literal('Unset')

export const ParticipantTimerDurationInMinutesSchema = t.Integer({ minimum: 2, maximum: 480 })

export const ParticipantTimerValueSchema = t.Object(
  {
    ParticipantTimerAction: t.Optional(t.Intersect([ParticipantTimerActionSchema, t.Unknown()])),
    ParticipantTimerDurationInMinutes: t.Optional(
      t.Intersect([ParticipantTimerDurationInMinutesSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>The value of the timer. Either the timer action (<code>Unset</code> to delete the timer), or the duration of the timer in minutes. Only one value can be set.</p> <p>For more information about how chat timeouts work, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/setup-chat-timeouts.html">Set up chat timeouts for human participants</a>. </p>',
  },
)

export const ParticipantTimerConfigurationSchema = t.Object(
  {
    ParticipantRole: t.Intersect([TimerEligibleParticipantRolesSchema, t.Unknown()]),
    TimerType: t.Intersect([ParticipantTimerTypeSchema, t.Unknown()]),
    TimerValue: t.Intersect([ParticipantTimerValueSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Configuration information for the timer. After the timer configuration is set, it persists for the duration of the chat. It persists across new contacts in the chain, for example, transfer contacts.</p> <p>For more information about how chat timeouts work, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/setup-chat-timeouts.html">Set up chat timeouts for human participants</a>. </p>',
  },
)

export const ParticipantTimerConfigListSchema = t.Array(ParticipantTimerConfigurationSchema, {
  minItems: 1,
  maxItems: 6,
})

export const ChatParticipantRoleConfigSchema = t.Object(
  { ParticipantTimerConfigList: t.Intersect([ParticipantTimerConfigListSchema, t.Unknown()]) },
  { description: 'Configuration information for the chat participant role.' },
)

export const UpdatePhoneNumberResponseSchema = t.Object({
  PhoneNumberId: t.Optional(t.Intersect([PhoneNumberIdSchema, t.Unknown()])),
  PhoneNumberArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
})

export const UpdateTaskTemplateResponseSchema = t.Object({
  InstanceId: t.Optional(t.Intersect([InstanceIdSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([TaskTemplateIdSchema, t.Unknown()])),
  Arn: t.Optional(t.Intersect([TaskTemplateArnSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([TaskTemplateNameSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([TaskTemplateDescriptionSchema, t.Unknown()])),
  ContactFlowId: t.Optional(t.Intersect([ContactFlowIdSchema, t.Unknown()])),
  Constraints: t.Optional(t.Intersect([TaskTemplateConstraintsSchema, t.Unknown()])),
  Defaults: t.Optional(t.Intersect([TaskTemplateDefaultsSchema, t.Unknown()])),
  Fields: t.Optional(t.Intersect([TaskTemplateFieldsSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([TaskTemplateStatusSchema, t.Unknown()])),
  LastModifiedTime: t.Optional(t.Intersect([Timestamp2Schema, t.Unknown()])),
  CreatedTime: t.Optional(t.Intersect([Timestamp2Schema, t.Unknown()])),
})

export const UpdateTrafficDistributionResponseSchema = t.Object({})

export const HierarchyLevelUpdateSchema = t.Object(
  { Name: t.Intersect([HierarchyLevelNameSchema, t.Unknown()]) },
  { description: 'Contains information about the hierarchy level to update.' },
)

export const AgentStatusTypesSchema = t.Array(AgentStatusTypeSchema, { maxItems: 3 })

export const AllowedMonitorCapabilitiesSchema = t.Array(MonitorCapabilitySchema, { maxItems: 2 })

export const AnswerMachineDetectionConfigSchema = t.Object(
  {
    EnableAnswerMachineDetection: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AwaitAnswerMachinePrompt: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Configuration of the answering machine detection.' },
)

export const AssociateApprovedOriginRequestSchema = t.Object(
  { Origin: t.Intersect([OriginSchema, t.Unknown()]) },
  { title: 'AssociateApprovedOriginRequest' },
)

export const AssociateBotRequestSchema = t.Object(
  {
    LexBot: t.Optional(LexBotSchema),
    LexV2Bot: t.Optional(t.Intersect([LexV2BotSchema, t.Unknown()])),
  },
  { title: 'AssociateBotRequest' },
)

export const AssociateDefaultVocabularyRequestSchema = t.Object(
  { VocabularyId: t.Optional(t.Intersect([VocabularyIdSchema, t.Unknown()])) },
  { title: 'AssociateDefaultVocabularyRequest' },
)

export const InstanceStorageResourceTypeSchema = t.UnionEnum(
  [
    'CHAT_TRANSCRIPTS',
    'CALL_RECORDINGS',
    'SCHEDULED_REPORTS',
    'MEDIA_STREAMS',
    'CONTACT_TRACE_RECORDS',
    'AGENT_EVENTS',
    'REAL_TIME_CONTACT_ANALYSIS_SEGMENTS',
    'ATTACHMENTS',
    'CONTACT_EVALUATIONS',
  ],
  { default: undefined },
)

export const AssociateInstanceStorageConfigRequestSchema = t.Object(
  {
    ResourceType: t.Intersect([InstanceStorageResourceTypeSchema, t.Unknown()]),
    StorageConfig: t.Intersect([InstanceStorageConfigSchema, t.Unknown()]),
  },
  { title: 'AssociateInstanceStorageConfigRequest' },
)

export const AssociateLambdaFunctionRequestSchema = t.Object(
  { FunctionArn: t.Intersect([FunctionArnSchema, t.Unknown()]) },
  { title: 'AssociateLambdaFunctionRequest' },
)

export const AssociateLexBotRequestSchema = t.Object(
  { LexBot: t.Intersect([LexBotSchema, t.Unknown()]) },
  { title: 'AssociateLexBotRequest' },
)

export const AssociatePhoneNumberContactFlowRequestSchema = t.Object(
  {
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
    ContactFlowId: t.Intersect([ContactFlowIdSchema, t.Unknown()]),
  },
  { title: 'AssociatePhoneNumberContactFlowRequest' },
)

export const QuickConnectsListSchema = t.Array(QuickConnectIdSchema, { minItems: 1, maxItems: 50 })

export const AssociateQueueQuickConnectsRequestSchema = t.Object(
  { QuickConnectIds: t.Intersect([QuickConnectsListSchema, t.Unknown()]) },
  { title: 'AssociateQueueQuickConnectsRequest' },
)

export const RoutingProfileQueueConfigListSchema = t.Array(RoutingProfileQueueConfigSchema, {
  minItems: 1,
  maxItems: 10,
})

export const AssociateRoutingProfileQueuesRequestSchema = t.Object(
  { QueueConfigs: t.Intersect([RoutingProfileQueueConfigListSchema, t.Unknown()]) },
  { title: 'AssociateRoutingProfileQueuesRequest' },
)

export const AssociateSecurityKeyRequestSchema = t.Object(
  { Key: t.Intersect([PEMSchema, t.Unknown()]) },
  { title: 'AssociateSecurityKeyRequest' },
)

export const AttributeNameSchema = t.String({ minLength: 1, maxLength: 32767 })

export const CampaignIdSchema = t.String({ minLength: 1, maxLength: 100 })

export const ChatDurationInMinutesSchema = t.Integer({ minimum: 60, maximum: 10080 })

export const ChatMessageSchema = t.Object(
  {
    ContentType: t.Intersect([ChatContentTypeSchema, t.Unknown()]),
    Content: t.Intersect([ChatContentSchema, t.Unknown()]),
  },
  { description: 'A chat message.' },
)

export const ChatStreamingConfigurationSchema = t.Object(
  { StreamingEndpointArn: t.Intersect([ChatStreamingEndpointARNSchema, t.Unknown()]) },
  { description: 'The streaming configuration, such as the Amazon SNS streaming endpoint.' },
)

export const ClientTokenSchema = t.String({ maxLength: 500 })

export const ClaimPhoneNumberRequestSchema = t.Object(
  {
    TargetArn: t.Intersect([ARNSchema, t.Unknown()]),
    PhoneNumber: t.Intersect([PhoneNumberSchema, t.Unknown()]),
    PhoneNumberDescription: t.Optional(t.Intersect([PhoneNumberDescriptionSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
  },
  { title: 'ClaimPhoneNumberRequest' },
)

export const ContactFlowTypesSchema = t.Array(ContactFlowTypeSchema, { maxItems: 10 })

export const CreateAgentStatusRequestSchema = t.Object(
  {
    Name: t.Intersect([AgentStatusNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([AgentStatusDescriptionSchema, t.Unknown()])),
    State: t.Intersect([AgentStatusStateSchema, t.Unknown()]),
    DisplayOrder: t.Optional(t.Intersect([AgentStatusOrderNumberSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateAgentStatusRequest' },
)

export const CreateContactFlowModuleRequestSchema = t.Object(
  {
    Name: t.Intersect([ContactFlowModuleNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([ContactFlowModuleDescriptionSchema, t.Unknown()])),
    Content: t.Intersect([ContactFlowModuleContentSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
  },
  { title: 'CreateContactFlowModuleRequest' },
)

export const CreateContactFlowRequestSchema = t.Object(
  {
    Name: t.Intersect([ContactFlowNameSchema, t.Unknown()]),
    Type: t.Intersect([ContactFlowTypeSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([ContactFlowDescriptionSchema, t.Unknown()])),
    Content: t.Intersect([ContactFlowContentSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateContactFlowRequest' },
)

export const CreateHoursOfOperationRequestSchema = t.Object(
  {
    Name: t.Intersect([CommonNameLength127Schema, t.Unknown()]),
    Description: t.Optional(t.Intersect([HoursOfOperationDescriptionSchema, t.Unknown()])),
    TimeZone: t.Intersect([TimeZoneSchema, t.Unknown()]),
    Config: t.Intersect([HoursOfOperationConfigListSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateHoursOfOperationRequest' },
)

export const DirectoryIdSchema = t.String({
  pattern: '^d-[0-9a-f]{10}$',
  minLength: 12,
  maxLength: 12,
})

export const CreateInstanceRequestSchema = t.Object(
  {
    ClientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    IdentityManagementType: t.Intersect([DirectoryTypeSchema, t.Unknown()]),
    InstanceAlias: t.Optional(t.Intersect([DirectoryAliasSchema, t.Unknown()])),
    DirectoryId: t.Optional(t.Intersect([DirectoryIdSchema, t.Unknown()])),
    InboundCallsEnabled: t.Intersect([InboundCallsEnabledSchema, t.Unknown()]),
    OutboundCallsEnabled: t.Intersect([OutboundCallsEnabledSchema, t.Unknown()]),
  },
  { title: 'CreateInstanceRequest' },
)

export const CreateIntegrationAssociationRequestSchema = t.Object(
  {
    IntegrationType: t.Intersect([IntegrationTypeSchema, t.Unknown()]),
    IntegrationArn: t.Intersect([ARNSchema, t.Unknown()]),
    SourceApplicationUrl: t.Optional(t.Intersect([URISchema, t.Unknown()])),
    SourceApplicationName: t.Optional(t.Intersect([SourceApplicationNameSchema, t.Unknown()])),
    SourceType: t.Optional(t.Intersect([SourceTypeSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateIntegrationAssociationRequest' },
)

export const ParticipantDetailsToAddSchema = t.Object(
  {
    ParticipantRole: t.Optional(t.Intersect([ParticipantRoleSchema, t.Unknown()])),
    DisplayName: t.Optional(t.Intersect([DisplayNameSchema, t.Unknown()])),
  },
  { description: 'The details to add for the participant.' },
)

export const CreateParticipantRequestSchema = t.Object(
  {
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
    ContactId: t.Intersect([ContactIdSchema, t.Unknown()]),
    ClientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    ParticipantDetails: t.Intersect([ParticipantDetailsToAddSchema, t.Unknown()]),
  },
  { title: 'CreateParticipantRequest' },
)

export const CreateQueueRequestSchema = t.Object(
  {
    Name: t.Intersect([CommonNameLength127Schema, t.Unknown()]),
    Description: t.Optional(t.Intersect([QueueDescriptionSchema, t.Unknown()])),
    OutboundCallerConfig: t.Optional(t.Intersect([OutboundCallerConfigSchema, t.Unknown()])),
    HoursOfOperationId: t.Intersect([HoursOfOperationIdSchema, t.Unknown()]),
    MaxContacts: t.Optional(t.Intersect([QueueMaxContactsSchema, t.Unknown()])),
    QuickConnectIds: t.Optional(t.Intersect([QuickConnectsListSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateQueueRequest' },
)

export const CreateQuickConnectRequestSchema = t.Object(
  {
    Name: t.Intersect([QuickConnectNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([QuickConnectDescriptionSchema, t.Unknown()])),
    QuickConnectConfig: t.Intersect([QuickConnectConfigSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateQuickConnectRequest' },
)

export const CreateRoutingProfileRequestSchema = t.Object(
  {
    Name: t.Intersect([RoutingProfileNameSchema, t.Unknown()]),
    Description: t.Intersect([RoutingProfileDescriptionSchema, t.Unknown()]),
    DefaultOutboundQueueId: t.Intersect([QueueIdSchema, t.Unknown()]),
    QueueConfigs: t.Optional(t.Intersect([RoutingProfileQueueConfigListSchema, t.Unknown()])),
    MediaConcurrencies: t.Intersect([MediaConcurrenciesSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateRoutingProfileRequest' },
)

export const CreateRuleRequestSchema = t.Object(
  {
    Name: t.Intersect([RuleNameSchema, t.Unknown()]),
    TriggerEventSource: t.Intersect([RuleTriggerEventSourceSchema, t.Unknown()]),
    Function: t.Intersect([RuleFunctionSchema, t.Unknown()]),
    Actions: t.Intersect([RuleActionsSchema, t.Unknown()]),
    PublishStatus: t.Intersect([RulePublishStatusSchema, t.Unknown()]),
    ClientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
  },
  { title: 'CreateRuleRequest' },
)

export const CreateSecurityProfileNameSchema = t.String({
  pattern: '^[ a-zA-Z0-9_@-]+$',
  minLength: 1,
  maxLength: 127,
})

export const CreateSecurityProfileRequestSchema = t.Object(
  {
    SecurityProfileName: t.Intersect([CreateSecurityProfileNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([SecurityProfileDescriptionSchema, t.Unknown()])),
    Permissions: t.Optional(t.Intersect([PermissionsListSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    AllowedAccessControlTags: t.Optional(
      t.Intersect([AllowedAccessControlTagsSchema, t.Unknown()]),
    ),
    TagRestrictedResources: t.Optional(t.Intersect([TagRestrictedResourceListSchema, t.Unknown()])),
  },
  { title: 'CreateSecurityProfileRequest' },
)

export const CreateTaskTemplateRequestSchema = t.Object(
  {
    Name: t.Intersect([TaskTemplateNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([TaskTemplateDescriptionSchema, t.Unknown()])),
    ContactFlowId: t.Optional(t.Intersect([ContactFlowIdSchema, t.Unknown()])),
    Constraints: t.Optional(t.Intersect([TaskTemplateConstraintsSchema, t.Unknown()])),
    Defaults: t.Optional(t.Intersect([TaskTemplateDefaultsSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([TaskTemplateStatusSchema, t.Unknown()])),
    Fields: t.Intersect([TaskTemplateFieldsSchema, t.Unknown()]),
    ClientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
  },
  { title: 'CreateTaskTemplateRequest' },
)

export const InstanceIdOrArnSchema = t.String({
  pattern:
    '^(arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z]+-[0-9]{1}:[0-9]{1,20}:instance/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
  minLength: 1,
  maxLength: 250,
})

export const CreateTrafficDistributionGroupRequestSchema = t.Object(
  {
    Name: t.Intersect([Name128Schema, t.Unknown()]),
    Description: t.Optional(t.Intersect([Description250Schema, t.Unknown()])),
    InstanceId: t.Intersect([InstanceIdOrArnSchema, t.Unknown()]),
    ClientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateTrafficDistributionGroupRequest' },
)

export const CreateUseCaseRequestSchema = t.Object(
  {
    UseCaseType: t.Intersect([UseCaseTypeSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateUseCaseRequest' },
)

export const CreateUserHierarchyGroupRequestSchema = t.Object(
  {
    Name: t.Intersect([HierarchyGroupNameSchema, t.Unknown()]),
    ParentGroupId: t.Optional(t.Intersect([HierarchyGroupIdSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateUserHierarchyGroupRequest' },
)

export const PasswordSchema = t.String({
  pattern: '/^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)[a-zA-Z\\d\\S]{8,64}$/',
})

export const CreateUserRequestSchema = t.Object(
  {
    Username: t.Intersect([AgentUsernameSchema, t.Unknown()]),
    Password: t.Optional(t.Intersect([PasswordSchema, t.Unknown()])),
    IdentityInfo: t.Optional(t.Intersect([UserIdentityInfoSchema, t.Unknown()])),
    PhoneConfig: t.Intersect([UserPhoneConfigSchema, t.Unknown()]),
    DirectoryUserId: t.Optional(t.Intersect([DirectoryUserIdSchema, t.Unknown()])),
    SecurityProfileIds: t.Intersect([SecurityProfileIdsSchema, t.Unknown()]),
    RoutingProfileId: t.Intersect([RoutingProfileIdSchema, t.Unknown()]),
    HierarchyGroupId: t.Optional(t.Intersect([HierarchyGroupIdSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateUserRequest' },
)

export const CreateVocabularyRequestSchema = t.Object(
  {
    ClientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    VocabularyName: t.Intersect([VocabularyNameSchema, t.Unknown()]),
    LanguageCode: t.Intersect([VocabularyLanguageCodeSchema, t.Unknown()]),
    Content: t.Intersect([VocabularyContentSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateVocabularyRequest' },
)

export const CurrentMetricSortCriteriaMaxOneSchema = t.Array(CurrentMetricSortCriteriaSchema, {
  minItems: 0,
  maxItems: 1,
})

export const CurrentMetricsSchema = t.Array(CurrentMetricSchema)

export const DeleteContactFlowModuleRequestSchema = t.Object(
  {},
  { title: 'DeleteContactFlowModuleRequest' },
)

export const DeleteContactFlowRequestSchema = t.Object({}, { title: 'DeleteContactFlowRequest' })

export const DeleteHoursOfOperationRequestSchema = t.Object(
  {},
  { title: 'DeleteHoursOfOperationRequest' },
)

export const DeleteInstanceRequestSchema = t.Object({}, { title: 'DeleteInstanceRequest' })

export const DeleteIntegrationAssociationRequestSchema = t.Object(
  {},
  { title: 'DeleteIntegrationAssociationRequest' },
)

export const DeleteQuickConnectRequestSchema = t.Object({}, { title: 'DeleteQuickConnectRequest' })

export const DeleteRuleRequestSchema = t.Object({}, { title: 'DeleteRuleRequest' })

export const DeleteSecurityProfileRequestSchema = t.Object(
  {},
  { title: 'DeleteSecurityProfileRequest' },
)

export const DeleteTaskTemplateRequestSchema = t.Object({}, { title: 'DeleteTaskTemplateRequest' })

export const TrafficDistributionGroupIdOrArnSchema = t.String({
  pattern:
    '^(arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z-]+-[0-9]{1}:[0-9]{1,20}:traffic-distribution-group/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
})

export const DeleteTrafficDistributionGroupRequestSchema = t.Object(
  {},
  { title: 'DeleteTrafficDistributionGroupRequest' },
)

export const DeleteUseCaseRequestSchema = t.Object({}, { title: 'DeleteUseCaseRequest' })

export const DeleteUserHierarchyGroupRequestSchema = t.Object(
  {},
  { title: 'DeleteUserHierarchyGroupRequest' },
)

export const DeleteUserRequestSchema = t.Object({}, { title: 'DeleteUserRequest' })

export const DeleteVocabularyRequestSchema = t.Object({}, { title: 'DeleteVocabularyRequest' })

export const DescribeAgentStatusRequestSchema = t.Object(
  {},
  { title: 'DescribeAgentStatusRequest' },
)

export const DescribeContactFlowModuleRequestSchema = t.Object(
  {},
  { title: 'DescribeContactFlowModuleRequest' },
)

export const DescribeContactFlowRequestSchema = t.Object(
  {},
  { title: 'DescribeContactFlowRequest' },
)

export const DescribeContactRequestSchema = t.Object({}, { title: 'DescribeContactRequest' })

export const DescribeHoursOfOperationRequestSchema = t.Object(
  {},
  { title: 'DescribeHoursOfOperationRequest' },
)

export const DescribeInstanceAttributeRequestSchema = t.Object(
  {},
  { title: 'DescribeInstanceAttributeRequest' },
)

export const DescribeInstanceRequestSchema = t.Object({}, { title: 'DescribeInstanceRequest' })

export const DescribeInstanceStorageConfigRequestSchema = t.Object(
  {},
  { title: 'DescribeInstanceStorageConfigRequest' },
)

export const DescribePhoneNumberRequestSchema = t.Object(
  {},
  { title: 'DescribePhoneNumberRequest' },
)

export const DescribeQueueRequestSchema = t.Object({}, { title: 'DescribeQueueRequest' })

export const DescribeQuickConnectRequestSchema = t.Object(
  {},
  { title: 'DescribeQuickConnectRequest' },
)

export const DescribeRoutingProfileRequestSchema = t.Object(
  {},
  { title: 'DescribeRoutingProfileRequest' },
)

export const DescribeRuleRequestSchema = t.Object({}, { title: 'DescribeRuleRequest' })

export const DescribeSecurityProfileRequestSchema = t.Object(
  {},
  { title: 'DescribeSecurityProfileRequest' },
)

export const DescribeTrafficDistributionGroupRequestSchema = t.Object(
  {},
  { title: 'DescribeTrafficDistributionGroupRequest' },
)

export const DescribeUserHierarchyGroupRequestSchema = t.Object(
  {},
  { title: 'DescribeUserHierarchyGroupRequest' },
)

export const DescribeUserHierarchyStructureRequestSchema = t.Object(
  {},
  { title: 'DescribeUserHierarchyStructureRequest' },
)

export const DescribeUserRequestSchema = t.Object({}, { title: 'DescribeUserRequest' })

export const DescribeVocabularyRequestSchema = t.Object({}, { title: 'DescribeVocabularyRequest' })

export const DimensionsV2KeySchema = t.String()

export const DisassociateApprovedOriginRequestSchema = t.Object(
  {},
  { title: 'DisassociateApprovedOriginRequest' },
)

export const DisassociateBotRequestSchema = t.Object(
  {
    LexBot: t.Optional(LexBotSchema),
    LexV2Bot: t.Optional(t.Intersect([LexV2BotSchema, t.Unknown()])),
  },
  { title: 'DisassociateBotRequest' },
)

export const DisassociateInstanceStorageConfigRequestSchema = t.Object(
  {},
  { title: 'DisassociateInstanceStorageConfigRequest' },
)

export const DisassociateLambdaFunctionRequestSchema = t.Object(
  {},
  { title: 'DisassociateLambdaFunctionRequest' },
)

export const DisassociateLexBotRequestSchema = t.Object({}, { title: 'DisassociateLexBotRequest' })

export const DisassociatePhoneNumberContactFlowRequestSchema = t.Object(
  {},
  { title: 'DisassociatePhoneNumberContactFlowRequest' },
)

export const DisassociateQueueQuickConnectsRequestSchema = t.Object(
  { QuickConnectIds: t.Intersect([QuickConnectsListSchema, t.Unknown()]) },
  { title: 'DisassociateQueueQuickConnectsRequest' },
)

export const RoutingProfileQueueReferenceListSchema = t.Array(RoutingProfileQueueReferenceSchema)

export const DisassociateRoutingProfileQueuesRequestSchema = t.Object(
  { QueueReferences: t.Intersect([RoutingProfileQueueReferenceListSchema, t.Unknown()]) },
  { title: 'DisassociateRoutingProfileQueuesRequest' },
)

export const DisassociateSecurityKeyRequestSchema = t.Object(
  {},
  { title: 'DisassociateSecurityKeyRequest' },
)

export const DismissUserContactRequestSchema = t.Object(
  { ContactId: t.Intersect([ContactIdSchema, t.Unknown()]) },
  { title: 'DismissUserContactRequest' },
)

export const FiltersSchema = t.Object(
  {
    Queues: t.Optional(t.Intersect([QueuesSchema, t.Unknown()])),
    Channels: t.Optional(t.Intersect([ChannelsSchema, t.Unknown()])),
    RoutingProfiles: t.Optional(t.Intersect([RoutingProfilesSchema, t.Unknown()])),
  },
  { description: 'Contains the filter to apply when retrieving metrics.' },
)

export const FiltersV2ListSchema = t.Array(FilterV2Schema, { minItems: 1, maxItems: 5 })

export const GetContactAttributesRequestSchema = t.Object(
  {},
  { title: 'GetContactAttributesRequest' },
)

export const GroupingsSchema = t.Array(GroupingSchema, { maxItems: 2 })

export const MaxResult100Schema = t.Integer({ minimum: 1, maximum: 100 })

export const GetCurrentMetricDataRequestSchema = t.Object(
  {
    Filters: t.Intersect([FiltersSchema, t.Unknown()]),
    Groupings: t.Optional(t.Intersect([GroupingsSchema, t.Unknown()])),
    CurrentMetrics: t.Intersect([CurrentMetricsSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResult100Schema, t.Unknown()])),
    SortCriteria: t.Optional(t.Intersect([CurrentMetricSortCriteriaMaxOneSchema, t.Unknown()])),
  },
  { title: 'GetCurrentMetricDataRequest' },
)

export const UserDataFiltersSchema = t.Object(
  {
    Queues: t.Optional(t.Intersect([QueuesSchema, t.Unknown()])),
    ContactFilter: t.Optional(t.Intersect([ContactFilterSchema, t.Unknown()])),
    RoutingProfiles: t.Optional(t.Intersect([RoutingProfilesSchema, t.Unknown()])),
    Agents: t.Optional(t.Intersect([AgentsMinOneMaxHundredSchema, t.Unknown()])),
    UserHierarchyGroups: t.Optional(t.Intersect([UserDataHierarchyGroupsSchema, t.Unknown()])),
  },
  { description: 'A filter for the user data.' },
)

export const GetCurrentUserDataRequestSchema = t.Object(
  {
    Filters: t.Intersect([UserDataFiltersSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResult100Schema, t.Unknown()])),
  },
  { title: 'GetCurrentUserDataRequest' },
)

export const GetFederationTokenRequestSchema = t.Object({}, { title: 'GetFederationTokenRequest' })

export const HistoricalMetricsSchema = t.Array(HistoricalMetricSchema)

export const GetMetricDataRequestSchema = t.Object(
  {
    StartTime: t.Intersect([Timestamp2Schema, t.Unknown()]),
    EndTime: t.Intersect([Timestamp2Schema, t.Unknown()]),
    Filters: t.Intersect([FiltersSchema, t.Unknown()]),
    Groupings: t.Optional(t.Intersect([GroupingsSchema, t.Unknown()])),
    HistoricalMetrics: t.Intersect([HistoricalMetricsSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResult100Schema, t.Unknown()])),
  },
  { title: 'GetMetricDataRequest' },
)

export const GroupingsV2Schema = t.Array(GroupingV2Schema, { maxItems: 2 })

export const MetricsV2Schema = t.Array(MetricV2Schema)

export const GetMetricDataV2RequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([ARNSchema, t.Unknown()]),
    StartTime: t.Intersect([TimestampSchema, t.Unknown()]),
    EndTime: t.Intersect([TimestampSchema, t.Unknown()]),
    Filters: t.Intersect([FiltersV2ListSchema, t.Unknown()]),
    Groupings: t.Optional(t.Intersect([GroupingsV2Schema, t.Unknown()])),
    Metrics: t.Intersect([MetricsV2Schema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextToken2500Schema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResult100Schema, t.Unknown()])),
  },
  { title: 'GetMetricDataV2Request' },
)

export const SnapshotVersionSchema = t.String()

export const GetTaskTemplateRequestSchema = t.Object({}, { title: 'GetTaskTemplateRequest' })

export const GetTrafficDistributionRequestSchema = t.Object(
  {},
  { title: 'GetTrafficDistributionRequest' },
)

export const HierarchyStructureUpdateSchema = t.Object(
  {
    LevelOne: t.Optional(t.Intersect([HierarchyLevelUpdateSchema, t.Unknown()])),
    LevelTwo: t.Optional(t.Intersect([HierarchyLevelUpdateSchema, t.Unknown()])),
    LevelThree: t.Optional(t.Intersect([HierarchyLevelUpdateSchema, t.Unknown()])),
    LevelFour: t.Optional(t.Intersect([HierarchyLevelUpdateSchema, t.Unknown()])),
    LevelFive: t.Optional(t.Intersect([HierarchyLevelUpdateSchema, t.Unknown()])),
  },
  { description: 'Contains information about the level hierarchy to update.' },
)

export const LexVersionSchema = t.UnionEnum(['V1', 'V2'], { default: undefined })

export const MaxResult1000Schema = t.Integer({ minimum: 1, maximum: 1000 })

export const ListAgentStatusRequestSchema = t.Object({}, { title: 'ListAgentStatusRequest' })

export const MaxResult25Schema = t.Integer({ minimum: 1, maximum: 25 })

export const ListApprovedOriginsRequestSchema = t.Object(
  {},
  { title: 'ListApprovedOriginsRequest' },
)

export const ListBotsRequestSchema = t.Object({}, { title: 'ListBotsRequest' })

export const ListContactFlowModulesRequestSchema = t.Object(
  {},
  { title: 'ListContactFlowModulesRequest' },
)

export const ListContactFlowsRequestSchema = t.Object({}, { title: 'ListContactFlowsRequest' })

export const ReferenceTypesSchema = t.Array(ReferenceTypeSchema, { maxItems: 6 })

export const ListContactReferencesRequestSchema = t.Object(
  {},
  { title: 'ListContactReferencesRequest' },
)

export const ListDefaultVocabulariesRequestSchema = t.Object(
  {
    LanguageCode: t.Optional(t.Intersect([VocabularyLanguageCodeSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResult100Schema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([VocabularyNextTokenSchema, t.Unknown()])),
  },
  { title: 'ListDefaultVocabulariesRequest' },
)

export const ListHoursOfOperationsRequestSchema = t.Object(
  {},
  { title: 'ListHoursOfOperationsRequest' },
)

export const MaxResult7Schema = t.Integer({ minimum: 1, maximum: 7 })

export const ListInstanceAttributesRequestSchema = t.Object(
  {},
  { title: 'ListInstanceAttributesRequest' },
)

export const MaxResult10Schema = t.Integer({ minimum: 1, maximum: 10 })

export const ListInstanceStorageConfigsRequestSchema = t.Object(
  {},
  { title: 'ListInstanceStorageConfigsRequest' },
)

export const ListInstancesRequestSchema = t.Object({}, { title: 'ListInstancesRequest' })

export const ListIntegrationAssociationsRequestSchema = t.Object(
  {},
  { title: 'ListIntegrationAssociationsRequest' },
)

export const ListLambdaFunctionsRequestSchema = t.Object(
  {},
  { title: 'ListLambdaFunctionsRequest' },
)

export const ListLexBotsRequestSchema = t.Object({}, { title: 'ListLexBotsRequest' })

export const PhoneNumberTypesSchema = t.Array(PhoneNumberTypeSchema, { maxItems: 2 })

export const PhoneNumberCountryCodesSchema = t.Array(PhoneNumberCountryCodeSchema, { maxItems: 10 })

export const ListPhoneNumbersRequestSchema = t.Object({}, { title: 'ListPhoneNumbersRequest' })

export const PhoneNumberPrefixSchema = t.String({ pattern: '\\\\+?[0-9]{1,11}' })

export const ListPhoneNumbersV2RequestSchema = t.Object(
  {
    TargetArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResult1000Schema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([LargeNextTokenSchema, t.Unknown()])),
    PhoneNumberCountryCodes: t.Optional(t.Intersect([PhoneNumberCountryCodesSchema, t.Unknown()])),
    PhoneNumberTypes: t.Optional(t.Intersect([PhoneNumberTypesSchema, t.Unknown()])),
    PhoneNumberPrefix: t.Optional(t.Intersect([PhoneNumberPrefixSchema, t.Unknown()])),
  },
  { title: 'ListPhoneNumbersV2Request' },
)

export const ListPromptsRequestSchema = t.Object({}, { title: 'ListPromptsRequest' })

export const ListQueueQuickConnectsRequestSchema = t.Object(
  {},
  { title: 'ListQueueQuickConnectsRequest' },
)

export const QueueTypesSchema = t.Array(QueueTypeSchema, { maxItems: 2 })

export const ListQueuesRequestSchema = t.Object({}, { title: 'ListQueuesRequest' })

export const QuickConnectTypesSchema = t.Array(QuickConnectTypeSchema, { maxItems: 3 })

export const ListQuickConnectsRequestSchema = t.Object({}, { title: 'ListQuickConnectsRequest' })

export const ListRoutingProfileQueuesRequestSchema = t.Object(
  {},
  { title: 'ListRoutingProfileQueuesRequest' },
)

export const ListRoutingProfilesRequestSchema = t.Object(
  {},
  { title: 'ListRoutingProfilesRequest' },
)

export const MaxResult200Schema = t.Integer({ minimum: 1, maximum: 200 })

export const ListRulesRequestSchema = t.Object({}, { title: 'ListRulesRequest' })

export const MaxResult2Schema = t.Integer({ minimum: 1, maximum: 2 })

export const ListSecurityKeysRequestSchema = t.Object({}, { title: 'ListSecurityKeysRequest' })

export const ListSecurityProfilePermissionsRequestSchema = t.Object(
  {},
  { title: 'ListSecurityProfilePermissionsRequest' },
)

export const ListSecurityProfilesRequestSchema = t.Object(
  {},
  { title: 'ListSecurityProfilesRequest' },
)

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const ListTaskTemplatesRequestSchema = t.Object({}, { title: 'ListTaskTemplatesRequest' })

export const ListTrafficDistributionGroupsRequestSchema = t.Object(
  {},
  { title: 'ListTrafficDistributionGroupsRequest' },
)

export const ListUseCasesRequestSchema = t.Object(
  {},
  {
    title: 'ListUseCasesRequest',
    description:
      'Provides summary information about the use cases for the specified integration association.',
  },
)

export const ListUserHierarchyGroupsRequestSchema = t.Object(
  {},
  { title: 'ListUserHierarchyGroupsRequest' },
)

export const ListUsersRequestSchema = t.Object({}, { title: 'ListUsersRequest' })

export const MonitorContactRequestSchema = t.Object(
  {
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
    ContactId: t.Intersect([ContactIdSchema, t.Unknown()]),
    UserId: t.Intersect([AgentResourceIdSchema, t.Unknown()]),
    AllowedMonitorCapabilities: t.Optional(
      t.Intersect([AllowedMonitorCapabilitiesSchema, t.Unknown()]),
    ),
    ClientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
  },
  { title: 'MonitorContactRequest' },
)

export const ParticipantDetailsSchema = t.Object(
  { DisplayName: t.Intersect([DisplayNameSchema, t.Unknown()]) },
  { description: "The customer's details." },
)

export const PersistentChatSchema = t.Object(
  {
    RehydrationType: t.Optional(t.Intersect([RehydrationTypeSchema, t.Unknown()])),
    SourceContactId: t.Optional(t.Intersect([ContactIdSchema, t.Unknown()])),
  },
  {
    description:
      'Enable persistent chats. For more information about enabling persistent chat, and for example use cases and how to configure for them, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/chat-persistence.html">Enable persistent chat</a>.',
  },
)

export const PutUserStatusRequestSchema = t.Object(
  { AgentStatusId: t.Intersect([AgentStatusIdSchema, t.Unknown()]) },
  { title: 'PutUserStatusRequest' },
)

export const QueueSearchFilterSchema = t.Object(
  { TagFilter: t.Optional(ControlPlaneTagFilterSchema) },
  { description: 'Filters to be applied to search results.' },
)

export const ReleasePhoneNumberRequestSchema = t.Object({}, { title: 'ReleasePhoneNumberRequest' })

export const ReplicateInstanceRequestSchema = t.Object(
  {
    ReplicaRegion: t.Intersect([AwsRegionSchema, t.Unknown()]),
    ClientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    ReplicaAlias: t.Intersect([DirectoryAliasSchema, t.Unknown()]),
  },
  { title: 'ReplicateInstanceRequest' },
)

export const ResumeContactRecordingRequestSchema = t.Object(
  {
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
    ContactId: t.Intersect([ContactIdSchema, t.Unknown()]),
    InitialContactId: t.Intersect([ContactIdSchema, t.Unknown()]),
  },
  { title: 'ResumeContactRecordingRequest' },
)

export const RoutingProfileSearchFilterSchema = t.Object(
  { TagFilter: t.Optional(ControlPlaneTagFilterSchema) },
  { description: 'Filters to be applied to search results.' },
)

export const SearchAvailablePhoneNumbersRequestSchema = t.Object(
  {
    TargetArn: t.Intersect([ARNSchema, t.Unknown()]),
    PhoneNumberCountryCode: t.Intersect([PhoneNumberCountryCodeSchema, t.Unknown()]),
    PhoneNumberType: t.Intersect([PhoneNumberTypeSchema, t.Unknown()]),
    PhoneNumberPrefix: t.Optional(t.Intersect([PhoneNumberPrefixSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResult10Schema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([LargeNextTokenSchema, t.Unknown()])),
  },
  { title: 'SearchAvailablePhoneNumbersRequest' },
)

export const SearchQueuesRequestSchema = t.Object(
  {
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextToken2500Schema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResult100Schema, t.Unknown()])),
    SearchFilter: t.Optional(t.Intersect([QueueSearchFilterSchema, t.Unknown()])),
    SearchCriteria: t.Optional(t.Intersect([QueueSearchCriteriaSchema, t.Unknown()])),
  },
  { title: 'SearchQueuesRequest' },
)

export const SearchRoutingProfilesRequestSchema = t.Object(
  {
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextToken2500Schema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResult100Schema, t.Unknown()])),
    SearchFilter: t.Optional(t.Intersect([RoutingProfileSearchFilterSchema, t.Unknown()])),
    SearchCriteria: t.Optional(t.Intersect([RoutingProfileSearchCriteriaSchema, t.Unknown()])),
  },
  { title: 'SearchRoutingProfilesRequest' },
)

export const SecurityProfilesSearchFilterSchema = t.Object(
  { TagFilter: t.Optional(ControlPlaneTagFilterSchema) },
  { description: 'Filters to be applied to search results.' },
)

export const SearchSecurityProfilesRequestSchema = t.Object(
  {
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextToken2500Schema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResult100Schema, t.Unknown()])),
    SearchCriteria: t.Optional(t.Intersect([SecurityProfileSearchCriteriaSchema, t.Unknown()])),
    SearchFilter: t.Optional(t.Intersect([SecurityProfilesSearchFilterSchema, t.Unknown()])),
  },
  { title: 'SearchSecurityProfilesRequest' },
)

export const UserSearchFilterSchema = t.Object(
  { TagFilter: t.Optional(ControlPlaneTagFilterSchema) },
  { description: 'Filters to be applied to search results.' },
)

export const SearchUsersRequestSchema = t.Object(
  {
    InstanceId: t.Optional(t.Intersect([InstanceIdSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextToken2500Schema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResult100Schema, t.Unknown()])),
    SearchFilter: t.Optional(t.Intersect([UserSearchFilterSchema, t.Unknown()])),
    SearchCriteria: t.Optional(UserSearchCriteriaSchema),
  },
  { title: 'SearchUsersRequest' },
)

export const SearchVocabulariesRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([MaxResult100Schema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([VocabularyNextTokenSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([VocabularyStateSchema, t.Unknown()])),
    NameStartsWith: t.Optional(t.Intersect([VocabularyNameSchema, t.Unknown()])),
    LanguageCode: t.Optional(t.Intersect([VocabularyLanguageCodeSchema, t.Unknown()])),
  },
  { title: 'SearchVocabulariesRequest' },
)

export const SecurityProfilePolicyKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const SupportedMessagingContentTypesSchema = t.Array(SupportedMessagingContentTypeSchema)

export const StartChatContactRequestSchema = t.Object(
  {
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
    ContactFlowId: t.Intersect([ContactFlowIdSchema, t.Unknown()]),
    Attributes: t.Optional(t.Intersect([AttributesSchema, t.Unknown()])),
    ParticipantDetails: t.Intersect([ParticipantDetailsSchema, t.Unknown()]),
    InitialMessage: t.Optional(t.Intersect([ChatMessageSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    ChatDurationInMinutes: t.Optional(t.Intersect([ChatDurationInMinutesSchema, t.Unknown()])),
    SupportedMessagingContentTypes: t.Optional(
      t.Intersect([SupportedMessagingContentTypesSchema, t.Unknown()]),
    ),
    PersistentChat: t.Optional(t.Intersect([PersistentChatSchema, t.Unknown()])),
    RelatedContactId: t.Optional(t.Intersect([ContactIdSchema, t.Unknown()])),
  },
  { title: 'StartChatContactRequest' },
)

export const VoiceRecordingConfigurationSchema = t.Object(
  { VoiceRecordingTrack: t.Optional(t.Intersect([VoiceRecordingTrackSchema, t.Unknown()])) },
  { description: 'Contains information about the recording configuration settings.' },
)

export const StartContactRecordingRequestSchema = t.Object(
  {
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
    ContactId: t.Intersect([ContactIdSchema, t.Unknown()]),
    InitialContactId: t.Intersect([ContactIdSchema, t.Unknown()]),
    VoiceRecordingConfiguration: t.Intersect([VoiceRecordingConfigurationSchema, t.Unknown()]),
  },
  { title: 'StartContactRecordingRequest' },
)

export const StartContactStreamingRequestSchema = t.Object(
  {
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
    ContactId: t.Intersect([ContactIdSchema, t.Unknown()]),
    ChatStreamingConfiguration: t.Intersect([ChatStreamingConfigurationSchema, t.Unknown()]),
    ClientToken: t.Intersect([ClientTokenSchema, t.Unknown()]),
  },
  { title: 'StartContactStreamingRequest' },
)

export const TrafficTypeSchema = t.UnionEnum(['GENERAL', 'CAMPAIGN'], { default: undefined })

export const StartOutboundVoiceContactRequestSchema = t.Object(
  {
    DestinationPhoneNumber: t.Intersect([PhoneNumberSchema, t.Unknown()]),
    ContactFlowId: t.Intersect([ContactFlowIdSchema, t.Unknown()]),
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
    ClientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    SourcePhoneNumber: t.Optional(t.Intersect([PhoneNumberSchema, t.Unknown()])),
    QueueId: t.Optional(t.Intersect([QueueIdSchema, t.Unknown()])),
    Attributes: t.Optional(t.Intersect([AttributesSchema, t.Unknown()])),
    AnswerMachineDetectionConfig: t.Optional(
      t.Intersect([AnswerMachineDetectionConfigSchema, t.Unknown()]),
    ),
    CampaignId: t.Optional(t.Intersect([CampaignIdSchema, t.Unknown()])),
    TrafficType: t.Optional(t.Intersect([TrafficTypeSchema, t.Unknown()])),
  },
  { title: 'StartOutboundVoiceContactRequest' },
)

export const StartTaskContactRequestSchema = t.Object(
  {
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
    PreviousContactId: t.Optional(t.Intersect([ContactIdSchema, t.Unknown()])),
    ContactFlowId: t.Optional(t.Intersect([ContactFlowIdSchema, t.Unknown()])),
    Attributes: t.Optional(t.Intersect([AttributesSchema, t.Unknown()])),
    Name: t.Intersect([NameSchema, t.Unknown()]),
    References: t.Optional(t.Intersect([ContactReferencesSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    ScheduledTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    TaskTemplateId: t.Optional(t.Intersect([TaskTemplateIdSchema, t.Unknown()])),
    QuickConnectId: t.Optional(t.Intersect([QuickConnectIdSchema, t.Unknown()])),
    RelatedContactId: t.Optional(t.Intersect([ContactIdSchema, t.Unknown()])),
  },
  { title: 'StartTaskContactRequest' },
)

export const StopContactRecordingRequestSchema = t.Object(
  {
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
    ContactId: t.Intersect([ContactIdSchema, t.Unknown()]),
    InitialContactId: t.Intersect([ContactIdSchema, t.Unknown()]),
  },
  { title: 'StopContactRecordingRequest' },
)

export const StopContactRequestSchema = t.Object(
  {
    ContactId: t.Intersect([ContactIdSchema, t.Unknown()]),
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
  },
  { title: 'StopContactRequest' },
)

export const StopContactStreamingRequestSchema = t.Object(
  {
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
    ContactId: t.Intersect([ContactIdSchema, t.Unknown()]),
    StreamingId: t.Intersect([StreamingIdSchema, t.Unknown()]),
  },
  { title: 'StopContactStreamingRequest' },
)

export const SuspendContactRecordingRequestSchema = t.Object(
  {
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
    ContactId: t.Intersect([ContactIdSchema, t.Unknown()]),
    InitialContactId: t.Intersect([ContactIdSchema, t.Unknown()]),
  },
  { title: 'SuspendContactRecordingRequest' },
)

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 1, maxItems: 50 })

export const TagResourceRequestSchema = t.Object(
  { tags: t.Intersect([TagMapSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const TransferContactRequestSchema = t.Object(
  {
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
    ContactId: t.Intersect([ContactIdSchema, t.Unknown()]),
    QueueId: t.Optional(t.Intersect([QueueIdSchema, t.Unknown()])),
    UserId: t.Optional(t.Intersect([AgentResourceIdSchema, t.Unknown()])),
    ContactFlowId: t.Intersect([ContactFlowIdSchema, t.Unknown()]),
    ClientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
  },
  { title: 'TransferContactRequest' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdateAgentStatusDescriptionSchema = t.String({ minLength: 0, maxLength: 250 })

export const UpdateAgentStatusRequestSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([AgentStatusNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([UpdateAgentStatusDescriptionSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([AgentStatusStateSchema, t.Unknown()])),
    DisplayOrder: t.Optional(t.Intersect([AgentStatusOrderNumberSchema, t.Unknown()])),
    ResetOrderNumber: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'UpdateAgentStatusRequest' },
)

export const UpdateContactAttributesRequestSchema = t.Object(
  {
    InitialContactId: t.Intersect([ContactIdSchema, t.Unknown()]),
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
    Attributes: t.Intersect([AttributesSchema, t.Unknown()]),
  },
  { title: 'UpdateContactAttributesRequest' },
)

export const UpdateContactFlowContentRequestSchema = t.Object(
  { Content: t.Intersect([ContactFlowContentSchema, t.Unknown()]) },
  { title: 'UpdateContactFlowContentRequest' },
)

export const UpdateContactFlowMetadataRequestSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([ContactFlowNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([ContactFlowDescriptionSchema, t.Unknown()])),
    ContactFlowState: t.Optional(t.Intersect([ContactFlowStateSchema, t.Unknown()])),
  },
  { title: 'UpdateContactFlowMetadataRequest' },
)

export const UpdateContactFlowModuleContentRequestSchema = t.Object(
  { Content: t.Intersect([ContactFlowModuleContentSchema, t.Unknown()]) },
  { title: 'UpdateContactFlowModuleContentRequest' },
)

export const UpdateContactFlowModuleMetadataRequestSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([ContactFlowModuleNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([ContactFlowModuleDescriptionSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([ContactFlowModuleStateSchema, t.Unknown()])),
  },
  { title: 'UpdateContactFlowModuleMetadataRequest' },
)

export const UpdateContactFlowNameRequestSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([ContactFlowNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([ContactFlowDescriptionSchema, t.Unknown()])),
  },
  { title: 'UpdateContactFlowNameRequest' },
)

export const UpdateContactRequestSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    References: t.Optional(t.Intersect([ContactReferencesSchema, t.Unknown()])),
  },
  { title: 'UpdateContactRequest' },
)

export const UpdateContactScheduleRequestSchema = t.Object(
  {
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
    ContactId: t.Intersect([ContactIdSchema, t.Unknown()]),
    ScheduledTime: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  { title: 'UpdateContactScheduleRequest' },
)

export const UpdateHoursOfOperationDescriptionSchema = t.String({ minLength: 0, maxLength: 250 })

export const UpdateHoursOfOperationRequestSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([CommonNameLength127Schema, t.Unknown()])),
    Description: t.Optional(t.Intersect([UpdateHoursOfOperationDescriptionSchema, t.Unknown()])),
    TimeZone: t.Optional(t.Intersect([TimeZoneSchema, t.Unknown()])),
    Config: t.Optional(t.Intersect([HoursOfOperationConfigListSchema, t.Unknown()])),
  },
  { title: 'UpdateHoursOfOperationRequest' },
)

export const UpdateInstanceAttributeRequestSchema = t.Object(
  { Value: t.Intersect([InstanceAttributeValueSchema, t.Unknown()]) },
  { title: 'UpdateInstanceAttributeRequest' },
)

export const UpdateInstanceStorageConfigRequestSchema = t.Object(
  { StorageConfig: InstanceStorageConfigSchema },
  { title: 'UpdateInstanceStorageConfigRequest' },
)

export const UpdateParticipantRoleConfigChannelInfoSchema = t.Object(
  { Chat: t.Optional(t.Intersect([ChatParticipantRoleConfigSchema, t.Unknown()])) },
  { description: 'Configuration information for the chat participant role.' },
)

export const UpdateParticipantRoleConfigRequestSchema = t.Object(
  {
    ChannelConfiguration: t.Intersect([UpdateParticipantRoleConfigChannelInfoSchema, t.Unknown()]),
  },
  { title: 'UpdateParticipantRoleConfigRequest' },
)

export const UpdatePhoneNumberRequestSchema = t.Object(
  {
    TargetArn: t.Intersect([ARNSchema, t.Unknown()]),
    ClientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
  },
  { title: 'UpdatePhoneNumberRequest' },
)

export const UpdateQueueHoursOfOperationRequestSchema = t.Object(
  { HoursOfOperationId: t.Intersect([HoursOfOperationIdSchema, t.Unknown()]) },
  { title: 'UpdateQueueHoursOfOperationRequest' },
)

export const UpdateQueueMaxContactsRequestSchema = t.Object(
  { MaxContacts: t.Optional(t.Intersect([QueueMaxContactsSchema, t.Unknown()])) },
  { title: 'UpdateQueueMaxContactsRequest' },
)

export const UpdateQueueNameRequestSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([CommonNameLength127Schema, t.Unknown()])),
    Description: t.Optional(t.Intersect([QueueDescriptionSchema, t.Unknown()])),
  },
  { title: 'UpdateQueueNameRequest' },
)

export const UpdateQueueOutboundCallerConfigRequestSchema = t.Object(
  { OutboundCallerConfig: t.Intersect([OutboundCallerConfigSchema, t.Unknown()]) },
  { title: 'UpdateQueueOutboundCallerConfigRequest' },
)

export const UpdateQueueStatusRequestSchema = t.Object(
  { Status: t.Intersect([QueueStatusSchema, t.Unknown()]) },
  { title: 'UpdateQueueStatusRequest' },
)

export const UpdateQuickConnectConfigRequestSchema = t.Object(
  { QuickConnectConfig: t.Intersect([QuickConnectConfigSchema, t.Unknown()]) },
  { title: 'UpdateQuickConnectConfigRequest' },
)

export const UpdateQuickConnectDescriptionSchema = t.String({ minLength: 0, maxLength: 250 })

export const UpdateQuickConnectNameRequestSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([QuickConnectNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([UpdateQuickConnectDescriptionSchema, t.Unknown()])),
  },
  { title: 'UpdateQuickConnectNameRequest' },
)

export const UpdateRoutingProfileConcurrencyRequestSchema = t.Object(
  { MediaConcurrencies: t.Intersect([MediaConcurrenciesSchema, t.Unknown()]) },
  { title: 'UpdateRoutingProfileConcurrencyRequest' },
)

export const UpdateRoutingProfileDefaultOutboundQueueRequestSchema = t.Object(
  { DefaultOutboundQueueId: t.Intersect([QueueIdSchema, t.Unknown()]) },
  { title: 'UpdateRoutingProfileDefaultOutboundQueueRequest' },
)

export const UpdateRoutingProfileNameRequestSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([RoutingProfileNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([RoutingProfileDescriptionSchema, t.Unknown()])),
  },
  { title: 'UpdateRoutingProfileNameRequest' },
)

export const UpdateRoutingProfileQueuesRequestSchema = t.Object(
  { QueueConfigs: t.Intersect([RoutingProfileQueueConfigListSchema, t.Unknown()]) },
  { title: 'UpdateRoutingProfileQueuesRequest' },
)

export const UpdateRuleRequestSchema = t.Object(
  {
    Name: t.Intersect([RuleNameSchema, t.Unknown()]),
    Function: t.Intersect([RuleFunctionSchema, t.Unknown()]),
    Actions: t.Intersect([RuleActionsSchema, t.Unknown()]),
    PublishStatus: t.Intersect([RulePublishStatusSchema, t.Unknown()]),
  },
  { title: 'UpdateRuleRequest' },
)

export const UpdateSecurityProfileRequestSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([SecurityProfileDescriptionSchema, t.Unknown()])),
    Permissions: t.Optional(t.Intersect([PermissionsListSchema, t.Unknown()])),
    AllowedAccessControlTags: t.Optional(
      t.Intersect([AllowedAccessControlTagsSchema, t.Unknown()]),
    ),
    TagRestrictedResources: t.Optional(t.Intersect([TagRestrictedResourceListSchema, t.Unknown()])),
  },
  { title: 'UpdateSecurityProfileRequest' },
)

export const UpdateTaskTemplateRequestSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([TaskTemplateNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([TaskTemplateDescriptionSchema, t.Unknown()])),
    ContactFlowId: t.Optional(t.Intersect([ContactFlowIdSchema, t.Unknown()])),
    Constraints: t.Optional(t.Intersect([TaskTemplateConstraintsSchema, t.Unknown()])),
    Defaults: t.Optional(t.Intersect([TaskTemplateDefaultsSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([TaskTemplateStatusSchema, t.Unknown()])),
    Fields: t.Optional(t.Intersect([TaskTemplateFieldsSchema, t.Unknown()])),
  },
  { title: 'UpdateTaskTemplateRequest' },
)

export const UpdateTrafficDistributionRequestSchema = t.Object(
  { TelephonyConfig: t.Optional(t.Intersect([TelephonyConfigSchema, t.Unknown()])) },
  { title: 'UpdateTrafficDistributionRequest' },
)

export const UpdateUserHierarchyGroupNameRequestSchema = t.Object(
  { Name: t.Intersect([HierarchyGroupNameSchema, t.Unknown()]) },
  { title: 'UpdateUserHierarchyGroupNameRequest' },
)

export const UpdateUserHierarchyRequestSchema = t.Object(
  { HierarchyGroupId: t.Optional(t.Intersect([HierarchyGroupIdSchema, t.Unknown()])) },
  { title: 'UpdateUserHierarchyRequest' },
)

export const UpdateUserHierarchyStructureRequestSchema = t.Object(
  { HierarchyStructure: t.Intersect([HierarchyStructureUpdateSchema, t.Unknown()]) },
  { title: 'UpdateUserHierarchyStructureRequest' },
)

export const UpdateUserIdentityInfoRequestSchema = t.Object(
  { IdentityInfo: t.Intersect([UserIdentityInfoSchema, t.Unknown()]) },
  { title: 'UpdateUserIdentityInfoRequest' },
)

export const UpdateUserPhoneConfigRequestSchema = t.Object(
  { PhoneConfig: t.Intersect([UserPhoneConfigSchema, t.Unknown()]) },
  { title: 'UpdateUserPhoneConfigRequest' },
)

export const UpdateUserRoutingProfileRequestSchema = t.Object(
  { RoutingProfileId: t.Intersect([RoutingProfileIdSchema, t.Unknown()]) },
  { title: 'UpdateUserRoutingProfileRequest' },
)

export const UpdateUserSecurityProfilesRequestSchema = t.Object(
  { SecurityProfileIds: t.Intersect([SecurityProfileIdsSchema, t.Unknown()]) },
  { title: 'UpdateUserSecurityProfilesRequest' },
)
