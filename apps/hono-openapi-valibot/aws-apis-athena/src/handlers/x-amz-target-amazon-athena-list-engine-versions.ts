import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonAthena.ListEngineVersions'),
    }),
  ),
  validator('json', ListEngineVersionsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
