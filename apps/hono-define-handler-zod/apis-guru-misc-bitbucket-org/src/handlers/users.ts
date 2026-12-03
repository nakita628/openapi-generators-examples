import { Hono } from 'hono'
import {
  getUsersSelectedUserHandler,
  getUsersSelectedUserPipelinesConfigVariablesIndexHandler,
  postUsersSelectedUserPipelinesConfigVariablesIndexHandler,
  getUsersSelectedUserPipelinesConfigVariablesVariableUuidHandler,
  putUsersSelectedUserPipelinesConfigVariablesVariableUuidHandler,
  deleteUsersSelectedUserPipelinesConfigVariablesVariableUuidHandler,
  getUsersSelectedUserPropertiesAppKeyPropertyNameHandler,
  putUsersSelectedUserPropertiesAppKeyPropertyNameHandler,
  deleteUsersSelectedUserPropertiesAppKeyPropertyNameHandler,
  getUsersSelectedUserSearchCodeHandler,
  getUsersSelectedUserSshKeysHandler,
  postUsersSelectedUserSshKeysHandler,
  getUsersSelectedUserSshKeysKeyIdHandler,
  putUsersSelectedUserSshKeysKeyIdHandler,
  deleteUsersSelectedUserSshKeysKeyIdHandler,
} from '../routes'

export const usersHandler = new Hono()
  .get(
    '/users/:selected_user',
    getUsersSelectedUserHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:selected_user/pipelines_config/variables/',
    getUsersSelectedUserPipelinesConfigVariablesIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:selected_user/pipelines_config/variables/',
    postUsersSelectedUserPipelinesConfigVariablesIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:selected_user/pipelines_config/variables/:variable_uuid',
    getUsersSelectedUserPipelinesConfigVariablesVariableUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:selected_user/pipelines_config/variables/:variable_uuid',
    putUsersSelectedUserPipelinesConfigVariablesVariableUuidHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/users/:selected_user/pipelines_config/variables/:variable_uuid',
    deleteUsersSelectedUserPipelinesConfigVariablesVariableUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:selected_user/properties/:app_key/:property_name',
    getUsersSelectedUserPropertiesAppKeyPropertyNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:selected_user/properties/:app_key/:property_name',
    putUsersSelectedUserPropertiesAppKeyPropertyNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:selected_user/properties/:app_key/:property_name',
    deleteUsersSelectedUserPropertiesAppKeyPropertyNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:selected_user/search/code',
    getUsersSelectedUserSearchCodeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:selected_user/ssh-keys',
    getUsersSelectedUserSshKeysHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:selected_user/ssh-keys',
    postUsersSelectedUserSshKeysHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:selected_user/ssh-keys/:key_id',
    getUsersSelectedUserSshKeysKeyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:selected_user/ssh-keys/:key_id',
    putUsersSelectedUserSshKeysKeyIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:selected_user/ssh-keys/:key_id',
    deleteUsersSelectedUserSshKeysKeyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
