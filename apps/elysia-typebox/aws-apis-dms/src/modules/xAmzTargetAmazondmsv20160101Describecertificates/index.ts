import { Elysia } from 'elysia'
import {
  CertificateSchema,
  CertificateListSchema,
  CertificateWalletSchema,
  DescribeCertificatesMessageSchema,
  DescribeCertificatesResponseSchema,
  FilterSchema,
  FilterListSchema,
  FilterValueListSchema,
  IntegerOptionalSchema,
  ResourceNotFoundFaultSchema,
  StringSchema,
  TStampSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101DescribecertificatesModel } from './model'

export const xAmzTargetAmazondmsv20160101Describecertificates = new Elysia()
  .model({
    Certificate: CertificateSchema,
    CertificateList: CertificateListSchema,
    CertificateWallet: CertificateWalletSchema,
    DescribeCertificatesMessage: DescribeCertificatesMessageSchema,
    DescribeCertificatesResponse: DescribeCertificatesResponseSchema,
    Filter: FilterSchema,
    FilterList: FilterListSchema,
    FilterValueList: FilterValueListSchema,
    IntegerOptional: IntegerOptionalSchema,
    ResourceNotFoundFault: ResourceNotFoundFaultSchema,
    String: StringSchema,
    TStamp: TStampSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeCertificates',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetAmazondmsv20160101DescribecertificatesModel.DescribeCertificatesQuery,
      headers: XAmzTargetAmazondmsv20160101DescribecertificatesModel.DescribeCertificatesHeaders,
      body: 'DescribeCertificatesMessage',
      response: { 200: 'DescribeCertificatesResponse', 480: 'ResourceNotFoundFault' },
      detail: {
        tags: [],
        description: 'Provides a description of the certificate.',
        operationId: 'DescribeCertificates',
      },
    },
  )
