import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        CacheSubnetGroupName: z.string(),
        CacheSubnetGroupDescription: z.string(),
        SubnetIds: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        ),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('CreateCacheSubnetGroup'),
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
      z.object({ Action: z.literal('CreateCacheSubnetGroup'), Version: z.literal('2015-02-02') }),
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
