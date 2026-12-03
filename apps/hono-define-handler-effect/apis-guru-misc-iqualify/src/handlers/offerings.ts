import { Hono } from 'hono'
import {
  getOfferingsHandler,
  postOfferingsHandler,
  getOfferingsCurrentHandler,
  getOfferingsFutureHandler,
  getOfferingsInfoTextPatternHandler,
  getOfferingsPastHandler,
  getOfferingsSummaryHandler,
  getOfferingsOfferingIdHandler,
  patchOfferingsOfferingIdHandler,
  getOfferingsOfferingIdActivitiesOpenresponseHandler,
  getOfferingsOfferingIdAnalyticsActivitiesResponsesHandler,
  getOfferingsOfferingIdAnalyticsChannelsChannelIdCommentsHandler,
  getOfferingsOfferingIdAnalyticsChannelsChannelIdPostsHandler,
  getOfferingsOfferingIdAnalyticsChannelsChannelIdRepliesHandler,
  getOfferingsOfferingIdAnalyticsLearnersProgressHandler,
  getOfferingsOfferingIdAnalyticsMarksAssignmentsHandler,
  getOfferingsOfferingIdAnalyticsMarksQuizzesHandler,
  getOfferingsOfferingIdAnalyticsPulsesHandler,
  getOfferingsOfferingIdAnalyticsPulsesResponsesHandler,
  getOfferingsOfferingIdAnalyticsPulsesPulseIdResponsesHandler,
  getOfferingsOfferingIdAnalyticsSocialNotesHandler,
  getOfferingsOfferingIdAnalyticsSubmissionsAssignmentsHandler,
  getOfferingsOfferingIdAnalyticsSubmissionsOpenResponseAssessmentIdHandler,
  getOfferingsOfferingIdAnalyticsSubmissionsUserEmailAssignmentsAssessmentIdHandler,
  getOfferingsOfferingIdAnalyticsUnitReactionsHandler,
  getOfferingsOfferingIdAssessmentsHandler,
  patchOfferingsOfferingIdAssessmentsAssessmentIdHandler,
  deleteOfferingsOfferingIdAssessmentsAssessmentIdDocumentsDocumentIdHandler,
  patchOfferingsOfferingIdAssessmentsAssessmentIdUserEmailHandler,
  getOfferingsOfferingIdBadgesHandler,
  getOfferingsOfferingIdChannelsHandler,
  postOfferingsOfferingIdChannelsHandler,
  patchOfferingsOfferingIdChannelsChannelIdHandler,
  getOfferingsOfferingIdChannelsChannelIdLearnersHandler,
  postOfferingsOfferingIdChannelsChannelIdLearnersHandler,
  deleteOfferingsOfferingIdChannelsChannelIdLearnersHandler,
  getOfferingsOfferingIdGroupsHandler,
  postOfferingsOfferingIdGroupsHandler,
  getOfferingsOfferingIdGroupsGroupIdLearnersHandler,
  postOfferingsOfferingIdGroupsGroupIdLearnersHandler,
  deleteOfferingsOfferingIdGroupsGroupIdLearnersUserEmailHandler,
  getOfferingsOfferingIdLearnersPendingSubmissionHandler,
  putOfferingsOfferingIdMetadataCategoryHandler,
  putOfferingsOfferingIdMetadataLevelHandler,
  putOfferingsOfferingIdMetadataTagsHandler,
  putOfferingsOfferingIdMetadataTopicHandler,
  getOfferingsOfferingIdUsersHandler,
  postOfferingsOfferingIdUsersHandler,
  getOfferingsOfferingIdUsersMarkerEmailMarksHandler,
  postOfferingsOfferingIdUsersMarkerEmailMarksHandler,
  deleteOfferingsOfferingIdUsersMarkerEmailMarksHandler,
  deleteOfferingsOfferingIdUsersUserEmailHandler,
  deleteOfferingsOfferingIdUsersUserEmailAssessmentsAssessmentIdHandler,
  postOfferingsOfferingIdUsersUserEmailBadgesAwardHandler,
  getOfferingsOfferingIdUsersUserEmailSubmissionsOpenResponseHandler,
} from '../routes'

export const offeringsHandler = new Hono()
  .get(
    '/offerings',
    getOfferingsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/offerings',
    postOfferingsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/offerings/current',
    getOfferingsCurrentHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/offerings/future',
    getOfferingsFutureHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/offerings/info/:textPattern',
    getOfferingsInfoTextPatternHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/offerings/past',
    getOfferingsPastHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/offerings/summary',
    getOfferingsSummaryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/offerings/:offeringId',
    getOfferingsOfferingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/offerings/:offeringId',
    patchOfferingsOfferingIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/offerings/:offeringId/activities/openresponse',
    getOfferingsOfferingIdActivitiesOpenresponseHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/offerings/:offeringId/analytics/activities/responses',
    getOfferingsOfferingIdAnalyticsActivitiesResponsesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/offerings/:offeringId/analytics/channels/:channelId/comments',
    getOfferingsOfferingIdAnalyticsChannelsChannelIdCommentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/offerings/:offeringId/analytics/channels/:channelId/posts',
    getOfferingsOfferingIdAnalyticsChannelsChannelIdPostsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/offerings/:offeringId/analytics/channels/:channelId/replies',
    getOfferingsOfferingIdAnalyticsChannelsChannelIdRepliesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/offerings/:offeringId/analytics/learners-progress',
    getOfferingsOfferingIdAnalyticsLearnersProgressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/offerings/:offeringId/analytics/marks/assignments',
    getOfferingsOfferingIdAnalyticsMarksAssignmentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/offerings/:offeringId/analytics/marks/quizzes',
    getOfferingsOfferingIdAnalyticsMarksQuizzesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/offerings/:offeringId/analytics/pulses',
    getOfferingsOfferingIdAnalyticsPulsesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/offerings/:offeringId/analytics/pulses/responses',
    getOfferingsOfferingIdAnalyticsPulsesResponsesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/offerings/:offeringId/analytics/pulses/:pulseId/responses',
    getOfferingsOfferingIdAnalyticsPulsesPulseIdResponsesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/offerings/:offeringId/analytics/social-notes',
    getOfferingsOfferingIdAnalyticsSocialNotesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/offerings/:offeringId/analytics/submissions/assignments',
    getOfferingsOfferingIdAnalyticsSubmissionsAssignmentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/offerings/:offeringId/analytics/submissions/open-response/:assessmentId',
    getOfferingsOfferingIdAnalyticsSubmissionsOpenResponseAssessmentIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/offerings/:offeringId/analytics/submissions/:userEmail/assignments/:assessmentId',
    getOfferingsOfferingIdAnalyticsSubmissionsUserEmailAssignmentsAssessmentIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/offerings/:offeringId/analytics/unit-reactions',
    getOfferingsOfferingIdAnalyticsUnitReactionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/offerings/:offeringId/assessments',
    getOfferingsOfferingIdAssessmentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/offerings/:offeringId/assessments/:assessmentId',
    patchOfferingsOfferingIdAssessmentsAssessmentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/offerings/:offeringId/assessments/:assessmentId/documents/:documentId',
    deleteOfferingsOfferingIdAssessmentsAssessmentIdDocumentsDocumentIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/offerings/:offeringId/assessments/:assessmentId/:userEmail',
    patchOfferingsOfferingIdAssessmentsAssessmentIdUserEmailHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/offerings/:offeringId/badges',
    getOfferingsOfferingIdBadgesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/offerings/:offeringId/channels',
    getOfferingsOfferingIdChannelsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/offerings/:offeringId/channels',
    postOfferingsOfferingIdChannelsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/offerings/:offeringId/channels/:channelId',
    patchOfferingsOfferingIdChannelsChannelIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/offerings/:offeringId/channels/:channelId/learners',
    getOfferingsOfferingIdChannelsChannelIdLearnersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/offerings/:offeringId/channels/:channelId/learners',
    postOfferingsOfferingIdChannelsChannelIdLearnersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/offerings/:offeringId/channels/:channelId/learners',
    deleteOfferingsOfferingIdChannelsChannelIdLearnersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/offerings/:offeringId/groups',
    getOfferingsOfferingIdGroupsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/offerings/:offeringId/groups',
    postOfferingsOfferingIdGroupsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/offerings/:offeringId/groups/:groupId/learners',
    getOfferingsOfferingIdGroupsGroupIdLearnersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/offerings/:offeringId/groups/:groupId/learners',
    postOfferingsOfferingIdGroupsGroupIdLearnersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/offerings/:offeringId/groups/:groupId/learners/:userEmail',
    deleteOfferingsOfferingIdGroupsGroupIdLearnersUserEmailHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/offerings/:offeringId/learners/pending-submission',
    getOfferingsOfferingIdLearnersPendingSubmissionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/offerings/:offeringId/metadata/category',
    putOfferingsOfferingIdMetadataCategoryHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/offerings/:offeringId/metadata/level',
    putOfferingsOfferingIdMetadataLevelHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/offerings/:offeringId/metadata/tags',
    putOfferingsOfferingIdMetadataTagsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/offerings/:offeringId/metadata/topic',
    putOfferingsOfferingIdMetadataTopicHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/offerings/:offeringId/users',
    getOfferingsOfferingIdUsersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/offerings/:offeringId/users',
    postOfferingsOfferingIdUsersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/offerings/:offeringId/users/:markerEmail/marks',
    getOfferingsOfferingIdUsersMarkerEmailMarksHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/offerings/:offeringId/users/:markerEmail/marks',
    postOfferingsOfferingIdUsersMarkerEmailMarksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/offerings/:offeringId/users/:markerEmail/marks',
    deleteOfferingsOfferingIdUsersMarkerEmailMarksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/offerings/:offeringId/users/:userEmail',
    deleteOfferingsOfferingIdUsersUserEmailHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/offerings/:offeringId/users/:userEmail/assessments/:assessmentId',
    deleteOfferingsOfferingIdUsersUserEmailAssessmentsAssessmentIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/offerings/:offeringId/users/:userEmail/badges/award',
    postOfferingsOfferingIdUsersUserEmailBadgesAwardHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/offerings/:offeringId/users/:userEmail/submissions/open-response',
    getOfferingsOfferingIdUsersUserEmailSubmissionsOpenResponseHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
