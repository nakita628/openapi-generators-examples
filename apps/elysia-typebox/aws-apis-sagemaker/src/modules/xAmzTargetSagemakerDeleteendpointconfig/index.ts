import { Elysia, t } from 'elysia'
import { DeleteEndpointConfigInputSchema, EndpointConfigNameSchema } from '../../components/schemas'
import { XAmzTargetSagemakerDeleteendpointconfigModel } from './model'

export const xAmzTargetSagemakerDeleteendpointconfig = new Elysia()
  .model({
    DeleteEndpointConfigInput: DeleteEndpointConfigInputSchema,
    EndpointConfigName: EndpointConfigNameSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DeleteEndpointConfig', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDeleteendpointconfigModel.DeleteEndpointConfigHeaders,
    body: 'DeleteEndpointConfigInput',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes an endpoint configuration. The <code>DeleteEndpointConfig</code> API deletes only the specified configuration. It does not delete endpoints created using the configuration. </p> <p>You must not delete an <code>EndpointConfig</code> in use by an endpoint that is live or while the <code>UpdateEndpoint</code> or <code>CreateEndpoint</code> operations are being performed on the endpoint. If you delete the <code>EndpointConfig</code> of an endpoint that is active or being created or updated you may lose visibility into the instance type the endpoint is using. The endpoint must be deleted in order to stop incurring charges.</p>',
      operationId: 'DeleteEndpointConfig',
    },
  })
