import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DBProxyNotFoundFaultSchema,
  DBProxyTargetGroupNotFoundFaultSchema,
  StringSchema,
  InvalidDBProxyStateFaultSchema,
  DeregisterDBProxyTargetsResponseSchema,
  DBProxyTargetNotFoundFaultSchema,
} from '../components'

export const actionDeregisterDbProxyTargetsHandler = new Hono()
  .get(
    '/#Action=DeregisterDBProxyTargets',
    describeRoute({
      operationId: 'GET_DeregisterDBProxyTargets',
      description:
        'Remove the association between one or more <code>DBProxyTarget</code> data structures and a <code>DBProxyTargetGroup</code>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeregisterDBProxyTargetsResponseSchema) } },
        },
        '480': {
          description: 'DBProxyTargetNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBProxyTargetNotFoundFaultSchema) } },
        },
        '481': {
          description: 'DBProxyTargetGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBProxyTargetGroupNotFoundFaultSchema) } },
        },
        '482': {
          description: 'DBProxyNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBProxyNotFoundFaultSchema) } },
        },
        '483': {
          description: 'InvalidDBProxyStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBProxyStateFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        DBProxyName: z.string(),
        TargetGroupName: z.string().exactOptional(),
        DBInstanceIdentifiers: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema),
          )
          .exactOptional(),
        DBClusterIdentifiers: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema),
          )
          .exactOptional(),
        Action: z.literal('DeregisterDBProxyTargets'),
        Version: z.literal('2014-10-31'),
      }),
    ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=DeregisterDBProxyTargets',
    describeRoute({
      operationId: 'POST_DeregisterDBProxyTargets',
      description:
        'Remove the association between one or more <code>DBProxyTarget</code> data structures and a <code>DBProxyTargetGroup</code>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeregisterDBProxyTargetsResponseSchema) } },
        },
        '480': {
          description: 'DBProxyTargetNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBProxyTargetNotFoundFaultSchema) } },
        },
        '481': {
          description: 'DBProxyTargetGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBProxyTargetGroupNotFoundFaultSchema) } },
        },
        '482': {
          description: 'DBProxyNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBProxyNotFoundFaultSchema) } },
        },
        '483': {
          description: 'InvalidDBProxyStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBProxyStateFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('DeregisterDBProxyTargets'), Version: z.literal('2014-10-31') }),
    ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
