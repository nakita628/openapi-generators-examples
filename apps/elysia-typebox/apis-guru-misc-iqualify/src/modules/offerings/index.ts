import { Elysia, t } from 'elysia'
import {
  ActivityAttemptOpenResponseSchema,
  ActivityAttemptOpenResponseFeedbackSchema,
  ActivityAttemptOpenResponseFilesSchema,
  AssessmentSchema,
  AssessmentGroupRequiredSchema,
  AssessmentGroupResponseSchema,
  AssessmentPendingSubmissionSchema,
  AssessmentResponseSchema,
  AssignmentMarkResponseSchema,
  AssignmentsSchema,
  AwardedResponseSchema,
  BadgeSchema,
  BadgeExpirySchema,
  ChannelSchema,
  ChannelRequiredSchema,
  ChannelResponseSchema,
  CommentSchema,
  CriteriaSchema,
  DocumentSchema,
  DocumentResponseSchema,
  ErrorSchema,
  InviteSchema,
  LearnerProgressResponseSchema,
  MarkSchema,
  MarkFeedbackSchema,
  ModerationSchema,
  ModeratorSchema,
  OfferingSchema,
  OfferingActivitiesResponseSchema,
  OfferingMetadataSchema,
  OfferingMetadataResponseSchema,
  OfferingRequiredSchema,
  OfferingUserSchema,
  OfferingUserAddResponseSchema,
  OfferingUserResponseSchema,
  OpenBadgeClassSchema,
  PortfolioActivationsSchema,
  PulseAnswerSchema,
  PulseMCQOptionSchema,
  PulseResponseSchema,
  PulseSpatialOptionSchema,
  QuizMarkResponseSchema,
  SocialNotesResponseSchema,
  SubmissionMarkResponseSchema,
  ThemeResponseSchema,
  UnitReactionsAnalyticsResponseSchema,
  UnitReactionsFeedbackSchema,
  UserSchema,
  UserMetadataSchema,
  UserProfileSchema,
  UserProfileRequestSchema,
  UserResponseSchema,
  HttpPostSchema,
} from '../../components/schemas'
import { OfferingsModel } from './model'

export const offerings = new Elysia()
  .model({
    ActivityAttemptOpenResponse: ActivityAttemptOpenResponseSchema,
    ActivityAttemptOpenResponseFeedback: ActivityAttemptOpenResponseFeedbackSchema,
    ActivityAttemptOpenResponseFiles: ActivityAttemptOpenResponseFilesSchema,
    Assessment: AssessmentSchema,
    AssessmentGroupRequired: AssessmentGroupRequiredSchema,
    AssessmentGroupResponse: AssessmentGroupResponseSchema,
    AssessmentPendingSubmission: AssessmentPendingSubmissionSchema,
    AssessmentResponse: AssessmentResponseSchema,
    AssignmentMarkResponse: AssignmentMarkResponseSchema,
    Assignments: AssignmentsSchema,
    AwardedResponse: AwardedResponseSchema,
    Badge: BadgeSchema,
    BadgeExpiry: BadgeExpirySchema,
    Channel: ChannelSchema,
    ChannelRequired: ChannelRequiredSchema,
    ChannelResponse: ChannelResponseSchema,
    Comment: CommentSchema,
    Criteria: CriteriaSchema,
    Document: DocumentSchema,
    DocumentResponse: DocumentResponseSchema,
    Error: ErrorSchema,
    Invite: InviteSchema,
    LearnerProgressResponse: LearnerProgressResponseSchema,
    Mark: MarkSchema,
    MarkFeedback: MarkFeedbackSchema,
    Moderation: ModerationSchema,
    Moderator: ModeratorSchema,
    Offering: OfferingSchema,
    OfferingActivitiesResponse: OfferingActivitiesResponseSchema,
    OfferingMetadata: OfferingMetadataSchema,
    OfferingMetadataResponse: OfferingMetadataResponseSchema,
    OfferingRequired: OfferingRequiredSchema,
    OfferingUser: OfferingUserSchema,
    OfferingUserAddResponse: OfferingUserAddResponseSchema,
    OfferingUserResponse: OfferingUserResponseSchema,
    OpenBadgeClass: OpenBadgeClassSchema,
    PortfolioActivations: PortfolioActivationsSchema,
    PulseAnswer: PulseAnswerSchema,
    PulseMCQOption: PulseMCQOptionSchema,
    PulseResponse: PulseResponseSchema,
    PulseSpatialOption: PulseSpatialOptionSchema,
    QuizMarkResponse: QuizMarkResponseSchema,
    SocialNotesResponse: SocialNotesResponseSchema,
    SubmissionMarkResponse: SubmissionMarkResponseSchema,
    ThemeResponse: ThemeResponseSchema,
    UnitReactionsAnalyticsResponse: UnitReactionsAnalyticsResponseSchema,
    UnitReactionsFeedback: UnitReactionsFeedbackSchema,
    User: UserSchema,
    UserMetadata: UserMetadataSchema,
    UserProfile: UserProfileSchema,
    UserProfileRequest: UserProfileRequestSchema,
    UserResponse: UserResponseSchema,
    HttpPost: HttpPostSchema,
  })
  .get('/offerings', () => { throw new Error('Not implemented') }, {
    response: { 200: OfferingsModel.getOfferingsResponse200, 401: 'Error', 403: 'Error' },
    detail: {
      tags: ['Offerings'],
      summary: 'Find current, past and future offerings',
      description: 'Responds with all offerings for your organisation.',
      operationId: 'getOfferings',
    },
  })
  .post('/offerings', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OfferingRequired',
    response: {
      201: 'OfferingMetadataResponse',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Offerings'],
      summary: 'Create offering',
      description: 'Creates a new offering.',
      operationId: 'postOfferings',
    },
  })
  .get('/offerings/current', () => { throw new Error('Not implemented') }, {
    response: { 200: OfferingsModel.getOfferingsCurrentResponse200, 401: 'Error', 403: 'Error' },
    detail: {
      tags: ['Offerings'],
      summary: 'Find active offerings',
      description: 'Responds with active offerings for your organisation.',
      operationId: 'getOfferingsCurrent',
    },
  })
  .get('/offerings/future', () => { throw new Error('Not implemented') }, {
    response: { 200: OfferingsModel.getOfferingsFutureResponse200, 401: 'Error', 403: 'Error' },
    detail: {
      tags: ['Offerings'],
      summary: 'Find scheduled offerings',
      description:
        "Responds with scheduled offerings for your organisation. Scheduled offerings have a start date after today's date (inclusive).",
      operationId: 'getOfferingsFuture',
    },
  })
  .get('/offerings/info/:textPattern', ({ params }) => { throw new Error('Not implemented') }, {
    params: OfferingsModel.getOfferingsInfoByTextPatternParams,
    response: {
      200: OfferingsModel.getOfferingsInfoByTextPatternResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Offerings'],
      summary: 'Find offerings where info field matches the specified textPattern',
      description: 'Find offerings where info field matches the specified text pattern.',
      operationId: 'getOfferingsInfoByTextPattern',
    },
  })
  .get('/offerings/past', () => { throw new Error('Not implemented') }, {
    response: { 200: OfferingsModel.getOfferingsPastResponse200, 401: 'Error', 403: 'Error' },
    detail: {
      tags: ['Offerings'],
      summary: 'Find past offerings',
      description: 'Responds with past offerings for your organisation.',
      operationId: 'getOfferingsPast',
    },
  })
  .get('/offerings/summary', ({ query }) => { throw new Error('Not implemented') }, {
    query: OfferingsModel.getOfferingsSummaryQuery,
    response: {
      200: OfferingsModel.getOfferingsSummaryResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
    },
    detail: {
      tags: ['Offerings'],
      summary: 'Offerings summary',
      description: 'Responds with a summary of all offerings for your organisation.',
      operationId: 'getOfferingsSummary',
    },
  })
  .get('/offerings/:offeringId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OfferingsModel.getOfferingsByOfferingIdParams,
    response: { 200: 'OfferingMetadataResponse', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Offerings'],
      summary: 'Find offering by ID',
      description: 'Responds with an offering matching the offeringId.',
      operationId: 'getOfferingsByOfferingId',
    },
  })
  .patch('/offerings/:offeringId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OfferingsModel.patchOfferingsByOfferingIdParams,
    body: 'Offering',
    response: {
      200: 'OfferingMetadataResponse',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Offerings'],
      summary: 'Update offering',
      description: 'Updates the offering.',
      operationId: 'patchOfferingsByOfferingId',
    },
  })
  .get('/offerings/:offeringId/activities/openresponse', ({ params }) => { throw new Error('Not implemented') }, {
    params: OfferingsModel.getOfferingsByOfferingIdActivitiesOpenresponseParams,
    response: {
      200: OfferingsModel.getOfferingsByOfferingIdActivitiesOpenresponseResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Assessment management'],
      summary: "Find offering's activities",
      description: 'Responds with the activities in a specific offering.',
      operationId: 'getOfferingsByOfferingIdActivitiesOpenresponse',
    },
  })
  .get('/offerings/:offeringId/analytics/activities/responses', ({ params }) => { throw new Error('Not implemented') }, {
    params: OfferingsModel.getOfferingsByOfferingIdAnalyticsActivitiesResponsesParams,
    response: {
      200: OfferingsModel.getOfferingsByOfferingIdAnalyticsActivitiesResponsesResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Assessment data'],
      summary: 'Find open response activity attempts',
      description:
        'Responds with all learner activity attempts for open response activities in an offering matching the offeringId.',
      operationId: 'getOfferingsByOfferingIdAnalyticsActivitiesResponses',
    },
  })
  .get('/offerings/:offeringId/analytics/channels/:channelId/comments', ({ params }) => { throw new Error('Not implemented') }, {
    params: OfferingsModel.getOfferingsByOfferingIdAnalyticsChannelsByChannelIdCommentsParams,
    response: {
      200: OfferingsModel.getOfferingsByOfferingIdAnalyticsChannelsByChannelIdCommentsResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Channels'],
      summary: 'Find comments',
      description:
        'Responds with a list of comments made in any posts in a specified channel, within an offering.',
      operationId: 'getOfferingsByOfferingIdAnalyticsChannelsByChannelIdComments',
    },
  })
  .get('/offerings/:offeringId/analytics/channels/:channelId/posts', ({ params }) => { throw new Error('Not implemented') }, {
    params: OfferingsModel.getOfferingsByOfferingIdAnalyticsChannelsByChannelIdPostsParams,
    response: {
      200: OfferingsModel.getOfferingsByOfferingIdAnalyticsChannelsByChannelIdPostsResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Channels'],
      summary: 'Find posts',
      description: 'Responds with a list of posts made in a specified channel, within an offering.',
      operationId: 'getOfferingsByOfferingIdAnalyticsChannelsByChannelIdPosts',
    },
  })
  .get('/offerings/:offeringId/analytics/channels/:channelId/replies', ({ params }) => { throw new Error('Not implemented') }, {
    params: OfferingsModel.getOfferingsByOfferingIdAnalyticsChannelsByChannelIdRepliesParams,
    response: {
      200: OfferingsModel.getOfferingsByOfferingIdAnalyticsChannelsByChannelIdRepliesResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Channels'],
      summary: 'Find replies',
      description:
        'Responds with a list of replies to comments in any posts in a specified channel, within an offering.',
      operationId: 'getOfferingsByOfferingIdAnalyticsChannelsByChannelIdReplies',
    },
  })
  .get('/offerings/:offeringId/analytics/learners-progress', ({ params }) => { throw new Error('Not implemented') }, {
    params: OfferingsModel.getOfferingsByOfferingIdAnalyticsLearnersProgressParams,
    response: {
      200: OfferingsModel.getOfferingsByOfferingIdAnalyticsLearnersProgressResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Learner activity'],
      summary: 'Find learner progress in a specified offering',
      description: 'Responds with all learner progress in the offering.',
      operationId: 'getOfferingsByOfferingIdAnalyticsLearnersProgress',
    },
  })
  .get('/offerings/:offeringId/analytics/marks/assignments', ({ params }) => { throw new Error('Not implemented') }, {
    params: OfferingsModel.getOfferingsByOfferingIdAnalyticsMarksAssignmentsParams,
    response: {
      200: OfferingsModel.getOfferingsByOfferingIdAnalyticsMarksAssignmentsResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Assessment data'],
      summary: 'Find assessment marks',
      description:
        'Responds with all learner assessment marks in an offering matching the offeringId.',
      operationId: 'getOfferingsByOfferingIdAnalyticsMarksAssignments',
    },
  })
  .get('/offerings/:offeringId/analytics/marks/quizzes', ({ params }) => { throw new Error('Not implemented') }, {
    params: OfferingsModel.getOfferingsByOfferingIdAnalyticsMarksQuizzesParams,
    response: {
      200: OfferingsModel.getOfferingsByOfferingIdAnalyticsMarksQuizzesResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Assessment data'],
      summary: 'Find quiz marks',
      description: 'Responds with all learner quiz marks in an offering matching the offeringId.',
      operationId: 'getOfferingsByOfferingIdAnalyticsMarksQuizzes',
    },
  })
  .get('/offerings/:offeringId/analytics/pulses', ({ params }) => { throw new Error('Not implemented') }, {
    params: OfferingsModel.getOfferingsByOfferingIdAnalyticsPulsesParams,
    response: {
      200: OfferingsModel.getOfferingsByOfferingIdAnalyticsPulsesResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Pulses'],
      summary: 'Find all pulse IDs in the specified offering',
      description:
        'Responds with the IDs of all pulses that learners have responded to in a specified offering.',
      operationId: 'getOfferingsByOfferingIdAnalyticsPulses',
    },
  })
  .get('/offerings/:offeringId/analytics/pulses/responses', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OfferingsModel.getOfferingsByOfferingIdAnalyticsPulsesResponsesParams,
    query: OfferingsModel.getOfferingsByOfferingIdAnalyticsPulsesResponsesQuery,
    response: {
      200: OfferingsModel.getOfferingsByOfferingIdAnalyticsPulsesResponsesResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Pulses'],
      summary: 'Find pulses by offeringId',
      description: "Responds with pulse's responses in an offering matching the offeringId.",
      operationId: 'getOfferingsByOfferingIdAnalyticsPulsesResponses',
    },
  })
  .get('/offerings/:offeringId/analytics/pulses/:pulseId/responses', ({ params }) => { throw new Error('Not implemented') }, {
    params: OfferingsModel.getOfferingsByOfferingIdAnalyticsPulsesByPulseIdResponsesParams,
    response: {
      200: OfferingsModel.getOfferingsByOfferingIdAnalyticsPulsesByPulseIdResponsesResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Pulses'],
      summary: 'Find pulses by offeringId and pulseId',
      description:
        "Responds with pulse's responses, matching the pulseId, in an offering matching the offeringId.",
      operationId: 'getOfferingsByOfferingIdAnalyticsPulsesByPulseIdResponses',
    },
  })
  .get('/offerings/:offeringId/analytics/social-notes', ({ params }) => { throw new Error('Not implemented') }, {
    params: OfferingsModel.getOfferingsByOfferingIdAnalyticsSocialNotesParams,
    response: {
      200: OfferingsModel.getOfferingsByOfferingIdAnalyticsSocialNotesResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Learner activity'],
      summary: 'Find shared social notes in an offering',
      description: 'Responds with all shared social notes in a specified offering.',
      operationId: 'getOfferingsByOfferingIdAnalyticsSocialNotes',
    },
  })
  .get('/offerings/:offeringId/analytics/submissions/assignments', ({ params }) => { throw new Error('Not implemented') }, {
    params: OfferingsModel.getOfferingsByOfferingIdAnalyticsSubmissionsAssignmentsParams,
    response: {
      200: OfferingsModel.getOfferingsByOfferingIdAnalyticsSubmissionsAssignmentsResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Assessment data'],
      summary: 'Find submissions to assessments, including marks if any',
      description:
        'Responds with all learner assessment submissions and marks, if any, in an offering matching the offeringId.',
      operationId: 'getOfferingsByOfferingIdAnalyticsSubmissionsAssignments',
    },
  })
  .get(
    '/offerings/:offeringId/analytics/submissions/open-response/:assessmentId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        OfferingsModel.getOfferingsByOfferingIdAnalyticsSubmissionsOpenResponseByAssessmentIdParams,
      response: {
        200: OfferingsModel.getOfferingsByOfferingIdAnalyticsSubmissionsOpenResponseByAssessmentIdResponse200,
        401: 'Error',
        403: 'Error',
        404: 'Error',
      },
      detail: {
        tags: ['Assessment data'],
        summary: 'Find submissions to a specified open response assessment, including marks if any',
        description:
          'Responds with all learner assessment submissions and marks, if any, in a specified open response assessment.',
        operationId: 'getOfferingsByOfferingIdAnalyticsSubmissionsOpenResponseByAssessmentId',
      },
    },
  )
  .get(
    '/offerings/:offeringId/analytics/submissions/:userEmail/assignments/:assessmentId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        OfferingsModel.getOfferingsByOfferingIdAnalyticsSubmissionsByUserEmailAssignmentsByAssessmentIdParams,
      response: {
        200: OfferingsModel.getOfferingsByOfferingIdAnalyticsSubmissionsByUserEmailAssignmentsByAssessmentIdResponse200,
        401: 'Error',
        403: 'Error',
        404: 'Error',
      },
      detail: {
        tags: ['Assessment data'],
        summary: "Find a learner's submission to a specified assessment, including marks if any",
        description:
          "Responds with the learner's assessment submission and any marks for the submission.",
        operationId:
          'getOfferingsByOfferingIdAnalyticsSubmissionsByUserEmailAssignmentsByAssessmentId',
      },
    },
  )
  .get('/offerings/:offeringId/analytics/unit-reactions', ({ params }) => { throw new Error('Not implemented') }, {
    params: OfferingsModel.getOfferingsByOfferingIdAnalyticsUnitReactionsParams,
    response: {
      200: OfferingsModel.getOfferingsByOfferingIdAnalyticsUnitReactionsResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Learner activity'],
      summary: 'Find unit reactions',
      description: 'Responds with user reactions to units in a specified offering.',
      operationId: 'getOfferingsByOfferingIdAnalyticsUnitReactions',
    },
  })
  .get('/offerings/:offeringId/assessments', ({ params }) => { throw new Error('Not implemented') }, {
    params: OfferingsModel.getOfferingsByOfferingIdAssessmentsParams,
    response: {
      200: OfferingsModel.getOfferingsByOfferingIdAssessmentsResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Assessment management'],
      summary: "Find offering's assessments",
      description: 'Responds with all assessments in an offering matching the offeringId.',
      operationId: 'getOfferingsByOfferingIdAssessments',
    },
  })
  .patch('/offerings/:offeringId/assessments/:assessmentId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OfferingsModel.patchOfferingsByOfferingIdAssessmentsByAssessmentIdParams,
    body: 'Assessment',
    response: { 200: 'AssessmentResponse', 400: 'Error', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Assessment management'],
      summary: 'Update assessment details',
      description: 'Updates the assessment details for a specified assessment in an offering.',
      operationId: 'patchOfferingsByOfferingIdAssessmentsByAssessmentId',
    },
  })
  .delete(
    '/offerings/:offeringId/assessments/:assessmentId/documents/:documentId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        OfferingsModel.deleteOfferingsByOfferingIdAssessmentsByAssessmentIdDocumentsByDocumentIdParams,
      response: { 204: t.Void(), 401: 'Error', 403: 'Error', 404: 'Error' },
      detail: {
        tags: ['Assessment management'],
        summary: 'Remove assessment document',
        description:
          'Removes the assessment document file for a specified assessment in an offering.',
        operationId: 'deleteOfferingsByOfferingIdAssessmentsByAssessmentIdDocumentsByDocumentId',
      },
    },
  )
  .patch('/offerings/:offeringId/assessments/:assessmentId/:userEmail', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OfferingsModel.patchOfferingsByOfferingIdAssessmentsByAssessmentIdByUserEmailParams,
    body: OfferingsModel.patchOfferingsByOfferingIdAssessmentsByAssessmentIdByUserEmailBody,
    response: { 204: t.Void(), 400: 'Error', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Assessment management'],
      summary: "Update the due dates for a learner's quiz attempt",
      description:
        "Updates the due dates for a learner's quiz attempt specified by the assessmentId.",
      operationId: 'patchOfferingsByOfferingIdAssessmentsByAssessmentIdByUserEmail',
    },
  })
  .get('/offerings/:offeringId/badges', ({ params }) => { throw new Error('Not implemented') }, {
    params: OfferingsModel.getOfferingsByOfferingIdBadgesParams,
    response: { 200: 'Badge', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Badges'],
      summary: 'Find offering badges',
      description: 'Responds with the badge for an offering matching the offeringId.',
      operationId: 'getOfferingsByOfferingIdBadges',
    },
  })
  .get('/offerings/:offeringId/channels', ({ params }) => { throw new Error('Not implemented') }, {
    params: OfferingsModel.getOfferingsByOfferingIdChannelsParams,
    response: {
      200: OfferingsModel.getOfferingsByOfferingIdChannelsResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Channels'],
      summary: 'Find channels',
      description: 'Responds with a list of channels in an offering.',
      operationId: 'getOfferingsByOfferingIdChannels',
    },
  })
  .post('/offerings/:offeringId/channels', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OfferingsModel.postOfferingsByOfferingIdChannelsParams,
    body: 'ChannelRequired',
    response: { 201: 'ChannelResponse', 400: 'Error', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Channels'],
      summary: 'Add channel',
      description: 'Adds new channel to the specified offering.',
      operationId: 'postOfferingsByOfferingIdChannels',
    },
  })
  .patch('/offerings/:offeringId/channels/:channelId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OfferingsModel.patchOfferingsByOfferingIdChannelsByChannelIdParams,
    body: 'Channel',
    response: { 200: 'ChannelResponse', 400: 'Error', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Channels'],
      summary: 'Update channel',
      description: 'Updates a channel in an offering.',
      operationId: 'patchOfferingsByOfferingIdChannelsByChannelId',
    },
  })
  .get('/offerings/:offeringId/channels/:channelId/learners', ({ params }) => { throw new Error('Not implemented') }, {
    params: OfferingsModel.getOfferingsByOfferingIdChannelsByChannelIdLearnersParams,
    response: { 200: 'ChannelResponse', 400: 'Error', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Channels'],
      summary: 'Find learners in a group channel',
      description: 'Finds all learners in a specified group channel.',
      operationId: 'getOfferingsByOfferingIdChannelsByChannelIdLearners',
    },
  })
  .post('/offerings/:offeringId/channels/:channelId/learners', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OfferingsModel.postOfferingsByOfferingIdChannelsByChannelIdLearnersParams,
    body: OfferingsModel.postOfferingsByOfferingIdChannelsByChannelIdLearnersBody,
    response: { 204: t.Void(), 400: 'Error', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Channels'],
      summary: 'Add learners to a group channel',
      description: 'Adds a learner to a specified group channel.',
      operationId: 'postOfferingsByOfferingIdChannelsByChannelIdLearners',
    },
  })
  .delete('/offerings/:offeringId/channels/:channelId/learners', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OfferingsModel.deleteOfferingsByOfferingIdChannelsByChannelIdLearnersParams,
    body: OfferingsModel.deleteOfferingsByOfferingIdChannelsByChannelIdLearnersBody,
    response: { 204: t.Void(), 400: 'Error', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Channels'],
      summary: 'Remove learners from a group channel',
      description: 'Removes a learner from the specified group channel.',
      operationId: 'deleteOfferingsByOfferingIdChannelsByChannelIdLearners',
    },
  })
  .get('/offerings/:offeringId/groups', ({ params }) => { throw new Error('Not implemented') }, {
    params: OfferingsModel.getOfferingsByOfferingIdGroupsParams,
    response: {
      200: OfferingsModel.getOfferingsByOfferingIdGroupsResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Assessment groups'],
      summary: 'Find assessment groups',
      description: 'Responds with a list of assessment groups in an offering.',
      operationId: 'getOfferingsByOfferingIdGroups',
    },
  })
  .post('/offerings/:offeringId/groups', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OfferingsModel.postOfferingsByOfferingIdGroupsParams,
    body: 'AssessmentGroupRequired',
    response: {
      201: 'AssessmentGroupResponse',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Assessment groups'],
      summary: 'Add an assessment group',
      description: 'Creates a new assessment group in an offering.',
      operationId: 'postOfferingsByOfferingIdGroups',
    },
  })
  .get('/offerings/:offeringId/groups/:groupId/learners', ({ params }) => { throw new Error('Not implemented') }, {
    params: OfferingsModel.getOfferingsByOfferingIdGroupsByGroupIdLearnersParams,
    response: {
      200: OfferingsModel.getOfferingsByOfferingIdGroupsByGroupIdLearnersResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Assessment groups'],
      summary: 'Find learners in an assessment group',
      description: 'Responds with a list of learners in a specified assessment group.',
      operationId: 'getOfferingsByOfferingIdGroupsByGroupIdLearners',
    },
  })
  .post('/offerings/:offeringId/groups/:groupId/learners', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OfferingsModel.postOfferingsByOfferingIdGroupsByGroupIdLearnersParams,
    body: OfferingsModel.postOfferingsByOfferingIdGroupsByGroupIdLearnersBody,
    response: { 201: 'UserResponse', 400: 'Error', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Assessment groups'],
      summary: 'Add a learner to an assessment group',
      description: 'Adds a learner into the specified assessment group.',
      operationId: 'postOfferingsByOfferingIdGroupsByGroupIdLearners',
    },
  })
  .delete('/offerings/:offeringId/groups/:groupId/learners/:userEmail', ({ params }) => { throw new Error('Not implemented') }, {
    params: OfferingsModel.deleteOfferingsByOfferingIdGroupsByGroupIdLearnersByUserEmailParams,
    response: { 204: t.Void(), 400: 'Error', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Assessment groups'],
      summary: 'Remove a learner from an assessment group',
      description: 'Removes a learner from the specified assessment group.',
      operationId: 'deleteOfferingsByOfferingIdGroupsByGroupIdLearnersByUserEmail',
    },
  })
  .get('/offerings/:offeringId/learners/pending-submission', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OfferingsModel.getOfferingsByOfferingIdLearnersPendingSubmissionParams,
    query: OfferingsModel.getOfferingsByOfferingIdLearnersPendingSubmissionQuery,
    response: {
      200: OfferingsModel.getOfferingsByOfferingIdLearnersPendingSubmissionResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Assessment management'],
      summary:
        'Find learners with assessments pending x days before due date within the specified offeringId',
      description:
        'Responds with learners who have one or more assessments due x days before the due date, with each assessment that is due, where x = the number of days specified in the request. The default is 3 days.',
      operationId: 'getOfferingsByOfferingIdLearnersPendingSubmission',
    },
  })
  .put('/offerings/:offeringId/metadata/category', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OfferingsModel.putOfferingsByOfferingIdMetadataCategoryParams,
    body: OfferingsModel.putOfferingsByOfferingIdMetadataCategoryBody,
    response: {
      200: 'OfferingMetadataResponse',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Offering metadata'],
      summary: 'Update offering category metadata',
      description: 'Updates the offering category metadata.',
      operationId: 'putOfferingsByOfferingIdMetadataCategory',
    },
  })
  .put('/offerings/:offeringId/metadata/level', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OfferingsModel.putOfferingsByOfferingIdMetadataLevelParams,
    body: OfferingsModel.putOfferingsByOfferingIdMetadataLevelBody,
    response: {
      200: 'OfferingMetadataResponse',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Offering metadata'],
      summary: 'Update offering level metadata',
      description: 'Updates the offering level metadata.',
      operationId: 'putOfferingsByOfferingIdMetadataLevel',
    },
  })
  .put('/offerings/:offeringId/metadata/tags', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OfferingsModel.putOfferingsByOfferingIdMetadataTagsParams,
    body: OfferingsModel.putOfferingsByOfferingIdMetadataTagsBody,
    response: {
      200: 'OfferingMetadataResponse',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Offering metadata'],
      summary: 'Update offering tags metadata',
      description: 'Updates the offering tags metadata.',
      operationId: 'putOfferingsByOfferingIdMetadataTags',
    },
  })
  .put('/offerings/:offeringId/metadata/topic', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OfferingsModel.putOfferingsByOfferingIdMetadataTopicParams,
    body: OfferingsModel.putOfferingsByOfferingIdMetadataTopicBody,
    response: {
      200: 'OfferingMetadataResponse',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Offering metadata'],
      summary: 'Update offering topic metadata',
      description: 'Updates the offering topic metadata.',
      operationId: 'putOfferingsByOfferingIdMetadataTopic',
    },
  })
  .get('/offerings/:offeringId/users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OfferingsModel.getOfferingsByOfferingIdUsersParams,
    query: OfferingsModel.getOfferingsByOfferingIdUsersQuery,
    response: {
      200: OfferingsModel.getOfferingsByOfferingIdUsersResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Offering learners'],
      summary: "Find offering's users",
      description:
        'Responds with a list of users in the offering (facilitators, learners and markers.).',
      operationId: 'getOfferingsByOfferingIdUsers',
    },
  })
  .post('/offerings/:offeringId/users', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OfferingsModel.postOfferingsByOfferingIdUsersParams,
    body: OfferingsModel.postOfferingsByOfferingIdUsersBody,
    response: {
      201: OfferingsModel.postOfferingsByOfferingIdUsersResponse201,
      207: OfferingsModel.postOfferingsByOfferingIdUsersResponse207,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Offering learners'],
      summary: 'Adds user to the offering',
      description: 'Adds one or more users to the offering.',
      operationId: 'postOfferingsByOfferingIdUsers',
    },
  })
  .get('/offerings/:offeringId/users/:markerEmail/marks', ({ params }) => { throw new Error('Not implemented') }, {
    params: OfferingsModel.getOfferingsByOfferingIdUsersByMarkerEmailMarksParams,
    response: {
      200: OfferingsModel.getOfferingsByOfferingIdUsersByMarkerEmailMarksResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Offering learners'],
      summary: 'Find Learners marked by a coach',
      description: 'Responds with all learners marked by the specified coach.',
      operationId: 'getOfferingsByOfferingIdUsersByMarkerEmailMarks',
    },
  })
  .post('/offerings/:offeringId/users/:markerEmail/marks', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OfferingsModel.postOfferingsByOfferingIdUsersByMarkerEmailMarksParams,
    body: OfferingsModel.postOfferingsByOfferingIdUsersByMarkerEmailMarksBody,
    response: {
      200: OfferingsModel.postOfferingsByOfferingIdUsersByMarkerEmailMarksResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Offering learners'],
      summary: 'Add learners to be marked by a coach',
      description: 'Adds an array of learners to be marked by the specified coach.',
      operationId: 'postOfferingsByOfferingIdUsersByMarkerEmailMarks',
    },
  })
  .delete('/offerings/:offeringId/users/:markerEmail/marks', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OfferingsModel.deleteOfferingsByOfferingIdUsersByMarkerEmailMarksParams,
    body: OfferingsModel.deleteOfferingsByOfferingIdUsersByMarkerEmailMarksBody,
    response: {
      200: OfferingsModel.deleteOfferingsByOfferingIdUsersByMarkerEmailMarksResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Offering learners'],
      summary: "Remove learners from coach's marking list",
      description: "Removes an array of learners from coach's marking list.",
      operationId: 'deleteOfferingsByOfferingIdUsersByMarkerEmailMarks',
    },
  })
  .delete('/offerings/:offeringId/users/:markerEmail', ({ params }) => { throw new Error('Not implemented') }, {
    params: OfferingsModel.deleteOfferingsByOfferingIdUsersByMarkerEmailParams,
    response: { 204: t.Void(), 400: 'Error', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Offering learners'],
      summary: 'Removes user from the offering',
      description: 'Removes a user from the offering.',
      operationId: 'deleteOfferingsByOfferingIdUsersByMarkerEmail',
    },
  })
  .delete(
    '/offerings/:offeringId/users/:markerEmail/assessments/:assessmentId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        OfferingsModel.deleteOfferingsByOfferingIdUsersByMarkerEmailAssessmentsByAssessmentIdParams,
      response: { 204: t.Void(), 400: 'Error', 401: 'Error', 403: 'Error', 404: 'Error' },
      detail: {
        tags: ['Assessment management'],
        summary: "Reset user's assessment to draft state",
        description: "Resets the user's submitted assessment to a draft state.",
        operationId: 'deleteOfferingsByOfferingIdUsersByMarkerEmailAssessmentsByAssessmentId',
      },
    },
  )
  .post('/offerings/:offeringId/users/:markerEmail/badges/award', ({ params }) => { throw new Error('Not implemented') }, {
    params: OfferingsModel.postOfferingsByOfferingIdUsersByMarkerEmailBadgesAwardParams,
    response: { 201: 'AwardedResponse', 400: 'Error', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Badges'],
      summary: 'Award badge',
      description: 'Awards a badge to a user in the offering.',
      operationId: 'postOfferingsByOfferingIdUsersByMarkerEmailBadgesAward',
    },
  })
  .get('/offerings/:offeringId/users/:markerEmail/submissions/open-response', ({ params }) => { throw new Error('Not implemented') }, {
    params: OfferingsModel.getOfferingsByOfferingIdUsersByMarkerEmailSubmissionsOpenResponseParams,
    response: {
      200: OfferingsModel.getOfferingsByOfferingIdUsersByMarkerEmailSubmissionsOpenResponseResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Assessment management'],
      summary: "Find learner's open response assessment submissions",
      description:
        'Responds with open response assessment submissions by a learner in an offering.',
      operationId: 'getOfferingsByOfferingIdUsersByMarkerEmailSubmissionsOpenResponse',
    },
  })
