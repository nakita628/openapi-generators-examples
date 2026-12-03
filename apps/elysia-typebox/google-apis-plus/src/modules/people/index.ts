import { Elysia } from 'elysia'
import {
  AclSchema,
  ActivitySchema,
  ActivityFeedSchema,
  PeopleFeedSchema,
  PersonSchema,
  PlaceSchema,
  PlusAclentryResourceSchema,
} from '../../components/schemas'
import { PeopleModel } from './model'

export const people = new Elysia()
  .model({
    Acl: AclSchema,
    Activity: ActivitySchema,
    ActivityFeed: ActivityFeedSchema,
    PeopleFeed: PeopleFeedSchema,
    Person: PersonSchema,
    Place: PlaceSchema,
    PlusAclentryResource: PlusAclentryResourceSchema,
  })
  .get('/people', ({ query }) => { throw new Error('Not implemented') }, {
    query: PeopleModel.plusPeopleSearchQuery,
    response: { 200: 'PeopleFeed' },
    detail: {
      tags: ['people'],
      description: 'Shut down. See https://developers.google.com/+/api-shutdown for more details.',
      operationId: 'plus.people.search',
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
  .get('/people/:userId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PeopleModel.plusPeopleGetParams,
    query: PeopleModel.plusPeopleGetQuery,
    response: { 200: 'Person' },
    detail: {
      tags: ['people'],
      description:
        "Get a person's profile. If your app uses scope https://www.googleapis.com/auth/plus.login, this method is guaranteed to return ageRange and language.",
      operationId: 'plus.people.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/plus.login'],
          Oauth2c: ['https://www.googleapis.com/auth/plus.login'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/plus.me'],
          Oauth2c: ['https://www.googleapis.com/auth/plus.me'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.profile'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.profile'],
        },
      ],
    },
  })
  .get('/people/:userId/activities/:collection', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PeopleModel.plusActivitiesListParams,
    query: PeopleModel.plusActivitiesListQuery,
    response: { 200: 'ActivityFeed' },
    detail: {
      tags: ['activities'],
      description: 'Shut down. See https://developers.google.com/+/api-shutdown for more details.',
      operationId: 'plus.activities.list',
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
  .get('/people/:userId/people/:collection', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PeopleModel.plusPeopleListParams,
    query: PeopleModel.plusPeopleListQuery,
    response: { 200: 'PeopleFeed' },
    detail: {
      tags: ['people'],
      description: 'List all of the people in the specified collection.',
      operationId: 'plus.people.list',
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
