import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  DescriptionSchema,
  ForbiddenExceptionSchema,
  GetGroupOutputSchema,
  GroupSchema,
  GroupArnSchema,
  GroupNameSchema,
  InternalServerErrorExceptionSchema,
  MethodNotAllowedExceptionSchema,
  NotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { GetGroupModel } from './model'

export const getGroup = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    Description: DescriptionSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    GetGroupOutput: GetGroupOutputSchema,
    Group: GroupSchema,
    GroupArn: GroupArnSchema,
    GroupName: GroupNameSchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    MethodNotAllowedException: MethodNotAllowedExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post('/get-group', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GetGroupModel.GetGroupHeaders,
    body: GetGroupModel.GetGroupBody,
    response: {
      200: 'GetGroupOutput',
      480: 'BadRequestException',
      481: 'ForbiddenException',
      482: 'NotFoundException',
      483: 'MethodNotAllowedException',
      484: 'TooManyRequestsException',
      485: 'InternalServerErrorException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns information about a specified resource group.</p> <p> <b>Minimum permissions</b> </p> <p>To run this command, you must have the following permissions:</p> <ul> <li> <p> <code>resource-groups:GetGroup</code> </p> </li> </ul>',
      operationId: 'GetGroup',
    },
  })
