import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AccessDeniedExceptionSchema,
  ThrottlingExceptionSchema,
  InternalServiceExceptionSchema,
  ValidationExceptionSchema,
  SearchQuantumTasksResponseSchema,
  SearchQuantumTasksFilterSchema,
} from '../components'

export const quantumTasksHandler = new Hono().post(
  '/quantum-tasks',
  describeRoute({
    operationId: 'SearchQuantumTasks',
    description: 'Searches for tasks that match the specified filter values.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(SearchQuantumTasksResponseSchema) } },
      },
      '480': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '481': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '482': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
      '483': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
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
      filters: z
        .array(SearchQuantumTasksFilterSchema)
        .min(0)
        .max(10)
        .meta({ description: 'Array of <code>SearchQuantumTasksFilter</code> objects.' }),
      maxResults: z
        .int()
        .min(1)
        .max(100)
        .meta({ description: 'Maximum number of results to return in the response.' })
        .exactOptional(),
      nextToken: z
        .string()
        .meta({
          description:
            'A token used for pagination of results returned in the response. Use the token returned from the previous request continue results where the previous request ended.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
