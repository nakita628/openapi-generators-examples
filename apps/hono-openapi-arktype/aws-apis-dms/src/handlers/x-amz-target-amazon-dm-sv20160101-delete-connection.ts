import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundFaultSchema,
  InvalidResourceStateFaultSchema,
  AccessDeniedFaultSchema,
  DeleteConnectionResponseSchema,
  DeleteConnectionMessageSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101DeleteConnectionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DeleteConnection',
  describeRoute({
    operationId: 'DeleteConnection',
    description: 'Deletes the connection between a replication instance and an endpoint.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteConnectionResponseSchema) } },
      },
      '480': {
        description: 'AccessDeniedFault',
        content: { 'application/json': { schema: resolver(AccessDeniedFaultSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundFault',
        content: { 'application/json': { schema: resolver(ResourceNotFoundFaultSchema) } },
      },
      '482': {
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
      'x-amz-target': "'AmazonDMSv20160101.DeleteConnection'",
    }),
  ),
  validator('json', DeleteConnectionMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
