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
import { RejectCertificateTransferModel } from './model'

export const rejectCertificateTransfer = new Elysia()
  .model({
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    TransferAlreadyCompletedException: TransferAlreadyCompletedExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .patch('/reject-certificate-transfer/:certificateId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: RejectCertificateTransferModel.RejectCertificateTransferParams,
    headers: RejectCertificateTransferModel.RejectCertificateTransferHeaders,
    body: RejectCertificateTransferModel.RejectCertificateTransferBody,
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
        '<p>Rejects a pending certificate transfer. After IoT rejects a certificate transfer, the certificate status changes from <b>PENDING_TRANSFER</b> to <b>INACTIVE</b>.</p> <p>To check for pending certificate transfers, call <a>ListCertificates</a> to enumerate your certificates.</p> <p>This operation can only be called by the transfer destination. After it is called, the certificate will be returned to the source\'s account in the INACTIVE state.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">RejectCertificateTransfer</a> action.</p>',
      operationId: 'RejectCertificateTransfer',
    },
  })
