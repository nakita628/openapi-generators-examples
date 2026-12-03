import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ValidationExceptionSchema,
  InternalServerExceptionSchema,
  AccessDeniedExceptionSchema,
  ThrottlingExceptionSchema,
  ListWorkloadsOutputSchema,
} from '../components'

export const workloadsSummariesHandler = new Hono().post(
  '/workloadsSummaries',
  describeRoute({
    operationId: 'ListWorkloads',
    description: 'Paginated list of workloads.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListWorkloadsOutputSchema) } },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '482': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '483': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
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
      WorkloadNamePrefix: z
        .string()
        .max(100)
        .meta({
          description:
            'An optional string added to the beginning of each workload name returned in the results.',
        })
        .exactOptional(),
      NextToken: z
        .string()
        .meta({ description: 'The token to use to retrieve the next set of results.' })
        .exactOptional(),
      MaxResults: z
        .int()
        .min(1)
        .max(50)
        .meta({ description: 'The maximum number of results to return for this request.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
