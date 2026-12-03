import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('param', z.object({ objectType: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/pipelines/2026-09/:objectType',
    sValidator('param', z.object({ objectType: z.string().meta({ examples: [null] }) })),
    sValidator('json', PipelineInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/pipelines/2026-09/:objectType/:pipelineId',
    sValidator(
      'param',
      z.object({
        objectType: z.string().meta({ examples: [null] }),
        pipelineId: z.string().meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/pipelines/2026-09/:objectType/:pipelineId',
    sValidator(
      'param',
      z.object({
        objectType: z.string().meta({ examples: [null] }),
        pipelineId: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        validateDealStageUsagesBeforeDelete: z
          .stringbool()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
        validateReferencesBeforeDelete: z
          .stringbool()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    sValidator('json', PipelineReplaceInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/pipelines/2026-09/:objectType/:pipelineId',
    sValidator(
      'param',
      z.object({
        objectType: z.string().meta({ examples: [null] }),
        pipelineId: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        validateDealStageUsagesBeforeDelete: z
          .stringbool()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
        validateReferencesBeforeDelete: z
          .stringbool()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/pipelines/2026-09/:objectType/:pipelineId',
    sValidator(
      'param',
      z.object({
        objectType: z.string().meta({ examples: [null] }),
        pipelineId: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        validateDealStageUsagesBeforeDelete: z
          .stringbool()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
        validateReferencesBeforeDelete: z
          .stringbool()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    sValidator('json', PipelinePatchInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/pipelines/2026-09/:objectType/:pipelineId/audit',
    sValidator(
      'param',
      z.object({
        objectType: z.string().meta({ examples: [null] }),
        pipelineId: z.string().meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/pipelines/2026-09/:objectType/:pipelineId/stages',
    sValidator(
      'param',
      z.object({
        objectType: z.string().meta({ examples: [null] }),
        pipelineId: z.string().meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/pipelines/2026-09/:objectType/:pipelineId/stages',
    sValidator(
      'param',
      z.object({
        objectType: z.string().meta({ examples: [null] }),
        pipelineId: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator('json', PipelineStageInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/pipelines/2026-09/:objectType/:pipelineId/stages/:stageId',
    sValidator(
      'param',
      z.object({
        objectType: z.string().meta({ examples: [null] }),
        pipelineId: z.string().meta({ examples: [null] }),
        stageId: z.string().meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/pipelines/2026-09/:objectType/:pipelineId/stages/:stageId',
    sValidator(
      'param',
      z.object({
        objectType: z.string().meta({ examples: [null] }),
        pipelineId: z.string().meta({ examples: [null] }),
        stageId: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator('json', PipelineStageReplaceInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/pipelines/2026-09/:objectType/:pipelineId/stages/:stageId',
    sValidator(
      'param',
      z.object({
        objectType: z.string().meta({ examples: [null] }),
        pipelineId: z.string().meta({ examples: [null] }),
        stageId: z.string().meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/pipelines/2026-09/:objectType/:pipelineId/stages/:stageId',
    sValidator(
      'param',
      z.object({
        objectType: z.string().meta({ examples: [null] }),
        pipelineId: z.string().meta({ examples: [null] }),
        stageId: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator('json', PipelineStagePatchInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/pipelines/2026-09/:objectType/:pipelineId/stages/:stageId/audit',
    sValidator(
      'param',
      z.object({
        objectType: z.string().meta({ examples: [null] }),
        pipelineId: z
          .string()
          .regex(/.+/)
          .meta({ examples: [null] }),
        stageId: z.string().meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
