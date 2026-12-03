import { Hono } from 'hono'
import {
  getUsersHandler,
  postUsersHandler,
  postUsersArgon2Handler,
  postUsersBcryptHandler,
  getUsersIdentitiesHandler,
  deleteUsersIdentitiesIdentityIdHandler,
  postUsersMd5Handler,
  postUsersPhpassHandler,
  postUsersScryptHandler,
  postUsersScryptModifiedHandler,
  postUsersShaHandler,
  getUsersUserIdHandler,
  deleteUsersUserIdHandler,
  patchUsersUserIdEmailHandler,
  postUsersUserIdJwtsHandler,
  putUsersUserIdLabelsHandler,
  getUsersUserIdLogsHandler,
  getUsersUserIdMembershipsHandler,
  patchUsersUserIdMfaHandler,
  deleteUsersUserIdMfaAuthenticatorsTypeHandler,
  getUsersUserIdMfaFactorsHandler,
  getUsersUserIdMfaRecoveryCodesHandler,
  putUsersUserIdMfaRecoveryCodesHandler,
  patchUsersUserIdMfaRecoveryCodesHandler,
  patchUsersUserIdNameHandler,
  patchUsersUserIdPasswordHandler,
  patchUsersUserIdPhoneHandler,
  getUsersUserIdPrefsHandler,
  patchUsersUserIdPrefsHandler,
  getUsersUserIdSessionsHandler,
  postUsersUserIdSessionsHandler,
  deleteUsersUserIdSessionsHandler,
  deleteUsersUserIdSessionsSessionIdHandler,
  patchUsersUserIdStatusHandler,
  getUsersUserIdTargetsHandler,
  postUsersUserIdTargetsHandler,
  getUsersUserIdTargetsTargetIdHandler,
  deleteUsersUserIdTargetsTargetIdHandler,
  patchUsersUserIdTargetsTargetIdHandler,
  postUsersUserIdTokensHandler,
  patchUsersUserIdVerificationHandler,
  patchUsersUserIdVerificationPhoneHandler,
} from '../routes'

export const usersHandler = new Hono()
  .get(
    '/users',
    getUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users',
    postUsersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/argon2',
    postUsersArgon2Handler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/bcrypt',
    postUsersBcryptHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/identities',
    getUsersIdentitiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/identities/:identityId',
    deleteUsersIdentitiesIdentityIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/md5',
    postUsersMd5Handler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/phpass',
    postUsersPhpassHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/scrypt',
    postUsersScryptHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/scrypt-modified',
    postUsersScryptModifiedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/sha',
    postUsersShaHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:userId',
    getUsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:userId',
    deleteUsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users/:userId/email',
    patchUsersUserIdEmailHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:userId/jwts',
    postUsersUserIdJwtsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:userId/labels',
    putUsersUserIdLabelsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:userId/logs',
    getUsersUserIdLogsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:userId/memberships',
    getUsersUserIdMembershipsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users/:userId/mfa',
    patchUsersUserIdMfaHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:userId/mfa/authenticators/:type',
    deleteUsersUserIdMfaAuthenticatorsTypeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:userId/mfa/factors',
    getUsersUserIdMfaFactorsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:userId/mfa/recovery-codes',
    getUsersUserIdMfaRecoveryCodesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:userId/mfa/recovery-codes',
    putUsersUserIdMfaRecoveryCodesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users/:userId/mfa/recovery-codes',
    patchUsersUserIdMfaRecoveryCodesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users/:userId/name',
    patchUsersUserIdNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users/:userId/password',
    patchUsersUserIdPasswordHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users/:userId/phone',
    patchUsersUserIdPhoneHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:userId/prefs',
    getUsersUserIdPrefsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users/:userId/prefs',
    patchUsersUserIdPrefsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:userId/sessions',
    getUsersUserIdSessionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:userId/sessions',
    postUsersUserIdSessionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:userId/sessions',
    deleteUsersUserIdSessionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:userId/sessions/:sessionId',
    deleteUsersUserIdSessionsSessionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users/:userId/status',
    patchUsersUserIdStatusHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:userId/targets',
    getUsersUserIdTargetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:userId/targets',
    postUsersUserIdTargetsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:userId/targets/:targetId',
    getUsersUserIdTargetsTargetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:userId/targets/:targetId',
    deleteUsersUserIdTargetsTargetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users/:userId/targets/:targetId',
    patchUsersUserIdTargetsTargetIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:userId/tokens',
    postUsersUserIdTokensHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users/:userId/verification',
    patchUsersUserIdVerificationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users/:userId/verification/phone',
    patchUsersUserIdVerificationPhoneHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
