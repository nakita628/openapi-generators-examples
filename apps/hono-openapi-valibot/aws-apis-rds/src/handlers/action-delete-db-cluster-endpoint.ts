import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        DBClusterEndpointIdentifier: v.string(),
        Action: v.literal('DeleteDBClusterEndpoint'),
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
    validator(
      'query',
      v.object({ Action: v.literal('DeleteDBClusterEndpoint'), Version: v.literal('2014-10-31') }),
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
