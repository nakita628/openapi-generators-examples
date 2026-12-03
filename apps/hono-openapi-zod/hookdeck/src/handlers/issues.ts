import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  APIErrorResponseSchema,
  AttemptErrorCodesSchema,
  IssueWithDataSchema,
  IssueWithDataPaginatedResultSchema,
  IssueCountSchema,
  IssueSchema,
} from '../components'

export const issuesHandler = new Hono()
  .get(
    '/issues',
    describeRoute({
      operationId: 'getIssues',
      summary: 'Get issues',
      description: '',
      tags: ['Issues'],
      responses: {
        '200': {
          description: 'List of issues',
          content: { 'application/json': { schema: resolver(IssueWithDataPaginatedResultSchema) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        id: z
          .union([
            z
              .string()
              .max(255)
              .meta({ examples: ['iss_YXKv5OdJXCiVwkPhGy'] }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .string()
                  .max(255)
                  .meta({ examples: ['iss_YXKv5OdJXCiVwkPhGy'] }),
              ),
            ),
          ])
          .meta({ description: 'Filter by Issue IDs' })
          .exactOptional(),
        issue_trigger_id: z
          .union([
            z
              .string()
              .max(255)
              .meta({ description: 'Issue trigger ID', examples: ['it_BXKv5OdJXCiVwkPhGy'] }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .string()
                  .max(255)
                  .meta({ description: 'Issue trigger ID', examples: ['it_BXKv5OdJXCiVwkPhGy'] }),
              ),
            ),
          ])
          .meta({ description: 'Filter by Issue trigger IDs' })
          .exactOptional(),
        type: z
          .union([
            z
              .enum(['delivery', 'transformation', 'backpressure'])
              .meta({ description: 'Issue type', examples: ['delivery'] }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .enum(['delivery', 'transformation', 'backpressure'])
                  .meta({ description: 'Issue type', examples: ['delivery'] }),
              ),
            ),
          ])
          .meta({ description: 'Filter by Issue types' })
          .exactOptional(),
        status: z
          .union([
            z
              .enum(['OPENED', 'IGNORED', 'ACKNOWLEDGED', 'RESOLVED'])
              .meta({ description: 'Issue status', examples: ['OPENED'] }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .enum(['OPENED', 'IGNORED', 'ACKNOWLEDGED', 'RESOLVED'])
                  .meta({ description: 'Issue status', examples: ['OPENED'] }),
              ),
            ),
          ])
          .meta({ description: 'Filter by Issue statuses' })
          .exactOptional(),
        merged_with: z
          .union([
            z.string().meta({ description: 'Issue ID', examples: ['iss_AXKv3OdJXCiKlkPhDz'] }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.string().meta({ description: 'Issue ID', examples: ['iss_AXKv3OdJXCiKlkPhDz'] }),
              ),
            ),
          ])
          .meta({ description: 'Filter by Merged Issue IDs' })
          .exactOptional(),
        aggregation_keys: z
          .strictObject({
            webhook_id: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            response_status: z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.float32(),
                ),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' &&
                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                          ? Number(val)
                          : val,
                      z.float32(),
                    ),
                  ),
                ),
              ])
              .exactOptional(),
            error_code: z
              .union([
                AttemptErrorCodesSchema,
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(AttemptErrorCodesSchema),
                ),
              ])
              .exactOptional(),
          })
          .meta({ description: 'Filter by aggregation keys' })
          .exactOptional(),
        created_at: z
          .union([
            z.iso.datetime({ offset: true }).nullable(),
            z.strictObject({
              gt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              gte: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              le: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              lte: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              any: z.stringbool().exactOptional(),
            }),
          ])
          .meta({ description: 'Filter by created dates' })
          .exactOptional(),
        first_seen_at: z
          .union([
            z.iso.datetime({ offset: true }).nullable(),
            z.strictObject({
              gt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              gte: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              le: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              lte: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              any: z.stringbool().exactOptional(),
            }),
          ])
          .meta({ description: 'Filter by first seen dates' })
          .exactOptional(),
        last_seen_at: z
          .union([
            z.iso.datetime({ offset: true }).nullable(),
            z.strictObject({
              gt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              gte: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              le: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              lte: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              any: z.stringbool().exactOptional(),
            }),
          ])
          .meta({ description: 'Filter by last seen dates' })
          .exactOptional(),
        dismissed_at: z
          .union([
            z.iso.datetime({ offset: true }).nullable(),
            z.strictObject({
              gt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              gte: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              le: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              lte: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              any: z.stringbool().exactOptional(),
            }),
          ])
          .meta({ description: 'Filter by dismissed dates' })
          .exactOptional(),
        order_by: z
          .union([
            z.enum(['created_at', 'first_seen_at', 'last_seen_at', 'opened_at', 'status']),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(
                  z.enum(['created_at', 'first_seen_at', 'last_seen_at', 'opened_at', 'status']),
                )
                .length(2),
            ),
          ])
          .meta({ description: 'Sort key(s)' })
          .exactOptional(),
        dir: z
          .union([
            z.enum(['asc', 'desc']),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['asc', 'desc'])).length(2),
            ),
          ])
          .meta({ description: 'Sort direction(s)' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(255),
          )
          .meta({ description: 'Result set size' })
          .exactOptional(),
        next: z
          .string()
          .max(255)
          .meta({ description: 'The ID to provide in the query to get the next set of results' })
          .exactOptional(),
        prev: z
          .string()
          .max(255)
          .meta({
            description: 'The ID to provide in the query to get the previous set of results',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/issues/count',
    describeRoute({
      operationId: 'getIssueCount',
      summary: 'Get the number of issues',
      description: '',
      tags: ['Issues'],
      responses: {
        '200': {
          description: 'Issue count',
          content: { 'application/json': { schema: resolver(IssueCountSchema) } },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        id: z
          .union([
            z
              .string()
              .max(255)
              .meta({ examples: ['iss_YXKv5OdJXCiVwkPhGy'] }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .string()
                  .max(255)
                  .meta({ examples: ['iss_YXKv5OdJXCiVwkPhGy'] }),
              ),
            ),
          ])
          .meta({ description: 'Filter by Issue IDs' })
          .exactOptional(),
        issue_trigger_id: z
          .union([
            z
              .string()
              .max(255)
              .meta({ description: 'Issue trigger ID', examples: ['it_BXKv5OdJXCiVwkPhGy'] }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .string()
                  .max(255)
                  .meta({ description: 'Issue trigger ID', examples: ['it_BXKv5OdJXCiVwkPhGy'] }),
              ),
            ),
          ])
          .meta({ description: 'Filter by Issue trigger IDs' })
          .exactOptional(),
        type: z
          .union([
            z
              .enum(['delivery', 'transformation', 'backpressure'])
              .meta({ description: 'Issue type', examples: ['delivery'] }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .enum(['delivery', 'transformation', 'backpressure'])
                  .meta({ description: 'Issue type', examples: ['delivery'] }),
              ),
            ),
          ])
          .meta({ description: 'Filter by Issue types' })
          .exactOptional(),
        status: z
          .union([
            z
              .enum(['OPENED', 'IGNORED', 'ACKNOWLEDGED', 'RESOLVED'])
              .meta({ description: 'Issue status', examples: ['OPENED'] }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .enum(['OPENED', 'IGNORED', 'ACKNOWLEDGED', 'RESOLVED'])
                  .meta({ description: 'Issue status', examples: ['OPENED'] }),
              ),
            ),
          ])
          .meta({ description: 'Filter by Issue statuses' })
          .exactOptional(),
        merged_with: z
          .union([
            z.string().meta({ description: 'Issue ID', examples: ['iss_AXKv3OdJXCiKlkPhDz'] }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.string().meta({ description: 'Issue ID', examples: ['iss_AXKv3OdJXCiKlkPhDz'] }),
              ),
            ),
          ])
          .meta({ description: 'Filter by Merged Issue IDs' })
          .exactOptional(),
        aggregation_keys: z
          .strictObject({
            webhook_id: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            response_status: z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.float32(),
                ),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' &&
                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                          ? Number(val)
                          : val,
                      z.float32(),
                    ),
                  ),
                ),
              ])
              .exactOptional(),
            error_code: z
              .union([
                AttemptErrorCodesSchema,
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(AttemptErrorCodesSchema),
                ),
              ])
              .exactOptional(),
          })
          .meta({ description: 'Filter by aggregation keys' })
          .exactOptional(),
        created_at: z
          .union([
            z.iso.datetime({ offset: true }).nullable(),
            z.strictObject({
              gt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              gte: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              le: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              lte: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              any: z.stringbool().exactOptional(),
            }),
          ])
          .meta({ description: 'Filter by created dates' })
          .exactOptional(),
        first_seen_at: z
          .union([
            z.iso.datetime({ offset: true }).nullable(),
            z.strictObject({
              gt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              gte: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              le: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              lte: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              any: z.stringbool().exactOptional(),
            }),
          ])
          .meta({ description: 'Filter by first seen dates' })
          .exactOptional(),
        last_seen_at: z
          .union([
            z.iso.datetime({ offset: true }).nullable(),
            z.strictObject({
              gt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              gte: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              le: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              lte: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              any: z.stringbool().exactOptional(),
            }),
          ])
          .meta({ description: 'Filter by last seen dates' })
          .exactOptional(),
        dismissed_at: z
          .union([
            z.iso.datetime({ offset: true }).nullable(),
            z.strictObject({
              gt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              gte: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              le: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              lte: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              any: z.stringbool().exactOptional(),
            }),
          ])
          .meta({ description: 'Filter by dismissed dates' })
          .exactOptional(),
        order_by: z
          .union([
            z.enum(['created_at', 'first_seen_at', 'last_seen_at', 'opened_at', 'status']),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(
                  z.enum(['created_at', 'first_seen_at', 'last_seen_at', 'opened_at', 'status']),
                )
                .length(2),
            ),
          ])
          .meta({ description: 'Sort key(s)' })
          .exactOptional(),
        dir: z
          .union([
            z.enum(['asc', 'desc']),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['asc', 'desc'])).length(2),
            ),
          ])
          .meta({ description: 'Sort direction(s)' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(255),
          )
          .meta({ description: 'Result set size' })
          .exactOptional(),
        next: z
          .string()
          .max(255)
          .meta({ description: 'The ID to provide in the query to get the next set of results' })
          .exactOptional(),
        prev: z
          .string()
          .max(255)
          .meta({
            description: 'The ID to provide in the query to get the previous set of results',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/issues/:id',
    describeRoute({
      operationId: 'getIssue',
      summary: 'Get a single issue',
      description: '',
      tags: ['Issues'],
      responses: {
        '200': {
          description: 'A single issue',
          content: { 'application/json': { schema: resolver(IssueWithDataSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string().meta({ description: 'Issue ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/issues/:id',
    describeRoute({
      operationId: 'updateIssue',
      summary: 'Update issue',
      description: '',
      tags: ['Issues'],
      responses: {
        '200': {
          description: 'Updated issue',
          content: { 'application/json': { schema: resolver(IssueSchema) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string().meta({ description: 'Issue ID' }) })),
    validator(
      'json',
      z.strictObject({
        status: z
          .enum(['OPENED', 'IGNORED', 'ACKNOWLEDGED', 'RESOLVED'])
          .meta({ description: 'New status' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/issues/:id',
    describeRoute({
      operationId: 'dismissIssue',
      summary: 'Dismiss an issue',
      description: '',
      tags: ['Issues'],
      responses: {
        '200': {
          description: 'Dismissed issue',
          content: { 'application/json': { schema: resolver(IssueSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string().meta({ description: 'Issue ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
