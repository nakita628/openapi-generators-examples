import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  DescriptionSchema,
  ForbiddenExceptionSchema,
  GroupSchema,
  GroupArnSchema,
  GroupFilterSchema,
  GroupFilterNameSchema,
  GroupFilterValueSchema,
  GroupFilterValuesSchema,
  GroupIdentifierSchema,
  GroupIdentifierListSchema,
  GroupListSchema,
  GroupNameSchema,
  InternalServerErrorExceptionSchema,
  ListGroupsOutputSchema,
  MethodNotAllowedExceptionSchema,
  NextTokenSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { GroupsListModel } from './model'

export const groupsList = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    Description: DescriptionSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    Group: GroupSchema,
    GroupArn: GroupArnSchema,
    GroupFilter: GroupFilterSchema,
    GroupFilterName: GroupFilterNameSchema,
    GroupFilterValue: GroupFilterValueSchema,
    GroupFilterValues: GroupFilterValuesSchema,
    GroupIdentifier: GroupIdentifierSchema,
    GroupIdentifierList: GroupIdentifierListSchema,
    GroupList: GroupListSchema,
    GroupName: GroupNameSchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    ListGroupsOutput: ListGroupsOutputSchema,
    MethodNotAllowedException: MethodNotAllowedExceptionSchema,
    NextToken: NextTokenSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post('/groups-list', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: GroupsListModel.ListGroupsQuery,
    headers: GroupsListModel.ListGroupsHeaders,
    body: GroupsListModel.ListGroupsBody,
    response: {
      200: 'ListGroupsOutput',
      480: 'BadRequestException',
      481: 'ForbiddenException',
      482: 'MethodNotAllowedException',
      483: 'TooManyRequestsException',
      484: 'InternalServerErrorException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of existing Resource Groups in your account.</p> <p> <b>Minimum permissions</b> </p> <p>To run this command, you must have the following permissions:</p> <ul> <li> <p> <code>resource-groups:ListGroups</code> </p> </li> </ul>',
      operationId: 'ListGroups',
    },
  })
