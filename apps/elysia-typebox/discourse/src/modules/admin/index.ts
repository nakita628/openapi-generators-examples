import { Elysia, t } from 'elysia'
import { AdminModel } from './model'

export const admin = new Elysia()
  .get('/admin/backups.json', () => { throw new Error('Not implemented') }, {
    response: { 200: AdminModel.getBackupsResponse200 },
    detail: { tags: ['Backups'], summary: 'List backups', operationId: 'getBackups' },
  })
  .post('/admin/backups.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminModel.createBackupBody,
    response: { 200: AdminModel.createBackupResponse200 },
    detail: { tags: ['Backups'], summary: 'Create backup', operationId: 'createBackup' },
  })
  .get('/admin/backups/:filename', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.downloadBackupParams,
    query: AdminModel.downloadBackupQuery,
    response: { 200: t.Void() },
    detail: { tags: ['Backups'], summary: 'Download backup', operationId: 'downloadBackup' },
  })
  .put('/admin/backups/:filename', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.sendDownloadBackupEmailParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Backups'],
      summary: 'Send download backup email',
      operationId: 'sendDownloadBackupEmail',
    },
  })
  .get('/admin/badges.json', () => { throw new Error('Not implemented') }, {
    response: { 200: AdminModel.adminListBadgesResponse200 },
    detail: { tags: ['Badges'], summary: 'List badges', operationId: 'adminListBadges' },
  })
  .post('/admin/badges.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminModel.createBadgeBody,
    response: { 200: AdminModel.createBadgeResponse200 },
    detail: { tags: ['Badges'], summary: 'Create badge', operationId: 'createBadge' },
  })
  .post('/admin/groups.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminModel.createGroupBody,
    response: { 200: AdminModel.createGroupResponse200 },
    detail: { tags: ['Groups'], summary: 'Create a group', operationId: 'createGroup' },
  })
  .put('/admin/users/:id/activate.json', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.activateUserParams,
    response: { 200: AdminModel.activateUserResponse200 },
    detail: { tags: ['Users', 'Admin'], summary: 'Activate a user', operationId: 'activateUser' },
  })
  .put('/admin/users/:id/deactivate.json', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deactivateUserParams,
    response: { 200: AdminModel.deactivateUserResponse200 },
    detail: {
      tags: ['Users', 'Admin'],
      summary: 'Deactivate a user',
      operationId: 'deactivateUser',
    },
  })
  .put('/admin/users/:id/suspend.json', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.suspendUserParams,
    body: AdminModel.suspendUserBody,
    response: { 200: AdminModel.suspendUserResponse200 },
    detail: { tags: ['Users', 'Admin'], summary: 'Suspend a user', operationId: 'suspendUser' },
  })
  .put('/admin/users/:id/silence.json', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.silenceUserParams,
    body: AdminModel.silenceUserBody,
    response: { 200: AdminModel.silenceUserResponse200 },
    detail: { tags: ['Users', 'Admin'], summary: 'Silence a user', operationId: 'silenceUser' },
  })
  .put('/admin/users/:id/anonymize.json', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.anonymizeUserParams,
    response: { 200: AdminModel.anonymizeUserResponse200 },
    detail: { tags: ['Users', 'Admin'], summary: 'Anonymize a user', operationId: 'anonymizeUser' },
  })
  .post('/admin/users/:id/merge.json', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.mergeUserParams,
    headers: AdminModel.mergeUserHeaders,
    body: AdminModel.mergeUserBody,
    response: { 200: AdminModel.mergeUserResponse200 },
    detail: {
      tags: ['Users', 'Admin'],
      summary: 'Merge a user',
      description:
        'Merge a user into another user. Requires admin permissions. The\nsource user cannot be a staff member. The merge runs in the background and\ndeletes the source user when complete.',
      operationId: 'mergeUser',
    },
  })
  .post('/admin/users/:id/log_out.json', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.logOutUserParams,
    response: { 200: AdminModel.logOutUserResponse200 },
    detail: { tags: ['Users', 'Admin'], summary: 'Log a user out', operationId: 'logOutUser' },
  })
  .get('/admin/users.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.adminListUsersQuery,
    response: { 200: AdminModel.adminListUsersResponse200 },
    detail: { tags: ['Users', 'Admin'], summary: 'List users', operationId: 'adminListUsers' },
  })
