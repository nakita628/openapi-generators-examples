import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          activate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['false'] })),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupIds: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['{{groupId}}'] })),
          ),
          profile: Schema.optionalKey(
            Schema.Struct({
              email: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['isaac@{{email-suffix}}'] }),
              ),
              firstName: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Isaac'] }),
              ),
              lastName: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Brock'] }),
              ),
              login: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['isaac@{{email-suffix}}'] }),
              ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          credentials: Schema.optionalKey(
            Schema.Struct({
              recovery_question: Schema.optionalKey(
                Schema.Struct({
                  answer: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Annie Oakley'] }),
                  ),
                  question: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ["Who's a major player in the cowboy scene?"],
                    }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          newPassword: Schema.optionalKey(
            Schema.Struct({
              value: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['uTVM,TPw55'] }),
              ),
            }),
          ),
          oldPassword: Schema.optionalKey(
            Schema.Struct({
              value: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['{{password}}'] }),
              ),
            }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          password: Schema.optionalKey(
            Schema.Struct({
              value: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['{{password}}'] }),
              ),
            }),
          ),
          recovery_question: Schema.optionalKey(
            Schema.Struct({
              answer: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['My recovery credentials are updated'],
                }),
              ),
              question: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['What happens when I update my question'],
                }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sendEmail: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['false'] })),
        }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sendEmail: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['false'] })),
        }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tempPassword: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['true'] }),
          ),
        }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sendEmail: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['false'] })),
        }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
