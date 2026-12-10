import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const NextPageSchema = z
  .object({
    after: z
      .string()
      .meta({
        description: 'A string token used as a cursor to fetch the next page of results.',
        examples: [null],
      }),
    link: z
      .string()
      .meta({
        description: 'A string URL that provides a direct link to the next page of results.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
    examples: [null],
  })

export type NextPage = z.infer<typeof NextPageSchema>

export const PreviousPageSchema = z
  .object({
    before: z
      .string()
      .meta({
        description: 'A string token used to retrieve the previous page of results.',
        examples: [null],
      }),
    link: z
      .string()
      .meta({
        description: 'A string URL that points to the previous page of results.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
    examples: [null],
  })

export type PreviousPage = z.infer<typeof PreviousPageSchema>

export const PagingSchema = z
  .object({ next: NextPageSchema.exactOptional(), prev: PreviousPageSchema.exactOptional() })
  .meta({
    description:
      'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
    examples: [null],
  })

export type Paging = z.infer<typeof PagingSchema>

export const PublicSequenceLiteResponseSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the sequence was created, in ISO 8601 format.',
        examples: [null],
      }),
    folderId: z
      .string()
      .meta({
        description:
          'The identifier of the folder containing the sequence, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the sequence, represented as a string.',
        examples: [null],
      }),
    name: z
      .string()
      .meta({
        description: 'The name of the sequence, represented as a string.',
        examples: [null],
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the sequence was last updated, in ISO 8601 format.',
        examples: [null],
      }),
    userId: z
      .string()
      .meta({
        description:
          'The unique identifier of the user associated with the sequence, represented as a string.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicSequenceLiteResponse = z.infer<typeof PublicSequenceLiteResponseSchema>

export const CollectionResponseWithTotalPublicSequenceLiteResponseSchema = z
  .object({
    paging: PagingSchema.exactOptional(),
    results: z
      .array(PublicSequenceLiteResponseSchema)
      .meta({
        description:
          'An array of sequence objects, each represented by a PublicSequenceLiteResponse.',
        examples: [null],
      }),
    total: z
      .int32()
      .meta({
        description: 'The total number of sequences available. It is an integer value.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponseWithTotalPublicSequenceLiteResponse = z.infer<
  typeof CollectionResponseWithTotalPublicSequenceLiteResponseSchema
>

export const EmailSettingsResponseSchema = z
  .object({
    criteria: z
      .enum(['ALL', 'NONE'])
      .meta({
        description:
          "A string representing the criteria for email settings. Valid values include 'ALL' and 'NONE'.",
        examples: [null],
      }),
    sellingStrategy: z
      .enum(['ACCOUNT_BASED', 'LEAD_BASED'])
      .meta({
        description:
          "A string indicating the selling strategy for email settings. Valid values are 'LEAD_BASED' and 'ACCOUNT_BASED'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type EmailSettingsResponse = z.infer<typeof EmailSettingsResponseSchema>

export const ErrorDetailSchema = z
  .object({
    code: z
      .string()
      .meta({
        description:
          'The status code associated with the error detail, indicating the type of error encountered.',
        examples: [null],
      })
      .exactOptional(),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description:
          'Context about the error condition, provided as an object with additional properties. This can include specific details such as missing scopes.',
        examples: ['{missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    in: z
      .string()
      .meta({
        description:
          'The name of the field or parameter in which the error was found. This provides context about where the error occurred.',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate. This is a required field.',
        examples: [null],
      }),
    subCategory: z
      .string()
      .meta({
        description:
          'A specific category that contains more specific detail about the error, helping to further classify the error.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    examples: [null],
  })

export type ErrorDetail = z.infer<typeof ErrorDetailSchema>

export const ErrorSchema = z
  .object({
    category: z
      .string()
      .meta({
        description: 'The error category, indicating the general type of error that occurred.',
        examples: [null],
      }),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description:
          'Context about the error condition, represented as an object with additional properties that are arrays of strings.',
        examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    correlationId: z
      .uuid()
      .meta({
        description:
          'A unique identifier for the request. Include this value with any error reports or support tickets. It is formatted as a UUID.',
        examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
      }),
    errors: z
      .array(ErrorDetailSchema)
      .meta({
        description:
          'Further information about the error, represented as an array of ErrorDetail objects.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps.',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate.',
        examples: ['An error occurred'],
      }),
    subCategory: z
      .string()
      .meta({
        description: 'A specific category that contains more specific detail about the error.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type Error = z.infer<typeof ErrorSchema>

export const MeetingSettingsResponseSchema = z
  .object({
    criteria: z
      .enum(['ALL', 'NONE'])
      .meta({
        description:
          "Specifies the criteria for meetings, with valid values being 'ALL' or 'NONE'.",
        examples: [null],
      }),
    sellingStrategy: z
      .enum(['ACCOUNT_BASED', 'LEAD_BASED'])
      .meta({
        description:
          "Indicates the selling strategy employed, which can be either 'LEAD_BASED' or 'ACCOUNT_BASED'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type MeetingSettingsResponse = z.infer<typeof MeetingSettingsResponseSchema>

export const PublicSequenceStepDependencyResponseSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when this dependency was created, in ISO 8601 format.',
        examples: [null],
      }),
    dependencyType: z
      .enum(['ADAPTIVE_COMPLETION', 'MANUAL_PAUSE', 'TASK_COMPLETION'])
      .meta({
        description:
          "The type of dependency, which can be either 'TASK_COMPLETION' or 'MANUAL_PAUSE'.",
        examples: [null],
      }),
    id: z
      .string()
      .meta({ description: 'The unique identifier for this dependency.', examples: [null] }),
    reliesOnSequenceStepId: z
      .string()
      .meta({
        description: 'The unique identifier of the sequence step that this dependency relies on.',
        examples: [null],
      }),
    reliesOnStepOrder: z
      .int32()
      .meta({
        description: 'The order number of the step that this dependency relies on.',
        examples: [null],
      }),
    requiredBySequenceStepId: z
      .string()
      .meta({
        description: 'The unique identifier of the sequence step that requires this dependency.',
        examples: [null],
      }),
    requiredByStepOrder: z
      .int32()
      .meta({
        description: 'The order number of the step that requires this dependency.',
        examples: [null],
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when this dependency was last updated, in ISO 8601 format.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicSequenceStepDependencyResponse = z.infer<
  typeof PublicSequenceStepDependencyResponseSchema
>

export const PublicSequenceSettingsResponseSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the sequence settings were created, in ISO 8601 format.',
        examples: [null],
      }),
    eligibleFollowUpDays: z
      .enum(['BUSINESS_DAYS', 'EVERYDAY', 'WEEKDAYS_ONLY'])
      .meta({
        description:
          "Specifies the days eligible for follow-ups. Valid values include 'EVERYDAY', 'BUSINESS_DAYS', and 'WEEKDAYS_ONLY'.",
        examples: [null],
      }),
    id: z
      .string()
      .meta({ description: 'The unique identifier for the sequence settings.', examples: [null] }),
    individualTaskRemindersEnabled: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether individual task reminders are enabled.',
        examples: [null],
      }),
    sellingStrategy: z
      .enum(['ACCOUNT_BASED', 'LEAD_BASED'])
      .meta({
        description:
          "The strategy used for selling, which can be either 'LEAD_BASED' or 'ACCOUNT_BASED'.",
        examples: [null],
      }),
    sendWindowEndMinute: z
      .int32()
      .meta({
        description:
          'The ending minute of the window during which emails can be sent, represented as an integer.',
        examples: [null],
      }),
    sendWindowStartMinute: z
      .int32()
      .meta({
        description:
          'The starting minute of the window during which emails can be sent, represented as an integer.',
        examples: [null],
      }),
    taskReminderMinute: z
      .int32()
      .meta({
        description: 'The minute at which task reminders are sent, represented as an integer.',
        examples: [null],
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the sequence settings were last updated, in ISO 8601 format.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicSequenceSettingsResponse = z.infer<typeof PublicSequenceSettingsResponseSchema>

export const PublicEmailPatternResponseSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when this email pattern was created, in ISO 8601 format.',
        examples: [null],
      }),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for this email pattern. It is a string.',
        examples: [null],
      }),
    templateId: z
      .string()
      .meta({
        description:
          'The identifier of the email template associated with this pattern. It is a string.',
        examples: [null],
      }),
    threadEmailToStepOrder: z
      .int32()
      .meta({
        description:
          'An integer representing the order of the step to which this email pattern is threaded.',
        examples: [null],
      })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when this email pattern was last updated, in ISO 8601 format.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicEmailPatternResponse = z.infer<typeof PublicEmailPatternResponseSchema>

export const PublicTaskPatternResponseV2Schema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when this task pattern was created, in ISO 8601 format.',
        examples: [null],
      }),
    id: z
      .string()
      .meta({ description: 'The unique identifier for this task pattern.', examples: [null] }),
    notes: z
      .string()
      .meta({
        description: 'Additional notes or description associated with the task.',
        examples: [null],
      })
      .exactOptional(),
    queueId: z
      .string()
      .meta({
        description: 'The identifier for the queue to which this task belongs.',
        examples: [null],
      })
      .exactOptional(),
    subject: z
      .string()
      .meta({ description: 'The subject or title of the task.', examples: [null] })
      .exactOptional(),
    taskPriority: z
      .enum(['HIGH', 'LOW', 'MEDIUM', 'NONE'])
      .meta({
        description:
          "The priority level of the task, with valid values being 'NONE', 'HIGH', 'MEDIUM', or 'LOW'.",
        examples: [null],
      }),
    taskType: z
      .enum(['CALL', 'EMAIL', 'LINKED_IN_CONNECT', 'LINKED_IN_MESSAGE', 'MEETING', 'TODO'])
      .meta({
        description:
          "The type of task, which can be one of the following: 'CALL', 'MEETING', 'EMAIL', 'TODO', 'LINKED_IN_CONNECT', or 'LINKED_IN_MESSAGE'.",
        examples: [null],
      }),
    templateId: z
      .string()
      .meta({ description: 'The identifier for the template used in this task.', examples: [null] })
      .exactOptional(),
    threadEmailToStepOrder: z
      .int32()
      .meta({
        description:
          'An integer representing the order of the step to which this email thread relates.',
        examples: [null],
      })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when this task pattern was last updated, in ISO 8601 format.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicTaskPatternResponseV2 = z.infer<typeof PublicTaskPatternResponseV2Schema>

export const PublicSequenceStepResponseV2Schema = z
  .object({
    actionType: z
      .enum(['ADAPTIVE_CONTAINER', 'EMAIL', 'FINISH_ENROLLMENT', 'TASK'])
      .meta({
        description:
          "The type of action to be performed in this step. Valid values include 'EMAIL', 'TASK', and 'FINISH_ENROLLMENT'.",
        examples: [null],
      }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when this step was created, in ISO 8601 format.',
        examples: [null],
      }),
    delayMillis: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The delay before this step is executed, specified in milliseconds.',
        examples: [null],
      }),
    emailPattern: PublicEmailPatternResponseSchema.exactOptional(),
    id: z
      .string()
      .meta({ description: 'The unique identifier for this sequence step.', examples: [null] }),
    stepOrder: z
      .int32()
      .meta({
        description: 'An integer indicating the order of this step within the sequence.',
        examples: [null],
      }),
    taskPattern: PublicTaskPatternResponseV2Schema.exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when this step was last updated, in ISO 8601 format.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicSequenceStepResponseV2 = z.infer<typeof PublicSequenceStepResponseV2Schema>

export const PublicSequenceResponseV2Schema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the sequence was created, in ISO 8601 format.',
        examples: [null],
      }),
    dependencies: z
      .array(PublicSequenceStepDependencyResponseSchema)
      .meta({
        description:
          'An array of dependencies between steps in the sequence, each represented by a PublicSequenceStepDependencyResponse object.',
        examples: [null],
      }),
    folderId: z
      .string()
      .meta({
        description: 'The identifier for the folder containing the sequence.',
        examples: [null],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The unique identifier for the sequence.', examples: [null] }),
    name: z.string().meta({ description: 'The name of the sequence.', examples: [null] }),
    settings: PublicSequenceSettingsResponseSchema.exactOptional(),
    steps: z
      .array(PublicSequenceStepResponseV2Schema)
      .meta({
        description:
          'An array of steps included in the sequence, each represented by a PublicSequenceStepResponseV2 object.',
        examples: [null],
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the sequence was last updated, in ISO 8601 format.',
        examples: [null],
      }),
    userId: z
      .string()
      .meta({
        description: 'The unique identifier of the user who owns the sequence.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicSequenceResponseV2 = z.infer<typeof PublicSequenceResponseV2Schema>

export const PublicCreateSequenceUserViewResponseSchema = z
  .object({
    email: z
      .string()
      .meta({ description: 'The email address of the user. It is a string.', examples: [null] })
      .exactOptional(),
    firstName: z
      .string()
      .meta({ description: 'The first name of the user. It is a string.', examples: [null] })
      .exactOptional(),
    lastName: z
      .string()
      .meta({ description: 'The last name of the user. It is a string.', examples: [null] })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicCreateSequenceUserViewResponse = z.infer<
  typeof PublicCreateSequenceUserViewResponseSchema
>

export const PublicCreateSequenceResponseSchema = z
  .object({
    sequence: PublicSequenceResponseV2Schema,
    userView: PublicCreateSequenceUserViewResponseSchema.exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicCreateSequenceResponse = z.infer<typeof PublicCreateSequenceResponseSchema>

export const PublicSequenceCompanyMetricsResponseSchema = z
  .object({
    companiesEngaged: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The number of companies that have engaged with the sequence. An integer in int64 format.',
        examples: [null],
      }),
    companiesEnrolled: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The number of companies that have been enrolled in the sequence. An integer in int64 format.',
        examples: [null],
      }),
    companiesScheduledMeeting: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The number of companies that have scheduled a meeting as a result of the sequence. An integer in int64 format.',
        examples: [null],
      }),
    contactsEnrolledWithCompanyId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The number of contacts enrolled in the sequence that are associated with a company ID. An integer in int64 format.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicSequenceCompanyMetricsResponse = z.infer<
  typeof PublicSequenceCompanyMetricsResponseSchema
>

export const PublicSequenceEmailPatternRequestSchema = z
  .object({
    templateId: z
      .string()
      .meta({
        description:
          'The unique identifier for the email template to be used. It is a string and is required.',
        examples: [null],
      }),
    threadEmailToStepOrder: z
      .int32()
      .meta({
        description:
          'An integer indicating the step order to which the email should be threaded. This property is optional.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicSequenceEmailPatternRequest = z.infer<
  typeof PublicSequenceEmailPatternRequestSchema
>

export const PublicSequenceEngagementTriggersRequestSchema = z
  .object({
    numberOfClicks: z
      .int32()
      .meta({
        description:
          'An integer representing the number of times links within an email must be clicked to trigger an engagement action.',
        examples: [null],
      })
      .exactOptional(),
    numberOfOpens: z
      .int32()
      .meta({
        description:
          'An integer representing the number of times an email must be opened to trigger an engagement action.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicSequenceEngagementTriggersRequest = z.infer<
  typeof PublicSequenceEngagementTriggersRequestSchema
>

export const PublicSequenceEnrollmentLiteResponseSchema = z
  .object({
    enrolledAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the contact was enrolled in the sequence, in ISO 8601 format.',
        examples: [null],
      }),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the sequence enrollment.',
        examples: [null],
      }),
    toEmail: z
      .string()
      .meta({
        description: 'The email address of the contact who is enrolled in the sequence.',
        examples: [null],
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the sequence enrollment was last updated, in ISO 8601 format.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicSequenceEnrollmentLiteResponse = z.infer<
  typeof PublicSequenceEnrollmentLiteResponseSchema
>

export const PublicSequenceEnrollmentRequestSchema = z
  .object({
    contactId: z
      .string()
      .meta({
        description:
          'The unique identifier of the contact to be enrolled in the sequence. It is a string.',
        examples: [null],
      }),
    senderAliasAddress: z
      .string()
      .meta({
        description:
          "An optional alias email address that can be used as the sender's address. It is a string.",
        examples: [null],
      })
      .exactOptional(),
    senderEmail: z
      .string()
      .meta({
        description:
          'The email address of the sender responsible for the sequence enrollment. It is a string.',
        examples: [null],
      }),
    sequenceId: z
      .string()
      .meta({
        description:
          'The unique identifier of the sequence in which the contact is to be enrolled. It is a string.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicSequenceEnrollmentRequest = z.infer<typeof PublicSequenceEnrollmentRequestSchema>

export const PublicSequenceEnrollmentResponseSchema = z
  .object({
    enrolledAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the contact was enrolled in the sequence, in ISO 8601 format.',
        examples: [null],
      }),
    enrolledBy: z
      .string()
      .meta({
        description: 'The unique identifier of the user who enrolled the contact in the sequence.',
        examples: [null],
      }),
    enrolledByEmail: z
      .string()
      .meta({
        description: 'The email address of the user who enrolled the contact in the sequence.',
        examples: [null],
      }),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the sequence enrollment.',
        examples: [null],
      }),
    sequenceId: z
      .string()
      .meta({
        description: 'The unique identifier of the sequence in which the contact is enrolled.',
        examples: [null],
      }),
    sequenceName: z
      .string()
      .meta({
        description: 'The name of the sequence in which the contact is enrolled.',
        examples: [null],
      }),
    toEmail: z
      .string()
      .meta({
        description: 'The email address of the contact enrolled in the sequence.',
        examples: [null],
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the sequence enrollment was last updated, in ISO 8601 format.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicSequenceEnrollmentResponse = z.infer<
  typeof PublicSequenceEnrollmentResponseSchema
>

export const PublicSequenceEnrollmentStatusByStepResponseSchema = z
  .object({
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'An integer in int64 format representing the number of enrollments at the current step.',
        examples: [null],
      }),
    currentStepOrder: z
      .int32()
      .meta({
        description: 'An integer indicating the order of the current step in the sequence.',
        examples: [null],
      }),
    enrollmentStatus: z
      .string()
      .meta({
        description: 'A string representing the status of the enrollment at the current step.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicSequenceEnrollmentStatusByStepResponse = z.infer<
  typeof PublicSequenceEnrollmentStatusByStepResponseSchema
>

export const PublicSequenceStepPerformanceResponseSchema = z
  .object({
    calls: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'An integer (int64) representing the number of calls made in this step.',
        examples: [null],
      }),
    callsConnected: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'An integer (int64) indicating the number of calls that were successfully connected in this step.',
        examples: [null],
      }),
    clicked: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'An integer (int64) showing the number of times links in emails from this step have been clicked.',
        examples: [null],
      }),
    executionCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'An integer (int64) indicating the number of times this step has been executed.',
        examples: [null],
      }),
    meetingsBooked: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'An integer (int64) representing the number of meetings booked as a result of this step.',
        examples: [null],
      }),
    onTimeTaskCompletionCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'An integer (int64) representing the number of tasks completed on time in this step.',
        examples: [null],
      }),
    onTimeTaskCompletionSum: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'An integer (int64) indicating the sum of on-time task completions for this step.',
        examples: [null],
      }),
    opened: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'An integer (int64) indicating how many times emails from this step have been opened.',
        examples: [null],
      }),
    personalizationRateAvg: z
      .number()
      .meta({
        description: 'A number representing the average personalization rate for this step.',
        examples: [null],
      })
      .exactOptional(),
    personalizationRateCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'An integer (int64) indicating the count of personalized actions in this step.',
        examples: [null],
      }),
    replied: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'An integer (int64) representing the number of replies received from emails sent in this step.',
        examples: [null],
      }),
    stepKey: z
      .string()
      .meta({ description: 'A string that uniquely identifies the step.', examples: [null] }),
    stepOrder: z
      .int32()
      .meta({
        description: 'An integer representing the order of the step within the sequence.',
        examples: [null],
      }),
    tasksCompleted: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'An integer (int64) indicating the number of tasks completed in this step.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicSequenceStepPerformanceResponse = z.infer<
  typeof PublicSequenceStepPerformanceResponseSchema
>

export const PublicSequencePerformanceSummaryResponseSchema = z
  .object({
    associatedDeals: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The number of deals associated with the sequence. Represented as an integer in int64 format.',
        examples: [null],
      })
      .exactOptional(),
    bounced: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The number of emails in the sequence that bounced. Represented as an integer in int64 format.',
        examples: [null],
      }),
    clicked: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The number of times links in the sequence emails have been clicked. Represented as an integer in int64 format.',
        examples: [null],
      }),
    contacts: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The total number of contacts associated with the sequence. Represented as an integer in int64 format.',
        examples: [null],
      }),
    dealsClosed: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The number of deals closed as a result of the sequence. Represented as an integer in int64 format.',
        examples: [null],
      })
      .exactOptional(),
    engaged: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The number of contacts who engaged with the sequence. Represented as an integer in int64 format.',
        examples: [null],
      }),
    enrolled: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The number of contacts enrolled in the sequence. Represented as an integer in int64 format.',
        examples: [null],
      }),
    meetingsBooked: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The number of meetings booked as a result of the sequence. Represented as an integer in int64 format.',
        examples: [null],
      }),
    noResponse: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The number of contacts who did not respond to the sequence. Represented as an integer in int64 format.',
        examples: [null],
      }),
    opened: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The number of times emails in the sequence have been opened. Represented as an integer in int64 format.',
        examples: [null],
      }),
    replied: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The number of replies received from emails in the sequence. Represented as an integer in int64 format.',
        examples: [null],
      }),
    totalRevenue: z
      .number()
      .meta({
        description: 'The total revenue generated from the sequence. Represented as a number.',
        examples: [null],
      })
      .exactOptional(),
    unsubscribed: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The number of contacts who unsubscribed from the sequence. Represented as an integer in int64 format.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicSequencePerformanceSummaryResponse = z.infer<
  typeof PublicSequencePerformanceSummaryResponseSchema
>

export const PublicSequenceTimelinePointResponseSchema = z
  .object({
    enrolledAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The time at which the enrollment occurred, represented as a Unix timestamp in milliseconds.',
        examples: [null],
      }),
    enrollments: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The total number of enrollments recorded at this point in the sequence timeline. Represented as an integer.',
        examples: [null],
      }),
    meetingsBooked: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The number of meetings booked at this point in the sequence timeline. Represented as an integer.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicSequenceTimelinePointResponse = z.infer<
  typeof PublicSequenceTimelinePointResponseSchema
>

export const PublicSequencePerformanceResponseSchema = z
  .object({
    companyMetrics: PublicSequenceCompanyMetricsResponseSchema.exactOptional(),
    sequenceId: z
      .string()
      .meta({
        description: 'The unique identifier for the sequence, represented as a string.',
        examples: [null],
      }),
    statusByStep: z
      .array(PublicSequenceEnrollmentStatusByStepResponseSchema)
      .meta({
        description:
          'An array of objects detailing the enrollment status for each step in the sequence, including the count and current step order.',
        examples: [null],
      }),
    steps: z
      .array(PublicSequenceStepPerformanceResponseSchema)
      .meta({
        description:
          'An array of objects, each representing the performance metrics for individual steps within the sequence.',
        examples: [null],
      }),
    summary: PublicSequencePerformanceSummaryResponseSchema,
    timeline: z
      .array(PublicSequenceTimelinePointResponseSchema)
      .meta({
        description:
          'An array of objects representing points in time with specific performance metrics, such as enrollments and meetings booked.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicSequencePerformanceResponse = z.infer<
  typeof PublicSequencePerformanceResponseSchema
>

export const PublicSequenceStepDependencyRequestSchema = z
  .object({
    branchNumber: z
      .int32()
      .meta({
        description: 'An integer indicating the branch number associated with the dependency.',
        examples: [null],
      }),
    dependencyType: z
      .enum(['ADAPTIVE_COMPLETION', 'MANUAL_PAUSE', 'TASK_COMPLETION'])
      .meta({
        description:
          "A string indicating the type of dependency. Valid values include 'TASK_COMPLETION' and 'MANUAL_PAUSE'.",
        examples: [null],
      }),
    reliesOnStepOrder: z
      .int32()
      .meta({
        description:
          'An integer representing the order of the step that is relied upon by another step.',
        examples: [null],
      }),
    requiredByStepOrder: z
      .int32()
      .meta({
        description: 'An integer representing the order of the step that requires the dependency.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicSequenceStepDependencyRequest = z.infer<
  typeof PublicSequenceStepDependencyRequestSchema
>

export const UnenrollmentSettingsResponseSchema = z
  .object({
    emailSettings: EmailSettingsResponseSchema,
    meetingSettings: MeetingSettingsResponseSchema,
  })
  .meta({ examples: [null] })

export type UnenrollmentSettingsResponse = z.infer<typeof UnenrollmentSettingsResponseSchema>

export const PublicSequenceSettingsRequestSchema = z
  .object({
    eligibleFollowUpDays: z
      .enum(['BUSINESS_DAYS', 'EVERYDAY', 'WEEKDAYS_ONLY'])
      .meta({
        description:
          "Specifies the days on which follow-ups are eligible to be sent. Valid values include 'EVERYDAY', 'BUSINESS_DAYS', and 'WEEKDAYS_ONLY'.",
        examples: [null],
      }),
    individualTaskRemindersEnabled: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether individual task reminders are enabled.',
        examples: [null],
      }),
    sellingStrategy: z
      .enum(['ACCOUNT_BASED', 'LEAD_BASED'])
      .meta({
        description:
          "Defines the selling strategy to be used. Valid values include 'LEAD_BASED' and 'ACCOUNT_BASED'.",
        examples: [null],
      }),
    sendWindowEndMinute: z
      .int32()
      .meta({
        description:
          'An integer representing the end minute of the window during which emails can be sent.',
        examples: [null],
      }),
    sendWindowStartMinute: z
      .int32()
      .meta({
        description:
          'An integer representing the start minute of the window during which emails can be sent.',
        examples: [null],
      }),
    taskCreationMinute: z
      .int32()
      .meta({
        description: 'An integer indicating the minute at which tasks should be created.',
        examples: [null],
      }),
    taskReminderMinute: z
      .int32()
      .meta({
        description: 'An integer indicating the minute at which task reminders should be sent.',
        examples: [null],
      }),
    unenrollmentSettings: UnenrollmentSettingsResponseSchema,
    useThreadedFollowUps: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether follow-ups should be threaded.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicSequenceSettingsRequest = z.infer<typeof PublicSequenceSettingsRequestSchema>

export const PublicSequenceTaskPatternRequestSchema = z
  .object({
    notes: z
      .string()
      .meta({
        description: 'A string containing additional notes or details about the task.',
        examples: [null],
      })
      .exactOptional(),
    queueId: z
      .string()
      .meta({
        description: 'A string identifier for the queue to which the task belongs.',
        examples: [null],
      })
      .exactOptional(),
    subject: z
      .string()
      .meta({ description: 'A string representing the subject of the task.', examples: [null] })
      .exactOptional(),
    taskPriority: z
      .enum(['HIGH', 'LOW', 'MEDIUM', 'NONE'])
      .meta({
        description:
          "The priority level of the task. Valid values include 'NONE', 'HIGH', 'MEDIUM', and 'LOW'.",
        examples: [null],
      }),
    taskType: z
      .enum(['CALL', 'EMAIL', 'LINKED_IN_CONNECT', 'LINKED_IN_MESSAGE', 'MEETING', 'TODO'])
      .meta({
        description:
          "The type of task to be performed. Valid values include 'CALL', 'MEETING', 'EMAIL', 'TODO', 'LINKED_IN_CONNECT', and 'LINKED_IN_MESSAGE'.",
        examples: [null],
      }),
    templateId: z
      .string()
      .meta({
        description: 'A string identifier for the template associated with the task.',
        examples: [null],
      })
      .exactOptional(),
    threadEmailToStepOrder: z
      .int32()
      .meta({
        description:
          'An integer representing the order of the step to which the email should be threaded.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicSequenceTaskPatternRequest = z.infer<
  typeof PublicSequenceTaskPatternRequestSchema
>

export const PublicSequenceStepVariantRequestSchema = z
  .object({
    activated: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether this variant is active.',
        examples: [null],
      }),
    emailPattern: PublicSequenceEmailPatternRequestSchema.exactOptional(),
    taskPattern: PublicSequenceTaskPatternRequestSchema.exactOptional(),
    variantOrdinal: z
      .int32()
      .meta({
        description:
          'An integer indicating the order of this variant among other variants of the same step.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicSequenceStepVariantRequest = z.infer<
  typeof PublicSequenceStepVariantRequestSchema
>

export const PublicSequenceStepRequestSchema = z
  .object({
    actionType: z
      .enum(['ADAPTIVE_CONTAINER', 'EMAIL', 'FINISH_ENROLLMENT', 'TASK'])
      .meta({
        description:
          "A string indicating the type of action to be performed in this step. Valid values include 'EMAIL', 'TASK', and 'FINISH_ENROLLMENT'.",
        examples: [null],
      }),
    branchNumber: z
      .int32()
      .meta({
        description:
          'An integer representing the branch number of this step, used for branching logic in sequences.',
        examples: [null],
      }),
    delayMillis: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'An integer representing the delay in milliseconds before this step is executed.',
        examples: [null],
      }),
    delayMillisMax: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'An integer specifying the maximum delay in milliseconds for this step.',
        examples: [null],
      })
      .exactOptional(),
    delayMillisMin: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'An integer specifying the minimum delay in milliseconds for this step.',
        examples: [null],
      })
      .exactOptional(),
    dynamic: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether the step is dynamic, allowing for conditional execution based on certain criteria.',
        examples: [null],
      }),
    emailPattern: PublicSequenceEmailPatternRequestSchema.exactOptional(),
    stepOrder: z
      .int32()
      .meta({
        description: 'An integer indicating the order of the step within the sequence.',
        examples: [null],
      }),
    taskPattern: PublicSequenceTaskPatternRequestSchema.exactOptional(),
    variants: z
      .array(PublicSequenceStepVariantRequestSchema)
      .meta({
        description:
          'An array of PublicSequenceStepVariantRequest objects, each representing a variant of this step.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicSequenceStepRequest = z.infer<typeof PublicSequenceStepRequestSchema>

export const PublicSequenceRequestSchema = z
  .object({
    dependencies: z
      .array(PublicSequenceStepDependencyRequestSchema)
      .meta({
        description:
          'An array of dependencies between sequence steps, each defined by the PublicSequenceStepDependencyRequest schema.',
        examples: [null],
      }),
    dynamic: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the sequence is dynamic.',
        examples: [null],
      }),
    engagementTriggers: PublicSequenceEngagementTriggersRequestSchema.exactOptional(),
    folderId: z
      .string()
      .meta({
        description: 'The identifier of the folder where the sequence is stored. It is a string.',
        examples: [null],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the sequence. It is a string.', examples: [null] }),
    settings: PublicSequenceSettingsRequestSchema,
    steps: z
      .array(PublicSequenceStepRequestSchema)
      .meta({
        description:
          'An array of steps in the sequence, each defined by the PublicSequenceStepRequest schema.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicSequenceRequest = z.infer<typeof PublicSequenceRequestSchema>

export const PublicTaskPatternResponseSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when this task pattern was created, in ISO 8601 format.',
        examples: [null],
      }),
    id: z
      .string()
      .meta({ description: 'The unique identifier for this task pattern.', examples: [null] }),
    notes: z
      .string()
      .meta({
        description: 'Additional notes related to the task, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    queueId: z
      .int32()
      .meta({
        description: 'An integer representing the ID of the queue to which this task belongs.',
        examples: [null],
      })
      .exactOptional(),
    subject: z
      .string()
      .meta({ description: 'The subject of the task, represented as a string.', examples: [null] })
      .exactOptional(),
    taskPriority: z
      .enum(['HIGH', 'LOW', 'MEDIUM', 'NONE'])
      .meta({
        description:
          "The priority level of the task, with valid values including 'NONE', 'HIGH', 'MEDIUM', and 'LOW'.",
        examples: [null],
      }),
    taskType: z
      .enum(['CALL', 'EMAIL', 'LINKED_IN_CONNECT', 'LINKED_IN_MESSAGE', 'MEETING', 'TODO'])
      .meta({
        description:
          "The type of task, with valid values including 'CALL', 'MEETING', 'EMAIL', 'TODO', 'LINKED_IN_CONNECT', and 'LINKED_IN_MESSAGE'.",
        examples: [null],
      }),
    templateId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'An integer representing the ID of the template associated with this task.',
        examples: [null],
      })
      .exactOptional(),
    threadEmailToStepOrder: z
      .int32()
      .meta({
        description: 'An integer indicating the step order to which this email task is threaded.',
        examples: [null],
      })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when this task pattern was last updated, in ISO 8601 format.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicTaskPatternResponse = z.infer<typeof PublicTaskPatternResponseSchema>

export const PublicSequenceStepResponseSchema = z
  .object({
    actionType: z
      .enum(['ADAPTIVE_CONTAINER', 'EMAIL', 'FINISH_ENROLLMENT', 'TASK'])
      .meta({
        description:
          "The type of action to be performed in this step. Valid values include 'EMAIL', 'TASK', and 'FINISH_ENROLLMENT'.",
        examples: [null],
      }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when this step was created, in ISO 8601 format.',
        examples: [null],
      }),
    delayMillis: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The delay before executing this step, specified in milliseconds as a 64-bit integer.',
        examples: [null],
      }),
    emailPattern: PublicEmailPatternResponseSchema.exactOptional(),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for this sequence step, represented as a string.',
        examples: [null],
      }),
    stepOrder: z
      .int32()
      .meta({
        description: 'An integer indicating the order of this step within the sequence.',
        examples: [null],
      }),
    taskPattern: PublicTaskPatternResponseSchema.exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when this step was last updated, in ISO 8601 format.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicSequenceStepResponse = z.infer<typeof PublicSequenceStepResponseSchema>

export const PublicSequenceResponseSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the sequence was created, in ISO 8601 format.',
        examples: [null],
      }),
    dependencies: z
      .array(PublicSequenceStepDependencyResponseSchema)
      .meta({
        description:
          'An array of dependencies between sequence steps, each represented by a PublicSequenceStepDependencyResponse object.',
        examples: [null],
      }),
    folderId: z
      .string()
      .meta({
        description: 'The unique identifier for the folder containing the sequence.',
        examples: [null],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The unique identifier for the sequence.', examples: [null] }),
    name: z.string().meta({ description: 'The name of the sequence.', examples: [null] }),
    settings: PublicSequenceSettingsResponseSchema.exactOptional(),
    steps: z
      .array(PublicSequenceStepResponseSchema)
      .meta({
        description:
          'An array of steps included in the sequence, each represented by a PublicSequenceStepResponse object.',
        examples: [null],
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the sequence was last updated, in ISO 8601 format.',
        examples: [null],
      }),
    userId: z
      .string()
      .meta({
        description: 'The unique identifier of the user who owns the sequence.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicSequenceResponse = z.infer<typeof PublicSequenceResponseSchema>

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
  query: z.object({
    userId: z.string().meta({ examples: [null] }),
    after: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: CollectionResponseWithTotalPublicSequenceLiteResponseSchema,
})

export const postAutomationSequences202609EnrollmentsHandler = defineHandler({
  query: z.object({ userId: z.string().meta({ examples: [null] }) }),
  json: PublicSequenceEnrollmentRequestSchema,
  response: PublicSequenceEnrollmentLiteResponseSchema,
})

export const getAutomationSequences202609EnrollmentsContactContactIdHandler = defineHandler({
  param: z.object({ contactId: z.string().meta({ examples: [null] }) }),
  response: PublicSequenceEnrollmentResponseSchema,
})

export const postAutomationSequences202609ServiceaccountsEnrollmentsHandler = defineHandler({
  json: PublicSequenceEnrollmentRequestSchema,
  response: PublicSequenceEnrollmentLiteResponseSchema,
})

export const getAutomationSequences202609ServiceaccountsSequencesHandler = defineHandler({
  query: z.object({
    after: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: CollectionResponseWithTotalPublicSequenceLiteResponseSchema,
})

export const postAutomationSequences202609ServiceaccountsSequencesHandler = defineHandler({
  json: PublicSequenceRequestSchema,
  response: PublicCreateSequenceResponseSchema,
})

export const getAutomationSequences202609ServiceaccountsSequencesSequenceIdHandler = defineHandler({
  param: z.object({ sequenceId: z.string().meta({ examples: [null] }) }),
  response: PublicSequenceResponseV2Schema,
})

export const putAutomationSequences202609ServiceaccountsSequencesSequenceIdHandler = defineHandler({
  param: z.object({ sequenceId: z.string().meta({ examples: [null] }) }),
  json: PublicSequenceRequestSchema,
  response: PublicSequenceResponseV2Schema,
})

export const deleteAutomationSequences202609ServiceaccountsSequencesSequenceIdHandler =
  defineHandler({
    param: z.object({ sequenceId: z.string().meta({ examples: [null] }) }),
    query: z.object({
      overrideActiveEnrollment: z
        .stringbool()
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  })

export const getAutomationSequences202609ServiceaccountsSequencesSequenceIdPerformanceHandler =
  defineHandler({
    param: z.object({ sequenceId: z.string().meta({ examples: [null] }) }),
    query: z.object({
      timelineInterval: z
        .string()
        .default('WEEK')
        .meta({ examples: [null] })
        .exactOptional(),
    }),
    response: PublicSequencePerformanceResponseSchema,
  })

export const getAutomationSequences202609SequenceIdHandler = defineHandler({
  param: z.object({ sequenceId: z.string().meta({ examples: [null] }) }),
  query: z.object({ userId: z.string().meta({ examples: [null] }) }),
  response: PublicSequenceResponseSchema,
})
