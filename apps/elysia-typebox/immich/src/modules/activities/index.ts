import { Elysia, t } from 'elysia'
import {
  ActivityCreateDtoSchema,
  ActivityResponseDtoSchema,
  ActivityStatisticsResponseDtoSchema,
  ReactionTypeSchema,
  UserAvatarColorSchema,
  UserResponseDtoSchema,
} from '../../components/schemas'
import { ActivitiesModel } from './model'

export const activities = new Elysia()
  .model({
    ActivityCreateDto: ActivityCreateDtoSchema,
    ActivityResponseDto: ActivityResponseDtoSchema,
    ActivityStatisticsResponseDto: ActivityStatisticsResponseDtoSchema,
    ReactionType: ReactionTypeSchema,
    UserAvatarColor: UserAvatarColorSchema,
    UserResponseDto: UserResponseDtoSchema,
  })
  .get('/activities', ({ query }) => { throw new Error('Not implemented') }, {
    query: ActivitiesModel.getActivitiesQuery,
    response: { 200: ActivitiesModel.getActivitiesResponse200 },
    detail: {
      tags: ['Activities'],
      summary: 'List all activities',
      description:
        'Returns a list of activities for the selected asset or album. The activities are returned in sorted order, with the oldest activities appearing first.',
      operationId: 'getActivities',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .post('/activities', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ActivityCreateDto',
    response: { 201: 'ActivityResponseDto' },
    detail: {
      tags: ['Activities'],
      summary: 'Create an activity',
      description: 'Create a like or a comment for an album, or an asset in an album.',
      operationId: 'createActivity',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/activities/statistics', ({ query }) => { throw new Error('Not implemented') }, {
    query: ActivitiesModel.getActivityStatisticsQuery,
    response: { 200: 'ActivityStatisticsResponseDto' },
    detail: {
      tags: ['Activities'],
      summary: 'Retrieve activity statistics',
      description:
        'Returns the number of likes and comments for a given album or asset in an album.',
      operationId: 'getActivityStatistics',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .delete('/activities/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ActivitiesModel.deleteActivityParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Activities'],
      summary: 'Delete an activity',
      description: 'Removes a like or comment from a given album or asset in an album.',
      operationId: 'deleteActivity',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
