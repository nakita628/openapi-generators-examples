import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('param', v.object({ project_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/pipeline-definitions',
    sValidator('param', v.object({ project_id: v.string() })),
    sValidator('json', CreatePipelineDefinitionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/pipeline-definitions/:pipeline_definition_id',
    sValidator('param', v.object({ project_id: v.string(), pipeline_definition_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id/pipeline-definitions/:pipeline_definition_id',
    sValidator('param', v.object({ project_id: v.string(), pipeline_definition_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/projects/:project_id/pipeline-definitions/:pipeline_definition_id',
    sValidator('param', v.object({ project_id: v.string(), pipeline_definition_id: v.string() })),
    sValidator('json', UpdatePipelineDefinitionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/pipeline-definitions/:pipeline_definition_id/triggers',
    sValidator('param', v.object({ project_id: v.string(), pipeline_definition_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/pipeline-definitions/:pipeline_definition_id/triggers',
    sValidator('param', v.object({ project_id: v.string(), pipeline_definition_id: v.string() })),
    sValidator('json', CreateTriggerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/triggers/:trigger_id',
    sValidator('param', v.object({ project_id: v.string(), trigger_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id/triggers/:trigger_id',
    sValidator('param', v.object({ project_id: v.string(), trigger_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/projects/:project_id/triggers/:trigger_id',
    sValidator('param', v.object({ project_id: v.string(), trigger_id: v.string() })),
    sValidator('json', UpdateTriggerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/rollback',
    sValidator('param', v.object({ project_id: v.string() })),
    sValidator('json', RollbackProjectRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
