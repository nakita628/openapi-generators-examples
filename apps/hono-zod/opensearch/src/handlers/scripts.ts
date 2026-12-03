import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CommonDurationSchema,
  CommonIdSchema,
  CommonInlineScriptSchema,
  CommonNameSchema,
  CommonStoredScriptSchema,
  CoreScriptsPainlessExecutePainlessContextSetupSchema,
} from '../components'

export const scriptsHandler = new Hono()
  .get(
    '/_scripts/:id',
    sValidator('param', z.object({ id: CommonIdSchema })),
    sValidator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_scripts/:id',
    sValidator('param', z.object({ id: CommonIdSchema })),
    sValidator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        context: z.string().exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({ script: CommonStoredScriptSchema }).meta({ description: 'The document' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_scripts/:id',
    sValidator('param', z.object({ id: CommonIdSchema })),
    sValidator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        context: z.string().exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({ script: CommonStoredScriptSchema }).meta({ description: 'The document' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_scripts/:id',
    sValidator('param', z.object({ id: CommonIdSchema })),
    sValidator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_scripts/:id/:context',
    sValidator('param', z.object({ context: CommonNameSchema, id: CommonIdSchema })),
    sValidator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        context: z.string().exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({ script: CommonStoredScriptSchema }).meta({ description: 'The document' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_scripts/:id/:context',
    sValidator('param', z.object({ context: CommonNameSchema, id: CommonIdSchema })),
    sValidator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        context: z.string().exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({ script: CommonStoredScriptSchema }).meta({ description: 'The document' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_scripts/painless/_execute',
    sValidator(
      'query',
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          context: z
            .string()
            .meta({ description: 'The context that the script should run in.' })
            .exactOptional(),
          context_setup: CoreScriptsPainlessExecutePainlessContextSetupSchema.exactOptional(),
          script: CommonInlineScriptSchema.exactOptional(),
        })
        .meta({ description: 'The script to execute' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_scripts/painless/_execute',
    sValidator(
      'query',
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          context: z
            .string()
            .meta({ description: 'The context that the script should run in.' })
            .exactOptional(),
          context_setup: CoreScriptsPainlessExecutePainlessContextSetupSchema.exactOptional(),
          script: CommonInlineScriptSchema.exactOptional(),
        })
        .meta({ description: 'The script to execute' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
