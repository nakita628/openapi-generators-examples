import { Hono } from 'hono'
import {
  getCrmPipelinesRules202609ObjectTypeIdPipelineIdHandler,
  putCrmPipelinesRules202609ObjectTypeIdPipelineIdHandler,
  deleteCrmPipelinesRules202609ObjectTypeIdPipelineIdHandler,
  patchCrmPipelinesRules202609ObjectTypeIdPipelineIdHandler,
  postCrmPipelinesRules202609ObjectTypeIdPipelineIdApprovalsStartHandler,
  getCrmPipelinesRules202609ObjectTypeIdPipelineIdApprovalsObjectIdHandler,
  getCrmPipelinesRules202609ObjectTypeIdPipelineIdStageEditPermissionsHandler,
  putCrmPipelinesRules202609ObjectTypeIdPipelineIdStageEditPermissionsHandler,
} from '../routes'

export const crmHandler = new Hono()
  .get(
    '/crm/pipelines-rules/2026-09/:objectTypeId/:pipelineId',
    getCrmPipelinesRules202609ObjectTypeIdPipelineIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/crm/pipelines-rules/2026-09/:objectTypeId/:pipelineId',
    putCrmPipelinesRules202609ObjectTypeIdPipelineIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/pipelines-rules/2026-09/:objectTypeId/:pipelineId',
    deleteCrmPipelinesRules202609ObjectTypeIdPipelineIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm/pipelines-rules/2026-09/:objectTypeId/:pipelineId',
    patchCrmPipelinesRules202609ObjectTypeIdPipelineIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/pipelines-rules/2026-09/:objectTypeId/:pipelineId/approvals/start',
    postCrmPipelinesRules202609ObjectTypeIdPipelineIdApprovalsStartHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/crm/pipelines-rules/2026-09/:objectTypeId/:pipelineId/approvals/:objectId',
    getCrmPipelinesRules202609ObjectTypeIdPipelineIdApprovalsObjectIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/crm/pipelines-rules/2026-09/:objectTypeId/:pipelineId/stage-edit-permissions',
    getCrmPipelinesRules202609ObjectTypeIdPipelineIdStageEditPermissionsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/crm/pipelines-rules/2026-09/:objectTypeId/:pipelineId/stage-edit-permissions',
    putCrmPipelinesRules202609ObjectTypeIdPipelineIdStageEditPermissionsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
