import { Elysia } from 'elysia'
import {
  ArnSchema,
  NotFoundExceptionSchema,
  ResolveRoomRequestSchema,
  ResolveRoomResponseSchema,
  RoomNameSchema,
  RoomSkillParameterSchema,
  RoomSkillParameterKeySchema,
  RoomSkillParameterValueSchema,
  RoomSkillParametersSchema,
  SkillIdSchema,
  UserIdSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessResolveroomModel } from './model'

export const xAmzTargetAlexaforbusinessResolveroom = new Elysia()
  .model({
    Arn: ArnSchema,
    NotFoundException: NotFoundExceptionSchema,
    ResolveRoomRequest: ResolveRoomRequestSchema,
    ResolveRoomResponse: ResolveRoomResponseSchema,
    RoomName: RoomNameSchema,
    RoomSkillParameter: RoomSkillParameterSchema,
    RoomSkillParameterKey: RoomSkillParameterKeySchema,
    RoomSkillParameterValue: RoomSkillParameterValueSchema,
    RoomSkillParameters: RoomSkillParametersSchema,
    SkillId: SkillIdSchema,
    UserId: UserIdSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.ResolveRoom', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAlexaforbusinessResolveroomModel.ResolveRoomHeaders,
    body: 'ResolveRoomRequest',
    response: { 200: 'ResolveRoomResponse', 480: 'NotFoundException' },
    detail: {
      tags: [],
      description:
        '<p>Determines the details for the room from which a skill request was invoked. This operation is used by skill developers.</p> <p>To query ResolveRoom from an Alexa skill, the skill ID needs to be authorized. When the skill is using an AWS Lambda function, the skill is automatically authorized when you publish your skill as a private skill to your AWS account. Skills that are hosted using a custom web service must be manually authorized. To get your skill authorized, contact AWS Support with your AWS account ID that queries the ResolveRoom API and skill ID. </p>',
      operationId: 'ResolveRoom',
    },
  })
