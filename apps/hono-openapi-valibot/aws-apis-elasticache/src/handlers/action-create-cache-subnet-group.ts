import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  TagSchema,
  TagQuotaPerResourceExceededSchema,
  StringSchema,
  CreateCacheSubnetGroupResultSchema,
  CacheSubnetGroupAlreadyExistsFaultSchema,
  CacheSubnetGroupQuotaExceededFaultSchema,
  CacheSubnetQuotaExceededFaultSchema,
  InvalidSubnetSchema,
  SubnetNotAllowedFaultSchema,
} from '../components'

export const actionCreateCacheSubnetGroupHandler = new Hono()
  .get(
    '/#Action=CreateCacheSubnetGroup',
    describeRoute({
      operationId: 'GET_CreateCacheSubnetGroup',
      description:
        '<p>Creates a new cache subnet group.</p> <p>Use this parameter only when you are creating a cluster in an Amazon Virtual Private Cloud (Amazon VPC).</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateCacheSubnetGroupResultSchema) } },
        },
        '480': {
          description: 'CacheSubnetGroupAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(CacheSubnetGroupAlreadyExistsFaultSchema) } },
        },
        '481': {
          description: 'CacheSubnetGroupQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(CacheSubnetGroupQuotaExceededFaultSchema) } },
        },
        '482': {
          description: 'CacheSubnetQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(CacheSubnetQuotaExceededFaultSchema) } },
        },
        '483': {
          description: 'TagQuotaPerResourceExceeded',
          content: { 'text/xml': { schema: resolver(TagQuotaPerResourceExceededSchema) } },
        },
        '484': {
          description: 'InvalidSubnet',
          content: { 'text/xml': { schema: resolver(InvalidSubnetSchema) } },
        },
        '485': {
          description: 'SubnetNotAllowedFault',
          content: { 'text/xml': { schema: resolver(SubnetNotAllowedFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        CacheSubnetGroupName: v.string(),
        CacheSubnetGroupDescription: v.string(),
        SubnetIds: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([StringSchema, v.any()])),
        ),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([TagSchema, v.any()])),
          ),
        ),
        Action: v.literal('CreateCacheSubnetGroup'),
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
    '/#Action=CreateCacheSubnetGroup',
    describeRoute({
      operationId: 'POST_CreateCacheSubnetGroup',
      description:
        '<p>Creates a new cache subnet group.</p> <p>Use this parameter only when you are creating a cluster in an Amazon Virtual Private Cloud (Amazon VPC).</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateCacheSubnetGroupResultSchema) } },
        },
        '480': {
          description: 'CacheSubnetGroupAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(CacheSubnetGroupAlreadyExistsFaultSchema) } },
        },
        '481': {
          description: 'CacheSubnetGroupQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(CacheSubnetGroupQuotaExceededFaultSchema) } },
        },
        '482': {
          description: 'CacheSubnetQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(CacheSubnetQuotaExceededFaultSchema) } },
        },
        '483': {
          description: 'TagQuotaPerResourceExceeded',
          content: { 'text/xml': { schema: resolver(TagQuotaPerResourceExceededSchema) } },
        },
        '484': {
          description: 'InvalidSubnet',
          content: { 'text/xml': { schema: resolver(InvalidSubnetSchema) } },
        },
        '485': {
          description: 'SubnetNotAllowedFault',
          content: { 'text/xml': { schema: resolver(SubnetNotAllowedFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('CreateCacheSubnetGroup'), Version: v.literal('2015-02-02') }),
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
