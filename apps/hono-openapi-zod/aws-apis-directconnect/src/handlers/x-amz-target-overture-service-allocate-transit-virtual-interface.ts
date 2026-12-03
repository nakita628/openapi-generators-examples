import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DirectConnectServerExceptionSchema,
  DirectConnectClientExceptionSchema,
  DuplicateTagKeysExceptionSchema,
  TooManyTagsExceptionSchema,
  AllocateTransitVirtualInterfaceResultSchema,
  AllocateTransitVirtualInterfaceRequestSchema,
} from '../components'

export const xAmzTargetOvertureServiceAllocateTransitVirtualInterfaceHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.AllocateTransitVirtualInterface',
  describeRoute({
    operationId: 'AllocateTransitVirtualInterface',
    description:
      '<p>Provisions a transit virtual interface to be owned by the specified Amazon Web Services account. Use this type of interface to connect a transit gateway to your Direct Connect gateway.</p> <p>The owner of a connection provisions a transit virtual interface to be owned by the specified Amazon Web Services account.</p> <p>After you create a transit virtual interface, it must be confirmed by the owner using <a>ConfirmTransitVirtualInterface</a>. Until this step has been completed, the transit virtual interface is in the <code>requested</code> state and is not available to handle traffic.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(AllocateTransitVirtualInterfaceResultSchema) },
        },
      },
      '480': {
        description: 'DuplicateTagKeysException',
        content: { 'application/json': { schema: resolver(DuplicateTagKeysExceptionSchema) } },
      },
      '481': {
        description: 'TooManyTagsException',
        content: { 'application/json': { schema: resolver(TooManyTagsExceptionSchema) } },
      },
      '482': {
        description: 'DirectConnectServerException',
        content: { 'application/json': { schema: resolver(DirectConnectServerExceptionSchema) } },
      },
      '483': {
        description: 'DirectConnectClientException',
        content: { 'application/json': { schema: resolver(DirectConnectClientExceptionSchema) } },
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
      'x-amz-target': z.literal('OvertureService.AllocateTransitVirtualInterface'),
    }),
  ),
  validator('json', AllocateTransitVirtualInterfaceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
