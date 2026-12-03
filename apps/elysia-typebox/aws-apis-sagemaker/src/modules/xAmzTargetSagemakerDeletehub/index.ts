import { Elysia, t } from 'elysia'
import {
  DeleteHubRequestSchema,
  HubNameSchema,
  ResourceInUseSchema,
  ResourceNotFoundSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDeletehubModel } from './model'

export const xAmzTargetSagemakerDeletehub = new Elysia()
  .model({
    DeleteHubRequest: DeleteHubRequestSchema,
    HubName: HubNameSchema,
    ResourceInUse: ResourceInUseSchema,
    ResourceNotFound: ResourceNotFoundSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DeleteHub', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDeletehubModel.DeleteHubHeaders,
    body: 'DeleteHubRequest',
    response: { 200: t.Void(), 480: 'ResourceInUse', 481: 'ResourceNotFound' },
    detail: {
      tags: [],
      description:
        '<p>Delete a hub.</p> <note> <p>Hub APIs are only callable through SageMaker Studio.</p> </note>',
      operationId: 'DeleteHub',
    },
  })
