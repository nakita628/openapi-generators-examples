import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        ClusterSubnetGroupName: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: "'DeleteClusterSubnetGroup'",
        Version: "'2012-12-01'",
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
    validator('query', type({ Action: "'DeleteClusterSubnetGroup'", Version: "'2012-12-01'" })),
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
