import { Elysia } from 'elysia'
import {
  AuthenticationTypeSchema,
  BatchDisassociateUserStackRequestSchema,
  BatchDisassociateUserStackResultSchema,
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
import { XAmzTargetPhotonadminproxyserviceBatchdisassociateuserstackModel } from './model'

export const xAmzTargetPhotonadminproxyserviceBatchdisassociateuserstack = new Elysia()
  .model({
    AuthenticationType: AuthenticationTypeSchema,
    BatchDisassociateUserStackRequest: BatchDisassociateUserStackRequestSchema,
    BatchDisassociateUserStackResult: BatchDisassociateUserStackResultSchema,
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
    '/#X-Amz-Target=PhotonAdminProxyService.BatchDisassociateUserStack',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetPhotonadminproxyserviceBatchdisassociateuserstackModel.BatchDisassociateUserStackHeaders,
      body: 'BatchDisassociateUserStackRequest',
      response: {
        200: 'BatchDisassociateUserStackResult',
        480: 'OperationNotPermittedException',
        481: 'InvalidParameterCombinationException',
      },
      detail: {
        tags: [],
        description: 'Disassociates the specified users from the specified stacks.',
        operationId: 'BatchDisassociateUserStack',
      },
    },
  )
