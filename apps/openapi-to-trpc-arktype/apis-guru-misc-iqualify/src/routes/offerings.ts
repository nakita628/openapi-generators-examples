import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ActivityAttemptOpenResponseSchema,
  AssessmentGroupResponseSchema,
  AssessmentPendingSubmissionSchema,
  AssessmentResponseSchema,
  AssignmentMarkResponseSchema,
  AssignmentsSchema,
  AwardedResponseSchema,
  BadgeExpirySchema,
  BadgeSchema,
  ChannelResponseSchema,
  CommentSchema,
  HttpPostSchema,
  LearnerProgressResponseSchema,
  OfferingActivitiesResponseSchema,
  OfferingMetadataResponseSchema,
  OfferingRequiredSchema,
  OfferingUserAddResponseSchema,
  OfferingUserResponseSchema,
  OfferingUserSchema,
  PortfolioActivationsSchema,
  PulseResponseSchema,
  QuizMarkResponseSchema,
  SocialNotesResponseSchema,
  SubmissionMarkResponseSchema,
  UnitReactionsAnalyticsResponseSchema,
  UserResponseSchema,
} from '../components'

const t = initTRPC.create()

export const offeringsRouter = t.router({
  getOfferings: t.procedure.output(type(OfferingMetadataResponseSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOfferings: t.procedure
    .input(OfferingRequiredSchema)
    .output(OfferingMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsCurrent: t.procedure
    .output(type(OfferingMetadataResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsFuture: t.procedure.output(type(OfferingMetadataResponseSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOfferingsInfoTextPattern: t.procedure
    .input(type({ textPattern: 'string' }))
    .output(type(PortfolioActivationsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsPast: t.procedure.output(type(OfferingMetadataResponseSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOfferingsSummary: t.procedure
    .input(type({ '$top?': 'string', '$orderby?': 'string', '$filter?': 'string' }))
    .output(type(PortfolioActivationsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingId: t.procedure
    .input(type({ offeringId: 'string' }))
    .output(OfferingMetadataResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOfferingsOfferingId: t.procedure
    .input(
      type({
        offeringId: 'string',
        'badge?': type({
          'badgeExpiry?': BadgeExpirySchema,
          'description?': 'string',
          'requiresApproval?': 'boolean',
          'title?': 'string',
          '+': 'reject',
        }),
        'contentId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The identifier for a specific version of a course'),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'earlyCloseOffDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'hasEarlyCloseOff?': 'boolean',
        'identifier?': 'string',
        'isReadonly?': 'boolean',
        'metadata?': type({
          'category?': 'string',
          'level?': 'string',
          'tags?': 'string[]',
          'topic?': 'string',
          '+': 'reject',
        }),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'overview?': 'string',
        'rootContentId?': type('string').describe(
          'Every time a course is republished it is assigned a new contentId. rootContentId is the first original contentId associated with a course.',
        ),
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'trailerVideoUrl?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'useRelativeDates?': 'boolean',
      }),
    )
    .output(OfferingMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdActivitiesOpenresponse: t.procedure
    .input(type({ offeringId: 'string' }))
    .output(type(OfferingActivitiesResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsActivitiesResponses: t.procedure
    .input(type({ offeringId: 'string' }))
    .output(type(ActivityAttemptOpenResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsChannelsChannelIdComments: t.procedure
    .input(type({ offeringId: 'string', channelId: 'string' }))
    .output(type(CommentSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsChannelsChannelIdPosts: t.procedure
    .input(type({ offeringId: 'string', channelId: 'string' }))
    .output(type(HttpPostSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsChannelsChannelIdReplies: t.procedure
    .input(type({ offeringId: 'string', channelId: 'string' }))
    .output(type(CommentSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsLearnersProgress: t.procedure
    .input(type({ offeringId: 'string' }))
    .output(type(LearnerProgressResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsMarksAssignments: t.procedure
    .input(type({ offeringId: 'string' }))
    .output(type(AssignmentMarkResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsMarksQuizzes: t.procedure
    .input(type({ offeringId: 'string' }))
    .output(type(QuizMarkResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsPulses: t.procedure
    .input(type({ offeringId: 'string' }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsPulsesResponses: t.procedure
    .input(
      type({
        offeringId: 'string',
        'pulseType?':
          "'submit_text' | 'MCQ' | 'spatial_triangular' | 'spatial_planar' | 'spatial_linear'",
        'responseTime?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).or('string[]'),
      }),
    )
    .output(type(PulseResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsPulsesPulseIdResponses: t.procedure
    .input(type({ offeringId: 'string', pulseId: 'string' }))
    .output(type(PulseResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsSocialNotes: t.procedure
    .input(type({ offeringId: 'string' }))
    .output(type(SocialNotesResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsSubmissionsAssignments: t.procedure
    .input(type({ offeringId: 'string' }))
    .output(type(AssignmentMarkResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsSubmissionsOpenResponseAssessmentId: t.procedure
    .input(type({ offeringId: 'string', assessmentId: 'string' }))
    .output(type(SubmissionMarkResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsSubmissionsUserEmailAssignmentsAssessmentId: t.procedure
    .input(type({ offeringId: 'string', userEmail: 'string.email', assessmentId: 'string' }))
    .output(type(SubmissionMarkResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsUnitReactions: t.procedure
    .input(type({ offeringId: 'string' }))
    .output(type(UnitReactionsAnalyticsResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAssessments: t.procedure
    .input(type({ offeringId: 'string' }))
    .output(type(AssessmentResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOfferingsOfferingIdAssessmentsAssessmentId: t.procedure
    .input(
      type({
        offeringId: 'string',
        assessmentId: 'string',
        'content?': 'string',
        'dueDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'markNumber?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'markType?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'openDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(AssessmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOfferingsOfferingIdAssessmentsAssessmentIdDocumentsDocumentId: t.procedure
    .input(type({ offeringId: 'string', assessmentId: 'string', documentId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOfferingsOfferingIdAssessmentsAssessmentIdUserEmail: t.procedure
    .input(
      type({
        offeringId: 'string',
        assessmentId: 'string',
        userEmail: 'string.email',
        'dueDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdBadges: t.procedure
    .input(type({ offeringId: 'string' }))
    .output(BadgeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdChannels: t.procedure
    .input(type({ offeringId: 'string' }))
    .output(type(ChannelResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOfferingsOfferingIdChannels: t.procedure
    .input(
      type({
        offeringId: 'string',
        'isBroadcastOnly?': 'boolean',
        title: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(ChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOfferingsOfferingIdChannelsChannelId: t.procedure
    .input(
      type({
        offeringId: 'string',
        channelId: 'string',
        'group?': type({ 'autoAssign?': 'boolean' }),
        'groupDiscussion?': 'boolean',
        'isBroadcastOnly?': 'boolean',
        'privateSupport?': 'boolean',
        'title?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(ChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdChannelsChannelIdLearners: t.procedure
    .input(type({ offeringId: 'string', channelId: 'string' }))
    .output(ChannelResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOfferingsOfferingIdChannelsChannelIdLearners: t.procedure
    .input(type({ offeringId: 'string', channelId: 'string', 'email?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOfferingsOfferingIdChannelsChannelIdLearners: t.procedure
    .input(type({ offeringId: 'string', channelId: 'string', 'email?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdGroups: t.procedure
    .input(type({ offeringId: 'string' }))
    .output(type(AssessmentGroupResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOfferingsOfferingIdGroups: t.procedure
    .input(
      type({
        offeringId: 'string',
        title: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(AssessmentGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdGroupsGroupIdLearners: t.procedure
    .input(type({ offeringId: 'string', groupId: type('string').and(/^[0-9a-fA-F]{24}$/) }))
    .output(type(UserResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOfferingsOfferingIdGroupsGroupIdLearners: t.procedure
    .input(
      type({
        offeringId: 'string',
        groupId: type('string').and(/^[0-9a-fA-F]{24}$/),
        'email?': 'string',
      }),
    )
    .output(UserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOfferingsOfferingIdGroupsGroupIdLearnersUserEmail: t.procedure
    .input(
      type({
        offeringId: 'string',
        groupId: type('string').and(/^[0-9a-fA-F]{24}$/),
        userEmail: 'string.email',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdLearnersPendingSubmission: t.procedure
    .input(type({ offeringId: 'string', 'days?': 'string' }))
    .output(type(AssessmentPendingSubmissionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOfferingsOfferingIdMetadataCategory: t.procedure
    .input(type({ offeringId: 'string', 'category?': 'string' }))
    .output(OfferingMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOfferingsOfferingIdMetadataLevel: t.procedure
    .input(type({ offeringId: 'string', 'level?': 'string' }))
    .output(OfferingMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOfferingsOfferingIdMetadataTags: t.procedure
    .input(type({ offeringId: 'string', 'tags?': 'string[]' }))
    .output(OfferingMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOfferingsOfferingIdMetadataTopic: t.procedure
    .input(type({ offeringId: 'string', 'topic?': 'string' }))
    .output(OfferingMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdUsers: t.procedure
    .input(
      type({
        offeringId: 'string',
        'facilitators?': "'true' | 'false'",
        'learners?': "'true' | 'false'",
        'markers?': "'true' | 'false'",
      }),
    )
    .output(type(OfferingUserResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOfferingsOfferingIdUsers: t.procedure
    .input(type({ offeringId: 'string', body: type(OfferingUserSchema).array() }))
    .output(type(OfferingUserAddResponseSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdUsersMarkerEmailMarks: t.procedure
    .input(type({ offeringId: 'string', markerEmail: 'string' }))
    .output(type(OfferingUserSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOfferingsOfferingIdUsersMarkerEmailMarks: t.procedure
    .input(type({ offeringId: 'string', markerEmail: 'string', body: 'string[]' }))
    .output(type(OfferingUserSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOfferingsOfferingIdUsersMarkerEmailMarks: t.procedure
    .input(type({ offeringId: 'string', markerEmail: 'string', body: 'string[]' }))
    .output(type(OfferingUserSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOfferingsOfferingIdUsersUserEmail: t.procedure
    .input(type({ offeringId: 'string', userEmail: 'string.email' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOfferingsOfferingIdUsersUserEmailAssessmentsAssessmentId: t.procedure
    .input(type({ offeringId: 'string', userEmail: 'string.email', assessmentId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOfferingsOfferingIdUsersUserEmailBadgesAward: t.procedure
    .input(type({ offeringId: 'string', userEmail: 'string.email' }))
    .output(AwardedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdUsersUserEmailSubmissionsOpenResponse: t.procedure
    .input(type({ offeringId: 'string', userEmail: 'string.email' }))
    .output(type(AssignmentsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
