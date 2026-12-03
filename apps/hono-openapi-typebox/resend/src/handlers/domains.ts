import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
            'application/json': { schema: resolver(toStandardSchemaV1(ListDomainsResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          after: Type.Optional(Type.String()),
          before: Type.Optional(Type.String()),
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
              schema: resolver(toStandardSchemaV1(CreateDomainResponseSchema)),
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(CreateDomainRequestSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DomainSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ domain_id: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(DeleteDomainResponseSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ domain_id: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(UpdateDomainResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ domain_id: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateDomainOptionsSchema)),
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
              schema: resolver(toStandardSchemaV1(VerifyDomainResponseSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ domain_id: Type.String() }))),
    validator('json', toStandardSchemaV1(VerifyDomainOptionsSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DomainSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ domain_id: Type.String() }))),
    validator('json', toStandardSchemaV1(EnableForgeRequestSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(DomainClaimSchema)) },
          },
        },
        '201': {
          description: 'Claim created.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DomainClaimSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(CreateDomainClaimRequestSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(DomainClaimSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ domain_id: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(DomainClaimSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ domain_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
