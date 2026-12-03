import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CollectionResponseWithTotalPublicSequenceLiteResponseSchema,
  PublicCreateSequenceResponseSchema,
  PublicSequenceEngagementTriggersRequestSchema,
  PublicSequenceEnrollmentLiteResponseSchema,
  PublicSequenceEnrollmentRequestSchema,
  PublicSequenceEnrollmentResponseSchema,
  PublicSequencePerformanceResponseSchema,
  PublicSequenceRequestSchema,
  PublicSequenceResponseSchema,
  PublicSequenceResponseV2Schema,
  PublicSequenceSettingsRequestSchema,
  PublicSequenceStepDependencyRequestSchema,
  PublicSequenceStepRequestSchema,
} from '../components'

const t = initTRPC.create()

export const automationRouter = t.router({
  getAutomationSequences202609: t.procedure
    .input(
      type({
        userId: 'string',
        'after?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'name?': 'string',
      }),
    )
    .output(CollectionResponseWithTotalPublicSequenceLiteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomationSequences202609Enrollments: t.procedure
    .input(
      type({
        userId: 'string',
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
      }),
    )
    .output(PublicSequenceEnrollmentLiteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationSequences202609EnrollmentsContactContactId: t.procedure
    .input(type({ contactId: 'string' }))
    .output(PublicSequenceEnrollmentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomationSequences202609ServiceaccountsEnrollments: t.procedure
    .input(PublicSequenceEnrollmentRequestSchema)
    .output(PublicSequenceEnrollmentLiteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationSequences202609ServiceaccountsSequences: t.procedure
    .input(
      type({
        'after?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'name?': 'string',
      }),
    )
    .output(CollectionResponseWithTotalPublicSequenceLiteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomationSequences202609ServiceaccountsSequences: t.procedure
    .input(PublicSequenceRequestSchema)
    .output(PublicCreateSequenceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationSequences202609ServiceaccountsSequencesSequenceId: t.procedure
    .input(type({ sequenceId: 'string' }))
    .output(PublicSequenceResponseV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAutomationSequences202609ServiceaccountsSequencesSequenceId: t.procedure
    .input(
      type({
        sequenceId: 'string',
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
      }),
    )
    .output(PublicSequenceResponseV2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationSequences202609ServiceaccountsSequencesSequenceId: t.procedure
    .input(type({ sequenceId: 'string', 'overrideActiveEnrollment?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationSequences202609ServiceaccountsSequencesSequenceIdPerformance: t.procedure
    .input(type({ sequenceId: 'string', 'timelineInterval?': 'string' }))
    .output(PublicSequencePerformanceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationSequences202609SequenceId: t.procedure
    .input(type({ sequenceId: 'string', userId: 'string' }))
    .output(PublicSequenceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
