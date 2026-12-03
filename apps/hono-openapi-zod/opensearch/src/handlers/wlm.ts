import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  WlmCommonQueryGroupCreateSchema,
  WlmCommonQueryGroupUpdateSchema,
  WlmCreateQueryGroup200Response,
  WlmDeleteQueryGroup200Response,
  WlmGetQueryGroup200Response,
  WlmUpdateQueryGroup200Response,
} from '../components'

export const wlmHandler = new Hono()
  .get(
    '/_wlm/query_group',
    describeRoute({
      operationId: 'wlm.get_query_group.0',
      description:
        'Retrieves the specified query group. If no query group is specified, all query groups in the cluster are retrieved.',
      responses: { '200': WlmGetQueryGroup200Response },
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_wlm/query_group',
    describeRoute({
      operationId: 'wlm.create_query_group.0',
      description:
        'Creates a new query group and sets the resource limits for the new query group.',
      responses: { '200': WlmCreateQueryGroup200Response },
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
    validator('json', WlmCommonQueryGroupCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_wlm/query_group/:name',
    describeRoute({
      operationId: 'wlm.get_query_group.1',
      description:
        'Retrieves the specified query group. If no query group is specified, all query groups in the cluster are retrieved.',
      responses: { '200': WlmGetQueryGroup200Response },
    }),
    validator('param', z.object({ name: z.string() })),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_wlm/query_group/:name',
    describeRoute({
      operationId: 'wlm.update_query_group.0',
      description: 'Updates the specified query group.',
      responses: { '200': WlmUpdateQueryGroup200Response },
    }),
    validator('param', z.object({ name: z.string() })),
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
    validator('json', WlmCommonQueryGroupUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_wlm/query_group/:name',
    describeRoute({
      operationId: 'wlm.delete_query_group.0',
      description: 'Deletes the specified query group.',
      responses: { '200': WlmDeleteQueryGroup200Response },
    }),
    validator('param', z.object({ name: z.string() })),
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
    (c) => { throw new Error('Not implemented') },
  )
