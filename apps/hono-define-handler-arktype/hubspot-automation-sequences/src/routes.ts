import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const NextPageSchema = type({
  after: type('string').describe(
    'A string token used as a cursor to fetch the next page of results.',
  ),
  'link?': type('string').describe(
    'A string URL that provides a direct link to the next page of results.',
  ),
}).describe(
  'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
)

export type NextPage = typeof NextPageSchema.infer

export const PreviousPageSchema = type({
  before: type('string').describe('A string token used to retrieve the previous page of results.'),
  'link?': type('string').describe('A string URL that points to the previous page of results.'),
}).describe(
  'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
)

export type PreviousPage = typeof PreviousPageSchema.infer

export const PagingSchema = type({ 'next?': NextPageSchema, 'prev?': PreviousPageSchema }).describe(
  'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
)

export type Paging = typeof PagingSchema.infer

export const PublicSequenceLiteResponseSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the sequence was created, in ISO 8601 format.'),
  'folderId?': type('string').describe(
    'The identifier of the folder containing the sequence, represented as a string.',
  ),
  id: type('string').describe('The unique identifier for the sequence, represented as a string.'),
  name: type('string').describe('The name of the sequence, represented as a string.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the sequence was last updated, in ISO 8601 format.'),
  userId: type('string').describe(
    'The unique identifier of the user associated with the sequence, represented as a string.',
  ),
})

export type PublicSequenceLiteResponse = typeof PublicSequenceLiteResponseSchema.infer

export const CollectionResponseWithTotalPublicSequenceLiteResponseSchema = type({
  'paging?': PagingSchema,
  results: type(PublicSequenceLiteResponseSchema)
    .array()
    .describe('An array of sequence objects, each represented by a PublicSequenceLiteResponse.'),
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of sequences available. It is an integer value.',
  ),
})

export type CollectionResponseWithTotalPublicSequenceLiteResponse =
  typeof CollectionResponseWithTotalPublicSequenceLiteResponseSchema.infer

export const EmailSettingsResponseSchema = type({
  criteria: type("'ALL' | 'NONE'").describe(
    "A string representing the criteria for email settings. Valid values include 'ALL' and 'NONE'.",
  ),
  sellingStrategy: type("'ACCOUNT_BASED' | 'LEAD_BASED'").describe(
    "A string indicating the selling strategy for email settings. Valid values are 'LEAD_BASED' and 'ACCOUNT_BASED'.",
  ),
})

export type EmailSettingsResponse = typeof EmailSettingsResponseSchema.infer

export const ErrorDetailSchema = type({
  'code?': type('string').describe(
    'The status code associated with the error detail, indicating the type of error encountered.',
  ),
  'context?': type({ '[string]': 'string[]' }).describe(
    'Context about the error condition, provided as an object with additional properties. This can include specific details such as missing scopes.',
  ),
  'in?': type('string').describe(
    'The name of the field or parameter in which the error was found. This provides context about where the error occurred.',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate. This is a required field.',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error, helping to further classify the error.',
  ),
}).describe(
  'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
)

export type ErrorDetail = typeof ErrorDetailSchema.infer

export const ErrorSchema = type({
  category: type('string').describe(
    'The error category, indicating the general type of error that occurred.',
  ),
  'context?': type({ '[string]': 'string[]' }).describe(
    'Context about the error condition, represented as an object with additional properties that are arrays of strings.',
  ),
  correlationId: type('string.uuid').describe(
    'A unique identifier for the request. Include this value with any error reports or support tickets. It is formatted as a UUID.',
  ),
  'errors?': type(ErrorDetailSchema)
    .array()
    .describe(
      'Further information about the error, represented as an array of ErrorDetail objects.',
    ),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs containing documentation about the error or recommended remediation steps.',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate.',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error.',
  ),
}).describe(
  'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
)

export type Error = typeof ErrorSchema.infer

export const MeetingSettingsResponseSchema = type({
  criteria: type("'ALL' | 'NONE'").describe(
    "Specifies the criteria for meetings, with valid values being 'ALL' or 'NONE'.",
  ),
  sellingStrategy: type("'ACCOUNT_BASED' | 'LEAD_BASED'").describe(
    "Indicates the selling strategy employed, which can be either 'LEAD_BASED' or 'ACCOUNT_BASED'.",
  ),
})

export type MeetingSettingsResponse = typeof MeetingSettingsResponseSchema.infer

export const PublicSequenceStepDependencyResponseSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when this dependency was created, in ISO 8601 format.'),
  dependencyType: type("'ADAPTIVE_COMPLETION' | 'MANUAL_PAUSE' | 'TASK_COMPLETION'").describe(
    "The type of dependency, which can be either 'TASK_COMPLETION' or 'MANUAL_PAUSE'.",
  ),
  id: type('string').describe('The unique identifier for this dependency.'),
  reliesOnSequenceStepId: type('string').describe(
    'The unique identifier of the sequence step that this dependency relies on.',
  ),
  reliesOnStepOrder: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The order number of the step that this dependency relies on.',
  ),
  requiredBySequenceStepId: type('string').describe(
    'The unique identifier of the sequence step that requires this dependency.',
  ),
  requiredByStepOrder: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The order number of the step that requires this dependency.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when this dependency was last updated, in ISO 8601 format.'),
})

export type PublicSequenceStepDependencyResponse =
  typeof PublicSequenceStepDependencyResponseSchema.infer

export const PublicSequenceSettingsResponseSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the sequence settings were created, in ISO 8601 format.'),
  eligibleFollowUpDays: type("'BUSINESS_DAYS' | 'EVERYDAY' | 'WEEKDAYS_ONLY'").describe(
    "Specifies the days eligible for follow-ups. Valid values include 'EVERYDAY', 'BUSINESS_DAYS', and 'WEEKDAYS_ONLY'.",
  ),
  id: type('string').describe('The unique identifier for the sequence settings.'),
  individualTaskRemindersEnabled: type('boolean').describe(
    'A boolean indicating whether individual task reminders are enabled.',
  ),
  sellingStrategy: type("'ACCOUNT_BASED' | 'LEAD_BASED'").describe(
    "The strategy used for selling, which can be either 'LEAD_BASED' or 'ACCOUNT_BASED'.",
  ),
  sendWindowEndMinute: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The ending minute of the window during which emails can be sent, represented as an integer.',
  ),
  sendWindowStartMinute: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The starting minute of the window during which emails can be sent, represented as an integer.',
  ),
  taskReminderMinute: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The minute at which task reminders are sent, represented as an integer.',
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the sequence settings were last updated, in ISO 8601 format.'),
})

export type PublicSequenceSettingsResponse = typeof PublicSequenceSettingsResponseSchema.infer

export const PublicEmailPatternResponseSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when this email pattern was created, in ISO 8601 format.'),
  id: type('string').describe('The unique identifier for this email pattern. It is a string.'),
  templateId: type('string').describe(
    'The identifier of the email template associated with this pattern. It is a string.',
  ),
  'threadEmailToStepOrder?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'An integer representing the order of the step to which this email pattern is threaded.',
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when this email pattern was last updated, in ISO 8601 format.'),
})

export type PublicEmailPatternResponse = typeof PublicEmailPatternResponseSchema.infer

export const PublicTaskPatternResponseV2Schema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when this task pattern was created, in ISO 8601 format.'),
  id: type('string').describe('The unique identifier for this task pattern.'),
  'notes?': type('string').describe('Additional notes or description associated with the task.'),
  'queueId?': type('string').describe('The identifier for the queue to which this task belongs.'),
  'subject?': type('string').describe('The subject or title of the task.'),
  taskPriority: type("'HIGH' | 'LOW' | 'MEDIUM' | 'NONE'").describe(
    "The priority level of the task, with valid values being 'NONE', 'HIGH', 'MEDIUM', or 'LOW'.",
  ),
  taskType: type(
    "'CALL' | 'EMAIL' | 'LINKED_IN_CONNECT' | 'LINKED_IN_MESSAGE' | 'MEETING' | 'TODO'",
  ).describe(
    "The type of task, which can be one of the following: 'CALL', 'MEETING', 'EMAIL', 'TODO', 'LINKED_IN_CONNECT', or 'LINKED_IN_MESSAGE'.",
  ),
  'templateId?': type('string').describe('The identifier for the template used in this task.'),
  'threadEmailToStepOrder?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('An integer representing the order of the step to which this email thread relates.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when this task pattern was last updated, in ISO 8601 format.'),
})

export type PublicTaskPatternResponseV2 = typeof PublicTaskPatternResponseV2Schema.infer

export const PublicSequenceStepResponseV2Schema = type({
  actionType: type("'ADAPTIVE_CONTAINER' | 'EMAIL' | 'FINISH_ENROLLMENT' | 'TASK'").describe(
    "The type of action to be performed in this step. Valid values include 'EMAIL', 'TASK', and 'FINISH_ENROLLMENT'.",
  ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when this step was created, in ISO 8601 format.'),
  delayMillis: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The delay before this step is executed, specified in milliseconds.'),
  'emailPattern?': PublicEmailPatternResponseSchema,
  id: type('string').describe('The unique identifier for this sequence step.'),
  stepOrder: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer indicating the order of this step within the sequence.',
  ),
  'taskPattern?': PublicTaskPatternResponseV2Schema,
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when this step was last updated, in ISO 8601 format.'),
})

export type PublicSequenceStepResponseV2 = typeof PublicSequenceStepResponseV2Schema.infer

export const PublicSequenceResponseV2Schema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the sequence was created, in ISO 8601 format.'),
  dependencies: type(PublicSequenceStepDependencyResponseSchema)
    .array()
    .describe(
      'An array of dependencies between steps in the sequence, each represented by a PublicSequenceStepDependencyResponse object.',
    ),
  'folderId?': type('string').describe('The identifier for the folder containing the sequence.'),
  id: type('string').describe('The unique identifier for the sequence.'),
  name: type('string').describe('The name of the sequence.'),
  'settings?': PublicSequenceSettingsResponseSchema,
  steps: type(PublicSequenceStepResponseV2Schema)
    .array()
    .describe(
      'An array of steps included in the sequence, each represented by a PublicSequenceStepResponseV2 object.',
    ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the sequence was last updated, in ISO 8601 format.'),
  userId: type('string').describe('The unique identifier of the user who owns the sequence.'),
})

export type PublicSequenceResponseV2 = typeof PublicSequenceResponseV2Schema.infer

export const PublicCreateSequenceUserViewResponseSchema = type({
  'email?': type('string').describe('The email address of the user. It is a string.'),
  'firstName?': type('string').describe('The first name of the user. It is a string.'),
  'lastName?': type('string').describe('The last name of the user. It is a string.'),
})

export type PublicCreateSequenceUserViewResponse =
  typeof PublicCreateSequenceUserViewResponseSchema.infer

export const PublicCreateSequenceResponseSchema = type({
  sequence: PublicSequenceResponseV2Schema,
  'userView?': PublicCreateSequenceUserViewResponseSchema,
})

export type PublicCreateSequenceResponse = typeof PublicCreateSequenceResponseSchema.infer

export const PublicSequenceCompanyMetricsResponseSchema = type({
  companiesEngaged: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The number of companies that have engaged with the sequence. An integer in int64 format.',
    ),
  companiesEnrolled: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The number of companies that have been enrolled in the sequence. An integer in int64 format.',
    ),
  companiesScheduledMeeting: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The number of companies that have scheduled a meeting as a result of the sequence. An integer in int64 format.',
    ),
  contactsEnrolledWithCompanyId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The number of contacts enrolled in the sequence that are associated with a company ID. An integer in int64 format.',
    ),
})

export type PublicSequenceCompanyMetricsResponse =
  typeof PublicSequenceCompanyMetricsResponseSchema.infer

export const PublicSequenceEmailPatternRequestSchema = type({
  templateId: type('string').describe(
    'The unique identifier for the email template to be used. It is a string and is required.',
  ),
  'threadEmailToStepOrder?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'An integer indicating the step order to which the email should be threaded. This property is optional.',
  ),
})

export type PublicSequenceEmailPatternRequest = typeof PublicSequenceEmailPatternRequestSchema.infer

export const PublicSequenceEngagementTriggersRequestSchema = type({
  'numberOfClicks?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the number of times links within an email must be clicked to trigger an engagement action.',
  ),
  'numberOfOpens?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the number of times an email must be opened to trigger an engagement action.',
  ),
})

export type PublicSequenceEngagementTriggersRequest =
  typeof PublicSequenceEngagementTriggersRequestSchema.infer

export const PublicSequenceEnrollmentLiteResponseSchema = type({
  enrolledAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time when the contact was enrolled in the sequence, in ISO 8601 format.',
  ),
  id: type('string').describe('The unique identifier for the sequence enrollment.'),
  toEmail: type('string').describe(
    'The email address of the contact who is enrolled in the sequence.',
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time when the sequence enrollment was last updated, in ISO 8601 format.',
  ),
})

export type PublicSequenceEnrollmentLiteResponse =
  typeof PublicSequenceEnrollmentLiteResponseSchema.infer

export const PublicSequenceEnrollmentRequestSchema = type({
  contactId: type('string').describe(
    'The unique identifier of the contact to be enrolled in the sequence. It is a string.',
  ),
  'senderAliasAddress?': type('string').describe(
    "An optional alias email address that can be used as the sender's address. It is a string.",
  ),
  senderEmail: type('string').describe(
    'The email address of the sender responsible for the sequence enrollment. It is a string.',
  ),
  sequenceId: type('string').describe(
    'The unique identifier of the sequence in which the contact is to be enrolled. It is a string.',
  ),
})

export type PublicSequenceEnrollmentRequest = typeof PublicSequenceEnrollmentRequestSchema.infer

export const PublicSequenceEnrollmentResponseSchema = type({
  enrolledAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time when the contact was enrolled in the sequence, in ISO 8601 format.',
  ),
  enrolledBy: type('string').describe(
    'The unique identifier of the user who enrolled the contact in the sequence.',
  ),
  enrolledByEmail: type('string').describe(
    'The email address of the user who enrolled the contact in the sequence.',
  ),
  id: type('string').describe('The unique identifier for the sequence enrollment.'),
  sequenceId: type('string').describe(
    'The unique identifier of the sequence in which the contact is enrolled.',
  ),
  sequenceName: type('string').describe(
    'The name of the sequence in which the contact is enrolled.',
  ),
  toEmail: type('string').describe('The email address of the contact enrolled in the sequence.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time when the sequence enrollment was last updated, in ISO 8601 format.',
  ),
})

export type PublicSequenceEnrollmentResponse = typeof PublicSequenceEnrollmentResponseSchema.infer

export const PublicSequenceEnrollmentStatusByStepResponseSchema = type({
  count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'An integer in int64 format representing the number of enrollments at the current step.',
    ),
  currentStepOrder: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer indicating the order of the current step in the sequence.',
  ),
  enrollmentStatus: type('string').describe(
    'A string representing the status of the enrollment at the current step.',
  ),
})

export type PublicSequenceEnrollmentStatusByStepResponse =
  typeof PublicSequenceEnrollmentStatusByStepResponseSchema.infer

export const PublicSequenceStepPerformanceResponseSchema = type({
  calls: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('An integer (int64) representing the number of calls made in this step.'),
  callsConnected: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'An integer (int64) indicating the number of calls that were successfully connected in this step.',
    ),
  clicked: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'An integer (int64) showing the number of times links in emails from this step have been clicked.',
    ),
  executionCount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('An integer (int64) indicating the number of times this step has been executed.'),
  meetingsBooked: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'An integer (int64) representing the number of meetings booked as a result of this step.',
    ),
  onTimeTaskCompletionCount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'An integer (int64) representing the number of tasks completed on time in this step.',
    ),
  onTimeTaskCompletionSum: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('An integer (int64) indicating the sum of on-time task completions for this step.'),
  opened: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'An integer (int64) indicating how many times emails from this step have been opened.',
    ),
  'personalizationRateAvg?': type('number').describe(
    'A number representing the average personalization rate for this step.',
  ),
  personalizationRateCount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('An integer (int64) indicating the count of personalized actions in this step.'),
  replied: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'An integer (int64) representing the number of replies received from emails sent in this step.',
    ),
  stepKey: type('string').describe('A string that uniquely identifies the step.'),
  stepOrder: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the order of the step within the sequence.',
  ),
  tasksCompleted: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('An integer (int64) indicating the number of tasks completed in this step.'),
})

export type PublicSequenceStepPerformanceResponse =
  typeof PublicSequenceStepPerformanceResponseSchema.infer

export const PublicSequencePerformanceSummaryResponseSchema = type({
  'associatedDeals?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The number of deals associated with the sequence. Represented as an integer in int64 format.',
    ),
  bounced: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The number of emails in the sequence that bounced. Represented as an integer in int64 format.',
    ),
  clicked: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The number of times links in the sequence emails have been clicked. Represented as an integer in int64 format.',
    ),
  contacts: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The total number of contacts associated with the sequence. Represented as an integer in int64 format.',
    ),
  'dealsClosed?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The number of deals closed as a result of the sequence. Represented as an integer in int64 format.',
    ),
  engaged: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The number of contacts who engaged with the sequence. Represented as an integer in int64 format.',
    ),
  enrolled: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The number of contacts enrolled in the sequence. Represented as an integer in int64 format.',
    ),
  meetingsBooked: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The number of meetings booked as a result of the sequence. Represented as an integer in int64 format.',
    ),
  noResponse: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The number of contacts who did not respond to the sequence. Represented as an integer in int64 format.',
    ),
  opened: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The number of times emails in the sequence have been opened. Represented as an integer in int64 format.',
    ),
  replied: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The number of replies received from emails in the sequence. Represented as an integer in int64 format.',
    ),
  'totalRevenue?': type('number').describe(
    'The total revenue generated from the sequence. Represented as a number.',
  ),
  unsubscribed: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The number of contacts who unsubscribed from the sequence. Represented as an integer in int64 format.',
    ),
})

export type PublicSequencePerformanceSummaryResponse =
  typeof PublicSequencePerformanceSummaryResponseSchema.infer

export const PublicSequenceTimelinePointResponseSchema = type({
  enrolledAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The time at which the enrollment occurred, represented as a Unix timestamp in milliseconds.',
    ),
  enrollments: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The total number of enrollments recorded at this point in the sequence timeline. Represented as an integer.',
    ),
  meetingsBooked: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The number of meetings booked at this point in the sequence timeline. Represented as an integer.',
    ),
})

export type PublicSequenceTimelinePointResponse =
  typeof PublicSequenceTimelinePointResponseSchema.infer

export const PublicSequencePerformanceResponseSchema = type({
  'companyMetrics?': PublicSequenceCompanyMetricsResponseSchema,
  sequenceId: type('string').describe(
    'The unique identifier for the sequence, represented as a string.',
  ),
  statusByStep: type(PublicSequenceEnrollmentStatusByStepResponseSchema)
    .array()
    .describe(
      'An array of objects detailing the enrollment status for each step in the sequence, including the count and current step order.',
    ),
  steps: type(PublicSequenceStepPerformanceResponseSchema)
    .array()
    .describe(
      'An array of objects, each representing the performance metrics for individual steps within the sequence.',
    ),
  summary: PublicSequencePerformanceSummaryResponseSchema,
  timeline: type(PublicSequenceTimelinePointResponseSchema)
    .array()
    .describe(
      'An array of objects representing points in time with specific performance metrics, such as enrollments and meetings booked.',
    ),
})

export type PublicSequencePerformanceResponse = typeof PublicSequencePerformanceResponseSchema.infer

export const PublicSequenceStepDependencyRequestSchema = type({
  branchNumber: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer indicating the branch number associated with the dependency.',
  ),
  dependencyType: type("'ADAPTIVE_COMPLETION' | 'MANUAL_PAUSE' | 'TASK_COMPLETION'").describe(
    "A string indicating the type of dependency. Valid values include 'TASK_COMPLETION' and 'MANUAL_PAUSE'.",
  ),
  reliesOnStepOrder: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the order of the step that is relied upon by another step.',
  ),
  requiredByStepOrder: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('An integer representing the order of the step that requires the dependency.'),
})

export type PublicSequenceStepDependencyRequest =
  typeof PublicSequenceStepDependencyRequestSchema.infer

export const UnenrollmentSettingsResponseSchema = type({
  emailSettings: EmailSettingsResponseSchema,
  meetingSettings: MeetingSettingsResponseSchema,
})

export type UnenrollmentSettingsResponse = typeof UnenrollmentSettingsResponseSchema.infer

export const PublicSequenceSettingsRequestSchema = type({
  eligibleFollowUpDays: type("'BUSINESS_DAYS' | 'EVERYDAY' | 'WEEKDAYS_ONLY'").describe(
    "Specifies the days on which follow-ups are eligible to be sent. Valid values include 'EVERYDAY', 'BUSINESS_DAYS', and 'WEEKDAYS_ONLY'.",
  ),
  individualTaskRemindersEnabled: type('boolean').describe(
    'A boolean indicating whether individual task reminders are enabled.',
  ),
  sellingStrategy: type("'ACCOUNT_BASED' | 'LEAD_BASED'").describe(
    "Defines the selling strategy to be used. Valid values include 'LEAD_BASED' and 'ACCOUNT_BASED'.",
  ),
  sendWindowEndMinute: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'An integer representing the end minute of the window during which emails can be sent.',
  ),
  sendWindowStartMinute: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'An integer representing the start minute of the window during which emails can be sent.',
  ),
  taskCreationMinute: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer indicating the minute at which tasks should be created.',
  ),
  taskReminderMinute: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer indicating the minute at which task reminders should be sent.',
  ),
  unenrollmentSettings: UnenrollmentSettingsResponseSchema,
  useThreadedFollowUps: type('boolean').describe(
    'A boolean indicating whether follow-ups should be threaded.',
  ),
})

export type PublicSequenceSettingsRequest = typeof PublicSequenceSettingsRequestSchema.infer

export const PublicSequenceTaskPatternRequestSchema = type({
  'notes?': type('string').describe(
    'A string containing additional notes or details about the task.',
  ),
  'queueId?': type('string').describe(
    'A string identifier for the queue to which the task belongs.',
  ),
  'subject?': type('string').describe('A string representing the subject of the task.'),
  taskPriority: type("'HIGH' | 'LOW' | 'MEDIUM' | 'NONE'").describe(
    "The priority level of the task. Valid values include 'NONE', 'HIGH', 'MEDIUM', and 'LOW'.",
  ),
  taskType: type(
    "'CALL' | 'EMAIL' | 'LINKED_IN_CONNECT' | 'LINKED_IN_MESSAGE' | 'MEETING' | 'TODO'",
  ).describe(
    "The type of task to be performed. Valid values include 'CALL', 'MEETING', 'EMAIL', 'TODO', 'LINKED_IN_CONNECT', and 'LINKED_IN_MESSAGE'.",
  ),
  'templateId?': type('string').describe(
    'A string identifier for the template associated with the task.',
  ),
  'threadEmailToStepOrder?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'An integer representing the order of the step to which the email should be threaded.',
  ),
})

export type PublicSequenceTaskPatternRequest = typeof PublicSequenceTaskPatternRequestSchema.infer

export const PublicSequenceStepVariantRequestSchema = type({
  activated: type('boolean').describe('A boolean indicating whether this variant is active.'),
  'emailPattern?': PublicSequenceEmailPatternRequestSchema,
  'taskPattern?': PublicSequenceTaskPatternRequestSchema,
  variantOrdinal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer indicating the order of this variant among other variants of the same step.',
  ),
})

export type PublicSequenceStepVariantRequest = typeof PublicSequenceStepVariantRequestSchema.infer

export const PublicSequenceStepRequestSchema = type({
  actionType: type("'ADAPTIVE_CONTAINER' | 'EMAIL' | 'FINISH_ENROLLMENT' | 'TASK'").describe(
    "A string indicating the type of action to be performed in this step. Valid values include 'EMAIL', 'TASK', and 'FINISH_ENROLLMENT'.",
  ),
  branchNumber: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the branch number of this step, used for branching logic in sequences.',
  ),
  delayMillis: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('An integer representing the delay in milliseconds before this step is executed.'),
  'delayMillisMax?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('An integer specifying the maximum delay in milliseconds for this step.'),
  'delayMillisMin?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('An integer specifying the minimum delay in milliseconds for this step.'),
  dynamic: type('boolean').describe(
    'A boolean indicating whether the step is dynamic, allowing for conditional execution based on certain criteria.',
  ),
  'emailPattern?': PublicSequenceEmailPatternRequestSchema,
  stepOrder: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer indicating the order of the step within the sequence.',
  ),
  'taskPattern?': PublicSequenceTaskPatternRequestSchema,
  variants: type(PublicSequenceStepVariantRequestSchema)
    .array()
    .describe(
      'An array of PublicSequenceStepVariantRequest objects, each representing a variant of this step.',
    ),
})

export type PublicSequenceStepRequest = typeof PublicSequenceStepRequestSchema.infer

export const PublicSequenceRequestSchema = type({
  dependencies: type(PublicSequenceStepDependencyRequestSchema)
    .array()
    .describe(
      'An array of dependencies between sequence steps, each defined by the PublicSequenceStepDependencyRequest schema.',
    ),
  dynamic: type('boolean').describe('A boolean indicating whether the sequence is dynamic.'),
  'engagementTriggers?': PublicSequenceEngagementTriggersRequestSchema,
  'folderId?': type('string').describe(
    'The identifier of the folder where the sequence is stored. It is a string.',
  ),
  name: type('string').describe('The name of the sequence. It is a string.'),
  settings: PublicSequenceSettingsRequestSchema,
  steps: type(PublicSequenceStepRequestSchema)
    .array()
    .describe(
      'An array of steps in the sequence, each defined by the PublicSequenceStepRequest schema.',
    ),
})

export type PublicSequenceRequest = typeof PublicSequenceRequestSchema.infer

export const PublicTaskPatternResponseSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when this task pattern was created, in ISO 8601 format.'),
  id: type('string').describe('The unique identifier for this task pattern.'),
  'notes?': type('string').describe(
    'Additional notes related to the task, represented as a string.',
  ),
  'queueId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the ID of the queue to which this task belongs.',
  ),
  'subject?': type('string').describe('The subject of the task, represented as a string.'),
  taskPriority: type("'HIGH' | 'LOW' | 'MEDIUM' | 'NONE'").describe(
    "The priority level of the task, with valid values including 'NONE', 'HIGH', 'MEDIUM', and 'LOW'.",
  ),
  taskType: type(
    "'CALL' | 'EMAIL' | 'LINKED_IN_CONNECT' | 'LINKED_IN_MESSAGE' | 'MEETING' | 'TODO'",
  ).describe(
    "The type of task, with valid values including 'CALL', 'MEETING', 'EMAIL', 'TODO', 'LINKED_IN_CONNECT', and 'LINKED_IN_MESSAGE'.",
  ),
  'templateId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('An integer representing the ID of the template associated with this task.'),
  'threadEmailToStepOrder?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('An integer indicating the step order to which this email task is threaded.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when this task pattern was last updated, in ISO 8601 format.'),
})

export type PublicTaskPatternResponse = typeof PublicTaskPatternResponseSchema.infer

export const PublicSequenceStepResponseSchema = type({
  actionType: type("'ADAPTIVE_CONTAINER' | 'EMAIL' | 'FINISH_ENROLLMENT' | 'TASK'").describe(
    "The type of action to be performed in this step. Valid values include 'EMAIL', 'TASK', and 'FINISH_ENROLLMENT'.",
  ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when this step was created, in ISO 8601 format.'),
  delayMillis: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The delay before executing this step, specified in milliseconds as a 64-bit integer.',
    ),
  'emailPattern?': PublicEmailPatternResponseSchema,
  id: type('string').describe(
    'The unique identifier for this sequence step, represented as a string.',
  ),
  stepOrder: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer indicating the order of this step within the sequence.',
  ),
  'taskPattern?': PublicTaskPatternResponseSchema,
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when this step was last updated, in ISO 8601 format.'),
})

export type PublicSequenceStepResponse = typeof PublicSequenceStepResponseSchema.infer

export const PublicSequenceResponseSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the sequence was created, in ISO 8601 format.'),
  dependencies: type(PublicSequenceStepDependencyResponseSchema)
    .array()
    .describe(
      'An array of dependencies between sequence steps, each represented by a PublicSequenceStepDependencyResponse object.',
    ),
  'folderId?': type('string').describe(
    'The unique identifier for the folder containing the sequence.',
  ),
  id: type('string').describe('The unique identifier for the sequence.'),
  name: type('string').describe('The name of the sequence.'),
  'settings?': PublicSequenceSettingsResponseSchema,
  steps: type(PublicSequenceStepResponseSchema)
    .array()
    .describe(
      'An array of steps included in the sequence, each represented by a PublicSequenceStepResponse object.',
    ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the sequence was last updated, in ISO 8601 format.'),
  userId: type('string').describe('The unique identifier of the user who owns the sequence.'),
})

export type PublicSequenceResponse = typeof PublicSequenceResponseSchema.infer

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: {
        'automation.sequences.create': '',
        'automation.sequences.delete': '',
        'automation.sequences.edit': '',
        'automation.sequences.enrollments.write': '',
        'automation.sequences.read': '',
        'automation.sequences.write': '',
      },
    },
  },
  'x-hubspot-app-availability': {
    'automation.sequences.create': { user: ['public', 'private'], developer: false },
    'automation.sequences.delete': { user: ['public', 'private'], developer: false },
    'automation.sequences.edit': { user: ['public', 'private'], developer: false },
    'automation.sequences.enrollments.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'automation.sequences.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'automation.sequences.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const getAutomationSequences202609Handler = defineHandler({
  query: {
    '~standard': type({
      userId: 'string',
      'after?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'name?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': CollectionResponseWithTotalPublicSequenceLiteResponseSchema['~standard'],
  },
})

export const postAutomationSequences202609EnrollmentsHandler = defineHandler({
  query: { '~standard': type({ userId: 'string' })['~standard'] },
  json: { '~standard': PublicSequenceEnrollmentRequestSchema['~standard'] },
  response: { '~standard': PublicSequenceEnrollmentLiteResponseSchema['~standard'] },
})

export const getAutomationSequences202609EnrollmentsContactContactIdHandler = defineHandler({
  param: { '~standard': type({ contactId: 'string' })['~standard'] },
  response: { '~standard': PublicSequenceEnrollmentResponseSchema['~standard'] },
})

export const postAutomationSequences202609ServiceaccountsEnrollmentsHandler = defineHandler({
  json: { '~standard': PublicSequenceEnrollmentRequestSchema['~standard'] },
  response: { '~standard': PublicSequenceEnrollmentLiteResponseSchema['~standard'] },
})

export const getAutomationSequences202609ServiceaccountsSequencesHandler = defineHandler({
  query: {
    '~standard': type({
      'after?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'name?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': CollectionResponseWithTotalPublicSequenceLiteResponseSchema['~standard'],
  },
})

export const postAutomationSequences202609ServiceaccountsSequencesHandler = defineHandler({
  json: { '~standard': PublicSequenceRequestSchema['~standard'] },
  response: { '~standard': PublicCreateSequenceResponseSchema['~standard'] },
})

export const getAutomationSequences202609ServiceaccountsSequencesSequenceIdHandler = defineHandler({
  param: { '~standard': type({ sequenceId: 'string' })['~standard'] },
  response: { '~standard': PublicSequenceResponseV2Schema['~standard'] },
})

export const putAutomationSequences202609ServiceaccountsSequencesSequenceIdHandler = defineHandler({
  param: { '~standard': type({ sequenceId: 'string' })['~standard'] },
  json: { '~standard': PublicSequenceRequestSchema['~standard'] },
  response: { '~standard': PublicSequenceResponseV2Schema['~standard'] },
})

export const deleteAutomationSequences202609ServiceaccountsSequencesSequenceIdHandler =
  defineHandler({
    param: { '~standard': type({ sequenceId: 'string' })['~standard'] },
    query: {
      '~standard': type({
        'overrideActiveEnrollment?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      })['~standard'],
    },
  })

export const getAutomationSequences202609ServiceaccountsSequencesSequenceIdPerformanceHandler =
  defineHandler({
    param: { '~standard': type({ sequenceId: 'string' })['~standard'] },
    query: { '~standard': type({ 'timelineInterval?': 'string' })['~standard'] },
    response: { '~standard': PublicSequencePerformanceResponseSchema['~standard'] },
  })

export const getAutomationSequences202609SequenceIdHandler = defineHandler({
  param: { '~standard': type({ sequenceId: 'string' })['~standard'] },
  query: { '~standard': type({ userId: 'string' })['~standard'] },
  response: { '~standard': PublicSequenceResponseSchema['~standard'] },
})
