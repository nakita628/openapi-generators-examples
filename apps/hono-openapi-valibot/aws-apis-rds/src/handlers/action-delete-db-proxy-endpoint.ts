import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  DeleteDBProxyEndpointResponseSchema,
  DBProxyEndpointNotFoundFaultSchema,
  InvalidDBProxyEndpointStateFaultSchema,
} from '../components'

export const actionDeleteDbProxyEndpointHandler = new Hono()
  .get(
    '/#Action=DeleteDBProxyEndpoint',
    describeRoute({
      operationId: 'GET_DeleteDBProxyEndpoint',
      description:
        "Deletes a <code>DBProxyEndpoint</code>. Doing so removes the ability to access the DB proxy using the endpoint that you defined. The endpoint that you delete might have provided capabilities such as read/write or read-only operations, or using a different VPC than the DB proxy's default VPC.",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteDBProxyEndpointResponseSchema) } },
        },
        '480': {
          description: 'DBProxyEndpointNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBProxyEndpointNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidDBProxyEndpointStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBProxyEndpointStateFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        DBProxyEndpointName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*/),
          v.minCodePoints(1),
          v.maxCodePoints(63),
        ),
        Action: v.literal('DeleteDBProxyEndpoint'),
        Version: v.literal('2014-10-31'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=DeleteDBProxyEndpoint',
    describeRoute({
      operationId: 'POST_DeleteDBProxyEndpoint',
      description:
        "Deletes a <code>DBProxyEndpoint</code>. Doing so removes the ability to access the DB proxy using the endpoint that you defined. The endpoint that you delete might have provided capabilities such as read/write or read-only operations, or using a different VPC than the DB proxy's default VPC.",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteDBProxyEndpointResponseSchema) } },
        },
        '480': {
          description: 'DBProxyEndpointNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBProxyEndpointNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidDBProxyEndpointStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBProxyEndpointStateFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('DeleteDBProxyEndpoint'), Version: v.literal('2014-10-31') }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
