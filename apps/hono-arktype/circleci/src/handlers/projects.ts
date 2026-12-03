import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CreatePipelineDefinitionRequestSchema,
  UpdatePipelineDefinitionRequestSchema,
  CreateTriggerRequestSchema,
  UpdateTriggerRequestSchema,
  RollbackProjectRequestSchema,
} from '../components'

export const projectsHandler = new Hono()
  .get(
    '/projects/:project_id/pipeline-definitions',
    sValidator('param', type({ project_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/pipeline-definitions',
    sValidator('param', type({ project_id: 'string' })),
    sValidator('json', CreatePipelineDefinitionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/pipeline-definitions/:pipeline_definition_id',
    sValidator('param', type({ project_id: 'string', pipeline_definition_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id/pipeline-definitions/:pipeline_definition_id',
    sValidator('param', type({ project_id: 'string', pipeline_definition_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/projects/:project_id/pipeline-definitions/:pipeline_definition_id',
    sValidator('param', type({ project_id: 'string', pipeline_definition_id: 'string' })),
    sValidator('json', UpdatePipelineDefinitionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/pipeline-definitions/:pipeline_definition_id/triggers',
    sValidator('param', type({ project_id: 'string', pipeline_definition_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/pipeline-definitions/:pipeline_definition_id/triggers',
    sValidator('param', type({ project_id: 'string', pipeline_definition_id: 'string' })),
    sValidator('json', CreateTriggerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/triggers/:trigger_id',
    sValidator('param', type({ project_id: 'string', trigger_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id/triggers/:trigger_id',
    sValidator('param', type({ project_id: 'string', trigger_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/projects/:project_id/triggers/:trigger_id',
    sValidator('param', type({ project_id: 'string', trigger_id: 'string' })),
    sValidator('json', UpdateTriggerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/rollback',
    sValidator('param', type({ project_id: 'string' })),
    sValidator('json', RollbackProjectRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
