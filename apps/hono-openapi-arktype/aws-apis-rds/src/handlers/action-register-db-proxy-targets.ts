import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        DBProxyName: 'string',
        'TargetGroupName?': 'string',
        'DBInstanceIdentifiers?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(StringSchema).array(),
        ),
        'DBClusterIdentifiers?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(StringSchema).array(),
        ),
        Action: "'RegisterDBProxyTargets'",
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
    validator('query', type({ Action: "'RegisterDBProxyTargets'", Version: "'2014-10-31'" })),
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
