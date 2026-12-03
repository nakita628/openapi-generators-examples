import { Elysia } from 'elysia'
import {
  CertificateSchema,
  CertificateWalletSchema,
  DeleteCertificateMessageSchema,
  DeleteCertificateResponseSchema,
  IntegerOptionalSchema,
  InvalidResourceStateFaultSchema,
  ResourceNotFoundFaultSchema,
  StringSchema,
  TStampSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101DeletecertificateModel } from './model'

export const xAmzTargetAmazondmsv20160101Deletecertificate = new Elysia()
  .model({
    Certificate: CertificateSchema,
    CertificateWallet: CertificateWalletSchema,
    DeleteCertificateMessage: DeleteCertificateMessageSchema,
    DeleteCertificateResponse: DeleteCertificateResponseSchema,
    IntegerOptional: IntegerOptionalSchema,
    InvalidResourceStateFault: InvalidResourceStateFaultSchema,
    ResourceNotFoundFault: ResourceNotFoundFaultSchema,
    String: StringSchema,
    TStamp: TStampSchema,
  })
  .post('/#X-Amz-Target=AmazonDMSv20160101.DeleteCertificate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazondmsv20160101DeletecertificateModel.DeleteCertificateHeaders,
    body: 'DeleteCertificateMessage',
    response: {
      200: 'DeleteCertificateResponse',
      480: 'ResourceNotFoundFault',
      481: 'InvalidResourceStateFault',
    },
    detail: {
      tags: [],
      description: 'Deletes the specified certificate. ',
      operationId: 'DeleteCertificate',
    },
  })
