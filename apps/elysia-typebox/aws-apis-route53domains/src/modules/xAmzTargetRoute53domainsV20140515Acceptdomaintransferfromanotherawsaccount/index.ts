import { Elysia } from 'elysia'
import {
  AcceptDomainTransferFromAnotherAwsAccountRequestSchema,
  AcceptDomainTransferFromAnotherAwsAccountResponseSchema,
  DomainLimitExceededSchema,
  DomainNameSchema,
  InvalidInputSchema,
  OperationIdSchema,
  OperationLimitExceededSchema,
  StringSchema,
  UnsupportedTLDSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53domainsV20140515AcceptdomaintransferfromanotherawsaccountModel } from './model'

export const xAmzTargetRoute53domainsV20140515Acceptdomaintransferfromanotherawsaccount =
  new Elysia()
    .model({
      AcceptDomainTransferFromAnotherAwsAccountRequest:
        AcceptDomainTransferFromAnotherAwsAccountRequestSchema,
      AcceptDomainTransferFromAnotherAwsAccountResponse:
        AcceptDomainTransferFromAnotherAwsAccountResponseSchema,
      DomainLimitExceeded: DomainLimitExceededSchema,
      DomainName: DomainNameSchema,
      InvalidInput: InvalidInputSchema,
      OperationId: OperationIdSchema,
      OperationLimitExceeded: OperationLimitExceededSchema,
      String: StringSchema,
      UnsupportedTLD: UnsupportedTLDSchema,
    })
    .post(
      '/#X-Amz-Target=Route53Domains_v20140515.AcceptDomainTransferFromAnotherAwsAccount',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetRoute53domainsV20140515AcceptdomaintransferfromanotherawsaccountModel.AcceptDomainTransferFromAnotherAwsAccountHeaders,
        body: 'AcceptDomainTransferFromAnotherAwsAccountRequest',
        response: {
          200: 'AcceptDomainTransferFromAnotherAwsAccountResponse',
          480: 'InvalidInput',
          481: 'OperationLimitExceeded',
          482: 'DomainLimitExceeded',
          483: 'UnsupportedTLD',
        },
        detail: {
          tags: [],
          description:
            '<p>Accepts the transfer of a domain from another Amazon Web Services account to the currentAmazon Web Services account. You initiate a transfer between Amazon Web Services accounts using <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_TransferDomainToAnotherAwsAccount.html">TransferDomainToAnotherAwsAccount</a>.</p> <p>If you use the CLI command at <a href="https://docs.aws.amazon.com/cli/latest/reference/route53domains/accept-domain-transfer-from-another-aws-account.html">accept-domain-transfer-from-another-aws-account</a>, use JSON format as input instead of text because otherwise CLI will throw an error from domain transfer input that includes single quotes.</p> <p>Use either <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_ListOperations.html">ListOperations</a> or <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a> to determine whether the operation succeeded. <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a> provides additional information, for example, <code>Domain Transfer from Aws Account 111122223333 has been cancelled</code>. </p>',
          operationId: 'AcceptDomainTransferFromAnotherAwsAccount',
        },
      },
    )
