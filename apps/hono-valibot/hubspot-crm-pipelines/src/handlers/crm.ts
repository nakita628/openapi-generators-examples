import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator(
      'param',
      v.object({ objectType: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/pipelines/2026-09/:objectType',
    sValidator(
      'param',
      v.object({ objectType: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    sValidator('json', PipelineInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/pipelines/2026-09/:objectType/:pipelineId',
    sValidator(
      'param',
      v.object({
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        pipelineId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/pipelines/2026-09/:objectType/:pipelineId',
    sValidator(
      'param',
      v.object({
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        pipelineId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    sValidator(
      'query',
      v.object({
        validateDealStageUsagesBeforeDelete: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [null] }),
        ),
        validateReferencesBeforeDelete: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    sValidator('json', PipelineReplaceInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/pipelines/2026-09/:objectType/:pipelineId',
    sValidator(
      'param',
      v.object({
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        pipelineId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    sValidator(
      'query',
      v.object({
        validateDealStageUsagesBeforeDelete: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [null] }),
        ),
        validateReferencesBeforeDelete: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/pipelines/2026-09/:objectType/:pipelineId',
    sValidator(
      'param',
      v.object({
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        pipelineId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    sValidator(
      'query',
      v.object({
        validateDealStageUsagesBeforeDelete: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [null] }),
        ),
        validateReferencesBeforeDelete: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    sValidator('json', PipelinePatchInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/pipelines/2026-09/:objectType/:pipelineId/audit',
    sValidator(
      'param',
      v.object({
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        pipelineId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/pipelines/2026-09/:objectType/:pipelineId/stages',
    sValidator(
      'param',
      v.object({
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        pipelineId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/pipelines/2026-09/:objectType/:pipelineId/stages',
    sValidator(
      'param',
      v.object({
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        pipelineId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    sValidator('json', PipelineStageInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/pipelines/2026-09/:objectType/:pipelineId/stages/:stageId',
    sValidator(
      'param',
      v.object({
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        pipelineId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        stageId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/pipelines/2026-09/:objectType/:pipelineId/stages/:stageId',
    sValidator(
      'param',
      v.object({
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        pipelineId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        stageId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    sValidator('json', PipelineStageReplaceInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/pipelines/2026-09/:objectType/:pipelineId/stages/:stageId',
    sValidator(
      'param',
      v.object({
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        pipelineId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        stageId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/pipelines/2026-09/:objectType/:pipelineId/stages/:stageId',
    sValidator(
      'param',
      v.object({
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        pipelineId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        stageId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    sValidator('json', PipelineStagePatchInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/pipelines/2026-09/:objectType/:pipelineId/stages/:stageId/audit',
    sValidator(
      'param',
      v.object({
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        pipelineId: v.pipe(v.pipe(v.string(), v.regex(/.+/)), v.metadata({ examples: [null] })),
        stageId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
