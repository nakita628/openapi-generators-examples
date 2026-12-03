import { Hono } from 'hono'
import {
  getProjectsProjectIdPipelineDefinitionsHandler,
  postProjectsProjectIdPipelineDefinitionsHandler,
  getProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdHandler,
  deleteProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdHandler,
  patchProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdHandler,
  getProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdTriggersHandler,
  postProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdTriggersHandler,
  getProjectsProjectIdTriggersTriggerIdHandler,
  deleteProjectsProjectIdTriggersTriggerIdHandler,
  patchProjectsProjectIdTriggersTriggerIdHandler,
  postProjectsProjectIdRollbackHandler,
} from '../routes'

export const projectsHandler = new Hono()
  .get(
    '/projects/:project_id/pipeline-definitions',
    getProjectsProjectIdPipelineDefinitionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:project_id/pipeline-definitions',
    postProjectsProjectIdPipelineDefinitionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:project_id/pipeline-definitions/:pipeline_definition_id',
    getProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/projects/:project_id/pipeline-definitions/:pipeline_definition_id',
    deleteProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/projects/:project_id/pipeline-definitions/:pipeline_definition_id',
    patchProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:project_id/pipeline-definitions/:pipeline_definition_id/triggers',
    getProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdTriggersHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/projects/:project_id/pipeline-definitions/:pipeline_definition_id/triggers',
    postProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdTriggersHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:project_id/triggers/:trigger_id',
    getProjectsProjectIdTriggersTriggerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/projects/:project_id/triggers/:trigger_id',
    deleteProjectsProjectIdTriggersTriggerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/projects/:project_id/triggers/:trigger_id',
    patchProjectsProjectIdTriggersTriggerIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:project_id/rollback',
    postProjectsProjectIdRollbackHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
