import { Elysia } from 'elysia'
import {
  ApplicationFleetAssociationSchema,
  ArnSchema,
  AssociateApplicationFleetRequestSchema,
  AssociateApplicationFleetResultSchema,
  ConcurrentModificationExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  LimitExceededExceptionSchema,
  NameSchema,
  OperationNotPermittedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetPhotonadminproxyserviceAssociateapplicationfleetModel } from './model'

export const xAmzTargetPhotonadminproxyserviceAssociateapplicationfleet = new Elysia()
  .model({
    ApplicationFleetAssociation: ApplicationFleetAssociationSchema,
    Arn: ArnSchema,
    AssociateApplicationFleetRequest: AssociateApplicationFleetRequestSchema,
    AssociateApplicationFleetResult: AssociateApplicationFleetResultSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    InvalidParameterCombinationException: InvalidParameterCombinationExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    Name: NameSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationFleet',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetPhotonadminproxyserviceAssociateapplicationfleetModel.AssociateApplicationFleetHeaders,
      body: 'AssociateApplicationFleetRequest',
      response: {
        200: 'AssociateApplicationFleetResult',
        480: 'ConcurrentModificationException',
        481: 'LimitExceededException',
        482: 'ResourceNotFoundException',
        483: 'InvalidParameterCombinationException',
        484: 'OperationNotPermittedException',
      },
      detail: {
        tags: [],
        description:
          'Associates the specified application with the specified fleet. This is only supported for Elastic fleets.',
        operationId: 'AssociateApplicationFleet',
      },
    },
  )
