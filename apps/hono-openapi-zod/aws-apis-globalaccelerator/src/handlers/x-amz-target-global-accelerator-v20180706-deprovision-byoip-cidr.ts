import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  AccessDeniedExceptionSchema,
  ByoipCidrNotFoundExceptionSchema,
  IncorrectCidrStateExceptionSchema,
  DeprovisionByoipCidrResponseSchema,
  DeprovisionByoipCidrRequestSchema,
} from '../components'

export const xAmzTargetGlobalAcceleratorV20180706DeprovisionByoipCidrHandler = new Hono().post(
  '/#X-Amz-Target=GlobalAccelerator_V20180706.DeprovisionByoipCidr',
  describeRoute({
    operationId: 'DeprovisionByoipCidr',
    description:
      '<p>Releases the specified address range that you provisioned to use with your Amazon Web Services resources through bring your own IP addresses (BYOIP) and deletes the corresponding address pool. </p> <p>Before you can release an address range, you must stop advertising it by using <a href="https://docs.aws.amazon.com/global-accelerator/latest/api/WithdrawByoipCidr.html">WithdrawByoipCidr</a> and you must not have any accelerators that are using static IP addresses allocated from its address range. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/using-byoip.html">Bring your own IP addresses (BYOIP)</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeprovisionByoipCidrResponseSchema) } },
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
      'x-amz-target': z.literal('GlobalAccelerator_V20180706.DeprovisionByoipCidr'),
    }),
  ),
  validator('json', DeprovisionByoipCidrRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
