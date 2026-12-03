import { Elysia } from 'elysia'
import {
  ClassRolesSchema,
  FlatErrorResponseSchema,
  GroupSchema,
  GroupDetailsSchema,
  GroupTypeSchema,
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
import { GroupsModel } from './model'

export const groups = new Elysia()
  .model({
    ClassRoles: ClassRolesSchema,
    FlatErrorResponse: FlatErrorResponseSchema,
    Group: GroupSchema,
    GroupDetails: GroupDetailsSchema,
    GroupType: GroupTypeSchema,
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
  .get('/groups/:group', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.getGroupDetailsParams,
    response: { 200: 'GroupDetails', default: 'FlatErrorResponse' },
    detail: {
      tags: ['Group'],
      summary: 'Get group information',
      operationId: 'getGroupDetails',
      security: [
        {
          OAuth2: [
            'edu.admin',
            'edu.admin.users',
            'edu.admin.users.readonly',
            'edu.classes',
            'edu.classes.readonly',
          ],
        },
      ],
    },
  })
  .get('/groups/:group/scores', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.getGroupScoresParams,
    query: GroupsModel.getGroupScoresQuery,
    response: { 200: GroupsModel.getGroupScoresResponse200, default: 'FlatErrorResponse' },
    detail: {
      tags: ['Group', 'Score'],
      summary: "List group's scores",
      description: 'Get the list of scores shared with a group.\n',
      operationId: 'getGroupScores',
      security: [{ OAuth2: ['scores', 'scores.readonly'] }],
    },
  })
  .get('/groups/:group/users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.listGroupUsersParams,
    query: GroupsModel.listGroupUsersQuery,
    response: { 200: GroupsModel.listGroupUsersResponse200, default: 'FlatErrorResponse' },
    detail: {
      tags: ['Group'],
      summary: "List group's users",
      operationId: 'listGroupUsers',
      security: [
        {
          OAuth2: [
            'edu.admin',
            'edu.admin.users',
            'edu.admin.users.readonly',
            'edu.classes',
            'edu.classes.readonly',
          ],
        },
      ],
    },
  })
