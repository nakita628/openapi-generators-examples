import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CreateEvalRequestSchema,
  CreateEvalRunRequestSchema,
  ErrorResponseSchema,
  EvalSchema,
  EvalListSchema,
  EvalRunSchema,
  EvalRunListSchema,
  EvalRunOutputItemSchema,
  EvalRunOutputItemListSchema,
  MetadataSchema,
  TooManyRequestsResponse,
} from '../components'

export const evalsHandler = new Hono()
  .get(
    '/evals',
    describeRoute({
      operationId: 'listEvals',
      tags: ['Evals'],
      summary: 'List evals',
      description:
        'List evaluations for a project.\n\nDeprecated. OpenAI scheduled the shutdown of the Evals API for November 30, 2026.\n[Migrate to Promptfoo](https://developers.openai.com/cookbook/examples/evaluation/moving-from-openai-evals-to-promptfoo).\n',
      deprecated: true,
      responses: {
        '200': {
          description: 'A list of evals',
          content: { 'application/json': { schema: resolver(EvalListSchema) } },
        },
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'query',
      z.object({
        after: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
        order_by: z.enum(['created_at', 'updated_at']).default('created_at').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/evals',
    describeRoute({
      operationId: 'createEval',
      tags: ['Evals'],
      summary: 'Create eval',
      description:
        "Create the structure of an evaluation that can be used to test a model's performance.\nAn evaluation is a set of testing criteria and the config for a data source, which dictates the schema of the data used in the evaluation. After creating an evaluation, you can run it on different models and model parameters. We support several types of graders and datasources.\nFor more information, see the [Evals guide](https://developers.openai.com/api/docs/guides/evals).\n\nDeprecated. OpenAI scheduled the shutdown of the Evals API for November 30, 2026.\n[Migrate to Promptfoo](https://developers.openai.com/cookbook/examples/evaluation/moving-from-openai-evals-to-promptfoo).\n",
      deprecated: true,
      responses: {
        '201': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(EvalSchema) } },
        },
        '400': {
          description: 'The evaluation input or grader configuration is invalid.',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '429': TooManyRequestsResponse,
      },
    }),
    validator('json', CreateEvalRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/evals/:eval_id',
    describeRoute({
      operationId: 'getEval',
      tags: ['Evals'],
      summary: 'Get an eval',
      description:
        'Get an evaluation by ID.\n\nDeprecated. OpenAI scheduled the shutdown of the Evals API for November 30, 2026.\n[Migrate to Promptfoo](https://developers.openai.com/cookbook/examples/evaluation/moving-from-openai-evals-to-promptfoo).\n',
      deprecated: true,
      responses: {
        '200': {
          description: 'The evaluation',
          content: { 'application/json': { schema: resolver(EvalSchema) } },
        },
        '404': {
          description: 'The evaluation was not found.',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '429': TooManyRequestsResponse,
      },
    }),
    validator('param', z.object({ eval_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/evals/:eval_id',
    describeRoute({
      operationId: 'updateEval',
      tags: ['Evals'],
      summary: 'Update an eval',
      description:
        'Update certain properties of an evaluation.\n\nDeprecated. OpenAI scheduled the shutdown of the Evals API for November 30, 2026.\n[Migrate to Promptfoo](https://developers.openai.com/cookbook/examples/evaluation/moving-from-openai-evals-to-promptfoo).\n',
      deprecated: true,
      responses: {
        '200': {
          description: 'The updated evaluation',
          content: { 'application/json': { schema: resolver(EvalSchema) } },
        },
        '400': {
          description: 'The evaluation name or metadata is invalid.',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '404': {
          description: 'The evaluation was not found.',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '429': TooManyRequestsResponse,
      },
    }),
    validator('param', z.object({ eval_id: z.string() })),
    validator(
      'json',
      z.object({
        name: z.string().meta({ description: 'Rename the evaluation.' }).exactOptional(),
        metadata: MetadataSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/evals/:eval_id',
    describeRoute({
      operationId: 'deleteEval',
      tags: ['Evals'],
      summary: 'Delete an eval',
      description:
        'Delete an evaluation.\n\nDeprecated. OpenAI scheduled the shutdown of the Evals API for November 30, 2026.\n[Migrate to Promptfoo](https://developers.openai.com/cookbook/examples/evaluation/moving-from-openai-evals-to-promptfoo).\n',
      deprecated: true,
      responses: {
        '200': {
          description: 'Successfully deleted the evaluation.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  object: z.string().meta({ examples: ['eval.deleted'] }),
                  deleted: z.boolean().meta({ examples: [true] }),
                  eval_id: z.string().meta({ examples: ['eval_abc123'] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'The evaluation cannot be deleted while it has unfinished runs.',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '404': {
          description: 'Evaluation not found.',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '429': TooManyRequestsResponse,
      },
    }),
    validator('param', z.object({ eval_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/evals/:eval_id/runs',
    describeRoute({
      operationId: 'getEvalRuns',
      tags: ['Evals'],
      summary: 'Get eval runs',
      description:
        'Get a list of runs for an evaluation.\n\nDeprecated. OpenAI scheduled the shutdown of the Evals API for November 30, 2026.\n[Migrate to Promptfoo](https://developers.openai.com/cookbook/examples/evaluation/moving-from-openai-evals-to-promptfoo).\n',
      deprecated: true,
      responses: {
        '200': {
          description: 'A list of runs for the evaluation',
          content: { 'application/json': { schema: resolver(EvalRunListSchema) } },
        },
        '400': {
          description: 'The run list parameters are invalid.',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '404': {
          description: 'The evaluation or the run specified by `after` was not found.',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '429': TooManyRequestsResponse,
      },
    }),
    validator('param', z.object({ eval_id: z.string() })),
    validator(
      'query',
      z.object({
        after: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
        status: z
          .enum(['queued', 'in_progress', 'completed', 'canceled', 'failed'])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/evals/:eval_id/runs',
    describeRoute({
      operationId: 'createEvalRun',
      tags: ['Evals'],
      summary: 'Create eval run',
      description:
        'Kicks off a new run for a given evaluation, specifying the data source, and what model configuration to use to test. The datasource will be validated against the schema specified in the config of the evaluation.\n\nDeprecated. OpenAI scheduled the shutdown of the Evals API for November 30, 2026.\n[Migrate to Promptfoo](https://developers.openai.com/cookbook/examples/evaluation/moving-from-openai-evals-to-promptfoo).\n',
      deprecated: true,
      responses: {
        '201': {
          description: 'Successfully created a run for the evaluation',
          content: { 'application/json': { schema: resolver(EvalRunSchema) } },
        },
        '400': {
          description: 'Bad request (for example, missing eval object)',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '404': {
          description: 'The evaluation or a referenced resource was not found.',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '429': TooManyRequestsResponse,
        '500': {
          description: 'The evaluation run could not be created.',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator('param', z.object({ eval_id: z.string() })),
    validator('json', CreateEvalRunRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/evals/:eval_id/runs/:run_id',
    describeRoute({
      operationId: 'getEvalRun',
      tags: ['Evals'],
      summary: 'Get an eval run',
      description:
        'Get an evaluation run by ID.\n\nDeprecated. OpenAI scheduled the shutdown of the Evals API for November 30, 2026.\n[Migrate to Promptfoo](https://developers.openai.com/cookbook/examples/evaluation/moving-from-openai-evals-to-promptfoo).\n',
      deprecated: true,
      responses: {
        '200': {
          description: 'The evaluation run',
          content: { 'application/json': { schema: resolver(EvalRunSchema) } },
        },
        '400': {
          description: 'The evaluation run does not belong to the specified evaluation.',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '404': {
          description: 'The evaluation or evaluation run was not found.',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '429': TooManyRequestsResponse,
      },
    }),
    validator('param', z.object({ eval_id: z.string(), run_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/evals/:eval_id/runs/:run_id',
    describeRoute({
      operationId: 'deleteEvalRun',
      tags: ['Evals'],
      summary: 'Delete eval run',
      description:
        'Delete an eval run.\n\nDeprecated. OpenAI scheduled the shutdown of the Evals API for November 30, 2026.\n[Migrate to Promptfoo](https://developers.openai.com/cookbook/examples/evaluation/moving-from-openai-evals-to-promptfoo).\n',
      deprecated: true,
      responses: {
        '200': {
          description: 'Successfully deleted the eval run',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  object: z
                    .string()
                    .meta({ examples: ['eval.run.deleted'] })
                    .exactOptional(),
                  deleted: z
                    .boolean()
                    .meta({ examples: [true] })
                    .exactOptional(),
                  run_id: z
                    .string()
                    .meta({ examples: ['evalrun_677469f564d48190807532a852da3afb'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'The evaluation run cannot be deleted until it is finished.',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '404': {
          description: 'Run not found',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '429': TooManyRequestsResponse,
      },
    }),
    validator('param', z.object({ eval_id: z.string(), run_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/evals/:eval_id/runs/:run_id/cancel',
    describeRoute({
      operationId: 'cancelEvalRun',
      tags: ['Evals'],
      summary: 'Cancel eval run',
      description:
        'Cancel an ongoing evaluation run.\n\nDeprecated. OpenAI scheduled the shutdown of the Evals API for November 30, 2026.\n[Migrate to Promptfoo](https://developers.openai.com/cookbook/examples/evaluation/moving-from-openai-evals-to-promptfoo).\n',
      deprecated: true,
      responses: {
        '200': {
          description: 'The canceled eval run object',
          content: { 'application/json': { schema: resolver(EvalRunSchema) } },
        },
        '429': TooManyRequestsResponse,
      },
    }),
    validator('param', z.object({ eval_id: z.string(), run_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/evals/:eval_id/runs/:run_id/output_items',
    describeRoute({
      operationId: 'getEvalRunOutputItems',
      tags: ['Evals'],
      summary: 'Get eval run output items',
      description:
        'Get a list of output items for an evaluation run.\n\nDeprecated. OpenAI scheduled the shutdown of the Evals API for November 30, 2026.\n[Migrate to Promptfoo](https://developers.openai.com/cookbook/examples/evaluation/moving-from-openai-evals-to-promptfoo).\n',
      deprecated: true,
      responses: {
        '200': {
          description: 'A list of output items for the evaluation run',
          content: { 'application/json': { schema: resolver(EvalRunOutputItemListSchema) } },
        },
        '400': {
          description: 'The output item list parameters are invalid.',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '404': {
          description: 'The evaluation or evaluation run was not found.',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '429': TooManyRequestsResponse,
      },
    }),
    validator('param', z.object({ eval_id: z.string(), run_id: z.string() })),
    validator(
      'query',
      z.object({
        after: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        status: z.enum(['fail', 'pass']).exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/evals/:eval_id/runs/:run_id/output_items/:output_item_id',
    describeRoute({
      operationId: 'getEvalRunOutputItem',
      tags: ['Evals'],
      summary: 'Get an output item of an eval run',
      description:
        'Get an evaluation run output item by ID.\n\nDeprecated. OpenAI scheduled the shutdown of the Evals API for November 30, 2026.\n[Migrate to Promptfoo](https://developers.openai.com/cookbook/examples/evaluation/moving-from-openai-evals-to-promptfoo).\n',
      deprecated: true,
      responses: {
        '200': {
          description: 'The evaluation run output item',
          content: { 'application/json': { schema: resolver(EvalRunOutputItemSchema) } },
        },
        '400': {
          description:
            'The output item was not found, its identifier is invalid, or the run does not belong to the evaluation.',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '404': {
          description: 'The evaluation or evaluation run was not found.',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'param',
      z.object({ eval_id: z.string(), run_id: z.string(), output_item_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
