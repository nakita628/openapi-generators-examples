import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ListEngineVersionsOutputSchema,
  ListEngineVersionsInputSchema,
} from '../components'

export const xAmzTargetAmazonAthenaListEngineVersionsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.ListEngineVersions',
  describeRoute({
    operationId: 'ListEngineVersions',
    description:
      'Returns a list of engine versions that are available to choose from, including the Auto option.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListEngineVersionsOutputSchema) } },
      },
      '480': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '481': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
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
      'x-amz-target': z.literal('AmazonAthena.ListEngineVersions'),
    }),
  ),
  validator('json', ListEngineVersionsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
