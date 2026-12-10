import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const NextPageSchema = Schema.Struct({
  after: Schema.String.annotate({
    description: 'A string token used as a cursor to fetch the next page of results.',
    jsonSchemaExamples: [null],
  }),
  link: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string URL that provides a direct link to the next page of results.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
  jsonSchemaExamples: [null],
})

export type NextPage = Schema.Schema.Type<typeof NextPageSchema>

export const PreviousPageSchema = Schema.Struct({
  before: Schema.String.annotate({
    description: 'A string token used to retrieve the previous page of results.',
    jsonSchemaExamples: [null],
  }),
  link: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string URL that points to the previous page of results.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
  jsonSchemaExamples: [null],
})

export type PreviousPage = Schema.Schema.Type<typeof PreviousPageSchema>

export const PagingSchema = Schema.Struct({
  next: Schema.optionalKey(NextPageSchema),
  prev: Schema.optionalKey(PreviousPageSchema),
}).annotate({
  description:
    'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
  jsonSchemaExamples: [null],
})

export type Paging = Schema.Schema.Type<typeof PagingSchema>

export const PublicSequenceLiteResponseSchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the sequence was created, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  folderId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier of the folder containing the sequence, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  id: Schema.String.annotate({
    description: 'The unique identifier for the sequence, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.String.annotate({
    description: 'The name of the sequence, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the sequence was last updated, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  userId: Schema.String.annotate({
    description:
      'The unique identifier of the user associated with the sequence, represented as a string.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicSequenceLiteResponse = Schema.Schema.Type<typeof PublicSequenceLiteResponseSchema>

export const CollectionResponseWithTotalPublicSequenceLiteResponseSchema = Schema.Struct({
  paging: Schema.optionalKey(PagingSchema),
  results: Schema.Array(PublicSequenceLiteResponseSchema).annotate({
    description: 'An array of sequence objects, each represented by a PublicSequenceLiteResponse.',
    jsonSchemaExamples: [null],
  }),
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The total number of sequences available. It is an integer value.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponseWithTotalPublicSequenceLiteResponse = Schema.Schema.Type<
  typeof CollectionResponseWithTotalPublicSequenceLiteResponseSchema
>

export const EmailSettingsResponseSchema = Schema.Struct({
  criteria: Schema.Literals(['ALL', 'NONE']).annotate({
    description:
      "A string representing the criteria for email settings. Valid values include 'ALL' and 'NONE'.",
    jsonSchemaExamples: [null],
  }),
  sellingStrategy: Schema.Literals(['ACCOUNT_BASED', 'LEAD_BASED']).annotate({
    description:
      "A string indicating the selling strategy for email settings. Valid values are 'LEAD_BASED' and 'ACCOUNT_BASED'.",
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type EmailSettingsResponse = Schema.Schema.Type<typeof EmailSettingsResponseSchema>

export const ErrorDetailSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status code associated with the error detail, indicating the type of error encountered.',
      jsonSchemaExamples: [null],
    }),
  ),
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
        jsonSchemaExamples: [null],
      }),
    ).annotate({
      description:
        'Context about the error condition, provided as an object with additional properties. This can include specific details such as missing scopes.',
      jsonSchemaExamples: ['{missingScopes=[scope1, scope2]}'],
    }),
  ),
  in: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the field or parameter in which the error was found. This provides context about where the error occurred.',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate. This is a required field.',
    jsonSchemaExamples: [null],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A specific category that contains more specific detail about the error, helping to further classify the error.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  jsonSchemaExamples: [null],
})

export type ErrorDetail = Schema.Schema.Type<typeof ErrorDetailSchema>

export const ErrorSchema = Schema.Struct({
  category: Schema.String.annotate({
    description: 'The error category, indicating the general type of error that occurred.',
    jsonSchemaExamples: [null],
  }),
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
        jsonSchemaExamples: [null],
      }),
    ).annotate({
      description:
        'Context about the error condition, represented as an object with additional properties that are arrays of strings.',
      jsonSchemaExamples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
    }),
  ),
  correlationId: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'A unique identifier for the request. Include this value with any error reports or support tickets. It is formatted as a UUID.',
    jsonSchemaExamples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
  }),
  errors: Schema.optionalKey(
    Schema.Array(ErrorDetailSchema).annotate({
      description:
        'Further information about the error, represented as an array of ErrorDetail objects.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'A map of link names to associated URIs containing documentation about the error or recommended remediation steps.',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate.',
    jsonSchemaExamples: ['An error occurred'],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A specific category that contains more specific detail about the error.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  jsonSchemaExamples: [
    {
      message: 'Invalid input (details will vary based on the error)',
      correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      category: 'VALIDATION_ERROR',
      links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
    },
  ],
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const MeetingSettingsResponseSchema = Schema.Struct({
  criteria: Schema.Literals(['ALL', 'NONE']).annotate({
    description: "Specifies the criteria for meetings, with valid values being 'ALL' or 'NONE'.",
    jsonSchemaExamples: [null],
  }),
  sellingStrategy: Schema.Literals(['ACCOUNT_BASED', 'LEAD_BASED']).annotate({
    description:
      "Indicates the selling strategy employed, which can be either 'LEAD_BASED' or 'ACCOUNT_BASED'.",
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type MeetingSettingsResponse = Schema.Schema.Type<typeof MeetingSettingsResponseSchema>

export const PublicSequenceStepDependencyResponseSchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when this dependency was created, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  dependencyType: Schema.Literals([
    'ADAPTIVE_COMPLETION',
    'MANUAL_PAUSE',
    'TASK_COMPLETION',
  ]).annotate({
    description: "The type of dependency, which can be either 'TASK_COMPLETION' or 'MANUAL_PAUSE'.",
    jsonSchemaExamples: [null],
  }),
  id: Schema.String.annotate({
    description: 'The unique identifier for this dependency.',
    jsonSchemaExamples: [null],
  }),
  reliesOnSequenceStepId: Schema.String.annotate({
    description: 'The unique identifier of the sequence step that this dependency relies on.',
    jsonSchemaExamples: [null],
  }),
  reliesOnStepOrder: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The order number of the step that this dependency relies on.',
    jsonSchemaExamples: [null],
  }),
  requiredBySequenceStepId: Schema.String.annotate({
    description: 'The unique identifier of the sequence step that requires this dependency.',
    jsonSchemaExamples: [null],
  }),
  requiredByStepOrder: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The order number of the step that requires this dependency.',
    jsonSchemaExamples: [null],
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when this dependency was last updated, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicSequenceStepDependencyResponse = Schema.Schema.Type<
  typeof PublicSequenceStepDependencyResponseSchema
>

export const PublicSequenceSettingsResponseSchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the sequence settings were created, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  eligibleFollowUpDays: Schema.Literals(['BUSINESS_DAYS', 'EVERYDAY', 'WEEKDAYS_ONLY']).annotate({
    description:
      "Specifies the days eligible for follow-ups. Valid values include 'EVERYDAY', 'BUSINESS_DAYS', and 'WEEKDAYS_ONLY'.",
    jsonSchemaExamples: [null],
  }),
  id: Schema.String.annotate({
    description: 'The unique identifier for the sequence settings.',
    jsonSchemaExamples: [null],
  }),
  individualTaskRemindersEnabled: Schema.Boolean.annotate({
    description: 'A boolean indicating whether individual task reminders are enabled.',
    jsonSchemaExamples: [null],
  }),
  sellingStrategy: Schema.Literals(['ACCOUNT_BASED', 'LEAD_BASED']).annotate({
    description:
      "The strategy used for selling, which can be either 'LEAD_BASED' or 'ACCOUNT_BASED'.",
    jsonSchemaExamples: [null],
  }),
  sendWindowEndMinute: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'The ending minute of the window during which emails can be sent, represented as an integer.',
    jsonSchemaExamples: [null],
  }),
  sendWindowStartMinute: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'The starting minute of the window during which emails can be sent, represented as an integer.',
    jsonSchemaExamples: [null],
  }),
  taskReminderMinute: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The minute at which task reminders are sent, represented as an integer.',
    jsonSchemaExamples: [null],
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time when the sequence settings were last updated, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicSequenceSettingsResponse = Schema.Schema.Type<
  typeof PublicSequenceSettingsResponseSchema
>

export const PublicEmailPatternResponseSchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when this email pattern was created, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.String.annotate({
    description: 'The unique identifier for this email pattern. It is a string.',
    jsonSchemaExamples: [null],
  }),
  templateId: Schema.String.annotate({
    description:
      'The identifier of the email template associated with this pattern. It is a string.',
    jsonSchemaExamples: [null],
  }),
  threadEmailToStepOrder: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'An integer representing the order of the step to which this email pattern is threaded.',
      jsonSchemaExamples: [null],
    }),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when this email pattern was last updated, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicEmailPatternResponse = Schema.Schema.Type<typeof PublicEmailPatternResponseSchema>

export const PublicTaskPatternResponseV2Schema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when this task pattern was created, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.String.annotate({
    description: 'The unique identifier for this task pattern.',
    jsonSchemaExamples: [null],
  }),
  notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Additional notes or description associated with the task.',
      jsonSchemaExamples: [null],
    }),
  ),
  queueId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier for the queue to which this task belongs.',
      jsonSchemaExamples: [null],
    }),
  ),
  subject: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The subject or title of the task.',
      jsonSchemaExamples: [null],
    }),
  ),
  taskPriority: Schema.Literals(['HIGH', 'LOW', 'MEDIUM', 'NONE']).annotate({
    description:
      "The priority level of the task, with valid values being 'NONE', 'HIGH', 'MEDIUM', or 'LOW'.",
    jsonSchemaExamples: [null],
  }),
  taskType: Schema.Literals([
    'CALL',
    'EMAIL',
    'LINKED_IN_CONNECT',
    'LINKED_IN_MESSAGE',
    'MEETING',
    'TODO',
  ]).annotate({
    description:
      "The type of task, which can be one of the following: 'CALL', 'MEETING', 'EMAIL', 'TODO', 'LINKED_IN_CONNECT', or 'LINKED_IN_MESSAGE'.",
    jsonSchemaExamples: [null],
  }),
  templateId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier for the template used in this task.',
      jsonSchemaExamples: [null],
    }),
  ),
  threadEmailToStepOrder: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'An integer representing the order of the step to which this email thread relates.',
      jsonSchemaExamples: [null],
    }),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when this task pattern was last updated, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicTaskPatternResponseV2 = Schema.Schema.Type<
  typeof PublicTaskPatternResponseV2Schema
>

export const PublicSequenceStepResponseV2Schema = Schema.Struct({
  actionType: Schema.Literals([
    'ADAPTIVE_CONTAINER',
    'EMAIL',
    'FINISH_ENROLLMENT',
    'TASK',
  ]).annotate({
    description:
      "The type of action to be performed in this step. Valid values include 'EMAIL', 'TASK', and 'FINISH_ENROLLMENT'.",
    jsonSchemaExamples: [null],
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when this step was created, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  delayMillis: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The delay before this step is executed, specified in milliseconds.',
      jsonSchemaExamples: [null],
    }),
  emailPattern: Schema.optionalKey(PublicEmailPatternResponseSchema),
  id: Schema.String.annotate({
    description: 'The unique identifier for this sequence step.',
    jsonSchemaExamples: [null],
  }),
  stepOrder: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer indicating the order of this step within the sequence.',
    jsonSchemaExamples: [null],
  }),
  taskPattern: Schema.optionalKey(PublicTaskPatternResponseV2Schema),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when this step was last updated, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicSequenceStepResponseV2 = Schema.Schema.Type<
  typeof PublicSequenceStepResponseV2Schema
>

export const PublicSequenceResponseV2Schema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the sequence was created, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  dependencies: Schema.Array(PublicSequenceStepDependencyResponseSchema).annotate({
    description:
      'An array of dependencies between steps in the sequence, each represented by a PublicSequenceStepDependencyResponse object.',
    jsonSchemaExamples: [null],
  }),
  folderId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier for the folder containing the sequence.',
      jsonSchemaExamples: [null],
    }),
  ),
  id: Schema.String.annotate({
    description: 'The unique identifier for the sequence.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.String.annotate({
    description: 'The name of the sequence.',
    jsonSchemaExamples: [null],
  }),
  settings: Schema.optionalKey(PublicSequenceSettingsResponseSchema),
  steps: Schema.Array(PublicSequenceStepResponseV2Schema).annotate({
    description:
      'An array of steps included in the sequence, each represented by a PublicSequenceStepResponseV2 object.',
    jsonSchemaExamples: [null],
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the sequence was last updated, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  userId: Schema.String.annotate({
    description: 'The unique identifier of the user who owns the sequence.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicSequenceResponseV2 = Schema.Schema.Type<typeof PublicSequenceResponseV2Schema>

export const PublicCreateSequenceUserViewResponseSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The email address of the user. It is a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  firstName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The first name of the user. It is a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  lastName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The last name of the user. It is a string.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicCreateSequenceUserViewResponse = Schema.Schema.Type<
  typeof PublicCreateSequenceUserViewResponseSchema
>

export const PublicCreateSequenceResponseSchema = Schema.Struct({
  sequence: PublicSequenceResponseV2Schema,
  userView: Schema.optionalKey(PublicCreateSequenceUserViewResponseSchema),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicCreateSequenceResponse = Schema.Schema.Type<
  typeof PublicCreateSequenceResponseSchema
>

export const PublicSequenceCompanyMetricsResponseSchema = Schema.Struct({
  companiesEngaged: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The number of companies that have engaged with the sequence. An integer in int64 format.',
      jsonSchemaExamples: [null],
    }),
  companiesEnrolled: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The number of companies that have been enrolled in the sequence. An integer in int64 format.',
      jsonSchemaExamples: [null],
    }),
  companiesScheduledMeeting: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The number of companies that have scheduled a meeting as a result of the sequence. An integer in int64 format.',
      jsonSchemaExamples: [null],
    }),
  contactsEnrolledWithCompanyId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The number of contacts enrolled in the sequence that are associated with a company ID. An integer in int64 format.',
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicSequenceCompanyMetricsResponse = Schema.Schema.Type<
  typeof PublicSequenceCompanyMetricsResponseSchema
>

export const PublicSequenceEmailPatternRequestSchema = Schema.Struct({
  templateId: Schema.String.annotate({
    description:
      'The unique identifier for the email template to be used. It is a string and is required.',
    jsonSchemaExamples: [null],
  }),
  threadEmailToStepOrder: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'An integer indicating the step order to which the email should be threaded. This property is optional.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicSequenceEmailPatternRequest = Schema.Schema.Type<
  typeof PublicSequenceEmailPatternRequestSchema
>

export const PublicSequenceEngagementTriggersRequestSchema = Schema.Struct({
  numberOfClicks: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'An integer representing the number of times links within an email must be clicked to trigger an engagement action.',
      jsonSchemaExamples: [null],
    }),
  ),
  numberOfOpens: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'An integer representing the number of times an email must be opened to trigger an engagement action.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicSequenceEngagementTriggersRequest = Schema.Schema.Type<
  typeof PublicSequenceEngagementTriggersRequestSchema
>

export const PublicSequenceEnrollmentLiteResponseSchema = Schema.Struct({
  enrolledAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time when the contact was enrolled in the sequence, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.String.annotate({
    description: 'The unique identifier for the sequence enrollment.',
    jsonSchemaExamples: [null],
  }),
  toEmail: Schema.String.annotate({
    description: 'The email address of the contact who is enrolled in the sequence.',
    jsonSchemaExamples: [null],
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time when the sequence enrollment was last updated, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicSequenceEnrollmentLiteResponse = Schema.Schema.Type<
  typeof PublicSequenceEnrollmentLiteResponseSchema
>

export const PublicSequenceEnrollmentRequestSchema = Schema.Struct({
  contactId: Schema.String.annotate({
    description:
      'The unique identifier of the contact to be enrolled in the sequence. It is a string.',
    jsonSchemaExamples: [null],
  }),
  senderAliasAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An optional alias email address that can be used as the sender's address. It is a string.",
      jsonSchemaExamples: [null],
    }),
  ),
  senderEmail: Schema.String.annotate({
    description:
      'The email address of the sender responsible for the sequence enrollment. It is a string.',
    jsonSchemaExamples: [null],
  }),
  sequenceId: Schema.String.annotate({
    description:
      'The unique identifier of the sequence in which the contact is to be enrolled. It is a string.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicSequenceEnrollmentRequest = Schema.Schema.Type<
  typeof PublicSequenceEnrollmentRequestSchema
>

export const PublicSequenceEnrollmentResponseSchema = Schema.Struct({
  enrolledAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time when the contact was enrolled in the sequence, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  enrolledBy: Schema.String.annotate({
    description: 'The unique identifier of the user who enrolled the contact in the sequence.',
    jsonSchemaExamples: [null],
  }),
  enrolledByEmail: Schema.String.annotate({
    description: 'The email address of the user who enrolled the contact in the sequence.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.String.annotate({
    description: 'The unique identifier for the sequence enrollment.',
    jsonSchemaExamples: [null],
  }),
  sequenceId: Schema.String.annotate({
    description: 'The unique identifier of the sequence in which the contact is enrolled.',
    jsonSchemaExamples: [null],
  }),
  sequenceName: Schema.String.annotate({
    description: 'The name of the sequence in which the contact is enrolled.',
    jsonSchemaExamples: [null],
  }),
  toEmail: Schema.String.annotate({
    description: 'The email address of the contact enrolled in the sequence.',
    jsonSchemaExamples: [null],
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time when the sequence enrollment was last updated, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicSequenceEnrollmentResponse = Schema.Schema.Type<
  typeof PublicSequenceEnrollmentResponseSchema
>

export const PublicSequenceEnrollmentStatusByStepResponseSchema = Schema.Struct({
  count: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'An integer in int64 format representing the number of enrollments at the current step.',
      jsonSchemaExamples: [null],
    }),
  currentStepOrder: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer indicating the order of the current step in the sequence.',
    jsonSchemaExamples: [null],
  }),
  enrollmentStatus: Schema.String.annotate({
    description: 'A string representing the status of the enrollment at the current step.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicSequenceEnrollmentStatusByStepResponse = Schema.Schema.Type<
  typeof PublicSequenceEnrollmentStatusByStepResponseSchema
>

export const PublicSequenceStepPerformanceResponseSchema = Schema.Struct({
  calls: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'An integer (int64) representing the number of calls made in this step.',
      jsonSchemaExamples: [null],
    }),
  callsConnected: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'An integer (int64) indicating the number of calls that were successfully connected in this step.',
      jsonSchemaExamples: [null],
    }),
  clicked: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'An integer (int64) showing the number of times links in emails from this step have been clicked.',
      jsonSchemaExamples: [null],
    }),
  executionCount: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'An integer (int64) indicating the number of times this step has been executed.',
      jsonSchemaExamples: [null],
    }),
  meetingsBooked: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'An integer (int64) representing the number of meetings booked as a result of this step.',
      jsonSchemaExamples: [null],
    }),
  onTimeTaskCompletionCount: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'An integer (int64) representing the number of tasks completed on time in this step.',
      jsonSchemaExamples: [null],
    }),
  onTimeTaskCompletionSum: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'An integer (int64) indicating the sum of on-time task completions for this step.',
      jsonSchemaExamples: [null],
    }),
  opened: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'An integer (int64) indicating how many times emails from this step have been opened.',
      jsonSchemaExamples: [null],
    }),
  personalizationRateAvg: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'A number representing the average personalization rate for this step.',
      jsonSchemaExamples: [null],
    }),
  ),
  personalizationRateCount: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'An integer (int64) indicating the count of personalized actions in this step.',
      jsonSchemaExamples: [null],
    }),
  replied: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'An integer (int64) representing the number of replies received from emails sent in this step.',
      jsonSchemaExamples: [null],
    }),
  stepKey: Schema.String.annotate({
    description: 'A string that uniquely identifies the step.',
    jsonSchemaExamples: [null],
  }),
  stepOrder: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer representing the order of the step within the sequence.',
    jsonSchemaExamples: [null],
  }),
  tasksCompleted: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'An integer (int64) indicating the number of tasks completed in this step.',
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicSequenceStepPerformanceResponse = Schema.Schema.Type<
  typeof PublicSequenceStepPerformanceResponseSchema
>

export const PublicSequencePerformanceSummaryResponseSchema = Schema.Struct({
  associatedDeals: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The number of deals associated with the sequence. Represented as an integer in int64 format.',
        jsonSchemaExamples: [null],
      }),
  ),
  bounced: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The number of emails in the sequence that bounced. Represented as an integer in int64 format.',
      jsonSchemaExamples: [null],
    }),
  clicked: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The number of times links in the sequence emails have been clicked. Represented as an integer in int64 format.',
      jsonSchemaExamples: [null],
    }),
  contacts: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The total number of contacts associated with the sequence. Represented as an integer in int64 format.',
      jsonSchemaExamples: [null],
    }),
  dealsClosed: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The number of deals closed as a result of the sequence. Represented as an integer in int64 format.',
        jsonSchemaExamples: [null],
      }),
  ),
  engaged: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The number of contacts who engaged with the sequence. Represented as an integer in int64 format.',
      jsonSchemaExamples: [null],
    }),
  enrolled: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The number of contacts enrolled in the sequence. Represented as an integer in int64 format.',
      jsonSchemaExamples: [null],
    }),
  meetingsBooked: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The number of meetings booked as a result of the sequence. Represented as an integer in int64 format.',
      jsonSchemaExamples: [null],
    }),
  noResponse: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The number of contacts who did not respond to the sequence. Represented as an integer in int64 format.',
      jsonSchemaExamples: [null],
    }),
  opened: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The number of times emails in the sequence have been opened. Represented as an integer in int64 format.',
      jsonSchemaExamples: [null],
    }),
  replied: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The number of replies received from emails in the sequence. Represented as an integer in int64 format.',
      jsonSchemaExamples: [null],
    }),
  totalRevenue: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The total revenue generated from the sequence. Represented as a number.',
      jsonSchemaExamples: [null],
    }),
  ),
  unsubscribed: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The number of contacts who unsubscribed from the sequence. Represented as an integer in int64 format.',
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicSequencePerformanceSummaryResponse = Schema.Schema.Type<
  typeof PublicSequencePerformanceSummaryResponseSchema
>

export const PublicSequenceTimelinePointResponseSchema = Schema.Struct({
  enrolledAt: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The time at which the enrollment occurred, represented as a Unix timestamp in milliseconds.',
      jsonSchemaExamples: [null],
    }),
  enrollments: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The total number of enrollments recorded at this point in the sequence timeline. Represented as an integer.',
      jsonSchemaExamples: [null],
    }),
  meetingsBooked: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The number of meetings booked at this point in the sequence timeline. Represented as an integer.',
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicSequenceTimelinePointResponse = Schema.Schema.Type<
  typeof PublicSequenceTimelinePointResponseSchema
>

export const PublicSequencePerformanceResponseSchema = Schema.Struct({
  companyMetrics: Schema.optionalKey(PublicSequenceCompanyMetricsResponseSchema),
  sequenceId: Schema.String.annotate({
    description: 'The unique identifier for the sequence, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  statusByStep: Schema.Array(PublicSequenceEnrollmentStatusByStepResponseSchema).annotate({
    description:
      'An array of objects detailing the enrollment status for each step in the sequence, including the count and current step order.',
    jsonSchemaExamples: [null],
  }),
  steps: Schema.Array(PublicSequenceStepPerformanceResponseSchema).annotate({
    description:
      'An array of objects, each representing the performance metrics for individual steps within the sequence.',
    jsonSchemaExamples: [null],
  }),
  summary: PublicSequencePerformanceSummaryResponseSchema,
  timeline: Schema.Array(PublicSequenceTimelinePointResponseSchema).annotate({
    description:
      'An array of objects representing points in time with specific performance metrics, such as enrollments and meetings booked.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicSequencePerformanceResponse = Schema.Schema.Type<
  typeof PublicSequencePerformanceResponseSchema
>

export const PublicSequenceStepDependencyRequestSchema = Schema.Struct({
  branchNumber: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer indicating the branch number associated with the dependency.',
    jsonSchemaExamples: [null],
  }),
  dependencyType: Schema.Literals([
    'ADAPTIVE_COMPLETION',
    'MANUAL_PAUSE',
    'TASK_COMPLETION',
  ]).annotate({
    description:
      "A string indicating the type of dependency. Valid values include 'TASK_COMPLETION' and 'MANUAL_PAUSE'.",
    jsonSchemaExamples: [null],
  }),
  reliesOnStepOrder: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'An integer representing the order of the step that is relied upon by another step.',
    jsonSchemaExamples: [null],
  }),
  requiredByStepOrder: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer representing the order of the step that requires the dependency.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicSequenceStepDependencyRequest = Schema.Schema.Type<
  typeof PublicSequenceStepDependencyRequestSchema
>

export const UnenrollmentSettingsResponseSchema = Schema.Struct({
  emailSettings: EmailSettingsResponseSchema,
  meetingSettings: MeetingSettingsResponseSchema,
}).annotate({ jsonSchemaExamples: [null] })

export type UnenrollmentSettingsResponse = Schema.Schema.Type<
  typeof UnenrollmentSettingsResponseSchema
>

export const PublicSequenceSettingsRequestSchema = Schema.Struct({
  eligibleFollowUpDays: Schema.Literals(['BUSINESS_DAYS', 'EVERYDAY', 'WEEKDAYS_ONLY']).annotate({
    description:
      "Specifies the days on which follow-ups are eligible to be sent. Valid values include 'EVERYDAY', 'BUSINESS_DAYS', and 'WEEKDAYS_ONLY'.",
    jsonSchemaExamples: [null],
  }),
  individualTaskRemindersEnabled: Schema.Boolean.annotate({
    description: 'A boolean indicating whether individual task reminders are enabled.',
    jsonSchemaExamples: [null],
  }),
  sellingStrategy: Schema.Literals(['ACCOUNT_BASED', 'LEAD_BASED']).annotate({
    description:
      "Defines the selling strategy to be used. Valid values include 'LEAD_BASED' and 'ACCOUNT_BASED'.",
    jsonSchemaExamples: [null],
  }),
  sendWindowEndMinute: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'An integer representing the end minute of the window during which emails can be sent.',
    jsonSchemaExamples: [null],
  }),
  sendWindowStartMinute: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'An integer representing the start minute of the window during which emails can be sent.',
    jsonSchemaExamples: [null],
  }),
  taskCreationMinute: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer indicating the minute at which tasks should be created.',
    jsonSchemaExamples: [null],
  }),
  taskReminderMinute: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer indicating the minute at which task reminders should be sent.',
    jsonSchemaExamples: [null],
  }),
  unenrollmentSettings: UnenrollmentSettingsResponseSchema,
  useThreadedFollowUps: Schema.Boolean.annotate({
    description: 'A boolean indicating whether follow-ups should be threaded.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicSequenceSettingsRequest = Schema.Schema.Type<
  typeof PublicSequenceSettingsRequestSchema
>

export const PublicSequenceTaskPatternRequestSchema = Schema.Struct({
  notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string containing additional notes or details about the task.',
      jsonSchemaExamples: [null],
    }),
  ),
  queueId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string identifier for the queue to which the task belongs.',
      jsonSchemaExamples: [null],
    }),
  ),
  subject: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the subject of the task.',
      jsonSchemaExamples: [null],
    }),
  ),
  taskPriority: Schema.Literals(['HIGH', 'LOW', 'MEDIUM', 'NONE']).annotate({
    description:
      "The priority level of the task. Valid values include 'NONE', 'HIGH', 'MEDIUM', and 'LOW'.",
    jsonSchemaExamples: [null],
  }),
  taskType: Schema.Literals([
    'CALL',
    'EMAIL',
    'LINKED_IN_CONNECT',
    'LINKED_IN_MESSAGE',
    'MEETING',
    'TODO',
  ]).annotate({
    description:
      "The type of task to be performed. Valid values include 'CALL', 'MEETING', 'EMAIL', 'TODO', 'LINKED_IN_CONNECT', and 'LINKED_IN_MESSAGE'.",
    jsonSchemaExamples: [null],
  }),
  templateId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string identifier for the template associated with the task.',
      jsonSchemaExamples: [null],
    }),
  ),
  threadEmailToStepOrder: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'An integer representing the order of the step to which the email should be threaded.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicSequenceTaskPatternRequest = Schema.Schema.Type<
  typeof PublicSequenceTaskPatternRequestSchema
>

export const PublicSequenceStepVariantRequestSchema = Schema.Struct({
  activated: Schema.Boolean.annotate({
    description: 'A boolean indicating whether this variant is active.',
    jsonSchemaExamples: [null],
  }),
  emailPattern: Schema.optionalKey(PublicSequenceEmailPatternRequestSchema),
  taskPattern: Schema.optionalKey(PublicSequenceTaskPatternRequestSchema),
  variantOrdinal: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'An integer indicating the order of this variant among other variants of the same step.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicSequenceStepVariantRequest = Schema.Schema.Type<
  typeof PublicSequenceStepVariantRequestSchema
>

export const PublicSequenceStepRequestSchema = Schema.Struct({
  actionType: Schema.Literals([
    'ADAPTIVE_CONTAINER',
    'EMAIL',
    'FINISH_ENROLLMENT',
    'TASK',
  ]).annotate({
    description:
      "A string indicating the type of action to be performed in this step. Valid values include 'EMAIL', 'TASK', and 'FINISH_ENROLLMENT'.",
    jsonSchemaExamples: [null],
  }),
  branchNumber: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'An integer representing the branch number of this step, used for branching logic in sequences.',
    jsonSchemaExamples: [null],
  }),
  delayMillis: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'An integer representing the delay in milliseconds before this step is executed.',
      jsonSchemaExamples: [null],
    }),
  delayMillisMax: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'An integer specifying the maximum delay in milliseconds for this step.',
        jsonSchemaExamples: [null],
      }),
  ),
  delayMillisMin: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'An integer specifying the minimum delay in milliseconds for this step.',
        jsonSchemaExamples: [null],
      }),
  ),
  dynamic: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether the step is dynamic, allowing for conditional execution based on certain criteria.',
    jsonSchemaExamples: [null],
  }),
  emailPattern: Schema.optionalKey(PublicSequenceEmailPatternRequestSchema),
  stepOrder: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer indicating the order of the step within the sequence.',
    jsonSchemaExamples: [null],
  }),
  taskPattern: Schema.optionalKey(PublicSequenceTaskPatternRequestSchema),
  variants: Schema.Array(PublicSequenceStepVariantRequestSchema).annotate({
    description:
      'An array of PublicSequenceStepVariantRequest objects, each representing a variant of this step.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicSequenceStepRequest = Schema.Schema.Type<typeof PublicSequenceStepRequestSchema>

export const PublicSequenceRequestSchema = Schema.Struct({
  dependencies: Schema.Array(PublicSequenceStepDependencyRequestSchema).annotate({
    description:
      'An array of dependencies between sequence steps, each defined by the PublicSequenceStepDependencyRequest schema.',
    jsonSchemaExamples: [null],
  }),
  dynamic: Schema.Boolean.annotate({
    description: 'A boolean indicating whether the sequence is dynamic.',
    jsonSchemaExamples: [null],
  }),
  engagementTriggers: Schema.optionalKey(PublicSequenceEngagementTriggersRequestSchema),
  folderId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier of the folder where the sequence is stored. It is a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  name: Schema.String.annotate({
    description: 'The name of the sequence. It is a string.',
    jsonSchemaExamples: [null],
  }),
  settings: PublicSequenceSettingsRequestSchema,
  steps: Schema.Array(PublicSequenceStepRequestSchema).annotate({
    description:
      'An array of steps in the sequence, each defined by the PublicSequenceStepRequest schema.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicSequenceRequest = Schema.Schema.Type<typeof PublicSequenceRequestSchema>

export const PublicTaskPatternResponseSchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when this task pattern was created, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.String.annotate({
    description: 'The unique identifier for this task pattern.',
    jsonSchemaExamples: [null],
  }),
  notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Additional notes related to the task, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  queueId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the ID of the queue to which this task belongs.',
      jsonSchemaExamples: [null],
    }),
  ),
  subject: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The subject of the task, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  taskPriority: Schema.Literals(['HIGH', 'LOW', 'MEDIUM', 'NONE']).annotate({
    description:
      "The priority level of the task, with valid values including 'NONE', 'HIGH', 'MEDIUM', and 'LOW'.",
    jsonSchemaExamples: [null],
  }),
  taskType: Schema.Literals([
    'CALL',
    'EMAIL',
    'LINKED_IN_CONNECT',
    'LINKED_IN_MESSAGE',
    'MEETING',
    'TODO',
  ]).annotate({
    description:
      "The type of task, with valid values including 'CALL', 'MEETING', 'EMAIL', 'TODO', 'LINKED_IN_CONNECT', and 'LINKED_IN_MESSAGE'.",
    jsonSchemaExamples: [null],
  }),
  templateId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'An integer representing the ID of the template associated with this task.',
        jsonSchemaExamples: [null],
      }),
  ),
  threadEmailToStepOrder: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer indicating the step order to which this email task is threaded.',
      jsonSchemaExamples: [null],
    }),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when this task pattern was last updated, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicTaskPatternResponse = Schema.Schema.Type<typeof PublicTaskPatternResponseSchema>

export const PublicSequenceStepResponseSchema = Schema.Struct({
  actionType: Schema.Literals([
    'ADAPTIVE_CONTAINER',
    'EMAIL',
    'FINISH_ENROLLMENT',
    'TASK',
  ]).annotate({
    description:
      "The type of action to be performed in this step. Valid values include 'EMAIL', 'TASK', and 'FINISH_ENROLLMENT'.",
    jsonSchemaExamples: [null],
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when this step was created, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  delayMillis: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The delay before executing this step, specified in milliseconds as a 64-bit integer.',
      jsonSchemaExamples: [null],
    }),
  emailPattern: Schema.optionalKey(PublicEmailPatternResponseSchema),
  id: Schema.String.annotate({
    description: 'The unique identifier for this sequence step, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  stepOrder: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer indicating the order of this step within the sequence.',
    jsonSchemaExamples: [null],
  }),
  taskPattern: Schema.optionalKey(PublicTaskPatternResponseSchema),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when this step was last updated, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicSequenceStepResponse = Schema.Schema.Type<typeof PublicSequenceStepResponseSchema>

export const PublicSequenceResponseSchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the sequence was created, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  dependencies: Schema.Array(PublicSequenceStepDependencyResponseSchema).annotate({
    description:
      'An array of dependencies between sequence steps, each represented by a PublicSequenceStepDependencyResponse object.',
    jsonSchemaExamples: [null],
  }),
  folderId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the folder containing the sequence.',
      jsonSchemaExamples: [null],
    }),
  ),
  id: Schema.String.annotate({
    description: 'The unique identifier for the sequence.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.String.annotate({
    description: 'The name of the sequence.',
    jsonSchemaExamples: [null],
  }),
  settings: Schema.optionalKey(PublicSequenceSettingsResponseSchema),
  steps: Schema.Array(PublicSequenceStepResponseSchema).annotate({
    description:
      'An array of steps included in the sequence, each represented by a PublicSequenceStepResponse object.',
    jsonSchemaExamples: [null],
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the sequence was last updated, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  userId: Schema.String.annotate({
    description: 'The unique identifier of the user who owns the sequence.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicSequenceResponse = Schema.Schema.Type<typeof PublicSequenceResponseSchema>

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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({ jsonSchemaExamples: [null] }),
      ),
      name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(CollectionResponseWithTotalPublicSequenceLiteResponseSchema),
})

export const postAutomationSequences202609EnrollmentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ userId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  json: Schema.toStandardSchemaV1(PublicSequenceEnrollmentRequestSchema),
  response: Schema.toStandardSchemaV1(PublicSequenceEnrollmentLiteResponseSchema),
})

export const getAutomationSequences202609EnrollmentsContactContactIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ contactId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  response: Schema.toStandardSchemaV1(PublicSequenceEnrollmentResponseSchema),
})

export const postAutomationSequences202609ServiceaccountsEnrollmentsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PublicSequenceEnrollmentRequestSchema),
  response: Schema.toStandardSchemaV1(PublicSequenceEnrollmentLiteResponseSchema),
})

export const getAutomationSequences202609ServiceaccountsSequencesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({ jsonSchemaExamples: [null] }),
      ),
      name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(CollectionResponseWithTotalPublicSequenceLiteResponseSchema),
})

export const postAutomationSequences202609ServiceaccountsSequencesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PublicSequenceRequestSchema),
  response: Schema.toStandardSchemaV1(PublicCreateSequenceResponseSchema),
})

export const getAutomationSequences202609ServiceaccountsSequencesSequenceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ sequenceId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  response: Schema.toStandardSchemaV1(PublicSequenceResponseV2Schema),
})

export const putAutomationSequences202609ServiceaccountsSequencesSequenceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ sequenceId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  json: Schema.toStandardSchemaV1(PublicSequenceRequestSchema),
  response: Schema.toStandardSchemaV1(PublicSequenceResponseV2Schema),
})

export const deleteAutomationSequences202609ServiceaccountsSequencesSequenceIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ sequenceId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        overrideActiveEnrollment: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [null] }),
        ),
      }),
    ),
  })

export const getAutomationSequences202609ServiceaccountsSequencesSequenceIdPerformanceHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ sequenceId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        timelineInterval: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('WEEK')),
        ).annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
    response: Schema.toStandardSchemaV1(PublicSequencePerformanceResponseSchema),
  })

export const getAutomationSequences202609SequenceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ sequenceId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ userId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  response: Schema.toStandardSchemaV1(PublicSequenceResponseSchema),
})
