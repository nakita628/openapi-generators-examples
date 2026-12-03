import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  BatchInputCallbackCompletionBatchRequestSchema,
  CallbackCompletionRequestSchema,
  PublicActionDefinitionEggSchema,
  PublicActionDefinitionPatchSchema,
  PublicActionDefinitionRequiresObjectRequestSchema,
} from '../components'

export const automationHandler = new Hono()
  .get(
    '/automation/actions/2026-09/:appId',
    sValidator(
      'param',
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        archived: z
          .stringbool()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automation/actions/2026-09/:appId',
    sValidator(
      'param',
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
      }),
    ),
    sValidator('json', PublicActionDefinitionEggSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/actions/2026-09/:appId/:definitionId',
    sValidator(
      'param',
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        definitionId: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        archived: z
          .stringbool()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automation/actions/2026-09/:appId/:definitionId',
    sValidator(
      'param',
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        definitionId: z.string().meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/automation/actions/2026-09/:appId/:definitionId',
    sValidator(
      'param',
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        definitionId: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator('json', PublicActionDefinitionPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/actions/2026-09/:appId/:definitionId/functions',
    sValidator(
      'param',
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        definitionId: z.string().meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/actions/2026-09/:appId/:definitionId/functions/:functionType',
    sValidator(
      'param',
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        definitionId: z.string().meta({ examples: [null] }),
        functionType: z
          .enum([
            'POST_ACTION_EXECUTION',
            'POST_FETCH_OPTIONS',
            'PRE_ACTION_EXECUTION',
            'PRE_FETCH_OPTIONS',
          ])
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/automation/actions/2026-09/:appId/:definitionId/functions/:functionType',
    sValidator(
      'param',
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        definitionId: z.string().meta({ examples: [null] }),
        functionType: z
          .enum([
            'POST_ACTION_EXECUTION',
            'POST_FETCH_OPTIONS',
            'PRE_ACTION_EXECUTION',
            'PRE_FETCH_OPTIONS',
          ])
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automation/actions/2026-09/:appId/:definitionId/functions/:functionType',
    sValidator(
      'param',
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        definitionId: z.string().meta({ examples: [null] }),
        functionType: z
          .enum([
            'POST_ACTION_EXECUTION',
            'POST_FETCH_OPTIONS',
            'PRE_ACTION_EXECUTION',
            'PRE_FETCH_OPTIONS',
          ])
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/actions/2026-09/:appId/:definitionId/functions/:functionType/:functionId',
    sValidator(
      'param',
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        definitionId: z.string().meta({ examples: [null] }),
        functionId: z.string().meta({ examples: [null] }),
        functionType: z
          .enum([
            'POST_ACTION_EXECUTION',
            'POST_FETCH_OPTIONS',
            'PRE_ACTION_EXECUTION',
            'PRE_FETCH_OPTIONS',
          ])
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/automation/actions/2026-09/:appId/:definitionId/functions/:functionType/:functionId',
    sValidator(
      'param',
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        definitionId: z.string().meta({ examples: [null] }),
        functionId: z.string().meta({ examples: [null] }),
        functionType: z
          .enum([
            'POST_ACTION_EXECUTION',
            'POST_FETCH_OPTIONS',
            'PRE_ACTION_EXECUTION',
            'PRE_FETCH_OPTIONS',
          ])
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automation/actions/2026-09/:appId/:definitionId/functions/:functionType/:functionId',
    sValidator(
      'param',
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        definitionId: z.string().meta({ examples: [null] }),
        functionId: z.string().meta({ examples: [null] }),
        functionType: z
          .enum([
            'POST_ACTION_EXECUTION',
            'POST_FETCH_OPTIONS',
            'PRE_ACTION_EXECUTION',
            'PRE_FETCH_OPTIONS',
          ])
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/actions/2026-09/:appId/:definitionId/requires-object',
    sValidator(
      'param',
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        definitionId: z.string().meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automation/actions/2026-09/:appId/:definitionId/requires-object',
    sValidator(
      'param',
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        definitionId: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator('json', PublicActionDefinitionRequiresObjectRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/actions/2026-09/:appId/:definitionId/revisions',
    sValidator(
      'param',
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        definitionId: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/actions/2026-09/:appId/:definitionId/revisions/:revisionId',
    sValidator(
      'param',
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        definitionId: z.string().meta({ examples: [null] }),
        revisionId: z.string().meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automation/actions/callbacks/2026-09/complete',
    sValidator('json', BatchInputCallbackCompletionBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automation/actions/callbacks/2026-09/:callbackId/complete',
    sValidator('param', z.object({ callbackId: z.string().meta({ examples: [null] }) })),
    sValidator('json', CallbackCompletionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
