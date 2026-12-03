import { Elysia, t } from 'elysia'
import {
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ThrottlingExceptionSchema,
  TransferAlreadyCompletedExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { AcceptCertificateTransferModel } from './model'

export const acceptCertificateTransfer = new Elysia()
  .model({
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    TransferAlreadyCompletedException: TransferAlreadyCompletedExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .patch('/accept-certificate-transfer/:certificateId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: AcceptCertificateTransferModel.AcceptCertificateTransferParams,
    query: AcceptCertificateTransferModel.AcceptCertificateTransferQuery,
    headers: AcceptCertificateTransferModel.AcceptCertificateTransferHeaders,
    response: {
      200: t.Void(),
      480: 'ResourceNotFoundException',
      481: 'TransferAlreadyCompletedException',
      482: 'InvalidRequestException',
      483: 'ThrottlingException',
      484: 'UnauthorizedException',
      485: 'ServiceUnavailableException',
      486: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Accepts a pending certificate transfer. The default state of the certificate is INACTIVE.</p> <p>To check for pending certificate transfers, call <a>ListCertificates</a> to enumerate your certificates.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">AcceptCertificateTransfer</a> action.</p>',
      operationId: 'AcceptCertificateTransfer',
    },
  })
