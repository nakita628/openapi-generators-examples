import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AcceptPageResultSchema = type({})

export type AcceptPageResult = typeof AcceptPageResultSchema.infer

export const SsmContactsArnSchema = type('string')
  .and(/arn:(aws|aws-cn|aws-us-gov):ssm-contacts:[-\w+=\/,.@]*:[0-9]+:([\w+=\/,.@:-]+)*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type SsmContactsArn = typeof SsmContactsArnSchema.infer

export const AcceptTypeSchema = type("'DELIVERED' | 'READ'")

export type AcceptType = typeof AcceptTypeSchema.infer

export const ReceiptInfoSchema = type('string')
  .and(/^[.\s\S]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type ReceiptInfo = typeof ReceiptInfoSchema.infer

export const AcceptCodeSchema = type('string')
  .and(/^[0-9]*$/)
  .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type AcceptCode = typeof AcceptCodeSchema.infer

export const AcceptCodeValidationSchema = type("'IGNORE' | 'ENFORCE'")

export type AcceptCodeValidation = typeof AcceptCodeValidationSchema.infer

export const AcceptPageRequestSchema = type({
  PageId: type(SsmContactsArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the engagement to a contact channel.',
    ),
  ),
  'ContactChannelId?': type(SsmContactsArnSchema).and(
    type('unknown').describe('The ARN of the contact channel.'),
  ),
  AcceptType: type(AcceptTypeSchema).and(
    type('unknown').describe(
      'The type indicates if the page was <code>DELIVERED</code> or <code>READ</code>.',
    ),
  ),
  'Note?': type(ReceiptInfoSchema).and(
    type('unknown').describe(
      'Information provided by the user when the user acknowledges the page.',
    ),
  ),
  AcceptCode: type(AcceptCodeSchema).and(
    type('unknown').describe('A 6-digit code used to acknowledge the page.'),
  ),
  'AcceptCodeValidation?': type(AcceptCodeValidationSchema).and(
    type('unknown').describe(
      '<p>An optional field that Incident Manager uses to <code>ENFORCE</code> <code>AcceptCode</code> validation when acknowledging an page. Acknowledgement can occur by replying to a page, or when entering the AcceptCode in the console. Enforcing AcceptCode validation causes Incident Manager to verify that the code entered by the user matches the code sent by Incident Manager with the page.</p> <p>Incident Manager can also <code>IGNORE</code> <code>AcceptCode</code> validation. Ignoring <code>AcceptCode</code> validation causes Incident Manager to accept any value entered for the <code>AcceptCode</code>.</p>',
    ),
  ),
})

export type AcceptPageRequest = typeof AcceptPageRequestSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const ActivateContactChannelResultSchema = type({})

export type ActivateContactChannelResult = typeof ActivateContactChannelResultSchema.infer

export const ActivationCodeSchema = type('string')
  .and(/^[0-9]*$/)
  .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type ActivationCode = typeof ActivationCodeSchema.infer

export const ActivateContactChannelRequestSchema = type({
  ContactChannelId: type(SsmContactsArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the contact channel.'),
  ),
  ActivationCode: type(ActivationCodeSchema).and(
    type('unknown').describe(
      'The code sent to the contact channel when it was created in the contact.',
    ),
  ),
})

export type ActivateContactChannelRequest = typeof ActivateContactChannelRequestSchema.infer

export const CreateContactResultSchema = type({
  ContactArn: type(SsmContactsArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the created contact or escalation plan.',
    ),
  ),
})

export type CreateContactResult = typeof CreateContactResultSchema.infer

export const ContactAliasSchema = type('string')
  .and(/^[a-z0-9_\-]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type ContactAlias = typeof ContactAliasSchema.infer

export const ContactNameSchema = type('string')
  .and(/^[\p{L}\p{Z}\p{N}_.\-]*$/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type ContactName = typeof ContactNameSchema.infer

export const ContactTypeSchema = type("'PERSONAL' | 'ESCALATION' | 'ONCALL_SCHEDULE'")

export type ContactType = typeof ContactTypeSchema.infer

export const StageDurationInMinsSchema = type('number.integer >= 0 & number.integer <= 30')

export type StageDurationInMins = typeof StageDurationInMinsSchema.infer

export const RetryIntervalInMinutesSchema = type('number.integer >= 0 & number.integer <= 60')

export type RetryIntervalInMinutes = typeof RetryIntervalInMinutesSchema.infer

export const ChannelTargetInfoSchema = type({
  ContactChannelId: type(SsmContactsArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the contact channel.'),
  ),
  'RetryIntervalInMinutes?': type(RetryIntervalInMinutesSchema).and(
    type('unknown').describe(
      'The number of minutes to wait to retry sending engagement in the case the engagement initially fails.',
    ),
  ),
}).describe(
  'Information about the contact channel that Incident Manager uses to engage the contact.',
)

export type ChannelTargetInfo = typeof ChannelTargetInfoSchema.infer

export const IsEssentialSchema = type('boolean')

export type IsEssential = typeof IsEssentialSchema.infer

export const ContactTargetInfoSchema = type({
  'ContactId?': type(SsmContactsArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the contact.'),
  ),
  IsEssential: type(IsEssentialSchema).and(
    type('unknown').describe(
      "A Boolean value determining if the contact's acknowledgement stops the progress of stages in the plan.",
    ),
  ),
}).describe('The contact that Incident Manager is engaging during an incident.')

export type ContactTargetInfo = typeof ContactTargetInfoSchema.infer

export const TargetSchema = type({
  'ChannelTargetInfo?': type(ChannelTargetInfoSchema).and(
    type('unknown').describe('Information about the contact channel Incident Manager is engaging.'),
  ),
  'ContactTargetInfo?': type(ContactTargetInfoSchema).and(
    type('unknown').describe('Information about the contact that Incident Manager is engaging.'),
  ),
}).describe("The contact or contact channel that's being engaged.")

export type Target = typeof TargetSchema.infer

export const TargetsListSchema = type(TargetSchema).array()

export type TargetsList = typeof TargetsListSchema.infer

export const StageSchema = type({
  DurationInMinutes: type(StageDurationInMinsSchema).and(
    type('unknown').describe(
      'The time to wait until beginning the next stage. The duration can only be set to 0 if a target is specified.',
    ),
  ),
  Targets: type(TargetsListSchema).and(
    type('unknown').describe(
      'The contacts or contact methods that the escalation plan or engagement plan is engaging.',
    ),
  ),
}).describe(
  'A set amount of time that an escalation plan or engagement plan engages the specified contacts or contact methods.',
)

export type Stage = typeof StageSchema.infer

export const StagesListSchema = type(StageSchema).array()

export type StagesList = typeof StagesListSchema.infer

export const SsmContactsArnListSchema = type(type(SsmContactsArnSchema).array()).and(
  type('0 <= unknown[] <= 25'),
)

export type SsmContactsArnList = typeof SsmContactsArnListSchema.infer

export const PlanSchema = type({
  'Stages?': type(StagesListSchema).and(
    type('unknown').describe(
      'A list of stages that the escalation plan or engagement plan uses to engage contacts and contact methods.',
    ),
  ),
  'RotationIds?': type(SsmContactsArnListSchema).and(
    type('unknown').describe(
      'The Amazon Resource Names (ARNs) of the on-call rotations associated with the plan. ',
    ),
  ),
}).describe(
  'Information about the stages and on-call rotation teams associated with an escalation plan or engagement plan. ',
)

export type Plan = typeof PlanSchema.infer

export const TagKeySchema = type('string')
  .and(/^[\\\/a-zA-Z0-9_+=\-]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .and(/^[\p{L}\p{Z}\p{N}_.:\/=+\-@]*$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  'Key?': type(TagKeySchema).and(type('unknown').describe('Name of the object key.')),
  'Value?': type(TagValueSchema).and(type('unknown').describe('Value of the tag.')),
}).describe('A container of a key-value name pair.')

export type Tag = typeof TagSchema.infer

export const TagsListSchema = type(type(TagSchema).array()).and(type('0 <= unknown[] <= 50'))

export type TagsList = typeof TagsListSchema.infer

export const IdempotencyTokenSchema = type('string')
  .and(/^[\\\/a-zA-Z0-9_+=\-]*$/)
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type IdempotencyToken = typeof IdempotencyTokenSchema.infer

export const CreateContactRequestSchema = type({
  Alias: type(ContactAliasSchema).and(
    type('unknown').describe(
      'The short name to quickly identify a contact or escalation plan. The contact alias must be unique and identifiable.',
    ),
  ),
  'DisplayName?': type(ContactNameSchema).and(
    type('unknown').describe('The full name of the contact or escalation plan.'),
  ),
  Type: type(ContactTypeSchema).and(
    type('unknown').describe(
      'To create an escalation plan use <code>ESCALATION</code>. To create a contact use <code>PERSONAL</code>.',
    ),
  ),
  Plan: type(PlanSchema).and(
    type('unknown').describe(
      'A list of stages. A contact has an engagement plan with stages that contact specified contact channels. An escalation plan uses stages that contact specified contacts.',
    ),
  ),
  'Tags?': type(TagsListSchema).and(
    type('unknown').describe(
      'Adds a tag to the target. You can only tag resources created in the first Region of your replication set.',
    ),
  ),
  'IdempotencyToken?': type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      'A token ensuring that the operation is called only once with the specified details.',
    ),
  ),
})

export type CreateContactRequest = typeof CreateContactRequestSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown')

export type ServiceQuotaExceededException = typeof ServiceQuotaExceededExceptionSchema.infer

export const DataEncryptionExceptionSchema = type('unknown')

export type DataEncryptionException = typeof DataEncryptionExceptionSchema.infer

export const CreateContactChannelResultSchema = type({
  ContactChannelArn: type(SsmContactsArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the contact channel.'),
  ),
})

export type CreateContactChannelResult = typeof CreateContactChannelResultSchema.infer

export const ChannelNameSchema = type('string')
  .and(/^[\p{L}\p{Z}\p{N}_.\-]*$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type ChannelName = typeof ChannelNameSchema.infer

export const ChannelTypeSchema = type("'SMS' | 'VOICE' | 'EMAIL'")

export type ChannelType = typeof ChannelTypeSchema.infer

export const SimpleAddressSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters'))

export type SimpleAddress = typeof SimpleAddressSchema.infer

export const ContactChannelAddressSchema = type({
  'SimpleAddress?': type(SimpleAddressSchema).and(
    type('unknown').describe(
      "<p>The format is dependent on the type of the contact channel. The following are the expected formats:</p> <ul> <li> <p>SMS - '+' followed by the country code and phone number</p> </li> <li> <p>VOICE - '+' followed by the country code and phone number</p> </li> <li> <p>EMAIL - any standard email format</p> </li> </ul>",
    ),
  ),
}).describe('The details that Incident Manager uses when trying to engage the contact channel.')

export type ContactChannelAddress = typeof ContactChannelAddressSchema.infer

export const DeferActivationSchema = type('boolean')

export type DeferActivation = typeof DeferActivationSchema.infer

export const CreateContactChannelRequestSchema = type({
  ContactId: type(SsmContactsArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the contact you are adding the contact channel to.',
    ),
  ),
  Name: type(ChannelNameSchema).and(type('unknown').describe('The name of the contact channel.')),
  Type: type(ChannelTypeSchema).and(
    type('unknown').describe(
      '<p>Incident Manager supports three types of contact channels:</p> <ul> <li> <p> <code>SMS</code> </p> </li> <li> <p> <code>VOICE</code> </p> </li> <li> <p> <code>EMAIL</code> </p> </li> </ul>',
    ),
  ),
  DeliveryAddress: type(ContactChannelAddressSchema).and(
    type('unknown').describe(
      "<p>The details that Incident Manager uses when trying to engage the contact channel. The format is dependent on the type of the contact channel. The following are the expected formats:</p> <ul> <li> <p>SMS - '+' followed by the country code and phone number</p> </li> <li> <p>VOICE - '+' followed by the country code and phone number</p> </li> <li> <p>EMAIL - any standard email format</p> </li> </ul>",
    ),
  ),
  'DeferActivation?': type(DeferActivationSchema).and(
    type('unknown').describe(
      "If you want to activate the channel at a later time, you can choose to defer activation. Incident Manager can't engage your contact channel until it has been activated.",
    ),
  ),
  'IdempotencyToken?': type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      'A token ensuring that the operation is called only once with the specified details.',
    ),
  ),
})

export type CreateContactChannelRequest = typeof CreateContactChannelRequestSchema.infer

export const CreateRotationResultSchema = type({
  RotationArn: type(SsmContactsArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the created rotation.'),
  ),
})

export type CreateRotationResult = typeof CreateRotationResultSchema.infer

export const RotationNameSchema = type('string')
  .and(/^[a-zA-Z0-9_\-\s\.]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type RotationName = typeof RotationNameSchema.infer

export const RotationContactsArnListSchema = type(type(SsmContactsArnSchema).array()).and(
  type('1 <= unknown[] <= 30'),
)

export type RotationContactsArnList = typeof RotationContactsArnListSchema.infer

export const DateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type DateTime = typeof DateTimeSchema.infer

export const TimeZoneIdSchema = type('string')
  .and(/^[:a-zA-Z0-9_\-\s\.\\/]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type TimeZoneId = typeof TimeZoneIdSchema.infer

export const DayOfMonthSchema = type('number.integer >= 1 & number.integer <= 31')

export type DayOfMonth = typeof DayOfMonthSchema.infer

export const HourOfDaySchema = type('number.integer >= 0 & number.integer <= 23')

export type HourOfDay = typeof HourOfDaySchema.infer

export const MinuteOfHourSchema = type('number.integer >= 0 & number.integer <= 59')

export type MinuteOfHour = typeof MinuteOfHourSchema.infer

export const HandOffTimeSchema = type({
  HourOfDay: type(HourOfDaySchema).and(
    type('unknown').describe('The hour when an on-call rotation shift begins or ends.'),
  ),
  MinuteOfHour: type(MinuteOfHourSchema).and(
    type('unknown').describe('The minute when an on-call rotation shift begins or ends.'),
  ),
}).describe('Details about when an on-call rotation shift begins or ends.')

export type HandOffTime = typeof HandOffTimeSchema.infer

export const MonthlySettingSchema = type({
  DayOfMonth: type(DayOfMonthSchema).and(
    type('unknown').describe(
      'The day of the month when monthly recurring on-call rotations begin.',
    ),
  ),
  HandOffTime: type(HandOffTimeSchema).and(
    type('unknown').describe(
      'The time of day when a monthly recurring on-call shift rotation begins.',
    ),
  ),
}).describe('Information about on-call rotations that recur monthly.')

export type MonthlySetting = typeof MonthlySettingSchema.infer

export const MonthlySettingsSchema = type(MonthlySettingSchema).array()

export type MonthlySettings = typeof MonthlySettingsSchema.infer

export const DayOfWeekSchema = type("'MON' | 'TUE' | 'WED' | 'THU' | 'FRI' | 'SAT' | 'SUN'")

export type DayOfWeek = typeof DayOfWeekSchema.infer

export const WeeklySettingSchema = type({
  DayOfWeek: type(DayOfWeekSchema).and(
    type('unknown').describe(
      'The day of the week when weekly recurring on-call shift rotations begins.',
    ),
  ),
  HandOffTime: type(HandOffTimeSchema).and(
    type('unknown').describe(
      'The time of day when a weekly recurring on-call shift rotation begins.',
    ),
  ),
}).describe('Information about rotations that recur weekly.')

export type WeeklySetting = typeof WeeklySettingSchema.infer

export const WeeklySettingsSchema = type(WeeklySettingSchema).array()

export type WeeklySettings = typeof WeeklySettingsSchema.infer

export const DailySettingsSchema = type(HandOffTimeSchema).array()

export type DailySettings = typeof DailySettingsSchema.infer

export const NumberOfOnCallsSchema = type('number.integer >= 1')

export type NumberOfOnCalls = typeof NumberOfOnCallsSchema.infer

export const CoverageTimeSchema = type({
  'Start?': type(HandOffTimeSchema).and(
    type('unknown').describe('Information about when the on-call rotation shift begins.'),
  ),
  'End?': type(HandOffTimeSchema).and(
    type('unknown').describe('Information about when the on-call rotation shift ends.'),
  ),
}).describe('Information about when an on-call shift begins and ends.')

export type CoverageTime = typeof CoverageTimeSchema.infer

export const CoverageTimesSchema = type(CoverageTimeSchema).array()

export type CoverageTimes = typeof CoverageTimesSchema.infer

export const ShiftCoveragesMapSchema = type({ '[string]': CoverageTimesSchema })

export type ShiftCoveragesMap = typeof ShiftCoveragesMapSchema.infer

export const RecurrenceMultiplierSchema = type('number.integer >= 1 & number.integer <= 100')

export type RecurrenceMultiplier = typeof RecurrenceMultiplierSchema.infer

export const RecurrenceSettingsSchema = type({
  'MonthlySettings?': type(MonthlySettingsSchema).and(
    type('unknown').describe('Information about on-call rotations that recur monthly.'),
  ),
  'WeeklySettings?': type(WeeklySettingsSchema).and(
    type('unknown').describe('Information about on-call rotations that recur weekly.'),
  ),
  'DailySettings?': type(DailySettingsSchema).and(
    type('unknown').describe('Information about on-call rotations that recur daily.'),
  ),
  NumberOfOnCalls: type(NumberOfOnCallsSchema).and(
    type('unknown').describe(
      'The number of contacts, or shift team members designated to be on call concurrently during a shift. For example, in an on-call schedule containing ten contacts, a value of <code>2</code> designates that two of them are on call at any given time.',
    ),
  ),
  'ShiftCoverages?': type(ShiftCoveragesMapSchema).and(
    type('unknown').describe(
      'Information about the days of the week included in on-call rotation coverage.',
    ),
  ),
  RecurrenceMultiplier: type(RecurrenceMultiplierSchema).and(
    type('unknown').describe('The number of days, weeks, or months a single rotation lasts.'),
  ),
}).describe(
  'Information about when an on-call rotation is in effect and how long the rotation period lasts.',
)

export type RecurrenceSettings = typeof RecurrenceSettingsSchema.infer

export const CreateRotationRequestSchema = type({
  Name: type(RotationNameSchema).and(type('unknown').describe('The name of the rotation.')),
  ContactIds: type(RotationContactsArnListSchema).and(
    type('unknown').describe(
      "<p>The Amazon Resource Names (ARNs) of the contacts to add to the rotation.</p> <p>The order that you list the contacts in is their shift order in the rotation schedule. To change the order of the contact's shifts, use the <a>UpdateRotation</a> operation.</p>",
    ),
  ),
  'StartTime?': type(DateTimeSchema).and(
    type('unknown').describe('The date and time that the rotation goes into effect.'),
  ),
  TimeZoneId: type(TimeZoneIdSchema).and(
    type('unknown').describe(
      '<p>The time zone to base the rotation’s activity on in Internet Assigned Numbers Authority (IANA) format. For example: "America/Los_Angeles", "UTC", or "Asia/Seoul". For more information, see the <a href="https://www.iana.org/time-zones">Time Zone Database</a> on the IANA website.</p> <note> <p>Designators for time zones that don’t support Daylight Savings Time rules, such as Pacific Standard Time (PST) and Pacific Daylight Time (PDT), are not supported.</p> </note>',
    ),
  ),
  Recurrence: type(RecurrenceSettingsSchema).and(
    type('unknown').describe(
      "Information about the rule that specifies when a shift's team members rotate.",
    ),
  ),
  'Tags?': type(TagsListSchema).and(
    type('unknown').describe(
      'Optional metadata to assign to the rotation. Tags enable you to categorize a resource in different ways, such as by purpose, owner, or environment. For more information, see <a href="https://docs.aws.amazon.com/incident-manager/latest/userguide/tagging.html">Tagging Incident Manager resources</a> in the <i>Incident Manager User Guide</i>.',
    ),
  ),
  'IdempotencyToken?': type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      'A token that ensures that the operation is called only once with the specified details.',
    ),
  ),
})

export type CreateRotationRequest = typeof CreateRotationRequestSchema.infer

export const UuidSchema = type('string')
  .and(/([a-fA-Z0-9]{8,11}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}){1}/)
  .narrow((data, ctx) => [...data].length >= 36 || ctx.mustBe('at least 36 characters'))
  .narrow((data, ctx) => [...data].length <= 39 || ctx.mustBe('at most 39 characters'))

export type Uuid = typeof UuidSchema.infer

export const CreateRotationOverrideResultSchema = type({
  RotationOverrideId: type(UuidSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the created rotation override.'),
  ),
})

export type CreateRotationOverrideResult = typeof CreateRotationOverrideResultSchema.infer

export const RotationOverrideContactsArnListSchema = type(type(SsmContactsArnSchema).array()).and(
  type('0 <= unknown[] <= 30'),
)

export type RotationOverrideContactsArnList = typeof RotationOverrideContactsArnListSchema.infer

export const CreateRotationOverrideRequestSchema = type({
  RotationId: type(SsmContactsArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the rotation to create an override for.',
    ),
  ),
  NewContactIds: type(RotationOverrideContactsArnListSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Names (ARNs) of the contacts to replace those in the current on-call rotation with.</p> <p>If you want to include any current team members in the override shift, you must include their ARNs in the new contact ID list.</p>',
    ),
  ),
  StartTime: type(DateTimeSchema).and(
    type('unknown').describe('The date and time when the override goes into effect.'),
  ),
  EndTime: type(DateTimeSchema).and(
    type('unknown').describe('The date and time when the override ends.'),
  ),
  'IdempotencyToken?': type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      'A token that ensures that the operation is called only once with the specified details.',
    ),
  ),
})

export type CreateRotationOverrideRequest = typeof CreateRotationOverrideRequestSchema.infer

export const DeactivateContactChannelResultSchema = type({})

export type DeactivateContactChannelResult = typeof DeactivateContactChannelResultSchema.infer

export const DeactivateContactChannelRequestSchema = type({
  ContactChannelId: type(SsmContactsArnSchema).and(
    type('unknown').describe(
      "The Amazon Resource Name (ARN) of the contact channel you're deactivating.",
    ),
  ),
})

export type DeactivateContactChannelRequest = typeof DeactivateContactChannelRequestSchema.infer

export const DeleteContactResultSchema = type({})

export type DeleteContactResult = typeof DeleteContactResultSchema.infer

export const DeleteContactRequestSchema = type({
  ContactId: type(SsmContactsArnSchema).and(
    type('unknown').describe("The Amazon Resource Name (ARN) of the contact that you're deleting."),
  ),
})

export type DeleteContactRequest = typeof DeleteContactRequestSchema.infer

export const DeleteContactChannelResultSchema = type({})

export type DeleteContactChannelResult = typeof DeleteContactChannelResultSchema.infer

export const DeleteContactChannelRequestSchema = type({
  ContactChannelId: type(SsmContactsArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the contact channel.'),
  ),
})

export type DeleteContactChannelRequest = typeof DeleteContactChannelRequestSchema.infer

export const DeleteRotationResultSchema = type({})

export type DeleteRotationResult = typeof DeleteRotationResultSchema.infer

export const DeleteRotationRequestSchema = type({
  RotationId: type(SsmContactsArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the on-call rotation to delete.'),
  ),
})

export type DeleteRotationRequest = typeof DeleteRotationRequestSchema.infer

export const DeleteRotationOverrideResultSchema = type({})

export type DeleteRotationOverrideResult = typeof DeleteRotationOverrideResultSchema.infer

export const DeleteRotationOverrideRequestSchema = type({
  RotationId: type(SsmContactsArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the rotation that was overridden.'),
  ),
  RotationOverrideId: type(UuidSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the on-call rotation override to delete.',
    ),
  ),
})

export type DeleteRotationOverrideRequest = typeof DeleteRotationOverrideRequestSchema.infer

export const SenderSchema = type('string')
  .and(/^[\\a-zA-Z0-9_@#%*+=:?.\/!\s-]*$/)
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type Sender = typeof SenderSchema.infer

export const SubjectSchema = type('string')
  .and(/^[.\s\S]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type Subject = typeof SubjectSchema.infer

export const ContentSchema = type('string')
  .and(/^[.\s\S]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters'))

export type Content = typeof ContentSchema.infer

export const PublicSubjectSchema = type('string')
  .and(/^[.\s\S]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type PublicSubject = typeof PublicSubjectSchema.infer

export const PublicContentSchema = type('string')
  .and(/^[.\s\S]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters'))

export type PublicContent = typeof PublicContentSchema.infer

export const IncidentIdSchema = type('string')
  .and(/^[\\a-zA-Z0-9_@#%*+=:?.\/!\s-]*$/)
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type IncidentId = typeof IncidentIdSchema.infer

export const DescribeEngagementResultSchema = type({
  ContactArn: type(SsmContactsArnSchema).and(
    type('unknown').describe(
      'The ARN of the escalation plan or contacts involved in the engagement.',
    ),
  ),
  EngagementArn: type(SsmContactsArnSchema).and(
    type('unknown').describe('The ARN of the engagement.'),
  ),
  Sender: type(SenderSchema).and(type('unknown').describe('The user that started the engagement.')),
  Subject: type(SubjectSchema).and(
    type('unknown').describe(
      'The secure subject of the message that was sent to the contact. Use this field for engagements to <code>VOICE</code> and <code>EMAIL</code>.',
    ),
  ),
  Content: type(ContentSchema).and(
    type('unknown').describe(
      'The secure content of the message that was sent to the contact. Use this field for engagements to <code>VOICE</code> and <code>EMAIL</code>.',
    ),
  ),
  'PublicSubject?': type(PublicSubjectSchema).and(
    type('unknown').describe(
      'The insecure subject of the message that was sent to the contact. Use this field for engagements to <code>SMS</code>.',
    ),
  ),
  'PublicContent?': type(PublicContentSchema).and(
    type('unknown').describe(
      'The insecure content of the message that was sent to the contact. Use this field for engagements to <code>SMS</code>.',
    ),
  ),
  'IncidentId?': type(IncidentIdSchema).and(
    type('unknown').describe('The ARN of the incident in which the engagement occurred.'),
  ),
  'StartTime?': type(DateTimeSchema).and(
    type('unknown').describe('The time that the engagement started.'),
  ),
  'StopTime?': type(DateTimeSchema).and(
    type('unknown').describe('The time that the engagement ended.'),
  ),
})

export type DescribeEngagementResult = typeof DescribeEngagementResultSchema.infer

export const DescribeEngagementRequestSchema = type({
  EngagementId: type(SsmContactsArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the engagement you want the details of.',
    ),
  ),
})

export type DescribeEngagementRequest = typeof DescribeEngagementRequestSchema.infer

export const DescribePageResultSchema = type({
  PageArn: type(SsmContactsArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the engagement to a contact channel.',
    ),
  ),
  EngagementArn: type(SsmContactsArnSchema).and(
    type('unknown').describe('The ARN of the engagement that engaged the contact channel.'),
  ),
  ContactArn: type(SsmContactsArnSchema).and(
    type('unknown').describe('The ARN of the contact that was engaged.'),
  ),
  Sender: type(SenderSchema).and(type('unknown').describe('The user that started the engagement.')),
  Subject: type(SubjectSchema).and(
    type('unknown').describe(
      'The secure subject of the message that was sent to the contact. Use this field for engagements to <code>VOICE</code> and <code>EMAIL</code>.',
    ),
  ),
  Content: type(ContentSchema).and(
    type('unknown').describe(
      'The secure content of the message that was sent to the contact. Use this field for engagements to <code>VOICE</code> and <code>EMAIL</code>.',
    ),
  ),
  'PublicSubject?': type(PublicSubjectSchema).and(
    type('unknown').describe(
      'The insecure subject of the message that was sent to the contact. Use this field for engagements to <code>SMS</code>.',
    ),
  ),
  'PublicContent?': type(PublicContentSchema).and(
    type('unknown').describe(
      'The insecure content of the message that was sent to the contact. Use this field for engagements to <code>SMS</code>.',
    ),
  ),
  'IncidentId?': type(IncidentIdSchema).and(
    type('unknown').describe('The ARN of the incident that engaged the contact channel.'),
  ),
  'SentTime?': type(DateTimeSchema).and(
    type('unknown').describe('The time the engagement was sent to the contact channel.'),
  ),
  'ReadTime?': type(DateTimeSchema).and(
    type('unknown').describe('The time that the contact channel acknowledged the engagement.'),
  ),
  'DeliveryTime?': type(DateTimeSchema).and(
    type('unknown').describe('The time that the contact channel received the engagement.'),
  ),
})

export type DescribePageResult = typeof DescribePageResultSchema.infer

export const DescribePageRequestSchema = type({
  PageId: type(SsmContactsArnSchema).and(
    type('unknown').describe('The ID of the engagement to a contact channel.'),
  ),
})

export type DescribePageRequest = typeof DescribePageRequestSchema.infer

export const GetContactResultSchema = type({
  ContactArn: type(SsmContactsArnSchema).and(
    type('unknown').describe('The ARN of the contact or escalation plan.'),
  ),
  Alias: type(ContactAliasSchema).and(
    type('unknown').describe(
      'The alias of the contact or escalation plan. The alias is unique and identifiable.',
    ),
  ),
  'DisplayName?': type(ContactNameSchema).and(
    type('unknown').describe('The full name of the contact or escalation plan.'),
  ),
  Type: type(ContactTypeSchema).and(
    type('unknown').describe(
      'The type of contact, either <code>PERSONAL</code> or <code>ESCALATION</code>.',
    ),
  ),
  Plan: type(PlanSchema).and(
    type('unknown').describe(
      'Details about the specific timing or stages and targets of the escalation plan or engagement plan.',
    ),
  ),
})

export type GetContactResult = typeof GetContactResultSchema.infer

export const GetContactRequestSchema = type({
  ContactId: type(SsmContactsArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the contact or escalation plan.'),
  ),
})

export type GetContactRequest = typeof GetContactRequestSchema.infer

export const ActivationStatusSchema = type("'ACTIVATED' | 'NOT_ACTIVATED'")

export type ActivationStatus = typeof ActivationStatusSchema.infer

export const GetContactChannelResultSchema = type({
  ContactArn: type(SsmContactsArnSchema).and(
    type('unknown').describe('The ARN of the contact that the channel belongs to.'),
  ),
  ContactChannelArn: type(SsmContactsArnSchema).and(
    type('unknown').describe('The ARN of the contact channel.'),
  ),
  Name: type(ChannelNameSchema).and(type('unknown').describe('The name of the contact channel')),
  Type: type(ChannelTypeSchema).and(
    type('unknown').describe(
      'The type of contact channel. The type is <code>SMS</code>, <code>VOICE</code>, or <code>EMAIL</code>.',
    ),
  ),
  DeliveryAddress: type(ContactChannelAddressSchema).and(
    type('unknown').describe(
      'The details that Incident Manager uses when trying to engage the contact channel.',
    ),
  ),
  'ActivationStatus?': type(ActivationStatusSchema).and(
    type('unknown').describe(
      'A Boolean value indicating if the contact channel has been activated or not.',
    ),
  ),
})

export type GetContactChannelResult = typeof GetContactChannelResultSchema.infer

export const GetContactChannelRequestSchema = type({
  ContactChannelId: type(SsmContactsArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the contact channel you want information about.',
    ),
  ),
})

export type GetContactChannelRequest = typeof GetContactChannelRequestSchema.infer

export const PolicySchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 395000 || ctx.mustBe('at most 395000 characters'))

export type Policy = typeof PolicySchema.infer

export const GetContactPolicyResultSchema = type({
  'ContactArn?': type(SsmContactsArnSchema).and(
    type('unknown').describe('The ARN of the contact or escalation plan.'),
  ),
  'Policy?': type(PolicySchema).and(
    type('unknown').describe(
      'Details about the resource policy attached to the contact or escalation plan.',
    ),
  ),
})

export type GetContactPolicyResult = typeof GetContactPolicyResultSchema.infer

export const GetContactPolicyRequestSchema = type({
  ContactArn: type(SsmContactsArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the contact or escalation plan.'),
  ),
})

export type GetContactPolicyRequest = typeof GetContactPolicyRequestSchema.infer

export const GetRotationResultSchema = type({
  RotationArn: type(SsmContactsArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the on-call rotation.'),
  ),
  Name: type(RotationNameSchema).and(type('unknown').describe('The name of the on-call rotation.')),
  ContactIds: type(RotationContactsArnListSchema).and(
    type('unknown').describe(
      'The Amazon Resource Names (ARNs) of the contacts assigned to the on-call rotation team.',
    ),
  ),
  StartTime: type(DateTimeSchema).and(
    type('unknown').describe('The specified start time for the on-call rotation.'),
  ),
  TimeZoneId: type(TimeZoneIdSchema).and(
    type('unknown').describe(
      'The time zone that the rotation’s activity is based on, in Internet Assigned Numbers Authority (IANA) format.',
    ),
  ),
  Recurrence: type(RecurrenceSettingsSchema).and(
    type('unknown').describe(
      'Specifies how long a rotation lasts before restarting at the beginning of the shift order.',
    ),
  ),
})

export type GetRotationResult = typeof GetRotationResultSchema.infer

export const GetRotationRequestSchema = type({
  RotationId: type(SsmContactsArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the on-call rotation to retrieve information about.',
    ),
  ),
})

export type GetRotationRequest = typeof GetRotationRequestSchema.infer

export const GetRotationOverrideResultSchema = type({
  'RotationOverrideId?': type(UuidSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the override to an on-call rotation.',
    ),
  ),
  'RotationArn?': type(SsmContactsArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the on-call rotation that was overridden.',
    ),
  ),
  'NewContactIds?': type(SsmContactsArnListSchema).and(
    type('unknown').describe(
      'The Amazon Resource Names (ARNs) of the contacts assigned to the override of the on-call rotation.',
    ),
  ),
  'StartTime?': type(DateTimeSchema).and(
    type('unknown').describe('The date and time when the override goes into effect.'),
  ),
  'EndTime?': type(DateTimeSchema).and(
    type('unknown').describe('The date and time when the override ends.'),
  ),
  'CreateTime?': type(DateTimeSchema).and(
    type('unknown').describe('The date and time when the override was created.'),
  ),
})

export type GetRotationOverrideResult = typeof GetRotationOverrideResultSchema.infer

export const GetRotationOverrideRequestSchema = type({
  RotationId: type(SsmContactsArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the overridden rotation to retrieve information about.',
    ),
  ),
  RotationOverrideId: type(UuidSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the on-call rotation override to retrieve information about.',
    ),
  ),
})

export type GetRotationOverrideRequest = typeof GetRotationOverrideRequestSchema.infer

export const PaginationTokenSchema = type('string')
  .and(/^[\\\/a-zA-Z0-9_+=\-]*$/)
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type PaginationToken = typeof PaginationTokenSchema.infer

export const ContactChannelSchema = type({
  ContactChannelArn: type(SsmContactsArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the contact channel.'),
  ),
  ContactArn: type(SsmContactsArnSchema).and(
    type('unknown').describe('The ARN of the contact that contains the contact channel.'),
  ),
  Name: type(ChannelNameSchema).and(type('unknown').describe('The name of the contact channel.')),
  'Type?': type(ChannelTypeSchema).and(
    type('unknown').describe(
      '<p>The type of the contact channel. Incident Manager supports three contact methods:</p> <ul> <li> <p>SMS</p> </li> <li> <p>VOICE</p> </li> <li> <p>EMAIL</p> </li> </ul>',
    ),
  ),
  DeliveryAddress: type(ContactChannelAddressSchema).and(
    type('unknown').describe(
      'The details that Incident Manager uses when trying to engage the contact channel.',
    ),
  ),
  ActivationStatus: type(ActivationStatusSchema).and(
    type('unknown').describe(
      "A Boolean value describing if the contact channel has been activated or not. If the contact channel isn't activated, Incident Manager can't engage the contact through it.",
    ),
  ),
}).describe('The method that Incident Manager uses to engage a contact.')

export type ContactChannel = typeof ContactChannelSchema.infer

export const ContactChannelListSchema = type(ContactChannelSchema).array()

export type ContactChannelList = typeof ContactChannelListSchema.infer

export const ListContactChannelsResultSchema = type({
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('The pagination token to continue to the next page of results.'),
  ),
  ContactChannels: type(ContactChannelListSchema).and(
    type('unknown').describe('A list of contact channels related to the specified contact.'),
  ),
})

export type ListContactChannelsResult = typeof ListContactChannelsResultSchema.infer

export const MaxResultsSchema = type('number.integer >= 0 & number.integer <= 1024')

export type MaxResults = typeof MaxResultsSchema.infer

export const ListContactChannelsRequestSchema = type({
  ContactId: type(SsmContactsArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the contact.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('The pagination token to continue to the next page of results.'),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of contact channels per page.'),
  ),
})

export type ListContactChannelsRequest = typeof ListContactChannelsRequestSchema.infer

export const ContactSchema = type({
  ContactArn: type(SsmContactsArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the contact or escalation plan.'),
  ),
  Alias: type(ContactAliasSchema).and(
    type('unknown').describe(
      'The unique and identifiable alias of the contact or escalation plan.',
    ),
  ),
  'DisplayName?': type(ContactNameSchema).and(
    type('unknown').describe('The full name of the contact or escalation plan.'),
  ),
  Type: type(ContactTypeSchema).and(
    type('unknown').describe(
      'Refers to the type of contact. A single contact is type <code>PERSONAL</code> and an escalation plan is type <code>ESCALATION</code>.',
    ),
  ),
}).describe(
  'A personal contact or escalation plan that Incident Manager engages during an incident.',
)

export type Contact = typeof ContactSchema.infer

export const ContactsListSchema = type(ContactSchema).array()

export type ContactsList = typeof ContactsListSchema.infer

export const ListContactsResultSchema = type({
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('The pagination token to continue to the next page of results.'),
  ),
  'Contacts?': type(ContactsListSchema).and(
    type('unknown').describe(
      'A list of the contacts and escalation plans in your Incident Manager account.',
    ),
  ),
})

export type ListContactsResult = typeof ListContactsResultSchema.infer

export const ListContactsRequestSchema = type({
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('The pagination token to continue to the next page of results.'),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of contacts and escalation plans per page of results.',
    ),
  ),
  'AliasPrefix?': type(ContactAliasSchema).and(
    type('unknown').describe(
      "Used to list only contacts who's aliases start with the specified prefix.",
    ),
  ),
  'Type?': type(ContactTypeSchema).and(
    type('unknown').describe(
      'The type of contact. A contact is type <code>PERSONAL</code> and an escalation plan is type <code>ESCALATION</code>.',
    ),
  ),
})

export type ListContactsRequest = typeof ListContactsRequestSchema.infer

export const EngagementSchema = type({
  EngagementArn: type(SsmContactsArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the engagement.'),
  ),
  ContactArn: type(SsmContactsArnSchema).and(
    type('unknown').describe(
      'The ARN of the escalation plan or contact that Incident Manager is engaging.',
    ),
  ),
  Sender: type(SenderSchema).and(type('unknown').describe('The user that started the engagement.')),
  'IncidentId?': type(IncidentIdSchema).and(
    type('unknown').describe("The ARN of the incident that's engaging the contact."),
  ),
  'StartTime?': type(DateTimeSchema).and(
    type('unknown').describe('The time that the engagement began.'),
  ),
  'StopTime?': type(DateTimeSchema).and(
    type('unknown').describe('The time that the engagement ended.'),
  ),
}).describe(
  'Incident Manager reaching out to a contact or escalation plan to engage contact during an incident.',
)

export type Engagement = typeof EngagementSchema.infer

export const EngagementsListSchema = type(EngagementSchema).array()

export type EngagementsList = typeof EngagementsListSchema.infer

export const ListEngagementsResultSchema = type({
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('The pagination token to continue to the next page of results.'),
  ),
  Engagements: type(EngagementsListSchema).and(
    type('unknown').describe(
      'A list of each engagement that occurred during the specified time range of an incident.',
    ),
  ),
})

export type ListEngagementsResult = typeof ListEngagementsResultSchema.infer

export const TimeRangeSchema = type({
  'StartTime?': type(DateTimeSchema).and(type('unknown').describe('The start of the time range.')),
  'EndTime?': type(DateTimeSchema).and(type('unknown').describe('The end of the time range.')),
}).describe('A range of between two set times')

export type TimeRange = typeof TimeRangeSchema.infer

export const ListEngagementsRequestSchema = type({
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('The pagination token to continue to the next page of results.'),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of engagements per page of results.'),
  ),
  'IncidentId?': type(IncidentIdSchema).and(
    type('unknown').describe(
      "The Amazon Resource Name (ARN) of the incident you're listing engagements for.",
    ),
  ),
  'TimeRangeValue?': type(TimeRangeSchema).and(
    type('unknown').describe('The time range to lists engagements for an incident.'),
  ),
})

export type ListEngagementsRequest = typeof ListEngagementsRequestSchema.infer

export const ReceiptTypeSchema = type("'DELIVERED' | 'ERROR' | 'READ' | 'SENT' | 'STOP'")

export type ReceiptType = typeof ReceiptTypeSchema.infer

export const ReceiptSchema = type({
  'ContactChannelArn?': type(SsmContactsArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the contact channel Incident Manager engaged.',
    ),
  ),
  ReceiptType: type(ReceiptTypeSchema).and(
    type('unknown').describe(
      'The type follows the engagement cycle, <code>SENT</code>, <code>DELIVERED</code>, and <code>READ</code>.',
    ),
  ),
  'ReceiptInfo?': type(ReceiptInfoSchema).and(
    type('unknown').describe('Information provided during the page acknowledgement.'),
  ),
  ReceiptTime: type(DateTimeSchema).and(
    type('unknown').describe(
      'The time receipt was <code>SENT</code>, <code>DELIVERED</code>, or <code>READ</code>.',
    ),
  ),
}).describe('Records events during an engagement.')

export type Receipt = typeof ReceiptSchema.infer

export const ReceiptsListSchema = type(ReceiptSchema).array()

export type ReceiptsList = typeof ReceiptsListSchema.infer

export const ListPageReceiptsResultSchema = type({
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('The pagination token to continue to the next page of results.'),
  ),
  'Receipts?': type(ReceiptsListSchema).and(
    type('unknown').describe('A list of each acknowledgement.'),
  ),
})

export type ListPageReceiptsResult = typeof ListPageReceiptsResultSchema.infer

export const ListPageReceiptsRequestSchema = type({
  PageId: type(SsmContactsArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the engagement to a specific contact channel.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('The pagination token to continue to the next page of results.'),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of acknowledgements per page of results.'),
  ),
})

export type ListPageReceiptsRequest = typeof ListPageReceiptsRequestSchema.infer

export const StageIndexSchema = type('number.integer >= 0 & number.integer <= 100')

export type StageIndex = typeof StageIndexSchema.infer

export const ResolutionContactSchema = type({
  ContactArn: type(SsmContactsArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of a contact in the engagement resolution process. ',
    ),
  ),
  Type: type(ContactTypeSchema).and(
    type('unknown').describe('The type of contact for a resolution step.'),
  ),
  'StageIndex?': type(StageIndexSchema).and(
    type('unknown').describe('The stage in the escalation plan that resolves to this contact.'),
  ),
}).describe(
  '<p>Information about the engagement resolution steps. The resolution starts from the first contact, which can be an escalation plan, then resolves to an on-call rotation, and finally to a personal contact.</p> <p>The <code>ResolutionContact</code> structure describes the information for each node or step in that process. It contains information about different contact types, such as the escalation, rotation, and personal contacts.</p>',
)

export type ResolutionContact = typeof ResolutionContactSchema.infer

export const ResolutionListSchema = type(ResolutionContactSchema).array()

export type ResolutionList = typeof ResolutionListSchema.infer

export const ListPageResolutionsResultSchema = type({
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. Use this token to get the next set of results.',
    ),
  ),
  PageResolutions: type(ResolutionListSchema).and(
    type('unknown').describe('Information about the resolution for an engagement.'),
  ),
})

export type ListPageResolutionsResult = typeof ListPageResolutionsResultSchema.infer

export const ListPageResolutionsRequestSchema = type({
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'A token to start the list. Use this token to get the next set of results.',
    ),
  ),
  PageId: type(SsmContactsArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the contact engaged for the incident.',
    ),
  ),
})

export type ListPageResolutionsRequest = typeof ListPageResolutionsRequestSchema.infer

export const PageSchema = type({
  PageArn: type(SsmContactsArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the page to the contact channel.'),
  ),
  EngagementArn: type(SsmContactsArnSchema).and(
    type('unknown').describe('The ARN of the engagement that this page is part of.'),
  ),
  ContactArn: type(SsmContactsArnSchema).and(
    type('unknown').describe('The ARN of the contact that Incident Manager is engaging.'),
  ),
  Sender: type(SenderSchema).and(type('unknown').describe('The user that started the engagement.')),
  'IncidentId?': type(IncidentIdSchema).and(
    type('unknown').describe("The ARN of the incident that's engaging the contact channel."),
  ),
  'SentTime?': type(DateTimeSchema).and(
    type('unknown').describe('The time that Incident Manager engaged the contact channel.'),
  ),
  'DeliveryTime?': type(DateTimeSchema).and(
    type('unknown').describe('The time the message was delivered to the contact channel.'),
  ),
  'ReadTime?': type(DateTimeSchema).and(
    type('unknown').describe('The time that the contact channel acknowledged engagement.'),
  ),
}).describe("Incident Manager engaging a contact's contact channel.")

export type Page = typeof PageSchema.infer

export const PagesListSchema = type(PageSchema).array()

export type PagesList = typeof PagesListSchema.infer

export const ListPagesByContactResultSchema = type({
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('The pagination token to continue to the next page of results.'),
  ),
  Pages: type(PagesListSchema).and(
    type('unknown').describe("The list of engagements to a contact's contact channel."),
  ),
})

export type ListPagesByContactResult = typeof ListPagesByContactResultSchema.infer

export const ListPagesByContactRequestSchema = type({
  ContactId: type(SsmContactsArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the contact you are retrieving engagements for.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('The pagination token to continue to the next page of results.'),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of engagements to contact channels to list per page of results. ',
    ),
  ),
})

export type ListPagesByContactRequest = typeof ListPagesByContactRequestSchema.infer

export const ListPagesByEngagementResultSchema = type({
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('The pagination token to continue to the next page of results.'),
  ),
  Pages: type(PagesListSchema).and(
    type('unknown').describe('The list of engagements to contact channels.'),
  ),
})

export type ListPagesByEngagementResult = typeof ListPagesByEngagementResultSchema.infer

export const ListPagesByEngagementRequestSchema = type({
  EngagementId: type(SsmContactsArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the engagement.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('The pagination token to continue to the next page of results.'),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of engagements to contact channels to list per page of results.',
    ),
  ),
})

export type ListPagesByEngagementRequest = typeof ListPagesByEngagementRequestSchema.infer

export const ShiftTypeSchema = type("'REGULAR' | 'OVERRIDDEN'")

export type ShiftType = typeof ShiftTypeSchema.infer

export const ShiftDetailsSchema = type({
  OverriddenContactIds: type(SsmContactsArnListSchema).and(
    type('unknown').describe(
      'The Amazon Resources Names (ARNs) of the contacts who were replaced in a shift when an override was created. If the override is deleted, these contacts are restored to the shift.',
    ),
  ),
}).describe('Information about overrides to an on-call rotation shift.')

export type ShiftDetails = typeof ShiftDetailsSchema.infer

export const RotationShiftSchema = type({
  'ContactIds?': type(SsmContactsArnListSchema).and(
    type('unknown').describe(
      'The Amazon Resource Names (ARNs) of the contacts who are part of the shift rotation. ',
    ),
  ),
  StartTime: type(DateTimeSchema).and(
    type('unknown').describe('The time a shift rotation begins.'),
  ),
  EndTime: type(DateTimeSchema).and(type('unknown').describe('The time a shift rotation ends.')),
  'Type?': type(ShiftTypeSchema).and(type('unknown').describe('The type of shift rotation.')),
  'ShiftDetails?': type(ShiftDetailsSchema).and(
    type('unknown').describe('Additional information about an on-call rotation shift.'),
  ),
}).describe('Information about a shift that belongs to an on-call rotation.')

export type RotationShift = typeof RotationShiftSchema.infer

export const RotationShiftsSchema = type(RotationShiftSchema).array()

export type RotationShifts = typeof RotationShiftsSchema.infer

export const ListPreviewRotationShiftsResultSchema = type({
  'RotationShifts?': type(RotationShiftsSchema).and(
    type('unknown').describe(
      'Details about a rotation shift, including times, types, and contacts.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. This token is used to get the next set of results.',
    ),
  ),
})

export type ListPreviewRotationShiftsResult = typeof ListPreviewRotationShiftsResultSchema.infer

export const MemberSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type Member = typeof MemberSchema.infer

export const RotationPreviewMemberListSchema = type(type(MemberSchema).array()).and(
  type('1 <= unknown[] <= 30'),
)

export type RotationPreviewMemberList = typeof RotationPreviewMemberListSchema.infer

export const RotationOverridePreviewMemberListSchema = type(type(MemberSchema).array()).and(
  type('0 <= unknown[] <= 30'),
)

export type RotationOverridePreviewMemberList = typeof RotationOverridePreviewMemberListSchema.infer

export const PreviewOverrideSchema = type({
  'NewMembers?': type(RotationOverridePreviewMemberListSchema).and(
    type('unknown').describe('Information about contacts to add to an on-call rotation override.'),
  ),
  'StartTime?': type(DateTimeSchema).and(
    type('unknown').describe('Information about the time a rotation override would begin.'),
  ),
  'EndTime?': type(DateTimeSchema).and(
    type('unknown').describe('Information about the time a rotation override would end.'),
  ),
}).describe('Information about contacts and times that an on-call override replaces.')

export type PreviewOverride = typeof PreviewOverrideSchema.infer

export const OverrideListSchema = type(PreviewOverrideSchema).array()

export type OverrideList = typeof OverrideListSchema.infer

export const ListPreviewRotationShiftsRequestSchema = type({
  'RotationStartTime?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The date and time a rotation would begin. The first shift is calculated from this date and time.',
    ),
  ),
  'StartTime?': type(DateTimeSchema).and(
    type('unknown').describe(
      'Used to filter the range of calculated shifts before sending the response back to the user. ',
    ),
  ),
  EndTime: type(DateTimeSchema).and(
    type('unknown').describe('The date and time a rotation shift would end.'),
  ),
  Members: type(RotationPreviewMemberListSchema).and(
    type('unknown').describe('The contacts that would be assigned to a rotation.'),
  ),
  TimeZoneId: type(TimeZoneIdSchema).and(
    type('unknown').describe(
      'The time zone the rotation’s activity would be based on, in Internet Assigned Numbers Authority (IANA) format. For example: "America/Los_Angeles", "UTC", or "Asia/Seoul". ',
    ),
  ),
  Recurrence: type(RecurrenceSettingsSchema).and(
    type('unknown').describe(
      'Information about how long a rotation would last before restarting at the beginning of the shift order.',
    ),
  ),
  'Overrides?': type(OverrideListSchema).and(
    type('unknown').describe(
      'Information about changes that would be made in a rotation override.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'A token to start the list. This token is used to get the next set of results.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return for this call. The call also returns a token that can be specified in a subsequent call to get the next set of results.',
    ),
  ),
})

export type ListPreviewRotationShiftsRequest = typeof ListPreviewRotationShiftsRequestSchema.infer

export const RotationOverrideSchema = type({
  RotationOverrideId: type(UuidSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the override to an on-call rotation.',
    ),
  ),
  NewContactIds: type(SsmContactsArnListSchema).and(
    type('unknown').describe(
      'The Amazon Resource Names (ARNs) of the contacts assigned to the override of the on-call rotation.',
    ),
  ),
  StartTime: type(DateTimeSchema).and(
    type('unknown').describe('The time a rotation override begins.'),
  ),
  EndTime: type(DateTimeSchema).and(type('unknown').describe('The time a rotation override ends.')),
  CreateTime: type(DateTimeSchema).and(
    type('unknown').describe('The time a rotation override was created.'),
  ),
}).describe('Information about an override specified for an on-call rotation.')

export type RotationOverride = typeof RotationOverrideSchema.infer

export const RotationOverridesSchema = type(RotationOverrideSchema).array()

export type RotationOverrides = typeof RotationOverridesSchema.infer

export const ListRotationOverridesResultSchema = type({
  'RotationOverrides?': type(RotationOverridesSchema).and(
    type('unknown').describe('A list of rotation overrides in the specified time range.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. Use this token to get the next set of results.',
    ),
  ),
})

export type ListRotationOverridesResult = typeof ListRotationOverridesResultSchema.infer

export const ListRotationOverridesRequestSchema = type({
  RotationId: type(SsmContactsArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the rotation to retrieve information about.',
    ),
  ),
  StartTime: type(DateTimeSchema).and(
    type('unknown').describe(
      'The date and time for the beginning of a time range for listing overrides.',
    ),
  ),
  EndTime: type(DateTimeSchema).and(
    type('unknown').describe(
      'The date and time for the end of a time range for listing overrides.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'A token to start the list. Use this token to get the next set of results.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
    ),
  ),
})

export type ListRotationOverridesRequest = typeof ListRotationOverridesRequestSchema.infer

export const ListRotationShiftsResultSchema = type({
  'RotationShifts?': type(RotationShiftsSchema).and(
    type('unknown').describe('Information about shifts that meet the filter criteria.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. Use this token to get the next set of results.',
    ),
  ),
})

export type ListRotationShiftsResult = typeof ListRotationShiftsResultSchema.infer

export const ListRotationShiftsRequestSchema = type({
  RotationId: type(SsmContactsArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the rotation to retrieve shift information about. ',
    ),
  ),
  'StartTime?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The date and time for the beginning of the time range to list shifts for.',
    ),
  ),
  EndTime: type(DateTimeSchema).and(
    type('unknown').describe('The date and time for the end of the time range to list shifts for.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'A token to start the list. Use this token to get the next set of results.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
    ),
  ),
})

export type ListRotationShiftsRequest = typeof ListRotationShiftsRequestSchema.infer

export const RotationSchema = type({
  RotationArn: type(SsmContactsArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the rotation.'),
  ),
  Name: type(RotationNameSchema).and(type('unknown').describe('The name of the rotation.')),
  'ContactIds?': type(SsmContactsArnListSchema).and(
    type('unknown').describe(
      'The Amazon Resource Names (ARNs) of the contacts assigned to the rotation team.',
    ),
  ),
  'StartTime?': type(DateTimeSchema).and(
    type('unknown').describe('The date and time the rotation becomes active.'),
  ),
  'TimeZoneId?': type(TimeZoneIdSchema).and(
    type('unknown').describe(
      'The time zone the rotation’s activity is based on, in Internet Assigned Numbers Authority (IANA) format. For example: "America/Los_Angeles", "UTC", or "Asia/Seoul". ',
    ),
  ),
  'Recurrence?': type(RecurrenceSettingsSchema).and(
    type('unknown').describe(
      'Information about when an on-call rotation is in effect and how long the rotation period lasts.',
    ),
  ),
}).describe('Information about a rotation in an on-call schedule.')

export type Rotation = typeof RotationSchema.infer

export const RotationsSchema = type(RotationSchema).array()

export type Rotations = typeof RotationsSchema.infer

export const ListRotationsResultSchema = type({
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. Use this token to get the next set of results.',
    ),
  ),
  Rotations: type(RotationsSchema).and(
    type('unknown').describe('Information about rotations that meet the filter criteria.'),
  ),
})

export type ListRotationsResult = typeof ListRotationsResultSchema.infer

export const ListRotationsRequestSchema = type({
  'RotationNamePrefix?': type(RotationNameSchema).and(
    type('unknown').describe(
      'A filter to include rotations in list results based on their common prefix. For example, entering prod returns a list of all rotation names that begin with <code>prod</code>, such as <code>production</code> and <code>prod-1</code>.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'A token to start the list. Use this token to get the next set of results.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
    ),
  ),
})

export type ListRotationsRequest = typeof ListRotationsRequestSchema.infer

export const ListTagsForResourceResultSchema = type({
  'Tags?': type(TagsListSchema).and(
    type('unknown').describe('The tags related to the contact or escalation plan.'),
  ),
})

export type ListTagsForResourceResult = typeof ListTagsForResourceResultSchema.infer

export const AmazonResourceNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters'))

export type AmazonResourceName = typeof AmazonResourceNameSchema.infer

export const ListTagsForResourceRequestSchema = type({
  ResourceARN: type(AmazonResourceNameSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the contact or escalation plan.'),
  ),
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const PutContactPolicyResultSchema = type({})

export type PutContactPolicyResult = typeof PutContactPolicyResultSchema.infer

export const PutContactPolicyRequestSchema = type({
  ContactArn: type(SsmContactsArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the contact or escalation plan.'),
  ),
  Policy: type(PolicySchema).and(type('unknown').describe('Details of the resource policy.')),
})

export type PutContactPolicyRequest = typeof PutContactPolicyRequestSchema.infer

export const SendActivationCodeResultSchema = type({})

export type SendActivationCodeResult = typeof SendActivationCodeResultSchema.infer

export const SendActivationCodeRequestSchema = type({
  ContactChannelId: type(SsmContactsArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the contact channel.'),
  ),
})

export type SendActivationCodeRequest = typeof SendActivationCodeRequestSchema.infer

export const StartEngagementResultSchema = type({
  EngagementArn: type(SsmContactsArnSchema).and(
    type('unknown').describe('The ARN of the engagement.'),
  ),
})

export type StartEngagementResult = typeof StartEngagementResultSchema.infer

export const StartEngagementRequestSchema = type({
  ContactId: type(SsmContactsArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the contact being engaged.'),
  ),
  Sender: type(SenderSchema).and(type('unknown').describe('The user that started the engagement.')),
  Subject: type(SubjectSchema).and(
    type('unknown').describe(
      'The secure subject of the message that was sent to the contact. Use this field for engagements to <code>VOICE</code> or <code>EMAIL</code>.',
    ),
  ),
  Content: type(ContentSchema).and(
    type('unknown').describe(
      'The secure content of the message that was sent to the contact. Use this field for engagements to <code>VOICE</code> or <code>EMAIL</code>.',
    ),
  ),
  'PublicSubject?': type(PublicSubjectSchema).and(
    type('unknown').describe(
      'The insecure subject of the message that was sent to the contact. Use this field for engagements to <code>SMS</code>.',
    ),
  ),
  'PublicContent?': type(PublicContentSchema).and(
    type('unknown').describe(
      'The insecure content of the message that was sent to the contact. Use this field for engagements to <code>SMS</code>.',
    ),
  ),
  'IncidentId?': type(IncidentIdSchema).and(
    type('unknown').describe('The ARN of the incident that the engagement is part of.'),
  ),
  'IdempotencyToken?': type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      'A token ensuring that the operation is called only once with the specified details.',
    ),
  ),
})

export type StartEngagementRequest = typeof StartEngagementRequestSchema.infer

export const StopEngagementResultSchema = type({})

export type StopEngagementResult = typeof StopEngagementResultSchema.infer

export const StopReasonSchema = type('string')
  .and(/^[.\s\S]*$/)
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type StopReason = typeof StopReasonSchema.infer

export const StopEngagementRequestSchema = type({
  EngagementId: type(SsmContactsArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the engagement.'),
  ),
  'Reason?': type(StopReasonSchema).and(
    type('unknown').describe("The reason that you're stopping the engagement."),
  ),
})

export type StopEngagementRequest = typeof StopEngagementRequestSchema.infer

export const TagResourceResultSchema = type({})

export type TagResourceResult = typeof TagResourceResultSchema.infer

export const TagResourceRequestSchema = type({
  ResourceARN: type(AmazonResourceNameSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the contact or escalation plan.'),
  ),
  Tags: type(TagsListSchema).and(
    type('unknown').describe(
      'A list of tags that you are adding to the contact or escalation plan.',
    ),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceResultSchema = type({})

export type UntagResourceResult = typeof UntagResourceResultSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('0 <= unknown[] <= 50'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const UntagResourceRequestSchema = type({
  ResourceARN: type(AmazonResourceNameSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the contact or escalation plan.'),
  ),
  TagKeys: type(TagKeyListSchema).and(
    type('unknown').describe('The key of the tag that you want to remove.'),
  ),
})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateContactResultSchema = type({})

export type UpdateContactResult = typeof UpdateContactResultSchema.infer

export const UpdateContactRequestSchema = type({
  ContactId: type(SsmContactsArnSchema).and(
    type('unknown').describe(
      "The Amazon Resource Name (ARN) of the contact or escalation plan you're updating.",
    ),
  ),
  'DisplayName?': type(ContactNameSchema).and(
    type('unknown').describe('The full name of the contact or escalation plan.'),
  ),
  'Plan?': type(PlanSchema).and(
    type('unknown').describe(
      'A list of stages. A contact has an engagement plan with stages for specified contact channels. An escalation plan uses these stages to contact specified contacts.',
    ),
  ),
})

export type UpdateContactRequest = typeof UpdateContactRequestSchema.infer

export const UpdateContactChannelResultSchema = type({})

export type UpdateContactChannelResult = typeof UpdateContactChannelResultSchema.infer

export const UpdateContactChannelRequestSchema = type({
  ContactChannelId: type(SsmContactsArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the contact channel you want to update.',
    ),
  ),
  'Name?': type(ChannelNameSchema).and(
    type('unknown').describe('The name of the contact channel.'),
  ),
  'DeliveryAddress?': type(ContactChannelAddressSchema).and(
    type('unknown').describe(
      'The details that Incident Manager uses when trying to engage the contact channel.',
    ),
  ),
})

export type UpdateContactChannelRequest = typeof UpdateContactChannelRequestSchema.infer

export const UpdateRotationResultSchema = type({})

export type UpdateRotationResult = typeof UpdateRotationResultSchema.infer

export const UpdateRotationRequestSchema = type({
  RotationId: type(SsmContactsArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the rotation to update.'),
  ),
  'ContactIds?': type(RotationContactsArnListSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Names (ARNs) of the contacts to include in the updated rotation. </p> <p>The order in which you list the contacts is their shift order in the rotation schedule.</p>',
    ),
  ),
  'StartTime?': type(DateTimeSchema).and(
    type('unknown').describe('The date and time the rotation goes into effect.'),
  ),
  'TimeZoneId?': type(TimeZoneIdSchema).and(
    type('unknown').describe(
      '<p>The time zone to base the updated rotation’s activity on, in Internet Assigned Numbers Authority (IANA) format. For example: "America/Los_Angeles", "UTC", or "Asia/Seoul". For more information, see the <a href="https://www.iana.org/time-zones">Time Zone Database</a> on the IANA website.</p> <note> <p>Designators for time zones that don’t support Daylight Savings Time Rules, such as Pacific Standard Time (PST) and Pacific Daylight Time (PDT), aren\'t supported.</p> </note>',
    ),
  ),
  Recurrence: type(RecurrenceSettingsSchema).and(
    type('unknown').describe(
      'Information about how long the updated rotation lasts before restarting at the beginning of the shift order.',
    ),
  ),
})

export type UpdateRotationRequest = typeof UpdateRotationRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetSSMContactsAcceptPageHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SSMContacts.AcceptPage'",
    })['~standard'],
  },
  json: { '~standard': AcceptPageRequestSchema['~standard'] },
  response: { '~standard': AcceptPageResultSchema['~standard'] },
})

export const postXAmzTargetSSMContactsActivateContactChannelHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SSMContacts.ActivateContactChannel'",
    })['~standard'],
  },
  json: { '~standard': ActivateContactChannelRequestSchema['~standard'] },
  response: { '~standard': ActivateContactChannelResultSchema['~standard'] },
})

export const postXAmzTargetSSMContactsCreateContactHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SSMContacts.CreateContact'",
    })['~standard'],
  },
  json: { '~standard': CreateContactRequestSchema['~standard'] },
  response: { '~standard': CreateContactResultSchema['~standard'] },
})

export const postXAmzTargetSSMContactsCreateContactChannelHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SSMContacts.CreateContactChannel'",
    })['~standard'],
  },
  json: { '~standard': CreateContactChannelRequestSchema['~standard'] },
  response: { '~standard': CreateContactChannelResultSchema['~standard'] },
})

export const postXAmzTargetSSMContactsCreateRotationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SSMContacts.CreateRotation'",
    })['~standard'],
  },
  json: { '~standard': CreateRotationRequestSchema['~standard'] },
  response: { '~standard': CreateRotationResultSchema['~standard'] },
})

export const postXAmzTargetSSMContactsCreateRotationOverrideHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SSMContacts.CreateRotationOverride'",
    })['~standard'],
  },
  json: { '~standard': CreateRotationOverrideRequestSchema['~standard'] },
  response: { '~standard': CreateRotationOverrideResultSchema['~standard'] },
})

export const postXAmzTargetSSMContactsDeactivateContactChannelHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SSMContacts.DeactivateContactChannel'",
    })['~standard'],
  },
  json: { '~standard': DeactivateContactChannelRequestSchema['~standard'] },
  response: { '~standard': DeactivateContactChannelResultSchema['~standard'] },
})

export const postXAmzTargetSSMContactsDeleteContactHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SSMContacts.DeleteContact'",
    })['~standard'],
  },
  json: { '~standard': DeleteContactRequestSchema['~standard'] },
  response: { '~standard': DeleteContactResultSchema['~standard'] },
})

export const postXAmzTargetSSMContactsDeleteContactChannelHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SSMContacts.DeleteContactChannel'",
    })['~standard'],
  },
  json: { '~standard': DeleteContactChannelRequestSchema['~standard'] },
  response: { '~standard': DeleteContactChannelResultSchema['~standard'] },
})

export const postXAmzTargetSSMContactsDeleteRotationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SSMContacts.DeleteRotation'",
    })['~standard'],
  },
  json: { '~standard': DeleteRotationRequestSchema['~standard'] },
  response: { '~standard': DeleteRotationResultSchema['~standard'] },
})

export const postXAmzTargetSSMContactsDeleteRotationOverrideHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SSMContacts.DeleteRotationOverride'",
    })['~standard'],
  },
  json: { '~standard': DeleteRotationOverrideRequestSchema['~standard'] },
  response: { '~standard': DeleteRotationOverrideResultSchema['~standard'] },
})

export const postXAmzTargetSSMContactsDescribeEngagementHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SSMContacts.DescribeEngagement'",
    })['~standard'],
  },
  json: { '~standard': DescribeEngagementRequestSchema['~standard'] },
  response: { '~standard': DescribeEngagementResultSchema['~standard'] },
})

export const postXAmzTargetSSMContactsDescribePageHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SSMContacts.DescribePage'",
    })['~standard'],
  },
  json: { '~standard': DescribePageRequestSchema['~standard'] },
  response: { '~standard': DescribePageResultSchema['~standard'] },
})

export const postXAmzTargetSSMContactsGetContactHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SSMContacts.GetContact'",
    })['~standard'],
  },
  json: { '~standard': GetContactRequestSchema['~standard'] },
  response: { '~standard': GetContactResultSchema['~standard'] },
})

export const postXAmzTargetSSMContactsGetContactChannelHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SSMContacts.GetContactChannel'",
    })['~standard'],
  },
  json: { '~standard': GetContactChannelRequestSchema['~standard'] },
  response: { '~standard': GetContactChannelResultSchema['~standard'] },
})

export const postXAmzTargetSSMContactsGetContactPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SSMContacts.GetContactPolicy'",
    })['~standard'],
  },
  json: { '~standard': GetContactPolicyRequestSchema['~standard'] },
  response: { '~standard': GetContactPolicyResultSchema['~standard'] },
})

export const postXAmzTargetSSMContactsGetRotationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SSMContacts.GetRotation'",
    })['~standard'],
  },
  json: { '~standard': GetRotationRequestSchema['~standard'] },
  response: { '~standard': GetRotationResultSchema['~standard'] },
})

export const postXAmzTargetSSMContactsGetRotationOverrideHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SSMContacts.GetRotationOverride'",
    })['~standard'],
  },
  json: { '~standard': GetRotationOverrideRequestSchema['~standard'] },
  response: { '~standard': GetRotationOverrideResultSchema['~standard'] },
})

export const postXAmzTargetSSMContactsListContactChannelsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SSMContacts.ListContactChannels'",
    })['~standard'],
  },
  json: { '~standard': ListContactChannelsRequestSchema['~standard'] },
  response: { '~standard': ListContactChannelsResultSchema['~standard'] },
})

export const postXAmzTargetSSMContactsListContactsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SSMContacts.ListContacts'",
    })['~standard'],
  },
  json: { '~standard': ListContactsRequestSchema['~standard'] },
  response: { '~standard': ListContactsResultSchema['~standard'] },
})

export const postXAmzTargetSSMContactsListEngagementsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SSMContacts.ListEngagements'",
    })['~standard'],
  },
  json: { '~standard': ListEngagementsRequestSchema['~standard'] },
  response: { '~standard': ListEngagementsResultSchema['~standard'] },
})

export const postXAmzTargetSSMContactsListPageReceiptsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SSMContacts.ListPageReceipts'",
    })['~standard'],
  },
  json: { '~standard': ListPageReceiptsRequestSchema['~standard'] },
  response: { '~standard': ListPageReceiptsResultSchema['~standard'] },
})

export const postXAmzTargetSSMContactsListPageResolutionsHandler = defineHandler({
  query: { '~standard': type({ 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SSMContacts.ListPageResolutions'",
    })['~standard'],
  },
  json: { '~standard': ListPageResolutionsRequestSchema['~standard'] },
  response: { '~standard': ListPageResolutionsResultSchema['~standard'] },
})

export const postXAmzTargetSSMContactsListPagesByContactHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SSMContacts.ListPagesByContact'",
    })['~standard'],
  },
  json: { '~standard': ListPagesByContactRequestSchema['~standard'] },
  response: { '~standard': ListPagesByContactResultSchema['~standard'] },
})

export const postXAmzTargetSSMContactsListPagesByEngagementHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SSMContacts.ListPagesByEngagement'",
    })['~standard'],
  },
  json: { '~standard': ListPagesByEngagementRequestSchema['~standard'] },
  response: { '~standard': ListPagesByEngagementResultSchema['~standard'] },
})

export const postXAmzTargetSSMContactsListPreviewRotationShiftsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SSMContacts.ListPreviewRotationShifts'",
    })['~standard'],
  },
  json: { '~standard': ListPreviewRotationShiftsRequestSchema['~standard'] },
  response: { '~standard': ListPreviewRotationShiftsResultSchema['~standard'] },
})

export const postXAmzTargetSSMContactsListRotationOverridesHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SSMContacts.ListRotationOverrides'",
    })['~standard'],
  },
  json: { '~standard': ListRotationOverridesRequestSchema['~standard'] },
  response: { '~standard': ListRotationOverridesResultSchema['~standard'] },
})

export const postXAmzTargetSSMContactsListRotationShiftsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SSMContacts.ListRotationShifts'",
    })['~standard'],
  },
  json: { '~standard': ListRotationShiftsRequestSchema['~standard'] },
  response: { '~standard': ListRotationShiftsResultSchema['~standard'] },
})

export const postXAmzTargetSSMContactsListRotationsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SSMContacts.ListRotations'",
    })['~standard'],
  },
  json: { '~standard': ListRotationsRequestSchema['~standard'] },
  response: { '~standard': ListRotationsResultSchema['~standard'] },
})

export const postXAmzTargetSSMContactsListTagsForResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SSMContacts.ListTagsForResource'",
    })['~standard'],
  },
  json: { '~standard': ListTagsForResourceRequestSchema['~standard'] },
  response: { '~standard': ListTagsForResourceResultSchema['~standard'] },
})

export const postXAmzTargetSSMContactsPutContactPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SSMContacts.PutContactPolicy'",
    })['~standard'],
  },
  json: { '~standard': PutContactPolicyRequestSchema['~standard'] },
  response: { '~standard': PutContactPolicyResultSchema['~standard'] },
})

export const postXAmzTargetSSMContactsSendActivationCodeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SSMContacts.SendActivationCode'",
    })['~standard'],
  },
  json: { '~standard': SendActivationCodeRequestSchema['~standard'] },
  response: { '~standard': SendActivationCodeResultSchema['~standard'] },
})

export const postXAmzTargetSSMContactsStartEngagementHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SSMContacts.StartEngagement'",
    })['~standard'],
  },
  json: { '~standard': StartEngagementRequestSchema['~standard'] },
  response: { '~standard': StartEngagementResultSchema['~standard'] },
})

export const postXAmzTargetSSMContactsStopEngagementHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SSMContacts.StopEngagement'",
    })['~standard'],
  },
  json: { '~standard': StopEngagementRequestSchema['~standard'] },
  response: { '~standard': StopEngagementResultSchema['~standard'] },
})

export const postXAmzTargetSSMContactsTagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SSMContacts.TagResource'",
    })['~standard'],
  },
  json: { '~standard': TagResourceRequestSchema['~standard'] },
  response: { '~standard': TagResourceResultSchema['~standard'] },
})

export const postXAmzTargetSSMContactsUntagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SSMContacts.UntagResource'",
    })['~standard'],
  },
  json: { '~standard': UntagResourceRequestSchema['~standard'] },
  response: { '~standard': UntagResourceResultSchema['~standard'] },
})

export const postXAmzTargetSSMContactsUpdateContactHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SSMContacts.UpdateContact'",
    })['~standard'],
  },
  json: { '~standard': UpdateContactRequestSchema['~standard'] },
  response: { '~standard': UpdateContactResultSchema['~standard'] },
})

export const postXAmzTargetSSMContactsUpdateContactChannelHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SSMContacts.UpdateContactChannel'",
    })['~standard'],
  },
  json: { '~standard': UpdateContactChannelRequestSchema['~standard'] },
  response: { '~standard': UpdateContactChannelResultSchema['~standard'] },
})

export const postXAmzTargetSSMContactsUpdateRotationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SSMContacts.UpdateRotation'",
    })['~standard'],
  },
  json: { '~standard': UpdateRotationRequestSchema['~standard'] },
  response: { '~standard': UpdateRotationResultSchema['~standard'] },
})
