import { Elysia, t } from 'elysia'
import { SentryAppsModel } from './model'

export const sentryApps = new Elysia()
  .get('/sentry-apps/:sentry_app_id_or_slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: SentryAppsModel.getSentryAppParams,
    response: { 200: SentryAppsModel.getSentryAppResponse200 },
    detail: {
      tags: ['Integration'],
      summary: 'Retrieve a custom integration by ID or slug.',
      description: 'Retrieve a custom integration.',
      operationId: 'getSentryApp',
      security: [
        {
          auth_token: [
            'event:admin',
            'event:read',
            'event:write',
            'member:read',
            'org:read',
            'project:read',
            'project:releases',
            'team:read',
          ],
        },
      ],
    },
  })
  .put('/sentry-apps/:sentry_app_id_or_slug', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SentryAppsModel.updateSentryAppParams,
    body: SentryAppsModel.updateSentryAppBody,
    response: { 200: SentryAppsModel.updateSentryAppResponse200, 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Integration'],
      summary: 'Update an existing custom integration.',
      description: 'Update an existing custom integration.',
      operationId: 'updateSentryApp',
      security: [{ auth_token: ['org:admin', 'org:write'] }],
    },
  })
  .delete('/sentry-apps/:sentry_app_id_or_slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: SentryAppsModel.deleteSentryAppParams,
    response: { 204: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Integration'],
      summary: 'Delete a custom integration.',
      description: 'Delete a custom integration.',
      operationId: 'deleteSentryApp',
      security: [{ auth_token: ['org:admin'] }],
    },
  })
