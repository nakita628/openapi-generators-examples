import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
      toStandardSchemaV1(Type.Object({ q: Type.Optional(Type.String({ examples: ['user'] })) })),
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
      toStandardSchemaV1(
        Type.Object({ activate: Type.Optional(Type.String({ examples: ['false'] })) }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          groupIds: Type.Optional(Type.Array(Type.String({ examples: ['{{groupId}}'] }))),
          profile: Type.Optional(
            Type.Object({
              email: Type.Optional(Type.String({ examples: ['isaac@{{email-suffix}}'] })),
              firstName: Type.Optional(Type.String({ examples: ['Isaac'] })),
              lastName: Type.Optional(Type.String({ examples: ['Brock'] })),
              login: Type.Optional(Type.String({ examples: ['isaac@{{email-suffix}}'] })),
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
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          credentials: Type.Optional(
            Type.Object({
              recovery_question: Type.Optional(
                Type.Object({
                  answer: Type.Optional(Type.String({ examples: ['Annie Oakley'] })),
                  question: Type.Optional(
                    Type.String({ examples: ["Who's a major player in the cowboy scene?"] }),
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
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          newPassword: Type.Optional(
            Type.Object({ value: Type.Optional(Type.String({ examples: ['uTVM,TPw55'] })) }),
          ),
          oldPassword: Type.Optional(
            Type.Object({ value: Type.Optional(Type.String({ examples: ['{{password}}'] })) }),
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
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          password: Type.Optional(
            Type.Object({ value: Type.Optional(Type.String({ examples: ['{{password}}'] })) }),
          ),
          recovery_question: Type.Optional(
            Type.Object({
              answer: Type.Optional(
                Type.String({ examples: ['My recovery credentials are updated'] }),
              ),
              question: Type.Optional(
                Type.String({ examples: ['What happens when I update my question'] }),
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
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ sendEmail: Type.Optional(Type.String({ examples: ['false'] })) }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ sendEmail: Type.Optional(Type.String({ examples: ['false'] })) }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ tempPassword: Type.Optional(Type.String({ examples: ['true'] })) }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ sendEmail: Type.Optional(Type.String({ examples: ['false'] })) }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
