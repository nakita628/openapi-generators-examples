import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DirectConnectServerExceptionSchema,
  DirectConnectClientExceptionSchema,
  DuplicateTagKeysExceptionSchema,
  TooManyTagsExceptionSchema,
  VirtualInterfaceSchema,
  CreatePublicVirtualInterfaceRequestSchema,
} from '../components'

export const xAmzTargetOvertureServiceCreatePublicVirtualInterfaceHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.CreatePublicVirtualInterface',
  describeRoute({
    operationId: 'CreatePublicVirtualInterface',
    description:
      '<p>Creates a public virtual interface. A virtual interface is the VLAN that transports Direct Connect traffic. A public virtual interface supports sending traffic to public services of Amazon Web Services such as Amazon S3.</p> <p>When creating an IPv6 public virtual interface (<code>addressFamily</code> is <code>ipv6</code>), leave the <code>customer</code> and <code>amazon</code> address fields blank to use auto-assigned IPv6 space. Custom IPv6 addresses are not supported.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(VirtualInterfaceSchema) } },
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
      'x-amz-target': z.literal('OvertureService.CreatePublicVirtualInterface'),
    }),
  ),
  validator('json', CreatePublicVirtualInterfaceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
