import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ActionResponseWithResultsPublicStatusSchema,
  ActionResponseWithResultsPublicWideStatusSchema,
  ActionResponseWithResultsSubscriptionDefinitionSchema,
  BatchInputPublicStatusRequestSchema,
  BatchResponsePublicBulkOptOutFromAllResponseSchema,
  BatchResponsePublicStatusBulkResponseSchema,
  BatchResponsePublicStatusSchema,
  BatchResponsePublicWideStatusBulkResponseSchema,
} from '../components'

const t = initTRPC.create()

export const communicationPreferencesRouter = t.router({
  getCommunicationPreferences202609Definitions: t.procedure
    .input(
      type({
        'businessUnitId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'includeTranslations?': 'boolean',
      }),
    )
    .output(ActionResponseWithResultsSubscriptionDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationPreferences202609StatusesBatchRead: t.procedure
    .input(
      type({
        channel: "'EMAIL'",
        'businessUnitId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        inputs: type('string[]').describe(
          'A list of strings representing the inputs for batch operations.',
        ),
      }),
    )
    .output(BatchResponsePublicStatusBulkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationPreferences202609StatusesBatchUnsubscribeAll: t.procedure
    .input(
      type({
        channel: "'EMAIL'",
        'businessUnitId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'verbose?': 'boolean',
        inputs: type('string[]').describe(
          'A list of strings representing the inputs for batch operations.',
        ),
      }),
    )
    .output(BatchResponsePublicBulkOptOutFromAllResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationPreferences202609StatusesBatchUnsubscribeAllRead: t.procedure
    .input(
      type({
        channel: "'EMAIL'",
        'businessUnitId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        inputs: type('string[]').describe(
          'A list of strings representing the inputs for batch operations.',
        ),
      }),
    )
    .output(BatchResponsePublicWideStatusBulkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationPreferences202609StatusesBatchWrite: t.procedure
    .input(BatchInputPublicStatusRequestSchema)
    .output(BatchResponsePublicStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationPreferences202609StatusesSubscriberIdString: t.procedure
    .input(
      type({
        subscriberIdString: 'string',
        channel: "'EMAIL'",
        'businessUnitId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ActionResponseWithResultsPublicStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationPreferences202609StatusesSubscriberIdString: t.procedure
    .input(
      type({
        subscriberIdString: 'string',
        channel: type("'EMAIL'").describe(
          "The type of communication channel, with 'EMAIL' as the only supported option.",
        ),
        'legalBasis?': type(
          "'CONSENT_WITH_NOTICE' | 'LEGITIMATE_INTEREST_CLIENT' | 'LEGITIMATE_INTEREST_OTHER' | 'LEGITIMATE_INTEREST_PQL' | 'NON_GDPR' | 'PERFORMANCE_OF_CONTRACT' | 'PROCESS_AND_STORE'",
        ).describe(
          "The legal basis for communication, with options including 'LEGITIMATE_INTEREST_PQL', 'LEGITIMATE_INTEREST_CLIENT', 'PERFORMANCE_OF_CONTRACT', 'CONSENT_WITH_NOTICE', 'NON_GDPR', 'PROCESS_AND_STORE', and 'LEGITIMATE_INTEREST_OTHER'.",
        ),
        'legalBasisExplanation?': type('string').describe(
          'An explanation for the legal basis used for communication.',
        ),
        statusState: type("'NOT_SPECIFIED' | 'SUBSCRIBED' | 'UNSUBSCRIBED'").describe(
          "The current subscription status of the contact, which can be 'SUBSCRIBED', 'UNSUBSCRIBED', or 'NOT_SPECIFIED'.",
        ),
        subscriptionId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The unique identifier of the subscription to be updated.'),
      }),
    )
    .output(ActionResponseWithResultsPublicStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationPreferences202609StatusesSubscriberIdStringUnsubscribeAll: t.procedure
    .input(
      type({
        subscriberIdString: 'string',
        channel: "'EMAIL'",
        'businessUnitId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'verbose?': 'boolean',
      }),
    )
    .output(ActionResponseWithResultsPublicWideStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationPreferences202609StatusesSubscriberIdStringUnsubscribeAll: t.procedure
    .input(
      type({
        subscriberIdString: 'string',
        channel: "'EMAIL'",
        'businessUnitId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'verbose?': 'boolean',
      }),
    )
    .output(ActionResponseWithResultsPublicStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
