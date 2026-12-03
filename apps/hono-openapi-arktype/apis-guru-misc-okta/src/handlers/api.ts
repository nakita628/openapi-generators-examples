import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const apiHandler = new Hono()
  .get(
    '/api/v1/users',
    describeRoute({
      description: 'Find User',
      operationId: 'findUser',
      responses: { '200': { description: '' } },
      summary: 'Find User',
    }),
    validator('query', type({ 'q?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users',
    describeRoute({
      description: 'Create User in Group',
      operationId: 'createUserInGroup',
      responses: { '200': { description: '' } },
      summary: 'Create User in Group',
      tags: ['Create User'],
    }),
    validator('query', type({ 'activate?': 'string' })),
    validator(
      'json',
      type({
        'groupIds?': 'string[]',
        'profile?': type({
          'email?': 'string',
          'firstName?': 'string',
          'lastName?': 'string',
          'login?': 'string',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/me',
    describeRoute({
      description: 'Get Current User',
      operationId: 'getCurrentUser',
      responses: { '200': { description: '' } },
      summary: 'Get Current User',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/:userId',
    describeRoute({
      description: 'Get User',
      operationId: 'getUser',
      responses: { '200': { description: '' } },
      summary: 'Get User',
    }),
    validator('param', type({ userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/users/:userId',
    describeRoute({
      description: 'Set Recovery Credential',
      operationId: 'setRecoveryCredential',
      responses: { '200': { description: '' } },
      summary: 'Set Recovery Credential',
      tags: ['Credential Operations'],
    }),
    validator('param', type({ userId: 'string' })),
    validator(
      'json',
      type({
        'credentials?': type({
          'recovery_question?': type({ 'answer?': 'string', 'question?': 'string' }),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/:userId/appLinks',
    describeRoute({
      description: 'Get Assigned App Links',
      operationId: 'getAssignedAppLinks',
      responses: { '200': { description: '' } },
      summary: 'Get Assigned App Links',
    }),
    validator('param', type({ userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/credentials/change_password',
    describeRoute({
      description: 'Change Password',
      operationId: 'changePassword',
      responses: { '200': { description: '' } },
      summary: 'Change Password',
      tags: ['Credential Operations'],
    }),
    validator('param', type({ userId: 'string' })),
    validator(
      'json',
      type({
        'newPassword?': type({ 'value?': 'string' }),
        'oldPassword?': type({ 'value?': 'string' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/credentials/change_recovery_question',
    describeRoute({
      description: 'Change Recovery Question',
      operationId: 'changeRecoveryQuestion',
      responses: { '200': { description: '' } },
      summary: 'Change Recovery Question',
      tags: ['Credential Operations'],
    }),
    validator('param', type({ userId: 'string' })),
    validator(
      'json',
      type({
        'password?': type({ 'value?': 'string' }),
        'recovery_question?': type({ 'answer?': 'string', 'question?': 'string' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/credentials/forgot_password',
    describeRoute({
      description: 'Forgot Password (One Time Code)',
      operationId: 'forgotPassword(oneTimeCode)',
      responses: { '200': { description: '' } },
      summary: 'Forgot Password (One Time Code)',
      tags: ['Credential Operations'],
    }),
    validator('param', type({ userId: 'string' })),
    validator('query', type({ 'sendEmail?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/:userId/groups',
    describeRoute({
      description: 'Get Groups for User',
      operationId: 'getGroupsForUser',
      responses: { '200': { description: '' } },
      summary: 'Get Groups for User',
    }),
    validator('param', type({ userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/lifecycle/activate',
    describeRoute({
      description: 'Activate User',
      operationId: 'activateUser',
      responses: { '200': { description: '' } },
      summary: 'Activate User',
      tags: ['Lifecycle Operations'],
    }),
    validator('param', type({ userId: 'string' })),
    validator('query', type({ 'sendEmail?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/lifecycle/deactivate',
    describeRoute({
      description: 'Deactivate User',
      operationId: 'deactivateUser',
      responses: { '200': { description: '' } },
      summary: 'Deactivate User',
      tags: ['Lifecycle Operations'],
    }),
    validator('param', type({ userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/lifecycle/expire_password',
    describeRoute({
      description: 'Set Temp Password',
      operationId: 'setTempPassword',
      responses: { '200': { description: '' } },
      summary: 'Set Temp Password',
      tags: ['Lifecycle Operations'],
    }),
    validator('param', type({ userId: 'string' })),
    validator('query', type({ 'tempPassword?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/lifecycle/reset_factors',
    describeRoute({
      description: 'Reset Factors',
      operationId: 'resetFactors',
      responses: { '200': { description: '' } },
      summary: 'Reset Factors',
    }),
    validator('param', type({ userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/lifecycle/reset_password',
    describeRoute({
      description: 'Reset Password',
      operationId: 'resetPassword',
      responses: { '200': { description: '' } },
      summary: 'Reset Password',
      tags: ['Lifecycle Operations'],
    }),
    validator('param', type({ userId: 'string' })),
    validator('query', type({ 'sendEmail?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/lifecycle/suspend',
    describeRoute({
      description: 'Suspend User',
      operationId: 'suspendUser',
      responses: { '200': { description: '' } },
      summary: 'Suspend User',
      tags: ['Lifecycle Operations'],
    }),
    validator('param', type({ userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/lifecycle/unlock',
    describeRoute({
      description: 'Unlock User',
      operationId: 'unlockUser',
      responses: { '200': { description: '' } },
      summary: 'Unlock User',
      tags: ['Lifecycle Operations'],
    }),
    validator('param', type({ userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/lifecycle/unsuspend',
    describeRoute({
      description: 'Unsuspend User',
      operationId: 'unsuspendUser',
      responses: { '200': { description: '' } },
      summary: 'Unsuspend User',
      tags: ['Lifecycle Operations'],
    }),
    validator('param', type({ userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/users/:userId/sessions',
    describeRoute({
      description: 'Clear User Sessions',
      operationId: 'clearUserSessions',
      responses: { '200': { description: '' } },
      summary: 'Clear User Sessions',
    }),
    validator('param', type({ userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
