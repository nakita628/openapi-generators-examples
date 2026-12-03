import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CreateDomainRequestSchema,
  CreateDomainResponseSchema,
  UpdateDomainOptionsSchema,
  DomainSchema,
  EnableForgeRequestSchema,
  VerifyDomainOptionsSchema,
  CreateDomainClaimRequestSchema,
  DomainClaimSchema,
  VerifyDomainResponseSchema,
  ListDomainsResponseSchema,
  UpdateDomainResponseSuccessSchema,
  DeleteDomainResponseSchema,
} from '../components'

export const domainsHandler = new Hono()
  .get(
    '/domains',
    describeRoute({
      operationId: 'domains/list',
      tags: ['Domains'],
      summary: 'Retrieve a list of domains',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ListDomainsResponseSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          after: v.string(),
          before: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains',
    describeRoute({
      operationId: 'domains/create',
      tags: ['Domains'],
      summary: 'Create a new domain',
      responses: {
        '201': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(CreateDomainResponseSchema) } },
        },
      },
    }),
    validator('json', CreateDomainRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:domain_id',
    describeRoute({
      operationId: 'domains/get',
      tags: ['Domains'],
      summary: 'Retrieve a single domain',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(DomainSchema) } },
        },
      },
    }),
    validator('param', v.object({ domain_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/domains/:domain_id',
    describeRoute({
      operationId: 'domains/remove',
      tags: ['Domains'],
      summary: 'Remove an existing domain',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(DeleteDomainResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ domain_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/domains/:domain_id',
    describeRoute({
      operationId: 'domains/update',
      tags: ['Domains'],
      summary: 'Update an existing domain',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(UpdateDomainResponseSuccessSchema) } },
        },
      },
    }),
    validator('param', v.object({ domain_id: v.string() })),
    validator('json', UpdateDomainOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/:domain_id/verify',
    describeRoute({
      operationId: 'domains/verify',
      tags: ['Domains'],
      summary: 'Verify an existing domain',
      description:
        "Triggers verification of the domain's DNS records including DKIM, SPF, and the tracking CNAME (if a tracking subdomain is configured). Pass `scope` to limit the check to specific records.",
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(VerifyDomainResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ domain_id: v.string() })),
    validator('json', VerifyDomainOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/:domain_id/forge',
    describeRoute({
      operationId: 'domains/enable-forge',
      tags: ['Domains'],
      summary: 'Enable Forge for a domain',
      description:
        'Put a domain\'s sending on Resend Forge. The domain must be a sending domain: receive-only domains, domains on a dedicated IP, and domains with legacy DKIM get a `forge_unavailable` error. The response includes the DNS record Forge needs. Add it to your DNS and call the verify domain endpoint with `scope: ["forge"]`, then poll the retrieve domain endpoint until the Forge record\'s `status` is `verified`. The domain keeps sending through its current records while the Forge record verifies, so there is no interruption. Calling this endpoint again just returns the current state.',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(DomainSchema) } },
        },
      },
    }),
    validator('param', v.object({ domain_id: v.string() })),
    validator('json', EnableForgeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/claim',
    describeRoute({
      operationId: 'domains/create-claim',
      tags: ['Domains'],
      summary: 'Claim a domain',
      description:
        "Start a claim for a domain that another Resend account has already verified. The domain is recreated under your account with fresh DKIM keys, so the previous account's DNS records cannot be reused. Returns a TXT record to add to your DNS to prove ownership. Uses the same request body as creating a domain.",
      responses: {
        '200': {
          description: 'An identical pending claim already existed and was returned unchanged.',
          content: { 'application/json': { schema: resolver(DomainClaimSchema) } },
        },
        '201': {
          description: 'Claim created.',
          content: { 'application/json': { schema: resolver(DomainClaimSchema) } },
        },
      },
    }),
    validator('json', CreateDomainClaimRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:domain_id/claim',
    describeRoute({
      operationId: 'domains/get-claim',
      tags: ['Domains'],
      summary: 'Retrieve a domain claim',
      description: 'Retrieve the latest claim for the placeholder domain created by the claim.',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(DomainClaimSchema) } },
        },
      },
    }),
    validator('param', v.object({ domain_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/:domain_id/claim/verify',
    describeRoute({
      operationId: 'domains/verify-claim',
      tags: ['Domains'],
      summary: 'Verify a domain claim',
      description:
        'Trigger asynchronous DNS verification and ownership transfer for a domain claim. The claim stays `pending` while verification runs; poll the retrieve endpoint for status. Once `completed`, the transferred domain has new DKIM records that must be added to DNS and verified via the standard domain verify endpoint.',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(DomainClaimSchema) } },
        },
      },
    }),
    validator('param', v.object({ domain_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
