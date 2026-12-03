import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('param', z.object({ project_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/pipeline-definitions',
    sValidator('param', z.object({ project_id: z.string() })),
    sValidator('json', CreatePipelineDefinitionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/pipeline-definitions/:pipeline_definition_id',
    sValidator('param', z.object({ project_id: z.string(), pipeline_definition_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id/pipeline-definitions/:pipeline_definition_id',
    sValidator('param', z.object({ project_id: z.string(), pipeline_definition_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/projects/:project_id/pipeline-definitions/:pipeline_definition_id',
    sValidator('param', z.object({ project_id: z.string(), pipeline_definition_id: z.string() })),
    sValidator('json', UpdatePipelineDefinitionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/pipeline-definitions/:pipeline_definition_id/triggers',
    sValidator('param', z.object({ project_id: z.string(), pipeline_definition_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/pipeline-definitions/:pipeline_definition_id/triggers',
    sValidator('param', z.object({ project_id: z.string(), pipeline_definition_id: z.string() })),
    sValidator('json', CreateTriggerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/triggers/:trigger_id',
    sValidator('param', z.object({ project_id: z.string(), trigger_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id/triggers/:trigger_id',
    sValidator('param', z.object({ project_id: z.string(), trigger_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/projects/:project_id/triggers/:trigger_id',
    sValidator('param', z.object({ project_id: z.string(), trigger_id: z.string() })),
    sValidator('json', UpdateTriggerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/rollback',
    sValidator('param', z.object({ project_id: z.string() })),
    sValidator('json', RollbackProjectRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
