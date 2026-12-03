import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const workflowsHandler = new Hono()
  .get(
    '/workflows',
    sValidator(
      'query',
      v.object({
        callout_trigger: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        interval: v.optional(v.string()),
        name: v.optional(v.string()),
        ondemand_trigger: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        scheduled_trigger: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        page_length: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.string(),
        'zuora-entity-ids': v.optional(v.string()),
        'zuora-track-id': v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workflows/import',
    sValidator(
      'header',
      v.partial(v.object({ 'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/metrics.json',
    sValidator(
      'query',
      v.object({
        startDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        endDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        metrics: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.string(),
        'zuora-entity-ids': v.optional(v.string()),
        'zuora-track-id': v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/tasks',
    sValidator(
      'query',
      v.object({
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        instance: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        action_type: v.optional(v.string()),
        object: v.optional(v.string()),
        object_id: v.optional(v.string()),
        call_type: v.optional(v.string()),
        workflow_id: v.optional(v.string()),
        tags: v.optional(v.string()),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        page_length: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.string(),
        'zuora-entity-ids': v.optional(v.string()),
        'zuora-track-id': v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workflows/tasks/batch_update',
    sValidator(
      'header',
      v.object({
        authorization: v.string(),
        'zuora-entity-ids': v.optional(v.string()),
        'zuora-track-id': v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/tasks/:task_id',
    sValidator('param', v.object({ task_id: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.string(),
        'zuora-entity-ids': v.optional(v.string()),
        'zuora-track-id': v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workflows/tasks/:task_id/rerun',
    sValidator('param', v.object({ task_id: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.string(),
        'zuora-entity-ids': v.optional(v.string()),
        'zuora-track-id': v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/:workflow_id',
    sValidator('param', v.object({ workflow_id: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.string(),
        'zuora-entity-ids': v.optional(v.string()),
        'zuora-track-id': v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workflows/:workflow_id',
    sValidator('param', v.object({ workflow_id: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.string(),
        'zuora-entity-ids': v.optional(v.string()),
        'zuora-track-id': v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/workflows/:workflow_id',
    sValidator('param', v.object({ workflow_id: v.string() })),
    sValidator(
      'header',
      v.object({ 'zuora-entity-ids': v.optional(v.string()), authorization: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/:workflow_id/export',
    sValidator(
      'param',
      v.object({
        workflow_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(v.object({ 'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workflows/:workflow_id/run',
    sValidator(
      'param',
      v.object({
        workflow_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.string(),
        'zuora-entity-ids': v.optional(v.string()),
        'zuora-track-id': v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
