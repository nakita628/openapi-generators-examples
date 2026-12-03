import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('param', v.object({ autnumId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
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
    validator('param', v.object({ domainName: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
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
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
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
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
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
    validator('param', v.object({ entityId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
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
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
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
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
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
    validator('param', v.object({ ipId: v.string(), ipId1: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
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
    validator('param', v.object({ nameserverId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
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
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
