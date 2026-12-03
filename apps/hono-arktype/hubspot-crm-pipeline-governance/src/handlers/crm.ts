import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  PublicCreateApprovalRequestSchema,
  PublicPipelineRulesPatchRequestSchema,
  PublicPipelineRulesUpdateRequestSchema,
  PublicPipelineStagePermissionsUpdateRequestSchema,
} from '../components'

export const crmHandler = new Hono()
  .get(
    '/crm/pipelines-rules/2026-09/:objectTypeId/:pipelineId',
    sValidator('param', type({ objectTypeId: 'string', pipelineId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/pipelines-rules/2026-09/:objectTypeId/:pipelineId',
    sValidator('param', type({ objectTypeId: 'string', pipelineId: 'string' })),
    sValidator('json', PublicPipelineRulesUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/pipelines-rules/2026-09/:objectTypeId/:pipelineId',
    sValidator('param', type({ objectTypeId: 'string', pipelineId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/pipelines-rules/2026-09/:objectTypeId/:pipelineId',
    sValidator('param', type({ objectTypeId: 'string', pipelineId: 'string' })),
    sValidator('json', PublicPipelineRulesPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/pipelines-rules/2026-09/:objectTypeId/:pipelineId/approvals/start',
    sValidator('param', type({ objectTypeId: 'string', pipelineId: 'string' })),
    sValidator('json', PublicCreateApprovalRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/pipelines-rules/2026-09/:objectTypeId/:pipelineId/approvals/:objectId',
    sValidator(
      'param',
      type({
        objectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        objectTypeId: 'string',
        pipelineId: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/pipelines-rules/2026-09/:objectTypeId/:pipelineId/stage-edit-permissions',
    sValidator('param', type({ objectTypeId: 'string', pipelineId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/pipelines-rules/2026-09/:objectTypeId/:pipelineId/stage-edit-permissions',
    sValidator('param', type({ objectTypeId: 'string', pipelineId: 'string' })),
    sValidator('json', PublicPipelineStagePermissionsUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
