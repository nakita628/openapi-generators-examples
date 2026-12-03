import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { HttpBodySchema, RdapResponseSchema } from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/autnum/:autnumId',
    describeRoute({
      description:
        'The RDAP API recognizes this command from the RDAP specification but does not support it. The response is a formatted 501 error.',
      operationId: 'domainsrdap.autnum.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RdapResponseSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['autnum'],
    }),
    validator('param', z.object({ autnumId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/domain/:domainName',
    describeRoute({
      description: 'Look up RDAP information for a domain by name.',
      operationId: 'domainsrdap.domain.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpBodySchema) } },
          description: 'Successful response',
        },
      },
      tags: ['domain'],
    }),
    validator('param', z.object({ domainName: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/domains',
    describeRoute({
      description:
        'The RDAP API recognizes this command from the RDAP specification but does not support it. The response is a formatted 501 error.',
      operationId: 'domainsrdap.getDomains',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RdapResponseSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['v1'],
    }),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/entities',
    describeRoute({
      description:
        'The RDAP API recognizes this command from the RDAP specification but does not support it. The response is a formatted 501 error.',
      operationId: 'domainsrdap.getEntities',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RdapResponseSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['v1'],
    }),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/entity/:entityId',
    describeRoute({
      description:
        'The RDAP API recognizes this command from the RDAP specification but does not support it. The response is a formatted 501 error.',
      operationId: 'domainsrdap.entity.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RdapResponseSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['entity'],
    }),
    validator('param', z.object({ entityId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/help',
    describeRoute({
      description: 'Get help information for the RDAP API, including links to documentation.',
      operationId: 'domainsrdap.getHelp',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpBodySchema) } },
          description: 'Successful response',
        },
      },
      tags: ['v1'],
    }),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ip',
    describeRoute({
      description:
        'The RDAP API recognizes this command from the RDAP specification but does not support it. The response is a formatted 501 error.',
      operationId: 'domainsrdap.getIp',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpBodySchema) } },
          description: 'Successful response',
        },
      },
      tags: ['v1'],
    }),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ip/:ipId/:ipId1',
    describeRoute({
      description:
        'The RDAP API recognizes this command from the RDAP specification but does not support it. The response is a formatted 501 error.',
      operationId: 'domainsrdap.ip.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RdapResponseSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['ip'],
    }),
    validator('param', z.object({ ipId: z.string(), ipId1: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/nameserver/:nameserverId',
    describeRoute({
      description:
        'The RDAP API recognizes this command from the RDAP specification but does not support it. The response is a formatted 501 error.',
      operationId: 'domainsrdap.nameserver.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RdapResponseSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['nameserver'],
    }),
    validator('param', z.object({ nameserverId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/nameservers',
    describeRoute({
      description:
        'The RDAP API recognizes this command from the RDAP specification but does not support it. The response is a formatted 501 error.',
      operationId: 'domainsrdap.getNameservers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RdapResponseSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['v1'],
    }),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
