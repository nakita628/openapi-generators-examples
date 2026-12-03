import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        CacheSubnetGroupName: 'string',
        'CacheSubnetGroupDescription?': 'string',
        'SubnetIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        Action: "'ModifyCacheSubnetGroup'",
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
    validator('query', type({ Action: "'ModifyCacheSubnetGroup'", Version: "'2015-02-02'" })),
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
