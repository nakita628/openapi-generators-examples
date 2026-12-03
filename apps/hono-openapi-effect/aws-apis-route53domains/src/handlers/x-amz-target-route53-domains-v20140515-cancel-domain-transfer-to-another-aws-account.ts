import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidInputSchema,
  OperationLimitExceededSchema,
  UnsupportedTLDSchema,
  CancelDomainTransferToAnotherAwsAccountResponseSchema,
  CancelDomainTransferToAnotherAwsAccountRequestSchema,
} from '../components'

export const xAmzTargetRoute53DomainsV20140515CancelDomainTransferToAnotherAwsAccountHandler =
  new Hono().post(
    '/#X-Amz-Target=Route53Domains_v20140515.CancelDomainTransferToAnotherAwsAccount',
    describeRoute({
      operationId: 'CancelDomainTransferToAnotherAwsAccount',
      description:
        '<p>Cancels the transfer of a domain from the current Amazon Web Services account to another Amazon Web Services account. You initiate a transfer betweenAmazon Web Services accounts using <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_TransferDomainToAnotherAwsAccount.html">TransferDomainToAnotherAwsAccount</a>. </p> <important> <p>You must cancel the transfer before the other Amazon Web Services account accepts the transfer using <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_AcceptDomainTransferFromAnotherAwsAccount.html">AcceptDomainTransferFromAnotherAwsAccount</a>.</p> </important> <p>Use either <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_ListOperations.html">ListOperations</a> or <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a> to determine whether the operation succeeded. <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a> provides additional information, for example, <code>Domain Transfer from Aws Account 111122223333 has been cancelled</code>. </p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CancelDomainTransferToAnotherAwsAccountResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'InvalidInput',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(InvalidInputSchema)) },
          },
        },
        '481': {
          description: 'OperationLimitExceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OperationLimitExceededSchema)),
            },
          },
        },
        '482': {
          description: 'UnsupportedTLD',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnsupportedTLDSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          'x-amz-target': Schema.Literal(
            'Route53Domains_v20140515.CancelDomainTransferToAnotherAwsAccount',
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(CancelDomainTransferToAnotherAwsAccountRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
