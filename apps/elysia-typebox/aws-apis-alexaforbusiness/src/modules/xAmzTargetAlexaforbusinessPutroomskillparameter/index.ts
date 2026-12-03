import { Elysia } from 'elysia'
import {
  ArnSchema,
  ConcurrentModificationExceptionSchema,
  PutRoomSkillParameterRequestSchema,
  PutRoomSkillParameterResponseSchema,
  RoomSkillParameterSchema,
  RoomSkillParameterKeySchema,
  RoomSkillParameterValueSchema,
  SkillIdSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessPutroomskillparameterModel } from './model'

export const xAmzTargetAlexaforbusinessPutroomskillparameter = new Elysia()
  .model({
    Arn: ArnSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    PutRoomSkillParameterRequest: PutRoomSkillParameterRequestSchema,
    PutRoomSkillParameterResponse: PutRoomSkillParameterResponseSchema,
    RoomSkillParameter: RoomSkillParameterSchema,
    RoomSkillParameterKey: RoomSkillParameterKeySchema,
    RoomSkillParameterValue: RoomSkillParameterValueSchema,
    SkillId: SkillIdSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.PutRoomSkillParameter', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAlexaforbusinessPutroomskillparameterModel.PutRoomSkillParameterHeaders,
    body: 'PutRoomSkillParameterRequest',
    response: { 200: 'PutRoomSkillParameterResponse', 480: 'ConcurrentModificationException' },
    detail: {
      tags: [],
      description:
        'Updates room skill parameter details by room, skill, and parameter key ID. Not all skills have a room skill parameter.',
      operationId: 'PutRoomSkillParameter',
    },
  })
