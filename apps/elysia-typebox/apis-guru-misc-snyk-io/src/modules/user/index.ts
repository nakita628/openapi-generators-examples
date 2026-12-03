import { Elysia, t } from 'elysia'
import { UserModel } from './model'

export const user = new Elysia()
  .get('/user/me', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: t.Void() },
    detail: { tags: ['Users'], summary: 'Get My Details', operationId: 'Get My Details' },
  })
  .get('/user/me/notification-settings/org/:orgId', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.GetOrganizationNotificationSettingsParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Get organization notification settings',
      operationId: 'Get organization notification settings',
    },
  })
  .put('/user/me/notification-settings/org/:orgId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.ModifyOrganizationNotificationSettingsParams,
    body: UserModel.ModifyOrganizationNotificationSettingsBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Modify organization notification settings',
      operationId: 'Modify organization notification settings',
    },
  })
  .get('/user/me/notification-settings/org/:orgId/project/:projectId', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.GetProjectNotificationSettingsParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Get project notification settings',
      operationId: 'Get project notification settings',
    },
  })
  .put('/user/me/notification-settings/org/:orgId/project/:projectId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.ModifyProjectNotificationSettingsParams,
    body: UserModel.ModifyProjectNotificationSettingsBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Modify project notification settings',
      operationId: 'Modify project notification settings',
    },
  })
  .get('/user/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.GetUserDetailsParams,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: { tags: ['Users'], summary: 'Get User Details', operationId: 'Get User Details' },
  })
