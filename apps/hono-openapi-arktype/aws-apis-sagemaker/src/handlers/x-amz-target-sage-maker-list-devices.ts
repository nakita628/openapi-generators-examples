import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ListDevicesResponseSchema, ListDevicesRequestSchema } from '../components'

export const xAmzTargetSageMakerListDevicesHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListDevices',
  describeRoute({
    operationId: 'ListDevices',
    description: 'A list of devices.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListDevicesResponseSchema) } },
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
      'x-amz-target': "'SageMaker.ListDevices'",
    }),
  ),
  validator('json', ListDevicesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
