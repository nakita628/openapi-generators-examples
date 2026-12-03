import { Elysia } from 'elysia'
import {
  CNameTargetSchema,
  ClerkErrorSchema,
  ClerkErrorsSchema,
  DNSTargetSchema,
  DeletedObjectSchema,
  DomainSchema,
  DomainsSchema,
} from '../../components/schemas'
import { DomainsModel } from './model'

export const domains = new Elysia()
  .model({
    CNameTarget: CNameTargetSchema,
    ClerkError: ClerkErrorSchema,
    ClerkErrors: ClerkErrorsSchema,
    DNSTarget: DNSTargetSchema,
    DeletedObject: DeletedObjectSchema,
    Domain: DomainSchema,
    Domains: DomainsSchema,
  })
  .get('/domains', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Domains' },
    detail: {
      tags: ['Domains'],
      summary: 'List all instance domains',
      description:
        'Use this endpoint to get a list of all domains for an instance.\nThe response will contain the primary domain for the instance and any satellite domains. Each domain in the response contains information about the URLs where Clerk operates and the required CNAME targets.',
      operationId: 'ListDomains',
    },
  })
  .post('/domains', ({ body }) => { throw new Error('Not implemented') }, {
    body: DomainsModel.AddDomainBody,
    response: {
      200: 'Domain',
      400: 'ClerkErrors',
      402: 'ClerkErrors',
      403: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Domains'],
      summary: 'Add a domain',
      description:
        "Add a new domain for your instance.\nUseful in the case of multi-domain instances, allows adding satellite domains to an instance.\nThe new domain must have a `name`. The domain name can contain the port for development instances, like `localhost:3000`.\nSet `is_satellite` to `true` to add a satellite domain.\nTo migrate a production instance from an active provider domain to its first custom primary domain,\nset `is_satellite` to `false`. The custom domain becomes active and the provider domain stays attached.\nAdditional custom primary domains are not supported.\nIf you're planning to configure the new satellite domain to run behind a proxy, pass the `proxy_url` parameter accordingly.\nAdding a custom primary domain returns 403 `domain_managed_by_integration` for applications in a Vercel-managed workspace; change the domain from the Vercel integration instead.",
      operationId: 'AddDomain',
    },
  })
  .delete('/domains/:domain_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DomainsModel.DeleteDomainParams,
    response: { 200: 'DeletedObject', 403: 'ClerkErrors', 404: 'ClerkErrors' },
    detail: {
      tags: ['Domains'],
      summary: 'Delete a domain',
      description:
        "Deletes a domain for the instance.\nThe instance's active domain cannot be deleted.\nDeleting a non-satellite domain returns 403 `domain_managed_by_integration` for applications in a Vercel-managed workspace; change the domain from the Vercel integration instead.",
      operationId: 'DeleteDomain',
    },
  })
  .patch('/domains/:domain_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DomainsModel.UpdateDomainParams,
    body: DomainsModel.UpdateDomainBody,
    response: {
      200: 'Domain',
      400: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Domains'],
      summary: 'Update a domain',
      description:
        "The `proxy_url` can be updated only for production instances.\nUpdate one of the instance's domains. Both primary and satellite domains can be updated.\nIf you choose to use Clerk via proxy, use this endpoint to specify the `proxy_url`.\nWhenever you decide you'd rather switch to DNS setup for Clerk, simply set `proxy_url`\nto `null` for the domain. When you update a production instance's primary domain name,\nyou have to make sure that you've completed all the necessary setup steps for DNS and\nemails to work. Expect downtime otherwise. Updating a primary domain's name will also\nupdate the instance's home origin, affecting the default application paths.\nUpdating the `name` or `is_secondary` of a primary domain returns 403 `domain_managed_by_integration` for applications in a Vercel-managed workspace; change the domain from the Vercel integration instead.",
      operationId: 'UpdateDomain',
    },
  })
