import { Elysia, t } from 'elysia'
import {
  ApplicationSchema,
  ListSessionsResponseSchema,
  SessionSchema,
} from '../../components/schemas'
import { SessionsModel } from './model'

export const sessions = new Elysia()
  .model({
    Application: ApplicationSchema,
    ListSessionsResponse: ListSessionsResponseSchema,
    Session: SessionSchema,
  })
  .get('/:userId/sessions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SessionsModel.fitnessUsersSessionsListParams,
    query: SessionsModel.fitnessUsersSessionsListQuery,
    response: { 200: 'ListSessionsResponse' },
    detail: {
      tags: ['users'],
      description: 'Lists sessions previously created.',
      operationId: 'fitness.users.sessions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.activity.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.activity.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.activity.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.activity.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.blood_glucose.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.blood_glucose.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.blood_glucose.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.blood_glucose.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.blood_pressure.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.blood_pressure.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.blood_pressure.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.blood_pressure.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.body.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.body.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.body.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.body.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.body_temperature.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.body_temperature.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.body_temperature.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.body_temperature.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.heart_rate.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.heart_rate.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.heart_rate.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.heart_rate.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.location.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.location.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.location.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.location.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.nutrition.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.nutrition.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.nutrition.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.nutrition.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.oxygen_saturation.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.oxygen_saturation.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.oxygen_saturation.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.oxygen_saturation.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.reproductive_health.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.reproductive_health.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.reproductive_health.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.reproductive_health.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.sleep.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.sleep.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.sleep.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.sleep.write'],
        },
      ],
    },
  })
  .put('/:userId/sessions/:sessionId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: SessionsModel.fitnessUsersSessionsUpdateParams,
    query: SessionsModel.fitnessUsersSessionsUpdateQuery,
    body: 'Session',
    response: { 200: 'Session' },
    detail: {
      tags: ['users'],
      description: 'Updates or insert a given session.',
      operationId: 'fitness.users.sessions.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.activity.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.activity.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.sleep.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.sleep.write'],
        },
      ],
    },
  })
  .delete('/:userId/sessions/:sessionId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SessionsModel.fitnessUsersSessionsDeleteParams,
    query: SessionsModel.fitnessUsersSessionsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['users'],
      description: 'Deletes a session specified by the given session ID.',
      operationId: 'fitness.users.sessions.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.activity.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.activity.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.sleep.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.sleep.write'],
        },
      ],
    },
  })
