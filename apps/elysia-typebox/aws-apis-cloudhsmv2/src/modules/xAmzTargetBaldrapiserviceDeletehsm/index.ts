import { Elysia } from 'elysia'
import {
  CloudHsmAccessDeniedExceptionSchema,
  CloudHsmInternalFailureExceptionSchema,
  CloudHsmInvalidRequestExceptionSchema,
  CloudHsmResourceNotFoundExceptionSchema,
  CloudHsmServiceExceptionSchema,
  ClusterIdSchema,
  DeleteHsmRequestSchema,
  DeleteHsmResponseSchema,
  EniIdSchema,
  HsmIdSchema,
  IpAddressSchema,
} from '../../components/schemas'
import { XAmzTargetBaldrapiserviceDeletehsmModel } from './model'

export const xAmzTargetBaldrapiserviceDeletehsm = new Elysia()
  .model({
    CloudHsmAccessDeniedException: CloudHsmAccessDeniedExceptionSchema,
    CloudHsmInternalFailureException: CloudHsmInternalFailureExceptionSchema,
    CloudHsmInvalidRequestException: CloudHsmInvalidRequestExceptionSchema,
    CloudHsmResourceNotFoundException: CloudHsmResourceNotFoundExceptionSchema,
    CloudHsmServiceException: CloudHsmServiceExceptionSchema,
    ClusterId: ClusterIdSchema,
    DeleteHsmRequest: DeleteHsmRequestSchema,
    DeleteHsmResponse: DeleteHsmResponseSchema,
    EniId: EniIdSchema,
    HsmId: HsmIdSchema,
    IpAddress: IpAddressSchema,
  })
  .post('/#X-Amz-Target=BaldrApiService.DeleteHsm', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetBaldrapiserviceDeletehsmModel.DeleteHsmHeaders,
    body: 'DeleteHsmRequest',
    response: {
      200: 'DeleteHsmResponse',
      480: 'CloudHsmInternalFailureException',
      481: 'CloudHsmServiceException',
      482: 'CloudHsmResourceNotFoundException',
      483: 'CloudHsmInvalidRequestException',
      484: 'CloudHsmAccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        "Deletes the specified HSM. To specify an HSM, you can use its identifier (ID), the IP address of the HSM's elastic network interface (ENI), or the ID of the HSM's ENI. You need to specify only one of these values. To find these values, use <a>DescribeClusters</a>.",
      operationId: 'DeleteHsm',
    },
  })
