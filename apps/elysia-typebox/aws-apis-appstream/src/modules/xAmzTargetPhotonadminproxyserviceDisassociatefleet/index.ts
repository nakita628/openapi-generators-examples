import { Elysia } from 'elysia'
import {
  ConcurrentModificationExceptionSchema,
  DisassociateFleetRequestSchema,
  DisassociateFleetResultSchema,
  OperationNotPermittedExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetPhotonadminproxyserviceDisassociatefleetModel } from './model'

export const xAmzTargetPhotonadminproxyserviceDisassociatefleet = new Elysia()
  .model({
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DisassociateFleetRequest: DisassociateFleetRequestSchema,
    DisassociateFleetResult: DisassociateFleetResultSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=PhotonAdminProxyService.DisassociateFleet', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetPhotonadminproxyserviceDisassociatefleetModel.DisassociateFleetHeaders,
    body: 'DisassociateFleetRequest',
    response: {
      200: 'DisassociateFleetResult',
      480: 'ResourceInUseException',
      481: 'ResourceNotFoundException',
      482: 'ConcurrentModificationException',
      483: 'OperationNotPermittedException',
    },
    detail: {
      tags: [],
      description: 'Disassociates the specified fleet from the specified stack.',
      operationId: 'DisassociateFleet',
    },
  })
