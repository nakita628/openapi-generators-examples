import { t } from 'elysia'

export const NextPageSchema = t.Object(
  {
    after: t.String({
      example: null,
      description: 'A string token used as a cursor to fetch the next page of results.',
    }),
    link: t.Optional(
      t.String({
        example: null,
        description: 'A string URL that provides a direct link to the next page of results.',
      }),
    ),
  },
  {
    example: null,
    description:
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
  },
)

export const PreviousPageSchema = t.Object(
  {
    before: t.String({
      example: null,
      description: 'A string token used to retrieve the previous page of results.',
    }),
    link: t.Optional(
      t.String({
        example: null,
        description: 'A string URL that points to the previous page of results.',
      }),
    ),
  },
  {
    example: null,
    description:
      'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
  },
)

export const PagingSchema = t.Object(
  { next: t.Optional(NextPageSchema), prev: t.Optional(PreviousPageSchema) },
  {
    example: null,
    description:
      'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
  },
)

export const PublicSequenceLiteResponseSchema = t.Object(
  {
    createdAt: t.Date({
      example: null,
      description: 'The date and time when the sequence was created, in ISO 8601 format.',
    }),
    folderId: t.Optional(
      t.String({
        example: null,
        description:
          'The identifier of the folder containing the sequence, represented as a string.',
      }),
    ),
    id: t.String({
      example: null,
      description: 'The unique identifier for the sequence, represented as a string.',
    }),
    name: t.String({
      example: null,
      description: 'The name of the sequence, represented as a string.',
    }),
    updatedAt: t.Date({
      example: null,
      description: 'The date and time when the sequence was last updated, in ISO 8601 format.',
    }),
    userId: t.String({
      example: null,
      description:
        'The unique identifier of the user associated with the sequence, represented as a string.',
    }),
  },
  { example: null },
)

export const CollectionResponseWithTotalPublicSequenceLiteResponseSchema = t.Object(
  {
    paging: t.Optional(PagingSchema),
    results: t.Array(PublicSequenceLiteResponseSchema, {
      example: null,
      description:
        'An array of sequence objects, each represented by a PublicSequenceLiteResponse.',
    }),
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The total number of sequences available. It is an integer value.',
    }),
  },
  { example: null },
)

export const EmailSettingsResponseSchema = t.Object(
  {
    criteria: t.UnionEnum(['ALL', 'NONE'], {
      example: null,
      description:
        "A string representing the criteria for email settings. Valid values include 'ALL' and 'NONE'.",
      default: undefined,
    }),
    sellingStrategy: t.UnionEnum(['ACCOUNT_BASED', 'LEAD_BASED'], {
      example: null,
      description:
        "A string indicating the selling strategy for email settings. Valid values are 'LEAD_BASED' and 'ACCOUNT_BASED'.",
      default: undefined,
    }),
  },
  { example: null },
)

export const ErrorDetailSchema = t.Object(
  {
    code: t.Optional(
      t.String({
        example: null,
        description:
          'The status code associated with the error detail, indicating the type of error encountered.',
      }),
    ),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{missingScopes=[scope1, scope2]}',
        description:
          'Context about the error condition, provided as an object with additional properties. This can include specific details such as missing scopes.',
      }),
    ),
    in: t.Optional(
      t.String({
        example: null,
        description:
          'The name of the field or parameter in which the error was found. This provides context about where the error occurred.',
      }),
    ),
    message: t.String({
      example: null,
      description:
        'A human readable message describing the error along with remediation steps where appropriate. This is a required field.',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description:
          'A specific category that contains more specific detail about the error, helping to further classify the error.',
      }),
    ),
  },
  {
    example: null,
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  },
)

export const ErrorSchema = t.Object(
  {
    category: t.String({
      example: null,
      description: 'The error category, indicating the general type of error that occurred.',
    }),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}',
        description:
          'Context about the error condition, represented as an object with additional properties that are arrays of strings.',
      }),
    ),
    correlationId: t.String({
      format: 'uuid',
      example: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      description:
        'A unique identifier for the request. Include this value with any error reports or support tickets. It is formatted as a UUID.',
    }),
    errors: t.Optional(
      t.Array(ErrorDetailSchema, {
        example: null,
        description:
          'Further information about the error, represented as an array of ErrorDetail objects.',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps.',
      }),
    ),
    message: t.String({
      example: 'An error occurred',
      description:
        'A human readable message describing the error along with remediation steps where appropriate.',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description: 'A specific category that contains more specific detail about the error.',
      }),
    ),
  },
  {
    example: {
      message: 'Invalid input (details will vary based on the error)',
      correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      category: 'VALIDATION_ERROR',
      links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
    },
    description:
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  },
)

export const MeetingSettingsResponseSchema = t.Object(
  {
    criteria: t.UnionEnum(['ALL', 'NONE'], {
      example: null,
      description: "Specifies the criteria for meetings, with valid values being 'ALL' or 'NONE'.",
      default: undefined,
    }),
    sellingStrategy: t.UnionEnum(['ACCOUNT_BASED', 'LEAD_BASED'], {
      example: null,
      description:
        "Indicates the selling strategy employed, which can be either 'LEAD_BASED' or 'ACCOUNT_BASED'.",
      default: undefined,
    }),
  },
  { example: null },
)

export const PublicSequenceStepDependencyResponseSchema = t.Object(
  {
    createdAt: t.Date({
      example: null,
      description: 'The date and time when this dependency was created, in ISO 8601 format.',
    }),
    dependencyType: t.UnionEnum(['ADAPTIVE_COMPLETION', 'MANUAL_PAUSE', 'TASK_COMPLETION'], {
      example: null,
      description:
        "The type of dependency, which can be either 'TASK_COMPLETION' or 'MANUAL_PAUSE'.",
      default: undefined,
    }),
    id: t.String({ example: null, description: 'The unique identifier for this dependency.' }),
    reliesOnSequenceStepId: t.String({
      example: null,
      description: 'The unique identifier of the sequence step that this dependency relies on.',
    }),
    reliesOnStepOrder: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The order number of the step that this dependency relies on.',
    }),
    requiredBySequenceStepId: t.String({
      example: null,
      description: 'The unique identifier of the sequence step that requires this dependency.',
    }),
    requiredByStepOrder: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The order number of the step that requires this dependency.',
    }),
    updatedAt: t.Date({
      example: null,
      description: 'The date and time when this dependency was last updated, in ISO 8601 format.',
    }),
  },
  { example: null },
)

export const PublicSequenceSettingsResponseSchema = t.Object(
  {
    createdAt: t.Date({
      example: null,
      description: 'The date and time when the sequence settings were created, in ISO 8601 format.',
    }),
    eligibleFollowUpDays: t.UnionEnum(['BUSINESS_DAYS', 'EVERYDAY', 'WEEKDAYS_ONLY'], {
      example: null,
      description:
        "Specifies the days eligible for follow-ups. Valid values include 'EVERYDAY', 'BUSINESS_DAYS', and 'WEEKDAYS_ONLY'.",
      default: undefined,
    }),
    id: t.String({
      example: null,
      description: 'The unique identifier for the sequence settings.',
    }),
    individualTaskRemindersEnabled: t.Boolean({
      example: null,
      description: 'A boolean indicating whether individual task reminders are enabled.',
    }),
    sellingStrategy: t.UnionEnum(['ACCOUNT_BASED', 'LEAD_BASED'], {
      example: null,
      description:
        "The strategy used for selling, which can be either 'LEAD_BASED' or 'ACCOUNT_BASED'.",
      default: undefined,
    }),
    sendWindowEndMinute: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        'The ending minute of the window during which emails can be sent, represented as an integer.',
    }),
    sendWindowStartMinute: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        'The starting minute of the window during which emails can be sent, represented as an integer.',
    }),
    taskReminderMinute: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The minute at which task reminders are sent, represented as an integer.',
    }),
    updatedAt: t.Date({
      example: null,
      description:
        'The date and time when the sequence settings were last updated, in ISO 8601 format.',
    }),
  },
  { example: null },
)

export const PublicEmailPatternResponseSchema = t.Object(
  {
    createdAt: t.Date({
      example: null,
      description: 'The date and time when this email pattern was created, in ISO 8601 format.',
    }),
    id: t.String({
      example: null,
      description: 'The unique identifier for this email pattern. It is a string.',
    }),
    templateId: t.String({
      example: null,
      description:
        'The identifier of the email template associated with this pattern. It is a string.',
    }),
    threadEmailToStepOrder: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description:
          'An integer representing the order of the step to which this email pattern is threaded.',
      }),
    ),
    updatedAt: t.Date({
      example: null,
      description:
        'The date and time when this email pattern was last updated, in ISO 8601 format.',
    }),
  },
  { example: null },
)

export const PublicTaskPatternResponseV2Schema = t.Object(
  {
    createdAt: t.Date({
      example: null,
      description: 'The date and time when this task pattern was created, in ISO 8601 format.',
    }),
    id: t.String({ example: null, description: 'The unique identifier for this task pattern.' }),
    notes: t.Optional(
      t.String({
        example: null,
        description: 'Additional notes or description associated with the task.',
      }),
    ),
    queueId: t.Optional(
      t.String({
        example: null,
        description: 'The identifier for the queue to which this task belongs.',
      }),
    ),
    subject: t.Optional(
      t.String({ example: null, description: 'The subject or title of the task.' }),
    ),
    taskPriority: t.UnionEnum(['HIGH', 'LOW', 'MEDIUM', 'NONE'], {
      example: null,
      description:
        "The priority level of the task, with valid values being 'NONE', 'HIGH', 'MEDIUM', or 'LOW'.",
      default: undefined,
    }),
    taskType: t.UnionEnum(
      ['CALL', 'EMAIL', 'LINKED_IN_CONNECT', 'LINKED_IN_MESSAGE', 'MEETING', 'TODO'],
      {
        example: null,
        description:
          "The type of task, which can be one of the following: 'CALL', 'MEETING', 'EMAIL', 'TODO', 'LINKED_IN_CONNECT', or 'LINKED_IN_MESSAGE'.",
        default: undefined,
      },
    ),
    templateId: t.Optional(
      t.String({
        example: null,
        description: 'The identifier for the template used in this task.',
      }),
    ),
    threadEmailToStepOrder: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description:
          'An integer representing the order of the step to which this email thread relates.',
      }),
    ),
    updatedAt: t.Date({
      example: null,
      description: 'The date and time when this task pattern was last updated, in ISO 8601 format.',
    }),
  },
  { example: null },
)

export const PublicSequenceStepResponseV2Schema = t.Object(
  {
    actionType: t.UnionEnum(['ADAPTIVE_CONTAINER', 'EMAIL', 'FINISH_ENROLLMENT', 'TASK'], {
      example: null,
      description:
        "The type of action to be performed in this step. Valid values include 'EMAIL', 'TASK', and 'FINISH_ENROLLMENT'.",
      default: undefined,
    }),
    createdAt: t.Date({
      example: null,
      description: 'The date and time when this step was created, in ISO 8601 format.',
    }),
    delayMillis: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'The delay before this step is executed, specified in milliseconds.',
    }),
    emailPattern: t.Optional(PublicEmailPatternResponseSchema),
    id: t.String({ example: null, description: 'The unique identifier for this sequence step.' }),
    stepOrder: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer indicating the order of this step within the sequence.',
    }),
    taskPattern: t.Optional(PublicTaskPatternResponseV2Schema),
    updatedAt: t.Date({
      example: null,
      description: 'The date and time when this step was last updated, in ISO 8601 format.',
    }),
  },
  { example: null },
)

export const PublicSequenceResponseV2Schema = t.Object(
  {
    createdAt: t.Date({
      example: null,
      description: 'The date and time when the sequence was created, in ISO 8601 format.',
    }),
    dependencies: t.Array(PublicSequenceStepDependencyResponseSchema, {
      example: null,
      description:
        'An array of dependencies between steps in the sequence, each represented by a PublicSequenceStepDependencyResponse object.',
    }),
    folderId: t.Optional(
      t.String({
        example: null,
        description: 'The identifier for the folder containing the sequence.',
      }),
    ),
    id: t.String({ example: null, description: 'The unique identifier for the sequence.' }),
    name: t.String({ example: null, description: 'The name of the sequence.' }),
    settings: t.Optional(PublicSequenceSettingsResponseSchema),
    steps: t.Array(PublicSequenceStepResponseV2Schema, {
      example: null,
      description:
        'An array of steps included in the sequence, each represented by a PublicSequenceStepResponseV2 object.',
    }),
    updatedAt: t.Date({
      example: null,
      description: 'The date and time when the sequence was last updated, in ISO 8601 format.',
    }),
    userId: t.String({
      example: null,
      description: 'The unique identifier of the user who owns the sequence.',
    }),
  },
  { example: null },
)

export const PublicCreateSequenceUserViewResponseSchema = t.Object(
  {
    email: t.Optional(
      t.String({ example: null, description: 'The email address of the user. It is a string.' }),
    ),
    firstName: t.Optional(
      t.String({ example: null, description: 'The first name of the user. It is a string.' }),
    ),
    lastName: t.Optional(
      t.String({ example: null, description: 'The last name of the user. It is a string.' }),
    ),
  },
  { example: null },
)

export const PublicCreateSequenceResponseSchema = t.Object(
  {
    sequence: PublicSequenceResponseV2Schema,
    userView: t.Optional(PublicCreateSequenceUserViewResponseSchema),
  },
  { example: null },
)

export const PublicSequenceCompanyMetricsResponseSchema = t.Object(
  {
    companiesEngaged: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'The number of companies that have engaged with the sequence. An integer in int64 format.',
    }),
    companiesEnrolled: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'The number of companies that have been enrolled in the sequence. An integer in int64 format.',
    }),
    companiesScheduledMeeting: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'The number of companies that have scheduled a meeting as a result of the sequence. An integer in int64 format.',
    }),
    contactsEnrolledWithCompanyId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'The number of contacts enrolled in the sequence that are associated with a company ID. An integer in int64 format.',
    }),
  },
  { example: null },
)

export const PublicSequenceEmailPatternRequestSchema = t.Object(
  {
    templateId: t.String({
      example: null,
      description:
        'The unique identifier for the email template to be used. It is a string and is required.',
    }),
    threadEmailToStepOrder: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description:
          'An integer indicating the step order to which the email should be threaded. This property is optional.',
      }),
    ),
  },
  { example: null },
)

export const PublicSequenceEngagementTriggersRequestSchema = t.Object(
  {
    numberOfClicks: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description:
          'An integer representing the number of times links within an email must be clicked to trigger an engagement action.',
      }),
    ),
    numberOfOpens: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description:
          'An integer representing the number of times an email must be opened to trigger an engagement action.',
      }),
    ),
  },
  { example: null },
)

export const PublicSequenceEnrollmentLiteResponseSchema = t.Object(
  {
    enrolledAt: t.Date({
      example: null,
      description:
        'The date and time when the contact was enrolled in the sequence, in ISO 8601 format.',
    }),
    id: t.String({
      example: null,
      description: 'The unique identifier for the sequence enrollment.',
    }),
    toEmail: t.String({
      example: null,
      description: 'The email address of the contact who is enrolled in the sequence.',
    }),
    updatedAt: t.Date({
      example: null,
      description:
        'The date and time when the sequence enrollment was last updated, in ISO 8601 format.',
    }),
  },
  { example: null },
)

export const PublicSequenceEnrollmentRequestSchema = t.Object(
  {
    contactId: t.String({
      example: null,
      description:
        'The unique identifier of the contact to be enrolled in the sequence. It is a string.',
    }),
    senderAliasAddress: t.Optional(
      t.String({
        example: null,
        description:
          "An optional alias email address that can be used as the sender's address. It is a string.",
      }),
    ),
    senderEmail: t.String({
      example: null,
      description:
        'The email address of the sender responsible for the sequence enrollment. It is a string.',
    }),
    sequenceId: t.String({
      example: null,
      description:
        'The unique identifier of the sequence in which the contact is to be enrolled. It is a string.',
    }),
  },
  { example: null },
)

export const PublicSequenceEnrollmentResponseSchema = t.Object(
  {
    enrolledAt: t.Date({
      example: null,
      description:
        'The date and time when the contact was enrolled in the sequence, in ISO 8601 format.',
    }),
    enrolledBy: t.String({
      example: null,
      description: 'The unique identifier of the user who enrolled the contact in the sequence.',
    }),
    enrolledByEmail: t.String({
      example: null,
      description: 'The email address of the user who enrolled the contact in the sequence.',
    }),
    id: t.String({
      example: null,
      description: 'The unique identifier for the sequence enrollment.',
    }),
    sequenceId: t.String({
      example: null,
      description: 'The unique identifier of the sequence in which the contact is enrolled.',
    }),
    sequenceName: t.String({
      example: null,
      description: 'The name of the sequence in which the contact is enrolled.',
    }),
    toEmail: t.String({
      example: null,
      description: 'The email address of the contact enrolled in the sequence.',
    }),
    updatedAt: t.Date({
      example: null,
      description:
        'The date and time when the sequence enrollment was last updated, in ISO 8601 format.',
    }),
  },
  { example: null },
)

export const PublicSequenceEnrollmentStatusByStepResponseSchema = t.Object(
  {
    count: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'An integer in int64 format representing the number of enrollments at the current step.',
    }),
    currentStepOrder: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer indicating the order of the current step in the sequence.',
    }),
    enrollmentStatus: t.String({
      example: null,
      description: 'A string representing the status of the enrollment at the current step.',
    }),
  },
  { example: null },
)

export const PublicSequenceStepPerformanceResponseSchema = t.Object(
  {
    calls: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'An integer (int64) representing the number of calls made in this step.',
    }),
    callsConnected: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'An integer (int64) indicating the number of calls that were successfully connected in this step.',
    }),
    clicked: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'An integer (int64) showing the number of times links in emails from this step have been clicked.',
    }),
    executionCount: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'An integer (int64) indicating the number of times this step has been executed.',
    }),
    meetingsBooked: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'An integer (int64) representing the number of meetings booked as a result of this step.',
    }),
    onTimeTaskCompletionCount: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'An integer (int64) representing the number of tasks completed on time in this step.',
    }),
    onTimeTaskCompletionSum: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'An integer (int64) indicating the sum of on-time task completions for this step.',
    }),
    opened: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'An integer (int64) indicating how many times emails from this step have been opened.',
    }),
    personalizationRateAvg: t.Optional(
      t.Number({
        example: null,
        description: 'A number representing the average personalization rate for this step.',
      }),
    ),
    personalizationRateCount: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'An integer (int64) indicating the count of personalized actions in this step.',
    }),
    replied: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'An integer (int64) representing the number of replies received from emails sent in this step.',
    }),
    stepKey: t.String({
      example: null,
      description: 'A string that uniquely identifies the step.',
    }),
    stepOrder: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer representing the order of the step within the sequence.',
    }),
    tasksCompleted: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'An integer (int64) indicating the number of tasks completed in this step.',
    }),
  },
  { example: null },
)

export const PublicSequencePerformanceSummaryResponseSchema = t.Object(
  {
    associatedDeals: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: null,
        description:
          'The number of deals associated with the sequence. Represented as an integer in int64 format.',
      }),
    ),
    bounced: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'The number of emails in the sequence that bounced. Represented as an integer in int64 format.',
    }),
    clicked: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'The number of times links in the sequence emails have been clicked. Represented as an integer in int64 format.',
    }),
    contacts: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'The total number of contacts associated with the sequence. Represented as an integer in int64 format.',
    }),
    dealsClosed: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: null,
        description:
          'The number of deals closed as a result of the sequence. Represented as an integer in int64 format.',
      }),
    ),
    engaged: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'The number of contacts who engaged with the sequence. Represented as an integer in int64 format.',
    }),
    enrolled: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'The number of contacts enrolled in the sequence. Represented as an integer in int64 format.',
    }),
    meetingsBooked: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'The number of meetings booked as a result of the sequence. Represented as an integer in int64 format.',
    }),
    noResponse: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'The number of contacts who did not respond to the sequence. Represented as an integer in int64 format.',
    }),
    opened: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'The number of times emails in the sequence have been opened. Represented as an integer in int64 format.',
    }),
    replied: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'The number of replies received from emails in the sequence. Represented as an integer in int64 format.',
    }),
    totalRevenue: t.Optional(
      t.Number({
        example: null,
        description: 'The total revenue generated from the sequence. Represented as a number.',
      }),
    ),
    unsubscribed: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'The number of contacts who unsubscribed from the sequence. Represented as an integer in int64 format.',
    }),
  },
  { example: null },
)

export const PublicSequenceTimelinePointResponseSchema = t.Object(
  {
    enrolledAt: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'The time at which the enrollment occurred, represented as a Unix timestamp in milliseconds.',
    }),
    enrollments: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'The total number of enrollments recorded at this point in the sequence timeline. Represented as an integer.',
    }),
    meetingsBooked: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'The number of meetings booked at this point in the sequence timeline. Represented as an integer.',
    }),
  },
  { example: null },
)

export const PublicSequencePerformanceResponseSchema = t.Object(
  {
    companyMetrics: t.Optional(PublicSequenceCompanyMetricsResponseSchema),
    sequenceId: t.String({
      example: null,
      description: 'The unique identifier for the sequence, represented as a string.',
    }),
    statusByStep: t.Array(PublicSequenceEnrollmentStatusByStepResponseSchema, {
      example: null,
      description:
        'An array of objects detailing the enrollment status for each step in the sequence, including the count and current step order.',
    }),
    steps: t.Array(PublicSequenceStepPerformanceResponseSchema, {
      example: null,
      description:
        'An array of objects, each representing the performance metrics for individual steps within the sequence.',
    }),
    summary: PublicSequencePerformanceSummaryResponseSchema,
    timeline: t.Array(PublicSequenceTimelinePointResponseSchema, {
      example: null,
      description:
        'An array of objects representing points in time with specific performance metrics, such as enrollments and meetings booked.',
    }),
  },
  { example: null },
)

export const PublicSequenceStepDependencyRequestSchema = t.Object(
  {
    branchNumber: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer indicating the branch number associated with the dependency.',
    }),
    dependencyType: t.UnionEnum(['ADAPTIVE_COMPLETION', 'MANUAL_PAUSE', 'TASK_COMPLETION'], {
      example: null,
      description:
        "A string indicating the type of dependency. Valid values include 'TASK_COMPLETION' and 'MANUAL_PAUSE'.",
      default: undefined,
    }),
    reliesOnStepOrder: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        'An integer representing the order of the step that is relied upon by another step.',
    }),
    requiredByStepOrder: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer representing the order of the step that requires the dependency.',
    }),
  },
  { example: null },
)

export const UnenrollmentSettingsResponseSchema = t.Object(
  { emailSettings: EmailSettingsResponseSchema, meetingSettings: MeetingSettingsResponseSchema },
  { example: null },
)

export const PublicSequenceSettingsRequestSchema = t.Object(
  {
    eligibleFollowUpDays: t.UnionEnum(['BUSINESS_DAYS', 'EVERYDAY', 'WEEKDAYS_ONLY'], {
      example: null,
      description:
        "Specifies the days on which follow-ups are eligible to be sent. Valid values include 'EVERYDAY', 'BUSINESS_DAYS', and 'WEEKDAYS_ONLY'.",
      default: undefined,
    }),
    individualTaskRemindersEnabled: t.Boolean({
      example: null,
      description: 'A boolean indicating whether individual task reminders are enabled.',
    }),
    sellingStrategy: t.UnionEnum(['ACCOUNT_BASED', 'LEAD_BASED'], {
      example: null,
      description:
        "Defines the selling strategy to be used. Valid values include 'LEAD_BASED' and 'ACCOUNT_BASED'.",
      default: undefined,
    }),
    sendWindowEndMinute: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        'An integer representing the end minute of the window during which emails can be sent.',
    }),
    sendWindowStartMinute: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        'An integer representing the start minute of the window during which emails can be sent.',
    }),
    taskCreationMinute: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer indicating the minute at which tasks should be created.',
    }),
    taskReminderMinute: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer indicating the minute at which task reminders should be sent.',
    }),
    unenrollmentSettings: UnenrollmentSettingsResponseSchema,
    useThreadedFollowUps: t.Boolean({
      example: null,
      description: 'A boolean indicating whether follow-ups should be threaded.',
    }),
  },
  { example: null },
)

export const PublicSequenceTaskPatternRequestSchema = t.Object(
  {
    notes: t.Optional(
      t.String({
        example: null,
        description: 'A string containing additional notes or details about the task.',
      }),
    ),
    queueId: t.Optional(
      t.String({
        example: null,
        description: 'A string identifier for the queue to which the task belongs.',
      }),
    ),
    subject: t.Optional(
      t.String({ example: null, description: 'A string representing the subject of the task.' }),
    ),
    taskPriority: t.UnionEnum(['HIGH', 'LOW', 'MEDIUM', 'NONE'], {
      example: null,
      description:
        "The priority level of the task. Valid values include 'NONE', 'HIGH', 'MEDIUM', and 'LOW'.",
      default: undefined,
    }),
    taskType: t.UnionEnum(
      ['CALL', 'EMAIL', 'LINKED_IN_CONNECT', 'LINKED_IN_MESSAGE', 'MEETING', 'TODO'],
      {
        example: null,
        description:
          "The type of task to be performed. Valid values include 'CALL', 'MEETING', 'EMAIL', 'TODO', 'LINKED_IN_CONNECT', and 'LINKED_IN_MESSAGE'.",
        default: undefined,
      },
    ),
    templateId: t.Optional(
      t.String({
        example: null,
        description: 'A string identifier for the template associated with the task.',
      }),
    ),
    threadEmailToStepOrder: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description:
          'An integer representing the order of the step to which the email should be threaded.',
      }),
    ),
  },
  { example: null },
)

export const PublicSequenceStepVariantRequestSchema = t.Object(
  {
    activated: t.Boolean({
      example: null,
      description: 'A boolean indicating whether this variant is active.',
    }),
    emailPattern: t.Optional(PublicSequenceEmailPatternRequestSchema),
    taskPattern: t.Optional(PublicSequenceTaskPatternRequestSchema),
    variantOrdinal: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        'An integer indicating the order of this variant among other variants of the same step.',
    }),
  },
  { example: null },
)

export const PublicSequenceStepRequestSchema = t.Object(
  {
    actionType: t.UnionEnum(['ADAPTIVE_CONTAINER', 'EMAIL', 'FINISH_ENROLLMENT', 'TASK'], {
      example: null,
      description:
        "A string indicating the type of action to be performed in this step. Valid values include 'EMAIL', 'TASK', and 'FINISH_ENROLLMENT'.",
      default: undefined,
    }),
    branchNumber: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        'An integer representing the branch number of this step, used for branching logic in sequences.',
    }),
    delayMillis: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'An integer representing the delay in milliseconds before this step is executed.',
    }),
    delayMillisMax: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: null,
        description: 'An integer specifying the maximum delay in milliseconds for this step.',
      }),
    ),
    delayMillisMin: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: null,
        description: 'An integer specifying the minimum delay in milliseconds for this step.',
      }),
    ),
    dynamic: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether the step is dynamic, allowing for conditional execution based on certain criteria.',
    }),
    emailPattern: t.Optional(PublicSequenceEmailPatternRequestSchema),
    stepOrder: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer indicating the order of the step within the sequence.',
    }),
    taskPattern: t.Optional(PublicSequenceTaskPatternRequestSchema),
    variants: t.Array(PublicSequenceStepVariantRequestSchema, {
      example: null,
      description:
        'An array of PublicSequenceStepVariantRequest objects, each representing a variant of this step.',
    }),
  },
  { example: null },
)

export const PublicSequenceRequestSchema = t.Object(
  {
    dependencies: t.Array(PublicSequenceStepDependencyRequestSchema, {
      example: null,
      description:
        'An array of dependencies between sequence steps, each defined by the PublicSequenceStepDependencyRequest schema.',
    }),
    dynamic: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the sequence is dynamic.',
    }),
    engagementTriggers: t.Optional(PublicSequenceEngagementTriggersRequestSchema),
    folderId: t.Optional(
      t.String({
        example: null,
        description: 'The identifier of the folder where the sequence is stored. It is a string.',
      }),
    ),
    name: t.String({ example: null, description: 'The name of the sequence. It is a string.' }),
    settings: PublicSequenceSettingsRequestSchema,
    steps: t.Array(PublicSequenceStepRequestSchema, {
      example: null,
      description:
        'An array of steps in the sequence, each defined by the PublicSequenceStepRequest schema.',
    }),
  },
  { example: null },
)

export const PublicTaskPatternResponseSchema = t.Object(
  {
    createdAt: t.Date({
      example: null,
      description: 'The date and time when this task pattern was created, in ISO 8601 format.',
    }),
    id: t.String({ example: null, description: 'The unique identifier for this task pattern.' }),
    notes: t.Optional(
      t.String({
        example: null,
        description: 'Additional notes related to the task, represented as a string.',
      }),
    ),
    queueId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the ID of the queue to which this task belongs.',
      }),
    ),
    subject: t.Optional(
      t.String({ example: null, description: 'The subject of the task, represented as a string.' }),
    ),
    taskPriority: t.UnionEnum(['HIGH', 'LOW', 'MEDIUM', 'NONE'], {
      example: null,
      description:
        "The priority level of the task, with valid values including 'NONE', 'HIGH', 'MEDIUM', and 'LOW'.",
      default: undefined,
    }),
    taskType: t.UnionEnum(
      ['CALL', 'EMAIL', 'LINKED_IN_CONNECT', 'LINKED_IN_MESSAGE', 'MEETING', 'TODO'],
      {
        example: null,
        description:
          "The type of task, with valid values including 'CALL', 'MEETING', 'EMAIL', 'TODO', 'LINKED_IN_CONNECT', and 'LINKED_IN_MESSAGE'.",
        default: undefined,
      },
    ),
    templateId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: null,
        description: 'An integer representing the ID of the template associated with this task.',
      }),
    ),
    threadEmailToStepOrder: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer indicating the step order to which this email task is threaded.',
      }),
    ),
    updatedAt: t.Date({
      example: null,
      description: 'The date and time when this task pattern was last updated, in ISO 8601 format.',
    }),
  },
  { example: null },
)

export const PublicSequenceStepResponseSchema = t.Object(
  {
    actionType: t.UnionEnum(['ADAPTIVE_CONTAINER', 'EMAIL', 'FINISH_ENROLLMENT', 'TASK'], {
      example: null,
      description:
        "The type of action to be performed in this step. Valid values include 'EMAIL', 'TASK', and 'FINISH_ENROLLMENT'.",
      default: undefined,
    }),
    createdAt: t.Date({
      example: null,
      description: 'The date and time when this step was created, in ISO 8601 format.',
    }),
    delayMillis: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'The delay before executing this step, specified in milliseconds as a 64-bit integer.',
    }),
    emailPattern: t.Optional(PublicEmailPatternResponseSchema),
    id: t.String({
      example: null,
      description: 'The unique identifier for this sequence step, represented as a string.',
    }),
    stepOrder: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer indicating the order of this step within the sequence.',
    }),
    taskPattern: t.Optional(PublicTaskPatternResponseSchema),
    updatedAt: t.Date({
      example: null,
      description: 'The date and time when this step was last updated, in ISO 8601 format.',
    }),
  },
  { example: null },
)

export const PublicSequenceResponseSchema = t.Object(
  {
    createdAt: t.Date({
      example: null,
      description: 'The date and time when the sequence was created, in ISO 8601 format.',
    }),
    dependencies: t.Array(PublicSequenceStepDependencyResponseSchema, {
      example: null,
      description:
        'An array of dependencies between sequence steps, each represented by a PublicSequenceStepDependencyResponse object.',
    }),
    folderId: t.Optional(
      t.String({
        example: null,
        description: 'The unique identifier for the folder containing the sequence.',
      }),
    ),
    id: t.String({ example: null, description: 'The unique identifier for the sequence.' }),
    name: t.String({ example: null, description: 'The name of the sequence.' }),
    settings: t.Optional(PublicSequenceSettingsResponseSchema),
    steps: t.Array(PublicSequenceStepResponseSchema, {
      example: null,
      description:
        'An array of steps included in the sequence, each represented by a PublicSequenceStepResponse object.',
    }),
    updatedAt: t.Date({
      example: null,
      description: 'The date and time when the sequence was last updated, in ISO 8601 format.',
    }),
    userId: t.String({
      example: null,
      description: 'The unique identifier of the user who owns the sequence.',
    }),
  },
  { example: null },
)
