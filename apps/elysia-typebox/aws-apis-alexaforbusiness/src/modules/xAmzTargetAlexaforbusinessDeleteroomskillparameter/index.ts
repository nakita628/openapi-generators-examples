import { Elysia } from 'elysia'
import {
  ArnSchema,
  ConcurrentModificationExceptionSchema,
  DeleteRoomSkillParameterRequestSchema,
  DeleteRoomSkillParameterResponseSchema,
  RoomSkillParameterKeySchema,
  SkillIdSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessDeleteroomskillparameterModel } from './model'

export const xAmzTargetAlexaforbusinessDeleteroomskillparameter = new Elysia()
  .model({
    Arn: ArnSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DeleteRoomSkillParameterRequest: DeleteRoomSkillParameterRequestSchema,
    DeleteRoomSkillParameterResponse: DeleteRoomSkillParameterResponseSchema,
    RoomSkillParameterKey: RoomSkillParameterKeySchema,
    SkillId: SkillIdSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.DeleteRoomSkillParameter', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAlexaforbusinessDeleteroomskillparameterModel.DeleteRoomSkillParameterHeaders,
    body: 'DeleteRoomSkillParameterRequest',
    response: { 200: 'DeleteRoomSkillParameterResponse', 480: 'ConcurrentModificationException' },
    detail: {
      tags: [],
      description: 'Deletes room skill parameter details by room, skill, and parameter key ID.',
      operationId: 'DeleteRoomSkillParameter',
    },
  })
