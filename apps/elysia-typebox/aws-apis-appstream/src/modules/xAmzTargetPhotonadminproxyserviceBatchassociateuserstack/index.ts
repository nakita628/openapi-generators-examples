import { Elysia } from 'elysia'
import {
  AuthenticationTypeSchema,
  BatchAssociateUserStackRequestSchema,
  BatchAssociateUserStackResultSchema,
  BooleanSchema,
  InvalidParameterCombinationExceptionSchema,
  OperationNotPermittedExceptionSchema,
  StringSchema,
  UserStackAssociationSchema,
  UserStackAssociationErrorSchema,
  UserStackAssociationErrorCodeSchema,
  UserStackAssociationErrorListSchema,
  UserStackAssociationListSchema,
  UsernameSchema,
} from '../../components/schemas'
import { XAmzTargetPhotonadminproxyserviceBatchassociateuserstackModel } from './model'

export const xAmzTargetPhotonadminproxyserviceBatchassociateuserstack = new Elysia()
  .model({
    AuthenticationType: AuthenticationTypeSchema,
    BatchAssociateUserStackRequest: BatchAssociateUserStackRequestSchema,
    BatchAssociateUserStackResult: BatchAssociateUserStackResultSchema,
    Boolean: BooleanSchema,
    InvalidParameterCombinationException: InvalidParameterCombinationExceptionSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    String: StringSchema,
    UserStackAssociation: UserStackAssociationSchema,
    UserStackAssociationError: UserStackAssociationErrorSchema,
    UserStackAssociationErrorCode: UserStackAssociationErrorCodeSchema,
    UserStackAssociationErrorList: UserStackAssociationErrorListSchema,
    UserStackAssociationList: UserStackAssociationListSchema,
    Username: UsernameSchema,
  })
  .post(
    '/#X-Amz-Target=PhotonAdminProxyService.BatchAssociateUserStack',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetPhotonadminproxyserviceBatchassociateuserstackModel.BatchAssociateUserStackHeaders,
      body: 'BatchAssociateUserStackRequest',
      response: {
        200: 'BatchAssociateUserStackResult',
        480: 'OperationNotPermittedException',
        481: 'InvalidParameterCombinationException',
      },
      detail: {
        tags: [],
        description:
          'Associates the specified users with the specified stacks. Users in a user pool cannot be assigned to stacks with fleets that are joined to an Active Directory domain.',
        operationId: 'BatchAssociateUserStack',
      },
    },
  )
