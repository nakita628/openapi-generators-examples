import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import { DeleteEndpointConfigInputSchema } from '../components'

export const xAmzTargetSageMakerDeleteEndpointConfigHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteEndpointConfig',
  describeRoute({
    operationId: 'DeleteEndpointConfig',
    description:
      '<p>Deletes an endpoint configuration. The <code>DeleteEndpointConfig</code> API deletes only the specified configuration. It does not delete endpoints created using the configuration. </p> <p>You must not delete an <code>EndpointConfig</code> in use by an endpoint that is live or while the <code>UpdateEndpoint</code> or <code>CreateEndpoint</code> operations are being performed on the endpoint. If you delete the <code>EndpointConfig</code> of an endpoint that is active or being created or updated you may lose visibility into the instance type the endpoint is using. The endpoint must be deleted in order to stop incurring charges.</p>',
    responses: { '200': { description: 'Success' } },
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
      'x-amz-target': z.literal('SageMaker.DeleteEndpointConfig'),
    }),
  ),
  validator('json', DeleteEndpointConfigInputSchema),
  (c) => { throw new Error('Not implemented') },
)
