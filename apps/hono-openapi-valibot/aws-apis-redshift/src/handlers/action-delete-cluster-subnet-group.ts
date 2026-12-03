import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ClusterSubnetGroupNotFoundFaultSchema,
  InvalidClusterSubnetGroupStateFaultSchema,
  InvalidClusterSubnetStateFaultSchema,
} from '../components'

export const actionDeleteClusterSubnetGroupHandler = new Hono()
  .get(
    '/#Action=DeleteClusterSubnetGroup',
    describeRoute({
      operationId: 'GET_DeleteClusterSubnetGroup',
      description: 'Deletes the specified cluster subnet group.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidClusterSubnetGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidClusterSubnetGroupStateFaultSchema) } },
        },
        '481': {
          description: 'InvalidClusterSubnetStateFault',
          content: { 'text/xml': { schema: resolver(InvalidClusterSubnetStateFaultSchema) } },
        },
        '482': {
          description: 'ClusterSubnetGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterSubnetGroupNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        ClusterSubnetGroupName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        Action: v.literal('DeleteClusterSubnetGroup'),
        Version: v.literal('2012-12-01'),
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
    '/#Action=DeleteClusterSubnetGroup',
    describeRoute({
      operationId: 'POST_DeleteClusterSubnetGroup',
      description: 'Deletes the specified cluster subnet group.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidClusterSubnetGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidClusterSubnetGroupStateFaultSchema) } },
        },
        '481': {
          description: 'InvalidClusterSubnetStateFault',
          content: { 'text/xml': { schema: resolver(InvalidClusterSubnetStateFaultSchema) } },
        },
        '482': {
          description: 'ClusterSubnetGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterSubnetGroupNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('DeleteClusterSubnetGroup'), Version: v.literal('2012-12-01') }),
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
