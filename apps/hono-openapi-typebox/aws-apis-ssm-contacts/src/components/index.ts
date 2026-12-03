import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AcceptPageResultSchema = Type.Object({}, { ref: 'AcceptPageResult' })

export type AcceptPageResult = Static<typeof AcceptPageResultSchema>

export const SsmContactsArnSchema = Type.String({
  ref: 'SsmContactsArn',
  pattern: 'arn:(aws|aws-cn|aws-us-gov):ssm-contacts:[-\\w+=\\/,.@]*:[0-9]+:([\\w+=\\/,.@:-]+)*',
  minLength: 1,
  maxLength: 2048,
})

export type SsmContactsArn = Static<typeof SsmContactsArnSchema>

export const AcceptTypeSchema = Type.Union([Type.Literal('DELIVERED'), Type.Literal('READ')], {
  ref: 'AcceptType',
})

export type AcceptType = Static<typeof AcceptTypeSchema>

export const ReceiptInfoSchema = Type.String({
  ref: 'ReceiptInfo',
  pattern: '^[.\\s\\S]*$',
  minLength: 1,
  maxLength: 2048,
})

export type ReceiptInfo = Static<typeof ReceiptInfoSchema>

export const AcceptCodeSchema = Type.String({
  ref: 'AcceptCode',
  pattern: '^[0-9]*$',
  minLength: 6,
  maxLength: 10,
})

export type AcceptCode = Static<typeof AcceptCodeSchema>

export const AcceptCodeValidationSchema = Type.Union(
  [Type.Literal('IGNORE'), Type.Literal('ENFORCE')],
  { ref: 'AcceptCodeValidation' },
)

export type AcceptCodeValidation = Static<typeof AcceptCodeValidationSchema>

export const AcceptPageRequestSchema = Type.Object(
  {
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
  },
  { ref: 'AcceptPageRequest' },
)

export type AcceptPageRequest = Static<typeof AcceptPageRequestSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const InternalServerExceptionSchema = Type.Any({ ref: 'InternalServerException' })

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const ActivateContactChannelResultSchema = Type.Object(
  {},
  { ref: 'ActivateContactChannelResult' },
)

export type ActivateContactChannelResult = Static<typeof ActivateContactChannelResultSchema>

export const ActivationCodeSchema = Type.String({
  ref: 'ActivationCode',
  pattern: '^[0-9]*$',
  minLength: 6,
  maxLength: 10,
})

export type ActivationCode = Static<typeof ActivationCodeSchema>

export const ActivateContactChannelRequestSchema = Type.Object(
  {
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
  },
  { ref: 'ActivateContactChannelRequest' },
)

export type ActivateContactChannelRequest = Static<typeof ActivateContactChannelRequestSchema>

export const CreateContactResultSchema = Type.Object(
  {
    ContactArn: Type.Intersect([
      SsmContactsArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the created contact or escalation plan.',
      }),
    ]),
  },
  { ref: 'CreateContactResult' },
)

export type CreateContactResult = Static<typeof CreateContactResultSchema>

export const ContactAliasSchema = Type.String({
  ref: 'ContactAlias',
  pattern: '^[a-z0-9_\\-]*$',
  minLength: 1,
  maxLength: 255,
})

export type ContactAlias = Static<typeof ContactAliasSchema>

export const ContactNameSchema = Type.String({
  ref: 'ContactName',
  pattern: '^[\\p{L}\\p{Z}\\p{N}_.\\-]*$',
  minLength: 0,
  maxLength: 255,
})

export type ContactName = Static<typeof ContactNameSchema>

export const ContactTypeSchema = Type.Union(
  [Type.Literal('PERSONAL'), Type.Literal('ESCALATION'), Type.Literal('ONCALL_SCHEDULE')],
  { ref: 'ContactType' },
)

export type ContactType = Static<typeof ContactTypeSchema>

export const StageDurationInMinsSchema = Type.Integer({
  ref: 'StageDurationInMins',
  minimum: 0,
  maximum: 30,
})

export type StageDurationInMins = Static<typeof StageDurationInMinsSchema>

export const RetryIntervalInMinutesSchema = Type.Integer({
  ref: 'RetryIntervalInMinutes',
  minimum: 0,
  maximum: 60,
})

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
    ref: 'ChannelTargetInfo',
    description:
      'Information about the contact channel that Incident Manager uses to engage the contact.',
  },
)

export type ChannelTargetInfo = Static<typeof ChannelTargetInfoSchema>

export const IsEssentialSchema = Type.Boolean({ ref: 'IsEssential' })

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
  {
    ref: 'ContactTargetInfo',
    description: 'The contact that Incident Manager is engaging during an incident.',
  },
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
  { ref: 'Target', description: "The contact or contact channel that's being engaged." },
)

export type Target = Static<typeof TargetSchema>

export const TargetsListSchema = Type.Array(TargetSchema, { ref: 'TargetsList' })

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
    ref: 'Stage',
    description:
      'A set amount of time that an escalation plan or engagement plan engages the specified contacts or contact methods.',
  },
)

export type Stage = Static<typeof StageSchema>

export const StagesListSchema = Type.Array(StageSchema, { ref: 'StagesList' })

export type StagesList = Static<typeof StagesListSchema>

export const SsmContactsArnListSchema = Type.Array(SsmContactsArnSchema, {
  ref: 'SsmContactsArnList',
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
    ref: 'Plan',
    description:
      'Information about the stages and on-call rotation teams associated with an escalation plan or engagement plan. ',
  },
)

export type Plan = Static<typeof PlanSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^[\\\\\\/a-zA-Z0-9_+=\\-]*$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({
  ref: 'TagValue',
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
  { ref: 'Tag', description: 'A container of a key-value name pair.' },
)

export type Tag = Static<typeof TagSchema>

export const TagsListSchema = Type.Array(TagSchema, { ref: 'TagsList', minItems: 0, maxItems: 50 })

export type TagsList = Static<typeof TagsListSchema>

export const IdempotencyTokenSchema = Type.String({
  ref: 'IdempotencyToken',
  pattern: '^[\\\\\\/a-zA-Z0-9_+=\\-]*$',
  maxLength: 2048,
})

export type IdempotencyToken = Static<typeof IdempotencyTokenSchema>

export const CreateContactRequestSchema = Type.Object(
  {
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
  },
  { ref: 'CreateContactRequest' },
)

export type CreateContactRequest = Static<typeof CreateContactRequestSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = Type.Any({
  ref: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = Static<typeof ServiceQuotaExceededExceptionSchema>

export const DataEncryptionExceptionSchema = Type.Any({ ref: 'DataEncryptionException' })

export type DataEncryptionException = Static<typeof DataEncryptionExceptionSchema>

export const CreateContactChannelResultSchema = Type.Object(
  {
    ContactChannelArn: Type.Intersect([
      SsmContactsArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the contact channel.' }),
    ]),
  },
  { ref: 'CreateContactChannelResult' },
)

export type CreateContactChannelResult = Static<typeof CreateContactChannelResultSchema>

export const ChannelNameSchema = Type.String({
  ref: 'ChannelName',
  pattern: '^[\\p{L}\\p{Z}\\p{N}_.\\-]*$',
  minLength: 1,
  maxLength: 255,
})

export type ChannelName = Static<typeof ChannelNameSchema>

export const ChannelTypeSchema = Type.Union(
  [Type.Literal('SMS'), Type.Literal('VOICE'), Type.Literal('EMAIL')],
  { ref: 'ChannelType' },
)

export type ChannelType = Static<typeof ChannelTypeSchema>

export const SimpleAddressSchema = Type.String({
  ref: 'SimpleAddress',
  minLength: 1,
  maxLength: 320,
})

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
    ref: 'ContactChannelAddress',
    description:
      'The details that Incident Manager uses when trying to engage the contact channel.',
  },
)

export type ContactChannelAddress = Static<typeof ContactChannelAddressSchema>

export const DeferActivationSchema = Type.Boolean({ ref: 'DeferActivation' })

export type DeferActivation = Static<typeof DeferActivationSchema>

export const CreateContactChannelRequestSchema = Type.Object(
  {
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
  },
  { ref: 'CreateContactChannelRequest' },
)

export type CreateContactChannelRequest = Static<typeof CreateContactChannelRequestSchema>

export const CreateRotationResultSchema = Type.Object(
  {
    RotationArn: Type.Intersect([
      SsmContactsArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the created rotation.' }),
    ]),
  },
  { ref: 'CreateRotationResult' },
)

export type CreateRotationResult = Static<typeof CreateRotationResultSchema>

export const RotationNameSchema = Type.String({
  ref: 'RotationName',
  pattern: '^[a-zA-Z0-9_\\-\\s\\.]*$',
  minLength: 1,
  maxLength: 255,
})

export type RotationName = Static<typeof RotationNameSchema>

export const RotationContactsArnListSchema = Type.Array(SsmContactsArnSchema, {
  ref: 'RotationContactsArnList',
  minItems: 1,
  maxItems: 30,
})

export type RotationContactsArnList = Static<typeof RotationContactsArnListSchema>

export const DateTimeSchema = Type.String({ ref: 'DateTime', format: 'date-time' })

export type DateTime = Static<typeof DateTimeSchema>

export const TimeZoneIdSchema = Type.String({
  ref: 'TimeZoneId',
  pattern: '^[:a-zA-Z0-9_\\-\\s\\.\\\\/]*$',
  minLength: 1,
  maxLength: 255,
})

export type TimeZoneId = Static<typeof TimeZoneIdSchema>

export const DayOfMonthSchema = Type.Integer({ ref: 'DayOfMonth', minimum: 1, maximum: 31 })

export type DayOfMonth = Static<typeof DayOfMonthSchema>

export const HourOfDaySchema = Type.Integer({ ref: 'HourOfDay', minimum: 0, maximum: 23 })

export type HourOfDay = Static<typeof HourOfDaySchema>

export const MinuteOfHourSchema = Type.Integer({ ref: 'MinuteOfHour', minimum: 0, maximum: 59 })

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
  {
    ref: 'HandOffTime',
    description: 'Details about when an on-call rotation shift begins or ends.',
  },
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
  { ref: 'MonthlySetting', description: 'Information about on-call rotations that recur monthly.' },
)

export type MonthlySetting = Static<typeof MonthlySettingSchema>

export const MonthlySettingsSchema = Type.Array(MonthlySettingSchema, { ref: 'MonthlySettings' })

export type MonthlySettings = Static<typeof MonthlySettingsSchema>

export const DayOfWeekSchema = Type.Union(
  [
    Type.Literal('MON'),
    Type.Literal('TUE'),
    Type.Literal('WED'),
    Type.Literal('THU'),
    Type.Literal('FRI'),
    Type.Literal('SAT'),
    Type.Literal('SUN'),
  ],
  { ref: 'DayOfWeek' },
)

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
  { ref: 'WeeklySetting', description: 'Information about rotations that recur weekly.' },
)

export type WeeklySetting = Static<typeof WeeklySettingSchema>

export const WeeklySettingsSchema = Type.Array(WeeklySettingSchema, { ref: 'WeeklySettings' })

export type WeeklySettings = Static<typeof WeeklySettingsSchema>

export const DailySettingsSchema = Type.Array(HandOffTimeSchema, { ref: 'DailySettings' })

export type DailySettings = Static<typeof DailySettingsSchema>

export const NumberOfOnCallsSchema = Type.Integer({ ref: 'NumberOfOnCalls', minimum: 1 })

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
  { ref: 'CoverageTime', description: 'Information about when an on-call shift begins and ends.' },
)

export type CoverageTime = Static<typeof CoverageTimeSchema>

export const CoverageTimesSchema = Type.Array(CoverageTimeSchema, { ref: 'CoverageTimes' })

export type CoverageTimes = Static<typeof CoverageTimesSchema>

export const ShiftCoveragesMapSchema = Type.Record(Type.String(), CoverageTimesSchema, {
  ref: 'ShiftCoveragesMap',
})

export type ShiftCoveragesMap = Static<typeof ShiftCoveragesMapSchema>

export const RecurrenceMultiplierSchema = Type.Integer({
  ref: 'RecurrenceMultiplier',
  minimum: 1,
  maximum: 100,
})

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
    ref: 'RecurrenceSettings',
    description:
      'Information about when an on-call rotation is in effect and how long the rotation period lasts.',
  },
)

export type RecurrenceSettings = Static<typeof RecurrenceSettingsSchema>

export const CreateRotationRequestSchema = Type.Object(
  {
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
        description:
          "Information about the rule that specifies when a shift's team members rotate.",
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
  },
  { ref: 'CreateRotationRequest' },
)

export type CreateRotationRequest = Static<typeof CreateRotationRequestSchema>

export const UuidSchema = Type.String({
  ref: 'Uuid',
  pattern: '([a-fA-Z0-9]{8,11}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}){1}',
  minLength: 36,
  maxLength: 39,
})

export type Uuid = Static<typeof UuidSchema>

export const CreateRotationOverrideResultSchema = Type.Object(
  {
    RotationOverrideId: Type.Intersect([
      UuidSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the created rotation override.' }),
    ]),
  },
  { ref: 'CreateRotationOverrideResult' },
)

export type CreateRotationOverrideResult = Static<typeof CreateRotationOverrideResultSchema>

export const RotationOverrideContactsArnListSchema = Type.Array(SsmContactsArnSchema, {
  ref: 'RotationOverrideContactsArnList',
  minItems: 0,
  maxItems: 30,
})

export type RotationOverrideContactsArnList = Static<typeof RotationOverrideContactsArnListSchema>

export const CreateRotationOverrideRequestSchema = Type.Object(
  {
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
  },
  { ref: 'CreateRotationOverrideRequest' },
)

export type CreateRotationOverrideRequest = Static<typeof CreateRotationOverrideRequestSchema>

export const DeactivateContactChannelResultSchema = Type.Object(
  {},
  { ref: 'DeactivateContactChannelResult' },
)

export type DeactivateContactChannelResult = Static<typeof DeactivateContactChannelResultSchema>

export const DeactivateContactChannelRequestSchema = Type.Object(
  {
    ContactChannelId: Type.Intersect([
      SsmContactsArnSchema,
      Type.Any({
        description: "The Amazon Resource Name (ARN) of the contact channel you're deactivating.",
      }),
    ]),
  },
  { ref: 'DeactivateContactChannelRequest' },
)

export type DeactivateContactChannelRequest = Static<typeof DeactivateContactChannelRequestSchema>

export const DeleteContactResultSchema = Type.Object({}, { ref: 'DeleteContactResult' })

export type DeleteContactResult = Static<typeof DeleteContactResultSchema>

export const DeleteContactRequestSchema = Type.Object(
  {
    ContactId: Type.Intersect([
      SsmContactsArnSchema,
      Type.Any({
        description: "The Amazon Resource Name (ARN) of the contact that you're deleting.",
      }),
    ]),
  },
  { ref: 'DeleteContactRequest' },
)

export type DeleteContactRequest = Static<typeof DeleteContactRequestSchema>

export const DeleteContactChannelResultSchema = Type.Object(
  {},
  { ref: 'DeleteContactChannelResult' },
)

export type DeleteContactChannelResult = Static<typeof DeleteContactChannelResultSchema>

export const DeleteContactChannelRequestSchema = Type.Object(
  {
    ContactChannelId: Type.Intersect([
      SsmContactsArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the contact channel.' }),
    ]),
  },
  { ref: 'DeleteContactChannelRequest' },
)

export type DeleteContactChannelRequest = Static<typeof DeleteContactChannelRequestSchema>

export const DeleteRotationResultSchema = Type.Object({}, { ref: 'DeleteRotationResult' })

export type DeleteRotationResult = Static<typeof DeleteRotationResultSchema>

export const DeleteRotationRequestSchema = Type.Object(
  {
    RotationId: Type.Intersect([
      SsmContactsArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the on-call rotation to delete.',
      }),
    ]),
  },
  { ref: 'DeleteRotationRequest' },
)

export type DeleteRotationRequest = Static<typeof DeleteRotationRequestSchema>

export const DeleteRotationOverrideResultSchema = Type.Object(
  {},
  { ref: 'DeleteRotationOverrideResult' },
)

export type DeleteRotationOverrideResult = Static<typeof DeleteRotationOverrideResultSchema>

export const DeleteRotationOverrideRequestSchema = Type.Object(
  {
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
  },
  { ref: 'DeleteRotationOverrideRequest' },
)

export type DeleteRotationOverrideRequest = Static<typeof DeleteRotationOverrideRequestSchema>

export const SenderSchema = Type.String({
  ref: 'Sender',
  pattern: '^[\\\\a-zA-Z0-9_@#%*+=:?.\\/!\\s-]*$',
  maxLength: 255,
})

export type Sender = Static<typeof SenderSchema>

export const SubjectSchema = Type.String({
  ref: 'Subject',
  pattern: '^[.\\s\\S]*$',
  minLength: 1,
  maxLength: 2048,
})

export type Subject = Static<typeof SubjectSchema>

export const ContentSchema = Type.String({
  ref: 'Content',
  pattern: '^[.\\s\\S]*$',
  minLength: 1,
  maxLength: 8192,
})

export type Content = Static<typeof ContentSchema>

export const PublicSubjectSchema = Type.String({
  ref: 'PublicSubject',
  pattern: '^[.\\s\\S]*$',
  minLength: 1,
  maxLength: 2048,
})

export type PublicSubject = Static<typeof PublicSubjectSchema>

export const PublicContentSchema = Type.String({
  ref: 'PublicContent',
  pattern: '^[.\\s\\S]*$',
  minLength: 1,
  maxLength: 8192,
})

export type PublicContent = Static<typeof PublicContentSchema>

export const IncidentIdSchema = Type.String({
  ref: 'IncidentId',
  pattern: '^[\\\\a-zA-Z0-9_@#%*+=:?.\\/!\\s-]*$',
  maxLength: 1024,
})

export type IncidentId = Static<typeof IncidentIdSchema>

export const DescribeEngagementResultSchema = Type.Object(
  {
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
  },
  { ref: 'DescribeEngagementResult' },
)

export type DescribeEngagementResult = Static<typeof DescribeEngagementResultSchema>

export const DescribeEngagementRequestSchema = Type.Object(
  {
    EngagementId: Type.Intersect([
      SsmContactsArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the engagement you want the details of.',
      }),
    ]),
  },
  { ref: 'DescribeEngagementRequest' },
)

export type DescribeEngagementRequest = Static<typeof DescribeEngagementRequestSchema>

export const DescribePageResultSchema = Type.Object(
  {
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
  },
  { ref: 'DescribePageResult' },
)

export type DescribePageResult = Static<typeof DescribePageResultSchema>

export const DescribePageRequestSchema = Type.Object(
  {
    PageId: Type.Intersect([
      SsmContactsArnSchema,
      Type.Any({ description: 'The ID of the engagement to a contact channel.' }),
    ]),
  },
  { ref: 'DescribePageRequest' },
)

export type DescribePageRequest = Static<typeof DescribePageRequestSchema>

export const GetContactResultSchema = Type.Object(
  {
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
        description:
          'The type of contact, either <code>PERSONAL</code> or <code>ESCALATION</code>.',
      }),
    ]),
    Plan: Type.Intersect([
      PlanSchema,
      Type.Any({
        description:
          'Details about the specific timing or stages and targets of the escalation plan or engagement plan.',
      }),
    ]),
  },
  { ref: 'GetContactResult' },
)

export type GetContactResult = Static<typeof GetContactResultSchema>

export const GetContactRequestSchema = Type.Object(
  {
    ContactId: Type.Intersect([
      SsmContactsArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the contact or escalation plan.',
      }),
    ]),
  },
  { ref: 'GetContactRequest' },
)

export type GetContactRequest = Static<typeof GetContactRequestSchema>

export const ActivationStatusSchema = Type.Union(
  [Type.Literal('ACTIVATED'), Type.Literal('NOT_ACTIVATED')],
  { ref: 'ActivationStatus' },
)

export type ActivationStatus = Static<typeof ActivationStatusSchema>

export const GetContactChannelResultSchema = Type.Object(
  {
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
          description:
            'A Boolean value indicating if the contact channel has been activated or not.',
        }),
      ]),
    ),
  },
  { ref: 'GetContactChannelResult' },
)

export type GetContactChannelResult = Static<typeof GetContactChannelResultSchema>

export const GetContactChannelRequestSchema = Type.Object(
  {
    ContactChannelId: Type.Intersect([
      SsmContactsArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the contact channel you want information about.',
      }),
    ]),
  },
  { ref: 'GetContactChannelRequest' },
)

export type GetContactChannelRequest = Static<typeof GetContactChannelRequestSchema>

export const PolicySchema = Type.String({
  ref: 'Policy',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 395000,
})

export type Policy = Static<typeof PolicySchema>

export const GetContactPolicyResultSchema = Type.Object(
  {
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
  },
  { ref: 'GetContactPolicyResult' },
)

export type GetContactPolicyResult = Static<typeof GetContactPolicyResultSchema>

export const GetContactPolicyRequestSchema = Type.Object(
  {
    ContactArn: Type.Intersect([
      SsmContactsArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the contact or escalation plan.',
      }),
    ]),
  },
  { ref: 'GetContactPolicyRequest' },
)

export type GetContactPolicyRequest = Static<typeof GetContactPolicyRequestSchema>

export const GetRotationResultSchema = Type.Object(
  {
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
  },
  { ref: 'GetRotationResult' },
)

export type GetRotationResult = Static<typeof GetRotationResultSchema>

export const GetRotationRequestSchema = Type.Object(
  {
    RotationId: Type.Intersect([
      SsmContactsArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the on-call rotation to retrieve information about.',
      }),
    ]),
  },
  { ref: 'GetRotationRequest' },
)

export type GetRotationRequest = Static<typeof GetRotationRequestSchema>

export const GetRotationOverrideResultSchema = Type.Object(
  {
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
          description:
            'The Amazon Resource Name (ARN) of the on-call rotation that was overridden.',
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
  },
  { ref: 'GetRotationOverrideResult' },
)

export type GetRotationOverrideResult = Static<typeof GetRotationOverrideResultSchema>

export const GetRotationOverrideRequestSchema = Type.Object(
  {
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
  },
  { ref: 'GetRotationOverrideRequest' },
)

export type GetRotationOverrideRequest = Static<typeof GetRotationOverrideRequestSchema>

export const PaginationTokenSchema = Type.String({
  ref: 'PaginationToken',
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
  {
    ref: 'ContactChannel',
    description: 'The method that Incident Manager uses to engage a contact.',
  },
)

export type ContactChannel = Static<typeof ContactChannelSchema>

export const ContactChannelListSchema = Type.Array(ContactChannelSchema, {
  ref: 'ContactChannelList',
})

export type ContactChannelList = Static<typeof ContactChannelListSchema>

export const ListContactChannelsResultSchema = Type.Object(
  {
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
  },
  { ref: 'ListContactChannelsResult' },
)

export type ListContactChannelsResult = Static<typeof ListContactChannelsResultSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 0, maximum: 1024 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListContactChannelsRequestSchema = Type.Object(
  {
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
  },
  { ref: 'ListContactChannelsRequest' },
)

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
    ref: 'Contact',
    description:
      'A personal contact or escalation plan that Incident Manager engages during an incident.',
  },
)

export type Contact = Static<typeof ContactSchema>

export const ContactsListSchema = Type.Array(ContactSchema, { ref: 'ContactsList' })

export type ContactsList = Static<typeof ContactsListSchema>

export const ListContactsResultSchema = Type.Object(
  {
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
  },
  { ref: 'ListContactsResult' },
)

export type ListContactsResult = Static<typeof ListContactsResultSchema>

export const ListContactsRequestSchema = Type.Object(
  {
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
  },
  { ref: 'ListContactsRequest' },
)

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
    ref: 'Engagement',
    description:
      'Incident Manager reaching out to a contact or escalation plan to engage contact during an incident.',
  },
)

export type Engagement = Static<typeof EngagementSchema>

export const EngagementsListSchema = Type.Array(EngagementSchema, { ref: 'EngagementsList' })

export type EngagementsList = Static<typeof EngagementsListSchema>

export const ListEngagementsResultSchema = Type.Object(
  {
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
  },
  { ref: 'ListEngagementsResult' },
)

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
  { ref: 'TimeRange', description: 'A range of between two set times' },
)

export type TimeRange = Static<typeof TimeRangeSchema>

export const ListEngagementsRequestSchema = Type.Object(
  {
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
  },
  { ref: 'ListEngagementsRequest' },
)

export type ListEngagementsRequest = Static<typeof ListEngagementsRequestSchema>

export const ReceiptTypeSchema = Type.Union(
  [
    Type.Literal('DELIVERED'),
    Type.Literal('ERROR'),
    Type.Literal('READ'),
    Type.Literal('SENT'),
    Type.Literal('STOP'),
  ],
  { ref: 'ReceiptType' },
)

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
  { ref: 'Receipt', description: 'Records events during an engagement.' },
)

export type Receipt = Static<typeof ReceiptSchema>

export const ReceiptsListSchema = Type.Array(ReceiptSchema, { ref: 'ReceiptsList' })

export type ReceiptsList = Static<typeof ReceiptsListSchema>

export const ListPageReceiptsResultSchema = Type.Object(
  {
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
  },
  { ref: 'ListPageReceiptsResult' },
)

export type ListPageReceiptsResult = Static<typeof ListPageReceiptsResultSchema>

export const ListPageReceiptsRequestSchema = Type.Object(
  {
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
  },
  { ref: 'ListPageReceiptsRequest' },
)

export type ListPageReceiptsRequest = Static<typeof ListPageReceiptsRequestSchema>

export const StageIndexSchema = Type.Integer({ ref: 'StageIndex', minimum: 0, maximum: 100 })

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
    ref: 'ResolutionContact',
    description:
      '<p>Information about the engagement resolution steps. The resolution starts from the first contact, which can be an escalation plan, then resolves to an on-call rotation, and finally to a personal contact.</p> <p>The <code>ResolutionContact</code> structure describes the information for each node or step in that process. It contains information about different contact types, such as the escalation, rotation, and personal contacts.</p>',
  },
)

export type ResolutionContact = Static<typeof ResolutionContactSchema>

export const ResolutionListSchema = Type.Array(ResolutionContactSchema, { ref: 'ResolutionList' })

export type ResolutionList = Static<typeof ResolutionListSchema>

export const ListPageResolutionsResultSchema = Type.Object(
  {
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
  },
  { ref: 'ListPageResolutionsResult' },
)

export type ListPageResolutionsResult = Static<typeof ListPageResolutionsResultSchema>

export const ListPageResolutionsRequestSchema = Type.Object(
  {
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
  },
  { ref: 'ListPageResolutionsRequest' },
)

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
  { ref: 'Page', description: "Incident Manager engaging a contact's contact channel." },
)

export type Page = Static<typeof PageSchema>

export const PagesListSchema = Type.Array(PageSchema, { ref: 'PagesList' })

export type PagesList = Static<typeof PagesListSchema>

export const ListPagesByContactResultSchema = Type.Object(
  {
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
  },
  { ref: 'ListPagesByContactResult' },
)

export type ListPagesByContactResult = Static<typeof ListPagesByContactResultSchema>

export const ListPagesByContactRequestSchema = Type.Object(
  {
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
  },
  { ref: 'ListPagesByContactRequest' },
)

export type ListPagesByContactRequest = Static<typeof ListPagesByContactRequestSchema>

export const ListPagesByEngagementResultSchema = Type.Object(
  {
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
  },
  { ref: 'ListPagesByEngagementResult' },
)

export type ListPagesByEngagementResult = Static<typeof ListPagesByEngagementResultSchema>

export const ListPagesByEngagementRequestSchema = Type.Object(
  {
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
  },
  { ref: 'ListPagesByEngagementRequest' },
)

export type ListPagesByEngagementRequest = Static<typeof ListPagesByEngagementRequestSchema>

export const ShiftTypeSchema = Type.Union([Type.Literal('REGULAR'), Type.Literal('OVERRIDDEN')], {
  ref: 'ShiftType',
})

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
  { ref: 'ShiftDetails', description: 'Information about overrides to an on-call rotation shift.' },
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
  {
    ref: 'RotationShift',
    description: 'Information about a shift that belongs to an on-call rotation.',
  },
)

export type RotationShift = Static<typeof RotationShiftSchema>

export const RotationShiftsSchema = Type.Array(RotationShiftSchema, { ref: 'RotationShifts' })

export type RotationShifts = Static<typeof RotationShiftsSchema>

export const ListPreviewRotationShiftsResultSchema = Type.Object(
  {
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
  },
  { ref: 'ListPreviewRotationShiftsResult' },
)

export type ListPreviewRotationShiftsResult = Static<typeof ListPreviewRotationShiftsResultSchema>

export const MemberSchema = Type.String({
  ref: 'Member',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 512,
})

export type Member = Static<typeof MemberSchema>

export const RotationPreviewMemberListSchema = Type.Array(MemberSchema, {
  ref: 'RotationPreviewMemberList',
  minItems: 1,
  maxItems: 30,
})

export type RotationPreviewMemberList = Static<typeof RotationPreviewMemberListSchema>

export const RotationOverridePreviewMemberListSchema = Type.Array(MemberSchema, {
  ref: 'RotationOverridePreviewMemberList',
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
  {
    ref: 'PreviewOverride',
    description: 'Information about contacts and times that an on-call override replaces.',
  },
)

export type PreviewOverride = Static<typeof PreviewOverrideSchema>

export const OverrideListSchema = Type.Array(PreviewOverrideSchema, { ref: 'OverrideList' })

export type OverrideList = Static<typeof OverrideListSchema>

export const ListPreviewRotationShiftsRequestSchema = Type.Object(
  {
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
  },
  { ref: 'ListPreviewRotationShiftsRequest' },
)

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
  {
    ref: 'RotationOverride',
    description: 'Information about an override specified for an on-call rotation.',
  },
)

export type RotationOverride = Static<typeof RotationOverrideSchema>

export const RotationOverridesSchema = Type.Array(RotationOverrideSchema, {
  ref: 'RotationOverrides',
})

export type RotationOverrides = Static<typeof RotationOverridesSchema>

export const ListRotationOverridesResultSchema = Type.Object(
  {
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
  },
  { ref: 'ListRotationOverridesResult' },
)

export type ListRotationOverridesResult = Static<typeof ListRotationOverridesResultSchema>

export const ListRotationOverridesRequestSchema = Type.Object(
  {
    RotationId: Type.Intersect([
      SsmContactsArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the rotation to retrieve information about.',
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
  },
  { ref: 'ListRotationOverridesRequest' },
)

export type ListRotationOverridesRequest = Static<typeof ListRotationOverridesRequestSchema>

export const ListRotationShiftsResultSchema = Type.Object(
  {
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
  },
  { ref: 'ListRotationShiftsResult' },
)

export type ListRotationShiftsResult = Static<typeof ListRotationShiftsResultSchema>

export const ListRotationShiftsRequestSchema = Type.Object(
  {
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
  },
  { ref: 'ListRotationShiftsRequest' },
)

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
  { ref: 'Rotation', description: 'Information about a rotation in an on-call schedule.' },
)

export type Rotation = Static<typeof RotationSchema>

export const RotationsSchema = Type.Array(RotationSchema, { ref: 'Rotations' })

export type Rotations = Static<typeof RotationsSchema>

export const ListRotationsResultSchema = Type.Object(
  {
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
  },
  { ref: 'ListRotationsResult' },
)

export type ListRotationsResult = Static<typeof ListRotationsResultSchema>

export const ListRotationsRequestSchema = Type.Object(
  {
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
  },
  { ref: 'ListRotationsRequest' },
)

export type ListRotationsRequest = Static<typeof ListRotationsRequestSchema>

export const ListTagsForResourceResultSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        TagsListSchema,
        Type.Any({ description: 'The tags related to the contact or escalation plan.' }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResult' },
)

export type ListTagsForResourceResult = Static<typeof ListTagsForResourceResultSchema>

export const AmazonResourceNameSchema = Type.String({
  ref: 'AmazonResourceName',
  minLength: 1,
  maxLength: 1011,
})

export type AmazonResourceName = Static<typeof AmazonResourceNameSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the contact or escalation plan.',
      }),
    ]),
  },
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const PutContactPolicyResultSchema = Type.Object({}, { ref: 'PutContactPolicyResult' })

export type PutContactPolicyResult = Static<typeof PutContactPolicyResultSchema>

export const PutContactPolicyRequestSchema = Type.Object(
  {
    ContactArn: Type.Intersect([
      SsmContactsArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the contact or escalation plan.',
      }),
    ]),
    Policy: Type.Intersect([
      PolicySchema,
      Type.Any({ description: 'Details of the resource policy.' }),
    ]),
  },
  { ref: 'PutContactPolicyRequest' },
)

export type PutContactPolicyRequest = Static<typeof PutContactPolicyRequestSchema>

export const SendActivationCodeResultSchema = Type.Object({}, { ref: 'SendActivationCodeResult' })

export type SendActivationCodeResult = Static<typeof SendActivationCodeResultSchema>

export const SendActivationCodeRequestSchema = Type.Object(
  {
    ContactChannelId: Type.Intersect([
      SsmContactsArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the contact channel.' }),
    ]),
  },
  { ref: 'SendActivationCodeRequest' },
)

export type SendActivationCodeRequest = Static<typeof SendActivationCodeRequestSchema>

export const StartEngagementResultSchema = Type.Object(
  {
    EngagementArn: Type.Intersect([
      SsmContactsArnSchema,
      Type.Any({ description: 'The ARN of the engagement.' }),
    ]),
  },
  { ref: 'StartEngagementResult' },
)

export type StartEngagementResult = Static<typeof StartEngagementResultSchema>

export const StartEngagementRequestSchema = Type.Object(
  {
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
  },
  { ref: 'StartEngagementRequest' },
)

export type StartEngagementRequest = Static<typeof StartEngagementRequestSchema>

export const StopEngagementResultSchema = Type.Object({}, { ref: 'StopEngagementResult' })

export type StopEngagementResult = Static<typeof StopEngagementResultSchema>

export const StopReasonSchema = Type.String({
  ref: 'StopReason',
  pattern: '^[.\\s\\S]*$',
  maxLength: 255,
})

export type StopReason = Static<typeof StopReasonSchema>

export const StopEngagementRequestSchema = Type.Object(
  {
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
  },
  { ref: 'StopEngagementRequest' },
)

export type StopEngagementRequest = Static<typeof StopEngagementRequestSchema>

export const TagResourceResultSchema = Type.Object({}, { ref: 'TagResourceResult' })

export type TagResourceResult = Static<typeof TagResourceResultSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the contact or escalation plan.',
      }),
    ]),
    Tags: Type.Intersect([
      TagsListSchema,
      Type.Any({
        description: 'A list of tags that you are adding to the contact or escalation plan.',
      }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceResultSchema = Type.Object({}, { ref: 'UntagResourceResult' })

export type UntagResourceResult = Static<typeof UntagResourceResultSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 0,
  maxItems: 50,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the contact or escalation plan.',
      }),
    ]),
    TagKeys: Type.Intersect([
      TagKeyListSchema,
      Type.Any({ description: 'The key of the tag that you want to remove.' }),
    ]),
  },
  { ref: 'UntagResourceRequest' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateContactResultSchema = Type.Object({}, { ref: 'UpdateContactResult' })

export type UpdateContactResult = Static<typeof UpdateContactResultSchema>

export const UpdateContactRequestSchema = Type.Object(
  {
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
  },
  { ref: 'UpdateContactRequest' },
)

export type UpdateContactRequest = Static<typeof UpdateContactRequestSchema>

export const UpdateContactChannelResultSchema = Type.Object(
  {},
  { ref: 'UpdateContactChannelResult' },
)

export type UpdateContactChannelResult = Static<typeof UpdateContactChannelResultSchema>

export const UpdateContactChannelRequestSchema = Type.Object(
  {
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
  },
  { ref: 'UpdateContactChannelRequest' },
)

export type UpdateContactChannelRequest = Static<typeof UpdateContactChannelRequestSchema>

export const UpdateRotationResultSchema = Type.Object({}, { ref: 'UpdateRotationResult' })

export type UpdateRotationResult = Static<typeof UpdateRotationResultSchema>

export const UpdateRotationRequestSchema = Type.Object(
  {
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
  },
  { ref: 'UpdateRotationRequest' },
)

export type UpdateRotationRequest = Static<typeof UpdateRotationRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
