import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  MicrosoftGraphAuthenticationMethodConfigurationCollectionResponseSchema,
  MicrosoftGraphAuthenticationMethodConfigurationSchema,
  MicrosoftGraphAuthenticationMethodsPolicySchema,
} from '../components'

const t = initTRPC.create()

export const authenticationMethodsPolicyRouter = t.router({
  getAuthenticationMethodsPolicy: t.procedure
    .input(
      type({
        '$select?': type(
          "'id' | 'description' | 'displayName' | 'lastModifiedDateTime' | 'policyVersion' | 'reconfirmationInDays' | 'registrationEnforcement' | 'authenticationMethodConfigurations'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'authenticationMethodConfigurations'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphAuthenticationMethodsPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAuthenticationMethodsPolicy: t.procedure
    .input(MicrosoftGraphAuthenticationMethodsPolicySchema)
    .output(MicrosoftGraphAuthenticationMethodsPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticationMethodsPolicyAuthenticationMethodConfigurations: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc' | 'state' | 'state desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'state'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphAuthenticationMethodConfigurationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthenticationMethodsPolicyAuthenticationMethodConfigurations: t.procedure
    .input(MicrosoftGraphAuthenticationMethodConfigurationSchema)
    .output(MicrosoftGraphAuthenticationMethodConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticationMethodsPolicyAuthenticationMethodConfigurationsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticationMethodsPolicyAuthenticationMethodConfigurationsAuthenticationMethodConfigurationId:
    t.procedure
      .input(
        type({
          'authenticationMethodConfiguration-id': 'string',
          '$select?': type("'id' | 'state'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphAuthenticationMethodConfigurationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteAuthenticationMethodsPolicyAuthenticationMethodConfigurationsAuthenticationMethodConfigurationId:
    t.procedure.input(type({ 'authenticationMethodConfiguration-id': 'string' })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAuthenticationMethodsPolicyAuthenticationMethodConfigurationsAuthenticationMethodConfigurationId:
    t.procedure
      .input(
        type({
          'authenticationMethodConfiguration-id': 'string',
          body: MicrosoftGraphAuthenticationMethodConfigurationSchema,
        }),
      )
      .output(MicrosoftGraphAuthenticationMethodConfigurationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
