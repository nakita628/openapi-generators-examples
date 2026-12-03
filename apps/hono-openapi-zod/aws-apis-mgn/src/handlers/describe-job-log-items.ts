import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  UninitializedAccountExceptionSchema,
  ValidationExceptionSchema,
  DescribeJobLogItemsResponseSchema,
} from '../components'

export const describeJobLogItemsHandler = new Hono().post(
  '/DescribeJobLogItems',
  describeRoute({
    operationId: 'DescribeJobLogItems',
    description: 'Retrieves detailed job log items with paging.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeJobLogItemsResponseSchema) } },
      },
      '480': {
        description: 'UninitializedAccountException',
        content: { 'application/json': { schema: resolver(UninitializedAccountExceptionSchema) } },
      },
      '481': {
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
      jobID: z
        .string()
        .regex(/^mgnjob-[0-9a-zA-Z]{17}$/)
        .length(24)
        .meta({ description: 'Request to describe Job log job ID.' }),
      maxResults: z
        .int()
        .min(1)
        .max(1000)
        .meta({ description: 'Request to describe Job log item maximum results.' })
        .exactOptional(),
      nextToken: z
        .string()
        .min(0)
        .max(2048)
        .meta({ description: 'Request to describe Job log next token.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
