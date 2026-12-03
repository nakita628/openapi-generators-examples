import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ListModelQualityJobDefinitionsResponseSchema,
  ListModelQualityJobDefinitionsRequestSchema,
} from '../components'

export const xAmzTargetSageMakerListModelQualityJobDefinitionsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListModelQualityJobDefinitions',
  describeRoute({
    operationId: 'ListModelQualityJobDefinitions',
    description: 'Gets a list of model quality monitoring job definitions in your account.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListModelQualityJobDefinitionsResponseSchema) },
        },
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
      'x-amz-target': z.literal('SageMaker.ListModelQualityJobDefinitions'),
    }),
  ),
  validator('json', ListModelQualityJobDefinitionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
