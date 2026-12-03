import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  AccessDeniedExceptionSchema,
  ByoipCidrNotFoundExceptionSchema,
  IncorrectCidrStateExceptionSchema,
  WithdrawByoipCidrResponseSchema,
  WithdrawByoipCidrRequestSchema,
} from '../components'

export const xAmzTargetGlobalAcceleratorV20180706WithdrawByoipCidrHandler = new Hono().post(
  '/#X-Amz-Target=GlobalAccelerator_V20180706.WithdrawByoipCidr',
  describeRoute({
    operationId: 'WithdrawByoipCidr',
    description:
      '<p>Stops advertising an address range that is provisioned as an address pool. You can perform this operation at most once every 10 seconds, even if you specify different address ranges each time.</p> <p>It can take a few minutes before traffic to the specified addresses stops routing to Amazon Web Services because of propagation delays.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/using-byoip.html">Bring your own IP addresses (BYOIP)</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(WithdrawByoipCidrResponseSchema) } },
      },
      '480': {
        description: 'InternalServiceErrorException',
        content: { 'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) } },
      },
      '481': {
        description: 'InvalidArgumentException',
        content: { 'application/json': { schema: resolver(InvalidArgumentExceptionSchema) } },
      },
      '482': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '483': {
        description: 'ByoipCidrNotFoundException',
        content: { 'application/json': { schema: resolver(ByoipCidrNotFoundExceptionSchema) } },
      },
      '484': {
        description: 'IncorrectCidrStateException',
        content: { 'application/json': { schema: resolver(IncorrectCidrStateExceptionSchema) } },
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
      'x-amz-target': z.literal('GlobalAccelerator_V20180706.WithdrawByoipCidr'),
    }),
  ),
  validator('json', WithdrawByoipCidrRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
