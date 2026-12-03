import { Elysia, t } from 'elysia'
import {
  DeleteHubContentRequestSchema,
  HubContentNameSchema,
  HubContentTypeSchema,
  HubContentVersionSchema,
  HubNameSchema,
  ResourceInUseSchema,
  ResourceNotFoundSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDeletehubcontentModel } from './model'

export const xAmzTargetSagemakerDeletehubcontent = new Elysia()
  .model({
    DeleteHubContentRequest: DeleteHubContentRequestSchema,
    HubContentName: HubContentNameSchema,
    HubContentType: HubContentTypeSchema,
    HubContentVersion: HubContentVersionSchema,
    HubName: HubNameSchema,
    ResourceInUse: ResourceInUseSchema,
    ResourceNotFound: ResourceNotFoundSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DeleteHubContent', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDeletehubcontentModel.DeleteHubContentHeaders,
    body: 'DeleteHubContentRequest',
    response: { 200: t.Void(), 480: 'ResourceInUse', 481: 'ResourceNotFound' },
    detail: {
      tags: [],
      description:
        '<p>Delete the contents of a hub.</p> <note> <p>Hub APIs are only callable through SageMaker Studio.</p> </note>',
      operationId: 'DeleteHubContent',
    },
  })
