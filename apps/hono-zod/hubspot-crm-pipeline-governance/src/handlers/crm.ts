import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  PublicCreateApprovalRequestSchema,
  PublicPipelineRulesPatchRequestSchema,
  PublicPipelineRulesUpdateRequestSchema,
  PublicPipelineStagePermissionsUpdateRequestSchema,
} from '../components'

export const crmHandler = new Hono()
  .get(
    '/crm/pipelines-rules/2026-09/:objectTypeId/:pipelineId',
    sValidator(
      'param',
      z.object({
        objectTypeId: z.string().meta({ examples: [null] }),
        pipelineId: z.string().meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/pipelines-rules/2026-09/:objectTypeId/:pipelineId',
    sValidator(
      'param',
      z.object({
        objectTypeId: z.string().meta({ examples: [null] }),
        pipelineId: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator('json', PublicPipelineRulesUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/pipelines-rules/2026-09/:objectTypeId/:pipelineId',
    sValidator(
      'param',
      z.object({
        objectTypeId: z.string().meta({ examples: [null] }),
        pipelineId: z.string().meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/pipelines-rules/2026-09/:objectTypeId/:pipelineId',
    sValidator(
      'param',
      z.object({
        objectTypeId: z.string().meta({ examples: [null] }),
        pipelineId: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator('json', PublicPipelineRulesPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/pipelines-rules/2026-09/:objectTypeId/:pipelineId/approvals/start',
    sValidator(
      'param',
      z.object({
        objectTypeId: z.string().meta({ examples: [null] }),
        pipelineId: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator('json', PublicCreateApprovalRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/pipelines-rules/2026-09/:objectTypeId/:pipelineId/approvals/:objectId',
    sValidator(
      'param',
      z.object({
        objectId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
        objectTypeId: z.string().meta({ examples: [null] }),
        pipelineId: z.string().meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/pipelines-rules/2026-09/:objectTypeId/:pipelineId/stage-edit-permissions',
    sValidator(
      'param',
      z.object({
        objectTypeId: z.string().meta({ examples: [null] }),
        pipelineId: z.string().meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/pipelines-rules/2026-09/:objectTypeId/:pipelineId/stage-edit-permissions',
    sValidator(
      'param',
      z.object({
        objectTypeId: z.string().meta({ examples: [null] }),
        pipelineId: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator('json', PublicPipelineStagePermissionsUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
