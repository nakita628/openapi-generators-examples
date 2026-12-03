import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CacheSecurityGroupNotFoundFaultSchema,
  InvalidCacheSecurityGroupStateFaultSchema,
  InvalidParameterValueExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  RevokeCacheSecurityGroupIngressResultSchema,
  AuthorizationNotFoundFaultSchema,
} from '../components'

export const actionRevokeCacheSecurityGroupIngressHandler = new Hono()
  .get(
    '/#Action=RevokeCacheSecurityGroupIngress',
    describeRoute({
      operationId: 'GET_RevokeCacheSecurityGroupIngress',
      description:
        'Revokes ingress from a cache security group. Use this operation to disallow access from an Amazon EC2 security group that had been previously authorized.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(RevokeCacheSecurityGroupIngressResultSchema) },
          },
        },
        '480': {
          description: 'CacheSecurityGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(CacheSecurityGroupNotFoundFaultSchema) } },
        },
        '481': {
          description: 'AuthorizationNotFoundFault',
          content: { 'text/xml': { schema: resolver(AuthorizationNotFoundFaultSchema) } },
        },
        '482': {
          description: 'InvalidCacheSecurityGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidCacheSecurityGroupStateFaultSchema) } },
        },
        '483': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
        '484': {
          description: 'InvalidParameterCombinationException',
          content: { 'text/xml': { schema: resolver(InvalidParameterCombinationExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        CacheSecurityGroupName: v.string(),
        EC2SecurityGroupName: v.string(),
        EC2SecurityGroupOwnerId: v.string(),
        Action: v.literal('RevokeCacheSecurityGroupIngress'),
        Version: v.literal('2015-02-02'),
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
    '/#Action=RevokeCacheSecurityGroupIngress',
    describeRoute({
      operationId: 'POST_RevokeCacheSecurityGroupIngress',
      description:
        'Revokes ingress from a cache security group. Use this operation to disallow access from an Amazon EC2 security group that had been previously authorized.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(RevokeCacheSecurityGroupIngressResultSchema) },
          },
        },
        '480': {
          description: 'CacheSecurityGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(CacheSecurityGroupNotFoundFaultSchema) } },
        },
        '481': {
          description: 'AuthorizationNotFoundFault',
          content: { 'text/xml': { schema: resolver(AuthorizationNotFoundFaultSchema) } },
        },
        '482': {
          description: 'InvalidCacheSecurityGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidCacheSecurityGroupStateFaultSchema) } },
        },
        '483': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
        '484': {
          description: 'InvalidParameterCombinationException',
          content: { 'text/xml': { schema: resolver(InvalidParameterCombinationExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        Action: v.literal('RevokeCacheSecurityGroupIngress'),
        Version: v.literal('2015-02-02'),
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
