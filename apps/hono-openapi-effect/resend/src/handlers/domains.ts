import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListDomainsResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateDomainResponseSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CreateDomainRequestSchema)),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DomainSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ domain_id: Schema.String }))),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteDomainResponseSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ domain_id: Schema.String }))),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateDomainResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ domain_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateDomainOptionsSchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VerifyDomainResponseSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ domain_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(VerifyDomainOptionsSchema)),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DomainSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ domain_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(EnableForgeRequestSchema)),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DomainClaimSchema)) },
          },
        },
        '201': {
          description: 'Claim created.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DomainClaimSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CreateDomainClaimRequestSchema)),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DomainClaimSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ domain_id: Schema.String }))),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DomainClaimSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ domain_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
