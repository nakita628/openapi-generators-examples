import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        objectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        pipelineId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/pipelines-rules/2026-09/:objectTypeId/:pipelineId',
    sValidator(
      'param',
      v.object({
        objectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        pipelineId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    sValidator('json', PublicPipelineRulesUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/pipelines-rules/2026-09/:objectTypeId/:pipelineId',
    sValidator(
      'param',
      v.object({
        objectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        pipelineId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/pipelines-rules/2026-09/:objectTypeId/:pipelineId',
    sValidator(
      'param',
      v.object({
        objectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        pipelineId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    sValidator('json', PublicPipelineRulesPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/pipelines-rules/2026-09/:objectTypeId/:pipelineId/approvals/start',
    sValidator(
      'param',
      v.object({
        objectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        pipelineId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    sValidator('json', PublicCreateApprovalRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/pipelines-rules/2026-09/:objectTypeId/:pipelineId/approvals/:objectId',
    sValidator(
      'param',
      v.object({
        objectId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
        objectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        pipelineId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/pipelines-rules/2026-09/:objectTypeId/:pipelineId/stage-edit-permissions',
    sValidator(
      'param',
      v.object({
        objectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        pipelineId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/pipelines-rules/2026-09/:objectTypeId/:pipelineId/stage-edit-permissions',
    sValidator(
      'param',
      v.object({
        objectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        pipelineId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    sValidator('json', PublicPipelineStagePermissionsUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
