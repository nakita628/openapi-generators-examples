import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ClusterNotFoundFaultSchema,
  InvalidClusterStateFaultSchema,
  InsufficientClusterCapacityFaultSchema,
  ResumeClusterResultSchema,
} from '../components'

export const actionResumeClusterHandler = new Hono()
  .get(
    '/#Action=ResumeCluster',
    describeRoute({
      operationId: 'GET_ResumeCluster',
      description: 'Resumes a paused cluster.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ResumeClusterResultSchema) } },
        },
        '480': {
          description: 'ClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidClusterStateFaultSchema) } },
        },
        '482': {
          description: 'InsufficientClusterCapacityFault',
          content: { 'text/xml': { schema: resolver(InsufficientClusterCapacityFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        ClusterIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        Action: v.literal('ResumeCluster'),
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
    '/#Action=ResumeCluster',
    describeRoute({
      operationId: 'POST_ResumeCluster',
      description: 'Resumes a paused cluster.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ResumeClusterResultSchema) } },
        },
        '480': {
          description: 'ClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidClusterStateFaultSchema) } },
        },
        '482': {
          description: 'InsufficientClusterCapacityFault',
          content: { 'text/xml': { schema: resolver(InsufficientClusterCapacityFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('ResumeCluster'), Version: v.literal('2012-12-01') }),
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
