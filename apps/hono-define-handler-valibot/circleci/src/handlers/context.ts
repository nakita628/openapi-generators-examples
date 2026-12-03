import { Hono } from 'hono'
import {
  getContextHandler,
  postContextHandler,
  getContextContextIdHandler,
  deleteContextContextIdHandler,
  getContextContextIdEnvironmentVariableHandler,
  putContextContextIdEnvironmentVariableEnvVarNameHandler,
  deleteContextContextIdEnvironmentVariableEnvVarNameHandler,
  getContextContextIdRestrictionsHandler,
  postContextContextIdRestrictionsHandler,
  deleteContextContextIdRestrictionsRestrictionIdHandler,
} from '../routes'

export const contextHandler = new Hono()
  .get(
    '/context',
    getContextHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/context',
    postContextHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/context/:context_id',
    getContextContextIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/context/:context_id',
    deleteContextContextIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/context/:context_id/environment-variable',
    getContextContextIdEnvironmentVariableHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/context/:context_id/environment-variable/:env_var_name',
    putContextContextIdEnvironmentVariableEnvVarNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/context/:context_id/environment-variable/:env_var_name',
    deleteContextContextIdEnvironmentVariableEnvVarNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/context/:context_id/restrictions',
    getContextContextIdRestrictionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/context/:context_id/restrictions',
    postContextContextIdRestrictionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/context/:context_id/restrictions/:restriction_id',
    deleteContextContextIdRestrictionsRestrictionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
