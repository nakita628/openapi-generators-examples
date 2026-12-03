import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CommonDurationSchema,
  CommonIdSchema,
  CommonInlineScriptSchema,
  CommonNameSchema,
  CommonStoredScriptSchema,
  CoreScriptsPainlessExecutePainlessContextSetupSchema,
  DeleteScript200Response,
  GetScript200Response,
  PutScript200Response,
  ScriptsPainlessExecute200Response,
} from '../components'

export const scriptsHandler = new Hono()
  .get(
    '/_scripts/:id',
    describeRoute({
      operationId: 'get_script.0',
      description: 'Returns a script.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/script-apis/get-stored-script/',
      },
      responses: { '200': GetScript200Response },
    }),
    validator('param', z.object({ id: CommonIdSchema })),
    validator(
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
    describeRoute({
      operationId: 'put_script.1',
      description: 'Creates or updates a script.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/script-apis/create-stored-script/',
      },
      responses: { '200': PutScript200Response },
    }),
    validator('param', z.object({ id: CommonIdSchema })),
    validator(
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
    validator(
      'json',
      z.object({ script: CommonStoredScriptSchema }).meta({ description: 'The document' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_scripts/:id',
    describeRoute({
      operationId: 'put_script.0',
      description: 'Creates or updates a script.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/script-apis/create-stored-script/',
      },
      responses: { '200': PutScript200Response },
    }),
    validator('param', z.object({ id: CommonIdSchema })),
    validator(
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
    validator(
      'json',
      z.object({ script: CommonStoredScriptSchema }).meta({ description: 'The document' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_scripts/:id',
    describeRoute({
      operationId: 'delete_script.0',
      description: 'Deletes a script.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/script-apis/delete-script/',
      },
      responses: { '200': DeleteScript200Response },
    }),
    validator('param', z.object({ id: CommonIdSchema })),
    validator(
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
    describeRoute({
      operationId: 'put_script.3',
      description: 'Creates or updates a script.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/script-apis/create-stored-script/',
      },
      responses: { '200': PutScript200Response },
    }),
    validator('param', z.object({ context: CommonNameSchema, id: CommonIdSchema })),
    validator(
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
    validator(
      'json',
      z.object({ script: CommonStoredScriptSchema }).meta({ description: 'The document' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_scripts/:id/:context',
    describeRoute({
      operationId: 'put_script.2',
      description: 'Creates or updates a script.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/script-apis/create-stored-script/',
      },
      responses: { '200': PutScript200Response },
    }),
    validator('param', z.object({ context: CommonNameSchema, id: CommonIdSchema })),
    validator(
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
    validator(
      'json',
      z.object({ script: CommonStoredScriptSchema }).meta({ description: 'The document' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_scripts/painless/_execute',
    describeRoute({
      operationId: 'scripts_painless_execute.0',
      description: 'Allows an arbitrary script to be executed and a result to be returned.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/script-apis/exec-script/',
      },
      responses: { '200': ScriptsPainlessExecute200Response },
    }),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'scripts_painless_execute.1',
      description: 'Allows an arbitrary script to be executed and a result to be returned.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/script-apis/exec-script/',
      },
      responses: { '200': ScriptsPainlessExecute200Response },
    }),
    validator(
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
    validator(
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
