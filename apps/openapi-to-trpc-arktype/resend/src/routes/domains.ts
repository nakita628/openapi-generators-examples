import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateDomainClaimRequestSchema,
  CreateDomainRequestSchema,
  CreateDomainResponseSchema,
  DeleteDomainResponseSchema,
  DomainCapabilitiesSchema,
  DomainClaimSchema,
  DomainSchema,
  ListDomainsResponseSchema,
  UpdateDomainResponseSuccessSchema,
  VerifyDomainResponseSchema,
} from '../components'

const t = initTRPC.create()

export const domainsRouter = t.router({
  getDomains: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'after?': 'string',
        'before?': 'string',
      }),
    )
    .output(ListDomainsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomains: t.procedure
    .input(CreateDomainRequestSchema)
    .output(CreateDomainResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainId: t.procedure
    .input(type({ domain_id: 'string' }))
    .output(DomainSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDomainsDomainId: t.procedure
    .input(type({ domain_id: 'string' }))
    .output(DeleteDomainResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDomainsDomainId: t.procedure
    .input(
      type({
        domain_id: 'string',
        'open_tracking?': type('boolean').describe('Track the open rate of each email.'),
        'click_tracking?': type('boolean').describe(
          'Track clicks within the body of each HTML email.',
        ),
        'tls?': type("'opportunistic' | 'enforced'").describe('enforced | opportunistic.'),
        'capabilities?': DomainCapabilitiesSchema,
        'tracking_subdomain?': type('string').describe(
          'The subdomain to use for click and open tracking.',
        ),
      }),
    )
    .output(UpdateDomainResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainIdVerify: t.procedure
    .input(
      type({
        domain_id: 'string',
        'scope?': type("'forge'[]").describe(
          'Limit the check to specific records. The only supported value is `forge`: only the Forge record is checked, and the other records keep their current status. Requires Forge to be enabled on the domain, otherwise the endpoint responds with a `forge_not_enabled` error. When omitted, all records are checked.',
        ),
      }),
    )
    .output(VerifyDomainResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainIdForge: t.procedure
    .input(
      type({
        domain_id: 'string',
        'custom_return_path?': type('string')
          .and(/^[a-zA-Z][a-zA-Z0-9-]*[a-zA-Z0-9]$/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
          .describe(
            "The subdomain for the Forge Return-Path address, for example `forge` on `example.com` produces a `CNAME` record for `forge.example.com`. It must start with a letter, end with a letter or digit, and contain only letters, digits, and hyphens, and is stored lowercased. When omitted, Resend picks a subdomain that is free in your DNS. It is set once, when Forge is enabled, and cannot be changed afterwards. It cannot equal the domain's return path on the legacy engine, and the chosen host must not already have DNS records.",
          ),
      }),
    )
    .output(DomainSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsClaim: t.procedure
    .input(CreateDomainClaimRequestSchema)
    .output(DomainClaimSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainIdClaim: t.procedure
    .input(type({ domain_id: 'string' }))
    .output(DomainClaimSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainIdClaimVerify: t.procedure
    .input(type({ domain_id: 'string' }))
    .output(DomainClaimSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
