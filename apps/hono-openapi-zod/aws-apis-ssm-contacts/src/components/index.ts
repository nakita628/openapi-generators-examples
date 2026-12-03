import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AcceptPageResultSchema = z.object({}).meta({ ref: 'AcceptPageResult' })

export type AcceptPageResult = z.infer<typeof AcceptPageResultSchema>

export const SsmContactsArnSchema = z
  .string()
  .regex(/arn:(aws|aws-cn|aws-us-gov):ssm-contacts:[-\w+=\/,.@]*:[0-9]+:([\w+=\/,.@:-]+)*/)
  .min(1)
  .max(2048)
  .meta({ ref: 'SsmContactsArn' })

export type SsmContactsArn = z.infer<typeof SsmContactsArnSchema>

export const AcceptTypeSchema = z.enum(['DELIVERED', 'READ']).meta({ ref: 'AcceptType' })

export type AcceptType = z.infer<typeof AcceptTypeSchema>

export const ReceiptInfoSchema = z
  .string()
  .regex(/^[.\s\S]*$/)
  .min(1)
  .max(2048)
  .meta({ ref: 'ReceiptInfo' })

export type ReceiptInfo = z.infer<typeof ReceiptInfoSchema>

export const AcceptCodeSchema = z
  .string()
  .regex(/^[0-9]*$/)
  .min(6)
  .max(10)
  .meta({ ref: 'AcceptCode' })

export type AcceptCode = z.infer<typeof AcceptCodeSchema>

export const AcceptCodeValidationSchema = z
  .enum(['IGNORE', 'ENFORCE'])
  .meta({ ref: 'AcceptCodeValidation' })

export type AcceptCodeValidation = z.infer<typeof AcceptCodeValidationSchema>

export const AcceptPageRequestSchema = z
  .object({
    PageId: z.intersection(
      SsmContactsArnSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the engagement to a contact channel.',
        }),
    ),
    ContactChannelId: z
      .intersection(
        SsmContactsArnSchema,
        z.any().meta({ description: 'The ARN of the contact channel.' }),
      )
      .exactOptional(),
    AcceptType: z.intersection(
      AcceptTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type indicates if the page was <code>DELIVERED</code> or <code>READ</code>.',
        }),
    ),
    Note: z
      .intersection(
        ReceiptInfoSchema,
        z
          .any()
          .meta({
            description: 'Information provided by the user when the user acknowledges the page.',
          }),
      )
      .exactOptional(),
    AcceptCode: z.intersection(
      AcceptCodeSchema,
      z.any().meta({ description: 'A 6-digit code used to acknowledge the page.' }),
    ),
    AcceptCodeValidation: z
      .intersection(
        AcceptCodeValidationSchema,
        z
          .any()
          .meta({
            description:
              '<p>An optional field that Incident Manager uses to <code>ENFORCE</code> <code>AcceptCode</code> validation when acknowledging an page. Acknowledgement can occur by replying to a page, or when entering the AcceptCode in the console. Enforcing AcceptCode validation causes Incident Manager to verify that the code entered by the user matches the code sent by Incident Manager with the page.</p> <p>Incident Manager can also <code>IGNORE</code> <code>AcceptCode</code> validation. Ignoring <code>AcceptCode</code> validation causes Incident Manager to accept any value entered for the <code>AcceptCode</code>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'AcceptPageRequest' })

export type AcceptPageRequest = z.infer<typeof AcceptPageRequestSchema>

export const AccessDeniedExceptionSchema = z.any().meta({ ref: 'AccessDeniedException' })

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const InternalServerExceptionSchema = z.any().meta({ ref: 'InternalServerException' })

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any().meta({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ThrottlingExceptionSchema = z.any().meta({ ref: 'ThrottlingException' })

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const ValidationExceptionSchema = z.any().meta({ ref: 'ValidationException' })

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const ActivateContactChannelResultSchema = z
  .object({})
  .meta({ ref: 'ActivateContactChannelResult' })

export type ActivateContactChannelResult = z.infer<typeof ActivateContactChannelResultSchema>

export const ActivationCodeSchema = z
  .string()
  .regex(/^[0-9]*$/)
  .min(6)
  .max(10)
  .meta({ ref: 'ActivationCode' })

export type ActivationCode = z.infer<typeof ActivationCodeSchema>

export const ActivateContactChannelRequestSchema = z
  .object({
    ContactChannelId: z.intersection(
      SsmContactsArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the contact channel.' }),
    ),
    ActivationCode: z.intersection(
      ActivationCodeSchema,
      z
        .any()
        .meta({
          description: 'The code sent to the contact channel when it was created in the contact.',
        }),
    ),
  })
  .meta({ ref: 'ActivateContactChannelRequest' })

export type ActivateContactChannelRequest = z.infer<typeof ActivateContactChannelRequestSchema>

export const CreateContactResultSchema = z
  .object({
    ContactArn: z.intersection(
      SsmContactsArnSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the created contact or escalation plan.',
        }),
    ),
  })
  .meta({ ref: 'CreateContactResult' })

export type CreateContactResult = z.infer<typeof CreateContactResultSchema>

export const ContactAliasSchema = z
  .string()
  .regex(/^[a-z0-9_\-]*$/)
  .min(1)
  .max(255)
  .meta({ ref: 'ContactAlias' })

export type ContactAlias = z.infer<typeof ContactAliasSchema>

export const ContactNameSchema = z
  .string()
  .regex(/^[\p{L}\p{Z}\p{N}_.\-]*$/u)
  .min(0)
  .max(255)
  .meta({ ref: 'ContactName' })

export type ContactName = z.infer<typeof ContactNameSchema>

export const ContactTypeSchema = z
  .enum(['PERSONAL', 'ESCALATION', 'ONCALL_SCHEDULE'])
  .meta({ ref: 'ContactType' })

export type ContactType = z.infer<typeof ContactTypeSchema>

export const StageDurationInMinsSchema = z.int().min(0).max(30).meta({ ref: 'StageDurationInMins' })

export type StageDurationInMins = z.infer<typeof StageDurationInMinsSchema>

export const RetryIntervalInMinutesSchema = z
  .int()
  .min(0)
  .max(60)
  .meta({ ref: 'RetryIntervalInMinutes' })

export type RetryIntervalInMinutes = z.infer<typeof RetryIntervalInMinutesSchema>

export const ChannelTargetInfoSchema = z
  .object({
    ContactChannelId: z.intersection(
      SsmContactsArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the contact channel.' }),
    ),
    RetryIntervalInMinutes: z
      .intersection(
        RetryIntervalInMinutesSchema,
        z
          .any()
          .meta({
            description:
              'The number of minutes to wait to retry sending engagement in the case the engagement initially fails.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about the contact channel that Incident Manager uses to engage the contact.',
  })
  .meta({ ref: 'ChannelTargetInfo' })

export type ChannelTargetInfo = z.infer<typeof ChannelTargetInfoSchema>

export const IsEssentialSchema = z.boolean().meta({ ref: 'IsEssential' })

export type IsEssential = z.infer<typeof IsEssentialSchema>

export const ContactTargetInfoSchema = z
  .object({
    ContactId: z
      .intersection(
        SsmContactsArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the contact.' }),
      )
      .exactOptional(),
    IsEssential: z.intersection(
      IsEssentialSchema,
      z
        .any()
        .meta({
          description:
            "A Boolean value determining if the contact's acknowledgement stops the progress of stages in the plan.",
        }),
    ),
  })
  .meta({ description: 'The contact that Incident Manager is engaging during an incident.' })
  .meta({ ref: 'ContactTargetInfo' })

export type ContactTargetInfo = z.infer<typeof ContactTargetInfoSchema>

export const TargetSchema = z
  .object({
    ChannelTargetInfo: z
      .intersection(
        ChannelTargetInfoSchema,
        z
          .any()
          .meta({
            description: 'Information about the contact channel Incident Manager is engaging.',
          }),
      )
      .exactOptional(),
    ContactTargetInfo: z
      .intersection(
        ContactTargetInfoSchema,
        z
          .any()
          .meta({
            description: 'Information about the contact that Incident Manager is engaging.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: "The contact or contact channel that's being engaged." })
  .meta({ ref: 'Target' })

export type Target = z.infer<typeof TargetSchema>

export const TargetsListSchema = z.array(TargetSchema).meta({ ref: 'TargetsList' })

export type TargetsList = z.infer<typeof TargetsListSchema>

export const StageSchema = z
  .object({
    DurationInMinutes: z.intersection(
      StageDurationInMinsSchema,
      z
        .any()
        .meta({
          description:
            'The time to wait until beginning the next stage. The duration can only be set to 0 if a target is specified.',
        }),
    ),
    Targets: z.intersection(
      TargetsListSchema,
      z
        .any()
        .meta({
          description:
            'The contacts or contact methods that the escalation plan or engagement plan is engaging.',
        }),
    ),
  })
  .meta({
    description:
      'A set amount of time that an escalation plan or engagement plan engages the specified contacts or contact methods.',
  })
  .meta({ ref: 'Stage' })

export type Stage = z.infer<typeof StageSchema>

export const StagesListSchema = z.array(StageSchema).meta({ ref: 'StagesList' })

export type StagesList = z.infer<typeof StagesListSchema>

export const SsmContactsArnListSchema = z
  .array(SsmContactsArnSchema)
  .min(0)
  .max(25)
  .meta({ ref: 'SsmContactsArnList' })

export type SsmContactsArnList = z.infer<typeof SsmContactsArnListSchema>

export const PlanSchema = z
  .object({
    Stages: z
      .intersection(
        StagesListSchema,
        z
          .any()
          .meta({
            description:
              'A list of stages that the escalation plan or engagement plan uses to engage contacts and contact methods.',
          }),
      )
      .exactOptional(),
    RotationIds: z
      .intersection(
        SsmContactsArnListSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Names (ARNs) of the on-call rotations associated with the plan. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about the stages and on-call rotation teams associated with an escalation plan or engagement plan. ',
  })
  .meta({ ref: 'Plan' })

export type Plan = z.infer<typeof PlanSchema>

export const TagKeySchema = z
  .string()
  .regex(/^[\\\/a-zA-Z0-9_+=\-]*$/)
  .min(1)
  .max(128)
  .meta({ ref: 'TagKey' })

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z
  .string()
  .regex(/^[\p{L}\p{Z}\p{N}_.:\/=+\-@]*$/u)
  .min(1)
  .max(256)
  .meta({ ref: 'TagValue' })

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z
      .intersection(TagKeySchema, z.any().meta({ description: 'Name of the object key.' }))
      .exactOptional(),
    Value: z
      .intersection(TagValueSchema, z.any().meta({ description: 'Value of the tag.' }))
      .exactOptional(),
  })
  .meta({ description: 'A container of a key-value name pair.' })
  .meta({ ref: 'Tag' })

export type Tag = z.infer<typeof TagSchema>

export const TagsListSchema = z.array(TagSchema).min(0).max(50).meta({ ref: 'TagsList' })

export type TagsList = z.infer<typeof TagsListSchema>

export const IdempotencyTokenSchema = z
  .string()
  .regex(/^[\\\/a-zA-Z0-9_+=\-]*$/)
  .max(2048)
  .meta({ ref: 'IdempotencyToken' })

export type IdempotencyToken = z.infer<typeof IdempotencyTokenSchema>

export const CreateContactRequestSchema = z
  .object({
    Alias: z.intersection(
      ContactAliasSchema,
      z
        .any()
        .meta({
          description:
            'The short name to quickly identify a contact or escalation plan. The contact alias must be unique and identifiable.',
        }),
    ),
    DisplayName: z
      .intersection(
        ContactNameSchema,
        z.any().meta({ description: 'The full name of the contact or escalation plan.' }),
      )
      .exactOptional(),
    Type: z.intersection(
      ContactTypeSchema,
      z
        .any()
        .meta({
          description:
            'To create an escalation plan use <code>ESCALATION</code>. To create a contact use <code>PERSONAL</code>.',
        }),
    ),
    Plan: z.intersection(
      PlanSchema,
      z
        .any()
        .meta({
          description:
            'A list of stages. A contact has an engagement plan with stages that contact specified contact channels. An escalation plan uses stages that contact specified contacts.',
        }),
    ),
    Tags: z
      .intersection(
        TagsListSchema,
        z
          .any()
          .meta({
            description:
              'Adds a tag to the target. You can only tag resources created in the first Region of your replication set.',
          }),
      )
      .exactOptional(),
    IdempotencyToken: z
      .intersection(
        IdempotencyTokenSchema,
        z
          .any()
          .meta({
            description:
              'A token ensuring that the operation is called only once with the specified details.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateContactRequest' })

export type CreateContactRequest = z.infer<typeof CreateContactRequestSchema>

export const ConflictExceptionSchema = z.any().meta({ ref: 'ConflictException' })

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = z
  .any()
  .meta({ ref: 'ServiceQuotaExceededException' })

export type ServiceQuotaExceededException = z.infer<typeof ServiceQuotaExceededExceptionSchema>

export const DataEncryptionExceptionSchema = z.any().meta({ ref: 'DataEncryptionException' })

export type DataEncryptionException = z.infer<typeof DataEncryptionExceptionSchema>

export const CreateContactChannelResultSchema = z
  .object({
    ContactChannelArn: z.intersection(
      SsmContactsArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the contact channel.' }),
    ),
  })
  .meta({ ref: 'CreateContactChannelResult' })

export type CreateContactChannelResult = z.infer<typeof CreateContactChannelResultSchema>

export const ChannelNameSchema = z
  .string()
  .regex(/^[\p{L}\p{Z}\p{N}_.\-]*$/u)
  .min(1)
  .max(255)
  .meta({ ref: 'ChannelName' })

export type ChannelName = z.infer<typeof ChannelNameSchema>

export const ChannelTypeSchema = z.enum(['SMS', 'VOICE', 'EMAIL']).meta({ ref: 'ChannelType' })

export type ChannelType = z.infer<typeof ChannelTypeSchema>

export const SimpleAddressSchema = z.string().min(1).max(320).meta({ ref: 'SimpleAddress' })

export type SimpleAddress = z.infer<typeof SimpleAddressSchema>

export const ContactChannelAddressSchema = z
  .object({
    SimpleAddress: z
      .intersection(
        SimpleAddressSchema,
        z
          .any()
          .meta({
            description:
              "<p>The format is dependent on the type of the contact channel. The following are the expected formats:</p> <ul> <li> <p>SMS - '+' followed by the country code and phone number</p> </li> <li> <p>VOICE - '+' followed by the country code and phone number</p> </li> <li> <p>EMAIL - any standard email format</p> </li> </ul>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The details that Incident Manager uses when trying to engage the contact channel.',
  })
  .meta({ ref: 'ContactChannelAddress' })

export type ContactChannelAddress = z.infer<typeof ContactChannelAddressSchema>

export const DeferActivationSchema = z.boolean().meta({ ref: 'DeferActivation' })

export type DeferActivation = z.infer<typeof DeferActivationSchema>

export const CreateContactChannelRequestSchema = z
  .object({
    ContactId: z.intersection(
      SsmContactsArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the contact you are adding the contact channel to.',
        }),
    ),
    Name: z.intersection(
      ChannelNameSchema,
      z.any().meta({ description: 'The name of the contact channel.' }),
    ),
    Type: z.intersection(
      ChannelTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Incident Manager supports three types of contact channels:</p> <ul> <li> <p> <code>SMS</code> </p> </li> <li> <p> <code>VOICE</code> </p> </li> <li> <p> <code>EMAIL</code> </p> </li> </ul>',
        }),
    ),
    DeliveryAddress: z.intersection(
      ContactChannelAddressSchema,
      z
        .any()
        .meta({
          description:
            "<p>The details that Incident Manager uses when trying to engage the contact channel. The format is dependent on the type of the contact channel. The following are the expected formats:</p> <ul> <li> <p>SMS - '+' followed by the country code and phone number</p> </li> <li> <p>VOICE - '+' followed by the country code and phone number</p> </li> <li> <p>EMAIL - any standard email format</p> </li> </ul>",
        }),
    ),
    DeferActivation: z
      .intersection(
        DeferActivationSchema,
        z
          .any()
          .meta({
            description:
              "If you want to activate the channel at a later time, you can choose to defer activation. Incident Manager can't engage your contact channel until it has been activated.",
          }),
      )
      .exactOptional(),
    IdempotencyToken: z
      .intersection(
        IdempotencyTokenSchema,
        z
          .any()
          .meta({
            description:
              'A token ensuring that the operation is called only once with the specified details.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateContactChannelRequest' })

export type CreateContactChannelRequest = z.infer<typeof CreateContactChannelRequestSchema>

export const CreateRotationResultSchema = z
  .object({
    RotationArn: z.intersection(
      SsmContactsArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the created rotation.' }),
    ),
  })
  .meta({ ref: 'CreateRotationResult' })

export type CreateRotationResult = z.infer<typeof CreateRotationResultSchema>

export const RotationNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_\-\s\.]*$/)
  .min(1)
  .max(255)
  .meta({ ref: 'RotationName' })

export type RotationName = z.infer<typeof RotationNameSchema>

export const RotationContactsArnListSchema = z
  .array(SsmContactsArnSchema)
  .min(1)
  .max(30)
  .meta({ ref: 'RotationContactsArnList' })

export type RotationContactsArnList = z.infer<typeof RotationContactsArnListSchema>

export const DateTimeSchema = z.iso.datetime({ offset: true }).meta({ ref: 'DateTime' })

export type DateTime = z.infer<typeof DateTimeSchema>

export const TimeZoneIdSchema = z
  .string()
  .regex(/^[:a-zA-Z0-9_\-\s\.\\/]*$/)
  .min(1)
  .max(255)
  .meta({ ref: 'TimeZoneId' })

export type TimeZoneId = z.infer<typeof TimeZoneIdSchema>

export const DayOfMonthSchema = z.int().min(1).max(31).meta({ ref: 'DayOfMonth' })

export type DayOfMonth = z.infer<typeof DayOfMonthSchema>

export const HourOfDaySchema = z.int().min(0).max(23).meta({ ref: 'HourOfDay' })

export type HourOfDay = z.infer<typeof HourOfDaySchema>

export const MinuteOfHourSchema = z.int().min(0).max(59).meta({ ref: 'MinuteOfHour' })

export type MinuteOfHour = z.infer<typeof MinuteOfHourSchema>

export const HandOffTimeSchema = z
  .object({
    HourOfDay: z.intersection(
      HourOfDaySchema,
      z.any().meta({ description: 'The hour when an on-call rotation shift begins or ends.' }),
    ),
    MinuteOfHour: z.intersection(
      MinuteOfHourSchema,
      z.any().meta({ description: 'The minute when an on-call rotation shift begins or ends.' }),
    ),
  })
  .meta({ description: 'Details about when an on-call rotation shift begins or ends.' })
  .meta({ ref: 'HandOffTime' })

export type HandOffTime = z.infer<typeof HandOffTimeSchema>

export const MonthlySettingSchema = z
  .object({
    DayOfMonth: z.intersection(
      DayOfMonthSchema,
      z
        .any()
        .meta({
          description: 'The day of the month when monthly recurring on-call rotations begin.',
        }),
    ),
    HandOffTime: z.intersection(
      HandOffTimeSchema,
      z
        .any()
        .meta({
          description: 'The time of day when a monthly recurring on-call shift rotation begins.',
        }),
    ),
  })
  .meta({ description: 'Information about on-call rotations that recur monthly.' })
  .meta({ ref: 'MonthlySetting' })

export type MonthlySetting = z.infer<typeof MonthlySettingSchema>

export const MonthlySettingsSchema = z.array(MonthlySettingSchema).meta({ ref: 'MonthlySettings' })

export type MonthlySettings = z.infer<typeof MonthlySettingsSchema>

export const DayOfWeekSchema = z
  .enum(['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'])
  .meta({ ref: 'DayOfWeek' })

export type DayOfWeek = z.infer<typeof DayOfWeekSchema>

export const WeeklySettingSchema = z
  .object({
    DayOfWeek: z.intersection(
      DayOfWeekSchema,
      z
        .any()
        .meta({
          description: 'The day of the week when weekly recurring on-call shift rotations begins.',
        }),
    ),
    HandOffTime: z.intersection(
      HandOffTimeSchema,
      z
        .any()
        .meta({
          description: 'The time of day when a weekly recurring on-call shift rotation begins.',
        }),
    ),
  })
  .meta({ description: 'Information about rotations that recur weekly.' })
  .meta({ ref: 'WeeklySetting' })

export type WeeklySetting = z.infer<typeof WeeklySettingSchema>

export const WeeklySettingsSchema = z.array(WeeklySettingSchema).meta({ ref: 'WeeklySettings' })

export type WeeklySettings = z.infer<typeof WeeklySettingsSchema>

export const DailySettingsSchema = z.array(HandOffTimeSchema).meta({ ref: 'DailySettings' })

export type DailySettings = z.infer<typeof DailySettingsSchema>

export const NumberOfOnCallsSchema = z.int().min(1).meta({ ref: 'NumberOfOnCalls' })

export type NumberOfOnCalls = z.infer<typeof NumberOfOnCallsSchema>

export const CoverageTimeSchema = z
  .object({
    Start: z
      .intersection(
        HandOffTimeSchema,
        z.any().meta({ description: 'Information about when the on-call rotation shift begins.' }),
      )
      .exactOptional(),
    End: z
      .intersection(
        HandOffTimeSchema,
        z.any().meta({ description: 'Information about when the on-call rotation shift ends.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about when an on-call shift begins and ends.' })
  .meta({ ref: 'CoverageTime' })

export type CoverageTime = z.infer<typeof CoverageTimeSchema>

export const CoverageTimesSchema = z.array(CoverageTimeSchema).meta({ ref: 'CoverageTimes' })

export type CoverageTimes = z.infer<typeof CoverageTimesSchema>

export const ShiftCoveragesMapSchema = z
  .record(z.string(), CoverageTimesSchema)
  .meta({ ref: 'ShiftCoveragesMap' })

export type ShiftCoveragesMap = z.infer<typeof ShiftCoveragesMapSchema>

export const RecurrenceMultiplierSchema = z
  .int()
  .min(1)
  .max(100)
  .meta({ ref: 'RecurrenceMultiplier' })

export type RecurrenceMultiplier = z.infer<typeof RecurrenceMultiplierSchema>

export const RecurrenceSettingsSchema = z
  .object({
    MonthlySettings: z
      .intersection(
        MonthlySettingsSchema,
        z.any().meta({ description: 'Information about on-call rotations that recur monthly.' }),
      )
      .exactOptional(),
    WeeklySettings: z
      .intersection(
        WeeklySettingsSchema,
        z.any().meta({ description: 'Information about on-call rotations that recur weekly.' }),
      )
      .exactOptional(),
    DailySettings: z
      .intersection(
        DailySettingsSchema,
        z.any().meta({ description: 'Information about on-call rotations that recur daily.' }),
      )
      .exactOptional(),
    NumberOfOnCalls: z.intersection(
      NumberOfOnCallsSchema,
      z
        .any()
        .meta({
          description:
            'The number of contacts, or shift team members designated to be on call concurrently during a shift. For example, in an on-call schedule containing ten contacts, a value of <code>2</code> designates that two of them are on call at any given time.',
        }),
    ),
    ShiftCoverages: z
      .intersection(
        ShiftCoveragesMapSchema,
        z
          .any()
          .meta({
            description:
              'Information about the days of the week included in on-call rotation coverage.',
          }),
      )
      .exactOptional(),
    RecurrenceMultiplier: z.intersection(
      RecurrenceMultiplierSchema,
      z
        .any()
        .meta({ description: 'The number of days, weeks, or months a single rotation lasts.' }),
    ),
  })
  .meta({
    description:
      'Information about when an on-call rotation is in effect and how long the rotation period lasts.',
  })
  .meta({ ref: 'RecurrenceSettings' })

export type RecurrenceSettings = z.infer<typeof RecurrenceSettingsSchema>

export const CreateRotationRequestSchema = z
  .object({
    Name: z.intersection(
      RotationNameSchema,
      z.any().meta({ description: 'The name of the rotation.' }),
    ),
    ContactIds: z.intersection(
      RotationContactsArnListSchema,
      z
        .any()
        .meta({
          description:
            "<p>The Amazon Resource Names (ARNs) of the contacts to add to the rotation.</p> <p>The order that you list the contacts in is their shift order in the rotation schedule. To change the order of the contact's shifts, use the <a>UpdateRotation</a> operation.</p>",
        }),
    ),
    StartTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date and time that the rotation goes into effect.' }),
      )
      .exactOptional(),
    TimeZoneId: z.intersection(
      TimeZoneIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>The time zone to base the rotation’s activity on in Internet Assigned Numbers Authority (IANA) format. For example: "America/Los_Angeles", "UTC", or "Asia/Seoul". For more information, see the <a href="https://www.iana.org/time-zones">Time Zone Database</a> on the IANA website.</p> <note> <p>Designators for time zones that don’t support Daylight Savings Time rules, such as Pacific Standard Time (PST) and Pacific Daylight Time (PDT), are not supported.</p> </note>',
        }),
    ),
    Recurrence: z.intersection(
      RecurrenceSettingsSchema,
      z
        .any()
        .meta({
          description:
            "Information about the rule that specifies when a shift's team members rotate.",
        }),
    ),
    Tags: z
      .intersection(
        TagsListSchema,
        z
          .any()
          .meta({
            description:
              'Optional metadata to assign to the rotation. Tags enable you to categorize a resource in different ways, such as by purpose, owner, or environment. For more information, see <a href="https://docs.aws.amazon.com/incident-manager/latest/userguide/tagging.html">Tagging Incident Manager resources</a> in the <i>Incident Manager User Guide</i>.',
          }),
      )
      .exactOptional(),
    IdempotencyToken: z
      .intersection(
        IdempotencyTokenSchema,
        z
          .any()
          .meta({
            description:
              'A token that ensures that the operation is called only once with the specified details.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateRotationRequest' })

export type CreateRotationRequest = z.infer<typeof CreateRotationRequestSchema>

export const UuidSchema = z
  .string()
  .regex(/([a-fA-Z0-9]{8,11}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}){1}/)
  .min(36)
  .max(39)
  .meta({ ref: 'Uuid' })

export type Uuid = z.infer<typeof UuidSchema>

export const CreateRotationOverrideResultSchema = z
  .object({
    RotationOverrideId: z.intersection(
      UuidSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) of the created rotation override.' }),
    ),
  })
  .meta({ ref: 'CreateRotationOverrideResult' })

export type CreateRotationOverrideResult = z.infer<typeof CreateRotationOverrideResultSchema>

export const RotationOverrideContactsArnListSchema = z
  .array(SsmContactsArnSchema)
  .min(0)
  .max(30)
  .meta({ ref: 'RotationOverrideContactsArnList' })

export type RotationOverrideContactsArnList = z.infer<typeof RotationOverrideContactsArnListSchema>

export const CreateRotationOverrideRequestSchema = z
  .object({
    RotationId: z.intersection(
      SsmContactsArnSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the rotation to create an override for.',
        }),
    ),
    NewContactIds: z.intersection(
      RotationOverrideContactsArnListSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Names (ARNs) of the contacts to replace those in the current on-call rotation with.</p> <p>If you want to include any current team members in the override shift, you must include their ARNs in the new contact ID list.</p>',
        }),
    ),
    StartTime: z.intersection(
      DateTimeSchema,
      z.any().meta({ description: 'The date and time when the override goes into effect.' }),
    ),
    EndTime: z.intersection(
      DateTimeSchema,
      z.any().meta({ description: 'The date and time when the override ends.' }),
    ),
    IdempotencyToken: z
      .intersection(
        IdempotencyTokenSchema,
        z
          .any()
          .meta({
            description:
              'A token that ensures that the operation is called only once with the specified details.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateRotationOverrideRequest' })

export type CreateRotationOverrideRequest = z.infer<typeof CreateRotationOverrideRequestSchema>

export const DeactivateContactChannelResultSchema = z
  .object({})
  .meta({ ref: 'DeactivateContactChannelResult' })

export type DeactivateContactChannelResult = z.infer<typeof DeactivateContactChannelResultSchema>

export const DeactivateContactChannelRequestSchema = z
  .object({
    ContactChannelId: z.intersection(
      SsmContactsArnSchema,
      z
        .any()
        .meta({
          description: "The Amazon Resource Name (ARN) of the contact channel you're deactivating.",
        }),
    ),
  })
  .meta({ ref: 'DeactivateContactChannelRequest' })

export type DeactivateContactChannelRequest = z.infer<typeof DeactivateContactChannelRequestSchema>

export const DeleteContactResultSchema = z.object({}).meta({ ref: 'DeleteContactResult' })

export type DeleteContactResult = z.infer<typeof DeleteContactResultSchema>

export const DeleteContactRequestSchema = z
  .object({
    ContactId: z.intersection(
      SsmContactsArnSchema,
      z
        .any()
        .meta({
          description: "The Amazon Resource Name (ARN) of the contact that you're deleting.",
        }),
    ),
  })
  .meta({ ref: 'DeleteContactRequest' })

export type DeleteContactRequest = z.infer<typeof DeleteContactRequestSchema>

export const DeleteContactChannelResultSchema = z
  .object({})
  .meta({ ref: 'DeleteContactChannelResult' })

export type DeleteContactChannelResult = z.infer<typeof DeleteContactChannelResultSchema>

export const DeleteContactChannelRequestSchema = z
  .object({
    ContactChannelId: z.intersection(
      SsmContactsArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the contact channel.' }),
    ),
  })
  .meta({ ref: 'DeleteContactChannelRequest' })

export type DeleteContactChannelRequest = z.infer<typeof DeleteContactChannelRequestSchema>

export const DeleteRotationResultSchema = z.object({}).meta({ ref: 'DeleteRotationResult' })

export type DeleteRotationResult = z.infer<typeof DeleteRotationResultSchema>

export const DeleteRotationRequestSchema = z
  .object({
    RotationId: z.intersection(
      SsmContactsArnSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) of the on-call rotation to delete.' }),
    ),
  })
  .meta({ ref: 'DeleteRotationRequest' })

export type DeleteRotationRequest = z.infer<typeof DeleteRotationRequestSchema>

export const DeleteRotationOverrideResultSchema = z
  .object({})
  .meta({ ref: 'DeleteRotationOverrideResult' })

export type DeleteRotationOverrideResult = z.infer<typeof DeleteRotationOverrideResultSchema>

export const DeleteRotationOverrideRequestSchema = z
  .object({
    RotationId: z.intersection(
      SsmContactsArnSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the rotation that was overridden.',
        }),
    ),
    RotationOverrideId: z.intersection(
      UuidSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the on-call rotation override to delete.',
        }),
    ),
  })
  .meta({ ref: 'DeleteRotationOverrideRequest' })

export type DeleteRotationOverrideRequest = z.infer<typeof DeleteRotationOverrideRequestSchema>

export const SenderSchema = z
  .string()
  .regex(/^[\\a-zA-Z0-9_@#%*+=:?.\/!\s-]*$/)
  .max(255)
  .meta({ ref: 'Sender' })

export type Sender = z.infer<typeof SenderSchema>

export const SubjectSchema = z
  .string()
  .regex(/^[.\s\S]*$/)
  .min(1)
  .max(2048)
  .meta({ ref: 'Subject' })

export type Subject = z.infer<typeof SubjectSchema>

export const ContentSchema = z
  .string()
  .regex(/^[.\s\S]*$/)
  .min(1)
  .max(8192)
  .meta({ ref: 'Content' })

export type Content = z.infer<typeof ContentSchema>

export const PublicSubjectSchema = z
  .string()
  .regex(/^[.\s\S]*$/)
  .min(1)
  .max(2048)
  .meta({ ref: 'PublicSubject' })

export type PublicSubject = z.infer<typeof PublicSubjectSchema>

export const PublicContentSchema = z
  .string()
  .regex(/^[.\s\S]*$/)
  .min(1)
  .max(8192)
  .meta({ ref: 'PublicContent' })

export type PublicContent = z.infer<typeof PublicContentSchema>

export const IncidentIdSchema = z
  .string()
  .regex(/^[\\a-zA-Z0-9_@#%*+=:?.\/!\s-]*$/)
  .max(1024)
  .meta({ ref: 'IncidentId' })

export type IncidentId = z.infer<typeof IncidentIdSchema>

export const DescribeEngagementResultSchema = z
  .object({
    ContactArn: z.intersection(
      SsmContactsArnSchema,
      z
        .any()
        .meta({
          description: 'The ARN of the escalation plan or contacts involved in the engagement.',
        }),
    ),
    EngagementArn: z.intersection(
      SsmContactsArnSchema,
      z.any().meta({ description: 'The ARN of the engagement.' }),
    ),
    Sender: z.intersection(
      SenderSchema,
      z.any().meta({ description: 'The user that started the engagement.' }),
    ),
    Subject: z.intersection(
      SubjectSchema,
      z
        .any()
        .meta({
          description:
            'The secure subject of the message that was sent to the contact. Use this field for engagements to <code>VOICE</code> and <code>EMAIL</code>.',
        }),
    ),
    Content: z.intersection(
      ContentSchema,
      z
        .any()
        .meta({
          description:
            'The secure content of the message that was sent to the contact. Use this field for engagements to <code>VOICE</code> and <code>EMAIL</code>.',
        }),
    ),
    PublicSubject: z
      .intersection(
        PublicSubjectSchema,
        z
          .any()
          .meta({
            description:
              'The insecure subject of the message that was sent to the contact. Use this field for engagements to <code>SMS</code>.',
          }),
      )
      .exactOptional(),
    PublicContent: z
      .intersection(
        PublicContentSchema,
        z
          .any()
          .meta({
            description:
              'The insecure content of the message that was sent to the contact. Use this field for engagements to <code>SMS</code>.',
          }),
      )
      .exactOptional(),
    IncidentId: z
      .intersection(
        IncidentIdSchema,
        z.any().meta({ description: 'The ARN of the incident in which the engagement occurred.' }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The time that the engagement started.' }),
      )
      .exactOptional(),
    StopTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The time that the engagement ended.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeEngagementResult' })

export type DescribeEngagementResult = z.infer<typeof DescribeEngagementResultSchema>

export const DescribeEngagementRequestSchema = z
  .object({
    EngagementId: z.intersection(
      SsmContactsArnSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the engagement you want the details of.',
        }),
    ),
  })
  .meta({ ref: 'DescribeEngagementRequest' })

export type DescribeEngagementRequest = z.infer<typeof DescribeEngagementRequestSchema>

export const DescribePageResultSchema = z
  .object({
    PageArn: z.intersection(
      SsmContactsArnSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the engagement to a contact channel.',
        }),
    ),
    EngagementArn: z.intersection(
      SsmContactsArnSchema,
      z.any().meta({ description: 'The ARN of the engagement that engaged the contact channel.' }),
    ),
    ContactArn: z.intersection(
      SsmContactsArnSchema,
      z.any().meta({ description: 'The ARN of the contact that was engaged.' }),
    ),
    Sender: z.intersection(
      SenderSchema,
      z.any().meta({ description: 'The user that started the engagement.' }),
    ),
    Subject: z.intersection(
      SubjectSchema,
      z
        .any()
        .meta({
          description:
            'The secure subject of the message that was sent to the contact. Use this field for engagements to <code>VOICE</code> and <code>EMAIL</code>.',
        }),
    ),
    Content: z.intersection(
      ContentSchema,
      z
        .any()
        .meta({
          description:
            'The secure content of the message that was sent to the contact. Use this field for engagements to <code>VOICE</code> and <code>EMAIL</code>.',
        }),
    ),
    PublicSubject: z
      .intersection(
        PublicSubjectSchema,
        z
          .any()
          .meta({
            description:
              'The insecure subject of the message that was sent to the contact. Use this field for engagements to <code>SMS</code>.',
          }),
      )
      .exactOptional(),
    PublicContent: z
      .intersection(
        PublicContentSchema,
        z
          .any()
          .meta({
            description:
              'The insecure content of the message that was sent to the contact. Use this field for engagements to <code>SMS</code>.',
          }),
      )
      .exactOptional(),
    IncidentId: z
      .intersection(
        IncidentIdSchema,
        z.any().meta({ description: 'The ARN of the incident that engaged the contact channel.' }),
      )
      .exactOptional(),
    SentTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The time the engagement was sent to the contact channel.' }),
      )
      .exactOptional(),
    ReadTime: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({ description: 'The time that the contact channel acknowledged the engagement.' }),
      )
      .exactOptional(),
    DeliveryTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The time that the contact channel received the engagement.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribePageResult' })

export type DescribePageResult = z.infer<typeof DescribePageResultSchema>

export const DescribePageRequestSchema = z
  .object({
    PageId: z.intersection(
      SsmContactsArnSchema,
      z.any().meta({ description: 'The ID of the engagement to a contact channel.' }),
    ),
  })
  .meta({ ref: 'DescribePageRequest' })

export type DescribePageRequest = z.infer<typeof DescribePageRequestSchema>

export const GetContactResultSchema = z
  .object({
    ContactArn: z.intersection(
      SsmContactsArnSchema,
      z.any().meta({ description: 'The ARN of the contact or escalation plan.' }),
    ),
    Alias: z.intersection(
      ContactAliasSchema,
      z
        .any()
        .meta({
          description:
            'The alias of the contact or escalation plan. The alias is unique and identifiable.',
        }),
    ),
    DisplayName: z
      .intersection(
        ContactNameSchema,
        z.any().meta({ description: 'The full name of the contact or escalation plan.' }),
      )
      .exactOptional(),
    Type: z.intersection(
      ContactTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of contact, either <code>PERSONAL</code> or <code>ESCALATION</code>.',
        }),
    ),
    Plan: z.intersection(
      PlanSchema,
      z
        .any()
        .meta({
          description:
            'Details about the specific timing or stages and targets of the escalation plan or engagement plan.',
        }),
    ),
  })
  .meta({ ref: 'GetContactResult' })

export type GetContactResult = z.infer<typeof GetContactResultSchema>

export const GetContactRequestSchema = z
  .object({
    ContactId: z.intersection(
      SsmContactsArnSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) of the contact or escalation plan.' }),
    ),
  })
  .meta({ ref: 'GetContactRequest' })

export type GetContactRequest = z.infer<typeof GetContactRequestSchema>

export const ActivationStatusSchema = z
  .enum(['ACTIVATED', 'NOT_ACTIVATED'])
  .meta({ ref: 'ActivationStatus' })

export type ActivationStatus = z.infer<typeof ActivationStatusSchema>

export const GetContactChannelResultSchema = z
  .object({
    ContactArn: z.intersection(
      SsmContactsArnSchema,
      z.any().meta({ description: 'The ARN of the contact that the channel belongs to.' }),
    ),
    ContactChannelArn: z.intersection(
      SsmContactsArnSchema,
      z.any().meta({ description: 'The ARN of the contact channel.' }),
    ),
    Name: z.intersection(
      ChannelNameSchema,
      z.any().meta({ description: 'The name of the contact channel' }),
    ),
    Type: z.intersection(
      ChannelTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of contact channel. The type is <code>SMS</code>, <code>VOICE</code>, or <code>EMAIL</code>.',
        }),
    ),
    DeliveryAddress: z.intersection(
      ContactChannelAddressSchema,
      z
        .any()
        .meta({
          description:
            'The details that Incident Manager uses when trying to engage the contact channel.',
        }),
    ),
    ActivationStatus: z
      .intersection(
        ActivationStatusSchema,
        z
          .any()
          .meta({
            description:
              'A Boolean value indicating if the contact channel has been activated or not.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetContactChannelResult' })

export type GetContactChannelResult = z.infer<typeof GetContactChannelResultSchema>

export const GetContactChannelRequestSchema = z
  .object({
    ContactChannelId: z.intersection(
      SsmContactsArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the contact channel you want information about.',
        }),
    ),
  })
  .meta({ ref: 'GetContactChannelRequest' })

export type GetContactChannelRequest = z.infer<typeof GetContactChannelRequestSchema>

export const PolicySchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(395000)
  .meta({ ref: 'Policy' })

export type Policy = z.infer<typeof PolicySchema>

export const GetContactPolicyResultSchema = z
  .object({
    ContactArn: z
      .intersection(
        SsmContactsArnSchema,
        z.any().meta({ description: 'The ARN of the contact or escalation plan.' }),
      )
      .exactOptional(),
    Policy: z
      .intersection(
        PolicySchema,
        z
          .any()
          .meta({
            description:
              'Details about the resource policy attached to the contact or escalation plan.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetContactPolicyResult' })

export type GetContactPolicyResult = z.infer<typeof GetContactPolicyResultSchema>

export const GetContactPolicyRequestSchema = z
  .object({
    ContactArn: z.intersection(
      SsmContactsArnSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) of the contact or escalation plan.' }),
    ),
  })
  .meta({ ref: 'GetContactPolicyRequest' })

export type GetContactPolicyRequest = z.infer<typeof GetContactPolicyRequestSchema>

export const GetRotationResultSchema = z
  .object({
    RotationArn: z.intersection(
      SsmContactsArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the on-call rotation.' }),
    ),
    Name: z.intersection(
      RotationNameSchema,
      z.any().meta({ description: 'The name of the on-call rotation.' }),
    ),
    ContactIds: z.intersection(
      RotationContactsArnListSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Names (ARNs) of the contacts assigned to the on-call rotation team.',
        }),
    ),
    StartTime: z.intersection(
      DateTimeSchema,
      z.any().meta({ description: 'The specified start time for the on-call rotation.' }),
    ),
    TimeZoneId: z.intersection(
      TimeZoneIdSchema,
      z
        .any()
        .meta({
          description:
            'The time zone that the rotation’s activity is based on, in Internet Assigned Numbers Authority (IANA) format.',
        }),
    ),
    Recurrence: z.intersection(
      RecurrenceSettingsSchema,
      z
        .any()
        .meta({
          description:
            'Specifies how long a rotation lasts before restarting at the beginning of the shift order.',
        }),
    ),
  })
  .meta({ ref: 'GetRotationResult' })

export type GetRotationResult = z.infer<typeof GetRotationResultSchema>

export const GetRotationRequestSchema = z
  .object({
    RotationId: z.intersection(
      SsmContactsArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the on-call rotation to retrieve information about.',
        }),
    ),
  })
  .meta({ ref: 'GetRotationRequest' })

export type GetRotationRequest = z.infer<typeof GetRotationRequestSchema>

export const GetRotationOverrideResultSchema = z
  .object({
    RotationOverrideId: z
      .intersection(
        UuidSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the override to an on-call rotation.',
          }),
      )
      .exactOptional(),
    RotationArn: z
      .intersection(
        SsmContactsArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the on-call rotation that was overridden.',
          }),
      )
      .exactOptional(),
    NewContactIds: z
      .intersection(
        SsmContactsArnListSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Names (ARNs) of the contacts assigned to the override of the on-call rotation.',
          }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date and time when the override goes into effect.' }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date and time when the override ends.' }),
      )
      .exactOptional(),
    CreateTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date and time when the override was created.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetRotationOverrideResult' })

export type GetRotationOverrideResult = z.infer<typeof GetRotationOverrideResultSchema>

export const GetRotationOverrideRequestSchema = z
  .object({
    RotationId: z.intersection(
      SsmContactsArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the overridden rotation to retrieve information about.',
        }),
    ),
    RotationOverrideId: z.intersection(
      UuidSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the on-call rotation override to retrieve information about.',
        }),
    ),
  })
  .meta({ ref: 'GetRotationOverrideRequest' })

export type GetRotationOverrideRequest = z.infer<typeof GetRotationOverrideRequestSchema>

export const PaginationTokenSchema = z
  .string()
  .regex(/^[\\\/a-zA-Z0-9_+=\-]*$/)
  .max(2048)
  .meta({ ref: 'PaginationToken' })

export type PaginationToken = z.infer<typeof PaginationTokenSchema>

export const ContactChannelSchema = z
  .object({
    ContactChannelArn: z.intersection(
      SsmContactsArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the contact channel.' }),
    ),
    ContactArn: z.intersection(
      SsmContactsArnSchema,
      z.any().meta({ description: 'The ARN of the contact that contains the contact channel.' }),
    ),
    Name: z.intersection(
      ChannelNameSchema,
      z.any().meta({ description: 'The name of the contact channel.' }),
    ),
    Type: z
      .intersection(
        ChannelTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of the contact channel. Incident Manager supports three contact methods:</p> <ul> <li> <p>SMS</p> </li> <li> <p>VOICE</p> </li> <li> <p>EMAIL</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    DeliveryAddress: z.intersection(
      ContactChannelAddressSchema,
      z
        .any()
        .meta({
          description:
            'The details that Incident Manager uses when trying to engage the contact channel.',
        }),
    ),
    ActivationStatus: z.intersection(
      ActivationStatusSchema,
      z
        .any()
        .meta({
          description:
            "A Boolean value describing if the contact channel has been activated or not. If the contact channel isn't activated, Incident Manager can't engage the contact through it.",
        }),
    ),
  })
  .meta({ description: 'The method that Incident Manager uses to engage a contact.' })
  .meta({ ref: 'ContactChannel' })

export type ContactChannel = z.infer<typeof ContactChannelSchema>

export const ContactChannelListSchema = z
  .array(ContactChannelSchema)
  .meta({ ref: 'ContactChannelList' })

export type ContactChannelList = z.infer<typeof ContactChannelListSchema>

export const ListContactChannelsResultSchema = z
  .object({
    NextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({ description: 'The pagination token to continue to the next page of results.' }),
      )
      .exactOptional(),
    ContactChannels: z.intersection(
      ContactChannelListSchema,
      z.any().meta({ description: 'A list of contact channels related to the specified contact.' }),
    ),
  })
  .meta({ ref: 'ListContactChannelsResult' })

export type ListContactChannelsResult = z.infer<typeof ListContactChannelsResultSchema>

export const MaxResultsSchema = z.int().min(0).max(1024).meta({ ref: 'MaxResults' })

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListContactChannelsRequestSchema = z
  .object({
    ContactId: z.intersection(
      SsmContactsArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the contact.' }),
    ),
    NextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({ description: 'The pagination token to continue to the next page of results.' }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z.any().meta({ description: 'The maximum number of contact channels per page.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListContactChannelsRequest' })

export type ListContactChannelsRequest = z.infer<typeof ListContactChannelsRequestSchema>

export const ContactSchema = z
  .object({
    ContactArn: z.intersection(
      SsmContactsArnSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) of the contact or escalation plan.' }),
    ),
    Alias: z.intersection(
      ContactAliasSchema,
      z
        .any()
        .meta({
          description: 'The unique and identifiable alias of the contact or escalation plan.',
        }),
    ),
    DisplayName: z
      .intersection(
        ContactNameSchema,
        z.any().meta({ description: 'The full name of the contact or escalation plan.' }),
      )
      .exactOptional(),
    Type: z.intersection(
      ContactTypeSchema,
      z
        .any()
        .meta({
          description:
            'Refers to the type of contact. A single contact is type <code>PERSONAL</code> and an escalation plan is type <code>ESCALATION</code>.',
        }),
    ),
  })
  .meta({
    description:
      'A personal contact or escalation plan that Incident Manager engages during an incident.',
  })
  .meta({ ref: 'Contact' })

export type Contact = z.infer<typeof ContactSchema>

export const ContactsListSchema = z.array(ContactSchema).meta({ ref: 'ContactsList' })

export type ContactsList = z.infer<typeof ContactsListSchema>

export const ListContactsResultSchema = z
  .object({
    NextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({ description: 'The pagination token to continue to the next page of results.' }),
      )
      .exactOptional(),
    Contacts: z
      .intersection(
        ContactsListSchema,
        z
          .any()
          .meta({
            description:
              'A list of the contacts and escalation plans in your Incident Manager account.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListContactsResult' })

export type ListContactsResult = z.infer<typeof ListContactsResultSchema>

export const ListContactsRequestSchema = z
  .object({
    NextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({ description: 'The pagination token to continue to the next page of results.' }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description: 'The maximum number of contacts and escalation plans per page of results.',
          }),
      )
      .exactOptional(),
    AliasPrefix: z
      .intersection(
        ContactAliasSchema,
        z
          .any()
          .meta({
            description:
              "Used to list only contacts who's aliases start with the specified prefix.",
          }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        ContactTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of contact. A contact is type <code>PERSONAL</code> and an escalation plan is type <code>ESCALATION</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListContactsRequest' })

export type ListContactsRequest = z.infer<typeof ListContactsRequestSchema>

export const EngagementSchema = z
  .object({
    EngagementArn: z.intersection(
      SsmContactsArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the engagement.' }),
    ),
    ContactArn: z.intersection(
      SsmContactsArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the escalation plan or contact that Incident Manager is engaging.',
        }),
    ),
    Sender: z.intersection(
      SenderSchema,
      z.any().meta({ description: 'The user that started the engagement.' }),
    ),
    IncidentId: z
      .intersection(
        IncidentIdSchema,
        z.any().meta({ description: "The ARN of the incident that's engaging the contact." }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The time that the engagement began.' }),
      )
      .exactOptional(),
    StopTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The time that the engagement ended.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Incident Manager reaching out to a contact or escalation plan to engage contact during an incident.',
  })
  .meta({ ref: 'Engagement' })

export type Engagement = z.infer<typeof EngagementSchema>

export const EngagementsListSchema = z.array(EngagementSchema).meta({ ref: 'EngagementsList' })

export type EngagementsList = z.infer<typeof EngagementsListSchema>

export const ListEngagementsResultSchema = z
  .object({
    NextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({ description: 'The pagination token to continue to the next page of results.' }),
      )
      .exactOptional(),
    Engagements: z.intersection(
      EngagementsListSchema,
      z
        .any()
        .meta({
          description:
            'A list of each engagement that occurred during the specified time range of an incident.',
        }),
    ),
  })
  .meta({ ref: 'ListEngagementsResult' })

export type ListEngagementsResult = z.infer<typeof ListEngagementsResultSchema>

export const TimeRangeSchema = z
  .object({
    StartTime: z
      .intersection(DateTimeSchema, z.any().meta({ description: 'The start of the time range.' }))
      .exactOptional(),
    EndTime: z
      .intersection(DateTimeSchema, z.any().meta({ description: 'The end of the time range.' }))
      .exactOptional(),
  })
  .meta({ description: 'A range of between two set times' })
  .meta({ ref: 'TimeRange' })

export type TimeRange = z.infer<typeof TimeRangeSchema>

export const ListEngagementsRequestSchema = z
  .object({
    NextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({ description: 'The pagination token to continue to the next page of results.' }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z.any().meta({ description: 'The maximum number of engagements per page of results.' }),
      )
      .exactOptional(),
    IncidentId: z
      .intersection(
        IncidentIdSchema,
        z
          .any()
          .meta({
            description:
              "The Amazon Resource Name (ARN) of the incident you're listing engagements for.",
          }),
      )
      .exactOptional(),
    TimeRangeValue: z
      .intersection(
        TimeRangeSchema,
        z.any().meta({ description: 'The time range to lists engagements for an incident.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListEngagementsRequest' })

export type ListEngagementsRequest = z.infer<typeof ListEngagementsRequestSchema>

export const ReceiptTypeSchema = z
  .enum(['DELIVERED', 'ERROR', 'READ', 'SENT', 'STOP'])
  .meta({ ref: 'ReceiptType' })

export type ReceiptType = z.infer<typeof ReceiptTypeSchema>

export const ReceiptSchema = z
  .object({
    ContactChannelArn: z
      .intersection(
        SsmContactsArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the contact channel Incident Manager engaged.',
          }),
      )
      .exactOptional(),
    ReceiptType: z.intersection(
      ReceiptTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type follows the engagement cycle, <code>SENT</code>, <code>DELIVERED</code>, and <code>READ</code>.',
        }),
    ),
    ReceiptInfo: z
      .intersection(
        ReceiptInfoSchema,
        z.any().meta({ description: 'Information provided during the page acknowledgement.' }),
      )
      .exactOptional(),
    ReceiptTime: z.intersection(
      DateTimeSchema,
      z
        .any()
        .meta({
          description:
            'The time receipt was <code>SENT</code>, <code>DELIVERED</code>, or <code>READ</code>.',
        }),
    ),
  })
  .meta({ description: 'Records events during an engagement.' })
  .meta({ ref: 'Receipt' })

export type Receipt = z.infer<typeof ReceiptSchema>

export const ReceiptsListSchema = z.array(ReceiptSchema).meta({ ref: 'ReceiptsList' })

export type ReceiptsList = z.infer<typeof ReceiptsListSchema>

export const ListPageReceiptsResultSchema = z
  .object({
    NextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({ description: 'The pagination token to continue to the next page of results.' }),
      )
      .exactOptional(),
    Receipts: z
      .intersection(
        ReceiptsListSchema,
        z.any().meta({ description: 'A list of each acknowledgement.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListPageReceiptsResult' })

export type ListPageReceiptsResult = z.infer<typeof ListPageReceiptsResultSchema>

export const ListPageReceiptsRequestSchema = z
  .object({
    PageId: z.intersection(
      SsmContactsArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the engagement to a specific contact channel.',
        }),
    ),
    NextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({ description: 'The pagination token to continue to the next page of results.' }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({ description: 'The maximum number of acknowledgements per page of results.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListPageReceiptsRequest' })

export type ListPageReceiptsRequest = z.infer<typeof ListPageReceiptsRequestSchema>

export const StageIndexSchema = z.int().min(0).max(100).meta({ ref: 'StageIndex' })

export type StageIndex = z.infer<typeof StageIndexSchema>

export const ResolutionContactSchema = z
  .object({
    ContactArn: z.intersection(
      SsmContactsArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of a contact in the engagement resolution process. ',
        }),
    ),
    Type: z.intersection(
      ContactTypeSchema,
      z.any().meta({ description: 'The type of contact for a resolution step.' }),
    ),
    StageIndex: z
      .intersection(
        StageIndexSchema,
        z
          .any()
          .meta({ description: 'The stage in the escalation plan that resolves to this contact.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Information about the engagement resolution steps. The resolution starts from the first contact, which can be an escalation plan, then resolves to an on-call rotation, and finally to a personal contact.</p> <p>The <code>ResolutionContact</code> structure describes the information for each node or step in that process. It contains information about different contact types, such as the escalation, rotation, and personal contacts.</p>',
  })
  .meta({ ref: 'ResolutionContact' })

export type ResolutionContact = z.infer<typeof ResolutionContactSchema>

export const ResolutionListSchema = z.array(ResolutionContactSchema).meta({ ref: 'ResolutionList' })

export type ResolutionList = z.infer<typeof ResolutionListSchema>

export const ListPageResolutionsResultSchema = z
  .object({
    NextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token for the next set of items to return. Use this token to get the next set of results.',
          }),
      )
      .exactOptional(),
    PageResolutions: z.intersection(
      ResolutionListSchema,
      z.any().meta({ description: 'Information about the resolution for an engagement.' }),
    ),
  })
  .meta({ ref: 'ListPageResolutionsResult' })

export type ListPageResolutionsResult = z.infer<typeof ListPageResolutionsResultSchema>

export const ListPageResolutionsRequestSchema = z
  .object({
    NextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'A token to start the list. Use this token to get the next set of results.',
          }),
      )
      .exactOptional(),
    PageId: z.intersection(
      SsmContactsArnSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the contact engaged for the incident.',
        }),
    ),
  })
  .meta({ ref: 'ListPageResolutionsRequest' })

export type ListPageResolutionsRequest = z.infer<typeof ListPageResolutionsRequestSchema>

export const PageSchema = z
  .object({
    PageArn: z.intersection(
      SsmContactsArnSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the page to the contact channel.',
        }),
    ),
    EngagementArn: z.intersection(
      SsmContactsArnSchema,
      z.any().meta({ description: 'The ARN of the engagement that this page is part of.' }),
    ),
    ContactArn: z.intersection(
      SsmContactsArnSchema,
      z.any().meta({ description: 'The ARN of the contact that Incident Manager is engaging.' }),
    ),
    Sender: z.intersection(
      SenderSchema,
      z.any().meta({ description: 'The user that started the engagement.' }),
    ),
    IncidentId: z
      .intersection(
        IncidentIdSchema,
        z
          .any()
          .meta({ description: "The ARN of the incident that's engaging the contact channel." }),
      )
      .exactOptional(),
    SentTime: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({ description: 'The time that Incident Manager engaged the contact channel.' }),
      )
      .exactOptional(),
    DeliveryTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The time the message was delivered to the contact channel.' }),
      )
      .exactOptional(),
    ReadTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The time that the contact channel acknowledged engagement.' }),
      )
      .exactOptional(),
  })
  .meta({ description: "Incident Manager engaging a contact's contact channel." })
  .meta({ ref: 'Page' })

export type Page = z.infer<typeof PageSchema>

export const PagesListSchema = z.array(PageSchema).meta({ ref: 'PagesList' })

export type PagesList = z.infer<typeof PagesListSchema>

export const ListPagesByContactResultSchema = z
  .object({
    NextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({ description: 'The pagination token to continue to the next page of results.' }),
      )
      .exactOptional(),
    Pages: z.intersection(
      PagesListSchema,
      z.any().meta({ description: "The list of engagements to a contact's contact channel." }),
    ),
  })
  .meta({ ref: 'ListPagesByContactResult' })

export type ListPagesByContactResult = z.infer<typeof ListPagesByContactResultSchema>

export const ListPagesByContactRequestSchema = z
  .object({
    ContactId: z.intersection(
      SsmContactsArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the contact you are retrieving engagements for.',
        }),
    ),
    NextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({ description: 'The pagination token to continue to the next page of results.' }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of engagements to contact channels to list per page of results. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListPagesByContactRequest' })

export type ListPagesByContactRequest = z.infer<typeof ListPagesByContactRequestSchema>

export const ListPagesByEngagementResultSchema = z
  .object({
    NextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({ description: 'The pagination token to continue to the next page of results.' }),
      )
      .exactOptional(),
    Pages: z.intersection(
      PagesListSchema,
      z.any().meta({ description: 'The list of engagements to contact channels.' }),
    ),
  })
  .meta({ ref: 'ListPagesByEngagementResult' })

export type ListPagesByEngagementResult = z.infer<typeof ListPagesByEngagementResultSchema>

export const ListPagesByEngagementRequestSchema = z
  .object({
    EngagementId: z.intersection(
      SsmContactsArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the engagement.' }),
    ),
    NextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({ description: 'The pagination token to continue to the next page of results.' }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of engagements to contact channels to list per page of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListPagesByEngagementRequest' })

export type ListPagesByEngagementRequest = z.infer<typeof ListPagesByEngagementRequestSchema>

export const ShiftTypeSchema = z.enum(['REGULAR', 'OVERRIDDEN']).meta({ ref: 'ShiftType' })

export type ShiftType = z.infer<typeof ShiftTypeSchema>

export const ShiftDetailsSchema = z
  .object({
    OverriddenContactIds: z.intersection(
      SsmContactsArnListSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resources Names (ARNs) of the contacts who were replaced in a shift when an override was created. If the override is deleted, these contacts are restored to the shift.',
        }),
    ),
  })
  .meta({ description: 'Information about overrides to an on-call rotation shift.' })
  .meta({ ref: 'ShiftDetails' })

export type ShiftDetails = z.infer<typeof ShiftDetailsSchema>

export const RotationShiftSchema = z
  .object({
    ContactIds: z
      .intersection(
        SsmContactsArnListSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Names (ARNs) of the contacts who are part of the shift rotation. ',
          }),
      )
      .exactOptional(),
    StartTime: z.intersection(
      DateTimeSchema,
      z.any().meta({ description: 'The time a shift rotation begins.' }),
    ),
    EndTime: z.intersection(
      DateTimeSchema,
      z.any().meta({ description: 'The time a shift rotation ends.' }),
    ),
    Type: z
      .intersection(ShiftTypeSchema, z.any().meta({ description: 'The type of shift rotation.' }))
      .exactOptional(),
    ShiftDetails: z
      .intersection(
        ShiftDetailsSchema,
        z.any().meta({ description: 'Additional information about an on-call rotation shift.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a shift that belongs to an on-call rotation.' })
  .meta({ ref: 'RotationShift' })

export type RotationShift = z.infer<typeof RotationShiftSchema>

export const RotationShiftsSchema = z.array(RotationShiftSchema).meta({ ref: 'RotationShifts' })

export type RotationShifts = z.infer<typeof RotationShiftsSchema>

export const ListPreviewRotationShiftsResultSchema = z
  .object({
    RotationShifts: z
      .intersection(
        RotationShiftsSchema,
        z
          .any()
          .meta({
            description: 'Details about a rotation shift, including times, types, and contacts.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token for the next set of items to return. This token is used to get the next set of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListPreviewRotationShiftsResult' })

export type ListPreviewRotationShiftsResult = z.infer<typeof ListPreviewRotationShiftsResultSchema>

export const MemberSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(512)
  .meta({ ref: 'Member' })

export type Member = z.infer<typeof MemberSchema>

export const RotationPreviewMemberListSchema = z
  .array(MemberSchema)
  .min(1)
  .max(30)
  .meta({ ref: 'RotationPreviewMemberList' })

export type RotationPreviewMemberList = z.infer<typeof RotationPreviewMemberListSchema>

export const RotationOverridePreviewMemberListSchema = z
  .array(MemberSchema)
  .min(0)
  .max(30)
  .meta({ ref: 'RotationOverridePreviewMemberList' })

export type RotationOverridePreviewMemberList = z.infer<
  typeof RotationOverridePreviewMemberListSchema
>

export const PreviewOverrideSchema = z
  .object({
    NewMembers: z
      .intersection(
        RotationOverridePreviewMemberListSchema,
        z
          .any()
          .meta({
            description: 'Information about contacts to add to an on-call rotation override.',
          }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({ description: 'Information about the time a rotation override would begin.' }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'Information about the time a rotation override would end.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about contacts and times that an on-call override replaces.' })
  .meta({ ref: 'PreviewOverride' })

export type PreviewOverride = z.infer<typeof PreviewOverrideSchema>

export const OverrideListSchema = z.array(PreviewOverrideSchema).meta({ ref: 'OverrideList' })

export type OverrideList = z.infer<typeof OverrideListSchema>

export const ListPreviewRotationShiftsRequestSchema = z
  .object({
    RotationStartTime: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description:
              'The date and time a rotation would begin. The first shift is calculated from this date and time.',
          }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description:
              'Used to filter the range of calculated shifts before sending the response back to the user. ',
          }),
      )
      .exactOptional(),
    EndTime: z.intersection(
      DateTimeSchema,
      z.any().meta({ description: 'The date and time a rotation shift would end.' }),
    ),
    Members: z.intersection(
      RotationPreviewMemberListSchema,
      z.any().meta({ description: 'The contacts that would be assigned to a rotation.' }),
    ),
    TimeZoneId: z.intersection(
      TimeZoneIdSchema,
      z
        .any()
        .meta({
          description:
            'The time zone the rotation’s activity would be based on, in Internet Assigned Numbers Authority (IANA) format. For example: "America/Los_Angeles", "UTC", or "Asia/Seoul". ',
        }),
    ),
    Recurrence: z.intersection(
      RecurrenceSettingsSchema,
      z
        .any()
        .meta({
          description:
            'Information about how long a rotation would last before restarting at the beginning of the shift order.',
        }),
    ),
    Overrides: z
      .intersection(
        OverrideListSchema,
        z
          .any()
          .meta({
            description: 'Information about changes that would be made in a rotation override.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'A token to start the list. This token is used to get the next set of results.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of items to return for this call. The call also returns a token that can be specified in a subsequent call to get the next set of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListPreviewRotationShiftsRequest' })

export type ListPreviewRotationShiftsRequest = z.infer<
  typeof ListPreviewRotationShiftsRequestSchema
>

export const RotationOverrideSchema = z
  .object({
    RotationOverrideId: z.intersection(
      UuidSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the override to an on-call rotation.',
        }),
    ),
    NewContactIds: z.intersection(
      SsmContactsArnListSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Names (ARNs) of the contacts assigned to the override of the on-call rotation.',
        }),
    ),
    StartTime: z.intersection(
      DateTimeSchema,
      z.any().meta({ description: 'The time a rotation override begins.' }),
    ),
    EndTime: z.intersection(
      DateTimeSchema,
      z.any().meta({ description: 'The time a rotation override ends.' }),
    ),
    CreateTime: z.intersection(
      DateTimeSchema,
      z.any().meta({ description: 'The time a rotation override was created.' }),
    ),
  })
  .meta({ description: 'Information about an override specified for an on-call rotation.' })
  .meta({ ref: 'RotationOverride' })

export type RotationOverride = z.infer<typeof RotationOverrideSchema>

export const RotationOverridesSchema = z
  .array(RotationOverrideSchema)
  .meta({ ref: 'RotationOverrides' })

export type RotationOverrides = z.infer<typeof RotationOverridesSchema>

export const ListRotationOverridesResultSchema = z
  .object({
    RotationOverrides: z
      .intersection(
        RotationOverridesSchema,
        z.any().meta({ description: 'A list of rotation overrides in the specified time range.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token for the next set of items to return. Use this token to get the next set of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListRotationOverridesResult' })

export type ListRotationOverridesResult = z.infer<typeof ListRotationOverridesResultSchema>

export const ListRotationOverridesRequestSchema = z
  .object({
    RotationId: z.intersection(
      SsmContactsArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the rotation to retrieve information about.',
        }),
    ),
    StartTime: z.intersection(
      DateTimeSchema,
      z
        .any()
        .meta({
          description: 'The date and time for the beginning of a time range for listing overrides.',
        }),
    ),
    EndTime: z.intersection(
      DateTimeSchema,
      z
        .any()
        .meta({
          description: 'The date and time for the end of a time range for listing overrides.',
        }),
    ),
    NextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'A token to start the list. Use this token to get the next set of results.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListRotationOverridesRequest' })

export type ListRotationOverridesRequest = z.infer<typeof ListRotationOverridesRequestSchema>

export const ListRotationShiftsResultSchema = z
  .object({
    RotationShifts: z
      .intersection(
        RotationShiftsSchema,
        z.any().meta({ description: 'Information about shifts that meet the filter criteria.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token for the next set of items to return. Use this token to get the next set of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListRotationShiftsResult' })

export type ListRotationShiftsResult = z.infer<typeof ListRotationShiftsResultSchema>

export const ListRotationShiftsRequestSchema = z
  .object({
    RotationId: z.intersection(
      SsmContactsArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the rotation to retrieve shift information about. ',
        }),
    ),
    StartTime: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description:
              'The date and time for the beginning of the time range to list shifts for.',
          }),
      )
      .exactOptional(),
    EndTime: z.intersection(
      DateTimeSchema,
      z
        .any()
        .meta({
          description: 'The date and time for the end of the time range to list shifts for.',
        }),
    ),
    NextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'A token to start the list. Use this token to get the next set of results.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListRotationShiftsRequest' })

export type ListRotationShiftsRequest = z.infer<typeof ListRotationShiftsRequestSchema>

export const RotationSchema = z
  .object({
    RotationArn: z.intersection(
      SsmContactsArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the rotation.' }),
    ),
    Name: z.intersection(
      RotationNameSchema,
      z.any().meta({ description: 'The name of the rotation.' }),
    ),
    ContactIds: z
      .intersection(
        SsmContactsArnListSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Names (ARNs) of the contacts assigned to the rotation team.',
          }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date and time the rotation becomes active.' }),
      )
      .exactOptional(),
    TimeZoneId: z
      .intersection(
        TimeZoneIdSchema,
        z
          .any()
          .meta({
            description:
              'The time zone the rotation’s activity is based on, in Internet Assigned Numbers Authority (IANA) format. For example: "America/Los_Angeles", "UTC", or "Asia/Seoul". ',
          }),
      )
      .exactOptional(),
    Recurrence: z
      .intersection(
        RecurrenceSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Information about when an on-call rotation is in effect and how long the rotation period lasts.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a rotation in an on-call schedule.' })
  .meta({ ref: 'Rotation' })

export type Rotation = z.infer<typeof RotationSchema>

export const RotationsSchema = z.array(RotationSchema).meta({ ref: 'Rotations' })

export type Rotations = z.infer<typeof RotationsSchema>

export const ListRotationsResultSchema = z
  .object({
    NextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token for the next set of items to return. Use this token to get the next set of results.',
          }),
      )
      .exactOptional(),
    Rotations: z.intersection(
      RotationsSchema,
      z.any().meta({ description: 'Information about rotations that meet the filter criteria.' }),
    ),
  })
  .meta({ ref: 'ListRotationsResult' })

export type ListRotationsResult = z.infer<typeof ListRotationsResultSchema>

export const ListRotationsRequestSchema = z
  .object({
    RotationNamePrefix: z
      .intersection(
        RotationNameSchema,
        z
          .any()
          .meta({
            description:
              'A filter to include rotations in list results based on their common prefix. For example, entering prod returns a list of all rotation names that begin with <code>prod</code>, such as <code>production</code> and <code>prod-1</code>.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'A token to start the list. Use this token to get the next set of results.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListRotationsRequest' })

export type ListRotationsRequest = z.infer<typeof ListRotationsRequestSchema>

export const ListTagsForResourceResultSchema = z
  .object({
    Tags: z
      .intersection(
        TagsListSchema,
        z.any().meta({ description: 'The tags related to the contact or escalation plan.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListTagsForResourceResult' })

export type ListTagsForResourceResult = z.infer<typeof ListTagsForResourceResultSchema>

export const AmazonResourceNameSchema = z
  .string()
  .min(1)
  .max(1011)
  .meta({ ref: 'AmazonResourceName' })

export type AmazonResourceName = z.infer<typeof AmazonResourceNameSchema>

export const ListTagsForResourceRequestSchema = z
  .object({
    ResourceARN: z.intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) of the contact or escalation plan.' }),
    ),
  })
  .meta({ ref: 'ListTagsForResourceRequest' })

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const PutContactPolicyResultSchema = z.object({}).meta({ ref: 'PutContactPolicyResult' })

export type PutContactPolicyResult = z.infer<typeof PutContactPolicyResultSchema>

export const PutContactPolicyRequestSchema = z
  .object({
    ContactArn: z.intersection(
      SsmContactsArnSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) of the contact or escalation plan.' }),
    ),
    Policy: z.intersection(
      PolicySchema,
      z.any().meta({ description: 'Details of the resource policy.' }),
    ),
  })
  .meta({ ref: 'PutContactPolicyRequest' })

export type PutContactPolicyRequest = z.infer<typeof PutContactPolicyRequestSchema>

export const SendActivationCodeResultSchema = z.object({}).meta({ ref: 'SendActivationCodeResult' })

export type SendActivationCodeResult = z.infer<typeof SendActivationCodeResultSchema>

export const SendActivationCodeRequestSchema = z
  .object({
    ContactChannelId: z.intersection(
      SsmContactsArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the contact channel.' }),
    ),
  })
  .meta({ ref: 'SendActivationCodeRequest' })

export type SendActivationCodeRequest = z.infer<typeof SendActivationCodeRequestSchema>

export const StartEngagementResultSchema = z
  .object({
    EngagementArn: z.intersection(
      SsmContactsArnSchema,
      z.any().meta({ description: 'The ARN of the engagement.' }),
    ),
  })
  .meta({ ref: 'StartEngagementResult' })

export type StartEngagementResult = z.infer<typeof StartEngagementResultSchema>

export const StartEngagementRequestSchema = z
  .object({
    ContactId: z.intersection(
      SsmContactsArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the contact being engaged.' }),
    ),
    Sender: z.intersection(
      SenderSchema,
      z.any().meta({ description: 'The user that started the engagement.' }),
    ),
    Subject: z.intersection(
      SubjectSchema,
      z
        .any()
        .meta({
          description:
            'The secure subject of the message that was sent to the contact. Use this field for engagements to <code>VOICE</code> or <code>EMAIL</code>.',
        }),
    ),
    Content: z.intersection(
      ContentSchema,
      z
        .any()
        .meta({
          description:
            'The secure content of the message that was sent to the contact. Use this field for engagements to <code>VOICE</code> or <code>EMAIL</code>.',
        }),
    ),
    PublicSubject: z
      .intersection(
        PublicSubjectSchema,
        z
          .any()
          .meta({
            description:
              'The insecure subject of the message that was sent to the contact. Use this field for engagements to <code>SMS</code>.',
          }),
      )
      .exactOptional(),
    PublicContent: z
      .intersection(
        PublicContentSchema,
        z
          .any()
          .meta({
            description:
              'The insecure content of the message that was sent to the contact. Use this field for engagements to <code>SMS</code>.',
          }),
      )
      .exactOptional(),
    IncidentId: z
      .intersection(
        IncidentIdSchema,
        z.any().meta({ description: 'The ARN of the incident that the engagement is part of.' }),
      )
      .exactOptional(),
    IdempotencyToken: z
      .intersection(
        IdempotencyTokenSchema,
        z
          .any()
          .meta({
            description:
              'A token ensuring that the operation is called only once with the specified details.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'StartEngagementRequest' })

export type StartEngagementRequest = z.infer<typeof StartEngagementRequestSchema>

export const StopEngagementResultSchema = z.object({}).meta({ ref: 'StopEngagementResult' })

export type StopEngagementResult = z.infer<typeof StopEngagementResultSchema>

export const StopReasonSchema = z
  .string()
  .regex(/^[.\s\S]*$/)
  .max(255)
  .meta({ ref: 'StopReason' })

export type StopReason = z.infer<typeof StopReasonSchema>

export const StopEngagementRequestSchema = z
  .object({
    EngagementId: z.intersection(
      SsmContactsArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the engagement.' }),
    ),
    Reason: z
      .intersection(
        StopReasonSchema,
        z.any().meta({ description: "The reason that you're stopping the engagement." }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'StopEngagementRequest' })

export type StopEngagementRequest = z.infer<typeof StopEngagementRequestSchema>

export const TagResourceResultSchema = z.object({}).meta({ ref: 'TagResourceResult' })

export type TagResourceResult = z.infer<typeof TagResourceResultSchema>

export const TagResourceRequestSchema = z
  .object({
    ResourceARN: z.intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) of the contact or escalation plan.' }),
    ),
    Tags: z.intersection(
      TagsListSchema,
      z
        .any()
        .meta({
          description: 'A list of tags that you are adding to the contact or escalation plan.',
        }),
    ),
  })
  .meta({ ref: 'TagResourceRequest' })

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceResultSchema = z.object({}).meta({ ref: 'UntagResourceResult' })

export type UntagResourceResult = z.infer<typeof UntagResourceResultSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(0).max(50).meta({ ref: 'TagKeyList' })

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = z
  .object({
    ResourceARN: z.intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) of the contact or escalation plan.' }),
    ),
    TagKeys: z.intersection(
      TagKeyListSchema,
      z.any().meta({ description: 'The key of the tag that you want to remove.' }),
    ),
  })
  .meta({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateContactResultSchema = z.object({}).meta({ ref: 'UpdateContactResult' })

export type UpdateContactResult = z.infer<typeof UpdateContactResultSchema>

export const UpdateContactRequestSchema = z
  .object({
    ContactId: z.intersection(
      SsmContactsArnSchema,
      z
        .any()
        .meta({
          description:
            "The Amazon Resource Name (ARN) of the contact or escalation plan you're updating.",
        }),
    ),
    DisplayName: z
      .intersection(
        ContactNameSchema,
        z.any().meta({ description: 'The full name of the contact or escalation plan.' }),
      )
      .exactOptional(),
    Plan: z
      .intersection(
        PlanSchema,
        z
          .any()
          .meta({
            description:
              'A list of stages. A contact has an engagement plan with stages for specified contact channels. An escalation plan uses these stages to contact specified contacts.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateContactRequest' })

export type UpdateContactRequest = z.infer<typeof UpdateContactRequestSchema>

export const UpdateContactChannelResultSchema = z
  .object({})
  .meta({ ref: 'UpdateContactChannelResult' })

export type UpdateContactChannelResult = z.infer<typeof UpdateContactChannelResultSchema>

export const UpdateContactChannelRequestSchema = z
  .object({
    ContactChannelId: z.intersection(
      SsmContactsArnSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the contact channel you want to update.',
        }),
    ),
    Name: z
      .intersection(
        ChannelNameSchema,
        z.any().meta({ description: 'The name of the contact channel.' }),
      )
      .exactOptional(),
    DeliveryAddress: z
      .intersection(
        ContactChannelAddressSchema,
        z
          .any()
          .meta({
            description:
              'The details that Incident Manager uses when trying to engage the contact channel.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateContactChannelRequest' })

export type UpdateContactChannelRequest = z.infer<typeof UpdateContactChannelRequestSchema>

export const UpdateRotationResultSchema = z.object({}).meta({ ref: 'UpdateRotationResult' })

export type UpdateRotationResult = z.infer<typeof UpdateRotationResultSchema>

export const UpdateRotationRequestSchema = z
  .object({
    RotationId: z.intersection(
      SsmContactsArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the rotation to update.' }),
    ),
    ContactIds: z
      .intersection(
        RotationContactsArnListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Names (ARNs) of the contacts to include in the updated rotation. </p> <p>The order in which you list the contacts is their shift order in the rotation schedule.</p>',
          }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date and time the rotation goes into effect.' }),
      )
      .exactOptional(),
    TimeZoneId: z
      .intersection(
        TimeZoneIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The time zone to base the updated rotation’s activity on, in Internet Assigned Numbers Authority (IANA) format. For example: "America/Los_Angeles", "UTC", or "Asia/Seoul". For more information, see the <a href="https://www.iana.org/time-zones">Time Zone Database</a> on the IANA website.</p> <note> <p>Designators for time zones that don’t support Daylight Savings Time Rules, such as Pacific Standard Time (PST) and Pacific Daylight Time (PDT), aren\'t supported.</p> </note>',
          }),
      )
      .exactOptional(),
    Recurrence: z.intersection(
      RecurrenceSettingsSchema,
      z
        .any()
        .meta({
          description:
            'Information about how long the updated rotation lasts before restarting at the beginning of the shift order.',
        }),
    ),
  })
  .meta({ ref: 'UpdateRotationRequest' })

export type UpdateRotationRequest = z.infer<typeof UpdateRotationRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(z.string())
export const XAmzDateParamsSchema = resolver(z.string())
export const XAmzAlgorithmParamsSchema = resolver(z.string())
export const XAmzCredentialParamsSchema = resolver(z.string())
export const XAmzSecurityTokenParamsSchema = resolver(z.string())
export const XAmzSignatureParamsSchema = resolver(z.string())
export const XAmzSignedHeadersParamsSchema = resolver(z.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
