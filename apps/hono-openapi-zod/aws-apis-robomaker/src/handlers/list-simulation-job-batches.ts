import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterExceptionSchema,
  InternalServerExceptionSchema,
  FilterSchema,
  ListSimulationJobBatchesResponseSchema,
} from '../components'

export const listSimulationJobBatchesHandler = new Hono().post(
  '/listSimulationJobBatches',
  describeRoute({
    operationId: 'ListSimulationJobBatches',
    description:
      'Returns a list simulation job batches. You can optionally provide filters to retrieve specific simulation batch jobs. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListSimulationJobBatchesResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '481': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  ),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  validator(
    'json',
    z.object({
      nextToken: z
        .string()
        .regex(/[a-zA-Z0-9_.\-\/+=]*/)
        .min(1)
        .max(2048)
        .meta({
          description:
            "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListSimulationJobBatches</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        })
        .exactOptional(),
      maxResults: z
        .int()
        .meta({
          description:
            'When this parameter is used, <code>ListSimulationJobBatches</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListSimulationJobBatches</code> request with the returned <code>nextToken</code> value. ',
        })
        .exactOptional(),
      filters: z
        .array(FilterSchema)
        .length(1)
        .meta({ description: 'Optional filters to limit results.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
