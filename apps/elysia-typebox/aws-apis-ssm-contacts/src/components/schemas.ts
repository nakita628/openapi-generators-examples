import { t } from 'elysia'

export const AcceptPageResultSchema = t.Object({})

export const SsmContactsArnSchema = t.String({
  pattern: 'arn:(aws|aws-cn|aws-us-gov):ssm-contacts:[-\\w+=\\/,.@]*:[0-9]+:([\\w+=\\/,.@:-]+)*',
  minLength: 1,
  maxLength: 2048,
})

export const AcceptTypeSchema = t.UnionEnum(['DELIVERED', 'READ'], { default: undefined })

export const ReceiptInfoSchema = t.String({
  pattern: '^[.\\s\\S]*$',
  minLength: 1,
  maxLength: 2048,
})

export const AcceptCodeSchema = t.String({ pattern: '^[0-9]*$', minLength: 6, maxLength: 10 })

export const AcceptCodeValidationSchema = t.UnionEnum(['IGNORE', 'ENFORCE'], { default: undefined })

export const AcceptPageRequestSchema = t.Object(
  {
    PageId: t.Intersect([SsmContactsArnSchema, t.Unknown()]),
    ContactChannelId: t.Optional(t.Intersect([SsmContactsArnSchema, t.Unknown()])),
    AcceptType: t.Intersect([AcceptTypeSchema, t.Unknown()]),
    Note: t.Optional(t.Intersect([ReceiptInfoSchema, t.Unknown()])),
    AcceptCode: t.Intersect([AcceptCodeSchema, t.Unknown()]),
    AcceptCodeValidation: t.Optional(t.Intersect([AcceptCodeValidationSchema, t.Unknown()])),
  },
  { title: 'AcceptPageRequest' },
)

export const AccessDeniedExceptionSchema = t.Unknown()

export const InternalServerExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const ValidationExceptionSchema = t.Unknown()

export const ActivateContactChannelResultSchema = t.Object({})

export const ActivationCodeSchema = t.String({ pattern: '^[0-9]*$', minLength: 6, maxLength: 10 })

export const ActivateContactChannelRequestSchema = t.Object(
  {
    ContactChannelId: t.Intersect([SsmContactsArnSchema, t.Unknown()]),
    ActivationCode: t.Intersect([ActivationCodeSchema, t.Unknown()]),
  },
  { title: 'ActivateContactChannelRequest' },
)

export const CreateContactResultSchema = t.Object({
  ContactArn: t.Intersect([SsmContactsArnSchema, t.Unknown()]),
})

export const ContactAliasSchema = t.String({
  pattern: '^[a-z0-9_\\-]*$',
  minLength: 1,
  maxLength: 255,
})

export const ContactNameSchema = t.String({
  pattern: '^[\\p{L}\\p{Z}\\p{N}_.\\-]*$',
  minLength: 0,
  maxLength: 255,
})

export const ContactTypeSchema = t.UnionEnum(['PERSONAL', 'ESCALATION', 'ONCALL_SCHEDULE'], {
  default: undefined,
})

export const StageDurationInMinsSchema = t.Integer({ minimum: 0, maximum: 30 })

export const RetryIntervalInMinutesSchema = t.Integer({ minimum: 0, maximum: 60 })

export const ChannelTargetInfoSchema = t.Object(
  {
    ContactChannelId: t.Intersect([SsmContactsArnSchema, t.Unknown()]),
    RetryIntervalInMinutes: t.Optional(t.Intersect([RetryIntervalInMinutesSchema, t.Unknown()])),
  },
  {
    description:
      'Information about the contact channel that Incident Manager uses to engage the contact.',
  },
)

export const IsEssentialSchema = t.Boolean()

export const ContactTargetInfoSchema = t.Object(
  {
    ContactId: t.Optional(t.Intersect([SsmContactsArnSchema, t.Unknown()])),
    IsEssential: t.Intersect([IsEssentialSchema, t.Unknown()]),
  },
  { description: 'The contact that Incident Manager is engaging during an incident.' },
)

export const TargetSchema = t.Object(
  {
    ChannelTargetInfo: t.Optional(t.Intersect([ChannelTargetInfoSchema, t.Unknown()])),
    ContactTargetInfo: t.Optional(t.Intersect([ContactTargetInfoSchema, t.Unknown()])),
  },
  { description: "The contact or contact channel that's being engaged." },
)

export const TargetsListSchema = t.Array(TargetSchema)

export const StageSchema = t.Object(
  {
    DurationInMinutes: t.Intersect([StageDurationInMinsSchema, t.Unknown()]),
    Targets: t.Intersect([TargetsListSchema, t.Unknown()]),
  },
  {
    description:
      'A set amount of time that an escalation plan or engagement plan engages the specified contacts or contact methods.',
  },
)

export const StagesListSchema = t.Array(StageSchema)

export const SsmContactsArnListSchema = t.Array(SsmContactsArnSchema, { minItems: 0, maxItems: 25 })

export const PlanSchema = t.Object(
  {
    Stages: t.Optional(t.Intersect([StagesListSchema, t.Unknown()])),
    RotationIds: t.Optional(t.Intersect([SsmContactsArnListSchema, t.Unknown()])),
  },
  {
    description:
      'Information about the stages and on-call rotation teams associated with an escalation plan or engagement plan. ',
  },
)

export const TagKeySchema = t.String({
  pattern: '^[\\\\\\/a-zA-Z0-9_+=\\-]*$',
  minLength: 1,
  maxLength: 128,
})

export const TagValueSchema = t.String({
  pattern: '^[\\p{L}\\p{Z}\\p{N}_.:\\/=+\\-@]*$',
  minLength: 1,
  maxLength: 256,
})

export const TagSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([TagKeySchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([TagValueSchema, t.Unknown()])),
  },
  { description: 'A container of a key-value name pair.' },
)

export const TagsListSchema = t.Array(TagSchema, { minItems: 0, maxItems: 50 })

export const IdempotencyTokenSchema = t.String({
  pattern: '^[\\\\\\/a-zA-Z0-9_+=\\-]*$',
  maxLength: 2048,
})

export const CreateContactRequestSchema = t.Object(
  {
    Alias: t.Intersect([ContactAliasSchema, t.Unknown()]),
    DisplayName: t.Optional(t.Intersect([ContactNameSchema, t.Unknown()])),
    Type: t.Intersect([ContactTypeSchema, t.Unknown()]),
    Plan: t.Intersect([PlanSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagsListSchema, t.Unknown()])),
    IdempotencyToken: t.Optional(t.Intersect([IdempotencyTokenSchema, t.Unknown()])),
  },
  { title: 'CreateContactRequest' },
)

export const ConflictExceptionSchema = t.Unknown()

export const ServiceQuotaExceededExceptionSchema = t.Unknown()

export const DataEncryptionExceptionSchema = t.Unknown()

export const CreateContactChannelResultSchema = t.Object({
  ContactChannelArn: t.Intersect([SsmContactsArnSchema, t.Unknown()]),
})

export const ChannelNameSchema = t.String({
  pattern: '^[\\p{L}\\p{Z}\\p{N}_.\\-]*$',
  minLength: 1,
  maxLength: 255,
})

export const ChannelTypeSchema = t.UnionEnum(['SMS', 'VOICE', 'EMAIL'], { default: undefined })

export const SimpleAddressSchema = t.String({ minLength: 1, maxLength: 320 })

export const ContactChannelAddressSchema = t.Object(
  { SimpleAddress: t.Optional(t.Intersect([SimpleAddressSchema, t.Unknown()])) },
  {
    description:
      'The details that Incident Manager uses when trying to engage the contact channel.',
  },
)

export const DeferActivationSchema = t.Boolean()

export const CreateContactChannelRequestSchema = t.Object(
  {
    ContactId: t.Intersect([SsmContactsArnSchema, t.Unknown()]),
    Name: t.Intersect([ChannelNameSchema, t.Unknown()]),
    Type: t.Intersect([ChannelTypeSchema, t.Unknown()]),
    DeliveryAddress: t.Intersect([ContactChannelAddressSchema, t.Unknown()]),
    DeferActivation: t.Optional(t.Intersect([DeferActivationSchema, t.Unknown()])),
    IdempotencyToken: t.Optional(t.Intersect([IdempotencyTokenSchema, t.Unknown()])),
  },
  { title: 'CreateContactChannelRequest' },
)

export const CreateRotationResultSchema = t.Object({
  RotationArn: t.Intersect([SsmContactsArnSchema, t.Unknown()]),
})

export const RotationNameSchema = t.String({
  pattern: '^[a-zA-Z0-9_\\-\\s\\.]*$',
  minLength: 1,
  maxLength: 255,
})

export const RotationContactsArnListSchema = t.Array(SsmContactsArnSchema, {
  minItems: 1,
  maxItems: 30,
})

export const DateTimeSchema = t.Date()

export const TimeZoneIdSchema = t.String({
  pattern: '^[:a-zA-Z0-9_\\-\\s\\.\\\\/]*$',
  minLength: 1,
  maxLength: 255,
})

export const DayOfMonthSchema = t.Integer({ minimum: 1, maximum: 31 })

export const HourOfDaySchema = t.Integer({ minimum: 0, maximum: 23 })

export const MinuteOfHourSchema = t.Integer({ minimum: 0, maximum: 59 })

export const HandOffTimeSchema = t.Object(
  {
    HourOfDay: t.Intersect([HourOfDaySchema, t.Unknown()]),
    MinuteOfHour: t.Intersect([MinuteOfHourSchema, t.Unknown()]),
  },
  { description: 'Details about when an on-call rotation shift begins or ends.' },
)

export const MonthlySettingSchema = t.Object(
  {
    DayOfMonth: t.Intersect([DayOfMonthSchema, t.Unknown()]),
    HandOffTime: t.Intersect([HandOffTimeSchema, t.Unknown()]),
  },
  { description: 'Information about on-call rotations that recur monthly.' },
)

export const MonthlySettingsSchema = t.Array(MonthlySettingSchema)

export const DayOfWeekSchema = t.UnionEnum(['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'], {
  default: undefined,
})

export const WeeklySettingSchema = t.Object(
  {
    DayOfWeek: t.Intersect([DayOfWeekSchema, t.Unknown()]),
    HandOffTime: t.Intersect([HandOffTimeSchema, t.Unknown()]),
  },
  { description: 'Information about rotations that recur weekly.' },
)

export const WeeklySettingsSchema = t.Array(WeeklySettingSchema)

export const DailySettingsSchema = t.Array(HandOffTimeSchema)

export const NumberOfOnCallsSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const CoverageTimeSchema = t.Object(
  {
    Start: t.Optional(t.Intersect([HandOffTimeSchema, t.Unknown()])),
    End: t.Optional(t.Intersect([HandOffTimeSchema, t.Unknown()])),
  },
  { description: 'Information about when an on-call shift begins and ends.' },
)

export const CoverageTimesSchema = t.Array(CoverageTimeSchema)

export const ShiftCoveragesMapSchema = t.Record(t.String(), CoverageTimesSchema)

export const RecurrenceMultiplierSchema = t.Integer({ minimum: 1, maximum: 100 })

export const RecurrenceSettingsSchema = t.Object(
  {
    MonthlySettings: t.Optional(t.Intersect([MonthlySettingsSchema, t.Unknown()])),
    WeeklySettings: t.Optional(t.Intersect([WeeklySettingsSchema, t.Unknown()])),
    DailySettings: t.Optional(t.Intersect([DailySettingsSchema, t.Unknown()])),
    NumberOfOnCalls: t.Intersect([NumberOfOnCallsSchema, t.Unknown()]),
    ShiftCoverages: t.Optional(t.Intersect([ShiftCoveragesMapSchema, t.Unknown()])),
    RecurrenceMultiplier: t.Intersect([RecurrenceMultiplierSchema, t.Unknown()]),
  },
  {
    description:
      'Information about when an on-call rotation is in effect and how long the rotation period lasts.',
  },
)

export const CreateRotationRequestSchema = t.Object(
  {
    Name: t.Intersect([RotationNameSchema, t.Unknown()]),
    ContactIds: t.Intersect([RotationContactsArnListSchema, t.Unknown()]),
    StartTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    TimeZoneId: t.Intersect([TimeZoneIdSchema, t.Unknown()]),
    Recurrence: t.Intersect([RecurrenceSettingsSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagsListSchema, t.Unknown()])),
    IdempotencyToken: t.Optional(t.Intersect([IdempotencyTokenSchema, t.Unknown()])),
  },
  { title: 'CreateRotationRequest' },
)

export const UuidSchema = t.String({
  pattern: '([a-fA-Z0-9]{8,11}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}){1}',
  minLength: 36,
  maxLength: 39,
})

export const CreateRotationOverrideResultSchema = t.Object({
  RotationOverrideId: t.Intersect([UuidSchema, t.Unknown()]),
})

export const RotationOverrideContactsArnListSchema = t.Array(SsmContactsArnSchema, {
  minItems: 0,
  maxItems: 30,
})

export const CreateRotationOverrideRequestSchema = t.Object(
  {
    RotationId: t.Intersect([SsmContactsArnSchema, t.Unknown()]),
    NewContactIds: t.Intersect([RotationOverrideContactsArnListSchema, t.Unknown()]),
    StartTime: t.Intersect([DateTimeSchema, t.Unknown()]),
    EndTime: t.Intersect([DateTimeSchema, t.Unknown()]),
    IdempotencyToken: t.Optional(t.Intersect([IdempotencyTokenSchema, t.Unknown()])),
  },
  { title: 'CreateRotationOverrideRequest' },
)

export const DeactivateContactChannelResultSchema = t.Object({})

export const DeactivateContactChannelRequestSchema = t.Object(
  { ContactChannelId: t.Intersect([SsmContactsArnSchema, t.Unknown()]) },
  { title: 'DeactivateContactChannelRequest' },
)

export const DeleteContactResultSchema = t.Object({})

export const DeleteContactRequestSchema = t.Object(
  { ContactId: t.Intersect([SsmContactsArnSchema, t.Unknown()]) },
  { title: 'DeleteContactRequest' },
)

export const DeleteContactChannelResultSchema = t.Object({})

export const DeleteContactChannelRequestSchema = t.Object(
  { ContactChannelId: t.Intersect([SsmContactsArnSchema, t.Unknown()]) },
  { title: 'DeleteContactChannelRequest' },
)

export const DeleteRotationResultSchema = t.Object({})

export const DeleteRotationRequestSchema = t.Object(
  { RotationId: t.Intersect([SsmContactsArnSchema, t.Unknown()]) },
  { title: 'DeleteRotationRequest' },
)

export const DeleteRotationOverrideResultSchema = t.Object({})

export const DeleteRotationOverrideRequestSchema = t.Object(
  {
    RotationId: t.Intersect([SsmContactsArnSchema, t.Unknown()]),
    RotationOverrideId: t.Intersect([UuidSchema, t.Unknown()]),
  },
  { title: 'DeleteRotationOverrideRequest' },
)

export const SenderSchema = t.String({
  pattern: '^[\\\\a-zA-Z0-9_@#%*+=:?.\\/!\\s-]*$',
  maxLength: 255,
})

export const SubjectSchema = t.String({ pattern: '^[.\\s\\S]*$', minLength: 1, maxLength: 2048 })

export const ContentSchema = t.String({ pattern: '^[.\\s\\S]*$', minLength: 1, maxLength: 8192 })

export const PublicSubjectSchema = t.String({
  pattern: '^[.\\s\\S]*$',
  minLength: 1,
  maxLength: 2048,
})

export const PublicContentSchema = t.String({
  pattern: '^[.\\s\\S]*$',
  minLength: 1,
  maxLength: 8192,
})

export const IncidentIdSchema = t.String({
  pattern: '^[\\\\a-zA-Z0-9_@#%*+=:?.\\/!\\s-]*$',
  maxLength: 1024,
})

export const DescribeEngagementResultSchema = t.Object({
  ContactArn: t.Intersect([SsmContactsArnSchema, t.Unknown()]),
  EngagementArn: t.Intersect([SsmContactsArnSchema, t.Unknown()]),
  Sender: t.Intersect([SenderSchema, t.Unknown()]),
  Subject: t.Intersect([SubjectSchema, t.Unknown()]),
  Content: t.Intersect([ContentSchema, t.Unknown()]),
  PublicSubject: t.Optional(t.Intersect([PublicSubjectSchema, t.Unknown()])),
  PublicContent: t.Optional(t.Intersect([PublicContentSchema, t.Unknown()])),
  IncidentId: t.Optional(t.Intersect([IncidentIdSchema, t.Unknown()])),
  StartTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  StopTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
})

export const DescribeEngagementRequestSchema = t.Object(
  { EngagementId: t.Intersect([SsmContactsArnSchema, t.Unknown()]) },
  { title: 'DescribeEngagementRequest' },
)

export const DescribePageResultSchema = t.Object({
  PageArn: t.Intersect([SsmContactsArnSchema, t.Unknown()]),
  EngagementArn: t.Intersect([SsmContactsArnSchema, t.Unknown()]),
  ContactArn: t.Intersect([SsmContactsArnSchema, t.Unknown()]),
  Sender: t.Intersect([SenderSchema, t.Unknown()]),
  Subject: t.Intersect([SubjectSchema, t.Unknown()]),
  Content: t.Intersect([ContentSchema, t.Unknown()]),
  PublicSubject: t.Optional(t.Intersect([PublicSubjectSchema, t.Unknown()])),
  PublicContent: t.Optional(t.Intersect([PublicContentSchema, t.Unknown()])),
  IncidentId: t.Optional(t.Intersect([IncidentIdSchema, t.Unknown()])),
  SentTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  ReadTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  DeliveryTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
})

export const DescribePageRequestSchema = t.Object(
  { PageId: t.Intersect([SsmContactsArnSchema, t.Unknown()]) },
  { title: 'DescribePageRequest' },
)

export const GetContactResultSchema = t.Object({
  ContactArn: t.Intersect([SsmContactsArnSchema, t.Unknown()]),
  Alias: t.Intersect([ContactAliasSchema, t.Unknown()]),
  DisplayName: t.Optional(t.Intersect([ContactNameSchema, t.Unknown()])),
  Type: t.Intersect([ContactTypeSchema, t.Unknown()]),
  Plan: t.Intersect([PlanSchema, t.Unknown()]),
})

export const GetContactRequestSchema = t.Object(
  { ContactId: t.Intersect([SsmContactsArnSchema, t.Unknown()]) },
  { title: 'GetContactRequest' },
)

export const ActivationStatusSchema = t.UnionEnum(['ACTIVATED', 'NOT_ACTIVATED'], {
  default: undefined,
})

export const GetContactChannelResultSchema = t.Object({
  ContactArn: t.Intersect([SsmContactsArnSchema, t.Unknown()]),
  ContactChannelArn: t.Intersect([SsmContactsArnSchema, t.Unknown()]),
  Name: t.Intersect([ChannelNameSchema, t.Unknown()]),
  Type: t.Intersect([ChannelTypeSchema, t.Unknown()]),
  DeliveryAddress: t.Intersect([ContactChannelAddressSchema, t.Unknown()]),
  ActivationStatus: t.Optional(t.Intersect([ActivationStatusSchema, t.Unknown()])),
})

export const GetContactChannelRequestSchema = t.Object(
  { ContactChannelId: t.Intersect([SsmContactsArnSchema, t.Unknown()]) },
  { title: 'GetContactChannelRequest' },
)

export const PolicySchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 395000 })

export const GetContactPolicyResultSchema = t.Object({
  ContactArn: t.Optional(t.Intersect([SsmContactsArnSchema, t.Unknown()])),
  Policy: t.Optional(t.Intersect([PolicySchema, t.Unknown()])),
})

export const GetContactPolicyRequestSchema = t.Object(
  { ContactArn: t.Intersect([SsmContactsArnSchema, t.Unknown()]) },
  { title: 'GetContactPolicyRequest' },
)

export const GetRotationResultSchema = t.Object({
  RotationArn: t.Intersect([SsmContactsArnSchema, t.Unknown()]),
  Name: t.Intersect([RotationNameSchema, t.Unknown()]),
  ContactIds: t.Intersect([RotationContactsArnListSchema, t.Unknown()]),
  StartTime: t.Intersect([DateTimeSchema, t.Unknown()]),
  TimeZoneId: t.Intersect([TimeZoneIdSchema, t.Unknown()]),
  Recurrence: t.Intersect([RecurrenceSettingsSchema, t.Unknown()]),
})

export const GetRotationRequestSchema = t.Object(
  { RotationId: t.Intersect([SsmContactsArnSchema, t.Unknown()]) },
  { title: 'GetRotationRequest' },
)

export const GetRotationOverrideResultSchema = t.Object({
  RotationOverrideId: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
  RotationArn: t.Optional(t.Intersect([SsmContactsArnSchema, t.Unknown()])),
  NewContactIds: t.Optional(t.Intersect([SsmContactsArnListSchema, t.Unknown()])),
  StartTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  EndTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  CreateTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
})

export const GetRotationOverrideRequestSchema = t.Object(
  {
    RotationId: t.Intersect([SsmContactsArnSchema, t.Unknown()]),
    RotationOverrideId: t.Intersect([UuidSchema, t.Unknown()]),
  },
  { title: 'GetRotationOverrideRequest' },
)

export const PaginationTokenSchema = t.String({
  pattern: '^[\\\\\\/a-zA-Z0-9_+=\\-]*$',
  maxLength: 2048,
})

export const ContactChannelSchema = t.Object(
  {
    ContactChannelArn: t.Intersect([SsmContactsArnSchema, t.Unknown()]),
    ContactArn: t.Intersect([SsmContactsArnSchema, t.Unknown()]),
    Name: t.Intersect([ChannelNameSchema, t.Unknown()]),
    Type: t.Optional(t.Intersect([ChannelTypeSchema, t.Unknown()])),
    DeliveryAddress: t.Intersect([ContactChannelAddressSchema, t.Unknown()]),
    ActivationStatus: t.Intersect([ActivationStatusSchema, t.Unknown()]),
  },
  { description: 'The method that Incident Manager uses to engage a contact.' },
)

export const ContactChannelListSchema = t.Array(ContactChannelSchema)

export const ListContactChannelsResultSchema = t.Object({
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  ContactChannels: t.Intersect([ContactChannelListSchema, t.Unknown()]),
})

export const MaxResultsSchema = t.Integer({ minimum: 0, maximum: 1024 })

export const ListContactChannelsRequestSchema = t.Object(
  {
    ContactId: t.Intersect([SsmContactsArnSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListContactChannelsRequest' },
)

export const ContactSchema = t.Object(
  {
    ContactArn: t.Intersect([SsmContactsArnSchema, t.Unknown()]),
    Alias: t.Intersect([ContactAliasSchema, t.Unknown()]),
    DisplayName: t.Optional(t.Intersect([ContactNameSchema, t.Unknown()])),
    Type: t.Intersect([ContactTypeSchema, t.Unknown()]),
  },
  {
    description:
      'A personal contact or escalation plan that Incident Manager engages during an incident.',
  },
)

export const ContactsListSchema = t.Array(ContactSchema)

export const ListContactsResultSchema = t.Object({
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  Contacts: t.Optional(t.Intersect([ContactsListSchema, t.Unknown()])),
})

export const ListContactsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    AliasPrefix: t.Optional(t.Intersect([ContactAliasSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([ContactTypeSchema, t.Unknown()])),
  },
  { title: 'ListContactsRequest' },
)

export const EngagementSchema = t.Object(
  {
    EngagementArn: t.Intersect([SsmContactsArnSchema, t.Unknown()]),
    ContactArn: t.Intersect([SsmContactsArnSchema, t.Unknown()]),
    Sender: t.Intersect([SenderSchema, t.Unknown()]),
    IncidentId: t.Optional(t.Intersect([IncidentIdSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    StopTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  },
  {
    description:
      'Incident Manager reaching out to a contact or escalation plan to engage contact during an incident.',
  },
)

export const EngagementsListSchema = t.Array(EngagementSchema)

export const ListEngagementsResultSchema = t.Object({
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  Engagements: t.Intersect([EngagementsListSchema, t.Unknown()]),
})

export const TimeRangeSchema = t.Object(
  {
    StartTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  },
  { description: 'A range of between two set times' },
)

export const ListEngagementsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    IncidentId: t.Optional(t.Intersect([IncidentIdSchema, t.Unknown()])),
    TimeRangeValue: t.Optional(t.Intersect([TimeRangeSchema, t.Unknown()])),
  },
  { title: 'ListEngagementsRequest' },
)

export const ReceiptTypeSchema = t.UnionEnum(['DELIVERED', 'ERROR', 'READ', 'SENT', 'STOP'], {
  default: undefined,
})

export const ReceiptSchema = t.Object(
  {
    ContactChannelArn: t.Optional(t.Intersect([SsmContactsArnSchema, t.Unknown()])),
    ReceiptType: t.Intersect([ReceiptTypeSchema, t.Unknown()]),
    ReceiptInfo: t.Optional(t.Intersect([ReceiptInfoSchema, t.Unknown()])),
    ReceiptTime: t.Intersect([DateTimeSchema, t.Unknown()]),
  },
  { description: 'Records events during an engagement.' },
)

export const ReceiptsListSchema = t.Array(ReceiptSchema)

export const ListPageReceiptsResultSchema = t.Object({
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  Receipts: t.Optional(t.Intersect([ReceiptsListSchema, t.Unknown()])),
})

export const ListPageReceiptsRequestSchema = t.Object(
  {
    PageId: t.Intersect([SsmContactsArnSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListPageReceiptsRequest' },
)

export const StageIndexSchema = t.Integer({ minimum: 0, maximum: 100 })

export const ResolutionContactSchema = t.Object(
  {
    ContactArn: t.Intersect([SsmContactsArnSchema, t.Unknown()]),
    Type: t.Intersect([ContactTypeSchema, t.Unknown()]),
    StageIndex: t.Optional(t.Intersect([StageIndexSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Information about the engagement resolution steps. The resolution starts from the first contact, which can be an escalation plan, then resolves to an on-call rotation, and finally to a personal contact.</p> <p>The <code>ResolutionContact</code> structure describes the information for each node or step in that process. It contains information about different contact types, such as the escalation, rotation, and personal contacts.</p>',
  },
)

export const ResolutionListSchema = t.Array(ResolutionContactSchema)

export const ListPageResolutionsResultSchema = t.Object({
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  PageResolutions: t.Intersect([ResolutionListSchema, t.Unknown()]),
})

export const ListPageResolutionsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    PageId: t.Intersect([SsmContactsArnSchema, t.Unknown()]),
  },
  { title: 'ListPageResolutionsRequest' },
)

export const PageSchema = t.Object(
  {
    PageArn: t.Intersect([SsmContactsArnSchema, t.Unknown()]),
    EngagementArn: t.Intersect([SsmContactsArnSchema, t.Unknown()]),
    ContactArn: t.Intersect([SsmContactsArnSchema, t.Unknown()]),
    Sender: t.Intersect([SenderSchema, t.Unknown()]),
    IncidentId: t.Optional(t.Intersect([IncidentIdSchema, t.Unknown()])),
    SentTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    DeliveryTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    ReadTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  },
  { description: "Incident Manager engaging a contact's contact channel." },
)

export const PagesListSchema = t.Array(PageSchema)

export const ListPagesByContactResultSchema = t.Object({
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  Pages: t.Intersect([PagesListSchema, t.Unknown()]),
})

export const ListPagesByContactRequestSchema = t.Object(
  {
    ContactId: t.Intersect([SsmContactsArnSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListPagesByContactRequest' },
)

export const ListPagesByEngagementResultSchema = t.Object({
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  Pages: t.Intersect([PagesListSchema, t.Unknown()]),
})

export const ListPagesByEngagementRequestSchema = t.Object(
  {
    EngagementId: t.Intersect([SsmContactsArnSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListPagesByEngagementRequest' },
)

export const ShiftTypeSchema = t.UnionEnum(['REGULAR', 'OVERRIDDEN'], { default: undefined })

export const ShiftDetailsSchema = t.Object(
  { OverriddenContactIds: t.Intersect([SsmContactsArnListSchema, t.Unknown()]) },
  { description: 'Information about overrides to an on-call rotation shift.' },
)

export const RotationShiftSchema = t.Object(
  {
    ContactIds: t.Optional(t.Intersect([SsmContactsArnListSchema, t.Unknown()])),
    StartTime: t.Intersect([DateTimeSchema, t.Unknown()]),
    EndTime: t.Intersect([DateTimeSchema, t.Unknown()]),
    Type: t.Optional(t.Intersect([ShiftTypeSchema, t.Unknown()])),
    ShiftDetails: t.Optional(t.Intersect([ShiftDetailsSchema, t.Unknown()])),
  },
  { description: 'Information about a shift that belongs to an on-call rotation.' },
)

export const RotationShiftsSchema = t.Array(RotationShiftSchema)

export const ListPreviewRotationShiftsResultSchema = t.Object({
  RotationShifts: t.Optional(t.Intersect([RotationShiftsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const MemberSchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 512 })

export const RotationPreviewMemberListSchema = t.Array(MemberSchema, { minItems: 1, maxItems: 30 })

export const RotationOverridePreviewMemberListSchema = t.Array(MemberSchema, {
  minItems: 0,
  maxItems: 30,
})

export const PreviewOverrideSchema = t.Object(
  {
    NewMembers: t.Optional(t.Intersect([RotationOverridePreviewMemberListSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  },
  { description: 'Information about contacts and times that an on-call override replaces.' },
)

export const OverrideListSchema = t.Array(PreviewOverrideSchema)

export const ListPreviewRotationShiftsRequestSchema = t.Object(
  {
    RotationStartTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    EndTime: t.Intersect([DateTimeSchema, t.Unknown()]),
    Members: t.Intersect([RotationPreviewMemberListSchema, t.Unknown()]),
    TimeZoneId: t.Intersect([TimeZoneIdSchema, t.Unknown()]),
    Recurrence: t.Intersect([RecurrenceSettingsSchema, t.Unknown()]),
    Overrides: t.Optional(t.Intersect([OverrideListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListPreviewRotationShiftsRequest' },
)

export const RotationOverrideSchema = t.Object(
  {
    RotationOverrideId: t.Intersect([UuidSchema, t.Unknown()]),
    NewContactIds: t.Intersect([SsmContactsArnListSchema, t.Unknown()]),
    StartTime: t.Intersect([DateTimeSchema, t.Unknown()]),
    EndTime: t.Intersect([DateTimeSchema, t.Unknown()]),
    CreateTime: t.Intersect([DateTimeSchema, t.Unknown()]),
  },
  { description: 'Information about an override specified for an on-call rotation.' },
)

export const RotationOverridesSchema = t.Array(RotationOverrideSchema)

export const ListRotationOverridesResultSchema = t.Object({
  RotationOverrides: t.Optional(t.Intersect([RotationOverridesSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ListRotationOverridesRequestSchema = t.Object(
  {
    RotationId: t.Intersect([SsmContactsArnSchema, t.Unknown()]),
    StartTime: t.Intersect([DateTimeSchema, t.Unknown()]),
    EndTime: t.Intersect([DateTimeSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListRotationOverridesRequest' },
)

export const ListRotationShiftsResultSchema = t.Object({
  RotationShifts: t.Optional(t.Intersect([RotationShiftsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ListRotationShiftsRequestSchema = t.Object(
  {
    RotationId: t.Intersect([SsmContactsArnSchema, t.Unknown()]),
    StartTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    EndTime: t.Intersect([DateTimeSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListRotationShiftsRequest' },
)

export const RotationSchema = t.Object(
  {
    RotationArn: t.Intersect([SsmContactsArnSchema, t.Unknown()]),
    Name: t.Intersect([RotationNameSchema, t.Unknown()]),
    ContactIds: t.Optional(t.Intersect([SsmContactsArnListSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    TimeZoneId: t.Optional(t.Intersect([TimeZoneIdSchema, t.Unknown()])),
    Recurrence: t.Optional(t.Intersect([RecurrenceSettingsSchema, t.Unknown()])),
  },
  { description: 'Information about a rotation in an on-call schedule.' },
)

export const RotationsSchema = t.Array(RotationSchema)

export const ListRotationsResultSchema = t.Object({
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  Rotations: t.Intersect([RotationsSchema, t.Unknown()]),
})

export const ListRotationsRequestSchema = t.Object(
  {
    RotationNamePrefix: t.Optional(t.Intersect([RotationNameSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListRotationsRequest' },
)

export const ListTagsForResourceResultSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagsListSchema, t.Unknown()])),
})

export const AmazonResourceNameSchema = t.String({ minLength: 1, maxLength: 1011 })

export const ListTagsForResourceRequestSchema = t.Object(
  { ResourceARN: t.Intersect([AmazonResourceNameSchema, t.Unknown()]) },
  { title: 'ListTagsForResourceRequest' },
)

export const PutContactPolicyResultSchema = t.Object({})

export const PutContactPolicyRequestSchema = t.Object(
  {
    ContactArn: t.Intersect([SsmContactsArnSchema, t.Unknown()]),
    Policy: t.Intersect([PolicySchema, t.Unknown()]),
  },
  { title: 'PutContactPolicyRequest' },
)

export const SendActivationCodeResultSchema = t.Object({})

export const SendActivationCodeRequestSchema = t.Object(
  { ContactChannelId: t.Intersect([SsmContactsArnSchema, t.Unknown()]) },
  { title: 'SendActivationCodeRequest' },
)

export const StartEngagementResultSchema = t.Object({
  EngagementArn: t.Intersect([SsmContactsArnSchema, t.Unknown()]),
})

export const StartEngagementRequestSchema = t.Object(
  {
    ContactId: t.Intersect([SsmContactsArnSchema, t.Unknown()]),
    Sender: t.Intersect([SenderSchema, t.Unknown()]),
    Subject: t.Intersect([SubjectSchema, t.Unknown()]),
    Content: t.Intersect([ContentSchema, t.Unknown()]),
    PublicSubject: t.Optional(t.Intersect([PublicSubjectSchema, t.Unknown()])),
    PublicContent: t.Optional(t.Intersect([PublicContentSchema, t.Unknown()])),
    IncidentId: t.Optional(t.Intersect([IncidentIdSchema, t.Unknown()])),
    IdempotencyToken: t.Optional(t.Intersect([IdempotencyTokenSchema, t.Unknown()])),
  },
  { title: 'StartEngagementRequest' },
)

export const StopEngagementResultSchema = t.Object({})

export const StopReasonSchema = t.String({ pattern: '^[.\\s\\S]*$', maxLength: 255 })

export const StopEngagementRequestSchema = t.Object(
  {
    EngagementId: t.Intersect([SsmContactsArnSchema, t.Unknown()]),
    Reason: t.Optional(t.Intersect([StopReasonSchema, t.Unknown()])),
  },
  { title: 'StopEngagementRequest' },
)

export const TagResourceResultSchema = t.Object({})

export const TagResourceRequestSchema = t.Object(
  {
    ResourceARN: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    Tags: t.Intersect([TagsListSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const UntagResourceResultSchema = t.Object({})

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 0, maxItems: 50 })

export const UntagResourceRequestSchema = t.Object(
  {
    ResourceARN: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)

export const UpdateContactResultSchema = t.Object({})

export const UpdateContactRequestSchema = t.Object(
  {
    ContactId: t.Intersect([SsmContactsArnSchema, t.Unknown()]),
    DisplayName: t.Optional(t.Intersect([ContactNameSchema, t.Unknown()])),
    Plan: t.Optional(t.Intersect([PlanSchema, t.Unknown()])),
  },
  { title: 'UpdateContactRequest' },
)

export const UpdateContactChannelResultSchema = t.Object({})

export const UpdateContactChannelRequestSchema = t.Object(
  {
    ContactChannelId: t.Intersect([SsmContactsArnSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([ChannelNameSchema, t.Unknown()])),
    DeliveryAddress: t.Optional(t.Intersect([ContactChannelAddressSchema, t.Unknown()])),
  },
  { title: 'UpdateContactChannelRequest' },
)

export const UpdateRotationResultSchema = t.Object({})

export const UpdateRotationRequestSchema = t.Object(
  {
    RotationId: t.Intersect([SsmContactsArnSchema, t.Unknown()]),
    ContactIds: t.Optional(t.Intersect([RotationContactsArnListSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    TimeZoneId: t.Optional(t.Intersect([TimeZoneIdSchema, t.Unknown()])),
    Recurrence: t.Intersect([RecurrenceSettingsSchema, t.Unknown()]),
  },
  { title: 'UpdateRotationRequest' },
)
