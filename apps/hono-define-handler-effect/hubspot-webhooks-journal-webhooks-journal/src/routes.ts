import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ActionOverrideRequestSchema = Schema.Struct({
  associatedObjectTypeIds: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'An array of strings representing the IDs of the associated object types involved in the action.',
      jsonSchemaExamples: [null],
    }),
  ),
  listIds: Schema.optionalKey(
    Schema.Array(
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
        .annotate({ jsonSchemaExamples: [null] }),
    ).annotate({
      description:
        'An array of integers (int64 format) representing the IDs of the lists involved in the action.',
      jsonSchemaExamples: [null],
    }),
  ),
  objectIds: Schema.optionalKey(
    Schema.Array(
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
        .annotate({ jsonSchemaExamples: [null] }),
    ).annotate({
      description:
        'An array of integers (int64 format) representing the IDs of the objects involved in the action.',
      jsonSchemaExamples: [null],
    }),
  ),
  properties: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'An array of strings representing the properties to be overridden or specified for the action.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type ActionOverrideRequest = Schema.Schema.Type<typeof ActionOverrideRequestSchema>

export const AppLifecycleEventSubscriptionUpsertRequestSchema = Schema.Struct({
  eventTypeId: Schema.String.annotate({
    description:
      'A string representing the unique identifier for the event type that the subscription is related to.',
    jsonSchemaExamples: [null],
  }),
  properties: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description:
      'An array of strings specifying the properties associated with the event type that should be included in the subscription.',
    jsonSchemaExamples: [null],
  }),
  subscriptionType: Schema.Literal('APP_LIFECYCLE_EVENT')
    .pipe(Schema.withDecodingDefault(Effect.succeed('APP_LIFECYCLE_EVENT')))
    .annotate({
      description:
        "A string indicating the type of subscription, which is 'APP_LIFECYCLE_EVENT' by default.",
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type AppLifecycleEventSubscriptionUpsertRequest = Schema.Schema.Type<
  typeof AppLifecycleEventSubscriptionUpsertRequestSchema
>

export const AssociationSubscriptionUpsertRequestSchema = Schema.Struct({
  actions: Schema.Array(
    Schema.Literals([
      'CREATE',
      'UPDATE',
      'DELETE',
      'MERGE',
      'RESTORE',
      'MERGE_REVERT',
      'ASSOCIATION_ADDED',
      'ASSOCIATION_REMOVED',
      'SNAPSHOT',
      'APP_INSTALL',
      'APP_UNINSTALL',
      'ADDED_TO_LIST',
      'REMOVED_FROM_LIST',
      'GDPR_DELETE',
    ]).annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description: 'The actions to track: `ASSOCIATION_ADDED` or `ASSOCIATION_REMOVED`.',
    jsonSchemaExamples: [null],
  }),
  associatedObjectTypeIds: Schema.Array(
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An array of strings representing the type identifiers of the associated objects in the subscription.',
    jsonSchemaExamples: [null],
  }),
  objectIds: Schema.Array(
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
      .annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'The IDs of specific objects to track. Use an empty array to track all objects of this type.',
    jsonSchemaExamples: [null],
  }),
  objectTypeId: Schema.String.annotate({
    description:
      'A string representing the type identifier of the object involved in the subscription.',
    jsonSchemaExamples: [null],
  }),
  portalId: Schema.Union([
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
      description: 'An integer representing the unique identifier of the HubSpot portal.',
      jsonSchemaExamples: [null],
    }),
  subscriptionType: Schema.Literal('ASSOCIATION')
    .pipe(Schema.withDecodingDefault(Effect.succeed('ASSOCIATION')))
    .annotate({
      description:
        "A string indicating the type of subscription, which is 'ASSOCIATION' for this component.",
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type AssociationSubscriptionUpsertRequest = Schema.Schema.Type<
  typeof AssociationSubscriptionUpsertRequestSchema
>

export const BatchInputStringSchema = Schema.Struct({
  inputs: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description:
      "The offsets (UUIDs) of the journal entries to fetch, up to 100 per request. Use the `currentOffset` values returned by other journal endpoints. If any value is not a valid UUID, the whole request is rejected with a `400`. Offsets that can't be fetched, including ones with no matching entry for your app (or for `installPortalId` when it is set), don't fail the request: each one appears in `errors` with the offset in `context.offset`, and `numErrors` counts them. An empty list returns an empty result.",
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchInputString = Schema.Schema.Type<typeof BatchInputStringSchema>

export const JournalFetchResponseSchema = Schema.Struct({
  currentOffset: Schema.String.check(Schema.isUUID()).annotate({
    description: 'A UUID string indicating the current offset for pagination purposes.',
    jsonSchemaExamples: [null],
  }),
  expiresAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the URL will expire, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  url: Schema.String.annotate({
    description:
      "A temporary, pre-signed URL for downloading this entry's JSON file. Request it without an `Authorization` header.",
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type JournalFetchResponse = Schema.Schema.Type<typeof JournalFetchResponseSchema>

export const BatchResponseJournalFetchResponseSchema = Schema.Struct({
  completedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'A map of link names to associated URIs, providing additional resources or information related to the batch operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  requestedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the batch operation was requested, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  results: Schema.Array(JournalFetchResponseSchema).annotate({
    description:
      'An array of results from the batch operation, each represented by a JournalFetchResponse object.',
    jsonSchemaExamples: [null],
  }),
  startedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the batch operation started, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
    description:
      "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchResponseJournalFetchResponse = Schema.Schema.Type<
  typeof BatchResponseJournalFetchResponseSchema
>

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
    description: 'A string indicating the category of the error.',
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
    description:
      'An array of ErrorDetail objects that provide further information about the error.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string that uniquely identifies this error instance.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An object mapping link names to associated URIs that provide documentation or remediation steps related to the error.',
    jsonSchemaExamples: [null],
  }),
  message: Schema.String.annotate({
    description: 'A string containing a human-readable message describing the error.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.String.annotate({
    description: 'A string representing the status of the error.',
    jsonSchemaExamples: [null],
  }),
  subCategory: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'An object providing more specific details about the error category.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ description: 'Ye olde error', jsonSchemaExamples: [null] })

export type StandardError = Schema.Schema.Type<typeof StandardErrorSchema>

export const BatchResponseJournalFetchResponseWithErrorsSchema = Schema.Struct({
  completedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  errors: Schema.optionalKey(
    Schema.Array(StandardErrorSchema).annotate({
      description:
        'An array of standard errors, detailing any issues encountered during the batch operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'A map of link names to associated URIs, providing additional resources or documentation related to the batch operation.',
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
      description: 'The date and time when the batch operation was requested, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  results: Schema.Array(JournalFetchResponseSchema).annotate({
    description:
      'An array of journal fetch responses, each representing a successful fetch attempt.',
    jsonSchemaExamples: [null],
  }),
  startedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the batch operation started, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
    description:
      "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchResponseJournalFetchResponseWithErrors = Schema.Schema.Type<
  typeof BatchResponseJournalFetchResponseWithErrorsSchema
>

export const SubscriptionResponseSchema = Schema.Struct({
  actionOverrides: Schema.optionalKey(
    Schema.Record(Schema.String, ActionOverrideRequestSchema).annotate({
      description:
        'An object containing overrides for actions, where each key is an action and the value is an ActionOverrideRequest object.',
      jsonSchemaExamples: [null],
    }),
  ),
  actions: Schema.Array(
    Schema.Literals([
      'CREATE',
      'UPDATE',
      'DELETE',
      'MERGE',
      'RESTORE',
      'MERGE_REVERT',
      'ASSOCIATION_ADDED',
      'ASSOCIATION_REMOVED',
      'SNAPSHOT',
      'APP_INSTALL',
      'APP_UNINSTALL',
      'ADDED_TO_LIST',
      'REMOVED_FROM_LIST',
      'GDPR_DELETE',
    ]).annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      "An array of actions associated with the subscription. Valid actions include 'CREATE', 'UPDATE', 'DELETE', 'MERGE', 'RESTORE', 'ASSOCIATION_ADDED', 'ASSOCIATION_REMOVED', 'SNAPSHOT', 'APP_INSTALL', 'APP_UNINSTALL', 'ADDED_TO_LIST', 'REMOVED_FROM_LIST', and 'GDPR_DELETE'.",
    jsonSchemaExamples: [null],
  }),
  appId: Schema.Union([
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
        'The unique identifier for the app associated with the subscription, represented as an integer.',
      jsonSchemaExamples: [null],
    }),
  associatedObjectTypeIds: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description: 'An array of strings representing the IDs of associated object types.',
      jsonSchemaExamples: [null],
    }),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the subscription was created, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  createdBy: Schema.optionalKey(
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
          'The unique identifier of the user who created the subscription, represented as an integer.',
        jsonSchemaExamples: [null],
      }),
  ),
  deletedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time when the subscription was deleted, in ISO 8601 format, if applicable.',
      jsonSchemaExamples: [null],
    }),
  ),
  id: Schema.Union([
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
      description: 'The unique identifier for the subscription, represented as an integer.',
      jsonSchemaExamples: [null],
    }),
  listIds: Schema.optionalKey(
    Schema.Array(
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
        .annotate({ jsonSchemaExamples: [null] }),
    ).annotate({
      description:
        'An array of integers representing the IDs of lists associated with the subscription.',
      jsonSchemaExamples: [null],
    }),
  ),
  objectIds: Schema.optionalKey(
    Schema.Array(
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
        .annotate({ jsonSchemaExamples: [null] }),
    ).annotate({
      description:
        'An array of integers representing the IDs of objects associated with the subscription.',
      jsonSchemaExamples: [null],
    }),
  ),
  objectTypeId: Schema.String.annotate({
    description:
      'The identifier for the type of object associated with the subscription, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  portalId: Schema.optionalKey(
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
          'The unique identifier for the portal associated with the subscription, represented as an integer.',
        jsonSchemaExamples: [null],
      }),
  ),
  properties: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'An array of strings representing the properties associated with the subscription.',
      jsonSchemaExamples: [null],
    }),
  ),
  subscriptionType: Schema.Literals([
    'APP_LIFECYCLE_EVENT',
    'ASSOCIATION',
    'EVENT',
    'GDPR_PRIVACY_DELETION',
    'LIST_MEMBERSHIP',
    'OBJECT',
  ]).annotate({
    description:
      "The type of subscription, indicating the nature of events it pertains to. Valid values include 'OBJECT', 'ASSOCIATION', 'EVENT', 'APP_LIFECYCLE_EVENT', 'LIST_MEMBERSHIP', and 'GDPR_PRIVACY_DELETION'.",
    jsonSchemaExamples: [null],
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the subscription was last updated, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type SubscriptionResponse = Schema.Schema.Type<typeof SubscriptionResponseSchema>

export const CollectionResponseSubscriptionResponseNoPagingSchema = Schema.Struct({
  results: Schema.Array(SubscriptionResponseSchema).annotate({
    description:
      'An array of subscription responses, where each item contains details about a specific subscription. Each item follows the SubscriptionResponse schema.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponseSubscriptionResponseNoPaging = Schema.Schema.Type<
  typeof CollectionResponseSubscriptionResponseNoPagingSchema
>

export const ConditionSchema = Schema.Struct({
  filterType: Schema.Literal('CRM_OBJECT_PROPERTY').annotate({
    description:
      "A string indicating the type of filter applied. Valid value is 'CRM_OBJECT_PROPERTY'.",
    jsonSchemaExamples: [null],
  }),
  operator: Schema.Literals([
    'CONTAINS',
    'ENDS_WITH',
    'EQ',
    'GT',
    'GTE',
    'IN',
    'IS_EMPTY',
    'IS_NOT_EMPTY',
    'LT',
    'LTE',
    'N_EQ',
    'NOT_IN',
    'STARTS_WITH',
  ]).annotate({
    description:
      "A string specifying the operation used for comparison. Valid values include 'EQ', 'N_EQ', 'LT', 'GT', 'LTE', 'GTE', 'CONTAINS', 'STARTS_WITH', 'ENDS_WITH', 'IN', 'NOT_IN', 'IS_EMPTY', and 'IS_NOT_EMPTY'.",
    jsonSchemaExamples: [null],
  }),
  property: Schema.String.annotate({
    description: 'A string representing the property name that the condition is evaluating.',
    jsonSchemaExamples: [null],
  }),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string representing the value to compare against the specified property using the defined operator.',
      jsonSchemaExamples: [null],
    }),
  ),
  values: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        "An array of strings containing multiple values for comparison when using operators like 'IN' or 'NOT_IN'.",
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type Condition = Schema.Schema.Type<typeof ConditionSchema>

export const CrmObjectSnapshotRequestSchema = Schema.Struct({
  objectId: Schema.Union([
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
      description: 'An integer representing the unique identifier of the CRM object.',
      jsonSchemaExamples: [null],
    }),
  objectTypeId: Schema.String.annotate({
    description: 'A string representing the type identifier of the CRM object.',
    jsonSchemaExamples: [null],
  }),
  portalId: Schema.Union([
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
      description: 'An integer representing the unique identifier of the HubSpot portal.',
      jsonSchemaExamples: [null],
    }),
  properties: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description:
      'An array of strings specifying the properties of the CRM object to include in the snapshot.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CrmObjectSnapshotRequest = Schema.Schema.Type<typeof CrmObjectSnapshotRequestSchema>

export const CrmObjectSnapshotBatchRequestSchema = Schema.Struct({
  snapshotRequests: Schema.Array(CrmObjectSnapshotRequestSchema).annotate({
    description:
      'An array of CrmObjectSnapshotRequest objects, each representing a request to create a snapshot for a specific CRM object. This property is required.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CrmObjectSnapshotBatchRequest = Schema.Schema.Type<
  typeof CrmObjectSnapshotBatchRequestSchema
>

export const CrmObjectSnapshotResponseSchema = Schema.Struct({
  objectId: Schema.Union([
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
        'An integer representing the unique identifier of the CRM object for which the snapshot was taken. It is in int64 format.',
      jsonSchemaExamples: [null],
    }),
  objectTypeId: Schema.String.annotate({
    description:
      'A string representing the type identifier of the CRM object involved in the snapshot.',
    jsonSchemaExamples: [null],
  }),
  portalId: Schema.Union([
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
        'An integer representing the unique identifier of the HubSpot portal associated with the CRM object snapshot. It is in int64 format.',
      jsonSchemaExamples: [null],
    }),
  snapshotStatusId: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'The ID for tracking this snapshot. Pass it to the status endpoint to check progress.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CrmObjectSnapshotResponse = Schema.Schema.Type<typeof CrmObjectSnapshotResponseSchema>

export const CrmObjectSnapshotBatchResponseSchema = Schema.Struct({
  snapshotResponses: Schema.Array(CrmObjectSnapshotResponseSchema).annotate({
    description:
      'An array of responses for each CRM object snapshot request. Each item in the array is a CrmObjectSnapshotResponse object, detailing the outcome of a single snapshot request.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CrmObjectSnapshotBatchResponse = Schema.Schema.Type<
  typeof CrmObjectSnapshotBatchResponseSchema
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

export const FilterSchema = Schema.Struct({
  conditions: Schema.Array(ConditionSchema).annotate({
    description:
      'The conditions that define the filter. An event matches the filter only if it matches every condition.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'Defines a single condition for searching CRM objects, specifying the property to filter on, the operator to use (such as equals, greater than, or contains), and the value(s) to compare against. ',
  jsonSchemaExamples: [null],
})

export type Filter = Schema.Schema.Type<typeof FilterSchema>

export const FilterCreateRequestSchema = Schema.Struct({
  filter: FilterSchema,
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
      description:
        'An integer representing the unique identifier of the subscription to which the filter will be applied. It is required and uses the int64 format.',
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type FilterCreateRequest = Schema.Schema.Type<typeof FilterCreateRequestSchema>

export const FilterCreateResponseSchema = Schema.Struct({
  filterId: Schema.Union([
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
        'The unique identifier for the created filter. It is an integer in int64 format.',
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type FilterCreateResponse = Schema.Schema.Type<typeof FilterCreateResponseSchema>

export const FilterResponseSchema = Schema.Struct({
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
      description: 'A Unix timestamp in milliseconds indicating when the filter was created.',
      jsonSchemaExamples: [null],
    }),
  filter: FilterSchema,
  id: Schema.Union([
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
      description: 'The unique identifier for the filter, represented as a 64-bit integer.',
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type FilterResponse = Schema.Schema.Type<typeof FilterResponseSchema>

export const GdprPrivacyDeletionSubscriptionUpsertRequestSchema = Schema.Struct({
  actions: Schema.Array(
    Schema.Literals([
      'CREATE',
      'UPDATE',
      'DELETE',
      'MERGE',
      'RESTORE',
      'MERGE_REVERT',
      'ASSOCIATION_ADDED',
      'ASSOCIATION_REMOVED',
      'SNAPSHOT',
      'APP_INSTALL',
      'APP_UNINSTALL',
      'ADDED_TO_LIST',
      'REMOVED_FROM_LIST',
      'GDPR_DELETE',
    ]).annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description: 'The actions to track. The only valid action is `GDPR_DELETE`.',
    jsonSchemaExamples: [null],
  }),
  objectTypeId: Schema.String.annotate({
    description:
      'A string representing the unique identifier for the object type associated with the subscription.',
    jsonSchemaExamples: [null],
  }),
  portalId: Schema.Union([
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
      description: 'The unique identifier for the HubSpot portal, represented as a 64-bit integer.',
      jsonSchemaExamples: [null],
    }),
  subscriptionType: Schema.Literal('GDPR_PRIVACY_DELETION')
    .pipe(Schema.withDecodingDefault(Effect.succeed('GDPR_PRIVACY_DELETION')))
    .annotate({
      description: "The type of subscription, which is fixed as 'GDPR_PRIVACY_DELETION'.",
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type GdprPrivacyDeletionSubscriptionUpsertRequest = Schema.Schema.Type<
  typeof GdprPrivacyDeletionSubscriptionUpsertRequestSchema
>

export const ListMembershipSubscriptionUpsertRequestSchema = Schema.Struct({
  actions: Schema.Array(
    Schema.Literals([
      'CREATE',
      'UPDATE',
      'DELETE',
      'MERGE',
      'RESTORE',
      'MERGE_REVERT',
      'ASSOCIATION_ADDED',
      'ASSOCIATION_REMOVED',
      'SNAPSHOT',
      'APP_INSTALL',
      'APP_UNINSTALL',
      'ADDED_TO_LIST',
      'REMOVED_FROM_LIST',
      'GDPR_DELETE',
    ]).annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description: 'The actions to track: `ADDED_TO_LIST` or `REMOVED_FROM_LIST`.',
    jsonSchemaExamples: [null],
  }),
  listIds: Schema.Array(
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
      .annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description: 'The IDs of the lists to track. Use an empty array to track all lists.',
    jsonSchemaExamples: [null],
  }),
  objectIds: Schema.Array(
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
      .annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description: 'The IDs of specific records to track. Use an empty array to track all records.',
    jsonSchemaExamples: [null],
  }),
  portalId: Schema.Union([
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
        'An integer representing the unique identifier of the portal in which the subscription is being managed.',
      jsonSchemaExamples: [null],
    }),
  subscriptionType: Schema.Literal('LIST_MEMBERSHIP')
    .pipe(Schema.withDecodingDefault(Effect.succeed('LIST_MEMBERSHIP')))
    .annotate({
      description:
        "A string indicating the type of subscription. The default and only valid value is 'LIST_MEMBERSHIP'.",
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type ListMembershipSubscriptionUpsertRequest = Schema.Schema.Type<
  typeof ListMembershipSubscriptionUpsertRequestSchema
>

export const ObjectSubscriptionUpsertRequestSchema = Schema.Struct({
  actions: Schema.Array(
    Schema.Literals([
      'CREATE',
      'UPDATE',
      'DELETE',
      'MERGE',
      'RESTORE',
      'MERGE_REVERT',
      'ASSOCIATION_ADDED',
      'ASSOCIATION_REMOVED',
      'SNAPSHOT',
      'APP_INSTALL',
      'APP_UNINSTALL',
      'ADDED_TO_LIST',
      'REMOVED_FROM_LIST',
      'GDPR_DELETE',
    ]).annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description: 'The actions to track: `CREATE`, `UPDATE`, `DELETE`, `MERGE`, or `RESTORE`.',
    jsonSchemaExamples: [null],
  }),
  objectIds: Schema.Array(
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
      .annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'The IDs of specific objects to track. Use an empty array to track all objects of this type.',
    jsonSchemaExamples: [null],
  }),
  objectTypeId: Schema.String.annotate({
    description:
      'A string representing the unique identifier of the object type for which the subscription is being created or updated.',
    jsonSchemaExamples: [null],
  }),
  portalId: Schema.Union([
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
      description: 'An integer representing the unique identifier of the HubSpot portal.',
      jsonSchemaExamples: [null],
    }),
  properties: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description:
      'The properties to track. When set, updates are only recorded if one of these properties changed. Use an empty array to track all properties.',
    jsonSchemaExamples: [null],
  }),
  subscriptionType: Schema.Literal('OBJECT')
    .pipe(Schema.withDecodingDefault(Effect.succeed('OBJECT')))
    .annotate({
      description:
        "A string indicating the type of subscription, which is always 'OBJECT' for this request.",
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type ObjectSubscriptionUpsertRequest = Schema.Schema.Type<
  typeof ObjectSubscriptionUpsertRequestSchema
>

export const SnapshotStatusResponseSchema = Schema.Struct({
  completedAt: Schema.optionalKey(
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
          'When the snapshot finished, in milliseconds since the Unix epoch. Absent until the snapshot finishes.',
        jsonSchemaExamples: [null],
      }),
  ),
  errorCode: Schema.optionalKey(
    Schema.Literals([
      'INTERNAL_ERROR',
      'PERMISSION_DENIED',
      'TIMEOUT',
      'VALIDATION_ERROR',
    ]).annotate({
      description:
        "An optional code indicating the error that occurred, if any. Possible values are 'TIMEOUT', 'VALIDATION_ERROR', 'INTERNAL_ERROR', and 'PERMISSION_DENIED'.",
      jsonSchemaExamples: [null],
    }),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'A unique identifier for the snapshot, represented as a UUID.',
    jsonSchemaExamples: [null],
  }),
  initiatedAt: Schema.Union([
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
      description: 'When the snapshot was requested, in milliseconds since the Unix epoch.',
      jsonSchemaExamples: [null],
    }),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A descriptive message providing additional information about the snapshot status or error.',
      jsonSchemaExamples: [null],
    }),
  ),
  status: Schema.Literals(['EXPIRED', 'FAILED', 'IN_PROGRESS', 'PENDING', 'SUCCESS']).annotate({
    description:
      'The current status of the snapshot: `PENDING`, `IN_PROGRESS`, `SUCCESS`, `FAILED`, or `EXPIRED`.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type SnapshotStatusResponse = Schema.Schema.Type<typeof SnapshotStatusResponseSchema>

export const SubscriptionUpsertRequestSchema = Schema.Union([
  ObjectSubscriptionUpsertRequestSchema,
  AssociationSubscriptionUpsertRequestSchema,
  AppLifecycleEventSubscriptionUpsertRequestSchema,
  ListMembershipSubscriptionUpsertRequestSchema,
  GdprPrivacyDeletionSubscriptionUpsertRequestSchema,
]).annotate({ jsonSchemaExamples: [null] })

export type SubscriptionUpsertRequest = Schema.Schema.Type<typeof SubscriptionUpsertRequestSchema>

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: {},
    },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const getWebhooksJournalJournalLocal202609BatchEarliestCountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      installPortalId: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(BatchResponseJournalFetchResponseSchema),
})

export const getWebhooksJournalJournalLocal202609BatchLatestCountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      installPortalId: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(BatchResponseJournalFetchResponseSchema),
})

export const postWebhooksJournalJournalLocal202609BatchReadHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      installPortalId: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(BatchInputStringSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      BatchResponseJournalFetchResponseSchema,
      BatchResponseJournalFetchResponseWithErrorsSchema,
    ]),
  ),
})

export const getWebhooksJournalJournalLocal202609BatchOffsetNextCountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .annotate({ jsonSchemaExamples: [null] }),
      offset: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      installPortalId: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(BatchResponseJournalFetchResponseSchema),
})

export const getWebhooksJournalJournalLocal202609EarliestHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      installPortalId: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(JournalFetchResponseSchema),
})

export const getWebhooksJournalJournalLocal202609LatestHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      installPortalId: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(JournalFetchResponseSchema),
})

export const getWebhooksJournalJournalLocal202609OffsetOffsetNextHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ offset: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      installPortalId: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(JournalFetchResponseSchema),
})

export const getWebhooksJournalJournalLocal202609StatusStatusIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      statusId: Schema.String.check(Schema.isUUID()).annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(SnapshotStatusResponseSchema),
})

export const getWebhooksJournalJournal202609BatchEarliestCountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      installPortalId: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(BatchResponseJournalFetchResponseSchema),
})

export const getWebhooksJournalJournal202609BatchLatestCountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      installPortalId: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(BatchResponseJournalFetchResponseSchema),
})

export const postWebhooksJournalJournal202609BatchReadHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      installPortalId: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(BatchInputStringSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      BatchResponseJournalFetchResponseSchema,
      BatchResponseJournalFetchResponseWithErrorsSchema,
    ]),
  ),
})

export const getWebhooksJournalJournal202609BatchOffsetNextCountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .annotate({ jsonSchemaExamples: [null] }),
      offset: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      installPortalId: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(BatchResponseJournalFetchResponseSchema),
})

export const getWebhooksJournalJournal202609EarliestHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      installPortalId: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(JournalFetchResponseSchema),
})

export const getWebhooksJournalJournal202609LatestHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      installPortalId: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(JournalFetchResponseSchema),
})

export const getWebhooksJournalJournal202609OffsetOffsetNextHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ offset: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      installPortalId: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(JournalFetchResponseSchema),
})

export const getWebhooksJournalJournal202609StatusStatusIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      statusId: Schema.String.check(Schema.isUUID()).annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(SnapshotStatusResponseSchema),
})

export const postWebhooksJournalSnapshots202609CrmHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CrmObjectSnapshotBatchRequestSchema),
  response: Schema.toStandardSchemaV1(CrmObjectSnapshotBatchResponseSchema),
})

export const getWebhooksJournalSubscriptions202609Handler = defineHandler({
  response: Schema.toStandardSchemaV1(CollectionResponseSubscriptionResponseNoPagingSchema),
})

export const postWebhooksJournalSubscriptions202609Handler = defineHandler({
  json: Schema.toStandardSchemaV1(SubscriptionUpsertRequestSchema),
  response: Schema.toStandardSchemaV1(SubscriptionResponseSchema),
})

export const postWebhooksJournalSubscriptions202609FiltersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(FilterCreateRequestSchema),
  response: Schema.toStandardSchemaV1(FilterCreateResponseSchema),
})

export const getWebhooksJournalSubscriptions202609FiltersSubscriptionSubscriptionIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        subscriptionId: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Array(FilterResponseSchema).annotate({ jsonSchemaExamples: [null] }),
    ),
  })

export const getWebhooksJournalSubscriptions202609FiltersFilterIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      filterId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(FilterResponseSchema),
})

export const deleteWebhooksJournalSubscriptions202609FiltersFilterIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      filterId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
})

export const deleteWebhooksJournalSubscriptions202609PortalsPortalIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      portalId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
})

export const getWebhooksJournalSubscriptions202609SubscriptionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      subscriptionId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(SubscriptionResponseSchema),
})

export const deleteWebhooksJournalSubscriptions202609SubscriptionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      subscriptionId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
})
