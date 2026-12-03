import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ServiceUnavailableExceptionSchema,
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  StartServerRequestSchema,
} from '../components'

export const xAmzTargetTransferServiceStartServerHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.StartServer',
  describeRoute({
    operationId: 'StartServer',
    description:
      '<p>Changes the state of a file transfer protocol-enabled server from <code>OFFLINE</code> to <code>ONLINE</code>. It has no impact on a server that is already <code>ONLINE</code>. An <code>ONLINE</code> server can accept and process file transfer jobs.</p> <p>The state of <code>STARTING</code> indicates that the server is in an intermediate state, either not fully able to respond, or not fully online. The values of <code>START_FAILED</code> can indicate an error condition.</p> <p>No response is returned from this call.</p>',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'ServiceUnavailableException',
        content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
      },
      '481': {
        description: 'InternalServiceError',
        content: { 'application/json': { schema: resolver(InternalServiceErrorSchema) } },
      },
      '482': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '483': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '484': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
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
      'x-amz-target': z.literal('TransferService.StartServer'),
    }),
  ),
  validator('json', StartServerRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
