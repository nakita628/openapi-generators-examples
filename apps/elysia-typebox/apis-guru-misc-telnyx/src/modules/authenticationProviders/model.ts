import { t, type UnwrapSchema } from 'elysia'
import { AuthenticationProviderSchema, PaginationMetaSchema } from '../../components/schemas'

export const AuthenticationProvidersModel = {
  findAuthenticationProvidersQuery: t.Object({
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
    sort: t.Optional(
      t.UnionEnum(
        [
          'name',
          '-name',
          'short_name',
          '-short_name',
          'active',
          '-active',
          'created_at',
          '-created_at',
          'updated_at',
          '-updated_at',
        ],
        { example: 'name', default: '-created_at' },
      ),
    ),
  }),
  findAuthenticationProvidersResponse200: t.Object({
    data: t.Optional(t.Array(AuthenticationProviderSchema)),
    meta: t.Optional(PaginationMetaSchema),
  }),
  CreateAuthenticationProviderResponse200: t.Object({
    data: t.Optional(AuthenticationProviderSchema),
  }),
  getAuthenticationProviderParams: t.Object({ id: t.String() }),
  getAuthenticationProviderResponse200: t.Object({
    data: t.Optional(AuthenticationProviderSchema),
  }),
  DeleteAuthenticationProviderParams: t.Object({ id: t.String() }),
  DeleteAuthenticationProviderResponse200: t.Object({
    data: t.Optional(AuthenticationProviderSchema),
  }),
  updateAuthenticationProviderParams: t.Object({ id: t.String() }),
  updateAuthenticationProviderResponse200: t.Object({
    data: t.Optional(AuthenticationProviderSchema),
  }),
} as const

export type AuthenticationProvidersModel = {
  [k in keyof typeof AuthenticationProvidersModel]: UnwrapSchema<
    (typeof AuthenticationProvidersModel)[k]
  >
}
