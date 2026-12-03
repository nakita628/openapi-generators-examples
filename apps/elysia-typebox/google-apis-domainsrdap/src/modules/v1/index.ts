import { Elysia } from 'elysia'
import {
  HttpBodySchema,
  LinkSchema,
  NoticeSchema,
  RdapResponseSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    HttpBody: HttpBodySchema,
    Link: LinkSchema,
    Notice: NoticeSchema,
    RdapResponse: RdapResponseSchema,
  })
  .get('/v1/autnum/:autnumId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.domainsrdapAutnumGetParams,
    query: V1Model.domainsrdapAutnumGetQuery,
    response: { 200: 'RdapResponse' },
    detail: {
      tags: ['autnum'],
      description:
        'The RDAP API recognizes this command from the RDAP specification but does not support it. The response is a formatted 501 error.',
      operationId: 'domainsrdap.autnum.get',
    },
  })
  .get('/v1/domain/:domainName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.domainsrdapDomainGetParams,
    query: V1Model.domainsrdapDomainGetQuery,
    response: { 200: 'HttpBody' },
    detail: {
      tags: ['domain'],
      description: 'Look up RDAP information for a domain by name.',
      operationId: 'domainsrdap.domain.get',
    },
  })
  .get('/v1/domains', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.domainsrdapGetDomainsQuery,
    response: { 200: 'RdapResponse' },
    detail: {
      tags: ['v1'],
      description:
        'The RDAP API recognizes this command from the RDAP specification but does not support it. The response is a formatted 501 error.',
      operationId: 'domainsrdap.getDomains',
    },
  })
  .get('/v1/entities', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.domainsrdapGetEntitiesQuery,
    response: { 200: 'RdapResponse' },
    detail: {
      tags: ['v1'],
      description:
        'The RDAP API recognizes this command from the RDAP specification but does not support it. The response is a formatted 501 error.',
      operationId: 'domainsrdap.getEntities',
    },
  })
  .get('/v1/entity/:entityId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.domainsrdapEntityGetParams,
    query: V1Model.domainsrdapEntityGetQuery,
    response: { 200: 'RdapResponse' },
    detail: {
      tags: ['entity'],
      description:
        'The RDAP API recognizes this command from the RDAP specification but does not support it. The response is a formatted 501 error.',
      operationId: 'domainsrdap.entity.get',
    },
  })
  .get('/v1/help', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.domainsrdapGetHelpQuery,
    response: { 200: 'HttpBody' },
    detail: {
      tags: ['v1'],
      description: 'Get help information for the RDAP API, including links to documentation.',
      operationId: 'domainsrdap.getHelp',
    },
  })
  .get('/v1/ip', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.domainsrdapGetIpQuery,
    response: { 200: 'HttpBody' },
    detail: {
      tags: ['v1'],
      description:
        'The RDAP API recognizes this command from the RDAP specification but does not support it. The response is a formatted 501 error.',
      operationId: 'domainsrdap.getIp',
    },
  })
  .get('/v1/ip/:ipId/:ipId1', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.domainsrdapIpGetParams,
    query: V1Model.domainsrdapIpGetQuery,
    response: { 200: 'RdapResponse' },
    detail: {
      tags: ['ip'],
      description:
        'The RDAP API recognizes this command from the RDAP specification but does not support it. The response is a formatted 501 error.',
      operationId: 'domainsrdap.ip.get',
    },
  })
  .get('/v1/nameserver/:nameserverId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.domainsrdapNameserverGetParams,
    query: V1Model.domainsrdapNameserverGetQuery,
    response: { 200: 'RdapResponse' },
    detail: {
      tags: ['nameserver'],
      description:
        'The RDAP API recognizes this command from the RDAP specification but does not support it. The response is a formatted 501 error.',
      operationId: 'domainsrdap.nameserver.get',
    },
  })
  .get('/v1/nameservers', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.domainsrdapGetNameserversQuery,
    response: { 200: 'RdapResponse' },
    detail: {
      tags: ['v1'],
      description:
        'The RDAP API recognizes this command from the RDAP specification but does not support it. The response is a formatted 501 error.',
      operationId: 'domainsrdap.getNameservers',
    },
  })
