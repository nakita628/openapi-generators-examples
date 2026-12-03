import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        DBProxyEndpointName: type('string')
          .and(/[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
        Action: "'DeleteDBProxyEndpoint'",
        Version: "'2014-10-31'",
      }),
    ),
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
      }),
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
    validator('query', type({ Action: "'DeleteDBProxyEndpoint'", Version: "'2014-10-31'" })),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
