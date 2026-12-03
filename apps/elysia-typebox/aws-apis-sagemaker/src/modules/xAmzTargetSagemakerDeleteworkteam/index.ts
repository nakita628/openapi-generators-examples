import { Elysia } from 'elysia'
import {
  DeleteWorkteamRequestSchema,
  DeleteWorkteamResponseSchema,
  ResourceLimitExceededSchema,
  SuccessSchema,
  WorkteamNameSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDeleteworkteamModel } from './model'

export const xAmzTargetSagemakerDeleteworkteam = new Elysia()
  .model({
    DeleteWorkteamRequest: DeleteWorkteamRequestSchema,
    DeleteWorkteamResponse: DeleteWorkteamResponseSchema,
    ResourceLimitExceeded: ResourceLimitExceededSchema,
    Success: SuccessSchema,
    WorkteamName: WorkteamNameSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DeleteWorkteam', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDeleteworkteamModel.DeleteWorkteamHeaders,
    body: 'DeleteWorkteamRequest',
    response: { 200: 'DeleteWorkteamResponse', 480: 'ResourceLimitExceeded' },
    detail: {
      tags: [],
      description: "Deletes an existing work team. This operation can't be undone.",
      operationId: 'DeleteWorkteam',
    },
  })
