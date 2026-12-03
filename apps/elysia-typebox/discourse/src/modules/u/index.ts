import { Elysia, t } from 'elysia'
import { UModel } from './model'

export const u = new Elysia()
  .put('/u/:username/preferences/avatar/pick.json', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UModel.updateAvatarParams,
    body: UModel.updateAvatarBody,
    response: { 200: UModel.updateAvatarResponse200 },
    detail: { tags: ['Users'], summary: 'Update avatar', operationId: 'updateAvatar' },
  })
  .put('/u/:username/preferences/email.json', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UModel.updateEmailParams,
    body: UModel.updateEmailBody,
    response: { 200: t.Void() },
    detail: { tags: ['Users'], summary: 'Update email', operationId: 'updateEmail' },
  })
  .put('/u/:username/preferences/username.json', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UModel.updateUsernameParams,
    body: UModel.updateUsernameBody,
    response: { 200: t.Void() },
    detail: { tags: ['Users'], summary: 'Update username', operationId: 'updateUsername' },
  })
  .get('/u/:username/emails.json', ({ params }) => { throw new Error('Not implemented') }, {
    params: UModel.getUserEmailsParams,
    response: { 200: UModel.getUserEmailsResponse200 },
    detail: {
      tags: ['Users'],
      summary: 'Get email addresses belonging to a user',
      operationId: 'getUserEmails',
    },
  })
