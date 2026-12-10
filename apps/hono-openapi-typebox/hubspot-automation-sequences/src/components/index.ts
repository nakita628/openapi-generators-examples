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

export const NextPageSchema = Type.Object(
  {
    after: Type.String({
      description: 'A string token used as a cursor to fetch the next page of results.',
      examples: [null],
    }),
    link: Type.Optional(
      Type.String({
        description: 'A string URL that provides a direct link to the next page of results.',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'NextPage',
    description:
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
    examples: [null],
  },
)

export type NextPage = Static<typeof NextPageSchema>

export const PreviousPageSchema = Type.Object(
  {
    before: Type.String({
      description: 'A string token used to retrieve the previous page of results.',
      examples: [null],
    }),
    link: Type.Optional(
      Type.String({
        description: 'A string URL that points to the previous page of results.',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'PreviousPage',
    description:
      'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
    examples: [null],
  },
)

export type PreviousPage = Static<typeof PreviousPageSchema>

export const PagingSchema = Type.Object(
  { next: Type.Optional(NextPageSchema), prev: Type.Optional(PreviousPageSchema) },
  {
    ref: 'Paging',
    description:
      'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
    examples: [null],
  },
)

export type Paging = Static<typeof PagingSchema>

export const PublicSequenceLiteResponseSchema = Type.Object(
  {
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the sequence was created, in ISO 8601 format.',
      examples: [null],
    }),
    folderId: Type.Optional(
      Type.String({
        description:
          'The identifier of the folder containing the sequence, represented as a string.',
        examples: [null],
      }),
    ),
    id: Type.String({
      description: 'The unique identifier for the sequence, represented as a string.',
      examples: [null],
    }),
    name: Type.String({
      description: 'The name of the sequence, represented as a string.',
      examples: [null],
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the sequence was last updated, in ISO 8601 format.',
      examples: [null],
    }),
    userId: Type.String({
      description:
        'The unique identifier of the user associated with the sequence, represented as a string.',
      examples: [null],
    }),
  },
  { ref: 'PublicSequenceLiteResponse', examples: [null] },
)

export type PublicSequenceLiteResponse = Static<typeof PublicSequenceLiteResponseSchema>

export const CollectionResponseWithTotalPublicSequenceLiteResponseSchema = Type.Object(
  {
    paging: Type.Optional(PagingSchema),
    results: Type.Array(PublicSequenceLiteResponseSchema, {
      description:
        'An array of sequence objects, each represented by a PublicSequenceLiteResponse.',
      examples: [null],
    }),
    total: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The total number of sequences available. It is an integer value.',
      examples: [null],
    }),
  },
  { ref: 'CollectionResponseWithTotalPublicSequenceLiteResponse', examples: [null] },
)

export type CollectionResponseWithTotalPublicSequenceLiteResponse = Static<
  typeof CollectionResponseWithTotalPublicSequenceLiteResponseSchema
>

export const EmailSettingsResponseSchema = Type.Object(
  {
    criteria: Type.Union([Type.Literal('ALL'), Type.Literal('NONE')], {
      description:
        "A string representing the criteria for email settings. Valid values include 'ALL' and 'NONE'.",
      examples: [null],
    }),
    sellingStrategy: Type.Union([Type.Literal('ACCOUNT_BASED'), Type.Literal('LEAD_BASED')], {
      description:
        "A string indicating the selling strategy for email settings. Valid values are 'LEAD_BASED' and 'ACCOUNT_BASED'.",
      examples: [null],
    }),
  },
  { ref: 'EmailSettingsResponse', examples: [null] },
)

export type EmailSettingsResponse = Static<typeof EmailSettingsResponseSchema>

export const ErrorDetailSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        description:
          'The status code associated with the error detail, indicating the type of error encountered.',
        examples: [null],
      }),
    ),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description:
            'Context about the error condition, provided as an object with additional properties. This can include specific details such as missing scopes.',
          examples: ['{missingScopes=[scope1, scope2]}'],
        },
      ),
    ),
    in: Type.Optional(
      Type.String({
        description:
          'The name of the field or parameter in which the error was found. This provides context about where the error occurred.',
        examples: [null],
      }),
    ),
    message: Type.String({
      description:
        'A human readable message describing the error along with remediation steps where appropriate. This is a required field.',
      examples: [null],
    }),
    subCategory: Type.Optional(
      Type.String({
        description:
          'A specific category that contains more specific detail about the error, helping to further classify the error.',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'ErrorDetail',
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    examples: [null],
  },
)

export type ErrorDetail = Static<typeof ErrorDetailSchema>

export const ErrorSchema = Type.Object(
  {
    category: Type.String({
      description: 'The error category, indicating the general type of error that occurred.',
      examples: [null],
    }),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description:
            'Context about the error condition, represented as an object with additional properties that are arrays of strings.',
          examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
        },
      ),
    ),
    correlationId: Type.String({
      format: 'uuid',
      description:
        'A unique identifier for the request. Include this value with any error reports or support tickets. It is formatted as a UUID.',
      examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
    }),
    errors: Type.Optional(
      Type.Array(ErrorDetailSchema, {
        description:
          'Further information about the error, represented as an array of ErrorDetail objects.',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps.',
        examples: [null],
      }),
    ),
    message: Type.String({
      description:
        'A human readable message describing the error along with remediation steps where appropriate.',
      examples: ['An error occurred'],
    }),
    subCategory: Type.Optional(
      Type.String({
        description: 'A specific category that contains more specific detail about the error.',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'Error',
    description:
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
    examples: [
      {
        message: 'Invalid input (details will vary based on the error)',
        correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
        category: 'VALIDATION_ERROR',
        links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
      },
    ],
  },
)

export type Error = Static<typeof ErrorSchema>

export const MeetingSettingsResponseSchema = Type.Object(
  {
    criteria: Type.Union([Type.Literal('ALL'), Type.Literal('NONE')], {
      description: "Specifies the criteria for meetings, with valid values being 'ALL' or 'NONE'.",
      examples: [null],
    }),
    sellingStrategy: Type.Union([Type.Literal('ACCOUNT_BASED'), Type.Literal('LEAD_BASED')], {
      description:
        "Indicates the selling strategy employed, which can be either 'LEAD_BASED' or 'ACCOUNT_BASED'.",
      examples: [null],
    }),
  },
  { ref: 'MeetingSettingsResponse', examples: [null] },
)

export type MeetingSettingsResponse = Static<typeof MeetingSettingsResponseSchema>

export const PublicSequenceStepDependencyResponseSchema = Type.Object(
  {
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time when this dependency was created, in ISO 8601 format.',
      examples: [null],
    }),
    dependencyType: Type.Union(
      [
        Type.Literal('ADAPTIVE_COMPLETION'),
        Type.Literal('MANUAL_PAUSE'),
        Type.Literal('TASK_COMPLETION'),
      ],
      {
        description:
          "The type of dependency, which can be either 'TASK_COMPLETION' or 'MANUAL_PAUSE'.",
        examples: [null],
      },
    ),
    id: Type.String({
      description: 'The unique identifier for this dependency.',
      examples: [null],
    }),
    reliesOnSequenceStepId: Type.String({
      description: 'The unique identifier of the sequence step that this dependency relies on.',
      examples: [null],
    }),
    reliesOnStepOrder: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The order number of the step that this dependency relies on.',
      examples: [null],
    }),
    requiredBySequenceStepId: Type.String({
      description: 'The unique identifier of the sequence step that requires this dependency.',
      examples: [null],
    }),
    requiredByStepOrder: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The order number of the step that requires this dependency.',
      examples: [null],
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when this dependency was last updated, in ISO 8601 format.',
      examples: [null],
    }),
  },
  { ref: 'PublicSequenceStepDependencyResponse', examples: [null] },
)

export type PublicSequenceStepDependencyResponse = Static<
  typeof PublicSequenceStepDependencyResponseSchema
>

export const PublicSequenceSettingsResponseSchema = Type.Object(
  {
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the sequence settings were created, in ISO 8601 format.',
      examples: [null],
    }),
    eligibleFollowUpDays: Type.Union(
      [Type.Literal('BUSINESS_DAYS'), Type.Literal('EVERYDAY'), Type.Literal('WEEKDAYS_ONLY')],
      {
        description:
          "Specifies the days eligible for follow-ups. Valid values include 'EVERYDAY', 'BUSINESS_DAYS', and 'WEEKDAYS_ONLY'.",
        examples: [null],
      },
    ),
    id: Type.String({
      description: 'The unique identifier for the sequence settings.',
      examples: [null],
    }),
    individualTaskRemindersEnabled: Type.Boolean({
      description: 'A boolean indicating whether individual task reminders are enabled.',
      examples: [null],
    }),
    sellingStrategy: Type.Union([Type.Literal('ACCOUNT_BASED'), Type.Literal('LEAD_BASED')], {
      description:
        "The strategy used for selling, which can be either 'LEAD_BASED' or 'ACCOUNT_BASED'.",
      examples: [null],
    }),
    sendWindowEndMinute: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The ending minute of the window during which emails can be sent, represented as an integer.',
      examples: [null],
    }),
    sendWindowStartMinute: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The starting minute of the window during which emails can be sent, represented as an integer.',
      examples: [null],
    }),
    taskReminderMinute: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The minute at which task reminders are sent, represented as an integer.',
      examples: [null],
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description:
        'The date and time when the sequence settings were last updated, in ISO 8601 format.',
      examples: [null],
    }),
  },
  { ref: 'PublicSequenceSettingsResponse', examples: [null] },
)

export type PublicSequenceSettingsResponse = Static<typeof PublicSequenceSettingsResponseSchema>

export const PublicEmailPatternResponseSchema = Type.Object(
  {
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time when this email pattern was created, in ISO 8601 format.',
      examples: [null],
    }),
    id: Type.String({
      description: 'The unique identifier for this email pattern. It is a string.',
      examples: [null],
    }),
    templateId: Type.String({
      description:
        'The identifier of the email template associated with this pattern. It is a string.',
      examples: [null],
    }),
    threadEmailToStepOrder: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'An integer representing the order of the step to which this email pattern is threaded.',
        examples: [null],
      }),
    ),
    updatedAt: Type.String({
      format: 'date-time',
      description:
        'The date and time when this email pattern was last updated, in ISO 8601 format.',
      examples: [null],
    }),
  },
  { ref: 'PublicEmailPatternResponse', examples: [null] },
)

export type PublicEmailPatternResponse = Static<typeof PublicEmailPatternResponseSchema>

export const PublicTaskPatternResponseV2Schema = Type.Object(
  {
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time when this task pattern was created, in ISO 8601 format.',
      examples: [null],
    }),
    id: Type.String({
      description: 'The unique identifier for this task pattern.',
      examples: [null],
    }),
    notes: Type.Optional(
      Type.String({
        description: 'Additional notes or description associated with the task.',
        examples: [null],
      }),
    ),
    queueId: Type.Optional(
      Type.String({
        description: 'The identifier for the queue to which this task belongs.',
        examples: [null],
      }),
    ),
    subject: Type.Optional(
      Type.String({ description: 'The subject or title of the task.', examples: [null] }),
    ),
    taskPriority: Type.Union(
      [Type.Literal('HIGH'), Type.Literal('LOW'), Type.Literal('MEDIUM'), Type.Literal('NONE')],
      {
        description:
          "The priority level of the task, with valid values being 'NONE', 'HIGH', 'MEDIUM', or 'LOW'.",
        examples: [null],
      },
    ),
    taskType: Type.Union(
      [
        Type.Literal('CALL'),
        Type.Literal('EMAIL'),
        Type.Literal('LINKED_IN_CONNECT'),
        Type.Literal('LINKED_IN_MESSAGE'),
        Type.Literal('MEETING'),
        Type.Literal('TODO'),
      ],
      {
        description:
          "The type of task, which can be one of the following: 'CALL', 'MEETING', 'EMAIL', 'TODO', 'LINKED_IN_CONNECT', or 'LINKED_IN_MESSAGE'.",
        examples: [null],
      },
    ),
    templateId: Type.Optional(
      Type.String({
        description: 'The identifier for the template used in this task.',
        examples: [null],
      }),
    ),
    threadEmailToStepOrder: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'An integer representing the order of the step to which this email thread relates.',
        examples: [null],
      }),
    ),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when this task pattern was last updated, in ISO 8601 format.',
      examples: [null],
    }),
  },
  { ref: 'PublicTaskPatternResponseV2', examples: [null] },
)

export type PublicTaskPatternResponseV2 = Static<typeof PublicTaskPatternResponseV2Schema>

export const PublicSequenceStepResponseV2Schema = Type.Object(
  {
    actionType: Type.Union(
      [
        Type.Literal('ADAPTIVE_CONTAINER'),
        Type.Literal('EMAIL'),
        Type.Literal('FINISH_ENROLLMENT'),
        Type.Literal('TASK'),
      ],
      {
        description:
          "The type of action to be performed in this step. Valid values include 'EMAIL', 'TASK', and 'FINISH_ENROLLMENT'.",
        examples: [null],
      },
    ),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time when this step was created, in ISO 8601 format.',
      examples: [null],
    }),
    delayMillis: Type.Integer({
      description: 'The delay before this step is executed, specified in milliseconds.',
      examples: [null],
    }),
    emailPattern: Type.Optional(PublicEmailPatternResponseSchema),
    id: Type.String({
      description: 'The unique identifier for this sequence step.',
      examples: [null],
    }),
    stepOrder: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'An integer indicating the order of this step within the sequence.',
      examples: [null],
    }),
    taskPattern: Type.Optional(PublicTaskPatternResponseV2Schema),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when this step was last updated, in ISO 8601 format.',
      examples: [null],
    }),
  },
  { ref: 'PublicSequenceStepResponseV2', examples: [null] },
)

export type PublicSequenceStepResponseV2 = Static<typeof PublicSequenceStepResponseV2Schema>

export const PublicSequenceResponseV2Schema = Type.Object(
  {
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the sequence was created, in ISO 8601 format.',
      examples: [null],
    }),
    dependencies: Type.Array(PublicSequenceStepDependencyResponseSchema, {
      description:
        'An array of dependencies between steps in the sequence, each represented by a PublicSequenceStepDependencyResponse object.',
      examples: [null],
    }),
    folderId: Type.Optional(
      Type.String({
        description: 'The identifier for the folder containing the sequence.',
        examples: [null],
      }),
    ),
    id: Type.String({ description: 'The unique identifier for the sequence.', examples: [null] }),
    name: Type.String({ description: 'The name of the sequence.', examples: [null] }),
    settings: Type.Optional(PublicSequenceSettingsResponseSchema),
    steps: Type.Array(PublicSequenceStepResponseV2Schema, {
      description:
        'An array of steps included in the sequence, each represented by a PublicSequenceStepResponseV2 object.',
      examples: [null],
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the sequence was last updated, in ISO 8601 format.',
      examples: [null],
    }),
    userId: Type.String({
      description: 'The unique identifier of the user who owns the sequence.',
      examples: [null],
    }),
  },
  { ref: 'PublicSequenceResponseV2', examples: [null] },
)

export type PublicSequenceResponseV2 = Static<typeof PublicSequenceResponseV2Schema>

export const PublicCreateSequenceUserViewResponseSchema = Type.Object(
  {
    email: Type.Optional(
      Type.String({
        description: 'The email address of the user. It is a string.',
        examples: [null],
      }),
    ),
    firstName: Type.Optional(
      Type.String({ description: 'The first name of the user. It is a string.', examples: [null] }),
    ),
    lastName: Type.Optional(
      Type.String({ description: 'The last name of the user. It is a string.', examples: [null] }),
    ),
  },
  { ref: 'PublicCreateSequenceUserViewResponse', examples: [null] },
)

export type PublicCreateSequenceUserViewResponse = Static<
  typeof PublicCreateSequenceUserViewResponseSchema
>

export const PublicCreateSequenceResponseSchema = Type.Object(
  {
    sequence: PublicSequenceResponseV2Schema,
    userView: Type.Optional(PublicCreateSequenceUserViewResponseSchema),
  },
  { ref: 'PublicCreateSequenceResponse', examples: [null] },
)

export type PublicCreateSequenceResponse = Static<typeof PublicCreateSequenceResponseSchema>

export const PublicSequenceCompanyMetricsResponseSchema = Type.Object(
  {
    companiesEngaged: Type.Integer({
      description:
        'The number of companies that have engaged with the sequence. An integer in int64 format.',
      examples: [null],
    }),
    companiesEnrolled: Type.Integer({
      description:
        'The number of companies that have been enrolled in the sequence. An integer in int64 format.',
      examples: [null],
    }),
    companiesScheduledMeeting: Type.Integer({
      description:
        'The number of companies that have scheduled a meeting as a result of the sequence. An integer in int64 format.',
      examples: [null],
    }),
    contactsEnrolledWithCompanyId: Type.Integer({
      description:
        'The number of contacts enrolled in the sequence that are associated with a company ID. An integer in int64 format.',
      examples: [null],
    }),
  },
  { ref: 'PublicSequenceCompanyMetricsResponse', examples: [null] },
)

export type PublicSequenceCompanyMetricsResponse = Static<
  typeof PublicSequenceCompanyMetricsResponseSchema
>

export const PublicSequenceEmailPatternRequestSchema = Type.Object(
  {
    templateId: Type.String({
      description:
        'The unique identifier for the email template to be used. It is a string and is required.',
      examples: [null],
    }),
    threadEmailToStepOrder: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'An integer indicating the step order to which the email should be threaded. This property is optional.',
        examples: [null],
      }),
    ),
  },
  { ref: 'PublicSequenceEmailPatternRequest', examples: [null] },
)

export type PublicSequenceEmailPatternRequest = Static<
  typeof PublicSequenceEmailPatternRequestSchema
>

export const PublicSequenceEngagementTriggersRequestSchema = Type.Object(
  {
    numberOfClicks: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'An integer representing the number of times links within an email must be clicked to trigger an engagement action.',
        examples: [null],
      }),
    ),
    numberOfOpens: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'An integer representing the number of times an email must be opened to trigger an engagement action.',
        examples: [null],
      }),
    ),
  },
  { ref: 'PublicSequenceEngagementTriggersRequest', examples: [null] },
)

export type PublicSequenceEngagementTriggersRequest = Static<
  typeof PublicSequenceEngagementTriggersRequestSchema
>

export const PublicSequenceEnrollmentLiteResponseSchema = Type.Object(
  {
    enrolledAt: Type.String({
      format: 'date-time',
      description:
        'The date and time when the contact was enrolled in the sequence, in ISO 8601 format.',
      examples: [null],
    }),
    id: Type.String({
      description: 'The unique identifier for the sequence enrollment.',
      examples: [null],
    }),
    toEmail: Type.String({
      description: 'The email address of the contact who is enrolled in the sequence.',
      examples: [null],
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description:
        'The date and time when the sequence enrollment was last updated, in ISO 8601 format.',
      examples: [null],
    }),
  },
  { ref: 'PublicSequenceEnrollmentLiteResponse', examples: [null] },
)

export type PublicSequenceEnrollmentLiteResponse = Static<
  typeof PublicSequenceEnrollmentLiteResponseSchema
>

export const PublicSequenceEnrollmentRequestSchema = Type.Object(
  {
    contactId: Type.String({
      description:
        'The unique identifier of the contact to be enrolled in the sequence. It is a string.',
      examples: [null],
    }),
    senderAliasAddress: Type.Optional(
      Type.String({
        description:
          "An optional alias email address that can be used as the sender's address. It is a string.",
        examples: [null],
      }),
    ),
    senderEmail: Type.String({
      description:
        'The email address of the sender responsible for the sequence enrollment. It is a string.',
      examples: [null],
    }),
    sequenceId: Type.String({
      description:
        'The unique identifier of the sequence in which the contact is to be enrolled. It is a string.',
      examples: [null],
    }),
  },
  { ref: 'PublicSequenceEnrollmentRequest', examples: [null] },
)

export type PublicSequenceEnrollmentRequest = Static<typeof PublicSequenceEnrollmentRequestSchema>

export const PublicSequenceEnrollmentResponseSchema = Type.Object(
  {
    enrolledAt: Type.String({
      format: 'date-time',
      description:
        'The date and time when the contact was enrolled in the sequence, in ISO 8601 format.',
      examples: [null],
    }),
    enrolledBy: Type.String({
      description: 'The unique identifier of the user who enrolled the contact in the sequence.',
      examples: [null],
    }),
    enrolledByEmail: Type.String({
      description: 'The email address of the user who enrolled the contact in the sequence.',
      examples: [null],
    }),
    id: Type.String({
      description: 'The unique identifier for the sequence enrollment.',
      examples: [null],
    }),
    sequenceId: Type.String({
      description: 'The unique identifier of the sequence in which the contact is enrolled.',
      examples: [null],
    }),
    sequenceName: Type.String({
      description: 'The name of the sequence in which the contact is enrolled.',
      examples: [null],
    }),
    toEmail: Type.String({
      description: 'The email address of the contact enrolled in the sequence.',
      examples: [null],
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description:
        'The date and time when the sequence enrollment was last updated, in ISO 8601 format.',
      examples: [null],
    }),
  },
  { ref: 'PublicSequenceEnrollmentResponse', examples: [null] },
)

export type PublicSequenceEnrollmentResponse = Static<typeof PublicSequenceEnrollmentResponseSchema>

export const PublicSequenceEnrollmentStatusByStepResponseSchema = Type.Object(
  {
    count: Type.Integer({
      description:
        'An integer in int64 format representing the number of enrollments at the current step.',
      examples: [null],
    }),
    currentStepOrder: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'An integer indicating the order of the current step in the sequence.',
      examples: [null],
    }),
    enrollmentStatus: Type.String({
      description: 'A string representing the status of the enrollment at the current step.',
      examples: [null],
    }),
  },
  { ref: 'PublicSequenceEnrollmentStatusByStepResponse', examples: [null] },
)

export type PublicSequenceEnrollmentStatusByStepResponse = Static<
  typeof PublicSequenceEnrollmentStatusByStepResponseSchema
>

export const PublicSequenceStepPerformanceResponseSchema = Type.Object(
  {
    calls: Type.Integer({
      description: 'An integer (int64) representing the number of calls made in this step.',
      examples: [null],
    }),
    callsConnected: Type.Integer({
      description:
        'An integer (int64) indicating the number of calls that were successfully connected in this step.',
      examples: [null],
    }),
    clicked: Type.Integer({
      description:
        'An integer (int64) showing the number of times links in emails from this step have been clicked.',
      examples: [null],
    }),
    executionCount: Type.Integer({
      description: 'An integer (int64) indicating the number of times this step has been executed.',
      examples: [null],
    }),
    meetingsBooked: Type.Integer({
      description:
        'An integer (int64) representing the number of meetings booked as a result of this step.',
      examples: [null],
    }),
    onTimeTaskCompletionCount: Type.Integer({
      description:
        'An integer (int64) representing the number of tasks completed on time in this step.',
      examples: [null],
    }),
    onTimeTaskCompletionSum: Type.Integer({
      description:
        'An integer (int64) indicating the sum of on-time task completions for this step.',
      examples: [null],
    }),
    opened: Type.Integer({
      description:
        'An integer (int64) indicating how many times emails from this step have been opened.',
      examples: [null],
    }),
    personalizationRateAvg: Type.Optional(
      Type.Number({
        description: 'A number representing the average personalization rate for this step.',
        examples: [null],
      }),
    ),
    personalizationRateCount: Type.Integer({
      description: 'An integer (int64) indicating the count of personalized actions in this step.',
      examples: [null],
    }),
    replied: Type.Integer({
      description:
        'An integer (int64) representing the number of replies received from emails sent in this step.',
      examples: [null],
    }),
    stepKey: Type.String({
      description: 'A string that uniquely identifies the step.',
      examples: [null],
    }),
    stepOrder: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'An integer representing the order of the step within the sequence.',
      examples: [null],
    }),
    tasksCompleted: Type.Integer({
      description: 'An integer (int64) indicating the number of tasks completed in this step.',
      examples: [null],
    }),
  },
  { ref: 'PublicSequenceStepPerformanceResponse', examples: [null] },
)

export type PublicSequenceStepPerformanceResponse = Static<
  typeof PublicSequenceStepPerformanceResponseSchema
>

export const PublicSequencePerformanceSummaryResponseSchema = Type.Object(
  {
    associatedDeals: Type.Optional(
      Type.Integer({
        description:
          'The number of deals associated with the sequence. Represented as an integer in int64 format.',
        examples: [null],
      }),
    ),
    bounced: Type.Integer({
      description:
        'The number of emails in the sequence that bounced. Represented as an integer in int64 format.',
      examples: [null],
    }),
    clicked: Type.Integer({
      description:
        'The number of times links in the sequence emails have been clicked. Represented as an integer in int64 format.',
      examples: [null],
    }),
    contacts: Type.Integer({
      description:
        'The total number of contacts associated with the sequence. Represented as an integer in int64 format.',
      examples: [null],
    }),
    dealsClosed: Type.Optional(
      Type.Integer({
        description:
          'The number of deals closed as a result of the sequence. Represented as an integer in int64 format.',
        examples: [null],
      }),
    ),
    engaged: Type.Integer({
      description:
        'The number of contacts who engaged with the sequence. Represented as an integer in int64 format.',
      examples: [null],
    }),
    enrolled: Type.Integer({
      description:
        'The number of contacts enrolled in the sequence. Represented as an integer in int64 format.',
      examples: [null],
    }),
    meetingsBooked: Type.Integer({
      description:
        'The number of meetings booked as a result of the sequence. Represented as an integer in int64 format.',
      examples: [null],
    }),
    noResponse: Type.Integer({
      description:
        'The number of contacts who did not respond to the sequence. Represented as an integer in int64 format.',
      examples: [null],
    }),
    opened: Type.Integer({
      description:
        'The number of times emails in the sequence have been opened. Represented as an integer in int64 format.',
      examples: [null],
    }),
    replied: Type.Integer({
      description:
        'The number of replies received from emails in the sequence. Represented as an integer in int64 format.',
      examples: [null],
    }),
    totalRevenue: Type.Optional(
      Type.Number({
        description: 'The total revenue generated from the sequence. Represented as a number.',
        examples: [null],
      }),
    ),
    unsubscribed: Type.Integer({
      description:
        'The number of contacts who unsubscribed from the sequence. Represented as an integer in int64 format.',
      examples: [null],
    }),
  },
  { ref: 'PublicSequencePerformanceSummaryResponse', examples: [null] },
)

export type PublicSequencePerformanceSummaryResponse = Static<
  typeof PublicSequencePerformanceSummaryResponseSchema
>

export const PublicSequenceTimelinePointResponseSchema = Type.Object(
  {
    enrolledAt: Type.Integer({
      description:
        'The time at which the enrollment occurred, represented as a Unix timestamp in milliseconds.',
      examples: [null],
    }),
    enrollments: Type.Integer({
      description:
        'The total number of enrollments recorded at this point in the sequence timeline. Represented as an integer.',
      examples: [null],
    }),
    meetingsBooked: Type.Integer({
      description:
        'The number of meetings booked at this point in the sequence timeline. Represented as an integer.',
      examples: [null],
    }),
  },
  { ref: 'PublicSequenceTimelinePointResponse', examples: [null] },
)

export type PublicSequenceTimelinePointResponse = Static<
  typeof PublicSequenceTimelinePointResponseSchema
>

export const PublicSequencePerformanceResponseSchema = Type.Object(
  {
    companyMetrics: Type.Optional(PublicSequenceCompanyMetricsResponseSchema),
    sequenceId: Type.String({
      description: 'The unique identifier for the sequence, represented as a string.',
      examples: [null],
    }),
    statusByStep: Type.Array(PublicSequenceEnrollmentStatusByStepResponseSchema, {
      description:
        'An array of objects detailing the enrollment status for each step in the sequence, including the count and current step order.',
      examples: [null],
    }),
    steps: Type.Array(PublicSequenceStepPerformanceResponseSchema, {
      description:
        'An array of objects, each representing the performance metrics for individual steps within the sequence.',
      examples: [null],
    }),
    summary: PublicSequencePerformanceSummaryResponseSchema,
    timeline: Type.Array(PublicSequenceTimelinePointResponseSchema, {
      description:
        'An array of objects representing points in time with specific performance metrics, such as enrollments and meetings booked.',
      examples: [null],
    }),
  },
  { ref: 'PublicSequencePerformanceResponse', examples: [null] },
)

export type PublicSequencePerformanceResponse = Static<
  typeof PublicSequencePerformanceResponseSchema
>

export const PublicSequenceStepDependencyRequestSchema = Type.Object(
  {
    branchNumber: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'An integer indicating the branch number associated with the dependency.',
      examples: [null],
    }),
    dependencyType: Type.Union(
      [
        Type.Literal('ADAPTIVE_COMPLETION'),
        Type.Literal('MANUAL_PAUSE'),
        Type.Literal('TASK_COMPLETION'),
      ],
      {
        description:
          "A string indicating the type of dependency. Valid values include 'TASK_COMPLETION' and 'MANUAL_PAUSE'.",
        examples: [null],
      },
    ),
    reliesOnStepOrder: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'An integer representing the order of the step that is relied upon by another step.',
      examples: [null],
    }),
    requiredByStepOrder: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'An integer representing the order of the step that requires the dependency.',
      examples: [null],
    }),
  },
  { ref: 'PublicSequenceStepDependencyRequest', examples: [null] },
)

export type PublicSequenceStepDependencyRequest = Static<
  typeof PublicSequenceStepDependencyRequestSchema
>

export const UnenrollmentSettingsResponseSchema = Type.Object(
  { emailSettings: EmailSettingsResponseSchema, meetingSettings: MeetingSettingsResponseSchema },
  { ref: 'UnenrollmentSettingsResponse', examples: [null] },
)

export type UnenrollmentSettingsResponse = Static<typeof UnenrollmentSettingsResponseSchema>

export const PublicSequenceSettingsRequestSchema = Type.Object(
  {
    eligibleFollowUpDays: Type.Union(
      [Type.Literal('BUSINESS_DAYS'), Type.Literal('EVERYDAY'), Type.Literal('WEEKDAYS_ONLY')],
      {
        description:
          "Specifies the days on which follow-ups are eligible to be sent. Valid values include 'EVERYDAY', 'BUSINESS_DAYS', and 'WEEKDAYS_ONLY'.",
        examples: [null],
      },
    ),
    individualTaskRemindersEnabled: Type.Boolean({
      description: 'A boolean indicating whether individual task reminders are enabled.',
      examples: [null],
    }),
    sellingStrategy: Type.Union([Type.Literal('ACCOUNT_BASED'), Type.Literal('LEAD_BASED')], {
      description:
        "Defines the selling strategy to be used. Valid values include 'LEAD_BASED' and 'ACCOUNT_BASED'.",
      examples: [null],
    }),
    sendWindowEndMinute: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'An integer representing the end minute of the window during which emails can be sent.',
      examples: [null],
    }),
    sendWindowStartMinute: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'An integer representing the start minute of the window during which emails can be sent.',
      examples: [null],
    }),
    taskCreationMinute: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'An integer indicating the minute at which tasks should be created.',
      examples: [null],
    }),
    taskReminderMinute: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'An integer indicating the minute at which task reminders should be sent.',
      examples: [null],
    }),
    unenrollmentSettings: UnenrollmentSettingsResponseSchema,
    useThreadedFollowUps: Type.Boolean({
      description: 'A boolean indicating whether follow-ups should be threaded.',
      examples: [null],
    }),
  },
  { ref: 'PublicSequenceSettingsRequest', examples: [null] },
)

export type PublicSequenceSettingsRequest = Static<typeof PublicSequenceSettingsRequestSchema>

export const PublicSequenceTaskPatternRequestSchema = Type.Object(
  {
    notes: Type.Optional(
      Type.String({
        description: 'A string containing additional notes or details about the task.',
        examples: [null],
      }),
    ),
    queueId: Type.Optional(
      Type.String({
        description: 'A string identifier for the queue to which the task belongs.',
        examples: [null],
      }),
    ),
    subject: Type.Optional(
      Type.String({
        description: 'A string representing the subject of the task.',
        examples: [null],
      }),
    ),
    taskPriority: Type.Union(
      [Type.Literal('HIGH'), Type.Literal('LOW'), Type.Literal('MEDIUM'), Type.Literal('NONE')],
      {
        description:
          "The priority level of the task. Valid values include 'NONE', 'HIGH', 'MEDIUM', and 'LOW'.",
        examples: [null],
      },
    ),
    taskType: Type.Union(
      [
        Type.Literal('CALL'),
        Type.Literal('EMAIL'),
        Type.Literal('LINKED_IN_CONNECT'),
        Type.Literal('LINKED_IN_MESSAGE'),
        Type.Literal('MEETING'),
        Type.Literal('TODO'),
      ],
      {
        description:
          "The type of task to be performed. Valid values include 'CALL', 'MEETING', 'EMAIL', 'TODO', 'LINKED_IN_CONNECT', and 'LINKED_IN_MESSAGE'.",
        examples: [null],
      },
    ),
    templateId: Type.Optional(
      Type.String({
        description: 'A string identifier for the template associated with the task.',
        examples: [null],
      }),
    ),
    threadEmailToStepOrder: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'An integer representing the order of the step to which the email should be threaded.',
        examples: [null],
      }),
    ),
  },
  { ref: 'PublicSequenceTaskPatternRequest', examples: [null] },
)

export type PublicSequenceTaskPatternRequest = Static<typeof PublicSequenceTaskPatternRequestSchema>

export const PublicSequenceStepVariantRequestSchema = Type.Object(
  {
    activated: Type.Boolean({
      description: 'A boolean indicating whether this variant is active.',
      examples: [null],
    }),
    emailPattern: Type.Optional(PublicSequenceEmailPatternRequestSchema),
    taskPattern: Type.Optional(PublicSequenceTaskPatternRequestSchema),
    variantOrdinal: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'An integer indicating the order of this variant among other variants of the same step.',
      examples: [null],
    }),
  },
  { ref: 'PublicSequenceStepVariantRequest', examples: [null] },
)

export type PublicSequenceStepVariantRequest = Static<typeof PublicSequenceStepVariantRequestSchema>

export const PublicSequenceStepRequestSchema = Type.Object(
  {
    actionType: Type.Union(
      [
        Type.Literal('ADAPTIVE_CONTAINER'),
        Type.Literal('EMAIL'),
        Type.Literal('FINISH_ENROLLMENT'),
        Type.Literal('TASK'),
      ],
      {
        description:
          "A string indicating the type of action to be performed in this step. Valid values include 'EMAIL', 'TASK', and 'FINISH_ENROLLMENT'.",
        examples: [null],
      },
    ),
    branchNumber: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'An integer representing the branch number of this step, used for branching logic in sequences.',
      examples: [null],
    }),
    delayMillis: Type.Integer({
      description:
        'An integer representing the delay in milliseconds before this step is executed.',
      examples: [null],
    }),
    delayMillisMax: Type.Optional(
      Type.Integer({
        description: 'An integer specifying the maximum delay in milliseconds for this step.',
        examples: [null],
      }),
    ),
    delayMillisMin: Type.Optional(
      Type.Integer({
        description: 'An integer specifying the minimum delay in milliseconds for this step.',
        examples: [null],
      }),
    ),
    dynamic: Type.Boolean({
      description:
        'A boolean indicating whether the step is dynamic, allowing for conditional execution based on certain criteria.',
      examples: [null],
    }),
    emailPattern: Type.Optional(PublicSequenceEmailPatternRequestSchema),
    stepOrder: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'An integer indicating the order of the step within the sequence.',
      examples: [null],
    }),
    taskPattern: Type.Optional(PublicSequenceTaskPatternRequestSchema),
    variants: Type.Array(PublicSequenceStepVariantRequestSchema, {
      description:
        'An array of PublicSequenceStepVariantRequest objects, each representing a variant of this step.',
      examples: [null],
    }),
  },
  { ref: 'PublicSequenceStepRequest', examples: [null] },
)

export type PublicSequenceStepRequest = Static<typeof PublicSequenceStepRequestSchema>

export const PublicSequenceRequestSchema = Type.Object(
  {
    dependencies: Type.Array(PublicSequenceStepDependencyRequestSchema, {
      description:
        'An array of dependencies between sequence steps, each defined by the PublicSequenceStepDependencyRequest schema.',
      examples: [null],
    }),
    dynamic: Type.Boolean({
      description: 'A boolean indicating whether the sequence is dynamic.',
      examples: [null],
    }),
    engagementTriggers: Type.Optional(PublicSequenceEngagementTriggersRequestSchema),
    folderId: Type.Optional(
      Type.String({
        description: 'The identifier of the folder where the sequence is stored. It is a string.',
        examples: [null],
      }),
    ),
    name: Type.String({
      description: 'The name of the sequence. It is a string.',
      examples: [null],
    }),
    settings: PublicSequenceSettingsRequestSchema,
    steps: Type.Array(PublicSequenceStepRequestSchema, {
      description:
        'An array of steps in the sequence, each defined by the PublicSequenceStepRequest schema.',
      examples: [null],
    }),
  },
  { ref: 'PublicSequenceRequest', examples: [null] },
)

export type PublicSequenceRequest = Static<typeof PublicSequenceRequestSchema>

export const PublicTaskPatternResponseSchema = Type.Object(
  {
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time when this task pattern was created, in ISO 8601 format.',
      examples: [null],
    }),
    id: Type.String({
      description: 'The unique identifier for this task pattern.',
      examples: [null],
    }),
    notes: Type.Optional(
      Type.String({
        description: 'Additional notes related to the task, represented as a string.',
        examples: [null],
      }),
    ),
    queueId: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'An integer representing the ID of the queue to which this task belongs.',
        examples: [null],
      }),
    ),
    subject: Type.Optional(
      Type.String({
        description: 'The subject of the task, represented as a string.',
        examples: [null],
      }),
    ),
    taskPriority: Type.Union(
      [Type.Literal('HIGH'), Type.Literal('LOW'), Type.Literal('MEDIUM'), Type.Literal('NONE')],
      {
        description:
          "The priority level of the task, with valid values including 'NONE', 'HIGH', 'MEDIUM', and 'LOW'.",
        examples: [null],
      },
    ),
    taskType: Type.Union(
      [
        Type.Literal('CALL'),
        Type.Literal('EMAIL'),
        Type.Literal('LINKED_IN_CONNECT'),
        Type.Literal('LINKED_IN_MESSAGE'),
        Type.Literal('MEETING'),
        Type.Literal('TODO'),
      ],
      {
        description:
          "The type of task, with valid values including 'CALL', 'MEETING', 'EMAIL', 'TODO', 'LINKED_IN_CONNECT', and 'LINKED_IN_MESSAGE'.",
        examples: [null],
      },
    ),
    templateId: Type.Optional(
      Type.Integer({
        description: 'An integer representing the ID of the template associated with this task.',
        examples: [null],
      }),
    ),
    threadEmailToStepOrder: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'An integer indicating the step order to which this email task is threaded.',
        examples: [null],
      }),
    ),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when this task pattern was last updated, in ISO 8601 format.',
      examples: [null],
    }),
  },
  { ref: 'PublicTaskPatternResponse', examples: [null] },
)

export type PublicTaskPatternResponse = Static<typeof PublicTaskPatternResponseSchema>

export const PublicSequenceStepResponseSchema = Type.Object(
  {
    actionType: Type.Union(
      [
        Type.Literal('ADAPTIVE_CONTAINER'),
        Type.Literal('EMAIL'),
        Type.Literal('FINISH_ENROLLMENT'),
        Type.Literal('TASK'),
      ],
      {
        description:
          "The type of action to be performed in this step. Valid values include 'EMAIL', 'TASK', and 'FINISH_ENROLLMENT'.",
        examples: [null],
      },
    ),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time when this step was created, in ISO 8601 format.',
      examples: [null],
    }),
    delayMillis: Type.Integer({
      description:
        'The delay before executing this step, specified in milliseconds as a 64-bit integer.',
      examples: [null],
    }),
    emailPattern: Type.Optional(PublicEmailPatternResponseSchema),
    id: Type.String({
      description: 'The unique identifier for this sequence step, represented as a string.',
      examples: [null],
    }),
    stepOrder: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'An integer indicating the order of this step within the sequence.',
      examples: [null],
    }),
    taskPattern: Type.Optional(PublicTaskPatternResponseSchema),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when this step was last updated, in ISO 8601 format.',
      examples: [null],
    }),
  },
  { ref: 'PublicSequenceStepResponse', examples: [null] },
)

export type PublicSequenceStepResponse = Static<typeof PublicSequenceStepResponseSchema>

export const PublicSequenceResponseSchema = Type.Object(
  {
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the sequence was created, in ISO 8601 format.',
      examples: [null],
    }),
    dependencies: Type.Array(PublicSequenceStepDependencyResponseSchema, {
      description:
        'An array of dependencies between sequence steps, each represented by a PublicSequenceStepDependencyResponse object.',
      examples: [null],
    }),
    folderId: Type.Optional(
      Type.String({
        description: 'The unique identifier for the folder containing the sequence.',
        examples: [null],
      }),
    ),
    id: Type.String({ description: 'The unique identifier for the sequence.', examples: [null] }),
    name: Type.String({ description: 'The name of the sequence.', examples: [null] }),
    settings: Type.Optional(PublicSequenceSettingsResponseSchema),
    steps: Type.Array(PublicSequenceStepResponseSchema, {
      description:
        'An array of steps included in the sequence, each represented by a PublicSequenceStepResponse object.',
      examples: [null],
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the sequence was last updated, in ISO 8601 format.',
      examples: [null],
    }),
    userId: Type.String({
      description: 'The unique identifier of the user who owns the sequence.',
      examples: [null],
    }),
  },
  { ref: 'PublicSequenceResponse', examples: [null] },
)

export type PublicSequenceResponse = Static<typeof PublicSequenceResponseSchema>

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
  content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)), example: null } },
}
