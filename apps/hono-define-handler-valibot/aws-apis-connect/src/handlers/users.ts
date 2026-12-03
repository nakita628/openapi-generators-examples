import { Hono } from 'hono'
import {
  putUsersInstanceIdHandler,
  getUsersInstanceIdUserIdHandler,
  deleteUsersInstanceIdUserIdHandler,
  postUsersInstanceIdUserIdContactHandler,
  putUsersInstanceIdUserIdStatusHandler,
  postUsersInstanceIdUserIdHierarchyHandler,
  postUsersInstanceIdUserIdIdentityInfoHandler,
  postUsersInstanceIdUserIdPhoneConfigHandler,
  postUsersInstanceIdUserIdRoutingProfileHandler,
  postUsersInstanceIdUserIdSecurityProfilesHandler,
} from '../routes'

export const usersHandler = new Hono()
  .put(
    '/users/:InstanceId',
    putUsersInstanceIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:InstanceId/:UserId',
    getUsersInstanceIdUserIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:InstanceId/:UserId',
    deleteUsersInstanceIdUserIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:InstanceId/:UserId/contact',
    postUsersInstanceIdUserIdContactHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:InstanceId/:UserId/status',
    putUsersInstanceIdUserIdStatusHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:InstanceId/:UserId/hierarchy',
    postUsersInstanceIdUserIdHierarchyHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:InstanceId/:UserId/identity-info',
    postUsersInstanceIdUserIdIdentityInfoHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:InstanceId/:UserId/phone-config',
    postUsersInstanceIdUserIdPhoneConfigHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:InstanceId/:UserId/routing-profile',
    postUsersInstanceIdUserIdRoutingProfileHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:InstanceId/:UserId/security-profiles',
    postUsersInstanceIdUserIdSecurityProfilesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
