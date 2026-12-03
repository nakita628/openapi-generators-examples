import { Elysia } from 'elysia'
import {
  AgreementListSchema,
  AgreementNameSchema,
  CustomerAgreementSchema,
  DescribeCustomerMetadataResponseSchema,
  DirectConnectClientExceptionSchema,
  DirectConnectServerExceptionSchema,
  NniPartnerTypeSchema,
  StatusSchema,
} from '../../components/schemas'
import { XAmzTargetOvertureserviceDescribecustomermetadataModel } from './model'

export const xAmzTargetOvertureserviceDescribecustomermetadata = new Elysia()
  .model({
    AgreementList: AgreementListSchema,
    AgreementName: AgreementNameSchema,
    CustomerAgreement: CustomerAgreementSchema,
    DescribeCustomerMetadataResponse: DescribeCustomerMetadataResponseSchema,
    DirectConnectClientException: DirectConnectClientExceptionSchema,
    DirectConnectServerException: DirectConnectServerExceptionSchema,
    NniPartnerType: NniPartnerTypeSchema,
    Status: StatusSchema,
  })
  .post('/#X-Amz-Target=OvertureService.DescribeCustomerMetadata', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOvertureserviceDescribecustomermetadataModel.DescribeCustomerMetadataHeaders,
    response: {
      200: 'DescribeCustomerMetadataResponse',
      480: 'DirectConnectServerException',
      481: 'DirectConnectClientException',
    },
    detail: {
      tags: [],
      description:
        'Get and view a list of customer agreements, along with their signed status and whether the customer is an NNIPartner, NNIPartnerV2, or a nonPartner. ',
      operationId: 'DescribeCustomerMetadata',
    },
  })
