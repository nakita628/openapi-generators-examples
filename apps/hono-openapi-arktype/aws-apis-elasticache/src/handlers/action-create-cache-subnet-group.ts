import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        CacheSubnetGroupName: 'string',
        CacheSubnetGroupDescription: 'string',
        SubnetIds: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).and('unknown')).array(),
        ),
        Action: "'CreateCacheSubnetGroup'",
        Version: "'2015-02-02'",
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
    validator('query', type({ Action: "'CreateCacheSubnetGroup'", Version: "'2015-02-02'" })),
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
