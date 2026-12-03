import { Elysia, t } from 'elysia'
import {
  AWSOrganizationsNotInUseExceptionSchema,
  AccessDeniedExceptionSchema,
  AccountIdSchema,
  AccountNotFoundExceptionSchema,
  ConcurrentModificationExceptionSchema,
  DestinationParentNotFoundExceptionSchema,
  DuplicateAccountExceptionSchema,
  InvalidInputExceptionSchema,
  MoveAccountRequestSchema,
  ParentIdSchema,
  ServiceExceptionSchema,
  SourceParentNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsorganizationsv20161128MoveaccountModel } from './model'

export const xAmzTargetAwsorganizationsv20161128Moveaccount = new Elysia()
  .model({
    AWSOrganizationsNotInUseException: AWSOrganizationsNotInUseExceptionSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountId: AccountIdSchema,
    AccountNotFoundException: AccountNotFoundExceptionSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DestinationParentNotFoundException: DestinationParentNotFoundExceptionSchema,
    DuplicateAccountException: DuplicateAccountExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    MoveAccountRequest: MoveAccountRequestSchema,
    ParentId: ParentIdSchema,
    ServiceException: ServiceExceptionSchema,
    SourceParentNotFoundException: SourceParentNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSOrganizationsV20161128.MoveAccount', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsorganizationsv20161128MoveaccountModel.MoveAccountHeaders,
    body: 'MoveAccountRequest',
    response: {
      200: t.Void(),
      480: 'AccessDeniedException',
      481: 'InvalidInputException',
      482: 'SourceParentNotFoundException',
      483: 'DestinationParentNotFoundException',
      484: 'DuplicateAccountException',
      485: 'AccountNotFoundException',
      486: 'TooManyRequestsException',
      487: 'ConcurrentModificationException',
      488: 'AWSOrganizationsNotInUseException',
      489: 'ServiceException',
    },
    detail: {
      tags: [],
      description:
        "<p>Moves an account from its current source parent root or organizational unit (OU) to the specified destination parent root or OU.</p> <p>This operation can be called only from the organization's management account.</p>",
      operationId: 'MoveAccount',
    },
  })
