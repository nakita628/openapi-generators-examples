import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  PipelineStagePatchInputSchema,
  PipelinePatchInputSchema,
  PipelineStageInputSchema,
  PipelineInputSchema,
  PipelineReplaceInputSchema,
  PipelineStageReplaceInputSchema,
} from '../components'

export const crmHandler = new Hono()
  .get(
    '/crm/pipelines/2026-09/:objectType',
    sValidator('param', type({ objectType: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/pipelines/2026-09/:objectType',
    sValidator('param', type({ objectType: 'string' })),
    sValidator('json', PipelineInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/pipelines/2026-09/:objectType/:pipelineId',
    sValidator('param', type({ objectType: 'string', pipelineId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/pipelines/2026-09/:objectType/:pipelineId',
    sValidator('param', type({ objectType: 'string', pipelineId: 'string' })),
    sValidator(
      'query',
      type({
        'validateDealStageUsagesBeforeDelete?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'validateReferencesBeforeDelete?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    sValidator('json', PipelineReplaceInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/pipelines/2026-09/:objectType/:pipelineId',
    sValidator('param', type({ objectType: 'string', pipelineId: 'string' })),
    sValidator(
      'query',
      type({
        'validateDealStageUsagesBeforeDelete?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'validateReferencesBeforeDelete?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/pipelines/2026-09/:objectType/:pipelineId',
    sValidator('param', type({ objectType: 'string', pipelineId: 'string' })),
    sValidator(
      'query',
      type({
        'validateDealStageUsagesBeforeDelete?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'validateReferencesBeforeDelete?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    sValidator('json', PipelinePatchInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/pipelines/2026-09/:objectType/:pipelineId/audit',
    sValidator('param', type({ objectType: 'string', pipelineId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/pipelines/2026-09/:objectType/:pipelineId/stages',
    sValidator('param', type({ objectType: 'string', pipelineId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/pipelines/2026-09/:objectType/:pipelineId/stages',
    sValidator('param', type({ objectType: 'string', pipelineId: 'string' })),
    sValidator('json', PipelineStageInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/pipelines/2026-09/:objectType/:pipelineId/stages/:stageId',
    sValidator('param', type({ objectType: 'string', pipelineId: 'string', stageId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/pipelines/2026-09/:objectType/:pipelineId/stages/:stageId',
    sValidator('param', type({ objectType: 'string', pipelineId: 'string', stageId: 'string' })),
    sValidator('json', PipelineStageReplaceInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/pipelines/2026-09/:objectType/:pipelineId/stages/:stageId',
    sValidator('param', type({ objectType: 'string', pipelineId: 'string', stageId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/pipelines/2026-09/:objectType/:pipelineId/stages/:stageId',
    sValidator('param', type({ objectType: 'string', pipelineId: 'string', stageId: 'string' })),
    sValidator('json', PipelineStagePatchInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/pipelines/2026-09/:objectType/:pipelineId/stages/:stageId/audit',
    sValidator(
      'param',
      type({ objectType: 'string', pipelineId: type('string').and(/.+/), stageId: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
