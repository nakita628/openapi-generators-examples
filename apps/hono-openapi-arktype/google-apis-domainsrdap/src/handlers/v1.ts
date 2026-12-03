import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('param', type({ autnumId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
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
    validator('param', type({ domainName: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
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
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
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
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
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
    validator('param', type({ entityId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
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
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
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
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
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
    validator('param', type({ ipId: 'string', ipId1: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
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
    validator('param', type({ nameserverId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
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
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
