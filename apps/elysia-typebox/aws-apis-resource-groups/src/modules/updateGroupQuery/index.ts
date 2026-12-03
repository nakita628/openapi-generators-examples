import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  ForbiddenExceptionSchema,
  GroupNameSchema,
  GroupQuerySchema,
  InternalServerErrorExceptionSchema,
  MethodNotAllowedExceptionSchema,
  NotFoundExceptionSchema,
  QuerySchema,
  QueryTypeSchema,
  ResourceQuerySchema,
  TooManyRequestsExceptionSchema,
  UpdateGroupQueryOutputSchema,
} from '../../components/schemas'
import { UpdateGroupQueryModel } from './model'

export const updateGroupQuery = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    GroupName: GroupNameSchema,
    GroupQuery: GroupQuerySchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    MethodNotAllowedException: MethodNotAllowedExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    Query: QuerySchema,
    QueryType: QueryTypeSchema,
    ResourceQuery: ResourceQuerySchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UpdateGroupQueryOutput: UpdateGroupQueryOutputSchema,
  })
  .post('/update-group-query', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UpdateGroupQueryModel.UpdateGroupQueryHeaders,
    body: UpdateGroupQueryModel.UpdateGroupQueryBody,
    response: {
      200: 'UpdateGroupQueryOutput',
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
        '<p>Updates the resource query of a group. For more information about resource queries, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/gettingstarted-query.html#gettingstarted-query-cli-tag">Create a tag-based group in Resource Groups</a>.</p> <p> <b>Minimum permissions</b> </p> <p>To run this command, you must have the following permissions:</p> <ul> <li> <p> <code>resource-groups:UpdateGroupQuery</code> </p> </li> </ul>',
      operationId: 'UpdateGroupQuery',
    },
  })
