import { Elysia } from 'elysia'
import {
  AppInstanceUserListSchema,
  AppInstanceUserSummarySchema,
  BadRequestExceptionSchema,
  ChimeArnSchema,
  ForbiddenExceptionSchema,
  ListAppInstanceUsersResponseSchema,
  MetadataSchema,
  NextTokenSchema,
  ServiceFailureExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ThrottledClientExceptionSchema,
  UnauthorizedClientExceptionSchema,
  UserNameSchema,
} from '../../components/schemas'
import { AppInstanceUsersAppInstanceArnModel } from './model'

export const appInstanceUsersAppInstanceArn = new Elysia()
  .model({
    AppInstanceUserList: AppInstanceUserListSchema,
    AppInstanceUserSummary: AppInstanceUserSummarySchema,
    BadRequestException: BadRequestExceptionSchema,
    ChimeArn: ChimeArnSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    ListAppInstanceUsersResponse: ListAppInstanceUsersResponseSchema,
    Metadata: MetadataSchema,
    NextToken: NextTokenSchema,
    ServiceFailureException: ServiceFailureExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ThrottledClientException: ThrottledClientExceptionSchema,
    UnauthorizedClientException: UnauthorizedClientExceptionSchema,
    UserName: UserNameSchema,
  })
  .get('/app-instance-users#app-instance-arn', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AppInstanceUsersAppInstanceArnModel.ListAppInstanceUsersQuery,
    headers: AppInstanceUsersAppInstanceArnModel.ListAppInstanceUsersHeaders,
    response: {
      200: 'ListAppInstanceUsersResponse',
      480: 'BadRequestException',
      481: 'ForbiddenException',
      482: 'ThrottledClientException',
      483: 'UnauthorizedClientException',
      484: 'ServiceUnavailableException',
      485: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description:
        'List all <code>AppInstanceUsers</code> created under a single <code>AppInstance</code>. ',
      operationId: 'ListAppInstanceUsers',
    },
  })
