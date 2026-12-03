import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AcceptPageResultSchema = v.partial(v.object({}))

export type AcceptPageResult = v.InferOutput<typeof AcceptPageResultSchema>

export const SsmContactsArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:(aws|aws-cn|aws-us-gov):ssm-contacts:[-\w+=\/,.@]*:[0-9]+:([\w+=\/,.@:-]+)*/),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type SsmContactsArn = v.InferOutput<typeof SsmContactsArnSchema>

export const AcceptTypeSchema = v.picklist(['DELIVERED', 'READ'])

export type AcceptType = v.InferOutput<typeof AcceptTypeSchema>

export const ReceiptInfoSchema = v.pipe(
  v.string(),
  v.regex(/^[.\s\S]*$/),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type ReceiptInfo = v.InferOutput<typeof ReceiptInfoSchema>

export const AcceptCodeSchema = v.pipe(
  v.string(),
  v.regex(/^[0-9]*$/),
  v.minCodePoints(6),
  v.maxCodePoints(10),
)

export type AcceptCode = v.InferOutput<typeof AcceptCodeSchema>

export const AcceptCodeValidationSchema = v.picklist(['IGNORE', 'ENFORCE'])

export type AcceptCodeValidation = v.InferOutput<typeof AcceptCodeValidationSchema>

export const AcceptPageRequestSchema = v.object({
  PageId: v.intersect([
    SsmContactsArnSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of the engagement to a contact channel.'),
    ),
  ]),
  ContactChannelId: v.optional(
    v.intersect([
      SsmContactsArnSchema,
      v.pipe(v.any(), v.description('The ARN of the contact channel.')),
    ]),
  ),
  AcceptType: v.intersect([
    AcceptTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The type indicates if the page was <code>DELIVERED</code> or <code>READ</code>.',
      ),
    ),
  ]),
  Note: v.optional(
    v.intersect([
      ReceiptInfoSchema,
      v.pipe(
        v.any(),
        v.description('Information provided by the user when the user acknowledges the page.'),
      ),
    ]),
  ),
  AcceptCode: v.intersect([
    AcceptCodeSchema,
    v.pipe(v.any(), v.description('A 6-digit code used to acknowledge the page.')),
  ]),
  AcceptCodeValidation: v.optional(
    v.intersect([
      AcceptCodeValidationSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An optional field that Incident Manager uses to <code>ENFORCE</code> <code>AcceptCode</code> validation when acknowledging an page. Acknowledgement can occur by replying to a page, or when entering the AcceptCode in the console. Enforcing AcceptCode validation causes Incident Manager to verify that the code entered by the user matches the code sent by Incident Manager with the page.</p> <p>Incident Manager can also <code>IGNORE</code> <code>AcceptCode</code> validation. Ignoring <code>AcceptCode</code> validation causes Incident Manager to accept any value entered for the <code>AcceptCode</code>.</p>',
        ),
      ),
    ]),
  ),
})

export type AcceptPageRequest = v.InferOutput<typeof AcceptPageRequestSchema>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const InternalServerExceptionSchema = v.any()

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ThrottlingExceptionSchema = v.any()

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const ValidationExceptionSchema = v.any()

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const ActivateContactChannelResultSchema = v.partial(v.object({}))

export type ActivateContactChannelResult = v.InferOutput<typeof ActivateContactChannelResultSchema>

export const ActivationCodeSchema = v.pipe(
  v.string(),
  v.regex(/^[0-9]*$/),
  v.minCodePoints(6),
  v.maxCodePoints(10),
)

export type ActivationCode = v.InferOutput<typeof ActivationCodeSchema>

export const ActivateContactChannelRequestSchema = v.object({
  ContactChannelId: v.intersect([
    SsmContactsArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the contact channel.')),
  ]),
  ActivationCode: v.intersect([
    ActivationCodeSchema,
    v.pipe(
      v.any(),
      v.description('The code sent to the contact channel when it was created in the contact.'),
    ),
  ]),
})

export type ActivateContactChannelRequest = v.InferOutput<
  typeof ActivateContactChannelRequestSchema
>

export const CreateContactResultSchema = v.object({
  ContactArn: v.intersect([
    SsmContactsArnSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of the created contact or escalation plan.'),
    ),
  ]),
})

export type CreateContactResult = v.InferOutput<typeof CreateContactResultSchema>

export const ContactAliasSchema = v.pipe(
  v.string(),
  v.regex(/^[a-z0-9_\-]*$/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type ContactAlias = v.InferOutput<typeof ContactAliasSchema>

export const ContactNameSchema = v.pipe(
  v.string(),
  v.regex(/^[\p{L}\p{Z}\p{N}_.\-]*$/u),
  v.minCodePoints(0),
  v.maxCodePoints(255),
)

export type ContactName = v.InferOutput<typeof ContactNameSchema>

export const ContactTypeSchema = v.picklist(['PERSONAL', 'ESCALATION', 'ONCALL_SCHEDULE'])

export type ContactType = v.InferOutput<typeof ContactTypeSchema>

export const StageDurationInMinsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(30),
)

export type StageDurationInMins = v.InferOutput<typeof StageDurationInMinsSchema>

export const RetryIntervalInMinutesSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(60),
)

export type RetryIntervalInMinutes = v.InferOutput<typeof RetryIntervalInMinutesSchema>

export const ChannelTargetInfoSchema = v.pipe(
  v.object({
    ContactChannelId: v.intersect([
      SsmContactsArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the contact channel.')),
    ]),
    RetryIntervalInMinutes: v.optional(
      v.intersect([
        RetryIntervalInMinutesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of minutes to wait to retry sending engagement in the case the engagement initially fails.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Information about the contact channel that Incident Manager uses to engage the contact.',
  ),
)

export type ChannelTargetInfo = v.InferOutput<typeof ChannelTargetInfoSchema>

export const IsEssentialSchema = v.boolean()

export type IsEssential = v.InferOutput<typeof IsEssentialSchema>

export const ContactTargetInfoSchema = v.pipe(
  v.object({
    ContactId: v.optional(
      v.intersect([
        SsmContactsArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the contact.')),
      ]),
    ),
    IsEssential: v.intersect([
      IsEssentialSchema,
      v.pipe(
        v.any(),
        v.description(
          "A Boolean value determining if the contact's acknowledgement stops the progress of stages in the plan.",
        ),
      ),
    ]),
  }),
  v.description('The contact that Incident Manager is engaging during an incident.'),
)

export type ContactTargetInfo = v.InferOutput<typeof ContactTargetInfoSchema>

export const TargetSchema = v.pipe(
  v.partial(
    v.object({
      ChannelTargetInfo: v.intersect([
        ChannelTargetInfoSchema,
        v.pipe(
          v.any(),
          v.description('Information about the contact channel Incident Manager is engaging.'),
        ),
      ]),
      ContactTargetInfo: v.intersect([
        ContactTargetInfoSchema,
        v.pipe(
          v.any(),
          v.description('Information about the contact that Incident Manager is engaging.'),
        ),
      ]),
    }),
  ),
  v.description("The contact or contact channel that's being engaged."),
)

export type Target = v.InferOutput<typeof TargetSchema>

export const TargetsListSchema = v.array(TargetSchema)

export type TargetsList = v.InferOutput<typeof TargetsListSchema>

export const StageSchema = v.pipe(
  v.object({
    DurationInMinutes: v.intersect([
      StageDurationInMinsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time to wait until beginning the next stage. The duration can only be set to 0 if a target is specified.',
        ),
      ),
    ]),
    Targets: v.intersect([
      TargetsListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The contacts or contact methods that the escalation plan or engagement plan is engaging.',
        ),
      ),
    ]),
  }),
  v.description(
    'A set amount of time that an escalation plan or engagement plan engages the specified contacts or contact methods.',
  ),
)

export type Stage = v.InferOutput<typeof StageSchema>

export const StagesListSchema = v.array(StageSchema)

export type StagesList = v.InferOutput<typeof StagesListSchema>

export const SsmContactsArnListSchema = v.pipe(
  v.array(SsmContactsArnSchema),
  v.minLength(0),
  v.maxLength(25),
)

export type SsmContactsArnList = v.InferOutput<typeof SsmContactsArnListSchema>

export const PlanSchema = v.pipe(
  v.partial(
    v.object({
      Stages: v.intersect([
        StagesListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of stages that the escalation plan or engagement plan uses to engage contacts and contact methods.',
          ),
        ),
      ]),
      RotationIds: v.intersect([
        SsmContactsArnListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Names (ARNs) of the on-call rotations associated with the plan. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Information about the stages and on-call rotation teams associated with an escalation plan or engagement plan. ',
  ),
)

export type Plan = v.InferOutput<typeof PlanSchema>

export const TagKeySchema = v.pipe(
  v.string(),
  v.regex(/^[\\\/a-zA-Z0-9_+=\-]*$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.string(),
  v.regex(/^[\p{L}\p{Z}\p{N}_.:\/=+\-@]*$/u),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.partial(
    v.object({
      Key: v.intersect([TagKeySchema, v.pipe(v.any(), v.description('Name of the object key.'))]),
      Value: v.intersect([TagValueSchema, v.pipe(v.any(), v.description('Value of the tag.'))]),
    }),
  ),
  v.description('A container of a key-value name pair.'),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagsListSchema = v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(50))

export type TagsList = v.InferOutput<typeof TagsListSchema>

export const IdempotencyTokenSchema = v.pipe(
  v.string(),
  v.regex(/^[\\\/a-zA-Z0-9_+=\-]*$/),
  v.maxCodePoints(2048),
)

export type IdempotencyToken = v.InferOutput<typeof IdempotencyTokenSchema>

export const CreateContactRequestSchema = v.object({
  Alias: v.intersect([
    ContactAliasSchema,
    v.pipe(
      v.any(),
      v.description(
        'The short name to quickly identify a contact or escalation plan. The contact alias must be unique and identifiable.',
      ),
    ),
  ]),
  DisplayName: v.optional(
    v.intersect([
      ContactNameSchema,
      v.pipe(v.any(), v.description('The full name of the contact or escalation plan.')),
    ]),
  ),
  Type: v.intersect([
    ContactTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'To create an escalation plan use <code>ESCALATION</code>. To create a contact use <code>PERSONAL</code>.',
      ),
    ),
  ]),
  Plan: v.intersect([
    PlanSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of stages. A contact has an engagement plan with stages that contact specified contact channels. An escalation plan uses stages that contact specified contacts.',
      ),
    ),
  ]),
  Tags: v.optional(
    v.intersect([
      TagsListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Adds a tag to the target. You can only tag resources created in the first Region of your replication set.',
        ),
      ),
    ]),
  ),
  IdempotencyToken: v.optional(
    v.intersect([
      IdempotencyTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token ensuring that the operation is called only once with the specified details.',
        ),
      ),
    ]),
  ),
})

export type CreateContactRequest = v.InferOutput<typeof CreateContactRequestSchema>

export const ConflictExceptionSchema = v.any()

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = v.any()

export type ServiceQuotaExceededException = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const DataEncryptionExceptionSchema = v.any()

export type DataEncryptionException = v.InferOutput<typeof DataEncryptionExceptionSchema>

export const CreateContactChannelResultSchema = v.object({
  ContactChannelArn: v.intersect([
    SsmContactsArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the contact channel.')),
  ]),
})

export type CreateContactChannelResult = v.InferOutput<typeof CreateContactChannelResultSchema>

export const ChannelNameSchema = v.pipe(
  v.string(),
  v.regex(/^[\p{L}\p{Z}\p{N}_.\-]*$/u),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type ChannelName = v.InferOutput<typeof ChannelNameSchema>

export const ChannelTypeSchema = v.picklist(['SMS', 'VOICE', 'EMAIL'])

export type ChannelType = v.InferOutput<typeof ChannelTypeSchema>

export const SimpleAddressSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(320))

export type SimpleAddress = v.InferOutput<typeof SimpleAddressSchema>

export const ContactChannelAddressSchema = v.pipe(
  v.partial(
    v.object({
      SimpleAddress: v.intersect([
        SimpleAddressSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The format is dependent on the type of the contact channel. The following are the expected formats:</p> <ul> <li> <p>SMS - '+' followed by the country code and phone number</p> </li> <li> <p>VOICE - '+' followed by the country code and phone number</p> </li> <li> <p>EMAIL - any standard email format</p> </li> </ul>",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The details that Incident Manager uses when trying to engage the contact channel.',
  ),
)

export type ContactChannelAddress = v.InferOutput<typeof ContactChannelAddressSchema>

export const DeferActivationSchema = v.boolean()

export type DeferActivation = v.InferOutput<typeof DeferActivationSchema>

export const CreateContactChannelRequestSchema = v.object({
  ContactId: v.intersect([
    SsmContactsArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the contact you are adding the contact channel to.',
      ),
    ),
  ]),
  Name: v.intersect([
    ChannelNameSchema,
    v.pipe(v.any(), v.description('The name of the contact channel.')),
  ]),
  Type: v.intersect([
    ChannelTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>Incident Manager supports three types of contact channels:</p> <ul> <li> <p> <code>SMS</code> </p> </li> <li> <p> <code>VOICE</code> </p> </li> <li> <p> <code>EMAIL</code> </p> </li> </ul>',
      ),
    ),
  ]),
  DeliveryAddress: v.intersect([
    ContactChannelAddressSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The details that Incident Manager uses when trying to engage the contact channel. The format is dependent on the type of the contact channel. The following are the expected formats:</p> <ul> <li> <p>SMS - '+' followed by the country code and phone number</p> </li> <li> <p>VOICE - '+' followed by the country code and phone number</p> </li> <li> <p>EMAIL - any standard email format</p> </li> </ul>",
      ),
    ),
  ]),
  DeferActivation: v.optional(
    v.intersect([
      DeferActivationSchema,
      v.pipe(
        v.any(),
        v.description(
          "If you want to activate the channel at a later time, you can choose to defer activation. Incident Manager can't engage your contact channel until it has been activated.",
        ),
      ),
    ]),
  ),
  IdempotencyToken: v.optional(
    v.intersect([
      IdempotencyTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token ensuring that the operation is called only once with the specified details.',
        ),
      ),
    ]),
  ),
})

export type CreateContactChannelRequest = v.InferOutput<typeof CreateContactChannelRequestSchema>

export const CreateRotationResultSchema = v.object({
  RotationArn: v.intersect([
    SsmContactsArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the created rotation.')),
  ]),
})

export type CreateRotationResult = v.InferOutput<typeof CreateRotationResultSchema>

export const RotationNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9_\-\s\.]*$/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type RotationName = v.InferOutput<typeof RotationNameSchema>

export const RotationContactsArnListSchema = v.pipe(
  v.array(SsmContactsArnSchema),
  v.minLength(1),
  v.maxLength(30),
)

export type RotationContactsArnList = v.InferOutput<typeof RotationContactsArnListSchema>

export const DateTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type DateTime = v.InferOutput<typeof DateTimeSchema>

export const TimeZoneIdSchema = v.pipe(
  v.string(),
  v.regex(/^[:a-zA-Z0-9_\-\s\.\\/]*$/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type TimeZoneId = v.InferOutput<typeof TimeZoneIdSchema>

export const DayOfMonthSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(31))

export type DayOfMonth = v.InferOutput<typeof DayOfMonthSchema>

export const HourOfDaySchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(23))

export type HourOfDay = v.InferOutput<typeof HourOfDaySchema>

export const MinuteOfHourSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(59))

export type MinuteOfHour = v.InferOutput<typeof MinuteOfHourSchema>

export const HandOffTimeSchema = v.pipe(
  v.object({
    HourOfDay: v.intersect([
      HourOfDaySchema,
      v.pipe(v.any(), v.description('The hour when an on-call rotation shift begins or ends.')),
    ]),
    MinuteOfHour: v.intersect([
      MinuteOfHourSchema,
      v.pipe(v.any(), v.description('The minute when an on-call rotation shift begins or ends.')),
    ]),
  }),
  v.description('Details about when an on-call rotation shift begins or ends.'),
)

export type HandOffTime = v.InferOutput<typeof HandOffTimeSchema>

export const MonthlySettingSchema = v.pipe(
  v.object({
    DayOfMonth: v.intersect([
      DayOfMonthSchema,
      v.pipe(
        v.any(),
        v.description('The day of the month when monthly recurring on-call rotations begin.'),
      ),
    ]),
    HandOffTime: v.intersect([
      HandOffTimeSchema,
      v.pipe(
        v.any(),
        v.description('The time of day when a monthly recurring on-call shift rotation begins.'),
      ),
    ]),
  }),
  v.description('Information about on-call rotations that recur monthly.'),
)

export type MonthlySetting = v.InferOutput<typeof MonthlySettingSchema>

export const MonthlySettingsSchema = v.array(MonthlySettingSchema)

export type MonthlySettings = v.InferOutput<typeof MonthlySettingsSchema>

export const DayOfWeekSchema = v.picklist(['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'])

export type DayOfWeek = v.InferOutput<typeof DayOfWeekSchema>

export const WeeklySettingSchema = v.pipe(
  v.object({
    DayOfWeek: v.intersect([
      DayOfWeekSchema,
      v.pipe(
        v.any(),
        v.description('The day of the week when weekly recurring on-call shift rotations begins.'),
      ),
    ]),
    HandOffTime: v.intersect([
      HandOffTimeSchema,
      v.pipe(
        v.any(),
        v.description('The time of day when a weekly recurring on-call shift rotation begins.'),
      ),
    ]),
  }),
  v.description('Information about rotations that recur weekly.'),
)

export type WeeklySetting = v.InferOutput<typeof WeeklySettingSchema>

export const WeeklySettingsSchema = v.array(WeeklySettingSchema)

export type WeeklySettings = v.InferOutput<typeof WeeklySettingsSchema>

export const DailySettingsSchema = v.array(HandOffTimeSchema)

export type DailySettings = v.InferOutput<typeof DailySettingsSchema>

export const NumberOfOnCallsSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type NumberOfOnCalls = v.InferOutput<typeof NumberOfOnCallsSchema>

export const CoverageTimeSchema = v.pipe(
  v.partial(
    v.object({
      Start: v.intersect([
        HandOffTimeSchema,
        v.pipe(v.any(), v.description('Information about when the on-call rotation shift begins.')),
      ]),
      End: v.intersect([
        HandOffTimeSchema,
        v.pipe(v.any(), v.description('Information about when the on-call rotation shift ends.')),
      ]),
    }),
  ),
  v.description('Information about when an on-call shift begins and ends.'),
)

export type CoverageTime = v.InferOutput<typeof CoverageTimeSchema>

export const CoverageTimesSchema = v.array(CoverageTimeSchema)

export type CoverageTimes = v.InferOutput<typeof CoverageTimesSchema>

export const ShiftCoveragesMapSchema = v.record(v.string(), CoverageTimesSchema)

export type ShiftCoveragesMap = v.InferOutput<typeof ShiftCoveragesMapSchema>

export const RecurrenceMultiplierSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type RecurrenceMultiplier = v.InferOutput<typeof RecurrenceMultiplierSchema>

export const RecurrenceSettingsSchema = v.pipe(
  v.object({
    MonthlySettings: v.optional(
      v.intersect([
        MonthlySettingsSchema,
        v.pipe(v.any(), v.description('Information about on-call rotations that recur monthly.')),
      ]),
    ),
    WeeklySettings: v.optional(
      v.intersect([
        WeeklySettingsSchema,
        v.pipe(v.any(), v.description('Information about on-call rotations that recur weekly.')),
      ]),
    ),
    DailySettings: v.optional(
      v.intersect([
        DailySettingsSchema,
        v.pipe(v.any(), v.description('Information about on-call rotations that recur daily.')),
      ]),
    ),
    NumberOfOnCalls: v.intersect([
      NumberOfOnCallsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of contacts, or shift team members designated to be on call concurrently during a shift. For example, in an on-call schedule containing ten contacts, a value of <code>2</code> designates that two of them are on call at any given time.',
        ),
      ),
    ]),
    ShiftCoverages: v.optional(
      v.intersect([
        ShiftCoveragesMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the days of the week included in on-call rotation coverage.',
          ),
        ),
      ]),
    ),
    RecurrenceMultiplier: v.intersect([
      RecurrenceMultiplierSchema,
      v.pipe(
        v.any(),
        v.description('The number of days, weeks, or months a single rotation lasts.'),
      ),
    ]),
  }),
  v.description(
    'Information about when an on-call rotation is in effect and how long the rotation period lasts.',
  ),
)

export type RecurrenceSettings = v.InferOutput<typeof RecurrenceSettingsSchema>

export const CreateRotationRequestSchema = v.object({
  Name: v.intersect([
    RotationNameSchema,
    v.pipe(v.any(), v.description('The name of the rotation.')),
  ]),
  ContactIds: v.intersect([
    RotationContactsArnListSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The Amazon Resource Names (ARNs) of the contacts to add to the rotation.</p> <p>The order that you list the contacts in is their shift order in the rotation schedule. To change the order of the contact's shifts, use the <a>UpdateRotation</a> operation.</p>",
      ),
    ),
  ]),
  StartTime: v.optional(
    v.intersect([
      DateTimeSchema,
      v.pipe(v.any(), v.description('The date and time that the rotation goes into effect.')),
    ]),
  ),
  TimeZoneId: v.intersect([
    TimeZoneIdSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The time zone to base the rotation’s activity on in Internet Assigned Numbers Authority (IANA) format. For example: "America/Los_Angeles", "UTC", or "Asia/Seoul". For more information, see the <a href="https://www.iana.org/time-zones">Time Zone Database</a> on the IANA website.</p> <note> <p>Designators for time zones that don’t support Daylight Savings Time rules, such as Pacific Standard Time (PST) and Pacific Daylight Time (PDT), are not supported.</p> </note>',
      ),
    ),
  ]),
  Recurrence: v.intersect([
    RecurrenceSettingsSchema,
    v.pipe(
      v.any(),
      v.description(
        "Information about the rule that specifies when a shift's team members rotate.",
      ),
    ),
  ]),
  Tags: v.optional(
    v.intersect([
      TagsListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Optional metadata to assign to the rotation. Tags enable you to categorize a resource in different ways, such as by purpose, owner, or environment. For more information, see <a href="https://docs.aws.amazon.com/incident-manager/latest/userguide/tagging.html">Tagging Incident Manager resources</a> in the <i>Incident Manager User Guide</i>.',
        ),
      ),
    ]),
  ),
  IdempotencyToken: v.optional(
    v.intersect([
      IdempotencyTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that ensures that the operation is called only once with the specified details.',
        ),
      ),
    ]),
  ),
})

export type CreateRotationRequest = v.InferOutput<typeof CreateRotationRequestSchema>

export const UuidSchema = v.pipe(
  v.string(),
  v.regex(/([a-fA-Z0-9]{8,11}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}){1}/),
  v.minCodePoints(36),
  v.maxCodePoints(39),
)

export type Uuid = v.InferOutput<typeof UuidSchema>

export const CreateRotationOverrideResultSchema = v.object({
  RotationOverrideId: v.intersect([
    UuidSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of the created rotation override.'),
    ),
  ]),
})

export type CreateRotationOverrideResult = v.InferOutput<typeof CreateRotationOverrideResultSchema>

export const RotationOverrideContactsArnListSchema = v.pipe(
  v.array(SsmContactsArnSchema),
  v.minLength(0),
  v.maxLength(30),
)

export type RotationOverrideContactsArnList = v.InferOutput<
  typeof RotationOverrideContactsArnListSchema
>

export const CreateRotationOverrideRequestSchema = v.object({
  RotationId: v.intersect([
    SsmContactsArnSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of the rotation to create an override for.'),
    ),
  ]),
  NewContactIds: v.intersect([
    RotationOverrideContactsArnListSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Names (ARNs) of the contacts to replace those in the current on-call rotation with.</p> <p>If you want to include any current team members in the override shift, you must include their ARNs in the new contact ID list.</p>',
      ),
    ),
  ]),
  StartTime: v.intersect([
    DateTimeSchema,
    v.pipe(v.any(), v.description('The date and time when the override goes into effect.')),
  ]),
  EndTime: v.intersect([
    DateTimeSchema,
    v.pipe(v.any(), v.description('The date and time when the override ends.')),
  ]),
  IdempotencyToken: v.optional(
    v.intersect([
      IdempotencyTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that ensures that the operation is called only once with the specified details.',
        ),
      ),
    ]),
  ),
})

export type CreateRotationOverrideRequest = v.InferOutput<
  typeof CreateRotationOverrideRequestSchema
>

export const DeactivateContactChannelResultSchema = v.partial(v.object({}))

export type DeactivateContactChannelResult = v.InferOutput<
  typeof DeactivateContactChannelResultSchema
>

export const DeactivateContactChannelRequestSchema = v.object({
  ContactChannelId: v.intersect([
    SsmContactsArnSchema,
    v.pipe(
      v.any(),
      v.description("The Amazon Resource Name (ARN) of the contact channel you're deactivating."),
    ),
  ]),
})

export type DeactivateContactChannelRequest = v.InferOutput<
  typeof DeactivateContactChannelRequestSchema
>

export const DeleteContactResultSchema = v.partial(v.object({}))

export type DeleteContactResult = v.InferOutput<typeof DeleteContactResultSchema>

export const DeleteContactRequestSchema = v.object({
  ContactId: v.intersect([
    SsmContactsArnSchema,
    v.pipe(
      v.any(),
      v.description("The Amazon Resource Name (ARN) of the contact that you're deleting."),
    ),
  ]),
})

export type DeleteContactRequest = v.InferOutput<typeof DeleteContactRequestSchema>

export const DeleteContactChannelResultSchema = v.partial(v.object({}))

export type DeleteContactChannelResult = v.InferOutput<typeof DeleteContactChannelResultSchema>

export const DeleteContactChannelRequestSchema = v.object({
  ContactChannelId: v.intersect([
    SsmContactsArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the contact channel.')),
  ]),
})

export type DeleteContactChannelRequest = v.InferOutput<typeof DeleteContactChannelRequestSchema>

export const DeleteRotationResultSchema = v.partial(v.object({}))

export type DeleteRotationResult = v.InferOutput<typeof DeleteRotationResultSchema>

export const DeleteRotationRequestSchema = v.object({
  RotationId: v.intersect([
    SsmContactsArnSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of the on-call rotation to delete.'),
    ),
  ]),
})

export type DeleteRotationRequest = v.InferOutput<typeof DeleteRotationRequestSchema>

export const DeleteRotationOverrideResultSchema = v.partial(v.object({}))

export type DeleteRotationOverrideResult = v.InferOutput<typeof DeleteRotationOverrideResultSchema>

export const DeleteRotationOverrideRequestSchema = v.object({
  RotationId: v.intersect([
    SsmContactsArnSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of the rotation that was overridden.'),
    ),
  ]),
  RotationOverrideId: v.intersect([
    UuidSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of the on-call rotation override to delete.'),
    ),
  ]),
})

export type DeleteRotationOverrideRequest = v.InferOutput<
  typeof DeleteRotationOverrideRequestSchema
>

export const SenderSchema = v.pipe(
  v.string(),
  v.regex(/^[\\a-zA-Z0-9_@#%*+=:?.\/!\s-]*$/),
  v.maxCodePoints(255),
)

export type Sender = v.InferOutput<typeof SenderSchema>

export const SubjectSchema = v.pipe(
  v.string(),
  v.regex(/^[.\s\S]*$/),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type Subject = v.InferOutput<typeof SubjectSchema>

export const ContentSchema = v.pipe(
  v.string(),
  v.regex(/^[.\s\S]*$/),
  v.minCodePoints(1),
  v.maxCodePoints(8192),
)

export type Content = v.InferOutput<typeof ContentSchema>

export const PublicSubjectSchema = v.pipe(
  v.string(),
  v.regex(/^[.\s\S]*$/),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type PublicSubject = v.InferOutput<typeof PublicSubjectSchema>

export const PublicContentSchema = v.pipe(
  v.string(),
  v.regex(/^[.\s\S]*$/),
  v.minCodePoints(1),
  v.maxCodePoints(8192),
)

export type PublicContent = v.InferOutput<typeof PublicContentSchema>

export const IncidentIdSchema = v.pipe(
  v.string(),
  v.regex(/^[\\a-zA-Z0-9_@#%*+=:?.\/!\s-]*$/),
  v.maxCodePoints(1024),
)

export type IncidentId = v.InferOutput<typeof IncidentIdSchema>

export const DescribeEngagementResultSchema = v.object({
  ContactArn: v.intersect([
    SsmContactsArnSchema,
    v.pipe(
      v.any(),
      v.description('The ARN of the escalation plan or contacts involved in the engagement.'),
    ),
  ]),
  EngagementArn: v.intersect([
    SsmContactsArnSchema,
    v.pipe(v.any(), v.description('The ARN of the engagement.')),
  ]),
  Sender: v.intersect([
    SenderSchema,
    v.pipe(v.any(), v.description('The user that started the engagement.')),
  ]),
  Subject: v.intersect([
    SubjectSchema,
    v.pipe(
      v.any(),
      v.description(
        'The secure subject of the message that was sent to the contact. Use this field for engagements to <code>VOICE</code> and <code>EMAIL</code>.',
      ),
    ),
  ]),
  Content: v.intersect([
    ContentSchema,
    v.pipe(
      v.any(),
      v.description(
        'The secure content of the message that was sent to the contact. Use this field for engagements to <code>VOICE</code> and <code>EMAIL</code>.',
      ),
    ),
  ]),
  PublicSubject: v.optional(
    v.intersect([
      PublicSubjectSchema,
      v.pipe(
        v.any(),
        v.description(
          'The insecure subject of the message that was sent to the contact. Use this field for engagements to <code>SMS</code>.',
        ),
      ),
    ]),
  ),
  PublicContent: v.optional(
    v.intersect([
      PublicContentSchema,
      v.pipe(
        v.any(),
        v.description(
          'The insecure content of the message that was sent to the contact. Use this field for engagements to <code>SMS</code>.',
        ),
      ),
    ]),
  ),
  IncidentId: v.optional(
    v.intersect([
      IncidentIdSchema,
      v.pipe(v.any(), v.description('The ARN of the incident in which the engagement occurred.')),
    ]),
  ),
  StartTime: v.optional(
    v.intersect([
      DateTimeSchema,
      v.pipe(v.any(), v.description('The time that the engagement started.')),
    ]),
  ),
  StopTime: v.optional(
    v.intersect([
      DateTimeSchema,
      v.pipe(v.any(), v.description('The time that the engagement ended.')),
    ]),
  ),
})

export type DescribeEngagementResult = v.InferOutput<typeof DescribeEngagementResultSchema>

export const DescribeEngagementRequestSchema = v.object({
  EngagementId: v.intersect([
    SsmContactsArnSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of the engagement you want the details of.'),
    ),
  ]),
})

export type DescribeEngagementRequest = v.InferOutput<typeof DescribeEngagementRequestSchema>

export const DescribePageResultSchema = v.object({
  PageArn: v.intersect([
    SsmContactsArnSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of the engagement to a contact channel.'),
    ),
  ]),
  EngagementArn: v.intersect([
    SsmContactsArnSchema,
    v.pipe(v.any(), v.description('The ARN of the engagement that engaged the contact channel.')),
  ]),
  ContactArn: v.intersect([
    SsmContactsArnSchema,
    v.pipe(v.any(), v.description('The ARN of the contact that was engaged.')),
  ]),
  Sender: v.intersect([
    SenderSchema,
    v.pipe(v.any(), v.description('The user that started the engagement.')),
  ]),
  Subject: v.intersect([
    SubjectSchema,
    v.pipe(
      v.any(),
      v.description(
        'The secure subject of the message that was sent to the contact. Use this field for engagements to <code>VOICE</code> and <code>EMAIL</code>.',
      ),
    ),
  ]),
  Content: v.intersect([
    ContentSchema,
    v.pipe(
      v.any(),
      v.description(
        'The secure content of the message that was sent to the contact. Use this field for engagements to <code>VOICE</code> and <code>EMAIL</code>.',
      ),
    ),
  ]),
  PublicSubject: v.optional(
    v.intersect([
      PublicSubjectSchema,
      v.pipe(
        v.any(),
        v.description(
          'The insecure subject of the message that was sent to the contact. Use this field for engagements to <code>SMS</code>.',
        ),
      ),
    ]),
  ),
  PublicContent: v.optional(
    v.intersect([
      PublicContentSchema,
      v.pipe(
        v.any(),
        v.description(
          'The insecure content of the message that was sent to the contact. Use this field for engagements to <code>SMS</code>.',
        ),
      ),
    ]),
  ),
  IncidentId: v.optional(
    v.intersect([
      IncidentIdSchema,
      v.pipe(v.any(), v.description('The ARN of the incident that engaged the contact channel.')),
    ]),
  ),
  SentTime: v.optional(
    v.intersect([
      DateTimeSchema,
      v.pipe(v.any(), v.description('The time the engagement was sent to the contact channel.')),
    ]),
  ),
  ReadTime: v.optional(
    v.intersect([
      DateTimeSchema,
      v.pipe(
        v.any(),
        v.description('The time that the contact channel acknowledged the engagement.'),
      ),
    ]),
  ),
  DeliveryTime: v.optional(
    v.intersect([
      DateTimeSchema,
      v.pipe(v.any(), v.description('The time that the contact channel received the engagement.')),
    ]),
  ),
})

export type DescribePageResult = v.InferOutput<typeof DescribePageResultSchema>

export const DescribePageRequestSchema = v.object({
  PageId: v.intersect([
    SsmContactsArnSchema,
    v.pipe(v.any(), v.description('The ID of the engagement to a contact channel.')),
  ]),
})

export type DescribePageRequest = v.InferOutput<typeof DescribePageRequestSchema>

export const GetContactResultSchema = v.object({
  ContactArn: v.intersect([
    SsmContactsArnSchema,
    v.pipe(v.any(), v.description('The ARN of the contact or escalation plan.')),
  ]),
  Alias: v.intersect([
    ContactAliasSchema,
    v.pipe(
      v.any(),
      v.description(
        'The alias of the contact or escalation plan. The alias is unique and identifiable.',
      ),
    ),
  ]),
  DisplayName: v.optional(
    v.intersect([
      ContactNameSchema,
      v.pipe(v.any(), v.description('The full name of the contact or escalation plan.')),
    ]),
  ),
  Type: v.intersect([
    ContactTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The type of contact, either <code>PERSONAL</code> or <code>ESCALATION</code>.',
      ),
    ),
  ]),
  Plan: v.intersect([
    PlanSchema,
    v.pipe(
      v.any(),
      v.description(
        'Details about the specific timing or stages and targets of the escalation plan or engagement plan.',
      ),
    ),
  ]),
})

export type GetContactResult = v.InferOutput<typeof GetContactResultSchema>

export const GetContactRequestSchema = v.object({
  ContactId: v.intersect([
    SsmContactsArnSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of the contact or escalation plan.'),
    ),
  ]),
})

export type GetContactRequest = v.InferOutput<typeof GetContactRequestSchema>

export const ActivationStatusSchema = v.picklist(['ACTIVATED', 'NOT_ACTIVATED'])

export type ActivationStatus = v.InferOutput<typeof ActivationStatusSchema>

export const GetContactChannelResultSchema = v.object({
  ContactArn: v.intersect([
    SsmContactsArnSchema,
    v.pipe(v.any(), v.description('The ARN of the contact that the channel belongs to.')),
  ]),
  ContactChannelArn: v.intersect([
    SsmContactsArnSchema,
    v.pipe(v.any(), v.description('The ARN of the contact channel.')),
  ]),
  Name: v.intersect([
    ChannelNameSchema,
    v.pipe(v.any(), v.description('The name of the contact channel')),
  ]),
  Type: v.intersect([
    ChannelTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The type of contact channel. The type is <code>SMS</code>, <code>VOICE</code>, or <code>EMAIL</code>.',
      ),
    ),
  ]),
  DeliveryAddress: v.intersect([
    ContactChannelAddressSchema,
    v.pipe(
      v.any(),
      v.description(
        'The details that Incident Manager uses when trying to engage the contact channel.',
      ),
    ),
  ]),
  ActivationStatus: v.optional(
    v.intersect([
      ActivationStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'A Boolean value indicating if the contact channel has been activated or not.',
        ),
      ),
    ]),
  ),
})

export type GetContactChannelResult = v.InferOutput<typeof GetContactChannelResultSchema>

export const GetContactChannelRequestSchema = v.object({
  ContactChannelId: v.intersect([
    SsmContactsArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the contact channel you want information about.',
      ),
    ),
  ]),
})

export type GetContactChannelRequest = v.InferOutput<typeof GetContactChannelRequestSchema>

export const PolicySchema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(1),
  v.maxCodePoints(395000),
)

export type Policy = v.InferOutput<typeof PolicySchema>

export const GetContactPolicyResultSchema = v.partial(
  v.object({
    ContactArn: v.intersect([
      SsmContactsArnSchema,
      v.pipe(v.any(), v.description('The ARN of the contact or escalation plan.')),
    ]),
    Policy: v.intersect([
      PolicySchema,
      v.pipe(
        v.any(),
        v.description(
          'Details about the resource policy attached to the contact or escalation plan.',
        ),
      ),
    ]),
  }),
)

export type GetContactPolicyResult = v.InferOutput<typeof GetContactPolicyResultSchema>

export const GetContactPolicyRequestSchema = v.object({
  ContactArn: v.intersect([
    SsmContactsArnSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of the contact or escalation plan.'),
    ),
  ]),
})

export type GetContactPolicyRequest = v.InferOutput<typeof GetContactPolicyRequestSchema>

export const GetRotationResultSchema = v.object({
  RotationArn: v.intersect([
    SsmContactsArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the on-call rotation.')),
  ]),
  Name: v.intersect([
    RotationNameSchema,
    v.pipe(v.any(), v.description('The name of the on-call rotation.')),
  ]),
  ContactIds: v.intersect([
    RotationContactsArnListSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Names (ARNs) of the contacts assigned to the on-call rotation team.',
      ),
    ),
  ]),
  StartTime: v.intersect([
    DateTimeSchema,
    v.pipe(v.any(), v.description('The specified start time for the on-call rotation.')),
  ]),
  TimeZoneId: v.intersect([
    TimeZoneIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The time zone that the rotation’s activity is based on, in Internet Assigned Numbers Authority (IANA) format.',
      ),
    ),
  ]),
  Recurrence: v.intersect([
    RecurrenceSettingsSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies how long a rotation lasts before restarting at the beginning of the shift order.',
      ),
    ),
  ]),
})

export type GetRotationResult = v.InferOutput<typeof GetRotationResultSchema>

export const GetRotationRequestSchema = v.object({
  RotationId: v.intersect([
    SsmContactsArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the on-call rotation to retrieve information about.',
      ),
    ),
  ]),
})

export type GetRotationRequest = v.InferOutput<typeof GetRotationRequestSchema>

export const GetRotationOverrideResultSchema = v.partial(
  v.object({
    RotationOverrideId: v.intersect([
      UuidSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the override to an on-call rotation.'),
      ),
    ]),
    RotationArn: v.intersect([
      SsmContactsArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the on-call rotation that was overridden.',
        ),
      ),
    ]),
    NewContactIds: v.intersect([
      SsmContactsArnListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Names (ARNs) of the contacts assigned to the override of the on-call rotation.',
        ),
      ),
    ]),
    StartTime: v.intersect([
      DateTimeSchema,
      v.pipe(v.any(), v.description('The date and time when the override goes into effect.')),
    ]),
    EndTime: v.intersect([
      DateTimeSchema,
      v.pipe(v.any(), v.description('The date and time when the override ends.')),
    ]),
    CreateTime: v.intersect([
      DateTimeSchema,
      v.pipe(v.any(), v.description('The date and time when the override was created.')),
    ]),
  }),
)

export type GetRotationOverrideResult = v.InferOutput<typeof GetRotationOverrideResultSchema>

export const GetRotationOverrideRequestSchema = v.object({
  RotationId: v.intersect([
    SsmContactsArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the overridden rotation to retrieve information about.',
      ),
    ),
  ]),
  RotationOverrideId: v.intersect([
    UuidSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the on-call rotation override to retrieve information about.',
      ),
    ),
  ]),
})

export type GetRotationOverrideRequest = v.InferOutput<typeof GetRotationOverrideRequestSchema>

export const PaginationTokenSchema = v.pipe(
  v.string(),
  v.regex(/^[\\\/a-zA-Z0-9_+=\-]*$/),
  v.maxCodePoints(2048),
)

export type PaginationToken = v.InferOutput<typeof PaginationTokenSchema>

export const ContactChannelSchema = v.pipe(
  v.object({
    ContactChannelArn: v.intersect([
      SsmContactsArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the contact channel.')),
    ]),
    ContactArn: v.intersect([
      SsmContactsArnSchema,
      v.pipe(v.any(), v.description('The ARN of the contact that contains the contact channel.')),
    ]),
    Name: v.intersect([
      ChannelNameSchema,
      v.pipe(v.any(), v.description('The name of the contact channel.')),
    ]),
    Type: v.optional(
      v.intersect([
        ChannelTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of the contact channel. Incident Manager supports three contact methods:</p> <ul> <li> <p>SMS</p> </li> <li> <p>VOICE</p> </li> <li> <p>EMAIL</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    DeliveryAddress: v.intersect([
      ContactChannelAddressSchema,
      v.pipe(
        v.any(),
        v.description(
          'The details that Incident Manager uses when trying to engage the contact channel.',
        ),
      ),
    ]),
    ActivationStatus: v.intersect([
      ActivationStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          "A Boolean value describing if the contact channel has been activated or not. If the contact channel isn't activated, Incident Manager can't engage the contact through it.",
        ),
      ),
    ]),
  }),
  v.description('The method that Incident Manager uses to engage a contact.'),
)

export type ContactChannel = v.InferOutput<typeof ContactChannelSchema>

export const ContactChannelListSchema = v.array(ContactChannelSchema)

export type ContactChannelList = v.InferOutput<typeof ContactChannelListSchema>

export const ListContactChannelsResultSchema = v.object({
  NextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description('The pagination token to continue to the next page of results.'),
      ),
    ]),
  ),
  ContactChannels: v.intersect([
    ContactChannelListSchema,
    v.pipe(v.any(), v.description('A list of contact channels related to the specified contact.')),
  ]),
})

export type ListContactChannelsResult = v.InferOutput<typeof ListContactChannelsResultSchema>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1024))

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListContactChannelsRequestSchema = v.object({
  ContactId: v.intersect([
    SsmContactsArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the contact.')),
  ]),
  NextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description('The pagination token to continue to the next page of results.'),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of contact channels per page.')),
    ]),
  ),
})

export type ListContactChannelsRequest = v.InferOutput<typeof ListContactChannelsRequestSchema>

export const ContactSchema = v.pipe(
  v.object({
    ContactArn: v.intersect([
      SsmContactsArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the contact or escalation plan.'),
      ),
    ]),
    Alias: v.intersect([
      ContactAliasSchema,
      v.pipe(
        v.any(),
        v.description('The unique and identifiable alias of the contact or escalation plan.'),
      ),
    ]),
    DisplayName: v.optional(
      v.intersect([
        ContactNameSchema,
        v.pipe(v.any(), v.description('The full name of the contact or escalation plan.')),
      ]),
    ),
    Type: v.intersect([
      ContactTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Refers to the type of contact. A single contact is type <code>PERSONAL</code> and an escalation plan is type <code>ESCALATION</code>.',
        ),
      ),
    ]),
  }),
  v.description(
    'A personal contact or escalation plan that Incident Manager engages during an incident.',
  ),
)

export type Contact = v.InferOutput<typeof ContactSchema>

export const ContactsListSchema = v.array(ContactSchema)

export type ContactsList = v.InferOutput<typeof ContactsListSchema>

export const ListContactsResultSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description('The pagination token to continue to the next page of results.'),
      ),
    ]),
    Contacts: v.intersect([
      ContactsListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of the contacts and escalation plans in your Incident Manager account.',
        ),
      ),
    ]),
  }),
)

export type ListContactsResult = v.InferOutput<typeof ListContactsResultSchema>

export const ListContactsRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description('The pagination token to continue to the next page of results.'),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of contacts and escalation plans per page of results.'),
      ),
    ]),
    AliasPrefix: v.intersect([
      ContactAliasSchema,
      v.pipe(
        v.any(),
        v.description("Used to list only contacts who's aliases start with the specified prefix."),
      ),
    ]),
    Type: v.intersect([
      ContactTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of contact. A contact is type <code>PERSONAL</code> and an escalation plan is type <code>ESCALATION</code>.',
        ),
      ),
    ]),
  }),
)

export type ListContactsRequest = v.InferOutput<typeof ListContactsRequestSchema>

export const EngagementSchema = v.pipe(
  v.object({
    EngagementArn: v.intersect([
      SsmContactsArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the engagement.')),
    ]),
    ContactArn: v.intersect([
      SsmContactsArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the escalation plan or contact that Incident Manager is engaging.',
        ),
      ),
    ]),
    Sender: v.intersect([
      SenderSchema,
      v.pipe(v.any(), v.description('The user that started the engagement.')),
    ]),
    IncidentId: v.optional(
      v.intersect([
        IncidentIdSchema,
        v.pipe(v.any(), v.description("The ARN of the incident that's engaging the contact.")),
      ]),
    ),
    StartTime: v.optional(
      v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The time that the engagement began.')),
      ]),
    ),
    StopTime: v.optional(
      v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The time that the engagement ended.')),
      ]),
    ),
  }),
  v.description(
    'Incident Manager reaching out to a contact or escalation plan to engage contact during an incident.',
  ),
)

export type Engagement = v.InferOutput<typeof EngagementSchema>

export const EngagementsListSchema = v.array(EngagementSchema)

export type EngagementsList = v.InferOutput<typeof EngagementsListSchema>

export const ListEngagementsResultSchema = v.object({
  NextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description('The pagination token to continue to the next page of results.'),
      ),
    ]),
  ),
  Engagements: v.intersect([
    EngagementsListSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of each engagement that occurred during the specified time range of an incident.',
      ),
    ),
  ]),
})

export type ListEngagementsResult = v.InferOutput<typeof ListEngagementsResultSchema>

export const TimeRangeSchema = v.pipe(
  v.partial(
    v.object({
      StartTime: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The start of the time range.')),
      ]),
      EndTime: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The end of the time range.')),
      ]),
    }),
  ),
  v.description('A range of between two set times'),
)

export type TimeRange = v.InferOutput<typeof TimeRangeSchema>

export const ListEngagementsRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description('The pagination token to continue to the next page of results.'),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of engagements per page of results.')),
    ]),
    IncidentId: v.intersect([
      IncidentIdSchema,
      v.pipe(
        v.any(),
        v.description(
          "The Amazon Resource Name (ARN) of the incident you're listing engagements for.",
        ),
      ),
    ]),
    TimeRangeValue: v.intersect([
      TimeRangeSchema,
      v.pipe(v.any(), v.description('The time range to lists engagements for an incident.')),
    ]),
  }),
)

export type ListEngagementsRequest = v.InferOutput<typeof ListEngagementsRequestSchema>

export const ReceiptTypeSchema = v.picklist(['DELIVERED', 'ERROR', 'READ', 'SENT', 'STOP'])

export type ReceiptType = v.InferOutput<typeof ReceiptTypeSchema>

export const ReceiptSchema = v.pipe(
  v.object({
    ContactChannelArn: v.optional(
      v.intersect([
        SsmContactsArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the contact channel Incident Manager engaged.',
          ),
        ),
      ]),
    ),
    ReceiptType: v.intersect([
      ReceiptTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type follows the engagement cycle, <code>SENT</code>, <code>DELIVERED</code>, and <code>READ</code>.',
        ),
      ),
    ]),
    ReceiptInfo: v.optional(
      v.intersect([
        ReceiptInfoSchema,
        v.pipe(v.any(), v.description('Information provided during the page acknowledgement.')),
      ]),
    ),
    ReceiptTime: v.intersect([
      DateTimeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time receipt was <code>SENT</code>, <code>DELIVERED</code>, or <code>READ</code>.',
        ),
      ),
    ]),
  }),
  v.description('Records events during an engagement.'),
)

export type Receipt = v.InferOutput<typeof ReceiptSchema>

export const ReceiptsListSchema = v.array(ReceiptSchema)

export type ReceiptsList = v.InferOutput<typeof ReceiptsListSchema>

export const ListPageReceiptsResultSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description('The pagination token to continue to the next page of results.'),
      ),
    ]),
    Receipts: v.intersect([
      ReceiptsListSchema,
      v.pipe(v.any(), v.description('A list of each acknowledgement.')),
    ]),
  }),
)

export type ListPageReceiptsResult = v.InferOutput<typeof ListPageReceiptsResultSchema>

export const ListPageReceiptsRequestSchema = v.object({
  PageId: v.intersect([
    SsmContactsArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the engagement to a specific contact channel.',
      ),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description('The pagination token to continue to the next page of results.'),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of acknowledgements per page of results.')),
    ]),
  ),
})

export type ListPageReceiptsRequest = v.InferOutput<typeof ListPageReceiptsRequestSchema>

export const StageIndexSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100))

export type StageIndex = v.InferOutput<typeof StageIndexSchema>

export const ResolutionContactSchema = v.pipe(
  v.object({
    ContactArn: v.intersect([
      SsmContactsArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of a contact in the engagement resolution process. ',
        ),
      ),
    ]),
    Type: v.intersect([
      ContactTypeSchema,
      v.pipe(v.any(), v.description('The type of contact for a resolution step.')),
    ]),
    StageIndex: v.optional(
      v.intersect([
        StageIndexSchema,
        v.pipe(
          v.any(),
          v.description('The stage in the escalation plan that resolves to this contact.'),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>Information about the engagement resolution steps. The resolution starts from the first contact, which can be an escalation plan, then resolves to an on-call rotation, and finally to a personal contact.</p> <p>The <code>ResolutionContact</code> structure describes the information for each node or step in that process. It contains information about different contact types, such as the escalation, rotation, and personal contacts.</p>',
  ),
)

export type ResolutionContact = v.InferOutput<typeof ResolutionContactSchema>

export const ResolutionListSchema = v.array(ResolutionContactSchema)

export type ResolutionList = v.InferOutput<typeof ResolutionListSchema>

export const ListPageResolutionsResultSchema = v.object({
  NextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. Use this token to get the next set of results.',
        ),
      ),
    ]),
  ),
  PageResolutions: v.intersect([
    ResolutionListSchema,
    v.pipe(v.any(), v.description('Information about the resolution for an engagement.')),
  ]),
})

export type ListPageResolutionsResult = v.InferOutput<typeof ListPageResolutionsResultSchema>

export const ListPageResolutionsRequestSchema = v.object({
  NextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description('A token to start the list. Use this token to get the next set of results.'),
      ),
    ]),
  ),
  PageId: v.intersect([
    SsmContactsArnSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of the contact engaged for the incident.'),
    ),
  ]),
})

export type ListPageResolutionsRequest = v.InferOutput<typeof ListPageResolutionsRequestSchema>

export const PageSchema = v.pipe(
  v.object({
    PageArn: v.intersect([
      SsmContactsArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the page to the contact channel.'),
      ),
    ]),
    EngagementArn: v.intersect([
      SsmContactsArnSchema,
      v.pipe(v.any(), v.description('The ARN of the engagement that this page is part of.')),
    ]),
    ContactArn: v.intersect([
      SsmContactsArnSchema,
      v.pipe(v.any(), v.description('The ARN of the contact that Incident Manager is engaging.')),
    ]),
    Sender: v.intersect([
      SenderSchema,
      v.pipe(v.any(), v.description('The user that started the engagement.')),
    ]),
    IncidentId: v.optional(
      v.intersect([
        IncidentIdSchema,
        v.pipe(
          v.any(),
          v.description("The ARN of the incident that's engaging the contact channel."),
        ),
      ]),
    ),
    SentTime: v.optional(
      v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description('The time that Incident Manager engaged the contact channel.'),
        ),
      ]),
    ),
    DeliveryTime: v.optional(
      v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description('The time the message was delivered to the contact channel.'),
        ),
      ]),
    ),
    ReadTime: v.optional(
      v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description('The time that the contact channel acknowledged engagement.'),
        ),
      ]),
    ),
  }),
  v.description("Incident Manager engaging a contact's contact channel."),
)

export type Page = v.InferOutput<typeof PageSchema>

export const PagesListSchema = v.array(PageSchema)

export type PagesList = v.InferOutput<typeof PagesListSchema>

export const ListPagesByContactResultSchema = v.object({
  NextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description('The pagination token to continue to the next page of results.'),
      ),
    ]),
  ),
  Pages: v.intersect([
    PagesListSchema,
    v.pipe(v.any(), v.description("The list of engagements to a contact's contact channel.")),
  ]),
})

export type ListPagesByContactResult = v.InferOutput<typeof ListPagesByContactResultSchema>

export const ListPagesByContactRequestSchema = v.object({
  ContactId: v.intersect([
    SsmContactsArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the contact you are retrieving engagements for.',
      ),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description('The pagination token to continue to the next page of results.'),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of engagements to contact channels to list per page of results. ',
        ),
      ),
    ]),
  ),
})

export type ListPagesByContactRequest = v.InferOutput<typeof ListPagesByContactRequestSchema>

export const ListPagesByEngagementResultSchema = v.object({
  NextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description('The pagination token to continue to the next page of results.'),
      ),
    ]),
  ),
  Pages: v.intersect([
    PagesListSchema,
    v.pipe(v.any(), v.description('The list of engagements to contact channels.')),
  ]),
})

export type ListPagesByEngagementResult = v.InferOutput<typeof ListPagesByEngagementResultSchema>

export const ListPagesByEngagementRequestSchema = v.object({
  EngagementId: v.intersect([
    SsmContactsArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the engagement.')),
  ]),
  NextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description('The pagination token to continue to the next page of results.'),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of engagements to contact channels to list per page of results.',
        ),
      ),
    ]),
  ),
})

export type ListPagesByEngagementRequest = v.InferOutput<typeof ListPagesByEngagementRequestSchema>

export const ShiftTypeSchema = v.picklist(['REGULAR', 'OVERRIDDEN'])

export type ShiftType = v.InferOutput<typeof ShiftTypeSchema>

export const ShiftDetailsSchema = v.pipe(
  v.object({
    OverriddenContactIds: v.intersect([
      SsmContactsArnListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resources Names (ARNs) of the contacts who were replaced in a shift when an override was created. If the override is deleted, these contacts are restored to the shift.',
        ),
      ),
    ]),
  }),
  v.description('Information about overrides to an on-call rotation shift.'),
)

export type ShiftDetails = v.InferOutput<typeof ShiftDetailsSchema>

export const RotationShiftSchema = v.pipe(
  v.object({
    ContactIds: v.optional(
      v.intersect([
        SsmContactsArnListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Names (ARNs) of the contacts who are part of the shift rotation. ',
          ),
        ),
      ]),
    ),
    StartTime: v.intersect([
      DateTimeSchema,
      v.pipe(v.any(), v.description('The time a shift rotation begins.')),
    ]),
    EndTime: v.intersect([
      DateTimeSchema,
      v.pipe(v.any(), v.description('The time a shift rotation ends.')),
    ]),
    Type: v.optional(
      v.intersect([ShiftTypeSchema, v.pipe(v.any(), v.description('The type of shift rotation.'))]),
    ),
    ShiftDetails: v.optional(
      v.intersect([
        ShiftDetailsSchema,
        v.pipe(v.any(), v.description('Additional information about an on-call rotation shift.')),
      ]),
    ),
  }),
  v.description('Information about a shift that belongs to an on-call rotation.'),
)

export type RotationShift = v.InferOutput<typeof RotationShiftSchema>

export const RotationShiftsSchema = v.array(RotationShiftSchema)

export type RotationShifts = v.InferOutput<typeof RotationShiftsSchema>

export const ListPreviewRotationShiftsResultSchema = v.partial(
  v.object({
    RotationShifts: v.intersect([
      RotationShiftsSchema,
      v.pipe(
        v.any(),
        v.description('Details about a rotation shift, including times, types, and contacts.'),
      ),
    ]),
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. This token is used to get the next set of results.',
        ),
      ),
    ]),
  }),
)

export type ListPreviewRotationShiftsResult = v.InferOutput<
  typeof ListPreviewRotationShiftsResultSchema
>

export const MemberSchema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(1),
  v.maxCodePoints(512),
)

export type Member = v.InferOutput<typeof MemberSchema>

export const RotationPreviewMemberListSchema = v.pipe(
  v.array(MemberSchema),
  v.minLength(1),
  v.maxLength(30),
)

export type RotationPreviewMemberList = v.InferOutput<typeof RotationPreviewMemberListSchema>

export const RotationOverridePreviewMemberListSchema = v.pipe(
  v.array(MemberSchema),
  v.minLength(0),
  v.maxLength(30),
)

export type RotationOverridePreviewMemberList = v.InferOutput<
  typeof RotationOverridePreviewMemberListSchema
>

export const PreviewOverrideSchema = v.pipe(
  v.partial(
    v.object({
      NewMembers: v.intersect([
        RotationOverridePreviewMemberListSchema,
        v.pipe(
          v.any(),
          v.description('Information about contacts to add to an on-call rotation override.'),
        ),
      ]),
      StartTime: v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description('Information about the time a rotation override would begin.'),
        ),
      ]),
      EndTime: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('Information about the time a rotation override would end.')),
      ]),
    }),
  ),
  v.description('Information about contacts and times that an on-call override replaces.'),
)

export type PreviewOverride = v.InferOutput<typeof PreviewOverrideSchema>

export const OverrideListSchema = v.array(PreviewOverrideSchema)

export type OverrideList = v.InferOutput<typeof OverrideListSchema>

export const ListPreviewRotationShiftsRequestSchema = v.object({
  RotationStartTime: v.optional(
    v.intersect([
      DateTimeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The date and time a rotation would begin. The first shift is calculated from this date and time.',
        ),
      ),
    ]),
  ),
  StartTime: v.optional(
    v.intersect([
      DateTimeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Used to filter the range of calculated shifts before sending the response back to the user. ',
        ),
      ),
    ]),
  ),
  EndTime: v.intersect([
    DateTimeSchema,
    v.pipe(v.any(), v.description('The date and time a rotation shift would end.')),
  ]),
  Members: v.intersect([
    RotationPreviewMemberListSchema,
    v.pipe(v.any(), v.description('The contacts that would be assigned to a rotation.')),
  ]),
  TimeZoneId: v.intersect([
    TimeZoneIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The time zone the rotation’s activity would be based on, in Internet Assigned Numbers Authority (IANA) format. For example: "America/Los_Angeles", "UTC", or "Asia/Seoul". ',
      ),
    ),
  ]),
  Recurrence: v.intersect([
    RecurrenceSettingsSchema,
    v.pipe(
      v.any(),
      v.description(
        'Information about how long a rotation would last before restarting at the beginning of the shift order.',
      ),
    ),
  ]),
  Overrides: v.optional(
    v.intersect([
      OverrideListSchema,
      v.pipe(
        v.any(),
        v.description('Information about changes that would be made in a rotation override.'),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token to start the list. This token is used to get the next set of results.',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return for this call. The call also returns a token that can be specified in a subsequent call to get the next set of results.',
        ),
      ),
    ]),
  ),
})

export type ListPreviewRotationShiftsRequest = v.InferOutput<
  typeof ListPreviewRotationShiftsRequestSchema
>

export const RotationOverrideSchema = v.pipe(
  v.object({
    RotationOverrideId: v.intersect([
      UuidSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the override to an on-call rotation.'),
      ),
    ]),
    NewContactIds: v.intersect([
      SsmContactsArnListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Names (ARNs) of the contacts assigned to the override of the on-call rotation.',
        ),
      ),
    ]),
    StartTime: v.intersect([
      DateTimeSchema,
      v.pipe(v.any(), v.description('The time a rotation override begins.')),
    ]),
    EndTime: v.intersect([
      DateTimeSchema,
      v.pipe(v.any(), v.description('The time a rotation override ends.')),
    ]),
    CreateTime: v.intersect([
      DateTimeSchema,
      v.pipe(v.any(), v.description('The time a rotation override was created.')),
    ]),
  }),
  v.description('Information about an override specified for an on-call rotation.'),
)

export type RotationOverride = v.InferOutput<typeof RotationOverrideSchema>

export const RotationOverridesSchema = v.array(RotationOverrideSchema)

export type RotationOverrides = v.InferOutput<typeof RotationOverridesSchema>

export const ListRotationOverridesResultSchema = v.partial(
  v.object({
    RotationOverrides: v.intersect([
      RotationOverridesSchema,
      v.pipe(v.any(), v.description('A list of rotation overrides in the specified time range.')),
    ]),
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. Use this token to get the next set of results.',
        ),
      ),
    ]),
  }),
)

export type ListRotationOverridesResult = v.InferOutput<typeof ListRotationOverridesResultSchema>

export const ListRotationOverridesRequestSchema = v.object({
  RotationId: v.intersect([
    SsmContactsArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the rotation to retrieve information about.',
      ),
    ),
  ]),
  StartTime: v.intersect([
    DateTimeSchema,
    v.pipe(
      v.any(),
      v.description('The date and time for the beginning of a time range for listing overrides.'),
    ),
  ]),
  EndTime: v.intersect([
    DateTimeSchema,
    v.pipe(
      v.any(),
      v.description('The date and time for the end of a time range for listing overrides.'),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description('A token to start the list. Use this token to get the next set of results.'),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        ),
      ),
    ]),
  ),
})

export type ListRotationOverridesRequest = v.InferOutput<typeof ListRotationOverridesRequestSchema>

export const ListRotationShiftsResultSchema = v.partial(
  v.object({
    RotationShifts: v.intersect([
      RotationShiftsSchema,
      v.pipe(v.any(), v.description('Information about shifts that meet the filter criteria.')),
    ]),
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. Use this token to get the next set of results.',
        ),
      ),
    ]),
  }),
)

export type ListRotationShiftsResult = v.InferOutput<typeof ListRotationShiftsResultSchema>

export const ListRotationShiftsRequestSchema = v.object({
  RotationId: v.intersect([
    SsmContactsArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the rotation to retrieve shift information about. ',
      ),
    ),
  ]),
  StartTime: v.optional(
    v.intersect([
      DateTimeSchema,
      v.pipe(
        v.any(),
        v.description('The date and time for the beginning of the time range to list shifts for.'),
      ),
    ]),
  ),
  EndTime: v.intersect([
    DateTimeSchema,
    v.pipe(
      v.any(),
      v.description('The date and time for the end of the time range to list shifts for.'),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description('A token to start the list. Use this token to get the next set of results.'),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        ),
      ),
    ]),
  ),
})

export type ListRotationShiftsRequest = v.InferOutput<typeof ListRotationShiftsRequestSchema>

export const RotationSchema = v.pipe(
  v.object({
    RotationArn: v.intersect([
      SsmContactsArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the rotation.')),
    ]),
    Name: v.intersect([
      RotationNameSchema,
      v.pipe(v.any(), v.description('The name of the rotation.')),
    ]),
    ContactIds: v.optional(
      v.intersect([
        SsmContactsArnListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Names (ARNs) of the contacts assigned to the rotation team.',
          ),
        ),
      ]),
    ),
    StartTime: v.optional(
      v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The date and time the rotation becomes active.')),
      ]),
    ),
    TimeZoneId: v.optional(
      v.intersect([
        TimeZoneIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time zone the rotation’s activity is based on, in Internet Assigned Numbers Authority (IANA) format. For example: "America/Los_Angeles", "UTC", or "Asia/Seoul". ',
          ),
        ),
      ]),
    ),
    Recurrence: v.optional(
      v.intersect([
        RecurrenceSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about when an on-call rotation is in effect and how long the rotation period lasts.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Information about a rotation in an on-call schedule.'),
)

export type Rotation = v.InferOutput<typeof RotationSchema>

export const RotationsSchema = v.array(RotationSchema)

export type Rotations = v.InferOutput<typeof RotationsSchema>

export const ListRotationsResultSchema = v.object({
  NextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. Use this token to get the next set of results.',
        ),
      ),
    ]),
  ),
  Rotations: v.intersect([
    RotationsSchema,
    v.pipe(v.any(), v.description('Information about rotations that meet the filter criteria.')),
  ]),
})

export type ListRotationsResult = v.InferOutput<typeof ListRotationsResultSchema>

export const ListRotationsRequestSchema = v.partial(
  v.object({
    RotationNamePrefix: v.intersect([
      RotationNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'A filter to include rotations in list results based on their common prefix. For example, entering prod returns a list of all rotation names that begin with <code>prod</code>, such as <code>production</code> and <code>prod-1</code>.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description('A token to start the list. Use this token to get the next set of results.'),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
        ),
      ),
    ]),
  }),
)

export type ListRotationsRequest = v.InferOutput<typeof ListRotationsRequestSchema>

export const ListTagsForResourceResultSchema = v.partial(
  v.object({
    Tags: v.intersect([
      TagsListSchema,
      v.pipe(v.any(), v.description('The tags related to the contact or escalation plan.')),
    ]),
  }),
)

export type ListTagsForResourceResult = v.InferOutput<typeof ListTagsForResourceResultSchema>

export const AmazonResourceNameSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(1011),
)

export type AmazonResourceName = v.InferOutput<typeof AmazonResourceNameSchema>

export const ListTagsForResourceRequestSchema = v.object({
  ResourceARN: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of the contact or escalation plan.'),
    ),
  ]),
})

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const PutContactPolicyResultSchema = v.partial(v.object({}))

export type PutContactPolicyResult = v.InferOutput<typeof PutContactPolicyResultSchema>

export const PutContactPolicyRequestSchema = v.object({
  ContactArn: v.intersect([
    SsmContactsArnSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of the contact or escalation plan.'),
    ),
  ]),
  Policy: v.intersect([
    PolicySchema,
    v.pipe(v.any(), v.description('Details of the resource policy.')),
  ]),
})

export type PutContactPolicyRequest = v.InferOutput<typeof PutContactPolicyRequestSchema>

export const SendActivationCodeResultSchema = v.partial(v.object({}))

export type SendActivationCodeResult = v.InferOutput<typeof SendActivationCodeResultSchema>

export const SendActivationCodeRequestSchema = v.object({
  ContactChannelId: v.intersect([
    SsmContactsArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the contact channel.')),
  ]),
})

export type SendActivationCodeRequest = v.InferOutput<typeof SendActivationCodeRequestSchema>

export const StartEngagementResultSchema = v.object({
  EngagementArn: v.intersect([
    SsmContactsArnSchema,
    v.pipe(v.any(), v.description('The ARN of the engagement.')),
  ]),
})

export type StartEngagementResult = v.InferOutput<typeof StartEngagementResultSchema>

export const StartEngagementRequestSchema = v.object({
  ContactId: v.intersect([
    SsmContactsArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the contact being engaged.')),
  ]),
  Sender: v.intersect([
    SenderSchema,
    v.pipe(v.any(), v.description('The user that started the engagement.')),
  ]),
  Subject: v.intersect([
    SubjectSchema,
    v.pipe(
      v.any(),
      v.description(
        'The secure subject of the message that was sent to the contact. Use this field for engagements to <code>VOICE</code> or <code>EMAIL</code>.',
      ),
    ),
  ]),
  Content: v.intersect([
    ContentSchema,
    v.pipe(
      v.any(),
      v.description(
        'The secure content of the message that was sent to the contact. Use this field for engagements to <code>VOICE</code> or <code>EMAIL</code>.',
      ),
    ),
  ]),
  PublicSubject: v.optional(
    v.intersect([
      PublicSubjectSchema,
      v.pipe(
        v.any(),
        v.description(
          'The insecure subject of the message that was sent to the contact. Use this field for engagements to <code>SMS</code>.',
        ),
      ),
    ]),
  ),
  PublicContent: v.optional(
    v.intersect([
      PublicContentSchema,
      v.pipe(
        v.any(),
        v.description(
          'The insecure content of the message that was sent to the contact. Use this field for engagements to <code>SMS</code>.',
        ),
      ),
    ]),
  ),
  IncidentId: v.optional(
    v.intersect([
      IncidentIdSchema,
      v.pipe(v.any(), v.description('The ARN of the incident that the engagement is part of.')),
    ]),
  ),
  IdempotencyToken: v.optional(
    v.intersect([
      IdempotencyTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token ensuring that the operation is called only once with the specified details.',
        ),
      ),
    ]),
  ),
})

export type StartEngagementRequest = v.InferOutput<typeof StartEngagementRequestSchema>

export const StopEngagementResultSchema = v.partial(v.object({}))

export type StopEngagementResult = v.InferOutput<typeof StopEngagementResultSchema>

export const StopReasonSchema = v.pipe(v.string(), v.regex(/^[.\s\S]*$/), v.maxCodePoints(255))

export type StopReason = v.InferOutput<typeof StopReasonSchema>

export const StopEngagementRequestSchema = v.object({
  EngagementId: v.intersect([
    SsmContactsArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the engagement.')),
  ]),
  Reason: v.optional(
    v.intersect([
      StopReasonSchema,
      v.pipe(v.any(), v.description("The reason that you're stopping the engagement.")),
    ]),
  ),
})

export type StopEngagementRequest = v.InferOutput<typeof StopEngagementRequestSchema>

export const TagResourceResultSchema = v.partial(v.object({}))

export type TagResourceResult = v.InferOutput<typeof TagResourceResultSchema>

export const TagResourceRequestSchema = v.object({
  ResourceARN: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of the contact or escalation plan.'),
    ),
  ]),
  Tags: v.intersect([
    TagsListSchema,
    v.pipe(
      v.any(),
      v.description('A list of tags that you are adding to the contact or escalation plan.'),
    ),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceResultSchema = v.partial(v.object({}))

export type UntagResourceResult = v.InferOutput<typeof UntagResourceResultSchema>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(50))

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = v.object({
  ResourceARN: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of the contact or escalation plan.'),
    ),
  ]),
  TagKeys: v.intersect([
    TagKeyListSchema,
    v.pipe(v.any(), v.description('The key of the tag that you want to remove.')),
  ]),
})

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateContactResultSchema = v.partial(v.object({}))

export type UpdateContactResult = v.InferOutput<typeof UpdateContactResultSchema>

export const UpdateContactRequestSchema = v.object({
  ContactId: v.intersect([
    SsmContactsArnSchema,
    v.pipe(
      v.any(),
      v.description(
        "The Amazon Resource Name (ARN) of the contact or escalation plan you're updating.",
      ),
    ),
  ]),
  DisplayName: v.optional(
    v.intersect([
      ContactNameSchema,
      v.pipe(v.any(), v.description('The full name of the contact or escalation plan.')),
    ]),
  ),
  Plan: v.optional(
    v.intersect([
      PlanSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of stages. A contact has an engagement plan with stages for specified contact channels. An escalation plan uses these stages to contact specified contacts.',
        ),
      ),
    ]),
  ),
})

export type UpdateContactRequest = v.InferOutput<typeof UpdateContactRequestSchema>

export const UpdateContactChannelResultSchema = v.partial(v.object({}))

export type UpdateContactChannelResult = v.InferOutput<typeof UpdateContactChannelResultSchema>

export const UpdateContactChannelRequestSchema = v.object({
  ContactChannelId: v.intersect([
    SsmContactsArnSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of the contact channel you want to update.'),
    ),
  ]),
  Name: v.optional(
    v.intersect([
      ChannelNameSchema,
      v.pipe(v.any(), v.description('The name of the contact channel.')),
    ]),
  ),
  DeliveryAddress: v.optional(
    v.intersect([
      ContactChannelAddressSchema,
      v.pipe(
        v.any(),
        v.description(
          'The details that Incident Manager uses when trying to engage the contact channel.',
        ),
      ),
    ]),
  ),
})

export type UpdateContactChannelRequest = v.InferOutput<typeof UpdateContactChannelRequestSchema>

export const UpdateRotationResultSchema = v.partial(v.object({}))

export type UpdateRotationResult = v.InferOutput<typeof UpdateRotationResultSchema>

export const UpdateRotationRequestSchema = v.object({
  RotationId: v.intersect([
    SsmContactsArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the rotation to update.')),
  ]),
  ContactIds: v.optional(
    v.intersect([
      RotationContactsArnListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Names (ARNs) of the contacts to include in the updated rotation. </p> <p>The order in which you list the contacts is their shift order in the rotation schedule.</p>',
        ),
      ),
    ]),
  ),
  StartTime: v.optional(
    v.intersect([
      DateTimeSchema,
      v.pipe(v.any(), v.description('The date and time the rotation goes into effect.')),
    ]),
  ),
  TimeZoneId: v.optional(
    v.intersect([
      TimeZoneIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The time zone to base the updated rotation’s activity on, in Internet Assigned Numbers Authority (IANA) format. For example: "America/Los_Angeles", "UTC", or "Asia/Seoul". For more information, see the <a href="https://www.iana.org/time-zones">Time Zone Database</a> on the IANA website.</p> <note> <p>Designators for time zones that don’t support Daylight Savings Time Rules, such as Pacific Standard Time (PST) and Pacific Daylight Time (PDT), aren\'t supported.</p> </note>',
        ),
      ),
    ]),
  ),
  Recurrence: v.intersect([
    RecurrenceSettingsSchema,
    v.pipe(
      v.any(),
      v.description(
        'Information about how long the updated rotation lasts before restarting at the beginning of the shift order.',
      ),
    ),
  ]),
})

export type UpdateRotationRequest = v.InferOutput<typeof UpdateRotationRequestSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetSSMContactsAcceptPageHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('SSMContacts.AcceptPage'),
  }),
  json: AcceptPageRequestSchema,
  response: AcceptPageResultSchema,
})

export const postXAmzTargetSSMContactsActivateContactChannelHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('SSMContacts.ActivateContactChannel'),
  }),
  json: ActivateContactChannelRequestSchema,
  response: ActivateContactChannelResultSchema,
})

export const postXAmzTargetSSMContactsCreateContactHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('SSMContacts.CreateContact'),
  }),
  json: CreateContactRequestSchema,
  response: CreateContactResultSchema,
})

export const postXAmzTargetSSMContactsCreateContactChannelHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('SSMContacts.CreateContactChannel'),
  }),
  json: CreateContactChannelRequestSchema,
  response: CreateContactChannelResultSchema,
})

export const postXAmzTargetSSMContactsCreateRotationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('SSMContacts.CreateRotation'),
  }),
  json: CreateRotationRequestSchema,
  response: CreateRotationResultSchema,
})

export const postXAmzTargetSSMContactsCreateRotationOverrideHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('SSMContacts.CreateRotationOverride'),
  }),
  json: CreateRotationOverrideRequestSchema,
  response: CreateRotationOverrideResultSchema,
})

export const postXAmzTargetSSMContactsDeactivateContactChannelHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('SSMContacts.DeactivateContactChannel'),
  }),
  json: DeactivateContactChannelRequestSchema,
  response: DeactivateContactChannelResultSchema,
})

export const postXAmzTargetSSMContactsDeleteContactHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('SSMContacts.DeleteContact'),
  }),
  json: DeleteContactRequestSchema,
  response: DeleteContactResultSchema,
})

export const postXAmzTargetSSMContactsDeleteContactChannelHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('SSMContacts.DeleteContactChannel'),
  }),
  json: DeleteContactChannelRequestSchema,
  response: DeleteContactChannelResultSchema,
})

export const postXAmzTargetSSMContactsDeleteRotationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('SSMContacts.DeleteRotation'),
  }),
  json: DeleteRotationRequestSchema,
  response: DeleteRotationResultSchema,
})

export const postXAmzTargetSSMContactsDeleteRotationOverrideHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('SSMContacts.DeleteRotationOverride'),
  }),
  json: DeleteRotationOverrideRequestSchema,
  response: DeleteRotationOverrideResultSchema,
})

export const postXAmzTargetSSMContactsDescribeEngagementHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('SSMContacts.DescribeEngagement'),
  }),
  json: DescribeEngagementRequestSchema,
  response: DescribeEngagementResultSchema,
})

export const postXAmzTargetSSMContactsDescribePageHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('SSMContacts.DescribePage'),
  }),
  json: DescribePageRequestSchema,
  response: DescribePageResultSchema,
})

export const postXAmzTargetSSMContactsGetContactHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('SSMContacts.GetContact'),
  }),
  json: GetContactRequestSchema,
  response: GetContactResultSchema,
})

export const postXAmzTargetSSMContactsGetContactChannelHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('SSMContacts.GetContactChannel'),
  }),
  json: GetContactChannelRequestSchema,
  response: GetContactChannelResultSchema,
})

export const postXAmzTargetSSMContactsGetContactPolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('SSMContacts.GetContactPolicy'),
  }),
  json: GetContactPolicyRequestSchema,
  response: GetContactPolicyResultSchema,
})

export const postXAmzTargetSSMContactsGetRotationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('SSMContacts.GetRotation'),
  }),
  json: GetRotationRequestSchema,
  response: GetRotationResultSchema,
})

export const postXAmzTargetSSMContactsGetRotationOverrideHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('SSMContacts.GetRotationOverride'),
  }),
  json: GetRotationOverrideRequestSchema,
  response: GetRotationOverrideResultSchema,
})

export const postXAmzTargetSSMContactsListContactChannelsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('SSMContacts.ListContactChannels'),
  }),
  json: ListContactChannelsRequestSchema,
  response: ListContactChannelsResultSchema,
})

export const postXAmzTargetSSMContactsListContactsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('SSMContacts.ListContacts'),
  }),
  json: ListContactsRequestSchema,
  response: ListContactsResultSchema,
})

export const postXAmzTargetSSMContactsListEngagementsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('SSMContacts.ListEngagements'),
  }),
  json: ListEngagementsRequestSchema,
  response: ListEngagementsResultSchema,
})

export const postXAmzTargetSSMContactsListPageReceiptsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('SSMContacts.ListPageReceipts'),
  }),
  json: ListPageReceiptsRequestSchema,
  response: ListPageReceiptsResultSchema,
})

export const postXAmzTargetSSMContactsListPageResolutionsHandler = defineHandler({
  query: v.partial(v.object({ NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('SSMContacts.ListPageResolutions'),
  }),
  json: ListPageResolutionsRequestSchema,
  response: ListPageResolutionsResultSchema,
})

export const postXAmzTargetSSMContactsListPagesByContactHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('SSMContacts.ListPagesByContact'),
  }),
  json: ListPagesByContactRequestSchema,
  response: ListPagesByContactResultSchema,
})

export const postXAmzTargetSSMContactsListPagesByEngagementHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('SSMContacts.ListPagesByEngagement'),
  }),
  json: ListPagesByEngagementRequestSchema,
  response: ListPagesByEngagementResultSchema,
})

export const postXAmzTargetSSMContactsListPreviewRotationShiftsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('SSMContacts.ListPreviewRotationShifts'),
  }),
  json: ListPreviewRotationShiftsRequestSchema,
  response: ListPreviewRotationShiftsResultSchema,
})

export const postXAmzTargetSSMContactsListRotationOverridesHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('SSMContacts.ListRotationOverrides'),
  }),
  json: ListRotationOverridesRequestSchema,
  response: ListRotationOverridesResultSchema,
})

export const postXAmzTargetSSMContactsListRotationShiftsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('SSMContacts.ListRotationShifts'),
  }),
  json: ListRotationShiftsRequestSchema,
  response: ListRotationShiftsResultSchema,
})

export const postXAmzTargetSSMContactsListRotationsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('SSMContacts.ListRotations'),
  }),
  json: ListRotationsRequestSchema,
  response: ListRotationsResultSchema,
})

export const postXAmzTargetSSMContactsListTagsForResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('SSMContacts.ListTagsForResource'),
  }),
  json: ListTagsForResourceRequestSchema,
  response: ListTagsForResourceResultSchema,
})

export const postXAmzTargetSSMContactsPutContactPolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('SSMContacts.PutContactPolicy'),
  }),
  json: PutContactPolicyRequestSchema,
  response: PutContactPolicyResultSchema,
})

export const postXAmzTargetSSMContactsSendActivationCodeHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('SSMContacts.SendActivationCode'),
  }),
  json: SendActivationCodeRequestSchema,
  response: SendActivationCodeResultSchema,
})

export const postXAmzTargetSSMContactsStartEngagementHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('SSMContacts.StartEngagement'),
  }),
  json: StartEngagementRequestSchema,
  response: StartEngagementResultSchema,
})

export const postXAmzTargetSSMContactsStopEngagementHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('SSMContacts.StopEngagement'),
  }),
  json: StopEngagementRequestSchema,
  response: StopEngagementResultSchema,
})

export const postXAmzTargetSSMContactsTagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('SSMContacts.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResultSchema,
})

export const postXAmzTargetSSMContactsUntagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('SSMContacts.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResultSchema,
})

export const postXAmzTargetSSMContactsUpdateContactHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('SSMContacts.UpdateContact'),
  }),
  json: UpdateContactRequestSchema,
  response: UpdateContactResultSchema,
})

export const postXAmzTargetSSMContactsUpdateContactChannelHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('SSMContacts.UpdateContactChannel'),
  }),
  json: UpdateContactChannelRequestSchema,
  response: UpdateContactChannelResultSchema,
})

export const postXAmzTargetSSMContactsUpdateRotationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('SSMContacts.UpdateRotation'),
  }),
  json: UpdateRotationRequestSchema,
  response: UpdateRotationResultSchema,
})
