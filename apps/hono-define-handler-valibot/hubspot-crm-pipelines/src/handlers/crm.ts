import { Hono } from 'hono'
import {
  getCrmPipelines202609ObjectTypeHandler,
  postCrmPipelines202609ObjectTypeHandler,
  getCrmPipelines202609ObjectTypePipelineIdHandler,
  putCrmPipelines202609ObjectTypePipelineIdHandler,
  deleteCrmPipelines202609ObjectTypePipelineIdHandler,
  patchCrmPipelines202609ObjectTypePipelineIdHandler,
  getCrmPipelines202609ObjectTypePipelineIdAuditHandler,
  getCrmPipelines202609ObjectTypePipelineIdStagesHandler,
  postCrmPipelines202609ObjectTypePipelineIdStagesHandler,
  getCrmPipelines202609ObjectTypePipelineIdStagesStageIdHandler,
  putCrmPipelines202609ObjectTypePipelineIdStagesStageIdHandler,
  deleteCrmPipelines202609ObjectTypePipelineIdStagesStageIdHandler,
  patchCrmPipelines202609ObjectTypePipelineIdStagesStageIdHandler,
  getCrmPipelines202609ObjectTypePipelineIdStagesStageIdAuditHandler,
} from '../routes'

export const crmHandler = new Hono()
  .get(
    '/crm/pipelines/2026-09/:objectType',
    getCrmPipelines202609ObjectTypeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/pipelines/2026-09/:objectType',
    postCrmPipelines202609ObjectTypeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/pipelines/2026-09/:objectType/:pipelineId',
    getCrmPipelines202609ObjectTypePipelineIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/crm/pipelines/2026-09/:objectType/:pipelineId',
    putCrmPipelines202609ObjectTypePipelineIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/pipelines/2026-09/:objectType/:pipelineId',
    deleteCrmPipelines202609ObjectTypePipelineIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm/pipelines/2026-09/:objectType/:pipelineId',
    patchCrmPipelines202609ObjectTypePipelineIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/pipelines/2026-09/:objectType/:pipelineId/audit',
    getCrmPipelines202609ObjectTypePipelineIdAuditHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/pipelines/2026-09/:objectType/:pipelineId/stages',
    getCrmPipelines202609ObjectTypePipelineIdStagesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/pipelines/2026-09/:objectType/:pipelineId/stages',
    postCrmPipelines202609ObjectTypePipelineIdStagesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/pipelines/2026-09/:objectType/:pipelineId/stages/:stageId',
    getCrmPipelines202609ObjectTypePipelineIdStagesStageIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/crm/pipelines/2026-09/:objectType/:pipelineId/stages/:stageId',
    putCrmPipelines202609ObjectTypePipelineIdStagesStageIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/pipelines/2026-09/:objectType/:pipelineId/stages/:stageId',
    deleteCrmPipelines202609ObjectTypePipelineIdStagesStageIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm/pipelines/2026-09/:objectType/:pipelineId/stages/:stageId',
    patchCrmPipelines202609ObjectTypePipelineIdStagesStageIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/crm/pipelines/2026-09/:objectType/:pipelineId/stages/:stageId/audit',
    getCrmPipelines202609ObjectTypePipelineIdStagesStageIdAuditHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
