import { Elysia } from 'elysia'
import {
  ConcurrentModificationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StopFleetRequestSchema,
  StopFleetResultSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetPhotonadminproxyserviceStopfleetModel } from './model'

export const xAmzTargetPhotonadminproxyserviceStopfleet = new Elysia()
  .model({
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StopFleetRequest: StopFleetRequestSchema,
    StopFleetResult: StopFleetResultSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=PhotonAdminProxyService.StopFleet', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetPhotonadminproxyserviceStopfleetModel.StopFleetHeaders,
    body: 'StopFleetRequest',
    response: {
      200: 'StopFleetResult',
      480: 'ResourceNotFoundException',
      481: 'ConcurrentModificationException',
    },
    detail: { tags: [], description: 'Stops the specified fleet.', operationId: 'StopFleet' },
  })
