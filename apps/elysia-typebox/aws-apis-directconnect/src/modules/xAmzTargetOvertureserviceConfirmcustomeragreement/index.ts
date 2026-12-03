import { Elysia } from 'elysia'
import {
  AgreementNameSchema,
  ConfirmCustomerAgreementRequestSchema,
  ConfirmCustomerAgreementResponseSchema,
  DirectConnectClientExceptionSchema,
  DirectConnectServerExceptionSchema,
  StatusSchema,
} from '../../components/schemas'
import { XAmzTargetOvertureserviceConfirmcustomeragreementModel } from './model'

export const xAmzTargetOvertureserviceConfirmcustomeragreement = new Elysia()
  .model({
    AgreementName: AgreementNameSchema,
    ConfirmCustomerAgreementRequest: ConfirmCustomerAgreementRequestSchema,
    ConfirmCustomerAgreementResponse: ConfirmCustomerAgreementResponseSchema,
    DirectConnectClientException: DirectConnectClientExceptionSchema,
    DirectConnectServerException: DirectConnectServerExceptionSchema,
    Status: StatusSchema,
  })
  .post('/#X-Amz-Target=OvertureService.ConfirmCustomerAgreement', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOvertureserviceConfirmcustomeragreementModel.ConfirmCustomerAgreementHeaders,
    body: 'ConfirmCustomerAgreementRequest',
    response: {
      200: 'ConfirmCustomerAgreementResponse',
      480: 'DirectConnectServerException',
      481: 'DirectConnectClientException',
    },
    detail: {
      tags: [],
      description:
        ' The confirmation of the terms of agreement when creating the connection/link aggregation group (LAG). ',
      operationId: 'ConfirmCustomerAgreement',
    },
  })
