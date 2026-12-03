import { Elysia } from 'elysia'
import {
  DomainNameSchema,
  InvalidInputSchema,
  OperationIdSchema,
  OperationLimitExceededSchema,
  RejectDomainTransferFromAnotherAwsAccountRequestSchema,
  RejectDomainTransferFromAnotherAwsAccountResponseSchema,
  UnsupportedTLDSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53domainsV20140515RejectdomaintransferfromanotherawsaccountModel } from './model'

export const xAmzTargetRoute53domainsV20140515Rejectdomaintransferfromanotherawsaccount =
  new Elysia()
    .model({
      DomainName: DomainNameSchema,
      InvalidInput: InvalidInputSchema,
      OperationId: OperationIdSchema,
      OperationLimitExceeded: OperationLimitExceededSchema,
      RejectDomainTransferFromAnotherAwsAccountRequest:
        RejectDomainTransferFromAnotherAwsAccountRequestSchema,
      RejectDomainTransferFromAnotherAwsAccountResponse:
        RejectDomainTransferFromAnotherAwsAccountResponseSchema,
      UnsupportedTLD: UnsupportedTLDSchema,
    })
    .post(
      '/#X-Amz-Target=Route53Domains_v20140515.RejectDomainTransferFromAnotherAwsAccount',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetRoute53domainsV20140515RejectdomaintransferfromanotherawsaccountModel.RejectDomainTransferFromAnotherAwsAccountHeaders,
        body: 'RejectDomainTransferFromAnotherAwsAccountRequest',
        response: {
          200: 'RejectDomainTransferFromAnotherAwsAccountResponse',
          480: 'InvalidInput',
          481: 'OperationLimitExceeded',
          482: 'UnsupportedTLD',
        },
        detail: {
          tags: [],
          description:
            '<p>Rejects the transfer of a domain from another Amazon Web Services account to the current Amazon Web Services account. You initiate a transfer betweenAmazon Web Services accounts using <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_TransferDomainToAnotherAwsAccount.html">TransferDomainToAnotherAwsAccount</a>. </p> <p>Use either <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_ListOperations.html">ListOperations</a> or <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a> to determine whether the operation succeeded. <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a> provides additional information, for example, <code>Domain Transfer from Aws Account 111122223333 has been cancelled</code>. </p>',
          operationId: 'RejectDomainTransferFromAnotherAwsAccount',
        },
      },
    )
