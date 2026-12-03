import { Elysia } from 'elysia'
import {
  AclSchema,
  ActivitySchema,
  ActivityFeedSchema,
  CommentSchema,
  CommentFeedSchema,
  PeopleFeedSchema,
  PersonSchema,
  PlaceSchema,
  PlusAclentryResourceSchema,
} from '../../components/schemas'
import { ActivitiesModel } from './model'

export const activities = new Elysia()
  .model({
    Acl: AclSchema,
    Activity: ActivitySchema,
    ActivityFeed: ActivityFeedSchema,
    Comment: CommentSchema,
    CommentFeed: CommentFeedSchema,
    PeopleFeed: PeopleFeedSchema,
    Person: PersonSchema,
    Place: PlaceSchema,
    PlusAclentryResource: PlusAclentryResourceSchema,
  })
  .get('/activities', ({ query }) => { throw new Error('Not implemented') }, {
    query: ActivitiesModel.plusActivitiesSearchQuery,
    response: { 200: 'ActivityFeed' },
    detail: {
      tags: ['activities'],
      description: 'Shut down. See https://developers.google.com/+/api-shutdown for more details.',
      operationId: 'plus.activities.search',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/plus.login'],
          Oauth2c: ['https://www.googleapis.com/auth/plus.login'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/plus.me'],
          Oauth2c: ['https://www.googleapis.com/auth/plus.me'],
        },
      ],
    },
  })
  .get('/activities/:activityId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ActivitiesModel.plusActivitiesGetParams,
    query: ActivitiesModel.plusActivitiesGetQuery,
    response: { 200: 'Activity' },
    detail: {
      tags: ['activities'],
      description: 'Shut down. See https://developers.google.com/+/api-shutdown for more details.',
      operationId: 'plus.activities.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/plus.login'],
          Oauth2c: ['https://www.googleapis.com/auth/plus.login'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/plus.me'],
          Oauth2c: ['https://www.googleapis.com/auth/plus.me'],
        },
      ],
    },
  })
  .get('/activities/:activityId/comments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ActivitiesModel.plusCommentsListParams,
    query: ActivitiesModel.plusCommentsListQuery,
    response: { 200: 'CommentFeed' },
    detail: {
      tags: ['comments'],
      description: 'Shut down. See https://developers.google.com/+/api-shutdown for more details.',
      operationId: 'plus.comments.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/plus.login'],
          Oauth2c: ['https://www.googleapis.com/auth/plus.login'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/plus.me'],
          Oauth2c: ['https://www.googleapis.com/auth/plus.me'],
        },
      ],
    },
  })
  .get('/activities/:activityId/people/:collection', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ActivitiesModel.plusPeopleListByActivityParams,
    query: ActivitiesModel.plusPeopleListByActivityQuery,
    response: { 200: 'PeopleFeed' },
    detail: {
      tags: ['people'],
      description: 'Shut down. See https://developers.google.com/+/api-shutdown for more details.',
      operationId: 'plus.people.listByActivity',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/plus.login'],
          Oauth2c: ['https://www.googleapis.com/auth/plus.login'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/plus.me'],
          Oauth2c: ['https://www.googleapis.com/auth/plus.me'],
        },
      ],
    },
  })
