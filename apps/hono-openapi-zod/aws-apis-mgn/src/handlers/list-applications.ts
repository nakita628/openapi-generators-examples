import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  UninitializedAccountExceptionSchema,
  BooleanSchema,
  ListApplicationsResponseSchema,
  ApplicationIDsFilterSchema,
  WaveIDsFilterSchema,
} from '../components'

export const listApplicationsHandler = new Hono().post(
  '/ListApplications',
  describeRoute({
    operationId: 'ListApplications',
    description: 'Retrieves all applications or multiple applications by ID.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListApplicationsResponseSchema) } },
      },
      '480': {
        description: 'UninitializedAccountException',
        content: { 'application/json': { schema: resolver(UninitializedAccountExceptionSchema) } },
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
        .object({
          applicationIDs: z
            .intersection(
              ApplicationIDsFilterSchema,
              z.any().meta({ description: 'Filter applications list by application ID.' }),
            )
            .exactOptional(),
          isArchived: z
            .intersection(
              BooleanSchema,
              z.any().meta({ description: 'Filter applications list by archival status.' }),
            )
            .exactOptional(),
          waveIDs: z
            .intersection(
              WaveIDsFilterSchema,
              z.any().meta({ description: 'Filter applications list by wave ID.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Applications list filters.' })
        .exactOptional(),
      maxResults: z
        .int()
        .min(1)
        .max(1000)
        .meta({ description: 'Maximum results to return when listing applications.' })
        .exactOptional(),
      nextToken: z
        .string()
        .min(0)
        .max(2048)
        .meta({ description: 'Request next token.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
