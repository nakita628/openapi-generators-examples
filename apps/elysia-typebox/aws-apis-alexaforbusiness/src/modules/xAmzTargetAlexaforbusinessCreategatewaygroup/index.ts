import { Elysia } from 'elysia'
import {
  AlreadyExistsExceptionSchema,
  ArnSchema,
  ClientRequestTokenSchema,
  CreateGatewayGroupRequestSchema,
  CreateGatewayGroupResponseSchema,
  GatewayGroupDescriptionSchema,
  GatewayGroupNameSchema,
  LimitExceededExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessCreategatewaygroupModel } from './model'

export const xAmzTargetAlexaforbusinessCreategatewaygroup = new Elysia()
  .model({
    AlreadyExistsException: AlreadyExistsExceptionSchema,
    Arn: ArnSchema,
    ClientRequestToken: ClientRequestTokenSchema,
    CreateGatewayGroupRequest: CreateGatewayGroupRequestSchema,
    CreateGatewayGroupResponse: CreateGatewayGroupResponseSchema,
    GatewayGroupDescription: GatewayGroupDescriptionSchema,
    GatewayGroupName: GatewayGroupNameSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.CreateGatewayGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAlexaforbusinessCreategatewaygroupModel.CreateGatewayGroupHeaders,
    body: 'CreateGatewayGroupRequest',
    response: {
      200: 'CreateGatewayGroupResponse',
      480: 'AlreadyExistsException',
      481: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description: 'Creates a gateway group with the specified details.',
      operationId: 'CreateGatewayGroup',
    },
  })
