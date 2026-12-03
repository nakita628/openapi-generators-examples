import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DBClusterNotFoundFaultSchema,
  InvalidDBClusterStateFaultSchema,
  DBInstanceNotFoundFaultSchema,
  InvalidDBInstanceStateFaultSchema,
  DBProxyNotFoundFaultSchema,
  DBProxyTargetGroupNotFoundFaultSchema,
  StringSchema,
  InvalidDBProxyStateFaultSchema,
  RegisterDBProxyTargetsResponseSchema,
  DBProxyTargetAlreadyRegisteredFaultSchema,
  InsufficientAvailableIPsInSubnetFaultSchema,
} from '../components'

export const actionRegisterDbProxyTargetsHandler = new Hono()
  .get(
    '/#Action=RegisterDBProxyTargets',
    describeRoute({
      operationId: 'GET_RegisterDBProxyTargets',
      description:
        'Associate one or more <code>DBProxyTarget</code> data structures with a <code>DBProxyTargetGroup</code>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(RegisterDBProxyTargetsResponseSchema) } },
        },
        '480': {
          description: 'DBProxyNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBProxyNotFoundFaultSchema) } },
        },
        '481': {
          description: 'DBProxyTargetGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBProxyTargetGroupNotFoundFaultSchema) } },
        },
        '482': {
          description: 'DBClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBClusterNotFoundFaultSchema) } },
        },
        '483': {
          description: 'DBInstanceNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBInstanceNotFoundFaultSchema) } },
        },
        '484': {
          description: 'DBProxyTargetAlreadyRegisteredFault',
          content: { 'text/xml': { schema: resolver(DBProxyTargetAlreadyRegisteredFaultSchema) } },
        },
        '485': {
          description: 'InvalidDBInstanceStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBInstanceStateFaultSchema) } },
        },
        '486': {
          description: 'InvalidDBClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBClusterStateFaultSchema) } },
        },
        '487': {
          description: 'InvalidDBProxyStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBProxyStateFaultSchema) } },
        },
        '488': {
          description: 'InsufficientAvailableIPsInSubnetFault',
          content: {
            'text/xml': { schema: resolver(InsufficientAvailableIPsInSubnetFaultSchema) },
          },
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
        Action: z.literal('RegisterDBProxyTargets'),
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
    '/#Action=RegisterDBProxyTargets',
    describeRoute({
      operationId: 'POST_RegisterDBProxyTargets',
      description:
        'Associate one or more <code>DBProxyTarget</code> data structures with a <code>DBProxyTargetGroup</code>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(RegisterDBProxyTargetsResponseSchema) } },
        },
        '480': {
          description: 'DBProxyNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBProxyNotFoundFaultSchema) } },
        },
        '481': {
          description: 'DBProxyTargetGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBProxyTargetGroupNotFoundFaultSchema) } },
        },
        '482': {
          description: 'DBClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBClusterNotFoundFaultSchema) } },
        },
        '483': {
          description: 'DBInstanceNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBInstanceNotFoundFaultSchema) } },
        },
        '484': {
          description: 'DBProxyTargetAlreadyRegisteredFault',
          content: { 'text/xml': { schema: resolver(DBProxyTargetAlreadyRegisteredFaultSchema) } },
        },
        '485': {
          description: 'InvalidDBInstanceStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBInstanceStateFaultSchema) } },
        },
        '486': {
          description: 'InvalidDBClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBClusterStateFaultSchema) } },
        },
        '487': {
          description: 'InvalidDBProxyStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBProxyStateFaultSchema) } },
        },
        '488': {
          description: 'InsufficientAvailableIPsInSubnetFault',
          content: {
            'text/xml': { schema: resolver(InsufficientAvailableIPsInSubnetFaultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('RegisterDBProxyTargets'), Version: z.literal('2014-10-31') }),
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
