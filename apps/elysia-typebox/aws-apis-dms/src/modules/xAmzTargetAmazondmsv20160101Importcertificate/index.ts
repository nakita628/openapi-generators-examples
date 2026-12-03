import { Elysia } from 'elysia'
import {
  CertificateSchema,
  CertificateWalletSchema,
  ImportCertificateMessageSchema,
  ImportCertificateResponseSchema,
  IntegerOptionalSchema,
  InvalidCertificateFaultSchema,
  ResourceAlreadyExistsFaultSchema,
  ResourceQuotaExceededFaultSchema,
  SecretStringSchema,
  StringSchema,
  TStampSchema,
  TagSchema,
  TagListSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101ImportcertificateModel } from './model'

export const xAmzTargetAmazondmsv20160101Importcertificate = new Elysia()
  .model({
    Certificate: CertificateSchema,
    CertificateWallet: CertificateWalletSchema,
    ImportCertificateMessage: ImportCertificateMessageSchema,
    ImportCertificateResponse: ImportCertificateResponseSchema,
    IntegerOptional: IntegerOptionalSchema,
    InvalidCertificateFault: InvalidCertificateFaultSchema,
    ResourceAlreadyExistsFault: ResourceAlreadyExistsFaultSchema,
    ResourceQuotaExceededFault: ResourceQuotaExceededFaultSchema,
    SecretString: SecretStringSchema,
    String: StringSchema,
    TStamp: TStampSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
  })
  .post('/#X-Amz-Target=AmazonDMSv20160101.ImportCertificate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazondmsv20160101ImportcertificateModel.ImportCertificateHeaders,
    body: 'ImportCertificateMessage',
    response: {
      200: 'ImportCertificateResponse',
      480: 'ResourceAlreadyExistsFault',
      481: 'InvalidCertificateFault',
      482: 'ResourceQuotaExceededFault',
    },
    detail: {
      tags: [],
      description: 'Uploads the specified certificate.',
      operationId: 'ImportCertificate',
    },
  })
