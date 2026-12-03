import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceLimitExceededSchema,
  ResourceInUseSchema,
  CreateDataQualityJobDefinitionResponseSchema,
  CreateDataQualityJobDefinitionRequestSchema,
} from '../components'

export const xAmzTargetSageMakerCreateDataQualityJobDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateDataQualityJobDefinition',
  describeRoute({
    operationId: 'CreateDataQualityJobDefinition',
    description:
      'Creates a definition for a job that monitors data quality and drift. For information about model monitor, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor.html">Amazon SageMaker Model Monitor</a>.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(CreateDataQualityJobDefinitionResponseSchema) },
        },
      },
      '480': {
        description: 'ResourceLimitExceeded',
        content: { 'application/json': { schema: resolver(ResourceLimitExceededSchema) } },
      },
      '481': {
        description: 'ResourceInUse',
        content: { 'application/json': { schema: resolver(ResourceInUseSchema) } },
      },
    },
  }),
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
      'x-amz-target': z.literal('SageMaker.CreateDataQualityJobDefinition'),
    }),
  ),
  validator('json', CreateDataQualityJobDefinitionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
