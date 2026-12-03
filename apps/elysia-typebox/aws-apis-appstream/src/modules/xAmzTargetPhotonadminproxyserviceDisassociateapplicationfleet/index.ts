import { Elysia } from 'elysia'
import {
  ArnSchema,
  ConcurrentModificationExceptionSchema,
  DisassociateApplicationFleetRequestSchema,
  DisassociateApplicationFleetResultSchema,
  InvalidParameterCombinationExceptionSchema,
  NameSchema,
  OperationNotPermittedExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetPhotonadminproxyserviceDisassociateapplicationfleetModel } from './model'

export const xAmzTargetPhotonadminproxyserviceDisassociateapplicationfleet = new Elysia()
  .model({
    Arn: ArnSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DisassociateApplicationFleetRequest: DisassociateApplicationFleetRequestSchema,
    DisassociateApplicationFleetResult: DisassociateApplicationFleetResultSchema,
    InvalidParameterCombinationException: InvalidParameterCombinationExceptionSchema,
    Name: NameSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=PhotonAdminProxyService.DisassociateApplicationFleet',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetPhotonadminproxyserviceDisassociateapplicationfleetModel.DisassociateApplicationFleetHeaders,
      body: 'DisassociateApplicationFleetRequest',
      response: {
        200: 'DisassociateApplicationFleetResult',
        480: 'ConcurrentModificationException',
        481: 'InvalidParameterCombinationException',
        482: 'OperationNotPermittedException',
      },
      detail: {
        tags: [],
        description: 'Disassociates the specified application from the fleet.',
        operationId: 'DisassociateApplicationFleet',
      },
    },
  )
