import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CacheSecurityGroupNotFoundFaultSchema,
  AuthorizeCacheSecurityGroupIngressResultSchema,
  InvalidCacheSecurityGroupStateFaultSchema,
  AuthorizationAlreadyExistsFaultSchema,
  InvalidParameterValueExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
} from '../components'

export const actionAuthorizeCacheSecurityGroupIngressHandler = new Hono()
  .get(
    '/#Action=AuthorizeCacheSecurityGroupIngress',
    describeRoute({
      operationId: 'GET_AuthorizeCacheSecurityGroupIngress',
      description:
        '<p>Allows network ingress to a cache security group. Applications using ElastiCache must be running on Amazon EC2, and Amazon EC2 security groups are used as the authorization mechanism.</p> <note> <p>You cannot authorize ingress from an Amazon EC2 security group in one region to an ElastiCache cluster in another region.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(AuthorizeCacheSecurityGroupIngressResultSchema) },
          },
        },
        '480': {
          description: 'CacheSecurityGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(CacheSecurityGroupNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidCacheSecurityGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidCacheSecurityGroupStateFaultSchema) } },
        },
        '482': {
          description: 'AuthorizationAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(AuthorizationAlreadyExistsFaultSchema) } },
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
      z.object({
        CacheSecurityGroupName: z.string(),
        EC2SecurityGroupName: z.string(),
        EC2SecurityGroupOwnerId: z.string(),
        Action: z.literal('AuthorizeCacheSecurityGroupIngress'),
        Version: z.literal('2015-02-02'),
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
    '/#Action=AuthorizeCacheSecurityGroupIngress',
    describeRoute({
      operationId: 'POST_AuthorizeCacheSecurityGroupIngress',
      description:
        '<p>Allows network ingress to a cache security group. Applications using ElastiCache must be running on Amazon EC2, and Amazon EC2 security groups are used as the authorization mechanism.</p> <note> <p>You cannot authorize ingress from an Amazon EC2 security group in one region to an ElastiCache cluster in another region.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(AuthorizeCacheSecurityGroupIngressResultSchema) },
          },
        },
        '480': {
          description: 'CacheSecurityGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(CacheSecurityGroupNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidCacheSecurityGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidCacheSecurityGroupStateFaultSchema) } },
        },
        '482': {
          description: 'AuthorizationAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(AuthorizationAlreadyExistsFaultSchema) } },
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
      z.object({
        Action: z.literal('AuthorizeCacheSecurityGroupIngress'),
        Version: z.literal('2015-02-02'),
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
