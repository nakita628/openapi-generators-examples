import { Elysia } from 'elysia'
import {
  CountSchema,
  DomainSchema,
  DomainDeleteSchema,
  DomainResponseSchema,
  DomainsSchema,
  DomainsResponseSchema,
  ErrorSchema,
  ErrorRedirectLinkSchema,
  FailureStatusCodeSchema,
  ListSchema,
  ObjectSchema,
} from '../../components/schemas'
import { DomainsModel } from './model'

export const domains = new Elysia()
  .model({
    Count: CountSchema,
    Domain: DomainSchema,
    DomainDelete: DomainDeleteSchema,
    DomainResponse: DomainResponseSchema,
    Domains: DomainsSchema,
    DomainsResponse: DomainsResponseSchema,
    Error: ErrorSchema,
    ErrorRedirectLink: ErrorRedirectLinkSchema,
    FailureStatusCode: FailureStatusCodeSchema,
    List: ListSchema,
    Object: ObjectSchema,
  })
  .get('/domains/:domain_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DomainsModel.domain_getParams,
    response: { 200: 'DomainResponse', default: 'Error' },
    detail: {
      tags: ['URL Shortener'],
      summary: 'Retrieve a domain',
      description: 'Retrieve details for a single domain.',
      operationId: 'domain_get',
    },
  })
  .delete('/domains/:domain_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DomainsModel.domain_deleteParams,
    response: { 200: 'DomainDelete', default: 'Error' },
    detail: {
      tags: ['URL Shortener'],
      summary: 'Delete a Domain',
      description:
        'Delete a registered domain. This operation can only be performed if all associated links with the domain are deleted.',
      operationId: 'domain_delete',
    },
  })
  .get('/domains', ({ query }) => { throw new Error('Not implemented') }, {
    query: DomainsModel.domain_listQuery,
    response: { 200: 'DomainsResponse', default: 'Error' },
    detail: {
      tags: ['URL Shortener'],
      summary: 'List all domains',
      description: 'Retrieve a list of all created domains.',
      operationId: 'domain_list',
    },
  })
  .post('/domains', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Domains',
    response: { 200: 'DomainResponse', default: 'Error' },
    detail: {
      tags: ['URL Shortener'],
      summary: 'Create Domain',
      description: 'Add a new custom domain that can be used to create custom links.',
      operationId: 'domain_create',
    },
  })
