import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CommonDurationSchema,
  CommonIdSchema,
  CommonTaskIdSchema,
  TasksCommonGroupBySchema,
  TasksCancel200Response,
  TasksGet200Response,
  TasksList200Response,
} from '../components'

export const tasksHandler = new Hono()
  .get(
    '/_tasks',
    describeRoute({
      operationId: 'tasks.list.0',
      description: 'Returns a list of tasks.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/tasks/' },
      responses: { '200': TasksList200Response },
    }),
    validator(
      'query',
      z.object({
        actions: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        detailed: z.stringbool().default(false).exactOptional(),
        group_by: TasksCommonGroupBySchema.default('nodes').exactOptional(),
        nodes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              "A comma-separated list of node IDs or names used to limit the returned information. Use `_local` to return information from the node you're connecting to, specify the node name to get information from a specific node, or keep the parameter empty to get information from all nodes.",
          })
          .exactOptional(),
        parent_task_id: CommonIdSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        wait_for_completion: z.stringbool().default(false).exactOptional(),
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
  .post(
    '/_tasks/_cancel',
    describeRoute({
      operationId: 'tasks.cancel.0',
      description: 'Cancels a task, if it can be cancelled through an API.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/tasks/#task-canceling',
      },
      responses: { '200': TasksCancel200Response },
    }),
    validator(
      'query',
      z.object({
        actions: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        nodes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        parent_task_id: z.string().exactOptional(),
        wait_for_completion: z.stringbool().default(false).exactOptional(),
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
  .get(
    '/_tasks/:task_id',
    describeRoute({
      operationId: 'tasks.get.0',
      description: 'Returns information about a task.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/tasks/' },
      responses: { '200': TasksGet200Response },
    }),
    validator('param', z.object({ task_id: CommonIdSchema })),
    validator(
      'query',
      z.object({
        timeout: CommonDurationSchema.default('30s').exactOptional(),
        wait_for_completion: z.stringbool().default(false).exactOptional(),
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
  .post(
    '/_tasks/:task_id/_cancel',
    describeRoute({
      operationId: 'tasks.cancel.1',
      description: 'Cancels a task, if it can be cancelled through an API.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/tasks/#task-canceling',
      },
      responses: { '200': TasksCancel200Response },
    }),
    validator('param', z.object({ task_id: CommonTaskIdSchema })),
    validator(
      'query',
      z.object({
        actions: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        nodes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        parent_task_id: z.string().exactOptional(),
        wait_for_completion: z.stringbool().default(false).exactOptional(),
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
