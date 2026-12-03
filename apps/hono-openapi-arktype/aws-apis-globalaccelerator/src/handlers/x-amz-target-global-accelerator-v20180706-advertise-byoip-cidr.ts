import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  AccessDeniedExceptionSchema,
  AdvertiseByoipCidrResponseSchema,
  AdvertiseByoipCidrRequestSchema,
  ByoipCidrNotFoundExceptionSchema,
  IncorrectCidrStateExceptionSchema,
} from '../components'

export const xAmzTargetGlobalAcceleratorV20180706AdvertiseByoipCidrHandler = new Hono().post(
  '/#X-Amz-Target=GlobalAccelerator_V20180706.AdvertiseByoipCidr',
  describeRoute({
    operationId: 'AdvertiseByoipCidr',
    description:
      '<p>Advertises an IPv4 address range that is provisioned for use with your Amazon Web Services resources through bring your own IP addresses (BYOIP). It can take a few minutes before traffic to the specified addresses starts routing to Amazon Web Services because of propagation delays. </p> <p>To stop advertising the BYOIP address range, use <a href="https://docs.aws.amazon.com/global-accelerator/latest/api/WithdrawByoipCidr.html"> WithdrawByoipCidr</a>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/using-byoip.html">Bring your own IP addresses (BYOIP)</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(AdvertiseByoipCidrResponseSchema) } },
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GlobalAccelerator_V20180706.AdvertiseByoipCidr'",
    }),
  ),
  validator('json', AdvertiseByoipCidrRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
