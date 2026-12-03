import { Elysia } from 'elysia'
import {
  ConcurrentModificationExceptionSchema,
  DeleteFleetRequestSchema,
  DeleteFleetResultSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetPhotonadminproxyserviceDeletefleetModel } from './model'

export const xAmzTargetPhotonadminproxyserviceDeletefleet = new Elysia()
  .model({
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DeleteFleetRequest: DeleteFleetRequestSchema,
    DeleteFleetResult: DeleteFleetResultSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=PhotonAdminProxyService.DeleteFleet', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetPhotonadminproxyserviceDeletefleetModel.DeleteFleetHeaders,
    body: 'DeleteFleetRequest',
    response: {
      200: 'DeleteFleetResult',
      480: 'ResourceInUseException',
      481: 'ResourceNotFoundException',
      482: 'ConcurrentModificationException',
    },
    detail: { tags: [], description: 'Deletes the specified fleet.', operationId: 'DeleteFleet' },
  })
