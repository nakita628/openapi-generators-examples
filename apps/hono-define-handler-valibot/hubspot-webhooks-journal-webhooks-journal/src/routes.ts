import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ActionOverrideRequestSchema = v.pipe(
  v.partial(
    v.object({
      associatedObjectTypeIds: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of strings representing the IDs of the associated object types involved in the action.',
        ),
        v.metadata({ examples: [null] }),
      ),
      listIds: v.pipe(
        v.array(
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
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description(
          'An array of integers (int64 format) representing the IDs of the lists involved in the action.',
        ),
        v.metadata({ examples: [null] }),
      ),
      objectIds: v.pipe(
        v.array(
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
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description(
          'An array of integers (int64 format) representing the IDs of the objects involved in the action.',
        ),
        v.metadata({ examples: [null] }),
      ),
      properties: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of strings representing the properties to be overridden or specified for the action.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  v.metadata({ examples: [null] }),
)

export type ActionOverrideRequest = v.InferOutput<typeof ActionOverrideRequestSchema>

export const AppLifecycleEventSubscriptionUpsertRequestSchema = v.pipe(
  v.object({
    eventTypeId: v.pipe(
      v.string(),
      v.description(
        'A string representing the unique identifier for the event type that the subscription is related to.',
      ),
      v.metadata({ examples: [null] }),
    ),
    properties: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'An array of strings specifying the properties associated with the event type that should be included in the subscription.',
      ),
      v.metadata({ examples: [null] }),
    ),
    subscriptionType: v.pipe(
      v.optional(v.literal('APP_LIFECYCLE_EVENT'), 'APP_LIFECYCLE_EVENT'),
      v.description(
        "A string indicating the type of subscription, which is 'APP_LIFECYCLE_EVENT' by default.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type AppLifecycleEventSubscriptionUpsertRequest = v.InferOutput<
  typeof AppLifecycleEventSubscriptionUpsertRequestSchema
>

export const AssociationSubscriptionUpsertRequestSchema = v.pipe(
  v.object({
    actions: v.pipe(
      v.array(
        v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: [null] }),
        ),
      ),
      v.description('The actions to track: `ASSOCIATION_ADDED` or `ASSOCIATION_REMOVED`.'),
      v.metadata({ examples: [null] }),
    ),
    associatedObjectTypeIds: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'An array of strings representing the type identifiers of the associated objects in the subscription.',
      ),
      v.metadata({ examples: [null] }),
    ),
    objectIds: v.pipe(
      v.array(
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
          v.metadata({ examples: [null] }),
        ),
      ),
      v.description(
        'The IDs of specific objects to track. Use an empty array to track all objects of this type.',
      ),
      v.metadata({ examples: [null] }),
    ),
    objectTypeId: v.pipe(
      v.string(),
      v.description(
        'A string representing the type identifier of the object involved in the subscription.',
      ),
      v.metadata({ examples: [null] }),
    ),
    portalId: v.pipe(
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
      v.description('An integer representing the unique identifier of the HubSpot portal.'),
      v.metadata({ examples: [null] }),
    ),
    subscriptionType: v.pipe(
      v.optional(v.literal('ASSOCIATION'), 'ASSOCIATION'),
      v.description(
        "A string indicating the type of subscription, which is 'ASSOCIATION' for this component.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type AssociationSubscriptionUpsertRequest = v.InferOutput<
  typeof AssociationSubscriptionUpsertRequestSchema
>

export const BatchInputStringSchema = v.pipe(
  v.object({
    inputs: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        "The offsets (UUIDs) of the journal entries to fetch, up to 100 per request. Use the `currentOffset` values returned by other journal endpoints. If any value is not a valid UUID, the whole request is rejected with a `400`. Offsets that can't be fetched, including ones with no matching entry for your app (or for `installPortalId` when it is set), don't fail the request: each one appears in `errors` with the offset in `context.offset`, and `numErrors` counts them. An empty list returns an empty result.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchInputString = v.InferOutput<typeof BatchInputStringSchema>

export const JournalFetchResponseSchema = v.pipe(
  v.object({
    currentOffset: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('A UUID string indicating the current offset for pagination purposes.'),
      v.metadata({ examples: [null] }),
    ),
    expiresAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the URL will expire, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    url: v.pipe(
      v.string(),
      v.description(
        "A temporary, pre-signed URL for downloading this entry's JSON file. Request it without an `Authorization` header.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type JournalFetchResponse = v.InferOutput<typeof JournalFetchResponseSchema>

export const BatchResponseJournalFetchResponseSchema = v.pipe(
  v.object({
    completedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time when the batch operation was completed, in ISO 8601 format.',
      ),
      v.metadata({ examples: [null] }),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'A map of link names to associated URIs, providing additional resources or information related to the batch operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    requestedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    results: v.pipe(
      v.array(JournalFetchResponseSchema),
      v.description(
        'An array of results from the batch operation, each represented by a JournalFetchResponse object.',
      ),
      v.metadata({ examples: [null] }),
    ),
    startedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the batch operation started, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    status: v.pipe(
      v.picklist(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']),
      v.description(
        "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchResponseJournalFetchResponse = v.InferOutput<
  typeof BatchResponseJournalFetchResponseSchema
>

export const ErrorDetailSchema = v.pipe(
  v.object({
    code: v.optional(
      v.pipe(
        v.string(),
        v.description('The status code associated with the error detail'),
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
        v.description('Context about the error condition'),
        v.metadata({ examples: ['{missingScopes=[scope1, scope2]}'] }),
      ),
    ),
    in: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the field or parameter in which the error was found.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    message: v.pipe(
      v.string(),
      v.description(
        'A human readable message describing the error along with remediation steps where appropriate',
      ),
      v.metadata({ examples: [null] }),
    ),
    subCategory: v.optional(
      v.pipe(
        v.string(),
        v.description('A specific category that contains more specific detail about the error'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  ),
  v.metadata({ examples: [null] }),
)

export type ErrorDetail = v.InferOutput<typeof ErrorDetailSchema>

export const StandardErrorSchema = v.pipe(
  v.object({
    category: v.pipe(
      v.string(),
      v.description('A string indicating the category of the error.'),
      v.metadata({ examples: [null] }),
    ),
    context: v.pipe(
      v.record(
        v.string(),
        v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.metadata({ examples: [null] }),
        ),
      ),
      v.description(
        'An object containing additional context about the error condition, with keys as context names and values as arrays of strings.',
      ),
      v.metadata({ examples: [null] }),
    ),
    errors: v.pipe(
      v.array(ErrorDetailSchema),
      v.description(
        'An array of ErrorDetail objects that provide further information about the error.',
      ),
      v.metadata({ examples: [null] }),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('A string that uniquely identifies this error instance.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'An object mapping link names to associated URIs that provide documentation or remediation steps related to the error.',
      ),
      v.metadata({ examples: [null] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('A string containing a human-readable message describing the error.'),
      v.metadata({ examples: [null] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('A string representing the status of the error.'),
      v.metadata({ examples: [null] }),
    ),
    subCategory: v.optional(
      v.pipe(
        v.partial(v.object({})),
        v.description('An object providing more specific details about the error category.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description('Ye olde error'),
  v.metadata({ examples: [null] }),
)

export type StandardError = v.InferOutput<typeof StandardErrorSchema>

export const BatchResponseJournalFetchResponseWithErrorsSchema = v.pipe(
  v.object({
    completedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time when the batch operation was completed, in ISO 8601 format.',
      ),
      v.metadata({ examples: [null] }),
    ),
    errors: v.optional(
      v.pipe(
        v.array(StandardErrorSchema),
        v.description(
          'An array of standard errors, detailing any issues encountered during the batch operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'A map of link names to associated URIs, providing additional resources or documentation related to the batch operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    numErrors: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of errors encountered during the batch operation.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    requestedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    results: v.pipe(
      v.array(JournalFetchResponseSchema),
      v.description(
        'An array of journal fetch responses, each representing a successful fetch attempt.',
      ),
      v.metadata({ examples: [null] }),
    ),
    startedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the batch operation started, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    status: v.pipe(
      v.picklist(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']),
      v.description(
        "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchResponseJournalFetchResponseWithErrors = v.InferOutput<
  typeof BatchResponseJournalFetchResponseWithErrorsSchema
>

export const SubscriptionResponseSchema = v.pipe(
  v.object({
    actionOverrides: v.optional(
      v.pipe(
        v.record(v.string(), ActionOverrideRequestSchema),
        v.description(
          'An object containing overrides for actions, where each key is an action and the value is an ActionOverrideRequest object.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    actions: v.pipe(
      v.array(
        v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: [null] }),
        ),
      ),
      v.description(
        "An array of actions associated with the subscription. Valid actions include 'CREATE', 'UPDATE', 'DELETE', 'MERGE', 'RESTORE', 'ASSOCIATION_ADDED', 'ASSOCIATION_REMOVED', 'SNAPSHOT', 'APP_INSTALL', 'APP_UNINSTALL', 'ADDED_TO_LIST', 'REMOVED_FROM_LIST', and 'GDPR_DELETE'.",
      ),
      v.metadata({ examples: [null] }),
    ),
    appId: v.pipe(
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
        'The unique identifier for the app associated with the subscription, represented as an integer.',
      ),
      v.metadata({ examples: [null] }),
    ),
    associatedObjectTypeIds: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description('An array of strings representing the IDs of associated object types.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the subscription was created, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    createdBy: v.optional(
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
          'The unique identifier of the user who created the subscription, represented as an integer.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    deletedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the subscription was deleted, in ISO 8601 format, if applicable.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    id: v.pipe(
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
      v.description('The unique identifier for the subscription, represented as an integer.'),
      v.metadata({ examples: [null] }),
    ),
    listIds: v.optional(
      v.pipe(
        v.array(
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
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description(
          'An array of integers representing the IDs of lists associated with the subscription.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    objectIds: v.optional(
      v.pipe(
        v.array(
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
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description(
          'An array of integers representing the IDs of objects associated with the subscription.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    objectTypeId: v.pipe(
      v.string(),
      v.description(
        'The identifier for the type of object associated with the subscription, represented as a string.',
      ),
      v.metadata({ examples: [null] }),
    ),
    portalId: v.optional(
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
          'The unique identifier for the portal associated with the subscription, represented as an integer.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    properties: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of strings representing the properties associated with the subscription.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    subscriptionType: v.pipe(
      v.picklist([
        'APP_LIFECYCLE_EVENT',
        'ASSOCIATION',
        'EVENT',
        'GDPR_PRIVACY_DELETION',
        'LIST_MEMBERSHIP',
        'OBJECT',
      ]),
      v.description(
        "The type of subscription, indicating the nature of events it pertains to. Valid values include 'OBJECT', 'ASSOCIATION', 'EVENT', 'APP_LIFECYCLE_EVENT', 'LIST_MEMBERSHIP', and 'GDPR_PRIVACY_DELETION'.",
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
      v.description(
        'The date and time when the subscription was last updated, in ISO 8601 format.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type SubscriptionResponse = v.InferOutput<typeof SubscriptionResponseSchema>

export const CollectionResponseSubscriptionResponseNoPagingSchema = v.pipe(
  v.object({
    results: v.pipe(
      v.array(SubscriptionResponseSchema),
      v.description(
        'An array of subscription responses, where each item contains details about a specific subscription. Each item follows the SubscriptionResponse schema.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CollectionResponseSubscriptionResponseNoPaging = v.InferOutput<
  typeof CollectionResponseSubscriptionResponseNoPagingSchema
>

export const ConditionSchema = v.pipe(
  v.object({
    filterType: v.pipe(
      v.literal('CRM_OBJECT_PROPERTY'),
      v.description(
        "A string indicating the type of filter applied. Valid value is 'CRM_OBJECT_PROPERTY'.",
      ),
      v.metadata({ examples: [null] }),
    ),
    operator: v.pipe(
      v.picklist([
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
      ]),
      v.description(
        "A string specifying the operation used for comparison. Valid values include 'EQ', 'N_EQ', 'LT', 'GT', 'LTE', 'GTE', 'CONTAINS', 'STARTS_WITH', 'ENDS_WITH', 'IN', 'NOT_IN', 'IS_EMPTY', and 'IS_NOT_EMPTY'.",
      ),
      v.metadata({ examples: [null] }),
    ),
    property: v.pipe(
      v.string(),
      v.description('A string representing the property name that the condition is evaluating.'),
      v.metadata({ examples: [null] }),
    ),
    value: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A string representing the value to compare against the specified property using the defined operator.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    values: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          "An array of strings containing multiple values for comparison when using operators like 'IN' or 'NOT_IN'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type Condition = v.InferOutput<typeof ConditionSchema>

export const CrmObjectSnapshotRequestSchema = v.pipe(
  v.object({
    objectId: v.pipe(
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
      v.description('An integer representing the unique identifier of the CRM object.'),
      v.metadata({ examples: [null] }),
    ),
    objectTypeId: v.pipe(
      v.string(),
      v.description('A string representing the type identifier of the CRM object.'),
      v.metadata({ examples: [null] }),
    ),
    portalId: v.pipe(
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
      v.description('An integer representing the unique identifier of the HubSpot portal.'),
      v.metadata({ examples: [null] }),
    ),
    properties: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'An array of strings specifying the properties of the CRM object to include in the snapshot.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CrmObjectSnapshotRequest = v.InferOutput<typeof CrmObjectSnapshotRequestSchema>

export const CrmObjectSnapshotBatchRequestSchema = v.pipe(
  v.object({
    snapshotRequests: v.pipe(
      v.array(CrmObjectSnapshotRequestSchema),
      v.description(
        'An array of CrmObjectSnapshotRequest objects, each representing a request to create a snapshot for a specific CRM object. This property is required.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CrmObjectSnapshotBatchRequest = v.InferOutput<
  typeof CrmObjectSnapshotBatchRequestSchema
>

export const CrmObjectSnapshotResponseSchema = v.pipe(
  v.object({
    objectId: v.pipe(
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
        'An integer representing the unique identifier of the CRM object for which the snapshot was taken. It is in int64 format.',
      ),
      v.metadata({ examples: [null] }),
    ),
    objectTypeId: v.pipe(
      v.string(),
      v.description(
        'A string representing the type identifier of the CRM object involved in the snapshot.',
      ),
      v.metadata({ examples: [null] }),
    ),
    portalId: v.pipe(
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
        'An integer representing the unique identifier of the HubSpot portal associated with the CRM object snapshot. It is in int64 format.',
      ),
      v.metadata({ examples: [null] }),
    ),
    snapshotStatusId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'The ID for tracking this snapshot. Pass it to the status endpoint to check progress.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CrmObjectSnapshotResponse = v.InferOutput<typeof CrmObjectSnapshotResponseSchema>

export const CrmObjectSnapshotBatchResponseSchema = v.pipe(
  v.object({
    snapshotResponses: v.pipe(
      v.array(CrmObjectSnapshotResponseSchema),
      v.description(
        'An array of responses for each CRM object snapshot request. Each item in the array is a CrmObjectSnapshotResponse object, detailing the outcome of a single snapshot request.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CrmObjectSnapshotBatchResponse = v.InferOutput<
  typeof CrmObjectSnapshotBatchResponseSchema
>

export const ErrorSchema = v.pipe(
  v.object({
    category: v.pipe(
      v.string(),
      v.description('The error category'),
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
        v.description('Context about the error condition'),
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
        'A unique identifier for the request. Include this value with any error reports or support tickets',
      ),
      v.metadata({ examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'] }),
    ),
    errors: v.optional(
      v.pipe(
        v.array(ErrorDetailSchema),
        v.description('further information about the error'),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    message: v.pipe(
      v.string(),
      v.description(
        'A human readable message describing the error along with remediation steps where appropriate',
      ),
      v.metadata({ examples: ['An error occurred'] }),
    ),
    subCategory: v.optional(
      v.pipe(
        v.string(),
        v.description('A specific category that contains more specific detail about the error'),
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
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const FilterSchema = v.pipe(
  v.object({
    conditions: v.pipe(
      v.array(ConditionSchema),
      v.description(
        'The conditions that define the filter. An event matches the filter only if it matches every condition.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description(
    'Defines a single condition for searching CRM objects, specifying the property to filter on, the operator to use (such as equals, greater than, or contains), and the value(s) to compare against. ',
  ),
  v.metadata({ examples: [null] }),
)

export type Filter = v.InferOutput<typeof FilterSchema>

export const FilterCreateRequestSchema = v.pipe(
  v.object({
    filter: FilterSchema,
    subscriptionId: v.pipe(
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
        'An integer representing the unique identifier of the subscription to which the filter will be applied. It is required and uses the int64 format.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type FilterCreateRequest = v.InferOutput<typeof FilterCreateRequestSchema>

export const FilterCreateResponseSchema = v.pipe(
  v.object({
    filterId: v.pipe(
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
        'The unique identifier for the created filter. It is an integer in int64 format.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type FilterCreateResponse = v.InferOutput<typeof FilterCreateResponseSchema>

export const FilterResponseSchema = v.pipe(
  v.object({
    createdAt: v.pipe(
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
      v.description('A Unix timestamp in milliseconds indicating when the filter was created.'),
      v.metadata({ examples: [null] }),
    ),
    filter: FilterSchema,
    id: v.pipe(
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
      v.description('The unique identifier for the filter, represented as a 64-bit integer.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type FilterResponse = v.InferOutput<typeof FilterResponseSchema>

export const GdprPrivacyDeletionSubscriptionUpsertRequestSchema = v.pipe(
  v.object({
    actions: v.pipe(
      v.array(
        v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: [null] }),
        ),
      ),
      v.description('The actions to track. The only valid action is `GDPR_DELETE`.'),
      v.metadata({ examples: [null] }),
    ),
    objectTypeId: v.pipe(
      v.string(),
      v.description(
        'A string representing the unique identifier for the object type associated with the subscription.',
      ),
      v.metadata({ examples: [null] }),
    ),
    portalId: v.pipe(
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
        'The unique identifier for the HubSpot portal, represented as a 64-bit integer.',
      ),
      v.metadata({ examples: [null] }),
    ),
    subscriptionType: v.pipe(
      v.optional(v.literal('GDPR_PRIVACY_DELETION'), 'GDPR_PRIVACY_DELETION'),
      v.description("The type of subscription, which is fixed as 'GDPR_PRIVACY_DELETION'."),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type GdprPrivacyDeletionSubscriptionUpsertRequest = v.InferOutput<
  typeof GdprPrivacyDeletionSubscriptionUpsertRequestSchema
>

export const ListMembershipSubscriptionUpsertRequestSchema = v.pipe(
  v.object({
    actions: v.pipe(
      v.array(
        v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: [null] }),
        ),
      ),
      v.description('The actions to track: `ADDED_TO_LIST` or `REMOVED_FROM_LIST`.'),
      v.metadata({ examples: [null] }),
    ),
    listIds: v.pipe(
      v.array(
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
          v.metadata({ examples: [null] }),
        ),
      ),
      v.description('The IDs of the lists to track. Use an empty array to track all lists.'),
      v.metadata({ examples: [null] }),
    ),
    objectIds: v.pipe(
      v.array(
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
          v.metadata({ examples: [null] }),
        ),
      ),
      v.description(
        'The IDs of specific records to track. Use an empty array to track all records.',
      ),
      v.metadata({ examples: [null] }),
    ),
    portalId: v.pipe(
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
        'An integer representing the unique identifier of the portal in which the subscription is being managed.',
      ),
      v.metadata({ examples: [null] }),
    ),
    subscriptionType: v.pipe(
      v.optional(v.literal('LIST_MEMBERSHIP'), 'LIST_MEMBERSHIP'),
      v.description(
        "A string indicating the type of subscription. The default and only valid value is 'LIST_MEMBERSHIP'.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type ListMembershipSubscriptionUpsertRequest = v.InferOutput<
  typeof ListMembershipSubscriptionUpsertRequestSchema
>

export const ObjectSubscriptionUpsertRequestSchema = v.pipe(
  v.object({
    actions: v.pipe(
      v.array(
        v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: [null] }),
        ),
      ),
      v.description('The actions to track: `CREATE`, `UPDATE`, `DELETE`, `MERGE`, or `RESTORE`.'),
      v.metadata({ examples: [null] }),
    ),
    objectIds: v.pipe(
      v.array(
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
          v.metadata({ examples: [null] }),
        ),
      ),
      v.description(
        'The IDs of specific objects to track. Use an empty array to track all objects of this type.',
      ),
      v.metadata({ examples: [null] }),
    ),
    objectTypeId: v.pipe(
      v.string(),
      v.description(
        'A string representing the unique identifier of the object type for which the subscription is being created or updated.',
      ),
      v.metadata({ examples: [null] }),
    ),
    portalId: v.pipe(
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
      v.description('An integer representing the unique identifier of the HubSpot portal.'),
      v.metadata({ examples: [null] }),
    ),
    properties: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'The properties to track. When set, updates are only recorded if one of these properties changed. Use an empty array to track all properties.',
      ),
      v.metadata({ examples: [null] }),
    ),
    subscriptionType: v.pipe(
      v.optional(v.literal('OBJECT'), 'OBJECT'),
      v.description(
        "A string indicating the type of subscription, which is always 'OBJECT' for this request.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type ObjectSubscriptionUpsertRequest = v.InferOutput<
  typeof ObjectSubscriptionUpsertRequestSchema
>

export const SnapshotStatusResponseSchema = v.pipe(
  v.object({
    completedAt: v.optional(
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
          'When the snapshot finished, in milliseconds since the Unix epoch. Absent until the snapshot finishes.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    errorCode: v.optional(
      v.pipe(
        v.picklist(['INTERNAL_ERROR', 'PERMISSION_DENIED', 'TIMEOUT', 'VALIDATION_ERROR']),
        v.description(
          "An optional code indicating the error that occurred, if any. Possible values are 'TIMEOUT', 'VALIDATION_ERROR', 'INTERNAL_ERROR', and 'PERMISSION_DENIED'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('A unique identifier for the snapshot, represented as a UUID.'),
      v.metadata({ examples: [null] }),
    ),
    initiatedAt: v.pipe(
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
      v.description('When the snapshot was requested, in milliseconds since the Unix epoch.'),
      v.metadata({ examples: [null] }),
    ),
    message: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A descriptive message providing additional information about the snapshot status or error.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    status: v.pipe(
      v.picklist(['EXPIRED', 'FAILED', 'IN_PROGRESS', 'PENDING', 'SUCCESS']),
      v.description(
        'The current status of the snapshot: `PENDING`, `IN_PROGRESS`, `SUCCESS`, `FAILED`, or `EXPIRED`.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type SnapshotStatusResponse = v.InferOutput<typeof SnapshotStatusResponseSchema>

export const SubscriptionUpsertRequestSchema = v.pipe(
  v.union([
    ObjectSubscriptionUpsertRequestSchema,
    AssociationSubscriptionUpsertRequestSchema,
    AppLifecycleEventSubscriptionUpsertRequestSchema,
    ListMembershipSubscriptionUpsertRequestSchema,
    GdprPrivacyDeletionSubscriptionUpsertRequestSchema,
  ]),
  v.metadata({ examples: [null] }),
)

export type SubscriptionUpsertRequest = v.InferOutput<typeof SubscriptionUpsertRequestSchema>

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
  param: v.object({
    count: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({
          type: 'integer',
          format: 'int32',
          minimum: 1,
          maximum: 2147483647,
          examples: [null],
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  query: v.partial(
    v.object({
      installPortalId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            examples: [null],
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: BatchResponseJournalFetchResponseSchema,
})

export const getWebhooksJournalJournalLocal202609BatchLatestCountHandler = defineHandler({
  param: v.object({
    count: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({
          type: 'integer',
          format: 'int32',
          minimum: 1,
          maximum: 2147483647,
          examples: [null],
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  query: v.partial(
    v.object({
      installPortalId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            examples: [null],
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: BatchResponseJournalFetchResponseSchema,
})

export const postWebhooksJournalJournalLocal202609BatchReadHandler = defineHandler({
  query: v.partial(
    v.object({
      installPortalId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            examples: [null],
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  json: BatchInputStringSchema,
  response: v.union([
    BatchResponseJournalFetchResponseSchema,
    BatchResponseJournalFetchResponseWithErrorsSchema,
  ]),
})

export const getWebhooksJournalJournalLocal202609BatchOffsetNextCountHandler = defineHandler({
  param: v.object({
    count: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({
          type: 'integer',
          format: 'int32',
          minimum: 1,
          maximum: 2147483647,
          examples: [null],
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      v.metadata({ examples: [null] }),
    ),
    offset: v.pipe(v.string(), v.metadata({ examples: [null] })),
  }),
  query: v.partial(
    v.object({
      installPortalId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            examples: [null],
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: BatchResponseJournalFetchResponseSchema,
})

export const getWebhooksJournalJournalLocal202609EarliestHandler = defineHandler({
  query: v.partial(
    v.object({
      installPortalId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            examples: [null],
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: JournalFetchResponseSchema,
})

export const getWebhooksJournalJournalLocal202609LatestHandler = defineHandler({
  query: v.partial(
    v.object({
      installPortalId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            examples: [null],
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: JournalFetchResponseSchema,
})

export const getWebhooksJournalJournalLocal202609OffsetOffsetNextHandler = defineHandler({
  param: v.object({ offset: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  query: v.partial(
    v.object({
      installPortalId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            examples: [null],
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: JournalFetchResponseSchema,
})

export const getWebhooksJournalJournalLocal202609StatusStatusIdHandler = defineHandler({
  param: v.object({
    statusId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  response: SnapshotStatusResponseSchema,
})

export const getWebhooksJournalJournal202609BatchEarliestCountHandler = defineHandler({
  param: v.object({
    count: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({
          type: 'integer',
          format: 'int32',
          minimum: 1,
          maximum: 2147483647,
          examples: [null],
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  query: v.partial(
    v.object({
      installPortalId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            examples: [null],
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: BatchResponseJournalFetchResponseSchema,
})

export const getWebhooksJournalJournal202609BatchLatestCountHandler = defineHandler({
  param: v.object({
    count: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({
          type: 'integer',
          format: 'int32',
          minimum: 1,
          maximum: 2147483647,
          examples: [null],
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  query: v.partial(
    v.object({
      installPortalId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            examples: [null],
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: BatchResponseJournalFetchResponseSchema,
})

export const postWebhooksJournalJournal202609BatchReadHandler = defineHandler({
  query: v.partial(
    v.object({
      installPortalId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            examples: [null],
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  json: BatchInputStringSchema,
  response: v.union([
    BatchResponseJournalFetchResponseSchema,
    BatchResponseJournalFetchResponseWithErrorsSchema,
  ]),
})

export const getWebhooksJournalJournal202609BatchOffsetNextCountHandler = defineHandler({
  param: v.object({
    count: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({
          type: 'integer',
          format: 'int32',
          minimum: 1,
          maximum: 2147483647,
          examples: [null],
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      v.metadata({ examples: [null] }),
    ),
    offset: v.pipe(v.string(), v.metadata({ examples: [null] })),
  }),
  query: v.partial(
    v.object({
      installPortalId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            examples: [null],
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: BatchResponseJournalFetchResponseSchema,
})

export const getWebhooksJournalJournal202609EarliestHandler = defineHandler({
  query: v.partial(
    v.object({
      installPortalId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            examples: [null],
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: JournalFetchResponseSchema,
})

export const getWebhooksJournalJournal202609LatestHandler = defineHandler({
  query: v.partial(
    v.object({
      installPortalId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            examples: [null],
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: JournalFetchResponseSchema,
})

export const getWebhooksJournalJournal202609OffsetOffsetNextHandler = defineHandler({
  param: v.object({ offset: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  query: v.partial(
    v.object({
      installPortalId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            examples: [null],
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: JournalFetchResponseSchema,
})

export const getWebhooksJournalJournal202609StatusStatusIdHandler = defineHandler({
  param: v.object({
    statusId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  response: SnapshotStatusResponseSchema,
})

export const postWebhooksJournalSnapshots202609CrmHandler = defineHandler({
  json: CrmObjectSnapshotBatchRequestSchema,
  response: CrmObjectSnapshotBatchResponseSchema,
})

export const getWebhooksJournalSubscriptions202609Handler = defineHandler({
  response: CollectionResponseSubscriptionResponseNoPagingSchema,
})

export const postWebhooksJournalSubscriptions202609Handler = defineHandler({
  json: SubscriptionUpsertRequestSchema,
  response: SubscriptionResponseSchema,
})

export const postWebhooksJournalSubscriptions202609FiltersHandler = defineHandler({
  json: FilterCreateRequestSchema,
  response: FilterCreateResponseSchema,
})

export const getWebhooksJournalSubscriptions202609FiltersSubscriptionSubscriptionIdHandler =
  defineHandler({
    param: v.object({
      subscriptionId: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    response: v.pipe(v.array(FilterResponseSchema), v.metadata({ examples: [null] })),
  })

export const getWebhooksJournalSubscriptions202609FiltersFilterIdHandler = defineHandler({
  param: v.object({
    filterId: v.pipe(
      v.pipe(
        v.string(),
        v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  response: FilterResponseSchema,
})

export const deleteWebhooksJournalSubscriptions202609FiltersFilterIdHandler = defineHandler({
  param: v.object({
    filterId: v.pipe(
      v.pipe(
        v.string(),
        v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
})

export const deleteWebhooksJournalSubscriptions202609PortalsPortalIdHandler = defineHandler({
  param: v.object({
    portalId: v.pipe(
      v.pipe(
        v.string(),
        v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
})

export const getWebhooksJournalSubscriptions202609SubscriptionIdHandler = defineHandler({
  param: v.object({
    subscriptionId: v.pipe(
      v.pipe(
        v.string(),
        v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  response: SubscriptionResponseSchema,
})

export const deleteWebhooksJournalSubscriptions202609SubscriptionIdHandler = defineHandler({
  param: v.object({
    subscriptionId: v.pipe(
      v.pipe(
        v.string(),
        v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
})
