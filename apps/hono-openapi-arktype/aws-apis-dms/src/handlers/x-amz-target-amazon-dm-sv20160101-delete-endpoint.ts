import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundFaultSchema,
  InvalidResourceStateFaultSchema,
  DeleteEndpointResponseSchema,
  DeleteEndpointMessageSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101DeleteEndpointHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DeleteEndpoint',
  describeRoute({
    operationId: 'DeleteEndpoint',
    description:
      '<p>Deletes the specified endpoint.</p> <note> <p>All tasks associated with the endpoint must be deleted before you can delete the endpoint.</p> </note> <p/>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteEndpointResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundFault',
        content: { 'application/json': { schema: resolver(ResourceNotFoundFaultSchema) } },
      },
      '481': {
        description: 'InvalidResourceStateFault',
        content: { 'application/json': { schema: resolver(InvalidResourceStateFaultSchema) } },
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
      'x-amz-target': "'AmazonDMSv20160101.DeleteEndpoint'",
    }),
  ),
  validator('json', DeleteEndpointMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
