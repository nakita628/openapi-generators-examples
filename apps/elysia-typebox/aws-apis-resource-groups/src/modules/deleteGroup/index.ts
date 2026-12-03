import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  DeleteGroupOutputSchema,
  DescriptionSchema,
  ForbiddenExceptionSchema,
  GroupSchema,
  GroupArnSchema,
  GroupNameSchema,
  InternalServerErrorExceptionSchema,
  MethodNotAllowedExceptionSchema,
  NotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { DeleteGroupModel } from './model'

export const deleteGroup = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    DeleteGroupOutput: DeleteGroupOutputSchema,
    Description: DescriptionSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    Group: GroupSchema,
    GroupArn: GroupArnSchema,
    GroupName: GroupNameSchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    MethodNotAllowedException: MethodNotAllowedExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post('/delete-group', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DeleteGroupModel.DeleteGroupHeaders,
    body: DeleteGroupModel.DeleteGroupBody,
    response: {
      200: 'DeleteGroupOutput',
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
        '<p>Deletes the specified resource group. Deleting a resource group does not delete any resources that are members of the group; it only deletes the group structure.</p> <p> <b>Minimum permissions</b> </p> <p>To run this command, you must have the following permissions:</p> <ul> <li> <p> <code>resource-groups:DeleteGroup</code> </p> </li> </ul>',
      operationId: 'DeleteGroup',
    },
  })
