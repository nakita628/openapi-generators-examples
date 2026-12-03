import { Elysia } from 'elysia'
import {
  AccountIdTypeSchema,
  AccountInfoSchema,
  AccountListTypeSchema,
  AccountNameTypeSchema,
  EmailAddressTypeSchema,
  InvalidRequestExceptionSchema,
  ListAccountRolesResponseSchema,
  ListAccountsResponseSchema,
  NextTokenTypeSchema,
  ResourceNotFoundExceptionSchema,
  RoleInfoSchema,
  RoleListTypeSchema,
  RoleNameTypeSchema,
  TooManyRequestsExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { AssignmentModel } from './model'

export const assignment = new Elysia()
  .model({
    AccountIdType: AccountIdTypeSchema,
    AccountInfo: AccountInfoSchema,
    AccountListType: AccountListTypeSchema,
    AccountNameType: AccountNameTypeSchema,
    EmailAddressType: EmailAddressTypeSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListAccountRolesResponse: ListAccountRolesResponseSchema,
    ListAccountsResponse: ListAccountsResponseSchema,
    NextTokenType: NextTokenTypeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RoleInfo: RoleInfoSchema,
    RoleListType: RoleListTypeSchema,
    RoleNameType: RoleNameTypeSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .get('/assignment/roles#x-amz-sso_bearer_token&account_id', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AssignmentModel.ListAccountRolesQuery,
    headers: AssignmentModel.ListAccountRolesHeaders,
    response: {
      200: 'ListAccountRolesResponse',
      480: 'InvalidRequestException',
      481: 'UnauthorizedException',
      482: 'TooManyRequestsException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Lists all roles that are assigned to the user for a given AWS account.',
      operationId: 'ListAccountRoles',
    },
  })
  .get('/assignment/accounts#x-amz-sso_bearer_token', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AssignmentModel.ListAccountsQuery,
    headers: AssignmentModel.ListAccountsHeaders,
    response: {
      200: 'ListAccountsResponse',
      480: 'InvalidRequestException',
      481: 'UnauthorizedException',
      482: 'TooManyRequestsException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Lists all AWS accounts assigned to the user. These AWS accounts are assigned by the administrator of the account. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/userguide/useraccess.html#assignusers">Assign User Access</a> in the <i>IAM Identity Center User Guide</i>. This operation returns a paginated response.',
      operationId: 'ListAccounts',
    },
  })
