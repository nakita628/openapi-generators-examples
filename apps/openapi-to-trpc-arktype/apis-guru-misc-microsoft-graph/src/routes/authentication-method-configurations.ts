import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  MicrosoftGraphAuthenticationMethodConfigurationCollectionResponseSchema,
  MicrosoftGraphAuthenticationMethodConfigurationSchema,
} from '../components'

const t = initTRPC.create()

export const authenticationMethodConfigurationsRouter = t.router({
  getAuthenticationMethodConfigurations: t.procedure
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
  postAuthenticationMethodConfigurations: t.procedure
    .input(MicrosoftGraphAuthenticationMethodConfigurationSchema)
    .output(MicrosoftGraphAuthenticationMethodConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticationMethodConfigurationsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticationMethodConfigurationsAuthenticationMethodConfigurationId: t.procedure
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
  deleteAuthenticationMethodConfigurationsAuthenticationMethodConfigurationId: t.procedure
    .input(type({ 'authenticationMethodConfiguration-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAuthenticationMethodConfigurationsAuthenticationMethodConfigurationId: t.procedure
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
