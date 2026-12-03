import { Elysia, t } from 'elysia'
import { ApiModel } from './model'

export const api = new Elysia()
  .get('/api/v1/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.findUserQuery,
    response: { 200: t.Void() },
    detail: { tags: [], summary: 'Find User', description: 'Find User', operationId: 'findUser' },
  })
  .post('/api/v1/users', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.createUserInGroupQuery,
    body: ApiModel.createUserInGroupBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Create User'],
      summary: 'Create User in Group',
      description: 'Create User in Group',
      operationId: 'createUserInGroup',
    },
  })
  .get('/api/v1/users/me', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Get Current User',
      description: 'Get Current User',
      operationId: 'getCurrentUser',
    },
  })
  .get('/api/v1/users/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getUserParams,
    response: { 200: t.Void() },
    detail: { tags: [], summary: 'Get User', description: 'Get User', operationId: 'getUser' },
  })
  .put('/api/v1/users/:userId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.setRecoveryCredentialParams,
    body: ApiModel.setRecoveryCredentialBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Credential Operations'],
      summary: 'Set Recovery Credential',
      description: 'Set Recovery Credential',
      operationId: 'setRecoveryCredential',
    },
  })
  .get('/api/v1/users/:userId/appLinks', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getAssignedAppLinksParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Get Assigned App Links',
      description: 'Get Assigned App Links',
      operationId: 'getAssignedAppLinks',
    },
  })
  .post('/api/v1/users/:userId/credentials/change_password', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.changePasswordParams,
    body: ApiModel.changePasswordBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Credential Operations'],
      summary: 'Change Password',
      description: 'Change Password',
      operationId: 'changePassword',
    },
  })
  .post('/api/v1/users/:userId/credentials/change_recovery_question', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.changeRecoveryQuestionParams,
    body: ApiModel.changeRecoveryQuestionBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Credential Operations'],
      summary: 'Change Recovery Question',
      description: 'Change Recovery Question',
      operationId: 'changeRecoveryQuestion',
    },
  })
  .post('/api/v1/users/:userId/credentials/forgot_password', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.forgotPasswordOneTimeCodeParams,
    query: ApiModel.forgotPasswordOneTimeCodeQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Credential Operations'],
      summary: 'Forgot Password (One Time Code)',
      description: 'Forgot Password (One Time Code)',
      operationId: 'forgotPassword(oneTimeCode)',
    },
  })
  .get('/api/v1/users/:userId/groups', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getGroupsForUserParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Get Groups for User',
      description: 'Get Groups for User',
      operationId: 'getGroupsForUser',
    },
  })
  .post('/api/v1/users/:userId/lifecycle/activate', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.activateUserParams,
    query: ApiModel.activateUserQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Lifecycle Operations'],
      summary: 'Activate User',
      description: 'Activate User',
      operationId: 'activateUser',
    },
  })
  .post('/api/v1/users/:userId/lifecycle/deactivate', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deactivateUserParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Lifecycle Operations'],
      summary: 'Deactivate User',
      description: 'Deactivate User',
      operationId: 'deactivateUser',
    },
  })
  .post('/api/v1/users/:userId/lifecycle/expire_password', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.setTempPasswordParams,
    query: ApiModel.setTempPasswordQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Lifecycle Operations'],
      summary: 'Set Temp Password',
      description: 'Set Temp Password',
      operationId: 'setTempPassword',
    },
  })
  .post('/api/v1/users/:userId/lifecycle/reset_factors', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.resetFactorsParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Reset Factors',
      description: 'Reset Factors',
      operationId: 'resetFactors',
    },
  })
  .post('/api/v1/users/:userId/lifecycle/reset_password', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.resetPasswordParams,
    query: ApiModel.resetPasswordQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Lifecycle Operations'],
      summary: 'Reset Password',
      description: 'Reset Password',
      operationId: 'resetPassword',
    },
  })
  .post('/api/v1/users/:userId/lifecycle/suspend', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.suspendUserParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Lifecycle Operations'],
      summary: 'Suspend User',
      description: 'Suspend User',
      operationId: 'suspendUser',
    },
  })
  .post('/api/v1/users/:userId/lifecycle/unlock', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.unlockUserParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Lifecycle Operations'],
      summary: 'Unlock User',
      description: 'Unlock User',
      operationId: 'unlockUser',
    },
  })
  .post('/api/v1/users/:userId/lifecycle/unsuspend', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.unsuspendUserParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Lifecycle Operations'],
      summary: 'Unsuspend User',
      description: 'Unsuspend User',
      operationId: 'unsuspendUser',
    },
  })
  .delete('/api/v1/users/:userId/sessions', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.clearUserSessionsParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Clear User Sessions',
      description: 'Clear User Sessions',
      operationId: 'clearUserSessions',
    },
  })
