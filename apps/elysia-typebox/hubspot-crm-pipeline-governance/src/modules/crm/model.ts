import { t, type UnwrapSchema } from 'elysia'

export const CrmModel = {
  getCrmPipelinesRules202609ObjectTypeIdPipelineIdParams: t.Object({
    objectTypeId: t.String({ example: null }),
    pipelineId: t.String({ example: null }),
  }),
  putCrmPipelinesRules202609ObjectTypeIdPipelineIdParams: t.Object({
    objectTypeId: t.String({ example: null }),
    pipelineId: t.String({ example: null }),
  }),
  deleteCrmPipelinesRules202609ObjectTypeIdPipelineIdParams: t.Object({
    objectTypeId: t.String({ example: null }),
    pipelineId: t.String({ example: null }),
  }),
  patchCrmPipelinesRules202609ObjectTypeIdPipelineIdParams: t.Object({
    objectTypeId: t.String({ example: null }),
    pipelineId: t.String({ example: null }),
  }),
  postCrmPipelinesRules202609ObjectTypeIdPipelineIdApprovalsStartCrmPipelinesRules202609BetaObjectTypeIdPipelineIdApprovalsStartParams:
    t.Object({
      objectTypeId: t.String({ example: null }),
      pipelineId: t.String({ example: null }),
    }),
  getCrmPipelinesRules202609ObjectTypeIdPipelineIdApprovalsObjectIdParams: t.Object({
    objectId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    objectTypeId: t.String({ example: null }),
    pipelineId: t.String({ example: null }),
  }),
  getCrmPipelinesRules202609ObjectTypeIdPipelineIdStageEditPermissionsParams: t.Object({
    objectTypeId: t.String({ example: null }),
    pipelineId: t.String({ example: null }),
  }),
  putCrmPipelinesRules202609ObjectTypeIdPipelineIdStageEditPermissionsParams: t.Object({
    objectTypeId: t.String({ example: null }),
    pipelineId: t.String({ example: null }),
  }),
} as const

export type CrmModel = { [k in keyof typeof CrmModel]: UnwrapSchema<(typeof CrmModel)[k]> }
