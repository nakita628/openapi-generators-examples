import { Hono } from 'hono'
import {
  getIntegrationMappingsSlackHandler,
  postIntegrationMappingsSlackHandler,
  putIntegrationMappingsSlackIntegrationMappingIdHandler,
  deleteIntegrationMappingsSlackIntegrationMappingIdHandler,
  getIntegrationMappingsTeamsHandler,
  postIntegrationMappingsTeamsHandler,
  putIntegrationMappingsTeamsIntegrationMappingIdHandler,
  deleteIntegrationMappingsTeamsIntegrationMappingIdHandler,
} from '../routes'

export const integrationMappingsHandler = new Hono()
  .get(
    '/integration_mappings/slack',
    getIntegrationMappingsSlackHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/integration_mappings/slack',
    postIntegrationMappingsSlackHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/integration_mappings/slack/:integration_mapping_id',
    putIntegrationMappingsSlackIntegrationMappingIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/integration_mappings/slack/:integration_mapping_id',
    deleteIntegrationMappingsSlackIntegrationMappingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/integration_mappings/teams',
    getIntegrationMappingsTeamsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/integration_mappings/teams',
    postIntegrationMappingsTeamsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/integration_mappings/teams/:integration_mapping_id',
    putIntegrationMappingsTeamsIntegrationMappingIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/integration_mappings/teams/:integration_mapping_id',
    deleteIntegrationMappingsTeamsIntegrationMappingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
