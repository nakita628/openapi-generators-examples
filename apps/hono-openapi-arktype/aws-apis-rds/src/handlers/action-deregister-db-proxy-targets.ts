import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
        Action: "'DeregisterDBProxyTargets'",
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
    validator('query', type({ Action: "'DeregisterDBProxyTargets'", Version: "'2014-10-31'" })),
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
