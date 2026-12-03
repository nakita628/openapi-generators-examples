import { Elysia } from 'elysia'
import {
  CloudHsmAccessDeniedExceptionSchema,
  CloudHsmInternalFailureExceptionSchema,
  CloudHsmInvalidRequestExceptionSchema,
  CloudHsmResourceNotFoundExceptionSchema,
  CloudHsmServiceExceptionSchema,
  ClusterIdSchema,
  CreateHsmRequestSchema,
  CreateHsmResponseSchema,
  EniIdSchema,
  ExternalAzSchema,
  HsmSchema,
  HsmIdSchema,
  HsmStateSchema,
  IpAddressSchema,
  StringSchema,
  SubnetIdSchema,
} from '../../components/schemas'
import { XAmzTargetBaldrapiserviceCreatehsmModel } from './model'

export const xAmzTargetBaldrapiserviceCreatehsm = new Elysia()
  .model({
    CloudHsmAccessDeniedException: CloudHsmAccessDeniedExceptionSchema,
    CloudHsmInternalFailureException: CloudHsmInternalFailureExceptionSchema,
    CloudHsmInvalidRequestException: CloudHsmInvalidRequestExceptionSchema,
    CloudHsmResourceNotFoundException: CloudHsmResourceNotFoundExceptionSchema,
    CloudHsmServiceException: CloudHsmServiceExceptionSchema,
    ClusterId: ClusterIdSchema,
    CreateHsmRequest: CreateHsmRequestSchema,
    CreateHsmResponse: CreateHsmResponseSchema,
    EniId: EniIdSchema,
    ExternalAz: ExternalAzSchema,
    Hsm: HsmSchema,
    HsmId: HsmIdSchema,
    HsmState: HsmStateSchema,
    IpAddress: IpAddressSchema,
    String: StringSchema,
    SubnetId: SubnetIdSchema,
  })
  .post('/#X-Amz-Target=BaldrApiService.CreateHsm', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetBaldrapiserviceCreatehsmModel.CreateHsmHeaders,
    body: 'CreateHsmRequest',
    response: {
      200: 'CreateHsmResponse',
      480: 'CloudHsmInternalFailureException',
      481: 'CloudHsmServiceException',
      482: 'CloudHsmInvalidRequestException',
      483: 'CloudHsmResourceNotFoundException',
      484: 'CloudHsmAccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        'Creates a new hardware security module (HSM) in the specified AWS CloudHSM cluster.',
      operationId: 'CreateHsm',
    },
  })
