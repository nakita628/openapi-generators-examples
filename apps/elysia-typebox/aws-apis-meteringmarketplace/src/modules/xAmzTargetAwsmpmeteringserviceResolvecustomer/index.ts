import { Elysia } from 'elysia'
import {
  CustomerAWSAccountIdSchema,
  CustomerIdentifierSchema,
  DisabledApiExceptionSchema,
  ExpiredTokenExceptionSchema,
  InternalServiceErrorExceptionSchema,
  InvalidTokenExceptionSchema,
  NonEmptyStringSchema,
  ProductCodeSchema,
  ResolveCustomerRequestSchema,
  ResolveCustomerResultSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsmpmeteringserviceResolvecustomerModel } from './model'

export const xAmzTargetAwsmpmeteringserviceResolvecustomer = new Elysia()
  .model({
    CustomerAWSAccountId: CustomerAWSAccountIdSchema,
    CustomerIdentifier: CustomerIdentifierSchema,
    DisabledApiException: DisabledApiExceptionSchema,
    ExpiredTokenException: ExpiredTokenExceptionSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidTokenException: InvalidTokenExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    ProductCode: ProductCodeSchema,
    ResolveCustomerRequest: ResolveCustomerRequestSchema,
    ResolveCustomerResult: ResolveCustomerResultSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSMPMeteringService.ResolveCustomer', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsmpmeteringserviceResolvecustomerModel.ResolveCustomerHeaders,
    body: 'ResolveCustomerRequest',
    response: {
      200: 'ResolveCustomerResult',
      480: 'InvalidTokenException',
      481: 'ExpiredTokenException',
      482: 'ThrottlingException',
      483: 'InternalServiceErrorException',
      484: 'DisabledApiException',
    },
    detail: {
      tags: [],
      description:
        '<p> <code>ResolveCustomer</code> is called by a SaaS application during the registration process. When a buyer visits your website during the registration process, the buyer submits a registration token through their browser. The registration token is resolved through this API to obtain a <code>CustomerIdentifier</code> along with the <code>CustomerAWSAccountId</code> and <code>ProductCode</code>.</p> <note> <p>The API needs to called from the seller account id used to publish the SaaS application to successfully resolve the token.</p> <p>For an example of using <code>ResolveCustomer</code>, see <a href="https://docs.aws.amazon.com/marketplace/latest/userguide/saas-code-examples.html#saas-resolvecustomer-example"> ResolveCustomer code example</a> in the <i>AWS Marketplace Seller Guide</i>.</p> </note>',
      operationId: 'ResolveCustomer',
    },
  })
