import { Elysia } from 'elysia'
import {
  HubArnSchema,
  HubDescriptionSchema,
  HubDisplayNameSchema,
  HubNameSchema,
  HubSearchKeywordSchema,
  HubSearchKeywordListSchema,
  ResourceNotFoundSchema,
  UpdateHubRequestSchema,
  UpdateHubResponseSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerUpdatehubModel } from './model'

export const xAmzTargetSagemakerUpdatehub = new Elysia()
  .model({
    HubArn: HubArnSchema,
    HubDescription: HubDescriptionSchema,
    HubDisplayName: HubDisplayNameSchema,
    HubName: HubNameSchema,
    HubSearchKeyword: HubSearchKeywordSchema,
    HubSearchKeywordList: HubSearchKeywordListSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    UpdateHubRequest: UpdateHubRequestSchema,
    UpdateHubResponse: UpdateHubResponseSchema,
  })
  .post('/#X-Amz-Target=SageMaker.UpdateHub', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerUpdatehubModel.UpdateHubHeaders,
    body: 'UpdateHubRequest',
    response: { 200: 'UpdateHubResponse', 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description:
        '<p>Update a hub.</p> <note> <p>Hub APIs are only callable through SageMaker Studio.</p> </note>',
      operationId: 'UpdateHub',
    },
  })
