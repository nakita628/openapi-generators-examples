import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ConnectErrorSchema,
  QueryV1QueryRequestSchema,
  QueryV1QueryResponseSchema,
} from '../components'

export const queryV1QueryFrontendServiceHandler = new Hono().post(
  '/query.v1.QueryFrontendService/Query',
  describeRoute({
    tags: ['query.v1.QueryFrontendService'],
    summary: 'Query',
    operationId: 'query.v1.QueryFrontendService.Query',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(QueryV1QueryResponseSchema) } },
      },
      default: {
        description: 'Error',
        content: { 'application/json': { schema: resolver(ConnectErrorSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'connect-protocol-version': v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', enum: [1] }),
          v.transform((input) => Number(input)),
          v.literal(1),
        ),
        v.description('Define the version of the Connect protocol'),
      ),
      'connect-timeout-ms': v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.description('Define the timeout, in ms'),
        ),
      ),
    }),
  ),
  validator('json', QueryV1QueryRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
