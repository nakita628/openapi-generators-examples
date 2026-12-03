import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ActiveSchema,
  AuthenticationProviderCreateSchema,
  AuthenticationProviderSchema,
  NameSchema,
  PaginationMetaSchema,
  SettingsSchema,
  SettingsUrlSchema,
  ShortNameSchema,
} from '../components'

const t = initTRPC.create()

export const authenticationProvidersRouter = t.router({
  getAuthenticationProviders: t.procedure
    .input(
      type({
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
        'sort?':
          "'name' | '-name' | 'short_name' | '-short_name' | 'active' | '-active' | 'created_at' | '-created_at' | 'updated_at' | '-updated_at'",
      }),
    )
    .output(
      type({ 'data?': type(AuthenticationProviderSchema).array(), 'meta?': PaginationMetaSchema }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthenticationProviders: t.procedure
    .input(AuthenticationProviderCreateSchema)
    .output(type({ 'data?': AuthenticationProviderSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticationProvidersId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'data?': AuthenticationProviderSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthenticationProvidersId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'data?': AuthenticationProviderSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAuthenticationProvidersId: t.procedure
    .input(
      type({
        id: 'string',
        'active?': ActiveSchema,
        'name?': NameSchema,
        'settings?': SettingsSchema,
        'settings_url?': SettingsUrlSchema,
        'short_name?': ShortNameSchema,
      }),
    )
    .output(type({ 'data?': AuthenticationProviderSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
