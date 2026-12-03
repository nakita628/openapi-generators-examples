import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidDBClusterStateFaultSchema,
  DBClusterEndpointSchema,
  InvalidDBClusterEndpointStateFaultSchema,
  DBClusterEndpointNotFoundFaultSchema,
} from '../components'

export const actionDeleteDbClusterEndpointHandler = new Hono()
  .get(
    '/#Action=DeleteDBClusterEndpoint',
    describeRoute({
      operationId: 'GET_DeleteDBClusterEndpoint',
      description:
        '<p>Deletes a custom endpoint and removes it from an Amazon Aurora DB cluster.</p> <note> <p>This action only applies to Aurora DB clusters.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DBClusterEndpointSchema) } },
        },
        '480': {
          description: 'InvalidDBClusterEndpointStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBClusterEndpointStateFaultSchema) } },
        },
        '481': {
          description: 'DBClusterEndpointNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBClusterEndpointNotFoundFaultSchema) } },
        },
        '482': {
          description: 'InvalidDBClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBClusterStateFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        DBClusterEndpointIdentifier: 'string',
        Action: "'DeleteDBClusterEndpoint'",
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
    '/#Action=DeleteDBClusterEndpoint',
    describeRoute({
      operationId: 'POST_DeleteDBClusterEndpoint',
      description:
        '<p>Deletes a custom endpoint and removes it from an Amazon Aurora DB cluster.</p> <note> <p>This action only applies to Aurora DB clusters.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DBClusterEndpointSchema) } },
        },
        '480': {
          description: 'InvalidDBClusterEndpointStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBClusterEndpointStateFaultSchema) } },
        },
        '481': {
          description: 'DBClusterEndpointNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBClusterEndpointNotFoundFaultSchema) } },
        },
        '482': {
          description: 'InvalidDBClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBClusterStateFaultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'DeleteDBClusterEndpoint'", Version: "'2014-10-31'" })),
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
