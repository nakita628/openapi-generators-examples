import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  TagSchema,
  TagQuotaPerResourceExceededSchema,
  InvalidParameterValueExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  CreateCacheSecurityGroupResultSchema,
  CacheSecurityGroupAlreadyExistsFaultSchema,
  CacheSecurityGroupQuotaExceededFaultSchema,
} from '../components'

export const actionCreateCacheSecurityGroupHandler = new Hono()
  .get(
    '/#Action=CreateCacheSecurityGroup',
    describeRoute({
      operationId: 'GET_CreateCacheSecurityGroup',
      description:
        '<p>Creates a new cache security group. Use a cache security group to control access to one or more clusters.</p> <p>Cache security groups are only used when you are creating a cluster outside of an Amazon Virtual Private Cloud (Amazon VPC). If you are creating a cluster inside of a VPC, use a cache subnet group instead. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/APIReference/API_CreateCacheSubnetGroup.html">CreateCacheSubnetGroup</a>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateCacheSecurityGroupResultSchema) } },
        },
        '480': {
          description: 'CacheSecurityGroupAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(CacheSecurityGroupAlreadyExistsFaultSchema) } },
        },
        '481': {
          description: 'CacheSecurityGroupQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(CacheSecurityGroupQuotaExceededFaultSchema) } },
        },
        '482': {
          description: 'TagQuotaPerResourceExceeded',
          content: { 'text/xml': { schema: resolver(TagQuotaPerResourceExceededSchema) } },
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
        Description: v.string(),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([TagSchema, v.any()])),
          ),
        ),
        Action: v.literal('CreateCacheSecurityGroup'),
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
    '/#Action=CreateCacheSecurityGroup',
    describeRoute({
      operationId: 'POST_CreateCacheSecurityGroup',
      description:
        '<p>Creates a new cache security group. Use a cache security group to control access to one or more clusters.</p> <p>Cache security groups are only used when you are creating a cluster outside of an Amazon Virtual Private Cloud (Amazon VPC). If you are creating a cluster inside of a VPC, use a cache subnet group instead. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/APIReference/API_CreateCacheSubnetGroup.html">CreateCacheSubnetGroup</a>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateCacheSecurityGroupResultSchema) } },
        },
        '480': {
          description: 'CacheSecurityGroupAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(CacheSecurityGroupAlreadyExistsFaultSchema) } },
        },
        '481': {
          description: 'CacheSecurityGroupQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(CacheSecurityGroupQuotaExceededFaultSchema) } },
        },
        '482': {
          description: 'TagQuotaPerResourceExceeded',
          content: { 'text/xml': { schema: resolver(TagQuotaPerResourceExceededSchema) } },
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
      v.object({ Action: v.literal('CreateCacheSecurityGroup'), Version: v.literal('2015-02-02') }),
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
