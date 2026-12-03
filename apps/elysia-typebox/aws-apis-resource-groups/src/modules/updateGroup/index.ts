import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  DescriptionSchema,
  ForbiddenExceptionSchema,
  GroupSchema,
  GroupArnSchema,
  GroupNameSchema,
  InternalServerErrorExceptionSchema,
  MethodNotAllowedExceptionSchema,
  NotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  UpdateGroupOutputSchema,
} from '../../components/schemas'
import { UpdateGroupModel } from './model'

export const updateGroup = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    Description: DescriptionSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    Group: GroupSchema,
    GroupArn: GroupArnSchema,
    GroupName: GroupNameSchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    MethodNotAllowedException: MethodNotAllowedExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UpdateGroupOutput: UpdateGroupOutputSchema,
  })
  .post('/update-group', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UpdateGroupModel.UpdateGroupHeaders,
    body: UpdateGroupModel.UpdateGroupBody,
    response: {
      200: 'UpdateGroupOutput',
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
        '<p>Updates the description for an existing group. You cannot update the name of a resource group.</p> <p> <b>Minimum permissions</b> </p> <p>To run this command, you must have the following permissions:</p> <ul> <li> <p> <code>resource-groups:UpdateGroup</code> </p> </li> </ul>',
      operationId: 'UpdateGroup',
    },
  })
