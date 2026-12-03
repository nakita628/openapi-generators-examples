import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CacheSubnetGroupNotFoundFaultSchema,
  StringSchema,
  CacheSubnetQuotaExceededFaultSchema,
  InvalidSubnetSchema,
  SubnetNotAllowedFaultSchema,
  ModifyCacheSubnetGroupResultSchema,
  SubnetInUseSchema,
} from '../components'

export const actionModifyCacheSubnetGroupHandler = new Hono()
  .get(
    '/#Action=ModifyCacheSubnetGroup',
    describeRoute({
      operationId: 'GET_ModifyCacheSubnetGroup',
      description: 'Modifies an existing cache subnet group.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyCacheSubnetGroupResultSchema) } },
        },
        '480': {
          description: 'CacheSubnetGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(CacheSubnetGroupNotFoundFaultSchema) } },
        },
        '481': {
          description: 'CacheSubnetQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(CacheSubnetQuotaExceededFaultSchema) } },
        },
        '482': {
          description: 'SubnetInUse',
          content: { 'text/xml': { schema: resolver(SubnetInUseSchema) } },
        },
        '483': {
          description: 'InvalidSubnet',
          content: { 'text/xml': { schema: resolver(InvalidSubnetSchema) } },
        },
        '484': {
          description: 'SubnetNotAllowedFault',
          content: { 'text/xml': { schema: resolver(SubnetNotAllowedFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        CacheSubnetGroupName: v.string(),
        CacheSubnetGroupDescription: v.optional(v.string()),
        SubnetIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([StringSchema, v.any()])),
          ),
        ),
        Action: v.literal('ModifyCacheSubnetGroup'),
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
    '/#Action=ModifyCacheSubnetGroup',
    describeRoute({
      operationId: 'POST_ModifyCacheSubnetGroup',
      description: 'Modifies an existing cache subnet group.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyCacheSubnetGroupResultSchema) } },
        },
        '480': {
          description: 'CacheSubnetGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(CacheSubnetGroupNotFoundFaultSchema) } },
        },
        '481': {
          description: 'CacheSubnetQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(CacheSubnetQuotaExceededFaultSchema) } },
        },
        '482': {
          description: 'SubnetInUse',
          content: { 'text/xml': { schema: resolver(SubnetInUseSchema) } },
        },
        '483': {
          description: 'InvalidSubnet',
          content: { 'text/xml': { schema: resolver(InvalidSubnetSchema) } },
        },
        '484': {
          description: 'SubnetNotAllowedFault',
          content: { 'text/xml': { schema: resolver(SubnetNotAllowedFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('ModifyCacheSubnetGroup'), Version: v.literal('2015-02-02') }),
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
