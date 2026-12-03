import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ListStageDevicesResponseSchema, ListStageDevicesRequestSchema } from '../components'

export const xAmzTargetSageMakerListStageDevicesHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListStageDevices',
  describeRoute({
    operationId: 'ListStageDevices',
    description:
      'Lists devices allocated to the stage, containing detailed device information and deployment status.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListStageDevicesResponseSchema) } },
      },
    },
  }),
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SageMaker.ListStageDevices'",
    }),
  ),
  validator('json', ListStageDevicesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
