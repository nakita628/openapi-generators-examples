import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
    tbValidator('param', Type.Object({ project_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/pipeline-definitions',
    tbValidator('param', Type.Object({ project_id: Type.String() })),
    tbValidator('json', CreatePipelineDefinitionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/pipeline-definitions/:pipeline_definition_id',
    tbValidator(
      'param',
      Type.Object({ project_id: Type.String(), pipeline_definition_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id/pipeline-definitions/:pipeline_definition_id',
    tbValidator(
      'param',
      Type.Object({ project_id: Type.String(), pipeline_definition_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/projects/:project_id/pipeline-definitions/:pipeline_definition_id',
    tbValidator(
      'param',
      Type.Object({ project_id: Type.String(), pipeline_definition_id: Type.String() }),
    ),
    tbValidator('json', UpdatePipelineDefinitionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/pipeline-definitions/:pipeline_definition_id/triggers',
    tbValidator(
      'param',
      Type.Object({ project_id: Type.String(), pipeline_definition_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/pipeline-definitions/:pipeline_definition_id/triggers',
    tbValidator(
      'param',
      Type.Object({ project_id: Type.String(), pipeline_definition_id: Type.String() }),
    ),
    tbValidator('json', CreateTriggerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/triggers/:trigger_id',
    tbValidator('param', Type.Object({ project_id: Type.String(), trigger_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id/triggers/:trigger_id',
    tbValidator('param', Type.Object({ project_id: Type.String(), trigger_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/projects/:project_id/triggers/:trigger_id',
    tbValidator('param', Type.Object({ project_id: Type.String(), trigger_id: Type.String() })),
    tbValidator('json', UpdateTriggerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/rollback',
    tbValidator('param', Type.Object({ project_id: Type.String() })),
    tbValidator('json', RollbackProjectRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
