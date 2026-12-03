import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  ForbiddenExceptionSchema,
  GetGroupQueryOutputSchema,
  GroupNameSchema,
  GroupQuerySchema,
  InternalServerErrorExceptionSchema,
  MethodNotAllowedExceptionSchema,
  NotFoundExceptionSchema,
  QuerySchema,
  QueryTypeSchema,
  ResourceQuerySchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { GetGroupQueryModel } from './model'

export const getGroupQuery = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    GetGroupQueryOutput: GetGroupQueryOutputSchema,
    GroupName: GroupNameSchema,
    GroupQuery: GroupQuerySchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    MethodNotAllowedException: MethodNotAllowedExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    Query: QuerySchema,
    QueryType: QueryTypeSchema,
    ResourceQuery: ResourceQuerySchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post('/get-group-query', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GetGroupQueryModel.GetGroupQueryHeaders,
    body: GetGroupQueryModel.GetGroupQueryBody,
    response: {
      200: 'GetGroupQueryOutput',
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
        '<p>Retrieves the resource query associated with the specified resource group. For more information about resource queries, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/gettingstarted-query.html#gettingstarted-query-cli-tag">Create a tag-based group in Resource Groups</a>.</p> <p> <b>Minimum permissions</b> </p> <p>To run this command, you must have the following permissions:</p> <ul> <li> <p> <code>resource-groups:GetGroupQuery</code> </p> </li> </ul>',
      operationId: 'GetGroupQuery',
    },
  })
