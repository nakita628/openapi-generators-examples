import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const workflowsHandler = new Hono()
  .get(
    '/workflows',
    sValidator(
      'query',
      z.object({
        callout_trigger: z.stringbool().exactOptional(),
        interval: z.string().exactOptional(),
        name: z.string().exactOptional(),
        ondemand_trigger: z.stringbool().exactOptional(),
        scheduled_trigger: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        page_length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string(),
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workflows/import',
    sValidator('header', z.object({ 'zuora-track-id': z.string().max(64).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/metrics.json',
    sValidator(
      'query',
      z.object({ startDate: z.iso.date(), endDate: z.iso.date(), metrics: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string(),
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/tasks',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        instance: z.stringbool().exactOptional(),
        action_type: z.string().exactOptional(),
        object: z.string().exactOptional(),
        object_id: z.string().exactOptional(),
        call_type: z.string().exactOptional(),
        workflow_id: z.string().exactOptional(),
        tags: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        page_length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string(),
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workflows/tasks/batch_update',
    sValidator(
      'header',
      z.object({
        authorization: z.string(),
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/tasks/:task_id',
    sValidator('param', z.object({ task_id: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string(),
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workflows/tasks/:task_id/rerun',
    sValidator('param', z.object({ task_id: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string(),
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/:workflow_id',
    sValidator('param', z.object({ workflow_id: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string(),
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workflows/:workflow_id',
    sValidator('param', z.object({ workflow_id: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string(),
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/workflows/:workflow_id',
    sValidator('param', z.object({ workflow_id: z.string() })),
    sValidator(
      'header',
      z.object({ 'zuora-entity-ids': z.string().exactOptional(), authorization: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/:workflow_id/export',
    sValidator(
      'param',
      z.object({
        workflow_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('header', z.object({ 'zuora-track-id': z.string().max(64).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workflows/:workflow_id/run',
    sValidator(
      'param',
      z.object({
        workflow_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string(),
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
