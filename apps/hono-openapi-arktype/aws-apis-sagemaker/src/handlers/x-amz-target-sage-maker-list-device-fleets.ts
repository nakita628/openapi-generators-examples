import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ListDeviceFleetsResponseSchema, ListDeviceFleetsRequestSchema } from '../components'

export const xAmzTargetSageMakerListDeviceFleetsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListDeviceFleets',
  describeRoute({
    operationId: 'ListDeviceFleets',
    description: 'Returns a list of devices in the fleet.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListDeviceFleetsResponseSchema) } },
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
      'x-amz-target': "'SageMaker.ListDeviceFleets'",
    }),
  ),
  validator('json', ListDeviceFleetsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
