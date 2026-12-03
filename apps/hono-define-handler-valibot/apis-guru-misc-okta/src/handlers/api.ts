import { Hono } from 'hono'
import {
  getApiV1UsersHandler,
  postApiV1UsersHandler,
  getApiV1UsersMeHandler,
  getApiV1UsersUserIdHandler,
  putApiV1UsersUserIdHandler,
  getApiV1UsersUserIdAppLinksHandler,
  postApiV1UsersUserIdCredentialsChangePasswordHandler,
  postApiV1UsersUserIdCredentialsChangeRecoveryQuestionHandler,
  postApiV1UsersUserIdCredentialsForgotPasswordHandler,
  getApiV1UsersUserIdGroupsHandler,
  postApiV1UsersUserIdLifecycleActivateHandler,
  postApiV1UsersUserIdLifecycleDeactivateHandler,
  postApiV1UsersUserIdLifecycleExpirePasswordHandler,
  postApiV1UsersUserIdLifecycleResetFactorsHandler,
  postApiV1UsersUserIdLifecycleResetPasswordHandler,
  postApiV1UsersUserIdLifecycleSuspendHandler,
  postApiV1UsersUserIdLifecycleUnlockHandler,
  postApiV1UsersUserIdLifecycleUnsuspendHandler,
  deleteApiV1UsersUserIdSessionsHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/v1/users',
    getApiV1UsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users',
    postApiV1UsersHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/users/me',
    getApiV1UsersMeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/users/:userId',
    getApiV1UsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/users/:userId',
    putApiV1UsersUserIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/users/:userId/appLinks',
    getApiV1UsersUserIdAppLinksHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users/:userId/credentials/change_password',
    postApiV1UsersUserIdCredentialsChangePasswordHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users/:userId/credentials/change_recovery_question',
    postApiV1UsersUserIdCredentialsChangeRecoveryQuestionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users/:userId/credentials/forgot_password',
    postApiV1UsersUserIdCredentialsForgotPasswordHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/users/:userId/groups',
    getApiV1UsersUserIdGroupsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users/:userId/lifecycle/activate',
    postApiV1UsersUserIdLifecycleActivateHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users/:userId/lifecycle/deactivate',
    postApiV1UsersUserIdLifecycleDeactivateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users/:userId/lifecycle/expire_password',
    postApiV1UsersUserIdLifecycleExpirePasswordHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users/:userId/lifecycle/reset_factors',
    postApiV1UsersUserIdLifecycleResetFactorsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users/:userId/lifecycle/reset_password',
    postApiV1UsersUserIdLifecycleResetPasswordHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users/:userId/lifecycle/suspend',
    postApiV1UsersUserIdLifecycleSuspendHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users/:userId/lifecycle/unlock',
    postApiV1UsersUserIdLifecycleUnlockHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users/:userId/lifecycle/unsuspend',
    postApiV1UsersUserIdLifecycleUnsuspendHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/users/:userId/sessions',
    deleteApiV1UsersUserIdSessionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
