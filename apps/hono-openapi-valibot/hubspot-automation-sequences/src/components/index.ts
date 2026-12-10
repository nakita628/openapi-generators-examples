import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const NextPageSchema = v.pipe(
  v.pipe(
    v.object({
      after: v.pipe(
        v.string(),
        v.description('A string token used as a cursor to fetch the next page of results.'),
        v.metadata({ examples: [null] }),
      ),
      link: v.optional(
        v.pipe(
          v.string(),
          v.description('A string URL that provides a direct link to the next page of results.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'NextPage' }),
)

export type NextPage = v.InferOutput<typeof NextPageSchema>

export const PreviousPageSchema = v.pipe(
  v.pipe(
    v.object({
      before: v.pipe(
        v.string(),
        v.description('A string token used to retrieve the previous page of results.'),
        v.metadata({ examples: [null] }),
      ),
      link: v.optional(
        v.pipe(
          v.string(),
          v.description('A string URL that points to the previous page of results.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PreviousPage' }),
)

export type PreviousPage = v.InferOutput<typeof PreviousPageSchema>

export const PagingSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ next: NextPageSchema, prev: PreviousPageSchema })),
    v.description(
      'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'Paging' }),
)

export type Paging = v.InferOutput<typeof PagingSchema>

export const PublicSequenceLiteResponseSchema = v.pipe(
  v.pipe(
    v.object({
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when the sequence was created, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
      folderId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The identifier of the folder containing the sequence, represented as a string.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the sequence, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the sequence, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
      updatedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when the sequence was last updated, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
      userId: v.pipe(
        v.string(),
        v.description(
          'The unique identifier of the user associated with the sequence, represented as a string.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicSequenceLiteResponse' }),
)

export type PublicSequenceLiteResponse = v.InferOutput<typeof PublicSequenceLiteResponseSchema>

export const CollectionResponseWithTotalPublicSequenceLiteResponseSchema = v.pipe(
  v.pipe(
    v.object({
      paging: v.optional(PagingSchema),
      results: v.pipe(
        v.array(PublicSequenceLiteResponseSchema),
        v.description(
          'An array of sequence objects, each represented by a PublicSequenceLiteResponse.',
        ),
        v.metadata({ examples: [null] }),
      ),
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of sequences available. It is an integer value.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'CollectionResponseWithTotalPublicSequenceLiteResponse' }),
)

export type CollectionResponseWithTotalPublicSequenceLiteResponse = v.InferOutput<
  typeof CollectionResponseWithTotalPublicSequenceLiteResponseSchema
>

export const EmailSettingsResponseSchema = v.pipe(
  v.pipe(
    v.object({
      criteria: v.pipe(
        v.picklist(['ALL', 'NONE']),
        v.description(
          "A string representing the criteria for email settings. Valid values include 'ALL' and 'NONE'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      sellingStrategy: v.pipe(
        v.picklist(['ACCOUNT_BASED', 'LEAD_BASED']),
        v.description(
          "A string indicating the selling strategy for email settings. Valid values are 'LEAD_BASED' and 'ACCOUNT_BASED'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'EmailSettingsResponse' }),
)

export type EmailSettingsResponse = v.InferOutput<typeof EmailSettingsResponseSchema>

export const ErrorDetailSchema = v.pipe(
  v.pipe(
    v.object({
      code: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The status code associated with the error detail, indicating the type of error encountered.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      context: v.optional(
        v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
              v.metadata({ examples: [null] }),
            ),
          ),
          v.description(
            'Context about the error condition, provided as an object with additional properties. This can include specific details such as missing scopes.',
          ),
          v.metadata({ examples: ['{missingScopes=[scope1, scope2]}'] }),
        ),
      ),
      in: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The name of the field or parameter in which the error was found. This provides context about where the error occurred.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A human readable message describing the error along with remediation steps where appropriate. This is a required field.',
        ),
        v.metadata({ examples: [null] }),
      ),
      subCategory: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A specific category that contains more specific detail about the error, helping to further classify the error.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ErrorDetail' }),
)

export type ErrorDetail = v.InferOutput<typeof ErrorDetailSchema>

export const ErrorSchema = v.pipe(
  v.pipe(
    v.object({
      category: v.pipe(
        v.string(),
        v.description('The error category, indicating the general type of error that occurred.'),
        v.metadata({ examples: [null] }),
      ),
      context: v.optional(
        v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
              v.metadata({ examples: [null] }),
            ),
          ),
          v.description(
            'Context about the error condition, represented as an object with additional properties that are arrays of strings.',
          ),
          v.metadata({
            examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
          }),
        ),
      ),
      correlationId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'A unique identifier for the request. Include this value with any error reports or support tickets. It is formatted as a UUID.',
        ),
        v.metadata({ examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'] }),
      ),
      errors: v.optional(
        v.pipe(
          v.array(ErrorDetailSchema),
          v.description(
            'Further information about the error, represented as an array of ErrorDetail objects.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      links: v.optional(
        v.pipe(
          v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description(
            'A map of link names to associated URIs containing documentation about the error or recommended remediation steps.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A human readable message describing the error along with remediation steps where appropriate.',
        ),
        v.metadata({ examples: ['An error occurred'] }),
      ),
      subCategory: v.optional(
        v.pipe(
          v.string(),
          v.description('A specific category that contains more specific detail about the error.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
    ),
    v.metadata({
      examples: [
        {
          message: 'Invalid input (details will vary based on the error)',
          correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
          category: 'VALIDATION_ERROR',
          links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
        },
      ],
    }),
  ),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const MeetingSettingsResponseSchema = v.pipe(
  v.pipe(
    v.object({
      criteria: v.pipe(
        v.picklist(['ALL', 'NONE']),
        v.description(
          "Specifies the criteria for meetings, with valid values being 'ALL' or 'NONE'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      sellingStrategy: v.pipe(
        v.picklist(['ACCOUNT_BASED', 'LEAD_BASED']),
        v.description(
          "Indicates the selling strategy employed, which can be either 'LEAD_BASED' or 'ACCOUNT_BASED'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'MeetingSettingsResponse' }),
)

export type MeetingSettingsResponse = v.InferOutput<typeof MeetingSettingsResponseSchema>

export const PublicSequenceStepDependencyResponseSchema = v.pipe(
  v.pipe(
    v.object({
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when this dependency was created, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
      dependencyType: v.pipe(
        v.picklist(['ADAPTIVE_COMPLETION', 'MANUAL_PAUSE', 'TASK_COMPLETION']),
        v.description(
          "The type of dependency, which can be either 'TASK_COMPLETION' or 'MANUAL_PAUSE'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for this dependency.'),
        v.metadata({ examples: [null] }),
      ),
      reliesOnSequenceStepId: v.pipe(
        v.string(),
        v.description('The unique identifier of the sequence step that this dependency relies on.'),
        v.metadata({ examples: [null] }),
      ),
      reliesOnStepOrder: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The order number of the step that this dependency relies on.'),
        v.metadata({ examples: [null] }),
      ),
      requiredBySequenceStepId: v.pipe(
        v.string(),
        v.description('The unique identifier of the sequence step that requires this dependency.'),
        v.metadata({ examples: [null] }),
      ),
      requiredByStepOrder: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The order number of the step that requires this dependency.'),
        v.metadata({ examples: [null] }),
      ),
      updatedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when this dependency was last updated, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicSequenceStepDependencyResponse' }),
)

export type PublicSequenceStepDependencyResponse = v.InferOutput<
  typeof PublicSequenceStepDependencyResponseSchema
>

export const PublicSequenceSettingsResponseSchema = v.pipe(
  v.pipe(
    v.object({
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the sequence settings were created, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
      eligibleFollowUpDays: v.pipe(
        v.picklist(['BUSINESS_DAYS', 'EVERYDAY', 'WEEKDAYS_ONLY']),
        v.description(
          "Specifies the days eligible for follow-ups. Valid values include 'EVERYDAY', 'BUSINESS_DAYS', and 'WEEKDAYS_ONLY'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the sequence settings.'),
        v.metadata({ examples: [null] }),
      ),
      individualTaskRemindersEnabled: v.pipe(
        v.boolean(),
        v.description('A boolean indicating whether individual task reminders are enabled.'),
        v.metadata({ examples: [null] }),
      ),
      sellingStrategy: v.pipe(
        v.picklist(['ACCOUNT_BASED', 'LEAD_BASED']),
        v.description(
          "The strategy used for selling, which can be either 'LEAD_BASED' or 'ACCOUNT_BASED'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      sendWindowEndMinute: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The ending minute of the window during which emails can be sent, represented as an integer.',
        ),
        v.metadata({ examples: [null] }),
      ),
      sendWindowStartMinute: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The starting minute of the window during which emails can be sent, represented as an integer.',
        ),
        v.metadata({ examples: [null] }),
      ),
      taskReminderMinute: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The minute at which task reminders are sent, represented as an integer.'),
        v.metadata({ examples: [null] }),
      ),
      updatedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the sequence settings were last updated, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicSequenceSettingsResponse' }),
)

export type PublicSequenceSettingsResponse = v.InferOutput<
  typeof PublicSequenceSettingsResponseSchema
>

export const PublicEmailPatternResponseSchema = v.pipe(
  v.pipe(
    v.object({
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when this email pattern was created, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for this email pattern. It is a string.'),
        v.metadata({ examples: [null] }),
      ),
      templateId: v.pipe(
        v.string(),
        v.description(
          'The identifier of the email template associated with this pattern. It is a string.',
        ),
        v.metadata({ examples: [null] }),
      ),
      threadEmailToStepOrder: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'An integer representing the order of the step to which this email pattern is threaded.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      updatedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when this email pattern was last updated, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicEmailPatternResponse' }),
)

export type PublicEmailPatternResponse = v.InferOutput<typeof PublicEmailPatternResponseSchema>

export const PublicTaskPatternResponseV2Schema = v.pipe(
  v.pipe(
    v.object({
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when this task pattern was created, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for this task pattern.'),
        v.metadata({ examples: [null] }),
      ),
      notes: v.optional(
        v.pipe(
          v.string(),
          v.description('Additional notes or description associated with the task.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      queueId: v.optional(
        v.pipe(
          v.string(),
          v.description('The identifier for the queue to which this task belongs.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      subject: v.optional(
        v.pipe(
          v.string(),
          v.description('The subject or title of the task.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      taskPriority: v.pipe(
        v.picklist(['HIGH', 'LOW', 'MEDIUM', 'NONE']),
        v.description(
          "The priority level of the task, with valid values being 'NONE', 'HIGH', 'MEDIUM', or 'LOW'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      taskType: v.pipe(
        v.picklist(['CALL', 'EMAIL', 'LINKED_IN_CONNECT', 'LINKED_IN_MESSAGE', 'MEETING', 'TODO']),
        v.description(
          "The type of task, which can be one of the following: 'CALL', 'MEETING', 'EMAIL', 'TODO', 'LINKED_IN_CONNECT', or 'LINKED_IN_MESSAGE'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      templateId: v.optional(
        v.pipe(
          v.string(),
          v.description('The identifier for the template used in this task.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      threadEmailToStepOrder: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'An integer representing the order of the step to which this email thread relates.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      updatedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when this task pattern was last updated, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicTaskPatternResponseV2' }),
)

export type PublicTaskPatternResponseV2 = v.InferOutput<typeof PublicTaskPatternResponseV2Schema>

export const PublicSequenceStepResponseV2Schema = v.pipe(
  v.pipe(
    v.object({
      actionType: v.pipe(
        v.picklist(['ADAPTIVE_CONTAINER', 'EMAIL', 'FINISH_ENROLLMENT', 'TASK']),
        v.description(
          "The type of action to be performed in this step. Valid values include 'EMAIL', 'TASK', and 'FINISH_ENROLLMENT'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when this step was created, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
      delayMillis: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The delay before this step is executed, specified in milliseconds.'),
        v.metadata({ examples: [null] }),
      ),
      emailPattern: v.optional(PublicEmailPatternResponseSchema),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for this sequence step.'),
        v.metadata({ examples: [null] }),
      ),
      stepOrder: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer indicating the order of this step within the sequence.'),
        v.metadata({ examples: [null] }),
      ),
      taskPattern: v.optional(PublicTaskPatternResponseV2Schema),
      updatedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when this step was last updated, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicSequenceStepResponseV2' }),
)

export type PublicSequenceStepResponseV2 = v.InferOutput<typeof PublicSequenceStepResponseV2Schema>

export const PublicSequenceResponseV2Schema = v.pipe(
  v.pipe(
    v.object({
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when the sequence was created, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
      dependencies: v.pipe(
        v.array(PublicSequenceStepDependencyResponseSchema),
        v.description(
          'An array of dependencies between steps in the sequence, each represented by a PublicSequenceStepDependencyResponse object.',
        ),
        v.metadata({ examples: [null] }),
      ),
      folderId: v.optional(
        v.pipe(
          v.string(),
          v.description('The identifier for the folder containing the sequence.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the sequence.'),
        v.metadata({ examples: [null] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the sequence.'),
        v.metadata({ examples: [null] }),
      ),
      settings: v.optional(PublicSequenceSettingsResponseSchema),
      steps: v.pipe(
        v.array(PublicSequenceStepResponseV2Schema),
        v.description(
          'An array of steps included in the sequence, each represented by a PublicSequenceStepResponseV2 object.',
        ),
        v.metadata({ examples: [null] }),
      ),
      updatedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when the sequence was last updated, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
      userId: v.pipe(
        v.string(),
        v.description('The unique identifier of the user who owns the sequence.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicSequenceResponseV2' }),
)

export type PublicSequenceResponseV2 = v.InferOutput<typeof PublicSequenceResponseV2Schema>

export const PublicCreateSequenceUserViewResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        email: v.pipe(
          v.string(),
          v.description('The email address of the user. It is a string.'),
          v.metadata({ examples: [null] }),
        ),
        firstName: v.pipe(
          v.string(),
          v.description('The first name of the user. It is a string.'),
          v.metadata({ examples: [null] }),
        ),
        lastName: v.pipe(
          v.string(),
          v.description('The last name of the user. It is a string.'),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicCreateSequenceUserViewResponse' }),
)

export type PublicCreateSequenceUserViewResponse = v.InferOutput<
  typeof PublicCreateSequenceUserViewResponseSchema
>

export const PublicCreateSequenceResponseSchema = v.pipe(
  v.pipe(
    v.object({
      sequence: PublicSequenceResponseV2Schema,
      userView: v.optional(PublicCreateSequenceUserViewResponseSchema),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicCreateSequenceResponse' }),
)

export type PublicCreateSequenceResponse = v.InferOutput<typeof PublicCreateSequenceResponseSchema>

export const PublicSequenceCompanyMetricsResponseSchema = v.pipe(
  v.pipe(
    v.object({
      companiesEngaged: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The number of companies that have engaged with the sequence. An integer in int64 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
      companiesEnrolled: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The number of companies that have been enrolled in the sequence. An integer in int64 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
      companiesScheduledMeeting: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The number of companies that have scheduled a meeting as a result of the sequence. An integer in int64 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
      contactsEnrolledWithCompanyId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The number of contacts enrolled in the sequence that are associated with a company ID. An integer in int64 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicSequenceCompanyMetricsResponse' }),
)

export type PublicSequenceCompanyMetricsResponse = v.InferOutput<
  typeof PublicSequenceCompanyMetricsResponseSchema
>

export const PublicSequenceEmailPatternRequestSchema = v.pipe(
  v.pipe(
    v.object({
      templateId: v.pipe(
        v.string(),
        v.description(
          'The unique identifier for the email template to be used. It is a string and is required.',
        ),
        v.metadata({ examples: [null] }),
      ),
      threadEmailToStepOrder: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'An integer indicating the step order to which the email should be threaded. This property is optional.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicSequenceEmailPatternRequest' }),
)

export type PublicSequenceEmailPatternRequest = v.InferOutput<
  typeof PublicSequenceEmailPatternRequestSchema
>

export const PublicSequenceEngagementTriggersRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        numberOfClicks: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'An integer representing the number of times links within an email must be clicked to trigger an engagement action.',
          ),
          v.metadata({ examples: [null] }),
        ),
        numberOfOpens: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'An integer representing the number of times an email must be opened to trigger an engagement action.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicSequenceEngagementTriggersRequest' }),
)

export type PublicSequenceEngagementTriggersRequest = v.InferOutput<
  typeof PublicSequenceEngagementTriggersRequestSchema
>

export const PublicSequenceEnrollmentLiteResponseSchema = v.pipe(
  v.pipe(
    v.object({
      enrolledAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the contact was enrolled in the sequence, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the sequence enrollment.'),
        v.metadata({ examples: [null] }),
      ),
      toEmail: v.pipe(
        v.string(),
        v.description('The email address of the contact who is enrolled in the sequence.'),
        v.metadata({ examples: [null] }),
      ),
      updatedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the sequence enrollment was last updated, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicSequenceEnrollmentLiteResponse' }),
)

export type PublicSequenceEnrollmentLiteResponse = v.InferOutput<
  typeof PublicSequenceEnrollmentLiteResponseSchema
>

export const PublicSequenceEnrollmentRequestSchema = v.pipe(
  v.pipe(
    v.object({
      contactId: v.pipe(
        v.string(),
        v.description(
          'The unique identifier of the contact to be enrolled in the sequence. It is a string.',
        ),
        v.metadata({ examples: [null] }),
      ),
      senderAliasAddress: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "An optional alias email address that can be used as the sender's address. It is a string.",
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      senderEmail: v.pipe(
        v.string(),
        v.description(
          'The email address of the sender responsible for the sequence enrollment. It is a string.',
        ),
        v.metadata({ examples: [null] }),
      ),
      sequenceId: v.pipe(
        v.string(),
        v.description(
          'The unique identifier of the sequence in which the contact is to be enrolled. It is a string.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicSequenceEnrollmentRequest' }),
)

export type PublicSequenceEnrollmentRequest = v.InferOutput<
  typeof PublicSequenceEnrollmentRequestSchema
>

export const PublicSequenceEnrollmentResponseSchema = v.pipe(
  v.pipe(
    v.object({
      enrolledAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the contact was enrolled in the sequence, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
      enrolledBy: v.pipe(
        v.string(),
        v.description(
          'The unique identifier of the user who enrolled the contact in the sequence.',
        ),
        v.metadata({ examples: [null] }),
      ),
      enrolledByEmail: v.pipe(
        v.string(),
        v.description('The email address of the user who enrolled the contact in the sequence.'),
        v.metadata({ examples: [null] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the sequence enrollment.'),
        v.metadata({ examples: [null] }),
      ),
      sequenceId: v.pipe(
        v.string(),
        v.description('The unique identifier of the sequence in which the contact is enrolled.'),
        v.metadata({ examples: [null] }),
      ),
      sequenceName: v.pipe(
        v.string(),
        v.description('The name of the sequence in which the contact is enrolled.'),
        v.metadata({ examples: [null] }),
      ),
      toEmail: v.pipe(
        v.string(),
        v.description('The email address of the contact enrolled in the sequence.'),
        v.metadata({ examples: [null] }),
      ),
      updatedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the sequence enrollment was last updated, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicSequenceEnrollmentResponse' }),
)

export type PublicSequenceEnrollmentResponse = v.InferOutput<
  typeof PublicSequenceEnrollmentResponseSchema
>

export const PublicSequenceEnrollmentStatusByStepResponseSchema = v.pipe(
  v.pipe(
    v.object({
      count: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'An integer in int64 format representing the number of enrollments at the current step.',
        ),
        v.metadata({ examples: [null] }),
      ),
      currentStepOrder: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer indicating the order of the current step in the sequence.'),
        v.metadata({ examples: [null] }),
      ),
      enrollmentStatus: v.pipe(
        v.string(),
        v.description('A string representing the status of the enrollment at the current step.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicSequenceEnrollmentStatusByStepResponse' }),
)

export type PublicSequenceEnrollmentStatusByStepResponse = v.InferOutput<
  typeof PublicSequenceEnrollmentStatusByStepResponseSchema
>

export const PublicSequenceStepPerformanceResponseSchema = v.pipe(
  v.pipe(
    v.object({
      calls: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('An integer (int64) representing the number of calls made in this step.'),
        v.metadata({ examples: [null] }),
      ),
      callsConnected: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'An integer (int64) indicating the number of calls that were successfully connected in this step.',
        ),
        v.metadata({ examples: [null] }),
      ),
      clicked: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'An integer (int64) showing the number of times links in emails from this step have been clicked.',
        ),
        v.metadata({ examples: [null] }),
      ),
      executionCount: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'An integer (int64) indicating the number of times this step has been executed.',
        ),
        v.metadata({ examples: [null] }),
      ),
      meetingsBooked: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'An integer (int64) representing the number of meetings booked as a result of this step.',
        ),
        v.metadata({ examples: [null] }),
      ),
      onTimeTaskCompletionCount: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'An integer (int64) representing the number of tasks completed on time in this step.',
        ),
        v.metadata({ examples: [null] }),
      ),
      onTimeTaskCompletionSum: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'An integer (int64) indicating the sum of on-time task completions for this step.',
        ),
        v.metadata({ examples: [null] }),
      ),
      opened: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'An integer (int64) indicating how many times emails from this step have been opened.',
        ),
        v.metadata({ examples: [null] }),
      ),
      personalizationRateAvg: v.optional(
        v.pipe(
          v.number(),
          v.description('A number representing the average personalization rate for this step.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      personalizationRateCount: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'An integer (int64) indicating the count of personalized actions in this step.',
        ),
        v.metadata({ examples: [null] }),
      ),
      replied: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'An integer (int64) representing the number of replies received from emails sent in this step.',
        ),
        v.metadata({ examples: [null] }),
      ),
      stepKey: v.pipe(
        v.string(),
        v.description('A string that uniquely identifies the step.'),
        v.metadata({ examples: [null] }),
      ),
      stepOrder: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer representing the order of the step within the sequence.'),
        v.metadata({ examples: [null] }),
      ),
      tasksCompleted: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('An integer (int64) indicating the number of tasks completed in this step.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicSequenceStepPerformanceResponse' }),
)

export type PublicSequenceStepPerformanceResponse = v.InferOutput<
  typeof PublicSequenceStepPerformanceResponseSchema
>

export const PublicSequencePerformanceSummaryResponseSchema = v.pipe(
  v.pipe(
    v.object({
      associatedDeals: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'The number of deals associated with the sequence. Represented as an integer in int64 format.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      bounced: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The number of emails in the sequence that bounced. Represented as an integer in int64 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
      clicked: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The number of times links in the sequence emails have been clicked. Represented as an integer in int64 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
      contacts: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The total number of contacts associated with the sequence. Represented as an integer in int64 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
      dealsClosed: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'The number of deals closed as a result of the sequence. Represented as an integer in int64 format.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      engaged: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The number of contacts who engaged with the sequence. Represented as an integer in int64 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
      enrolled: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The number of contacts enrolled in the sequence. Represented as an integer in int64 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
      meetingsBooked: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The number of meetings booked as a result of the sequence. Represented as an integer in int64 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
      noResponse: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The number of contacts who did not respond to the sequence. Represented as an integer in int64 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
      opened: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The number of times emails in the sequence have been opened. Represented as an integer in int64 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
      replied: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The number of replies received from emails in the sequence. Represented as an integer in int64 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
      totalRevenue: v.optional(
        v.pipe(
          v.number(),
          v.description('The total revenue generated from the sequence. Represented as a number.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      unsubscribed: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The number of contacts who unsubscribed from the sequence. Represented as an integer in int64 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicSequencePerformanceSummaryResponse' }),
)

export type PublicSequencePerformanceSummaryResponse = v.InferOutput<
  typeof PublicSequencePerformanceSummaryResponseSchema
>

export const PublicSequenceTimelinePointResponseSchema = v.pipe(
  v.pipe(
    v.object({
      enrolledAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The time at which the enrollment occurred, represented as a Unix timestamp in milliseconds.',
        ),
        v.metadata({ examples: [null] }),
      ),
      enrollments: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The total number of enrollments recorded at this point in the sequence timeline. Represented as an integer.',
        ),
        v.metadata({ examples: [null] }),
      ),
      meetingsBooked: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The number of meetings booked at this point in the sequence timeline. Represented as an integer.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicSequenceTimelinePointResponse' }),
)

export type PublicSequenceTimelinePointResponse = v.InferOutput<
  typeof PublicSequenceTimelinePointResponseSchema
>

export const PublicSequencePerformanceResponseSchema = v.pipe(
  v.pipe(
    v.object({
      companyMetrics: v.optional(PublicSequenceCompanyMetricsResponseSchema),
      sequenceId: v.pipe(
        v.string(),
        v.description('The unique identifier for the sequence, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
      statusByStep: v.pipe(
        v.array(PublicSequenceEnrollmentStatusByStepResponseSchema),
        v.description(
          'An array of objects detailing the enrollment status for each step in the sequence, including the count and current step order.',
        ),
        v.metadata({ examples: [null] }),
      ),
      steps: v.pipe(
        v.array(PublicSequenceStepPerformanceResponseSchema),
        v.description(
          'An array of objects, each representing the performance metrics for individual steps within the sequence.',
        ),
        v.metadata({ examples: [null] }),
      ),
      summary: PublicSequencePerformanceSummaryResponseSchema,
      timeline: v.pipe(
        v.array(PublicSequenceTimelinePointResponseSchema),
        v.description(
          'An array of objects representing points in time with specific performance metrics, such as enrollments and meetings booked.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicSequencePerformanceResponse' }),
)

export type PublicSequencePerformanceResponse = v.InferOutput<
  typeof PublicSequencePerformanceResponseSchema
>

export const PublicSequenceStepDependencyRequestSchema = v.pipe(
  v.pipe(
    v.object({
      branchNumber: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer indicating the branch number associated with the dependency.'),
        v.metadata({ examples: [null] }),
      ),
      dependencyType: v.pipe(
        v.picklist(['ADAPTIVE_COMPLETION', 'MANUAL_PAUSE', 'TASK_COMPLETION']),
        v.description(
          "A string indicating the type of dependency. Valid values include 'TASK_COMPLETION' and 'MANUAL_PAUSE'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      reliesOnStepOrder: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'An integer representing the order of the step that is relied upon by another step.',
        ),
        v.metadata({ examples: [null] }),
      ),
      requiredByStepOrder: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'An integer representing the order of the step that requires the dependency.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicSequenceStepDependencyRequest' }),
)

export type PublicSequenceStepDependencyRequest = v.InferOutput<
  typeof PublicSequenceStepDependencyRequestSchema
>

export const UnenrollmentSettingsResponseSchema = v.pipe(
  v.pipe(
    v.object({
      emailSettings: EmailSettingsResponseSchema,
      meetingSettings: MeetingSettingsResponseSchema,
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'UnenrollmentSettingsResponse' }),
)

export type UnenrollmentSettingsResponse = v.InferOutput<typeof UnenrollmentSettingsResponseSchema>

export const PublicSequenceSettingsRequestSchema = v.pipe(
  v.pipe(
    v.object({
      eligibleFollowUpDays: v.pipe(
        v.picklist(['BUSINESS_DAYS', 'EVERYDAY', 'WEEKDAYS_ONLY']),
        v.description(
          "Specifies the days on which follow-ups are eligible to be sent. Valid values include 'EVERYDAY', 'BUSINESS_DAYS', and 'WEEKDAYS_ONLY'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      individualTaskRemindersEnabled: v.pipe(
        v.boolean(),
        v.description('A boolean indicating whether individual task reminders are enabled.'),
        v.metadata({ examples: [null] }),
      ),
      sellingStrategy: v.pipe(
        v.picklist(['ACCOUNT_BASED', 'LEAD_BASED']),
        v.description(
          "Defines the selling strategy to be used. Valid values include 'LEAD_BASED' and 'ACCOUNT_BASED'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      sendWindowEndMinute: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'An integer representing the end minute of the window during which emails can be sent.',
        ),
        v.metadata({ examples: [null] }),
      ),
      sendWindowStartMinute: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'An integer representing the start minute of the window during which emails can be sent.',
        ),
        v.metadata({ examples: [null] }),
      ),
      taskCreationMinute: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer indicating the minute at which tasks should be created.'),
        v.metadata({ examples: [null] }),
      ),
      taskReminderMinute: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer indicating the minute at which task reminders should be sent.'),
        v.metadata({ examples: [null] }),
      ),
      unenrollmentSettings: UnenrollmentSettingsResponseSchema,
      useThreadedFollowUps: v.pipe(
        v.boolean(),
        v.description('A boolean indicating whether follow-ups should be threaded.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicSequenceSettingsRequest' }),
)

export type PublicSequenceSettingsRequest = v.InferOutput<
  typeof PublicSequenceSettingsRequestSchema
>

export const PublicSequenceTaskPatternRequestSchema = v.pipe(
  v.pipe(
    v.object({
      notes: v.optional(
        v.pipe(
          v.string(),
          v.description('A string containing additional notes or details about the task.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      queueId: v.optional(
        v.pipe(
          v.string(),
          v.description('A string identifier for the queue to which the task belongs.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      subject: v.optional(
        v.pipe(
          v.string(),
          v.description('A string representing the subject of the task.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      taskPriority: v.pipe(
        v.picklist(['HIGH', 'LOW', 'MEDIUM', 'NONE']),
        v.description(
          "The priority level of the task. Valid values include 'NONE', 'HIGH', 'MEDIUM', and 'LOW'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      taskType: v.pipe(
        v.picklist(['CALL', 'EMAIL', 'LINKED_IN_CONNECT', 'LINKED_IN_MESSAGE', 'MEETING', 'TODO']),
        v.description(
          "The type of task to be performed. Valid values include 'CALL', 'MEETING', 'EMAIL', 'TODO', 'LINKED_IN_CONNECT', and 'LINKED_IN_MESSAGE'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      templateId: v.optional(
        v.pipe(
          v.string(),
          v.description('A string identifier for the template associated with the task.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      threadEmailToStepOrder: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'An integer representing the order of the step to which the email should be threaded.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicSequenceTaskPatternRequest' }),
)

export type PublicSequenceTaskPatternRequest = v.InferOutput<
  typeof PublicSequenceTaskPatternRequestSchema
>

export const PublicSequenceStepVariantRequestSchema = v.pipe(
  v.pipe(
    v.object({
      activated: v.pipe(
        v.boolean(),
        v.description('A boolean indicating whether this variant is active.'),
        v.metadata({ examples: [null] }),
      ),
      emailPattern: v.optional(PublicSequenceEmailPatternRequestSchema),
      taskPattern: v.optional(PublicSequenceTaskPatternRequestSchema),
      variantOrdinal: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'An integer indicating the order of this variant among other variants of the same step.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicSequenceStepVariantRequest' }),
)

export type PublicSequenceStepVariantRequest = v.InferOutput<
  typeof PublicSequenceStepVariantRequestSchema
>

export const PublicSequenceStepRequestSchema = v.pipe(
  v.pipe(
    v.object({
      actionType: v.pipe(
        v.picklist(['ADAPTIVE_CONTAINER', 'EMAIL', 'FINISH_ENROLLMENT', 'TASK']),
        v.description(
          "A string indicating the type of action to be performed in this step. Valid values include 'EMAIL', 'TASK', and 'FINISH_ENROLLMENT'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      branchNumber: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'An integer representing the branch number of this step, used for branching logic in sequences.',
        ),
        v.metadata({ examples: [null] }),
      ),
      delayMillis: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'An integer representing the delay in milliseconds before this step is executed.',
        ),
        v.metadata({ examples: [null] }),
      ),
      delayMillisMax: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('An integer specifying the maximum delay in milliseconds for this step.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      delayMillisMin: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('An integer specifying the minimum delay in milliseconds for this step.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      dynamic: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether the step is dynamic, allowing for conditional execution based on certain criteria.',
        ),
        v.metadata({ examples: [null] }),
      ),
      emailPattern: v.optional(PublicSequenceEmailPatternRequestSchema),
      stepOrder: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer indicating the order of the step within the sequence.'),
        v.metadata({ examples: [null] }),
      ),
      taskPattern: v.optional(PublicSequenceTaskPatternRequestSchema),
      variants: v.pipe(
        v.array(PublicSequenceStepVariantRequestSchema),
        v.description(
          'An array of PublicSequenceStepVariantRequest objects, each representing a variant of this step.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicSequenceStepRequest' }),
)

export type PublicSequenceStepRequest = v.InferOutput<typeof PublicSequenceStepRequestSchema>

export const PublicSequenceRequestSchema = v.pipe(
  v.pipe(
    v.object({
      dependencies: v.pipe(
        v.array(PublicSequenceStepDependencyRequestSchema),
        v.description(
          'An array of dependencies between sequence steps, each defined by the PublicSequenceStepDependencyRequest schema.',
        ),
        v.metadata({ examples: [null] }),
      ),
      dynamic: v.pipe(
        v.boolean(),
        v.description('A boolean indicating whether the sequence is dynamic.'),
        v.metadata({ examples: [null] }),
      ),
      engagementTriggers: v.optional(PublicSequenceEngagementTriggersRequestSchema),
      folderId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The identifier of the folder where the sequence is stored. It is a string.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the sequence. It is a string.'),
        v.metadata({ examples: [null] }),
      ),
      settings: PublicSequenceSettingsRequestSchema,
      steps: v.pipe(
        v.array(PublicSequenceStepRequestSchema),
        v.description(
          'An array of steps in the sequence, each defined by the PublicSequenceStepRequest schema.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicSequenceRequest' }),
)

export type PublicSequenceRequest = v.InferOutput<typeof PublicSequenceRequestSchema>

export const PublicTaskPatternResponseSchema = v.pipe(
  v.pipe(
    v.object({
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when this task pattern was created, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for this task pattern.'),
        v.metadata({ examples: [null] }),
      ),
      notes: v.optional(
        v.pipe(
          v.string(),
          v.description('Additional notes related to the task, represented as a string.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      queueId: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the ID of the queue to which this task belongs.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      subject: v.optional(
        v.pipe(
          v.string(),
          v.description('The subject of the task, represented as a string.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      taskPriority: v.pipe(
        v.picklist(['HIGH', 'LOW', 'MEDIUM', 'NONE']),
        v.description(
          "The priority level of the task, with valid values including 'NONE', 'HIGH', 'MEDIUM', and 'LOW'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      taskType: v.pipe(
        v.picklist(['CALL', 'EMAIL', 'LINKED_IN_CONNECT', 'LINKED_IN_MESSAGE', 'MEETING', 'TODO']),
        v.description(
          "The type of task, with valid values including 'CALL', 'MEETING', 'EMAIL', 'TODO', 'LINKED_IN_CONNECT', and 'LINKED_IN_MESSAGE'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      templateId: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'An integer representing the ID of the template associated with this task.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      threadEmailToStepOrder: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'An integer indicating the step order to which this email task is threaded.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      updatedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when this task pattern was last updated, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicTaskPatternResponse' }),
)

export type PublicTaskPatternResponse = v.InferOutput<typeof PublicTaskPatternResponseSchema>

export const PublicSequenceStepResponseSchema = v.pipe(
  v.pipe(
    v.object({
      actionType: v.pipe(
        v.picklist(['ADAPTIVE_CONTAINER', 'EMAIL', 'FINISH_ENROLLMENT', 'TASK']),
        v.description(
          "The type of action to be performed in this step. Valid values include 'EMAIL', 'TASK', and 'FINISH_ENROLLMENT'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when this step was created, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
      delayMillis: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The delay before executing this step, specified in milliseconds as a 64-bit integer.',
        ),
        v.metadata({ examples: [null] }),
      ),
      emailPattern: v.optional(PublicEmailPatternResponseSchema),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for this sequence step, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
      stepOrder: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer indicating the order of this step within the sequence.'),
        v.metadata({ examples: [null] }),
      ),
      taskPattern: v.optional(PublicTaskPatternResponseSchema),
      updatedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when this step was last updated, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicSequenceStepResponse' }),
)

export type PublicSequenceStepResponse = v.InferOutput<typeof PublicSequenceStepResponseSchema>

export const PublicSequenceResponseSchema = v.pipe(
  v.pipe(
    v.object({
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when the sequence was created, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
      dependencies: v.pipe(
        v.array(PublicSequenceStepDependencyResponseSchema),
        v.description(
          'An array of dependencies between sequence steps, each represented by a PublicSequenceStepDependencyResponse object.',
        ),
        v.metadata({ examples: [null] }),
      ),
      folderId: v.optional(
        v.pipe(
          v.string(),
          v.description('The unique identifier for the folder containing the sequence.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the sequence.'),
        v.metadata({ examples: [null] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the sequence.'),
        v.metadata({ examples: [null] }),
      ),
      settings: v.optional(PublicSequenceSettingsResponseSchema),
      steps: v.pipe(
        v.array(PublicSequenceStepResponseSchema),
        v.description(
          'An array of steps included in the sequence, each represented by a PublicSequenceStepResponse object.',
        ),
        v.metadata({ examples: [null] }),
      ),
      updatedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when the sequence was last updated, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
      userId: v.pipe(
        v.string(),
        v.description('The unique identifier of the user who owns the sequence.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicSequenceResponse' }),
)

export type PublicSequenceResponse = v.InferOutput<typeof PublicSequenceResponseSchema>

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
  content: { '*/*': { schema: resolver(ErrorSchema), example: null } },
}
