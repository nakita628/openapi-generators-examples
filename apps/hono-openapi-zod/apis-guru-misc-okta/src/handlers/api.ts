import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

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
      z.object({
        q: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
      }),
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
      z.object({
        activate: z
          .string()
          .meta({ examples: ['false'] })
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        groupIds: z.array(z.string().meta({ examples: ['{{groupId}}'] })).exactOptional(),
        profile: z
          .object({
            email: z
              .string()
              .meta({ examples: ['isaac@{{email-suffix}}'] })
              .exactOptional(),
            firstName: z
              .string()
              .meta({ examples: ['Isaac'] })
              .exactOptional(),
            lastName: z
              .string()
              .meta({ examples: ['Brock'] })
              .exactOptional(),
            login: z
              .string()
              .meta({ examples: ['isaac@{{email-suffix}}'] })
              .exactOptional(),
          })
          .exactOptional(),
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
    validator('param', z.object({ userId: z.string() })),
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
    validator('param', z.object({ userId: z.string() })),
    validator(
      'json',
      z.object({
        credentials: z
          .object({
            recovery_question: z
              .object({
                answer: z
                  .string()
                  .meta({ examples: ['Annie Oakley'] })
                  .exactOptional(),
                question: z
                  .string()
                  .meta({ examples: ["Who's a major player in the cowboy scene?"] })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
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
    validator('param', z.object({ userId: z.string() })),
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
    validator('param', z.object({ userId: z.string() })),
    validator(
      'json',
      z.object({
        newPassword: z
          .object({
            value: z
              .string()
              .meta({ examples: ['uTVM,TPw55'] })
              .exactOptional(),
          })
          .exactOptional(),
        oldPassword: z
          .object({
            value: z
              .string()
              .meta({ examples: ['{{password}}'] })
              .exactOptional(),
          })
          .exactOptional(),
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
    validator('param', z.object({ userId: z.string() })),
    validator(
      'json',
      z.object({
        password: z
          .object({
            value: z
              .string()
              .meta({ examples: ['{{password}}'] })
              .exactOptional(),
          })
          .exactOptional(),
        recovery_question: z
          .object({
            answer: z
              .string()
              .meta({ examples: ['My recovery credentials are updated'] })
              .exactOptional(),
            question: z
              .string()
              .meta({ examples: ['What happens when I update my question'] })
              .exactOptional(),
          })
          .exactOptional(),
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
    validator('param', z.object({ userId: z.string() })),
    validator(
      'query',
      z.object({
        sendEmail: z
          .string()
          .meta({ examples: ['false'] })
          .exactOptional(),
      }),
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
    validator('param', z.object({ userId: z.string() })),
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
    validator('param', z.object({ userId: z.string() })),
    validator(
      'query',
      z.object({
        sendEmail: z
          .string()
          .meta({ examples: ['false'] })
          .exactOptional(),
      }),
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
    validator('param', z.object({ userId: z.string() })),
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
    validator('param', z.object({ userId: z.string() })),
    validator(
      'query',
      z.object({
        tempPassword: z
          .string()
          .meta({ examples: ['true'] })
          .exactOptional(),
      }),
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
    validator('param', z.object({ userId: z.string() })),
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
    validator('param', z.object({ userId: z.string() })),
    validator(
      'query',
      z.object({
        sendEmail: z
          .string()
          .meta({ examples: ['false'] })
          .exactOptional(),
      }),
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
    validator('param', z.object({ userId: z.string() })),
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
    validator('param', z.object({ userId: z.string() })),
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
    validator('param', z.object({ userId: z.string() })),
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
    validator('param', z.object({ userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
