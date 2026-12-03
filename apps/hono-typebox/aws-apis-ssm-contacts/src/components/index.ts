import { Type, type Static } from 'typebox'

export const AcceptPageResultSchema = Type.Object({})

export type AcceptPageResult = Static<typeof AcceptPageResultSchema>

export const SsmContactsArnSchema = Type.String({
  pattern: 'arn:(aws|aws-cn|aws-us-gov):ssm-contacts:[-\\w+=\\/,.@]*:[0-9]+:([\\w+=\\/,.@:-]+)*',
  minLength: 1,
  maxLength: 2048,
})

export type SsmContactsArn = Static<typeof SsmContactsArnSchema>

export const AcceptTypeSchema = Type.Union([Type.Literal('DELIVERED'), Type.Literal('READ')])

export type AcceptType = Static<typeof AcceptTypeSchema>

export const ReceiptInfoSchema = Type.String({
  pattern: '^[.\\s\\S]*$',
  minLength: 1,
  maxLength: 2048,
})

export type ReceiptInfo = Static<typeof ReceiptInfoSchema>

export const AcceptCodeSchema = Type.String({ pattern: '^[0-9]*$', minLength: 6, maxLength: 10 })

export type AcceptCode = Static<typeof AcceptCodeSchema>

export const AcceptCodeValidationSchema = Type.Union([
  Type.Literal('IGNORE'),
  Type.Literal('ENFORCE'),
])

export type AcceptCodeValidation = Static<typeof AcceptCodeValidationSchema>

export const AcceptPageRequestSchema = Type.Object({
  PageId: Type.Intersect([
    SsmContactsArnSchema,
    Type.Any({
      description: 'The Amazon Resource Name (ARN) of the engagement to a contact channel.',
    }),
  ]),
  ContactChannelId: Type.Optional(
    Type.Intersect([
      SsmContactsArnSchema,
      Type.Any({ description: 'The ARN of the contact channel.' }),
    ]),
  ),
  AcceptType: Type.Intersect([
    AcceptTypeSchema,
    Type.Any({
      description:
        'The type indicates if the page was <code>DELIVERED</code> or <code>READ</code>.',
    }),
  ]),
  Note: Type.Optional(
    Type.Intersect([
      ReceiptInfoSchema,
      Type.Any({
        description: 'Information provided by the user when the user acknowledges the page.',
      }),
    ]),
  ),
  AcceptCode: Type.Intersect([
    AcceptCodeSchema,
    Type.Any({ description: 'A 6-digit code used to acknowledge the page.' }),
  ]),
  AcceptCodeValidation: Type.Optional(
    Type.Intersect([
      AcceptCodeValidationSchema,
      Type.Any({
        description:
          '<p>An optional field that Incident Manager uses to <code>ENFORCE</code> <code>AcceptCode</code> validation when acknowledging an page. Acknowledgement can occur by replying to a page, or when entering the AcceptCode in the console. Enforcing AcceptCode validation causes Incident Manager to verify that the code entered by the user matches the code sent by Incident Manager with the page.</p> <p>Incident Manager can also <code>IGNORE</code> <code>AcceptCode</code> validation. Ignoring <code>AcceptCode</code> validation causes Incident Manager to accept any value entered for the <code>AcceptCode</code>.</p>',
      }),
    ]),
  ),
})

export type AcceptPageRequest = Static<typeof AcceptPageRequestSchema>

export const AccessDeniedExceptionSchema = Type.Any()

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const InternalServerExceptionSchema = Type.Any()

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any()

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any()

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const ValidationExceptionSchema = Type.Any()

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const ActivateContactChannelResultSchema = Type.Object({})

export type ActivateContactChannelResult = Static<typeof ActivateContactChannelResultSchema>

export const ActivationCodeSchema = Type.String({
  pattern: '^[0-9]*$',
  minLength: 6,
  maxLength: 10,
})

export type ActivationCode = Static<typeof ActivationCodeSchema>

export const ActivateContactChannelRequestSchema = Type.Object({
  ContactChannelId: Type.Intersect([
    SsmContactsArnSchema,
    Type.Any({ description: 'The Amazon Resource Name (ARN) of the contact channel.' }),
  ]),
  ActivationCode: Type.Intersect([
    ActivationCodeSchema,
    Type.Any({
      description: 'The code sent to the contact channel when it was created in the contact.',
    }),
  ]),
})

export type ActivateContactChannelRequest = Static<typeof ActivateContactChannelRequestSchema>

export const CreateContactResultSchema = Type.Object({
  ContactArn: Type.Intersect([
    SsmContactsArnSchema,
    Type.Any({
      description: 'The Amazon Resource Name (ARN) of the created contact or escalation plan.',
    }),
  ]),
})

export type CreateContactResult = Static<typeof CreateContactResultSchema>

export const ContactAliasSchema = Type.String({
  pattern: '^[a-z0-9_\\-]*$',
  minLength: 1,
  maxLength: 255,
})

export type ContactAlias = Static<typeof ContactAliasSchema>

export const ContactNameSchema = Type.String({
  pattern: '^[\\p{L}\\p{Z}\\p{N}_.\\-]*$',
  minLength: 0,
  maxLength: 255,
})

export type ContactName = Static<typeof ContactNameSchema>

export const ContactTypeSchema = Type.Union([
  Type.Literal('PERSONAL'),
  Type.Literal('ESCALATION'),
  Type.Literal('ONCALL_SCHEDULE'),
])

export type ContactType = Static<typeof ContactTypeSchema>

export const StageDurationInMinsSchema = Type.Integer({ minimum: 0, maximum: 30 })

export type StageDurationInMins = Static<typeof StageDurationInMinsSchema>

export const RetryIntervalInMinutesSchema = Type.Integer({ minimum: 0, maximum: 60 })

export type RetryIntervalInMinutes = Static<typeof RetryIntervalInMinutesSchema>

export const ChannelTargetInfoSchema = Type.Object(
  {
    ContactChannelId: Type.Intersect([
      SsmContactsArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the contact channel.' }),
    ]),
    RetryIntervalInMinutes: Type.Optional(
      Type.Intersect([
        RetryIntervalInMinutesSchema,
        Type.Any({
          description:
            'The number of minutes to wait to retry sending engagement in the case the engagement initially fails.',
        }),
      ]),
    ),
  },
  {
    description:
      'Information about the contact channel that Incident Manager uses to engage the contact.',
  },
)

export type ChannelTargetInfo = Static<typeof ChannelTargetInfoSchema>

export const IsEssentialSchema = Type.Boolean()

export type IsEssential = Static<typeof IsEssentialSchema>

export const ContactTargetInfoSchema = Type.Object(
  {
    ContactId: Type.Optional(
      Type.Intersect([
        SsmContactsArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the contact.' }),
      ]),
    ),
    IsEssential: Type.Intersect([
      IsEssentialSchema,
      Type.Any({
        description:
          "A Boolean value determining if the contact's acknowledgement stops the progress of stages in the plan.",
      }),
    ]),
  },
  { description: 'The contact that Incident Manager is engaging during an incident.' },
)

export type ContactTargetInfo = Static<typeof ContactTargetInfoSchema>

export const TargetSchema = Type.Object(
  {
    ChannelTargetInfo: Type.Optional(
      Type.Intersect([
        ChannelTargetInfoSchema,
        Type.Any({
          description: 'Information about the contact channel Incident Manager is engaging.',
        }),
      ]),
    ),
    ContactTargetInfo: Type.Optional(
      Type.Intersect([
        ContactTargetInfoSchema,
        Type.Any({
          description: 'Information about the contact that Incident Manager is engaging.',
        }),
      ]),
    ),
  },
  { description: "The contact or contact channel that's being engaged." },
)

export type Target = Static<typeof TargetSchema>

export const TargetsListSchema = Type.Array(TargetSchema)

export type TargetsList = Static<typeof TargetsListSchema>

export const StageSchema = Type.Object(
  {
    DurationInMinutes: Type.Intersect([
      StageDurationInMinsSchema,
      Type.Any({
        description:
          'The time to wait until beginning the next stage. The duration can only be set to 0 if a target is specified.',
      }),
    ]),
    Targets: Type.Intersect([
      TargetsListSchema,
      Type.Any({
        description:
          'The contacts or contact methods that the escalation plan or engagement plan is engaging.',
      }),
    ]),
  },
  {
    description:
      'A set amount of time that an escalation plan or engagement plan engages the specified contacts or contact methods.',
  },
)

export type Stage = Static<typeof StageSchema>

export const StagesListSchema = Type.Array(StageSchema)

export type StagesList = Static<typeof StagesListSchema>

export const SsmContactsArnListSchema = Type.Array(SsmContactsArnSchema, {
  minItems: 0,
  maxItems: 25,
})

export type SsmContactsArnList = Static<typeof SsmContactsArnListSchema>

export const PlanSchema = Type.Object(
  {
    Stages: Type.Optional(
      Type.Intersect([
        StagesListSchema,
        Type.Any({
          description:
            'A list of stages that the escalation plan or engagement plan uses to engage contacts and contact methods.',
        }),
      ]),
    ),
    RotationIds: Type.Optional(
      Type.Intersect([
        SsmContactsArnListSchema,
        Type.Any({
          description:
            'The Amazon Resource Names (ARNs) of the on-call rotations associated with the plan. ',
        }),
      ]),
    ),
  },
  {
    description:
      'Information about the stages and on-call rotation teams associated with an escalation plan or engagement plan. ',
  },
)

export type Plan = Static<typeof PlanSchema>

export const TagKeySchema = Type.String({
  pattern: '^[\\\\\\/a-zA-Z0-9_+=\\-]*$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({
  pattern: '^[\\p{L}\\p{Z}\\p{N}_.:\\/=+\\-@]*$',
  minLength: 1,
  maxLength: 256,
})

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([TagKeySchema, Type.Any({ description: 'Name of the object key.' })]),
    ),
    Value: Type.Optional(
      Type.Intersect([TagValueSchema, Type.Any({ description: 'Value of the tag.' })]),
    ),
  },
  { description: 'A container of a key-value name pair.' },
)

export type Tag = Static<typeof TagSchema>

export const TagsListSchema = Type.Array(TagSchema, { minItems: 0, maxItems: 50 })

export type TagsList = Static<typeof TagsListSchema>

export const IdempotencyTokenSchema = Type.String({
  pattern: '^[\\\\\\/a-zA-Z0-9_+=\\-]*$',
  maxLength: 2048,
})

export type IdempotencyToken = Static<typeof IdempotencyTokenSchema>

export const CreateContactRequestSchema = Type.Object({
  Alias: Type.Intersect([
    ContactAliasSchema,
    Type.Any({
      description:
        'The short name to quickly identify a contact or escalation plan. The contact alias must be unique and identifiable.',
    }),
  ]),
  DisplayName: Type.Optional(
    Type.Intersect([
      ContactNameSchema,
      Type.Any({ description: 'The full name of the contact or escalation plan.' }),
    ]),
  ),
  Type: Type.Intersect([
    ContactTypeSchema,
    Type.Any({
      description:
        'To create an escalation plan use <code>ESCALATION</code>. To create a contact use <code>PERSONAL</code>.',
    }),
  ]),
  Plan: Type.Intersect([
    PlanSchema,
    Type.Any({
      description:
        'A list of stages. A contact has an engagement plan with stages that contact specified contact channels. An escalation plan uses stages that contact specified contacts.',
    }),
  ]),
  Tags: Type.Optional(
    Type.Intersect([
      TagsListSchema,
      Type.Any({
        description:
          'Adds a tag to the target. You can only tag resources created in the first Region of your replication set.',
      }),
    ]),
  ),
  IdempotencyToken: Type.Optional(
    Type.Intersect([
      IdempotencyTokenSchema,
      Type.Any({
        description:
          'A token ensuring that the operation is called only once with the specified details.',
      }),
    ]),
  ),
})

export type CreateContactRequest = Static<typeof CreateContactRequestSchema>

export const ConflictExceptionSchema = Type.Any()

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = Type.Any()

export type ServiceQuotaExceededException = Static<typeof ServiceQuotaExceededExceptionSchema>

export const DataEncryptionExceptionSchema = Type.Any()

export type DataEncryptionException = Static<typeof DataEncryptionExceptionSchema>

export const CreateContactChannelResultSchema = Type.Object({
  ContactChannelArn: Type.Intersect([
    SsmContactsArnSchema,
    Type.Any({ description: 'The Amazon Resource Name (ARN) of the contact channel.' }),
  ]),
})

export type CreateContactChannelResult = Static<typeof CreateContactChannelResultSchema>

export const ChannelNameSchema = Type.String({
  pattern: '^[\\p{L}\\p{Z}\\p{N}_.\\-]*$',
  minLength: 1,
  maxLength: 255,
})

export type ChannelName = Static<typeof ChannelNameSchema>

export const ChannelTypeSchema = Type.Union([
  Type.Literal('SMS'),
  Type.Literal('VOICE'),
  Type.Literal('EMAIL'),
])

export type ChannelType = Static<typeof ChannelTypeSchema>

export const SimpleAddressSchema = Type.String({ minLength: 1, maxLength: 320 })

export type SimpleAddress = Static<typeof SimpleAddressSchema>

export const ContactChannelAddressSchema = Type.Object(
  {
    SimpleAddress: Type.Optional(
      Type.Intersect([
        SimpleAddressSchema,
        Type.Any({
          description:
            "<p>The format is dependent on the type of the contact channel. The following are the expected formats:</p> <ul> <li> <p>SMS - '+' followed by the country code and phone number</p> </li> <li> <p>VOICE - '+' followed by the country code and phone number</p> </li> <li> <p>EMAIL - any standard email format</p> </li> </ul>",
        }),
      ]),
    ),
  },
  {
    description:
      'The details that Incident Manager uses when trying to engage the contact channel.',
  },
)

export type ContactChannelAddress = Static<typeof ContactChannelAddressSchema>

export const DeferActivationSchema = Type.Boolean()

export type DeferActivation = Static<typeof DeferActivationSchema>

export const CreateContactChannelRequestSchema = Type.Object({
  ContactId: Type.Intersect([
    SsmContactsArnSchema,
    Type.Any({
      description:
        'The Amazon Resource Name (ARN) of the contact you are adding the contact channel to.',
    }),
  ]),
  Name: Type.Intersect([
    ChannelNameSchema,
    Type.Any({ description: 'The name of the contact channel.' }),
  ]),
  Type: Type.Intersect([
    ChannelTypeSchema,
    Type.Any({
      description:
        '<p>Incident Manager supports three types of contact channels:</p> <ul> <li> <p> <code>SMS</code> </p> </li> <li> <p> <code>VOICE</code> </p> </li> <li> <p> <code>EMAIL</code> </p> </li> </ul>',
    }),
  ]),
  DeliveryAddress: Type.Intersect([
    ContactChannelAddressSchema,
    Type.Any({
      description:
        "<p>The details that Incident Manager uses when trying to engage the contact channel. The format is dependent on the type of the contact channel. The following are the expected formats:</p> <ul> <li> <p>SMS - '+' followed by the country code and phone number</p> </li> <li> <p>VOICE - '+' followed by the country code and phone number</p> </li> <li> <p>EMAIL - any standard email format</p> </li> </ul>",
    }),
  ]),
  DeferActivation: Type.Optional(
    Type.Intersect([
      DeferActivationSchema,
      Type.Any({
        description:
          "If you want to activate the channel at a later time, you can choose to defer activation. Incident Manager can't engage your contact channel until it has been activated.",
      }),
    ]),
  ),
  IdempotencyToken: Type.Optional(
    Type.Intersect([
      IdempotencyTokenSchema,
      Type.Any({
        description:
          'A token ensuring that the operation is called only once with the specified details.',
      }),
    ]),
  ),
})

export type CreateContactChannelRequest = Static<typeof CreateContactChannelRequestSchema>

export const CreateRotationResultSchema = Type.Object({
  RotationArn: Type.Intersect([
    SsmContactsArnSchema,
    Type.Any({ description: 'The Amazon Resource Name (ARN) of the created rotation.' }),
  ]),
})

export type CreateRotationResult = Static<typeof CreateRotationResultSchema>

export const RotationNameSchema = Type.String({
  pattern: '^[a-zA-Z0-9_\\-\\s\\.]*$',
  minLength: 1,
  maxLength: 255,
})

export type RotationName = Static<typeof RotationNameSchema>

export const RotationContactsArnListSchema = Type.Array(SsmContactsArnSchema, {
  minItems: 1,
  maxItems: 30,
})

export type RotationContactsArnList = Static<typeof RotationContactsArnListSchema>

export const DateTimeSchema = Type.String({ format: 'date-time' })

export type DateTime = Static<typeof DateTimeSchema>

export const TimeZoneIdSchema = Type.String({
  pattern: '^[:a-zA-Z0-9_\\-\\s\\.\\\\/]*$',
  minLength: 1,
  maxLength: 255,
})

export type TimeZoneId = Static<typeof TimeZoneIdSchema>

export const DayOfMonthSchema = Type.Integer({ minimum: 1, maximum: 31 })

export type DayOfMonth = Static<typeof DayOfMonthSchema>

export const HourOfDaySchema = Type.Integer({ minimum: 0, maximum: 23 })

export type HourOfDay = Static<typeof HourOfDaySchema>

export const MinuteOfHourSchema = Type.Integer({ minimum: 0, maximum: 59 })

export type MinuteOfHour = Static<typeof MinuteOfHourSchema>

export const HandOffTimeSchema = Type.Object(
  {
    HourOfDay: Type.Intersect([
      HourOfDaySchema,
      Type.Any({ description: 'The hour when an on-call rotation shift begins or ends.' }),
    ]),
    MinuteOfHour: Type.Intersect([
      MinuteOfHourSchema,
      Type.Any({ description: 'The minute when an on-call rotation shift begins or ends.' }),
    ]),
  },
  { description: 'Details about when an on-call rotation shift begins or ends.' },
)

export type HandOffTime = Static<typeof HandOffTimeSchema>

export const MonthlySettingSchema = Type.Object(
  {
    DayOfMonth: Type.Intersect([
      DayOfMonthSchema,
      Type.Any({
        description: 'The day of the month when monthly recurring on-call rotations begin.',
      }),
    ]),
    HandOffTime: Type.Intersect([
      HandOffTimeSchema,
      Type.Any({
        description: 'The time of day when a monthly recurring on-call shift rotation begins.',
      }),
    ]),
  },
  { description: 'Information about on-call rotations that recur monthly.' },
)

export type MonthlySetting = Static<typeof MonthlySettingSchema>

export const MonthlySettingsSchema = Type.Array(MonthlySettingSchema)

export type MonthlySettings = Static<typeof MonthlySettingsSchema>

export const DayOfWeekSchema = Type.Union([
  Type.Literal('MON'),
  Type.Literal('TUE'),
  Type.Literal('WED'),
  Type.Literal('THU'),
  Type.Literal('FRI'),
  Type.Literal('SAT'),
  Type.Literal('SUN'),
])

export type DayOfWeek = Static<typeof DayOfWeekSchema>

export const WeeklySettingSchema = Type.Object(
  {
    DayOfWeek: Type.Intersect([
      DayOfWeekSchema,
      Type.Any({
        description: 'The day of the week when weekly recurring on-call shift rotations begins.',
      }),
    ]),
    HandOffTime: Type.Intersect([
      HandOffTimeSchema,
      Type.Any({
        description: 'The time of day when a weekly recurring on-call shift rotation begins.',
      }),
    ]),
  },
  { description: 'Information about rotations that recur weekly.' },
)

export type WeeklySetting = Static<typeof WeeklySettingSchema>

export const WeeklySettingsSchema = Type.Array(WeeklySettingSchema)

export type WeeklySettings = Static<typeof WeeklySettingsSchema>

export const DailySettingsSchema = Type.Array(HandOffTimeSchema)

export type DailySettings = Static<typeof DailySettingsSchema>

export const NumberOfOnCallsSchema = Type.Integer({ minimum: 1 })

export type NumberOfOnCalls = Static<typeof NumberOfOnCallsSchema>

export const CoverageTimeSchema = Type.Object(
  {
    Start: Type.Optional(
      Type.Intersect([
        HandOffTimeSchema,
        Type.Any({ description: 'Information about when the on-call rotation shift begins.' }),
      ]),
    ),
    End: Type.Optional(
      Type.Intersect([
        HandOffTimeSchema,
        Type.Any({ description: 'Information about when the on-call rotation shift ends.' }),
      ]),
    ),
  },
  { description: 'Information about when an on-call shift begins and ends.' },
)

export type CoverageTime = Static<typeof CoverageTimeSchema>

export const CoverageTimesSchema = Type.Array(CoverageTimeSchema)

export type CoverageTimes = Static<typeof CoverageTimesSchema>

export const ShiftCoveragesMapSchema = Type.Record(Type.String(), CoverageTimesSchema)

export type ShiftCoveragesMap = Static<typeof ShiftCoveragesMapSchema>

export const RecurrenceMultiplierSchema = Type.Integer({ minimum: 1, maximum: 100 })

export type RecurrenceMultiplier = Static<typeof RecurrenceMultiplierSchema>

export const RecurrenceSettingsSchema = Type.Object(
  {
    MonthlySettings: Type.Optional(
      Type.Intersect([
        MonthlySettingsSchema,
        Type.Any({ description: 'Information about on-call rotations that recur monthly.' }),
      ]),
    ),
    WeeklySettings: Type.Optional(
      Type.Intersect([
        WeeklySettingsSchema,
        Type.Any({ description: 'Information about on-call rotations that recur weekly.' }),
      ]),
    ),
    DailySettings: Type.Optional(
      Type.Intersect([
        DailySettingsSchema,
        Type.Any({ description: 'Information about on-call rotations that recur daily.' }),
      ]),
    ),
    NumberOfOnCalls: Type.Intersect([
      NumberOfOnCallsSchema,
      Type.Any({
        description:
          'The number of contacts, or shift team members designated to be on call concurrently during a shift. For example, in an on-call schedule containing ten contacts, a value of <code>2</code> designates that two of them are on call at any given time.',
      }),
    ]),
    ShiftCoverages: Type.Optional(
      Type.Intersect([
        ShiftCoveragesMapSchema,
        Type.Any({
          description:
            'Information about the days of the week included in on-call rotation coverage.',
        }),
      ]),
    ),
    RecurrenceMultiplier: Type.Intersect([
      RecurrenceMultiplierSchema,
      Type.Any({ description: 'The number of days, weeks, or months a single rotation lasts.' }),
    ]),
  },
  {
    description:
      'Information about when an on-call rotation is in effect and how long the rotation period lasts.',
  },
)

export type RecurrenceSettings = Static<typeof RecurrenceSettingsSchema>

export const CreateRotationRequestSchema = Type.Object({
  Name: Type.Intersect([
    RotationNameSchema,
    Type.Any({ description: 'The name of the rotation.' }),
  ]),
  ContactIds: Type.Intersect([
    RotationContactsArnListSchema,
    Type.Any({
      description:
        "<p>The Amazon Resource Names (ARNs) of the contacts to add to the rotation.</p> <p>The order that you list the contacts in is their shift order in the rotation schedule. To change the order of the contact's shifts, use the <a>UpdateRotation</a> operation.</p>",
    }),
  ]),
  StartTime: Type.Optional(
    Type.Intersect([
      DateTimeSchema,
      Type.Any({ description: 'The date and time that the rotation goes into effect.' }),
    ]),
  ),
  TimeZoneId: Type.Intersect([
    TimeZoneIdSchema,
    Type.Any({
      description:
        '<p>The time zone to base the rotation’s activity on in Internet Assigned Numbers Authority (IANA) format. For example: "America/Los_Angeles", "UTC", or "Asia/Seoul". For more information, see the <a href="https://www.iana.org/time-zones">Time Zone Database</a> on the IANA website.</p> <note> <p>Designators for time zones that don’t support Daylight Savings Time rules, such as Pacific Standard Time (PST) and Pacific Daylight Time (PDT), are not supported.</p> </note>',
    }),
  ]),
  Recurrence: Type.Intersect([
    RecurrenceSettingsSchema,
    Type.Any({
      description: "Information about the rule that specifies when a shift's team members rotate.",
    }),
  ]),
  Tags: Type.Optional(
    Type.Intersect([
      TagsListSchema,
      Type.Any({
        description:
          'Optional metadata to assign to the rotation. Tags enable you to categorize a resource in different ways, such as by purpose, owner, or environment. For more information, see <a href="https://docs.aws.amazon.com/incident-manager/latest/userguide/tagging.html">Tagging Incident Manager resources</a> in the <i>Incident Manager User Guide</i>.',
      }),
    ]),
  ),
  IdempotencyToken: Type.Optional(
    Type.Intersect([
      IdempotencyTokenSchema,
      Type.Any({
        description:
          'A token that ensures that the operation is called only once with the specified details.',
      }),
    ]),
  ),
})

export type CreateRotationRequest = Static<typeof CreateRotationRequestSchema>

export const UuidSchema = Type.String({
  pattern: '([a-fA-Z0-9]{8,11}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}){1}',
  minLength: 36,
  maxLength: 39,
})

export type Uuid = Static<typeof UuidSchema>

export const CreateRotationOverrideResultSchema = Type.Object({
  RotationOverrideId: Type.Intersect([
    UuidSchema,
    Type.Any({ description: 'The Amazon Resource Name (ARN) of the created rotation override.' }),
  ]),
})

export type CreateRotationOverrideResult = Static<typeof CreateRotationOverrideResultSchema>

export const RotationOverrideContactsArnListSchema = Type.Array(SsmContactsArnSchema, {
  minItems: 0,
  maxItems: 30,
})

export type RotationOverrideContactsArnList = Static<typeof RotationOverrideContactsArnListSchema>

export const CreateRotationOverrideRequestSchema = Type.Object({
  RotationId: Type.Intersect([
    SsmContactsArnSchema,
    Type.Any({
      description: 'The Amazon Resource Name (ARN) of the rotation to create an override for.',
    }),
  ]),
  NewContactIds: Type.Intersect([
    RotationOverrideContactsArnListSchema,
    Type.Any({
      description:
        '<p>The Amazon Resource Names (ARNs) of the contacts to replace those in the current on-call rotation with.</p> <p>If you want to include any current team members in the override shift, you must include their ARNs in the new contact ID list.</p>',
    }),
  ]),
  StartTime: Type.Intersect([
    DateTimeSchema,
    Type.Any({ description: 'The date and time when the override goes into effect.' }),
  ]),
  EndTime: Type.Intersect([
    DateTimeSchema,
    Type.Any({ description: 'The date and time when the override ends.' }),
  ]),
  IdempotencyToken: Type.Optional(
    Type.Intersect([
      IdempotencyTokenSchema,
      Type.Any({
        description:
          'A token that ensures that the operation is called only once with the specified details.',
      }),
    ]),
  ),
})

export type CreateRotationOverrideRequest = Static<typeof CreateRotationOverrideRequestSchema>

export const DeactivateContactChannelResultSchema = Type.Object({})

export type DeactivateContactChannelResult = Static<typeof DeactivateContactChannelResultSchema>

export const DeactivateContactChannelRequestSchema = Type.Object({
  ContactChannelId: Type.Intersect([
    SsmContactsArnSchema,
    Type.Any({
      description: "The Amazon Resource Name (ARN) of the contact channel you're deactivating.",
    }),
  ]),
})

export type DeactivateContactChannelRequest = Static<typeof DeactivateContactChannelRequestSchema>

export const DeleteContactResultSchema = Type.Object({})

export type DeleteContactResult = Static<typeof DeleteContactResultSchema>

export const DeleteContactRequestSchema = Type.Object({
  ContactId: Type.Intersect([
    SsmContactsArnSchema,
    Type.Any({
      description: "The Amazon Resource Name (ARN) of the contact that you're deleting.",
    }),
  ]),
})

export type DeleteContactRequest = Static<typeof DeleteContactRequestSchema>

export const DeleteContactChannelResultSchema = Type.Object({})

export type DeleteContactChannelResult = Static<typeof DeleteContactChannelResultSchema>

export const DeleteContactChannelRequestSchema = Type.Object({
  ContactChannelId: Type.Intersect([
    SsmContactsArnSchema,
    Type.Any({ description: 'The Amazon Resource Name (ARN) of the contact channel.' }),
  ]),
})

export type DeleteContactChannelRequest = Static<typeof DeleteContactChannelRequestSchema>

export const DeleteRotationResultSchema = Type.Object({})

export type DeleteRotationResult = Static<typeof DeleteRotationResultSchema>

export const DeleteRotationRequestSchema = Type.Object({
  RotationId: Type.Intersect([
    SsmContactsArnSchema,
    Type.Any({ description: 'The Amazon Resource Name (ARN) of the on-call rotation to delete.' }),
  ]),
})

export type DeleteRotationRequest = Static<typeof DeleteRotationRequestSchema>

export const DeleteRotationOverrideResultSchema = Type.Object({})

export type DeleteRotationOverrideResult = Static<typeof DeleteRotationOverrideResultSchema>

export const DeleteRotationOverrideRequestSchema = Type.Object({
  RotationId: Type.Intersect([
    SsmContactsArnSchema,
    Type.Any({
      description: 'The Amazon Resource Name (ARN) of the rotation that was overridden.',
    }),
  ]),
  RotationOverrideId: Type.Intersect([
    UuidSchema,
    Type.Any({
      description: 'The Amazon Resource Name (ARN) of the on-call rotation override to delete.',
    }),
  ]),
})

export type DeleteRotationOverrideRequest = Static<typeof DeleteRotationOverrideRequestSchema>

export const SenderSchema = Type.String({
  pattern: '^[\\\\a-zA-Z0-9_@#%*+=:?.\\/!\\s-]*$',
  maxLength: 255,
})

export type Sender = Static<typeof SenderSchema>

export const SubjectSchema = Type.String({ pattern: '^[.\\s\\S]*$', minLength: 1, maxLength: 2048 })

export type Subject = Static<typeof SubjectSchema>

export const ContentSchema = Type.String({ pattern: '^[.\\s\\S]*$', minLength: 1, maxLength: 8192 })

export type Content = Static<typeof ContentSchema>

export const PublicSubjectSchema = Type.String({
  pattern: '^[.\\s\\S]*$',
  minLength: 1,
  maxLength: 2048,
})

export type PublicSubject = Static<typeof PublicSubjectSchema>

export const PublicContentSchema = Type.String({
  pattern: '^[.\\s\\S]*$',
  minLength: 1,
  maxLength: 8192,
})

export type PublicContent = Static<typeof PublicContentSchema>

export const IncidentIdSchema = Type.String({
  pattern: '^[\\\\a-zA-Z0-9_@#%*+=:?.\\/!\\s-]*$',
  maxLength: 1024,
})

export type IncidentId = Static<typeof IncidentIdSchema>

export const DescribeEngagementResultSchema = Type.Object({
  ContactArn: Type.Intersect([
    SsmContactsArnSchema,
    Type.Any({
      description: 'The ARN of the escalation plan or contacts involved in the engagement.',
    }),
  ]),
  EngagementArn: Type.Intersect([
    SsmContactsArnSchema,
    Type.Any({ description: 'The ARN of the engagement.' }),
  ]),
  Sender: Type.Intersect([
    SenderSchema,
    Type.Any({ description: 'The user that started the engagement.' }),
  ]),
  Subject: Type.Intersect([
    SubjectSchema,
    Type.Any({
      description:
        'The secure subject of the message that was sent to the contact. Use this field for engagements to <code>VOICE</code> and <code>EMAIL</code>.',
    }),
  ]),
  Content: Type.Intersect([
    ContentSchema,
    Type.Any({
      description:
        'The secure content of the message that was sent to the contact. Use this field for engagements to <code>VOICE</code> and <code>EMAIL</code>.',
    }),
  ]),
  PublicSubject: Type.Optional(
    Type.Intersect([
      PublicSubjectSchema,
      Type.Any({
        description:
          'The insecure subject of the message that was sent to the contact. Use this field for engagements to <code>SMS</code>.',
      }),
    ]),
  ),
  PublicContent: Type.Optional(
    Type.Intersect([
      PublicContentSchema,
      Type.Any({
        description:
          'The insecure content of the message that was sent to the contact. Use this field for engagements to <code>SMS</code>.',
      }),
    ]),
  ),
  IncidentId: Type.Optional(
    Type.Intersect([
      IncidentIdSchema,
      Type.Any({ description: 'The ARN of the incident in which the engagement occurred.' }),
    ]),
  ),
  StartTime: Type.Optional(
    Type.Intersect([
      DateTimeSchema,
      Type.Any({ description: 'The time that the engagement started.' }),
    ]),
  ),
  StopTime: Type.Optional(
    Type.Intersect([
      DateTimeSchema,
      Type.Any({ description: 'The time that the engagement ended.' }),
    ]),
  ),
})

export type DescribeEngagementResult = Static<typeof DescribeEngagementResultSchema>

export const DescribeEngagementRequestSchema = Type.Object({
  EngagementId: Type.Intersect([
    SsmContactsArnSchema,
    Type.Any({
      description: 'The Amazon Resource Name (ARN) of the engagement you want the details of.',
    }),
  ]),
})

export type DescribeEngagementRequest = Static<typeof DescribeEngagementRequestSchema>

export const DescribePageResultSchema = Type.Object({
  PageArn: Type.Intersect([
    SsmContactsArnSchema,
    Type.Any({
      description: 'The Amazon Resource Name (ARN) of the engagement to a contact channel.',
    }),
  ]),
  EngagementArn: Type.Intersect([
    SsmContactsArnSchema,
    Type.Any({ description: 'The ARN of the engagement that engaged the contact channel.' }),
  ]),
  ContactArn: Type.Intersect([
    SsmContactsArnSchema,
    Type.Any({ description: 'The ARN of the contact that was engaged.' }),
  ]),
  Sender: Type.Intersect([
    SenderSchema,
    Type.Any({ description: 'The user that started the engagement.' }),
  ]),
  Subject: Type.Intersect([
    SubjectSchema,
    Type.Any({
      description:
        'The secure subject of the message that was sent to the contact. Use this field for engagements to <code>VOICE</code> and <code>EMAIL</code>.',
    }),
  ]),
  Content: Type.Intersect([
    ContentSchema,
    Type.Any({
      description:
        'The secure content of the message that was sent to the contact. Use this field for engagements to <code>VOICE</code> and <code>EMAIL</code>.',
    }),
  ]),
  PublicSubject: Type.Optional(
    Type.Intersect([
      PublicSubjectSchema,
      Type.Any({
        description:
          'The insecure subject of the message that was sent to the contact. Use this field for engagements to <code>SMS</code>.',
      }),
    ]),
  ),
  PublicContent: Type.Optional(
    Type.Intersect([
      PublicContentSchema,
      Type.Any({
        description:
          'The insecure content of the message that was sent to the contact. Use this field for engagements to <code>SMS</code>.',
      }),
    ]),
  ),
  IncidentId: Type.Optional(
    Type.Intersect([
      IncidentIdSchema,
      Type.Any({ description: 'The ARN of the incident that engaged the contact channel.' }),
    ]),
  ),
  SentTime: Type.Optional(
    Type.Intersect([
      DateTimeSchema,
      Type.Any({ description: 'The time the engagement was sent to the contact channel.' }),
    ]),
  ),
  ReadTime: Type.Optional(
    Type.Intersect([
      DateTimeSchema,
      Type.Any({ description: 'The time that the contact channel acknowledged the engagement.' }),
    ]),
  ),
  DeliveryTime: Type.Optional(
    Type.Intersect([
      DateTimeSchema,
      Type.Any({ description: 'The time that the contact channel received the engagement.' }),
    ]),
  ),
})

export type DescribePageResult = Static<typeof DescribePageResultSchema>

export const DescribePageRequestSchema = Type.Object({
  PageId: Type.Intersect([
    SsmContactsArnSchema,
    Type.Any({ description: 'The ID of the engagement to a contact channel.' }),
  ]),
})

export type DescribePageRequest = Static<typeof DescribePageRequestSchema>

export const GetContactResultSchema = Type.Object({
  ContactArn: Type.Intersect([
    SsmContactsArnSchema,
    Type.Any({ description: 'The ARN of the contact or escalation plan.' }),
  ]),
  Alias: Type.Intersect([
    ContactAliasSchema,
    Type.Any({
      description:
        'The alias of the contact or escalation plan. The alias is unique and identifiable.',
    }),
  ]),
  DisplayName: Type.Optional(
    Type.Intersect([
      ContactNameSchema,
      Type.Any({ description: 'The full name of the contact or escalation plan.' }),
    ]),
  ),
  Type: Type.Intersect([
    ContactTypeSchema,
    Type.Any({
      description: 'The type of contact, either <code>PERSONAL</code> or <code>ESCALATION</code>.',
    }),
  ]),
  Plan: Type.Intersect([
    PlanSchema,
    Type.Any({
      description:
        'Details about the specific timing or stages and targets of the escalation plan or engagement plan.',
    }),
  ]),
})

export type GetContactResult = Static<typeof GetContactResultSchema>

export const GetContactRequestSchema = Type.Object({
  ContactId: Type.Intersect([
    SsmContactsArnSchema,
    Type.Any({ description: 'The Amazon Resource Name (ARN) of the contact or escalation plan.' }),
  ]),
})

export type GetContactRequest = Static<typeof GetContactRequestSchema>

export const ActivationStatusSchema = Type.Union([
  Type.Literal('ACTIVATED'),
  Type.Literal('NOT_ACTIVATED'),
])

export type ActivationStatus = Static<typeof ActivationStatusSchema>

export const GetContactChannelResultSchema = Type.Object({
  ContactArn: Type.Intersect([
    SsmContactsArnSchema,
    Type.Any({ description: 'The ARN of the contact that the channel belongs to.' }),
  ]),
  ContactChannelArn: Type.Intersect([
    SsmContactsArnSchema,
    Type.Any({ description: 'The ARN of the contact channel.' }),
  ]),
  Name: Type.Intersect([
    ChannelNameSchema,
    Type.Any({ description: 'The name of the contact channel' }),
  ]),
  Type: Type.Intersect([
    ChannelTypeSchema,
    Type.Any({
      description:
        'The type of contact channel. The type is <code>SMS</code>, <code>VOICE</code>, or <code>EMAIL</code>.',
    }),
  ]),
  DeliveryAddress: Type.Intersect([
    ContactChannelAddressSchema,
    Type.Any({
      description:
        'The details that Incident Manager uses when trying to engage the contact channel.',
    }),
  ]),
  ActivationStatus: Type.Optional(
    Type.Intersect([
      ActivationStatusSchema,
      Type.Any({
        description: 'A Boolean value indicating if the contact channel has been activated or not.',
      }),
    ]),
  ),
})

export type GetContactChannelResult = Static<typeof GetContactChannelResultSchema>

export const GetContactChannelRequestSchema = Type.Object({
  ContactChannelId: Type.Intersect([
    SsmContactsArnSchema,
    Type.Any({
      description:
        'The Amazon Resource Name (ARN) of the contact channel you want information about.',
    }),
  ]),
})

export type GetContactChannelRequest = Static<typeof GetContactChannelRequestSchema>

export const PolicySchema = Type.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 395000 })

export type Policy = Static<typeof PolicySchema>

export const GetContactPolicyResultSchema = Type.Object({
  ContactArn: Type.Optional(
    Type.Intersect([
      SsmContactsArnSchema,
      Type.Any({ description: 'The ARN of the contact or escalation plan.' }),
    ]),
  ),
  Policy: Type.Optional(
    Type.Intersect([
      PolicySchema,
      Type.Any({
        description:
          'Details about the resource policy attached to the contact or escalation plan.',
      }),
    ]),
  ),
})

export type GetContactPolicyResult = Static<typeof GetContactPolicyResultSchema>

export const GetContactPolicyRequestSchema = Type.Object({
  ContactArn: Type.Intersect([
    SsmContactsArnSchema,
    Type.Any({ description: 'The Amazon Resource Name (ARN) of the contact or escalation plan.' }),
  ]),
})

export type GetContactPolicyRequest = Static<typeof GetContactPolicyRequestSchema>

export const GetRotationResultSchema = Type.Object({
  RotationArn: Type.Intersect([
    SsmContactsArnSchema,
    Type.Any({ description: 'The Amazon Resource Name (ARN) of the on-call rotation.' }),
  ]),
  Name: Type.Intersect([
    RotationNameSchema,
    Type.Any({ description: 'The name of the on-call rotation.' }),
  ]),
  ContactIds: Type.Intersect([
    RotationContactsArnListSchema,
    Type.Any({
      description:
        'The Amazon Resource Names (ARNs) of the contacts assigned to the on-call rotation team.',
    }),
  ]),
  StartTime: Type.Intersect([
    DateTimeSchema,
    Type.Any({ description: 'The specified start time for the on-call rotation.' }),
  ]),
  TimeZoneId: Type.Intersect([
    TimeZoneIdSchema,
    Type.Any({
      description:
        'The time zone that the rotation’s activity is based on, in Internet Assigned Numbers Authority (IANA) format.',
    }),
  ]),
  Recurrence: Type.Intersect([
    RecurrenceSettingsSchema,
    Type.Any({
      description:
        'Specifies how long a rotation lasts before restarting at the beginning of the shift order.',
    }),
  ]),
})

export type GetRotationResult = Static<typeof GetRotationResultSchema>

export const GetRotationRequestSchema = Type.Object({
  RotationId: Type.Intersect([
    SsmContactsArnSchema,
    Type.Any({
      description:
        'The Amazon Resource Name (ARN) of the on-call rotation to retrieve information about.',
    }),
  ]),
})

export type GetRotationRequest = Static<typeof GetRotationRequestSchema>

export const GetRotationOverrideResultSchema = Type.Object({
  RotationOverrideId: Type.Optional(
    Type.Intersect([
      UuidSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the override to an on-call rotation.',
      }),
    ]),
  ),
  RotationArn: Type.Optional(
    Type.Intersect([
      SsmContactsArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the on-call rotation that was overridden.',
      }),
    ]),
  ),
  NewContactIds: Type.Optional(
    Type.Intersect([
      SsmContactsArnListSchema,
      Type.Any({
        description:
          'The Amazon Resource Names (ARNs) of the contacts assigned to the override of the on-call rotation.',
      }),
    ]),
  ),
  StartTime: Type.Optional(
    Type.Intersect([
      DateTimeSchema,
      Type.Any({ description: 'The date and time when the override goes into effect.' }),
    ]),
  ),
  EndTime: Type.Optional(
    Type.Intersect([
      DateTimeSchema,
      Type.Any({ description: 'The date and time when the override ends.' }),
    ]),
  ),
  CreateTime: Type.Optional(
    Type.Intersect([
      DateTimeSchema,
      Type.Any({ description: 'The date and time when the override was created.' }),
    ]),
  ),
})

export type GetRotationOverrideResult = Static<typeof GetRotationOverrideResultSchema>

export const GetRotationOverrideRequestSchema = Type.Object({
  RotationId: Type.Intersect([
    SsmContactsArnSchema,
    Type.Any({
      description:
        'The Amazon Resource Name (ARN) of the overridden rotation to retrieve information about.',
    }),
  ]),
  RotationOverrideId: Type.Intersect([
    UuidSchema,
    Type.Any({
      description:
        'The Amazon Resource Name (ARN) of the on-call rotation override to retrieve information about.',
    }),
  ]),
})

export type GetRotationOverrideRequest = Static<typeof GetRotationOverrideRequestSchema>

export const PaginationTokenSchema = Type.String({
  pattern: '^[\\\\\\/a-zA-Z0-9_+=\\-]*$',
  maxLength: 2048,
})

export type PaginationToken = Static<typeof PaginationTokenSchema>

export const ContactChannelSchema = Type.Object(
  {
    ContactChannelArn: Type.Intersect([
      SsmContactsArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the contact channel.' }),
    ]),
    ContactArn: Type.Intersect([
      SsmContactsArnSchema,
      Type.Any({ description: 'The ARN of the contact that contains the contact channel.' }),
    ]),
    Name: Type.Intersect([
      ChannelNameSchema,
      Type.Any({ description: 'The name of the contact channel.' }),
    ]),
    Type: Type.Optional(
      Type.Intersect([
        ChannelTypeSchema,
        Type.Any({
          description:
            '<p>The type of the contact channel. Incident Manager supports three contact methods:</p> <ul> <li> <p>SMS</p> </li> <li> <p>VOICE</p> </li> <li> <p>EMAIL</p> </li> </ul>',
        }),
      ]),
    ),
    DeliveryAddress: Type.Intersect([
      ContactChannelAddressSchema,
      Type.Any({
        description:
          'The details that Incident Manager uses when trying to engage the contact channel.',
      }),
    ]),
    ActivationStatus: Type.Intersect([
      ActivationStatusSchema,
      Type.Any({
        description:
          "A Boolean value describing if the contact channel has been activated or not. If the contact channel isn't activated, Incident Manager can't engage the contact through it.",
      }),
    ]),
  },
  { description: 'The method that Incident Manager uses to engage a contact.' },
)

export type ContactChannel = Static<typeof ContactChannelSchema>

export const ContactChannelListSchema = Type.Array(ContactChannelSchema)

export type ContactChannelList = Static<typeof ContactChannelListSchema>

export const ListContactChannelsResultSchema = Type.Object({
  NextToken: Type.Optional(
    Type.Intersect([
      PaginationTokenSchema,
      Type.Any({ description: 'The pagination token to continue to the next page of results.' }),
    ]),
  ),
  ContactChannels: Type.Intersect([
    ContactChannelListSchema,
    Type.Any({ description: 'A list of contact channels related to the specified contact.' }),
  ]),
})

export type ListContactChannelsResult = Static<typeof ListContactChannelsResultSchema>

export const MaxResultsSchema = Type.Integer({ minimum: 0, maximum: 1024 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListContactChannelsRequestSchema = Type.Object({
  ContactId: Type.Intersect([
    SsmContactsArnSchema,
    Type.Any({ description: 'The Amazon Resource Name (ARN) of the contact.' }),
  ]),
  NextToken: Type.Optional(
    Type.Intersect([
      PaginationTokenSchema,
      Type.Any({ description: 'The pagination token to continue to the next page of results.' }),
    ]),
  ),
  MaxResults: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({ description: 'The maximum number of contact channels per page.' }),
    ]),
  ),
})

export type ListContactChannelsRequest = Static<typeof ListContactChannelsRequestSchema>

export const ContactSchema = Type.Object(
  {
    ContactArn: Type.Intersect([
      SsmContactsArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the contact or escalation plan.',
      }),
    ]),
    Alias: Type.Intersect([
      ContactAliasSchema,
      Type.Any({
        description: 'The unique and identifiable alias of the contact or escalation plan.',
      }),
    ]),
    DisplayName: Type.Optional(
      Type.Intersect([
        ContactNameSchema,
        Type.Any({ description: 'The full name of the contact or escalation plan.' }),
      ]),
    ),
    Type: Type.Intersect([
      ContactTypeSchema,
      Type.Any({
        description:
          'Refers to the type of contact. A single contact is type <code>PERSONAL</code> and an escalation plan is type <code>ESCALATION</code>.',
      }),
    ]),
  },
  {
    description:
      'A personal contact or escalation plan that Incident Manager engages during an incident.',
  },
)

export type Contact = Static<typeof ContactSchema>

export const ContactsListSchema = Type.Array(ContactSchema)

export type ContactsList = Static<typeof ContactsListSchema>

export const ListContactsResultSchema = Type.Object({
  NextToken: Type.Optional(
    Type.Intersect([
      PaginationTokenSchema,
      Type.Any({ description: 'The pagination token to continue to the next page of results.' }),
    ]),
  ),
  Contacts: Type.Optional(
    Type.Intersect([
      ContactsListSchema,
      Type.Any({
        description:
          'A list of the contacts and escalation plans in your Incident Manager account.',
      }),
    ]),
  ),
})

export type ListContactsResult = Static<typeof ListContactsResultSchema>

export const ListContactsRequestSchema = Type.Object({
  NextToken: Type.Optional(
    Type.Intersect([
      PaginationTokenSchema,
      Type.Any({ description: 'The pagination token to continue to the next page of results.' }),
    ]),
  ),
  MaxResults: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({
        description: 'The maximum number of contacts and escalation plans per page of results.',
      }),
    ]),
  ),
  AliasPrefix: Type.Optional(
    Type.Intersect([
      ContactAliasSchema,
      Type.Any({
        description: "Used to list only contacts who's aliases start with the specified prefix.",
      }),
    ]),
  ),
  Type: Type.Optional(
    Type.Intersect([
      ContactTypeSchema,
      Type.Any({
        description:
          'The type of contact. A contact is type <code>PERSONAL</code> and an escalation plan is type <code>ESCALATION</code>.',
      }),
    ]),
  ),
})

export type ListContactsRequest = Static<typeof ListContactsRequestSchema>

export const EngagementSchema = Type.Object(
  {
    EngagementArn: Type.Intersect([
      SsmContactsArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the engagement.' }),
    ]),
    ContactArn: Type.Intersect([
      SsmContactsArnSchema,
      Type.Any({
        description: 'The ARN of the escalation plan or contact that Incident Manager is engaging.',
      }),
    ]),
    Sender: Type.Intersect([
      SenderSchema,
      Type.Any({ description: 'The user that started the engagement.' }),
    ]),
    IncidentId: Type.Optional(
      Type.Intersect([
        IncidentIdSchema,
        Type.Any({ description: "The ARN of the incident that's engaging the contact." }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The time that the engagement began.' }),
      ]),
    ),
    StopTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The time that the engagement ended.' }),
      ]),
    ),
  },
  {
    description:
      'Incident Manager reaching out to a contact or escalation plan to engage contact during an incident.',
  },
)

export type Engagement = Static<typeof EngagementSchema>

export const EngagementsListSchema = Type.Array(EngagementSchema)

export type EngagementsList = Static<typeof EngagementsListSchema>

export const ListEngagementsResultSchema = Type.Object({
  NextToken: Type.Optional(
    Type.Intersect([
      PaginationTokenSchema,
      Type.Any({ description: 'The pagination token to continue to the next page of results.' }),
    ]),
  ),
  Engagements: Type.Intersect([
    EngagementsListSchema,
    Type.Any({
      description:
        'A list of each engagement that occurred during the specified time range of an incident.',
    }),
  ]),
})

export type ListEngagementsResult = Static<typeof ListEngagementsResultSchema>

export const TimeRangeSchema = Type.Object(
  {
    StartTime: Type.Optional(
      Type.Intersect([DateTimeSchema, Type.Any({ description: 'The start of the time range.' })]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([DateTimeSchema, Type.Any({ description: 'The end of the time range.' })]),
    ),
  },
  { description: 'A range of between two set times' },
)

export type TimeRange = Static<typeof TimeRangeSchema>

export const ListEngagementsRequestSchema = Type.Object({
  NextToken: Type.Optional(
    Type.Intersect([
      PaginationTokenSchema,
      Type.Any({ description: 'The pagination token to continue to the next page of results.' }),
    ]),
  ),
  MaxResults: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({ description: 'The maximum number of engagements per page of results.' }),
    ]),
  ),
  IncidentId: Type.Optional(
    Type.Intersect([
      IncidentIdSchema,
      Type.Any({
        description:
          "The Amazon Resource Name (ARN) of the incident you're listing engagements for.",
      }),
    ]),
  ),
  TimeRangeValue: Type.Optional(
    Type.Intersect([
      TimeRangeSchema,
      Type.Any({ description: 'The time range to lists engagements for an incident.' }),
    ]),
  ),
})

export type ListEngagementsRequest = Static<typeof ListEngagementsRequestSchema>

export const ReceiptTypeSchema = Type.Union([
  Type.Literal('DELIVERED'),
  Type.Literal('ERROR'),
  Type.Literal('READ'),
  Type.Literal('SENT'),
  Type.Literal('STOP'),
])

export type ReceiptType = Static<typeof ReceiptTypeSchema>

export const ReceiptSchema = Type.Object(
  {
    ContactChannelArn: Type.Optional(
      Type.Intersect([
        SsmContactsArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the contact channel Incident Manager engaged.',
        }),
      ]),
    ),
    ReceiptType: Type.Intersect([
      ReceiptTypeSchema,
      Type.Any({
        description:
          'The type follows the engagement cycle, <code>SENT</code>, <code>DELIVERED</code>, and <code>READ</code>.',
      }),
    ]),
    ReceiptInfo: Type.Optional(
      Type.Intersect([
        ReceiptInfoSchema,
        Type.Any({ description: 'Information provided during the page acknowledgement.' }),
      ]),
    ),
    ReceiptTime: Type.Intersect([
      DateTimeSchema,
      Type.Any({
        description:
          'The time receipt was <code>SENT</code>, <code>DELIVERED</code>, or <code>READ</code>.',
      }),
    ]),
  },
  { description: 'Records events during an engagement.' },
)

export type Receipt = Static<typeof ReceiptSchema>

export const ReceiptsListSchema = Type.Array(ReceiptSchema)

export type ReceiptsList = Static<typeof ReceiptsListSchema>

export const ListPageReceiptsResultSchema = Type.Object({
  NextToken: Type.Optional(
    Type.Intersect([
      PaginationTokenSchema,
      Type.Any({ description: 'The pagination token to continue to the next page of results.' }),
    ]),
  ),
  Receipts: Type.Optional(
    Type.Intersect([
      ReceiptsListSchema,
      Type.Any({ description: 'A list of each acknowledgement.' }),
    ]),
  ),
})

export type ListPageReceiptsResult = Static<typeof ListPageReceiptsResultSchema>

export const ListPageReceiptsRequestSchema = Type.Object({
  PageId: Type.Intersect([
    SsmContactsArnSchema,
    Type.Any({
      description:
        'The Amazon Resource Name (ARN) of the engagement to a specific contact channel.',
    }),
  ]),
  NextToken: Type.Optional(
    Type.Intersect([
      PaginationTokenSchema,
      Type.Any({ description: 'The pagination token to continue to the next page of results.' }),
    ]),
  ),
  MaxResults: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({ description: 'The maximum number of acknowledgements per page of results.' }),
    ]),
  ),
})

export type ListPageReceiptsRequest = Static<typeof ListPageReceiptsRequestSchema>

export const StageIndexSchema = Type.Integer({ minimum: 0, maximum: 100 })

export type StageIndex = Static<typeof StageIndexSchema>

export const ResolutionContactSchema = Type.Object(
  {
    ContactArn: Type.Intersect([
      SsmContactsArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of a contact in the engagement resolution process. ',
      }),
    ]),
    Type: Type.Intersect([
      ContactTypeSchema,
      Type.Any({ description: 'The type of contact for a resolution step.' }),
    ]),
    StageIndex: Type.Optional(
      Type.Intersect([
        StageIndexSchema,
        Type.Any({
          description: 'The stage in the escalation plan that resolves to this contact.',
        }),
      ]),
    ),
  },
  {
    description:
      '<p>Information about the engagement resolution steps. The resolution starts from the first contact, which can be an escalation plan, then resolves to an on-call rotation, and finally to a personal contact.</p> <p>The <code>ResolutionContact</code> structure describes the information for each node or step in that process. It contains information about different contact types, such as the escalation, rotation, and personal contacts.</p>',
  },
)

export type ResolutionContact = Static<typeof ResolutionContactSchema>

export const ResolutionListSchema = Type.Array(ResolutionContactSchema)

export type ResolutionList = Static<typeof ResolutionListSchema>

export const ListPageResolutionsResultSchema = Type.Object({
  NextToken: Type.Optional(
    Type.Intersect([
      PaginationTokenSchema,
      Type.Any({
        description:
          'The token for the next set of items to return. Use this token to get the next set of results.',
      }),
    ]),
  ),
  PageResolutions: Type.Intersect([
    ResolutionListSchema,
    Type.Any({ description: 'Information about the resolution for an engagement.' }),
  ]),
})

export type ListPageResolutionsResult = Static<typeof ListPageResolutionsResultSchema>

export const ListPageResolutionsRequestSchema = Type.Object({
  NextToken: Type.Optional(
    Type.Intersect([
      PaginationTokenSchema,
      Type.Any({
        description: 'A token to start the list. Use this token to get the next set of results.',
      }),
    ]),
  ),
  PageId: Type.Intersect([
    SsmContactsArnSchema,
    Type.Any({
      description: 'The Amazon Resource Name (ARN) of the contact engaged for the incident.',
    }),
  ]),
})

export type ListPageResolutionsRequest = Static<typeof ListPageResolutionsRequestSchema>

export const PageSchema = Type.Object(
  {
    PageArn: Type.Intersect([
      SsmContactsArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the page to the contact channel.',
      }),
    ]),
    EngagementArn: Type.Intersect([
      SsmContactsArnSchema,
      Type.Any({ description: 'The ARN of the engagement that this page is part of.' }),
    ]),
    ContactArn: Type.Intersect([
      SsmContactsArnSchema,
      Type.Any({ description: 'The ARN of the contact that Incident Manager is engaging.' }),
    ]),
    Sender: Type.Intersect([
      SenderSchema,
      Type.Any({ description: 'The user that started the engagement.' }),
    ]),
    IncidentId: Type.Optional(
      Type.Intersect([
        IncidentIdSchema,
        Type.Any({ description: "The ARN of the incident that's engaging the contact channel." }),
      ]),
    ),
    SentTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The time that Incident Manager engaged the contact channel.' }),
      ]),
    ),
    DeliveryTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The time the message was delivered to the contact channel.' }),
      ]),
    ),
    ReadTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The time that the contact channel acknowledged engagement.' }),
      ]),
    ),
  },
  { description: "Incident Manager engaging a contact's contact channel." },
)

export type Page = Static<typeof PageSchema>

export const PagesListSchema = Type.Array(PageSchema)

export type PagesList = Static<typeof PagesListSchema>

export const ListPagesByContactResultSchema = Type.Object({
  NextToken: Type.Optional(
    Type.Intersect([
      PaginationTokenSchema,
      Type.Any({ description: 'The pagination token to continue to the next page of results.' }),
    ]),
  ),
  Pages: Type.Intersect([
    PagesListSchema,
    Type.Any({ description: "The list of engagements to a contact's contact channel." }),
  ]),
})

export type ListPagesByContactResult = Static<typeof ListPagesByContactResultSchema>

export const ListPagesByContactRequestSchema = Type.Object({
  ContactId: Type.Intersect([
    SsmContactsArnSchema,
    Type.Any({
      description:
        'The Amazon Resource Name (ARN) of the contact you are retrieving engagements for.',
    }),
  ]),
  NextToken: Type.Optional(
    Type.Intersect([
      PaginationTokenSchema,
      Type.Any({ description: 'The pagination token to continue to the next page of results.' }),
    ]),
  ),
  MaxResults: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({
        description:
          'The maximum number of engagements to contact channels to list per page of results. ',
      }),
    ]),
  ),
})

export type ListPagesByContactRequest = Static<typeof ListPagesByContactRequestSchema>

export const ListPagesByEngagementResultSchema = Type.Object({
  NextToken: Type.Optional(
    Type.Intersect([
      PaginationTokenSchema,
      Type.Any({ description: 'The pagination token to continue to the next page of results.' }),
    ]),
  ),
  Pages: Type.Intersect([
    PagesListSchema,
    Type.Any({ description: 'The list of engagements to contact channels.' }),
  ]),
})

export type ListPagesByEngagementResult = Static<typeof ListPagesByEngagementResultSchema>

export const ListPagesByEngagementRequestSchema = Type.Object({
  EngagementId: Type.Intersect([
    SsmContactsArnSchema,
    Type.Any({ description: 'The Amazon Resource Name (ARN) of the engagement.' }),
  ]),
  NextToken: Type.Optional(
    Type.Intersect([
      PaginationTokenSchema,
      Type.Any({ description: 'The pagination token to continue to the next page of results.' }),
    ]),
  ),
  MaxResults: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({
        description:
          'The maximum number of engagements to contact channels to list per page of results.',
      }),
    ]),
  ),
})

export type ListPagesByEngagementRequest = Static<typeof ListPagesByEngagementRequestSchema>

export const ShiftTypeSchema = Type.Union([Type.Literal('REGULAR'), Type.Literal('OVERRIDDEN')])

export type ShiftType = Static<typeof ShiftTypeSchema>

export const ShiftDetailsSchema = Type.Object(
  {
    OverriddenContactIds: Type.Intersect([
      SsmContactsArnListSchema,
      Type.Any({
        description:
          'The Amazon Resources Names (ARNs) of the contacts who were replaced in a shift when an override was created. If the override is deleted, these contacts are restored to the shift.',
      }),
    ]),
  },
  { description: 'Information about overrides to an on-call rotation shift.' },
)

export type ShiftDetails = Static<typeof ShiftDetailsSchema>

export const RotationShiftSchema = Type.Object(
  {
    ContactIds: Type.Optional(
      Type.Intersect([
        SsmContactsArnListSchema,
        Type.Any({
          description:
            'The Amazon Resource Names (ARNs) of the contacts who are part of the shift rotation. ',
        }),
      ]),
    ),
    StartTime: Type.Intersect([
      DateTimeSchema,
      Type.Any({ description: 'The time a shift rotation begins.' }),
    ]),
    EndTime: Type.Intersect([
      DateTimeSchema,
      Type.Any({ description: 'The time a shift rotation ends.' }),
    ]),
    Type: Type.Optional(
      Type.Intersect([ShiftTypeSchema, Type.Any({ description: 'The type of shift rotation.' })]),
    ),
    ShiftDetails: Type.Optional(
      Type.Intersect([
        ShiftDetailsSchema,
        Type.Any({ description: 'Additional information about an on-call rotation shift.' }),
      ]),
    ),
  },
  { description: 'Information about a shift that belongs to an on-call rotation.' },
)

export type RotationShift = Static<typeof RotationShiftSchema>

export const RotationShiftsSchema = Type.Array(RotationShiftSchema)

export type RotationShifts = Static<typeof RotationShiftsSchema>

export const ListPreviewRotationShiftsResultSchema = Type.Object({
  RotationShifts: Type.Optional(
    Type.Intersect([
      RotationShiftsSchema,
      Type.Any({
        description: 'Details about a rotation shift, including times, types, and contacts.',
      }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      PaginationTokenSchema,
      Type.Any({
        description:
          'The token for the next set of items to return. This token is used to get the next set of results.',
      }),
    ]),
  ),
})

export type ListPreviewRotationShiftsResult = Static<typeof ListPreviewRotationShiftsResultSchema>

export const MemberSchema = Type.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 512 })

export type Member = Static<typeof MemberSchema>

export const RotationPreviewMemberListSchema = Type.Array(MemberSchema, {
  minItems: 1,
  maxItems: 30,
})

export type RotationPreviewMemberList = Static<typeof RotationPreviewMemberListSchema>

export const RotationOverridePreviewMemberListSchema = Type.Array(MemberSchema, {
  minItems: 0,
  maxItems: 30,
})

export type RotationOverridePreviewMemberList = Static<
  typeof RotationOverridePreviewMemberListSchema
>

export const PreviewOverrideSchema = Type.Object(
  {
    NewMembers: Type.Optional(
      Type.Intersect([
        RotationOverridePreviewMemberListSchema,
        Type.Any({
          description: 'Information about contacts to add to an on-call rotation override.',
        }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'Information about the time a rotation override would begin.' }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'Information about the time a rotation override would end.' }),
      ]),
    ),
  },
  { description: 'Information about contacts and times that an on-call override replaces.' },
)

export type PreviewOverride = Static<typeof PreviewOverrideSchema>

export const OverrideListSchema = Type.Array(PreviewOverrideSchema)

export type OverrideList = Static<typeof OverrideListSchema>

export const ListPreviewRotationShiftsRequestSchema = Type.Object({
  RotationStartTime: Type.Optional(
    Type.Intersect([
      DateTimeSchema,
      Type.Any({
        description:
          'The date and time a rotation would begin. The first shift is calculated from this date and time.',
      }),
    ]),
  ),
  StartTime: Type.Optional(
    Type.Intersect([
      DateTimeSchema,
      Type.Any({
        description:
          'Used to filter the range of calculated shifts before sending the response back to the user. ',
      }),
    ]),
  ),
  EndTime: Type.Intersect([
    DateTimeSchema,
    Type.Any({ description: 'The date and time a rotation shift would end.' }),
  ]),
  Members: Type.Intersect([
    RotationPreviewMemberListSchema,
    Type.Any({ description: 'The contacts that would be assigned to a rotation.' }),
  ]),
  TimeZoneId: Type.Intersect([
    TimeZoneIdSchema,
    Type.Any({
      description:
        'The time zone the rotation’s activity would be based on, in Internet Assigned Numbers Authority (IANA) format. For example: "America/Los_Angeles", "UTC", or "Asia/Seoul". ',
    }),
  ]),
  Recurrence: Type.Intersect([
    RecurrenceSettingsSchema,
    Type.Any({
      description:
        'Information about how long a rotation would last before restarting at the beginning of the shift order.',
    }),
  ]),
  Overrides: Type.Optional(
    Type.Intersect([
      OverrideListSchema,
      Type.Any({
        description: 'Information about changes that would be made in a rotation override.',
      }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      PaginationTokenSchema,
      Type.Any({
        description:
          'A token to start the list. This token is used to get the next set of results.',
      }),
    ]),
  ),
  MaxResults: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({
        description:
          'The maximum number of items to return for this call. The call also returns a token that can be specified in a subsequent call to get the next set of results.',
      }),
    ]),
  ),
})

export type ListPreviewRotationShiftsRequest = Static<typeof ListPreviewRotationShiftsRequestSchema>

export const RotationOverrideSchema = Type.Object(
  {
    RotationOverrideId: Type.Intersect([
      UuidSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the override to an on-call rotation.',
      }),
    ]),
    NewContactIds: Type.Intersect([
      SsmContactsArnListSchema,
      Type.Any({
        description:
          'The Amazon Resource Names (ARNs) of the contacts assigned to the override of the on-call rotation.',
      }),
    ]),
    StartTime: Type.Intersect([
      DateTimeSchema,
      Type.Any({ description: 'The time a rotation override begins.' }),
    ]),
    EndTime: Type.Intersect([
      DateTimeSchema,
      Type.Any({ description: 'The time a rotation override ends.' }),
    ]),
    CreateTime: Type.Intersect([
      DateTimeSchema,
      Type.Any({ description: 'The time a rotation override was created.' }),
    ]),
  },
  { description: 'Information about an override specified for an on-call rotation.' },
)

export type RotationOverride = Static<typeof RotationOverrideSchema>

export const RotationOverridesSchema = Type.Array(RotationOverrideSchema)

export type RotationOverrides = Static<typeof RotationOverridesSchema>

export const ListRotationOverridesResultSchema = Type.Object({
  RotationOverrides: Type.Optional(
    Type.Intersect([
      RotationOverridesSchema,
      Type.Any({ description: 'A list of rotation overrides in the specified time range.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      PaginationTokenSchema,
      Type.Any({
        description:
          'The token for the next set of items to return. Use this token to get the next set of results.',
      }),
    ]),
  ),
})

export type ListRotationOverridesResult = Static<typeof ListRotationOverridesResultSchema>

export const ListRotationOverridesRequestSchema = Type.Object({
  RotationId: Type.Intersect([
    SsmContactsArnSchema,
    Type.Any({
      description: 'The Amazon Resource Name (ARN) of the rotation to retrieve information about.',
    }),
  ]),
  StartTime: Type.Intersect([
    DateTimeSchema,
    Type.Any({
      description: 'The date and time for the beginning of a time range for listing overrides.',
    }),
  ]),
  EndTime: Type.Intersect([
    DateTimeSchema,
    Type.Any({
      description: 'The date and time for the end of a time range for listing overrides.',
    }),
  ]),
  NextToken: Type.Optional(
    Type.Intersect([
      PaginationTokenSchema,
      Type.Any({
        description: 'A token to start the list. Use this token to get the next set of results.',
      }),
    ]),
  ),
  MaxResults: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({
        description:
          'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
      }),
    ]),
  ),
})

export type ListRotationOverridesRequest = Static<typeof ListRotationOverridesRequestSchema>

export const ListRotationShiftsResultSchema = Type.Object({
  RotationShifts: Type.Optional(
    Type.Intersect([
      RotationShiftsSchema,
      Type.Any({ description: 'Information about shifts that meet the filter criteria.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      PaginationTokenSchema,
      Type.Any({
        description:
          'The token for the next set of items to return. Use this token to get the next set of results.',
      }),
    ]),
  ),
})

export type ListRotationShiftsResult = Static<typeof ListRotationShiftsResultSchema>

export const ListRotationShiftsRequestSchema = Type.Object({
  RotationId: Type.Intersect([
    SsmContactsArnSchema,
    Type.Any({
      description:
        'The Amazon Resource Name (ARN) of the rotation to retrieve shift information about. ',
    }),
  ]),
  StartTime: Type.Optional(
    Type.Intersect([
      DateTimeSchema,
      Type.Any({
        description: 'The date and time for the beginning of the time range to list shifts for.',
      }),
    ]),
  ),
  EndTime: Type.Intersect([
    DateTimeSchema,
    Type.Any({
      description: 'The date and time for the end of the time range to list shifts for.',
    }),
  ]),
  NextToken: Type.Optional(
    Type.Intersect([
      PaginationTokenSchema,
      Type.Any({
        description: 'A token to start the list. Use this token to get the next set of results.',
      }),
    ]),
  ),
  MaxResults: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({
        description:
          'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
      }),
    ]),
  ),
})

export type ListRotationShiftsRequest = Static<typeof ListRotationShiftsRequestSchema>

export const RotationSchema = Type.Object(
  {
    RotationArn: Type.Intersect([
      SsmContactsArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the rotation.' }),
    ]),
    Name: Type.Intersect([
      RotationNameSchema,
      Type.Any({ description: 'The name of the rotation.' }),
    ]),
    ContactIds: Type.Optional(
      Type.Intersect([
        SsmContactsArnListSchema,
        Type.Any({
          description:
            'The Amazon Resource Names (ARNs) of the contacts assigned to the rotation team.',
        }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date and time the rotation becomes active.' }),
      ]),
    ),
    TimeZoneId: Type.Optional(
      Type.Intersect([
        TimeZoneIdSchema,
        Type.Any({
          description:
            'The time zone the rotation’s activity is based on, in Internet Assigned Numbers Authority (IANA) format. For example: "America/Los_Angeles", "UTC", or "Asia/Seoul". ',
        }),
      ]),
    ),
    Recurrence: Type.Optional(
      Type.Intersect([
        RecurrenceSettingsSchema,
        Type.Any({
          description:
            'Information about when an on-call rotation is in effect and how long the rotation period lasts.',
        }),
      ]),
    ),
  },
  { description: 'Information about a rotation in an on-call schedule.' },
)

export type Rotation = Static<typeof RotationSchema>

export const RotationsSchema = Type.Array(RotationSchema)

export type Rotations = Static<typeof RotationsSchema>

export const ListRotationsResultSchema = Type.Object({
  NextToken: Type.Optional(
    Type.Intersect([
      PaginationTokenSchema,
      Type.Any({
        description:
          'The token for the next set of items to return. Use this token to get the next set of results.',
      }),
    ]),
  ),
  Rotations: Type.Intersect([
    RotationsSchema,
    Type.Any({ description: 'Information about rotations that meet the filter criteria.' }),
  ]),
})

export type ListRotationsResult = Static<typeof ListRotationsResultSchema>

export const ListRotationsRequestSchema = Type.Object({
  RotationNamePrefix: Type.Optional(
    Type.Intersect([
      RotationNameSchema,
      Type.Any({
        description:
          'A filter to include rotations in list results based on their common prefix. For example, entering prod returns a list of all rotation names that begin with <code>prod</code>, such as <code>production</code> and <code>prod-1</code>.',
      }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      PaginationTokenSchema,
      Type.Any({
        description: 'A token to start the list. Use this token to get the next set of results.',
      }),
    ]),
  ),
  MaxResults: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({
        description:
          'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
      }),
    ]),
  ),
})

export type ListRotationsRequest = Static<typeof ListRotationsRequestSchema>

export const ListTagsForResourceResultSchema = Type.Object({
  Tags: Type.Optional(
    Type.Intersect([
      TagsListSchema,
      Type.Any({ description: 'The tags related to the contact or escalation plan.' }),
    ]),
  ),
})

export type ListTagsForResourceResult = Static<typeof ListTagsForResourceResultSchema>

export const AmazonResourceNameSchema = Type.String({ minLength: 1, maxLength: 1011 })

export type AmazonResourceName = Static<typeof AmazonResourceNameSchema>

export const ListTagsForResourceRequestSchema = Type.Object({
  ResourceARN: Type.Intersect([
    AmazonResourceNameSchema,
    Type.Any({ description: 'The Amazon Resource Name (ARN) of the contact or escalation plan.' }),
  ]),
})

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const PutContactPolicyResultSchema = Type.Object({})

export type PutContactPolicyResult = Static<typeof PutContactPolicyResultSchema>

export const PutContactPolicyRequestSchema = Type.Object({
  ContactArn: Type.Intersect([
    SsmContactsArnSchema,
    Type.Any({ description: 'The Amazon Resource Name (ARN) of the contact or escalation plan.' }),
  ]),
  Policy: Type.Intersect([
    PolicySchema,
    Type.Any({ description: 'Details of the resource policy.' }),
  ]),
})

export type PutContactPolicyRequest = Static<typeof PutContactPolicyRequestSchema>

export const SendActivationCodeResultSchema = Type.Object({})

export type SendActivationCodeResult = Static<typeof SendActivationCodeResultSchema>

export const SendActivationCodeRequestSchema = Type.Object({
  ContactChannelId: Type.Intersect([
    SsmContactsArnSchema,
    Type.Any({ description: 'The Amazon Resource Name (ARN) of the contact channel.' }),
  ]),
})

export type SendActivationCodeRequest = Static<typeof SendActivationCodeRequestSchema>

export const StartEngagementResultSchema = Type.Object({
  EngagementArn: Type.Intersect([
    SsmContactsArnSchema,
    Type.Any({ description: 'The ARN of the engagement.' }),
  ]),
})

export type StartEngagementResult = Static<typeof StartEngagementResultSchema>

export const StartEngagementRequestSchema = Type.Object({
  ContactId: Type.Intersect([
    SsmContactsArnSchema,
    Type.Any({ description: 'The Amazon Resource Name (ARN) of the contact being engaged.' }),
  ]),
  Sender: Type.Intersect([
    SenderSchema,
    Type.Any({ description: 'The user that started the engagement.' }),
  ]),
  Subject: Type.Intersect([
    SubjectSchema,
    Type.Any({
      description:
        'The secure subject of the message that was sent to the contact. Use this field for engagements to <code>VOICE</code> or <code>EMAIL</code>.',
    }),
  ]),
  Content: Type.Intersect([
    ContentSchema,
    Type.Any({
      description:
        'The secure content of the message that was sent to the contact. Use this field for engagements to <code>VOICE</code> or <code>EMAIL</code>.',
    }),
  ]),
  PublicSubject: Type.Optional(
    Type.Intersect([
      PublicSubjectSchema,
      Type.Any({
        description:
          'The insecure subject of the message that was sent to the contact. Use this field for engagements to <code>SMS</code>.',
      }),
    ]),
  ),
  PublicContent: Type.Optional(
    Type.Intersect([
      PublicContentSchema,
      Type.Any({
        description:
          'The insecure content of the message that was sent to the contact. Use this field for engagements to <code>SMS</code>.',
      }),
    ]),
  ),
  IncidentId: Type.Optional(
    Type.Intersect([
      IncidentIdSchema,
      Type.Any({ description: 'The ARN of the incident that the engagement is part of.' }),
    ]),
  ),
  IdempotencyToken: Type.Optional(
    Type.Intersect([
      IdempotencyTokenSchema,
      Type.Any({
        description:
          'A token ensuring that the operation is called only once with the specified details.',
      }),
    ]),
  ),
})

export type StartEngagementRequest = Static<typeof StartEngagementRequestSchema>

export const StopEngagementResultSchema = Type.Object({})

export type StopEngagementResult = Static<typeof StopEngagementResultSchema>

export const StopReasonSchema = Type.String({ pattern: '^[.\\s\\S]*$', maxLength: 255 })

export type StopReason = Static<typeof StopReasonSchema>

export const StopEngagementRequestSchema = Type.Object({
  EngagementId: Type.Intersect([
    SsmContactsArnSchema,
    Type.Any({ description: 'The Amazon Resource Name (ARN) of the engagement.' }),
  ]),
  Reason: Type.Optional(
    Type.Intersect([
      StopReasonSchema,
      Type.Any({ description: "The reason that you're stopping the engagement." }),
    ]),
  ),
})

export type StopEngagementRequest = Static<typeof StopEngagementRequestSchema>

export const TagResourceResultSchema = Type.Object({})

export type TagResourceResult = Static<typeof TagResourceResultSchema>

export const TagResourceRequestSchema = Type.Object({
  ResourceARN: Type.Intersect([
    AmazonResourceNameSchema,
    Type.Any({ description: 'The Amazon Resource Name (ARN) of the contact or escalation plan.' }),
  ]),
  Tags: Type.Intersect([
    TagsListSchema,
    Type.Any({
      description: 'A list of tags that you are adding to the contact or escalation plan.',
    }),
  ]),
})

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceResultSchema = Type.Object({})

export type UntagResourceResult = Static<typeof UntagResourceResultSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, { minItems: 0, maxItems: 50 })

export type TagKeyList = Static<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = Type.Object({
  ResourceARN: Type.Intersect([
    AmazonResourceNameSchema,
    Type.Any({ description: 'The Amazon Resource Name (ARN) of the contact or escalation plan.' }),
  ]),
  TagKeys: Type.Intersect([
    TagKeyListSchema,
    Type.Any({ description: 'The key of the tag that you want to remove.' }),
  ]),
})

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateContactResultSchema = Type.Object({})

export type UpdateContactResult = Static<typeof UpdateContactResultSchema>

export const UpdateContactRequestSchema = Type.Object({
  ContactId: Type.Intersect([
    SsmContactsArnSchema,
    Type.Any({
      description:
        "The Amazon Resource Name (ARN) of the contact or escalation plan you're updating.",
    }),
  ]),
  DisplayName: Type.Optional(
    Type.Intersect([
      ContactNameSchema,
      Type.Any({ description: 'The full name of the contact or escalation plan.' }),
    ]),
  ),
  Plan: Type.Optional(
    Type.Intersect([
      PlanSchema,
      Type.Any({
        description:
          'A list of stages. A contact has an engagement plan with stages for specified contact channels. An escalation plan uses these stages to contact specified contacts.',
      }),
    ]),
  ),
})

export type UpdateContactRequest = Static<typeof UpdateContactRequestSchema>

export const UpdateContactChannelResultSchema = Type.Object({})

export type UpdateContactChannelResult = Static<typeof UpdateContactChannelResultSchema>

export const UpdateContactChannelRequestSchema = Type.Object({
  ContactChannelId: Type.Intersect([
    SsmContactsArnSchema,
    Type.Any({
      description: 'The Amazon Resource Name (ARN) of the contact channel you want to update.',
    }),
  ]),
  Name: Type.Optional(
    Type.Intersect([
      ChannelNameSchema,
      Type.Any({ description: 'The name of the contact channel.' }),
    ]),
  ),
  DeliveryAddress: Type.Optional(
    Type.Intersect([
      ContactChannelAddressSchema,
      Type.Any({
        description:
          'The details that Incident Manager uses when trying to engage the contact channel.',
      }),
    ]),
  ),
})

export type UpdateContactChannelRequest = Static<typeof UpdateContactChannelRequestSchema>

export const UpdateRotationResultSchema = Type.Object({})

export type UpdateRotationResult = Static<typeof UpdateRotationResultSchema>

export const UpdateRotationRequestSchema = Type.Object({
  RotationId: Type.Intersect([
    SsmContactsArnSchema,
    Type.Any({ description: 'The Amazon Resource Name (ARN) of the rotation to update.' }),
  ]),
  ContactIds: Type.Optional(
    Type.Intersect([
      RotationContactsArnListSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Names (ARNs) of the contacts to include in the updated rotation. </p> <p>The order in which you list the contacts is their shift order in the rotation schedule.</p>',
      }),
    ]),
  ),
  StartTime: Type.Optional(
    Type.Intersect([
      DateTimeSchema,
      Type.Any({ description: 'The date and time the rotation goes into effect.' }),
    ]),
  ),
  TimeZoneId: Type.Optional(
    Type.Intersect([
      TimeZoneIdSchema,
      Type.Any({
        description:
          '<p>The time zone to base the updated rotation’s activity on, in Internet Assigned Numbers Authority (IANA) format. For example: "America/Los_Angeles", "UTC", or "Asia/Seoul". For more information, see the <a href="https://www.iana.org/time-zones">Time Zone Database</a> on the IANA website.</p> <note> <p>Designators for time zones that don’t support Daylight Savings Time Rules, such as Pacific Standard Time (PST) and Pacific Daylight Time (PDT), aren\'t supported.</p> </note>',
      }),
    ]),
  ),
  Recurrence: Type.Intersect([
    RecurrenceSettingsSchema,
    Type.Any({
      description:
        'Information about how long the updated rotation lasts before restarting at the beginning of the shift order.',
    }),
  ]),
})

export type UpdateRotationRequest = Static<typeof UpdateRotationRequestSchema>

export const XAmzContentSha256ParamsSchema = Type.String()
export const XAmzDateParamsSchema = Type.String()
export const XAmzAlgorithmParamsSchema = Type.String()
export const XAmzCredentialParamsSchema = Type.String()
export const XAmzSecurityTokenParamsSchema = Type.String()
export const XAmzSignatureParamsSchema = Type.String()
export const XAmzSignedHeadersParamsSchema = Type.String()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
