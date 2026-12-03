import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const apiHandler = new Hono()
  .get(
    '/api/v1/users',
    describeRoute({
      description: 'Find User',
      operationId: 'findUser',
      responses: { '200': { description: '' } },
      summary: 'Find User',
    }),
    validator(
      'query',
      v.partial(v.object({ q: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
    ),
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
    validator(
      'query',
      v.partial(v.object({ activate: v.pipe(v.string(), v.metadata({ examples: ['false'] })) })),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          groupIds: v.array(v.pipe(v.string(), v.metadata({ examples: ['{{groupId}}'] }))),
          profile: v.partial(
            v.object({
              email: v.pipe(v.string(), v.metadata({ examples: ['isaac@{{email-suffix}}'] })),
              firstName: v.pipe(v.string(), v.metadata({ examples: ['Isaac'] })),
              lastName: v.pipe(v.string(), v.metadata({ examples: ['Brock'] })),
              login: v.pipe(v.string(), v.metadata({ examples: ['isaac@{{email-suffix}}'] })),
            }),
          ),
        }),
      ),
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
    validator('param', v.object({ userId: v.string() })),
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
    validator('param', v.object({ userId: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          credentials: v.partial(
            v.object({
              recovery_question: v.partial(
                v.object({
                  answer: v.pipe(v.string(), v.metadata({ examples: ['Annie Oakley'] })),
                  question: v.pipe(
                    v.string(),
                    v.metadata({ examples: ["Who's a major player in the cowboy scene?"] }),
                  ),
                }),
              ),
            }),
          ),
        }),
      ),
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
    validator('param', v.object({ userId: v.string() })),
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
    validator('param', v.object({ userId: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          newPassword: v.partial(
            v.object({ value: v.pipe(v.string(), v.metadata({ examples: ['uTVM,TPw55'] })) }),
          ),
          oldPassword: v.partial(
            v.object({ value: v.pipe(v.string(), v.metadata({ examples: ['{{password}}'] })) }),
          ),
        }),
      ),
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
    validator('param', v.object({ userId: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          password: v.partial(
            v.object({ value: v.pipe(v.string(), v.metadata({ examples: ['{{password}}'] })) }),
          ),
          recovery_question: v.partial(
            v.object({
              answer: v.pipe(
                v.string(),
                v.metadata({ examples: ['My recovery credentials are updated'] }),
              ),
              question: v.pipe(
                v.string(),
                v.metadata({ examples: ['What happens when I update my question'] }),
              ),
            }),
          ),
        }),
      ),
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
    validator('param', v.object({ userId: v.string() })),
    validator(
      'query',
      v.partial(v.object({ sendEmail: v.pipe(v.string(), v.metadata({ examples: ['false'] })) })),
    ),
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
    validator('param', v.object({ userId: v.string() })),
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
    validator('param', v.object({ userId: v.string() })),
    validator(
      'query',
      v.partial(v.object({ sendEmail: v.pipe(v.string(), v.metadata({ examples: ['false'] })) })),
    ),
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
    validator('param', v.object({ userId: v.string() })),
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
    validator('param', v.object({ userId: v.string() })),
    validator(
      'query',
      v.partial(v.object({ tempPassword: v.pipe(v.string(), v.metadata({ examples: ['true'] })) })),
    ),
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
    validator('param', v.object({ userId: v.string() })),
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
    validator('param', v.object({ userId: v.string() })),
    validator(
      'query',
      v.partial(v.object({ sendEmail: v.pipe(v.string(), v.metadata({ examples: ['false'] })) })),
    ),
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
    validator('param', v.object({ userId: v.string() })),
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
    validator('param', v.object({ userId: v.string() })),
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
    validator('param', v.object({ userId: v.string() })),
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
    validator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
