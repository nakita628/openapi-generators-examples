import { Elysia } from 'elysia'
import {
  ArnSchema,
  GetRoomSkillParameterRequestSchema,
  GetRoomSkillParameterResponseSchema,
  NotFoundExceptionSchema,
  RoomSkillParameterSchema,
  RoomSkillParameterKeySchema,
  RoomSkillParameterValueSchema,
  SkillIdSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessGetroomskillparameterModel } from './model'

export const xAmzTargetAlexaforbusinessGetroomskillparameter = new Elysia()
  .model({
    Arn: ArnSchema,
    GetRoomSkillParameterRequest: GetRoomSkillParameterRequestSchema,
    GetRoomSkillParameterResponse: GetRoomSkillParameterResponseSchema,
    NotFoundException: NotFoundExceptionSchema,
    RoomSkillParameter: RoomSkillParameterSchema,
    RoomSkillParameterKey: RoomSkillParameterKeySchema,
    RoomSkillParameterValue: RoomSkillParameterValueSchema,
    SkillId: SkillIdSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.GetRoomSkillParameter', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAlexaforbusinessGetroomskillparameterModel.GetRoomSkillParameterHeaders,
    body: 'GetRoomSkillParameterRequest',
    response: { 200: 'GetRoomSkillParameterResponse', 480: 'NotFoundException' },
    detail: {
      tags: [],
      description: 'Gets room skill parameter details by room, skill, and parameter key ARN.',
      operationId: 'GetRoomSkillParameter',
    },
  })
