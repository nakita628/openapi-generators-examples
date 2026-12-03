import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServiceErrorExceptionSchema,
  ThrottlingExceptionSchema,
  DisabledApiExceptionSchema,
  ResolveCustomerResultSchema,
  ResolveCustomerRequestSchema,
  InvalidTokenExceptionSchema,
  ExpiredTokenExceptionSchema,
} from '../components'

export const xAmzTargetAwsmpMeteringServiceResolveCustomerHandler = new Hono().post(
  '/#X-Amz-Target=AWSMPMeteringService.ResolveCustomer',
  describeRoute({
    operationId: 'ResolveCustomer',
    description:
      '<p> <code>ResolveCustomer</code> is called by a SaaS application during the registration process. When a buyer visits your website during the registration process, the buyer submits a registration token through their browser. The registration token is resolved through this API to obtain a <code>CustomerIdentifier</code> along with the <code>CustomerAWSAccountId</code> and <code>ProductCode</code>.</p> <note> <p>The API needs to called from the seller account id used to publish the SaaS application to successfully resolve the token.</p> <p>For an example of using <code>ResolveCustomer</code>, see <a href="https://docs.aws.amazon.com/marketplace/latest/userguide/saas-code-examples.html#saas-resolvecustomer-example"> ResolveCustomer code example</a> in the <i>AWS Marketplace Seller Guide</i>.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ResolveCustomerResultSchema) } },
      },
      '480': {
        description: 'InvalidTokenException',
        content: { 'application/json': { schema: resolver(InvalidTokenExceptionSchema) } },
      },
      '481': {
        description: 'ExpiredTokenException',
        content: { 'application/json': { schema: resolver(ExpiredTokenExceptionSchema) } },
      },
      '482': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '483': {
        description: 'InternalServiceErrorException',
        content: { 'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) } },
      },
      '484': {
        description: 'DisabledApiException',
        content: { 'application/json': { schema: resolver(DisabledApiExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSMPMeteringService.ResolveCustomer'),
    }),
  ),
  validator('json', ResolveCustomerRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
