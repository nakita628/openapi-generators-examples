import { t, type UnwrapSchema } from 'elysia'
import {
  ActivityAttemptOpenResponseSchema,
  AssessmentGroupResponseSchema,
  AssessmentPendingSubmissionSchema,
  AssessmentResponseSchema,
  AssignmentMarkResponseSchema,
  AssignmentsSchema,
  ChannelResponseSchema,
  CommentSchema,
  ErrorSchema,
  LearnerProgressResponseSchema,
  OfferingActivitiesResponseSchema,
  OfferingMetadataResponseSchema,
  OfferingUserSchema,
  OfferingUserAddResponseSchema,
  OfferingUserResponseSchema,
  PortfolioActivationsSchema,
  PulseResponseSchema,
  QuizMarkResponseSchema,
  SocialNotesResponseSchema,
  SubmissionMarkResponseSchema,
  UnitReactionsAnalyticsResponseSchema,
  UserResponseSchema,
  HttpPostSchema,
} from '../../components/schemas'

export const OfferingsModel = {
  getOfferingsResponse200: t.Array(OfferingMetadataResponseSchema, { title: 'Offerings' }),
  getOfferingsCurrentResponse200: t.Array(OfferingMetadataResponseSchema, { title: 'Offerings' }),
  getOfferingsFutureResponse200: t.Array(OfferingMetadataResponseSchema, { title: 'Offerings' }),
  getOfferingsInfoByTextPatternParams: t.Object({ textPattern: t.String() }),
  getOfferingsInfoByTextPatternResponse200: t.Array(PortfolioActivationsSchema, {
    title: 'Offerings',
  }),
  getOfferingsPastResponse200: t.Array(OfferingMetadataResponseSchema, { title: 'Offerings' }),
  getOfferingsSummaryQuery: t.Object({
    $top: t.Optional(t.String({ default: '50' })),
    $orderby: t.Optional(t.String()),
    $filter: t.Optional(t.String()),
  }),
  getOfferingsSummaryResponse200: t.Array(PortfolioActivationsSchema, { title: 'Offerings' }),
  getOfferingsByOfferingIdParams: t.Object({ offeringId: t.String() }),
  patchOfferingsByOfferingIdParams: t.Object({ offeringId: t.String() }),
  getOfferingsByOfferingIdActivitiesOpenresponseParams: t.Object({ offeringId: t.String() }),
  getOfferingsByOfferingIdActivitiesOpenresponseResponse200: t.Array(
    OfferingActivitiesResponseSchema,
    { title: 'Activities' },
  ),
  getOfferingsByOfferingIdAnalyticsActivitiesResponsesParams: t.Object({ offeringId: t.String() }),
  getOfferingsByOfferingIdAnalyticsActivitiesResponsesResponse200: t.Array(
    ActivityAttemptOpenResponseSchema,
    { title: 'OfferingActivityAttemptOpenResponses' },
  ),
  getOfferingsByOfferingIdAnalyticsChannelsByChannelIdCommentsParams: t.Object({
    offeringId: t.String(),
    channelId: t.String(),
  }),
  getOfferingsByOfferingIdAnalyticsChannelsByChannelIdCommentsResponse200: t.Array(CommentSchema, {
    title: 'Comments',
  }),
  getOfferingsByOfferingIdAnalyticsChannelsByChannelIdPostsParams: t.Object({
    offeringId: t.String(),
    channelId: t.String(),
  }),
  getOfferingsByOfferingIdAnalyticsChannelsByChannelIdPostsResponse200: t.Array(HttpPostSchema, {
    title: 'Posts',
  }),
  getOfferingsByOfferingIdAnalyticsChannelsByChannelIdRepliesParams: t.Object({
    offeringId: t.String(),
    channelId: t.String(),
  }),
  getOfferingsByOfferingIdAnalyticsChannelsByChannelIdRepliesResponse200: t.Array(CommentSchema, {
    title: 'Comments',
  }),
  getOfferingsByOfferingIdAnalyticsLearnersProgressParams: t.Object({ offeringId: t.String() }),
  getOfferingsByOfferingIdAnalyticsLearnersProgressResponse200: t.Array(
    LearnerProgressResponseSchema,
    { title: 'LearnersProgress' },
  ),
  getOfferingsByOfferingIdAnalyticsMarksAssignmentsParams: t.Object({ offeringId: t.String() }),
  getOfferingsByOfferingIdAnalyticsMarksAssignmentsResponse200: t.Array(
    AssignmentMarkResponseSchema,
    { title: 'AssignmentsMarks' },
  ),
  getOfferingsByOfferingIdAnalyticsMarksQuizzesParams: t.Object({ offeringId: t.String() }),
  getOfferingsByOfferingIdAnalyticsMarksQuizzesResponse200: t.Array(QuizMarkResponseSchema, {
    title: 'QuizzesMarks',
  }),
  getOfferingsByOfferingIdAnalyticsPulsesParams: t.Object({ offeringId: t.String() }),
  getOfferingsByOfferingIdAnalyticsPulsesResponse200: t.Array(t.String()),
  getOfferingsByOfferingIdAnalyticsPulsesResponsesParams: t.Object({ offeringId: t.String() }),
  getOfferingsByOfferingIdAnalyticsPulsesResponsesQuery: t.Object({
    pulseType: t.Optional(
      t.UnionEnum(
        ['submit_text', 'MCQ', 'spatial_triangular', 'spatial_planar', 'spatial_linear'],
        { default: undefined },
      ),
    ),
    responseTime: t.Optional(t.Union([t.String({ minLength: 1 }), t.Array(t.String())])),
  }),
  getOfferingsByOfferingIdAnalyticsPulsesResponsesResponse200: t.Array(PulseResponseSchema, {
    title: 'Pulses',
  }),
  getOfferingsByOfferingIdAnalyticsPulsesByPulseIdResponsesParams: t.Object({
    offeringId: t.String(),
    pulseId: t.String(),
  }),
  getOfferingsByOfferingIdAnalyticsPulsesByPulseIdResponsesResponse200: t.Array(
    PulseResponseSchema,
    { title: 'Pulses' },
  ),
  getOfferingsByOfferingIdAnalyticsSocialNotesParams: t.Object({ offeringId: t.String() }),
  getOfferingsByOfferingIdAnalyticsSocialNotesResponse200: t.Array(SocialNotesResponseSchema, {
    title: 'OfferingSocialNotes',
  }),
  getOfferingsByOfferingIdAnalyticsSubmissionsAssignmentsParams: t.Object({
    offeringId: t.String(),
  }),
  getOfferingsByOfferingIdAnalyticsSubmissionsAssignmentsResponse200: t.Array(
    AssignmentMarkResponseSchema,
    { title: 'AssignmentsSubmissions' },
  ),
  getOfferingsByOfferingIdAnalyticsSubmissionsOpenResponseByAssessmentIdParams: t.Object({
    offeringId: t.String(),
    assessmentId: t.String(),
  }),
  getOfferingsByOfferingIdAnalyticsSubmissionsOpenResponseByAssessmentIdResponse200: t.Array(
    SubmissionMarkResponseSchema,
    { title: 'SubmissionMarkResponse' },
  ),
  getOfferingsByOfferingIdAnalyticsSubmissionsByUserEmailAssignmentsByAssessmentIdParams: t.Object({
    offeringId: t.String(),
    userEmail: t.String({ format: 'email' }),
    assessmentId: t.String(),
  }),
  getOfferingsByOfferingIdAnalyticsSubmissionsByUserEmailAssignmentsByAssessmentIdResponse200:
    t.Array(SubmissionMarkResponseSchema, { title: 'SubmissionMarkResponse' }),
  getOfferingsByOfferingIdAnalyticsUnitReactionsParams: t.Object({ offeringId: t.String() }),
  getOfferingsByOfferingIdAnalyticsUnitReactionsResponse200: t.Array(
    UnitReactionsAnalyticsResponseSchema,
    { title: 'UnitReactiosAnalytics' },
  ),
  getOfferingsByOfferingIdAssessmentsParams: t.Object({ offeringId: t.String() }),
  getOfferingsByOfferingIdAssessmentsResponse200: t.Array(AssessmentResponseSchema, {
    title: 'Assessments',
  }),
  patchOfferingsByOfferingIdAssessmentsByAssessmentIdParams: t.Object({
    offeringId: t.String(),
    assessmentId: t.String(),
  }),
  deleteOfferingsByOfferingIdAssessmentsByAssessmentIdDocumentsByDocumentIdParams: t.Object({
    offeringId: t.String(),
    assessmentId: t.String(),
    documentId: t.String(),
  }),
  patchOfferingsByOfferingIdAssessmentsByAssessmentIdByUserEmailParams: t.Object({
    offeringId: t.String(),
    assessmentId: t.String(),
    userEmail: t.String({ format: 'email' }),
  }),
  patchOfferingsByOfferingIdAssessmentsByAssessmentIdByUserEmailBody: t.Object(
    { dueDate: t.Optional(t.Date()) },
    { additionalProperties: false },
  ),
  getOfferingsByOfferingIdBadgesParams: t.Object({ offeringId: t.String() }),
  getOfferingsByOfferingIdChannelsParams: t.Object({ offeringId: t.String() }),
  getOfferingsByOfferingIdChannelsResponse200: t.Array(ChannelResponseSchema, {
    title: 'List of channels in a offering',
  }),
  postOfferingsByOfferingIdChannelsParams: t.Object({ offeringId: t.String() }),
  patchOfferingsByOfferingIdChannelsByChannelIdParams: t.Object({
    offeringId: t.String(),
    channelId: t.String(),
  }),
  getOfferingsByOfferingIdChannelsByChannelIdLearnersParams: t.Object({
    offeringId: t.String(),
    channelId: t.String(),
  }),
  postOfferingsByOfferingIdChannelsByChannelIdLearnersParams: t.Object({
    offeringId: t.String(),
    channelId: t.String(),
  }),
  postOfferingsByOfferingIdChannelsByChannelIdLearnersBody: t.Object(
    { email: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  deleteOfferingsByOfferingIdChannelsByChannelIdLearnersParams: t.Object({
    offeringId: t.String(),
    channelId: t.String(),
  }),
  deleteOfferingsByOfferingIdChannelsByChannelIdLearnersBody: t.Object(
    { email: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  getOfferingsByOfferingIdGroupsParams: t.Object({ offeringId: t.String() }),
  getOfferingsByOfferingIdGroupsResponse200: t.Array(AssessmentGroupResponseSchema, {
    title: 'List of assessment groups in an offering',
  }),
  postOfferingsByOfferingIdGroupsParams: t.Object({ offeringId: t.String() }),
  getOfferingsByOfferingIdGroupsByGroupIdLearnersParams: t.Object({
    offeringId: t.String(),
    groupId: t.String({ pattern: '^[0-9a-fA-F]{24}$' }),
  }),
  getOfferingsByOfferingIdGroupsByGroupIdLearnersResponse200: t.Array(UserResponseSchema, {
    title: 'List of learners',
  }),
  postOfferingsByOfferingIdGroupsByGroupIdLearnersParams: t.Object({
    offeringId: t.String(),
    groupId: t.String({ pattern: '^[0-9a-fA-F]{24}$' }),
  }),
  postOfferingsByOfferingIdGroupsByGroupIdLearnersBody: t.Object({ email: t.Optional(t.String()) }),
  deleteOfferingsByOfferingIdGroupsByGroupIdLearnersByUserEmailParams: t.Object({
    offeringId: t.String(),
    groupId: t.String({ pattern: '^[0-9a-fA-F]{24}$' }),
    userEmail: t.String({ format: 'email' }),
  }),
  getOfferingsByOfferingIdLearnersPendingSubmissionParams: t.Object({ offeringId: t.String() }),
  getOfferingsByOfferingIdLearnersPendingSubmissionQuery: t.Object({
    days: t.Optional(t.String()),
  }),
  getOfferingsByOfferingIdLearnersPendingSubmissionResponse200: t.Array(
    AssessmentPendingSubmissionSchema,
    { title: 'Assessments' },
  ),
  putOfferingsByOfferingIdMetadataCategoryParams: t.Object({ offeringId: t.String() }),
  putOfferingsByOfferingIdMetadataCategoryBody: t.Object(
    { category: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  putOfferingsByOfferingIdMetadataLevelParams: t.Object({ offeringId: t.String() }),
  putOfferingsByOfferingIdMetadataLevelBody: t.Object(
    { level: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  putOfferingsByOfferingIdMetadataTagsParams: t.Object({ offeringId: t.String() }),
  putOfferingsByOfferingIdMetadataTagsBody: t.Object(
    { tags: t.Optional(t.Array(t.String())) },
    { additionalProperties: false },
  ),
  putOfferingsByOfferingIdMetadataTopicParams: t.Object({ offeringId: t.String() }),
  putOfferingsByOfferingIdMetadataTopicBody: t.Object(
    { topic: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  getOfferingsByOfferingIdUsersParams: t.Object({ offeringId: t.String() }),
  getOfferingsByOfferingIdUsersQuery: t.Object({
    facilitators: t.Optional(t.UnionEnum(['true', 'false'], { default: 'true' })),
    learners: t.Optional(t.UnionEnum(['true', 'false'], { default: 'true' })),
    markers: t.Optional(t.UnionEnum(['true', 'false'], { default: 'true' })),
  }),
  getOfferingsByOfferingIdUsersResponse200: t.Array(OfferingUserResponseSchema, {
    title: "offering's users",
  }),
  postOfferingsByOfferingIdUsersParams: t.Object({ offeringId: t.String() }),
  postOfferingsByOfferingIdUsersBody: t.Array(OfferingUserSchema, {
    title: 'users to be added to the offering.',
  }),
  postOfferingsByOfferingIdUsersResponse201: t.Array(OfferingUserAddResponseSchema),
  postOfferingsByOfferingIdUsersResponse207: t.Array(
    t.Union([OfferingUserAddResponseSchema, ErrorSchema]),
  ),
  getOfferingsByOfferingIdUsersByMarkerEmailMarksParams: t.Object({
    offeringId: t.String(),
    markerEmail: t.String(),
  }),
  getOfferingsByOfferingIdUsersByMarkerEmailMarksResponse200: t.Array(OfferingUserSchema, {
    title: 'learners marked by the marker',
  }),
  postOfferingsByOfferingIdUsersByMarkerEmailMarksParams: t.Object({
    offeringId: t.String(),
    markerEmail: t.String(),
  }),
  postOfferingsByOfferingIdUsersByMarkerEmailMarksBody: t.Array(t.String()),
  postOfferingsByOfferingIdUsersByMarkerEmailMarksResponse200: t.Array(OfferingUserSchema, {
    title: 'learners marked by the marker',
  }),
  deleteOfferingsByOfferingIdUsersByMarkerEmailMarksParams: t.Object({
    offeringId: t.String(),
    markerEmail: t.String(),
  }),
  deleteOfferingsByOfferingIdUsersByMarkerEmailMarksBody: t.Array(t.String()),
  deleteOfferingsByOfferingIdUsersByMarkerEmailMarksResponse200: t.Array(OfferingUserSchema, {
    title: 'learners marked by the marker',
  }),
  deleteOfferingsByOfferingIdUsersByMarkerEmailParams: t.Object({
    offeringId: t.String(),
    markerEmail: t.String({ format: 'email' }),
  }),
  deleteOfferingsByOfferingIdUsersByMarkerEmailAssessmentsByAssessmentIdParams: t.Object({
    offeringId: t.String(),
    markerEmail: t.String({ format: 'email' }),
    assessmentId: t.String(),
  }),
  postOfferingsByOfferingIdUsersByMarkerEmailBadgesAwardParams: t.Object({
    offeringId: t.String(),
    markerEmail: t.String({ format: 'email' }),
  }),
  getOfferingsByOfferingIdUsersByMarkerEmailSubmissionsOpenResponseParams: t.Object({
    offeringId: t.String(),
    markerEmail: t.String({ format: 'email' }),
  }),
  getOfferingsByOfferingIdUsersByMarkerEmailSubmissionsOpenResponseResponse200: t.Array(
    AssignmentsSchema,
    { title: "user's assignments" },
  ),
} as const

export type OfferingsModel = {
  [k in keyof typeof OfferingsModel]: UnwrapSchema<(typeof OfferingsModel)[k]>
}
