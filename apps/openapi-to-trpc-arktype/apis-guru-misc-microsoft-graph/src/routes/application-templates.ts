import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  MicrosoftGraphApplicationServicePrincipalSchema,
  MicrosoftGraphApplicationTemplateCollectionResponseSchema,
  MicrosoftGraphApplicationTemplateSchema,
} from '../components'

const t = initTRPC.create()

export const applicationTemplatesRouter = t.router({
  getApplicationTemplates: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'categories',
            'categories desc',
            'description',
            'description desc',
            'displayName',
            'displayName desc',
            'homePageUrl',
            'homePageUrl desc',
            'logoUrl',
            'logoUrl desc',
            'publisher',
            'publisher desc',
            'supportedProvisioningTypes',
            'supportedProvisioningTypes desc',
            'supportedSingleSignOnModes',
            'supportedSingleSignOnModes desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'categories' | 'description' | 'displayName' | 'homePageUrl' | 'logoUrl' | 'publisher' | 'supportedProvisioningTypes' | 'supportedSingleSignOnModes'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphApplicationTemplateCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationTemplatesCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationTemplatesApplicationTemplateId: t.procedure
    .input(
      type({
        'applicationTemplate-id': 'string',
        '$select?': type(
          "'id' | 'categories' | 'description' | 'displayName' | 'homePageUrl' | 'logoUrl' | 'publisher' | 'supportedProvisioningTypes' | 'supportedSingleSignOnModes'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphApplicationTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationTemplatesApplicationTemplateIdMicrosoftGraphInstantiate: t.procedure
    .input(type({ 'applicationTemplate-id': 'string', 'displayName?': 'string | null' }))
    .output(type(MicrosoftGraphApplicationServicePrincipalSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
