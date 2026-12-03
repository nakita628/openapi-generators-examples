import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ListModelBiasJobDefinitionsResponseSchema,
  ListModelBiasJobDefinitionsRequestSchema,
} from '../components'

export const xAmzTargetSageMakerListModelBiasJobDefinitionsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListModelBiasJobDefinitions',
  describeRoute({
    operationId: 'ListModelBiasJobDefinitions',
    description: 'Lists model bias jobs definitions that satisfy various filters.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListModelBiasJobDefinitionsResponseSchema) },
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
      'x-amz-target': z.literal('SageMaker.ListModelBiasJobDefinitions'),
    }),
  ),
  validator('json', ListModelBiasJobDefinitionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
