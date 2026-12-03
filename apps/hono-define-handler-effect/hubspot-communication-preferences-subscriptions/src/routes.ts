import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ErrorDetailSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status code associated with the error detail',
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
      description: 'Context about the error condition',
      jsonSchemaExamples: ['{missingScopes=[scope1, scope2]}'],
    }),
  ),
  in: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the field or parameter in which the error was found.',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate',
    jsonSchemaExamples: [null],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A specific category that contains more specific detail about the error',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  jsonSchemaExamples: [null],
})

export type ErrorDetail = Schema.Schema.Type<typeof ErrorDetailSchema>

export const StandardErrorSchema = Schema.Struct({
  category: Schema.String.annotate({
    description: 'A string that categorizes the type of error.',
    jsonSchemaExamples: [null],
  }),
  context: Schema.Record(
    Schema.String,
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      jsonSchemaExamples: [null],
    }),
  ).annotate({
    description:
      'An object containing additional context about the error condition, with keys as context names and values as arrays of strings.',
    jsonSchemaExamples: [null],
  }),
  errors: Schema.Array(ErrorDetailSchema).annotate({
    description: 'An array of ErrorDetail objects providing further information about the error.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the unique identifier of the error.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An object mapping link names to associated URIs that contain documentation about the error or recommended remediation steps.',
    jsonSchemaExamples: [null],
  }),
  message: Schema.String.annotate({
    description: 'A string containing a human-readable message describing the error.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.String.annotate({
    description: 'A string indicating the status of the error.',
    jsonSchemaExamples: [null],
  }),
  subCategory: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'An object providing more specific categorization of the error.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ description: 'Ye olde error', jsonSchemaExamples: [null] })

export type StandardError = Schema.Schema.Type<typeof StandardErrorSchema>

export const PublicStatusSchema = Schema.Struct({
  businessUnitId: Schema.optionalKey(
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
        description: 'The ID of the business unit associated with the subscription.',
        jsonSchemaExamples: [null],
      }),
  ),
  channel: Schema.Literal('EMAIL').annotate({
    description: "The type of communication channel, with 'EMAIL' as the only supported option.",
    jsonSchemaExamples: [null],
  }),
  legalBasis: Schema.optionalKey(
    Schema.Literals([
      'CONSENT_WITH_NOTICE',
      'LEGITIMATE_INTEREST_CLIENT',
      'LEGITIMATE_INTEREST_OTHER',
      'LEGITIMATE_INTEREST_PQL',
      'NON_GDPR',
      'PERFORMANCE_OF_CONTRACT',
      'PROCESS_AND_STORE',
    ]).annotate({
      description:
        "The legal basis for communication, with options including 'LEGITIMATE_INTEREST_PQL', 'LEGITIMATE_INTEREST_CLIENT', 'PERFORMANCE_OF_CONTRACT', 'CONSENT_WITH_NOTICE', 'NON_GDPR', 'PROCESS_AND_STORE', and 'LEGITIMATE_INTEREST_OTHER'.",
      jsonSchemaExamples: [null],
    }),
  ),
  legalBasisExplanation: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An explanation for the legal basis used for communication.',
      jsonSchemaExamples: [null],
    }),
  ),
  setStatusSuccessReason: Schema.optionalKey(
    Schema.Literals([
      'NO_STATUS_CHANGE',
      'REQUESTED_CHANGE_OCCURRED',
      'RESUBSCRIBE_OCCURRED',
      'UNSUBSCRIBE_FROM_ALL_OCCURRED',
    ]).annotate({
      description:
        "The reason for the successful change in subscription status, such as 'RESUBSCRIBE_OCCURRED' or 'NO_STATUS_CHANGE'.",
      jsonSchemaExamples: [null],
    }),
  ),
  source: Schema.String.annotate({
    description: 'The origin or method through which the subscription status was set.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.Literals(['NOT_SPECIFIED', 'SUBSCRIBED', 'UNSUBSCRIBED']).annotate({
    description:
      "The current subscription status of the contact, which can be 'SUBSCRIBED', 'UNSUBSCRIBED', or 'NOT_SPECIFIED'.",
    jsonSchemaExamples: [null],
  }),
  subscriberIdString: Schema.String.annotate({
    description: "The contact's email address.",
    jsonSchemaExamples: [null],
  }),
  subscriptionId: Schema.Union([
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
      description: 'The unique identifier of the subscription.',
      jsonSchemaExamples: [null],
    }),
  subscriptionName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the subscription.',
      jsonSchemaExamples: [null],
    }),
  ),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the subscription status was last updated.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicStatus = Schema.Schema.Type<typeof PublicStatusSchema>

export const ActionResponseWithResultsPublicStatusSchema = Schema.Struct({
  completedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the operation was completed.',
    jsonSchemaExamples: [null],
  }),
  errors: Schema.optionalKey(
    Schema.Array(StandardErrorSchema).annotate({
      description: 'A list of errors that occurred during the operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description: 'Contains URLs related to the response, such as documentation or resources.',
      jsonSchemaExamples: [null],
    }),
  ),
  numErrors: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of errors that occurred during the operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  requestedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the request was made.',
      jsonSchemaExamples: [null],
    }),
  ),
  results: Schema.Array(PublicStatusSchema).annotate({
    description: 'An array of results from the operation.',
    jsonSchemaExamples: [null],
  }),
  startedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the operation started.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
    description:
      'Indicates the current status of the operation, with possible values: PENDING, PROCESSING, CANCELED, COMPLETE.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ActionResponseWithResultsPublicStatus = Schema.Schema.Type<
  typeof ActionResponseWithResultsPublicStatusSchema
>

export const PublicWideStatusSchema = Schema.Struct({
  businessUnitId: Schema.optionalKey(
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
        description: 'The ID of the business unit associated with the status.',
        jsonSchemaExamples: [null],
      }),
  ),
  channel: Schema.Literal('EMAIL').annotate({
    description: "The type of communication channel, with 'EMAIL' as the only supported option.",
    jsonSchemaExamples: [null],
  }),
  status: Schema.Literals(['NOT_SPECIFIED', 'SUBSCRIBED', 'UNSUBSCRIBED']).annotate({
    description:
      "The subscription status of the contact, which can be 'SUBSCRIBED', 'UNSUBSCRIBED', or 'NOT_SPECIFIED'.",
    jsonSchemaExamples: [null],
  }),
  subscriberIdString: Schema.String.annotate({
    description: 'The email address of the contact.',
    jsonSchemaExamples: [null],
  }),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the status was recorded.',
    jsonSchemaExamples: [null],
  }),
  wideStatusType: Schema.Literals(['BUSINESS_UNIT_WIDE', 'PORTAL_WIDE']).annotate({
    description: "The type of wide status, which can be 'PORTAL_WIDE' or 'BUSINESS_UNIT_WIDE'.",
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicWideStatus = Schema.Schema.Type<typeof PublicWideStatusSchema>

export const ActionResponseWithResultsPublicWideStatusSchema = Schema.Struct({
  completedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the operation was completed.',
    jsonSchemaExamples: [null],
  }),
  errors: Schema.optionalKey(
    Schema.Array(StandardErrorSchema).annotate({
      description:
        'An array of error objects detailing any issues encountered during the operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'An object containing related links, where each key is a link name and each value is a URL.',
      jsonSchemaExamples: [null],
    }),
  ),
  numErrors: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of errors encountered during the operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  requestedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the request was made.',
      jsonSchemaExamples: [null],
    }),
  ),
  results: Schema.Array(PublicWideStatusSchema).annotate({
    description: 'An array containing the results of the operation.',
    jsonSchemaExamples: [null],
  }),
  startedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the operation started.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
    description:
      'The current status of the operation, which can be PENDING, PROCESSING, CANCELED, or COMPLETE.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ActionResponseWithResultsPublicWideStatus = Schema.Schema.Type<
  typeof ActionResponseWithResultsPublicWideStatusSchema
>

export const PublicSubscriptionTranslationSchema = Schema.Struct({
  createdAt: Schema.Union([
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
      description: 'The timestamp indicating when the subscription translation was created.',
      jsonSchemaExamples: [null],
    }),
  description: Schema.String.annotate({
    description: 'A text description of the subscription translation.',
    jsonSchemaExamples: [null],
  }),
  languageCode: Schema.String.annotate({
    description: 'The code representing the language of the subscription translation.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.String.annotate({
    description: 'The name of the subscription translation.',
    jsonSchemaExamples: [null],
  }),
  subscriptionId: Schema.Union([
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
      description: 'The unique identifier for the subscription associated with the translation.',
      jsonSchemaExamples: [null],
    }),
  updatedAt: Schema.Union([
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
      description: 'The timestamp indicating when the subscription translation was last updated.',
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicSubscriptionTranslation = Schema.Schema.Type<
  typeof PublicSubscriptionTranslationSchema
>

export const SubscriptionDefinitionSchema = Schema.Struct({
  businessUnitId: Schema.optionalKey(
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
        description: 'The ID of the business unit associated with the subscription.',
        jsonSchemaExamples: [null],
      }),
  ),
  communicationMethod: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The method of communication for the subscription.',
      jsonSchemaExamples: [null],
    }),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the subscription was created.',
    jsonSchemaExamples: [null],
  }),
  description: Schema.String.annotate({
    description: 'A description of the subscription.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.String.annotate({
    description: 'The unique identifier for the subscription.',
    jsonSchemaExamples: [null],
  }),
  isActive: Schema.Boolean.annotate({
    description: 'Indicates whether the subscription is active.',
    jsonSchemaExamples: [null],
  }),
  isDefault: Schema.Boolean.annotate({
    description: 'Indicates whether the subscription is the default option.',
    jsonSchemaExamples: [null],
  }),
  isInternal: Schema.Boolean.annotate({
    description: 'Indicates whether the subscription is internal.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.String.annotate({
    description: 'The name of the subscription.',
    jsonSchemaExamples: [null],
  }),
  purpose: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The purpose of the subscription.',
      jsonSchemaExamples: [null],
    }),
  ),
  subscriptionTranslations: Schema.optionalKey(
    Schema.Array(PublicSubscriptionTranslationSchema).annotate({
      description: 'A list of translations associated with the subscription.',
      jsonSchemaExamples: [null],
    }),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the subscription was last updated.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type SubscriptionDefinition = Schema.Schema.Type<typeof SubscriptionDefinitionSchema>

export const ActionResponseWithResultsSubscriptionDefinitionSchema = Schema.Struct({
  completedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the operation was completed.',
    jsonSchemaExamples: [null],
  }),
  errors: Schema.optionalKey(
    Schema.Array(StandardErrorSchema).annotate({
      description: 'An array of errors that occurred during the operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description: 'A collection of related links associated with the operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  numErrors: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of errors encountered during the operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  requestedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the operation was requested.',
      jsonSchemaExamples: [null],
    }),
  ),
  results: Schema.Array(SubscriptionDefinitionSchema).annotate({
    description: 'An array containing the results of the operation.',
    jsonSchemaExamples: [null],
  }),
  startedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the operation started.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
    description:
      'The current status of the operation, which can be PENDING, PROCESSING, CANCELED, or COMPLETE.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ActionResponseWithResultsSubscriptionDefinition = Schema.Schema.Type<
  typeof ActionResponseWithResultsSubscriptionDefinitionSchema
>

export const PublicStatusRequestSchema = Schema.Struct({
  channel: Schema.Literal('EMAIL').annotate({
    description: 'The type of communication channel. Currently, only `EMAIL` is supported.',
    jsonSchemaExamples: [null],
  }),
  legalBasis: Schema.optionalKey(
    Schema.Literals([
      'CONSENT_WITH_NOTICE',
      'LEGITIMATE_INTEREST_CLIENT',
      'LEGITIMATE_INTEREST_OTHER',
      'LEGITIMATE_INTEREST_PQL',
      'NON_GDPR',
      'PERFORMANCE_OF_CONTRACT',
      'PROCESS_AND_STORE',
    ]).annotate({ description: 'The legal basis for communication.', jsonSchemaExamples: [null] }),
  ),
  legalBasisExplanation: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The explanation for the legal basis.',
      jsonSchemaExamples: [null],
    }),
  ),
  statusState: Schema.Literals(['NOT_SPECIFIED', 'SUBSCRIBED', 'UNSUBSCRIBED']).annotate({
    description: "The status of the contact's subscription.",
    jsonSchemaExamples: [null],
  }),
  subscriberIdString: Schema.String.annotate({
    description: "The contact's email address.",
    jsonSchemaExamples: [null],
  }),
  subscriptionId: Schema.Union([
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
    .annotate({ description: 'The ID of the subscription to update.', jsonSchemaExamples: [null] }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicStatusRequest = Schema.Schema.Type<typeof PublicStatusRequestSchema>

export const BatchInputPublicStatusRequestSchema = Schema.Struct({
  inputs: Schema.Array(PublicStatusRequestSchema).annotate({
    description:
      'An array of PublicStatusRequest objects, each representing a subscription status update request. This property is required.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchInputPublicStatusRequest = Schema.Schema.Type<
  typeof BatchInputPublicStatusRequestSchema
>

export const BatchInputStringSchema = Schema.Struct({
  inputs: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description: 'A list of strings representing the inputs for batch operations.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchInputString = Schema.Schema.Type<typeof BatchInputStringSchema>

export const PublicBulkOptOutFromAllResponseSchema = Schema.Struct({
  statuses: Schema.optionalKey(
    Schema.Array(PublicStatusSchema).annotate({
      description: 'An array of subscription status objects for the contact.',
      jsonSchemaExamples: [null],
    }),
  ),
  subscriberIdString: Schema.String.annotate({
    description: 'The email address of the contact.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicBulkOptOutFromAllResponse = Schema.Schema.Type<
  typeof PublicBulkOptOutFromAllResponseSchema
>

export const BatchResponsePublicBulkOptOutFromAllResponseSchema = Schema.Struct({
  completedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the bulk opt-out operation was completed.',
    jsonSchemaExamples: [null],
  }),
  errors: Schema.optionalKey(
    Schema.Array(StandardErrorSchema).annotate({
      description:
        'An array of error objects detailing any issues encountered during the bulk opt-out operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description: 'A collection of URLs linking to related resources or documentation.',
      jsonSchemaExamples: [null],
    }),
  ),
  numErrors: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of errors encountered during the bulk opt-out operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  requestedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the bulk opt-out request was made.',
      jsonSchemaExamples: [null],
    }),
  ),
  results: Schema.Array(PublicBulkOptOutFromAllResponseSchema).annotate({
    description:
      'An array containing the results of the bulk opt-out from all communications operation.',
    jsonSchemaExamples: [null],
  }),
  startedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the bulk opt-out operation began.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
    description:
      'The current status of the bulk opt-out operation, which can be PENDING, PROCESSING, CANCELED, or COMPLETE.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchResponsePublicBulkOptOutFromAllResponse = Schema.Schema.Type<
  typeof BatchResponsePublicBulkOptOutFromAllResponseSchema
>

export const BatchResponsePublicStatusSchema = Schema.Struct({
  completedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the batch operation was completed.',
    jsonSchemaExamples: [null],
  }),
  errors: Schema.optionalKey(
    Schema.Array(StandardErrorSchema).annotate({
      description: 'An array of error objects detailing any issues encountered.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description: 'URLs linking to related resources or documentation.',
      jsonSchemaExamples: [null],
    }),
  ),
  numErrors: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of errors encountered during the batch operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  requestedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the request was made.',
      jsonSchemaExamples: [null],
    }),
  ),
  results: Schema.Array(PublicStatusSchema).annotate({
    description: 'An array containing the results of the batch operation.',
    jsonSchemaExamples: [null],
  }),
  startedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the batch operation started.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
    description:
      'The current status of the batch operation, which can be PENDING, PROCESSING, CANCELED, or COMPLETE.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchResponsePublicStatus = Schema.Schema.Type<typeof BatchResponsePublicStatusSchema>

export const PublicStatusBulkResponseSchema = Schema.Struct({
  statuses: Schema.Array(PublicStatusSchema).annotate({
    description: 'An array of subscription status objects for the contact.',
    jsonSchemaExamples: [null],
  }),
  subscriberIdString: Schema.String.annotate({
    description: 'The email address of the contact.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicStatusBulkResponse = Schema.Schema.Type<typeof PublicStatusBulkResponseSchema>

export const BatchResponsePublicStatusBulkResponseSchema = Schema.Struct({
  completedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the batch process was completed.',
    jsonSchemaExamples: [null],
  }),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description: 'A collection of related links associated with the batch response.',
      jsonSchemaExamples: [null],
    }),
  ),
  requestedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the batch request was made.',
      jsonSchemaExamples: [null],
    }),
  ),
  results: Schema.Array(PublicStatusBulkResponseSchema).annotate({
    description:
      'The array of results from the batch process, each containing subscription status information.',
    jsonSchemaExamples: [null],
  }),
  startedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the batch process began.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
    description:
      'The current status of the batch process, with possible values: PENDING, PROCESSING, CANCELED, COMPLETE.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchResponsePublicStatusBulkResponse = Schema.Schema.Type<
  typeof BatchResponsePublicStatusBulkResponseSchema
>

export const BatchResponsePublicStatusBulkResponseWithErrorsSchema = Schema.Struct({
  completedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the operation was completed.',
    jsonSchemaExamples: [null],
  }),
  errors: Schema.optionalKey(
    Schema.Array(StandardErrorSchema).annotate({
      description:
        'An array of error objects detailing any issues encountered during the operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'An object containing related links, where each key is a link name and each value is a URL.',
      jsonSchemaExamples: [null],
    }),
  ),
  numErrors: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of errors encountered during the operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  requestedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the request was made.',
      jsonSchemaExamples: [null],
    }),
  ),
  results: Schema.Array(PublicStatusBulkResponseSchema).annotate({
    description: 'An array containing the results of the operation.',
    jsonSchemaExamples: [null],
  }),
  startedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the operation started.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
    description:
      'The current status of the operation, which can be PENDING, PROCESSING, CANCELED, or COMPLETE.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchResponsePublicStatusBulkResponseWithErrors = Schema.Schema.Type<
  typeof BatchResponsePublicStatusBulkResponseWithErrorsSchema
>

export const PublicWideStatusBulkResponseSchema = Schema.Struct({
  subscriberIdString: Schema.String.annotate({
    description: "The contact's email address.",
    jsonSchemaExamples: [null],
  }),
  wideStatuses: Schema.Array(PublicWideStatusSchema).annotate({
    description: 'An array containing the wide status results for the operation.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicWideStatusBulkResponse = Schema.Schema.Type<
  typeof PublicWideStatusBulkResponseSchema
>

export const BatchResponsePublicWideStatusBulkResponseSchema = Schema.Struct({
  completedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the batch process was completed.',
    jsonSchemaExamples: [null],
  }),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description: 'A collection of related links associated with the batch response.',
      jsonSchemaExamples: [null],
    }),
  ),
  requestedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the batch request was made.',
      jsonSchemaExamples: [null],
    }),
  ),
  results: Schema.Array(PublicWideStatusBulkResponseSchema).annotate({
    description:
      'The array of results from the batch process, each containing subscription status information.',
    jsonSchemaExamples: [null],
  }),
  startedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the batch process began.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
    description:
      'The current status of the batch process, with possible values: PENDING, PROCESSING, CANCELED, COMPLETE.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchResponsePublicWideStatusBulkResponse = Schema.Schema.Type<
  typeof BatchResponsePublicWideStatusBulkResponseSchema
>

export const BatchResponsePublicWideStatusBulkResponseWithErrorsSchema = Schema.Struct({
  completedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the operation was completed.',
    jsonSchemaExamples: [null],
  }),
  errors: Schema.optionalKey(
    Schema.Array(StandardErrorSchema).annotate({
      description:
        'An array of error objects detailing any issues encountered during the operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'An object containing related links, where each key is a link name and each value is a URL.',
      jsonSchemaExamples: [null],
    }),
  ),
  numErrors: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of errors encountered during the operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  requestedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the operation was requested.',
      jsonSchemaExamples: [null],
    }),
  ),
  results: Schema.Array(PublicWideStatusBulkResponseSchema).annotate({
    description: 'An array containing the results of the operation.',
    jsonSchemaExamples: [null],
  }),
  startedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the operation started.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
    description:
      'The current status of the operation, which can be PENDING, PROCESSING, CANCELED, or COMPLETE.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchResponsePublicWideStatusBulkResponseWithErrors = Schema.Schema.Type<
  typeof BatchResponsePublicWideStatusBulkResponseWithErrorsSchema
>

export const ErrorSchema = Schema.Struct({
  category: Schema.String.annotate({
    description: 'The error category',
    jsonSchemaExamples: [null],
  }),
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
        jsonSchemaExamples: [null],
      }),
    ).annotate({
      description: 'Context about the error condition',
      jsonSchemaExamples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
    }),
  ),
  correlationId: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'A unique identifier for the request. Include this value with any error reports or support tickets',
    jsonSchemaExamples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
  }),
  errors: Schema.optionalKey(
    Schema.Array(ErrorDetailSchema).annotate({
      description: 'further information about the error',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate',
    jsonSchemaExamples: ['An error occurred'],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A specific category that contains more specific detail about the error',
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

export const PartialPublicStatusRequestSchema = Schema.Struct({
  channel: Schema.Literal('EMAIL').annotate({
    description: "The type of communication channel, with 'EMAIL' as the only supported option.",
    jsonSchemaExamples: [null],
  }),
  legalBasis: Schema.optionalKey(
    Schema.Literals([
      'CONSENT_WITH_NOTICE',
      'LEGITIMATE_INTEREST_CLIENT',
      'LEGITIMATE_INTEREST_OTHER',
      'LEGITIMATE_INTEREST_PQL',
      'NON_GDPR',
      'PERFORMANCE_OF_CONTRACT',
      'PROCESS_AND_STORE',
    ]).annotate({
      description:
        "The legal basis for communication, with options including 'LEGITIMATE_INTEREST_PQL', 'LEGITIMATE_INTEREST_CLIENT', 'PERFORMANCE_OF_CONTRACT', 'CONSENT_WITH_NOTICE', 'NON_GDPR', 'PROCESS_AND_STORE', and 'LEGITIMATE_INTEREST_OTHER'.",
      jsonSchemaExamples: [null],
    }),
  ),
  legalBasisExplanation: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An explanation for the legal basis used for communication.',
      jsonSchemaExamples: [null],
    }),
  ),
  statusState: Schema.Literals(['NOT_SPECIFIED', 'SUBSCRIBED', 'UNSUBSCRIBED']).annotate({
    description:
      "The current subscription status of the contact, which can be 'SUBSCRIBED', 'UNSUBSCRIBED', or 'NOT_SPECIFIED'.",
    jsonSchemaExamples: [null],
  }),
  subscriptionId: Schema.Union([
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
      description: 'The unique identifier of the subscription to be updated.',
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type PartialPublicStatusRequest = Schema.Schema.Type<typeof PartialPublicStatusRequestSchema>

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: {
        'communication_preferences.read': '',
        'communication_preferences.read_write': '',
        'communication_preferences.statuses.batch.read': '',
        'communication_preferences.statuses.batch.write': '',
        'communication_preferences.write': '',
      },
    },
  },
  'x-hubspot-app-availability': {
    'communication_preferences.read': { portal: ['public', 'private'], developer: false },
    'communication_preferences.read_write': { portal: ['public', 'private'], developer: false },
    'communication_preferences.statuses.batch.read': {
      portal: ['public', 'private'],
      developer: false,
    },
    'communication_preferences.statuses.batch.write': {
      portal: ['public', 'private'],
      developer: false,
    },
    'communication_preferences.write': { portal: ['public', 'private'], developer: false },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const getCommunicationPreferences202609DefinitionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      businessUnitId: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
      includeTranslations: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(ActionResponseWithResultsSubscriptionDefinitionSchema),
})

export const postCommunicationPreferences202609StatusesBatchReadHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel: Schema.Literal('EMAIL').annotate({ jsonSchemaExamples: [null] }),
      businessUnitId: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(BatchInputStringSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      BatchResponsePublicStatusBulkResponseSchema,
      BatchResponsePublicStatusBulkResponseWithErrorsSchema,
    ]),
  ),
})

export const postCommunicationPreferences202609StatusesBatchUnsubscribeAllHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel: Schema.Literal('EMAIL').annotate({ jsonSchemaExamples: [null] }),
      businessUnitId: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
      verbose: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(BatchInputStringSchema),
  response: Schema.toStandardSchemaV1(BatchResponsePublicBulkOptOutFromAllResponseSchema),
})

export const postCommunicationPreferences202609StatusesBatchUnsubscribeAllReadHandler =
  defineHandler({
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        channel: Schema.Literal('EMAIL').annotate({ jsonSchemaExamples: [null] }),
        businessUnitId: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ jsonSchemaExamples: [null] }),
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(BatchInputStringSchema),
    response: Schema.toStandardSchemaV1(
      Schema.Union([
        BatchResponsePublicWideStatusBulkResponseSchema,
        BatchResponsePublicWideStatusBulkResponseWithErrorsSchema,
      ]),
    ),
  })

export const postCommunicationPreferences202609StatusesBatchWriteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchInputPublicStatusRequestSchema),
  response: Schema.toStandardSchemaV1(BatchResponsePublicStatusSchema),
})

export const getCommunicationPreferences202609StatusesSubscriberIdStringHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ subscriberIdString: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel: Schema.Literal('EMAIL').annotate({ jsonSchemaExamples: [null] }),
      businessUnitId: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ActionResponseWithResultsPublicStatusSchema),
})

export const postCommunicationPreferences202609StatusesSubscriberIdStringHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ subscriberIdString: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  json: Schema.toStandardSchemaV1(PartialPublicStatusRequestSchema),
  response: Schema.toStandardSchemaV1(ActionResponseWithResultsPublicStatusSchema),
})

export const getCommunicationPreferences202609StatusesSubscriberIdStringUnsubscribeAllHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ subscriberIdString: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        channel: Schema.Literal('EMAIL').annotate({ jsonSchemaExamples: [null] }),
        businessUnitId: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ jsonSchemaExamples: [null] }),
        ),
        verbose: Schema.String.check(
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
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
          .annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
    response: Schema.toStandardSchemaV1(ActionResponseWithResultsPublicWideStatusSchema),
  })

export const postCommunicationPreferences202609StatusesSubscriberIdStringUnsubscribeAllHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ subscriberIdString: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        channel: Schema.Literal('EMAIL').annotate({ jsonSchemaExamples: [null] }),
        businessUnitId: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ jsonSchemaExamples: [null] }),
        ),
        verbose: Schema.String.check(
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
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
          .annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
    response: Schema.toStandardSchemaV1(ActionResponseWithResultsPublicStatusSchema),
  })
