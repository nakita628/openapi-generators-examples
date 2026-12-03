import { Elysia } from 'elysia'
import {
  ClassRolesSchema,
  FlatErrorResponseSchema,
  GroupSchema,
  OrganizationRolesSchema,
  ResourceCollaboratorSchema,
  ResourceRightsSchema,
  ScoreCommentsCountsSchema,
  ScoreCreationTypeSchema,
  ScoreDetailsSchema,
  ScoreLicenseSchema,
  ScoreLikesCountsSchema,
  ScorePlaysCountsSchema,
  ScorePrivacySchema,
  ScoreSummarySchema,
  ScoreViewsCountsSchema,
  UserBasicsSchema,
  UserPublicSchema,
  UserPublicSummarySchema,
} from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({
    ClassRoles: ClassRolesSchema,
    FlatErrorResponse: FlatErrorResponseSchema,
    Group: GroupSchema,
    OrganizationRoles: OrganizationRolesSchema,
    ResourceCollaborator: ResourceCollaboratorSchema,
    ResourceRights: ResourceRightsSchema,
    ScoreCommentsCounts: ScoreCommentsCountsSchema,
    ScoreCreationType: ScoreCreationTypeSchema,
    ScoreDetails: ScoreDetailsSchema,
    ScoreLicense: ScoreLicenseSchema,
    ScoreLikesCounts: ScoreLikesCountsSchema,
    ScorePlaysCounts: ScorePlaysCountsSchema,
    ScorePrivacy: ScorePrivacySchema,
    ScoreSummary: ScoreSummarySchema,
    ScoreViewsCounts: ScoreViewsCountsSchema,
    UserBasics: UserBasicsSchema,
    UserPublic: UserPublicSchema,
    UserPublicSummary: UserPublicSummarySchema,
  })
  .get('/users/:user', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUserParams,
    response: { 200: 'UserPublic', default: 'FlatErrorResponse' },
    detail: {
      tags: ['User'],
      summary: 'Get a public user profile',
      description: 'Get a public profile of a Flat User.\n',
      operationId: 'getUser',
      security: [{ OAuth2: ['account.public_profile', 'account.education_profile'] }],
    },
  })
  .get('/users/:user/likes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.gerUserLikesParams,
    query: UsersModel.gerUserLikesQuery,
    response: { 200: UsersModel.gerUserLikesResponse200, default: 'FlatErrorResponse' },
    detail: {
      tags: ['User', 'Score'],
      summary: 'List liked scores',
      operationId: 'gerUserLikes',
      security: [{ OAuth2: ['account.public_profile'] }],
    },
  })
  .get('/users/:user/scores', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUserScoresParams,
    query: UsersModel.getUserScoresQuery,
    response: { 200: UsersModel.getUserScoresResponse200, default: 'FlatErrorResponse' },
    detail: {
      tags: ['User', 'Score'],
      summary: "List user's scores",
      description:
        'Get the list of public scores owned by a User.\n\n**DEPRECATED**: Please note that the current behavior will be deprecrated on **2019-01-01**.\nThis method will no longer list private and shared scores, but only public scores of a Flat account.\nIf you want to access to private scores, please use the [Collections API](#tag/Collection) instead.\n',
      operationId: 'getUserScores',
      security: [{ OAuth2: ['scores', 'scores.readonly'] }],
    },
  })
