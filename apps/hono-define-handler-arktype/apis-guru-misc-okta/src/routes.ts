import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getApiV1UsersHandler = defineHandler({
  query: { '~standard': type({ 'q?': 'string' })['~standard'] },
})

export const postApiV1UsersHandler = defineHandler({
  query: { '~standard': type({ 'activate?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'groupIds?': 'string[]',
      'profile?': type({
        'email?': 'string',
        'firstName?': 'string',
        'lastName?': 'string',
        'login?': 'string',
      }),
    })['~standard'],
  },
})

export const getApiV1UsersMeHandler = defineHandler({})

export const getApiV1UsersUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
})

export const putApiV1UsersUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'credentials?': type({
        'recovery_question?': type({ 'answer?': 'string', 'question?': 'string' }),
      }),
    })['~standard'],
  },
})

export const getApiV1UsersUserIdAppLinksHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
})

export const postApiV1UsersUserIdCredentialsChangePasswordHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'newPassword?': type({ 'value?': 'string' }),
      'oldPassword?': type({ 'value?': 'string' }),
    })['~standard'],
  },
})

export const postApiV1UsersUserIdCredentialsChangeRecoveryQuestionHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'password?': type({ 'value?': 'string' }),
      'recovery_question?': type({ 'answer?': 'string', 'question?': 'string' }),
    })['~standard'],
  },
})

export const postApiV1UsersUserIdCredentialsForgotPasswordHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: { '~standard': type({ 'sendEmail?': 'string' })['~standard'] },
})

export const getApiV1UsersUserIdGroupsHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
})

export const postApiV1UsersUserIdLifecycleActivateHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: { '~standard': type({ 'sendEmail?': 'string' })['~standard'] },
})

export const postApiV1UsersUserIdLifecycleDeactivateHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
})

export const postApiV1UsersUserIdLifecycleExpirePasswordHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: { '~standard': type({ 'tempPassword?': 'string' })['~standard'] },
})

export const postApiV1UsersUserIdLifecycleResetFactorsHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
})

export const postApiV1UsersUserIdLifecycleResetPasswordHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: { '~standard': type({ 'sendEmail?': 'string' })['~standard'] },
})

export const postApiV1UsersUserIdLifecycleSuspendHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
})

export const postApiV1UsersUserIdLifecycleUnlockHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
})

export const postApiV1UsersUserIdLifecycleUnsuspendHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
})

export const deleteApiV1UsersUserIdSessionsHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
})
