import { Elysia } from 'elysia'
import {
  CreateDomainClaimRequestSchema,
  CreateDomainRequestSchema,
  CreateDomainResponseSchema,
  DeleteDomainResponseSchema,
  DomainSchema,
  DomainCapabilitiesSchema,
  DomainClaimSchema,
  DomainClaimRecordSchema,
  DomainRecordSchema,
  EnableForgeRequestSchema,
  ListDomainsItemSchema,
  ListDomainsResponseSchema,
  UpdateDomainOptionsSchema,
  UpdateDomainResponseSuccessSchema,
  VerifyDomainOptionsSchema,
  VerifyDomainResponseSchema,
} from '../../components/schemas'
import { DomainsModel } from './model'

export const domains = new Elysia()
  .model({
    CreateDomainClaimRequest: CreateDomainClaimRequestSchema,
    CreateDomainRequest: CreateDomainRequestSchema,
    CreateDomainResponse: CreateDomainResponseSchema,
    DeleteDomainResponse: DeleteDomainResponseSchema,
    Domain: DomainSchema,
    DomainCapabilities: DomainCapabilitiesSchema,
    DomainClaim: DomainClaimSchema,
    DomainClaimRecord: DomainClaimRecordSchema,
    DomainRecord: DomainRecordSchema,
    EnableForgeRequest: EnableForgeRequestSchema,
    ListDomainsItem: ListDomainsItemSchema,
    ListDomainsResponse: ListDomainsResponseSchema,
    UpdateDomainOptions: UpdateDomainOptionsSchema,
    UpdateDomainResponseSuccess: UpdateDomainResponseSuccessSchema,
    VerifyDomainOptions: VerifyDomainOptionsSchema,
    VerifyDomainResponse: VerifyDomainResponseSchema,
  })
  .get('/domains', ({ query }) => { throw new Error('Not implemented') }, {
    query: DomainsModel.domainsListQuery,
    response: { 200: 'ListDomainsResponse' },
    detail: {
      tags: ['Domains'],
      summary: 'Retrieve a list of domains',
      operationId: 'domains/list',
    },
  })
  .post('/domains', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateDomainRequest',
    response: { 201: 'CreateDomainResponse' },
    detail: { tags: ['Domains'], summary: 'Create a new domain', operationId: 'domains/create' },
  })
  .get('/domains/:domain_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DomainsModel.domainsGetParams,
    response: { 200: 'Domain' },
    detail: { tags: ['Domains'], summary: 'Retrieve a single domain', operationId: 'domains/get' },
  })
  .delete('/domains/:domain_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DomainsModel.domainsRemoveParams,
    response: { 200: 'DeleteDomainResponse' },
    detail: {
      tags: ['Domains'],
      summary: 'Remove an existing domain',
      operationId: 'domains/remove',
    },
  })
  .patch('/domains/:domain_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DomainsModel.domainsUpdateParams,
    body: 'UpdateDomainOptions',
    response: { 200: 'UpdateDomainResponseSuccess' },
    detail: {
      tags: ['Domains'],
      summary: 'Update an existing domain',
      operationId: 'domains/update',
    },
  })
  .post('/domains/:domain_id/verify', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DomainsModel.domainsVerifyParams,
    body: 'VerifyDomainOptions',
    response: { 200: 'VerifyDomainResponse' },
    detail: {
      tags: ['Domains'],
      summary: 'Verify an existing domain',
      description:
        "Triggers verification of the domain's DNS records including DKIM, SPF, and the tracking CNAME (if a tracking subdomain is configured). Pass `scope` to limit the check to specific records.",
      operationId: 'domains/verify',
    },
  })
  .post('/domains/:domain_id/forge', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DomainsModel.domainsEnableForgeParams,
    body: 'EnableForgeRequest',
    response: { 200: 'Domain' },
    detail: {
      tags: ['Domains'],
      summary: 'Enable Forge for a domain',
      description:
        'Put a domain\'s sending on Resend Forge. The domain must be a sending domain: receive-only domains, domains on a dedicated IP, and domains with legacy DKIM get a `forge_unavailable` error. The response includes the DNS record Forge needs. Add it to your DNS and call the verify domain endpoint with `scope: ["forge"]`, then poll the retrieve domain endpoint until the Forge record\'s `status` is `verified`. The domain keeps sending through its current records while the Forge record verifies, so there is no interruption. Calling this endpoint again just returns the current state.',
      operationId: 'domains/enable-forge',
    },
  })
  .post('/domains/claim', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateDomainClaimRequest',
    response: { 200: 'DomainClaim', 201: 'DomainClaim' },
    detail: {
      tags: ['Domains'],
      summary: 'Claim a domain',
      description:
        "Start a claim for a domain that another Resend account has already verified. The domain is recreated under your account with fresh DKIM keys, so the previous account's DNS records cannot be reused. Returns a TXT record to add to your DNS to prove ownership. Uses the same request body as creating a domain.",
      operationId: 'domains/create-claim',
    },
  })
  .get('/domains/:domain_id/claim', ({ params }) => { throw new Error('Not implemented') }, {
    params: DomainsModel.domainsGetClaimParams,
    response: { 200: 'DomainClaim' },
    detail: {
      tags: ['Domains'],
      summary: 'Retrieve a domain claim',
      description: 'Retrieve the latest claim for the placeholder domain created by the claim.',
      operationId: 'domains/get-claim',
    },
  })
  .post('/domains/:domain_id/claim/verify', ({ params }) => { throw new Error('Not implemented') }, {
    params: DomainsModel.domainsVerifyClaimParams,
    response: { 200: 'DomainClaim' },
    detail: {
      tags: ['Domains'],
      summary: 'Verify a domain claim',
      description:
        'Trigger asynchronous DNS verification and ownership transfer for a domain claim. The claim stays `pending` while verification runs; poll the retrieve endpoint for status. Once `completed`, the transferred domain has new DKIM records that must be added to DNS and verified via the standard domain verify endpoint.',
      operationId: 'domains/verify-claim',
    },
  })
