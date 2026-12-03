import { t, type UnwrapSchema } from 'elysia'

export const CrmModel = {
  getCrmPipelines202609ObjectTypeGetAllParams: t.Object({
    objectType: t.String({ example: null }),
  }),
  postCrmPipelines202609ObjectTypeCreateParams: t.Object({
    objectType: t.String({ example: null }),
  }),
  getCrmPipelines202609ObjectTypePipelineIdGetByIdParams: t.Object({
    objectType: t.String({ example: null }),
    pipelineId: t.String({ example: null }),
  }),
  putCrmPipelines202609ObjectTypePipelineIdReplaceParams: t.Object({
    objectType: t.String({ example: null }),
    pipelineId: t.String({ example: null }),
  }),
  putCrmPipelines202609ObjectTypePipelineIdReplaceQuery: t.Object({
    validateDealStageUsagesBeforeDelete: t.Optional(t.Boolean({ example: null, default: false })),
    validateReferencesBeforeDelete: t.Optional(t.Boolean({ example: null, default: false })),
  }),
  deleteCrmPipelines202609ObjectTypePipelineIdArchiveParams: t.Object({
    objectType: t.String({ example: null }),
    pipelineId: t.String({ example: null }),
  }),
  deleteCrmPipelines202609ObjectTypePipelineIdArchiveQuery: t.Object({
    validateDealStageUsagesBeforeDelete: t.Optional(t.Boolean({ example: null, default: false })),
    validateReferencesBeforeDelete: t.Optional(t.Boolean({ example: null, default: false })),
  }),
  patchCrmPipelines202609ObjectTypePipelineIdUpdateParams: t.Object({
    objectType: t.String({ example: null }),
    pipelineId: t.String({ example: null }),
  }),
  patchCrmPipelines202609ObjectTypePipelineIdUpdateQuery: t.Object({
    validateDealStageUsagesBeforeDelete: t.Optional(t.Boolean({ example: null, default: false })),
    validateReferencesBeforeDelete: t.Optional(t.Boolean({ example: null, default: false })),
  }),
  getCrmPipelines202609ObjectTypePipelineIdAuditGetAuditParams: t.Object({
    objectType: t.String({ example: null }),
    pipelineId: t.String({ example: null }),
  }),
  getCrmPipelines202609ObjectTypePipelineIdStagesGetAllParams: t.Object({
    objectType: t.String({ example: null }),
    pipelineId: t.String({ example: null }),
  }),
  postCrmPipelines202609ObjectTypePipelineIdStagesCreateParams: t.Object({
    objectType: t.String({ example: null }),
    pipelineId: t.String({ example: null }),
  }),
  getCrmPipelines202609ObjectTypePipelineIdStagesStageIdGetByIdParams: t.Object({
    objectType: t.String({ example: null }),
    pipelineId: t.String({ example: null }),
    stageId: t.String({ example: null }),
  }),
  putCrmPipelines202609ObjectTypePipelineIdStagesStageIdReplaceParams: t.Object({
    objectType: t.String({ example: null }),
    pipelineId: t.String({ example: null }),
    stageId: t.String({ example: null }),
  }),
  deleteCrmPipelines202609ObjectTypePipelineIdStagesStageIdArchiveParams: t.Object({
    objectType: t.String({ example: null }),
    pipelineId: t.String({ example: null }),
    stageId: t.String({ example: null }),
  }),
  patchCrmPipelines202609ObjectTypePipelineIdStagesStageIdUpdateParams: t.Object({
    objectType: t.String({ example: null }),
    pipelineId: t.String({ example: null }),
    stageId: t.String({ example: null }),
  }),
  getCrmPipelines202609ObjectTypePipelineIdStagesStageIdAuditGetAuditParams: t.Object({
    objectType: t.String({ example: null }),
    pipelineId: t.String({ pattern: '.+', example: null }),
    stageId: t.String({ example: null }),
  }),
} as const

export type CrmModel = { [k in keyof typeof CrmModel]: UnwrapSchema<(typeof CrmModel)[k]> }
