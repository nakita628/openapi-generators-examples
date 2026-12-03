import { Hono } from 'hono'
import {
  getTeamsUsernamePipelinesConfigVariablesIndexHandler,
  postTeamsUsernamePipelinesConfigVariablesIndexHandler,
  getTeamsUsernamePipelinesConfigVariablesVariableUuidHandler,
  putTeamsUsernamePipelinesConfigVariablesVariableUuidHandler,
  deleteTeamsUsernamePipelinesConfigVariablesVariableUuidHandler,
  getTeamsUsernameSearchCodeHandler,
} from '../routes'

export const teamsHandler = new Hono()
  .get(
    '/teams/:username/pipelines_config/variables/',
    getTeamsUsernamePipelinesConfigVariablesIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/teams/:username/pipelines_config/variables/',
    postTeamsUsernamePipelinesConfigVariablesIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teams/:username/pipelines_config/variables/:variable_uuid',
    getTeamsUsernamePipelinesConfigVariablesVariableUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/teams/:username/pipelines_config/variables/:variable_uuid',
    putTeamsUsernamePipelinesConfigVariablesVariableUuidHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/teams/:username/pipelines_config/variables/:variable_uuid',
    deleteTeamsUsernamePipelinesConfigVariablesVariableUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teams/:username/search/code',
    getTeamsUsernameSearchCodeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
