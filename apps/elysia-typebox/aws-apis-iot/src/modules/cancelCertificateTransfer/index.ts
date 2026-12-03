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
import { CancelCertificateTransferModel } from './model'

export const cancelCertificateTransfer = new Elysia()
  .model({
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    TransferAlreadyCompletedException: TransferAlreadyCompletedExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .patch('/cancel-certificate-transfer/:certificateId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CancelCertificateTransferModel.CancelCertificateTransferParams,
    headers: CancelCertificateTransferModel.CancelCertificateTransferHeaders,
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
        '<p>Cancels a pending transfer for the specified certificate.</p> <p> <b>Note</b> Only the transfer source account can use this operation to cancel a transfer. (Transfer destinations can use <a>RejectCertificateTransfer</a> instead.) After transfer, IoT returns the certificate to the source account in the INACTIVE state. After the destination account has accepted the transfer, the transfer cannot be cancelled.</p> <p>After a certificate transfer is cancelled, the status of the certificate changes from PENDING_TRANSFER to INACTIVE.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CancelCertificateTransfer</a> action.</p>',
      operationId: 'CancelCertificateTransfer',
    },
  })
