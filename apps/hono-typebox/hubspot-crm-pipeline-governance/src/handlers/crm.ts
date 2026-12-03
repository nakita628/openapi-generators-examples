import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  PublicCreateApprovalRequestSchema,
  PublicPipelineRulesPatchRequestSchema,
  PublicPipelineRulesUpdateRequestSchema,
  PublicPipelineStagePermissionsUpdateRequestSchema,
} from '../components'

export const crmHandler = new Hono()
  .get(
    '/crm/pipelines-rules/2026-09/:objectTypeId/:pipelineId',
    tbValidator(
      'param',
      Type.Object({
        objectTypeId: Type.String({ examples: [null] }),
        pipelineId: Type.String({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/pipelines-rules/2026-09/:objectTypeId/:pipelineId',
    tbValidator(
      'param',
      Type.Object({
        objectTypeId: Type.String({ examples: [null] }),
        pipelineId: Type.String({ examples: [null] }),
      }),
    ),
    tbValidator('json', PublicPipelineRulesUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/pipelines-rules/2026-09/:objectTypeId/:pipelineId',
    tbValidator(
      'param',
      Type.Object({
        objectTypeId: Type.String({ examples: [null] }),
        pipelineId: Type.String({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/pipelines-rules/2026-09/:objectTypeId/:pipelineId',
    tbValidator(
      'param',
      Type.Object({
        objectTypeId: Type.String({ examples: [null] }),
        pipelineId: Type.String({ examples: [null] }),
      }),
    ),
    tbValidator('json', PublicPipelineRulesPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/pipelines-rules/2026-09/:objectTypeId/:pipelineId/approvals/start',
    tbValidator(
      'param',
      Type.Object({
        objectTypeId: Type.String({ examples: [null] }),
        pipelineId: Type.String({ examples: [null] }),
      }),
    ),
    tbValidator('json', PublicCreateApprovalRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/pipelines-rules/2026-09/:objectTypeId/:pipelineId/approvals/:objectId',
    tbValidator(
      'param',
      Type.Object({
        objectId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        objectTypeId: Type.String({ examples: [null] }),
        pipelineId: Type.String({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/pipelines-rules/2026-09/:objectTypeId/:pipelineId/stage-edit-permissions',
    tbValidator(
      'param',
      Type.Object({
        objectTypeId: Type.String({ examples: [null] }),
        pipelineId: Type.String({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/pipelines-rules/2026-09/:objectTypeId/:pipelineId/stage-edit-permissions',
    tbValidator(
      'param',
      Type.Object({
        objectTypeId: Type.String({ examples: [null] }),
        pipelineId: Type.String({ examples: [null] }),
      }),
    ),
    tbValidator('json', PublicPipelineStagePermissionsUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
