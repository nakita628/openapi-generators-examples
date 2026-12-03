import { Elysia, t } from 'elysia'
import { DeleteEndpointInputSchema, EndpointNameSchema } from '../../components/schemas'
import { XAmzTargetSagemakerDeleteendpointModel } from './model'

export const xAmzTargetSagemakerDeleteendpoint = new Elysia()
  .model({ DeleteEndpointInput: DeleteEndpointInputSchema, EndpointName: EndpointNameSchema })
  .post('/#X-Amz-Target=SageMaker.DeleteEndpoint', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDeleteendpointModel.DeleteEndpointHeaders,
    body: 'DeleteEndpointInput',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes an endpoint. SageMaker frees up all of the resources that were deployed when the endpoint was created. </p> <p>SageMaker retires any custom KMS key grants associated with the endpoint, meaning you don\'t need to use the <a href="http://docs.aws.amazon.com/kms/latest/APIReference/API_RevokeGrant.html">RevokeGrant</a> API call.</p> <p>When you delete your endpoint, SageMaker asynchronously deletes associated endpoint resources such as KMS key grants. You might still see these resources in your account for a few minutes after deleting your endpoint. Do not delete or revoke the permissions for your <code> <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateModel.html#sagemaker-CreateModel-request-ExecutionRoleArn">ExecutionRoleArn</a> </code>, otherwise SageMaker cannot delete these resources.</p>',
      operationId: 'DeleteEndpoint',
    },
  })
