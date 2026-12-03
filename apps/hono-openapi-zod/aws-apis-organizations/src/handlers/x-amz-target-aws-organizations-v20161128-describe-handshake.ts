import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AccessDeniedExceptionSchema,
  HandshakeNotFoundExceptionSchema,
  InvalidInputExceptionSchema,
  ConcurrentModificationExceptionSchema,
  ServiceExceptionSchema,
  TooManyRequestsExceptionSchema,
  DescribeHandshakeResponseSchema,
  DescribeHandshakeRequestSchema,
} from '../components'

export const xAmzTargetAwsOrganizationsV20161128DescribeHandshakeHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.DescribeHandshake',
  describeRoute({
    operationId: 'DescribeHandshake',
    description:
      "<p>Retrieves information about a previously requested handshake. The handshake ID comes from the response to the original <a>InviteAccountToOrganization</a> operation that generated the handshake.</p> <p>You can access handshakes that are <code>ACCEPTED</code>, <code>DECLINED</code>, or <code>CANCELED</code> for only 30 days after they change to that state. They're then deleted and no longer accessible.</p> <p>This operation can be called from any account in the organization.</p>",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeHandshakeResponseSchema) } },
      },
      '480': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '481': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
      },
      '482': {
        description: 'HandshakeNotFoundException',
        content: { 'application/json': { schema: resolver(HandshakeNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '484': {
        description: 'ServiceException',
        content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
      },
      '485': {
        description: 'TooManyRequestsException',
        content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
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
      'x-amz-target': z.literal('AWSOrganizationsV20161128.DescribeHandshake'),
    }),
  ),
  validator('json', DescribeHandshakeRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
